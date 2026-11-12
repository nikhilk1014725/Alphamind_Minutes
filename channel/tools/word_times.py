#!/usr/bin/env python3
"""Better caption word times for one Short. Light job, standard library only.

Today the captions split each line's time by letter count. This tool uses the real
voice: it counts syllables per caption word, then places word edges where the
cumulative *voiced* sound reaches each word's share, and snaps every edge to the
nearest quiet dip (+-50 ms). Pauses inside a line no longer eat a word's time.

It is an estimate, not forced alignment (typically a fraction of a second off at
worst). For exact edges use a transcriber on line_NN.wav and write the same
`words` field.

Usage: python3 channel/tools/word_times.py <id>      e.g. 11-mon-generalist
Reads studio/public/<id>/{timeline.json,line_NN.wav}; adds lines[i].words = [{w,s,e}] (seconds, absolute).
Turn on in the video with  "features": {"words": true}  in the script JSON.
"""
import array
import json
import math
import pathlib
import re
import sys
import wave

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOP = 0.01          # 10 ms analysis frames


def syllables(word):
    s = re.sub(r"[^a-z]", "", word.lower())
    if not s:
        return 0.6
    n = max(1, len(re.findall(r"[aeiou]+", s)))
    return n + (0.15 if len(s) > 7 else 0)


def envelope(path):
    with wave.open(str(path)) as w:
        sr, n = w.getframerate(), w.getnframes()
        data = array.array("h")
        data.frombytes(w.readframes(n))
    hop = int(sr * HOP)
    env = []
    for i in range(0, len(data) - hop, hop):
        seg = data[i:i + hop]
        env.append(math.sqrt(sum(x * x for x in seg) / hop))
    return env


def edges(words, env):
    """Boundary times (s, local) for len(words)+1 edges."""
    peak = max(env) or 1.0
    voiced = [1.0 if e > 0.12 * peak else 0.0 for e in env]
    cum, c = [], 0.0
    for v in voiced:
        c += v
        cum.append(c)
    total = c or 1.0
    wts = [syllables(w) for w in words]
    tot_w = sum(wts)
    out, acc = [0.0], 0.0
    for wt in wts[:-1]:
        acc += wt
        target = acc / tot_w * total
        idx = next((i for i, v in enumerate(cum) if v >= target), len(env) - 1)
        lo, hi = max(0, idx - 5), min(len(env) - 1, idx + 5)      # +-50 ms: snap to the quietest frame
        idx = min(range(lo, hi + 1), key=lambda j: env[j])
        out.append(idx * HOP)
    out.append(len(env) * HOP)
    for k in range(1, len(out)):                                    # keep order, at least 40 ms per word
        out[k] = max(out[k], out[k - 1] + 0.04)
    return out


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    d = ROOT / "studio" / "public" / sys.argv[1]
    tl = json.loads((d / "timeline.json").read_text(encoding="utf-8"))
    for ln in tl["lines"]:
        words = ln["cap"].split()
        if not words:
            continue
        env = envelope(d / f"line_{ln['i']:02d}.wav")
        ed = edges(words, env)
        span = ln["end"] - ln["start"]
        scale = span / (ed[-1] or 1.0)                              # fit exactly onto the line window
        ln["words"] = [{"w": w, "s": round(ln["start"] + ed[k] * scale, 3), "e": round(ln["start"] + ed[k + 1] * scale, 3)}
                       for k, w in enumerate(words)]
        print(f"line {ln['i']:02d}: " + " ".join(f"{x['w']}@{x['s']:.2f}" for x in ln["words"]))
    (d / "timeline.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"updated {d / 'timeline.json'}")


if __name__ == "__main__":
    main()
