# Audit 25-gita-6-5-khud-ko-uthao: PASS (measured checks + frame review, warnings only)
Video: `/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week06/25 - Alarm Baje Toh Gita 6.5 Yaad Rakhiye v3.mp4` (1080x1920, 30 fps, 33.92 s)

Length 33.9s, loudness -16.7 LUFS (target -16), true peak -4.2 dBFS, closing line 16.9 vs median 14.2 chars/s. Pop scan: 10 events, 0 unexplained, no last-frame jump. Frame 0 fill 55% vs line 0 55%.

## Frame review (fresh auditor, full-size frames)
- Frame 0: pass. Card drawn with content: alarm, bed, so ja bubble, Mitra, card text "Alarm baje, so ja?", WISDOM chip. Cover test passes.
- Lines 0 to 7 (midpoint and card-settled): card text is inside the card and matches each line; captions match the script in Roman Hinglish; no face covered; no cut-off text; no Devanagari seen.
- Line 2 uthao hop at 12.95 s: vertical only, about 48 px, ball rises with him. Pass.
- Pops 21.30 s and 25.10 s: caption chunk swaps only; card unchanged. Pass.
- Pop 24.5 s: task card lands on the gold ball at 24.95 s, rests on top. Pass (touching by design).
- Line 5 scene: the backdrop is flat pale blue, no room drawn (see warn).
- Line 7 EndCard: shared EndCard, Subscribe button clear of all other elements, tag line "Kal se behtar." on the last frame. Last frame holds, no hard jump. Pass.
- Freeze check (freezedetect, 0.6 s): holds of 0.63 s (line 1, borderline), 0.7 s (line 4), 2.3 s (line 6, warn), and the EndCard hold at the end (allowed).
- Fact check: verse 6.5 wording and "mind is friend and enemy" match the facts field. Applications are worded as our reading. Pass.
- Label "uthao" on line 1 and line 2 matches the script word. Pass.

## Warnings (not blockers; owner decides)
1. [hold] 28.4 to 30.7 s, line 6: still for 2.3 s. Fix (scene): add small motion inside the card on that hold, or shorten the hold.
2. [hold] 19.9 to 20.6 s, line 4: still for 0.7 s before the red ball drop. Note only.
3. [overlap] 6.4 s, line 1: Mitra stands on the seam and covers the bottom of both panels. Face clear. Fix (scene): move him or raise the panels.
4. [stray] lines 0, 1, 3, 5, 6: small brown tab outside the card at the right edge (about x 1020 to 1045, y 1055 to 1090). Not in the plan. Fix (scene): remove or confirm it is intended.
5. [scene] 23.9 s, line 5: flat pale blue backdrop, no room. Line 3 is the same. Fix (scene): draw the room set, or accept and note it in the visual plan.
6. [delivery] ready copy is v2 (5965765 bytes, 14:19). The audited render is v3 (5910326 bytes, 22:05). Metadata entry 25 says "built v2". Fix (render): copy v3 to ready/ and update the metadata status, or the upload uses the old video.
7. [thumbnail] no thumbnail file. Owner paused the thumbnail rule (2026-11-01), so warning only.
8. [frame0] line 0 starts at 0.35 s, should be by 0.3 s. Fix (voice). Frame 0 itself is fine.

## Caption lint (ig-caption, report only, metadata entry 25)
Verdict REVIEW. Length 310 of 2200 characters. First line 231 characters, cut at 125 mid-thought (fine only if the cut is a cliffhanger). 5 hashtags (at the cap), 1 generic. No ask (CTA goal is none, so this is by design). Note: the entry has no separate Instagram caption; the lint used its Description plus Instagram tags.

## Not checked
- Sound: not heard. Measured only (loudness and true peak are fine).
- Phone view: checked at native 1080x1920 frames, not on a phone.
- Thumbnail: no file to read.
- Ready folder: only the file size and time compared, not the content.

## Decisions (pick one per item; owner)
- Warnings 1, 3, 4, 5: Approve fix / Reject (keep as is) / Change (say how) / Later
- Warning 6: Approve copy of v3 to ready/ / Later
- Warnings 2, 7, 8: Mark reviewed / Keep open
