# Audit 19-birsa-munda: PASS
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week05/19 - 15 November Pehle Aur Ab v4.mp4`

Length 22.7s, loudness -16.5 LUFS (target -16), closing line 15.9 vs median 12.3 chars/s.
Features on: frame0=True. Pop scan: 7 events, 1 unexplained (judged false, see below). Frame 0 fill 74% vs line 0 74%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).
Frame review done 2026-11-02: no blockers. Sound levels measured, not heard (owner does final listen).

- **warn** [delivery] fix in `copy`: Not in ready/ or uploaded/. Rule 5: copy the finished video to ready/.
- **warn** [thumbnail] fix in `thumbnail`: Script changed after the thumbnail was made. Frame review read it: headline "15 NOV GAURAV DIVAS" fits, readable, nothing cut. Re-run optional.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s. First caption and voice should start by 0.3 s.
- **warn** [pop-scan] at 16.07s: judged FALSE flag. Only the caption box changes ("Janjatiya" to "hai."); card, cast, scene unchanged. Matches the script's pops note.
- **warn** [cover-test] fix in `card` at 0.0s: PASS (real calendar card, clearly different from 18 and 22). But frame 0 card says only "Ek tareekh, poora desh"; no "Birsa Munda" / "Gaurav Divas" on screen. Optional: put "Janjatiya Gaurav Divas" on the first card.
- **warn** [card-layout] fix in `card` at ~4.5s, line 1: "Birsa Munda ka janmdin" and "sirf ek jayanti" are tiny and cramped against the calendar and cake; a darker panel peeks out behind the card. Readable but tight.
- **warn** [end-card] fix in `card`: "Subscribe" only (proposed rule R-F). Same on other videos; informational.
