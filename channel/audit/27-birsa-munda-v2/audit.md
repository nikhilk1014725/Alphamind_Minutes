# Audit 27-birsa-munda-v2: PASS (frame review done, v3)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week07/27 - Bachche Ko 15 November Ka Matlab v3.mp4`

Length 27.6s, loudness -16.5 LUFS (target -16), closing line 14.1 vs median 13.6 chars/s.
Features on: frame0=True. Pop scan: 12 events, 5 unexplained. Frame 0 fill 48% vs line 0 48%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 5.5s: Unexplained sudden change at 5.47-5.47s (change 3.0, 2.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 27-birsa-munda-v2`.
- **warn** [pop-scan] fix in `render` at 6.5s: Unexplained sudden change at 6.53-7.17s (change 7.9, 8.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 27-birsa-munda-v2`.
- **warn** [pop-scan] fix in `render` at 8.3s: Unexplained sudden change at 8.33-8.33s (change 2.9, 73.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 27-birsa-munda-v2`.
- **warn** [pop-scan] fix in `render` at 9.9s: Unexplained sudden change at 9.90-9.90s (change 3.8, 2.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 27-birsa-munda-v2`.
- **warn** [pop-scan] fix in `render` at 23.5s: Unexplained sudden change at 23.50-23.50s (change 2.5, 3.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 27-birsa-munda-v2`.

## Frame review (v3, fresh auditor)
- Round-1 blockers fixed: Doosri baat card no longer crosses the "Cabinet ne tay kiya" chip (frames 9.8-10.8); 15 and November never covered at 22.1-23.1.
- warn [card] line 4, 11.2-12.9: tick covers last letter of "baat".
- warn [card] line 7, 22.2-23.3: cards merge hidden behind the block.
- 5 pop-scan events all judged intended (card flip, plate landing, caption change, sparkle).
- Frame 0 states premise; all text Roman Hinglish; no ghosts or clipping. Not heard: voice and level by ear.
