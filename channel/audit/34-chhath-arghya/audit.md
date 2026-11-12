# Audit 34-chhath-arghya: PASS (frame review done)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/34 - Chhath ke 4 din kis suraj ko kab arghya v2.mp4`

Length 32.2s, loudness -16.3 LUFS (target -16), closing line 16.2 vs median 15.5 chars/s.
Features on: frame0=True. Pop scan: 11 events, 4 unexplained. Frame 0 fill 77% vs line 0 77%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 5.4s: Unexplained sudden change at 5.40-5.40s (change 2.8, 42.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 34-chhath-arghya`.
- **warn** [pop-scan] fix in `render` at 9.7s: Unexplained sudden change at 9.70-9.70s (change 2.6, 13.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 34-chhath-arghya`.
- **warn** [pop-scan] fix in `render` at 15.5s: Unexplained sudden change at 15.50-15.50s (change 2.7, 118.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 34-chhath-arghya`.
- **warn** [pop-scan] fix in `render` at 19.9s: Unexplained sudden change at 19.87-19.87s (change 3.4, 104.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 34-chhath-arghya`.
