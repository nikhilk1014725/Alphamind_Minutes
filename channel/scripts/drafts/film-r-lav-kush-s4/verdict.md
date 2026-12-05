# Script audit: `film-r-lav-kush-s4` (Short 4 of 4, from #69)

VERDICT: FIX — 13/20

Cold re-audit. 0 hard-fail gates tripped, 0 checker blockers. FIX for two reasons: score under 17, and item 10 scored 0 because the title and 01.01 say Ram gave the gold while the film (08.09) and this Short's own 01.03 say the assembly (सभा) offered it. Maya check 2 is also a borderline hit (three frozen lines).

## 1. Checker (exact stdout)

```
/Users/nikhilkumar/Projects/AplhaMinds/channel/scripts/drafts/film-r-lav-kush-s4/script.json: 18 lines, ~177 words, ~96 s incl. shloka, pauses and outro, 0 blockers, 0 warnings
  info    -          picture mix: ACT 71%, CROWD 29%, MEDAL 24%, CU 24%, SYMBOL 6%, ORB-M 6% | Maya Shorts ACT 38% TWO 34% SYMBOL 20% CU 20% EST 19%
```

Word band: 177 words passes 170-185 and 170-190.

## 2. Hard-Fail Gates (Shorts variant)

| # | Gate | Result | Evidence |
|---|---|---|---|
| 1 | 0-3 s launch | PASS | 01.01 the boys refuse the gold (action) |
| 2 | No early spoiler | PASS | Twist (boys are Ram's sons) held to 01.12 |
| 3 | Sentence 1 ≤12 words + contradiction | PASS | 8 words: two boys refuse Ram's gold |
| 4 | Shloka after hook / at twist | PASS | 01.05 (85.14 first half) after four lines |
| 5 | No redundant explanation | PASS | Twist told once |
| 6 | Earned climax, no narrator moral | PASS | 01.08 is Lav's character line. No moral |
| 7 | Ends unresolved, points to Related Video | PASS | 01.16 "सीता कहाँ है?" with gold-tray callback |

## 3. Maya 51-video checks

1. Undrawable: borderline. 01.13a "उसकी खनक भी सभा में थम गई" is a sound line. Draw the crowd's reaction, not the sound.
2. Long still stretch: **borderline HIT.** 01.13a, 01.14, 01.14a are three frozen lines in a row. Silence is not in check 2's exception list (grief, verse, question). Fix below.
3. Talk-heavy: no (ACT 71%).
4. Home picture: PASS. Gold motif 3 times (01.01, 01.04, 01.16). The gold tray returns at 01.16.
5. Hook figure: PASS. Boys unnamed and dimmed. Ram named in 01.01 as gold owner, but he is not the hidden figure.
6. Weak patterns: none.

## 4. Score breakdown

| # | Item | Score | Blunt note |
|---|---|---|---|
| 1 | Hook & Curiosity Gap | 2 | Refusal at 0 s, shloka after four lines |
| 2 | Escalation & Hold | 1 | Gold restated six times. 01.06 and 01.07 are the same hand beat. Silence stack |
| 3 | Chapter Glue | 2 | Causal: refuse, "what for", sages rise, scroll, twist, Ram looks, question |
| 4 | Rhythm & Spoken Hindi | 1 | No fragments of 3 words or fewer. Long sentences |
| 5 | Dramatization & Voice | 1 | One quote. Body reaction before it (01.07) |
| 6 | Plant & Pay | 1 | Gold paid three times. The scroll (01.11) appears with no setup |
| 7 | Restraint | 2 | One question, no moral |
| 8 | Emotion & Pacing | 1 | Peak (01.12) then three quiet lines that do not lift |
| 9 | Closing & Binge | 2 | Question plus gold-tray callback |
| 10 | Source & Visuals | 0 | Title and 01.01 say Ram's gold. 01.03 and film 08.09 say सभा offered it. Giver not verified in printed text. Broken until one story is chosen |

Total: 13/20.

## 5. Drop-off & Fix table

| line id | problem | fix |
|---|---|---|
| Title, 01.01 | "श्रीराम का सोना" vs film 08.09 (सभा) and own 01.03 | Check printed Valmiki sarga 85 for the giver. Then align title, 01.01 and film 08.09 |
| 01.13a, 01.14a | Silence stack (check 2) | Cut 01.14a. Keep 01.13a |
| 01.07 | Same hand-pull as 01.06 | Cut 01.07 |
| 01.11 | Scroll appears with no setup | Plant the scroll earlier, or cut "पत्र" from 01.11 and 01.16 |

## 6. Three best lines (keep untouched)

- 01.12 "जिन्हें सभा दो वनवासी बालक समझ रही थी, वे श्रीराम के अपने बेटे थे।"
- 01.08 "इस सोने का हम क्या करेंगे"
- 01.16 "सोना ज़मीन पर पड़ा है, पर सभा में एक ही सवाल गूँजा: सीता कहाँ है?"

## 7. Decisions

- [ ] **Fix**: scripter settles the gold giver from the printed text, aligns title and 01.01, does section 5, re-audit once.
- [ ] **Change**: owner picks the wording if the source says Ram gave the gold (then the film 08.09 changes).
- [ ] **Later**: keep in drafts with the film.
- Suggestion: ______________________

Honest line: nobody can predict views. This judges retention craft against our rules and the Maya bar.
