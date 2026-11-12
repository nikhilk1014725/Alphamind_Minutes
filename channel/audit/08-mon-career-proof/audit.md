# Audit 08-mon-career-proof: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week02/08 - Degree Ya Kaam Ka Saboot v4.mp4`

Length 28.7s, loudness -16.0 LUFS (target -16), closing line 16.7 vs median 14.0 chars/s.
Features on: none. Pop scan: 15 events, 6 unexplained. Frame 0 fill 34% vs line 0 78%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [last-frame] fix in `render` at 28.6s: Hard jump on the last frame (change 108.4, 1522.1x local median at 28.6s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 1.2s: Unexplained sudden change at 1.23-1.23s (change 3.2, 15.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 08-mon-career-proof`.
- **warn** [pop-scan] fix in `render` at 3.8s: Unexplained sudden change at 3.83-3.83s (change 2.6, 11.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 08-mon-career-proof`.
- **warn** [pop-scan] fix in `render` at 5.7s: Unexplained sudden change at 5.70-6.00s (change 2.6, 14.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 08-mon-career-proof`.
- **warn** [pop-scan] fix in `render` at 13.8s: Unexplained sudden change at 13.77-14.13s (change 3.3, 35.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 08-mon-career-proof`.
- **warn** [pop-scan] fix in `render` at 16.3s: Unexplained sudden change at 16.33-16.33s (change 2.7, 47.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 08-mon-career-proof`.
- **warn** [pop-scan] fix in `render` at 18.2s: Unexplained sudden change at 18.23-18.23s (change 3.6, 7.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 08-mon-career-proof`.
- **warn** [frame-review] fix in `card`: Scale labels 'Degree' and 'Kaam ka saboot' are drawn over the beam line and are tiny. Move labels off the beam and enlarge.
- **warn** [frame-review] fix in `card`: Label 'Mushkil entry' sits on top of the dark gate shape, hard to read. Move it beside or below the gate.
