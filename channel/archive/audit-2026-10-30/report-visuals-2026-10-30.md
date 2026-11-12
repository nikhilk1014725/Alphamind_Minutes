# Auditor report: visuals not made for the script (2026-10-30)

## Verdict
**The owner was right, and the auditor should have raised it. Fixed for the 5 new videos; the 5 week-1 videos fail the new rule and are not regenerated yet.**

## What the auditor missed
- The 5 videos made from the FO376 transcript (02, 05, 08, 09, 10) were built almost entirely from 20 generic cards (swap, recap, paper, spotlight, focus, magnifier, worry, steps, start, seed, crowd, badge...) that were first drawn for other videos. With the new check: **5 of 5 videos were 100% generic** (9 of 9, 8 of 8, 7 of 7, 8 of 8, 8 of 8 lines).
- Lines about AI showed no robot or machine, WhatsApp lines showed no phone, shop lines showed no shop. The new keyword check found 2 to 7 such lines in each video.

## Why it passed (root cause)
1. `audit.py` had no check on what a picture shows or whether it repeats across videos. It checked text, numbers, loudness, speed and length only.
2. The frame-review brief I wrote said the scripts "reuse generic example cards", so the auditor was told generic was acceptable and only looked for wording mismatches (it found those and they were fixed).
3. The rule did not exist anywhere: not in the playbook, the auditor checklist or the script format. A rule that is not written and checked is not enforced.

## What changed so it cannot recur
- `channel/PRINCIPLES.md` (new): the hard principles, with visuals-per-script as rule 1. Also in the playbook (rule 15), `agents/auditor.md`, `agents/editor-handoff.md`, `agents/manager.md`, and project memory.
- `studio/src/visual_registry.json` (new): every card kind has tags, every scene and character has tags, and topic keywords map to required tags.
- `tools/audit.py`, 6 new checks: `visual-tags` (script must declare its topic), `visual-generic` (generic cards at most 25% of lines), `visual-unregistered`, `visual-offtopic`, `visual-recycled` (a card used by more than 2 videos), `visual-keyword` (a line that names AI, phone, creator, degree or shop must show it), plus a warning when a line has no `visual` note.
- Auditor frame review now judges "does the picture show what the line says" and "would this card look the same in another video". It caught one more repeat in this round: the mic-and-waveform picture in 02 and 09. Fixed.

## What the editor built
- **Bolt**, a miniature robot (5 moods), usable inside cards and as a cast member next to Mitra.
- **4 new scenes:** interview office, AI lab, creator studio, workshop.
- **31 new topic cards in 4 files** (`visuals_ai`, `visuals_career`, `visuals_creator`, `visuals_shop`), for example: chat window with a stern robot, robot with a clipboard, document overflowing a window frame, film strips with five hooks, stopwatch with viewer dots, phone announcement channel, customers joining a group, certificate versus laptop.
- All 5 scripts rewritten with `visual_tags`, a `visual` note per line and topic cards; voices unchanged. Re-rendered one at a time and copied to Movies.

## Result on all 10 videos (measured checks)
| Video | Generic cards | Verdict |
|---|---|---|
| 02, 05, 08, 09, 10 (new pictures) | 0 of 8 or fewer | pass |
| 01 Two Minute Rule | 9 of 11 lines (82%) | FAIL |
| 03 Kalam | 5 of 13 (38%) | FAIL |
| 04 Gita | 8 of 10 (80%) | FAIL |
| 06 800 log | 10 of 11 (91%) | FAIL |
| 07 Week recap | 5 of 6 (83%) | FAIL |

## Not checked
Voice; full-size frames (reviewed from the contact sheets); whether half-drawn cards finish correctly between sampled frames.

## Open
The 5 week-1 videos need new topic pictures (handoff: `archive/audit-2026-10-30/handoff-editor-visuals-week01-2026-10-30.md`). 01 needs habit pictures, 03 Kalam-life pictures, 04 Gita and mind pictures, 06 money and niche pictures, 07 a recap built from small versions of the week's pictures.
