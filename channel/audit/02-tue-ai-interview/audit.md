# Audit 02-tue-ai-interview: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/02 - Interview Rehearsal AI Se v4.mp4`

Length 34.1s, loudness -16.1 LUFS (target -16), closing line 15.9 vs median 13.4 chars/s.
Features on: none. Pop scan: 28 events, 18 unexplained. Frame 0 fill 29% vs line 0 30%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [last-frame] fix in `render` at 34.0s: Hard jump on the last frame (change 116.4, 1612.9x local median at 34.0s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 1.2s: Unexplained sudden change at 1.17-1.40s (change 4.0, 24.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 02-tue-ai-interview`.
- **warn** [pop-scan] fix in `render` at 2.1s: Unexplained sudden change at 2.10-2.10s (change 2.6, 24.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 02-tue-ai-interview`.
- **warn** [pop-scan] fix in `render` at 4.0s: Unexplained sudden change at 4.00-4.00s (change 2.7, 10.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 02-tue-ai-interview`.
- **warn** [pop-scan] fix in `render` at 5.7s: Unexplained sudden change at 5.73-5.73s (change 2.8, 8.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 02-tue-ai-interview`.
- **warn** [pop-scan] fix in `render` at 6.4s: Unexplained sudden change at 6.43-7.10s (change 13.3, 5.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 02-tue-ai-interview`.
- **warn** [pop-scan] fix in `render` at 10.2s: Unexplained sudden change at 10.20-10.20s (change 3.1, 6.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 02-tue-ai-interview`.
- **warn** [pop-scan] fix in `render`: 12 more unexplained changes not listed. Run tools/pop_scan.py.
