#!/usr/bin/env python3
"""Auditor, measured checks. Finds misses in a rendered Short and writes a handoff
for the editor agent.

Usage:
  audit.py <id>            audit one Short (newest render whose file starts with the id's number)
  audit.py --all           audit every script in scripts/week*/ that has a render
  audit.py --hook          Stop-hook mode (see .claude/settings.json)
  audit.py --pending       same as --all, but skip Shorts whose render has not changed since the last audit

Writes audit/<id>/audit.json (for the editor), audit/<id>/audit.md (for humans),
audit/<id>/sheet.jpg (one frame per line, for the frame review in agents/auditor.md) and
audit/<id>/beats.jpg (frame 0, each card once settled, last frame).
Also runs the new warning-only checks of 2026-10-31 (features, frame0, last-frame, pop-scan, sfx, words).
Exit code 0 = no blockers, 1 = blockers found. Runs ffmpeg one at a time (16 GB Mac).
"""
import array
import glob
import json
import math
import pathlib
import re
import statistics
import subprocess
import sys
import time
import wave

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30
MOVIES = pathlib.Path("/Users/nikhilkumar/Movies/AlphaMind - Shorts")
MAX_SECONDS = 50.0  # owner 2026-11-10: motivation + small videos must be UNDER 50 s
MIN_SECONDS = 20.0
# Story videos (Gen-Z spirituality, Epic stories; owner rule 2026-11-03, PRINCIPLES rule 18): 50 to 72 s (1.2 min; owner update 2026-11-10: story, granth and similar topics).
STORY_MIN_SECONDS = 50.0
STORY_MAX_SECONDS = 72.0
# Restructure 2026-11-12 (owner agreed CP3/CP4/CP5 in chat): epic stories only, as a long film plus Shorts cut from it.
# Kinds (pipeline.py add --kind): "film" = 8 to 12 min, 1920x1080; "epicshort" = 85 to 140 s, 1080x1920, ends by pointing
# to the film. Hindi narration, English subtitles, Devanagari allowed in titles/descriptions/on-screen labels.
# Older kinds ("story", "short") keep their old rules so already-built videos still audit the same way.
FILM_MIN_SECONDS, FILM_MAX_SECONDS = 480.0, 630.0
EPICSHORT_MIN_SECONDS, EPICSHORT_MAX_SECONDS = 85.0, 140.0
NEW_KINDS = ("film", "epicshort")
# Films made under the old opening (shloka first, "pichhli katha" in minute 1); the new opening rule starts with
# the Ravana's Curses film (owner, 2026-11-28). Older films are not changed.
OLD_OPENING_FILMS = ("film-r-indrajit", "film-r-vibhishana", "film-r-kumbhakarna", "film-r-ram-setu",
                     "film-r-ravana-end", "film-m04-karna")
# Two-outro rule (owner, 2026-11-29, PRINCIPLES 73) starts with the next film; everything already built is exempt.
TWO_OUTRO_EXEMPT = OLD_OPENING_FILMS + ("film-r-ravana-curses", "film-r-vibhishana-leela", "teaser")
PIPELINE_STATE = ROOT / "pipeline" / "state.json"
LUFS_TARGET, LUFS_TOL = -14.0, 0.5
CLOSING_FASTER_BY = 1.12   # closing line chars/sec must beat the median line by this factor
MAX_CAP_WORD = 16          # caption chunk limit from the playbook
MAX_GAP = 1.2              # silence longer than this inside a Short is a miss

# New checks (2026-10-31, from the Claude Code + YouTube Shorts guide). WARNINGS ONLY until the owner
# approves the matching rules (proposed R-A..R-D in creative/upgrades-2026-10-31.md).
KNOWN_FEATURES = {"sfx", "sfxDb", "frame0", "camera", "ink", "words"}   # studio/src/kit/features.ts
CAMERA_STYLES = {"push", "punch", "drift"}
SFX_DB = {"whoosh": -16, "swish": -18, "pop": -12, "plop": -13, "thud": -9, "ding": -16, "click": -18, "tick": -20,
          "boing": -14, "sparkle": -18, "riser": -20, "boom": -4, "coin": -15, "chime": -16, "buzz": -18}  # keep in step with kit/sfx.tsx
BIG_HITS = {"boom", "thud"}  # must land in a pause, not on a word
SFX_SMALL_MAX_DB, SFX_BIG_MAX_DB = -10.0, -8.0   # guide: small cues -14..-31 dB, the big blast -8..-10 dB inside a pause
SFX_PEAK_WARN = -2.5       # guide: whole mix peaks around -4 dBFS; warn when hotter than this
POP_RATIO, POP_FLOOR = 2.2, 2.5   # same as tools/pop_scan.py


