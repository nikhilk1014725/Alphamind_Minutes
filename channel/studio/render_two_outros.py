#!/usr/bin/env python3
"""Two files from one render: <id>-yt.mp4 (YouTube) and <id>-fb.mp4 (Facebook/Instagram).  PRINCIPLES 73.

The body of a film or Short is rendered ONCE (muted, 1500-frame chunks, ANGLE GPU, concurrency 6, one render at a time).
Only the outro (frames STORY_END .. last) is rendered twice with `--props '{"platform":"yt"|"fb"}'`
(LeelaOutro / LeelaShortOutro in src/leela/Bookends.tsx), then joined to the body with `ffmpeg -c copy`.
Audio is mixed with ffmpeg (not Remotion): body mix up to story end + the platform outro (bed + voice),
then master to -14 +/- 0.5 LUFS and true peak <= -1.5 dBTP (gain + alimiter 0.67, same as editor.md step 4).

Full build (body chunks are skipped if they already exist):
  python3 render_two_outros.py --id film-r-x --comp film-r-x --kind film \
      --story-end-frame 12645 --total-frames 13095 --body-audio out/film-r-x/audio_body.wav
  (Shorts: --kind short; add --extra-props '{"sid":"film-r-x-s1"}' when the composition needs it.)
  --body-audio = the finished body mix (an older yt mix that already has an outro is fine: it is cut at the story end).

Outro-only proof (no body, no film render):
  python3 render_two_outros.py --outro-only --comp LeelaOutro --kind film --total-frames 450 \
      --platform yt --out-dir out/outro-platform-test --name film-outro
  (run once per platform, one after the other)

Never run two of these at once (VideoToolbox locks to one render). 16 GB Mac: sequential only.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time

STUDIO = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(STUDIO, "public")
FPS = 30
CHUNK = 1500
LUFS_TARGET, LUFS_TOL, TP_MAX = -14.0, 0.5, -1.5


def run(cmd, desc, cwd=STUDIO):
    print(f"=== {desc} ===", flush=True)
    t0 = time.time()
    r = subprocess.run(cmd, cwd=cwd, timeout=1800)
    if r.returncode != 0:
        sys.exit(f"FAILED: {desc} (exit {r.returncode})")
    print(f"done in {time.time() - t0:.1f}s\n", flush=True)


def ff(*args):
    return ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *args]


def measure(path):
    """(integrated LUFS, true peak dBTP) of an audio or video file."""
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    tail = out[out.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1))
    tp = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))
    return i, tp


def render_frames(comp, out_mp4, first, last, platform, extra):
    props = json.dumps({**extra, "platform": platform})
    run(["npx", "remotion", "render", comp, out_mp4, f"--frames={first}-{last}", f"--props={props}",
         "--gl=angle", "--concurrency=6", "--muted", "--overwrite"],
        f"Render {comp} frames {first}-{last} platform={platform}")


def outro_audio(kind, platform, seconds, out_wav):
    """Same sounds Bookends.tsx plays: film = outro_bed x0.45 + voice; Short = line + short_sting x0.5. Mono 48k."""
    if kind == "film":
        bed, bvol = os.path.join(PUB, "leela", "outro_bed.wav"), 0.45
        if platform == "fb":
            voice, vend = os.path.join(PUB, "leela-outro-fb", "voice.wav"), 15.0
        else:
            voice, vend = os.path.join(PUB, "leela-outro", "voice.wav"), 14.2
    else:
        bed, bvol, vend = os.path.join(PUB, "leela", "short_sting.wav"), 0.5, 99.0
        voice = os.path.join(PUB, "leela-outro-fb", "line_01.wav") if platform == "fb" else os.path.join(PUB, "leela-outro", "line_02.wav")
    mono = "aresample=48000,aformat=channel_layouts=mono"
    fc = (f"[0:a]{mono},volume={bvol}[b];[1:a]atrim=0:{vend},{mono}[v];"
          f"[b][v]amix=inputs=2:normalize=0:duration=longest,atrim=0:{seconds:.3f},apad=whole_dur={seconds:.3f}[o]")
    run(ff("-i", bed, "-i", voice, "-filter_complex", fc, "-map", "[o]", "-ar", "48000", "-ac", "1", "-c:a", "pcm_f32le", "-t", f"{seconds:.3f}", out_wav),
        f"Mix {kind} outro audio ({platform})")


def master(in_wav, out_wav, total_seconds):
    """Gain + alimiter (limit 0.75 = -2.5 dBFS, so AAC keeps true peak <= -1.5), re-measured until -14 +/- 0.25 LUFS."""
    i, tp = measure(in_wav)
    print(f"audio before master: {i:.2f} LUFS, TP {tp:.2f} dBTP")
    gain = LUFS_TARGET - i
    for n in range(10):
        run(ff("-i", in_wav, "-af", f"volume={gain:.2f}dB,alimiter=limit=0.67:level=false", "-ar", "48000", "-ac", "1",
               "-c:a", "pcm_f32le", "-t", f"{total_seconds:.3f}", out_wav), f"Master audio pass {n + 1}: gain {gain:+.2f} dB + alimiter")
        i2, tp2 = measure(out_wav)
        print(f"  -> {i2:.2f} LUFS, TP {tp2:.2f} dBTP")
        if abs(i2 - LUFS_TARGET) <= 0.40 and tp2 <= TP_MAX - 0.2:
            return
        gain += LUFS_TARGET - i2
    sys.exit("could not master audio into range")


def concat(parts, out_mp4, tmpdir):
    lst = os.path.join(tmpdir, "concat_" + os.path.basename(out_mp4) + ".txt")
    with open(lst, "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    run(ff("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out_mp4), f"Concat -c copy -> {os.path.basename(out_mp4)}")


def mux(video, audio, out_mp4, seconds):
    run(ff("-i", video, "-i", audio, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
           "-ar", "48000", "-t", f"{seconds:.3f}", out_mp4), f"Mux -> {os.path.basename(out_mp4)}")
    i, tp = measure(out_mp4)
    ok = abs(i - LUFS_TARGET) <= LUFS_TOL and tp <= TP_MAX
    print(f"FINAL {os.path.basename(out_mp4)}: {i:.2f} LUFS, TP {tp:.2f} dBTP -> {'OK' if ok else 'OUT OF RANGE'}\n")
    if not ok:
        sys.exit("loudness out of range")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--id")
    ap.add_argument("--comp", required=True)
    ap.add_argument("--kind", choices=["film", "short"], required=True)
    ap.add_argument("--story-end-frame", type=int, default=0)
    ap.add_argument("--total-frames", type=int, required=True)
    ap.add_argument("--body-audio")
    ap.add_argument("--extra-props", default="{}")
    ap.add_argument("--outro-only", action="store_true")
    ap.add_argument("--platform", choices=["yt", "fb"], help="outro-only: which one to render now")
    ap.add_argument("--out-dir")
    ap.add_argument("--name")
    a = ap.parse_args()
    extra = json.loads(a.extra_props)
    n, m = a.story_end_frame, a.total_frames
    outro_s = (m - n) / FPS

    if a.outro_only:
        if not a.platform or not a.out_dir or not a.name:
            sys.exit("--outro-only needs --platform, --out-dir, --name")
        out = os.path.abspath(a.out_dir)
        os.makedirs(out, exist_ok=True)
        p = a.platform
        vid, wav, mst = (os.path.join(out, f"{a.name}-{p}.{e}") for e in ("video.mp4", "raw.wav", "master.wav"))
        render_frames(a.comp, vid, n, m - 1, p, extra)
        outro_audio(a.kind, p, outro_s, wav)
        master(wav, mst, outro_s)
        mux(vid, mst, os.path.join(out, f"{a.name}-{p}.mp4"), outro_s)
        for f in (vid, wav, mst):
            os.remove(f)
        return

    if not a.id or not a.body_audio or not n:
        sys.exit("full build needs --id, --story-end-frame and --body-audio")
    out = os.path.join(STUDIO, "out", a.id)
    cdir = os.path.join(out, "chunks")
    os.makedirs(cdir, exist_ok=True)
    chunks, s, k = [], 0, 0
    while s < n:                                  # body: frames 0 .. story end - 1, rendered once
        e = min(s + CHUNK - 1, n - 1)
        path = os.path.join(cdir, f"body_{k:02d}.mp4")
        if not (os.path.exists(path) and os.path.getsize(path) > 100000):
            render_frames(a.comp, path, s, e, "yt", extra)
        chunks.append(path)
        s, k = e + 1, k + 1
    total_s = m / FPS
    for p in ("yt", "fb"):                        # outro only, one platform after the other
        ov = os.path.join(cdir, f"outro_{p}.mp4")
        render_frames(a.comp, ov, n, m - 1, p, extra)
        concat(chunks + [ov], os.path.join(out, f"video_{p}.mp4"), out)
        body_wav, outro_wav, full_wav, mst = (os.path.join(out, f"{x}_{p}.wav") for x in ("abody", "aoutro", "afull", "amaster"))
        run(ff("-i", a.body_audio, "-t", f"{n / FPS:.3f}", "-ar", "48000", "-ac", "1", "-c:a", "pcm_f32le", body_wav), "Cut body audio at story end")
        outro_audio(a.kind, p, outro_s, outro_wav)
        run(ff("-i", body_wav, "-i", outro_wav, "-filter_complex", "[0:a][1:a]concat=n=2:v=0:a=1[o]", "-map", "[o]", "-c:a", "pcm_f32le", "-t", f"{total_s:.3f}", full_wav),
            f"Join body + {p} outro audio")
        master(full_wav, mst, total_s)
        mux(os.path.join(out, f"video_{p}.mp4"), mst, os.path.join(out, f"{a.id}-{p}.mp4"), total_s)
        for f in (body_wav, outro_wav, full_wav, mst, os.path.join(out, f"video_{p}.mp4")):
            os.remove(f)
    print(f"Wrote {out}/{a.id}-yt.mp4 and {out}/{a.id}-fb.mp4")


if __name__ == "__main__":
    main()
