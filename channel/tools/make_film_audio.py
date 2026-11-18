#!/usr/bin/env python3
"""Sound design for a film: music beds per chapter + sound-effect cues, mixed with the voice (original, synthetic, no downloads).

  python3 channel/tools/make_film_audio.py <film-id> <cues.json>
Reads  studio/public/<id>/timeline.json (line ids, start/end, scene) and voice.wav; reads the cue sheet.
Writes studio/public/<id>/mix.wav (voice + music + sfx, -16 LUFS), music_raw.wav and sfx.wav (stems).
Cue sheet (json): {"moods": {"ch01": "dread", ...}, "bed_cuts": [["13.14", "strings"]],
                   "cues": [[line_id, offset_s, "event", gain, optional_duration_s], ...],
                   "mutes": [[line_id_from, off_from, line_id_to, off_to_or_"end"], ...]}
Beds use ffmpeg lavfi (light). Events are pure python (no numpy). One job at a time (16 GB Mac): the ffmpeg steps run in sequence.
"""
import array, json, math, pathlib, random, subprocess, sys, wave

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
rnd = random.Random(11)


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *a], check=True)


# ---------- event synthesis (mono floats) ----------
def lp(x, fc):
    a = 1 - math.exp(-2 * math.pi * fc / SR); y = 0.0; out = []
    for v in x:
        y += a * (v - y); out.append(y)
    return out


def noise(n): return [rnd.uniform(-1, 1) for _ in range(n)]


def drum(dur=1.0, f0=100, f1=42, g=1.0, far=False):
    n = int(dur * SR); out = []; ph = 0.0
    for i in range(n):
        t = i / SR; f = f1 + (f0 - f1) * math.exp(-t * 14)
        ph += 2 * math.pi * f / SR
        out.append(math.sin(ph) * math.exp(-t * 4.5) * g + (rnd.uniform(-1, 1) * math.exp(-t * 90) * 0.35 * g))
    return lp(out, 260) if far else out


def clink():
    n = int(0.5 * SR); return [0.5 * sum(math.sin(2 * math.pi * f * i / SR) * a for f, a in ((2310, 1), (3170, 0.6), (4420, 0.4))) * math.exp(-i / SR * 11) for i in range(n)]


def chime(base=1568):
    n = int(2.2 * SR); return [0.4 * (math.sin(2 * math.pi * base * i / SR) + 0.5 * math.sin(2 * math.pi * base * 1.5 * i / SR)) * min(1, i / (0.01 * SR)) * math.exp(-i / SR * 2.0) for i in range(n)]


def bell():
    n = int(3.5 * SR); parts = ((330, 1), (330 * 2.76, 0.6), (330 * 5.4, 0.35), (330 * 8.9, 0.2))
    return [0.4 * sum(math.sin(2 * math.pi * f * i / SR) * a for f, a in parts) * math.exp(-i / SR * 1.3) for i in range(n)]


def gong():
    n = int(5 * SR); parts = ((62, 1), (62 * 1.52, 0.7), (62 * 2.31, 0.5), (62 * 3.7, 0.3))
    return [0.5 * sum(math.sin(2 * math.pi * f * i / SR) * a for f, a in parts) * min(1, i / (0.05 * SR)) * math.exp(-i / SR * 0.9) for i in range(n)]


def whoosh(dur=0.7):
    n = int(dur * SR); w = noise(n); out = []; y = 0.0
    for i in range(n):
        u = i / n; fc = 300 + 5000 * u; a = 1 - math.exp(-2 * math.pi * fc / SR); y += a * (w[i] - y)
        out.append(y * math.sin(math.pi * u) ** 1.5 * 0.9)
    return out


def hiss(dur=3.0):
    n = int(dur * SR); w = noise(n); out = []; y = 0.0
    for i in range(n):
        y += 0.5 * (w[i] - y); hp = w[i] - y; u = i / n
        out.append(hp * 0.28 * (0.55 + 0.45 * math.sin(2 * math.pi * 7 * u * dur)) * min(1, u * 8, (1 - u) * 4))
    return out


def thud(): return drum(0.5, 70, 38, 0.9)


