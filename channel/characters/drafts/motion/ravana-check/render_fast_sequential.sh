#!/bin/bash
set -e

CDIR="/Users/nikhilkumar/Projects/AplhaMinds/channel/studio"
cd "$CDIR"
mkdir -p out/film-r-ravana-end/chunks

echo "======================================================================"
echo "🚀 100% GPU Render (Concurrency 6, Hardware Acceleration: REQUIRED)"
echo "   Renderer: ANGLE (Metal) | Encoder: VideoToolbox (Hardware)"
echo "======================================================================"

declare -a CHUNKS=(
  "00:0:1499"
  "01:1500:2999"
  "02:3000:4499"
  "03:4500:5999"
  "04:6000:7499"
  "05:7500:8999"
  "06:9000:10499"
  "07:10500:11999"
  "08:12000:13499"
  "09:13500:14999"
  "10:15000:16499"
  "11:16500:17999"
  "12:18000:19499"
  "13:19500:20999"
  "14:21000:21754"
)

for entry in "${CHUNKS[@]}"; do
  IFS=':' read -r num start end <<< "$entry"
  echo ""
  echo ">>> [STARTING] Chunk ${num} (frames ${start}-${end}) <<<"
  npx remotion render film-r-ravana-end \
    out/film-r-ravana-end/chunks/chunk_${num}.mp4 \
    --frames="${start}-${end}" \
    --muted \
    --concurrency=6 \
    --gl=angle \
    --hardware-acceleration=required
  echo ">>> [COMPLETED] Chunk ${num} <<<"
done

echo ""
echo "======================================================================"
echo "🎉 ALL 15 CHUNKS RENDERED SUCCESSFULLY WITH 100% GPU HARDWARE!"
echo "Now run ./finish_and_mux.sh to create the final video!"
echo "======================================================================"
