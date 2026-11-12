# Audit 04-thu-wisdom: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/04 - Gita 2.47 Result Ki Tension v5.mp4`

Length 39.9s, loudness -16.1 LUFS (target -16), closing line 15.9 vs median 13.3 chars/s.
Features on: none. Pop scan: 19 events, 9 unexplained. Frame 0 fill 29% vs line 0 48%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [pop-scan] fix in `render` at 4.1s: Unexplained sudden change at 4.10-4.43s (change 3.0, 9.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 04-thu-wisdom`.
- **warn** [pop-scan] fix in `render` at 6.0s: Unexplained sudden change at 6.00-6.00s (change 3.1, 27.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 04-thu-wisdom`.
- **warn** [pop-scan] fix in `render` at 11.9s: Unexplained sudden change at 11.93-12.27s (change 3.4, 35.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 04-thu-wisdom`.
- **warn** [pop-scan] fix in `render` at 13.1s: Unexplained sudden change at 13.13-13.13s (change 2.9, 40.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 04-thu-wisdom`.
- **warn** [pop-scan] fix in `render` at 15.8s: Unexplained sudden change at 15.83-16.67s (change 9.7, 9.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 04-thu-wisdom`.
- **warn** [pop-scan] fix in `render` at 19.8s: Unexplained sudden change at 19.80-19.80s (change 3.5, 79.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 04-thu-wisdom`.
- **warn** [pop-scan] fix in `render`: 3 more unexplained changes not listed. Run tools/pop_scan.py.
