#!/usr/bin/env python3
"""Generate an original, royalty-free background loop (no samples, no downloads).

Soft chord pad + bass + plucked arpeggio, written straight to a stereo WAV.
Every note starts at zero phase and fades in/out, so there are no clicks.

Usage: make_music.py <mood> <out.wav> [--seconds 32]
Moods: modern (money), upbeat (self-growth), calm (wisdom), cinematic (heroes)
"""
import argparse
import math
import pathlib
import struct
import wave

RATE = 48000
C, D, E, F, G, A, B = 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88

# Each mood: chords (3 tones, Hz), seconds per chord, pluck steps per second, pluck level, pad level
MOODS = {
    "modern":    dict(chords=[(C, E, G), (A / 2, C, E), (F / 2, A / 2, C), (G / 2, B / 2, D)],
                      bar=2.4, steps=6.666, pluck=0.16, pad=0.10),
    "upbeat":    dict(chords=[(C, E, G), (G / 2, B / 2, D), (A / 2, C, E), (F / 2, A / 2, C)],
                      bar=2.0, steps=8.0, pluck=0.17, pad=0.09),
    "calm":      dict(chords=[(A / 2, C, E), (F / 2, A / 2, C), (C, E, G), (G / 2, B / 2, D)],
                      bar=4.0, steps=2.0, pluck=0.12, pad=0.13),
    "cinematic": dict(chords=[(D / 2, F / 2, A / 2), (B / 4, D / 2, F / 2), (G / 2, B / 2, D), (A / 2, C, E)],
                      bar=4.0, steps=4.0, pluck=0.10, pad=0.16),
}


def env(t, length, fade=0.08):
    """Linear fade in and out so each note starts and ends at silence."""
    return max(0.0, min(1.0, t / fade, (length - t) / fade))


def sample(mood, t):
    m = MOODS[mood]
    bar = m["bar"]
    chord = m["chords"][int(t // bar) % len(m["chords"])]
    tb = t % bar
    e = env(tb, bar, 0.25)
    pad = sum(math.sin(2 * math.pi * f * tb) + 0.3 * math.sin(2 * math.pi * f * 2.003 * tb)
              for f in chord) / len(chord)
    bass = math.sin(2 * math.pi * chord[0] / 2 * tb)
    step = 1.0 / m["steps"]
    ts = t % step
    n = int(t // step)
    note = chord[n % 3] * (2 if (n // 3) % 2 else 1)
    pluck = math.sin(2 * math.pi * note * ts) * math.exp(-9 * ts) * env(ts, step, 0.004)
    return e * (m["pad"] * pad + 0.10 * bass) + m["pluck"] * pluck


def main():
    p = argparse.ArgumentParser()
    p.add_argument("mood", choices=sorted(MOODS))
    p.add_argument("out", type=pathlib.Path)
    p.add_argument("--seconds", type=float, default=32.0)
    a = p.parse_args()
    # Round to whole bars so the loop seam lands on a chord change.
    bar = MOODS[a.mood]["bar"] * len(MOODS[a.mood]["chords"])
    total = max(1, round(a.seconds / bar)) * bar
    a.out.parent.mkdir(parents=True, exist_ok=True)
    frames = bytearray()
    delay = int(0.012 * RATE)  # tiny right-channel delay for stereo width
    hist = [0.0] * delay
    for i in range(int(total * RATE)):
        s = sample(a.mood, i / RATE)
        r = hist[i % delay]
        hist[i % delay] = s
        frames += struct.pack("<hh", int(max(-1, min(1, s)) * 32000), int(max(-1, min(1, r)) * 32000))
    with wave.open(str(a.out), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(bytes(frames))
    print(f"wrote {a.out} ({total:.1f}s, mood={a.mood})")


if __name__ == "__main__":
    main()
