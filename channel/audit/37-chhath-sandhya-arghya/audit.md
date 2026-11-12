# Audit 37-chhath-sandhya-arghya: PASS (frame review done)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/37 - 15 Nov Chhath mein arghya sirf subah ka Teesra din alag v1.mp4`

Length 32.0s, loudness -16.6 LUFS (target -16), closing line 17.8 vs median 15.1 chars/s.
Features on: frame0=True. Pop scan: 22 events, 15 unexplained. Frame 0 fill 53% vs line 0 50%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 2.0s: Unexplained sudden change at 2.03-2.03s (change 3.2, 21.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 37-chhath-sandhya-arghya`.
- **warn** [pop-scan] fix in `render` at 4.5s: Unexplained sudden change at 4.47-4.47s (change 3.5, 107.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 37-chhath-sandhya-arghya`.
- **warn** [pop-scan] fix in `render` at 7.0s: Unexplained sudden change at 7.03-7.03s (change 3.5, 19.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 37-chhath-sandhya-arghya`.
- **warn** [pop-scan] fix in `render` at 7.9s: Unexplained sudden change at 7.90-7.90s (change 2.6, 24.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 37-chhath-sandhya-arghya`.
- **warn** [pop-scan] fix in `render` at 10.5s: Unexplained sudden change at 10.53-10.53s (change 4.9, 22.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 37-chhath-sandhya-arghya`.
- **warn** [pop-scan] fix in `render` at 11.5s: Unexplained sudden change at 11.47-11.47s (change 3.3, 37.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 37-chhath-sandhya-arghya`.
- **warn** [pop-scan] fix in `render`: 9 more unexplained changes not listed. Run tools/pop_scan.py.
- frame review done: 15 unexplained pops are caption swaps (single-frame, small). Doobta suraj band touches card edge (warn).
