#!/bin/bash
set -e
cd "$(dirname "$0")"
mkdir -p out/film-r-ram-setu-stills

FRAMES=(
  "150:still_01_frame150_cold_open_darbha.png"
  "1800:still_02_frame1800_shore_army.png"
  "3600:still_03_frame3600_night_prayer.png"
  "5700:still_04_frame5700_rama_wrath_bow.png"
  "6600:still_05_frame6600_boiling_sea.png"
  "7800:still_06_frame7800_samudra_arrives.png"
  "10800:still_07_frame10800_nala_revealed.png"
  "14100:still_08_frame14100_building_causeway.png"
  "16500:still_09_frame16500_floating_stones_ram.png"
  "18000:still_10_frame18000_squirrel_palm.png"
  "19500:still_11_frame19500_finished_setu_suvela.png"
)

echo "Rendering 11 stills for film-r-ram-setu..."
for item in "${FRAMES[@]}"; do
  IFS=":" read -r frame name <<< "$item"
  echo "Rendering $name (frame $frame)..."
  npx remotion still film-r-ram-setu "out/film-r-ram-setu-stills/$name" --frame="$frame" --gl=angle --overwrite
done

echo "Done rendering stills!"
