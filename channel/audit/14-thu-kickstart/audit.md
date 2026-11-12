# Audit 14-thu-kickstart: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week03/14 - Mood Ka Intezaar Mat Kijiye v2.mp4`

Length 26.3s, loudness -16.1 LUFS (target -16), closing line 15.7 vs median 13.4 chars/s.
Features on: none. Pop scan: 11 events, 2 unexplained. Frame 0 fill 29% vs line 0 48%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `card` at 0.0s: Line 0's card is described as empty or blank. Frame 0 is the Instagram cover: draw the card with real content from frame 0 (PRINCIPLES 16).
- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [last-frame] fix in `render` at 26.2s: Hard jump on the last frame (change 116.1, 1733.4x local median at 26.2s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 14.2s: Unexplained sudden change at 14.20-14.20s (change 2.8, 6.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 14-thu-kickstart`.
- **warn** [pop-scan] fix in `render` at 15.1s: Unexplained sudden change at 15.10-15.10s (change 2.8, 38.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 14-thu-kickstart`.
