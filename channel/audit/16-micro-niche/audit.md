# Audit 16-micro-niche: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week04/16 - Chhoti Problem Bada Mauka v2.mp4`

Length 23.6s, loudness -16.1 LUFS (target -16), closing line 15.7 vs median 13.5 chars/s.
Features on: none. Pop scan: 11 events, 3 unexplained. Frame 0 fill 51% vs line 0 75%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [pop-scan] fix in `render` at 1.1s: Unexplained sudden change at 1.07-1.07s (change 3.0, 3.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 16-micro-niche`.
- **warn** [pop-scan] fix in `render` at 4.5s: Unexplained sudden change at 4.47-4.47s (change 3.1, 8.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 16-micro-niche`.
- **warn** [pop-scan] fix in `render` at 6.4s: Unexplained sudden change at 6.37-6.37s (change 2.7, 12.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 16-micro-niche`.
