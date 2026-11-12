# Audit 29-surpanakha-panchavati: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week07/29 - Surpanakha Ka Gussa Kitni Door Gaya v2.mp4`

Length 52.6s, loudness -16.7 LUFS (target -16), closing line 12.8 vs median 14.7 chars/s.
Features on: frame0=True. Pop scan: 15 events, 6 unexplained. Frame 0 fill 42% vs line 0 41%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 19.8s: Unexplained sudden change at 19.83-19.87s (change 5.5, 20.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 29-surpanakha-panchavati`.
- **warn** [pop-scan] fix in `render` at 20.6s: Unexplained sudden change at 20.63-20.63s (change 8.0, 3.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 29-surpanakha-panchavati`.
- **warn** [pop-scan] fix in `render` at 39.8s: Unexplained sudden change at 39.77-39.77s (change 3.3, 14.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 29-surpanakha-panchavati`.
- **warn** [pop-scan] fix in `render` at 40.5s: Unexplained sudden change at 40.50-40.50s (change 2.8, 13.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 29-surpanakha-panchavati`.
- **warn** [pop-scan] fix in `render` at 40.9s: Unexplained sudden change at 40.93-40.93s (change 3.3, 14.6x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 29-surpanakha-panchavati`.
- **warn** [pop-scan] fix in `render` at 46.2s: Unexplained sudden change at 46.20-46.60s (change 10.9, 91.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 29-surpanakha-panchavati`.
