# Audit 26-interview-kamra-awaaz: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week06/26 - Interview Mein Aap Kaise Dikhte Hain v2.mp4`

Length 37.3s, loudness -16.5 LUFS (target -16), closing line 14.2 vs median 13.6 chars/s.
Features on: frame0=True, camera=push. Pop scan: 20 events, 7 unexplained. Frame 0 fill 65% vs line 0 65%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [features] fix in `script`: 2 features on (camera, frame0). Plan is one per video, so a result can be traced to one cause.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 7.4s: Unexplained sudden change at 7.43-7.43s (change 3.7, 5.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 26-interview-kamra-awaaz`.
- **warn** [pop-scan] fix in `render` at 9.0s: Unexplained sudden change at 9.03-9.03s (change 3.2, 12.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 26-interview-kamra-awaaz`.
- **warn** [pop-scan] fix in `render` at 11.2s: Unexplained sudden change at 11.20-11.20s (change 2.8, 25.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 26-interview-kamra-awaaz`.
- **warn** [pop-scan] fix in `render` at 19.7s: Unexplained sudden change at 19.70-19.70s (change 2.6, 13.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 26-interview-kamra-awaaz`.
- **warn** [pop-scan] fix in `render` at 22.1s: Unexplained sudden change at 22.10-22.10s (change 2.6, 8.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 26-interview-kamra-awaaz`.
- **warn** [pop-scan] fix in `render` at 26.8s: Unexplained sudden change at 26.83-26.83s (change 3.5, 2.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 26-interview-kamra-awaaz`.
- **warn** [pop-scan] fix in `render`: 1 more unexplained changes not listed. Run tools/pop_scan.py.


> Frame review: done by the OWNER (manual look, 2026-11-03). No agent frame audit was run on this render.
