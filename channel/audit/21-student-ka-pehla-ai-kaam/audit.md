# Audit 21-student-ka-pehla-ai-kaam: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week05/21 - Pehla Chhota Message Aise Sambhaliye v5.mp4`

Length 28.4s, loudness -16.7 LUFS (target -16), closing line 13.8 vs median 13.8 chars/s.
Features on: frame0=True. Pop scan: 14 events, 2 unexplained. Frame 0 fill 58% vs line 0 58%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 1.5s: Unexplained sudden change at 1.50-1.50s (change 2.7, 33.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 21-student-ka-pehla-ai-kaam`.
- **warn** [pop-scan] fix in `render` at 3.0s: Unexplained sudden change at 3.03-3.03s (change 2.7, 36.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 21-student-ka-pehla-ai-kaam`.


> Frame review: done by the OWNER (manual look, 2026-11-03). No agent frame audit was run on this render.
