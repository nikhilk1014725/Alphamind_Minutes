# Audit 23-diwali-diya: PASS (measured checks + frame review, round 3)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week06/23 - Diwali Diya Andhera Darwaaza Roshan v5.mp4`

Length 29.5s, loudness -16.1 LUFS (target -16), closing line 15.4 vs median 12.6 chars/s.
Features on: frame0=True. Pop scan: 15 events, 7 unexplained. Frame 0 fill 32% vs line 0 37%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 7.6s: Unexplained sudden change at 7.60-7.60s (change 3.1, 28.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 23-diwali-diya`.
- **warn** [pop-scan] fix in `render` at 9.1s: Unexplained sudden change at 9.10-9.40s (change 3.0, 9.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 23-diwali-diya`.
- **warn** [pop-scan] fix in `render` at 10.0s: Unexplained sudden change at 10.03-10.27s (change 13.0, 124.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 23-diwali-diya`.
- **warn** [pop-scan] fix in `render` at 15.0s: Unexplained sudden change at 15.00-15.00s (change 3.2, 12.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 23-diwali-diya`.
- **warn** [pop-scan] fix in `render` at 16.8s: Unexplained sudden change at 16.80-16.80s (change 2.8, 11.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 23-diwali-diya`.
- **warn** [pop-scan] fix in `render` at 21.8s: Unexplained sudden change at 21.77-22.00s (change 5.7, 19.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 23-diwali-diya`.
- **warn** [pop-scan] fix in `render`: 1 more unexplained changes not listed. Run tools/pop_scan.py.
