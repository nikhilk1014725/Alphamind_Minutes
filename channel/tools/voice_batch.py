#!/usr/bin/env python3
"""Voice several videos (a film + its Shorts) with as FEW Gemini requests as possible (owner, 2026-12-02:
"ek hi baar mein puri script bana lo, phir usko cut karke videos mein use karo").

How it saves requests:
  1. It works out exactly which requests tools/build_voice.py would make for each script (same text, voice, style,
     cache key) and skips the ones already cached.
  2. It packs the missing ones with the same voice + style into ONE request, whole videos only, up to --max-chars
     (the largest single request proven so far: 8,771 characters, 2026-11-28).
  3. It finds where each video starts inside the reply with tools/align_cuts.py (local Whisper, free, one heavy
     process). Silence alone can NOT do this: Gemini pauses ~0.9 s between lines and about as long inside the story
     (tested 2026-12-02 on the real Sita readings: silences 0-1 of 4 video boundaries right, Whisper 4 of 4).
  4. It writes each video's slice as that video's normal cache file studio/public/<id>/gemini_full<tag>.wav
     (+ .json with the hash build_voice checks). build_voice then cuts the lines exactly as it always has.
  5. Then the normal build spends 0 requests:  SINGLE_KNOX=1 python3 channel/tools/build_voice.py <script.json>
The raw reply is kept in studio/public/_voice_batch/<hash>.wav, so a re-cut never needs a new request.

  python3 channel/tools/voice_batch.py <script.json> [<script.json> ...] [--dry] [--max-chars 9000] [--groups]

--dry     only print the plan: requests needed now, one-by-one vs batched, today's budget. Spends nothing.
--groups  plan the old "one request per tone group" mode. Default is SINGLE_KNOX (the current standard).
Every request is logged (tools/gemini_log.py) and refused over the daily budget.
"""
import argparse
import hashlib
import json
import os
import pathlib
import subprocess
import sys
import wave

TOOLS = pathlib.Path(__file__).resolve().parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))

MAX_CHARS = int(os.environ.get("GEMINI_MAX_CHARS", "9000"))
BATCH_DIR = ROOT / "studio" / "public" / "_voice_batch"


def load(paths):
    specs = []
    for p in paths:
        p = pathlib.Path(p)
        if p.is_dir():
            p = p / "script.json"
        specs.append((p, json.loads(p.read_text(encoding="utf-8"))))
    return specs


def plan(paths, max_chars=MAX_CHARS, groups=False):
    """Return (units, batches). units: every request a one-by-one build would make, with 'cached'.
    batches: the packed requests (whole units, same voice + style) for the units that are not cached."""
    if not groups:
        os.environ["SINGLE_KNOX"] = "1"
    else:
        os.environ.pop("SINGLE_KNOX", None)
    import build_voice as bv
    units = []
    for path, spec in load(paths):
        if spec.get("voice", {}).get("engine") not in ("gemini", "gemini_or_edge"):
            print(f"skip {spec['id']}: voice engine is {spec.get('voice', {}).get('engine')}, not Gemini")
            continue
        out = ROOT / "studio" / "public" / spec["id"]
        for u in bv.gemini_units(spec):
            h = bv.unit_hash(u["lines"], u["voice"], u["style"])
            wav, meta = out / f"gemini_full{u['tag']}.wav", out / f"gemini_full{u['tag']}.json"
            cached = wav.exists() and meta.exists() and json.loads(meta.read_text()).get("hash") == h
            units.append({**u, "id": spec["id"], "out": out, "hash": h, "cached": cached,
                          "chars": len(bv.unit_text(u["lines"]))})
    batches = []
    for key in dict.fromkeys((u["voice"], u["style"]) for u in units if not u["cached"]):
        cur = None
        for u in [u for u in units if not u["cached"] and (u["voice"], u["style"]) == key]:
            if cur is None or (len(bv.unit_text(cur["lines"] + u["lines"])) > max_chars and cur["units"]):
                cur = {"voice": key[0], "style": key[1], "units": [], "lines": []}
                batches.append(cur)
            cur["units"].append(u)
            cur["lines"] = cur["lines"] + u["lines"]
            cur["chars"] = len(bv.unit_text(cur["lines"]))
    return units, batches


def print_plan(units, batches, max_chars):
    import gemini_log
    print("Requests a one-by-one build would make:")
    for u in units:
        print(f"  {u['id']:<28} {('gemini_full' + u['tag']):<36} {u['chars']:>6} chars  "
              f"{'cached (0 requests)' if u['cached'] else 'NEEDS 1 request'}")
    one_by_one = sum(1 for u in units if not u["cached"])
    print(f"\nBatched (max {max_chars} chars per request):")
    for i, b in enumerate(batches, 1):
        print(f"  request {i}: voice {b['voice']}, {b['chars']} chars, {len(b['lines'])} lines, "
              f"videos: {', '.join(u['id'] for u in b['units'])}")
    used = gemini_log.spent()
    print(f"\nNeeded now: {len(batches)} request(s) batched vs {one_by_one} one-by-one "
          f"(saves {one_by_one - len(batches)}).")
    print(f"Today's budget: {used} of {gemini_log.DAILY_LIMIT} used (quota day {gemini_log.today()} Pacific, "
          f"resets {gemini_log.next_reset():%d %b %I:%M %p} IST); {max(0, gemini_log.DAILY_LIMIT - used)} left.")
    return len(batches)


