# Script audit: `film-r-lav-kush-s3` (Short 3 of 4, from #69)

VERDICT: FIX — 13/20

Cold re-audit. 0 hard-fail gates tripped, 0 checker blockers. One Maya check hit (check 5), which is FIX on its own. The old verdict said the frame-0 king was fully lit. The current frame 0 dims him, so that part is fixed. The hit is in the story lines 01.03 and 01.08.

## 1. Checker (exact stdout)

```
/Users/nikhilkumar/Projects/AplhaMinds/channel/scripts/drafts/film-r-lav-kush-s3/script.json: 16 lines, ~177 words, ~95 s incl. shloka, pauses and outro, 0 blockers, 1 warnings
  warn    -          mean sentence 11.5 words (Maya 8-9)
  info    -          picture mix: CU 47%, ACT 47%, CROWD 40%, TWO 20%, ORB-M 13%, EST 13% | Maya Shorts ACT 38% TWO 34% SYMBOL 20% CU 20% EST 19%
```

Word band: 177 words passes 170-185 and 170-190.

## 2. Hard-Fail Gates (Shorts variant)

| # | Gate | Result | Evidence |
|---|---|---|---|
| 1 | 0-3 s launch | PASS | Face-off tableau: king on throne, two boys before him (confrontation) |
| 2 | No early spoiler | PASS | Twist (king is their father) held to 01.11 |
| 3 | Sentence 1 ≤12 words + contradiction | PASS | 10 words: two boys hid their father's name from the king |
| 4 | Shloka after hook / at twist | PASS | 01.05 (84.11 second half) after four lines. 01.02 is a set-up line |
| 5 | No redundant explanation | PASS | Twist told once |
| 6 | Earned climax, no narrator moral | PASS | 01.09 is the only character line. No moral |
| 7 | Ends unresolved, points to Related Video | PASS | 01.17 "अब श्रीराम ... क्या कहेंगे?" |

## 3. Maya 51-video checks

1. Undrawable: none.
2. Long still stretch: no hit (01.02 and 01.03 are static, only two in a row).
3. Talk-heavy: no by count (ACT 47%, TWO 20%). But 14 of 16 lines are theme "talk" and there is little physical deed. Craft note in item 8.
4. Home picture: PASS. Scroll motif (01.01 and 01.17). Frame 0 returns at 01.17.
5. **HIT.** Hook figure named and fully lit before the reveal. 01.03 names "श्रीराम" and shows him seated on the raised throne with no dimming. 01.08 shows him leaning forward, fully lit. The reveal is 01.11. The hook does not need the name. Fix below.
6. Weak patterns: none. Shloka is not the first line.

## 4. Score breakdown

| # | Item | Score | Blunt note |
|---|---|---|---|
| 1 | Hook & Curiosity Gap | 1 | Strong claim, but 01.02 set-up line sits before the shloka |
| 2 | Escalation & Hold | 1 | One peak (tremble at 01.12). No ramp |
| 3 | Chapter Glue | 2 | Causal: 01.04 taught, 01.05 shloka, 01.09 answer, 01.10 hand, 01.11 twist |
| 4 | Rhythm & Spoken Hindi | 1 | Mean 11.5 words (Maya 8-9). No fragments |
| 5 | Dramatization & Voice | 1 | One quote. Reactions shown (trembling hand, eyes fill) |
| 6 | Plant & Pay | 1 | Scroll paid at 01.17. "Hidden name" (01.17) is never said in the Short |
| 7 | Restraint | 2 | One question, no moral |
| 8 | Emotion & Pacing | 1 | Peak at 01.11 is good. Middle 01.06-01.10 is talk. 01.13-01.14 linger |
| 9 | Closing & Binge | 2 | Question plus scroll callback |
| 10 | Source & Visuals | 1 | 84.11 verified on mirror. 01.13 says Sita's likeness; film 10.01 says his own sons' likeness |

Total: 13/20.

## 5. Drop-off & Fix table

| line id | problem | fix |
|---|---|---|
| 01.03, 01.08 | King named and lit before reveal (Maya 5, HIT) | Keep "वह राजा", dimmed, in 01.03 and 01.08. Name him "श्रीराम" in 01.11 |
| 01.13 | "सीता की झलक" differs from film 10.01 ("अपने ही बेटों की झलक") | Match the film. Sita stays as the memory orb only |
| 01.17 | "छिपा हुआ नाम" but no name is ever said | Change to "छिपा हुआ सच" |
| 01.12 | 18-word sentence, mean 11.5 | Split at "और" |
| 01.02 | Set-up line before the shloka | Cut, or fold into 01.03 |
| 01.06-01.10 | Talk stretch, no deed | Add one physical deed (for example Lav sets the scroll at the throne step) |

## 6. Three best lines (keep untouched)

- 01.11 "पर जिस राजा से उन्होंने पिता का नाम छिपाया, वह उनका अपना पिता था।"
- 01.14 "उस पल सभा ने श्रीराम की आँखों में नमी देखी।"
- 01.17 "अब श्रीराम अपने ही बेटों से छिपा हुआ नाम सुनकर क्या कहेंगे?" (keep after the "छिपा हुआ सच" fix)

## 7. Decisions

- [ ] **Fix**: scripter does section 5 (the king reveal fix is required), re-audit once.
- [ ] **Change**: owner decides whether the Short keeps the "hidden name" frame.
- [ ] **Later**: keep in drafts with the film.
- Suggestion: ______________________

Honest line: nobody can predict views. This judges retention craft against our rules and the Maya bar.
