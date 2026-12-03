# Script audit: `film-r-lav-kush-s1` (Short 1 of 4, from #69)

VERDICT: FIX — 14/20

Cold re-audit. 0 hard-fail gates tripped, 0 checker blockers. FIX because the score is under 17. The old verdict (10/20) said G4 word band and G7 pull failed. Both no longer hold: the word count is 177 and the close is a question that points to the film.

## 1. Checker (exact stdout)

```
/Users/nikhilkumar/Projects/AplhaMinds/channel/scripts/drafts/film-r-lav-kush-s1/script.json: 17 lines, ~177 words, ~96 s incl. shloka, pauses and outro, 0 blockers, 1 warnings
  warn    -          mean sentence 10.8 words (Maya 8-9)
  info    -          picture mix: ACT 56%, EST 31%, CROWD 25%, SYMBOL 19%, CU 12%, MAP 6% | Maya Shorts ACT 38% TWO 34% SYMBOL 20% CU 20% EST 19%
```

Word band: used 170-185 (lead brief; memory says 170-190). The agent file still says 175-205, which is stale. Owner to confirm.

## 2. Hard-Fail Gates (Shorts variant)

| # | Gate | Result | Evidence |
|---|---|---|---|
| 1 | 0-3 s launch | PASS | 01.01 "दो बालकों ने श्रीराम का अश्वमेध घोड़ा बाँध लिया।" action |
| 2 | No early spoiler | PASS | Twist (boys are Ram's sons) held to 01.13 |
| 3 | Sentence 1 ≤12 words + contradiction | PASS | 9 words: two boys tie Ram's horse |
| 4 | Shloka after hook / at twist | PASS | 01.03 (83.1 second half) after two claim lines |
| 5 | No redundant explanation | PASS | Twist told once (01.13); 01.17 is a reaction |
| 6 | Earned climax, no narrator moral | PASS | No moral line. Note: S1 has zero character speech |
| 7 | Ends unresolved, points to Related Video | PASS | 01.18 "श्रीराम अब किसे भेजेंगे?" |

## 3. Maya 51-video checks

1. Undrawable: none hard. 01.17 "likeness" is shown only as a face (CU). Borderline: add the orb.
2. Long still stretch: no hit. 01.08 and 01.09 are two static lines (threshold is three).
3. Talk-heavy: no (ACT 56%, TWO 0%).
4. Home picture: PASS. Tree motif 5 times; the frame-0 picture (horse tied to banyan) returns at 01.18.
5. Hook figure: PASS. Boys dimmed about 70%, back-lit, unnamed.
6. Weak patterns: none. Duration 96 s, no trailer card.

## 4. Score breakdown

| # | Item | Score | Blunt note |
|---|---|---|---|
| 1 | Hook & Curiosity Gap | 2 | Action at 0 s, shloka after two claim lines |
| 2 | Escalation & Hold | 1 | 01.05 filler; 01.07-01.09 sit-still stretch; twist late (about 70%) |
| 3 | Chapter Glue | 2 | Causal baton: 01.04 to 01.07 to 01.10 |
| 4 | Rhythm & Spoken Hindi | 1 | Mean 10.8 words (Maya 8-9); no fragments |
| 5 | Dramatization & Voice | 1 | All summary, no character line |
| 6 | Plant & Pay | 1 | Tree paid at 01.18. The twist has no plant |
| 7 | Restraint | 2 | One question, no moral, no viewer address |
| 8 | Emotion & Pacing | 1 | Middle sags; peak comes late |
| 9 | Closing & Binge | 2 | Question plus tree callback |
| 10 | Source & Visuals | 1 | 83.1 verified on mirror. The boys tying the horse and the army fight are tradition, not Valmiki, and the cap does not say so |

Total: 14/20.

## 5. Drop-off & Fix table

| line id | problem | fix |
|---|---|---|
| 01.07-01.09 | Three lines of boys sitting, no deed | Merge into one line with a deed, or cut 01.08 and 01.09 |
| 01.05 | "उसकी चाल पर पूरे देश की नज़र थी।" filler | Cut |
| 01.17 | Likeness shown only as a face | Add ORB-M of Ram's face (as in 01.13), or cut 01.17 |
| (none) | Zero character speech | Add one short `~character` line before the twist |
| 01.14 or 01.15 | Mean 10.8 words | Split one long sentence |
| ID gap | 01.16 missing | Renumber |

## 6. Three best lines (keep untouched)

- 01.01 "दो बालकों ने श्रीराम का अश्वमेध घोड़ा बाँध लिया।"
- 01.13 "जिन्हें सेना रोकने आई थी, वे श्रीराम के अपने बेटे थे।"
- 01.18 "पेड़ से बँधा घोड़ा अब भी वहीं है, पर श्रीराम अब किसे भेजेंगे?"

## 7. Decisions

- [ ] **Fix**: scripter does section 5, re-audit once.
- [ ] **Change**: owner picks a character line for the twist (or none).
- [ ] **Later**: keep in drafts with the film.
- Suggestion: ______________________

Honest line: nobody can predict views. This judges retention craft against our rules and the Maya bar.
