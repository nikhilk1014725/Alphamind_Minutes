#!/usr/bin/env python3
"""Pop scan: find sudden jumps between frames in a rendered Short.

Decodes the video small (135x240, grey, slightly blurred), measures how much each frame
differs from the one before, and flags frames above RATIO x the local median (+-15 frames) AND above an absolute floor,
then groups neighbours into events.
Every flag must be an intended change. With --id it labels flags that fall on a scene
change or a line start (card pop), so only the UNEXPLAINED ones need a look.

Usage: python3 channel/tools/pop_scan.py <video.mp4> [--id <short-id>] [--ratio 2.2]
Heavy-ish (one ffmpeg, low resolution, ~seconds). One at a time, never in parallel.
Exit code 1 if there are unexplained flags.
"""
import argparse
import json
import pathlib
import re
import statistics
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def diffs(video):
    vf = ("scale=135:240:flags=area,format=gray,gblur=sigma=1,tblend=all_mode=difference,"
          "signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-")
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vf", vf, "-an", "-f", "null", "-"],
                       capture_output=True, text=True, check=True)
    out, t = [], None
    for line in p.stdout.splitlines():
        m = re.search(r"pts_time:([\d.]+)", line)
        if m:
            t = float(m.group(1))
        m = re.search(r"YAVG=([\d.]+)", line)
        if m and t is not None:
            out.append((t, float(m.group(1))))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", type=pathlib.Path)
    ap.add_argument("--id")
    ap.add_argument("--ratio", type=float, default=2.2)
    ap.add_argument("--floor", type=float, default=2.5, help="ignore changes below this (0-255 scale)")
    a = ap.parse_args()
    d = diffs(a.video)
    if not d:
        sys.exit("no frames decoded")
    scene_cuts, line_starts = [], []
    if a.id:
        tl = json.loads((ROOT / "studio" / "public" / a.id / "timeline.json").read_text(encoding="utf-8"))
        ls = tl["lines"]
        for i in range(1, len(ls)):
            line_starts.append(ls[i - 1]["next"])
            if ls[i].get("scene") != ls[i - 1].get("scene"):
                scene_cuts.append(ls[i - 1]["next"])
    allowed = []                                   # intended pops the editor named: timeline.json "pops": [{"t": 12.9, "why": "..."}]
    if a.id:
        allowed = [(p["t"], p.get("why", "")) for p in tl.get("pops", [])]
    vals = [v for _, v in d]
    end_t = d[-1][0]
    hits = []
    for k, (t, v) in enumerate(d):
        med = statistics.median(vals[max(0, k - 15):k + 16])
        if v > max(a.ratio * med, a.floor):       # floor: caption-chunk swaps (change ~1-2) are not pops
            hits.append((t, v, v / (med or 1)))
    events = []                                    # frames within 0.4 s are one event (a wipe lasts ~0.3 s)
    for h in hits:
        if events and h[0] - events[-1][-1][0] < 0.4:
            events[-1].append(h)
        else:
            events.append([h])
    unexplained = 0
    print(f"{a.video.name}: {len(d)} frames, median change {statistics.median(vals):.2f}, {len(events)} events, floor {a.floor}")
    for ev in events:
        t, v, r = max(ev, key=lambda x: x[1])
        t0 = ev[0][0]
        why = ("opening (first scene + cast pop-in)" if t0 < 0.6
               else "scene change" if any(-0.1 < t0 - c < 0.45 for c in scene_cuts)
               else "line start / card pop" if any(-0.1 < t0 - c < 0.45 for c in line_starts)
               else "LAST FRAME" if t > end_t - 0.1 else "UNEXPLAINED")
        okay = next((w for pt, w in allowed if -0.15 < t0 - pt < 0.45), None)
        if okay is not None and why == "UNEXPLAINED":
            why = f"intended (listed by editor: {okay})"
        unexplained += why in ("UNEXPLAINED", "LAST FRAME")
        print(f"  {t0:6.2f}-{ev[-1][0]:5.2f}s  peak change {v:6.2f} ({r:5.1f}x local median)  {why}")
    print(f"{unexplained} event(s) need a look" if unexplained else "all events explained")
    sys.exit(1 if unexplained else 0)


if __name__ == "__main__":
    main()
