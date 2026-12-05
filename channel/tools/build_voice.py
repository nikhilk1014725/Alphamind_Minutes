#!/usr/bin/env python3
"""Build the voice track + timeline for one Short from its script JSON.

Each line is spoken separately (its own pace), then joined with natural pauses
and cleaned up (EQ, gentle compression, dry presence, loudness -14 LUFS).
Speaking line-by-line gives exact start/end times for every line, which drive
scene cuts, on-screen examples and captions in the Remotion studio.

Engines:
  edge   - Microsoft neural voices via edge-tts (free, no key)
  sarvam - Sarvam Bulbul v3 (needs SARVAM_API_KEY; ~Rs 3 per 1,000 chars)
  gemini - Gemini 3.8 Flash TTS (key in channel/.gemini_api_key or GEMINI_API_KEY; free tier, else
           about $0.00225 per 10 s of audio until 2026-12-31, $0.0045 after). Owner's pick, 2026-10-31:
           voice "Knox" (male, warm and conversational), style "Friendly". The model detects Hindi itself.

  kokoro - Kokoro-82M, local and free. REJECTED by the owner's ear on 2026-10-31 (D21); kept only for tests.
  gemini_or_edge - the owner's policy (D22): try Gemini free tier first (one request); if it is not available
           (daily cap, no key, network, bad audio) use Edge Madhur. Script: "voice": {"engine": "gemini_or_edge",
           "name": "auto", "fallback": "hi-IN-MadhurNeural"}. The printed line says which engine was used.

Usage: build_voice.py <script.json> [--engine edge|sarvam|gemini|kokoro] [--voice NAME]
Writes: studio/public/<id>/{line_NN.wav, voice.wav, music.wav, timeline.json}
"""
import argparse
import base64
import hashlib
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave

ROOT = pathlib.Path(__file__).resolve().parent.parent
RATE = 48000
LEAD_IN = 0.35            # silence before the first line
TAIL = 0.9                # hold after the last line
BASE_RATE = int(os.environ.get("EDGE_BASE_RATE", "8"))   # edge-tts base speed, percent (epic films: EDGE_BASE_RATE=-8, slower and graver)
EDGE_PITCH = os.environ.get("EDGE_PITCH", "-2")           # Hz (epic films: EDGE_PITCH=-4)
CLEANUP = ",".join([
    "highpass=f=70",
    "equalizer=f=250:t=q:w=1:g=-2",        # less boxy
    "equalizer=f=3500:t=q:w=1.2:g=3",      # presence, clearer consonants
    "acompressor=threshold=-20dB:ratio=3:attack=5:release=80",
    "loudnorm=I=-14:TP=-1.5:LRA=7",
])


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *args], check=True)


def pause_after(line, nxt):
    if "pause_after" in line:                 # script can set the gap (seconds) after this line
        return float(line["pause_after"])
    text = line["say"].strip()
    gap = 0.22
    if text.endswith(("?", "!")):
        gap = 0.42
    if nxt and nxt.get("scene") != line.get("scene"):
        gap += 0.12
    return gap


# Delivery styles for Edge (added 2026-11-12, "viral style guide"): a line may carry "style": one of these.
# (rate delta %, pitch delta Hz, volume %). dread = slow, low, heavy; whisper = quiet and slow; roar = loud, low, a touch fast;
# hush = soft after a shock; punch = short sharp one-word beat. No style = the base voice.
EDGE_STYLES = {
    "dread":   (-16, -9, "-0%"),
    "whisper": (-12, -4, "-38%"),
    "roar":    (4, -7, "+30%"),
    "hush":    (-10, 2, "-22%"),
    "punch":   (-6, -3, "+12%"),
}


