# Audit 07-sun-recap: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/07 - Is Hafte Ki 4 Baatein v3.mp4`

Length 30.6s, loudness -15.9 LUFS (target -16), closing line 15.7 vs median 13.7 chars/s.
Features on: none. Pop scan: 12 events, 4 unexplained. Frame 0 fill 51% vs line 0 84%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [last-frame] fix in `render` at 30.5s: Hard jump on the last frame (change 109.1, 1545.7x local median at 30.5s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 9.4s: Unexplained sudden change at 9.43-9.43s (change 2.5, 67.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 07-sun-recap`.
- **warn** [pop-scan] fix in `render` at 14.5s: Unexplained sudden change at 14.50-14.50s (change 3.4, 5.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 07-sun-recap`.
- **warn** [pop-scan] fix in `render` at 19.2s: Unexplained sudden change at 19.23-19.23s (change 2.9, 6.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 07-sun-recap`.
- **warn** [pop-scan] fix in `render` at 24.0s: Unexplained sudden change at 24.03-24.03s (change 2.8, 5.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 07-sun-recap`.