def write_slice(raw, start, end, u, batch_hash):
    """Copy [start, end] seconds of the reply as the unit's build_voice cache file + matching meta."""
    with wave.open(str(raw)) as w:
        p = w.getparams()
        a, b = int(start * p.framerate), min(p.nframes, int(end * p.framerate))
        w.setpos(a)
        frames = w.readframes(b - a)
    u["out"].mkdir(parents=True, exist_ok=True)
    wav = u["out"] / f"gemini_full{u['tag']}.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(p.nchannels)
        w.setsampwidth(p.sampwidth)
        w.setframerate(p.framerate)
        w.writeframes(frames)
    (u["out"] / f"gemini_full{u['tag']}.json").write_text(json.dumps(
        {"hash": u["hash"], "voice": u["voice"], "style": u["style"], "chars": u["chars"],
         "from_batch": batch_hash, "slice_s": [round(start, 3), round(end, 3)]}))
    return wav, (b - a) / p.framerate


def batch_hash(b):
    import build_voice as bv
    return hashlib.sha256(json.dumps([bv.unit_text(b["lines"]), b["voice"], b["style"]], ensure_ascii=False).encode()).hexdigest()[:16]


def run_batch(b):
    import build_voice as bv
    text = bv.unit_text(b["lines"])
    bh = batch_hash(b)
    BATCH_DIR.mkdir(parents=True, exist_ok=True)
    raw, meta = BATCH_DIR / f"{bh}.wav", BATCH_DIR / f"{bh}.json"
    ids = [u["id"] for u in b["units"]]
    if raw.exists() and meta.exists():
        print(f"batch {bh}: reusing saved reply (no request spent)")
    else:
        print(f"batch {bh}: 1 request, voice {b['voice']}, {len(text)} chars, videos {', '.join(ids)}", flush=True)
        bv.speak_gemini(text, b["voice"], b["style"], raw, ctx={"video": "+".join(ids), "unit": "batch", "tool": "voice_batch"})
        meta.write_text(json.dumps({"hash": bh, "voice": b["voice"], "style": b["style"], "chars": len(text), "videos": ids,
                                    "lines": [l["say"].strip() for l in b["lines"]]}, ensure_ascii=False, indent=1),
                        encoding="utf-8")
    total = bv.wav_seconds(raw)
    if len(b["units"]) == 1:                          # one video: the reply is its cache file as it is
        bounds = [0.0, total]
    else:                                             # several videos: Whisper finds where each one starts
        keep = BATCH_DIR / bh
        keep.mkdir(exist_ok=True)
        cuts_p, lines_p = keep / "cuts.json", keep / "lines.json"
        if not cuts_p.exists():
            lines_p.write_text(json.dumps([l["say"] for l in b["lines"]], ensure_ascii=False), encoding="utf-8")
            print("  finding video boundaries with Whisper (tools/align_cuts.py, one local process)...", flush=True)
            subprocess.run([sys.executable, str(TOOLS / "align_cuts.py"), str(raw), str(lines_p), str(cuts_p)], check=True)
        cuts = json.loads(cuts_p.read_text())["cuts"]
        if len(cuts) != len(b["lines"]) - 1:
            sys.exit(f"  alignment gave {len(cuts)} cuts for {len(b['lines'])} lines: check {cuts_p} "
                     f"(the reply is saved; re-running needs no new request)")
        bounds, k = [0.0], 0
        for u in b["units"][:-1]:
            k += len(u["lines"])
            bounds.append(cuts[k - 1])               # cut after the unit's last line
        bounds.append(total)
    for u, s, e in zip(b["units"], bounds, bounds[1:]):
        w, d = write_slice(raw, s, e, u, bh)
        print(f"  wrote {w.relative_to(ROOT)}: {d:.1f} s, {len(u['lines'])} lines")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("scripts", nargs="+")
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--max-chars", type=int, default=MAX_CHARS)
    ap.add_argument("--groups", action="store_true")
    a = ap.parse_args()
    units, batches = plan(a.scripts, a.max_chars, a.groups)
    need = print_plan(units, batches, a.max_chars)
    if a.dry or not need:
        if not need:
            print("Nothing to request: every video's voice is already cached.")
        return 0
    import gemini_log
    new = sum(1 for b in batches if not (BATCH_DIR / f"{batch_hash(b)}.wav").exists())   # saved replies cost nothing
    gemini_log.guard(new, f"{new} batched request(s)")
    for b in batches:
        run_batch(b)
    mode = "" if a.groups else "SINGLE_KNOX=1 "
    print("\nNext, for each video (0 requests now; build_voice cuts the lines as before):")
    for p in a.scripts:
        print(f"  {mode}python3 channel/tools/build_voice.py {p}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
