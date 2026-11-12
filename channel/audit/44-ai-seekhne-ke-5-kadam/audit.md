# Audit 44-ai-seekhne-ke-5-kadam: PASS (measured + frame review done)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week08/44 - 3 Cheezein v1.mp4`

Length 21.3s, loudness -16.5 LUFS (target -16), closing line 16.1 vs median 14.6 chars/s.
Features on: frame0=True. Pop scan: 9 events, 2 unexplained. Frame 0 fill 30% vs line 0 30%. Sheets: sheet.jpg (middle of each line), beats.jpg (frame 0, each card settled, last frame).

- **warn** [delivery] fix in `copy`: Not in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready or /uploaded. Rule 5: every finished video goes to ready/, and moves to uploaded/ once it is on YouTube and Instagram.
- **warn** [frame0] fix in `voice` at 0.0s: features.frame0 is on but line 0 starts at 0.35s (lead-in 0.35s). First caption and voice should start by 0.3 s.
- **warn** [pop-scan] fix in `render` at 11.6s: Unexplained sudden change at 11.57-11.57s (change 2.6, 9.2x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 44-ai-seekhne-ke-5-kadam`.
- **warn** [pop-scan] fix in `render` at 12.7s: Unexplained sudden change at 12.70-12.70s (change 2.5, 7.0x local median) that is not a scene change or a card pop. Look at the frames around it: re-pop, cross-fade ghost or jitter. Run `python3 channel/tools/pop_scan.py <video> --id 44-ai-seekhne-ke-5-kadam`.

## Frame review (auditor, 2026-11-10): PASS
Seen: sheet.jpg, beats.jpg, thumbnail, frames at 11.5/11.7/12.6/12.8s. Frame 0 shows the rucksack and "Kya chhodein?" (premise clear, distinct from other videos). Every card matches its line, text is Roman Hinglish, no Devanagari, no face covered, shared EndCard on last line, last frame holds (no jump).
- Pop-scan 11.57s and 12.70s: judged intended (card beat, scripted tile swap). No ghost or jitter.
- warn: tiles and "?" overlap for a moment mid-swap (12.6s). Optional.
- warn: line 0 starts at 0.35s, not 0.3s (frame0 flag).
- Thumbnail exists (1080x1920, 1.0 MB), headline "3 CHEEZEIN ABHI CHHODO" matches the video. The earlier "missing thumbnail" warning was stale.
- Not checked: voice sound, music, sfx by ear (owner listens). Delivery to ready/ not done yet (ready/ copy is the editor's step). Spelling "acha" vs "accha" cosmetic.


Frame review (fresh auditor): frame 0 shows hook card "Kya chhodein?" with rucksack; cards match lines; no Devanagari, no logos/brands; shared EndCard on last line; both pop-scan flags are caption page flips (false flags). Thumbnail readable. Voice not heard.
