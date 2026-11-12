# Visual plan: film-m04-karna, The Question That Made Karna a King | वह सवाल, जिसने कर्ण को अंगराज बना दिया

Visual Director, 2026-11-12. Format: film, 16:9, 1920x1080, 30 fps. Built on the REAL voice: `studio/public/film-m04-karna/timeline.json` (118 lines, 601.9 s, 18057 frames, scenes ch01 to ch14). Look: the Chhaya Mandap stage, as in the stills `creative/stage-pilot/v2/` (owner approved 2026-11-12). Text only: no code, no render, no script change.
This file replaces `concepts.md` + `visual-plan.json` for this film (the caller asked for one `.md`). The brainstorm (idea, 3 concepts, frame 0, critique) is in sections 2, 5 and 11.

## 1. Verdict
- **70 shots** for 118 lines (aim was 45 to 70). Cut to cut: average 8.6 s, shortest 2.2 s (the arrow), longest 14.7 s (one over-the-shoulder with a cut-in). Mix: wide 20, two/three-shot 13, medium 12, close-up 11, insert/object/icon 9, silhouette 5.
- **A first rough render can start at once: 64 of 70 shots.** 11 shots (Y) work with the engine as it is; 53 (F) work with a plain fallback (same set, same puppets, colour swaps, a tint rectangle, no new art). Only 6 shots (N) need new art first: S04, S09, S18, S30, S36, S62. They get a placeholder in the rough pass (section 6).
- **20 new engine assets** (plus the shot runner that every shot needs). Biggest by use: the sunset arc GRADE (41 shots), the cast pack CAST (35), face moods FACE (25). Build order in section 8: one cheap bundle first, then CAST + FACE, then crowd + icons, then props + bow, then the specials.
- **Two blockers before ANY render:** (1) `timeline.json` has no `chapters` array, so `Film.tsx` falls back to the pilot sabha for the whole 10 minutes; (2) `SCENES` in `Film.tsx` only knows `pilot`. Fix = asset SR below.
- **Render by chapter** (14 chunks of `EpicFilm`, `--frames=A-B`, `--concurrency=1`, video only), then one ffmpeg concat and one audio mux (section 9).

## 2. One idea, the persistent object, three concepts (Step A)
**One idea.** Karna had the skill and the armour, but the assembly asked one question, whose son are you; a friend answered a different question, may he fight, with a crown, and the real answer stayed up in the sky.
**Persistent object: the paper-cut Sun on its string.** It is the orb Kunti calls in ch02 (S07), it hangs in the arena sky in every akhada shot and sinks a little each chapter, it is the light that falls on Karna and not on Arjuna in ch09 (S42), it is what he looks up at in 13.05 (S60), it sets at 14.01 (S64), and the first star replaces it at 14.07 (S69).
**Second device (the promise): four hanging paper-cut icons**, set up in ch01 on the four words of 01.07 (S04): question mark, whip, crown, joined hands. Each one comes back at its own beat: question (S33, S46, S50, S69), crown (S52, replaces the question), joined hands (S54), whip (S58). No text cards at all; the icons are the film's big-word device.

| Concept | Idea | Verdict |
|---|---|---|
| A (picked) | Sun on a string + four hanging icons | Carries ch01 (cold open), ch02 (called by Kunti), ch09 (shade and sun), ch13 (looks up), ch14 (sets). Cheap: sun, strings and cutouts are all flat paper-cut, the stage's own habit. |
| B | A chalk line in the sand that the question draws and the crown rubs out | Loses: the stage is a flat theatre, a floor line in perspective is not drawable well; says nothing in ch02 (river) or ch14. |
| C | The kavach glint as the thread | Loses: he wears it in about half of the shots, so it cannot mark a moment, and the film is about the question, not the armour. Kept only as a small accent (glint in S08, S32, S63, S66). |

## 3. Look rules for every shot
- **Light arc (grade g0 to g6):** g0 cool early morning (S12), g1 day (ch01 to ch05), g2 golden hour (ch06), g3 orange (ch07 to ch09), g4 deep orange to sunset (ch10 to ch11), g5 dusk with the first lamps (ch12 to ch13), g6 sunset to night with all lamps (ch14). The sun is lower in every chapter. Sabha shots stay night + lamps. ch09 breaks the arc on purpose: split light, shade left and sun right.
- **Sets:** AKH = akhada (arena; exists, day only), SAB = sabha night (exists), GATE = the arena gate seen from inside (NEW piece of AKH), RIV = river bank (NEW), VOID = dark stage with curtains only (hanging cutouts). Positions: L, CL, C, CR, R across; F front (feet at y about 930), M middle (about 780), B back/dais (about 600).
- **Curtains and drapes** (`ScreenOverlay`) stay on every shot; they are part of the approved look. Chapter change: the curtains close over the last 0.5 s of the 1.0 s gap and open over the first 0.5 s of the next chapter (the chunk boundary sits in the middle of the gap, section 9). Exception: ch01 to ch02 is a dark-to-dark dissolve (S05).
- **Subtitle zone:** the English subtitle sits at y 985 to 1030 of 1080. Feet and the key action stay above y 960; centre inserts above y 900.
- **Camera vocabulary:** push (zoom +6 to +12 percent), pull, pan, tilt, crane, hold, whip (S18, S23 only), shake (S02, S03, S41, S61 only). All slow unless the line is sudden. A shot over 12 s has a second move or a cut-in (marked two-stage). Close-up = zoom 3.5 to 4.5 on the head (vector, no blur).
- **Variety check (script-checked):** no two neighbouring shots have the same type (W, S, M, C, I, X).
- **Faces and feeling:** no halo (rule 19). The puppet's back-glow ellipse is off on silhouettes and dim on Karna and Arjuna; it is a stage wash, not a halo. Armies and crowds are faceless silhouettes. No blood, no wound: arrows hit targets only. Feeling comes from three things: face (FACE), body (lean, head tilt, arm presets) and light.
- **Arm presets are only numbers, not engine work:** heart (hand on chest), cheer (arms up), open (arms wide), fists, folded, bow-low (lean 35, head down), slap (arms swing to the chest). The editor adds them to `POSES` next to rest, namaste, point, plead, guard. `Pose` already takes any angle, lean, head tilt, blink (eyes shut = blink 1) and mouth.
- **Hanging paper-cut devices** (icons, lotus, vignettes) are drawn like the existing `HangingCloud`: strings from above, a small bob.
- **Text on screen:** only the film title, the chapter plaque and the place label (Devanagari allowed, rule 22). Subtitles stay English. No card text.
- **For the Shorts (same sets, 9:16):** keep each shot's key action inside the middle 900 px of the 1920 width so a 9:16 cut (zoom 1.3) can crop it. Wide two-shots (S34, S37, S53) need their own Short framing.

