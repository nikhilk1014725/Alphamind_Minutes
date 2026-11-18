# Maya Effects channel study — 2026-11-18

Reference: https://www.youtube.com/@maya_effects.official
Done by a Haiku sub-agent; main chat saved this file and spot-checked key numbers (see "Main chat checks").
Nothing in the project was changed. Media lives outside git: `~/Movies/AlphaMind - Shorts/research/maya-effects/`.

## Main chat checks (2026-11-18)
- Counts confirmed: `videos.csv` 31 rows, `transcripts/` 31 files, 31 mp4 on disk.
- Loudness re-measured: our Vibhishana film **-16.1 LUFS**, Maya "The Sage Who Kicked Vishnu" **-13.0 LUFS**. Matches the agent.
- Indrajit "45% left at 0:20" confirmed from `channel/stats/retention-audit-indrajit-2026-11-16.md` (same file: CTR 1.0%).
- **Correction:** agent said Vibhishana voice engine is "edge hi-IN-MadhurNeural". Wrong. Script header says `"engine": "gemini"`; MadhurNeural is only the `fallback`. The open point is only the TTS chant (rule 29).
- **Correction:** the 3 Shiva-Shakti episodes are on the /shorts tab, not /videos. The 6 long videos are the 6 on /videos.
- `transcripts/Short-FbgOEMUtTpE.md` is English narration and short; `T4RDqy23f9U` transcript is low quality.

## 1. Verdict (Hinglish)
1. Sabse bada gap: pehle 15 second. Maya ka hook = action + sawaal + ulti baat (contradiction). Indrajit ke 0:00-0:20 mein abstract lines thi; 0:20 par sirf 45% log bache.
2. Awaaz dheemi: Maya -13.0 LUFS, hamari films -16.1 se -16.3. Lagbhag 3 dB kam.
3. Asli chant shuru mein + chapter handoff. Vibhishana chant abhi bhi TTS hai.
4. Shot pace: Maya long films 5.3 cuts/min, Vibhishana 14.9 (lagbhag 3 guna). Maya lambe, dheere shots + soft dissolve rakhta hai. Hamare Shorts 18-20 cuts/min vs Maya Shorts 10.7.
5. Look: Maya har chapter mein glow, vignette, latakte taare, alag decor. Hamari soft look approved hai; technique seekhni hai, copy nahi.

## 2. Data
Channel median views (31 videos): **145,549**. Long median 110,130; Shorts median 256,988.

| Long video | Views | x channel median | Chapters | wpm |
|---|---|---|---|---|
| i60jgkHo4D0 | 596,356 | 4.1x | 14 | 116 |
| ekgQ1ic1xn4 The Sage Who Kicked Vishnu | 257,868 | 1.8x | 18 | 121 |
| qO9j2jI8_wA Who Made Hanuman Bleed? | 120,355 | 0.8x | 16 | 116 |
| pGHePoI1TQ8 Kakabhushundi | 99,906 | 0.7x | 13 | 116 |
| AlysRm7R-jI Ramayana Hero in Mahabharata | 94,263 | 0.6x | 9 | 120 |
| IWAi7fWyQZ4 Golden Egg | 83,935 | 0.6x | 12 | 109 |

Top Shorts: T4RDqy23f9U 3.85M (26.5x); nAdRUD-l0Vc 3.51M (24.1x, "Even death could not reach Rama, because Hanuman stood at his door"); ksD1Gqz0ApQ 2.95M (20.2x, "For fourteen years, Lakshmana never slept"); 3nSA6cCnwqY 2.28M; oGI5oaPvKV4 1.84M; kXiI9RG65YY 1.40M; atQF06RYekY 0.76M; 1SX68MS6bHc 0.75M.
Bottom: Shiva-Shakti Episodes 01-03: 72,768 / 42,750 / 38,102 (0.3-0.5x). Series format weak.
Titles: all 6 long are "English | Hindi". Only 3 of 25 Shorts have Hindi in the title.

## 3. Findings per area

### Hooks (first 15 s, from YouTube Hindi captions)
- ekgQ1ic1xn4: "एक ऋषि ने भगवान विष्णु की छाती पर लात मारी। उसी छाती पर जहां माता लक्ष्मी का वास है। और भगवान ने क्रोध नहीं किया।"
- i60jgkHo4D0: "लंका का रणक्षेत्र। युद्ध थम चुका है। मंदोदरी अपने पति के चरणों में बैठी रो रही है।..." (picture first)
- pGHePoI1TQ8: "वो उड़ रहा था। अपनी जान बचाकर। एक छोटा सा कौवा।..." (action first; real chant at 0:00)
- qO9j2jI8_wA: "हर महायोद्धा के जीवन में एक युद्ध ऐसा आता है जो सबसे कठिन होता है। हनुमान भी इससे नहीं बच पाए।"
- IWAi7fWyQZ4: "जब कुछ भी नहीं था, तब क्या था?"
- AlysRm7R-jI: "हनुमान पाताल तक कैसे पहुंचे..." (recap style, weaker; also low views)
- Ours Vibhishana: 01.00a Gita shloka (chant), 01.00b "आसमान में पाँच परछाइयाँ रुकी हैं।" Ours Indrajit: 01.00a-c abstract, no picture.

