#!/usr/bin/env python3
"""Stereo Cinema Audio Mixer for AlphaMind Minutes (Cinema 2.5D).

Mixes dry narration (voice.wav), real stereo mood stems (channel/brand/audio_lib/stems/),
and real foley SFX (channel/brand/audio_lib/sfx/) from audio_cues.json.

Outputs:
  - channel/studio/public/<id>/mix.wav   (STEREO -ac 2, 48 kHz, -14.0 LUFS, TP <= -1.5 dBTP)
  - channel/out/<id>/me_stem.wav         (STEREO music+SFX stem without narration for multi-lang dubs)

Usage:
  python3 channel/tools/mix_cinema_audio.py <id> <audio_cues.json>
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
AUDIO_LIB = ROOT / "brand" / "audio_lib"
STEMS_DIR = AUDIO_LIB / "stems"
SFX_DIR = AUDIO_LIB / "sfx"
SR = 48000


def ff(*args):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *args], check=True)


def resolve_audio_file(directory: pathlib.Path, name: str) -> pathlib.Path:
    for ext in (".wav", ".mp3", ".flac", ".m4a"):
        p = directory / f"{name}{ext}"
        if p.exists():
            return p
    sys.exit(
        f"Missing real audio asset '{name}' in {directory}. "
        "Add the royalty-free WAV/MP3 stem or SFX file (synthetic math.sin() beeps are disabled)."
    )


def build_music_bed(tl: dict, cues: dict, tmp: pathlib.Path, dur: float) -> pathlib.Path:
    lines = tl["lines"]
    start = {l["id"]: float(l["start"]) for l in lines}
    firsts = {}
    for l in lines:
        firsts.setdefault(l["scene"], float(l["start"]))

    moods = cues.get("moods", {})
    bounds = [(0.0, moods.get("ch01", "night_tanpura_dread"))]
    for ch in sorted(firsts):
        if ch != "ch01":
            bounds.append((max(0.0, firsts[ch] - 0.8), moods.get(ch, moods.get("ch01", "night_tanpura_dread"))))
    for lid, stem_name in cues.get("bed_cuts", []):
        if lid in start:
            bounds.append((max(0.0, start[lid] - 0.4), stem_name))
    bounds.sort(key=lambda x: x[0])

    segs = []
    for i, (t0, stem_name) in enumerate(bounds):
        t1 = bounds[i + 1][0] if i + 1 < len(bounds) else dur + 1.5
        seg_dur = max(2.5, (t1 - t0) + 2.0)
        stem_path = resolve_audio_file(STEMS_DIR, stem_name)
        seg_wav = tmp / f"bed_{i:02d}.wav"
        ff(
            "-stream_loop", "-1", "-i", str(stem_path),
            "-t", f"{seg_dur:.3f}",
            "-ar", str(SR), "-ac", "2",
            str(seg_wav),
        )
        segs.append(seg_wav)

    music_raw = tmp / "music_raw.wav"
    if len(segs) == 1:
        ff("-i", str(segs[0]), "-t", f"{dur:.3f}", "-ar", str(SR), "-ac", "2", str(music_raw))
        return music_raw

    ins = []
    graph = []
    chain = "[0:a]"
    for i, seg in enumerate(segs):
        ins += ["-i", str(seg)]
    for i in range(1, len(segs)):
        out_lbl = f"[x{i}]"
        graph.append(f"{chain}[{i}:a]acrossfade=d=2.0:c1=tri:c2=tri{out_lbl}")
        chain = out_lbl
    ff(*ins, "-filter_complex", ";".join(graph), "-map", chain, "-t", f"{dur:.3f}", "-ar", str(SR), "-ac", "2", str(music_raw))
    return music_raw


def build_sfx_track(tl: dict, cues: dict, tmp: pathlib.Path, dur: float) -> pathlib.Path:
    lines = tl["lines"]
    start = {l["id"]: float(l["start"]) for l in lines}
    sfx_wav = tmp / "sfx_stereo.wav"

    valid_cues = []
    for c in cues.get("cues", []):
        if isinstance(c, dict):
            lid, off, name, db = c["line_id"], float(c.get("offset_s", 0.0)), c["sfx_name"], float(c.get("db", -6.0))
        else:
            lid, off, name = c[0], float(c[1]), c[2]
            db = float(c[3]) if len(c) > 3 else -6.0
        if lid not in start:
            print(f"skip cue: unknown line {lid}")
            continue
        t_ms = max(0, int((start[lid] + off) * 1000))
        path = resolve_audio_file(SFX_DIR, name)
        valid_cues.append((path, t_ms, db))

    if not valid_cues:
        ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=stereo", "-t", f"{dur:.3f}", str(sfx_wav))
        return sfx_wav

    ins = ["-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=stereo:d={dur:.3f}"]
    graph = []
    mix_inputs = ["[0:a]"]
    for idx, (path, t_ms, db) in enumerate(valid_cues, start=1):
        ins += ["-i", str(path)]
        lbl = f"[s{idx}]"
        graph.append(f"[{idx}:a]aformat=sample_rates={SR}:channel_layouts=stereo,volume={db}dB,adelay={t_ms}|{t_ms}{lbl}")
        mix_inputs.append(lbl)
    graph.append(f"{''.join(mix_inputs)}amix=inputs={len(mix_inputs)}:weights={' '.join(['1']*len(mix_inputs))}:normalize=0,atrim=0:{dur:.3f}[sfx]")
    ff(*ins, "-filter_complex", ";".join(graph), "-map", "[sfx]", "-ar", str(SR), "-ac", "2", str(sfx_wav))
    return sfx_wav


def main():
    if len(sys.argv) < 3:
        sys.exit("Usage: python3 channel/tools/mix_cinema_audio.py <id> <audio_cues.json>")

    vid, cues_path = sys.argv[1], pathlib.Path(sys.argv[2])
    pub = ROOT / "studio" / "public" / vid
    tl = json.loads((pub / "timeline.json").read_text(encoding="utf-8"))
    cues = json.loads(cues_path.read_text(encoding="utf-8"))

    lines = tl["lines"]
    start = {l["id"]: float(l["start"]) for l in lines}
    end = {l["id"]: float(l["end"]) for l in lines}
    dur = float(tl["duration"])

    tmp = pub / "_audio_tmp"
    tmp.mkdir(parents=True, exist_ok=True)
    out_dir = ROOT / "out" / vid
    out_dir.mkdir(parents=True, exist_ok=True)

    music_raw = build_music_bed(tl, cues, tmp, dur)
    sfx_wav = build_sfx_track(tl, cues, tmp, dur)

    dips = []
    for m in cues.get("mutes", []):
        a, oa, b, ob = (m["from_line"], m.get("from_off", 0.0), m["to_line"], m.get("to_off", "end")) if isinstance(m, dict) else m
        if a in start and b in end:
            ta = start[a] + float(oa)
            tb = end[b] if ob == "end" else start[b] + float(ob)
            dips.append((ta, tb))

    expr = "0.24"
    for ta, tb in dips:
        expr += f"*(1-0.97*clip(min((t-{ta - 0.3:.2f})/0.3,({tb + 0.4:.2f}-t)/0.4),0,1))"

    me_stem = out_dir / "me_stem.wav"
    mix_wav = pub / "mix.wav"
    voice_wav = pub / "voice.wav"

    # 1) Export Music + SFX stem (STEREO) for multi-language YouTube audio tracks
    ff(
        "-i", str(music_raw), "-i", str(sfx_wav),
        "-filter_complex",
        f"[0:a]volume='{expr}':eval=frame,apad,atrim=0:{dur:.3f}[m];"
        f"[1:a]atrim=0:{dur:.3f}[s];"
        f"[m][s]amix=inputs=2:weights=1 1:normalize=0,loudnorm=I=-18:TP=-1.5:LRA=9[me]",
        "-map", "[me]", "-ar", str(SR), "-ac", "2", str(me_stem),
    )

    # 2) Master final STEREO mix (-14.0 LUFS, TP <= -1.5 dBTP)
    ff(
        "-i", str(voice_wav), "-i", str(music_raw), "-i", str(sfx_wav),
        "-filter_complex",
        f"[0:a]pan=stereo|c0=c0|c1=c0,asplit=2[v1][v2];"
        f"[1:a]volume='{expr}':eval=frame,apad,atrim=0:{dur:.3f}[m];"
        f"[m][v1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=450:makeup=1[md];"
        f"[2:a]atrim=0:{dur:.3f}[s];"
        f"[v2][md][s]amix=inputs=3:weights=1 1 1:normalize=0,alimiter=limit=0.84:attack=3:release=50,loudnorm=I=-14:TP=-1.5:LRA=8[o]",
        "-map", "[o]", "-ar", str(SR), "-ac", "2", str(mix_wav),
    )

    for f in tmp.glob("*.wav"):
        f.unlink()
    tmp.rmdir()
    print(f"wrote {mix_wav} (STEREO, -14 LUFS) and {me_stem} ({dur:.1f}s)")


if __name__ == "__main__":
    main()
