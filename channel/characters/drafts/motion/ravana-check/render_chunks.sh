#!/bin/bash
# Renders chunks 03-14 of film-r-ravana-end sequentially.
set -e
cd /Users/nikhilkumar/Projects/AplhaMinds/channel/studio

declare -a CHUNKS=(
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
  "14:21000:21268"
)

for entry in "${CHUNKS[@]}"; do
  IFS=':' read -r num start end <<< "$entry"
  echo "=== Rendering chunk_${num} (frames ${start}-${end}) ==="
  npx remotion render film-r-ravana-end \
    out/film-r-ravana-end/chunks/chunk_${num}.mp4 \
    --frames=${start}-${end} \
    --muted \
    --concurrency=4 \
    --gl=angle
  echo "=== chunk_${num} DONE ==="
done

echo "=== ALL CHUNKS DONE ==="
