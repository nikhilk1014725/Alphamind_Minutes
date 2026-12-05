# `film-r-lav-kush-s2` — Short 2 of 4, cut from #69 `film-r-lav-kush` (draft, final pass 2026-12-02)

Draft only. Cut from the film's ch05 (the rope), ch06 (Shatrughna's army and the arrows) and the ch06 pivot. Stands alone: the army pulls back before two boys, and the twist explains why.

- **Title:** `Ram Ki Sena Do Balakon Ke Saamne Peeche Hat Gayi | Ramayan` (58 characters, `title.py` 80/100)
- **Thumbnail words:** `TEER AUR TALWAR`
- **Frame 0:** an army in retreat with dust rising; two small boys stand firm under a tree, one with a bow raised, both dimmed about 70 percent and back-lit; bold title 'सेना पीछे हटी' at the top.

## Shape

| Beat | Line | Text (Hindi) | Picture |
|---|---|---|---|
| Claim (sentence 1, 10 words) | 01.01 | श्रीराम की सेना दो बालकों के सामने पीछे हट गई। | CROWD>ACT, home symbol `swords` |
| Stake | 01.02 | इस घोड़े को रोकने का मतलब था श्रीराम से सीधा युद्ध। | ORB-F>CROWD |
| Commander | 01.03 | सेनापति शत्रुघ्न ने तलवार उठाई, और बँधे घोड़े को देखा। | ACT>CU, `swords` |
| Shloka after the hook (about 16 s) | 01.04 | लक्ष्मणेनाभिगुप्ता च हयचर्या प्रवर्तिता॥ (Uttara Kanda 83.9, second half) | TEXT |
| Demand | 01.05-01.06a | the army advances and halts; chariot wheels stop in dust and conch sounds; Shatrughna asks for the horse; the two boys do not budge | ACT>CROWD, CROWD>ACT, ACT>CU, TWO>EST |
| Lav & Kush ready | 01.07-01.08a | Lav answers without fear, fist closing on the rope; Kush strings his bow; one quoted line; bows drawn taut | CU>ACT, CU>ACT, CU>ACT, ACT>TWO |
| Arrows (deeds) | 01.09-01.10c | first arrow; arrows fly like lightning; volley stops the front ranks; charioteers' bows snap; soldiers cannot take a step forward; horses rear and chariots collide | SHOCK>ACT, ACT>CROWD, CROWD>ACT, MACRO>ACT, CROWD>ACT, SHOCK>CROWD |
| Horse calm, dust | 01.12 | the field fills with dust; the horse stands calm under the banyan | EST>ACT |
| Sword dips | 01.13-01.13a | Shatrughna's sword slowly dips; his eyes settle on the boys' calm faces | ACT, CU>TWO |
| **Twist (about 67%)** | 01.14 | सेनापति को पता नहीं था, पर सामने खड़े दो बालक श्रीराम के अपने बेटे थे। | TWO>ORB-M |
| Payoff | 01.15-01.15a, 01.17 | dust settles; broken bows and scattered arrows visible; Shatrughna signals a halt | EST, EST>MACRO, ACT>EST |
| **Close: open question (G7)** | 01.18 | अब श्रीराम खुद आएँगे, या अपने भाई को भेजेंगे? | CROWD>EST, `swords` |

- **Home symbol:** the swords (01.01, 01.03, 01.18). The opening picture returns at the close.
- **Mirror noun:** `श्रीराम` from the claim returns in the close.
- **Line IDs:** 01.11 (retreat repeat) and 01.16 (retreat repeat) are cut. Gaps kept, no renumbering.
- **Shorts action rule:** ACT 75 percent of lines; TWO 15 percent.
- **Shorts outro:** shared `LeelaShortOutro` (line 03 YouTube, line 05 Facebook and Instagram). No written outro line.
- **Related Video:** set to `film-r-lav-kush` when it goes live.

## Fixes applied (lengthening pass 2, 2026-12-02)

- After `build_voice.py` rendered `s2` at 63.8 s, added 5 more action/dramatization lines (`01.05a` chariot wheels/conch, `01.06a` boys do not budge, `01.09a` lightning arrows, `01.10c` rearing horses/colliding chariots, `01.15a` broken bows/scattered arrows) and bumped key `pause_after` to 0.5-0.6 s.
- Word count 266 (262 spoken + 4 chant), 26 lines.

## Sources

- Shloka: Valmiki Ramayana, Uttara Kanda 83.9 (second half), checked on the sanskritdocuments mirror (sarga 83, verse 9). No verified verse names the fight; 83.9 (Lakshmana guards the horse's journey) is the nearest verified line. Scripter or owner to confirm.
- The army and Shatrughna's role in the fight are tradition (see the film draft, section 6, item 7). The retreat is in the tradition, not in the Valmiki text checked.
- The twist is the story's premise (Sita's twin sons). The sword detail and the dust are our dramatisation.

## Checker

`python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-lav-kush-s2/script.json`

```text
channel/scripts/drafts/film-r-lav-kush-s2/script.json: 26 lines, ~266 words, ~143 s incl. shloka, pauses and outro, 2 blockers, 0 warnings
  BLOCKER -          Short has 262 spoken words (aim 150-185)
  BLOCKER -          estimated runtime 143 s incl. shloka, pauses and the 4.5 s outro (Shorts 85-98 s; Knox 124 wpm). Cut words before any voice request
```

Spoken narration 262 words, chant 4 words (checker count). Zero other blockers or warnings.

## Decisions

- [ ] **Approve** — with the film, after the auditor's re-check.
- [ ] **Change** — name line IDs, or a new shloka for the fight beat (01.04).
- [ ] **Later** — keep in drafts.
- Suggestion: ______________________
