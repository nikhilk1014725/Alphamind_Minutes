# Audit 28-roz-ek-english-line: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week07/28 - Roz Ek English Line v3.mp4`

Length 30.0s, loudness -16.1 LUFS (target -16), closing line 13.8 vs median 13.7 chars/s.
Features on: frame0=True. Pop scan: 9 events, 2 unexplained. Frame 0 fill 42% vs line 0 42%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 24.2s: Unexplained sudden change at 24.17-24.17s (change 3.3, 2.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 28-roz-ek-english-line`.
- **warn** [pop-scan] fix in `render` at 24.7s: Unexplained sudden change at 24.73-24.73s (change 3.8, 3.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 28-roz-ek-english-line`.
- **warn** [frame-review] fix in `scene` at 25.2s: Narrator hop on the last step: hair top is clipped by the card top edge for a moment. Keep head inside the card at hop peak. Chai chip right edge sits 5px from the white card edge (11.3 s): tight but inside.
