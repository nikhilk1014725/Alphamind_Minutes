# Handoff to editor: week-1 videos fail the visuals rule (2026-10-30)

Follow `agents/editor-handoff.md` and `PRINCIPLES.md` rule 1. Change only the pictures: `say`, `cap` and moods stay, so no voice rebuild is needed (sync `show`, `scene`, `cast` into each `studio/public/<id>/timeline.json` as was done for 02, 05, 08, 09, 10).

| Id | Problem (audit) | Pictures to draw (new `visuals_<topic>.tsx`, register tags in `studio/src/visual_registry.json`) |
|---|---|---|
| 01-mon-self-growth | 9 of 11 lines generic (82%) | A habit tracker with a 2-minute ring, running shoes, a book opened to one page, a notes app opening; a chain of days. |
| 03-wed-indian-hero | 5 of 13 lines generic (38%): `badge` and `none` | Kalam's rocket SLV-3 launch, Rohini satellite, a presidential seat; replace the generic badge cards with drawn ones. |
| 04-thu-wisdom | 8 of 10 lines generic (80%) | A karma-and-fruit picture (hand holding a tool while the fruit floats away), a mind full of worry, a battlefield chariot, a focus beam on the task. |
| 06-sat-money | 10 of 11 lines generic (91%) | A product shop with 800 customer avatars, a coin stream to a bank, an artisan serving a niche group; plus a phone only if the line says phone. |
| 07-sun-recap | 5 of 6 lines generic (83%) | Four mini-posters that are small versions of the week's own pictures (the habit, the door, the verse, the 800 people). |

Order: 04, 03, 01, 06, 07. One heavy command at a time. After each render: copy to `/Users/nikhilkumar/Movies/AlphaMind - Shorts`, run `python3 channel/tools/audit.py <id>` (must have 0 `visual-*` blockers), then a fresh auditor frame review. Maximum 2 rounds per Short.
Not requested by the owner yet: confirm before starting.
