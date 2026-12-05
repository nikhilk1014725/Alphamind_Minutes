#!/bin/bash
set -e

CDIR="/Users/nikhilkumar/Projects/AplhaMinds/channel/studio"
cd "$CDIR"
mkdir -p out/film-r-ravana-end/chunks

render_chunk() {
  local num="$1"
  local start="$2"
  local end="$3"
  echo "🚀 [START] Chunk ${num} (frames ${start}-${end})"
  npx remotion render film-r-ravana-end \
    out/film-r-ravana-end/chunks/chunk_${num}.mp4 \
    --frames="${start}-${end}" \
    --muted \
    --concurrency=2 \
    --gl=angle
  echo "✅ [DONE] Chunk ${num}"
}

export -f render_chunk

CHUNKS=(
  "00 0 1499"
  "01 1500 2999"
  "02 3000 4499"
  "03 4500 5999"
  "04 6000 7499"
  "05 7500 8999"
  "06 9000 10499"
  "07 10500 11999"
  "08 12000 13499"
  "09 13500 14999"
  "10 15000 16499"
  "11 16500 17999"
  "12 18000 19499"
  "13 19500 20999"
  "14 21000 21754"
)

# Run 3 chunks at a time in parallel
printf "%s\n" "${CHUNKS[@]}" | xargs -n 3 -P 3 bash -c 'render_chunk "$@"' _

echo "=========================================="
echo "🎉 ALL 15 CHUNKS RENDERED SUCCESSFULLY!"
echo "=========================================="
