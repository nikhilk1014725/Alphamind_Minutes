#!/usr/bin/env python3
"""English subtitle file for a film or epic Short (restructure CP5, PRINCIPLES 22).

  python3 channel/tools/make_srt.py <id>        writes channel/subs/<id>.en.srt from studio/public/<id>/timeline.json
                                                (each line's `cap` = the English subtitle; times = the line's start and end)
Upload the .srt as a caption file on YouTube (language English) so subtitles are searchable, not only burned in.
"""
import json
import os
import sys

CH = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


def ts(sec):
    ms = int(round(sec * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        return 1
    sid = sys.argv[1]
    tl = json.load(open(os.path.join(CH, "studio", "public", sid, "timeline.json"), encoding="utf-8"))
    os.makedirs(os.path.join(CH, "subs"), exist_ok=True)
    out = os.path.join(CH, "subs", f"{sid}.en.srt")
    with open(out, "w", encoding="utf-8") as f:
        for n, l in enumerate(tl["lines"], 1):
            f.write(f"{n}\n{ts(l['start'])} --> {ts(l['end'])}\n{l['cap']}\n\n")
    print("wrote", out, f"({len(tl['lines'])} cues)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