def sh(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def find_render(sid):
    prefix = sid.split("-")[0] + " - "
    files = [f for f in glob.glob(str(ROOT / "out" / "week*" / (prefix + "*.mp4")))]
    return max(files, key=lambda f: pathlib.Path(f).stat().st_mtime) if files else None


def find_script(sid):
    hits = glob.glob(str(ROOT / "scripts" / "week*" / f"{sid}.json"))
    return pathlib.Path(hits[0]) if hits else None


def numbers_in(value):
    """Every number a card shows (ints/floats, and digits inside strings)."""
    out = []
    if isinstance(value, bool):
        return out
    if isinstance(value, (int, float)):
        return [str(value)]
    if isinstance(value, str):
        return re.findall(r"\d+(?:\.\d+)?", value)
    if isinstance(value, dict):
        for v in value.values():
            out += numbers_in(v)
    if isinstance(value, list):
        for v in value:
            out += numbers_in(v)
    return out


def voiced_seconds(wav):
    """Seconds of actual speech in a line's wav (20 ms windows above -40 dB of its peak)."""
    with wave.open(str(wav)) as f:
        n, sr, width = f.getnframes(), f.getframerate(), f.getsampwidth()
        raw = f.readframes(n)
    ch = f.getnchannels()
    samples = array.array("h", raw)[::ch]
    win = int(sr * 0.02)
    rms = [math.sqrt(sum(x * x for x in samples[i:i + win]) / win) for i in range(0, len(samples) - win, win)]
    peak = max(rms) or 1
    return sum(1 for r in rms if r > peak * 0.01) * 0.02


DEVANAGARI = re.compile(r"[\u0900-\u097F]")


def strings_in(value):
    """Every string a card will draw on screen."""
    if isinstance(value, str):
        return [value]
    if isinstance(value, dict):
        return [x for v in value.values() for x in strings_in(v)]
    if isinstance(value, list):
        return [x for v in value for x in strings_in(v)]
    return []


def caption_chunks(cap):
    """Port of chunkWords() in studio/src/Short.tsx (breaks before a word that would pass 16 chars).
    Keep the two in step. Returns the chunks as strings."""
    chunks, cur = [], []
    width = lambda c: sum(len(w) for w in c) + max(len(c) - 1, 0)
    for w in cap.split():
        if cur and width(cur + [w]) > 16:
            chunks.append(cur); cur = []
        cur.append(w)
        sentence_end = bool(re.search(r"[,!?:]$", w)) or (w.endswith(".") and len(w) > 3)
        if len(cur) == 3 or width(cur) >= 16 or sentence_end:
            chunks.append(cur); cur = []
    if cur:
        chunks.append(cur)
    return [" ".join(c) for c in chunks]


def load_registry():
    return json.loads((ROOT / "studio" / "src" / "visual_registry.json").read_text())


def all_scripts():
    out = {}
    for f in glob.glob(str(ROOT / "scripts" / "week*" / "*.json")):
        d = json.loads(pathlib.Path(f).read_text())
        out[d["id"]] = d
    return out


def visual_checks(sid, script, lines, add):
    """Hard rule: visuals are made for this script's own topic and keywords, never recycled."""
    reg = load_registry()
    generic, shared = set(reg["generic"]), set(reg["shared"])
    kinds = reg["kinds"]
    vtags = set(script.get("visual_tags", []))
    body = [(i, l) for i, l in enumerate(lines) if l["show"].get("kind") not in shared]
    if script.get("engine") == "epic-mini":
        # Epic Miniature (PRINCIPLES 19): pictures come from the visual plan and studio/src/epic/mini, not from card kinds,
        # so the card-kind checks below (generic, unregistered, off-topic, recycled, keyword, brief) do not apply.
        body = []
    # Cover rule (owner, 2026-11-02, PRINCIPLES 16): frame 0 is the Instagram cover, so line 0's card is drawn with real content
    # and the frame0 flag is on. New videos (#24 and up) are blocked; older ones only warned.
    try:
        num = int(str(sid).split("-")[0])
    except ValueError:
        num = 0
    sev = "blocker" if num >= 24 else "warn"
    l0 = lines[0] if lines else {}
    l0_text = f"{l0.get('show', {}).get('kind', '')} {l0.get('visual', '')}".lower()
    if any(w in l0_text for w in ("empty", "blank")):
        add(sev, "cover", "card", "Line 0's card is described as empty or blank. Frame 0 is the Instagram cover: draw the card with real content from frame 0 (PRINCIPLES 16).", t=0.0, line=0)
    if not (script.get("features") or {}).get("frame0"):
        add(sev, "cover", "script", "features.frame0 is off. New videos set `\"features\": {\"frame0\": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).", t=0.0, line=0)
    # Visual brainstorm (owner, 2026-11-02, PRINCIPLES 17): every new video has a plan from the visual director
    # (agents/visual-director.md) before cards are built. Blocker for #26 and up; older videos are not checked.
    if num >= 26:
        vdir = ROOT / "scripts" / "visuals" / str(sid)
        try:
            plan = json.loads((vdir / "visual-plan.json").read_text())
        except (OSError, ValueError):
            plan = None
        if plan is None or not (vdir / "concepts.md").exists():
            add("blocker", "visual-plan", "script", f"No visual plan: run the visual director (agents/visual-director.md); it writes scripts/visuals/{sid}/concepts.md and visual-plan.json (PRINCIPLES 17).")
        else:
            if len(plan.get("lines", [])) != len(lines):
                add("blocker", "visual-plan", "script", f"visual-plan.json has {len(plan.get('lines', []))} lines but the script has {len(lines)}. Re-run the visual director or update the plan.")
            if not plan.get("one_idea") or not plan.get("persistent_object"):
                add("blocker", "visual-plan", "script", "visual-plan.json has no `one_idea` or `persistent_object`.")
            weak = [e.get("i") for e in plan.get("lines", []) if isinstance(e.get("score"), (int, float)) and e["score"] < 10]
            if weak:
                add("warn", "visual-plan", "script", f"Lines {weak} scored under 10 in the visual plan (weak pictures). Rework them or say why they stay.")
    if not vtags:
        add("blocker", "visual-tags", "script", "Script has no `visual_tags`: say which topic(s) the pictures are about before drawing them.")
    gen = [(i, l) for i, l in body if l["show"].get("kind") in generic]
    share = len(gen) / max(len(body), 1)
    if share > 0.25:
        add("blocker", "visual-generic", "card",
            f"{len(gen)} of {len(body)} lines ({share:.0%}) use generic cards ({', '.join(sorted({l['show']['kind'] for _, l in gen}))}). Limit is 25%. Draw pictures of what the line is about.")
    others = {k: v for k, v in all_scripts().items() if k != sid}
    for i, l in body:
        kind = l["show"].get("kind")
        if kind in generic:
            continue
        tags = set(kinds.get(kind, []))
        if not tags:
            add("blocker", "visual-unregistered", "card", f"Card kind '{kind}' is not in studio/src/visual_registry.json.", t=l["start"], line=i)
        elif vtags and not (tags & vtags):
            add("blocker", "visual-offtopic", "card", f"Card '{kind}' is about {sorted(tags)} but this video is about {sorted(vtags)}.", t=l["start"], line=i)
        used_in = sum(1 for d in others.values() if any(x["show"].get("kind") == kind for x in d["lines"]))
        if used_in >= 2:
            add("blocker", "visual-recycled", "card", f"Card '{kind}' is already used in {used_in} other videos. Draw a new picture for this topic.", t=l["start"], line=i)
    for i, l in body:
        text = l["cap"].lower()
        have = set(kinds.get(l["show"].get("kind"), [])) | set(reg["scenes"].get(l["scene"], []))
        for c in l["cast"]:
            have |= set(reg["cast"].get(c, []))
        for tag, pat in reg["keywords"].items():
            if re.search(pat, text, re.I) and tag not in have:
                add("blocker", "visual-keyword", "card",
                    f"Line says '{re.search(pat, text, re.I).group(0)}' but nothing on screen is about '{tag}' (card '{l['show'].get('kind')}', scene '{l['scene']}'). Show it: e.g. a robot for AI, a phone for WhatsApp.", t=l["start"], line=i)
    if vtags:
        for i, l in body:
            if len(str(l.get("visual", ""))) < 15:
                add("warn", "visual-brief", "script", f"Line {i} has no `visual` note (what the picture shows, in words).", t=l["start"], line=i)


def numbers_allowed(text):
    """Every number the script or facts state, as values. Handles 8,00,000 and '8 lakh' / '1 crore'."""
    vals = set()
    for m in re.finditer(r"(\d[\d,]*(?:\.\d+)?)\s*(lakh|lakhs|crore|crores|hazaar|k)?", text, re.I):
        v = float(m.group(1).replace(",", ""))
        unit = (m.group(2) or "").lower()
        v *= {"lakh": 1e5, "lakhs": 1e5, "crore": 1e7, "crores": 1e7, "hazaar": 1e3, "k": 1e3}.get(unit, 1)
        vals.add(v)
    return vals


def audio_stats(video):
    """One ffmpeg pass: integrated loudness, true peak, and silences."""
    r = sh(["ffmpeg", "-nostats", "-i", video, "-vn", "-af",
            "ebur128=peak=true,silencedetect=n=-45dB:d=0.7", "-f", "null", "-"])
    txt = r.stderr
    lufs = re.findall(r"I:\s+(-?\d+\.\d+) LUFS", txt)
    peak = re.findall(r"Peak:\s+(-?\d+\.\d+) dBFS", txt)
    starts = [float(x) for x in re.findall(r"silence_start: (-?\d+\.?\d*)", txt)]
    ends = [(float(a), float(b)) for a, b in re.findall(r"silence_end: (-?\d+\.?\d*) \| silence_duration: (-?\d+\.?\d*)", txt)]
    return (float(lufs[-1]) if lufs else None, float(peak[-1]) if peak else None, starts, ends)


def probe(video):
    r = sh(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate:format=duration",
            "-of", "json", video])
    d = json.loads(r.stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    a = any(s["codec_type"] == "audio" for s in d["streams"])
    num, den = (v.get("r_frame_rate", "0/1").split("/") + ["1"])[:2]
    return v.get("width"), v.get("height"), float(num) / max(float(den), 1), a, float(d["format"]["duration"])


def contact_sheet(sid, video, out, lines):
    frames = [int((l["start"] + l["end"]) / 2 * FPS) for l in lines]
    cols = min(7, len(frames))
    rows = math.ceil(len(frames) / cols)
    select = "+".join(f"eq(n\\,{n})" for n in frames)
    r = sh(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf",
            f"select='{select}',scale=216:384,tile={cols}x{rows}", "-frames:v", "1", str(out)])
    return r.returncode == 0


