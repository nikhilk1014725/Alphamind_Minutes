#!/usr/bin/env python3
"""Find where each script line starts and ends inside ONE continuous Gemini reading, by aligning a Whisper transcript to the script text.

Why: with one request per voice (free tier), the model does not always pause between lines, so cutting at silences mis-splits some lines.
Whisper (local, free) gives word times; the script text gives the truth about which words belong to which line.

  python3 channel/tools/align_cuts.py <full.wav> <lines.json> <out_cuts.json>
lines.json = list of strings (the `say` of each line, in reading order). Writes {"cuts": [t1, t2, ...]} (n-1 boundaries, seconds).
Runs ONE whisper-cli process (large-v3-turbo, 4 threads). Needs whisper-cli and the model path in WHISPER_MODEL or the default below.
"""
import difflib, json, os, pathlib, re, subprocess, sys, tempfile

MODEL = os.environ.get("WHISPER_MODEL", "/Users/nikhilkumar/Developer/video-use/models/ggml-large-v3-turbo.bin")


def run(full, outprefix):
    wav16 = outprefix + "_16k.wav"
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", full, "-ar", "16000", "-ac", "1", wav16], check=True)
    subprocess.run(["whisper-cli", "-m", MODEL, "-f", wav16, "-l", "hi", "-t", "4", "-ml", "1", "-sow", "-oj", "-of", outprefix], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(wav16)
    return json.load(open(outprefix + ".json", encoding="utf-8", errors="replace"))


def norm(s):
    return re.sub(r"[\s।,.?!\"'’‘“”\-–—:;()\[\]]", "", s)


def main():
    full, lines_p, out_p = sys.argv[1], sys.argv[2], sys.argv[3]
    lines = json.load(open(lines_p, encoding="utf-8"))
    with tempfile.TemporaryDirectory() as td:
        data = run(full, os.path.join(td, "w"))
    words = []
    for seg in data["transcription"]:
        t = norm(seg["text"])
        if t:
            words.append((t, seg["offsets"]["from"] / 1000, seg["offsets"]["to"] / 1000))
    R, rt = "", []                     # recognised chars and the end time of the word each char belongs to; also start
    for t, a, b in words:
        for k, ch in enumerate(t):
            R += ch; rt.append((a + (b - a) * k / len(t), a + (b - a) * (k + 1) / len(t)))
    E = "".join(norm(l) for l in lines)
    sm = difflib.SequenceMatcher(None, E, R, autojunk=False)
    mp = [None] * (len(E) + 1)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): mp[blk.a + k] = blk.b + k
    # fill gaps by linear interpolation between known anchors
    known = [(i, v) for i, v in enumerate(mp) if v is not None]
    if not known:
        sys.exit("alignment found no common text")
    full_map = []
    for i in range(len(E) + 1):
        if mp[i] is not None:
            full_map.append(mp[i]); continue
        lo = max((k for k in known if k[0] < i), default=(0, 0), key=lambda x: x[0])
        hi = min((k for k in known if k[0] > i), default=(len(E), len(R)), key=lambda x: x[0])
        full_map.append(lo[1] + (hi[1] - lo[1]) * (i - lo[0]) / max(1, hi[0] - lo[0]))
    cuts, pos = [], 0
    for l in lines[:-1]:
        pos += len(norm(l))
        r = min(len(R) - 1, max(0, int(round(full_map[pos]))))
        # the boundary sits between the char before and the char after: midway between their times
        prev_end = rt[max(0, r - 1)][1]
        next_start = rt[min(len(R) - 1, r)][0]
        cuts.append(round((prev_end + next_start) / 2, 3))
    # snap each cut to the longest quiet gap within 0.6 s (the speaker usually pauses at a sentence end)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", full, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True)
    sil, st = [], None
    for ln in r.stderr.splitlines():
        m1 = re.search(r"silence_start: (-?[\d.]+)", ln)
        if m1: st = max(0.0, float(m1.group(1)))
        m2 = re.search(r"silence_end: ([\d.]+)", ln)
        if m2 and st is not None: sil.append((st, float(m2.group(1)))); st = None
    snapped = []
    for c in cuts:
        near = [(b - a, (a + b) / 2) for a, b in sil if abs((a + b) / 2 - c) <= 0.6]
        snapped.append(round(max(near)[1], 3) if near else c)
    cuts = snapped
    # keep the cuts strictly increasing with a minimum line length: short lines the aligner could not tell apart share their stretch by character count
    tot = rt[-1][1]
    try:                                   # never let a late Whisper stamp run past the real audio
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", full], capture_output=True, text=True).stdout.strip())
        tot = min(tot, dur)
    except Exception:
        pass
    w = [max(1, len(norm(l))) for l in lines]
    MIN = 0.3
    bounds = [0.0] + cuts + [tot]
    n = len(bounds)
    for k in range(1, n - 1):                    # forward pass: every line at least MIN seconds long
        if bounds[k] < bounds[k - 1] + MIN: bounds[k] = bounds[k - 1] + MIN
    for k in range(n - 2, 0, -1):                # backward pass: leave room for the lines after
        if bounds[k] > bounds[k + 1] - MIN: bounds[k] = bounds[k + 1] - MIN
    cuts = [round(b, 3) for b in bounds[1:-1]]
    json.dump({"cuts": cuts, "match": round(sm.ratio(), 3), "words": len(words)}, open(out_p, "w"))
    print(f"aligned {len(lines)} lines, text match {sm.ratio():.2f}, {len(words)} words")


if __name__ == "__main__":
    main()