def roar():
    n = int(2.4 * SR); w = noise(n); out = []; y = 0.0
    for i in range(n):
        t = i / SR
        a = 1 - math.exp(-2 * math.pi * (1400 * math.exp(-t * 2.2) + 120) / SR); y += a * (w[i] - y)
        boom = math.sin(2 * math.pi * (46 + 60 * math.exp(-t * 6)) * t) * math.exp(-t * 2.4)
        saw = (2 * ((70 * t) % 1) - 1) * 0.25 * math.exp(-t * 2.6)
        out.append(y * 1.4 * math.exp(-t * 2.0) + boom * 0.9 + saw)
    return out


def sting():
    n = int(2.4 * SR); return [0.5 * ((2 * ((98 * i / SR) % 1) - 1) + (2 * ((103 * i / SR) % 1) - 1)) * 0.5 * (0.7 + 0.3 * math.sin(2 * math.pi * 5.5 * i / SR)) * min(1, i / (0.12 * SR)) * math.exp(-i / SR * 1.6) for i in range(n)]


def crackle(dur=3.0):
    n = int(dur * SR); out = [0.0] * n
    for _ in range(int(dur * 38)):
        p = rnd.randrange(n - 600); a = rnd.uniform(0.2, 1) * 0.3
        for k in range(rnd.randrange(30, 400)): out[p + k] += rnd.uniform(-1, 1) * a * math.exp(-k / 90)
    return out


def tick(): n = int(0.05 * SR); return [0.35 * math.sin(2 * math.pi * 3300 * i / SR) * math.exp(-i / SR * 120) for i in range(n)]


def drip(): n = int(0.3 * SR); return [0.35 * math.sin(2 * math.pi * (900 + 1100 * math.exp(-i / SR * 40)) * i / SR) * math.exp(-i / SR * 24) for i in range(n)]


def paper():
    n = int(1.6 * SR); out = [0.0] * n
    for _ in range(14):
        p = rnd.randrange(n - 5000); a = rnd.uniform(0.3, 1) * 0.3
        for k in range(rnd.randrange(800, 4000)): out[p + k] += rnd.uniform(-1, 1) * a * math.exp(-k / 700) * (1 if k % 2 else 0.6)
    return lp(out, 7000)


def exhale(): n = int(2.0 * SR); w = lp(noise(n), 1200); return [0.4 * 2.5 * w[i] * math.sin(math.pi * i / n) ** 2 for i in range(n)]


def creak(dur=1.3):
    n = int(dur * SR); return [0.3 * (2 * (((210 + 40 * math.sin(2 * math.pi * 3 * i / SR)) * i / SR) % 1) - 1) * 0.5 * math.sin(math.pi * i / n) * (0.6 + 0.4 * rnd.uniform(-1, 1)) for i in range(n)]


def groan(): n = int(2.0 * SR); return [0.5 * (2 * ((52 * i / SR) % 1) - 1) * 0.4 * math.sin(math.pi * i / n) * (0.7 + 0.3 * math.sin(2 * math.pi * 9 * i / SR)) for i in range(n)]


def horn(): n = int(2.4 * SR); return [0.4 * (math.sin(2 * math.pi * 146 * i / SR) + 0.5 * math.sin(2 * math.pi * 292 * i / SR) + 0.25 * math.sin(2 * math.pi * 438 * i / SR)) * min(1, i / (0.3 * SR)) * math.exp(-max(0, i / SR - 1.2) * 2.5) for i in range(n)]


def choir():
    n = int(4.0 * SR); out = []
    for i in range(n):
        t = i / SR; v = sum(math.sin(2 * math.pi * f * t + 0.8 * math.sin(2 * math.pi * 5 * t)) for f in (293.7, 440, 587.3, 740, 880)) / 5
        out.append(0.35 * v * math.sin(math.pi * min(1, t / 4)) ** 2)
    return out


def steps():
    out = []
    for k in range(5):
        if k: out += [0.0] * int(0.42 * SR)
        out += [x * 0.4 for x in drum(0.2, 120, 70, 0.8)]
    return out


