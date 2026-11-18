#!/usr/bin/env python3
"""Map the old sub-piece line ids (e.g. 02.01.2) of film-r-vibhishana-g onto the g4 voice timeline.

The 107 shots (stage/vibhishana-*.tsx) point at old ids. g4 merged each X.1/X.2 pair into one whole line X.
For an old id X.n this writes the g4 start of X plus the same fraction of X's length that X.n had in the old take.
Plain ids that still exist need no alias. Output: an "aliases" map {old_id: seconds} inside g4 timeline.json.
  python3 channel/tools/vib_g4_aliases.py
"""
import json, pathlib, re

PUB = pathlib.Path(__file__).resolve().parent.parent / "studio" / "public"
old = json.loads((PUB / "film-r-vibhishana-g" / "timeline.json").read_text())["lines"]
p = PUB / "film-r-vibhishana-g4" / "timeline.json"
new = json.loads(p.read_text())
by_id = {l["id"]: l for l in new["lines"]}

groups = {}
for l in old:
    m = re.match(r"^(.*)\.(\d+)$", l["id"])
    if m and m.group(1) in by_id:
        groups.setdefault(m.group(1), []).append(l)

aliases, missing = {}, []
for base, subs in groups.items():
    o0, o1 = subs[0]["start"], subs[-1]["end"]
    n = by_id[base]
    for s in subs:
        frac = (s["start"] - o0) / max(0.001, o1 - o0)
        aliases[s["id"]] = round(n["start"] + frac * (n["end"] - n["start"]), 3)
for l in old:
    if l["id"] not in by_id and l["id"] not in aliases:
        missing.append(l["id"])

new["aliases"] = aliases
p.write_text(json.dumps(new, ensure_ascii=False, indent=1))
print(f"{len(aliases)} aliases written; old ids with no match: {len(missing)} {missing[:20]}")