def beats_sheet(video, out, lines, dur):
    """Second sheet (beats.jpg): frame 0, each line's card once settled, and the last frame. One ffmpeg."""
    last = max(int(dur * FPS) - 2, 0)
    frames = [0]
    for i, l in enumerate(lines):
        t0 = 0.0 if i == 0 else lines[i - 1]["next"]
        frames.append(int(min(t0 + 0.5, (l["start"] + l["end"]) / 2) * FPS))
    frames.append(last)
    frames = sorted(set(frames))
    cols = min(7, len(frames))
    rows = math.ceil(len(frames) / cols)
    select = "+".join(f"eq(n\\,{n})" for n in frames)
    r = sh(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf",
            f"select='{select}',scale=216:384,tile={cols}x{rows}", "-frames:v", "1", str(out)])
    return r.returncode == 0


def raw_frames(video, nums, w=108, h=192):
    """The given frames (numbers, ascending) as small RGB byte strings. One ffmpeg."""
    select = "+".join(f"eq(n\\,{n})" for n in nums)
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf",
                        f"select='{select}',setpts=N/({FPS}*TB),scale={w}:{h}:flags=area",
                        "-frames:v", str(len(nums)), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True)
    size = w * h * 3
    return [r.stdout[i * size:(i + 1) * size] for i in range(len(r.stdout) // size)]


def fill_share(rgb, w=108, h=192):
    """Rough share of the middle band (rows 20% to 75%, clear of the chip, captions and bar) that differs from
    the picture's own background colour. High = cast and cards are on screen, low = empty background."""
    from collections import Counter
    rows = range(int(h * 0.20), int(h * 0.75))
    px = [(rgb[o], rgb[o + 1], rgb[o + 2]) for y in rows for o in (3 * (y * w + x) for x in range(w))]
    mode = Counter((r >> 4, g >> 4, b >> 4) for r, g, b in px).most_common(1)[0][0]
    members = [p for p in px if (p[0] >> 4, p[1] >> 4, p[2] >> 4) == mode]
    bg = [sum(c) / len(members) for c in zip(*members)]
    return sum(1 for p in px if max(abs(p[k] - bg[k]) for k in range(3)) > 40) / len(px)


def voiced_spans(wav):
    """(start, end) seconds of speech inside a line's wav: 20 ms windows above -40 dB of its peak,
    pauses shorter than 0.12 s stay inside one span."""
    with wave.open(str(wav)) as f:
        raw, sr, ch = f.readframes(f.getnframes()), f.getframerate(), f.getnchannels()
    samples = array.array("h", raw)[::ch]
    win = int(sr * 0.02)
    rms = [math.sqrt(sum(x * x for x in samples[i:i + win]) / win) for i in range(0, len(samples) - win, win)]
    peak = max(rms, default=0) or 1
    spans, cur = [], None
    for k, r in enumerate(rms):
        if r > peak * 0.01:
            t = k * 0.02
            if cur and t - cur[1] <= 0.12:
                cur[1] = t + 0.02
            else:
                if cur:
                    spans.append(tuple(cur))
                cur = [t, t + 0.02]
    if cur:
        spans.append(tuple(cur))
    return spans


def sfx_cues(lines):
    """Port of autoCues() in studio/src/kit/sfx.tsx. Keep the two in step.
    Returns (line index, sound, time in seconds, db override or None)."""
    out = []
    for i, l in enumerate(lines):
        t0 = 0.0 if i == 0 else lines[i - 1]["next"]
        if l.get("sfx") is False:
            continue
        if i > 0 and lines[i - 1].get("scene") != l.get("scene"):
            out.append((i, "whoosh", max(0.0, t0 - 0.05), None))
        kind = (l.get("show") or {}).get("kind", "none")
        if kind != "none":
            out.append((i, "sparkle" if kind == "endcard" else "pop", t0 + 0.14, None))
        for c in (l["sfx"] if isinstance(l.get("sfx"), list) else []):
            out.append((i, c.get("n"), t0 + c.get("at", 0.2), c.get("db")))
    return out


def pop_events(video, tl):
    """Port of the grouping and labels in tools/pop_scan.py (one low-resolution ffmpeg). Keep in step.
    Returns (events, end_t); an event is (t_start, t_end, peak_change, ratio, label)."""
    tools = str(ROOT / "tools")
    if tools not in sys.path:
        sys.path.insert(0, tools)
    from pop_scan import diffs
    d = diffs(video)
    if not d:
        return [], 0.0
    ls = tl["lines"]
    scene_cuts = [ls[i - 1]["next"] for i in range(1, len(ls)) if ls[i].get("scene") != ls[i - 1].get("scene")]
    line_starts = [ls[i - 1]["next"] for i in range(1, len(ls))]
    allowed = [p["t"] for p in tl.get("pops", [])]   # intended pops listed by the editor (timeline.json "pops")
    vals = [v for _, v in d]
    end_t = d[-1][0]
    hits = []
    for k, (t, v) in enumerate(d):
        med = statistics.median(vals[max(0, k - 15):k + 16])
        if v > max(POP_RATIO * med, POP_FLOOR):
            hits.append((t, v, v / (med or 1)))
    groups = []
    for h in hits:
        if groups and h[0] - groups[-1][-1][0] < 0.4:
            groups[-1].append(h)
        else:
            groups.append([h])
    events = []
    for ev in groups:
        t, v, r = max(ev, key=lambda x: x[1])
        t0 = ev[0][0]
        why = ("opening" if t0 < 0.6
               else "scene change" if any(-0.1 < t0 - c < 0.45 for c in scene_cuts)
               else "card pop" if any(-0.1 < t0 - c < 0.45 for c in line_starts)
               else "LAST FRAME" if t > end_t - 0.1 else "UNEXPLAINED")
        if why == "UNEXPLAINED" and any(-0.15 < t0 - pt < 0.45 for pt in allowed):
            why = "listed pop"
        events.append((t0, ev[-1][0], v, r, why))
    return events, end_t


def extra_checks(sid, video, tl, lines, dur, peak, add):
    """NEW WARNINGS ONLY (2026-10-31, from the Claude Code + YouTube Shorts guide; rules not approved by the owner yet).
    Never adds a blocker and never stops the audit: each group is guarded, a failure becomes one warning.
    Checks: features (flags in timeline.json), frame0 (empty first frame), last-frame (hard jump at the end),
    pop-scan (unexplained jumps), sfx (levels, big hits on words, peak), words (per-word times).
    Returns facts for audit.json."""
    facts = {}
    ft = tl.get("features") or {}
    facts["features"] = ft
    pub = ROOT / "studio" / "public" / sid

    def guard(name, fn):
        try:
            fn()
        except Exception as e:  # keep the audit alive
            add("warn", "extra-checks", "audit", f"New check '{name}' could not run: {type(e).__name__}: {e}")

    # features: typos and bad values
    def features():
        bad = sorted(set(ft) - KNOWN_FEATURES)
        if bad:
            add("warn", "features", "script", f"Unknown feature flag(s) {bad} in timeline.json. Known: {sorted(KNOWN_FEATURES)}. A typo turns nothing on.")
        if "camera" in ft and ft["camera"] not in CAMERA_STYLES:
            add("warn", "features", "script", f"features.camera is {ft['camera']!r}; use one of {sorted(CAMERA_STYLES)}.")
        if "sfxDb" in ft and (isinstance(ft["sfxDb"], bool) or not isinstance(ft["sfxDb"], (int, float))):
            add("warn", "features", "script", "features.sfxDb must be a number of dB (e.g. -3).")
        on = [k for k, v in ft.items() if v and k != "sfxDb"]
        if len(on) > 1:
            add("warn", "features", "script", f"{len(on)} features on ({', '.join(sorted(on))}). Plan is one per video, so a result can be traced to one cause.")
        if not ft.get("sfx") and any(isinstance(l.get("sfx"), list) and l["sfx"] for l in lines):
            add("warn", "features", "script", "Lines have an `sfx` list but features.sfx is off, so none of them plays.")
    guard("features", features)

    # frame 0: premise visible, not an empty background (guide rule: frame 0 states the premise)
    def frame0():
        mid = int((lines[0]["start"] + lines[0]["end"]) / 2 * FPS)
        fr = raw_frames(video, sorted({0, mid}))
        if len(fr) < 2:
            raise RuntimeError("could not read frame 0 and the first line's frame")
        f0, fm = fill_share(fr[0]), fill_share(fr[-1])
        facts["frame0_fill"] = round(f0, 3)
        facts["line0_fill"] = round(fm, 3)
        if f0 < 0.02 or (f0 < 0.10 and f0 < 0.5 * fm):
            note = ("features.frame0 is on but the frame is still empty (cast and card start at scale 0, see KIT.md). " if ft.get("frame0")
                    else "")
            add("warn", "frame0", "render",
                f"{note}Frame 0 looks mostly empty background (about {f0:.0%} of the middle band is drawn vs {fm:.0%} in line 0). "
                f"Frame 0 is the Instagram cover and the first thing a viewer sees: it should show the premise. Look at frame 0 in beats.jpg (proposed rule R-B).",
                t=0.0, line=0)
        if ft.get("frame0") and lines[0]["start"] > 0.3:
            add("warn", "frame0", "voice", f"features.frame0 is on but line 0 starts at {lines[0]['start']:.2f}s (lead-in {lines[0]['start']:.2f}s). First caption and voice should start by 0.3 s.", t=0.0, line=0)
    guard("frame0", frame0)

    # pop scan: last frame jump and unexplained jumps (one low-resolution ffmpeg)
    def pops():
        events, end_t = pop_events(video, tl)
        un = [e for e in events if e[4] == "UNEXPLAINED"]
        facts["pop_scan"] = {"events": len(events), "unexplained": len(un), "last_frame_jump": any(e[4] == "LAST FRAME" for e in events)}
        for t0, t1, v, r, why in events:
            if why == "LAST FRAME":
                add("warn", "last-frame", "render",
                    f"Hard jump on the last frame (change {v:.1f}, {r:.1f}x local median at {t0:.1f}s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.", t=t0)
        for t0, t1, v, r, why in un[:6]:
            add("warn", "pop-scan", "render",
                f"Unexplained sudden change at {t0:.2f}-{t1:.2f}s (change {v:.1f}, {r:.1f}x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id {sid}`.", t=t0)
        if len(un) > 6:
            add("warn", "pop-scan", "render", f"{len(un) - 6} more unexplained changes not listed. Run tools/pop_scan.py.")
    guard("pop-scan", pops)

    # sfx layer: names, files, levels, big hits not on words, peak (guide: no clipping, peak about -4 dBFS)
    def sfx():
        if not ft.get("sfx"):
            return
        cues = sfx_cues(lines)
        facts["sfx_cues"] = len(cues)
        if not cues:
            add("warn", "sfx", "script", "features.sfx is on but no cue is made (no cards, no scene changes, no per-line sfx). The layer is silent.")
        offset = ft.get("sfxDb", 0) if isinstance(ft.get("sfxDb", 0), (int, float)) and not isinstance(ft.get("sfxDb", 0), bool) else 0
        spans = {l["i"]: [(l["start"] + a, l["start"] + b) for a, b in voiced_spans(pub / f"line_{l['i']:02d}.wav")] for l in lines}
        for li, name, t, db in cues:
            if name not in SFX_DB:
                add("warn", "sfx", "script", f"Line {li} asks for unknown sound '{name}'. Sounds: {', '.join(sorted(SFX_DB))}.", t=t, line=li)
                continue
            if not (ROOT / "studio" / "public" / "_sfx" / f"{name}.wav").exists():
                add("warn", "sfx", "audio", f"studio/public/_sfx/{name}.wav is missing. Run `python3 channel/tools/make_sfx.py`.", t=t, line=li)
            level = (db if db is not None else SFX_DB[name]) + offset
            limit = SFX_BIG_MAX_DB if name in BIG_HITS else SFX_SMALL_MAX_DB
            if level > limit:
                add("warn", "sfx", "audio", f"'{name}' at {t:.1f}s plays at {level:.0f} dB, above {limit:.0f} dB. Effects must stay quieter than the voice. Lower its `db` or features.sfxDb, then tune by ear.", t=t, line=li)
            if name in BIG_HITS and any(a - 0.05 <= t <= b for ss in spans.values() for a, b in ss):
                add("warn", "sfx", "script", f"Big hit '{name}' at {t:.1f}s lands on spoken words. Put it in a pause (after the line's last word) or use a smaller sound.", t=t, line=li)
        if peak is not None and peak > -1.0:
            add("warn", "sfx", "audio", f"SFX layer is on and true peak is {peak:.1f} dBFS: the mix may clip. Lower features.sfxDb. Guide target: peak about -4 dBFS.")
        elif peak is not None and peak > SFX_PEAK_WARN:
            add("warn", "sfx", "audio", f"SFX layer is on and true peak is {peak:.1f} dBFS, hotter than the guide's about -4 dBFS. Lower features.sfxDb a little.")
    guard("sfx", sfx)

    # words: per-word caption times must match the caption
    def words():
        if not ft.get("words"):
            return
        for i, l in enumerate(lines):
            w = l.get("words")
            if not w:
                add("warn", "words", "script", f"features.words is on but line {i} has no `words`. Run `python3 channel/tools/word_times.py {sid}`; that line falls back to letter-count timing.", t=l["start"], line=i)
            elif len(w) != len(l["cap"].split()):
                add("warn", "words", "script", f"Line {i} has {len(w)} word times but the caption has {len(l['cap'].split())} words. Re-run word_times.py after any caption edit; the line falls back to letter-count timing.", t=l["start"], line=i)
            elif any(x["e"] < x["s"] for x in w) or any(b["s"] < a["s"] for a, b in zip(w, w[1:])):
                add("warn", "words", "script", f"Line {i} word times are out of order.", t=l["start"], line=i)
    guard("words", words)
    return facts


def video_kind(sid):
    """'story' or 'short', from the pipeline state (pipeline.py add --kind). Unknown ids count as 'short'."""
    try:
        return json.loads(PIPELINE_STATE.read_text())["videos"].get(sid, {}).get("kind", "short")
    except (OSError, ValueError, KeyError):
        return "short"


def audit(sid):
    script_path, video = find_script(sid), find_render(sid)
    if not script_path or not video:
        print(f"{sid}: no script or no render, skipped")
        return None
    script = json.loads(script_path.read_text())
    tl = json.loads((ROOT / "studio" / "public" / sid / "timeline.json").read_text())
    lines = tl["lines"]
    issues = []

    def add(sev, check, fix, msg, t=None, line=None):
        issues.append({"severity": sev, "check": check, "fix": fix, "time": t, "line": line, "message": msg})

    # 1. file facts
    w, h, fps, has_audio, dur = probe(video)
    kind = video_kind(sid)
    want = (1920, 1080) if kind == "film" else (1080, 1920)
    if (w, h) != want:
        add("blocker", "format", "render", f"Size is {w}x{h}, a {kind} needs {want[0]}x{want[1]}.")
    if abs(fps - FPS) > 0.5:
        add("blocker", "format", "render", f"Frame rate is {fps:.1f}, expected {FPS}.")
    if not has_audio:
        add("blocker", "audio", "render", "No audio track.")
    if kind in NEW_KINDS:
        lo, hi = (FILM_MIN_SECONDS, FILM_MAX_SECONDS) if kind == "film" else (EPICSHORT_MIN_SECONDS, EPICSHORT_MAX_SECONDS)
        if dur > hi:
            add("blocker", "length", "script", f"{kind} length {dur:.1f}s is over {hi:.0f}s. Cut or split it.")
        if dur < lo:
            add("blocker", "length", "script", f"{kind} length {dur:.1f}s is under {lo:.0f}s. Add beats; a {kind} needs at least {lo:.0f}s.")
    elif kind == "story":
        if dur > STORY_MAX_SECONDS:
            add("blocker", "length", "script", f"Story length {dur:.1f}s is over {STORY_MAX_SECONDS:.0f}s. Split it: the rest goes to the next part (pipeline.py add ... --part N). Do not cut the story to pass.")
        if dur < STORY_MIN_SECONDS:
            add("blocker", "length", "script", f"Story length {dur:.1f}s is under {STORY_MIN_SECONDS:.0f}s. Add beats to the script; a story needs at least {STORY_MIN_SECONDS:.0f}s.")
    else:
        if dur >= MAX_SECONDS:
            add("blocker", "length", "script", f"Length {dur:.1f}s is not under {MAX_SECONDS:.0f}s. Motivation and small videos must be under 50s. Cut a line.")
        if dur < MIN_SECONDS:
            add("warn", "length", "script", f"Length {dur:.1f}s is under {MIN_SECONDS:.0f}s. Thin for a Short.")
    # Shloka rule (owner, 2026-11-18, PRINCIPLES 45): every film and Short speaks a shloka from the text it tells. Teasers are exempt.
    if kind in NEW_KINDS and not str(sid).startswith("teaser"):
        sl = [l for l in script.get("lines", []) if l.get("chant")]
        if not sl:
            add("blocker", "no-shloka", "script", "No shloka line (\"chant\": true). Every film and Short must speak a verse from the text this story comes from, with its source in \"cap\" (e.g. Valmiki Ramayana 6.18.33).")
        elif not all((l.get("cap") or "").strip() for l in sl):
            add("blocker", "no-shloka", "script", "A shloka line has no source in \"cap\". Name the text, book and verse.")
    # Film opening order (owner, 2026-11-28; PRINCIPLES 29/42/45/67): title's question by 0:10, shloka after the hook,
    # no "pichhli katha" in the first 60 s. Uses the real line times from timeline.json. Films made before the rule are exempt.
    if kind == "film" and not str(sid).startswith("teaser") and not str(sid).startswith(OLD_OPENING_FILMS):
        try:
            sys.path.insert(0, str(ROOT / "tools"))
            import leela_script_check
            for sev, _lid, msg in leela_script_check.film_opening(lines):
                add("blocker" if sev == "BLOCKER" else "warn", "film-opening", "script", msg)
        except Exception as e:  # the check must never break the audit itself
            add("warn", "film-opening", "script", f"film opening check could not run: {e}")
    # Motion tool (owner, 2026-11-21, PRINCIPLES 58-61): every pose on the floor, nothing floating or sinking; people drawn with <Actor>.
    if kind in NEW_KINDS:
        try:
            sys.path.insert(0, str(ROOT / "tools"))
            import motion_check
            for sev, msg in motion_check.check(sid)[0]:
                add(sev, "motion", "editor", msg)
        except Exception as e:  # the check must never break the audit itself
            add("warn", "motion", "editor", f"motion_check could not run: {e}")
    # Shloka check (owner, 2026-11-30, PRINCIPLES 76): every chant line has a ShlokaCard, a full hold (0.42 s x words),
    # a highlight tied to the voice window; clips under 0.30 s per word are warnings.
    if kind in NEW_KINDS:
        try:
            sys.path.insert(0, str(ROOT / "tools"))
            import shloka_check
            for sev, msg in shloka_check.check(sid)[0]:
                add("blocker" if sev == "FAIL" else "warn", "shloka", "editor", msg)
        except Exception as e:  # the check must never break the audit itself
            add("warn", "shloka", "editor", f"shloka_check could not run: {e}")
    # Voice overlap (owner, 2026-11-30, PRINCIPLES 79): no two voice segments overlap; a female-spoken shloka or line plays
    # once in the female voice (no Knox copy); no female voice on a male or narrator line.
    if kind in NEW_KINDS:
        try:
            sys.path.insert(0, str(ROOT / "tools"))
            import voice_overlap_check
            for sev, msg in voice_overlap_check.check(sid)[0]:
                add("blocker" if sev == "FAIL" else "warn", "voice-overlap", "editor", msg)
        except Exception as e:  # the check must never break the audit itself
            add("warn", "voice-overlap", "editor", f"voice_overlap_check could not run: {e}")
    if abs(dur - tl["duration"]) > 1.0:
        add("blocker", "sync", "render", f"Video is {dur:.1f}s but timeline says {tl['duration']:.1f}s. Render is stale.")
    title_name = re.sub(r"( v\d+)?\.mp4$", ".mp4", re.sub(r"^\d+ - ", "", pathlib.Path(video).name))
    if not any((MOVIES / sub / title_name).exists() for sub in ("ready", "uploaded")):
        add("warn", "delivery", "copy", f"Not in {MOVIES}/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.")

    # Two outros (owner, 2026-11-29, PRINCIPLES 73): a new film/Short ships as <name>-yt.mp4 (subscribe outro) and
    # <name>-fb.mp4 (follow outro), made by studio/render_two_outros.py. Videos finished before the rule are exempt.
    if kind in NEW_KINDS and not str(sid).startswith(TWO_OUTRO_EXEMPT):
        stem = pathlib.Path(title_name).stem
        places = [pathlib.Path(video).parent] + [MOVIES / sub for sub in ("ready", "uploaded")]
        for tag, what in (("yt", "YouTube (subscribe outro)"), ("fb", "Facebook/Instagram (follow outro)")):
            if not any(glob.glob(str(p / f"*{stem}*-{tag}.mp4")) or glob.glob(str(p / f"{sid}-{tag}.mp4")) for p in places):
                add("blocker", "two-outros", "render", f"No -{tag}.mp4 file for {what}. Rule 73: render once with studio/render_two_outros.py, ship <name>-yt.mp4 and <name>-fb.mp4.")

    # Ready-folder guardrail (owner, 2026-10-31, PRINCIPLES.md rule 14): a video in ready/ needs a metadata entry.
    if (MOVIES / "ready" / title_name).exists():
        try:
            sys.path.insert(0, str(ROOT / "tools"))
            import ready_guard
            for prob in ready_guard.check(title_name):
                add("blocker", "ready-metadata", "metadata", f"In ready/ without metadata: {prob}. Rule 14: write the entry in metadata/weekNN.md.")
        except ImportError:
            pass

    # Thumbnail guardrail (owner, 2026-10-30, PRINCIPLES.md rule 12): no YouTube video without a proper,
    # eye-catching, captioned thumbnail. thumbs/<id>.png is made by tools/make_thumbs.py from its SPEC.
    # PAUSED 2026-11-01 (owner): thumbnail rule 12 is not a blocker until the owner verifies the YouTube phone.
    # Set THUMBNAIL_RULE_PAUSED = False to restore rule 12 as a blocker.
    THUMBNAIL_RULE_PAUSED = True
    # Restructure 2026-11-12 (CP6, owner agreed): the pause no longer applies to a long film: it needs a 1280x720 thumbnail.
    TSEV = "blocker" if kind == "film" else ("warn" if THUMBNAIL_RULE_PAUSED else "blocker")
    THUMB_SIZE = (1280, 720) if kind == "film" else (1080, 1920)
    thumb = ROOT / "thumbs" / f"{sid}.png"
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        from make_thumbs import SPEC as THUMB_SPEC
    except Exception:
        THUMB_SPEC = {}
    if not thumb.exists():
        add(TSEV, "thumbnail", "thumbnail", f"No thumbnail at thumbs/{sid}.png. Add a headline for this id to SPEC in tools/make_thumbs.py and run it. No video goes on YouTube without a captioned thumbnail.")
    else:
        tw, th = (lambda r: tuple(int(x) for x in r.split("x")))(sh(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=s=x:p=0", str(thumb)]).stdout.strip())
        if (tw, th) != THUMB_SIZE:
            add(TSEV, "thumbnail", "thumbnail", f"Thumbnail is {tw}x{th}, a {kind} thumbnail is {THUMB_SIZE[0]}x{THUMB_SIZE[1]}.")
        if thumb.stat().st_size > 2 * 1024 * 1024:
            add(TSEV, "thumbnail", "thumbnail", "Thumbnail is over 2 MB, YouTube refuses it.")
        spec = THUMB_SPEC.get(sid)
        if not spec:
            add(TSEV, "thumbnail", "thumbnail", f"{sid} has no headline in SPEC (tools/make_thumbs.py), so the thumbnail text is not recorded.")
        else:
            words = [x.replace("*", "") for x in spec[0]]
            if kind not in NEW_KINDS and re.search(r"[\u0900-\u097F]", " ".join(words) + spec[1]):
                add(TSEV, "thumbnail", "thumbnail", "Thumbnail text has Devanagari. It must be Roman Hinglish.")
            if len(words) > 4 or max(len(x) for x in words) > 12 or sum(len(x.split()) for x in words) > 7:
                add(TSEV, "thumbnail", "thumbnail", "Thumbnail headline is too long to read at a glance: at most 4 lines, 12 characters a line, 7 words.")
            if thumb.stat().st_mtime < script_path.stat().st_mtime - 1:
                add("warn", "thumbnail", "thumbnail", "Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.")

    # 2. script and timeline
    rates = []
    for l in lines:
        n = len(re.sub(r"\s", "", l["say"]))
        rates.append(n / max(voiced_seconds(ROOT / "studio" / "public" / sid / f"line_{l['i']:02d}.wav"), 0.1))
    # Owner 2026-11-02: rule 3 (closing-line speed) is skipped when the voice is Gemini (Knox): Gemini ignores `mood`,
    # so the closing line cannot be sped up. On Edge Madhur it stays a blocker: raise the mood and rebuild the voice.
    try:
        gemini_voice = json.loads((ROOT / "studio" / "public" / sid / "timeline.json").read_text(encoding="utf-8")).get("voice_engine") == "gemini"
    except (OSError, ValueError):
        gemini_voice = False
    if len(lines) >= 3 and not gemini_voice:
        med = statistics.median(rates[:-1])
        closing = rates[-1]
        ratio = closing / med if med else 0
        if ratio < CLOSING_FASTER_BY:
            add("blocker", "closing-line", "voice",
                f"Closing line speed is {closing:.1f} chars per voiced second vs median {med:.1f} ({ratio:.2f}x). Needs {CLOSING_FASTER_BY}x or more. "
                f"Raise its mood (now {lines[-1].get('mood')}).", t=lines[-1]["start"], line=len(lines) - 1)
    if kind not in NEW_KINDS and "Kal se behtar" not in lines[-1]["cap"]:
        add("blocker", "closing-line", "script", "Last line is not 'Roz 1 minute. Kal se behtar.'", line=len(lines) - 1)
    if kind == "epicshort" and not script.get("film_pointer"):
        add("blocker", "film-pointer", "script", "An epic Short must end by pointing to its film: set \"film_pointer\" (the film's title) in the script JSON and say it in the last line.")
    for i, l in enumerate(lines):
        gap = l["next"] - l["end"]
        if gap > MAX_GAP:
            add("warn", "pacing", "voice", f"Pause after line {i} is {gap:.1f}s, long.", t=l["end"], line=i)
        for word in l["cap"].split():
            if len(word.strip(".,?!")) > MAX_CAP_WORD:
                add("warn", "caption", "script", f"Caption word '{word}' is over {MAX_CAP_WORD} chars, will run off the edge.", t=l["start"], line=i)
        if kind not in NEW_KINDS and re.search(r"[\u0900-\u097F]", l["cap"]):
            add("blocker", "caption", "script", f"Line {i} caption has Devanagari. Captions must be Roman Hinglish.", t=l["start"], line=i)
    for i, l in enumerate(lines):
        for c in caption_chunks(l["cap"]):
            if len(c) > 16 and " " in c:
                add("warn", "caption", "script", f"Caption chunk '{c}' is {len(c)} chars (limit 16): will wrap to 2 lines.", t=l["start"], line=i)
    # Hinglish rule (owner, 2026-10-30): everything the viewer reads is Roman letters.
    # `say` is the spoken text for the voice engine and is allowed to be Devanagari.
    for i, l in enumerate(lines):
        for text in strings_in(l.get("show", {})):
            if kind not in NEW_KINDS and DEVANAGARI.search(text):
                add("blocker", "hinglish-onscreen", "card",
                    f"Card '{l['show'].get('kind')}' draws Devanagari on screen: '{text[:40]}'. Rewrite it in Roman Hinglish.",
                    t=l["start"], line=i)
    # Titles, descriptions and tags in metadata/weekNN.md for this Short.
    prefix = sid.split("-")[0]
    for mf in sorted((ROOT / "metadata").glob("week[0-9][0-9].md")):
        for sec in re.split(r"(?m)^## ", mf.read_text()):
            if not sec.startswith(prefix + " "):
                continue
            if kind not in NEW_KINDS and DEVANAGARI.search(sec):
                bad = next(r for r in sec.splitlines() if DEVANAGARI.search(r))
                add("blocker", "hinglish-metadata", "script", f"{mf.name} has Devanagari: '{bad.strip()[:60]}'. Title, description and tags must be Roman Hinglish.")
            if kind in NEW_KINDS:
                # Growth recovery 2026-11-28 (PRINCIPLES 64-70): title is Hinglish/Hindi FIRST (replaces the 2026-11-12
                # "English line | Devanagari line" format, which put 85%+ Indian viewers behind an English line).
                tline = next((r for r in sec.splitlines() if r.startswith("- Title:")), "")
                if not tline:
                    add("blocker", "title-missing", "metadata", f"{mf.name}: no '- Title:' line.")
                else:
                    ttext = tline[len("- Title:"):].strip()
                    first = ttext.split("|")[0]
                    if re.match(r"(?i)(why|how|what|who|when|where|which|whose)\b", ttext):
                        add("blocker", "title-english-first", "metadata", f"{mf.name}: title starts with English GK phrasing ('Why/What/Who...'). Lead with Hinglish/Hindi adult drama, e.g. 'Kumbhakarna Ne Jagte Hi Ravan Ko Gaddar Kyun Kaha? | Valmiki Ramayan'. Found: '{ttext[:70]}'.")
                    elif not DEVANAGARI.search(first) and not re.search(r"(?i)\b(ne|ko|ka|ki|ke|kyun|kya|kaun|kaise|hai|tha|thi|se|par|mein|nahi)\b", first):
                        add("warn", "title-english-first", "metadata", f"{mf.name}: first part of the title looks English. Lead with Hinglish/Hindi. Found: '{ttext[:70]}'.")
                kidline = next((r for r in sec.splitlines() if re.search(r"(?i)\b(cartoons?|kids?|animation|animated)\b", r) and not re.search(r"(?i)made for kids", r)), "")
                if kidline:
                    add("blocker", "metadata-kids-words", "metadata", f"{mf.name}: 'cartoon/kids/animation' in title, description or tags pulls us into the kids-cartoon feed: '{kidline.strip()[:60]}'.")
                if "Source:" not in sec:
                    add("warn", "metadata-source", "metadata", f"{mf.name}: description has no 'Source:' line (text and kaand, for example Valmiki Ramayana, Yuddha Kanda).")
                if kind == "film" and "Chapters" not in sec:
                    add("blocker", "metadata-chapters", "metadata", f"{mf.name}: a film description needs a 'Chapters' list with timestamps (0:00 first).")
    visual_checks(sid, script, [dict(l, **{"visual": sl.get("visual", "")}) for l, sl in zip(lines, script["lines"])], add)
    tail = tl["duration"] - lines[-1]["end"]
    if tail > 2.5:
        add("warn", "pacing", "render", f"{tail:.1f}s of dead air after the last line.")

    # 3. numbers on cards must come from the script or the stated facts
    haystack = " ".join(l["say"] + " " + l["cap"] for l in lines) + " " + script.get("facts", "")
    allowed = numbers_allowed(haystack)
    for i, l in enumerate(lines):
        # castH is a narrator height in pixels (layout field), not a number the viewer reads
        for num in numbers_in({k: v for k, v in l.get("show", {}).items() if k not in ("kind", "castH")}):
            if abs(float(num)) > 1 and float(num) not in allowed:
                big = float(num) > 10
                add("blocker" if big else "warn", "invented-number", "card",
                    f"Card shows '{num}' but it is not in the script or facts. "
                    + ("Never invent numbers (rule)." if big else "Small number: check it is a count of drawn items or an ordinal from the line."),
                    t=l["start"], line=i)

    # 4. audio (one ffmpeg)
    lufs, peak, starts, ends = audio_stats(video)
    if lufs is None:
        add("warn", "audio", "audit", "Could not measure loudness.")
    else:
        if abs(lufs - LUFS_TARGET) > LUFS_TOL:
            add("blocker", "loudness", "audio", f"Loudness {lufs:.1f} LUFS vs target {LUFS_TARGET:.0f} +/-{LUFS_TOL:.0f}.")
        if peak is not None and peak > -1.0:
            add("warn", "loudness", "audio", f"True peak {peak:.1f} dBFS is above -1.0, may clip on phones.")
    for s, d in ends:
        if d > MAX_GAP and s - d > 0.5 and s < dur - 1.0:
            add("warn", "silence", "audio", f"{d:.1f}s of near-silence at {s - d:.1f}s.", t=s - d)

    # 4b. new warnings from the guide's QA method (warnings only, see extra_checks)
    extra = extra_checks(sid, video, tl, lines, dur, peak, add)

    # 5. frames, for the vision review step
    out_dir = ROOT / "audit" / sid
    out_dir.mkdir(parents=True, exist_ok=True)
    sheet_ok = contact_sheet(sid, video, out_dir / "sheet.jpg", lines)
    try:
        beats_ok = beats_sheet(video, out_dir / "beats.jpg", lines, dur)
    except Exception:
        beats_ok = False

    blockers = [i for i in issues if i["severity"] == "blocker"]
    result = {
        "id": sid, "video": video, "audited_at": time.strftime("%Y-%m-%d %H:%M:%S"),
        "render_mtime": pathlib.Path(video).stat().st_mtime,
        "facts": {"duration": round(dur, 2), "lufs": lufs, "true_peak": peak,
                  "closing_chars_per_s": round(rates[-1], 2), "median_chars_per_s": round(statistics.median(rates[:-1]), 2), **extra},
        "sheet": str(out_dir / "sheet.jpg") if sheet_ok else None,
        "beats_sheet": str(out_dir / "beats.jpg") if beats_ok else None,
        "nudges": 0,
        "frame_review": "pending",  # the auditor agent fills this in from sheet.jpg
        "verdict": "FAIL" if blockers else "PASS (measured checks)",
        "issues": issues,
    }
    prev_path = out_dir / "audit.json"
    if prev_path.exists():
        try:
            prev = json.loads(prev_path.read_text())
        except ValueError:
            prev = {}
        # Same render as the last audit and its frame review is done: keep that review (and its findings)
        # instead of throwing it away, so re-auditing an unchanged video does not reopen it.
        if prev.get("render_mtime") == result["render_mtime"] and prev.get("frame_review") == "done":
            measured = {"format", "audio", "length", "sync", "delivery", "closing-line", "pacing", "caption", "invented-number",
                        "hinglish-onscreen", "hinglish-metadata", "loudness", "silence", "thumbnail",
                        "features", "frame0", "last-frame", "pop-scan", "sfx", "words", "extra-checks", "ready-metadata"}
            kept = [i for i in prev.get("issues", []) if i["check"] not in measured and not i["check"].startswith("visual-")]
            result["issues"] += kept
            result["frame_review"] = "done"
            result["nudges"] = prev.get("nudges", 0)
            blockers_now = [i for i in result["issues"] if i["severity"] == "blocker"]
            result["verdict"] = "FAIL" if blockers_now else "PASS"
    (out_dir / "audit.json").write_text(json.dumps(result, indent=1, ensure_ascii=False))
    md = [f"# Audit {sid}: {result['verdict']}", f"Video: `{video}`", "",
          f"Length {dur:.1f}s, loudness {lufs} LUFS (target {LUFS_TARGET:.0f}), closing line {rates[-1]:.1f} vs median {statistics.median(rates[:-1]):.1f} chars/s.",
          "Features on: " + (", ".join(f"{k}={v}" for k, v in (tl.get("features") or {}).items() if v) or "none") +
          (f". Pop scan: {extra['pop_scan']['events']} events, {extra['pop_scan']['unexplained']} unexplained." if "pop_scan" in extra else "") +
          (f" Frame 0 fill {extra['frame0_fill']:.0%} vs line 0 {extra['line0_fill']:.0%}." if "frame0_fill" in extra else "") +
          " Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).", ""]
    md += [f"- **{i['severity']}** [{i['check']}] fix in `{i['fix']}`" + (f" at {i['time']:.1f}s" if i["time"] is not None else "") + f": {i['message']}" for i in issues] or ["- No issues from measured checks."]
    (out_dir / "audit.md").write_text("\n".join(md) + "\n")
    print(f"{sid}: {result['verdict']}, {len(blockers)} blockers, {len(issues) - len(blockers)} warnings -> audit/{sid}/audit.md")
    return result


def hook():
    """Stop hook. Runs when Claude is about to end a turn. Audits any render that is new or changed,
    then blocks the stop (with instructions) while a Short has blockers or an unreviewed frame sheet.
    At most 2 nudges per render, so it can never loop forever."""
    try:
        sys.stdin.read()
    except Exception:
        pass
    todo = []
    for sid in all_ids():
        video = find_render(sid)
        if not video:
            continue
        path = ROOT / "audit" / sid / "audit.json"
        mtime = pathlib.Path(video).stat().st_mtime
        prev = json.loads(path.read_text()) if path.exists() else None
        if not prev or prev.get("render_mtime") != mtime:
            audit(sid)
            prev = json.loads(path.read_text())
        if prev["verdict"] == "FAIL" or prev["frame_review"] == "pending":
            if prev.get("nudges", 0) < 2:
                prev["nudges"] = prev.get("nudges", 0) + 1
                path.write_text(json.dumps(prev, indent=1, ensure_ascii=False))
                todo.append((sid, prev))
    if not todo:
        return
    lines = []
    for sid, r in todo:
        n_block = sum(1 for i in r["issues"] if i["severity"] == "blocker")
        if r["verdict"] == "FAIL":
            lines.append(f"- {sid}: FAIL, {n_block} blockers. Follow channel/agents/editor-handoff.md using channel/audit/{sid}/audit.md, then re-audit.")
        else:
            lines.append(f"- {sid}: measured checks passed, frame review pending. Spawn a fresh subagent with channel/agents/auditor.md for this id.")
    print(json.dumps({"decision": "block", "reason": "Auditor: new renders are not cleared yet.\n" + "\n".join(lines) +
                      "\nDo this before telling the owner the videos are done."}))


def all_ids():
    return sorted(pathlib.Path(p).stem for p in glob.glob(str(ROOT / "scripts" / "week*" / "*.json")))


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    if args[0] == "--hook":
        hook()
        return
    if args[0] in ("--all", "--pending"):
        ids = all_ids()
    else:
        ids = [args[0]]
    bad = False
    for sid in ids:
        if args[0] == "--pending":
            prev = ROOT / "audit" / sid / "audit.json"
            video = find_render(sid)
            if prev.exists() and video and json.loads(prev.read_text()).get("render_mtime") == pathlib.Path(video).stat().st_mtime:
                continue
        res = audit(sid)
        bad = bad or (res is not None and res["verdict"] == "FAIL")
    sys.exit(1 if bad else 0)


main()