def heartbeat(dur=6.0):
    out = [0.0] * int(dur * SR); t = 0.0
    while t < dur - 0.6:
        for off, gg in ((0, 1.0), (0.26, 0.7)):
            d = drum(0.4, 85, 45, 0.5 * gg, far=True); p = int((t + off) * SR)
            for k, v in enumerate(d):
                if p + k < len(out): out[p + k] += v
        t += 1.25
    return out


EVENTS = {
    'drum_far': lambda d: drum(1.4, 95, 42, 0.9, far=True), 'clink': lambda d: clink(), 'chime': lambda d: chime(), 'bell': lambda d: bell(), 'gong': lambda d: gong(),
    'whoosh': lambda d: whoosh(0.7), 'hiss': lambda d: hiss(d or 3.0), 'thud': lambda d: thud(), 'roar': lambda d: roar(), 'roar_boom': lambda d: drum(1.8, 80, 34, 1.0),
    'sting': lambda d: sting(), 'crackle': lambda d: crackle(d or 3.0), 'tick': lambda d: tick(), 'drip': lambda d: drip(), 'paper': lambda d: paper(), 'exhale': lambda d: exhale(),
    'creak': lambda d: creak(), 'groan': lambda d: groan(), 'horn': lambda d: horn(), 'choir': lambda d: choir(), 'steps': lambda d: steps(), 'heartbeat': lambda d: heartbeat(d or 6.0),
}

# ---------- beds (ffmpeg lavfi) ----------
BEDS = {
    'dread': "aevalsrc='0.34*sin(2*PI*36.71*t)+0.20*sin(2*PI*55*t)*(0.7+0.3*sin(2*PI*0.05*t))+0.12*sin(2*PI*73.42*t)*(0.6+0.4*sin(2*PI*0.08*t))':s=48000:d={d}[a];anoisesrc=color=brown:amplitude=0.55:s=48000:d={d},lowpass=f=420,tremolo=f=0.11:d=0.7[w];[a][w]amix=inputs=2:weights=1 0.9:normalize=0",
    'pad': "aevalsrc='0.16*(sin(2*PI*146.83*t+0.4*sin(2*PI*4.6*t))+sin(2*PI*185*t+0.4*sin(2*PI*4.9*t))+sin(2*PI*220*t+0.4*sin(2*PI*5.1*t)))*(0.75+0.25*sin(2*PI*0.09*t))+0.18*sin(2*PI*73.42*t)':s=48000:d={d},lowpass=f=1500",
    'minor': "aevalsrc='0.16*(sin(2*PI*146.83*t+0.4*sin(2*PI*4.6*t))+sin(2*PI*174.6*t+0.4*sin(2*PI*4.8*t))+sin(2*PI*220*t+0.4*sin(2*PI*5.2*t)))*(0.7+0.3*sin(2*PI*0.07*t))+0.2*sin(2*PI*73.42*t)':s=48000:d={d},lowpass=f=1300",
    'strings': "aevalsrc='0.22*sin(2*PI*(if(lt(mod(t,16),5),220,if(lt(mod(t,16),10),196,if(lt(mod(t,16),13),174.6,164.8))))*t+0.6*sin(2*PI*5.2*t))*(0.5+0.5*sin(PI*mod(t,16)/16))+0.14*sin(2*PI*73.42*t)':s=48000:d={d},lowpass=f=1100,aecho=0.8:0.6:380|740:0.3|0.2",
    'fury': "aevalsrc='0.32*sin(2*PI*36.71*t)*(0.5+0.5*sin(2*PI*1.6*t))+0.2*sin(2*PI*55*t)':s=48000:d={d}[a];anoisesrc=color=brown:amplitude=0.5:s=48000:d={d},lowpass=f=600,tremolo=f=1.6:d=0.8[w];[a][w]amix=inputs=2:normalize=0",
    'room': "anoisesrc=color=brown:amplitude=0.35:s=48000:d={d},lowpass=f=300",
}
MOOD2BED = {'dread': 'dread', 'wonder': 'pad', 'unease': 'minor', 'hope': 'pad', 'devotion': 'strings', 'grief': 'strings', 'fury': 'fury', 'room': 'room', 'strings': 'strings', 'pride': 'pad', 'guilt': 'minor', 'relief': 'pad'}


