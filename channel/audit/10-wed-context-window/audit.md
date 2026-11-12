# Audit 10-wed-context-window: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week02/10 - AI Ki Yaaddasht Context Window v3.mp4`

Length 30.3s, loudness -15.9 LUFS (target -16), closing line 15.7 vs median 13.4 chars/s.
Features on: none. Pop scan: 10 events, 1 unexplained. Frame 0 fill 13% vs line 0 45%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [pop-scan] fix in `render` at 22.7s: Unexplained sudden change at 22.70-22.70s (change 2.8, 4.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 10-wed-context-window`.
