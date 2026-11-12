# Audit 03-wed-indian-hero: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/03 - Kalam Seat Nahi Mili v4.mp4`

Length 51.1s, loudness -16.0 LUFS (target -16), closing line 15.7 vs median 13.9 chars/s.
Features on: none. Pop scan: 25 events, 11 unexplained. Frame 0 fill 76% vs line 0 79%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [invented-number] fix in `card` at 14.0s: Card shows '9' but it is not in the script or facts. Small number: check it is a count of drawn items or an ordinal from the line.
- **warn** [invented-number] fix in `card` at 14.0s: Card shows '9' but it is not in the script or facts. Small number: check it is a count of drawn items or an ordinal from the line.
- **warn** [invented-number] fix in `card` at 24.3s: Card shows '3' but it is not in the script or facts. Small number: check it is a count of drawn items or an ordinal from the line.
- **warn** [last-frame] fix in `render` at 51.0s: Hard jump on the last frame (change 108.7, 1543.2x local median at 51.0s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 1.6s: Unexplained sudden change at 1.57-1.57s (change 4.9, 65.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 03-wed-indian-hero`.
- **warn** [pop-scan] fix in `render` at 2.0s: Unexplained sudden change at 2.00-2.00s (change 3.8, 35.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 03-wed-indian-hero`.
- **warn** [pop-scan] fix in `render` at 3.9s: Unexplained sudden change at 3.93-4.57s (change 8.9, 4.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 03-wed-indian-hero`.
- **warn** [pop-scan] fix in `render` at 5.4s: Unexplained sudden change at 5.37-5.37s (change 2.6, 9.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 03-wed-indian-hero`.
- **warn** [pop-scan] fix in `render` at 6.2s: Unexplained sudden change at 6.20-6.20s (change 4.1, 56.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 03-wed-indian-hero`.
- **warn** [pop-scan] fix in `render` at 8.2s: Unexplained sudden change at 8.23-8.23s (change 2.9, 44.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 03-wed-indian-hero`.
- **warn** [pop-scan] fix in `render`: 5 more unexplained changes not listed. Run tools/pop_scan.py.
