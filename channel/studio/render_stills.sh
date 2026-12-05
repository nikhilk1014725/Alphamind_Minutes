#!/bin/bash
set -e
mkdir -p out/film-r-ravana-end-stills

FRAMES=(
  "216:still_01_frame216_hook.png"
  "553:still_02_frame553_crown_dust_plant.png"
  "1009:still_03_frame1009_split_glory_dust.png"
  "2630:still_04_frame2630_ravana_eyes.png"
  "3988:still_05_frame3988_shakti_spear.png"
  "4379:still_06_frame4379_shakti_impact.png"
  "5724:still_07_frame5724_hanuman_punch.png"
  "6411:still_08_frame6411_sushena_paste.png"
  "7875:still_09_frame7875_indra_chariot.png"
  "9357:still_10_frame9357_ravana_pivot.png"
  "10670:still_11_frame10670_agastya_stotra.png"
  "12097:still_12_frame12097_arrow_canopy.png"
  "13063:still_13_frame13063_multiplying_heads.png"
  "14367:still_14_frame14367_matali_brahma_orb.png"
  "15290:still_15_frame15290_brahmastra_drawn.png"
  "16170:still_16_frame16170_brahmastra_impact.png"
  "18569:still_17_frame18569_moral_climax.png"
  "20795:still_18_frame20795_crimson_petal_crown.png"
  "21159:still_19_frame21159_floating_stone_setu.png"
)

echo "Rendering 19 stills for film-r-ravana-end..."
for item in "${FRAMES[@]}"; do
  IFS=":" read -r frame name <<< "$item"
  echo "Rendering $name (frame $frame)..."
  npx remotion still film-r-ravana-end "out/film-r-ravana-end-stills/$name" --frame="$frame" --gl=angle
done

echo "Building contact sheet..."
python3 ../tools/contact_sheet.py out/film-r-ravana-end-stills out/film-r-ravana-end-stills/contact.png
echo "Done!"