## 4. Cast sheet (our own designs; they differ by silhouette and dress, not only colour)
| Role | Puppet kind, scale | Dress and key | Silhouette key | Status |
|---|---|---|---|---|
| Karna | warrior, 1.12 (tallest) | cream dhoti, gold kavach + big kundal; crown from S52 on; bow on the shoulder, bow down in S56 | tall, no beard, bow on the shoulder | CAST |
| Arjuna | warrior, 0.95 | saffron dhoti, teal headband (as in the approved still); gold mail in ch06 | shorter, bow held low | CAST (mail) |
| Duryodhan | king, 0.9 | teal + dark gold (as in the pilot), mace in ch05 | crown, broad stance | exists + mace |
| Bhima | warrior, 1.0, width x1.25 | dark red dhoti, mace, big laugh | the widest body | CAST (width, mace) |
| Drona | sage, 0.9 | white + saffron, staff | white beard, staff | exists |
| Kripa | sage, 0.9 | ochre, no staff, hands folded | like Drona without the staff | CAST (staff off) |
| Vidura, Bhishma, Durvasa | sage, 0.85 to 1.0 | Vidura grey no staff; Bhishma white, grey beard; Durvasa orange-red with a raised hand | five sages share one head | CAST (2 head variants) |
| Dhritarashtra | king, 0.9 | violet; eyes shut all film (blink held) | closed eyes, seated | SEAT |
| Gandhari | queen, 0.9 | rose + blindfold strip | blindfold | CAST (strip) |
| Kunti (young Kunti) | queen, 0.9 (0.8) | teal + rose (as in the still) |  | exists |
| Yudhishthira, Ashwatthama | king 0.8 / warrior 0.8 | pale blue / olive | small, young | colour only |
| Adhiratha | sage kind reworked | grey shoulder sheet, staff | stooped, trembling | OLD |
| Radha, priests, other princes, riders | queen / sage / warrior recolours; silhouettes when far |  |  | colour only |
| Surya | no puppet | the sun disc (`sunGlow` orb) |  | exists |

