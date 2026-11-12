#!/bin/bash
# Build the 1-second brand sting used at the start and end of every Short.
# Silent stereo 48 kHz audio track so it concatenates cleanly with voiced bodies.
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ffmpeg -y -hide_banner -loglevel error \
  -f lavfi -i "color=c=0x0B1020:s=1080x1920:r=30:d=1" \
  -f lavfi -i "anullsrc=r=48000:cl=stereo" \
  -vf "drawtext=fontfile=/System/Library/Fonts/Kohinoor.ttc:text='AlphaMind Minutes':fontcolor=0xFFD400:fontsize=96:x=(w-tw)/2:y=(h-th)/2:alpha='min(1,t*4)'" \
  -t 1 -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -ar 48000 -ac 2 \
  "$DIR/brand/sting.mp4"
echo "wrote $DIR/brand/sting.mp4"
