# Audit 01-mon-self-growth: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/01 - 2 Minute Rule v4.mp4`

Length 43.4s, loudness -16.1 LUFS (target -16), closing line 15.7 vs median 13.2 chars/s.
Features on: none. Pop scan: 16 events, 4 unexplained. Frame 0 fill 29% vs line 0 26%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [last-frame] fix in `render` at 43.4s: Hard jump on the last frame (change 115.9, 1609.9x local median at 43.4s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 17.5s: Unexplained sudden change at 17.53-17.53s (change 2.8, 20.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 01-mon-self-growth`.
- **warn** [pop-scan] fix in `render` at 20.0s: Unexplained sudden change at 19.97-19.97s (change 2.5, 11.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 01-mon-self-growth`.
- **warn** [pop-scan] fix in `render` at 32.0s: Unexplained sudden change at 31.97-32.57s (change 14.0, 17.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 01-mon-self-growth`.
- **warn** [pop-scan] fix in `render` at 35.1s: Unexplained sudden change at 35.13-35.13s (change 2.8, 16.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 01-mon-self-growth`.