def main():
    fid, cues_p = sys.argv[1], sys.argv[2]
    pub = ROOT / "studio" / "public" / fid
    tl = json.load(open(pub / "timeline.json", encoding="utf-8"))
    sheet = json.load(open(cues_p, encoding="utf-8"))
    start = {l['id']: l['start'] for l in tl['lines']}
    end = {l['id']: l['end'] for l in tl['lines']}
    dur = tl['duration']
    tmp = pub / "_audio_tmp"; tmp.mkdir(exist_ok=True)
    firsts = {}
    for l in tl['lines']: firsts.setdefault(l['scene'], l['start'])
    bounds = [(0.0, sheet['moods'].get('ch01', 'dread'))]
    for ch in sorted(firsts):
        if ch != 'ch01': bounds.append((max(0.0, firsts[ch] - 0.8), sheet['moods'].get(ch, 'dread')))
    for lid, mood in sheet.get('bed_cuts', []): bounds.append((start[lid] - 0.4, mood))
    bounds.sort()
    segs = []
    for i, (t0, mood) in enumerate(bounds):
        t1 = bounds[i + 1][0] if i + 1 < len(bounds) else dur + 1.5
        d = (t1 - t0) + 2.0
        f = tmp / f"bed_{i:02d}.wav"
        ff("-f", "lavfi", "-i", BEDS[MOOD2BED.get(mood, 'dread')].format(d=f"{d:.2f}"), "-ac", "1", "-ar", str(SR), str(f))
        segs.append((t0, d, f))
    ins = []; graph = ""; chain = "[0:a]"
    for t0, d, f in segs: ins += ["-i", str(f)]
    for i in range(1, len(segs)):
        graph += f"{chain}[{i}:a]acrossfade=d=2.0:c1=tri:c2=tri[x{i}];"
        chain = f"[x{i}]"
    music = pub / "music_raw.wav"
    ff(*ins, "-filter_complex", graph.rstrip(";"), "-map", chain, str(music))
    total = int((dur + 4) * SR)
    track = array.array('f', [0.0]) * total
    for cue in sheet['cues']:
        lid, off, ev, g = cue[0], cue[1], cue[2], cue[3]
        d = cue[4] if len(cue) > 4 else None
        if lid not in start:
            print("skip cue, unknown line", lid); continue
        data = EVENTS[ev](d)
        p = int((start[lid] + off) * SR)
        for k, v in enumerate(data):
            if 0 <= p + k < total: track[p + k] += v * g
    pk = max(1e-6, max(abs(v) for v in track[::7]))
    scale = 0.9 / max(0.9, pk)
    pcm = array.array('h', [max(-32767, min(32767, int(v * scale * 32767))) for v in track])
    sfx = pub / "sfx.wav"
    with wave.open(str(sfx), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    dips = []
    for a, oa, b, ob in sheet.get('mutes', []):
        ta = start[a] + oa
        tb = end[b] if ob == 'end' else start[b] + ob
        dips.append((ta, tb))
    expr = "0.22"
    for ta, tb in dips:
        # music is fully down for the whole mute window: fade down 0.3 s before it, back up over 0.4 s after it (short mutes used to never reach full dip)
        expr += f"*(1-0.97*clip(min((t-{ta - 0.3:.2f})/0.3,({tb + 0.4:.2f}-t)/0.4),0,1))"
    mix = pub / "mix.wav"
    ff("-i", str(pub / "voice.wav"), "-i", str(music), "-i", str(sfx),
       "-filter_complex",
       f"[1:a]volume='{expr}':eval=frame,apad,atrim=0:{dur:.2f}[m];"
       f"[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=450:makeup=1[md];"
       f"[2:a]volume=0.85,atrim=0:{dur:.2f}[s];"
       f"[v2][md][s]amix=inputs=3:weights=1 1 1:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9[o]",
       "-map", "[o]", "-ar", str(SR), "-ac", "1", str(mix))
    for f in tmp.glob("*.wav"): f.unlink()
    tmp.rmdir()
    print("wrote", mix, f"({dur:.1f}s)")


if __name__ == "__main__":
    main()
