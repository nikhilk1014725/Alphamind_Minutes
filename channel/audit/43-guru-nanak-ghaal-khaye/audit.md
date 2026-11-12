# Audit 43-guru-nanak-ghaal-khaye: PASS (frame review done, 0 blockers)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/43 - Guru Nanak ki Ang 1245 wali ek line kamaao aur baanto v1.mp4`

Length 27.8s, loudness -15.9 LUFS (target -16), closing line 17.5 vs median 15.0 chars/s.
Features on: frame0=True. Pop scan: 10 events, 3 unexplained. Frame 0 fill 52% vs line 0 53%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 4.7s: Unexplained sudden change at 4.73-4.73s (change 2.8, 8.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 43-guru-nanak-ghaal-khaye`.
- **warn** [pop-scan] fix in `render` at 9.5s: Unexplained sudden change at 9.53-10.10s (change 13.5, 20.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 43-guru-nanak-ghaal-khaye`.
- **warn** [pop-scan] fix in `render` at 16.3s: Unexplained sudden change at 16.30-16.30s (change 3.2, 8.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 43-guru-nanak-ghaal-khaye`.
