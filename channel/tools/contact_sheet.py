#!/usr/bin/env python3
"""QC contact sheet: one frame from the middle of every line of a rendered Short,
or tiles a folder of rendered stills into a contact sheet.

Usage:
  contact_sheet.py <id> <video.mp4> <out.jpg>
  contact_sheet.py <stills_dir> <out.png>
"""
import json
import math
import pathlib
import subprocess
import sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30

if len(sys.argv) == 3:
    stills_dir = pathlib.Path(sys.argv[1])
    out_file = pathlib.Path(sys.argv[2])
    pngs = sorted([p for p in stills_dir.glob("*.png") if p.name != out_file.name])
    if not pngs:
        print(f"No png stills found in {stills_dir}")
        sys.exit(1)
    
    # Target thumb size: 216x384 (maintaining 9:16 aspect ratio)
    thumb_w, thumb_h = 216, 384
    cols = min(6, len(pngs))
    rows = math.ceil(len(pngs) / cols)
    sheet = Image.new("RGB", (cols * thumb_w, rows * thumb_h), (12, 8, 6))
    
    for idx, img_path in enumerate(pngs):
        img = Image.open(img_path).convert("RGB")
        img.thumbnail((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        # paste centered in grid cell
        c = idx % cols
        r = idx // cols
        x_off = c * thumb_w + (thumb_w - img.width) // 2
        y_off = r * thumb_h + (thumb_h - img.height) // 2
        sheet.paste(img, (x_off, y_off))
    
    out_file.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_file)
    print(f"wrote contact sheet {out_file} ({len(pngs)} frames, {cols}x{rows})")

elif len(sys.argv) == 4:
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
else:
    print("Invalid usage. See docstring.")
    sys.exit(1)
