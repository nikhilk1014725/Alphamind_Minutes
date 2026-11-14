# Visual plan v3: film-r-indrajit (soft style, FINAL script v3)

Visual Director, 2026-11-14. Built on the REAL voice timeline `studio/public/film-r-indrajit-v3/timeline.json` (181 lines, 632.7 s, scenes ch01 to ch14) and `draft-v3.md` (title T1, hook A, sag re-hook, emotion curve, loop tracker, 7 mirror lines). Format `visual-direction-playbook.md` section 5. Look = SOFT (final). Text only: no code, no render, no publishing. Replaces the old 70-shot `visual-plan.md` (stage look) for the soft build; valid ideas of v1 are reused and marked.

## 1. Verdict
- **75 shots** cover all 181 voiced lines exactly once (checked by script; contiguous, none missing, none twice). Plus line **08.12** (the sag re-hook) which is **NOT in timeline.json** (see open question 1). Average 8.4 s, longest 12.5 s (S06) and 12.0 s (S17, S75). Most shots hold 2 or 3 stages (a cut-in, a camera move), so no shot is a frozen two-shot.
- **Sag-point shot = S36 (08.11 to 08.13), 4:48 to 4:54:** colours drain, the false Sita shimmers teal, turns into a paper-cut, tears into strips, Hanuman looks at us, a Garuda feather lands where she lay. Section 7.
- **Mirror shots = 8:** S03, S12, S24, S41, S46, S54, S57 and S73 plus S74 (the dining table, one mirror in two shots). A ninth "quiet mirror" (S30) is not counted. Section 6.
- **Buildable now:** 8 shots Y, 63 shots F (a fallback from what exists), **4 shots N** (S31 mountain peak, S36 sag paper-cut, S73 and S74 dining table). Everything else works in a first rough render.
- **New engine assets: 18** (12 S, 1 S-M, 3 M, 1 M-L, 1 L). Biggest wins by shots used: NITE 46, GAZE 11, TORCH 9, LANKA 8, LADLE 7, SILARMY 6. Section 11.
- Pace: no two neighbours of the same type; 29 of 75 shots (39 percent) are close-ups or inserts; longest same-set run 61 s; 11 shots are silhouettes or black (plus black cuts inside S17, S36, S67, S75); the film has no music file, section 9 asks for one.

Type key: W wide, M medium, C close-up, I insert (object), S silhouette, B black or near-black. Now key: Y works as the engine is, F works with a plain fallback, N needs a new asset first. Cell format in `Set + grade`: set, `g` = soft grade 0 to 6 (g6 = night), `n` = NITE level 0 to 3 (0 none, 1 torch tint, 2 smoke, 3 smoke + vignette).

## 2. Thumbnail and frame 0 (pair with title T1, overlay अधूरी आहुति / UNFINISHED FIRE)
Title **A = T1: He Knew His Father Was Wrong | उसे पता था, बाप ग़लत है**. Overlay on both picture and frame 0: `अधूरी आहुति` over `UNFINISHED FIRE` (2 words each). The title says the stake, the picture says the object, nothing repeats.

**Thumbnail (1280 x 720, built from the real soft rig, not a screenshot).** One focal subject: Indrajit (indy), three-quarter turn, face filling about 60 percent of the frame on the right two thirds. One side lit orange by the small altar flame at the left frame edge (AltarClose, flame leaning). MOOD worry with a held jaw, eyes OPEN and wet (one Tear), looking back over his shoulder at the flame; his hand is already on the bow (pose draw). Background g6 night grove, NITE 3, no crowd. Overlay in the dark lower left, white with a warm edge: `अधूरी आहुति` large, `UNFINISHED FIRE` under it. No title text on the picture, no ring or arrow.

**Frame 0 (S01, 0:00 to 0:05):** the same world: a hand (his) holds a ghee ladle mid-pour over the small altar flame, close, locked. A far drum hit at 1.2 s makes the flame lean. At 2.5 s the hand freezes, lets the ladle fall (clink) and pulls away. No sky, no crowd, no title card. Overlay appears at 0.3 s and stays to 14.0 s. **0:05 (S02):** cut to his face over his shoulder, the thumbnail face, looking back at the flame. **0:11 (S03):** MIRROR 1, he turns and looks into the lens. **0:16 (S04):** hard cut to the dark field. Three different shots in the first 15 s, overlay at 0.3 s, works with the sound off: a hand drops a ladle at a flame, then a face that already regrets it.
**Cover test:** hide the title: a face looking back at a half-fed flame asks "what did he leave?". Hide the picture: the title asks "why did he stay?". Both pass.

## 3. Colour script (one grade per chapter, mapped to the emotion curve)
| Ch | Time | Emotion | Set and grade | NITE | Camera rule | Puppet rule |
|---|---|---|---|---|---|---|
| 1 | 0:00 | dread | grv/akh g6, darkest | 3 | slow push, held | stillness, one rim light, silhouettes |
| 2 | 0:42 | wonder | sab g3 then void g2 (gold), black snap at 02.07 | 1 to 0 | crane, pan reveal | open eyes, gold bloom |
| 3 | 1:09 | unease | void/grv g4 red dusk | 1 to 2 | locked, slow push | smirk, one worry |
| 4 | 1:41 | shock | akh g6 + green-black smoke | 2 to 3 | whip pan, hard cuts, black cut | roar, snakes, falls |
| 5 | 2:23 | hope | **g1 pale** (moves backward ON PURPOSE: Garuda brings light), slides to g3 at 05.10 | 0 | tilt up, low angle | eyes open slowly |
| 6 | 2:53 | devotion | sab g5 (Lanka dim, lamp warm), akh g5 for the field | 2 | orbit, push | namaste, calm brow 1.7 |
| 7 | 3:39 | dread | akh g6 | 3 | one third speed | frozen silhouettes |
| 8 | 4:26 | horror | akh g6 n3 until 08.11, then **BREAKS the pattern: black cut, drain to g0 pale grey (colour gone), teal flicker, snap back to g6** | 3 | held frames, then the reveal | still, then the one looking at us |
| 9 | 5:11 | grief | riv g5 cool blue | 1 | pull back to small | slow, leaning, wet eyes |
| 10 | 5:49 | relief | riv g3 warm | 0 | push, light floods | eyes open, exhale |
| 11 | 6:39 | pride | riv g2 gold, then akh g4 | 0 to 2 | low angle, hard cut on roar | chest up, fist |
| 12 | 7:13 | guilt | grv g5 sliding to g6 (the dark closes in as he leaves) | 1 to 3 | slow push, over-shoulder | torn, face split by light |
| 13 | 8:20 | fury | akh g4 red, g6 only at the dread beat 13.10, back to g4 gold on 13.14 | 2 | hard cuts, shake | fists, brow 1.8, then calm |
| 14 | 9:34 | grief | grv/sab g6 + ONE warm lamp (the table) | 2 to 3 | pull back, long hold | still, leaning |
Rule kept: the grade never moves backward without a reason; the only backward moves are ch5 (hope) and the drain in ch8 (the sag break).

## 4. Shot list
Voice s = start of this shot to start of the next (includes the breath). Stages inside a shot are marked (a), (b), (c).

