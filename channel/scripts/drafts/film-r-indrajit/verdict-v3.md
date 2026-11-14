# Verdict v3 (film-r-indrajit), script-auditor, 2026-11-14

**PASS with 4 small fixes applied. Ready for the voice build.** Playbook 11: 10 of 10. Viral guide 6: 10 of 10. Guide 7.4: 4 of 4. Real count from the line table: 182 lines, 1283 words, median 7, longest 14, 16 hit lines, about 632 s by my own count (the draft says 647 s; its time column runs about 2 to 3 percent long; real length comes from the voice).

## Scores (counted, not copied)
| Check | Result |
|---|---|
| Hook 5 spoken parts by second 15 | was 16.0 s (FAIL by 1 s); after fix about 14.9 s |
| Hook layers | first frame N00 muted, overlay is the other half, spoken line 1 is 6 words: pass |
| No names before 20 s | pass (first name, Indrajit, at 01.05, about 0:30) |
| Loop tracker | 20 paid, 1 optional tease; every gap over 90 s has re-hooks: pass. Weak spot: main loop (how did he die FOR HIS FATHER) is paid by 14.13 "बाप, बाप था", which is thin (see weak 1) |
| Sag re-hook | 08.12 at about 4:48 to 4:56 (46 percent), inside 4:00 to 6:00: pass |
| Emotion curve | no 3 in a row: pass |
| Chapters ending on open loops | 12 of 14 (13 resolves, 14 closes by design): pass |
| Mirror lines | 7, each after its proving beat: pass |
| Questions to viewer | 7 plus the dinner-table block: pass. But no viewer address between 0:09 and 3:14 (chapters 2 to 5): see weak 3 |
| Styles | max 2 styled lines in a row: pass |
| `say` | no Latin, digits or "!" in any of 182 lines; every cap 18 words or fewer: pass |
| Seeds paid, refrain returns (5), loop closed | pass |
| 14.15 / 14.16 | now marked OPTIONAL in the beat column |

## Fixes applied to draft-v3.md
1. 01.00e shortened to "रुको। कहानी के बाद, तुम्हारा घर अलग दिखेगा।" (9 to 7 words) and `pause_after` of 01.00c and 01.00d from 0.85 to 0.7: hook now ends near 14.9 s, was 16.0 s. Times of later lines move about 1 s earlier at build.
2. 09.05 said "वे बोले" right after Lakshman caught Rama, so "वे" read as Rama. Now "लक्ष्मण बोले" (so 13.14 "वही लक्ष्मण" lands). Cap fixed too.
3. 14.15 and 14.16 beat column marked "outro OPTIONAL".

## Fact check
- Sita illusion: Yuddha Kanda 6.81 (illusory Sita on the chariot, hair, "Rama Rama", sword) and the reveal by Vibhishana in 6.84 are the right places in the v1 source notes; Garuda warning 6.50 is cited in v1. Supported. 08.12 is our narration of the reveal, honest.
- 06.02b "they were Indrajit's brothers": supported. Devantaka, Trishira, Atikaya (and Narantaka) are Ravana's sons, slain before Indrajit's death (Valmiki 6.73.1 to 3 as in v1). They are half-brothers (Indrajit is Mandodari's son). Safe as "भाई".
- Not re-checked: verse numbers themselves (valmikiramayan.net numbering differs by edition), 07.09 sixty-seven crore, and the Uttara Kanda boon (the draft already labels it a later layer).

## 5 weakest lines or chapters (harsh viewer)
| # | Where | Why | Rewrite |
|---|---|---|---|
| 1 | 14.13 | Pays the main promise ("how did he die for his father") with a slogan. Viewer feels cheated at the 9th minute | पर उसके सिपाही मर रहे थे। और वह बाप की लंका को अकेला छोड़ नहीं सका। |
| 2 | 10.05b | Source lecture at the tensest moment (clock just started); kills pace | (move to description) or: यह भेद वाल्मीकि ने लिखा है। |
| 3 | Ch 2 and 3 (0:42 to 1:41, 03.09 worst) | 20 lines of birth and boon, no word to the viewer for 3 minutes; 03.09 repeats 03.07 | cut 03.09; add after 03.08: तुम भी अपनी एक कमज़ोरी, सबसे छुपाते हो ना? |
| 4 | 12.12 | Vibhishana speaks like a textbook, not a fight | तुम्हारा बाप पराई स्त्री ले आया। यही लंका को डुबोएगा। |
| 5 | Ch 11 (6:39 to 7:13) | Procedure: sent, touched feet, climbed on back; no turn | 11.03 cut or: लक्ष्मण ने पाँव छुए, और कहा, मैं लौटूँगा तो जीतकर। |

## Not checked
Voice length (no build yet), thumbnail and title lint (`title.py` not rerun), original verse numbers, hook type of the week.

## Decisions (pick one each)
1. **Weak lines 1 and 4:** Apply both / Apply 1 only / Reject / Later. Suggestion: ____
2. **Weak line 3 (mirror line in ch 3):** Apply / Reject / Change. Suggestion: ____
3. **Weak line 2 (10.05b):** Move to description / Keep as is / Change. Suggestion: ____
4. **Next step:** Go to visual-director and voice build / Revise first. Suggestion: ____
5. **This file:** Mark reviewed / Keep open. Suggestion: ____
