# 15-second voice test script (same text for every model)

Own text (Ramayana, Indrajit film mood). 6 lines, 36 words, about 15 to 25 seconds (the Edge baseline came out 25 s with the slow styles and natural gaps). Each line tests one thing.

| # | Style to ask for | Hindi (Devanagari) | What it tests |
|---|---|---|---|
| 1 | calm | लंका की रात। हवा थमी थी। | base voice, slow, deep |
| 2 | dread | निकुंभिला की गुफा में यज्ञ शुरू हो चुका था। | hard name (निकुंभिला), heavy low voice |
| 3 | whisper | किसी ने साँस तक नहीं ली। | quiet but clear, no hiss |
| 4 | punch | चौदह साल। एक भी रात नहीं सोया। | number word, two hard hits |
| 5 | roar | रुको! आज वो मरेगा, या मैं! | loud, angry, not a shout that breaks |
| 6 | hush | फिर सन्नाटा। | soft after the shock, long fade |

Full text in one block (for models that take one prompt):

लंका की रात। हवा थमी थी। निकुंभिला की गुफा में यज्ञ शुरू हो चुका था। किसी ने साँस तक नहीं ली। चौदह साल। एक भी रात नहीं सोया। रुको! आज वो मरेगा, या मैं! ... फिर सन्नाटा।

## Settings per model

| Model | Calm | Dread | Whisper | Punch | Roar | Hush |
|---|---|---|---|---|---|---|
| Edge Madhur (now) | `rate -8, pitch -4` | `style: dread` | `style: whisper` | `style: punch` | `style: roar` | `style: hush` |
| Chatterbox Hindi | exaggeration 0.5, cfg 0.5 | 0.7, cfg 0.3 | 0.4, cfg 0.5, soft reference clip | 0.8, cfg 0.3 | 1.0, cfg 0.3 | 0.3, cfg 0.5 |
| svara-TTS | no tag | `<fear>` at the end of the line | `<sad>` at the end | `<anger>` at the end | `<anger>` at the end | `<sad>` at the end |
| Indic Parler (if tried) | "slow, deep male voice" | "very slow, low, ominous" | "whispering, close to the mic" | "short, hard, firm" | "loud, angry, fast" | "soft, sad, slow" |

## How to judge (listen once each, give a mark 1 to 5)

1. Dread: does line 2 make you uneasy, or just slow?
2. Pronunciation: निकुंभिला and चौदह right?
3. Whisper: clear words, no noise?
4. Roar: angry, not cracked?
5. Same voice in all 6 lines (no new person each line)?
6. Would you listen to 10 minutes of it?
