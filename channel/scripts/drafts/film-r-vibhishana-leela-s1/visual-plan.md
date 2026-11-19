# film-r-vibhishana-leela-s1: visual plan (Short 1, Vibhishana Leela)

Visual director, draft 1, 2026-11-19. Text only: no code, no voice call, no render. Built on `draft.md` revision 1 (auditor PASS 18/20) and `script.json`. Voice is FINAL (owner-approved 2026-11-19): timing comes from `channel/studio/public/film-r-vibhishana-leela-s1/timeline.json`, not from script estimates. The editor builds from this file.

## 0. Inputs and timing

- Voice: 0.32 to 93.06 s, 24 lines. Shared Shorts outro (`LeelaShortOutro`, 4.5 s): 93.06 to 97.56 s. Total 97.56 s, inside the 85 to 98 s rule.
- Picture window of a line = previous line's `next` to its own `next` (same rule as the parent film).
- Real scene starts (draft estimates replaced): s4 stain 44.35 s (draft said 0:43), s5 father 58.84 s (0:59), s6 sky 75.67 s (1:14 in draft, real is 1:16), outro 93.06 s.
- Word landings below are estimates by word position inside each line (about +/-0.4 s). The editor checks them against the real audio.
- Reuse from the parent film `channel/studio/src/leela/films/VibhishanaFilm.tsx`: presets and slots, `Orb` with a Figure inside, round inset window, the chant card layout, mace rule (`itemR: gada` on mace shots; seated and kneeling figures put items aside), `HandsThread`, `DiyaMacro`, `EyeArrows`, mats for ground sitters. Places: `LankaSabha`, `ShoreCamp`, `SeaDusk`. Themes: `ThemeBackdrop`.

## 1. One idea and the persistent object

- Idea: the word "stain" against the word "father". The picture shows the mace in his hand, and it never rises.
- Persistent object: the mace (gada) in Vibhishana's hand. Planted in the hook (S02), grabbed (S15), grounded (S20), lying beside his joined hands (S25).
- Second picture: the joined hands (fold). Frame 0 (S01), then the insert (S07), then the same hand closes on the mace (S15), then the end (S25, S26).
- Candidates considered: (A) the mace, chosen. (B) joined hands alone: too quiet for the war chapter. (C) Ravana's pointing hand: used as the left half of the split at the end.

## 2. Frame 0 (cover, PRINCIPLES 43)

- S01, 0.00 to 0.30 s on screen. Vibhishana `fold` (joined hands), faces right, left of centre (world x 640). Ravana on the throne (`sitThrone`, angry variant), ten heads, faces left, x 960. Both large, zoom about 1.4, camera centred at about x 800 so both heads sit inside the centre column.
- Title plate, top band (canvas y about 170 to 430): Devanagari `कलंक कहा, पिता माना` large, English `Ravana called Vibhishana a stain. He called Ravana father.` in two smaller lines below. Plate fades out 3.5 to 3.8 s.
- Works on mute. No curtain, no black, no empty sky: carved pillars, unlit diya stands and hanging lamps behind.
- Frame 0 must match the film's approved thumbnail B world (`VibLeelaThumbB`). Editor checks by eye.

## 3. Colour script, effects, decor, sound (per chapter)

| Chapter | Lines | Time (s) | Theme | Grade and light | Effects | Decor (3 to 5 per shot, low contrast) | Camera job |
|---|---|---|---|---|---|---|---|
| ch1 hook | 01.01, 01.02 | 0.00-9.44 | talk | warm amber court light | dust, warm back-glow, vignette, grain. No fire | carved pillars with unlit diya stands, hanging lamps, jharoka arch, lotus border at floor edge | cover, push onto the face on "पिता", orb, push into the fist |
| ch2 shloka | 01.03 | 9.44-26.41 | divine | gold and violet halo | halo disc with rays, sparkles. No fire | marigold toran (dim, top), lotus border on the card, paisley frame | orb hold, empty halo, slow push into the orb. Picture dimmed 50% under the card (parent rule) |
| ch3 court | 02.01-02.07 | 26.41-44.35 | talk | amber dawn through the jharoka | dust, lamp glow | rangoli on the floor, pillars, bells on strings | establish, insert, two-shot, memory orb, one slow push to the court |
| ch4 stain | 03.01-03.05 | 44.35-58.84 | war | red-black, embers rising, heavy vignette | embers, spotlight on close-ups (0.6), a 4-frame shake at 52.4 | pillars dim, torans dark, incense wisps at the court edge | close-ups and inserts only; the mace grab |
| ch5 father | 04.01-04.04 | 58.84-75.67 | love | soft dawn pink and gold | petals, dust, soft glow. No lit diya | marigold garlands, jharoka, lotus reflection | slow pushes of 6 to 7 s |
| ch6 sky | 05.01-05.05 | 75.67-93.06 | grief | cool blue, moon, mist, copper sea edge | mist, dust, moon | bells on strings, lotus pond, peacock feather accent, unlit rangoli | tilt up, pull wide, split, mirror push |

