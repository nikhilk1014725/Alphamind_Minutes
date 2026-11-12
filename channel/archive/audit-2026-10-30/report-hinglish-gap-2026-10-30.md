# Auditor report: Hinglish gap (2026-10-30)

## Verdict
**Fixed, pending frame review of the new renders.** The owner was right: video 04 (Gita 2.47) drew the verse in Devanagari on screen, and the auditor passed it.

## What was missed
- On-screen Devanagari: 1 of 5 videos (04), 2 of 14 cards in that video (the verse card, at 6.4 s and again at 20.3 s). Confirmed by the auditor agent on all 5 frame sheets and by a grep of `studio/src/*.tsx` (none hard-coded).
- Also missed: caption chunks over the 16-character limit in 5 of 5 videos (worst: 25 characters in 03, 22 in 04). They wrapped to 2 lines on screen.
- Also missed: the unspoken "Ek step, phir agla" label in the steps card (videos 01 and 04).

## Why the auditor missed it
1. `tools/audit.py` checked only the caption text (`cap`). The card text (`show`) was never read.
2. The "Roman Hinglish only" rule was given today and was not in the auditor checklist yet, so the frame-review step did not look for it either.
3. No check measured caption chunk width, so the 16-character rule from the playbook was never enforced.

## What changed so it cannot recur
- `audit.py`: new checks `hinglish-onscreen` (every string in every card), `hinglish-metadata` (titles, descriptions, tags in `metadata/weekNN.md`) and a caption-chunk width check that mirrors `chunkWords()` in `Short.tsx`.
- `agents/auditor.md`: Language rule and a Process rule (a new owner rule goes into the checklist and `audit.py` the same day, then `audit.py --all` is re-run).
- `agents/manager.md`, `agents/publisher.md`: Hinglish rule.
- Tested: the new check flagged 04 with 4 blockers (2 cards x 2 verse rows) before the fix, and 0 on the other four.

## Fixes made by the editor
- 04 verse card: now `Karmanye vadhikaraste ma phaleshu kadachana.` / `Ma karma-phala-hetur bhur ma te sango 'stv akarmani.`, Roman font, wraps in 2 rows each. Still frame checked before the full render: fits, no overlap with the faces.
- `chunkWords()` in `Short.tsx` now starts a new chunk before a word that would pass 16 characters.
- Steps card label removed.
- All 5 re-rendered (04, 03, 01, 06, 07) and copied to `/Users/nikhilkumar/Movies/AlphaMind - Shorts`. Re-audited: 5 of 5 pass the measured checks.

## Remaining gaps
- Text hard-coded in `.tsx` is caught only by eye on the frame sheet.
- The chunk check mirrors the render code by hand. If `chunkWords()` changes, update `caption_chunks()` in `audit.py` too.
- Voice not checked. Last frame of each paper card not checked (sheet shows mid-line frames).
- The 06 video already uploaded to YouTube Studio (Private) is the old render (v3) and is now out of date.
