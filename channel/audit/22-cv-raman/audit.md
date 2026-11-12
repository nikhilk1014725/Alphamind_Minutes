# Audit 22-cv-raman: PASS (measured checks + frame review, no blocker)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week06/22 - Samundar Neela Kyun v5.mp4`

Length 29.5 s. Loudness -16.1 LUFS (target -16). True peak -4.4 dBFS (limit -1.0). Closing line 18.4 vs median 14.6 chars/s. Features on: frame0. Pop scan: 16 events, 3 unexplained (5.70, 7.13, 23.97 s): caption swaps, judged earlier, not redone. The other 12 are expected or explained (21.70 flood, 26.13 Nobel beat, card and line starts).

## Frame review (full-size frames, 2026-11-02)
Frames checked: 0, 2.6, 7.4, 8.5, 9.0, 9.6, 9.8, 11.6, 12.0, 14.8, 18.3, 21.2, 21.7, 24.5, 26.13, 26.3, 26.6, 27.7, 29.5 s. Close crops at 2.6, 12.0, 24.5, 26.6, 27.7 s.

- **Frame 0:** card drawn with content (sea, sun, narrator, '?' bubble, chip, sticker "Samundar neela kyun?"). Cover test passes: it differs from 23 (diya windows) and 24 (robot and phone).
- **Line 0 (2.6 s):** sun ray tip about 8 px from the sticker edge. No overlap. OK.
- **Line 1 (7.4 to 9.8 s):** steamship, figure seen from behind with no face, tag "London se Bombay, 1921". The "C. V. Raman" tag lands at 9.6 to 9.8 s, on "Raman" at the end of the line. OK.
- **Line 2 (11.6, 12.0 s):** "Aasman ki parchhai?" chip. Sun ray about 8 px from the chip edge, no touch. The faint cloud copies on the mirror panel are semi-transparent by plan ("faint mirror copy"). They stay in place in both frames, so this is not a cross-fade ghost. OK.
- **Line 3 (14.8 s):** deck, "Nature" tile, letter, figure with no face. OK.
- **Line 4 (18.3 s):** before/after split, molecule dots, "Dhoop andar" / "Anu bikherte". OK.
- **Line 5 (21.2, 21.7 s):** pale water, flood disc from the beam point at 21.7 s. Chip "Samundar neela" pops at about 21.77 s, so it is not up yet at 21.7 (expected). OK.
- **Line 6 (24.5, 26.13, 26.3, 26.6 s):** "1928 Raman Effect" chip, then the 1930 medal with "Physics ka Nobel" chip by 26.3 s. Narrator's hair about 10 px from the medal rim at 24.5 s. Sparkle about 10 px from his head at 26.6 s. Face not covered. Warn (minor).
- **Line 7 (27.7, 29.5 s):** shared EndCard. Subscribe button clean. Sun about 10 px below Subscribe, no touch. Last frame holds on the end card. No hard jump (pop scan `last_frame_jump` false).
- **Stills:** freezedetect (-60 dB, 0.6 s) found no still stretch.
- **Captions:** Roman Hinglish on every sampled frame, matching the script line. No Devanagari seen.
- **Facts:** each line matches the `facts` field (1921 return voyage London to Bombay, note to Nature on arrival, 1928 Raman Effect, 1930 Nobel in Physics).
- **Thumbnail** (`thumbs/22-cv-raman.png`, 1080x1920): headline readable, promise matches the video. Warn: the text "sirf aasman ka nahi" runs to the edge of its pill (see issues).

## Issues (all warn, none blocks)
- **warn** [visual-brief] fix in `script` at 26.7s: Line 7 has no `visual` note. The script line says only "End card."
- **warn** [frame0] fix in `voice` at 0.0s: line 0 starts at 0.35 s, limit 0.3 s (50 ms over). The first caption is already on at frame 0.
- **warn** [thumbnail] fix in `thumbnail`: script changed after the thumbnail was made. Re-run make_thumbs.py after the text fix.
- **warn** [thumbnail-text] fix in `thumbnail`: "sirf aasman ka nahi" runs to the pill edge, last letters touch the border. Shorten or widen the pill.
- **warn** [frame-review] fix in `card` at 24.5s: narrator's hair about 10 px from the medal rim; sparkle at 26.6 s about 10 px from his head. Optional: move about 20 px.
- **warn** [pop-scan] 5.70, 7.13, 23.97 s: caption swaps, card unchanged. Judged earlier; not redone.

## Not checked
- Sound: levels measured only (loudness, true peak, sfx levels). Not heard. The owner does the final listen.
- Phone view: checked on the full-size frames, not on a phone.
- Thumbnail rule is paused (2026-11-01), so the thumbnail warnings are for information.
