# `film-r-lav-kush-s3` — Short 3 of 4, cut from #69 `film-r-lav-kush` (draft, final pass 2026-12-02)

Draft only. Cut from the film's ch07 (Valmiki's instruction), ch08 (the sacrifice hall and the 84.11 instruction) and ch09 (the question and the answer). Stands alone: two boys hide their father's name from the king, and the twist says the king is their father.

- **Title:** `Do Balakon Ne Raja Se Apne Pita Ka Naam Chhupaya | Ramayan` (58 characters, `title.py` 62/100; no number in the title)
- **Thumbnail words:** `BAAP KA CHEHRA`
- **Frame 0:** two boys stand before a seated king on a raised throne; the king dimmed about 70 percent and back-lit, Lav holding a palm-leaf scroll; bold title 'पिता का नाम' at the top.

## Shape

| Beat | Line | Text (Hindi) | Picture |
|---|---|---|---|
| Claim (sentence 1, 9 words) | 01.01 | दो बालकों ने राजा से अपने पिता का नाम छिपाया। | ACT>CU, home symbol `scroll` |
| Setting | 01.02 | नैमिष के यज्ञ में सभा सजी थी। | EST |
| The king, unnamed and dimmed | 01.03 | ऊँचे आसन पर वह राजा बैठे थे। | CROWD>ACT |
| Valmiki's coaching | 01.04 | वाल्मीकि ने उन्हें जवाब पहले ही सिखा दिया था, और बार-बार दोहराया था। | ACT>TWO |
| Shloka after the hook (about 16 s) | 01.05 | वाल्मीकेरथ शिष्यौ हि ब्रूतामेवं नराधिपम्॥ (Uttara Kanda 84.11, second half) | TEXT |
| Hall reacts | 01.05a-01.07a | boys walk barefoot before the throne; hall falls silent; Lav holds the palm-leaf scroll against his chest; altar flames shine on their faces | ACT>TWO, CROWD>CU, ACT>CU (`scroll`), EST>CU |
| The question (indirect, no quote) | 01.08 | राजा ने पूछा कि ये बालक किसके बेटे हैं। | ACT |
| **One quoted line** | 01.09 | “हम वाल्मीकि के शिष्य हैं”। | CU>TWO |
| Calm under pressure | 01.10-01.10a | Lav's hand on Kush's shoulder; both repeat what their teacher taught; neither lets their father's name pass his lips | CU>ACT, TWO>CU |
| **Twist (about 48%), full light** | 01.11 | पर जिस राजा श्रीराम से उन्होंने पिता का नाम छिपाया, वह उनका अपना पिता था। | TWO>ORB-M |
| Faces and tremble | 01.12-01.12a | the king's eyes rest on the two faces; his hand trembles on the throne arm | CU>TWO, MACRO>ACT |
| Likeness (matches film 10.01) | 01.13 | उन चेहरों में उन्हें अपने ही बेटों की झलक दिखी। | ORB-M>CU |
| Tears and rising | 01.14-01.15a | moisture in the king's eyes; throat catches under the crown; he rises and steps toward the boys; the assembly holds its breath | CROWD>CU, CU, ACT>CROWD, CROWD>ACT |
| Every face turns | 01.16-01.16a | every face turns toward Shri Ram; Lav and Kush do not step back | CROWD, TWO>ACT |
| **Close: open question (G7)** | 01.17 | अब श्रीराम अपने ही बेटों से छिपा हुआ नाम सुनकर क्या कहेंगे? | CROWD>EST, home symbol `scroll` |

- **Name rule:** the king is "वह राजा" / "राजा" in 01.03 and 01.08, dimmed. The name Shri Ram comes in 01.11, where the light comes on.
- **Home symbol:** the palm-leaf scroll (`motif: "scroll"` on 01.01 and 01.17), drawable as in film 08.05.
- **Shorts action rule:** ACT 50 percent of lines; TWO 30 percent.
- **Speech:** one quoted line only (01.09), so the character share stays within the 12 percent limit.
- **Line IDs:** 01.07 (merged into 01.06), 01.10a (merged into 01.10) and 01.13a (silence held once) are cut. Gaps kept, no renumbering.
- **Shorts outro:** shared `LeelaShortOutro` (line 03 YouTube, line 05 Facebook and Instagram). No written outro line.
- **Related Video:** set to `film-r-lav-kush` when it goes live.

## Fixes applied (lengthening pass 2, 2026-12-02)

- After `build_voice.py` rendered `s3` at 76.0 s, added 3 more dramatization lines (`01.07a` altar flames on faces, `01.10a` neither lets father's name pass lips, `01.15a` assembly holds its breath) and bumped key `pause_after` to 0.5-0.6 s.
- Word count 243 (238 spoken + 5 chant), 24 lines.

## Sources

- Shloka: Valmiki Ramayana, Uttara Kanda 84.11 (second half), checked on the sanskritdocuments mirror (sarga 84, verse 11). Mirror numbering may differ from Gita Press; check before the cap goes public.
- The instruction itself is in the text (Valmiki's advice to say "we are Valmiki's disciples"). The verse is conditional ("if the king asks"), so the question in the hall is our dramatisation.
- The twist (the king is their father) is the story's premise. The hall's silence and the likeness in the faces are our dramatisation.

## Checker

`python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-lav-kush-s3/script.json`

```text
channel/scripts/drafts/film-r-lav-kush-s3/script.json: 24 lines, ~243 words, ~132 s incl. shloka, pauses and outro, 2 blockers, 0 warnings
  BLOCKER -          Short has 238 spoken words (aim 150-185)
  BLOCKER -          estimated runtime 132 s incl. shloka, pauses and the 4.5 s outro (Shorts 85-98 s; Knox 124 wpm). Cut words before any voice request
```

Spoken narration 238 words, chant 5 words (checker count). Zero other blockers or warnings.

## Decisions

- [ ] **Approve** — with the film, after the auditor's re-check.
- [ ] **Change** — name line IDs, or the scroll motif choice.
- [ ] **Later** — keep in drafts.
- Suggestion: ______________________