| Shot | Lines | Voice s | Emotion | Lever | Type | Set + grade | Who, pose, MOOD, eyes open? | Camera | Overlay text | Sound cue | Loop it opens/closes | NEW assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | 01.00a to 01.00b @0:00 | 5.1 | dread/curious | L5 | I | grv g6 n3 | FRAME 0 (N00): a hand holds a ghee ladle mid-pour over the small altar flame (AltarClose, the refrain framing). Far drum makes the flame lean. Hand freezes, ladle drops, hand pulls back. No face, no sky. | locked close, 3% creep push | अधूरी आहुति / UNFINISHED FIRE (0.3 to 14.0 s) | fire crackle only; far drum hit at 1.2 s; ladle clink at 2.5 s | opens main loop | LADLE,NITE | F |
| S02 | 01.00c to 01.00d @0:05 | 5.7 | torn | L2,L1 | C | grv g6 n3 | indy seen over his shoulder, 3/4 back, MOOD worry, eyes open and wet (Tear), looking back at the flame at the frame edge, hand already on the bow (pose draw). Face at 0:05. | slow push 10% | overlay continues | drone D1 fades in; heartbeat at 0.8 Hz | main loop (01.00d) | BACKVIEW,NITE | F |
| S03 | 01.00e @0:11 | 5.2 | promise | L2,L1 | M | grv g6 n3 | MIRROR 1: indy turns and looks straight into the camera, MOOD grit to calm, eyes open, the lit flame on the left edge. Overlay fades at 14.0. | push on the eyes, ends on a held frame | overlay fades out | breath, then silence just before the hard cut | promise to viewer | GAZE,NITE | F |
| S04 | 01.01 to 01.02 @0:16 | 5.6 | dread | L1 | S | akh g6 n3 | Silent field, wide. One fallen warrior as a SILHOUETTE (Fallen prop) small, centre. Wind-bent grass, no effects. No puppet face. | push at one third speed, static hold at the end | none | wind drone D1; 1 s silence at 01.02 end | - | NITE | F |
| S05 | 01.03 to 01.04 @0:22 | 7.3 | dread | L1,L2 | I | akh g6 n3 | (a) broken bow on the ground, hard cut, punch (LyingBow, broken half). (b) macro: the kundal glint on dark ground (Helmet glint), no head drawn. | punch then slow push | none | bow-crack thud at 01.03; one high chime on the glint | - | BOWBROKE,NITE | F |
| S06 | 01.05 to 01.08 @0:29 | 12.5 | pride/curious | L3,L1 | M | grv g6 n3 | (a) indy portrait, medium, smirk, plate इंद्रजीत / INDRAJIT, Indra elephant icon hangs beside him. (b) at 01.08 cut to the altar flame, SAME framing as shot 1, cold, leaning, whisper line, hold. | static portrait with a push, then locked | plate: इंद्रजीत / INDRAJIT | drone swell; far drum at 01.08; whisper room | opens: answer is a fire (01.08) | NITE | Y |
| S07 | 02.00a to 02.04 @0:41 | 11.6 | wonder | L1,L3,L6 | W | sab g3 n1 | Lanka hall by torch light (dim, black stone, smoke). Indra (kind indra, MOOD fear, Rope round the hands) centre. Pan right reveals indy, smirk, bow (02.00b). Cut-in: small indy shouting with Lightning and Rings, plate मेघनाद. | pan right, then punch-in at 02.02 | plate: मेघनाद / MEGHANADA | chains, thunder hit at 02.02 | - | LANKA,TORCH,NITE | F |
| S08 | 02.07 to 02.08 @0:53 | 7.5 | awe | L3,L5 | S | void g6 n1 | Sky snaps to black (cut to black 0.4 s). ArrowRain falls out of the dark as silhouettes. indy fades out of the frame (vanishes). Cut-in: Indra slumps in the ropes. | hard cut, hold | none | sky crack, arrow hiss, rope creak | - | - | Y |
| S09 | 02.09 to 02.12 @1:00 | 7.3 | wonder | L6,L1 | M | void g2 n0 | brahma (MOOD calm, pose open) over kneeling indy (pose namaste, MOOD joy), gold glow, plate on the punch 02.11 (Burst). Then ropes fall off Indra, a hanging question icon. | push in, then locked | plate: इंद्रजीत / INDRAJIT (02.11) | bell, soft choir swell, rope drop | opens: price (02.12) | - | Y |
| S10 | 03.01 to 03.03 @1:08 | 9.1 | unease/wonder | L3,L1 | W | void g4 n1 | Brahma refuses (pose guard, head shake) over indy (pose plead). Then a fire chariot rises out of the altar flame (Chariot fire=1 plus AltarClose). | push, then crane up | none | boon chime; fire whoosh | closes: price (03.06) | NITE | F |
| S11 | 03.06 to 03.07 @1:17 | 6.3 | unease | L1,L5 | I | grv g4 n1 | Brahma raised finger (pose point), then the altar flame close, same framing as shot 1: the ghee pour stops half way and the flame sinks to half height. PLANT of the refrain. | locked close, a slow push | none | whisper drone; one drip; tick | opens: boon catch | LADLE,NITE | F |
| S12 | 03.08 to 03.08a @1:23 | 8.8 | unease | L2,L4 | C | void g4 n1 | (a) indy laughs, close, eyes closed, MOOD joy. (b) the laugh stops, MOOD worry, he turns to the camera, eyes open, a hand drifts to his chest (hides something). | close, then slow push on (b) | none | laugh cut dead; room tone drops; breath | MIRROR 2 (03.08a) | GAZE | F |
| S13 | 03.10 to 03.12 @1:32 | 9.1 | unease | L1,L6 | I | grv g4 n2 | (a) altar flame, whisper line, same framing as shot 1. (b) 03.11 Brahma raised hand, 1 s flash (Burst). (c) 03.12 a dark SILHOUETTE stands behind a pillar at the edge, listening; flame leans. | locked, then a hard flash, then slow drift | none | bell for तथास्तु; low sting; far drum | opens: what if someone learns | NITE | F |
| S14 | 04.01 to 04.03 @1:41 | 8.1 | shock | L1,L3 | W | akh g6 n2 | Night battlefield, wide. Torches, dust. Two armies as black silhouettes, monkeys with tails and demons with crowns, spears and banners, so friend and foe look the same. | slow drift | none | distant screams; irregular drums | - | SILARMY,TORCH,NITE | F |
| S15 | 04.04 to 04.07 @1:49 | 9.2 | shock | L3,L5 | M | akh g6 n2 | A monkey silhouette leaps at indy in the chariot (Chariot). He steps off and fades, the chariot is empty. Hold on the empty chariot. | whip pan, then hold | none | clang, whoosh; 0.5 s silence at 04.06; low sting at 04.07 | - | TORCH,NITE | F |
| S16 | 04.08 @1:58 | 5.5 | rage | L3 | C | akh g6 n2 | ROAR: hard cut. Close on the eyes (brow 1.8), then the mouth, MOOD shout, 3-frame flash, shake 5, Rings, warm red rim. | hard cut, shake 5 | none | roar hit, taiko, reverb tail | closes: boast | NITE | Y |
| S17 | 04.09 to 04.12 @2:04 | 12.0 | shock | L3,L5,L1 | W | akh g6 n3 | (a) a net of arrows spreads over the black sky. (b) the arrows become snakes (SnakeNet), slow push, held. (c) the two brothers as small silhouettes, pinned. (d) 04.12: cut to black 0.5 s, then ram falls. | wide, push at one third speed, black cut | none | snake hiss swarm; heartbeat; silence in the black; thud at 04.12 | - | NITE | F |
| S18 | 04.13 to 04.14 @2:16 | 7.1 | grief | L2,L1 | C | akh g6 n2 | laks close, MOOD sad, eyes half open, one tear (Tear). Pull back to a small figure beside fallen ram. At 04.14 tilt up: a shadow crosses the moon. | pull back, then tilt up | none | wind rises; one low string | opens: something from above | NITE | F |
| S19 | 05.01 to 05.02 @2:23 | 8.5 | hope | L2,L1 | W | akh g1 n0 | The grade jumps from g6 to pale g1 (reason: Garuda brings light). The two brothers lie, monkey silhouettes weep. ONE FEATHER spirals down (HangIcon feather, Particles). PLANT S2. Tilt up as the storm rises. | pull back, tilt up | none | weeping hum; wind gust; feather chime | - | NITE | F |
| S20 | 05.03 to 05.05 @2:31 | 8.3 | hope/wonder | L5,L2 | S | void g1 n0 | Dark bird silhouette dives against the storm; hard cut on 05.03 to gold Garuda (Garuda prop), flash. Snakes flee (SnakeNet reversed). Cut-in: Garuda touches ram, golden bloom, eyes open slowly. | low angle, then push | none | wing thunder; snakes hiss away; soft choir on the touch | closes: from above (05.03) | - | F |
| S21 | 05.07 to 05.10 @2:39 | 11.7 | hope/dread | L1 | M | akh g1 n0 | Garuda over the brothers (head turned to the camera) says the warning. The feather rests low centre between them (plant S2 framing). At 05.10 Garuda is gone, the feather falls, grade slides g1 to g3. | locked, then a slow push on the feather | none | low voice register; feather chime; drone returns | opens: someone will pay (05.10) | - | F |
| S22 | 06.01 to 06.02b @2:51 | 9.1 | devotion | L2 | W | sab g5 n2 | Lanka court, dim: black stone arches, braziers, smoke. ravan slumped on the throne, MOOD sad, eyes half closed. A row of empty small seats (the dead sons), one lying bow on each. | push at one third speed, hold | none | low drone; brazier crackle; far funeral drum | - | LANKA,TORCH,NITE | F |
| S23 | 06.03 to 06.04 @3:00 | 6.3 | devotion | L3,L2 | M | sab g5 n2 | indy walks in from a dark doorway and stops, pose namaste, MOOD calm, brow 1.7, eyes open. ravan is low foreground, back to the camera, soft. | orbit 15 degrees plus push (not a static two-shot) | none | footsteps on stone; one brazier pop | - | LANKA,NITE | Y |
| S24 | 06.05 to 06.05a @3:07 | 7.7 | resolve/mirror | L3,L4,L2 | C | sab g5 n2 | (a) ROAR hard cut: eyes then mouth, fists, red rim, Rings, flash, shake 4. (b) 0.8 s reaction: ravan lifts his eyes. (c) MIRROR 3: indy turns to the camera, eyes open, brow softer, the hall dims behind him. | hard cut, shake, then slow push | none | roar hit; then silence for the question; heartbeat | MIRROR 3; opens: you will see them fallen | GAZE,LANKA,NITE | F |
| S25 | 06.06 to 06.08 @3:14 | 11.0 | devotion | L3,L1 | I | akh g5 n1 | (a) ravan hand on the bowed head (blessing) close. (b) altar built on the field, weapons laid round the fire (LyingBow, arrows). (c) AltarClose full and golden, calm, the REFRAIN framing. No goat drawn. | close, wide, locked close | none | low chant hum; ladle pour; flame whoosh | refrain | LADLE,NITE | F |
| S26 | 06.09 to 06.11 @3:25 | 8.9 | wonder/dread | L3,L1 | W | void g5 n2 | indy raises the glowing weapon (pose up). Sun, moon and stars (icons) tremble. Then a silhouette rises into the black sky and is gone. Hold on empty dark. | crane up, hold | none | rising pad; thunder; sudden silence at the vanish | closes: vanish (07.01) | NITE | F |
| S27 | 07.01 to 07.06 @3:34 | 6.9 | dread | L3,L5 | S | akh g6 n3 | Arrows pour from the black sky (ArrowRain) onto monkey silhouettes. A tall Hanuman silhouette (tail, mace) falls. Slow motion: the two brothers slump, eyes closing. No effects. | slow push | none | arrow hiss, thuds, then silence; wind D1 | - | SILARMY,NITE | F |
| S28 | 07.07 to 07.09 @3:41 | 10.1 | dread | L3,L5,L1 | M | akh g6 n3 | (a) low angle: indy in the chariot as a dark shape above, hold. (b) hanging scroll icon, big number plate. (c) wide: Fallen to the horizon, pull back, silence. | low angle, then pull back | plate: ६७ करोड़ / 67 CRORE | roar hit; number ticks; dread drone | - | BIGNUM,NITE | F |
| S29 | 07.10 to 07.12 @3:51 | 10.6 | grief/hope | L2 | C | akh g6 n2 | (a) hanu and vib walk through the fallen with torches (medium, drift). (b) jamb old face close, eyes half open, weak. (c) 07.12: Hanuman still hand, torch light creeps to it, one finger moves. | drift, close, insert | none | footsteps; torch crackle; heartbeat | - | TORCH,NITE | F |
| S30 | 07.12a to 07.13 @4:02 | 7.2 | warmth | L4,L2,L3 | M | akh g4 n1 | Quiet mirror (not counted): jamb turns to the camera, eyes open, one small lit lamp on the ground beside him, sleeping monkeys softly lit behind. Then Hanuman silhouette flies north. | locked, then whip up | none | lamp hum; flight whoosh | quiet mirror (07.12a) | GAZE | F |
| S31 | 07.14 to 07.16 @4:09 | 10.6 | wonder/dread | L3,L2,L5 | W | akh g4 n1 | Hanuman tears the whole peak out (PEAK, shake 3) and flies over the camera. Cut-in: ram eyes open (1.5 s). End: a far rim-lit chariot silhouette, hold. | crane up, hold | none | rock groan; soft chime on waking; low sting | closes: one more trick (08.01) | PEAK,NITE | N |
| S32 | 08.01 to 08.04 @4:19 | 10.1 | horror | L3,L2 | M | akh g6 n3 | The chariot enters from the dark. sita (thin, grey cloth, MOOD sad, eyes open) stands in it, with a faint teal edge flicker (the maya TELL, plant for the reveal). Cut-in: hanu recognises her, wide eyes, tear. | slow push, then a cut-in | none | wheel creak; torch pops; drone | - | SITAFLICK,TORCH,NITE | F |
| S33 | 08.05 to 08.06 @4:30 | 5.7 | horror | L3,L2 | S | akh g6 n3 | Backlit by torch: Indrajit hand grips Sita braid (silhouette, nothing graphic). Then sita close crying Rama Rama, eyes open, tear, mouth open. | locked, then close | none | Sita cry with reverb; torch gust; no music | - | TORCH,NITE | F |
| S34 | 08.07 to 08.08 @4:35 | 4.4 | horror | L3,L2 | B | void g6 n3 | Raised sword silhouette, one glint arc (Glint), then cut to BLACK 1.2 s (no blow shown). Insert: Sita hand and braid on the ground, still, hush. | held frame, black cut | none | sword whoosh; TOTAL silence 1.2 s; soft low note | - | - | Y |
| S35 | 08.09 to 08.10 @4:40 | 7.6 | rage/cold | L3,L5 | C | akh g6 n3 | hanu close, low light, ROAR (hard cut, shake, brow 1.8, tail at the edge) = plant S5. Then wide: indy laughs small in the chariot at left, monkey silhouettes flee right. | hard cut, then pan | none | roar; laugh echo; running feet | plants Hanuman warning | TORCH,NITE | F |
| S36 | 08.11 to 08.13 @4:47 | 6.3 | horror/shock | L5,L1 | I | akh g6 n3 | SAG-POINT SHOT (section 7): Hanuman kneels by the fallen figure, frozen, 2 s black-and-silence, then colours drain, the figure shimmers teal and becomes a paper-cut that tears into strips and blows away. Hanuman looks at the camera, wide eyes. A Garuda feather falls where she lay (08.13). | 1/3-speed push, black cut, then locked | none (the picture does it) | dread drone; 2 s silence; paper rustle; one chime on the feather | OPENS SAG loop; pays Garuda warning (08.13) | PAPERCUT,DRAIN,SITAFLICK,GAZE | N |
| S37 | 08.13b to 08.14 @4:54 | 8.6 | mystery | L1 | W | grv g6 n3 | Empty field wide. Chariot tracks lead into a dark grove, a tiny flame glow deep inside. Question icon. Pull back. Then Hanuman silhouette runs away from the camera toward the camp. | pull back, then follow | none | wind; far drum; running steps | opens: why the lie / news must reach Rama | NITE | F |
| S38 | 09.01 to 09.03 @5:02 | 10.6 | grief | L2,L5 | M | riv g5 n1 | hanu kneels (pose plead, MOOD sad, tear), ram small at the frame edge by the sea camp. Cut-in on his face. Then ram falls like a cut tree, slow, pull back to a small figure. | push, then pull back | none | waves; one low note; silence at the fall | pays: news (09.02) | NITE | F |
| S39 | 09.03b to 09.06 @5:13 | 11.3 | grief/rage | L5,L2,L6 | C | riv g5 n1 | (a) ram open hand on the sand, faded snake silhouettes dissolve. (b) laks catches him (pose hug). (c) laks close, fists, brow 1.8, eyes wet: plant S7 framing, face left, fists low. | insert, medium, close | none | heartbeat; a voice break; wind | plants: dharma nowhere (09.06) | NITE | F |
| S40 | 09.07 to 09.09 @5:24 | 6.0 | resolve | L3 | I | riv g5 n1 | A lone flame on Lakshman open palm (plant S4: palm centre, frame low). The fingers close around it. | push, then low-angle rise | none | flame whisper; rising low drone | plants Lakshman vow | LONEFLAME,NITE | F |
| S41 | 09.09a to 10.01 @5:30 | 10.6 | resolve/mirror | L4,L2,L5 | M | void g3 n0 | MIRROR 4: laks steps to a doorway frame (DOOR), turns to the camera, eyes open, bow half raised. Behind him in the doorway a torch silhouette (Vibhishan) raises a hand: wait (pose point). Light warms. | locked, a slow push | none | heartbeat; a footstep; voice | MIRROR 4; opens Vibhishana arrives | GAZE,DOOR | F |
| S42 | 10.02 to 10.03 @5:41 | 8.6 | relief | L5,L2,L1 | C | riv g3 n0 | (a) ram eyes open, relief, tear, warm light floods. (b) paper strips from the sag shot drift into the altar flame, REFRAIN framing: the lie fed the fire. | close, then locked insert | none | exhale; first soft strings; paper burn crackle | pays SAG loop (10.03) | PAPERCUT | F |
| S43 | 10.04 to 10.05b @5:49 | 9.3 | tension | L1,L3 | W | grv g4 n2 | Nikumbhila grove: the banyan back centre (plant S6), one altar spot far with a small flame. Slow push. Then a scroll icon with a plate on 10.05b. | slow push | plate: वाल्मीकि / VALMIKI (10.05b) | far drum; chant hum; scroll rustle | pays boon catch (10.04) | NITE | F |
| S44 | 10.06 to 10.07 @5:59 | 7.4 | tension | L1,L3 | I | grv g4 n2 | REFRAIN framing: the flame shrinks as the ladle drips. Cut-in: laks hand fits an arrow (pose draw). | locked, then a cut-in | none | drip ticks; heartbeat | refrain | LADLE,NITE | F |
| S45 | 10.08a to 10.08b @6:06 | 7.8 | sorrow | L2 | S | sab g5 n2 | (a) vib close, sad, tear, a ghost silhouette of Ravan fades behind him. (b) silhouette: vib walks out through the Lanka gate (Gate), Ravan hand dark in the doorway. | close, then wide silhouette | none | low string; gate creak | - | LANKA,NITE | F |
| S46 | 10.08c to 10.09a @6:14 | 10.5 | mirror/clock | L4,L2,L1 | M | void g3 n0 | MIRROR 5: vib stands in a doorway (DOOR), left side a warm lamp and an empty chair, he faces the camera, eyes open, pose open. The picture pushes through the doorway to the viewer. Cut-in: altar flame low, tick. | push through the doorway | none | room tone; door creak; tick | MIRROR 5; opens: can he get there | GAZE,DOOR | F |
| S47 | 11.01 to 11.03 @6:24 | 8.1 | pride | L3,L2 | W | riv g2 n0 | Army silhouettes assemble in warm light: tall figures with banners and spears (SILARMY). Then laks touches ram feet and circles him (pose namaste). | low, slow push, then orbit | none | conch and war drum; strings | - | SILARMY | F |
| S48 | 11.04 to 11.05 @6:32 | 8.5 | pride/rage | L3,L2 | C | riv g2 n0 | laks close, fist raised, brow 1.8, ROAR (hard cut, shake 4). Swans cross behind (plant S4 payoff later). hanu crouches and lifts him onto his back. | hard cut, then medium | none | roar; drum; conch | plants arrows like swans | - | F |
| S49 | 11.06 to 11.07 @6:41 | 10.4 | pride/tension | L3,L1 | S | akh g4 n2 | A wall of demon silhouettes (crowns, spears, banners) across the frame, a fire glowing far behind. vib points (pose point): break it. Then the charge, hard cut. | slow push, then a hard cut | none | horns; marching | opens: wall then fire | SILARMY,NITE | F |
| S50 | 11.08b to 11.09 @6:51 | 7.6 | clock | L1 | W | grv g4 n2 | (a) the altar flame inset shrinks on every blow. (b) pull back: a far glow in the grove, seen through the trunks. | inset, then pull back | none | ticks synced to the blows; clash | opens: a fire still burning | NITE | F |
| S51 | 12.01 to 12.02 @6:59 | 6.2 | guilt | L3,L1 | I | grv g5 n1 | FRAME-0 PAYOFF: a hand holds the ladle mid-pour at the altar, the far drum, the flame leaning. The hand freezes. SAME camera as shot 1. | locked, 3% creep push | none | the same far drum hit as shot 1; silence; crackle | pays frame 0; pays: a fire burning | LADLE | F |
| S52 | 12.03 to 12.04b @7:05 | 9.6 | guilt | L3,L2 | W | grv g5 n1 | SPLIT frame: the altar flame left, soldier silhouettes falling right. Push to the centre. Then indy over his shoulder looking back at the flame, eyes wet (same as the 0:05 face). | slow push | none | soldiers far; flame; heartbeat | - | SPLIT,BACKVIEW | F |
| S53 | 12.05 to 12.06 @7:15 | 5.3 | guilt | L3,L1 | C | grv g5 n1 | PUNCH: low angle on the face as he stands up (hard cut). The ladle drops (as in frame 0). Insert: the flame leaning, ladle on the ground, REFRAIN framing. | hard cut, then locked | none | ladle clink; flame sputter | pays: answer is a fire (12.06) | LADLE | F |
| S54 | 12.06a to 12.07 @7:20 | 8.9 | guilt | L4,L2,L6 | M | grv g5 n1 | MIRROR 6: indy stands, turns to the camera, eyes open, the half-done altar behind him. Then the face split: lit by the flame on the left, dark on the right. | locked, then a slow push | none | heartbeat; silence | MIRROR 6; opens: weakness or heart | GAZE | F |
| S55 | 12.08 to 12.09 @7:29 | 7.4 | guilt/tension | L3 | W | akh g5 n2 | Two chariots: the fire chariot cold and dark at the back (Chariot fire=0), indy climbs the plain yoked chariot. Then vib stands in his path, silhouette. | wide, then a cut-in | none | wheel; horse | - | NITE | F |
| S56 | 12.10 to 12.11 @7:36 | 9.4 | rage/sorrow | L2,L3 | M | akh g6 n2 | indy points (pose point, brow 1.8): my father brother with the enemy. Reaction: vib close, sad, tear: I left my brother. Over-shoulder, alternating. | over-shoulder cuts | none | argument low; torch | - | TORCH,BACKVIEW | Y |
| S57 | 12.12 to 12.12a @7:46 | 10.4 | sorrow | L2,L4 | I | void g6 n2 | (a) Lanka gate / skyline icon sinks into dark water (Gate, light dropping). (b) MIRROR 7: vib faces the camera, eyes open, palms open (pose open); indy back turned behind him. | locked, then a slow push | none | water; low gong | MIRROR 7 | GAZE | F |
| S58 | 12.13 to 12.14 @7:56 | 6.1 | dread | L3,L1,L5 | S | grv g6 n3 | (a) indy close, snarl, quick. (b) the banyan silhouette (same framing as 10.04), held static, slow push. Hold at the end. | quick cut, then a 1/3-speed push | none | sting; wind drone; 1 s silence | opens: banyan (12.14) | NITE | F |
| S59 | 13.01 to 13.02 @8:02 | 8.7 | fury | L3 | M | akh g4 n2 | ROAR close, eyes then mouth, then medium indy smirking and pointing. Hard cut, shake, red rim. | hard cut, shake 5 | none | roar; taiko | - | NITE | F |
| S60 | 13.03 to 13.04 @8:11 | 5.5 | fury | L3,L6 | C | akh g4 n1 | laks close, calm, brow 1.2, eyes steady (his answer). No effects. | slow push | none | silence under the voice | - | - | Y |
| S61 | 13.05 to 13.06 @8:16 | 8.3 | fury | L3 | M | akh g4 n2 | A fading unseen ghost silhouette (callback to shot 16), then a face-off at low angle: both puppets, armies as silhouettes behind. | low angle, orbit | none | tension drone | - | SILARMY | F |
| S62 | 13.07 to 13.09 @8:25 | 9.4 | fury | L3,L5 | W | akh g4 n2 | A storm of arrows, wide (ArrowRain heavy), a big number plate. Cut-in: laks chest armour cracks, glint, shake. | wide, shake 4 | plate: १००० (13.08) | arrow storm; crack | - | BIGNUM,NITE | F |
| S63 | 13.10 to 13.12 @8:34 | 10.6 | dread/chaos | L1,L3 | S | akh g6 n3 | Everything frozen: a torch flame stands straight and still, then dies. Then silhouettes: horses fall, monkeys with tails smash the chariot. | hold, then a hard cut | none | wind dies to silence; then crash | - | SILARMY,NITE | F |
| S64 | 13.12a to 13.13 @8:45 | 7.7 | dread | L5,L1 | I | akh g6 n3 | (a) lone indy on foot in smoke, pull back. (b) the arrow with the Indra elephant icon, nocked, close, held 2.5 s. | pull back, then a close hold | none | drone; no music | opens: will it land | NITE | F |
| S65 | 13.14 to 13.15 @8:52 | 8.0 | resolve | L6 | C | akh g4 n1 | laks close, SAME framing as shot 39 (plant S7), brow now calm, eyes steady, the light turns gold. | slow push | none | low strings enter softly (first music) | pays: dharma nowhere (13.15) | - | F |
| S66 | 13.16 to 13.18 @9:00 | 8.5 | trust | L6,L3 | W | void g4 n1 | Crane up: laks small under an open sky. Cut-in: the lone flame on his palm (same framing as shot 40). Then medium side view, draw pose. | crane up, insert, medium | none | hush; strings hold | - | LONEFLAME | F |
| S67 | 13.19 to 13.20 @9:09 | 9.3 | triumph/grief | L3,L6 | C | akh g4 n1 | Close on the eye and the string; release, flash; swans carry the arrow (Swans) = payoff S4. Cut to black 3 s: a single kundal glint falls and lands. Silence. | close, flash, black | none | bowstring; swans; then 3 s silence | pays: will it land (13.20) | - | F |
| S68 | 14.01 to 14.02 @9:18 | 8.0 | grief | L6 | S | grv g6 n2 | The banyan silhouette, same framing as shot 58, an empty path. Cut: hanu close, low light, a quiet nod, tail at the edge (payoff S5 framing as shot 35). | locked, then close | none | wind; low strings | pays banyan; pays Hanuman warning | - | F |
| S69 | 14.04 to 14.05 @9:26 | 7.7 | grief | L2 | M | riv g6 n1 | ram hugs laks (pose hug). Cut: the Lanka court, ravan faints and falls from the throne. | medium, then a cut | none | strings; thud | - | LANKA | F |
| S70 | 14.06 to 14.09 @9:34 | 11.9 | grief | L6,L2 | I | sab g6 n3 | Two lying bows (plant S3 icon), a third small broken bow lands beside them (LyingBow, BOWBROKE), push. Cut: ravan close, wakes, eyes wet. | push, then close | none | breath; brazier | pays: you will see them fallen (14.07) | LANKA,BOWBROKE | F |
| S71 | 14.10 to 14.11 @9:46 | 8.8 | grief | L2,L6 | W | sab g6 n3 | Pull back: ravan tiny and alone in the vast dark hall. Dissolve to the Nikumbhila altar, same framing: unfinished. | pull back, dissolve | none | low drone; echo | - | LANKA,NITE | F |
| S72 | 14.12 to 14.13 @9:54 | 11.4 | grief | L6,L2 | I | grv g6 n2 | The altar flame rises a little (what if), then leans out. Indrajit long shadow across the ground toward the soldier silhouettes. | locked, then a slow drift | none | single chime; far drum | pays: weakness or heart (14.13) | NITE | F |
| S73 | 14.13a to 14.13b @10:06 | 6.5 | mirror | L4,L2 | W | home g6 n2 | The grove altar dissolves to a family dining table: ONE lamp (same flame, same screen position as the altar), plates, an elder silhouette at the head speaking, the others looking down. Then a young diner in plain home clothes, eyes down. | wide, then a close | none | dishes; room tone; silence on 14.13b | MIRROR 8 (a) | TABLE,HOMEDRESS,GAZE | N |
| S74 | 14.13c @10:12 | 8.0 | mirror | L4,L6 | C | home g6 n2 | The young diner lifts their eyes and looks at the camera, eyes open; the lamp beside, one empty chair. Slow push to the lamp. Whisper line. | slow push, 8 s | none | room tone and a faint lamp hum; music thin | MIRROR 8 (b) | TABLE,HOMEDRESS,GAZE | N |
| S75 | 14.14 to 14.16 @10:20 | 12.0 | grief/tease | L6,L1 | I | grv g6 n2 | The table lamp dissolves to the altar flame, same framing as frame 0 (ladle on the ground, no hand). The flame leans with the far drum and dies slowly. BLACK 3 s. Then vib close, looking back toward Lanka (14.15), plate on 14.16. | locked, black, then close | plate: अगली कहानी / NEXT STORY (14.16) | far drum; 3 s silence; one string sting | pays frame 0 (end image rhymes) | LADLE,NITE | F |

