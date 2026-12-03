#!/bin/bash
set -e
mkdir -p out/film-r-ravana-end-s2-stills
rm -f out/film-r-ravana-end-s2-stills/still_*.png

FRAMES=(
  "90:still_01_frame0090_cover.png"
  "263:still_02_frame0263_split.png"
  "484:still_03_frame0484_shloka.png"
  "686:still_04_frame0686_battle_wide.png"
  "810:still_05_frame0810_ravana_arrows.png"
  "928:still_06_frame0928_rama_barefoot.png"
  "1046:still_07_frame1046_rama_weary.png"
  "1174:still_08_frame1174_agastya_descends.png"
  "1293:still_09_frame1293_secret_counsel.png"
  "1446:still_10_frame1446_worship_sun.png"
  "1617:still_11_frame1617_aachaman.png"
  "1749:still_12_frame1749_solar_vigor.png"
  "1869:still_13_frame1869_chariot_descends.png"
  "1998:still_14_frame1998_white_steeds.png"
  "2126:still_15_frame2126_gift_offered.png"
  "2246:still_16_frame2246_mounting_chariot.png"
  "2392:still_17_frame2392_duel_equal.png"
  "2545:still_18_frame2545_inner_strength.png"
  "2699:still_19_frame2699_mirror_close.png"
)

echo "Rendering 19 stills for RavS2Short..."
for item in "${FRAMES[@]}"; do
  IFS=":" read -r frame name <<< "$item"
  echo "Rendering $name (frame $frame)..."
  npx remotion still RavS2Short "out/film-r-ravana-end-s2-stills/$name" --frame="$frame" --gl=angle
done

echo "Building contact sheet..."
python3 ../tools/contact_sheet.py out/film-r-ravana-end-s2-stills out/film-r-ravana-end-s2-stills/contact.png
echo "Done!"
