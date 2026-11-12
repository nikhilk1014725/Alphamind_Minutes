# Audit 33-sabha-dice-game: PASS (frame review done, 0 blockers)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week07/33 - Draupadi Ne Teesra Vardaan Kyun Nahi Maanga Sabha Parva v2.mp4`

Length 57.1s, loudness -16.6 LUFS (target -16), closing line 12.3 vs median 14.8 chars/s.
Features on: frame0=True. Pop scan: 15 events, 1 unexplained. Frame 0 fill 80% vs line 0 79%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 48.9s: Unexplained sudden change at 48.90-48.90s (change 2.7, 2.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 33-sabha-dice-game`.
