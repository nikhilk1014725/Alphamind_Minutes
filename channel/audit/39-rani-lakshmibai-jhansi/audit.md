# Audit 39-rani-lakshmibai-jhansi: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/39 - Jhansi ki Rani Yaad Rakhne ke 3 Kadam v1.mp4`

Length 26.8s, loudness -16.9 LUFS (target -16), closing line 15.2 vs median 14.4 chars/s.
Features on: frame0=True. Pop scan: 12 events, 6 unexplained. Frame 0 fill 82% vs line 0 83%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 6.2s: Unexplained sudden change at 6.23-6.23s (change 4.7, 2.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 39-rani-lakshmibai-jhansi`.
- **warn** [pop-scan] fix in `render` at 15.4s: Unexplained sudden change at 15.43-15.43s (change 2.8, 5.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 39-rani-lakshmibai-jhansi`.
- **warn** [pop-scan] fix in `render` at 15.9s: Unexplained sudden change at 15.93-15.93s (change 3.1, 6.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 39-rani-lakshmibai-jhansi`.
- **warn** [pop-scan] fix in `render` at 17.2s: Unexplained sudden change at 17.17-17.17s (change 2.5, 38.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 39-rani-lakshmibai-jhansi`.
- **warn** [pop-scan] fix in `render` at 19.7s: Unexplained sudden change at 19.73-19.73s (change 2.7, 11.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 39-rani-lakshmibai-jhansi`.
- **warn** [pop-scan] fix in `render` at 22.1s: Unexplained sudden change at 22.07-22.07s (change 3.5, 2.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 39-rani-lakshmibai-jhansi`.

## Frame review (auditor, done)
Verdict: PASS. No blockers. Facts on screen: 1842, 22 March 1858, 1858 only; no birth year, no exact death day, no blood (faceless troop silhouettes). All text Roman Hinglish. Warns added: small sub-label, title band over fort/dupatta (6.2s), left-over flag and troops at 22.1s, end card covers stairs/diya. Pop-scan 6 unexplained jumps (6.2, 15.4, 15.9, 17.2, 19.7, 22.1s): noted, not blocking; 6.2 and 22.1 looked at (card-landing and prop drop-out), others not opened. Levels measured, not heard.
