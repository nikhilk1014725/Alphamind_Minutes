#!/usr/bin/env python3
"""Replace a few lines inside an owner-approved voice WITHOUT re-cutting or re-building the rest.

Why (owner 2026-11-15): rebuilding a whole voice re-splits one continuous reading, forces tiny segments and chops speech
("0.3 s breaks"), and it overwrote the approved take. A patch keeps every untouched line exactly as approved.

  python3 channel/tools/voice_patch.py <id> <patch_id> <script.json>
    <id>        the film id whose studio/public/<id>/voice.wav + timeline.json is the approved base (it is backed up first)
    <patch_id>  a small script built with build_voice.py containing ONLY the changed lines (same line ids);
                its studio/public/<patch_id>/line_NN.wav and timeline.json are used
    <script.json> the full script after the edits (say/cap of the patched ids are copied into the timeline)

For each patched id: cut [start, end] of the old line out of the base voice (these edges sit in silence), put the new line there
(volume matched to the old one, within 12 dB), keep all surrounding silence, shift every later time. Writes voice.wav and timeline.json.
"""
import json, os, pathlib, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / "studio" / "public"


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *a], check=True)


def dur(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout)


def mean_db(p, a=None, b=None):
    args = ["ffmpeg", "-hide_banner", "-nostats"]
    if a is not None:
        args += ["-ss", f"{a:.3f}", "-to", f"{b:.3f}"]
    args += ["-i", str(p), "-af", "volumedetect", "-f", "null", "-"]
    r = subprocess.run(args, capture_output=True, text=True)
    for ln in r.stderr.splitlines():
        if "mean_volume" in ln:
            return float(ln.split("mean_volume:")[1].split("dB")[0])
    return -20.0


def main():
    fid, pid, script_p = sys.argv[1], sys.argv[2], sys.argv[3]
    base = PUB / fid
    bak = PUB / (fid + "-prepatch-backup")
    if not bak.exists():
        bak.mkdir()
        shutil.copy(base / "voice.wav", bak / "voice.wav")
        shutil.copy(base / "timeline.json", bak / "timeline.json")
    tl = json.load(open(bak / "timeline.json", encoding="utf-8"))        # always patch from the backup (idempotent)
    pt = json.load(open(PUB / pid / "timeline.json", encoding="utf-8"))
    script = {l["id"]: l for l in json.load(open(script_p, encoding="utf-8"))["lines"]}
    old = {l["id"]: l for l in tl["lines"]}
    patches = []
    for i, pl in enumerate(pt["lines"]):
        patches.append((old[pl["id"]], PUB / pid / f"line_{i:02d}.wav", pl["id"]))
    patches.sort(key=lambda x: x[0]["start"])
    src = bak / "voice.wav"
    total = dur(src)
    with tempfile.TemporaryDirectory() as td:
        td = pathlib.Path(td)
        pieces, pos, delta, shifts = [], 0.0, 0.0, []
        for k, (ol, nw, lid) in enumerate(patches):
            a, b = ol["start"], ol["end"]
            seg = td / f"base_{k}.wav"
            ff("-i", str(src), "-ss", f"{pos:.3f}", "-to", f"{a:.3f}", "-ar", "24000", "-ac", "1", str(seg))
            pieces.append(seg)
            gain = max(-12.0, min(12.0, mean_db(src, a, b) - mean_db(nw)))
            ndur = dur(nw)
            new = td / f"new_{k}.wav"
            ff("-i", str(nw), "-af", f"volume={gain:.2f}dB,afade=t=in:d=0.005,afade=t=out:st={max(0.0, ndur - 0.01):.3f}:d=0.01", "-ar", "24000", "-ac", "1", str(new))
            pieces.append(new)
            nd = dur(new)
            shifts.append((lid, a, b, nd - (b - a), nd, gain))
            pos = b
        tail = td / "tail.wav"
        ff("-i", str(src), "-ss", f"{pos:.3f}", "-ar", "24000", "-ac", "1", str(tail))
        pieces.append(tail)
        lst = td / "list.txt"
        lst.write_text("".join(f"file '{p}'\n" for p in pieces))
        out = td / "out.wav"
        ff("-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(out))
        shutil.copy(out, base / "voice.wav")
    # new timeline
    cum, res = 0.0, []
    sh = {s[0]: s for s in shifts}
    for l in tl["lines"]:
        o = dict(l)
        lid = l["id"]
        o["start"] = round(l["start"] + cum, 3)
        if lid in sh:
            o["end"] = round(o["start"] + sh[lid][4], 3)
            cum += sh[lid][3]
            o["next"] = round(l["next"] + cum, 3)
        else:
            o["end"] = round(l["end"] + cum, 3)
            o["next"] = round(l["next"] + cum, 3)
        if lid in script:
            o["say"], o["cap"] = script[lid]["say"], script[lid]["cap"]
        res.append(o)
    tl["lines"] = res
    tl["duration"] = round(total + cum, 3)
    json.dump(tl, open(base / "timeline.json", "w", encoding="utf-8"), ensure_ascii=False)
    for s in shifts:
        print(f"patched {s[0]}: old {s[2]-s[1]:.2f}s -> new {s[4]:.2f}s, gain {s[5]:+.1f} dB")
    print(f"duration {total:.1f}s -> {tl['duration']:.1f}s (backup: {bak.name})")


if __name__ == "__main__":
    main()
