# Script audit: `film-r-lav-kush-s2` (Short 2 of 4, from #69)

VERDICT: FIX — 15/20

Cold re-audit. 0 hard-fail gates tripped, 0 checker blockers. FIX because the score is under 17. The old verdict said the twist line wrongly made the commander know. The current 01.14 says the commander did NOT know, so that error is gone.

## 1. Checker (exact stdout)

```
/Users/nikhilkumar/Projects/AplhaMinds/channel/scripts/drafts/film-r-lav-kush-s2/script.json: 18 lines, ~172 words, ~93 s incl. shloka, pauses and outro, 0 blockers, 0 warnings
  info    -          picture mix: ACT 65%, CROWD 41%, EST 24%, CU 18%, ORB-F 6%, SHOCK 6% | Maya Shorts ACT 38% TWO 34% SYMBOL 20% CU 20% EST 19%
```

Word band: 172 words passes 170-185 (brief) and 170-190 (memory). It FAILS the stale 175-205 band in the agent file. Owner to confirm the band.

## 2. Hard-Fail Gates (Shorts variant)

| # | Gate | Result | Evidence |
|---|---|---|---|
| 1 | 0-3 s launch | PASS | 01.01 army pulls back before two boys, action |
| 2 | No early spoiler | PASS | Twist held to 01.14 |
| 3 | Sentence 1 ≤12 words + contradiction | PASS | 10 words: army retreats before two boys |
| 4 | Shloka after hook / at twist | PASS | 01.04 (83.9 second half), after three hook lines. Link is weak (craft, item 10) |
| 5 | No redundant explanation | PASS | Retreat is shown, not explained twice |
| 6 | Earned climax, no narrator moral | PASS | No moral line |
| 7 | Ends unresolved, points to Related Video | PASS | 01.18 "श्रीराम खुद आएँगे, या अपने भाई को भेजेंगे?" |

## 3. Maya 51-video checks

1. Undrawable: none.
2. Long still stretch: no hit. 01.14 orb, 01.15 dust moves, 01.16 weapons lowered all change something.
3. Talk-heavy: no (ACT 65%, TWO 0%).
4. Home picture: PASS. Swords motif 3 times (01.01, 01.03, 01.18). The frame-0 picture (army in retreat, boys under tree) returns at 01.18.
5. Hook figure: PASS. Boys unnamed and dimmed. Shatrughna named at 01.03, but he is not the hidden figure.
6. Weak patterns: none.

## 4. Score breakdown

| # | Item | Score | Blunt note |
|---|---|---|---|
| 1 | Hook & Curiosity Gap | 2 | Action at 0 s; shloka at about 12 s |
| 2 | Escalation & Hold | 1 | Retreat told five times: 01.10, 01.11, 01.13, 01.16, 01.17 |
| 3 | Chapter Glue | 2 | Causal chain 01.07 to 01.10 |
| 4 | Rhythm & Spoken Hindi | 1 | No fragments of 3 words or fewer |
| 5 | Dramatization & Voice | 1 | One quote (01.08). Rest is action narration |
| 6 | Plant & Pay | 1 | Swords and tree paid. Lakshmana (in 01.04 cap) never on screen. Frame-0 "bow raised" never paid |
| 7 | Restraint | 2 | One question, no moral |
| 8 | Emotion & Pacing | 2 | Arrows peak (01.09), calm (01.12), twist (01.14), hold, question |
| 9 | Closing & Binge | 2 | Question plus frame-0 callback |
| 10 | Source & Visuals | 1 | 83.9 link to the scene is weak. The retreat is tradition, not Valmiki, and the cap does not say so |

Total: 15/20.

## 5. Drop-off & Fix table

| line id | problem | fix |
|---|---|---|
| 01.04 | Shloka 83.9 has no link to the scene; Lakshmana never shown | Swap for a verse on the horse's rule, or move it beside 01.07. If no verse fits, say in the cap that the retreat is tradition, not Valmiki |
| 01.11, 01.16 | Retreat restated | Cut both. Keep 01.10 and 01.13 |
| frame 0 | "one with a bow raised": no bow in any line | Add a bow beat at 01.07, or drop the bow from frame 0 |
| 01.12, 01.15 | Hold stretch | Keep one of the two |

## 6. Three best lines (keep untouched)

- 01.01 "श्रीराम की सेना दो बालकों के सामने पीछे हट गई।"
- 01.14 "सेनापति को पता नहीं था, पर सामने खड़े दो बालक श्रीराम के अपने बेटे थे।"
- 01.18 "अब श्रीराम खुद आएँगे, या अपने भाई को भेजेंगे?"

## 7. Decisions

- [ ] **Fix**: scripter does section 5, re-audit once.
- [ ] **Change**: owner picks a new shloka for the fight beat (or keeps 83.9 with the caption).
- [ ] **Later**: keep in drafts with the film.
- Suggestion: ______________________

Honest line: nobody can predict views. This judges retention craft against our rules and the Maya bar.
