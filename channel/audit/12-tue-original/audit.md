# Audit 12-tue-original: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week03/12 - Copy Ya Naya Idea v2.mp4`

Length 29.7s, loudness -15.9 LUFS (target -16), closing line 14.6 vs median 12.6 chars/s.
Features on: none. Pop scan: 9 events, 1 unexplained. Frame 0 fill 8% vs line 0 36%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [frame0] fix in `render` at 0.0s: Frame 0 looks mostly empty background (about 8% of the middle band is drawn vs 36% in line 0). Frame 0 is the Instagram cover and the first thing a viewer sees: it should show the premise. Look at frame 0 in beats.jpg (proposed rule R-B).
- **warn** [pop-scan] fix in `render` at 13.6s: Unexplained sudden change at 13.60-13.60s (change 2.9, 10.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 12-tue-original`.
