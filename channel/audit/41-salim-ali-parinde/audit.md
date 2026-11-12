# Audit 41-salim-ali-parinde: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week07/41 - Salim Ali Dekho Likho Batao 12 November v1.mp4`

Length 34.5s, loudness -16.5 LUFS (target -16), closing line 15.2 vs median 13.6 chars/s.
Features on: frame0=True. Pop scan: 11 events, 5 unexplained. Frame 0 fill 54% vs line 0 54%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 2.3s: Unexplained sudden change at 2.27-2.27s (change 2.6, 7.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 41-salim-ali-parinde`.
- **warn** [pop-scan] fix in `render` at 5.3s: Unexplained sudden change at 5.30-5.30s (change 2.5, 26.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 41-salim-ali-parinde`.
- **warn** [pop-scan] fix in `render` at 6.9s: Unexplained sudden change at 6.87-6.87s (change 2.6, 15.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 41-salim-ali-parinde`.
- **warn** [pop-scan] fix in `render` at 24.1s: Unexplained sudden change at 24.10-24.17s (change 3.3, 21.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 41-salim-ali-parinde`.
- **warn** [pop-scan] fix in `render` at 28.6s: Unexplained sudden change at 28.60-28.60s (change 2.8, 19.8x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 41-salim-ali-parinde`.

## Frame review (done)
Verdict PASS, 0 blockers. Warnings: empty kingfisher branch and cut binoculars (5-7 s), sun touching "Doosra kadam" chip and clipped "Doosra" stone (line 2), end-card plaque over hair, line 1 "dekhne se shuru" not in facts, Book of Indian Birds worded flatter than facts, dekho-likho-batao is our framing. Frame 0 shows 12 November 1896 date card. No Devanagari, no stray numbers, no state names. Pop-scan: 2.27 intended, 5.30 minor bird streak, others caption changes (false). Sound measured only, not heard.