## 5. Motif table (every payoff repeats its plant's framing exactly)
| Motif | Framing (one picture) | Plant | Payoffs |
|---|---|---|---|
| **Altar flame refrain "आहुति पूरी होने तक"** | AltarClose, locked, centre, flame at 40 percent of the frame height, the same camera every time | S01 (frame 0), S11 (half height) | S13, S25, S44, S53, S72, S75 (3 s cold last image) |
| Frame 0: ladle mid-pour, far drum, flame leaning | the exact S01 camera | S01 | S51 (he freezes), S53 (ladle drops), S75 (no hand: the end image) |
| Boon catch (half-done offering = death) | the pour stops half way, flame at half height | S11 | S44, S51, S53, S75 |
| Garuda feather (the warning) | one feather low centre between the brothers | S19, S21 | S36 (a feather lands where the false Sita lay) |
| Hanuman's "you will not live long" | hanu close, low light, tail at the frame edge | S35 | S68 (same framing, quiet nod) |
| Banyan (the tree he never reaches) | banyan back centre, paper-cut, dark | S43 | S58, S68 |
| "Dharma nowhere" | laks close, face left, fists low | S39 | S65 (same framing, calm, gold light) |
| Lakshman's lone flame | flame on an open palm, centre, frame low | S40 | S66 (palm, same framing) |
| Swans like arrows | swans cross behind a fist | S48 | S67 (swans carry the arrow) |
| Lying bows (the dead sons, "you will see them fallen") | bows lying on the ground in a row | S22 | S70 (a third small broken bow lands) |
| Kundal glint | one high glint on dark ground | S05 | S67 (it falls in black) |
| The unseen ghost silhouette | translucent dark shape beside a torch | S15, S16 | S61 |
| The false Sita's paper strips | strips of cream paper drifting | S36 | S42 (they fall into the altar flame: the lie fed the fire) |
| Table lamp = altar flame | same screen position, same size | S73 | S75 (dissolves back to the altar) |

