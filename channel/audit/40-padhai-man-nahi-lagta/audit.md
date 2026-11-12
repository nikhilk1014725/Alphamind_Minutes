# Audit 40-padhai-man-nahi-lagta: PASS (measured checks)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/40 - Man Nahi Lagta Pehle 5 Minute Aise Shuru Karein v3.mp4`

Length 26.1s, loudness -16.1 LUFS (target -16), closing line 15.4 vs median 15.0 chars/s.
Features on: frame0=True. Pop scan: 11 events, 4 unexplained. Frame 0 fill 26% vs line 0 26%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Check the headline still fits the video, then re-run make_thumbs.py.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 7.2s: Unexplained sudden change at 7.23-7.23s (change 2.6, 83.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 40-padhai-man-nahi-lagta`.
- **warn** [pop-scan] fix in `render` at 10.3s: Unexplained sudden change at 10.30-10.30s (change 2.9, 66.5x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 40-padhai-man-nahi-lagta`.
- **warn** [pop-scan] fix in `render` at 12.6s: Unexplained sudden change at 12.63-12.63s (change 2.7, 215.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 40-padhai-man-nahi-lagta`.
- **warn** [pop-scan] fix in `render` at 15.4s: Unexplained sudden change at 15.37-15.37s (change 2.6, 7.1x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 40-padhai-man-nahi-lagta`.


## Frame review (fresh auditor, v3)
Verdict PASS. Frame 0 room card real content. Phone card 8.6 s ok. Door 21.4 s 'shuru karna hi' ok. EndCard 23-26 s shows AlphaMind Minutes, Subscribe, tagline. Voice whole, timeline lines up. Warn: tagline chip touches narrator hair. Pop-scan 4 flags judged false. Not heard.
