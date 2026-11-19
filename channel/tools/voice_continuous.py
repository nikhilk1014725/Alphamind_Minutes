#!/usr/bin/env python3
"""Build a film voice WITHOUT chopping it into lines (owner 2026-11-16: "aavaz break ho rahi hai").

Why: build_voice.py cuts one continuous Gemini reading into a piece per line, trims each piece and glues them back
with fixed gaps. Cuts that land in the wrong place and fixed gaps inside a sentence are heard as breaks.
This tool keeps each reading whole. It only cuts where the voice STYLE changes (calm <-> dramatic <-> chant),
always at a sentence end, at the quietest point near the boundary, with a short fade. Line times for captions and
shots come from the Whisper alignment (cuts_<voice>.json from align_cuts.py); they never touch the audio.

  python3 channel/tools/voice_continuous.py <src_id> <out_id> <script.json>
    <src_id>  studio/public/<src_id>/ holds gemini_full_<voice>.wav and cuts_<voice>.json for every voice in the script
    <out_id>  studio/public/<out_id>/voice.wav + timeline.json are written (nothing in <src_id> is changed)
Pure Python (no ffmpeg), one process.
"""
import array, json, math, pathlib, sys, wave

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / "studio" / "public"
import os
LEAD, RUN_GAP, TAIL, FADE = 0.35, 0.55, 0.8, 0.015
RUN_GAP = float(os.environ.get("RUN_GAP", RUN_GAP))   # Shorts: RUN_GAP=0.25 saves ~0.3 s per style change (owner 2026-11-19, length cut)
TAIL = float(os.environ.get("TAIL", TAIL))


def load(p):
    w = wave.open(str(p))
    assert w.getnchannels() == 1 and w.getsampwidth() == 2, p
    a = array.array("h")
    a.frombytes(w.readframes(w.getnframes()))
    return a, w.getframerate()


def rms(a, s, e):
    s, e = max(0, s), min(len(a), e)
    return math.sqrt(sum(x * x for x in a[s:e]) / max(1, e - s))


def quiet(a, sr, t, win=0.25):
    """Sample index of the quietest 20 ms frame within +-win of t."""
    f = int(sr * 0.02)
    c = int(t * sr)
    best, bi = None, c
    for i in range(max(0, c - int(win * sr)), min(len(a) - f, c + int(win * sr)), f // 2):
        r = rms(a, i, i + f)
        if best is None or r < best:
            best, bi = r, i + f // 2
    return bi


def main():
    src, out_id, script = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3])
    spec = json.loads(script.read_text())
    lines = spec["lines"]
    default = spec["voice"]["name"]
    voices = {}
    for i, l in enumerate(lines):
        voices.setdefault(l.get("gv") or default, []).append(i)
    data = {}
    for v, idxs in voices.items():
        a, sr = load(PUB / src / f"gemini_full_{v}.wav")
        cuts = json.loads((PUB / src / f"cuts_{v}.json").read_text())["cuts"]
        assert len(cuts) == len(idxs) - 1, (v, len(cuts), len(idxs))
        bounds = [0.0] + list(cuts) + [len(a) / sr]          # line k of this voice = bounds[k] .. bounds[k+1]
        data[v] = {"a": a, "sr": sr, "bounds": bounds, "pos": {i: k for k, i in enumerate(idxs)}, "level": rms(a, 0, len(a))}
    sr = data[default]["sr"]
    ref = data[default]["level"]

    # runs of neighbouring lines in the same voice that are also neighbours inside that reading
    runs = []
    for i, l in enumerate(lines):
        v = l.get("gv") or default
        if runs and runs[-1]["v"] == v and data[v]["pos"][runs[-1]["idx"][-1]] + 1 == data[v]["pos"][i]:
            runs[-1]["idx"].append(i)
        else:
            runs.append({"v": v, "idx": [i]})

    out = array.array("h", [0] * int(LEAD * sr))
    tl = []
    nf = int(FADE * sr)
    for r in runs:
        d = data[r["v"]]
        a, b = d["bounds"], d["pos"]
        k0, k1 = b[r["idx"][0]], b[r["idx"][-1]]
        s = 0 if k0 == 0 else quiet(d["a"], sr, a[k0])
        e = len(d["a"]) if k1 + 2 == len(a) else quiet(d["a"], sr, a[k1 + 1])
        gain = min(2.0, max(0.5, ref / max(1.0, d["level"])))
        seg = array.array("h", (max(-32768, min(32767, int(x * gain))) for x in d["a"][s:e]))
        for j in range(min(nf, len(seg))):
            seg[j] = int(seg[j] * j / nf)
            seg[-1 - j] = int(seg[-1 - j] * j / nf)
        base = len(out) / sr - s / sr
        for i in r["idx"]:
            k = b[i]
            st = max(a[k], s / sr) + base
            en = min(a[k + 1], e / sr) + base
            tl.append({**{x: lines[i][x] for x in lines[i]}, "i": i, "start": round(st, 3), "end": round(en, 3)})
        out.extend(seg)
        out.extend(array.array("h", [0] * int(RUN_GAP * sr)))
    out.extend(array.array("h", [0] * int(TAIL * sr)))
    for j, t in enumerate(tl):
        t["next"] = tl[j + 1]["start"] if j + 1 < len(tl) else round(len(out) / sr, 3)

    od = PUB / out_id
    od.mkdir(exist_ok=True)
    w = wave.open(str(od / "voice.wav"), "w")
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(out.tobytes()); w.close()
    meta = {k: spec[k] for k in ("title", "topic") if k in spec}
    (od / "timeline.json").write_text(json.dumps({"id": out_id, **meta, "voice_engine": "gemini (continuous, voice_continuous.py)",
                                                  "duration": round(len(out) / sr, 3), "lines": tl}, ensure_ascii=False, indent=1))
    print(f"wrote {od}/voice.wav ({len(out) / sr:.1f} s), {len(tl)} lines, {len(runs)} runs (cuts only at {len(runs) - 1} style changes)")


if __name__ == "__main__":
    main()