- Sag point: the cut to black at 58.6 s (end of the mace grab), then the face at 59.2 s. Colour flips from war red to love pink-gold. About 60 percent of the Short.
- Theme changes: 1 s cross-fade at 26.41, 44.35 and 75.67 s. The sag point is a black cut, not a fade.
- Sound beds and sfx (names from `channel/tools/make_film_audio.py`): beds `room` (talk), `strings` (devotion and grief), `fury` (war), `pad` (love). sfx: `bell`, `chime`, `clink`, `tick`, `drum_far`, `crackle`, `sting`, `thud`, `exhale`, `drip`, `creak`, `whoosh`. Cue list is in section 10.
- Loudness: final file -14 LUFS, true peak at or below -1.5 dBTP (PRINCIPLES 44). `make_film_audio.py` mixes at -16, so the editor sets final gain himself and does not take the tool default.

## 4. Motif table (plant, payoff, framing)

| Motif | Plant | Payoff | Framing rule |
|---|---|---|---|
| Mace (gada) | S02, fist closes on गदा at about 8.2 s (orb) | S15, fist closes on gada at about 57.5 s; S20 grounded; S25 lying under the hands | Same lower-right fist crop in S02 and S15 |
| Joined hands (fold) | S01 frame 0; S07 insert, hands at 28.5 to 29.9 s | S15 (the hand that was joined closes on the gada); S25 right half, lit at 89.07 s; S26 hands low in the centre | Same thread-and-hand insert framing as S07 reused in S25 |
| Rama's raised palm (abhaya) | S03 orb, 9.44 to 13.2 s, under the card "Rama's vow" | S24, palm lifted at about 85.3 s (the vow answered in a picture) | Same palm shape; palm in the top third of the frame |
| Ravana's pointing arm | S13, 50.46 to 53.48 s close | S25 left half, 86.88 to 91.0 s | Same arm angle and crop |
| Rama's bow | S18, full draw in the orb, 65.71 to 67.6 s | S24, bow held upright at Rama's side (held items stay upright; not across the knee) | Upright bow |
| Count (दो बार, तीसरी बार) | S10, tally notches lit at about 38.3, 39.8, 41.5 s | S13, overlay "तीसरी बार" at 50.6 to 52.8 s | Count of three, not fire (see Decision 1) |
| Unlit diya | S23, unlit diya on Lanka's doorstep, 80.4 to 82.2 s | none needed (Lanka is behind them) | Unlit: no fire on a non-fire line |

## 5. Shot table (26 shots)

Types: W wide, M medium, C close, I insert, O orb, B split frame, K chant card. Now: Y = buildable from existing code, F = needs a new prop or layout (not a character), N = needs `character-editor` (new pose, body-physics audit). "Check" = Y with a still to confirm.