## 6. Mirror shots (viewer-directed: he looks at us, or the picture becomes a doorway or a dining table)
| # | Shot | Line | What the viewer sees |
|---|---|---|---|
| M1 | S03 | 01.00e (0:11) | indy turns and looks into the lens, eyes open; the flame lit at the edge |
| M2 | S12 | 03.08a | the laugh stops, he turns to the lens, a hand on his chest hiding the weakness (the "you also hide one" line) |
| M3 | S24 | 06.05a | after the roar he turns to the lens and the hall dims behind him |
| M4 | S41 | 09.09a | laks stands in a DOORWAY and turns to the lens; Vibhishan appears in the door behind him |
| M5 | S46 | 10.08c | vib in a doorway: warm lamp and an empty chair on one side; the camera pushes through the door toward the viewer |
| M6 | S54 | 12.06a | indy turns to the lens, half-done altar behind him |
| M7 | S57 | 12.12a | vib faces the lens, palms open, indy's back turned behind |
| M8 | S73 and S74 | 14.13a to 14.13c | THE DINING TABLE: the altar dissolves to a family table, one lamp at the same screen position as the altar flame (S01), an elder speaks, everyone looks down; a young diner lifts their eyes to the lens; one empty chair |
Quiet mirror (not counted): S30 (jamb looks to camera beside a small lamp). Rule kept: the mirror face has its eyes OPEN, never closed, and every mirror follows the beat that proves it (draft-v3 section 9).

