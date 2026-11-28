# Maya Effects visual catalogue: every picture type and how it sits on the script timing (2026-11-28)

Built from all 51 videos, 2,497 timed lines. Method: local whisper line times (`voice/`, `timed/`), 2 frames a second, 3 thumbnails per line (15% / 50% / 88% of the line), each line coded by eye (`visual/<id>.md`, codes in `visual/BRIEF.md`). Counts: `visual-counts.txt`.
Numbers below use the 11 narrated 2026 films (1,543 lines) and 35 Shorts (719 lines). Left out: 2 hymns and 3 older AI-film videos (2025 Varaha 1-2, Ganesha vs Parashurama): a different, photoreal, hard-cut style with little narration.

## 1. The core timing facts
| Fact | Films | Shorts | Plain meaning |
|---|---|---|---|
| Picture shows exactly what the words say (LIT) | 92% | 89% | Almost never decorative. Say "foot", show the foot. |
| Picture held from the line before, nothing new (HOLD) | 5% | 3% | Rare. Holds are used on silence, grief and question cards. |
| Picture arrives before the words name it (LEAD) | 1% | 1% | Only in hooks: shadow or object first, name after. |
| Picture contradicts the words on purpose (CONTRA) | 0% | 1% | Used once or twice per channel, at the twist. |
| Picture-change beats per minute (median) | 10 | 18 | Films: about one change per line (a line is about 6 s). Shorts: nearly two. |
| Hard cuts per minute (median) | 0.45 | 1.5 | Change is a dissolve, a push, a move or a new element, almost never a cut. |
| Lines with no picture change | 28% | 17% | Quiet lines: grief, a question, a diagram being explained. |
| Beat within 0.6 s of a line start | 26% | 47% | The picture moves on the breath between lines... |
| ...when the line follows a pause over 0.6 s | 35% | 63% | ...and even more after a real pause. |

Not proven: beat speed does not separate high-view from low-view Shorts (top third 19 beats a minute, bottom third 18). What does separate them is below (section 4).

