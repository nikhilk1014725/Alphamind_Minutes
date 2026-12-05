#!/bin/bash
set -e

STUDIO_DIR="/Users/nikhilkumar/Projects/AplhaMinds/channel/studio"
OUT_DIR="$STUDIO_DIR/out/film-r-ravana-end"
CHUNKS_DIR="$OUT_DIR/chunks"

echo "=== 1. Creating concat list ==="
cat << 'EOF' > "$CHUNKS_DIR/concat_list.txt"
file 'chunk_00.mp4'
file 'chunk_01.mp4'
file 'chunk_02.mp4'
file 'chunk_03.mp4'
file 'chunk_04.mp4'
file 'chunk_05.mp4'
file 'chunk_06.mp4'
file 'chunk_07.mp4'
file 'chunk_08.mp4'
file 'chunk_09.mp4'
file 'chunk_10.mp4'
file 'chunk_11.mp4'
file 'chunk_12.mp4'
file 'chunk_13.mp4'
file 'chunk_14.mp4'
EOF

echo "=== 2. Concatenating 15 chunks into muted video ==="
cd "$CHUNKS_DIR"
ffmpeg -y -f concat -safe 0 -i concat_list.txt -c copy "$OUT_DIR/video_muted.mp4"

echo "=== 3. Mixing audio with outro and strictly clamping duration to 725.17s ==="
ffmpeg -y \
  -t 710.03 -i "$STUDIO_DIR/public/film-r-ravana-end/voice.wav" \
  -t 710.17 -stream_loop -1 -i "$STUDIO_DIR/public/film-r-ravana-end/music.wav" \
  -t 15.0 -i "$STUDIO_DIR/public/leela/outro_bed.wav" \
  -t 15.0 -i "$STUDIO_DIR/public/leela-outro/voice.wav" \
  -filter_complex "[1:a]volume=0.12,afade=t=out:st=709.17:d=1.0[music];[2:a]adelay=710165|710165,volume=0.45[obed];[3:a]adelay=710165|710165[ovoice];[0:a][music][obed][ovoice]amix=inputs=4:normalize=0:duration=longest:dropout_transition=0[mix];[mix]volume=3.7dB,alimiter=limit=0.67[out]" \
  -map "[out]" -ac 2 -ar 48000 -t 725.17 \
  "$OUT_DIR/audio_mixed.wav"

echo "=== 4. Muxing final video with audio ==="
ffmpeg -y \
  -i "$OUT_DIR/video_muted.mp4" \
  -i "$OUT_DIR/audio_mixed.wav" \
  -c:v copy -c:a aac -b:a 192k -shortest \
  "$OUT_DIR/film-r-ravana-end.mp4"

echo "=== 5. Checking loudness (target: -14 LUFS, TP <= -1.5 dBFS) ==="
ffmpeg -i "$OUT_DIR/film-r-ravana-end.mp4" -map 0:a -filter:a ebur128=peak=true -f null - 2>&1 | grep -E "Integrated loudness|I:|True peak|TPK" | tail -6

echo "=========================================="
echo "✅ FINAL VIDEO READY FOR YOUR REVIEW:"
echo "$OUT_DIR/film-r-ravana-end.mp4"
echo "=========================================="
