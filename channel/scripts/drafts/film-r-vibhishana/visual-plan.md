# Visual plan: film-r-vibhishana-g (soft style + effects layer + traditional decor)

Visual Director, 2026-11-15. Film: "Why Vibhishana Left His Brother | विभीषण ने भाई क्यों छोड़ा". Built on the REAL timeline `studio/public/film-r-vibhishana-g/timeline.json` (rebuilt 20:11 today: 690.94 s, 235 lines, Gemini Knox: 10 dramatic lines, 4 chant lines) and `draft.md` (line table with a `see` per line, picture brief section 13). Format = `visual-direction-playbook.md` section 5. Look = SOFT (final) + `soft/Fx.tsx` + `soft/Decor.tsx` + `soft/ShlokaCard.tsx`. Text only: no code, no render, no publishing. I did not change a word of the script.

## 1. Verdict
- **107 shots** cover every voiced line once (start of each shot = a real line start; the generator that wrote the table used the timeline, so no gap and no overlap). Mean 6.5 s. **88 shots are 8 s or less. 19 are calm holds of 8.1 to 11.7 s** (6 chant shots + 13 calm stretches, each with 3 or 4 stages that cut every 2 to 4.9 s, so the picture changes at least every 5 s). Nothing is over 12 s (longest: the first ch07 chant shot, 11.7 s). The 8 s cap and 235 lines make fewer than about 100 shots impossible without long holds, so 107 is the honest number.
- **Type mix** (W wide, M medium, C close, I insert, S silhouette): W 24, M 17, C 22, I 27, S 17. **Close-ups or inserts: 49 of 107 = 46 percent** (limit 25). No two neighbours have the same type (checked by script). Silhouettes in the dread chapters (ch01, 03, 04, 09, 10): 9, plus black cuts at the end of v27 and the start of v86.
- **Chapter looks:** 13 effect mixes (P01 to P13, section 4), changed at every chapter boundary, grade g4 to g6 to g3 to g6 to g2 to g4 (section 4). Every set carries 3 to 7 traditional decor items (section 4).
- **Chants:** 4 chant passages (6 shots) with the shloka card in the TOP band (v01 and v02, v53 and v54, v94, v105). Card words in section 6.
- **Sag-point shot:** v60 and v61, 370.5 to 380.9 s = 53.6 to 55.1 percent of the film (inside 40 to 60). Section 8.
- **Mirror shots: 6** (v09, v17, v24, v34, v71, v104) plus the face that looks at us (v17 stage b). Section 7.
- **Ladder in pictures:** 12 handoffs, each last picture of a chapter is answered by the first picture of the next (section 9).
- **Reuse:** 17 shots reuse a named Indrajit-film shot (S11, S16, S22, S23, S28, S29, S33, S37, S39, S42, S43, S45, S62, S73, S74); **35 shots (Y) are buildable with the engine as it is; 72 (F) need one of 19 tiny new props** (section 13), all built only from rects, circles, paths and existing parts (Door, Lamp/Torch, Flame, Pot, Gate, Arrow, HangIcon, Army, SoftTree). **No new rig feature is needed.**
- **Two things the main chat must know before the build** (sections 2 and 14): (1) the timeline has 3 broken stretches; (2) three engine limits (moods, no seated pose, no back view).

## 2. Timeline check (important)
`gemini_split.json` shows `match 0.876`: 12 percent of the words were not aligned. The rebuilt timeline fixed ch05 and ch08, but **3 stretches are still wrong** (a line of 4 to 9 words given 0.0 to 0.6 s, or a line of 5 words given 6 to 23 s):
| Stretch | Lines | Clock | What is wrong |
|---|---|---|---|
| A | 03.06.2 to 03.07.2 | 134.4 to 139.8 | 03.07.1 shows 6.3 s for 4 words, 03.07.2 shows 0.6 s for 6 words |
| B | 09.04.1 to 09.08.2 | 455.0 to 486.0 | 09.04.2 0.0 s, 09.06.1 0.2 s, 09.07.2 0.3 s, **09.08.2 23.4 s** for 5 words |
| C | 12.01.1 to 12.01.2 | 577.9 to 580.0 | 12.01.2 0.4 s for 5 words |
I re-timed each stretch by word count between its two good ends (the ends match the neighbouring good lines), and planned the shots on that. Shots touching them: v24 (stages c and d), v75 to v79, v93. **Please re-run the split for these three stretches before building.** If the timeline is rebuilt again, only these start times move by a few seconds; the line ids in the table stay valid. Other lines run fast (0.25 to 0.3 s a word, for example 01.00i.1) but that is plausible Knox speed, so I kept them.

## 3. The idea, the object, the brainstorm (method steps A to E)
**A. One persistent object (3 candidates, 1 pick).**
| Candidate | What it carries | Works on mute | Cost | Pick |
|---|---|---|---|---|
| 1. The DIYA | home (lit, unlit, cracked, carried out, placed on the sand, burning on the threshold); it IS the refrain of the film: "silence is a choice" is a lamp left unlit | yes, gold on dark, same colour as the thumbnail | one tiny prop, used in 15 shots | **YES** |
| 2. The sacred thread on his wrist | his loyalty ("my brother") | no, too small | trivial | only as an insert (v14, v31, v80) |
| 3. The five silhouettes in the sky | the question "how did they get there" | yes | cheap | the SECOND image (v02, v03, v11, v33, v35, v37, v58, v101, v106) |
The third image is the four faces (v45, v64, v100). Frame 0 uses the diya (the same lamp gold as the thumbnail); the last picture of the film is the same diya at the same place (end rhyme).

