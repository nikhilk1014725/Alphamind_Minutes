#!/usr/bin/env python3
"""Speed up a built film/Short voice without a new Gemini request (owner, 2026-11-18: Knox at ~129 wpm felt slow).

  python3 channel/tools/voice_speed.py <id> [factor=1.1]

Speech lines play `factor` times faster (ffmpeg atempo, pitch kept); chant lines ("chant": true) stay at 1.0x.
timeline.json start/end/next (and duration) are remapped to the new times, so shots and captions follow.
The first run backs up voice.wav + timeline.json to studio/public/<id>-voice-1x-backup/ and every run reads
from that backup, so running it again with another factor never stacks speed-ups.
Afterwards: re-run make_srt.py, check words/min (target in agents/voice-playbook.md section 5), re-render.
"""
import json, os, shutil, subprocess, sys

CH = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    sid = sys.argv[1]
    F = float(sys.argv[2]) if len(sys.argv) > 2 else 1.1
    D = os.path.join(CH, "studio", "public", sid)
    B = os.path.join(CH, "studio", "public", f"{sid}-voice-1x-backup")
    if not os.path.isdir(B):
        os.makedirs(B)
        shutil.copy2(os.path.join(D, "voice.wav"), B)
        shutil.copy2(os.path.join(D, "timeline.json"), B)
    T = json.load(open(os.path.join(B, "timeline.json"), encoding="utf-8"))
    L = T["lines"]
    total = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(B, "voice.wav")]))
    segs, cur = [], 0.0
    for l in L:
        if l.get("chant"):
            a, b = max(cur, l["start"] - 0.3), min(total, l["next"])
            if a > cur:
                segs.append((cur, a, F))
            segs.append((a, b, 1.0))
            cur = b
    if cur < total:
        segs.append((cur, total, F))

    def tmap(t):
        out = 0.0
        for a, b, f in segs:
            if t >= b:
                out += (b - a) / f
            else:
                out += max(0.0, t - a) / f
                break
        return round(out, 3)

    parts = []
    for i, (a, b, f) in enumerate(segs):
        flt = f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS" + (f",atempo={f}" if f != 1.0 else "")
        parts.append(flt + f"[s{i}]")
    fc = ";".join(parts) + ";" + "".join(f"[s{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1[o]"
    sr = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=sample_rate", "-of", "csv=p=0", os.path.join(B, "voice.wav")]).decode().strip()
    subprocess.check_call(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", os.path.join(B, "voice.wav"), "-filter_complex", fc, "-map", "[o]", "-ar", sr, "-ac", "1", os.path.join(D, "voice.wav")])
    for l in L:
        for k in ("start", "end", "next"):
            if k in l:
                l[k] = tmap(l[k])
    if isinstance(T.get("duration"), (int, float)):
        T["duration"] = tmap(T["duration"])
    json.dump(T, open(os.path.join(D, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{sid}: {len(segs)} segments, {total:.2f} s -> {tmap(total):.2f} s at {F}x (chants 1.0x); backup {B}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