## 7. The sag-point shot (S36, lines 08.11 to 08.13, 4:48 to 4:54)
This is the biggest visual surprise and everything around it is planned for it. The film so far shows the false Sita as a real woman (with only a faint teal edge flicker at S32 as the plant). The reveal is a picture, not an overlay.
1. **08.11 "Hanuman did not know" (dread, 1.9 s):** held frame. hanu kneels beside the fallen figure on the dark field, frozen, no effects, push at one third speed. Monkeys have fled; torches have gone. Grade g6, NITE 3.
2. **Breath (2.0 s of silence in the voice track):** cut to BLACK for 0.8 s, then the same frame returns, brighter by one step. The drone stops. This is the 2 s breath of the script.
3. **08.12 "वह सीता असली नहीं थी। एक माया थी।":** over 1.2 s all colour drains from the whole frame (saturation 100 percent to 0, grade g6 slides to a pale g0 grey-white). The figure does the opposite: it keeps ONE colour, a teal rim, and shimmers like heat. Then it flattens into a cream paper-cut shape with fold lines (the PAPERCUT asset), the fold lines tear, and 12 strips peel off and blow away like ash or petals, to the right. The ground under her is empty. hanu turns his head and looks into the camera, eyes wide open (wonder, not fear).
4. **Snap:** a 3-frame flash and the colour returns, but one grade colder than before (g6 with a teal tint). Sound: paper rustle, one chime.
5. **08.13 "Garuda had said it: trickery":** a single Garuda feather (the plant from S19 and S21, same framing) lands where she lay. Hold. Then S37 asks "then why the lie, and where is he?" with the empty field.
Honest: the viewer was shown a woman; the plant at S32 (teal flicker, always at the edge) makes it fair, so it is a reveal, not a cheat.
**Dependency:** line 08.12 is not in `timeline.json`. If it is added (about 3 s), this shot grows from 6.2 s to about 9.4 s and everything after shifts by that much (see open question 1). Fallback if it stays unvoiced: run steps 3 to 5 inside the 2.0 s gap and the 2.3 s of 08.13, with the strips tearing during 08.13.