**B. Key lines: 3 concepts each, scored 0 to 2** (S says it, M reads on mute, D different from its neighbours, C moves with a cause, T topic-only, B buildable now; max 12).
| Key line | Concept | S | M | D | C | T | B | Total | Pick |
|---|---|---|---|---|---|---|---|---|---|
| Frame 0 + chant (01.00a) | (1) macro of a lit diya, tilt up to the copper sky, then his face | 2 | 2 | 2 | 2 | 2 | 1 | 11 | **v01, v02** |
| | (2) black screen, a lamp lights (the script's `see`) | 1 | 0 | 1 | 1 | 2 | 2 | 7 | no, frame 0 is black on mute |
| | (3) wide of the five silhouettes under the card | 2 | 2 | 0 | 1 | 2 | 2 | 9 | used later as v03 |
| 04.08.2 he rises into the sky | (1) five silhouettes lift off a carved balcony, shawls streaming | 2 | 2 | 2 | 2 | 2 | 1 | 11 | **v33** |
| | (2) macro of a hand on the mace | 1 | 1 | 1 | 1 | 2 | 2 | 8 | stage in v32 |
| | (3) split: house below, sky above | 2 | 1 | 1 | 1 | 2 | 0 | 7 | no |
| 07.08 "even Ravana" | (1) Rama's calm face, behind him Sugriva stunned | 2 | 2 | 2 | 2 | 2 | 2 | 12 | **v57** |
| | (2) the lamp flame upright (insert) | 1 | 2 | 1 | 1 | 2 | 2 | 9 | stage in v58 |
| | (3) a ten-head shadow beside Rama (symbol) | 2 | 1 | 1 | 1 | 2 | 1 | 8 | no, too early |
| 07.14 to 07.15 sag | (1) crowned head, his shadow is a man leaving a house; then throne beside an empty doorway | 2 | 2 | 2 | 2 | 2 | 1 | 11 | **v61** |
| | (2) split: crown / empty house | 2 | 2 | 1 | 1 | 2 | 1 | 9 | stage idea in v61 |
| | (3) coins falling on the throne | 1 | 1 | 1 | 1 | 2 | 2 | 8 | no, cheap |
| 09.05 "my nature is not a rakshasa's" | (1) close on his eyes with the fire in them | 2 | 2 | 2 | 2 | 2 | 2 | 12 | **v76** |
| | (2) two shadows on a wall, different heights | 2 | 1 | 1 | 1 | 2 | 1 | 8 | no |
| | (3) his hand on a bow pushed down | 1 | 2 | 1 | 2 | 2 | 2 | 10 | v77 (next line) |
| 12.07 last rites | (1) the SAME framing as 01.00h: a man silhouette lights a pyre | 2 | 2 | 2 | 2 | 2 | 2 | 12 | **v97 stage b** |
| | (2) Vibhishana's tear on the logs | 2 | 1 | 1 | 1 | 2 | 2 | 9 | no |
| | (3) a long shot of the whole pyre | 1 | 1 | 1 | 1 | 2 | 2 | 8 | v96 |

**C. Frame 0 and the first 15 s, second by second** (chant plays; no voice; card in the top band; scene scaled 0.76 and anchored at the bottom).
| Second | On screen | Picture vs sound |
|---|---|---|
| 0.0 | copper dusk, a lit diya LARGE low-left, hanging gold lamps, paper clouds, glow | frame 0 = the thumbnail's world (copper, black, lamp gold); works on mute |
| 0.3 | overlay appears lower-left: भेदी या सच का साथी? / TRAITOR, OR TRUTH? (never in the top band) | the question, the other half of the title |
| 0.4 | the flame flares once | bell, drone D1 |
| 0.55 | the shloka card fades into the top band (ref line `VALMIKI RAMAYANA, YUDDHA KANDA 6.18.33`), no gloss | first word glows at 0.9 s |
| 1.0 to 4.0 | macro on the flame, slow breath, embers rise | word 1 to 3 |
| 4.0 to 9.8 | the camera tilts up: copper cloud, hanging lamps; the sky is EMPTY | words 4 to 5 (pada 1) |
| 9.8 | hard cut (the card fades out and in at the verse break, keep it) | pada 2 starts |
| 9.8 to 15.0 | Vibhishana close: calm, eyes open, hands joined, lamp-glow from below on his jaw, shawl in the wind, four small silhouettes behind him | words 6 to 9 |
| 15.0 to 19.7 | push into his joined hands against the copper cloud, the overlay is gone | the chant ends at 18.6 s, silence until 19.7 s |
| 19.7 | v03: pull back, FIVE shadows hang in the sky, the one at the right holds a raised mace | line 01.00b "five shadows hang still" |
The first 15 s hold 3 different pictures (flame, sky, face), an overlay at 0.3 s and one verse card. The first frame is the thumbnail's world; it is NOT black.

**D. Cast, action per line, no pose repeated across neighbours.** Poses used by chapter: ch01 namaste, open; ch02 open, namaste, point (Ravana silhouette); ch03 namaste (bow), point; ch04 point, heart, rest; ch05 point, open, heart; ch06 heart, rest, open; ch07 open, up, namaste, cheer; ch08 hug, heart, draw; ch09 fists (Indrajit), heart, plead; ch10 rest, draw; ch11 rest, namaste; ch12 open, namaste; ch13 namaste, rest. A pose never appears in two neighbouring shots.
| Role | Kind in `SoftPuppet.tsx` | Note |
|---|---|---|
| Vibhishana | `vib` (white cloth, beard, crown) | calm, sad, wonder, eyes open; `gaze` only for the thumbnail face (v02) |
| Rama, Lakshmana, Hanuman, Jambavan, Ravana, Indrajit, Brahma | `ram`, `laks`, `hanu`, `jamb`, `ravan`, `indra`/`indy`, `brahma` | all exist; Indrajit adult = `indra` with kavach (angry brow 1.8 becomes `grit`); Brahma not needed in this film |
| Sugriva, Angada | `hanu` recoloured (`SUG` blue cloth, `ANG` purple cloth, both in `stage/ramcast.ts`) | exist |
| Sharabha, Mainda | `hanu` recoloured, `sc` green `#3a7a4a` (Sharabha) and brown `#8a6a3a` (Mainda), scale 0.95 and 1.05 | NEW recolour, not a new kind. The four vanara faces look alike; they differ by cloth, scale and head tilt only (risk, section 14) |
| The four companions | 2 x `indy` + 2 x `laks`, each with a different cloth (`sc`: maroon, ochre, teal, grey); silhouettes in the sky and in ch08, lit faces (smile) in ch12 and v106 | recolour only |
| Ministers, priests, people, the young diner | `indy` silhouettes (no crown, no weapon); the young diner = `YOUTH` (reuse S74) | silhouettes avoid the "crown on a priest" problem of `vib` and `brahma` |
| Sita (only as a silhouette in the grove, v16) | `sita` with `sil` | |
| Mace | none on `vib` | NEW tiny prop MACE (N1): a rect and a circle, same shape as the one `hanu` carries |

**D2. Cast v2 (owner, 2026-11-16: "visual plan mai new characters use kro"; this table WINS over the table above).** The film uses the new character drafts in `studio/src/soft/cast/` and `studio/src/soft/`, not the old `SoftPuppet.tsx` kinds. All are drafts until the owner says yes. Look rule (owner, same day): inspired by the leather-puppet craft, never a copy of Maya Effects, and better than it: our own crowns and faces, faces that show feeling, tapered limbs with no ring joints, no outline, dot work only on borders. The editor must not build shots until each row is "ready".
| Role | New code (file : name) | State on 2026-11-16 | Still to do |
|---|---|---|---|
| Vibhishana | `cast/Vibhishan.v2.draft.tsx` : `VibhishanFigure` (poses `stand-mala`, `stand-low`; moods `calm`, `grave`, `firm`) | v2 pilot built: front face, white beard, U-tilak, dome crown with lotus petals, green stole. Stills `characters/drafts/vibhishan/v2-sheet.png`, `v2-front.png` | owner yes; then poses the shots need: namaste, bow, point, heart, hug, mace in hand; moods sad, wonder |
| Rama | `cast/Ram.draft.tsx` : `RamFigure` (owner had it updated) | hero pose only; still has ring joints and a side face | Maya-distance pass (no ring joints), sitting and blessing poses, moods |
| Lakshmana | `cast/Lakshman.draft.tsx` : `LakFigure` | partial | same pass; angry and calm faces |
| Hanuman | `Hanuman.tsx` : `Hanuman` | draft, flagged: side head, outline, ring joints | redo to the v2 look rule |
| Sugriva, Angada | `cast/Sugriva.draft.tsx` : `SugFigure`; `cast/Angada.draft.tsx` : `AngFigure` | drafts, front monkey faces, own look | drop the outline, match palette and proportions to Vibhishana v2 |
| Jambavan | `cast/Jambavan.draft.tsx` : `JamFigure` | partial (no-outline sheet and 250 px proof missing) | finish |
| Sharabha, Mainda | none yet | not built | new drafts with their own faces (not recolours of one head) |
| Ravana, Indrajit | `Ravana.tsx` : `Ravana`; Indrajit none in the new look | Ravana draft; Indrajit not built | Maya-distance pass on Ravana; new Indrajit |
| Four companions, ministers, priests, people | `cast/Public*.tsx` (partial) | partial | four distinct companions; crowd silhouettes |
| Sita (silhouette only, v16) | old `sita` with `sil` is enough | ok | none |
| Mace | none | not built | small prop |
Backgrounds (owner, same day: "background visual b maya effect se bhtr"): each chapter's set gets its own depth layers (far, mid, near), a light source that matches the story (lamp, dusk sky, fire), traditional design elements (PRINCIPLES rule 35) and one moving layer. Pilot one shot (v12a Lanka court) with Vibhishana v2 before building the rest.

**D2 update (2026-11-16, later the same day).** The whole cast now exists in the v2 look: `soft/cast/V2Cast.tsx` (`V2Figure` + `V2_CAST`: rama, lakshmana, hanuman, sugriva, angada, jambavan, sharabha, mainda, ravana, indrajit, comp1 to comp4, mace via `held`), Vibhishana in `soft/cast/Vibhishan.v2.draft.tsx`. Poses: stand, namaste, point, raise, chest. Moods: calm, smile, grave, firm, angry, wonder. Sheets: `characters/drafts/v2-cast-sheet-a.png`, `v2-cast-sheet-b.png`. Set pilot for v12a: `soft/cast/LankaCourt.tsx`, still `out/vib-stills/v2-key-lanka-court.png`. Still missing: bow, hug, heart, sit and walk poses; side or three-quarter views; Vibhishana with the mace; Sita silhouette in v2; the other sets. Voice candidate without chopped lines: `studio/public/film-r-vibhishana-g4/` (714.5 s, script `scripts/film-r-vibhishana-g3.json`, 145 whole-sentence lines); shot times must be re-read from its timeline if the owner picks it.

**Voice locked (owner, 2026-11-16: "g4 aavaz pakki hai").** The film voice is `studio/public/film-r-vibhishana-g4/voice.wav` + `timeline.json` (714.5 s, 145 lines, script `scripts/film-r-vibhishana-g3.json`). All shot times in this plan must be re-read from that timeline. Caption times of lines 02.06, 03.01 and 12.11 are wrong and need a hand fix. The older `film-r-vibhishana-g` take is no longer the film voice (kept, not deleted).

**E. Critique like a stranger (mute test).** On mute, a viewer reads: lamp, empty sky, a calm face, five shadows hanging over an army with trees; three objects (Rama's face, a banyan in sand, a pyre torch); a family doorway; a court; five flames and then a table where one chair is pushed back; omens (milk, elephant, eye, crows); a poison cup; five shadows rising off a balcony; an unlit diya on a doorstep; a ring of faces around a fire; a crown in a niche; a verse card; Rama calm with Sugriva stunned; a bow and a lit diya; a coronation by the sea; a crown and a shadow leaving a house; a throne beside an empty doorway; a cold grove, a sand map and a fire; a nephew's face; a pyre; a gate with torans; the same diya lit. The story (a man leaves a house, is accepted, sees his family fall, performs the rites, is called brother) can be guessed. Weak spots I fixed while planning: runs of 3 inserts in a row in ch02 and ch04 (inserts are now merged into shots with a face or a wide between them), Rama "seated" (no sitting pose exists: planned standing with a low camera), and five long still holds (chapters 10 to 13), which now carry 3 or 4 stages each. Remaining risks are in section 14.

## 4. Colour script, effects mix and decor mix per chapter
Soft grade `g` is the SoftArena sky value 0 (day) to 6 (night); `n` = `nite` (0 to 3) darkens the set; the hall (`sab`) reads as Lanka only at n1 or more (dim 0.8 to 1.0). Rule kept: the grade never moves backward without a reason. Reasons here: ch07 (relief, Rama's gold), ch08 (the cold break, the sag chapter), ch12 (the coronation flips UP to g2 for the first time since ch07, then ch13 comes back to g4 = the copper dusk of frame 0). Effects never cover a face: `glow` sits behind the puppets, `embers` are small, paper clouds are shifted up (`shiftY .05`) so a face is never behind one, `grain` stays at or under 0.8.
| Ch | Time | Emotion | Set and grade | Effects mix (exact `fx`) | Decor mix (`fx.decor`, alpha) |
|---|---|---|---|---|---|
| P01 ch01 | 0:00 | dread, awe | akh g4 n1 (copper dusk); void g4 for the diyas; sab g6 n2 for the gate | glow `#ff8a2e` 1.1, clouds 3 layers tint `#e9a07a`, stars kind lamp n5 maxY .35, embers n22, vignette .6, grain .4, tone dusk | bells, diyas, smoke, frame (4), .7 |
| P02 ch02 | 1:08 | tension | sab g5 n1, riv g6 for the sea | glow `#ff7a30` .8, stars kind lamp n6, embers n14 size .8, vignette .62, grain .45, tone warm | pillars, arches, smoke, bells, frame (5), tint `#b8913c`, .65 (dark carved stone) |
| P03 ch03 | 1:49 | dread | sab g5 to g6 n2 to n3 (dawn window g3) | glow `#e0402a` .7, embers n10 colour `#ff6a40` size .7, vignette .78, grain .7, tone `{color:'#6a1a1a', a:.2}`, no stars, no clouds | arches, smoke, bells, diyas (4), .55 |
| P04 ch04 | 2:37 | grief, defiance | sab g5 n2 (the hall); akh g4.5 n1 (the sky); home g6 n2 (the doorstep) | clouds 3 layers tint `#f2b6c0`, stars kind star n5, glow `#ff9a7a` .9, embers kind leaf n12 size .8, vignette .5, grain .35, tone dusk | balcony and sky shots: arches, pillars, toran, bells (4); doorstep shots: rangoli, diyas, frame (3); .7 |
| P05 ch05 | 3:28 | fear | akh g5 n1 | stars n6, clouds 2 layers tint `#c9b0e0` .8, glow `#ff9a3a` .8, embers n20, vignette .58, grain .45, tone cool | bells, diyas, feather, frame (4), .65 |
| P06 ch06 | 4:06 | doubt then trust | akh g6 n1, riv g6 | glow at the fire `{x:.5,y:.8,r:.5,color:'#ff9a3a',strength:1.2}` (faces lit from below), embers n40, vignette .68, grain .5, tone warm, no stars | diyas, smoke, rangoli, frame (4), .6 |
| P07 ch07 | 5:01 | awe, relief (chant peak) | riv g3 n0 (gold); g4 n1 at the sag | glow `#ffc84a` 1.3, stars kind lamp n8 colour `#ffd870`, embers kind leaf n30 colour `#f2a31a` (marigold petals), vignette .35, grain .3, tone warm | toran, bells, diyas, rangoli, frame (5), .8 |
| P08 ch08 | 6:20 | guilt, shock (cold break) | grv g6 n3, akh g6 n2, home g6 n2 | clouds 2 layers tint `#6a7aa8` .5 speed .5 (fog), glow at the fire `{y:.62,color:'#ff7a30',strength:.9}`, embers n12, vignette .78, grain .6, tone cool, no stars | smoke, diyas, bells, frame (4), tint `#7a8ab0`, .5 |
| P09 ch09 | 7:23 | anguish | grv g5 n2, akh g4.5, sab g6 n3 | glow `#ff5a22` 1.4, embers n44 size 1.1, vignette .62, grain .5, tone `{color:'#a02a10', a:.18}` | pillars, smoke, bells, frame (4), .6; Lanka towers as black cut-outs (LANKACUT) |
| P10 ch10 (starts at 09.13.1) | 8:25 | shock | akh g4 n1 to n2 (red sunset), grv g4 n2 | glow `{x:.5,y:.4,color:'#e0502a',strength:1.1}`, vignette .82, grain .8, tone ash, no embers (banners hang still) | toran (torn, .35), smoke, frame (3, battlefield; banners as `HangIcon flag`) |
| P11 ch11 | 8:57 | grief | riv g5 n1, akh g5 n1, void g5 n1 | embers colour `#bdb6b0` n24 size .7 (ash), glow `#c07a3a` .5, vignette .7, grain .55, tone ash | smoke, diyas, lotus, frame (4), .5 |
| P12a ch12 pyre | 9:37 | peace (chant) | riv g5 n1, void g5 n1 | glow `#ff9a3a` .8, embers n20 size .8, vignette .6, grain .4, tone warm | smoke, diyas, lotus, frame (4), .6 |
| P12b ch12 coronation | 10:11 | peace, relief | akh g2 n0 (colour flips UP) | glow `#ffc84a` 1.2, stars kind lamp n8, embers kind leaf n34 colour `#f2a31a`, vignette .3, grain .25, tone warm | arches, toran, diyas, rangoli, bells, pillars, frame (7, the 16:9 temple-court mix), .85 |
| P13 ch13 | 10:37 | reflection, warmth | akh g4 n1 (the copper of frame 0), home g5 n1, sab g6 n2 | stars kind mix n7, glow `#ffb04a` .9, clouds 2 layers tint `#e8c8d8` .8, embers kind leaf n14 size .7, vignette .45, grain .3, tone dusk | diyas, rangoli, lotus, bells, frame (5), .75 |
Per-shot differences are small: shots with `+ SHLOKA` use the same preset (the scene scales to 0.76 and the card owns the top band); shots in `home g6` (doorstep, table, phone) drop `clouds` and `stars` and keep glow, vignette and grain; silhouette shots drop `embers` (stillness). Decor is never in the middle of the frame: `pillars`, `arches` and `toran` frame the edges and the top, `diyas`, `rangoli` and `smoke` sit low. Decor mix changes at every chapter boundary (the "tradition" changes: Lanka stone > shore > gold coronation).

## 5. Shot list (107 shots)
Columns follow `visual-direction-playbook.md` section 5 plus a Reuse or new column. `Lines` = first to last voiced line the shot covers (the `@` time is the real start from `timeline.json`); `Voice s` = seconds to the next shot (includes the breath). Stages (a), (b), (c) are cut points inside a shot: a cut in a shot that needs a new camera framing is built by the editor as its own ShotDef, which does not change the timing here. Type: W wide, M medium, C close-up, I insert (object), S silhouette, B black. Presets P01 to P13 are in section 4; grades `g` and `n` too. `Now`: Y = buildable with the engine as it is, F = works with a plain fallback until the new prop (N-number, section 13) exists. `eyes open` is the default of the rig; only mood `smile` draws closed arcs (and blinks). Moods are limited to calm, smile, smirk, angry, sad, fear, wonder (see section 14).

| Shot | Lines | Voice s | Emotion | Lever | Type | Set + grade + fx | Who, pose, MOOD, eyes open | Camera | Overlay text | Sound cue | Loop it opens or closes | Reuse or new | New assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v01 | 01.00a, first half (chant) @0:00 | 9.8 | awe | L1 L5 | I | akh g4 n1 P01 + SHLOKA | FRAME 0 (works on mute): a lit diya LARGE low-left (the persistent object), copper dusk behind it, hanging gold lamps and paper clouds; no figure yet. Shloka card in the TOP band, words of pada 1 glow one by one (6.18.33, ref line, NO gloss). Scene scaled 0.76 to the bottom. After 5 s the camera tilts up: only copper cloud and hanging lamps show, no figure yet. | diya close (zoom 2.0, low) tilting up to wide (zoom 1.0) over 9.8 s | भेदी या सच का साथी? / TRAITOR, OR TRUTH? (lower left, 0.3 s to 15.0 s film time; never in the top band) | chant plays (the only voice); bell at 0.4 s; drone D1 bed | opens A, B, F | New shot + DIYA (N2) | DIYA (N2) | F |
| v02 | 01.00a, second half (chant) @0:10 | 9.9 | awe | L1 L3 | C | akh g4 n1 P01 + SHLOKA | the THUMBNAIL picture: Vibhishana (VIB, calm, eyes open, gaze to camera), hands joined (pose namaste), lamp-glow from below on his jaw, shawl in the wind; behind him four small silhouettes (IND sil); tiny vanara silhouettes far below. From 15.0 s the camera pushes into his joined hands. Card shows pada 2 words (same card, words 1 to 5 already gold). Card fades once at the pada break (about 9.8 s); that is the verse break, keep it. | slow push on the face 6 percent, held on the last second | overlay continues to 15.0 s film time, then off | chant pada 2; low drone swells; no sfx | B | New shot, existing parts | - | Y |
| v03 | 01.00b to 01.00c.1 @0:20 | 7.9 | dread | L1 L5 | S | akh g4 n1 P01 | (a) 5 s: pull back to the full scene: FIVE silhouettes hang in the copper cloud, the right-hand one holds a raised mace (MACE prop), the card is gone, the frame is clean. (b) 2.9 s: below, the shore: vanara silhouettes with uprooted trees raised like spears, camp-fire glow, tails and bigger figures (reuse the Army pattern of S14, n=6). | (a) push at one third speed, (b) low angle tilt up to the five | - | drone; far drum on the second silhouette count (5 s) | B | New shot + MACE (N1), TREES (N14) | MACE (N1), TREES (N14) | F |
| v04 | 01.00c.2 to 01.00d.2 @0:28 | 7.1 | threat | L3 L5 | C | akh g4 n1 P01 | (a) 1.6 s Sugriva (SUG: hanu, blue cloth) face turned UP, mood angry, fist on a branch. (b) 1.7 s Vibhishana close in the sky (calm, eyes open, shawl in the wind). (c) 3.8 s his joined hands against the copper cloud, the voice says Rama. | (a) hard cut, (b) slow push, (c) locked | - | wind; one low string on (c) | B opens the summons | New shot, existing parts | - | Y |
| v05 | 01.00e @0:35 | 3.5 | curiosity | L1 | I | void g4 n0 P01 | three diyas on a dark stone ledge, lit one by one on the three words of the promise (DIYA lit 0 to 1 each). No face. | locked macro, tiny push | - | tick x3 as each lights (matched to the three teasers) | C D E | New shot + DIYA (N2) | DIYA (N2) | F |
| v06 | 01.00f @0:38 | 5.0 | calm awe | L5 | C | riv g3 n0 P01 | Rama (RAM) close, calm, eyes open, one raised palm (pose open), bow resting on the ground (LyingBow); gold back-glow behind him. | slow push | - | chime on the word "Ravana" | C (teaser 1) paid at the "even Ravana" shot | Reuse S42 framing | - | Y |
| v07 | 01.00g @0:43 | 4.5 | secret | L5 | I | grv g5 n2 P01 | macro: a fingertip draws a banyan tree in wet sand (SANDDRAW), then a small flame; no face. THE SAME FRAMING is used again at 08.06. | locked macro, fixed | - | sand scratch (paper, low gain) | D plant | New shot + SANDDRAW (N4) | SANDDRAW (N4) | F |
| v08 | 01.00h @0:48 | 5.2 | gravity | L5 | S | akh g5 n2 P01 | a man silhouette (VIB sil) lowers a torch to a stack of sandalwood logs (PYRE small); the flame is the only light, no face. THE SAME FRAMING is used again at 12.07. | locked mid-shot, flame grows (zoom 1.0 to 1.08) | - | crackle starts; low gong far | E plant | New shot + PYRE (N5) | PYRE (N5) | F |
| v09 | 01.00i.1 to 01.00i.2 @0:53 | 3.9 | stake | L4 L2 | I | home g6 n2 P01 | MIRROR: a family doorway at night (Door), a phone lit on the floor, one pair of chappals, a hand on the door frame hesitating at 01.00i.2. Everyday, no cast face. | slow push through the door frame | - | room tone; phone buzz as a tick | mirror 1; opens A | New shot + PHONE (N6), CHAPPALS (N15) | PHONE (N6), CHAPPALS (N15) | F |
| v10 | 01.00j.1 to 01.00j.2 @0:57 | 4.6 | tension | L1 | S | void g5 n2 P01 | SPLIT frame: on the left a sword shadow on stone (HangIcon sword, black), on the right a single unlit diya (DIYA lit 0). A thin gold line divides them. No face. | locked, tiny drift | - | whoosh at the cut; silence on the last line | A (verdict question) | New shot + SPLIT (N18), DIYA (N2) | SPLIT (N18), DIYA (N2) | F |
| v11 | 01.00k to 01.00l @1:01 | 6.9 | unease | L1 | W | akh g4 n1 P01 | (a) 3.9 s pull back wide: the five silhouettes small in the sky, the shore far below (SAME camera as 01.00b but 25 percent wider). (b) 3.0 s dissolve to Lanka court gate: dark carved stone, torches, smoke (Gate prop, dim, g6), the world the story goes to next. | (a) pull back, (b) locked push | - | drone drops, creak (the gate) on (b) | B closes the hook; hands off to ch02 | New shot, existing parts | - | F |
| v12 | 02.01.1 to 02.02.1 @1:08 | 4.5 | tension | L6 L3 | M | sab g5 n1 P02 | (a) 2.9 s court wide: carved dark pillars with diya stands, hanging lamps (decor), Ravana throne dark at the back (RAV sil seated). Ministers (INDY sil x4) with raised fists. (b) 1.6 s one figure rises among the seated ones (VIB walk dy -20, calm); only his face is lit by a lamp. | locked then slow push on the rising figure | - | low drone, crackle, murmurs far | answers 01.00l (the gate) | Reuse S22 set, S23 composition | - | Y |
| v13 | 02.02.2 to 02.03 @1:13 | 6.3 | calm resolve | L3 | C | sab g5 n1 P02 | (a) 3.1 s Vibhishana close: calm, eyes open, lamp on one cheek, brow level. (b) 3.3 s INSERT: his open palm lowers, the tips of armed rakshasa spears (Spears lines) drop one by one. | (a) push, (b) macro, lock | - | steps; spear clatter (clink low) | - | New shot + SPEARS (N14b) | SPEARS (N14b) | F |
| v14 | 02.04.1 to 02.04.2 @1:19 | 4.1 | respect | L2 | I | sab g5 n1 P02 | (a) 1.4 s joined hands macro, a sacred thread on the wrist (thin line). (b) 2.8 s Ravana crowned silhouette on the throne, back to camera, silent, ten crests as shadows on the wall are NOT shown yet (4 crests only). | (a) macro, (b) slow push | - | breath; low string | - | New shot + THREAD (part of VIB) | THREAD (part of VIB) | F |
| v15 | 02.05.1 to 02.06 @1:23 | 6.5 | wonder | L5 | W | riv g6 n1 P02 | (a) 2.1 s the sea under stars: one tiny monkey silhouette (HAN sil) arcs across it. (b) 2.2 s a lit brazier, a minister silhouette with a lowered head. (c) 2.2 s Rama bow lying UNSTRUNG on kusha grass (LyingBow macro). | (a) crane up, (b) static, (c) macro | - | whoosh (the leap); thud on (c) | - | New shot, existing parts | - | Y |
| v16 | 02.07.1 to 02.08.2 @1:30 | 6.9 | insistence | L1 L5 | I | void g5 n1 P02 | a bronze lamp flame, it flickers each time the sentence returns (5 flickers cued: 92.6, 94.1 x2, 94.9, 95.8; after the 5th the flame stands STILL). Stage (b) 1.5 s: a garden grove, one seated woman silhouette (SIT sil) behind dark leaves (Sita). Stage (c) the five flickers + stillness. | locked macro, then a slow push into the flame | - | tick x5 on the flickers; drum_far on the 5th ("एक ही वाक्य") | plant: five times | New shot + DIYA (N2) | DIYA (N2) | F |
| v17 | 02.09.1 to 02.10.2 @1:37 | 7.8 | mirror | L4 L2 | M | home g6 n2 P02 | MIRROR 2: (a) 1.5 s the family dinner table (reuse S73, home set, one lamp, 4 plates), elders as silhouettes looking at their plates. (b) 2.5 s one chair is pushed back; the young diner (YOUTH, gaze to camera, eyes open) looks at the viewer (reuse S74). (c) 1.1 s the night lamp sinks low; (d) 2.7 s dawn on a gopuram (GOPURAM), a lone figure climbs carved stairs. | (a) wide, (b) slow push on the face, (c)(d) dissolve + tilt up | - | dishes quiet, then silence on the question; bell at dawn | mirror; sets up 02.11 | Reuse S73, S74 | GOPURAM (N9) | Y |
| v18 | 02.11.1 to 02.11.2 @1:44 | 4.7 | anticipation | L1 | I | sab g5 n1 P02 | (a) 1.9 s his EMPTY hands, palms up (VIB arms open, close). (b) 2.8 s HANDOFF: a bronze lamp, black smoke curls up and bends (the sign ch03 will name). | (a) macro, (b) slow push | - | low drone; one drip on the smoke | hands ch03 the signs | New shot, existing parts | - | F |
| v19 | 03.01.1 to 03.01.2 @1:49 | 4.6 | unease | L6 | W | sab g3 n2 P03 | (a) 1.3 s dawn light through a carved jharokha (arches decor, gold slits on dark stone). (b) 3.3 s priests (INDY sil x3) at a fire altar (AltarClose reuse), curd and flower bowls, brass bells, incense smoke; Ravana victory chant implied. | locked, slow push | - | bell; faint chant hum (choir, low) | answers the handoff (the signs) | New shot, existing parts | - | F |
| v20 | 03.02 @1:54 | 5.0 | humility | L2 | M | sab g5 n2 P03 | Vibhishana bows, forehead near the floor (lean 28, pose namaste); Ravana on a golden throne in the foreground, seen from behind (RAV sil, scale 1.5). Not a static two-shot: orbit 12 degrees. | orbit 12 degrees + push | - | steps on stone; low sting on the bow | - | Reuse S23 | - | Y |
| v21 | 03.03.1 to 03.03.2 @1:59 | 4.1 | unease | L1 | W | grv g5 n2 P03 | a garden grove under dark leaves (SoftGrove, altar light 0, banyan dim). At 03.03.2 a bird flies out of the leaves (BIRDS), the grove is empty. | slow push, tilt up as the bird goes | - | wind; wing flutter (paper) on the bird | - | New shot + BIRDS (N9) | BIRDS (N9) | F |
| v22 | 03.04.1 to 03.04.2 @2:03 | 4.1 | wrongness | L5 | I | sab g5 n3 P03 | (a) 2.5 s a hawan kund with black smoke (AltarClose + Smoke up, flame low, smoke too heavy). (b) 1.6 s the soot-black ladle (Ladle reuse) drops sparks. | locked macro, tiny push | - | crackle; hiss (smoke) | - | Reuse S11 pieces | - | Y |
| v23 | 03.05.1 to 03.05.3 @2:07 | 4.9 | omens | L5 | C | void g6 n3 P03 | three 1.6 s hits: (a) a pot of CURDLED milk (Pot, white clots, tilted); (b) an ELEPHANT silhouette turning from its keeper (HangIcon elephant big); (c) a horse's wet EYE, macro (EYE). Cuts land on "dahi, haathi, ghode". | three hard cuts, each locked | - | drip; groan; horse cry (sting low); each cut on the beat | - | New shot + EYE (N12) | EYE (N12) | F |
| v24 | 03.06.1 to 03.07.2 @2:12 | 8.0 | dread | L5 L2 | W | sab g6 n3 P03 | (a) 2.5 s crow silhouettes on a tiled roof (BIRDS). (b) 2.0 s vultures circle a gopuram at dusk (GOPURAM + BIRDS). (c) 1.4 s a row of ministers (INDY sil x5) look at the floor. (d) 2.0 s one empty golden seat (GoldSeat) in a pool of light. | (a)(b) slow tilt up, (c)(d) locked | - | crow cry (sting low x2); wind; silence on (d) | mirror-like: the silent ministers | New shot + GOPURAM, BIRDS (N9) | GOPURAM, BIRDS (N9) | F |
| v25 | 03.08.1 @2:20 | 7.6 | menace | L3 | S | sab g6 n3 P03 | D voice. Ravana crowned silhouette huge, ten head-shadows on the wall behind him (TENHEADS), no face, no effects, only a red vignette. | push at one third speed | - | roar_boom low under "डर नहीं"; drone | plant: ten shadows | New shot + TENHEADS (N8) | TENHEADS (N8) | F |
| v26 | 03.08.2 to 03.09.2 @2:27 | 6.6 | exile | L3 L1 | M | sab g6 n2 P03 | (a) 2.8 s Vibhishana walks out under the arches, head turned back (VIB, sad, eyes open), away from the throne. (b) 1.4 s a staircase at night, a lamp on each landing, his small figure climbing. (c) 2.3 s his hand on a carved door. | (a) follow at walking pace, (b) crane up, (c) macro | - | steps x5; door creak | - | Reuse S29 walk | - | Y |
| v27 | 03.10 @2:34 | 3.9 | poison | L1 | I | sab g6 n3 P03 | HANDOFF: a cup tips, dark liquid spreads on a stone floor (POISONCUP). No face. Black cut on the last frame. | locked macro, slow push | - | drip; hiss; heartbeat under the last second | hands ch04: what Ravana said | New shot + POISONCUP (N11) | POISONCUP (N11) | F |
| v28 | 04.01.1 to 04.01.2 @2:38 | 4.7 | bitter | L3 | M | sab g5 n2 P04 | (a) 2.5 s Ravana's POINTING hand and its huge shadow on the wall (RAV sil, pose point, shadow scaled 2x). (b) 2.3 s Vibhishana medium then close, not flinching (reuse S45 stage a without the tear: mood calm, eyes open). | (a) locked, (b) push to the face | - | roar_boom low on the finger; silence on his face | answers 03.10 (the poison) | Reuse S45 | - | Y |
| v29 | 04.02 to 04.03.2 @2:43 | 7.8 | aside | L5 | I | grv g5 n2 P04 | ASIDE (later telling): (a) 3.2 s a palm-leaf book beside a printed Ramcharitmanas (FOLIO x2, HangIcon scroll big). (b) 2.9 s a finger traces lines on the palm leaf (Valmiki: no kick). (c) 1.6 s the finger lifts off the page, the lamp swings. Keyword "बाद की कथा" highlighted (hl). | locked macro, slow push, lock on (c) | - | paper rustle; one chime at the finger lift | source honesty | Reuse S43 scroll | FOLIO (N10) | Y |
| v30 | 04.04 to 04.05.1 @2:50 | 5.6 | bitter wisdom | L2 | C | sab g5 n2 P04 | Vibhishana close (calm, eyes open, speaking), a platter of laddus in soft foreground bottom-right (PLATTER); at 04.05.1 a hand pushes the platter out of frame. | locked close, slow push | - | room tone; platter slide (paper low) | - | New shot + PLATTER (N13) | PLATTER (N13) | F |
| v31 | 04.05.2 to 04.06 @2:56 | 6.8 | loneliness | L2 | I | home g6 n2 P04 | (a) 3.3 s one hand holds a BARE unlit lamp (LoneFlame palm, flame off, DIYA lit 0), dark all around. (b) 3.5 s joined hands again, the sacred thread on the wrist (same framing as 02.04.1). | (a) macro, (b) macro, same as 02.04.1 | - | breath; a low string | payoff of the thread | New shot + DIYA (N2) | DIYA (N2) | F |
| v32 | 04.07 to 04.08.1 @3:03 | 6.2 | tender grief | L2 L5 | C | sab g5 n2 P04 | (a) 3.9 s extreme close: gold-tipped arrows reflected in a wet eye (EYE with a tear, one Tear drop). (b) 2.3 s (D voice) his hand closes on a mace (MACE) with a hard cut, the first bright light of the chapter. | (a) macro push, (b) hard cut, snap | - | whoosh; thud on the mace; breath | - | New shot + EYE (N12), MACE (N1) | EYE (N12), MACE (N1) | F |
| v33 | 04.08.2 @3:09 | 4.1 | departure | L5 | S | akh g4.5 n1 P04 | KEY IMAGE. Five silhouettes lift off a carved balcony into a pink dusk sky, shawls streaming (VIB sil + 4 IND sil, walk dy -700), paper clouds and hanging stars drift past; below the balcony stays (arches decor). The mace silhouette is the first one. | tilt up following them, held on the empty balcony at the end | - | whoosh; wind rising; drum_far on the lift | B (how) | New shot + MACE (N1) | MACE (N1) | F |
| v34 | 04.09 to 04.10.2 @3:13 | 10.0 | loss | L2 | I | home g6 n2 P04 | H calm hold 10.0 s. (a) 4.9 s HOME LEFT BEHIND: a doorstep (DOORSTEP: Door, an UNLIT diya, a half-smudged rangoli, an open gate), no figure. (b) 2.1 s MIRROR 3: a packed bag by a door (BAG + Door). (c) 3.0 s a phone face down on a table (PHONE). | (a) locked wide, slow push to the diya, (b) cut-in, (c) macro | - | silence on the diya; room tone; one soft tick on the phone | J plant (unlit diya); mirror 3 | New shot + DOORSTEP (N3), BAG (N7), PHONE (N6) | DOORSTEP (N3), BAG (N7), PHONE (N6) | F |
| v35 | 04.11.1 to 04.11.2 @3:23 | 5.5 | suspense | L1 | W | akh g4.5 n1 P04 | (a) 2.7 s back to the SAME sky of 01.00b: five silhouettes, the shore far below. (b) 2.8 s Sugriva's face turned UP (same framing as 01.00c.2 stage a), fist tight. | (a) same camera as 01.00b, (b) same as 01.00c.2 | - | wind; far drum on (b) | B returns; hands ch05 Sugriva | New shot, existing parts | - | Y |
| v36 | 05.01.1 to 05.01.2 @3:29 | 5.6 | alarm | L3 | M | akh g5 n1 P05 | (a) 2.2 s Sugriva (SUG) points up (pose point, mood angry), a mountain behind him. (b) 3.4 s vanara silhouettes raise trees and rocks (Army vanar n=7, scale 1.1, TREES). | (a) low angle, (b) wide, slight shake 2 | - | shouts far; drum_far x2 | answers 04.11.2 | New shot + TREES (N14) | TREES (N14) | F |
| v37 | 05.02.1 to 05.02.2 @3:34 | 5.0 | held breath | L2 | W | akh g5 n1 P05 | (a) 3.4 s the five silhouettes against paper clouds, none comes down. (b) 1.6 s his mouth, close, a held breath (VIB, calm, eyes open, mouth open). | (a) same camera as 01.00b, (b) macro | - | wind; breath | B | New shot, existing parts | - | Y |
| v38 | 05.03.1 to 05.03.2 @3:39 | 5.8 | plea | L2 | C | akh g5 n1 P05 | (a) 3.1 s Vibhishana (VIB) open hand toward the shore (pose open, sad, eyes open), glow from the camp-fire below. (b) 2.7 s a lamp in a far window, a tiny Lanka on the horizon (DIYA small, Gate silhouette). | (a) push, (b) pull back wide | - | low string | J (home) | New shot, existing parts | - | F |
| v39 | 05.04.1 to 05.04.2 @3:45 | 4.6 | cost | L2 | I | home g6 n2 P05 | (a) 2.3 s his EMPTY hands, no weapon (macro). (b) 2.4 s the doorstep diya, still UNLIT, same framing as 04.09 stage (a). | (a) macro, (b) the framing of 04.09 | - | silence; tiny wind | J pays its plant (still unlit) | New shot, existing parts | - | F |
| v40 | 05.05 to 05.06.2 @3:50 | 6.0 | suspicion | L3 L5 | W | akh g5 n1 P05 | (a) 2.2 s Rama's camp-fire far on the shore (RAM small). (b) 2.2 s Sugriva close to Rama's ear, the fire between them (M, SUG + RAM). (c) 1.5 s a silhouette dissolves into smoke (Smoke prop + sil fade). | (a) pull back, (b) two-shot with orbit 10 degrees, (c) locked | - | crackle; whoosh on the dissolve | - | New shot, existing parts | - | F |
| v41 | 05.07.1 to 05.07.2 @3:56 | 4.6 | urgency | L3 | C | akh g5 n1 P05 | (a) 3.1 s Sugriva urgent face (same framing as 01.00c.2 stage a). (b) 1.5 s a rope coiled on a wooden post (Rope + post). | (a) close, (b) macro | - | thud; rope creak | - | New shot, existing parts | - | Y |
| v42 | 05.08.1 to 05.08.2 @4:00 | 6.2 | hush | L1 | W | akh g6 n1 P05 | HANDOFF. A ring around the camp-fire: Rama in the middle, Angada, Sharabha, Jambavan, Mainda and Hanuman around (SUG, ANG, a green and a brown recolour of hanu, JAM, HAN), faces waiting; seen from slightly above. | slow crane in on Rama, held | - | crackle; silence on "तुम सब क्या कहते हो?" | hands ch06: what do they say | New shot, existing parts | - | F |
| v43 | 06.01 to 06.02 @4:07 | 6.3 | doubt | L3 | C | akh g6 n1 P06 | (a) 3.1 s Angada (ANG: hanu, purple cloth, gold armlet) arms crossed, lit from below by the fire (glow anchor low). (b) 3.1 s Sharabha (hanu, green cloth) arms crossed, lit from below. Eyes open, mood sad/angry per line. | (a) close, hard cut, (b) close | - | crackle; one tick per cut | - | New shot, existing parts | - | Y |
| v44 | 06.03 to 06.04 @4:13 | 6.4 | doubt | L3 | M | akh g6 n1 P06 | (a) 3.2 s Jambavan (JAM, white whiskers) medium, lit from below. (b) 3.2 s Mainda (hanu, brown cloth) medium, a slight lean toward the others. | (a) slow push, (b) slow push, opposite side | - | crackle | - | New shot, existing parts | - | Y |
| v45 | 06.05.1 to 06.06.2 @4:19 | 10.2 | tension | L5 | W | akh g6 n1 P06 | H calm hold 10.2 s. D voice at the start. (a) 2.5 s FOUR faces in a row, each lit from below. (b) 3.2 s FOUR pairs of eyes, one fire between (macro). (c) 2.4 s Hanuman (HAN) rises, pose heart. (d) 2.2 s his hand on his chest (insert). | (a) locked, (b) macro, (c) low angle, (d) macro | - | drum_far on "चार"; silence 0.5 s on (c) | I (four faces) plant | New shot, existing parts | - | F |
| v46 | 06.07.1 to 06.07.2 @4:29 | 6.1 | trust | L2 | C | akh g6 n1 P06 | (a) 3.1 s close on Vibhishana's steady eyes, no sweat, gaze slightly to the left; (b) 3.0 s a lamp placed beside his face (DIYA lit), the glow warm. | (a) slow push, (b) tilt to the lamp | - | low string enters | - | New shot + DIYA (N2) | DIYA (N2) | F |
| v47 | 06.08 to 06.09 @4:35 | 9.0 | the honest doubt | L1 L5 | I | akh g6 n1 P06 | H calm hold 9.0 s. (a) 3.4 s Hanuman (HAN) leans in, eyes open, the four faces soft in the foreground. (b) 5.6 s INSERT: an empty golden CROWN in a shadowed niche (HangIcon crown + arches decor), one lamp flickers beside it. This is the plant for the sag question. | (a) slow push, (b) locked macro with a 5 percent push | - | silence on 06.09; one chime at the crown | plant for H (throne) | New shot, existing parts | - | Y |
| v48 | 06.10.1 to 06.10.2 @4:44 | 5.6 | unease | L5 | W | akh g6 n1 P06 | (a) 3.0 s Sugriva's crown on a rock beside a fallen bow (LyingBow, HangIcon crown). (b) 2.6 s Sugriva looks away (SUG, eyes open, look -1). | (a) pull back, (b) close | - | wind; thud | - | New shot, existing parts | - | F |
| v49 | 06.11.1 to 06.11.2 @4:50 | 7.4 | longing | L2 | S | riv g6 n1 P06 | (a) 4.0 s the four companions (IND sil x4) look at the sea from the shore, hanging stars above. (b) 3.4 s a lit window in a far house (DIYA window, tiny): "even a man of truth needs a home" (J). | (a) push, (b) pull back to tiny | - | waves; one low string | J (home) | New shot, existing parts | - | F |
| v50 | 06.12 @4:57 | 4.0 | hush | L1 | M | akh g6 n1 P06 | HANDOFF. Rama (RAM, calm, eyes open, looking off toward Sugriva), firelight on his face, the council heads (SUG, HAN, ANG) turn toward him (watch). | slow push, held | - | crackle fades; silence 1.0 s | hands ch07: what he decides | New shot, existing parts | - | Y |
| v51 | 07.01.1 to 07.01.2 @5:01 | 6.3 | stillness | L3 | C | riv g3 n0 P07 | (a) 4.0 s Rama (RAM) close, his eyes turn slowly (look 0 to -1), the same face as 06.12 now in gold light. (b) 2.3 s Sugriva (SUG) lowered eyes, shame. | (a) locked, (b) close | - | the fire fades; a low gold pad starts | answers 06.12 | New shot, existing parts | - | Y |
| v52 | 07.02.1 to 07.03.1 @5:08 | 5.2 | vow | L2 | M | riv g3 n0 P07 | (a) 2.1 s Rama's open palm, steady (pose open). (b) 2.2 s the shore, a lamp placed on the sand (DIYA lit, the frame-0 diya). (c) 0.9 s the opening diya lit again, same framing as 01.00a stage (a). | (a) locked, (b) push down, (c) the 01.00a camera | - | bell on the lamp; silence under "ध्यान दीजिए" | F pays the plant | New shot, existing parts | - | F |
| v53 | 07.03.2 + 07.04 pada 1 @5:13 | 11.7 | sacred | L1 | I | riv g3 n0 P07 + SHLOKA | CHANT 1 (H 11.7 s, to the pada break at about 324.7 s). The shloka card slides into the TOP band WITH word-by-word gloss (list in section 6). The scene scales to 0.76: the opening diya close (frame-0 framing) tilts up to reveal Rama standing in gold light (the same tilt as 01.00a, now it reveals a man). Marigold petals fall (embers leaf). No plate in the top band. | diya close tilt up to a medium of Rama over 11.7 s | - | chant over a soft pad; bell at the first word; no sfx in the verse | F payoff (gloss added) | New shot, existing parts | - | F |
| v54 | 07.04 pada 2 @5:25 | 8.4 | sacred | L1 | W | riv g3 n0 P07 + SHLOKA | CHANT 2 (8.4 s, pada 2). Same card, words 1 to 5 gold (already chanted), words 6 to 9 light up. Wide: Rama, Lakshmana, Sugriva and the camp on the shore, hanging lamps and marigold toran across the top of the sky, petals falling. No face in a close-up so the card stays the focus. | slow crane back, held | - | chant, then breath; drum_far on the last word "मम" | F | New shot, existing parts | - | F |
| v55 | 07.05.1 to 07.05.2 @5:33 | 7.0 | mercy | L2 | M | riv g3 n0 P07 | Rama's raised hand in blessing (pose up/open), a single lamp beside him (DIYA lit). The meaning sits in the subtitle; the picture does not repeat it. | slow push on the hand | - | low pad; bell | - | New shot, existing parts | - | Y |
| v56 | 07.06 to 07.07 @5:40 | 8.0 | silence | L2 L5 | I | riv g3 n0 P07 | H 8.0 s. (a) 2.7 s a bow laid down on the grass, a lit diya beside it (LyingBow + DIYA) - silence for the breath gap. (b) 5.2 s Sugriva's widening eyes (SUG close, eyes wide open, mood wonder), slow push: "what no one expected". | (a) locked, (b) push to the eyes | - | NO music under (a); heartbeat starts on (b) | G opens its payoff | New shot, existing parts | - | F |
| v57 | 07.08.1 to 07.08.2 @5:48 | 5.9 | shock | L5 | C | riv g3 n0 P07 | D voice. (a) 2.9 s close on Rama's calm face (RAM, eyes open, brow level). (b) 3.0 s behind him Sugriva stunned (SUG wonder, a half-step back). The biggest swing of the film so far. | (a) push, (b) rack to Sugriva | - | drum_far on "रावण"; 1.5 s silence after "अभय दे दिया" | C pays teaser 1 | New shot, existing parts | - | Y |
| v58 | 07.09.1 to 07.10.2 @5:54 | 6.7 | awe | L5 | W | riv g3 n0 P07 | (a) 3.3 s the opening diya burning steadily on the ground, its flame upright (DIYA insert). (b) 3.4 s five figures land on the sand, one forehead on the ground at Rama's feet, four companions kneel behind (VIB + 4 IND sil, same arrangement as 01.00b). | (a) macro, (b) wide, low | - | drum_far on the 2nd "रावण भी"; thud as they land | B (the five land); I plant of four | New shot, existing parts | - | F |
| v59 | 07.11 to 07.12.2 @6:01 | 9.8 | surrender | L2 L5 | M | riv g3 n0 P07 | H 9.8 s. (a) 4.5 s Vibhishana (VIB) close, eyes open and wet (tear), open empty hands on the sand. (b) 2.8 s a golden pot (Pot) lifted by Lakshmana, the sea behind. (c) 2.5 s sea water poured over his head, monkeys cheer with raised arms (Army vanar pose cheer). | (a) close, (b) low angle, (c) wide | - | choir swell; water (hiss low); cheer far (steps) | H opens | New shot, existing parts | - | F |
| v60 | 07.13.1 to 07.13.2 @6:10 | 3.9 | unease | L1 L5 | C | riv g3 n0 P07 | SAG PART 1 (53.6 percent). He is crowned, in front of the sea; his gold crown, wet face, eyes open. Lanka's towers as faint cut-outs on the far horizon (LANKACUT, alpha .25). The colour begins to drain by one grade at the end (g3 to g4). | slow dolly in on the crowned head (zoom 1.1 to 1.6) | - | pad thins; heartbeat | H | New shot + LANKACUT (N17) | LANKACUT (N17) | F |
| v61 | 07.14 to 07.15 @6:14 | 6.5 | doubt | L1 L5 | S | riv g4 n1 P07 | SAG PART 2 (the biggest visual surprise, built first). (a) 2.1 s the crowned head from the side; on the wet sand behind it his own SHADOW is cast as a man leaving a house (shadow shape: a figure with a bundle walking toward a door; made from SIL puppet + Door). (b) 4.4 s hard cut: a golden THRONE in silhouette beside an EMPTY doorway, held; the hanging lamps go out one by one. | (a) side push, (b) locked, held 4 s | - | silence on the cut; sting (low) on (b); lamps fade | H sag re-hook; hands ch08 | New shot, existing parts | - | F |
| v62 | 08.01.1 to 08.01.2 @6:21 | 5.9 | chill | L1 | W | grv g6 n3 P08 | (a) 3.2 s the Nikumbhila grove in fog: the banyan with hanging roots, a COLD fire pit. (b) 2.6 s a cold fire pit close, one ash curl. Cold blue grade, no stars, glow only at the pit. | slow push through the fog | - | wind; low drone; silence | answers 07.15 (the test) | Reuse S37 grove | - | Y |
| v63 | 08.02.1 to 08.02.2 @6:27 | 4.9 | grief | L3 | M | akh g6 n2 P08 | (a) 1.5 s Rama lies in Lakshmana's lap (reuse S39: RAM rot -86, LAK pose hug, mood fear). (b) 3.4 s a monkey's wet eyes (insert, EYE). | (a) pull back, (b) macro | - | weeping hum; drip | - | Reuse S39 | EYE (N12) | Y |
| v64 | 08.03.1 to 08.03.2 @6:32 | 4.1 | arrival | L5 | S | akh g6 n2 P08 | Vibhishana steps into the firelight; behind him FOUR armed silhouettes in the SAME arrangement as the sky (IND sil x4 with bows). His face is lit, theirs are black. | locked, light grows on him | - | steps; one low string | I (four) payoff 1 | New shot, existing parts | - | F |
| v65 | 08.04.1 to 08.04.2 @6:36 | 4.4 | certainty | L2 | C | akh g6 n2 P08 | Vibhishana close, certain, lit by a camp-fire, hand on his chest (pose heart). Eyes open, gaze to the left of camera. | slow push | - | fire crackle | - | New shot, existing parts | - | Y |
| v66 | 08.05.1 to 08.06.2 @6:40 | 7.6 | secret | L5 | I | grv g6 n3 P08 | H 7.6 s. (a) 0.9 s his lips, a held breath. (b) 3.2 s a banyan grove drawn as a map in sand. (c) 3.5 s the SAME FRAMING as 01.00g: a fingertip draws the banyan, then a small flame beside it (SANDDRAW). Payoff of the plant. | (a) macro, (b)(c) the 01.00g camera | - | sand scratch; one chime on the flame | D pays teaser 2 | New shot + SANDDRAW (N4) | SANDDRAW (N4) | F |
| v67 | 08.07.1 to 08.07.2 @6:48 | 6.1 | menace | L3 | S | grv g6 n3 P08 | D voice. Indrajit silhouette (IND sil) before a roaring fire; banyan roots reach like hands; the fire is the only warm light on the cold set (glow anchored at the fire). | push at one third speed | - | roar_boom low; crackle swell | D | Reuse S33 silhouette | - | Y |
| v68 | 08.08.1 to 08.08.2 @6:54 | 4.3 | resolve | L3 | C | akh g6 n2 P08 | (a) 2.4 s Lakshmana's hand on his quiver (LAK close, hand). (b) 1.8 s his eyes meet the lying Rama's (LAK, eyes open, look toward Rama). | (a) macro, (b) close | - | thud; breath | - | New shot, existing parts | - | F |
| v69 | 08.09.1 to 08.09.2 @6:58 | 6.4 | irony | L5 | I | home g6 n2 P08 | (a) 3.7 s a CRACKED clay pot on the doorstep (the unlit-diya DOORSTEP, pot cracks and a thin line of flame-light shows through). (b) 2.7 s Vibhishana's back (VIB sil) with the fire glow on it, walking away from the doorstep. | (a) macro push, (b) slow follow | - | crack (thud low); a low string | J variation (the house cracks) | New shot + DOORSTEP (N3) | DOORSTEP (N3) | F |
| v70 | 08.10 to 08.11.2 @7:05 | 7.7 | question | L1 L2 | W | sab g6 n2 P08 | H 7.7 s. (a) 2.2 s FIVE cold lamps from the court in a row (the five times, unlit, DIYA x5). (b) 2.8 s a closed carved door (Door, dark). (c) 2.7 s a hand falls from the door. | (a) locked, (b) push, (c) macro | - | silence; one drip; a low string | A, answered 13.03 | New shot + DIYA (N2) | DIYA (N2) | F |
| v71 | 08.12.1 to 08.12.2 @7:12 | 4.9 | mirror | L4 L2 | I | home g6 n2 P08 | MIRROR 4: (a) 2.9 s a phone showing a family group chat (PHONE, avatars as circles, last message). (b) 1.9 s "typing..." under a brother's name, the three dots pulsing. Everyday, no cast face. | (a) macro, (b) push to the dots | - | room tone; a soft tick on each dot | mirror 4 | New shot + PHONE (N6) | PHONE (N6) | F |
| v72 | 08.13.1 to 08.13.2 @7:17 | 6.1 | confrontation | L1 | S | grv g6 n3 P08 | HANDOFF. (a) 1.9 s two men (VIB + LAK sil) at the edge of the grove. (b) 4.2 s Indrajit silhouette steps out of the fire glow, facing them; his face stays black. | (a) wide, (b) push | - | steps; drum_far on his step | hands ch09: what they say | New shot, existing parts | - | F |
| v73 | 09.01.1 to 09.01.2 @7:23 | 4.4 | rage | L3 | C | grv g5 n2 P09 | Indrajit (IND, mood angry, brow 1.8, tear) close, face lit by fire, jaw clenched; eyes wet with rage (D on 09.01.2). The first time we see his face: it answers the silhouette of the shot before. | slow push | - | fire roar swell; thud on "आग" | answers 08.13 | Reuse S16 (Indrajit close, brow 1.8) | - | Y |
| v74 | 09.02.1 to 09.03.1 @7:28 | 5.4 | accusation | L3 | I | grv g5 n2 P09 | (a) 1.6 s the same face. (b) 1.3 s a carved house pillar, firelit (arches decor edge). (c) 2.5 s a clenched fist on a bowstring. | (a) hold, (b) macro, (c) macro | - | bowstring creak | - | New shot, existing parts | - | F |
| v75 | 09.03.2 to 09.04.1 @7:33 | 6.4 | taking it | L2 | M | grv g5 n2 P09 | over-the-shoulder: Indrajit soft foreground, Vibhishana (VIB sad, eyes open) taking it; then at 09.04.1 his hand on his own chest (pose heart), "I was born in a family of rakshasas". | orbit 10 degrees, slow push | - | low string | - | New shot, existing parts | - | F |
| v76 | 09.04.2 to 09.05 @7:40 | 5.8 | truth | L5 | C | grv g5 n2 P09 | D voice on 09.05. Close on Vibhishana's eyes with the fire in them; steady, no tear. "But my nature is not a rakshasa's." | slow push, held | - | drum_far on "स्वभाव"; silence 1.0 s | - | New shot, existing parts | - | Y |
| v77 | 09.06.1 to 09.06.2 @7:45 | 6.5 | disgust | L2 | M | grv g5 n2 P09 | Vibhishana medium: one hand pushes the drawn bow down (the bow on the grass at 09.06.2). Mood sad, eyes open. | locked then push to the hand | - | bow creak; thud on the grass | - | New shot, existing parts | - | F |
| v78 | 09.07.1 to 09.07.2 @7:52 | 6.5 | counting | L5 | I | home g6 n2 P09 | three inserts, one per fault: a COIN (Particles coins), a BANGLE, a locked DOOR (Door dark). Each lands with a tick. | three macro cuts | - | tick x3 on the three faults | - | New shot, existing parts | - | F |
| v79 | 09.08.1 to 09.08.2 @7:58 | 7.7 | doom | L3 L5 | S | akh g4.5 n1 P09 | D voice. Lanka's towers as BLACK CUT-OUTS (LANKACUT) against a flaring red fire, Ravana's distant silhouette at the end ("न तुम। न तुम्हारे पिता।"). Strong red back-glow, embers. | slow push, then hard cut to the distant silhouette | - | roar_boom low; fire roar; silence 0.9 s | plant: Lanka will not last | New shot + LANKACUT (N17) | LANKACUT (N17) | F |
| v80 | 09.09.1 to 09.09.2 @8:06 | 5.1 | love | L2 | C | grv g5 n2 P09 | (a) 1.5 s his lips, thread on the wrist. (b) 3.6 s Vibhishana close saying "my brother", the distant throne in soft focus. Eyes open. | (a) macro, (b) slow push | - | low string | - | New shot, existing parts | - | Y |
| v81 | 09.10.1 to 09.11 @8:11 | 7.2 | fall | L5 | I | grv g5 n2 P09 | (a) 2.4 s an arrow in flight (Arrow). (b) 2.2 s a fallen bow in the grass (LyingBow). (c) 2.7 s a banyan at dawn, quiet. | (a) whip, (b) macro, (c) locked | - | whoosh; thud; silence | K pays | New shot, existing parts (Arrow, LyingBow) | - | Y |
| v82 | 09.12.1 to 09.12.2 @8:18 | 6.8 | loneliness | L3 L5 | S | sab g6 n3 P09 | (a) 3.1 s empty seats around a huge throne. (b) 3.7 s Ravana alone with ten head-shadows (TENHEADS, RAV sil), same framing as 03.08.1 (the plant). | (a) push, (b) the 03.08.1 camera | - | drone; heartbeat | the ten shadows pay | Reuse S22 | TENHEADS (N8) | Y |
| v83 | 09.13.1 @8:25 | 2.7 | dread | L1 | W | akh g4 n1 P10 | a red sky over the battlefield, banners hanging still (HangIcon flag), torn. | locked, slow push | - | wind; silence | - | New shot, existing parts | - | F |
| v84 | 09.13.2 @8:28 | 5.5 | waiting | L1 | I | akh g4 n1 P10 | calm hold 5.5 s: banners hang still, one torn banner flutters once; a lone drum. Handoff: the last day. | locked, slow push | - | drum_far x2, slow | hands ch10 | New shot, existing parts | - | F |
| v85 | 10.01 @8:33 | 5.0 | shock | L5 | W | akh g4 n1 P10 | D voice. Rama's arrow cuts the red sky (Arrow, glow trail) over a chariot; a charioteer's hand tight on the reins (insert at the end). Hard cut in, 3-frame flash. | whip pan to the arrow, then macro on the hand | - | whoosh; roar_boom on the hit; flash | answers 09.13 | Reuse S28, S62 pieces | - | Y |
| v86 | 10.02 @8:38 | 3.7 | fall | L5 | S | akh g4 n2 P10 | D voice. BLACK CUT 0.5 s, then a fallen chariot in silhouette (Chariot, yoked false), a CROWN rolling in the dust (HangIcon crown + Particles dust). Breath gap: silence. | locked, a slow push; hold | - | thud; silence 1.5 s (no bed) | - | Reuse S28 | - | Y |
| v87 | 10.03 to 10.04 @8:42 | 11.0 | aside | L5 | I | grv g4 n2 P10 | H 11.0 s ASIDE (later telling: navel nectar, not in Valmiki). (a) 4.0 s a palm-leaf folio, a finger traces the lines (FOLIO, same framing as 04.02). (b) 2.5 s macro on the line, hl "वाल्मीकि". (c) 4.5 s the finger lifts off the page; the folio stays; a hanging lamp swings once. | locked macro with a 6 percent push | - | paper rustle; one chime at the lift; low drone | source honesty (2nd) | Reuse S43 | FOLIO (N10) | Y |
| v88 | 10.05.1 to 10.05.2 @8:53 | 4.5 | dread of the meeting | L1 | S | akh g4 n2 P10 | HANDOFF. Vibhishana's slow footsteps on a silent battlefield: VIB sil with a small torch among the Fallen (reuse S29 stage a without Hanuman), torn banners. He walks toward the fallen king. | slow follow, then a wide, held | - | steps x4 slow; silence last second | M opens | Reuse S29 | - | Y |
| v89 | 11.01 to 11.03.2 @8:58 | 11.3 | grief | L2 | C | riv g5 n1 P11 | H 11.2 s. (a) 2.3 s a hand on a cold armlet (insert). (b) 4.1 s Ravana's fallen crown in the dust. (c) 4.9 s Vibhishana close, weeping, eyes open and wet (VIB sad, 2 tears), the fallen hand under his; the hand opens. | (a)(b) macro, (c) slow push | - | low string; silence under "आप तो..." | M pays | New shot, existing parts | - | F |
| v90 | 11.04.1 @9:09 | 7.4 | ruin | L5 | S | akh g5 n1 P11 | FIVE empty chariots in a row, silhouettes; as each name is said (Prahasta, Indrajit, Kumbhakarna, Atikaya, Narantaka) one chariot catches fire (Chariot fire=1) and goes dark. The last one is still burning at the end of the shot. | slow tracking shot along the row | - | drum_far on each name; crackle | five names (plant of 5) | New shot, existing parts | - | F |
| v91 | 11.04.2 to 11.06 @9:16 | 11.0 | fading | L2 | W | void g5 n1 P11 | H 11.0 s. (a) 2.0 s the last chariot burns down. (b) 4.1 s a lamp goes out in a gust, a thin smoke line. (c) 2.8 s the moon behind a dark cloud. (d) 2.1 s the gold ladle at a fire altar, scrolls (Ravana's good: gifts, learning, sacrifice). | (a) locked, (b) macro, (c) tilt up, (d) macro | - | wind; gong far on the moon | - | New shot, existing parts | - | F |
| v92 | 11.07.1 to 11.08.2 @9:27 | 10.7 | respect and plea | L2 | M | riv g5 n1 P11 | H 10.7 s. (a) 3.6 s Rama (RAM) bow lowered to the ground, head bowed. (b) 1.7 s a broken banner pole against a red sky. (c) 1.5 s Vibhishana's joined hands before Rama. (d) 3.9 s the pyre wood waiting behind them (PYRE logs, unlit). HANDOFF = the wood. | (a) slow push, (b) locked, (c) macro, (d) slow pull back | - | breath; silence on (d) | N opens | New shot + PYRE (N5) | PYRE (N5) | F |
| v93 | 12.01.1 to 12.01.2 @9:38 | 2.1 | calm | L1 | C | riv g5 n1 P12a | Rama (RAM) close, calm, eyes open, a lamp beside him (DIYA lit). He is about to speak. | locked, tiny push | - | low pad; silence before the chant | answers 11.08 | New shot, existing parts | - | Y |
| v94 | 12.02 chant + tail @9:40 | 11.5 | sacred | L2 | W | riv g5 n1 P12a + SHLOKA | CHANT 3 (11.5 s, to the end of the silence). Shloka card (6.109.25 first line, 5 words with gloss, pattern border) in the TOP band; the scene scaled to 0.76: a dark shore, the unlit pyre wood in the distance, ONE lone lamp in the foreground. Slow ash particles. | locked wide, 4 percent push | - | chant over a thin pad; bell at the last word; silence 1.8 s after | - | New shot, existing parts | - | F |
| v95 | 12.02 tail + 12.03 @9:52 | 4.8 | stillness | L2 | I | void g5 n1 P12a | The lamp from the card, close and steady (DIYA lit, frame-0 diya, same size and position), the card is gone; then the meaning is spoken. 4.8 s. | locked macro | - | silence then a soft chime on "वैर ख़त्म" | F echo | New shot, existing parts | - | F |
| v96 | 12.04.1 to 12.05 @9:56 | 7.4 | release | L2 | W | riv g5 n1 P12a | (a) 1.6 s Rama's hand lifts toward the pyre. (b) 1.6 s the pyre wood, wide. (c) 4.3 s Rama's bowed head (breath gap 1.5 s), "he is as much mine as yours". | (a) macro, (b) wide, (c) slow push | - | breath; no music under (c) | - | New shot, existing parts | - | F |
| v97 | 12.06.1 to 12.07 @10:04 | 7.7 | compassion | L5 | M | riv g5 n1 P12a | H 7.7 s. (a) 4.4 s Rama and Vibhishana side by side before the pyre (two puppets, calm, eyes open), Rama's folded hands. (b) 3.3 s Vibhishana silhouette lights the pyre, THE SAME FRAMING as 01.00h; the flame touches sandalwood and a ghee ladle drips. Payoff of teaser 3. | (a) slow push, (b) the 01.00h camera | - | crackle starts; low gong; chime on the flame | E pays | New shot + PYRE (N5) | PYRE (N5) | F |
| v98 | 12.08.1 to 12.08.2 @10:11 | 6.0 | relief | L6 | W | akh g2 n0 P12b | COLOUR FLIPS UP to g2 gold for the first time since ch07. The Lanka gate hung with mango-leaf and marigold torans (Gate prop + toran decor), golden kalash on a stand, rows of diyas, rangoli. Then Lakshmana's bow (insert, 1.0 s). | crane up the gate, tilt to the kalash | - | bell; a thin warm pad enters; whoosh on the colour flip | - | New shot, existing parts | - | F |
| v99 | 12.09.1 to 12.10.2 @10:17 | 10.2 | joy | L5 L6 | I | akh g2 n0 P12b | H 10.2 s. (a) 2.0 s the golden pot from 07.11 now on a carved stand (same Pot, same camera as 07.11 stage b). (b) 2.4 s rows of diyas lit along a stair (diyas decor + DIYA x7). (c) 3.4 s the kalash tilts, water over his head, marigold garlands. (d) 2.4 s rakshasas and monkeys side by side (Army rak + vanar, silhouettes, taller). | (a) locked, (b) tilt up the stair, (c) low angle, (d) wide | - | bell; water (hiss low); cheer far | H pays (promise kept) | New shot, existing parts | - | F |
| v100 | 12.11 to 12.13 @10:28 | 9.5 | joy | L5 L6 | C | akh g2 n0 P12b | H 9.5 s. (a) 3.2 s the FOUR companions' faces (IND x4, mood smile, eyes open, flower petals falling): the same four as the sky. (b) 3.7 s hands offering a thali: curd, rice, sweets, flowers (THALI). (c) 2.6 s HANDOFF: the dusk sky of 01.00b, EMPTY of figures (the same camera). | (a) locked, (b) macro, (c) the 01.00b camera | - | choir swell; bell; silence on (c) | I pays; hands ch13 | New shot + THALI (N16) | THALI (N16) | F |
| v101 | 13.01 to 13.02.3 @10:37 | 11.4 | return | L1 L5 | W | akh g4 n1 P13 | H 11.4 s. (a) 2.9 s the five silhouettes slowly DESCEND from the dusk sky (the 01.00b camera). (b) 4.6 s five flames in a row, each flickers once as "पाँच बार" is said, then a sixth (dawn, gold). (c) 3.9 s a seventh: the diya flame fills the frame, the frame-0 diya. | (a) the 01.00b camera, (b) macro, (c) macro push | - | tick x5; chime on the sixth; drum_far on the seventh | A, B return; plant of five pays | New shot, existing parts | - | F |
| v102 | 13.03.1 to 13.04 @10:48 | 9.4 | reason | L2 | M | sab g6 n2 P13 | H 9.4 s. (a) 2.6 s a lit diya is carried out of a dark hall by one hand (VIB sil walking, DIYA in his hand, Lanka sab). (b) 3.4 s the dark hall behind him, the silent ministers (INDY sil). (c) 3.4 s Vibhishana at the pyre, hands joined, the thread on his wrist, face lit by the pyre (VIB close, eyes open). | (a) follow, (b) locked, (c) slow push | - | steps; low string; crackle | A closing; answers 08.10 | New shot, existing parts | - | F |
| v103 | 13.05 to 13.06.2 @10:58 | 6.2 | the verdict question | L1 L2 | S | sab g6 n2 P13 | D voice on 13.05. (a) 1.7 s two shadows on a wall: one LEAVING, one standing still. (b) 1.3 s a house-shaped shadow slowly tilts. (c) 3.2 s a man sits still inside it. | locked, a 4 percent push | - | drum_far on 13.05; silence on (c) | A | New shot, existing parts | - | F |
| v104 | 13.07.1 to 13.08.2 @11:04 | 8.4 | mirror | L4 L2 | W | home g5 n1 P13 | MIRROR 5, calm hold 8.4 s. THE SAME FRAMING as 04.09 stage (a): the doorstep at night, now the diya is LIT on the threshold, the gate open, fresh rangoli (DOORSTEP). (b) 4.0 s a hand hovers over the diya, reaches, the flame stays steady. Everyday, no cast face. | (a) the 04.09 camera, (b) slow push to the hand | - | bell at the lit diya; silence on "या छोड़ दोगे?" | J pays (unlit then lit); mirror 5 | New shot, existing parts | - | F |
| v105 | 13.09 @11:12 | 8.1 | sacred echo | L6 | I | home g5 n1 P13 + SHLOKA | CHANT 4 (8.1 s). Shloka card (pada 1 of 6.18.33, 5 words, in gold with gloss) in the TOP band; the scene scaled 0.76: the lit diya close (frame-0 framing) pulls back to the lit gate with fresh rangoli; hanging stars come on. | diya close pulls back to the gate over 8.1 s | - | chant over a warm pad, no sfx | F echo | New shot, existing parts | - | F |
| v106 | 13.10.1 to 13.10.2 @11:20 | 4.8 | warmth | L6 | W | akh g4 n1 P13 | THE END RHYME. THE SAME CAMERA as 01.00b / 01.00k: the five (VIB + 4 IND) now stand on solid ground at a lit gate, NOT silhouettes: faces warm, mood smile, eyes open; the diya burns on the threshold low-left exactly where frame 0 had it. | the 01.00b camera, tilted down 12 degrees | - | bell; low pad | B pays; end image | New shot, existing parts | - | F |
| v107 | 13.11.1 to 13.11.2 @11:25 | 5.6 | tease | L1 | S | void g5 n2 P13 | (a) 2.2 s a single arrow glowing in a dark sky (Arrow + glow). (b) 1.4 s ten shadow-heads in a row (TENHEADS), one by one. (c) 2.0 s the last image: the diya flame, frame-0 framing (low-left), copper dusk fading to black. Hold to the last frame. | (a) locked, (b) locked, (c) the 01.00a camera, held | अगली कहानी / NEXT STORY (last 1.0 s, lower left) | drum_far on the arrow; sting on the heads; silence on the last frame | N2 tease; frame 0 rhymes | New shot + TENHEADS (N8) | TENHEADS (N8) | F |


## 6. Shloka cards (4 chant passages, 6 shots; card always in the TOP band)
Rules from `FX-README.md` kept: while a shot has `shloka`, the scene is scaled to 0.76 and anchored to the bottom; the card owns the top 24 percent; **no title plate and no overlay text in the top band** (the frame-0 overlay is lower-left); the current word goes white-hot, its gloss teal, chanted words stay gold, coming words are dim; the card fades in 0.55 s and out 0.5 s per shot. Sandhi words are split into the chanting words as the chant says them. Times below are estimates by syllable count (33 syllables for the 9-word verse); **replace them with the real chant audio**. Set `cap` to empty for 01.00a, 07.04, 12.02 and 13.09 (the reference line is on the card) and `meaning: ''` on all four cards: the meaning is spoken in words right after each chant (07.05, 12.03, 13.01 to 13.08), so no repeat in the bottom subtitle line.
| Card | Shots | `ref` | Words (gloss) | Times (shot-local seconds) |
|---|---|---|---|---|
| 1, the plant (ch01) | v01 (words 1 to 5), v02 (words 6 to 9; words 1 to 5 gold at time 0) | `VALMIKI RAMAYANA, YUDDHA KANDA 6.18.33` | सकृदेव, प्रपन्नाय, तवास्मीति, च, याचते, अभयं, सर्वभूतेभ्यो, ददाम्येतद्व्रतं, मम, **gloss empty on purpose** (the plant: the gloss arrives at ch07) | v01: [0.3, 2.5, 4.7, 7.2, 7.7]; v02: words 6 to 9 at [0.0, 1.3, 4.1, 7.4]. Word 6 starts about 9.4 s, so cut v01 to v02 at the real silence of the pada break (the table says 9.8 s; move it to 9.4 s plus or minus 0.5 s) |
| 2, the payoff (ch07) | v53 (words 1 to 5), v54 (words 6 to 9) | `VALMIKI RAMAYANA, YUDDHA KANDA 6.18.33` | सकृदेव (only once), प्रपन्नाय (to one who takes refuge), तवास्मीति (I am yours, he says), च (and), याचते (and asks), अभयं (fearlessness), सर्वभूतेभ्यो (from all beings), ददाम्येतद्व्रतं (I give: this is the vow), मम (mine) | v53 (starts 313.0): [3.5, 5.5, 7.5, 10.0, 10.5]; v54 (starts 324.7): words 6 to 9 at [0.2, 1.7, 4.2, 7.2] |
| 3 (ch12) | v94 | `VALMIKI RAMAYANA, YUDDHA KANDA 6.109.25` | मरणान्तानि (ending at death), वैराणि (enmities), निर्वृत्तं (has been fulfilled), नः (our), प्रयोजनम् (purpose) | [0.6, 3.6, 5.5, 7.4, 8.0] (shot starts 580.0; the card is up for the silence tail to 591.5) |
| 4, the echo (ch13) | v105 | `VALMIKI RAMAYANA, YUDDHA KANDA 6.18.33` | the first five words of card 2 with the same glosses | [0.6, 2.4, 4.3, 6.6, 7.1] (shot starts 672.4) |
Pictures under the cards: card 1 = the diya, then the sky, then his face (v01, v02); card 2 = the same diya and the same upward tilt, this time it ends on Rama (v53) then a wide of the shore (v54); card 3 = a dark shore, the unlit pyre wood and one lone lamp (v94); card 4 = the lit diya pulling back to a lit gate (v105). A card never sits on a face; faces on chant shots are small or absent.

## 7. Mirror shots (viewer-directed lines; the picture becomes the viewer's own object, or a face looks at us)
| # | Shot | Line | What the viewer sees | Eyes |
|---|---|---|---|---|
| M1 | v09 | 01.00i.1 to 01.00i.2 (52.8 s) | a family doorway at night, a phone lit on the floor, one pair of chappals, a hand on the door frame hesitating | no face |
| M2 | v17 | 02.09 (96.6 s) | the family dinner table (reuse S73), elders looking at their plates; one chair is pushed back; the young diner (reuse S74, `gaze`) looks at the viewer | OPEN, to camera |
| M3 | v24 stages c and d | 03.07 (136.4 s) | a row of ministers looking at the floor, then one empty golden seat in a pool of light | silhouettes |
| M4 | v34 stages b and c | 04.10 (198.0 s) | a packed bag by a door, then a phone face down on a table | no face |
| M5 | v71 | 08.12 (432.3 s) | a phone with a family group chat, then "typing..." under a brother's name | no face |
| M6 | v104 | 13.07 to 13.08 (664.0 s) | the doorstep of v34 (same framing) now with the diya LIT; a hand hovers over it and reaches; the flame stays steady | no face |
Six mirror pictures plus one face that looks at us (M2). Each follows the beat that proves it (the script's rule).

## 8. The sag-point shot (v60 and v61, 370.5 to 380.9 s = 53.6 to 55.1 percent), planned first
The line before it (07.08 to 07.12) is the biggest swing so far: Rama gives safety to Ravana himself and crowns Vibhishana with sea water, so the viewer feels safe. The two shots below take that safety away in a picture:
1. **v60 (07.13.1, 3.9 s):** he is crowned, gold crown on a wet face, eyes open, in front of the sea; Lanka's towers are faint cut-outs on the far horizon (alpha .25); slow dolly in (zoom 1.1 to 1.6); the colour drains one grade at the end (g3 to g4, tone shifts from warm to cool). Pad thins, heartbeat starts.
2. **v61 (07.14 to 07.15, 6.5 s):** (a) 2.1 s, the crowned head from the side; on the wet sand behind it his own SHADOW is cast as a man leaving a house (a figure with a bundle walking toward a door: the silhouette puppet plus the `Door` prop, built as a shadow shape). (b) 4.4 s, hard cut to a golden THRONE in silhouette beside an EMPTY doorway, held for 4 s while the hanging lamps go out one by one (stars kind lamp fade). Silence on the cut, one low sting on (b).
Plant for it: the empty crown in a shadowed niche (v47 stage b, 06.09). Handoff picture: throne beside an empty doorway; ch08 answers with a cold grove (the test of the question).

## 9. Ladder in pictures (last shot of a chapter raises the question; first shot of the next answers it)
| Ch to ch | Last picture (handoff) | First picture of the next chapter (answer) |
|---|---|---|
| 1 to 2 | v11 stage b: Lanka's court gate, dark carved stone, torches | v12: the court itself, ministers boasting |
| 2 to 3 | v18 stage b: a bronze lamp, black smoke curls up | v19 and v22: dawn, a hawan kund whose smoke is wrong (the signs) |
| 3 to 4 | v27: the poison cup tips and spreads | v28: Ravana's pointing hand and its huge shadow |
| 4 to 5 | v35 stage b: Sugriva's face turned UP | v36: Sugriva points up, the monkeys raise trees |
| 5 to 6 | v42: the ring of faces around the fire, Rama in the middle | v43: Angada's face, then Sharabha's |
| 6 to 7 | v50: Rama's face, the council heads turn to him | v51: Rama's eyes turn (same framing, now gold light) |
| 7 to 8 | v61: a throne beside an empty doorway | v62: a cold fog grove, the test |
| 8 to 9 | v72: Indrajit's silhouette steps out of the fire glow | v73: Indrajit's face lit by that fire |
| 9 to 10 | v84: banners hang still, one drum | v85: Rama's arrow cuts the red sky |
| 10 to 11 | v88: Vibhishana walks toward the fallen king | v89: his hand on the cold armlet |
| 11 to 12 | v92 stage d: the pyre wood waiting | v93: Rama's calm face, a lamp; then the chant |
| 12 to 13 | v100 stage c: the dusk sky of frame 0, EMPTY of figures | v101 stage a: the five silhouettes descend into it |
| 13 to next film | v107: a glowing arrow in a dark sky, then ten shadow-heads | (next film: Ravana's last day) |


## 10. Motif table (each payoff repeats its plant's framing exactly: same camera, same position)
| Motif | The one picture | Plant | Payoffs |
|---|---|---|---|
| **The diya** (persistent object) | a diya, low-left, flame lit or unlit, gold on dark | v01 (lit, frame 0), v05 (three diyas), v10 (unlit, split frame), v34 (unlit on the doorstep) | v39 (still unlit, same doorstep framing), v52 (Rama puts one on the sand), v53 (the frame-0 camera again, lit again), v56 (lit beside the bow), v69 (the doorstep pot cracks), v70 (five cold lamps), v95, v99 (rows lit), v102 (carried out of the dark hall), v104 (the doorstep, now LIT), v105, v106 (burning on the threshold low-left, exactly frame 0's place), v107 (the last picture) |
| **Five silhouettes in the sky** | wide copper sky, five dark shapes, one with a raised mace | v02, v03 | v11 (wider), v35 and v37 (back to the sky), v58 stage b (they land), v101 stage a (they descend), v106 (the same camera, now lit people on solid ground) |
| **Four faces** (companions) | four heads in a row | v45 stage a | v64 (four armed silhouettes in the sky's arrangement), v100 stage a (four smiling faces, petals) |
| Sugriva's face turned up | close, fist, the same framing | v04 stage a | v35 stage b, v41 stage a |
| Sand banyan | a fingertip draws a banyan in wet sand, macro | v07 | v66 stage c (same framing, then a small flame) |
| Pyre torch | a silhouette lowers a torch to sandalwood logs | v08 | v97 stage b (same framing) |
| Sacred thread on his wrist | joined hands, thread | v14 | v31 stage b, v80 stage a |
| Palm-leaf folio and a finger | macro of a folio, finger on the lines | v29 | v87 (same framing, later telling) |
| Five times (the same sentence) | flames flicker once each | v16 | v101 stage b (five flames, then a sixth, then a seventh = the diya) |
| Ten head-shadows | ten dark heads on the wall | v25 | v82 stage b, v107 stage b |
| Golden pot | the pot from the sea, macro | v59 stage b | v99 stage a (now on a carved stand) |
| Crown, throne | an empty crown in a niche | v47 stage b | v61 (throne beside an empty doorway) |
| The doorstep | door, gate, rangoli, diya | v34 stage a | v39 stage b, v69, v104 |

## 11. Interrupt check (every 40 s window; at least two cuts in each, average 6)
| Window (s) | Shots starting | What interrupts |
|---|---|---|
| 0 to 40 | v01 to v06 | diya macro > tilt to sky > his face > five shadows > monkeys with trees > Sugriva > hands > three diyas, overlay at 0.3 s, shloka card |
| 40 to 80 | v07 to v14 | Rama calm face, sand banyan, pyre torch, family doorway (mirror), split frame, Lanka gate, court, his face, open palm and spears |
| 80 to 120 | v15 to v21 | sea and tiny leap, five flame flickers, dinner table (mirror) to dawn, bronze lamp smoke, jharokha and priests, a bow, a grove with a bird |
| 120 to 160 | v22 to v28 | hawan smoke, three omen hits, crows and vultures, ten shadows (D), a walk out, poison cup, Ravana's huge shadow |
| 160 to 200 | v29 to v34 | folio and finger, laddus, bare lamp, arrow in an eye, lift-off, doorstep with bag and phone (mirror) |
| 200 to 240 | v35 to v41 | back to the sky, trees raised, five against clouds, far window, doorstep again, camp-fire whisper, rope |
| 240 to 280 | v42 to v47 | ring of faces, Angada and Sharabha, Jambavan and Mainda, four faces, eyes, crown in a niche |
| 280 to 320 | v48 to v53 | crown on a rock, four at the sea, Rama, his eyes turn, lamp on sand, chant 1 with the card slide-in |
| 320 to 360 | v54 to v58 | chant 2, blessing, bow plus Sugriva's eyes, "even Ravana", flame upright then five land |
| 360 to 400 | v59 to v65 | coronation, SAG v60 and v61, cold grove, Rama in a lap, four armed silhouettes, certain face |
| 400 to 440 | v66 to v72 | sand map, Indrajit before fire, quiver, cracked pot, five cold lamps, group-chat phone (mirror), nephew steps out |
| 440 to 480 | v73 to v79 | nephew's face, pillar and fist, over-shoulder, eyes, bow pushed down, coin bangle door, Lanka cut-outs |
| 480 to 520 | v80 to v86 | "my brother", arrow and fallen bow, empty seats, red sky, banners, arrow in a red sky, black cut and fallen chariot |
| 520 to 560 | v87 to v91 | folio (3 stages), footsteps, armlet and crown and weeping, five chariots, chariot burns |
| 560 to 600 | v92 to v96 | bow lowered and pyre wood, Rama's face, chant 3, lamp, pyre wide |
| 600 to 640 | v97 to v101 | Rama and Vibhishana, pyre lit, colour flip to the gold gate, rows of diyas and kalash, four faces, five descend |
| 640 to 680 | v102 to v105 | diya carried out, two shadows, doorstep mirror, chant 4 |
| 680 to 691 | v106 to v107 | five on the ground, arrow and ten heads, last diya |

## 12. Audio plan (sound design brief for `tools/make_film_audio.py`; the editor writes the cue sheet from this)
Beds use the tool's moods (`dread`, `unease`, `grief`, `wonder`, `guilt`, `fury`, `room`, `strings`, `relief`, `hope`, `devotion`). Chants are on the voice track, so the music is already ducked under them by the tool's sidechain; **no hard mute under a chant**. Silences use `mutes`. Cue format is `[line id, offset s, event, gain, duration]`; the offsets are from the line start. Events used are only the tool's: drum_far, clink, chime, bell, gong, whoosh, hiss, thud, roar_boom, sting, crackle, tick, drip, paper, exhale, creak, groan, steps, choir, heartbeat.
| Ch | Bed (mood) and bed cuts | Cues (line id, offset, event, gain) | Silences and breath gaps |
|---|---|---|---|
| 1 | dread, low and thin under the chant | 01.00a +0.4 bell .45; 01.00b +2.0 drum_far .5; 01.00c.2 +0.0 thud .4; 01.00d.2 +0.5 chime .35; 01.00e +0.1 tick .5; 01.00e +1.2 tick .5; 01.00e +2.3 tick .5; 01.00h +0.4 crackle .4 (4 s); 01.00j.1 +0.0 whoosh .4; 01.00l +0.8 creak .4 | the chant plays alone at the start; silence on 01.00j.2 |
| 2 | unease | 02.01.2 +0.0 crackle .3 (4 s); 02.05.1 +0.3 whoosh .4; 02.07.2 +0.0 tick .5; 02.08.1 +0.0 tick .5; 02.08.1 +0.4 tick .5; 02.08.2 +0.0 tick .5; 02.08.2 +0.9 tick .5 plus drum_far .6 (the 5th flicker, 95.8 s); 02.10.2 +0.2 bell .4; 02.11.2 +0.5 drip .35 | silence on 02.09.2 (the mirror question, 1.0 s) |
| 3 | dread; bed cuts `fury` at 03.08.1, back to `dread` at 03.09.1 | 03.01.2 +0.3 bell .4; 03.04.1 +0.3 hiss .35 (3 s); 03.05.1 +0.2 drip .35; 03.05.2 +0.2 groan .35; 03.05.3 +0.2 sting .3; 03.06.1 +0.3 sting .3; 03.08.1 +0.4 roar_boom .5; 03.08.2 +0.3 steps .35; 03.10 +0.3 drip .35; 03.10 +2.0 heartbeat .5 (3 s) | 0.5 s silence on 03.07.2 end; the black cut at the end of 03.10 |
| 4 | grief (strings); bed cuts `dread` at 04.08.1, back to `grief` at 04.10.1 | 04.01.1 +0.3 roar_boom .45; 04.03.2 +1.3 chime .3; 04.07 +1.0 whoosh .3; 04.08.1 +0.0 thud .6; 04.08.2 +0.2 whoosh .5; 04.08.2 +0.4 drum_far .6; 04.10.2 +1.0 tick .3; 04.11.2 +0.3 drum_far .4; 04.02 +2.8 paper .25 | silence on 04.09 (the unlit diya, 4.9 s: no bed, only room tone) |
| 5 | unease | 05.01.1 +0.2 drum_far .5; 05.01.2 +0.3 drum_far .5; 05.02.2 +0.2 exhale .3; 05.05 +0.5 crackle .3 (5 s); 05.06.2 +0.2 whoosh .3; 05.07.2 +0.2 creak .3; 05.08.1 +0.0 crackle .3 (6 s) | 1.0 s silence on 05.08.2 |
| 6 | room (fire) at 06.01; bed cut `strings` at 06.06.1 (trust) | 06.01 +0.0 crackle .3 (12 s); 06.01 +3.1 tick .3; 06.03 +3.2 tick .3; 06.05.1 +0.0 drum_far .6; 06.09 +3.4 chime .4; 06.10.1 +0.3 thud .3; 06.11.1 +0.2 hiss .15 (6 s, waves); 06.12 +0.3 exhale .3 | 0.5 s silence on 06.06.1; silence on 06.09 |
| 7 | wonder (pad); bed cut `guilt` at 07.14 | 07.01.1 +0.0 chime .3; 07.02.2 +0.5 bell .4; 07.04 +0.0 bell .5; 07.04 +15.4 drum_far .5; 07.08.1 +0.0 drum_far .7; 07.09.2 +0.0 drum_far .7; 07.10.1 +0.3 thud .4; 07.12.2 +0.2 choir .5; 07.13.1 +0.5 heartbeat .5 (6 s); 07.15 +0.0 sting .45 | NO music on 07.06 (the breath, 1.5 s); 1.5 s silence after 07.08.2; silence on the cut at 07.15 |
| 8 | dread (cold, no melody) | 08.01.1 +0.0 hiss .15 (10 s, wind); 08.02.2 +1.0 drip .3; 08.03.1 +0.2 steps .35; 08.05.2 +0.5 paper .2; 08.06.2 +1.0 chime .3; 08.07.2 +0.2 roar_boom .4; 08.09.1 +1.2 thud .4; 08.12.1 +1.0 tick .3; 08.12.2 +0.5 tick .3; 08.13.2 +0.3 drum_far .5 | silence on 08.10 |
| 9 | guilt; bed cut `fury` at 09.08.1, back to `guilt` at 09.09.1 | 09.01.2 +0.2 thud .4; 09.03.1 +0.5 creak .3; 09.05 +0.0 drum_far .6; 09.07.2 +0.0 tick .4; 09.07.2 +1.5 tick .4; 09.07.2 +3.0 tick .4; 09.08.1 +0.0 roar_boom .5; 09.10.1 +0.0 whoosh .4; 09.10.2 +0.3 thud .35; 09.12.1 +0.5 heartbeat .4 (6 s) | 1.0 s silence after 09.05; 0.9 s after 09.08.2 |
| 10 | chapter mood `fury` (10.01); bed cut `dread` at 10.02 | 10.01 +0.0 whoosh .5; 10.01 +1.0 roar_boom .7; 10.02 +0.2 thud .6; 10.03 +4.0 paper .25; 10.04 +0.1 chime .3; 10.05.1 +0.3 steps .35; 10.05.2 +0.2 gong .3 | 1.5 s silence, no bed, on 10.02 |
| 11 | grief (strings) | 11.04.1 +0.5, +2.0, +3.5, +5.0, +6.5 drum_far .5 each (one per name); 11.05.1 +0.0 hiss .2; 11.05.2 +0.8 gong .35; 11.07.1 +0.0 exhale .3; 11.08.2 +2.0 crackle .25 (3 s) | silence on 11.03.2 end |
| 12 | strings at the pyre; bed cut `relief` at 12.08.1 | 12.02 +0.0 bell .4; 12.02 +9.6 bell .4; 12.03 +0.6 chime .35; 12.07 +0.0 crackle .4 (6 s); 12.07 +0.4 gong .35; 12.08.1 +0.0 whoosh .4; 12.08.1 +0.5 bell .5; 12.10.1 +0.5 hiss .2 (2 s); 12.11 +0.0 choir .45; 12.12 +0.3 bell .4 | silence on 12.05 (1.5 s); 1.8 s of silence after the chant tail |
| 13 | hope; bed cuts `unease` at 13.05 and back to `hope` at 13.07.1, `relief` at 13.10.1 | 13.02.2 +0.6, +1.2, +1.8, +2.4, +3.0 tick .4 each (five flames); 13.02.2 +4.0 chime .35; 13.02.3 +0.0 drum_far .5; 13.05 +0.0 drum_far .6; 13.07.1 +0.0 bell .5; 13.11.1 +0.0 drum_far .5; 13.11.2 +0.0 sting .4 (11 cues, the five ticks are one beat) | 1.0 s silence on 13.08.2; the last 1.4 s of the film: silence |
`mutes` list (music dips 97 percent): [07.06 +0.0 to 07.06 end], [10.02 +0.0 to 10.02 end], [12.05 +0.0 to 12.05 end], [07.14 +2.1 to 07.15 +0.0], [09.08.2 +2.3 to 09.08.2 end], [13.11.2 +2.0 to 13.11.2 end]. One drum per hit line (02.08, 06.05, 07.09, 09.05): never two drums in one second. Music sits under the voice by the tool's sidechain; the chants are never ducked below the voice.


## 13. New pieces (none is a rig feature: each is a few rects, circles or paths, or an existing part reused), reuse map, build order
Effort S = under one hour. Total about 19 pieces of S (about a day and a half). "Shots" = shots whose New assets column names it.
| # | Piece | Built from | Shots tagged | Effort |
|---|---|---|---|---|
| N2 | DIYA `{lit 0..1}` | half-ellipse bowl, flame path of `Torch` and `Lamp`, a glow circle; unlit = no flame, a faint wick | 7 tagged, appears in 15 | S |
| N1 | MACE | rect and circle, the same shape the `hanu` mace uses | 3 | S |
| N5 | PYRE | six rounded rects (logs), `Flame` from `stage/fx`, `Ladle` reuse | 3 | S |
| N6 | PHONE | rounded rect, screen glow, avatar circles, three pulsing dots | 3 | S |
| N9 | GOPURAM and BIRDS | five stacked trapezoids; V-shaped bird paths circling by sine | 3 | S |
| N12 | EYE (macro) | the rig's eye shapes enlarged, a tear path, arrows reflected in the iris | 3 | S |
| N8 | TENHEADS | ten circles with the crest triangles of `ravan`, one dark fill | 3 | S |
| N14 | TREES (raised like spears), N14b SPEARS | `SoftTree` rotated and thin; lines | 2 + 1 | S |
| N4 | SANDDRAW | the palm and fingertip of `LoneFlame`, an animated dashed path of the `banyan` icon, a small flame | 2 | S |
| N10 | FOLIO | cream rounded rect with lines, the fingertip ellipse of `LoneFlame` | 2 | S |
| N3 | DOORSTEP | `Door`, DIYA, the `rangoli` decor strip, two gate posts | 2 | S |
| N17 | LANKACUT | stacked gopuram towers as one black cut-out at low alpha | 2 | S |
| N11 | POISONCUP | a cup path rotating, a growing ellipse | 1 | S |
| N13 | PLATTER | circles | 1 | S |
| N7 | BAG | rounded rect and a strap path | 1 | S |
| N15 | CHAPPALS | two small rounded shapes | 1 | S |
| N16 | THALI | a plate circle and four bowls | 1 | S |
| N18 | SPLIT | a divider line and two panels | 1 | S |
**Reuse map (Indrajit film shots):** S11 (hawan flame and ladle pieces) in v22; S22 (Ravana in the dim hall, empty seats) in v12 and v82; S23 (a man walks into the hall; over-the-shoulder) in v12, v20; S28 (chariot, fallen) in v85, v86; S29 (two men walk with torches through the fallen) in v26, v88; S33 (silhouette before the fire) in v67; S37 (the grove with the banyan) in v62; S16 (Indrajit close) in v73; S39 (Rama lying, Lakshmana hugging) in v63; S42 (Rama close) in v06; S43 (scroll icon in the grove) in v29, v87; S45 (Vibhishana close in the hall) in v28; S62 (arrow storm) in v85; S73 and S74 (dining room, young diner) in v17. Reused from `stage/props.tsx` and `props2.tsx`: Gate, Arrow, LyingBow, Army, Fallen, Chariot, Pot, GoldSeat, Smoke, AltarClose, HangIcon (crown, flag, sword, scroll, banyan), Particles (petals, coins).
**Build order (rough pass first):** DIYA, DOORSTEP, MACE, GOPURAM and BIRDS, TENHEADS, SANDDRAW, PYRE; then the three hero builds: **v01 and v02 (chant opening)**, **v33 (the lift-off)**, **v60 and v61 (the sag)**; then the presets P01 to P13 on every shot; then the cards (section 6). If a piece is late, use a plain circle in its place (all rows marked F work that way).

## 14. Risks and engine limits found in the code (said straight)
1. **Moods:** `SoftShot.tsx` maps only neutral, calm, smile, smirk, angry, sad, fear, wonder. `joy`, `worry` and `grit` (used by the Indrajit shots) silently become `calm`; `angry` with brow 1.8 becomes `grit`, and `angry` with shake 4 or more becomes `shout`. This plan uses only the 8 that work, so nothing is lost; I did not touch the code.
2. **No seated pose** in the rig: "Rama seated on kusha grass" (script `see`) is planned as Rama standing with a low camera and kusha grass in the foreground (v50). **No back view**: walking away uses a silhouette (v26, v69, v103).
3. **The four vanara counsellors look alike** (same `hanu` head, only cloth, scale and head tilt differ). They are always lit from below and named by their lines (v43, v44, v45), so the viewer is told who speaks; this is the weakest likeness in the film. A fix would need a new face feature, which I did not plan (Decision 4).
4. **ShlokaCard fades per shot** (in 0.55 s, out 0.5 s). A chant that spans two shots gets a small blink at the cut. I cut at the natural verse break (pada break) so the blink reads as a page turn (v01 to v02, v53 to v54). Cards 3 and 4 are single shots.
5. **`sil` puppets use one flat dark colour**; `glow` still lights their edges only through the back glow layer. For the five in the sky this is the look wanted (black shapes against copper).
6. **Lanka hall** (`sab`) reads as dark stone only at n1 or more with the dark decor tint; at n0 it looks like a bright Ayodhya hall. All Lanka shots are n1 to n3 (v12 to v14, v19 to v21, v25 to v28, v82, v102, v103).
7. **The overlay text in the first seconds** sits lower-left because the top band is the card's. It is 4 words or fewer. The only other overlay is the last "अगली कहानी / NEXT STORY".
8. **Long holds:** 19 shots run 8.1 to 11.7 s. The worst for retention are the two folio shots (v29, 7.8 s; v87, 11.0 s). Fallback: cut stage (b) of v87.
9. **Later-layer lines** (the kick 04.02 to 04.03 and the navel nectar 10.03 to 10.04) are pictured as one folio insert each; if the owner cuts them (script Decision 4), delete v29 and v87 and the film is 19 s shorter.

## 15. Pace checks (script-checked on the generated table)
| Check | Result |
|---|---|
| No two neighbouring shots of the same type | pass (0 pairs) |
| Close-ups or inserts at least 25 percent | pass: 49 of 107 (46 percent): C 22, I 27 |
| No shot over 12 s | pass: longest 11.7 s (v53, a chant); 19 shots between 8.1 and 11.7 s are calm holds with 3 or 4 stages each |
| At least one text overlay in the first 10 s | pass: 0.3 s |
| At least 6 silhouette or black cuts in the dread chapters | pass: 9 silhouette shots (v03, v08, v10, v25, v33, v79, v82, v86, v88) plus black cuts at the end of v27 and the start of v86 |
| Longest same-set run 90 s | pass: 79 s (`riv`, v51 to v61, ch07) |
| First 15 s has at least 3 different shots | pass: flame, sky, face (section 3C) |
| Pattern interrupt every 20 to 40 s | pass: every 40 s window has at least 2 cuts (average 6; section 11) |
| An insert every 30 to 45 s | pass: 27 inserts, one every 26 s on average |
| Neighbouring poses differ | pass (section 3D) |
| Every set carries 3 to 7 decor items | pass (section 4) |
| Same effects mix across a chapter, changed at the boundary | pass (P01 to P13) |

## 16. 9:16 notes (not planned here; the task says 9:16 is not needed)
If Shorts are cut from this film: faces stay in the centre column; overlay text sits above the 260 px subtitle zone; the shloka card uses the Short scale 0.78 and 2 rows; best Short candidates are v01 to v03 (chant opening and the five in the sky), v57 to v58 ("even Ravana"), v60 to v61 (the sag), v76 (my nature), v97 (the last rites). The diya framing (low-left) moves to the centre-bottom column on 9:16.

## 17. Playbook section 9 checklist
- [x] First frame works muted (diya, copper dusk, card, overlay at 0.3 s)
- [x] Frame 0 equals the thumbnail's world (copper, black, lamp gold; v02 is the thumbnail picture)
- [x] Emotion per chapter mapped to camera, grade and puppets (section 4 and the shot table)
- [x] Colour script, motif table, mirror shots (6 plus 1 face), sag-point shot present (sections 4, 10, 7, 8)
- [x] No two neighbours of the same type; interrupts at least twice in every 40 s (section 11, 15)
- [x] Faces on key lines (22 close-ups); reactions after big lines (v57 stage b Sugriva stunned, v59 stage a his tears); silhouettes for dread and armies (17)
- [x] Culture and place correct: Lanka = dark carved stone, torches, smoke (sab n1 to n3 with dark decor); shore = riv/akh with kusha, camp-fires; Nikumbhila = a cold banyan grove; coronation = torans, kalash, diyas, rangoli; no Mahabharat hall
- [x] Every payoff repeats its plant's framing (section 10)
- [x] Audio plan with drone, hits and silences (section 12)
- [x] End image rhymes with frame 0: v107 stage c is the same diya in the same place (v106 is the same camera as v03)
Plus the 2026-11-15 additions: chant opening with the card in the top band (section 6), effects mix per chapter (section 4), decor mix per chapter (section 4), ladder in pictures (section 9), sag-point shot (section 8), mirror shots (section 7).

## 18. Build lines (one per shot, for the editor)
`SHOT|first line id|start s|voice s|type|set|grade g|nite n|fx preset|card`. Sets: akh = field and shore sky, sab = hall (Lanka dress), riv = shore, grv = grove, home = doorstep and dining room, void = sky and black. Where two shots share a first line id (v01 and v02, v53 and v54, v94 and v95), use the start time.

```
v01|01.00a|0.0|9.8|I|akh|4|1|P01|shloka
v02|01.00a|9.8|9.9|C|akh|4|1|P01|shloka
v03|01.00b|19.7|7.9|S|akh|4|1|P01|-
v04|01.00c.2|27.6|7.1|C|akh|4|1|P01|-
v05|01.00e|34.7|3.5|I|void|4|0|P01|-
v06|01.00f|38.2|5.0|C|riv|3|0|P01|-
v07|01.00g|43.1|4.5|I|grv|5|2|P01|-
v08|01.00h|47.6|5.2|S|akh|5|2|P01|-
v09|01.00i.1|52.8|3.9|I|home|6|2|P01|-
v10|01.00j.1|56.6|4.6|S|void|5|2|P01|-
v11|01.00k|61.3|6.9|W|akh|4|1|P01|-
v12|02.01.1|68.2|4.5|M|sab|5|1|P02|-
v13|02.02.2|72.7|6.3|C|sab|5|1|P02|-
v14|02.04.1|79.0|4.1|I|sab|5|1|P02|-
v15|02.05.1|83.2|6.5|W|riv|6|1|P02|-
v16|02.07.1|89.7|6.9|I|void|5|1|P02|-
v17|02.09.1|96.6|7.8|M|home|6|2|P02|-
v18|02.11.1|104.4|4.7|I|sab|5|1|P02|-
v19|03.01.1|109.1|4.6|W|sab|3|2|P03|-
v20|03.02|113.7|5.0|M|sab|5|2|P03|-
v21|03.03.1|118.7|4.1|W|grv|5|2|P03|-
v22|03.04.1|122.9|4.1|I|sab|5|3|P03|-
v23|03.05.1|127.0|4.9|C|void|6|3|P03|-
v24|03.06.1|131.8|8.0|W|sab|6|3|P03|-
v25|03.08.1|139.8|7.6|S|sab|6|3|P03|-
v26|03.08.2|147.4|6.6|M|sab|6|2|P03|-
v27|03.10|154.0|3.9|I|sab|6|3|P03|-
v28|04.01.1|157.9|4.7|M|sab|5|2|P04|-
v29|04.02|162.7|7.8|I|grv|5|2|P04|-
v30|04.04|170.5|5.6|C|sab|5|2|P04|-
v31|04.05.2|176.1|6.8|I|home|6|2|P04|-
v32|04.07|182.8|6.2|C|sab|5|2|P04|-
v33|04.08.2|189.0|4.1|S|akh|4.5|1|P04|-
v34|04.09|193.1|10.0|I|home|6|2|P04|-
v35|04.11.1|203.1|5.5|W|akh|4.5|1|P04|-
v36|05.01.1|208.6|5.6|M|akh|5|1|P05|-
v37|05.02.1|214.3|5.0|W|akh|5|1|P05|-
v38|05.03.1|219.3|5.8|C|akh|5|1|P05|-
v39|05.04.1|225.1|4.6|I|home|6|2|P05|-
v40|05.05|229.8|6.0|W|akh|5|1|P05|-
v41|05.07.1|235.8|4.6|C|akh|5|1|P05|-
v42|05.08.1|240.4|6.2|W|akh|6|1|P05|-
v43|06.01|246.5|6.3|C|akh|6|1|P06|-
v44|06.03|252.8|6.4|M|akh|6|1|P06|-
v45|06.05.1|259.2|10.2|W|akh|6|1|P06|-
v46|06.07.1|269.4|6.1|C|akh|6|1|P06|-
v47|06.08|275.4|9.0|I|akh|6|1|P06|-
v48|06.10.1|284.4|5.6|W|akh|6|1|P06|-
v49|06.11.1|290.0|7.4|S|riv|6|1|P06|-
v50|06.12|297.5|4.0|M|akh|6|1|P06|-
v51|07.01.1|301.5|6.3|C|riv|3|0|P07|-
v52|07.02.1|307.7|5.2|M|riv|3|0|P07|-
v53|07.03.2|313.0|11.7|I|riv|3|0|P07|shloka
v54|07.03.2|324.7|8.4|W|riv|3|0|P07|shloka
v55|07.05.1|333.1|7.0|M|riv|3|0|P07|-
v56|07.06|340.1|8.0|I|riv|3|0|P07|-
v57|07.08.1|348.1|5.9|C|riv|3|0|P07|-
v58|07.09.1|354.0|6.7|W|riv|3|0|P07|-
v59|07.11|360.7|9.8|M|riv|3|0|P07|-
v60|07.13.1|370.5|3.9|C|riv|3|0|P07|-
v61|07.14|374.4|6.5|S|riv|4|1|P07|-
v62|08.01.1|380.9|5.9|W|grv|6|3|P08|-
v63|08.02.1|386.8|4.9|M|akh|6|2|P08|-
v64|08.03.1|391.7|4.1|S|akh|6|2|P08|-
v65|08.04.1|395.8|4.4|C|akh|6|2|P08|-
v66|08.05.1|400.2|7.6|I|grv|6|3|P08|-
v67|08.07.1|407.8|6.1|S|grv|6|3|P08|-
v68|08.08.1|414.0|4.3|C|akh|6|2|P08|-
v69|08.09.1|418.2|6.4|I|home|6|2|P08|-
v70|08.10|424.6|7.7|W|sab|6|2|P08|-
v71|08.12.1|432.3|4.9|I|home|6|2|P08|-
v72|08.13.1|437.2|6.1|S|grv|6|3|P08|-
v73|09.01.1|443.3|4.4|C|grv|5|2|P09|-
v74|09.02.1|447.8|5.4|I|grv|5|2|P09|-
v75|09.03.2|453.2|6.4|M|grv|5|2|P09|-
v76|09.04.2|459.5|5.8|C|grv|5|2|P09|-
v77|09.06.1|465.3|6.5|M|grv|5|2|P09|-
v78|09.07.1|471.8|6.5|I|home|6|2|P09|-
v79|09.08.1|478.3|7.7|S|akh|4.5|1|P09|-
v80|09.09.1|486.0|5.1|C|grv|5|2|P09|-
v81|09.10.1|491.1|7.2|I|grv|5|2|P09|-
v82|09.12.1|498.3|6.8|S|sab|6|3|P09|-
v83|09.13.1|505.1|2.7|W|akh|4|1|P10|-
v84|09.13.2|507.8|5.5|I|akh|4|1|P10|-
v85|10.01|513.3|5.0|W|akh|4|1|P10|-
v86|10.02|518.4|3.7|S|akh|4|2|P10|-
v87|10.03|522.1|11.0|I|grv|4|2|P10|-
v88|10.05.1|533.1|4.5|S|akh|4|2|P10|-
v89|11.01|537.6|11.3|C|riv|5|1|P11|-
v90|11.04.1|548.8|7.4|S|akh|5|1|P11|-
v91|11.04.2|556.2|11.0|W|void|5|1|P11|-
v92|11.07.1|567.2|10.7|M|riv|5|1|P11|-
v93|12.01.1|577.9|2.1|C|riv|5|1|P12a|-
v94|12.02|580.0|11.5|W|riv|5|1|P12a|shloka
v95|12.02|591.5|4.8|I|void|5|1|P12a|-
v96|12.04.1|596.3|7.4|W|riv|5|1|P12a|-
v97|12.06.1|603.7|7.7|M|riv|5|1|P12a|-
v98|12.08.1|611.4|6.0|W|akh|2|0|P12b|-
v99|12.09.1|617.4|10.2|I|akh|2|0|P12b|-
v100|12.11|627.6|9.5|C|akh|2|0|P12b|-
v101|13.01|637.1|11.4|W|akh|4|1|P13|-
v102|13.03.1|648.5|9.4|M|sab|6|2|P13|-
v103|13.05|657.9|6.2|S|sab|6|2|P13|-
v104|13.07.1|664.0|8.4|W|home|5|1|P13|-
v105|13.09|672.4|8.1|I|home|5|1|P13|shloka
v106|13.10.1|680.5|4.8|W|akh|4|1|P13|-
v107|13.11.1|685.3|5.6|S|void|5|2|P13|-
```

## Decisions (Hinglish, har ek mein ek option chuno; aakhri mein free-text)
1. **Chant card ka gloss (ch01):** (a) ch01 mein gloss khaali, ch07 mein bharo (jaisa plan hai: verse ek plant hai) / (b) ch01 mein hi gloss do / (c) ch01 mein card hi nahi, sirf ch07 mein. Suggestion: ____
2. **Frame 0:** (a) jalta diya, phir aasman tak tilt, phir uska chehra (plan; mute par bhi chalta hai) / (b) kaala screen, phir diya jalta hai (script ka `see`) / (c) paanch parchhaiyan seedhe wide mein. Suggestion: ____
3. **Lambe holds (19 shots, 8.1 se 11.7 s):** (a) jaise hain, har ek mein 3 ya 4 cuts / (b) laat aur naabhi wali dono asides (v29, v87) kaat do, film 19 second chhoti / (c) chaar aur cut-ins jodo taaki koi hold 10 s se upar na ho. Suggestion: ____
4. **Naye chhote props (19):** (a) render se pehle sab banao (lagbhag derh din) / (b) sirf 6 core banao (DIYA, DOORSTEP, MACE, GOPURAM+BIRDS, TENHEADS, PYRE), baaki fallback / (c) 4 vanar chehron ko alag dikhane ke liye ek naya chehra feature (engine change, alag yes chahiye). Suggestion: ____
5. **Timeline ke 3 galat hisse (03.06.2 se 03.07.2, 09.04.1 se 09.08.2, 12.01.1 se 12.01.2):** (a) build se pehle audio dobara split karo / (b) meri word-count wali timing par build karo, baad mein theek karo / (c) jaise hai chhodo. Suggestion: ____
6. **Ye file:** (a) Reviewed mark karo / (b) Open rakho. Suggestion: ____

Free-text slot: ____
