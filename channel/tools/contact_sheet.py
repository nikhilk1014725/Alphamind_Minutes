#!/usr/bin/env python3
"""QC contact sheet: one frame from the middle of every line of a rendered Short.

Usage: contact_sheet.py <id> <video.mp4> <out.jpg>
Reads studio/public/<id>/timeline.json for line timings. Runs one ffmpeg.
"""
import json
import math
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30

sid, video, out = sys.argv[1], sys.argv[2], sys.argv[3]
lines = json.loads((ROOT / "studio" / "public" / sid / "timeline.json").read_text())["lines"]
frames = [int((l["start"] + l["end"]) / 2 * FPS) for l in lines]
cols = min(7, len(frames))
rows = math.ceil(len(frames) / cols)
select = "+".join(f"eq(n\\,{n})" for n in frames)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf",
                f"select='{select}',scale=216:384,tile={cols}x{rows}",
                "-frames:v", "1", out], check=True)
print(f"wrote {out} ({len(frames)} frames)")
