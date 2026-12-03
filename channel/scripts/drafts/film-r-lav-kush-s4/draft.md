# `film-r-lav-kush-s4` — Short 4 of 4, cut from #69 `film-r-lav-kush` (draft, final pass 2026-12-02)

Draft only. Cut from the film's ch08 (the song ends, Shri Ram orders the gold, the boys refuse) and ch09-ch10 (the twist and the first look). Stands alone: two boys refuse the king's gold, and the twist says the boys are the king's own sons.

- **Title:** `Do Balakon Ne Ram Ka Sona Thukra Diya | Valmiki Ramayan` (55 characters, `title.py` 62/100; no number in the title)
- **Thumbnail words:** `KATHA KA DAAM`
- **Frame 0:** a gold tray pushed back by a small hand in front of two boys, both dimmed about 70 percent and back-lit; bold title 'सोना ठुकराया' at the top.

## Giver (resolved 2026-12-02): Shri Ram

- **Printed text (Valmiki Uttara Kanda, mirror sarga 85):** verse 12 names the speaker, `राघवः` (Shri Ram); verse 13 orders the gold to be given (`ददस्व शीघ्रं काकुत्स्थ`); verse 14 says the gold is being offered and the boys refuse (`दीयमानं सुवर्णं तन्नागृह्णीतां कुशीलवौ`).
- **One naming everywhere:** the title and 01.01 say Shri Ram's gold; 01.03 says Shri Ram ordered it; film line 08.09 says Shri Ram ordered the gold to be given. The assembly (सभा) only watches and the sages rise (01.10).
- The number in verse 13 is not used in the script (rule 4).

## Shape

| Beat | Line | Text (Hindi) | Picture |
|---|---|---|---|
| Claim (sentence 1, 7 words) | 01.01 | दो बालकों ने श्रीराम का सोना ठुकरा दिया। | ACT>CU, home symbol `gold` |
| Stake (the gold in the hall) | 01.02 | सोने की चमक से पूरी सभा जगमगा उठी। | MEDAL>ACT |
| Shri Ram orders | 01.03 | श्रीराम ने आज्ञा दी कि उन्हें सोना दिया जाए। | CU>ACT |
| Gold offered | 01.04-01.04a | gold coins laid out; coins gleam in the lamplight | MEDAL>ACT (`gold`), MEDAL>MACRO |
| Shloka after the hook (about 20 s) | 01.05 | दीयमानं सुवर्णं तन्नागृह्णीतां कुशीलवौ। (Uttara Kanda 85.14, first half) | TEXT |
| The refusal (deeds) | 01.06-01.07 | neither boy touches the tray; both clasp their fists behind their backs and lift their heads | ACT, ACT>CU |
| **One quoted line** | 01.08 | “इस सोने का हम क्या करेंगे”। | CU |
| Boys look up, sages rise, Lav grips the scroll | 01.09-01.11a | the boys lift their eyes; the sages rise; eyes dart between tray and boys; Lav grips the scroll; attendants stare | CU>CROWD, CROWD>ACT, CROWD>MEDAL, ACT>TWO, CROWD>ACT |
| **Twist (about 62%)** | 01.12 | जिन्हें सभा दो वनवासी बालक समझ रही थी, वे श्रीराम के अपने बेटे थे। | TWO>ORB-M |
| Deeds after the twist | 01.13-01.14a | attendant sets tray down; clink stops; only fire sound remains; gold shines untouched; yellow glow falls on every face | ACT>MEDAL, CROWD, EST>SYMBOL, MEDAL>ACT, CROWD>CU |
| First look | 01.15-01.15a | Shri Ram rises from his seat; for the first time he looks straight at his sons; his eyes brim and his lips tremble | ACT, CU>TWO, CU>ACT |
| **Close: open question (G7)** | 01.16 | सोना ज़मीन पर पड़ा है, पर सभा में एक ही सवाल गूँजा: सीता कहाँ है? | CROWD>SYMBOL, home symbol `gold` |

- **Home symbol:** the gold (`motif: "gold"` on 01.01, 01.04 and 01.16). The tray stays in frame on the floor at the close.
- **Mirror noun:** `सोना` from the claim returns in the close.
- **Shorts action rule:** ACT 65 percent of lines; TWO 15 percent.
- **Speech:** one quoted line only (01.08).
- **Pull to the film:** the close asks "सीता कहाँ है?"; film line 10.06 is Ram asking the same question.
- **Line IDs:** 01.07 (same hand beat as 01.06), 01.09a, 01.14a are cut. 01.13a is split out of 01.13. Gaps kept, no renumbering.
- **Shorts outro:** shared `LeelaShortOutro` (line 03 YouTube, line 05 Facebook and Instagram). No written outro line.
- **Related Video:** set to `film-r-lav-kush` when it goes live.

## Fixes applied (lengthening pass 2, 2026-12-02)

- After `build_voice.py` rendered `s4` at 75.3 s, added 3 more dramatization lines (`01.04a` coins gleam in lamplight, `01.10a` eyes darting between tray and boys, `01.13b` only sacrificial fire sound remains) and bumped key `pause_after` to 0.5-0.6 s.
- Word count 245 (241 spoken + 4 chant), 24 lines.

## Sources

- Shloka: Valmiki Ramayana, Uttara Kanda 85.14 (first half), checked on the sanskritdocuments mirror (sarga 85, verse 14). Mirror numbering may differ from Gita Press; check before the cap goes public.
- The giver (Shri Ram) and the order: mirror sarga 85, verses 12-13. Check the printed Gita Press / Baroda edition before voice.
- The boys' line "what would we do with this gold?" is our paraphrase of `किमनेनेति` (second half, not quoted here). The sages' rising and the attendant are our dramatisation.

## Checker

`python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-lav-kush-s4/script.json`

```text
channel/scripts/drafts/film-r-lav-kush-s4/script.json: 24 lines, ~245 words, ~133 s incl. shloka, pauses and outro, 2 blockers, 0 warnings
  BLOCKER -          Short has 241 spoken words (aim 150-185)
  BLOCKER -          estimated runtime 133 s incl. shloka, pauses and the 4.5 s outro (Shorts 85-98 s; Knox 124 wpm). Cut words before any voice request
```

Spoken narration 241 words, chant 4 words (checker count). Zero other blockers or warnings.

## Decisions

- [ ] **Approve** — with the film, after the auditor's re-check.
- [ ] **Change** — name line IDs.
- [ ] **Later** — keep in drafts.
- Suggestion: ______________________
