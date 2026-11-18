#!/usr/bin/env python3
"""Remap a cue sheet written with OLD sub-piece line ids onto a merged timeline's ids.

  python3 channel/tools/remap_cue_ids.py <film-id> <old-sheet.json> <out-sheet.json>

Old sheet: same format as make_film_audio.py, but ids may be old sub-ids (e.g. 01.00c.2).
Rule: an id X.n found in timeline "aliases" becomes base X with offset += aliases[X.n] - start(X).
start(X) is the start make_film_audio.py uses for X (last occurrence when an id repeats).
Plain ids that exist in "lines" stay as they are. Anything else is dropped and printed.
bed_cuts have no offset in the tool, so they use the base start (the error is printed).
Mute ends given as "end" use the end of the base line.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main():
    fid, src, dst = sys.argv[1:4]
    tl = json.load(open(ROOT / "studio" / "public" / fid / "timeline.json", encoding="utf-8"))
    sheet = json.load(open(src, encoding="utf-8"))
    start, end, count = {}, {}, {}
    for l in tl["lines"]:  # last occurrence wins, same as make_film_audio.py
        start[l["id"]] = l["start"]; end[l["id"]] = l["end"]
        count[l["id"]] = count.get(l["id"], 0) + 1
    aliases = tl.get("aliases", {})
    dup = sorted(k for k, v in count.items() if v > 1)
    print("duplicate ids (tool uses the last copy):", ", ".join(f"{k} (copies at {[l['start'] for l in tl['lines'] if l['id'] == k]})" for k in dup))
    dropped = []

    def conv(lid, off):
        if lid in start:
            return lid, off
        if lid in aliases:
            base = lid.rsplit(".", 1)[0]
            if base in start:
                return base, off + aliases[lid] - start[base]
        dropped.append(lid)
        return None

    def conv_end(lid):
        if lid in start:
            return lid
        base = lid.rsplit(".", 1)[0]
        if lid in aliases and base in start:
            return base
        dropped.append(lid)
        return None

    out = {"moods": sheet["moods"], "bed_cuts": [], "cues": [], "mutes": []}
    worst = 0.0
    for lid, mood in sheet.get("bed_cuts", []):
        r = conv(lid, 0.0)
        if r:
            if lid in aliases:
                worst = max(worst, abs(aliases[lid] - start[r[0]]))
            out["bed_cuts"].append([r[0], mood])
    print(f"bed cuts: {len(out['bed_cuts'])} kept, worst start error {worst:.3f} s (tool has no offset for bed cuts)")
    n_cue = 0
    for c in sheet["cues"]:
        r = conv(c[0], c[1])
        if r:
            out["cues"].append([r[0], round(r[1], 3)] + c[2:]); n_cue += 1
    print(f"cues: {n_cue} of {len(sheet['cues'])} converted")
    n_mute = 0
    for a, oa, b, ob in sheet.get("mutes", []):
        ra = conv(a, oa)
        if ob == "end":
            rb_id = conv_end(b); rb = (rb_id, "end") if rb_id else None
        else:
            r2 = conv(b, ob); rb = (r2[0], round(r2[1], 3)) if r2 else None
        if ra and rb:
            out["mutes"].append([ra[0], round(ra[1], 3), rb[0], rb[1]]); n_mute += 1
    print(f"mutes: {n_mute} of {len(sheet.get('mutes', []))} converted")
    if dropped:
        print("DROPPED ids (in neither lines nor aliases):", sorted(set(dropped)))
    json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("wrote", dst)


if __name__ == "__main__":
    main()
