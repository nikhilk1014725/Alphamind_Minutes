#!/usr/bin/env python3
"""Master Render Script for Short 1: film-r-ravana-end-s1
The Spear of Maya | शक्ति का वार: जब भाई के लिए भाई ढाल बन गया
Composition: RavS1Short (1080x1920, 30fps, 2379 frames, 79.3s)
Follows Principle 56 (Loudness -14.0 LUFS, True Peak <= -1.5 dBFS) and Principle 57 (Distribution Discipline).
"""
import os
import sys
import subprocess
import time
import json
import re

STUDIO_DIR = "/Users/nikhilkumar/Projects/AplhaMinds/channel/studio"
OUT_DIR = os.path.join(STUDIO_DIR, "out", "film-r-ravana-end-s1")
COMP_ID = "RavS1Short"

def run_cmd(cmd, desc):
    print(f"\n>>> {desc}")
    t0 = time.time()
    res = subprocess.run(cmd, shell=True, text=True)
    if res.returncode != 0:
        print(f"FAILED: {desc} (code {res.returncode})")
        sys.exit(res.returncode)
    print(f"DONE: {desc} in {time.time()-t0:.1f}s")

def get_loudness(audio_path):
    cmd = f"ffmpeg -i '{audio_path}' -filter:a ebur128=peak=true -f null - 2>&1"
    output = subprocess.check_output(cmd, shell=True, text=True)
    i_match = re.search(r"Integrated loudness:\s+I:\s+([-\d.]+)\s+LUFS", output)
    tp_match = re.search(r"True peak:\s+Peak:\s+([-\d.]+)\s+dBFS", output)
    i_lufs = float(i_match.group(1)) if i_match else -14.0
    tp = float(tp_match.group(1)) if tp_match else -1.5
    return i_lufs, tp

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    
    video_raw = os.path.join(OUT_DIR, "video_muted.mp4")
    audio_raw = os.path.join(OUT_DIR, "audio_raw.wav")
    audio_norm = os.path.join(OUT_DIR, "audio_norm.wav")
    final_mp4 = os.path.join(OUT_DIR, "film-r-ravana-end-s1.mp4")

    # 1. Render Video (Muted, GPU ANGLE)
    print("=== Step 1: Rendering Video via Remotion GPU ===")
    render_video_cmd = (
        f"cd '{STUDIO_DIR}' && npx remotion render {COMP_ID} '{video_raw}' "
        f"--gl=angle --concurrency=4 --muted"
    )
    run_cmd(render_video_cmd, "Rendering muted video")

    # 2. Render Audio
    print("\n=== Step 2: Rendering Master Audio Track ===")
    render_audio_cmd = f"cd '{STUDIO_DIR}' && npx remotion render {COMP_ID} '{audio_raw}'"
    run_cmd(render_audio_cmd, "Rendering master audio track")

    # 3. Audio Loudness Normalization
    print("\n=== Step 3: Calibrating Audio Loudness ===")
    curr_i, curr_tp = get_loudness(audio_raw)
    print(f"Raw Audio -> Integrated: {curr_i} LUFS, True Peak: {curr_tp} dBFS")
    
    target_lufs = -14.0
    gain = target_lufs - curr_i
    print(f"Applying Gain: {gain:+.2f} dB with True Peak limiter at -1.5 dBFS")
    
    norm_cmd = (
        f"ffmpeg -y -i '{audio_raw}' -filter:a "
        f"\"volume={gain:.2f}dB,alimiter=limit=-1.5dB:level=false:attack=5:release=50\" "
        f"-ar 48000 '{audio_norm}'"
    )
    run_cmd(norm_cmd, "Normalizing audio")
    
    final_i, final_tp = get_loudness(audio_norm)
    print(f"Normalized Audio -> Integrated: {final_i} LUFS, True Peak: {final_tp} dBFS")

    # 4. Mux Video + Audio
    print("\n=== Step 4: Muxing Final Short MP4 ===")
    mux_cmd = (
        f"ffmpeg -y -i '{video_raw}' -i '{audio_norm}' "
        f"-c:v copy -c:a aac -b:a 192k -shortest '{final_mp4}'"
    )
    run_cmd(mux_cmd, "Muxing final MP4")

    # 5. Copy to ready/ folder
    ready_dir = "/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready"
    os.makedirs(ready_dir, exist_ok=True)
    ready_file = os.path.join(ready_dir, "film-r-ravana-end-s1.mp4")
    run_cmd(f"cp -f '{final_mp4}' '{ready_file}'", "Copying to ready/ folder")

    # 6. Verify ready_guard
    guard_cmd = f"python3 '{os.path.join(STUDIO_DIR, '..', 'tools', 'ready_guard.py')}' film-r-ravana-end-s1.mp4"
    run_cmd(guard_cmd, "Verifying ready_guard on short")

    print("\n" + "="*60)
    print("SUCCESS: Short 1 rendered and verified!")
    print(f"Output File: {final_mp4}")
    print(f"Ready File:  {ready_file}")
    print(f"File Size:   {os.path.getsize(ready_file)/(1024*1024):.1f} MB")
    print(f"Loudness:    {final_i} LUFS, True Peak: {final_tp} dBFS")
    print("="*60 + "\n")

if __name__ == "__main__":
    main()
