# Audit 42-roz-50-bachao: PASS (frame review done)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week07/42 - Roz Rs 50 bachaiye saal bhar mein Rs 18250 v2.mp4`

Length 27.2s, loudness -16.6 LUFS (target -16), closing line 16.1 vs median 15.6 chars/s.
Features on: frame0=True. Pop scan: 10 events, 3 unexplained. Frame 0 fill 25% vs line 0 25%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 5.9s: Unexplained sudden change at 5.90-5.90s (change 2.6, 8.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 42-roz-50-bachao`.
- **warn** [pop-scan] fix in `render` at 19.8s: Unexplained sudden change at 19.80-19.80s (change 2.6, 9.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 42-roz-50-bachao`.
- **warn** [pop-scan] fix in `render` at 22.0s: Unexplained sudden change at 22.00-22.00s (change 2.7, 10.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 42-roz-50-bachao`.
