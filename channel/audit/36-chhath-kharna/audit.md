# Audit 36-chhath-kharna: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/36 - Kharna 14 Nov kheer ke teen kadam v3.mp4`

Length 30.7s, loudness -16.8 LUFS (target -16), closing line 13.3 vs median 13.7 chars/s.
Features on: frame0=True. Pop scan: 11 events, 4 unexplained. Frame 0 fill 61% vs line 0 62%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 16.1s: Unexplained sudden change at 16.10-16.10s (change 2.7, 5.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 36-chhath-kharna`.
- **warn** [pop-scan] fix in `render` at 18.2s: Unexplained sudden change at 18.23-18.23s (change 2.8, 34.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 36-chhath-kharna`.
- **warn** [pop-scan] fix in `render` at 19.3s: Unexplained sudden change at 19.30-19.30s (change 3.0, 147.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 36-chhath-kharna`.
- **warn** [pop-scan] fix in `render` at 26.0s: Unexplained sudden change at 25.97-26.13s (change 12.4, 53.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 36-chhath-kharna`.

Frame review done (v3): 0 blockers. Calendar big 14, November, Saturday fully inside sheet at 24.6-27.5 s; chip clean; sheet exits down-left (25.97 pop = card to endcard swap, intended). Warns: Manyavar 15 Nov, flat salt cross-out, endcard tiles covered. Not heard: owner listens.
