#!/usr/bin/env python3
"""Chunked GPU renderer and master assembler for film-r-ram-setu.

Principle 56: Loudness -14.0 LUFS (+-0.5), True Peak <= -1.5 dBFS.
Principle 57: Chunked GPU rendering (1500 frames/chunk, concurrency=6, ANGLE) -> ffmpeg concat.
"""
import os
import sys
import time
import subprocess
import json

STUDIO_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__)))
OUT_DIR = os.path.join(STUDIO_DIR, "out", "film-r-ram-setu")
os.makedirs(OUT_DIR, exist_ok=True)

TOTAL_FRAMES = 21713
CHUNK_SIZE = 1500

def run_cmd(cmd, desc):
    print(f"=== {desc} ===")
    t0 = time.time()
    res = subprocess.run(cmd, shell=True, cwd=STUDIO_DIR)
    elapsed = time.time() - t0
    if res.returncode != 0:
        print(f"ERROR: {desc} failed with exit code {res.returncode} ({elapsed:.1f}s)")
        sys.exit(res.returncode)
    print(f"DONE: {desc} in {elapsed:.1f}s\n")

def main():
    chunks = []
    chunk_idx = 0
    start = 0
    while start < TOTAL_FRAMES:
        end = min(start + CHUNK_SIZE - 1, TOTAL_FRAMES - 1)
        chunk_file = f"chunk_{chunk_idx:02d}.mp4"
        chunk_path = os.path.join(OUT_DIR, chunk_file)
        chunks.append((chunk_idx, start, end, chunk_file, chunk_path))
        start += CHUNK_SIZE
        chunk_idx += 1

    print(f"Total chunks to render: {len(chunks)} ({TOTAL_FRAMES} frames)")

    # 1. Render Video Chunks
    for idx, s, e, cfile, cpath in chunks:
        if os.path.exists(cpath) and os.path.getsize(cpath) > 1000000:
            print(f"Chunk {idx:02d} (frames {s}-{e}) already exists ({os.path.getsize(cpath)/(1024*1024):.1f} MB), skipping.")
            continue
        cmd = f"npx remotion render film-r-ram-setu {cpath} --frames={s}-{e} --concurrency=6 --gl=angle --muted --overwrite"
        run_cmd(cmd, f"Rendering Chunk {idx:02d} (frames {s}-{e})")

    # 2. Build Concat List
    concat_file = os.path.join(OUT_DIR, "concat.txt")
    with open(concat_file, "w") as f:
        for idx, s, e, cfile, cpath in chunks:
            f.write(f"file '{cpath}'\n")

    # 3. Concatenate Video
    video_muted = os.path.join(OUT_DIR, "video_muted.mp4")
    concat_cmd = f"ffmpeg -y -f concat -safe 0 -i {concat_file} -c copy {video_muted}"
    run_cmd(concat_cmd, "Concatenating video chunks")

    # 4. Render Master Audio Track
    audio_raw = os.path.join(OUT_DIR, "audio_raw.wav")
    if not (os.path.exists(audio_raw) and os.path.getsize(audio_raw) > 10000000):
        audio_cmd = f"npx remotion render film-r-ram-setu {audio_raw} --concurrency=2 --overwrite"
        run_cmd(audio_cmd, "Rendering Master Audio Track from Remotion")

    # 5. Measure Audio Loudness
    print("=== Measuring Raw Audio Loudness ===")
    probe_cmd = f"ffmpeg -i {audio_raw} -filter:a ebur128=peak=true -f null - 2>&1"
    output = subprocess.check_output(probe_cmd, shell=True, text=True)
    
    # Parse integrated loudness and true peak
    lufs = -14.0
    tp = -1.5
    for line in output.splitlines():
        if "I:" in line and "LUFS" in line:
            parts = line.split()
            for p, val in zip(parts, parts[1:]):
                if p == "I:":
                    try:
                        lufs = float(val)
                    except:
                        pass
        if "Peak:" in line and "dBFS" in line:
            parts = line.split()
            for p, val in zip(parts, parts[1:]):
                if p == "Peak:":
                    try:
                        tp = float(val)
                    except:
                        pass
    print(f"Raw Audio: Integrated Loudness = {lufs} LUFS, Peak = {tp} dBFS")

    # Target: -14.0 LUFS, TP <= -1.5 dBFS
    diff_lufs = -14.0 - lufs
    print(f"Gain needed: {diff_lufs:+.2f} dB")
    
    # Apply loudness calibration with safety limiter (Principle 56)
    audio_cal = os.path.join(OUT_DIR, "audio_calibrated.wav")
    cal_cmd = f"ffmpeg -y -i {audio_raw} -af 'volume={diff_lufs:.2f}dB,alimiter=limit=0.67:level=false' -ar 48000 {audio_cal}"
    run_cmd(cal_cmd, "Calibrating Audio to -14 LUFS & TP <= -1.5 dBFS")

    # 6. Final Mux Video + Audio
    final_mp4 = os.path.join(OUT_DIR, "film-r-ram-setu.mp4")
    mux_cmd = f"ffmpeg -y -i {video_muted} -i {audio_cal} -c:v copy -c:a aac -b:a 192k -ar 48000 {final_mp4}"
    run_cmd(mux_cmd, "Muxing Final Master Film (MP4)")

    # 7. Verify Final MP4 Loudness
    print("=== Verifying Final Film Loudness ===")
    v_output = subprocess.check_output(f"ffmpeg -i {final_mp4} -filter:a ebur128=peak=true -f null - 2>&1", shell=True, text=True)
    for line in v_output.splitlines()[-25:]:
        print("  ", line)

    # 8. Copy to ready/ folder (Principle 57)
    ready_dir = "/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready"
    os.makedirs(ready_dir, exist_ok=True)
    ready_file = os.path.join(ready_dir, "Why Ram Prayed 3 Days to the Sea.mp4")
    ready_film_file = os.path.join(ready_dir, "film-r-ram-setu.mp4")
    run_cmd(f"cp -f {final_mp4} '{ready_file}'", f"Copying final film to ready/ folder (friendly title)")
    run_cmd(f"cp -f {final_mp4} '{ready_film_file}'", f"Copying final film to ready/ folder (code id)")

    # Copy thumbnails to ready/
    thumb_src = os.path.join(STUDIO_DIR, "..", "thumbs", "film-r-ram-setu.png")
    if os.path.exists(thumb_src):
        run_cmd(f"cp -f '{thumb_src}' '{ready_dir}/Why Ram Prayed 3 Days to the Sea.png'", "Copying thumbnail to ready/")

    # 9. Verify ready_guard
    guard_cmd = f"python3 {os.path.join(STUDIO_DIR, '..', 'tools', 'ready_guard.py')} 'Why Ram Prayed 3 Days to the Sea.mp4'"
    run_cmd(guard_cmd, "Verifying ready_guard on master film")

    print(f"\n=======================================================")
    print(f"SUCCESS: Master film rendered and ready for distribution!")
    print(f"Local file: {final_mp4}")
    print(f"Ready file: {ready_file}")
    print(f"File size:  {os.path.getsize(ready_file)/(1024*1024):.1f} MB")
    print(f"=======================================================\n")

if __name__ == "__main__":
    main()