| Shot | Time (s) | Lines | Type | Theme | Set and grade | Who, pose, mood, eyes | Camera | Overlay and sound | Loop | New assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | 0.00-6.14 | 01.01 | M | talk | Court (SABHA), amber; pillars, unlit diyas, lamps | Vibhishana `fold`, calm, faces right, x 640, scale 0.9. Ravana `sitThrone` angry (ten heads), faces left, x 960. Eyes open | Two-shot cover, zoom 1.4; slow push onto Vibhishana's face, landing on पिता (about 5.2 s); ends at zoom 1.6 | Title plate 0 to 3.8 s. Bell 0.0 (soft). Chime 5.2 | Opens on the cover; ends on Vibhishana's face | Title plate for Short (layout like `TeaserV3`) | Y |
| S02 | 6.14-9.44 | 01.02 | O | talk | Court behind, dim; vision orb top-right, red-gold rim, r about 260 | Main: Vibhishana `stand`, calm, faces right, hands opening from fold. Orb: Vibhishana `hold` with `gada` in a closing fist. Fist closes on गदा (about 8.2 s) | Orb opens 6.14 to 7.0; slow push into the fist 7.0 to 9.4 | Overlay O2 "मुट्ठी / the fist" 7.0 to 9.0. Clink 8.2 | Ends on the fist (plant for S15) | Orb with Figure inside (existing pattern) | Y |
| S03 | 9.44-13.20 | 01.03a | K | divine | Dark stage, halo disc with rays; marigold toran dim at top | Rama `bless`, calm, eyes open, in an orb top-centre (r about 200), dark sea inside, x 1440 origin of orb | Orb static; slow sparkle; card in the centre band | Shloka card: reference line "Rama's vow. Valmiki Ramayana, Yuddha Kanda 6.18.33", verse lit word by word, English meaning below. Bell 9.44. No subtitle | Opens on the vow; S05 returns to it | Shloka card resized for 9:16 (reuse `ChantCard` layout) | Y |
| S04 | 13.20-19.50 | 01.03b | W (no figures) | divine | Divine backdrop only, no fire; pillars and lotus border at 35 to 40 percent | None | Very slow push 1.00 to 1.08 | Card continues, words lit | Empty halo, then the orb returns | None | Y |
| S05 | 19.50-26.41 | 01.03c | K | divine | As S03 | Rama `bless` in the same orb, same framing as S03 (plant repeat) | Push into the orb, 1.0 to 1.25 over 6.9 s | Card fades 25.9 to 26.4. Chime 26.0 | Ends into the court (1 s dissolve) | None | Y |
| S06 | 26.41-28.54 | 02.01 | W | talk | Court wide, amber dawn through the jharoka; pillars, hanging lamps, rangoli | No figures | Slow pan left to right, zoom 1.0 to 1.05 | Subtitle "Lanka's court." | Hands next | Place extension for 9:16 (risky shot 3) | Y (check) |
| S07 | 28.54-31.19 | 02.02 | I to M | talk | Court, amber, shallow focus | Insert: joined hands with sacred thread (`HandsThread`) 28.54 to 29.9 s. Pull back to Vibhishana `stand`, calm, faces right, x 640 | One move: insert, then pull back; hands join at 29.9 s (जोड़े) | None | Hands rhyme frame 0 | None | Y |
| S08 | 31.19-34.94 | 02.03 | W (two-shot) | talk | Court, amber, throne dais centred | Ravana `sitThrone` proud, ten heads, faces left, x 960. Vibhishana `stand`, calm, faces right, x 640 (320 world px apart) | Slow push 1.2 to 1.4 | None (ten wall shadows skipped: a cast shadow is not a figure) | Ends on the two-shot | None | Y |
| S09 | 34.94-37.27 | 02.04 | O | talk | Court; memory orb above Ravana, sepia tint, r about 230 | Ravana `sitThrone` rest, calm, faces left, under the orb. Orb: Sita `sitCross` on a bare grove mat, head bowed (`think` variant), eyes lowered | Orb opens 34.94 to 35.8; Sita readable by 35.5 s (सीता) | None | Ends on the orb | Sita preset (exists) | Check (head bowed, N if weak) |
| S10 | 37.27-44.35 | 02.05 to 02.07 | M to W | talk | Court, amber; centre pillar carries three tally notches (F); unlit lamps | Vibhishana `stand`, then `talk` (low, firm), faces right, x 640, calm. Sita inset (round, r 150) top-right from 39.6 s (सीता about 39.8): Sita `fold`. From 42.8 s courtiers fill: courtier1 `stand` wonder, courtier2 `sitCross` talk, courtier3 `stand` calm, at the walls. Ravana `sitThrone` rest, right | ONE slow push 1.45 to 1.6 (37.3 to 42.8 s), then pull back to wide 1.0 to 1.1 (42.8 to 44.35 s) | Numerals "१ · २ · ३" lit at 38.3, 39.8, 41.5. Tick at each | Ends on the court wide | Tally notches (F) or three diyas (F). Sita inset (Y) | F |
| S11 | 44.35-47.02 | 03.01 | C | war | Red-black sky, embers rising, heavy vignette, spotlight 0.6 | Ravana face close, `ravana` angry, eyes open, embers in the eyes | Slow push 2.2 to 2.5 | `drum_far` 44.35. `crackle` under to 47.0 | Ends on the eyes | None | Y |
| S12 | 47.02-50.46 | 03.02 | M | war | War court, dais dark | Ravana `stand` angry on the dais step (half-risen, hand on throne arm; existing standing pose), faces left, large. Vibhishana `stand`, calm, small at left, x 600, scale 0.8, faces right | Push 1.4 to 1.5 | None | Ends on the threat | None | Y (N if a seated half-rise is wanted) |
| S13 | 50.46-53.48 | 03.03 | C | war | War | Ravana `sitThrone` talk (point arm), crop at 2x, arm points left, angry, eyes open. Vibhishana `stand`, small, lower-left, x 600, scale 0.7, faces right, still | Push 2.0 to 2.3; 4-frame shake at 52.4 (कलंक) | Overlay O4 "तीसरी बार / the third time" 50.6 to 52.8. Sting 50.46 | Pointing arm pays in S25 | None | Y |
| S14 | 53.48-56.58 | 03.04 | M | war | War court; hanging lamp swaying at the top (no fire focus) | courtier1 `stand` wonder, courtier2 `fold` sad, courtier3 `stand` calm. Not neighbours in one pose | Pan left to right across the three faces 1.4 s, then hold | None | Reaction after the big line | None | Y |
| S15 | 56.58-58.84 | 03.05 | I | war | Dark; close on the arm, torso edge shows Vibhishana | Vibhishana `hold`, fist on `gada` (itemR). The hand that was joined (S07) closes on the gada at 57.5 to 58.4 s | Push-in 2.0 to 2.4 onto the fist | `thud` 57.5 | Cut to black at 58.6 | Gada rule (parent MACE_LINES) | Y |
| S16 | 58.84-61.95 | 04.01 | C | love | SAG POINT. Black 58.6 to 59.2 s, then soft dawn pink-gold, petals | Vibhishana face close, mood sad, eyes open, no anger; lamp glow under the jaw (spot 0.35) | Fade in 59.2 to 59.6; slow push 2.2 to 2.3 | Silence in the black; soft `bell` 59.3 | Colour flip (the sag point) | None | Y |
| S17 | 61.95-65.71 | 04.02 | W (two-shot) | love | Love, dawn, petals | Vibhishana `stand`, `gada` lowered an inch (arm down, item upright), mood sad, talk (soft), faces right, x 640. Ravana `sitThrone` rest, mood wonder, heads turned to him (check), faces left, x 960 | Slow push 1.2 to 1.4 | `pad` bed | Ends on Ravana's turned heads | None | Check (head turn, see section 7) |
| S18 | 65.71-67.60 | 04.03a | O | love | Vision orb top-left, gold rim, r about 230. Ravana dim 70 percent in the main shot, right | Orb: Rama `bow` (archer), full draw, calm, eyes open; golden arrows fly to Ravana's crown. Main: Ravana `sitThrone` rest, dim 70 percent (full puppet, not flat) | Orb opens 65.71 to 66.4; Rama readable by 66.5 (राम) | `whoosh` 66.8 | Arrows go to the eye in S19 | Arrows in flight (F). Full-draw read (N if it reads as holding) | F |
| S19 | 67.60-69.55 | 04.03b | C | love | Dim | Vibhishana's eye close, reflection of the arrows (`EyeArrows`). Ravana's crown at the edge, dim 70 percent | Slow push 2.0 to 2.1 | `drip` (tear) 68.6 | Eye to S20 | `EyeArrows` (exists) | Y |
| S20 | 69.55-75.67 | 04.04 | M | love | Love; dust floating (`Dust`), soft low light | Vibhishana `stand`, `gada` grounded: head on the floor, fist loosening on the shaft (item upright), mood sad, faces right, x 640, scale 0.84. No Ravana | Very slow push 1.3 to 1.45 over 6.1 s (no static hold) | Overlay O5 "गदा ज़मीन पर / the mace on the ground" 70.2 to 74.8. `exhale` 69.6. `strings` swell 74.4 (उठी नहीं) | Grounded mace to S21 | Grounded gada: check (N if the head cannot reach the floor) | Check |
| S21 | 75.67-78.86 | 05.01 | W | grief | SeaDusk: copper clouds over a sea (grief tint), open air; moon; mist | Five full puppets at scale 0.5 (not 0.3), loose cluster in the centre column: Vibhishana `hold` with gada low, never raised; Anala `fold`; Panasa `bless`; Sampati `stand` with staff; Pramati `think` with book. Each stands on a drawn cloud-bank base. All dim to 70 percent | Tilt up 1.0 to 1.1; the five rise 60 to 80 px | `whoosh` 75.7 | Flock high, to S22 | Cloud-bank base under each of the five (F). Companions keep the same presets | F |
| S22 | 78.86-80.40 | 05.02a | M | grief | Grey-blue sky, copper cloud edge | Vibhishana `hold` (gada low), mood sad, looks back over his left shoulder, centre-left of the flock | Push 1.2 to 1.3 | None | Looks at Lanka, to S23 | Head yaw (N if the rig only tilts the head) | Check |
| S23 | 80.40-82.17 | 05.02b | I | grief | Lanka line-art at night (`Lanka`, dim), grey-blue | Insert: unlit diya (`DiyaMacro` state out) on the doorstep of an open gate arch (line-art) | Slow push 1.0 to 1.2 on the diya; stays unlit | `creak` 80.4 | Gate to S24 | DiyaMacro out (exists). Gate prop optional (F) | Y |
| S24 | 82.17-86.88 | 05.03 | W | grief | `ShoreCamp`: dark sea, camp fire far at x 1130 (centre-right), paper clouds, moon, grief tint; vanara huts dim | Rama `stand` `bless` (palm up, standing, not seated), calm, eyes open, x 1440 (right of the fire, not beside it), faces left, bow upright at his side. Six `vanara` `hold` (six different looks) on the left, round the fire. Five flyers high over the sea at scale 0.5 in the top band | Slow pan left to right 1.0 to 1.1; palm lifts at about 85.3 s (राम) | `bell` 85.3 | Palm is the S03 plant | None (Rama bless and bow exist) | Y (9:16 extension and fire clearance) |
| S25 | 86.88-91.00 | 05.04, 05.05a | B (split) | grief | Left half cold blue, dim; right half warm after 89.07 s | Left: Ravana's pointing arm (`sitThrone` talk, cropped to arm and shoulder), dim 70 percent, cold. Right: Vibhishana's joined hands (`HandsThread`), unlit, lit warm at 89.07. The mace lies on the ground under the right half (05.05a) | Static split; slow push 1.0 to 1.05 | Overlay O6 "रावण | विभीषण / Ravana | Vibhishana" 86.9 to 90.5. `bell` 89.07 | Joined hands rhyme frame 0 | Split layout (F, editor-built). Mace on the ground (F) | F |
| S26 | 91.00-93.06 | 05.05b | M | grief | Dim cool mist; Ravana `sitThrone` far behind, dim 70 percent, out of focus (the "पिता" is shown) | Vibhishana `fold` (joined hands low, centre column), face to camera, eyes open, calm, warm light on the face (the mirror shot) | Slow push 1.0 to 1.15 over 2.06 s | `exhale` 92.6. Then the shared outro at 93.06 | Rhymes frame 0 (joined hands and Ravana on the throne) | None (check front-facing head) | Y (check) |

