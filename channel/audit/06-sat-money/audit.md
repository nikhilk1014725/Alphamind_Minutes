# Audit 06-sat-money: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/06 - 800 Log = 1 Crore v7.mp4`

Length 42.0s, loudness -16.3 LUFS (target -16), closing line 15.7 vs median 12.8 chars/s.
Features on: none. Pop scan: 21 events, 9 unexplained. Frame 0 fill 51% vs line 0 76%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [pop-scan] fix in `render` at 1.3s: Unexplained sudden change at 1.33-1.33s (change 2.5, 10.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 06-sat-money`.
- **warn** [pop-scan] fix in `render` at 1.8s: Unexplained sudden change at 1.80-1.80s (change 2.7, 10.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 06-sat-money`.
- **warn** [pop-scan] fix in `render` at 7.1s: Unexplained sudden change at 7.07-7.07s (change 3.6, 11.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 06-sat-money`.
- **warn** [pop-scan] fix in `render` at 8.4s: Unexplained sudden change at 8.37-8.37s (change 2.9, 9.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 06-sat-money`.
- **warn** [pop-scan] fix in `render` at 13.1s: Unexplained sudden change at 13.07-13.07s (change 3.3, 3.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 06-sat-money`.
- **warn** [pop-scan] fix in `render` at 13.5s: Unexplained sudden change at 13.53-13.53s (change 3.0, 3.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 06-sat-money`.
- **warn** [pop-scan] fix in `render`: 3 more unexplained changes not listed. Run tools/pop_scan.py.