def speak_edge(text, voice, mood, out_mp3, style=None):
    rate = BASE_RATE + int(mood.rstrip("%") or 0)
    pitch, vol = int(EDGE_PITCH), "+0%"
    if style in EDGE_STYLES:
        dr, dp, vol = EDGE_STYLES[style]
        rate += dr
        pitch += dp
    for attempt in range(4):    # edge-tts is a network service; retry a flaky line
        r = subprocess.run(["edge-tts", "--voice", voice, f"--rate={rate:+d}%", f"--pitch={pitch:+d}Hz", f"--volume={vol}",
                            "--text", text, "--write-media", str(out_mp3)])
        if r.returncode == 0:
            return
        time.sleep(2 + attempt * 2)
    raise subprocess.CalledProcessError(r.returncode, "edge-tts")


def speak_sarvam(text, voice, mood, out_wav):
    key = os.environ.get("SARVAM_API_KEY")
    if not key:
        sys.exit("set SARVAM_API_KEY first")
    pace = round(1.0 + int(mood.rstrip("%") or 0) / 100, 2)
    body = json.dumps({"text": text, "language_code": "hi-IN", "speaker": voice or "shubh",
                       "model": "bulbul:v3", "pace": pace,
                       "speech_sample_rate": 48000}).encode()
    req = urllib.request.Request("https://api.sarvam.ai/text-to-speech", data=body,
                                 headers={"api-subscription-key": key,
                                          "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        out_wav.write_bytes(base64.b64decode(json.load(r)["audios"][0]))


GEMINI_STYLE = "Warm and neutral delivery with micro-pauses"   # AI Studio's "Friendly" preset text
GEMINI_BOUNDARY = os.environ.get("GEMINI_BOUNDARY", "<long pause> <long pause>")   # tag put after every line; "" to switch it off
GEMINI_GAP = float(os.environ.get("GEMINI_GAP", "0"))           # one request per video, so no spacing is needed


KOKORO_PY = pathlib.Path(os.environ.get("KOKORO_PY", "~/.venvs/mlx-tts/bin/python")).expanduser()


def kokoro_all(lines, voice, tmp):
    """Local and free: one model load, one wav per line. Needs the venv at ~/.venvs/mlx-tts."""
    if not KOKORO_PY.exists():
        sys.exit(f"Kokoro venv missing: {KOKORO_PY} (see decision D20)")
    outs = [tmp / f"kokoro_{i:02d}.wav" for i in range(len(lines))]
    job = tmp / "kokoro_job.json"
    job.write_text(json.dumps({"voice": voice or "hm_omega", "lang": "h", "speed": 1.0,
                               # the line's mood (e.g. "+22%") becomes Kokoro speed 1.22, so the closing line still speeds up
                               "lines": [{"text": ln["say"], "out": str(o),
                                          "speed": round(1 + int(ln.get("mood", "+0%").rstrip("%")) / 100, 2)}
                                         for ln, o in zip(lines, outs)]},
                              ensure_ascii=False), encoding="utf-8")
    subprocess.run([str(KOKORO_PY), str(pathlib.Path(__file__).with_name("kokoro_worker.py")), str(job)],
                   check=True, stdout=subprocess.DEVNULL)
    return outs


def gemini_key():
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        try:
            key = (ROOT / ".gemini_api_key").read_text().strip()
        except OSError:
            key = ""
    if not key:
        sys.exit("No Gemini key: put it on one line in channel/.gemini_api_key (or set GEMINI_API_KEY)")
    return key


def gemini_voice_for(spec, voice_arg):
    """('voice id', 'style') for a script: --voice or the script's name wins; 'auto' maps the topic via tools/voices.json."""
    table = json.loads((ROOT / "tools" / "voices.json").read_text(encoding="utf-8"))
    pick = table.get(spec.get("topic"), table["default"])
    name = voice_arg or spec.get("voice", {}).get("name")
    if not name or name == "auto":
        return pick["voice"], pick["style"]
    return name, spec.get("voice", {}).get("style") or pick["style"]


def speak_gemini(text, voice, style, out_wav, ctx=None):
    """One request -> 24 kHz mono WAV. Never prints the key.
    Every HTTP attempt is written to stats/gemini_calls.jsonl (tools/gemini_log.py), and the call is refused
    when today's budget (GEMINI_DAILY_LIMIT, default 10) is already used, unless GEMINI_FORCE=1.
    See the count with: python3 channel/tools/gemini_calls.py"""
    import gemini_log
    ctx = dict(ctx or {})
    gemini_log.guard(1, ctx.get("video", "?"))
    key = gemini_key()
    models_to_try = [os.environ.get("GEMINI_MODEL", "gemini-3.8-flash-tts")]
    if "gemini-3.8-flash-lite-tts" not in models_to_try:
        models_to_try.append("gemini-3.8-flash-lite-tts")

    def log(model, status, code=None, note=""):
        gemini_log.record({**ctx, "voice": voice, "model": model, "chars": len(text),
                           "status": status, "code": code, "note": note[:160]})

    data = None
    last_err = None
    for model in models_to_try:
        body = json.dumps({
            "model": model,
            "input": [{"type": "user_input", "content": [{
                "type": "text", "text": text,
                "annotations": [{"type": "speech_metadata", "style": style or GEMINI_STYLE}]}]}],
            "response_format": {"type": "audio"},
            "generation_config": {"speech_config": [{"voice": voice or "en-us-knox"}]},
        }).encode()
        req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/interactions", data=body,
                                     headers={"x-goog-api-key": key, "Content-Type": "application/json"})
        for attempt in range(8):
            try:
                with urllib.request.urlopen(req, timeout=int(os.environ.get('GEMINI_TIMEOUT', '900'))) as r:
                    data = json.load(r)
                log(model, "ok", 200)
                last_err = None
                break
            except urllib.error.HTTPError as e:
                msg = e.read().decode("utf-8", "ignore")[:300].replace(key, "<key>")
                last_err = e
                log(model, "daily_cap" if (e.code == 429 and "per day" in msg) else ("rate_limit" if e.code == 429 else "error"), e.code, msg)
                if e.code == 429 and "per day" in msg:
                    print(f"  Model {model} hit daily rate limit, trying next model...", flush=True)
                    break
                if e.code == 429 and attempt < 7:
                    m = re.search(r"retry in (\d+)", msg)
                    wait = int(m.group(1)) + 2 if m else 25
                    print(f"  rate limit, waiting {wait}s (attempt {attempt + 1}/8)", flush=True)
                    time.sleep(wait)
                    continue
                sys.exit(f"Gemini TTS error {e.code}: {msg}")
        if data is not None:
            break

    if data is None and last_err is not None:
        sys.exit(f"Gemini TTS all models exhausted. Last error: {last_err}")
    time.sleep(GEMINI_GAP)                          # stay under the free-tier limit; set GEMINI_GAP=0 on a paid key
    blocks =[c for s in data.get("steps", []) if s.get("type") == "model_output"
              for c in s.get("content", []) if c.get("type") == "audio"]
    if not blocks:
        sys.exit("Gemini TTS returned no audio block")
    out_wav.write_bytes(base64.b64decode(blocks[-1]["data"]))


def unit_text(lines):
    """The exact text one request reads: the lines joined by the pause tag."""
    return f" {GEMINI_BOUNDARY}\n".join(l["say"].strip() for l in lines) if GEMINI_BOUNDARY else "\n".join(l["say"].strip() for l in lines)


def unit_hash(lines, voice, style):
    """Cache key of one request (text + voice + style). tools/voice_batch.py writes caches with the same key."""
    return hashlib.sha256(json.dumps([unit_text(lines), voice, style], ensure_ascii=False).encode()).hexdigest()[:16]


def gemini_full(spec, lines, voice, style, out, tag=""):
    """ONE request for the whole script (free tier: 10 requests a day). Cached by a hash of text+voice+style,
    so re-running the build never spends another request unless the words, voice or style changed.
    tools/voice_batch.py can fill this cache for several videos with ONE request (then this spends none)."""
    text = unit_text(lines)
    h = unit_hash(lines, voice, style)
    full, meta = out / f"gemini_full{tag}.wav", out / f"gemini_full{tag}.json"
    if full.exists() and meta.exists() and json.loads(meta.read_text()).get("hash") == h:
        print("Gemini: reusing cached audio (no request spent)", flush=True)
        return full
    print(f"Gemini: 1 request for the whole script ({len(text)} characters, voice {voice})", flush=True)
    speak_gemini(text, voice, style, full, ctx={"video": spec.get("id", "?"), "unit": tag or "main", "tool": "build_voice"})
    meta.write_text(json.dumps({"hash": h, "voice": voice, "style": style, "chars": len(text)}))
    return full


SINGLE_KNOX_STYLE = (
    "Speak the entire story in ONE single consistent male voice (Knox) from start to finish—never switch speakers or pitch into a different person. "
    "Vary emotion naturally by context: warm and steady for narration, intense and urgent for dramatic peaks, soft and low for grief, "
    "expressive for quoted dialogue, and slow devotional cadence for Sanskrit shlokas. Speak in Hindi."
)


def gemini_units(spec, voice_arg=None):
    """The Gemini requests a build of this script makes, before the cache is checked:
    [{"tag", "voice", "style", "lines"}]. Mirrors main() + gemini_groups() exactly (same tags, voices, styles),
    so tools/voice_batch.py and tools/gemini_calls.py can plan and pre-fill them."""
    gvoice, gstyle = gemini_voice_for(spec, voice_arg)
    lines = spec["lines"]
    if not any(l.get("gv") for l in lines):
        return [{"tag": "", "voice": gvoice, "style": gstyle, "lines": lines}]
    if os.environ.get("SINGLE_KNOX"):
        v = gvoice.split("~")[0]
        return [{"tag": f"_{v}_single", "voice": v, "style": SINGLE_KNOX_STYLE, "lines": lines}]
    groups = {}
    for l in lines:
        groups.setdefault(l.get("gv") or gvoice, []).append(l)
    styles = spec.get("gstyles", {})
    return [{"tag": f"_{v}", "voice": v.split("~")[0], "style": styles.get(v, gstyle), "lines": sub}
            for v, sub in sorted(groups.items(), key=lambda kv: len(kv[1]))]


GEMINI_TRIES = int(os.environ.get('GEMINI_TRIES', '3'))     # owner 2026-11-02: Knox up to 3 tries, then Edge Madhur (set GEMINI_TRIES=1 to spend one request only)


def gemini_tries(spec, lines, voice, style, out, tmp, tag=""):
    """Knox up to GEMINI_TRIES times (a failed or unsplittable try is retried with a fresh request).
    No retry when Gemini is unreachable (network), there is no key, or the daily cap is hit: those raise at once."""
    for n in range(1, GEMINI_TRIES + 1):
        try:
            full = gemini_full(spec, lines, voice, style, out, tag)
            return split_full(full, lines, tmp)
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            raise                                    # not reachable: fall back now
        except SystemExit as e:
            if str(e.code).startswith(("No Gemini key", "Gemini free-tier DAILY")):
                raise
            err = e
        except Exception as e:
            err = e
        if n == GEMINI_TRIES:
            raise err
        print(f"  Knox try {n}/{GEMINI_TRIES} failed ({str(err.code if isinstance(err, SystemExit) else repr(err))[:100]}); trying again", flush=True)
        (out / f"gemini_full{tag}.json").unlink(missing_ok=True)   # drop the cache so the next try is a new request


def gemini_groups(spec, lines, out, tmp, default_voice, default_style):
    """Several Gemini voices in one film (owner 2026-11-14: Cruz narrates, Knox speaks the lines to the viewer).
    A line may carry "gv": the voice id. ONE request per voice (spec["gstyles"][voice] = its style). Smallest group first,
    so a bad key or a daily cap shows up on the cheap call. Returns (wav list in line order, {voice: report})."""
    if os.environ.get("SINGLE_KNOX"):
        v = default_voice.split("~")[0]
        style = SINGLE_KNOX_STYLE
        d = tmp / "grp_single"
        d.mkdir()
        os.environ.pop("SPLIT_CUTS", None)
        s, r = gemini_tries(spec, lines, v, style, out, d, tag=f"_{v}_single")
        return s, {v: r}
    groups = {}
    for i, l in enumerate(lines):
        groups.setdefault(l.get("gv") or default_voice, []).append(i)
    styles = spec.get("gstyles", {})
    segs, rep_all = [None] * len(lines), {}
    for gi, (v, idxs) in enumerate(sorted(groups.items(), key=lambda kv: len(kv[1]))):
        sub = [lines[i] for i in idxs]
        d = tmp / f"grp{gi}"
        d.mkdir()
        os.environ.pop("SPLIT_CUTS", None)
        wavf = out / f"gemini_full_{v}.wav"
        if os.environ.get("ALIGN") and wavf.exists():       # align the cached reading to the script text with Whisper (no API request)
            cutsf = out / f"cuts_{v}.json"
            if not cutsf.exists():
                lj = tmp / f"lines_{gi}.json"
                lj.write_text(json.dumps([l["say"] for l in sub], ensure_ascii=False))
                subprocess.run([sys.executable, str(ROOT / "tools" / "align_cuts.py"), str(wavf), str(lj), str(cutsf)], check=True)
            os.environ["SPLIT_CUTS"] = str(cutsf)
        s, r = gemini_tries(spec, sub, v.split("~")[0], styles.get(v, default_style), out, d, tag=f"_{v}")   # "en-us-knox~calm" = Knox, second style (owner 2026-11-15)
        for i, p in zip(idxs, s):
            segs[i] = p
        rep_all[v] = r
    return segs, rep_all


def find_silences(wav):
    """[(start, end)] of silences of 0.10 s or more (ffmpeg silencedetect, -38 dB)."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(wav), "-af",
                        "silencedetect=noise=-38dB:d=0.10", "-f", "null", "-"],
                       capture_output=True, text=True)
    sil, start = [], None
    for ln in r.stderr.splitlines():
        m = re.search(r"silence_start: (-?[\d.]+)", ln)
        if m:
            start = max(0.0, float(m.group(1)))
        m = re.search(r"silence_end: ([\d.]+)", ln)
        if m and start is not None:
            sil.append((start, float(m.group(1))))
            start = None
    if start is not None:
        sil.append((start, wav_seconds(wav)))
    return sil


def syllables(text):
    """Rough syllable count of a Roman Hinglish caption (vowel groups; at least 1 per word)."""
    return sum(max(1, len(re.findall(r"[aeiou]+", w))) for w in re.findall(r"[a-z]+", text.lower()))


def split_full(full, lines, tmp):
    """Cut one continuous reading into one wav per script line.
    Boundaries are chosen among the silences (>= 0.10 s) by dynamic programming: each boundary k should be a LONG
    silence (the build puts a <long pause> there) close to its expected time (expected = share of the syllables so
    far). A boundary with no usable silence is a FORCED cut at the expected time, reported loudly.
    Returns (list of wav paths, report list)."""
    LAMBDA, MIN_GAP = float(os.environ.get('SPLIT_LAMBDA', '0.2')), 0.5
    total = wav_seconds(full)
    sc = os.environ.get("SPLIT_CUTS")
    if sc and pathlib.Path(sc).exists() and len(lines) > 1:         # cuts from tools/align_cuts.py (Whisper aligned to the script text)
        cuts = json.load(open(sc))["cuts"]
        bounds = [0.0] + cuts + [total]
        segs = []
        for i in range(len(lines)):
            p = tmp / f"gseg_{i:02d}.wav"
            ffmpeg("-i", str(full), "-ss", f"{bounds[i]:.3f}", "-to", f"{bounds[i + 1]:.3f}", "-ar", "24000", "-ac", "1", str(p))
            segs.append(p)
        return segs, [{"boundary": k, "cut": c, "silence_s": 0, "forced": False, "weak": False, "aligned": True} for k, c in enumerate(cuts)]
    sil = find_silences(full)
    v0 = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
    v1 = sil[-1][0] if sil and sil[-1][1] >= total - 0.05 else total
    interior = [((a + b) / 2, b - a) for a, b in sil if a > v0 + 0.05 and b < v1 - 0.05]
    weights = [max(1, len(l["say"].replace(" ", ""))) if os.environ.get("SPLIT_BY_SAY") else max(1, syllables(l.get("cap", ""))) for l in lines]
    n = len(lines)
    cum, exp = 0, []
    for k in range(n - 1):
        cum += weights[k]
        exp.append(v0 + (v1 - v0) * cum / sum(weights))
    # candidates per boundary: every interior silence, plus a forced option at the expected time
    best = []                       # best[k] = {cand_index: (score, previous_index)}
    cands = [[(m, d, False) for m, d in interior] + [(exp[k], 0.0, True)] for k in range(n - 1)]
    for k in range(n - 1):
        cur = {}
        for j, (m, d, forced) in enumerate(cands[k]):
            gain = (-0.6 if forced else d) - LAMBDA * abs(m - exp[k])
            if k == 0:
                cur[j] = (gain, None)
                continue
            opts = [(best[k - 1][i][0] + gain, i) for i, (m0, _, _) in enumerate(cands[k - 1])
                    if i in best[k - 1] and m > m0 + MIN_GAP]
            if opts:
                cur[j] = max(opts)
        best.append(cur)
    cuts, report = [], []
    if n > 1:
        j = max(best[-1], key=lambda i: best[-1][i][0])
        chosen = [None] * (n - 1)
        for k in range(n - 2, -1, -1):
            chosen[k] = j
            j = best[k][j][1]
        for k, j in enumerate(chosen):
            m, d, forced = cands[k][j]
            cuts.append(m)
            report.append({"boundary": k, "expected": round(exp[k], 3), "cut": round(m, 3),
                           "silence_s": round(d, 3), "forced": forced, "weak": (not forced) and d < 0.30})
    bounds = [v0] + cuts + [v1]
    segs = []
    for i in range(n):
        p = tmp / f"gseg_{i:02d}.wav"
        ffmpeg("-i", str(full), "-ss", f"{bounds[i]:.3f}", "-to", f"{bounds[i + 1]:.3f}",
               "-ar", "24000", "-ac", "1", str(p))
        segs.append(p)
    return segs, report


def wav_seconds(path):
    with wave.open(str(path)) as w:
        return w.getnframes() / w.getframerate()


def main():
    p = argparse.ArgumentParser()
    p.add_argument("script", type=pathlib.Path)
    p.add_argument("--engine", choices=["edge", "sarvam", "gemini", "kokoro", "gemini_or_edge"])
    p.add_argument("--voice")
    a = p.parse_args()
    spec = json.loads(a.script.read_text(encoding="utf-8"))
    engine = a.engine or spec["voice"]["engine"]
    voice = a.voice or spec["voice"]["name"]
    edge_fallback = spec["voice"].get("fallback", "hi-IN-MadhurNeural")
    gvoice, gstyle = gemini_voice_for(spec, a.voice) if engine in ("gemini", "gemini_or_edge") else (None, None)
    if engine in ("gemini", "gemini_or_edge"):
        voice = gvoice
    out = ROOT / "studio" / "public" / spec["id"]
    out.mkdir(parents=True, exist_ok=True)

    lines = spec["lines"]
    timeline, t = [], LEAD_IN
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        parts = [tmp / "lead.wav"]
        ffmpeg("-f", "lavfi", "-i", f"anullsrc=r={RATE}:cl=mono", "-t", str(LEAD_IN), str(parts[0]))
        gem_segs = None
        if engine in ("gemini", "gemini_or_edge"):
            try:
                if any(l.get('gv') for l in lines):
                    gem_segs, repd = gemini_groups(spec, lines, out, tmp, gvoice, gstyle)
                    rep = [r for v in repd.values() for r in v]
                else:
                    gem_segs, rep = gemini_tries(spec, lines, gvoice, gstyle, out, tmp)
            except (SystemExit, Exception) as e:      # unreachable, no key, daily cap, or 3 failed tries
                if engine != "gemini_or_edge":
                    raise
                why = e.code if isinstance(e, SystemExit) else repr(e)
                print(f"Gemini not available ({str(why)[:140]}). Falling back to Edge {edge_fallback}.", flush=True)
                engine, voice = "edge", edge_fallback
            else:
                engine = "gemini"
                (out / "gemini_split.json").write_text(json.dumps(rep, indent=1))
                forced = [r["boundary"] for r in rep if r["forced"]]
                weak = [r["boundary"] for r in rep if r["weak"]]
                print(f"split into {len(lines)} lines; boundaries cut in a clear silence: {len(rep) - len(forced) - len(weak)} of {len(rep)}", flush=True)
                if forced or weak:
                    print(f"  WARNING: forced cuts at boundaries {forced}, weak (silence under 0.30 s) at {weak}: check captions and audio by ear", flush=True)
        kok_wavs = kokoro_all(lines, voice, tmp) if engine == "kokoro" else None
        for i, line in enumerate(lines):
            raw = tmp / f"raw_{i:02d}"
            if engine == "edge":
                speak_edge(line["say"], voice, line.get("mood", "+0%"), raw.with_suffix(".mp3"), line.get("style"))
                src = raw.with_suffix(".mp3")
            elif engine == "gemini":
                src = gem_segs[i]
            elif engine == "kokoro":
                src = kok_wavs[i]
            else:
                speak_sarvam(line["say"], voice, line.get("mood", "+0%"), raw.with_suffix(".wav"))
                src = raw.with_suffix(".wav")
            wav = out / f"line_{i:02d}.wav"
            # Trim edge silence so our own pauses control the rhythm.
            ffmpeg("-i", str(src), "-af",
                   "silenceremove=start_periods=1:start_threshold=-45dB,"
                   "areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
                   + (f",atempo={os.environ['VOICE_TEMPO']}" if os.environ.get("VOICE_TEMPO") else ""),
                   "-ar", str(RATE), "-ac", "1", str(wav))
            dur = wav_seconds(wav)
            nxt = lines[i + 1] if i + 1 < len(lines) else None
            gap = pause_after(line, nxt) if nxt else TAIL
            timeline.append({"i": i, "start": round(t, 3), "end": round(t + dur, 3),
                             "next": round(t + dur + gap, 3)})
            gap_wav = tmp / f"gap_{i:02d}.wav"
            ffmpeg("-f", "lavfi", "-i", f"anullsrc=r={RATE}:cl=mono", "-t", f"{gap:.3f}", str(gap_wav))
            parts += [wav, gap_wav]
            t += dur + gap
            print(f"line {i:02d}: {dur:5.2f}s  {line['cap'][:50]}", flush=True)

        listing = tmp / "parts.txt"
        listing.write_text("".join(f"file '{p}'\n" for p in parts))
        joined = tmp / "joined.wav"
        ffmpeg("-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", str(joined))
        ffmpeg("-i", str(joined), "-af", CLEANUP, "-ar", str(RATE), "-ac", "1", str(out / "voice.wav"))

    music = ROOT / spec["music"]          # relative to channel/
    shutil.copy(music, out / "music.wav")
    total = round(t, 3)
    (out / "timeline.json").write_text(json.dumps(
        {"id": spec["id"], "title": spec["title"], "topic": spec["topic"],
         "features": spec.get("features", {}),
         "voice_engine": engine,
         "pops": spec.get("pops", []),
         "duration": total, "lines": [{**ln, **tl} for ln, tl in zip(lines, timeline)]},
        ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {out}/voice.wav + timeline.json ({total:.1f}s, engine={engine}, voice={voice})")


if __name__ == "__main__":
    main()