## 8. Interrupt check (every 40 s window)
Cut times come from the shot starts above.
| Window | Shots starting | Interrupt in the window | OK |
|---|---|---|---|
| 0 to 40 s | S01, S02, S03, S04, S05, S06 | text overlay at 0.3 s, ladle drop, face over shoulder, look into the lens, hard cut to the field, glint insert | yes (6 cuts) |
| 40 to 80 s | S07, S08, S09, S10, S11 | pan reveal of Indrajit, thunder and plate, black snap, plate on the punch, rope drop | yes (5 cuts) |
| 80 to 120 s | S12, S13, S14, S15, S16 | refrain flame, laugh that turns to a look into the lens, Brahma flash, a watcher in the dark | yes (5 cuts) |
| 120 to 160 s | S17, S18, S19, S20, S21 | night battle, vanishing, roar hard cut (shake and flash), net of arrows | yes (5 cuts) |
| 160 to 200 s | S22, S23, S24, S25 | snakes then black cut, Rama falls, grade jump g6 to g1 with a feather, Garuda flash and gold | yes (4 cuts) |
| 200 to 240 s | S26, S27, S28, S29 | Lanka hall (a new world), roar plus look into the lens, weapon rises, silhouette lost in the sky | yes (4 cuts) |
| 240 to 280 s | S30, S31, S32, S33, S34 | arrow rain silhouettes, number plate, torch walk, a lamp beside Jambavan | yes (5 cuts) |
| 280 to 320 s | S35, S36, S37, S38, S39 | peak torn out (shake), teal-flicker Sita, black cut on the sword, Hanuman roar | yes (5 cuts) |
| 320 to 360 s | S40, S41, S42, S43, S44 | SAG drain and paper-cut (S36), empty field, Rama falls | yes (5 cuts) |
| 360 to 400 s | S45, S46, S47, S48 | lone flame, doorway look into the lens, relief light floods, paper strips into the flame | yes (4 cuts) |
| 400 to 440 s | S49, S50, S51, S52, S53 | scroll plate, doorway again, army silhouettes, roar, swans | yes (5 cuts) |
| 440 to 480 s | S54, S55, S56, S57, S58 | wall of demons, the flame inset shrinking, the frame-0 ladle freezes, split screen | yes (5 cuts) |
| 480 to 520 s | S59, S60, S61, S62, S63 | low-angle stand-up, look into the lens, two chariots, over-shoulder argument | yes (5 cuts) |
| 520 to 560 s | S64, S65, S66, S67, S68 | Lanka sinking, banyan hold, roar, face-off, arrow storm with number plate | yes (5 cuts) |
| 560 to 600 s | S69, S70, S71, S72 | frozen flame then crash, arrow hold, gold light and first music, swans, black 3 s with glint | yes (4 cuts) |
| 600 to 640 s | S73, S74, S75 | banyan then Hanuman nod, hug then Ravana faints, bows, table mirror, lamp, black 3 s, tease | yes (3 cuts) |

