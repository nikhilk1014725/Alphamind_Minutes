#!/usr/bin/env python3
"""Make the channel's sound-effect pack. Free, synthetic, no downloads, no extra packages.

Writes 48 kHz mono 16-bit WAVs, peak-normalised to -1 dBFS, to studio/public/_sfx/.
The Remotion side (studio/src/kit/sfx.tsx) sets the level of each one under the voice.

Usage: python3 channel/tools/make_sfx.py [name ...]     (no names = all)
       python3 channel/tools/make_sfx.py --list
Light job: a few seconds, no ffmpeg.
"""
import math
import pathlib
import random
import struct
import sys
import wave

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "studio" / "public" / "_sfx"
SR = 48000
rnd = random.Random(7)       # fixed seed: the same pack every time


def lowpass_noise(dur, fc_of_u, amp_of_u, boost=2.4):
    n, y, out = int(dur * SR), 0.0, []
    for i in range(n):
        u = i / n
        a = 1 - math.exp(-2 * math.pi * fc_of_u(u) / SR)
        y += a * (rnd.uniform(-1, 1) - y)
        out.append(y * amp_of_u(u) * boost)
    return out


def tone(dur, freq_of_t, amp_of_t):
    n, ph, out = int(dur * SR), 0.0, []
    for i in range(n):
        t = i / SR
        ph += 2 * math.pi * freq_of_t(t) / SR
        out.append(math.sin(ph) * amp_of_t(t))
    return out


def mix(*tracks):
    n = max(len(t) for t in tracks)
    return [sum(t[i] for t in tracks if i < len(t)) for i in range(n)]


def at(track, delay):
    return [0.0] * int(delay * SR) + track


def exp_env(tau, attack=0.002):
    return lambda t: min(1.0, t / attack) * math.exp(-t / tau)


def whoosh(dur=0.6, f0=250, f1=3500):
    bell = lambda u: math.sin(math.pi * u) ** 2
    return lowpass_noise(dur, lambda u: f0 * (f1 / f0) ** bell(u), bell)


def swish(dur=0.25):
    # fast, thin, rises then falls (a hand swipe)
    bell = lambda u: math.sin(math.pi * u) ** 1.5
    return lowpass_noise(dur, lambda u: 900 * (7000 / 900) ** bell(u), bell, 3.0)


def pop():
    return mix(tone(0.12, lambda t: 250 + 700 * math.exp(-t / 0.018), exp_env(0.03)),
               lowpass_noise(0.01, lambda u: 6000, lambda u: 1 - u, 1.0))


def plop():
    return tone(0.2, lambda t: 120 + 420 * math.exp(-t / 0.03), exp_env(0.06))


def thud():
    return mix(tone(0.4, lambda t: 45 + 80 * math.exp(-t / 0.05), exp_env(0.12)),
               lowpass_noise(0.06, lambda u: 700, lambda u: (1 - u) ** 2, 1.5))


def ding():
    return mix(tone(0.9, lambda t: 1175, exp_env(0.28)), tone(0.5, lambda t: 2350, lambda t: 0.25 * exp_env(0.12)(t)))


def click():
    return mix(lowpass_noise(0.012, lambda u: 9000, lambda u: (1 - u) ** 2, 1.0),
               tone(0.02, lambda t: 2200, exp_env(0.004)))


def tick():
    return tone(0.03, lambda t: 1000, exp_env(0.008))


def boing():
    return tone(0.55, lambda t: 220 * (1 + 0.9 * math.exp(-t / 0.12) * math.sin(2 * math.pi * 9 * t)), exp_env(0.22))


def sparkle():
    out = []
    for k, f in enumerate([1568, 1976, 2349, 3136]):
        out = mix(out, at(tone(0.25, lambda t, f=f: f, exp_env(0.07)), k * 0.06)) if out else tone(0.25, lambda t, f=f: f, exp_env(0.07))
    return out


def riser():
    n = 1.0
    return mix(lowpass_noise(n, lambda u: 200 + 5800 * u * u, lambda u: u ** 2, 2.2),
               tone(n, lambda t: 200 + 700 * t * t, lambda t: 0.35 * (t / n) ** 2))


def boom():
    return mix(tone(1.1, lambda t: 30 + 45 * math.exp(-t / 0.15), exp_env(0.35)),
               lowpass_noise(0.5, lambda u: 500, lambda u: math.exp(-u * 7), 2.0))


def coin():
    return mix(tone(0.7, lambda t: 1568, exp_env(0.2)), at(tone(0.9, lambda t: 2093, exp_env(0.3)), 0.07))


def chime():
    out = []
    for k, f in enumerate([523, 659, 784]):
        t = tone(0.7, lambda x, f=f: f, exp_env(0.22))
        out = mix(out, at(t, k * 0.09)) if out else t
    return out


def buzz():
    return tone(0.28, lambda t: 150, lambda t: (0.5 if math.sin(2 * math.pi * 150 * t) > 0 else -0.5) * (1 if t < 0.24 else (0.28 - t) / 0.04))


PACK = {"whoosh": whoosh, "swish": swish, "pop": pop, "plop": plop, "thud": thud, "ding": ding, "click": click,
        "tick": tick, "boing": boing, "sparkle": sparkle, "riser": riser, "boom": boom, "coin": coin,
        "chime": chime, "buzz": buzz}


def write(name, samples):
    n = len(samples)
    fade = int(0.003 * SR)
    for i in range(min(fade, n)):          # 3 ms fades: no clicks at the edges
        k = i / fade
        samples[i] *= k
        samples[n - 1 - i] *= k
    peak = max(abs(s) for s in samples) or 1.0
    g = 0.891 / peak                       # -1 dBFS
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, s * g)) * 32767)) for s in samples))
    print(f"{name:8s} {n / SR:5.2f}s")


def main():
    args = sys.argv[1:]
    if args == ["--list"]:
        print(" ".join(PACK))
        return
    OUT.mkdir(parents=True, exist_ok=True)
    for name in args or PACK:
        if name not in PACK:
            sys.exit(f"unknown sound {name}; try --list")
        write(name, PACK[name]())
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
