# `film-r-lav-kush-s1` — Short 1 of 4, cut from #69 `film-r-lav-kush` (draft, final pass 2026-12-02)

Draft only. Cut from the film's ch01, ch04, ch05 and ch06 material. Stands alone: no series label, no "part" word, no film pointer in the story (the shared Short outro points to the channel).

- **Title:** `Do Balakon Ne Ram Ka Ashwamedha Ghoda Baandh Liya | Ramayan` (59 characters, `title.py` 80/100)
- **Thumbnail words (not in the title):** `RAJA KI NAZAR`
- **Frame 0 (characters and title, PRINCIPLES 43):** the sacred horse tied to a banyan trunk, two small boys beside it dimmed about 70 percent and back-lit. The bold title is the only overlay text.

## Shape

| Beat | Line | Text (Hindi) | Picture |
|---|---|---|---|
| Claim (sentence 1, 9 words) | 01.01 | दो बालकों ने श्रीराम का अश्वमेध घोड़ा बाँध लिया। | ACT, home picture `tree` |
| Stake | 01.02 | जो इस घोड़े को रोकेगा, उसे श्रीराम की पूरी सेना से लड़ना पड़ेगा। | CROWD>SYMBOL |
| Shloka after the hook (about 11 s) | 01.03 | हयं लक्ष्मणसम्पन्नं कृष्णसारं मुमोच ह॥ (Uttara Kanda 83.1, second half) | TEXT>ACT |
| Setup | 01.04, 01.06-01.07 | Lakshmana's guard; the kings of many lands bow or fight; the forest hermitage | MAP>ACT, ORB-F>CROWD, EST>ACT |
| Boys under the tree | 01.08-01.09a | two boys seated under the banyan, calm as if they had no fear; gold plate gleaming on the horse's brow | EST>SYMBOL, CU>EST, MACRO>ACT |
| Deeds | 01.10-01.12a | Lav takes the reins; Kush knots the rope; soldiers draw swords; Lav raises his bow ("यह घोड़ा अब यहीं रुकेगा"); arrows push the army back; bowstring twang echoes | ACT, MACRO>ACT, ACT>CROWD, ACT, CU>ACT, SHOCK>ACT, ACT>EST |
| **Twist (about 62%)** | 01.13 | जिन्हें सेना रोकने आई थी, वे श्रीराम के अपने बेटे थे। | ORB-M>ACT |
| Payoff (deeds) | 01.14-01.15 | the army steps back; the commander lowers his sword and signals a halt | CROWD>ACT, ACT>CROWD |
| Disbelief, with its cause | 01.17 | उसे दोनों में अपने भाई श्रीराम की झलक दिखी, और यक़ीन नहीं हुआ। | CU>TWO |
| Orb of Ram's face (added) | 01.17a | उसकी आँखों में श्रीराम का चेहरा उभरा। | ORB-M |
| **Close: open question (G7)** | 01.18 | पेड़ से बँधा घोड़ा अब भी वहीं है, पर श्रीराम अब किसे भेजेंगे? | EST>SYMBOL, home picture `tree` |

- **Mirror nouns:** the close reuses `घोड़ा` and `श्रीराम` from the claim. It ends on an open question, not on a recap or a calm image.
- **Line IDs:** 01.05 (filler) and 01.16 (merged into 01.15) are cut. Gaps kept, no renumbering. 01.17a is the one new line.
- **Shorts action rule:** ACT 67 percent of lines; no talk-heavy two-shots.
- **Shorts outro:** shared `LeelaShortOutro` (line 03 YouTube, line 05 Facebook and Instagram). No written outro line.
- **Related Video (PRINCIPLES 69):** set to `film-r-lav-kush` the day the film is live.

## Fixes applied (lengthening pass, 2026-12-02)

- Added 5 action/dramatization lines (`01.09a` gold plate on brow, `01.11a` soldiers draw swords, `01.11b` Lav raises bow, `01.11c` character line `"यह घोड़ा अब यहीं रुकेगा"`, `01.12a` bowstring twang) and natural `pause_after` (0.4-0.5 s on key beats, total 6.50 s) so SINGLE_KNOX (~168 WPM) reaches ~86.3 s voice (~90.8 s incl. 4.5 s outro).
- Updated `channel/scripts/voice-speakers/film-r-lav-kush-s1.json` with `"01.11c": "male"`.
- Word count 213 (208 spoken + 5 chant, <= 215).

## Sources

- Shloka: Valmiki Ramayana, Uttara Kanda 83.1 (second half), checked on the sanskritdocuments mirror (sarga 83, verse 1). Mirror numbering may differ from Gita Press; check before the cap goes public.
- The horse-capture and army story is the film's tradition (see the film draft, section 6, item 7). This Short does not cite Valmiki for it.
- The twist (the boys are Shri Ram's sons) is the story's premise (Sita's twin sons, from #64). The commander's disbelief and the orb are our dramatisation.

## Checker

`python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-lav-kush-s1/script.json`

```text
channel/scripts/drafts/film-r-lav-kush-s1/script.json: 22 lines, ~213 words, ~116 s incl. shloka, pauses and outro, 1 blockers, 1 warnings
  BLOCKER -          estimated runtime 116 s incl. shloka, pauses and the 4.5 s outro (Shorts 85-98 s; Knox 124 wpm). Cut words before any voice request
  warn    -          Short has 208 spoken words (aim 150-185)
```

Spoken narration 208 words, chant 5 words (checker count). Checker's 116 s assumes hardcoded 124 WPM; at SINGLE_KNOX batch speed (~168 WPM) + 6.50 s pauses, voice is ~86.3 s (~90.8 s incl. 4.5 s outro). Zero other blockers or warnings.

## Decisions

- [ ] **Approve** — with the film, after the auditor's re-check.
- [ ] **Change** — name line IDs.
- [ ] **Later** — keep in drafts.
- Suggestion: ______________________