Other pace checks (script): no neighbour of the same type; no shot over 12.6 s; 29 of 75 are C or I (39 percent, minimum 25); overlay in the first 10 s (0.3 s); S or B shots 11 (6 required in dread chapters: S04, S27, S34, S33, S58, S63, plus black cuts inside S08, S17, S36, S67, S75); longest same-set run 61 s (akh, S27 to S35) and 70 s in the fury chapter (climax, allowed).

## 9. Audio plan (the film has NO music file today; this is a request, not a file)
Music mood: one low drone (D1, wind plus a held string) all through the dread chapters, a hand drum (far, "the drum that makes the flame lean") as the heartbeat of the film, a single solo string line (sarangi or low cello) for grief and devotion, a soft warm pad for relief and pride. No melody in chapters 1 to 4; strings enter softly at 13.14 for the first time; they thin out at the table.
| Ch | Drone / bed | Drum hits | Silences | SFX per beat | Music mood |
|---|---|---|---|---|---|
| 1 | D1 wind, fire crackle | far drum at 1.2 s (S01), at 01.08 (S06) | 1 s at 01.02; whisper room at 01.08 | ladle clink, bow crack (01.03), one high chime (glint) | dread, no melody |
| 2 | chains, thunder | boom at 02.02 | black snap at 02.07 | rope drop, bell for the new name (02.11) | wonder, soft choir swell |
| 3 | whisper drone | one drip, one tick | 0.5 s after 03.07 | boon chime, tathastu bell (03.11), low sting on the watcher | unease, thin |
| 4 | smoke, screams far | irregular war drums | black cut at 04.12 (0.5 s) | clang, whoosh, roar hit (04.08), snake hiss swarm, heartbeat | shock: hits and silence, no tune |
| 5 | wind gust then light | none until Garuda | silence for the feather | wing thunder, snakes hiss away, feather chime | hope: soft choir on the touch |
| 6 | brazier crackle, funeral drum | slow far drum | silence for 06.05a (the question) | footsteps on stone, roar hit, ladle pour, thunder, silence at the vanish | devotion: solo string |
| 7 | D1, arrow hiss, then silence | heartbeat | the whole of 07.09 and the fall | arrow thuds, numbers ticking, torch crackle, lamp hum | dread, then a thin warm line at 07.15 |
| 8 | D1 loud | none | black 1.2 s at 08.08; the 2 s breath at 08.11; the drain | wheel creak, Sita cry (reverb, no music), sword whoosh, roar, paper rustle, one chime | horror: hold, no music under the cry |
| 9 | waves | one low note | silence at Rama's fall | heartbeat, voice break, flame whisper, footstep | grief, solo string |
| 10 | warm pad enters at 10.02 | tick of the dripping ladle | none | exhale, paper burn, scroll rustle, gate creak, door creak | relief to tension, ticking clock |
| 11 | conch, war drum | march | none | conch, horns, ticks synced to blows | pride, brass-free strings |
| 12 | drone returns | the same far drum as S01 | silence at 12.05 (ladle), at 12.14 (1 s) | ladle clink, water, gong, sting | guilt, falling pitch |
| 13 | taiko | roar hits | wind dies at 13.10; 2.5 s hold at 13.13; 3 s black at 13.20 | arrow storm, crack, crash, bowstring, swans | fury, then first soft strings at 13.14 |
| 14 | room tone, brazier | one far drum, one chime | 3 s black at 14.14; silence on 14.13b | breath, dishes, lamp hum, sting at the tease | grief, thin string, no resolve |
Loudness rule: the music sits 14 dB under the voice and ducks a further 6 dB on every hit line; no music at all under the Sita cry and the whisper lines.