## 5. Frame 0 and the voice (Steps C and D)
**Frame 0 = first frame of S01.** The akhada in afternoon gold, curtains open, both galleries full and perfectly still, dust hanging in a sunbeam. Arjuna at centre with the bow just lowered, Drona turning away, one pennant going limp. It says one thing: the show is over, and nobody knows what is about to walk in. (The film's cover is the separate 1280x720 thumbnail, `FilmThumb`.)
**The voice is off-screen; there is no narrator puppet.** So the column "Beat" says what the picture does on the line's key word. The cold open is a roar plus a silhouette with no face (S02 to S05); the face is held back until the reveal in ch07 (S32).

## 6. Shot list
The letter after the shot number is its type: W wide, S two/three-shot, M medium, C close-up, I insert/object/icon, X silhouette. Voice s = first line start to last line end in `timeline.json`. A shot is on screen from its first line's start until the next shot's start (the pause after a line belongs to the shot before). **NEW** codes are explained in section 7. **Now:** Y = works with the engine as it is; F = works with a plain fallback (existing set and puppets, colour swaps, tint rectangle, no new art); N = needs new art (placeholder given below). Word times are not in `timeline.json` (line level only): where a line has several beats, the editor spaces them by ear.

### Chapter 1: दरवाज़े पर गूँज | The Roar at the Gate  (voice 0.3 to 32.0 s, 5 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S01 W | 01.01 to 01.02 | 0.3-7.6 | AKH g1 (afternoon gold), galleries full, dust in a sunbeam | Arjuna warrior C-F, guard then rest (bow lowers). Drona sage R-B small, rest, turns away. Crowd sits still. | WIDE, slow push (zoom 0.98 to 1.06) | Applause dies. Arjuna lowers the bow, a pennant goes limp. | CROWD | F |
| S02 X | 01.03 to 01.04 | 8.1-15.2 | GATE, dark arch, backlit orange; sound rings, dust puff | Empty arch for 01.03. At 01.04 a tall warrior SILHOUETTE (no face, bow on shoulder) stands in it, slap pose: both arms swing to the chest. | INSERT hold on the dark arch + shake; then LOW push on the figure | The roar from the gate. The figure slaps his arms like thunder. | SIL, RING | F |
| S03 W | 01.05 | 15.7-18.5 | AKH g1, dust haze | Crowd silhouettes whip their heads to the gate. Far hills layer shakes, dust falls. Arjuna + Drona look back. | MED to WIDE pull, shake | "Are the mountains splitting?" The hills visibly shake. | CROWD, RING | F |
| S04 I | 01.06 to 01.07 | 19.3-28.9 | VOID (black stage), curtains open | Karna silhouette tiny in the arch at the back (19.3-21.5 s), then fades. FOUR hanging paper-cut icons lower on strings and light one per word: question mark, whip, crown, joined hands. | STATIC, very slow push | Title card burns in on "that warrior". Four icons light on the four words. | TITLE, ICON | N |
| S05 X | 01.08 | 29.4-32.0 | GATE, dark | The silhouette turns his back and steps into the dark. | PUSH into the black arch until the frame is dark; dissolve to ch02 | "Where did he come from?" The dark becomes the river night. | SIL | F |

### Chapter 2: जन्म के साथ कवच | Born in Armour  (voice 33.0 to 65.6 s, 4 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S06 S | 02.01 to 02.02 | 33.0-44.9 | SAB night, lamp glow (hall used as Kuntibhoja house); chapter title | Young Kunti (queen, scale 0.85, L-F) namaste. Durvasa (sage, R-M, glides in, point/blessing, orange cloth). Gold dust drifts from his hand to hers. | MED two-shot, slow push + drift right | Kunti serves, the sage gives the mantra. | TITLE, FX, CAST | Y |
| S07 C | 02.03 | 45.4-50.5 | SAB night, arch behind her showing night sky | Young Kunti CU, eyes lift (curious, shy). The sunGlow orb rises in the arch behind her. | CU, then TILT UP with her gaze to the orb | She calls the Sun god. The orb (persistent object) appears. | FACE | Y |
| S08 I | 02.04 to 02.05 | 51.0-59.7 | RIV (NEW) night, water shimmer, reeds | Macro: baby bundle in a basket, gold glint of armour + earrings (02.04). Pull back: Kunti (queen F-L, head down, tear) lowers the basket; it drifts away R (02.05). | MACRO, then PULL BACK and DRIFT along the water | Born in armour. She lets him go. | RIVER, FX, FACE | F |
| S09 X | 02.06 | 60.2-65.6 | RIV dawn, sun orb rising, reeds in the foreground | Charioteer + Radha as SILHOUETTES (sage + queen kinds) lift the basket from the reeds; baby held up into the first sun. | LOW ground-level hold, slow push | A charioteer and Radha raise him. Dawn. | RIVER, SIL, GRADE | N |

### Chapter 3: रंगभूमि की तैयारी | Building the Arena  (voice 66.6 to 105.0 s, 4 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S10 W | 03.01 to 03.02 | 66.6-76.3 | SAB night (evening council). Place label hanging: हस्तिनापुर / Hastinapur. Chapter title | Dhritarashtra king B-C on the dais, seated, eyes shut (blink held). Gandhari queen B-L. Drona sage F-R flipped, plead, talking. | WIDE push, then MED on Drona | Drona asks leave to show the princes' skill. | TITLE, SEAT | Y |
| S11 S | 03.03 to 03.05 | 76.8-88.9 | SAB night, lamps dim a little | King + Gandhari (queen, eyes shut). King smile fades. | MED two-shot, push in to an ECU of his closed eyes at 03.05; hold silence on "He could not see" | Pleased, then the ache. Envy of eyes that see. | FACE, SEAT, CAST | Y |
| S12 M | 03.06 to 03.06a | 89.4-98.3 | AKH g0 (cool early morning), empty ground | Drona sage small L-M walks a measuring rope with pegs across the ground; then at a small altar: flame in a bowl, namaste. | PAN left to right, ends on the altar flame (hold) | Drona measures the ground and makes offerings. | PROPS, WALK, GRADE | F |
| S13 W | 03.07 | 98.8-105.0 | AKH g1 | No puppets. Galleries rise one by one, tents and platforms pop, weapon rack fills, pennants lift, crowd silhouettes arrive. | PULL BACK + small crane up | The arena builds itself. | BUILD, CROWD | F |

### Chapter 4: शिष्य और होड़ | Pupils and Rivals  (voice 106.0 to 147.0 s, 6 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S14 S | 04.01 to 04.02 | 106.0-118.0 | AKH g1 morning-bright; chapter title | Row of pupils: Arjuna C-F (saffron, guard, practises), Karna R-M (cream, arms folded), Duryodhan R-M (king kind, teal, leans toward Arjuna). Drona L-B sage, point. | MED GROUP shot, PAN right to Karna + Duryodhan (side-eye), then hold (two-stage) | Many pupils. Karna and Duryodhan envy Arjuna. | TITLE, CAST, FACE | F |
| S15 M | 04.03 to 04.05 | 118.5-132.2 | AKH g1; tree with bird target on a high branch at the edge (NEW) | Drona sage L-F, point up. At 04.05 a round vision ring opens beside him showing tree, Drona, brothers, bird in it (four things). | TILT UP from Drona's hand to the bird (04.03), settle on Drona asking (04.04), ring pops (04.05) | The bird. "What do you see?" The four-things answer. | BOW, VRING | F |
| S16 C | 04.06 | 132.7-136.3 | AKH g1; vision ring full-frame | ECU of Arjuna's eyes (bow half-drawn behind). The ring closes on the bird until only the head fills it. | ECU push, ring closes (INSERT inside the ring) | "I see only the bird's head." | VRING, BOW, FACE | F |
| S17 M | 04.07 | 136.8-139.0 | AKH g1 | Drona sage MED, arms stiff, tiny bristle ticks radiate from his forearm (hair on end). Eyes wide. | MED, small push (136.8-139.0) | Drona's hair stands on end. | FX, FACE | F |
| S18 W | 04.07 | 139.0-141.9 | AKH g1, side view | Arjuna L draws (draw pose) and releases. Arrow streaks R. Bird head flies off with a feather puff. | SIDE WIDE, fast whip pan after the arrow (139.0-141.9) | The arrow strikes true. | BOW, FX | N |
| S19 S | 04.08 | 142.4-147.0 | AKH g2 (light warms) | Drona sage L-F rests a hand on Arjuna's shoulder (heart pose). Arjuna C-F proud. Karna R-B in shade, arms folded, watching. | MED two-shot, slow push toward Karna in the back | Drona is sure no one will equal Arjuna. Karna watches. | FACE, CAST | F |

### Chapter 5: राजकुमार मैदान में | The Princes Take the Field  (voice 148.0 to 195.9 s, 6 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S20 W | 05.01 to 05.02 | 148.0-154.4 | AKH g1 noon, banners and pennants; chapter title | Procession from L: Bhishma + Kripa (two sages, namaste) then Dhritarashtra (king, eyes shut) led by Vidura. Crowd silhouettes rise. | WIDE, PAN right with the procession | The day comes. The king arrives, Bhishma and Kripa ahead. | TITLE, WALK, CROWD | F |
| S21 M | 05.03 to 05.03a | 154.9-163.9 | AKH g1; royal women gallery R; gold stage with pearl strings | Gandhari (blindfold), Kunti (teal) + 2 queens seated on the gallery, namaste/rest. | MED, TILT UP to the canopy; pearl strings sway, glints | Women take their seats. Pearls hang from the gold stage. | SEAT, PROPS, CAST | F |
| S22 S | 05.04 to 05.04a | 164.4-173.7 | AKH g1 | Drona (white sage) + Ashwatthama (warrior, scale 0.8, olive) enter L. Then princes line up as a staircase of heights: Yudhishthira (king kind, pale blue) first, the rest in order. | MED two-shot, PULL BACK to the staircase line-up | Drona in white. The princes in order of age. | WALK, CAST | F |
| S23 I | 05.05 | 174.2-179.7 | AKH g1, marks and pole | Arrow shafts thud into marks (names painted on them). Dust streaks of riders cross the foreground. Crowd arms up. | INSERT, WHIP PAN along the marks | The princes ride, hit marks. "Wah, wah." | BOW, CROWD | F |
| S24 S | 05.05a | 180.2-185.3 | AKH g1, viewing dais | Dhritarashtra C (eyes shut, seated), Vidura R (sage, point to the field, talking). Sound rings arrive at the king's ear. | MED two-shot in profile, push to the king's ear | The king cannot see, so Vidura describes every feat. | SEAT, RING | F |
| S25 W | 05.06 to 05.07 | 185.8-195.9 | AKH g1 | Bhima (heavy, dark red, mace) from L and Duryodhan (king kind, teal, mace) from R walk down. Crowd splits into two tints. Then: Ashwatthama steps between them, arms out (plead), Drona on dais points. | WIDE pull back to symmetry, then quick PUSH to the three-shot | The crowd splits. "Hold them apart." | CAST, CROWD, WALK | F |

### Chapter 6: अर्जुन की बारी | Arjuna's Turn  (voice 196.9 to 241.5 s, 5 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S26 M | 06.01 to 06.02 | 196.9-205.2 | AKH g2 (golden hour begins); chapter title | Drona sage B-C on dais, point to the centre, then heart pose. Ashwatthama soft behind, head lowered. Instruments silent. | LOW MED, push to a CU of Drona | Music stops. "He is dearer to me than my own son." | TITLE, GRADE, FACE | Y |
| S27 W | 06.03 to 06.04 | 205.7-214.3 | AKH g2 | Arjuna (saffron + gold mail, F-L) steps into a pool of light. Conch shells on the gallery blow (rings). Crowd silhouettes rise, arms up. | TRACKING PAN right with Arjuna, eye level | Arjuna enters, conches, cheers. | CAST, RING, CROWD, PROPS, WALK, GRADE | F |
| S28 C | 06.05 to 06.06 | 214.8-224.7 | AKH g2, gallery then dais | Kunti CU: one tear rolls (06.05). Then PAN left to the dais: Dhritarashtra (eyes shut) turns toward the sound, Vidura leans in; rings arrive. | CU hold 2.5 s, then PAN | Kunti weeps. The king hears the uproar. | FX, RING, FACE, GRADE | F |
| S29 W | 06.07 | 225.2-231.7 | AKH g2, big sky | Arjuna small, bottom C, bow raised (guard). Five paper-cut shapes pop in the sky one by one on strings: fire, water, wind, cloud, mountain. Each vanishes in sparks. | LOW ANGLE, TILT UP to the sky | Arjuna makes the five and makes them vanish. | ICON, BOW, FX, GRADE | F |
| S30 I | 06.08 to 06.09 | 232.2-241.5 | AKH g2, practice rail | Iron boar glides across on a rail; five arrows streak into its mouth. Then the camera drops to a cow's horn on a swinging rope; an arrow stream fills it; big numeral 21 pops. | SIDE TRACK, then PAN DOWN | Five arrows at once. Twenty-one arrows. | BOW, ICON, GRADE | N |

### Chapter 7: द्वार से आया पर्वत | A Mountain Walks In  (voice 242.5 to 270.7 s, 3 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S31 W | 07.01 to 07.02 | 242.5-248.6 | GATE seen from inside, g3 (orange); chapter title | The cold-open frame again, now lit. Crowd parts into a lane (silhouettes slide apart). Karna steps out of the dark as a shape, into the light at 07.02. No face close-up yet. | STATIC on the gate, then slow push as he walks | Back to that moment. The crowd makes way. | TITLE, SIL, CROWD, WALK, GRADE | F |
| S32 M | 07.03 to 07.04 | 249.1-260.9 | AKH g3, sun disc big and low-left | Karna (scale 1.12, cream, kavach + kundal, bow on shoulder, C-F) beside a paper-cut golden palm R-M for scale. | LOW ANGLE, TILT UP from feet to face (zoom 1.0 to 1.5), armour glint, then HOLD on the face (two-stage) | First full reveal. Walking cliff, tall as a golden palm, shines like the sun. | CAST, PROPS, FX, GRADE | F |
| S33 W | 07.05 to 07.06 | 261.4-270.7 | AKH g3, crowd frozen | Karna gives a light bow (lean 8, small namaste). Drona + Kripa (sages L-B) stiffen. Then the whole assembly turns as one; a big hanging question mark drifts in above them. | MED, then PULL BACK to WIDE | Only a light bow. "Who is he?" | ICON, CROWD, CAST, GRADE | F |

### Chapter 8: अर्जुन के बराबर | Matching Arjuna  (voice 271.7 to 310.4 s, 5 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S34 S | 08.01 to 08.02 | 271.7-280.5 | AKH g3; chapter title | Karna R-F (flipped, point) and Arjuna L-F (guard; head lowers then lifts) face to face in profile. Karna talks (voice-driven mouth). Long shadows. | TWO-SHOT PROFILE, slow push | The unknown brother. "I will do more than you." | TITLE, CAST, FACE, GRADE | Y |
| S35 W | 08.02a to 08.03 | 281.0-290.5 | AKH g3 | Crowd rises as one (silhouettes spring up). Then MED split: Duryodhan L (open arms, delighted) vs Arjuna R (head down, fists). | WIDE, then PUSH DOWN into the split two-shot | Everyone stands. Delight against shame and anger. | CROWD, FACE, CAST, GRADE | F |
| S36 I | 08.04 | 291.0-296.2 | AKH g3, sun-gold tint | ECHO of ch06: fast bursts of the five shapes, boar + arrows, horn, with Karna as the archer. Drona nods. | QUICK CUTS (1 to 2 s each), handheld | He does everything Arjuna did. | ICON, BOW, CAST, GRADE | N |
| S37 S | 08.05 | 296.7-304.4 | AKH g3 to g4 | Duryodhan (king, teal) hugs Karna (cream). Then Duryodhan sweeps an arm across the arena. | MED two-shot push, then WIDE | "By good fortune I found you. Command me and the Kuru kingdom." | HUG, CAST, GRADE | F |
| S38 C | 08.06 | 304.9-310.4 | AKH g4 | Karna CU: steady, gaze moves from Duryodhan to Arjuna on "duel". Reverse: Arjuna's tight jaw. | CU push, cut to reverse CU | Only friendship, and a duel. | FACE, CAST, GRADE | F |

### Chapter 9: दो भाई, आमने-सामने | Two Brothers Face to Face  (voice 311.4 to 360.5 s, 6 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S39 M | 09.01 | 311.4-316.4 | AKH g3, first cloud shadow from the left; chapter title | Arjuna MED, point at Karna, talking. Low angle. | LOW MED, push | "Whoever comes uninvited..." | TITLE, FACE, GRADE | Y |
| S40 C | 09.02 to 09.03 | 316.9-328.7 | AKH g3, sun on the right | Karna MED, calm. On "speak in arrows" he lifts the bow (arm up). | EYE-LEVEL MED, push to CU | "The arena is for all." "Speak in arrows." | FACE, CAST, GRADE | F |
| S41 I | 09.04 | 329.2-333.5 | Sky, storm tint | No puppets. Hanging clouds swing in, lightning flash, a rainbow arc. | TILT UP, shake on the flash | Clouds, lightning, rainbow. | WX, RING | F |
| S42 W | 09.05 to 09.06 | 334.0-344.4 | AKH split light: left under dark cloud, right in sun | Arjuna L in shade (muted). Sun disc parts the cloud on the right; a beam of light lands on Karna R. | Slow PAN left to right, shade into light | Indra watches his son; the Sun clears his own son's sky. | WX, GRADE, CAST | F |
| S43 M | 09.07 to 09.08 | 344.9-353.7 | AKH gallery, split-lit | Crowd splits into two tints. Kunti (queen, teal) sways and tilts back (faint). Vidura (sage) steps in and sprinkles water from a small pot. | MED, push | Kunti faints, Vidura revives her. | CROWD, FAINT, PROPS | F |
| S44 C | 09.09 | 354.2-360.5 | AKH, shade/sun split behind | Kunti CU, eyes open. Small and dark behind her: Karna L and Arjuna R in armour, facing. Her hands lift (plead) and drop (rest). | CU, slow push; background darkened (focus-pull look) | She can do nothing. | FACE, CAST | F |

### Chapter 10: वह सवाल | The Question  (voice 361.5 to 400.2 s, 4 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S45 W | 10.01 to 10.02 | 361.5-368.7 | AKH g4 deep orange; chapter title | Kripa (sage, ochre, no staff, namaste) steps between Karna L and Arjuna R at the back; calm. | WIDE, push to MED on Kripa | Kripa, who knows the rules. | TITLE, CAST, GRADE | Y |
| S46 S | 10.03 to 10.05 | 369.2-383.5 | AKH g4 | Over Kripa's shoulder onto Karna. Kripa (point, talking). A hanging question mark lowers above Karna. Cut-in at 10.04: Arjuna behind, arms folded. | OTS MED, slow push (two-stage: OTS Karna, then Arjuna cut-in at 375.5) | "Tell us your parents. Sons of kings do not fight the low-born." | ICON, FACE, CAST, GRADE | F |
| S47 C | 10.06 | 384.0-389.3 | AKH g4 dim | Karna CU: head slowly bows. A hanging paper-cut lotus lowers in front and droops; rain drops fall. | CU, imperceptible push | A lotus drooping in the rain. | ICON, FX, FACE, CAST, GRADE | F |
| S48 W | 10.07 to 10.08 | 389.8-400.2 | AKH g4, sun behind cloud | Karna C-F alone, head bowed. Crowd silhouettes completely still. No camera move except a push under 3 percent. Hold. | WIDE hold (10.4 s) | No answer. Skill and armour, not the identity they demanded. | CROWD, CAST, GRADE | F |

### Chapter 11: दुर्योधन का फ़ैसला | Duryodhan's Decision  (voice 401.2 to 443.6 s, 4 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S49 M | 11.01 to 11.03 | 401.2-413.6 | AKH g4 sunset gold, long shadows, first lamps; chapter title | Duryodhan (king, teal) strides in from R to C, low angle, three fingers up. Three small emblems hang above: crown, sword, flag. | LOW ANGLE push as he strides in, then TILT UP to the emblems (two-stage) | Three kinds who may claim kingship. | TITLE, ICON, WALK, GRADE | F |
| S50 S | 11.04 | 414.1-419.7 | AKH g4 | Duryodhan points at Karna (point). Karna still, bow down. Drona + Kripa tiny behind. The question mark swings out of frame. | TWO-SHOT, pan to the golden seat | "I make Karna king of Anga." | PROPS, CAST, GRADE | F |
| S51 W | 11.05 to 11.05a | 420.2-432.6 | AKH g4, petals in the air | Karna C (seated on the golden seat), two priests (sage kinds L and R) pour water from pots. Petals, parched grain, gold coins fall. | WIDE, push in, then drift up with the falling petals (two-stage) | The anointing. | SEAT, PROPS, FX, CAST, GRADE | F |
| S52 M | 11.06 to 11.07 | 433.1-443.6 | AKH g5 (lamps lit at the edges) | Umbrella (chhatra) rises over Karna, fans (chamar) wave, crowd cheers. On 11.07 the hanging question mark is replaced by a hanging crown. | LOW ANGLE, CRANE UP to the umbrella, hold | The same assembly that asked now sees a king. | PROPS, ICON, CROWD, CAST, GRADE | F |

### Chapter 12: मित्रता का वचन | A Promise of Friendship  (voice 444.6 to 487.1 s, 5 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S53 S | 12.01 to 12.03 | 444.6-456.7 | AKH g5; chapter title | Karna (crown on, plead then namaste) and Duryodhan (heart) in an over-shoulder two-shot. | TWO-SHOT OTS, slow push (two-stage) | "What can I give?" "Your friendship." "So be it." | TITLE, CAST, FACE, GRADE | Y |
| S54 X | 12.04 | 457.2-460.9 | AKH g5, last sun low, lamp flames behind | Duryodhan + Karna embrace as SILHOUETTES. A joined-hands icon glows small behind them. | LOW WIDE, static | Both feel great joy. | HUG, SIL, ICON, CAST, GRADE | F |
| S55 W | 12.05 to 12.06 | 461.4-470.5 | AKH g5 | Adhiratha (old man, stooped, trembling, staff, sweat) shuffles in at L-F toward C. Karna R-B turns. | PAN to catch him, then slow push | The charioteer who raised him comes in. | OLD, WALK, CAST, GRADE | F |
| S56 S | 12.07 to 12.08 | 471.0-481.5 | AKH g5 | Karna puts the bow down and bows deep (lean 35, head down, wet hair gleams). Adhiratha pulls his cloth over his feet. | MED two-shot, push to the bowed head | He bows, still wet from the anointing. The father covers his feet. | CAST, OLD, GRADE | F |
| S57 C | 12.09 | 482.0-487.1 | AKH g5 | CU hug: Adhiratha's weeping face over Karna's shoulder; tears fall onto Karna's head. | CU, slow push | He embraces him and weeps. | HUG, FX, OLD, FACE, CAST, GRADE | F |

### Chapter 13: ताना और जवाब | The Taunt and the Answer  (voice 488.1 to 543.0 s, 6 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S58 W | 13.01 to 13.03 | 488.1-501.9 | AKH g5 dusk; chapter title | Bhima (heavy, laughing) strides out of the crowd and points at Karna (R). Then LOW CU of Bhima's laughing mouth. A hanging whip swings in on 13.03. | WIDE, then PUSH to a LOW CU (two-stage) | "Charioteer's son... take the whip." | TITLE, CAST, FACE, ICON, GRADE | F |
| S59 I | 13.04 | 502.4-507.6 | Yagna fire (insert), dark | A sacrificial fire, ghee dripping. A small dog silhouette creeps to the edge, then stops. (If the owner softens line 13.04: use a CU of Karna instead.) | STATIC insert, flame flicker | Ghee of the sacrifice. A dog has no right. | PROPS | F |
| S60 C | 13.05 | 508.1-514.1 | AKH g5, low sun disc | Karna CU: lips quiver, deep breath, eyes lift. The camera TILTS UP to the low sun disc. | CU, then TILT UP | He looks at the Sun. | FACE, CAST, GRADE | F |
| S61 M | 13.06 | 514.6-522.2 | AKH g5 | Duryodhan rises fast (lean forward, point, anger). | LOW ANGLE push with a small shake | He rises like a rutting elephant. | FACE, RING, GRADE | Y |
| S62 I | 13.07 to 13.07a | 522.7-531.7 | VOID, hanging cutouts | Three paper-cut vignettes lower on strings: a river springing from mist; a water pot with Drona's head; a reed clump with Kripa. They rise out. | STATIC, then rise | The origins of heroes and rivers are hard to know. | ICON | N |
| S63 S | 13.08 to 13.09 | 532.2-543.0 | AKH g5, sun touches the horizon | Duryodhan (open hand) and Karna C. Armour glints. Sun disc behind them. | TWO-SHOT, PULL BACK and CRANE UP to wide | A tiger from a doe? A king of the whole earth. | GRADE, FX, CAST | F |

### Chapter 14: सूरज ढला, सवाल रह गया | The Sun Sets, the Question Stays  (voice 544.0 to 601.0 s, 7 shots)
| # | Lines | Voice s | Set / light | Puppets and poses | Camera | Beat | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S64 W | 14.01 to 14.02 | 544.0-551.8 | AKH g5 to g6: sun sinks, sky goes indigo, lamps light one by one; chapter title | Duryodhan holds Karna's hand and leads him out L (glide walk). Crowd silhouettes thin out. | CRANE DOWN from the sinking sun to the pair | The sun sets. He leads him out. | TITLE, GRADE, WALK, CROWD, CAST | F |
| S65 X | 14.02a to 14.02b | 552.3-564.2 | GATE g6, lamp-lit | Seen from the gate: Pandavas + Drona, Kripa, Bhishma and the crowd leave as black SILHOUETTES in the lamp-lit dusk; three groups point three ways. | STATIC wide, slow pan, then cut-in to the three pointing groups at about 558 s (two-stage) | People name the winner of the day. | CROWD, SIL, GRADE | F |
| S66 C | 14.03 | 564.7-570.9 | AKH gallery g6, lamps | Kunti alone CU: her eyes find the glint of Karna's earrings far below; a soft smile and a tear. | CU hold, slow push | She knows him by his marks. | FACE, FX, GRADE | F |
| S67 M | 14.04 to 14.05 | 571.4-581.1 | AKH edge g6, lamplight | Duryodhan relieved (shoulders drop) walking beside Karna. Camera pans on to Yudhishthira (king, pale blue, small) near a lamp, head tilted, thoughtful. | MED, PAN | Duryodhan's fear fades. Yudhishthira is impressed. | FACE, GRADE | F |
| S68 I | 14.06 | 581.6-588.0 | AKH night g6, top view | Two bows lie crossed on the sand under a lamp. The golden seat stands empty far behind. | TOP-DOWN, slow pull | A kingdom and a friend. The duel is unfinished. | BOW, GRADE | F |
| S69 C | 14.07 | 588.5-593.1 | AKH night g6 | Karna CU, alone in lamplight, eyes on the first star. The hanging question mark hovers faintly above, turning slowly. | CU push, hold | The question stays in his mind. | FACE, ICON, CAST, GRADE | F |
| S70 W | 14.08 to 14.09 | 593.6-601.0 | AKH night g6, empty lit arena, curtains | No puppets. Curtains close during 14.09 (ScreenOverlay open 1 to 0). Fade to the shared EndCard. | STATIC wide | Sign-off. | - | Y |

S04 note: light the four icons at about 24.5, 25.8, 27.0 and 28.1 s (question, whip, crown, joined hands), then check by ear. S29 note: space the five shapes across 225.2 to 231.7 s the same way; S36 echoes S29 and S30 in 1 to 2 s bursts.

### Placeholders for the 6 N shots in the first rough render
| Shot | Placeholder using the current engine |
|---|---|
| S04 | Black stage, English title in gold text, no icons (four plain circles at most). |
| S09 | SAB night stars, two black silhouettes (filter or black overlay) and the sun orb. |
| S18 | Arjuna in guard pose, a white streak rectangle crossing the frame, the arena target disc flashes. |
| S30 | Target-pole disc and a moving rectangle as the boar; a second swinging rectangle as the horn. |
| S36 | Reuse the S29 and S30 placeholders in 1 to 2 s cuts. |
| S62 | Three `HangingCloud`s lowering and rising, no art. |

**Y shots (current assets as they are, 11):** S06, S07, S10, S11, S26, S34, S39, S45, S53, S61, S70.
**F shots (fallback, 53):** S01, S02, S03, S05, S08, S12, S13, S14, S15, S16, S17, S19, S20, S21, S22, S23, S24, S25, S27, S28, S29, S31, S32, S33, S35, S37, S38, S40, S41, S42, S43, S44, S46, S47, S48, S49, S50, S51, S52, S54, S55, S56, S57, S58, S59, S60, S63, S64, S65, S66, S67, S68, S69.

### Fallback recipe per asset (what an F shot uses until the asset exists)
| Code | Fallback with the current engine |
|---|---|
| GRADE | A semi-transparent orange or violet rectangle over the finished frame; the sun circle moved by hand. |
| CAST | Colour swaps and scale only (Karna 1.12 cream, Arjuna saffron, Bhima stretched wide); no kavach, no crown. |
| FACE | Neutral face; feeling from head tilt, lean, mouth and blink. |
| CROWD | The gallery's round heads as they are; no standing, no turning. |
| TITLE | A plain gold Georgia text box in the style of `Subtitle`. |
| ICON | Skip, or `HangingCloud` as a stand-in. |
| FX | `Dust` only. |
| PROPS | Plain circles and rectangles (a pole, an ellipse, the arena target disc). |
| WALK | The puppet slides at constant speed, no bob. |
| BOW | Guard pose plus a white streak rectangle; the arena target disc as the target. |
| RING | Camera shake only. |
| SIL | A black rectangle or a brightness-0 filter on the puppet group; the gate is a dark rectangle with the `lampGlow` gradient. |
| SEAT | The puppet simply stands on the dais. |
| HUG | Two puppets overlapped in the plead pose. |
| OLD | Sage kind with lean 14 and the staff. |
| RIVER | SAB night with stars and the dark floor. |
| VRING | Skip the ring. |
| WX | A white flash rectangle plus `HangingCloud`s. |
| BUILD | Static set with a pull-back. |
| FAINT | Lean back 25 degrees plus a head tilt. |

## 7. NEW engine assets, ranked by how many shots use them
Effort is a guess, not measured: S = a few hours, M = about a day, L = two days or more (one editor session each). SR is not tagged per shot because every shot needs it.

| Rank | Code | Asset | Shots | Count | Effort |
|---|---|---|---|---|---|
| 1 | SR | **Shot runner + chapters.** `chapters` array in `timeline.json` (14 entries, scene ch01 to ch14, boundaries in the middle of each gap); `SCENES.ch01..ch14` in `Film.tsx`; a `Shots` helper (list of from, to, render; hard cut or 6-frame dissolve; local frame per shot); a `CamPath` helper (camera keyframes by second, easing, shake); one `Sequence` per spoken line so `useMouth(line_NN.wav)` reads the right slice of the voice; the chapter curtain wipe; the music mix (`music.wav` exists, `Film.tsx` does not play it). | all | 70 | M |
| 2 | GRADE | **Time-of-day grade.** One `grade` value 0 to 1: sky gradient stops, sun disc position on an arc and its colour, a screen tint rectangle (multiply/overlay), lamps-on state at the arena edges (`HangingLamp` and `Flame` already exist). Seven stops g0 to g6. Gives the sunset arc of the whole film. | S09 S12 S26 S27 S28 S29 S30 S31 S32 S33 S34 S35 S36 S37 S38 S39 S40 S42 S45 S46 S47 S48 S49 S50 S51 S52 S53 S54 S55 S56 S57 S58 S60 S61 S63 S64 S65 S66 S67 S68 S69 | 41 | S |
| 3 | CAST | **Cast pack.** Costume parts and prop toggles on `Puppet`: kavach, big kundal, Karna's crown, Arjuna's gold mail, Bhima's width and mace, bow (held, down, on the shoulder), staff on/off, Gandhari's blindfold strip, two more sage head variants (bald or turban, short beard), a little face difference per warrior (brow weight, moustache). Karna and Arjuna must differ by face and dress, not only colour. | S06 S11 S14 S19 S21 S22 S25 S27 S32 S33 S34 S35 S36 S37 S38 S40 S42 S44 S45 S46 S47 S48 S50 S51 S52 S53 S54 S55 S56 S57 S58 S60 S63 S64 S69 | 35 | M |
| 4 | FACE | **Face moods.** On `Head`: brow angle and lift (anger, sadness, wonder), mouth curve (smile, frown, laugh, quiver), eye look direction (up, down, side), plus tear and sweat drops. Eyes shut already works (blink 1). | S07 S08 S11 S14 S16 S17 S19 S26 S28 S34 S35 S38 S39 S40 S44 S46 S47 S53 S57 S58 S60 S61 S66 S67 S69 | 25 | M |
| 5 | CROWD | **Crowd silhouettes.** Faceless rows for the galleries and the floor: sit, rise (spring), cheer (arms up), turn the head to the gate, split in two tints, leave. | S01 S03 S13 S20 S23 S25 S27 S31 S33 S35 S43 S48 S52 S64 S65 | 15 | M |
| 6 | TITLE | **Titles.** Film title card, chapter plaque (Devanagari / English), hanging place label. Sits above the subtitle zone. | S04 S06 S10 S14 S20 S26 S31 S34 S39 S45 S49 S53 S58 S64 | 14 | S |
| 7 | ICON | **Hanging paper-cut kit.** One string-and-bob renderer with pop in and pop out, and about 16 cutouts: question mark, whip, crown, joined hands; fire, water, wind, cloud, mountain; lotus; three emblems (crown, sword, flag); river source, water pot, reed clump. | S04 S29 S30 S33 S36 S46 S47 S49 S52 S54 S58 S62 S69 | 13 | M |
| 8 | FX | **Particles.** Gold mantra dust, petals, parched grain, coins, tear and sweat drops, glint sparkle, bristle ticks, feather puff, arrow trail. Seeded random like `Dust`. | S06 S08 S17 S18 S28 S29 S32 S47 S51 S57 S63 S66 | 12 | S |
| 9 | WALK | **Glide-walk.** Slide with a rock and a bob plus a footfall dust puff; a hand-held pair for S64. This is the shadow-theatre habit; a real leg cycle is not planned. | S12 S20 S22 S25 S27 S31 S49 S55 S64 | 9 | S |
| 10 | PROPS | **Prop kit.** Umbrella (chhatra), fans (chamar), golden seat, water pot (kalash), conch, golden palm, pearl strings, measuring rope + pegs, altar bowl, yagna fire + ghee ladle, dog silhouette. | S12 S21 S27 S32 S43 S50 S51 S52 S59 | 9 | M |
| 11 | BOW | **Bow and arrows.** Bow-draw pose (front arm straight, rear arm to the cheek, bow moves to the front hand), arrow prop (fly, stick, stream), targets: bird on a tree branch that breaks, iron boar on a rail, cow horn on a swinging rope, marks with named shafts, two bows lying on sand. | S15 S16 S18 S23 S29 S30 S36 S68 | 8 | L |
| 12 | RING | **Sound rings + shake.** Concentric rings that travel across the frame (roar, conch, what the blind king hears) and a camera shake. | S02 S03 S24 S27 S28 S41 S61 | 7 | S |
| 13 | SIL | **Silhouette + gate.** A wrapper that turns any puppet into a black cutout with a rim light, and the gate arch set piece (dark opening, backlit) for the akhada. | S02 S05 S09 S31 S54 S65 | 6 | S |
| 14 | SEAT | **Seated by occlusion.** A seat, stool or throne front panel hides the legs and the puppet drops a little. For the blind king, the queens and Karna's golden seat. | S10 S11 S21 S24 S51 | 5 | S |
| 15 | HUG | **Embrace pair.** Two puppets overlap, arms around each other, one in front; must also work as silhouettes and in close-up. | S37 S54 S57 | 3 | M |
| 16 | OLD | **Old man (Adhiratha).** Stoop (lean and shorter), tremor, shoulder sheet, sweat drops, staff on. | S55 S56 S57 | 3 | M |
| 17 | VRING | **Vision ring** (the plan's "roshni ka bubble"): a circular mask that opens and zooms inside a shot. | S15 S16 | 2 | S |
| 18 | RIVER | **River bank set** (night and dawn): sky, stars or moon, far bank, water with shimmer lines, reeds, the basket with the baby bundle. | S08 S09 | 2 | M |
| 19 | WX | **Weather.** Lightning flash, rainbow arc, god-ray beam, cloud parting, darken half the frame. | S41 S42 | 2 | M |
| 20 | FAINT | **Faint.** Tilt the whole puppet around its feet, with Vidura catching. | S43 | 1 | S |
| 21 | BUILD | **Arena build-up.** Galleries rise one by one, tents pop, weapon rack fills, pennants lift. | S13 | 1 | M |

Not in the list on purpose: forest and hut sets (this story never leaves the arena, the hall and the river), a horse cut-out (riders are dust streaks, S23), a leg-walk cycle (glide-walk is enough), a Surya puppet (the sun disc is Surya).

## 8. Build order (smallest set that unlocks the most shots first)
| Wave | What | Assets | Shots at full quality after it | Chapters fully done | Note |
|---|---|---|---|---|---|
| Wave 0 | Before any picture | SR | 1 of 70 (S70 only; the rough pass still renders 64) | - | Add `chapters` to `timeline.json`, `SCENES.ch01..ch14`, the shot runner. Then build every chapter from this plan with the F fallbacks and render the first rough pass (64 shots). |
| Wave 1 | Cheap bundle (8 x S) | GRADE, TITLE, FX, RING, WALK, SEAT, SIL, VRING | 5 of 70 | - | Biggest look change for the least work: the sunset arc on 41 shots, chapter plaques, sound rings, silhouettes, glide-walk. |
| Wave 2 | People (M + M) | CAST, FACE | 26 of 70 | - | The film's feeling: Karna reveal, faces on the key lines. |
| Wave 3 | Crowd + icons (M + M) | CROWD, ICON | 43 of 70 | 1, 10 | The assembly, and the four-icon device. |
| Wave 4 | Props + bow (M + L) | PROPS, BOW | 59 of 70 | 1, 4, 5, 6, 7, 10, 11, 13, 14 | Coronation, bird test, the five shapes, boar and horn. |
| Wave 5 | Specials (5 x M, 1 x S) | OLD, HUG, RIVER, WX, BUILD, FAINT | 70 of 70 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14 | Adhiratha, embraces, river, storm, build-up, faint. |

After each wave, re-render only the chapters that changed. CAST should land before the final render of ch07: the Karna reveal (S32) is weak with a plain warrior. Wave 1 is the best first step because 41 shots change look for about one editor session.

## 9. Render plan
- **One composition, 14 chunks.** `EpicFilm` (1920x1080, 30 fps, `durationInFrames` = ceil(duration x 30) = 18057), props `id=film-m04-karna`, `mute=true`, one chunk per chapter with `--frames=A-B --concurrency=1`. Boundaries sit in the middle of the 1.0 s gap between chapters, so each chapter has 0.5 s of lead-in and the curtain wipe crosses the boundary.
- **Video only, audio once.** `mute` drops the `<Audio>`; `useMouth` still reads the line files, so lips still sync. After all chunks: one `ffmpeg -f concat -c copy` for the video, then one mux of `voice.wav` (+ `music.wav` ducked) into the final file. This avoids audio seams between chunks.
- **One heavy command per Bash call, never in the background, never two at once** (machine limits). Render a chunk, wait, check, next.
- **Rough pass first:** all chunks at `--scale=0.5` for review, fix, then the full-size render per chapter.
- **Per chunk checks:** frame count equals B-A+1 (ffprobe), then 3 stills (first, middle, last) one ffmpeg call at a time. Keep every chunk file until the final mux is verified; a failed chunk is re-rendered alone. Delete chunks and temp WAVs after that.
- **Speed (honest range):** the only measurement is 60 frames in 6.7 s = 0.11 s a frame on a simple scene (`stage-pilot/speedtest-60f.mp4`). At that speed the film is about 33 minutes; with crowds, particles, a silhouette filter and glow assume 0.3 s a frame = about 90 minutes. Not measured on a full chapter. **First action: render ch04 (the bird test, many effects) and read the real seconds a frame, then fix the plan.** If a chapter is too slow, bake glows to image sprites before cutting shots.

| Chunk | Shots | Voice s | Chunk s (from to) | Frames A-B | Frames | At 0.11 s | At 0.30 s |
|---|---|---|---|---|---|---|---|
| ch01 | 5 | 0.3-32.0 | 0.00-32.47 | 0-973 | 974 | 1.8 min | 4.9 min |
| ch02 | 4 | 33.0-65.6 | 32.47-66.12 | 974-1982 | 1009 | 1.8 min | 5.0 min |
| ch03 | 4 | 66.6-105.0 | 66.12-105.52 | 1983-3165 | 1183 | 2.2 min | 5.9 min |
| ch04 | 6 | 106.0-147.0 | 105.52-147.51 | 3166-4424 | 1259 | 2.3 min | 6.3 min |
| ch05 | 6 | 148.0-195.9 | 147.51-196.36 | 4425-5890 | 1466 | 2.7 min | 7.3 min |
| ch06 | 5 | 196.9-241.5 | 196.36-242.04 | 5891-7260 | 1370 | 2.5 min | 6.8 min |
| ch07 | 3 | 242.5-270.7 | 242.04-271.18 | 7261-8134 | 874 | 1.6 min | 4.4 min |
| ch08 | 5 | 271.7-310.4 | 271.18-310.92 | 8135-9327 | 1193 | 2.2 min | 6.0 min |
| ch09 | 6 | 311.4-360.5 | 310.92-361.03 | 9328-10830 | 1503 | 2.8 min | 7.5 min |
| ch10 | 4 | 361.5-400.2 | 361.03-400.71 | 10831-12020 | 1190 | 2.2 min | 6.0 min |
| ch11 | 4 | 401.2-443.6 | 400.71-444.11 | 12021-13322 | 1302 | 2.4 min | 6.5 min |
| ch12 | 5 | 444.6-487.1 | 444.11-487.59 | 13323-14627 | 1305 | 2.4 min | 6.5 min |
| ch13 | 6 | 488.1-543.0 | 487.59-543.55 | 14628-16305 | 1678 | 3.1 min | 8.4 min |
| ch14 | 7 | 544.0-601.0 | 543.55-601.88 | 16306-18056 | 1751 | 3.2 min | 8.8 min |
| total | 70 | | | | 18057 | 33 min | 90 min |

## 10. Critique pass (Step E): what I changed
1. **Sound off, can someone guess the point?** Strong picture-only beats: the faceless silhouette and the roar (S02), the four icons (S04), the ring closing on the bird's head (S16), the five shapes (S29), shade against sun (S42), faint and water (S43), the bowed head and the lotus (S47, S48), the crown replacing the question mark (S52), the old man's tears (S57), whip then sun (S58 to S60), sunset and lamps (S64), two bows crossed (S68). Weakest: ch03 and ch05 (people standing in a hall or a line). Their help: the blind king's closed eyes and sound rings (S11, S24), pearls and the arrow marks as inserts (S21, S23).
2. **Same layout twice in a row?** Found and fixed by script: S12 to S14 were three wides in a row (now medium, wide, group-shot); S29 and S30 were two inserts (S29 is now a low-angle wide); S32 and S33, S39 and S40, S64 and S65 were same-type pairs (S33 ends wide, S40 ends in a close-up, S65 is a silhouette). S16 became an extreme close-up of the eyes and S17 a medium, so two face close-ups do not touch; the arrow (S17, S18) is split into two shots because it is two actions.
3. **Text too long or small?** There is no card text. Only the title, chapter plaques and one place label, all big and plain.
4. **Borrowed from another topic or channel?** No. The cast is ours; the sun, strings, icons and silhouettes are new for this film; no halo, no blood.
5. **Too much?** 70 shots and 20 new assets look like a lot, but 64 shots render now with fallbacks and the assets are built in waves, with a re-render of only the changed chapters.

## 11. Open questions
1. **Dog shot S59** follows the owner's decision 3 on line 13.04 (`verdict.md`). If the dog image is softened, S59 becomes a close-up of Karna (FACE); if the line is cut, S58 takes the time.
2. **Horses** (05.05) are not drawn; riders are dust streaks. A horse cut-out would be one more asset (M). Fine?
3. **Five sages share one head** (Drona, Kripa, Vidura, Durvasa, Bhishma). CAST adds two head variants; without them they differ only by cloth and position.
4. **Surya is the sun disc**, not a puppet. Fine?
5. **Glide-walk** instead of a leg cycle (S12, S20, S22, S25, S27, S31, S49, S55, S64). A real leg cycle is L effort and is not planned.
6. **Music:** `music.wav` is in the folder, `Film.tsx` ignores it. The plan assumes low music under the voice and quiet under the last two lines of ch10 (S48), as the script's stage note says. Confirm.
7. **Curtains on close-ups:** kept (the proscenium never leaves). The drapes could slide out on close-ups for a more filmic look; that changes the approved look, so not done.

## Decisions
1. **This plan:** Approve and build from it / Change (what) / Reject. Suggestion: ____
2. **First step:** Wave 0 + rough pass with fallbacks (Recommended) / Wave 1 first / Other. Suggestion: ____
3. **Open questions 1 to 7 above:** answer each or say "editor decides". Suggestion: ____
4. **This file:** Mark reviewed / Keep open. Suggestion: ____