## 2. The picture types (share of lines; one line can carry up to 3)
| Code | What it is | Films | Shorts | Where it sits in the script | Timing rule seen |
|---|---|---|---|---|---|
| ACT | the figure does what the line says (walk, bow, strike, fall, lift) | 31% | 38% | every action verb | the move starts on the verb, not before |
| TWO | two-shot, speaker faces listener, gestures | 31% | 34% | dialogue, curses, boons, questions between people | speaker is lit or moves as the quote begins |
| SYMBOL | one object alone carries the meaning (lamp, bow, lotus, sandal, kick-shadow, idol, empty seat) | 19% | 20% | hooks (24-38% of first 10%) and endings (29% of last 10% in films) | returns 2-4 times as the story's mark |
| EST | wide of a new place | 18% | 19% | first line of a scene, on the place word ("Kailash.", "In Treta...") | dissolve or slow pan lands as the place is named |
| CU | close-up on a face | 14% | 20% | feelings, the question line, "Recognise him?" | held, the face changes on the feeling word |
| SIL | black silhouette on a glow | 9% | 14% | mystery person, villain before the name, violence, ghosts, past selves | used for anyone not yet named, and for killing scenes |
| CROWD | court, army, row of people | 8% | 7% | sabha, war, "everyone rose" | wide, short |
| TEXT | Devanagari verse card with English gloss, title, chapter label | 7% | 5% | shloka slots, chapter starts, episode cards | card held 5-15 s over a still scene |
| COSMIC | literal diorama of a big idea (egg, three worlds, cosmic ocean, mandala) | 6% | 4% | creation, "the universe", explanation lines | slow drift, few beats |
| MACRO | extreme close insert (toe on Kailash, sole of Krishna's foot, arrow tip) | 6% | 7% | the tiny act with a huge result; the key object | 1-2 s insert, then the wide result |
| ORB-M / ORB-F / ORB-D | glowing round window: memory / foretold future / wish | 4/1/1% | 3/1/0% | backstory refs, curses, dreams | orb opens beside the speaker on the line that names it |
| SHOCK | rings, flash, light rays, shake | 4% | 4% | curse spoken, weapon hits, divine arrival | flash on the stressed word, then a calm hold |
| STAGE | proscenium, red curtains open/close, puppet strings | 3% | 9% | first frame, title card, last line | curtains open at 0:00, close on the final line |
| GRIEF | still, low light, figure down, dust | 3% | 3% | death, silence, loss | 0-1 beats, slowest lines in the video |
| TIME | sun and moon on strings swing, moon phases, seasons | 3% | 4% | "years passed", "a fortnight", "a thousand years" | the arc moves across the whole line |
| COUNT | a number made visible (27 sisters in a row, eggs multiplying, cradle repeated) | 2% | 3% | numbers | one figure per count beat |
| MEDAL | ring or row of small icons (curses, avatars, worlds, gods) | 2% | 1% | lists of three or more, payoffs of earlier curses | each icon lights as it is named |
| SOURCE | the text as a scene (book, Valmiki writing) | 2% | 2% | "Valmiki says", frame stories | |
| MAP | map with a glowing route line | 1% | 4% | journeys (Ayodhya to Lanka, 1.87M views) | the camera flies to each place label as it is said |
| OUTRO | end card, follow call | 1% | 5% | last line | in Shorts the curtain close IS the outro (62% of last-10% lines) |
| New, rare | TRANS (shape change on screen: Vishnu to Mohini), POV (view through Gandhari's blindfold), SPLIT (two eras side by side), DUEL | <1% | <1% | | |

## 3. Script line → picture (the rule book; extends `agents/maya-visual-grammar.md`)
| Script moment | What the screen does | Evidence (video, time) |
|---|---|---|
| Hook claim about a person not yet named | silhouette or shadow first, name later (LEAD) | kick-shadow held 14 s over the claims (ekg 0:07-0:21); giant shadow 30 s before Kumbhakarna is named (qO9); goat shadow before title (2HDH) |
| Hook question ("Why?", "Who was this vulture?") | the question sits on a face (CU) or on the object of the claim | crying elephant face for "Why?" (oGI 0:05); pyre for "who was this vulture" (1SX 0:04) |
| Cost list / ladder in the hook | one new picture per item, in order | left Vaikuntha, blood, loan, stone: four pictures in 14 s (ekg 0:21-0:36) |
| The answer to the hook's question | the opening scene comes back | elephant lake returns at the answer (oGI 1:25); pyre-side returns at 16:25 (nwZ); kick-shadow at 11:56 (ekg) |
| A place word starts a scene | EST wide on that word, by dissolve | "Meanwhile" 0:35, "In Treta" 0:50 (T4RD); Kailash 3:58, Ayodhya 5:50 (i60) |
| Dialogue | TWO, speaker lit, faces the listener | 31-34% of all lines |
| A curse or vow | pointing arm + SHOCK flash, then hold | curse at 1:03 is the only hard cut in fJ5p; 0:31 and 2:30 (nwZ) |
| A curse being paid back later | the same picture or medallion ring returns | curse medallions at 5:29, 6:27, 9:01 (i60); Gandhari's shadow at 8:36, 10:08, 14:29 (nwZ) |
| Backstory / "long ago" | ORB-M round window, or a frame story (return to the fire hall / hermitage lamp circle) | i60 6:34, 8:53; frame story 3x in qmWd and _mPAN |
| Killing, war, cruelty | shadow-play, not drawn in colour | nwZ 4:47, 7:49; IJoD 1:15-1:50; qO9 arrows |
| Same soul, many lives | dissolve from one figure to the next on the same spot | Shesha → Lakshmana → Balarama (T4RD 0:50-1:02) |
| Two characters to tell apart | a colour tag kept all video | white Shesha / green Vasuki (T4RD); purple Rahu / blue Ketu / gold nectar (3nSA); gold Lanka / blue Kailash (misf) |
| A number | the number on screen as figures | 27 sisters in a row (fJ5p 0:10); eggs multiply (ovn2) |
| Time passing | sun-moon arc, moon phases, time-spiral dial | oGI, fJ5p, JAGw 1:18 / 12:40 / 15:14 |
| Big abstract idea | literal diorama, slow, 0-1 beats | golden egg, yuga clock bull losing a leg per age (IWAi) |
| Journey | map + glowing route, camera flies to labels, kanda names as small cards | ajB2 (1.87M) |
| Shloka | Devanagari card + English gloss over a still scene; often on curtains at 0:00 | i60, ekg, nwZ, JAGw open this way |
| Grief / silence / "X said nothing" | still, dim, HOLD or 0 beats | "Brahma held his silence" (ekg 2:52); Krishna alone (nwZ 10:00) |
| Loud or dramatic line | one big continuous move (push, shake, blast), not many cuts | intense lines: fewer changes (1.6 per 10 s vs 1.9) but double the motion |
| The moral / closing truth | symbol or the opening tableau, nearly still | idol close (ekg); Urmila under the moon window (ksD1) |
| Last line | curtains close on the final image; cast tableau; follow card | 31 of 35 Shorts use STAGE; all 11 films end on curtains |

## 4. What the high-view videos do differently (careful: older videos have had more days to grow)
- **Shorts, top third vs bottom third by views:** ACT 52% vs 30% of lines; TWO 24% vs 41%; MAP 10% vs ~0%. The best Shorts show people *doing*; the weakest show people *talking*.
- **Shorts length:** top third median 101 s; middle 128 s; bottom 123 s. New Shorts since 12 Nov run 131 s (vs 98 s before) and have 118k median views vs 502k, but they are also younger. Length and age are tangled; do not read this as proof.
- **Films, top third (i60, ekg, qO9):** TWO 45%, ACT 40%, fewer diagrams (COSMIC near 0) vs bottom third TWO 34%, CU 21%, COSMIC 6%. Story scenes beat explanation scenes.
- **Zero-beat stretches:** the slow explainers (pGH 48% of lines without a change, RQl2 69%, 0IHU 57%, ovn2 54%) sit at or under the channel median.
- **One home set:** many of the best Shorts keep one "home" picture that returns (door in nAdR, lake in oGI, twin thrones in kXiI, moon window in ksD1).

## 5. New since the 2026-11-18 study
1. **Series everywhere:** Shiva-Shakti Ep 01-08, "Valmiki's Ramayana Ep 1", "Vyasa's Mahabharata Ep 1", "Creation Part 2/3". Episodes open with an episode title card on curtains at 0:07-0:08 and end on "In Episode Two" teasers. Views: 58k-247k (median of Ep 01-08 ≈ 98k) vs channel median 127k.
2. **Ritual cold opens in the newest films:** qmWd and _mPAN open on a player menu showing 5 audio languages, then a candle-lit book and "Maya Effects presents"; the story starts at 0:30-0:50. VgIT (Short) spends its first 47 s on the book. These are the weakest new uploads so far (22k, 65k, 29k; young).
3. **Multi-language audio:** 10 of 16 long videos carry 3-6 dubbed audio tracks (bn, en, kn, ta, te); 8 Shorts carry up to 21 tracks.
4. **Trailer Shorts:** VgIT, vfAu, Yg4u, 0IHU end on a curtain card with the long video's thumbnail and an arrow ("click here"), up to 18 s of still card.
5. **Older styles are visible again:** 2025 photoreal AI films (Varaha 1-2, Ganesha vs Parashurama) and two hymn music films. Hard-cut, music-led, almost no narration.

## 6. Not checked
- 3 thumbnails per line is coarse: a beat inside a 7 s line can be missed; LEAD/LAG under 1 s cannot be judged.
- Codes were assigned by 6 helper agents; spot-checked by eye on one film (ekg sheets 1-2), not double-coded.
- Whisper line breaks are every ~7 s, not true sentences; some music-heavy rows are garbled (oGI lines 7-10, 9Ftg, 5Ekq).
- Views are a snapshot on 2026-11-28; no retention or CTR (private).
- Music and sound effects were not studied.