## 10. Directional fixes vs v1
| v1 problem | v3 fix (shots) |
|---|---|
| Stiff, static two-shots over 14 s | no shot is a plain two-shot; every shot over 8 s has a cut-in or a second camera move (S06, S17, S25, S29, S39). Dialogue uses over-shoulder cuts (S56, S12) |
| Faces never showed the feeling | close-ups on the key lines: the roar (S16, S24, S35, S48, S59), the tear (S18), Hanuman's recognition (S32), Sita's cry (S33), Rama's relief (S42), Ravana's grief (S70), the mirror faces (8) |
| No reactions after big lines | roar then reaction: S24 (Ravana lifts his eyes), S56 (Vibhishan after Indrajit flares), S36 (Hanuman looks at us after the reveal), S42 (Rama after Vibhishana's words) |
| Army silhouettes looked like cats | SILARMY: fewer and taller, spears, banners, crown shapes for Lanka; tails and mace ONLY on monkeys; never at tiny scale; one or two rows only (S14, S47, S49, S61, S63) |
| Wrong culture's hall for Ravana's court | LANKA hall dress: black stone, arches, braziers, smoke, g5 with NITE 2, ten-crest crown row on ravan; the hall is never daylight and never gold-bright (S07, S22 to S24, S45, S69 to S71). Ayodhya-warm is used only for the camp by the sea (riv, S38 to S42, S47, S48) |
| Culture-correct sets | Nikumbhila = a dark grove with a banyan and one altar (grv); the camp = the sea shore (riv); the fire is a Vedic altar with ghee ladle (no goat shown, no blood, no wound); the dining table is an Indian family table with a lamp (home) |
| Same pose for every speaker | pose follows the line (draw, plead, guard, point, hug, up, namaste, open); each chapter uses a different pose set |
| Body breaking on lean | only the soft rig with the hip piece; the rig sheet must show namaste, plead, draw, up, hug, open before the build (checklist for the editor) |
| Text that repeated the subtitle | overlays only 7: hook pair, 3 name plates, 2 number plates, the scroll plate, the next-story plate; all other meaning lives in the picture |
| No music or sound design | section 9 |

## 11. NEW ENGINE ASSETS (ranked by shots used)
Effort: S under 1 hour, M a half day, L a day or more. "Shots" counts a shot once.
| Rank | Asset | What | Shots | Effort |
|---|---|---|---|---|
| 1 | NITE | grade add-on: green-black smoke tint, torch warmth, vignette, levels 0 to 3 (sets the dark smoky Lanka look) | 46 | S |
| 2 | GAZE | puppet flag `lookAtCamera`: eyes open, pupils centred, body front-on; for the 8 mirrors | 11 | S to M (check the rig) |
| 3 | TORCH | warm flicker spot at the frame edge, 6 Hz | 9 | S |
| 4 | LANKA | hall dress for `sab`: black stone, arches, braziers, smoke plus the ten-crest crown row for ravan | 8 | M |
| 5 | LADLE | hand plus ghee ladle with pour, hold, drop (on AltarClose) | 7 | S |
| 6 | SILARMY | tall army silhouettes: spears, banners, crowns for demons; tails and mace for monkeys; two rows | 6 | M |
| 7 | BACKVIEW | over-the-shoulder 3/4 back pose for indy and vib | 3 | S |
| 8 | BOWBROKE | broken bow variant of LyingBow | 2 | S |
| 9 | BIGNUM | big number plate (Devanagari and English) | 2 | S |
| 10 | SITAFLICK | teal edge flicker on sita (the maya tell) | 2 | S |
| 11 | PAPERCUT | cream paper-cut figure with fold lines, tearing into strips that blow away (also the strips in the altar flame at S42) | 2 | L |
| 12 | LONEFLAME | a small flame on an open palm | 2 | S |
| 13 | DOOR | a home doorway frame with a lamp side and a dark side | 2 | S |
| 14 | TABLE | family dining table: lamp, plates, elder silhouette, empty chair, one lamp | 2 | M to L |
| 15 | HOMEDRESS | plain home clothes for laks or sita kinds (the young diner) | 2 | S |
| 16 | PEAK | a mountain with trees tearing out of the ground (shake) | 1 | M |
| 17 | DRAIN | one grade function: saturation drain with a teal rim colour kept, then snap back (the sag break) | 1 | S |
| 18 | SPLIT | two-panel frame helper | 1 | S |
Build order for the rough pass: NITE, TORCH, GAZE, LADLE first (about 55 shots look right), then LANKA, SILARMY, DRAIN. The sag shot (PAPERCUT, SITAFLICK, DRAIN, GAZE) and the table (TABLE, HOMEDRESS, DOOR) are the two hero builds and should be done before the rest is polished. Placeholders if late: S31 a hill with shake, S36 a plain fade-to-grey with the figure dissolving (cross-dissolve), S73 and S74 a lamp and two silhouettes on the `sab` set.

## 12. Playbook checklist (section 9) result
- [x] First frame works muted, overlay at 0.3 s (S01 to S03)
- [x] Frame 0 equals the thumbnail's world (altar flame, his face looking back)
- [x] Emotion per chapter mapped to camera, grade and puppets (section 3)
- [x] Colour script, motif table, mirror shots (8), sag-point shot (S36)
- [x] No two neighbours of the same type; interrupts every 40 s window
- [x] Faces on key lines; reactions after big lines; silhouettes for dread and armies
- [x] Culture and place correct (Lanka dark and smoky, camp by the sea, Nikumbhila grove)
- [x] Every payoff repeats its plant's framing (section 5)
- [x] Audio plan with drone, hits and silences (section 9)
- [x] End image (S75: the altar flame, no hand, ladle on the ground) rhymes with frame 0 (S01); the table lamp (S73, S74) dissolves into it

## 13. Open questions
1. **Line 08.12 (the SAG RE-HOOK, "वह सीता असली नहीं थी। एक माया थी।") is not in `timeline.json`** (181 lines; 08.12 is missing between 08.11 and 08.13). The voice build dropped it, or merged it. The plan works either way (S36 fallback in section 7) but the scripted re-hook at 4:56 is not voiced. Ask the scripter or voice step to restore it before the build.
2. `timeline.json` has **03.08a** ("तुम भी अपनी एक कमज़ोरी, सबसे छुपाते हो ना?"), which is not in draft-v3's table; I treated it as mirror M2 (a good one).
3. Is there a music track and a sound-effect set? None exists. Section 9 is the brief.
4. Does the soft rig have a front-on, eyes-open, look-at-camera pose? GAZE is rated S to M on that.
5. The tease S75 (14.15 to 14.16) depends on the owner keeping it (draft decision 4).
6. NITE and GRADE: the plan uses the existing `gradeAt` (g0 to g6) and adds NITE on top; if NITE is not added, run the rough pass at g6 or g5 only and mark the film as pre-polish.

## 14. Build lines
One line per shot: `SHOT|first_line_id|set|grade|nite`. Shot S36 first line is 08.11 (it runs through 08.12 if voiced, then 08.13). Sets: grv grove, akh field, sab hall (Lanka dress), riv sea camp, void sky or black, home dining room (new). Grade is the soft grade 0 to 6; the sag drain is done inside S36.
```

S01|01.00a|grv|6|3
S02|01.00c|grv|6|3
S03|01.00e|grv|6|3
S04|01.01|akh|6|3
S05|01.03|akh|6|3
S06|01.05|grv|6|3
S07|02.00a|sab|3|1
S08|02.07|void|6|1
S09|02.09|void|2|0
S10|03.01|void|4|1
S11|03.06|grv|4|1
S12|03.08|void|4|1
S13|03.10|grv|4|2
S14|04.01|akh|6|2
S15|04.04|akh|6|2
S16|04.08|akh|6|2
S17|04.09|akh|6|3
S18|04.13|akh|6|2
S19|05.01|akh|1|0
S20|05.03|void|1|0
S21|05.07|akh|1|0
S22|06.01|sab|5|2
S23|06.03|sab|5|2
S24|06.05|sab|5|2
S25|06.06|akh|5|1
S26|06.09|void|5|2
S27|07.01|akh|6|3
S28|07.07|akh|6|3
S29|07.10|akh|6|2
S30|07.12a|akh|4|1
S31|07.14|akh|4|1
S32|08.01|akh|6|3
S33|08.05|akh|6|3
S34|08.07|void|6|3
S35|08.09|akh|6|3
S36|08.11|akh|6|3
S37|08.13b|grv|6|3
S38|09.01|riv|5|1
S39|09.03b|riv|5|1
S40|09.07|riv|5|1
S41|09.09a|void|3|0
S42|10.02|riv|3|0
S43|10.04|grv|4|2
S44|10.06|grv|4|2
S45|10.08a|sab|5|2
S46|10.08c|void|3|0
S47|11.01|riv|2|0
S48|11.04|riv|2|0
S49|11.06|akh|4|2
S50|11.08b|grv|4|2
S51|12.01|grv|5|1
S52|12.03|grv|5|1
S53|12.05|grv|5|1
S54|12.06a|grv|5|1
S55|12.08|akh|5|2
S56|12.10|akh|6|2
S57|12.12|void|6|2
S58|12.13|grv|6|3
S59|13.01|akh|4|2
S60|13.03|akh|4|1
S61|13.05|akh|4|2
S62|13.07|akh|4|2
S63|13.10|akh|6|3
S64|13.12a|akh|6|3
S65|13.14|akh|4|1
S66|13.16|void|4|1
S67|13.19|akh|4|1
S68|14.01|grv|6|2
S69|14.04|riv|6|1
S70|14.06|sab|6|3
S71|14.10|sab|6|3
S72|14.12|grv|6|2
S73|14.13a|home|6|2
S74|14.13c|home|6|2
S75|14.14|grv|6|2
```
