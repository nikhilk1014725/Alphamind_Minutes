# Audit 35-chhath-nahay-khay: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/35 - Nahay Khay 13 Nov Chhath ki pehli subah v1.mp4`

Length 28.1s, loudness -16.5 LUFS (target -16), closing line 16.4 vs median 12.8 chars/s.
Features on: frame0=True. Pop scan: 12 events, 6 unexplained. Frame 0 fill 62% vs line 0 59%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 1.4s: Unexplained sudden change at 1.40-1.77s (change 3.5, 22.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 35-chhath-nahay-khay`.
- **warn** [pop-scan] fix in `render` at 9.7s: Unexplained sudden change at 9.67-9.67s (change 3.1, 128.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 35-chhath-nahay-khay`.
- **warn** [pop-scan] fix in `render` at 11.6s: Unexplained sudden change at 11.60-11.60s (change 2.6, 7.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 35-chhath-nahay-khay`.
- **warn** [pop-scan] fix in `render` at 12.3s: Unexplained sudden change at 12.30-13.10s (change 23.1, 14.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 35-chhath-nahay-khay`.
- **warn** [pop-scan] fix in `render` at 13.9s: Unexplained sudden change at 13.87-13.87s (change 3.0, 13.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 35-chhath-nahay-khay`.
- **warn** [pop-scan] fix in `render` at 22.5s: Unexplained sudden change at 22.53-22.53s (change 2.8, 24.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 35-chhath-nahay-khay`.
