# Audit 11-mon-generalist: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week03/11 - AI Generalist Kai Skills v2.mp4`

Length 33.2s, loudness -16.0 LUFS (target -16), closing line 15.9 vs median 13.9 chars/s.
Features on: none. Pop scan: 12 events, 4 unexplained. Frame 0 fill 51% vs line 0 71%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [pop-scan] fix in `render` at 11.0s: Unexplained sudden change at 10.97-10.97s (change 3.1, 29.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 11-mon-generalist`.
- **warn** [pop-scan] fix in `render` at 13.2s: Unexplained sudden change at 13.23-13.23s (change 2.5, 46.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 11-mon-generalist`.
- **warn** [pop-scan] fix in `render` at 16.9s: Unexplained sudden change at 16.87-16.87s (change 2.9, 29.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 11-mon-generalist`.
- **warn** [pop-scan] fix in `render` at 20.9s: Unexplained sudden change at 20.93-20.93s (change 2.7, 16.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 11-mon-generalist`.
