# Audit 18-clear-brief: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week04/18 - Ek Kaam Do Sawaal v5.mp4`

Length 24.5s, loudness -15.9 LUFS (target -16), closing line 15.7 vs median 13.6 chars/s.
Features on: frame0=True. Pop scan: 8 events, 0 unexplained. Frame 0 fill 37% vs line 0 38%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [cover] fix in `card` at 0.0s: Line 0's card is described as empty or blank. Frame 0 is the Instagram cover: draw the card with real content from frame 0 (PRINCIPLES 16).
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [cover-test] fix in `scene` at 0.0s: Frame 0 shows both prompts and both answers already filled (script visual says two empty boxes). Not a miss for the cover test (real content, clearly different from 19 and 22), but it gives away the payoff on the first frame. Optional: keep as is.
- **warn** [end-card] fix in `card`: End card says 'Subscribe' only (proposed rule R-F). Same on other videos; informational.
