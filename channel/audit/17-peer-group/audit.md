# Audit 17-peer-group: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week04/17 - Akele Mat Seekhiye v2.mp4`

Length 22.4s, loudness -16.1 LUFS (target -16), closing line 14.6 vs median 12.4 chars/s.
Features on: none. Pop scan: 8 events, 1 unexplained. Frame 0 fill 29% vs line 0 73%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [pop-scan] fix in `render` at 7.8s: Unexplained sudden change at 7.80-8.17s (change 2.6, 19.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 17-peer-group`.