Outro: 93.06 to 97.56 s, `LeelaShortOutro`, shared, unchanged.

## 6. Staging and body-physics check

- Facing: S01, S08, S12, S13, S17 follow the rule (left of centre faces right, right of centre faces left). Courtiers face the throne by side (auto). S24 Rama is right of centre and faces left. S26 is the mirror exception (face to camera).
- Two-shots: Vibhishana at x 640 (not the parent's 600), so the heads are 320 world px apart. At zoom 1.4 that is about 450 canvas px, so both heads sit inside canvas x 270 to 810.
- Named = shown, line by line: 01.01 both (S01). 01.02 Vibhishana and the mace (S02). 01.03 Rama (S03, S05). 02.02 Vibhishana (S07). 02.03 both (S08). 02.04 Ravana and Sita (S09). 02.05 Vibhishana, and Sita from 39.6 s as an inset because the line says सीता (S10). 03.01 Ravana (S11). 03.02 Ravana, Vibhishana small (S12). 03.03 Ravana, Vibhishana small (S13, "तू"). 03.05 Vibhishana's arm (S15). 04.01 Vibhishana (S16). 04.02 both (S17). 04.03 Rama, Ravana, Vibhishana (S18, S19). 04.04 Vibhishana (S20). 05.01 Vibhishana and four companions (S21). 05.02 Vibhishana and Lanka (S23). 05.03 Rama, the army, the sea (S24). 05.04 Vibhishana and Ravana's hand (S25). 05.05 Vibhishana, and Ravana behind as पिता (S26).
- Sitters on something: Ravana on `sitThrone` (throne). Sita on `sitCross` on a grove mat (S09 orb). Courtier2 on `sitCross` on the shadow mat (S10). Nobody else sits.
- Floating: the five flyers (S21, S24, S25) need a cloud base under the feet. Without it they float (PRINCIPLES 49). See Decision 3.
- Fire: S11 embers on 03.01 ("अंगारे", a fire word, OK). S24 camp fire is in the background; Rama stands beside it, not in it, and the line is about him, so OK. Chant (S03 to S05): no lamp, no fire. S10 lamps are unlit background decor.
- Same person, same preset: Vibhishana (`vibhishana`), Ravana (`ravana`), Rama (`rama`, not `ramaKing`), Sita (`sita`), Anala, Panasa, Sampati, Pramati, courtier1 to 3, vanara (six looks). No new preset is needed, so no missing character.
- Anonymous crowds: `vanara` six copies with different looks; `courtier` three presets each once. No "x4" copies of a named person.
- No flat silhouettes: dim is 70 percent on the full puppet (S18, S21, S25, S26).

## 7. Missing poses and assets

| Need | Shot | Status | Proposal |
|---|---|---|---|
| Ravana stands half-risen on the dais | S12 | Y | Use existing standing `angry`. N only if the owner wants a seated half-rise |
| Ravana's ten heads turn to Vibhishana | S17 | Check | Fallback: torso lean (existing `talk`/`angry` throne variant). N only if the rig cannot turn the heads |
| Sita head bowed on the mat | S09 | Check | Fallback: `think` variant (head 8). N (character-editor, head-down variant) if it does not read |
| Rama full draw with arrows | S18 | Check | `bow` exists. N (character-editor, draw) if it reads as just holding |
| Vibhishana looks back over his shoulder | S22 | Check | The head value is a tilt, not a turn. N (head yaw, character-editor) if a tilt only |
| Gada grounded, head on the floor | S20 | Check | Fallback: `stand` with gada held low. N if the head cannot reach the floor |
| Five flyers in the sky | S21, S24, S25 | F | Drawn cloud-bank base under each one. Poses already exist (`fold`, `bless`, `stand`, `think`, `hold`) |
| Seated Rama with raised palm | not used | N if chosen | Default is standing `bless` (Decision 2) |
| Tally notches or a third diya | S10 | F | Three notches on the centre pillar (drawn), or a `DiyaMacro` "three" setup (Decision 1) |
| Arrows in flight | S18 | F | Reuse the arrow group from `EyeArrows`, or a small new asset |
| Gada lying on the ground | S25, S26 | F | Small prop, or drawn |
| Split frame | S25 | F | Editor builds a two-half layout (clip path), no character change |
| Open gate | S23 | Optional F | Use the Lanka line-art arch (exists) |
| Title plate, 9:16 | S01 | Y | Plate style from `TeaserV3` |
| Shloka card, 9:16 | S03 to S05 | Y | Resize `ChantCard` layout; no new code concept |

Registry: rows for these presets are still `draft` in `channel/characters/REGISTRY.md`. The owner approved the film v3 with the same presets, so use them. Main chat confirms.

## 8. Chain checks

- Sag point: S16 at 58.6 s (black cut), about 60 percent of the Short. Colour flips war red to love pink-gold.
- Mirror shots: 1 (S26, 91.0 to 93.06 s). For a 97 s Short that is the right count (the film rule of 5 to 8 scales down).
- Interrupts: every 40 s window has at least 4 changes. 0 to 40 s: S01, S02, S03, S06, S07, S08, S09, S10. 40 to 80 s: S11 to S21. 80 to 97.6 s: S22 to S26.
- Longest shot: S10 at 7.1 s (limit 12 s). Holds of 6 s or more all have a push (S04, S05, S10, S20, S01).
- Neighbours: no two neighbours share a type. The chant (S03 K, S04 W, S05 K) alternates.
- Close-ups and inserts: C (S11, S13, S16, S19) and I (S07, S15, S23) = 7 of 26 = 27 percent (rule: at least 25).
- Dread chapter: none. The war chapter is anger, not dread. Dimmed figures (S18, S21, S25, S26) count as dim, not silhouette. Black cut count 1.

## 9. 9:16 framing rules

- Canvas 1080 by 1920. Scene is drawn in the 1920 by 1080 world. Camera zoom: medium 1.4 to 1.6, close 2.0 to 2.6, wide 1.0 to 1.1 (wides need a place extension, risky shot 3), orb in the top band.
- Centre column: heads inside canvas x 270 to 810 and y 420 to 1300. No face above y 380 (overlay zone) or below y 1450 (subtitle zone).
- Overlays: top band y 220 to 400. Maximum 4 words, Devanagari line above English.
- Subtitles: bottom edge 260 px above the bottom of the frame (brief). Size 54, side padding 60 (TeaserV3 short size). Never on a face.
- Shloka card: box at most 940 px wide, centred in y 700 to 1250. Verse 56 to 60 px, meaning 30 to 32 px. No subtitle during the chant.
- Shorts apps cover the bottom fifth and the right edge (like and comment icons). A subtitle at 260 px sits inside that band. See Decision 5.

## 10. Audio plan

- Bed per chapter: `room` (ch1, ch3), `strings` (ch2, ch6), `fury` (ch4), `pad` (ch5). Use one bed set. Script music `brand/music/cinematic.wav` is not mixed in as well (Decision 6 if the owner wants it).
- Cues: 0.0 `bell` (soft). 5.2 `chime` (पिता). 8.2 `clink` (गदा). 9.44 `bell` (shloka). 26.0 `chime`. 38.3, 39.8, 41.5 `tick` (tally). 44.35 `drum_far`, `crackle` to 47.0. 50.46 `sting`. 57.5 `thud`. 58.6 to 59.2 silence (black). 59.3 `bell` (soft). 66.8 `whoosh` (arrows). 68.6 `drip` (tear). 69.6 `exhale`. 74.4 `strings` swell. 75.7 `whoosh` (lift). 80.4 `creak` (gate). 85.3 `bell` (palm). 89.07 `chime` (hands lit). 92.6 `exhale`. Then 0.3 s silence and the shared outro.
- Voice: the final `voice.wav` in `channel/studio/public/film-r-vibhishana-leela-s1/` (timeline is final). Do not rebuild the voice.
- Loudness: final -14 LUFS, true peak -1.5 dBTP or lower, on the final AAC (PRINCIPLES 44).

## 11. Overlays (all Short overlays)

- O1 title plate, 0.0 to 3.8 s (frame 0 only): English two lines plus Devanagari title.
- O2 "मुट्ठी / the fist", 7.0 to 9.0 s (S02).
- O3 numerals "१ · २ · ३", lit at 38.3, 39.8, 41.5 s (S10). No words, so no repeat of the subtitle.
- O4 "तीसरी बार / the third time", 50.6 to 52.8 s (S13).
- O5 "गदा ज़मीन पर / the mace on the ground", 70.2 to 74.8 s (S20).
- O6 "रावण | विभीषण / Ravana | Vibhishana", 86.9 to 90.5 s (S25). Labels for the two halves.

## 12. Word landings (estimates, about +/-0.4 s)

पिता 5.2 (S01 push lands) · गदा 8.2 (S02 fist) · जोड़े 29.9 (S07 hands join) · सीता 35.5 (S09 Sita) · दो बार 38.3, सीता 39.8 (S10 tally, Sita inset) · तीसरी बार 41.5 (S10 third notch) · कलंक 52.4 (S13 shake) · गदा 57.5, उठा ली 58.2 (S15 fist) · गुस्सा नहीं 60.7 (S16) · पिता जैसे 64.0 (S17 heads turn) · राम 66.5 (S18 Rama) · उठी नहीं 74.4 (S20 strings) · आसमान 77.4 (S21) · घर 80.1, लंका 81.1 (S23 gate) · राम 85.3 (S24 palm) · कलंक 87.9 (S25) · पिता 91.0 (S26 face to camera)

## 13. Risky shots (editor still-checks these first, timestamps)

1. S01 cover, 0.00 to 0.30 s: both faces in the centre column, title legible on mute, Ravana on the throne not floating.
2. S03 to S05, 9.44 to 26.41 s: shloka card fits 9:16 (940 px box, 2 Devanagari lines), Rama's orb still readable under the 50 percent dim.
3. S06 and S10 end, 26.41 to 28.54 s and 42.8 to 44.35 s: court wide. Place extension top and bottom at zoom 1.0. Courtiers sit on shadow mats. Tally notch readable.
4. S13, 50.46 to 53.48 s: Ravana at 2x, arm not cut, Vibhishana still readable at lower left (named).
5. S18 and S19, 65.71 to 69.55 s: Rama's full draw and arrows read inside a small orb. Eye reflection readable.
6. S20, 69.55 to 75.67 s: grounded gada, head on the floor, no float. 6.1 s hold with push.
7. S21, 75.67 to 78.86 s: five flyers on cloud bases at scale 0.5, dim 70 percent, in the centre column.
8. S24, 82.17 to 86.88 s: shore wide. Rama beside (not over) the fire, six distinct vanara, flyers above the sea, palm at 85.3 s.

Still after the main eight: S25 split layout and S26 face to camera (front-facing head check).

## 14. Doubts against the draft and the brief

- D1: draft scene times were estimates. Used the real times in section 0.
- D2: brief says subtitles at 260 px. TeaserV3 short uses 430 px. Shorts apps cover the bottom fifth. Kept 260 per brief; Decision 5.
- D3: draft says "bow across his knee". Held items stay upright in the rig. Bow upright at his side.
- D4: draft says "carved balcony". No balcony in `Places.tsx`. Used `SeaDusk` (open air).
- D5: draft says "pink dawn" for the lift-off. That conflicts with the grief theme (cool blue). Kept grief, with a copper sea edge for the warm horizon. A pink dawn would mean changing the script theme to love. No words change.
- D6: draft says "two lamps lit" for दो बार. The line has no fire word, and the owner rule is fire only on fire or lamp lines. Replaced with tally notches (Decision 1). Draft says "one oil lamp" in the chant. The chant line has no lamp word, so no lamp focus.
- D7: 02.05 names Sita ("सीता को"). Draft did not show her. Added a Sita inset from 39.6 s (named = shown).
- D8: draft has Rama on `sitCross` for the raised palm. The rig has no seated bless. Default standing bless (Decision 2).
- D9: draft and the parent film have the five flyers hovering. Owner rule says nobody floats. Cloud bases (Decision 3).
- D10: draft voice decisions 3 and 4 were still open. `timeline.json` (final voice) has 04.03 calm, 04.02 soft, 05.04 soft, 05.05 dramatic, 03.03 character. Used it as is.
- D11: registry rows still say `draft` for these presets (section 7).
- D12: music. Script names `brand/music/cinematic.wav`; the parent used `music.wav` at 0.14. Editor picks one bed set. `make_film_audio.py` mixes at -16 LUFS; final must be -14.
- D13: mirror count 1 (S26). Fine for a 97 s Short.
- D14: no dread chapter in this Short (section 8).

## 15. Decisions

1. Number को कैसे दिखाएं (दो बार, तीसरी बार, S10)?
   - (a) Pillar par teen tally notch, aag nahi. Suggest: line mein aag wala shabd nahi hai, to owner ka "sirf aag" wala rule nahi tootega.
   - (b) Teen diya jalen. `DiyaMacro` mein "three" setup naya banega, aur aag number wali line par dikhegi (rule ke against risk).
   - (c) Change: free text.
   - Owner: ____

2. Rama ka palm (S24, 85.3 s): kaise?
   - (a) Khade hue, abhaya haath, existing `bless`. Suggest: koi naya pose nahi.
   - (b) Baithe hue (`sitCross` + bless). `character-editor` + body-physics audit lagega (N).
   - (c) Change: free text.
   - Owner: ____

3. Paanch flyers ka sahara (S21, S24, S25): kya hoga?
   - (a) Har ke paon ke neeche badal ka aasan (naya prop). Suggest: "koi hawa mein nahi" rule poora hota hai.
   - (b) Film wali hovering rakhein. Owner ko yeh rule ke against haan dena hoga.
   - (c) Change: free text.
   - Owner: ____

4. 9:16 mein court wide (S06, S10 ke end mein, S24):
   - (a) Lanka aur camp set ko tall frame ke liye lamba karein. Suggest: build time lagega, par court poora dikhega.
   - (b) Wide hata dein, sirf tight two-shots. Court ka "भरी सभा" chhota lagega.
   - (c) Later: pehle still dekh lein.
   - Owner: ____

5. Subtitle ki height:
   - (a) 260 px (brief). Suggest: still mein YouTube/Instagram UI overlap check karein.
   - (b) 430 px (TeaserV3 short ka number). Upar ka text safe rahega, par zyada ooper.
   - (c) Change: free text.
   - Owner: ____

6. Music bed:
   - (a) `make_film_audio.py` ke beds (room, strings, fury, pad). Suggest: cue list ke saath match karta hai.
   - (b) Script ka `cinematic.wav` bed, cues bina beds ke.
   - (c) Change: free text.
   - Owner: ____

## Owner answers (2026-11-19, in chat: "Haan, defaults chalao")
1 (a) tally notches · 2 (a) standing bless · 3 (a) cloud-bank bases · 4 (c) decide after stills · 5 260 px (owner rule) · 6 (a) make_film_audio beds
