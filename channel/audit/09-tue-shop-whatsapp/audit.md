# Audit 09-tue-shop-whatsapp: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week02/09 - Dukaan Ka WhatsApp Channel v4.mp4`

Length 31.9s, loudness -15.9 LUFS (target -16), closing line 16.7 vs median 13.9 chars/s.
Features on: none. Pop scan: 14 events, 6 unexplained. Frame 0 fill 33% vs line 0 61%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `script` at 0.0s: features.frame0 is off. New videos set `"features": {"frame0": true}` so frame 0 shows the premise as the Instagram cover (PRINCIPLES 16).
- **warn** [last-frame] fix in `render` at 31.9s: Hard jump on the last frame (change 115.4, 1638.9x local median at 31.9s). The Short should end on a held frame or one that loops back to frame 0, not a cut. Check the last frame in beats.jpg.
- **warn** [pop-scan] fix in `render` at 7.0s: Unexplained sudden change at 6.97-6.97s (change 3.4, 14.7x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 09-tue-shop-whatsapp`.
- **warn** [pop-scan] fix in `render` at 8.6s: Unexplained sudden change at 8.60-8.97s (change 3.8, 7.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 09-tue-shop-whatsapp`.
- **warn** [pop-scan] fix in `render` at 10.8s: Unexplained sudden change at 10.80-11.63s (change 11.1, 7.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 09-tue-shop-whatsapp`.
- **warn** [pop-scan] fix in `render` at 15.3s: Unexplained sudden change at 15.33-15.33s (change 3.5, 16.4x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 09-tue-shop-whatsapp`.
- **warn** [pop-scan] fix in `render` at 17.8s: Unexplained sudden change at 17.83-17.83s (change 2.8, 11.3x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 09-tue-shop-whatsapp`.
- **warn** [pop-scan] fix in `render` at 24.8s: Unexplained sudden change at 24.83-25.63s (change 11.0, 7.9x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 09-tue-shop-whatsapp`.