### Areas 1-6
1. **Script:** hook = action + question; each chapter ends on the next question; ~116 wpm (ours 109-114, matches). Chapter titles are story beats ("कौआ और बालक", "नागपाश में राम"). Hook is the big gap.
2. **Editing:** long films use slow shots (6-10 s holds) and soft dissolves; near zero hard cuts at 0.35 threshold. Ours cut much faster. Maya Shorts also cut less than ours.
3. **Characters:** Maya uses a puppet/shadow style with joints, flat colour, back-glow. Do NOT copy (rules 32, 37). Learn: back-glow/rim light, 3-4 depth layers per frame.
4. **Content:** Ramayana/Mahabharata/Puranas. Single "wow claim" Shorts win big (20x+). Series episodes lose. Long films sit below channel median; Shorts carry the channel.
5. **Audio:** Maya ~3 dB louder; similar dynamic range; music bed never stops (0-4 s silence per film). Ours has more pauses (6.5-11.1 s silence per film).
6. **Production:** consistent warm palette, 3-4 layers per frame, long holds, per-chapter decor.

## 4. Side by side (measured)

| Measure | Maya long (median) | Vibhishana | Indrajit | Maya Shorts (median) | Our Shorts |
|---|---|---|---|---|---|
| Duration | 13:50 | 11:55 | 11:32 | 1:41 | 76 s, 99 s, 93 s |
| Cuts/min @0.15 | 5.3 | 14.9 | 4.7 | 10.7 | 19.7, 19.3, 18.0 |
| Cuts/min @0.35 | 0.3 | 4.8 | 1.3 | 1.4 | 9.4, 7.2, 12.9 |
| Words/min | 116 | 114 | 109 | unreliable (music) | 141, 104, 114 |
| Loudness (LUFS) | -13.0 | -16.1 | -16.3 | -13.1 | -16.1 to -16.6 |
| Silence >0.5 s total | 0-4 s | 6.5 s | 11.1 s | 0-2 | 0-2 |
| Opening chant | yes (real) | yes (TTS) | no | n/a | no |
| Glow/vignette/particles | every chapter | few | few | yes | few |

## 5. What we do wrong / what is missing
- Weak first 15 s (abstract lines, "stay" requests instead of an action picture + question).
- Mix ~3 dB too quiet.
- Too many fast cuts in films; not enough long, layered, glowing holds.
- Effects layer used lightly; no per-chapter look change.
- Gaps of silence where Maya keeps a music bed.
- Chant is TTS, not real.
- Packaging: Indrajit CTR 1.0%. Maya Shorts lead with one wow claim.

## 6. Recommendations (impact order)
| # | Change | Where | Effort |
|---|---|---|---|
| 1 | First 15 s = action picture + question + contradiction | film script line 01.x, `agents/scripter.md`, `agents/story-playbook.md` | S |
| 2 | Mix to -14 LUFS integrated, music bed under pauses | studio mix/render step | S |
| 3 | Real chant (chanter or licensed recording) | script line 01.00a, PRINCIPLES rule 29 | M, owner input |
| 4 | Films: 6-10 s holds, target 6-8 cuts/min | visual plan, `agents/visual-director.md` | M |
| 5 | Glow + vignette + per-chapter decor every chapter | `studio/src/soft/Fx.tsx`, Decor, `FX-README.md` | M |
| 6 | Shorts: first line = one wow claim, under 100 s, fewer cuts | scripter Shorts prompt, `agents/viral-style-guide.md` | S |
| 7 | Thumbnails: hero face + conflict, match title | `agents/visual-direction-playbook.md` | S |
| 8 | Series only after a standalone Episode 1 | `ideas/epic-stories.md` | S |
| 9 | Auto-check chapter handoffs in script audit | `tools/audit.py`, PRINCIPLES 30 | S |

## 7. Not checked
- Nothing was listened to by ear: music style, voice tone, SFX are unknown. Only numbers.
- Maya thumbnails and descriptions downloaded but not viewed.
- Maya retention/CTR (private).
- Shorts transcripts on music-heavy videos are weak (T4RDqy23f9U); Shorts wpm unreliable.
- Frame sheets viewed for only 2 Maya long, 1 Maya Short, and Vibhishana. Indrajit and our Shorts sheets not viewed.
- Our Shorts hook text not transcribed.
- Facebook, subscribers, upload cadence not checked.

## 8. Decisions
**D1. Mix loudness to -14 LUFS (from -16)?**
[ ] Approve  [ ] Reject  [ ] Change  [ ] Later — Your suggestion: ____

**D2. Ravan's end film: hook = action picture + question + contradiction in first 15 s?**
[ ] Approve  [ ] Reject  [ ] Change  [ ] Later — Your suggestion: ____

**D3. Chant opening?**
[ ] Find a chanter  [ ] Licensed recording  [ ] No chant, Knox calm+dramatic only  [ ] Later — Your suggestion: ____

**D4. Slower film editing (6-10 s holds, 6-8 cuts/min) + effects every chapter?**
[ ] Approve  [ ] Reject  [ ] Change  [ ] Later — Your suggestion: ____

**D5. This study:**
[ ] Mark reviewed  [ ] Keep open — Your suggestion: ____
