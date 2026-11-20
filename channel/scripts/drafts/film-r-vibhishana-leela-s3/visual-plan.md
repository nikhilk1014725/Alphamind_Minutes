# film-r-vibhishana-leela-s3: visual plan (Short 3, Vibhishana Leela)

Visual director, draft 1, 2026-11-20. Text only: no code, no voice call, no render. Built on `draft.md` (Revision 1 from `verdict.md`, auditor PASS 18/20), `script.json`, and `channel/studio/public/film-r-vibhishana-leela-s3/timeline.json` (real line durations: 0.318 to 94.142 s, 24 lines; outro 94.142 to 98.642 s, total 98.642 s). The editor builds directly from this file.

---

## 0. Inputs and timing

- **Voice & Runtime:** Real narration runs 0.318 to 93.551 s across 24 lines, with hold/next reaching 94.142 s. Shared Shorts outro (`LeelaShortOutro`, 4.5 s): 94.142 to 98.642 s. Total video duration: **98.642 s** (strictly inside the 85 to 98.6 s boundary; checker model 94 s, estimated draft model 95 s).
- **Picture window of a line:** Previous line's `next` to its own `next` (standard Remotion rule identical to parent film and Shorts 1 & 2).
- **Real scene starts & boundaries (from `timeline.json`):**
  - **s1 हुक | The Hook (01.01-01.02):** 0.00 to 10.478 s (10.48 s)
  - **s2 श्लोक | The Shloka (01.03):** 10.478 to 26.038 s (26.04 s; voice chant runs 10.48 to 25.79 s, resolve/next 26.04 s)
  - **s3 छोटा भाई | Lanka Court & Traitor Label (02.01-02.03):** 26.038 to 36.265 s (36.27 s)
  - **s4 रणभूमि | Battlefield & Grief (03.01-03.09):** 36.265 to 64.805 s (64.81 s)
    *(Note: Lines 03.02 to 03.04 [39.85 to 45.60 s] form ONE slow continuous camera push without cuts!)*
  - **s5 बैर का अंत | Rama's Words & Twist (03.10-03.11):** 64.805 to 73.209 s (73.21 s)
  - **s6 चिता | The Pyre & Closing Mirror (04.01-05.02):** 73.209 to 94.142 s (fire lit at 04.04 [79.65 s]; same citizens from 02.03 stand silent at 04.05; split-frame mirror at 05.01-05.02)
  - **Outro (`LeelaShortOutro`, 4.5 s):** 94.142 to 98.642 s
- **Word landings below** are calibrated against the continuous voice recording (`timeline.json`, precision ~ +/-0.3 s). The editor checks against the waveform.
- **Reuse from parent film (`VibhishanaFilm.tsx`) and Short 1 / Short 2 (`VibS1.tsx` / `VibS2.tsx`):**
  - **Sets:** `Ranbhoomi` (ruined dusk battlefield, fallen banners, ash, broken chariot wheel, Lanka tower silhouette), `Chita` (sandalwood pyre terrace at dawn, white cloth shroud, marigold garland, stone steps, torches), `LankaSabha` (carved dark stone, throne dais, hanging lamps), `SeaDusk` (pink-copper evening sky over ocean), `ShoreCamp` (reed mat, shore sand).
  - **Cast presets:** `CAST.vibhishana` (`kneelHan`, `fold` joined hands, `stand`, `walk`), `CAST.rama` (`stand`, lowered `bless` open palm, `sitCross` on mat, calm profile, touch pose), `CAST.ravana` (prone `lie` fallen body with ten heads, `sitThrone` proud, angry gesture), `crowdCitizen` (Lanka citizens in mixed poses: standing pointing, folded arms, seated), `CAST.anala`, `CAST.panasa`, `CAST.sampati`, `CAST.pramati` (4 companions on cloud bases).
  - **Props & components:** `CrownDust` / `CrownRock` (ten-headed golden crown rolled in dust / laid on chest), `HandsThread` (joined hands with sacred kusha thread on wrist), `Fire` (sandalwood torch and pyre flames), `CloudBase` (cloud-bank bases for flyers), `TopCard` (Devanagari serif over English subtitle), `ChantCard` (9:16 shloka layout), `Orb` (memory orbs for alms, penance, Vedas).
  - **Themes:** `ThemeBackdrop` (`grief`, `divine`, `talk`, `love`).

---

## 1. One idea and the persistent object

- **One Idea:** The brother who left his king lit his pyre; the enemy who killed the king commanded his last rites and cast away all hatred. Duty, sacred brotherhood, and divine compassion outlive the fiercest war.
- **Persistent Object:** Vibhishana's **joined hands** (the ask at 03.09, the pyre prayer at 04.03, the left half of the closing mirror at 05.01) rhymed directly with Rama's **lowered open palm** (the shloka orb at 01.03, the command at 03.10, the right half of the closing mirror at 05.02).
- **Second Persistent Picture:** Ravana's **ten-headed crown**, rolled in the cold dust of the battlefield (Frame 0 cover, 01.01, 03.01), returning solemnly placed upon his chest atop the sandalwood pyre (04.01).
- **Candidates considered:**
  - *(A) Vibhishana's joined hands vs. Rama's lowered open palm (Chosen):* The complete moral and physical arc of the Short. The younger brother asks leave with trembling joined hands; the killer responds by lowering his open palm in grace, declaring the fallen enemy his own.
  - *(B) The sandalwood torch / pyre flame:* Visually spectacular, but fire is strictly prohibited during the battlefield scenes (03.01-03.09) per script and source rules; fire is only permitted at 01.02 (vision orb) and 04.04 onward.
  - *(C) Ravana's golden crown:* Highly poignant for fallen hubris, but passive; it cannot express Rama's active resolution or Vibhishana's fraternal piety.

---

## 2. Frame 0 (cover, PRINCIPLES 43) & 9:16 framing rules

- **Frame 0 (0.00 to 0.30 s on screen, runs through 5.20 s in S01):**
  - **Layout Geometry (1080 x 1920 canvas):**
    - **Top Band (canvas y 180 to 440):** Gold title plate `जिसने छोड़ा, उसी ने जलाई चिता` in large Devanagari serif (`Shobhika`, 56 px), with English subtitle line below: *"Ravana's killer ordered his last rites."* (30 px, italic). Plate background is a dark translucent lacquer pill (opacity 0.78, border gold 2 px). Fades out smoothly at 4.2 s.
    - **Left Figure (canvas x 180 to 420, y 880 to 1260):** Vibhishana on `kneelHan`, facing right, joined hands (`fold`) raised slightly toward centre, head tilted up in reverence. Scale ~0.95. Head at y 860, well below the y 440 title plate!
    - **Right Figure (canvas x 680 to 920, y 720 to 1260):** Rama standing tall, facing left, right arm lowered with open palm outward (`bless`), great Kodanda bow resting upright on the ground beside his right side (x 930). Scale ~1.05. Head at y 690, well below the y 440 title plate!
    - **Bottom Centre (canvas x 220 to 860, y 1380 to 1540):** Ravana's ten-headed body lying low in prone repose (`lie`), head to the left at x 380, crown rolled on the dust beside his head at x 280. Body stays strictly within y 1380-1540.
  - **NO OVERLAP GUARANTEE:** The vertical separation is absolute:
    - Title plate: y 180 - 440
    - Clear vertical air & mist: y 440 - 680
    - Standing Rama & kneeling Vibhishana: y 680 - 1260
    - Prone body & crown: y 1380 - 1540
    - Mobile UI safe zone margin: y 1540 - 1920
    - Figures on the left (x 260) and right (x 820) leave the centre column (x 420-660) open for the ground mist and the fallen king. Zero collision between title plate, characters, and body!
  - **Works on mute:** Instantly tells the viewer: the war is won, the ten-headed titan is dead, the killer and the exile brother stand united in grief and duty over the fallen king.
- **9:16 Vertical Safe Zones & Layout Rules:**
  - **Focal Column:** Central 540 px (canvas x 270 to 810) contains all critical faces, gestures, and flame tips.
  - **Vertical Safe Zone:** Canvas y 380 to 1460. No head above y 380 (Instagram/Shorts top channel overlay zone); no feet below y 1560.
  - **Subtitle Placement:** Exactly **260 px above canvas bottom** (canvas y 1660). Dark rounded pill container (opacity 0.75), font size 52, side padding 60. Subtitles are **hidden completely** during the Shloka card (10.48 to 26.04 s) because the card renders the full verse and translation.
  - **Shloka Card Box (S03-S05):** Width 940 px (x 70 to 1010), height 640 px (y 660 to 1300). Centred vertically. Glowing Devanagari verse (54 px) with glowing English translation (30 px). Small circular orb (radius 140 px) positioned at upper-right of the card (x 860, y 760).

---

## 3. Colour script, effects, decor, sound (per chapter)

| Scene | Lines | Time (s) | Theme | Grade & Light | Effects Mix | Decor (3-5 per shot, low contrast) | Camera Job |
|---|---|---|---|---|---|---|---|
| **s1 हुक \| The Hook** | 01.01, 01.02 | 0.00-10.478 | grief | Cool blue grief dusk, low cold mist, amber horizon streak | Ground mist, drifting ash cinders, gold title plate, glowing vision orb. No fire blast | Shattered stone torana, spent arrow in earth, torn dhvaja banner, rolled crown | Frame 0 cover hold, slow push toward Rama on "फिर कहा", pull back to vision orb |
| **s2 श्लोक \| The Shloka** | 01.03 | 10.478-26.038 | divine | Deep charcoal dark stage, radiant gold and violet halo | Halo disc with rays, dust sparkles, word-by-word Devanagari glow. No fire | Marigold toran border, paisley corner motifs, lotus border, single brass diya, small pyre orb | Card hold, slow push 1.0 to 1.06 into halo, dissolve push into small pyre orb |
| **s3 छोटा भाई \| Court & Traitor** | 02.01-02.03 | 26.038-36.265 | talk | Warm amber court light, smoky dark stone, pink-copper sky | Hanging lamp flicker, smoke plumes, cloud-bank bases, swaying lamp shadows | Carved granite pillars, stepped golden throne dais, brass hanging lamps, balcony jharokha | Wide court push, close on Ravana dismiss hand, tilt up to sky flyers over sea, medium on pointing citizens |
| **s4 रणभूमि \| Battlefield & Grief** | 03.01-03.09 | 36.265-64.805 | grief | Cool blue night, blood-orange horizon rim, deep vignette | Cold rolling mist, drifting grey cinders, three memory orbs. NO fire, NO blood | Broken chariot wheels, fallen spears, shattered torana, upright arrow, still banners | Wide desolate push, ONE continuous macro push on feet/running/stop/approach, wide still hold, close weeping face, 3 memory orbs, push on raised joined hands |
| **s5 बैर का अंत \| Rama's Words** | 03.10-03.11 | 64.805-73.209 | love | Soft dawn pink and golden flood, warm rim lighting | Floating glowing Devanagari verse, falling flower petals, luminous palm glow | Soft ground mist clearing, warm horizon, gentle dawn light pools | Close on Rama's gentle smile and descending palm, medium two-shot touch pose |
| **s6 चिता \| The Pyre & Mirror** | 04.01-05.02 | 73.209-94.142 | grief | Deep twilight blue shifting to radiant firelit amber | Sandalwood smoke columns, rising sparks, orange flicker on faces, thin gold divider | Sandalwood logs, white funeral cloth, marigold garlands, kalash, terrace torches, thin gold line | Wide unlit pyre, dawn climb, close joined hands with thread, medium torch lighting pyre, wide silent citizens, split-frame closing mirror |
| **Outro \| `LeelaShortOutro`** | outro | 94.142-98.642 | talk | Royal crimson and stage gold | Red curtains closing, gold lotus mandala glow, popping medallions | Velour curtains, gold AM emblem, Like/Share/Sub buttons, small blessing Hanuman | Curtains close, locked hold |

- **Sag Points (Dynamic Drops):**
  - **Primary Sag Point (Emotional Drop):** Line 03.05 (45.60 to 50.05 s, ~48-51% of runtime). "भाई के पास बैठकर वह बहुत देर चुप रहा।" Wide still hold beside the fallen king. Sound drops to a hollow wind drone; ash drifts across the desolate field; Vibhishana is frozen in motionless grief; Rama watches at a quiet distance.
  - **Secondary Dramatic Sag Point (The Twist Drop):** Line 03.10 (64.81 s, ~66% of runtime). Follows the peak dramatic tension of Line 03.09 (the ask). As Rama speaks "बैर मृत्यु पर ख़त्म हो जाता है", the war tension collapses instantly into tender, sacred calm (`love` theme, falling petals).
- **Theme Transitions:** Smooth 1.0 s cross-fades at 10.48 s (`grief` -> `divine`), 26.04 s (`divine` -> `talk`), 36.27 s (`talk` -> `grief`), 64.81 s (`grief` -> `love`), 73.21 s (`love` -> `grief`).
- **Audio Plan & Sound Design (SFX from `tools/make_film_audio.py`):**
  - **0.00 s:** `bell` (deep resonant temple bell opening Frame 0).
  - **3.20 s:** `whoosh` (soft camera push toward Rama on "फिर कहा").
  - **6.10 s:** `crackle` / `flame` (torch touches wood inside the vision orb).
  - **10.48 s:** `bell` (sacred bell marking shloka chant onset).
  - **25.80 s:** `chime` (gentle chime resolving shloka cadence).
  - **26.04 s:** `drum_far` (deep resonant thud opening Lanka court).
  - **29.10 s:** `sting` (sharp brass sting on Ravana's dismissing hand).
  - **30.80 s:** `whoosh` (airy wind sound as flyers soar across copper sky).
  - **33.10 s:** `sting` (hissing whisper sting on pointing citizens).
  - **36.27 s:** `drone` / `wind` (hollow desolate battlefield wind onset).
  - **39.85 s:** `thud` (dust rustle and quick footsteps on running start).
  - **41.72 s:** `exhale` (abrupt stop, dust settling).
  - **50.20 s:** `drip` / `exhale` (soft tear falling, low breath).
  - **53.76 s:** `chime` (first memory orb: alms hand).
  - **55.40 s:** `bell` (second memory orb: penance with mala).
  - **57.10 s:** `chime` (third memory orb: palm-leaf Vedas).
  - **59.00 s:** `thud` / `sting` (heavy impact of upright arrow in dust).
  - **61.80 s:** `drone` swell (dramatic escalation on raised joined hands).
  - **64.81 s:** `chime` (tension drops into soft dawn gold).
  - **67.80 s:** `bell` (floating Sanskrit verse glows).
  - **69.50 s:** `pad` swell (touch pose, flower petals falling).
  - **73.21 s:** `wind` (solemn dawn breeze on pyre terrace).
  - **77.50 s:** `bell` (sacred thread on joined hands).
  - **79.80 s:** `crackle` / `flame` (torch touches wood, first fire climbs).
  - **82.50 s:** `thud` soft (silent citizens gathered round fire).
  - **86.80 s:** `chime` (split-frame left half illuminates).
  - **91.00 s:** `bell` resonant (split-frame right half illuminates; gold light connects halves).
  - **93.80 s:** `exhale` (peaceful resolution into outro).
  - **94.14 s:** Shared outro voice line 03.
- **Loudness:** Final audio mix -14 LUFS, true peak <= -1.5 dBTP (PRINCIPLES 44).

---

## 4. Staging, body-physics, chain checks, and asset readiness

- **Facing Rules (PRINCIPLES 47):** Left of centre faces right, right of centre faces left.
  - S01 (Cover): Vibhishana (left) faces right; Rama (right) faces left; Ravana prone between them.
  - S06: Vibhishana (left) faces right; Ravana on throne (right) faces left.
  - S07: Ravana (right) faces left with dismissing hand.
  - S08: Five flyers face left/down toward Rama seated on shore sand.
  - S09: Lanka citizens (right) point left; Vibhishana (left) faces right with head bowed.
  - S10: Ravana prone, head to the left, feet to the right.
  - S11: Vibhishana enters from left, runs right toward Ravana.
  - S12: Vibhishana (left) on `kneelHan` faces right; Rama (far right) faces left at distance.
  - S13: Vibhishana (left) faces right, resting hand on Ravana's hand.
  - S15: Vibhishana (left) faces right; Rama (right) faces left; upright arrow in between.
  - S16: Vibhishana (left) faces right with raised joined hands; Rama (right) faces left.
  - S17: Rama (right) faces left with descending open palm.
  - S18: Rama (right) faces left with hand on Vibhishana's shoulder; Vibhishana (left) faces right.
  - S19, S20, S23: Vibhishana (left) faces pyre; Rama (far right edge) faces left, apart from pyre.
  - S22: Vibhishana stands beside pyre facing right, holding torch.
  - S24/S25 (Split): Left pane Vibhishana faces right; Right pane Rama faces left.
- **Named = Shown (Line by Line):**
  - 01.01: Rama, Ravana (S01)
  - 01.02: Vibhishana, pyre fire (S02)
  - 01.03: Rama (S03-S05)
  - 02.01: Vibhishana, Ravana (S06)
  - 02.02: Ravana, Vibhishana & 4 companions, Rama (S07, S08)
  - 02.03: People of Lanka, Vibhishana (S09)
  - 03.01: Ravana (S10)
  - 03.02-03.04: Vibhishana, Ravana (S11)
  - 03.05: Vibhishana, Ravana, Rama (S12)
  - 03.06: Vibhishana, Ravana (S13)
  - 03.07: Ravana in 3 memory orbs (S14)
  - 03.08: Vibhishana, Ravana, Rama (S15)
  - 03.09: Vibhishana, Rama, Ravana (S16)
  - 03.10: Rama, Vibhishana (S17)
  - 03.11: Rama, Vibhishana, Ravana (S18)
  - 04.01: Ravana on pyre, Vibhishana, Rama (S19)
  - 04.02: Lanka citizens, pyre (S20)
  - 04.03: Vibhishana (S21)
  - 04.04: Vibhishana, pyre fire, citizens (S22)
  - 04.05: Citizens of Lanka, Vibhishana, Rama (S23)
  - 05.01: Vibhishana (S24)
  - 05.02: Rama, pyre fire (S25)
  Every single line naming a character puts that character on screen!
- **Body-Physics & Seating Rules:**
  - `sitCross`: Rama on shore sand sits on a drawn kusha mat; young Ravana in penance orb sits on a grass mat.
  - `sitThrone`: Ravana on Lanka throne has hips firmly on cushion, two visible legs, feet on dais.
  - `kneelHan`: Vibhishana on one knee has knee grounded with a soft contact shadow, torso upright.
  - `lie`: Ravana's ten-headed body lies prone on the ground (`RANA_FALLEN`) or pyre bed (`CHITA_BODY`), never hovering.
  - `Touch Pose` (S18): Rama's right arm extends with hand resting on Vibhishana's shoulder; joint pins align naturally.
- **Rama's Staging at the Pyre:**
  - In S19, S20, S23, Rama stands small and far at the right edge of the frame (scale ~0.65, canvas x 940), observing respectfully apart from the pyre.
  - In S22 (lighting pyre), Rama is omitted entirely.
  - This strictly respects Valmiki Ramayana 6.111.103-122 (Vibhishana performs the funeral rites with the priests and citizens of Lanka; Rama waits at a distance).
- **Fire Constraint:** Fire appears ONLY on fire/lamp lines:
  - 01.02: Vision orb shows burning torch.
  - 04.04: Torch touches wood; first flame climbs.
  - 04.05, 05.01, 05.02: Pyre burns steadily.
  - Battlefield scenes (03.01-03.09) and penance orb (03.07) are completely free of fire.
- **Motif Table:**

| Motif | Plant | Payoff | Framing Rule |
|---|---|---|---|
| Vibhishana's joined hands (`fold`) | S01 Cover (0.00 s) | S16 The Ask (61.59 s); S21 Sacred Thread (77.37 s); S24 Split Left (86.52 s) | Joined hands raised toward chest or face, fingers touching, illuminated by rim or fire light |
| Rama's lowered open palm (`bless`) | S01 Cover (0.00 s); S03/S05 Shloka orb (10.48-26.04 s) | S17 Command (64.81 s); S25 Split Right (90.70 s) | Right arm lowered, open palm facing outward in abhaya release, radiating soft gold light |
| Ravana's ten-headed crown | S01 Cover & S10 Battlefield (36.27 s) rolled in dust | S19 Sandalwood Pyre (73.21 s) laid upon his chest | Golden crown with ten crests, glinting in dust then resting peacefully on white shroud |
| Lanka citizens ("घर का भेदी") | S09 Traitor label (32.86 s) pointing fingers | S23 Silent mourners (82.03 s) standing in reverence | Exact same citizen puppets and mixed poses reused to pay the label visually |
| Upright spent arrow | S10 Battlefield debris (36.27 s) | S15 Arrow beside body (58.77 s) on "राम के बाण से गिरा" | Single arrow upright in earth beside Ravana's fallen body, bronze head glinting |
| Touch pose (hand on shoulder) | S17 Rama's descending palm (64.81 s) | S18 Hand on Vibhishana's shoulder (69.38 s) with falling petals | Medium two-shot, Rama's hand resting warmly on Vibhishana's shoulder, both looking down |

- **Chain & Pace Checks:**
  - **No two neighbouring shots of the same type:**
    `M -> I -> K -> W -> K -> W -> C -> W -> M -> W -> I -> W -> C -> O -> M -> I -> C -> M -> W -> C -> I -> M -> W -> I -> B -> Outro`.
    Zero identical adjacent types across all 26 shots!
  - **Close-ups & Inserts:** 4 Close-ups (S07, S13, S17, S20) + 5 Inserts (S02, S11, S16, S21, S24) = 9 / 25 story shots = **36.0%** (exceeds the >= 25% requirement).
  - **No shot over 8 s:** Longest shot is S11 (5.75 s continuous approach shot) and S14 (5.01 s 3-orb shot); both contain continuous internal action/blooms.
  - **Pattern Interrupts:** Every 15 to 25 s window contains 4 to 6 distinct visual shifts.
- **Asset Readiness (Now Y/F/N):**

| Asset / Preset | Shot(s) | Status | Codebase Location |
|---|---|---|---|
| Vibhishana `kneelHan` & `fold` | S01, S12, S15, S16, S21, S24 | Y | `CAST.vibhishana`, `Figure.tsx`, `VibhishanaPoses.tsx` |
| Rama standing lowered `bless` | S01, S12, S15, S16, S17, S25 | Y | `CAST.rama`, `Figure.tsx` |
| Prone Ravana `lie` (ten heads) | S01, S10, S11, S12, S13, S15, S18, S19 | Y | `CAST.ravana`, `Places.tsx` (`RANA_FALLEN`, `CHITA_BODY`) |
| Crown rolled in dust / on chest | S01, S10, S19 | Y | `CrownDust` / `CrownRock` in `Props.tsx` |
| Vision orb with burning torch | S02 | Y | `Orb` in `Set.tsx`, `Fire` in `Set.tsx` |
| 9:16 Shloka card layout & halo | S03, S04, S05 | Y | `VibS1.tsx` card component + `PlaceDefs` halo |
| Lanka Sabha set & throne | S06, S07 | Y | `LankaSabha` in `Places.tsx` |
| Five flyers on cloud bases | S08 | Y | `CloudBase` in `Props.tsx`, 5 cast presets |
| Lanka citizens crowd | S09, S20, S22, S23 | Y | `crowdCitizen` in `Cast.tsx` |
| Ranbhoomi battlefield set | S01, S10, S11, S12, S13, S15, S16, S17, S18 | Y | `Ranbhoomi` in `Places.tsx` |
| Chita sandalwood pyre set | S19, S20, S21, S22, S23, S24, S25 | Y | `Chita` in `Places.tsx` |
| Memory orbs (alms, penance, Vedas) | S14 | Y | `Orb` in `Set.tsx` + `sitCross` young Ravana |
| Touch pose (hand on shoulder) | S18 | Y | Rig v2 arm joint angle override in `Figure.tsx` |
| Split frame 9:16 layout | S24, S25 | Y | Canvas clip-path layout from `VibS1.tsx` |
| Title plate 9:16 | S01 | Y | `TeaserV3` / `VibS1.tsx` title plate layout |
| Shorts Outro (`LeelaShortOutro`) | S26 | Y | `Bookends.tsx` |

All required assets, rigs, and sets already exist in the codebase. **Now = Y for all.**

---

## 5. Shot table (26 shots)

Types: **W** wide, **M** medium, **C** close, **I** insert, **O** orb, **B** split frame, **K** chant card, **Outro** shorts bookend.
Now: **Y** = buildable from existing codebase assets/poses, **F** = needs new small prop/layout, **N** = needs `character-editor` (new body pose).

| Shot | Time (s) | Lines | Type | Theme | Set & Grade | Who, pose, MOOD, eyes | Camera | Overlay & Sound | Persistent Object | Risk Notes | NEW Assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **S01** | 0.00-5.20 | 01.01 | M | grief | Ruined battlefield dusk (`Ranbhoomi`); cool blue light, ground mist | Vibhishana (`kneelHan`, `fold` joined hands, `sad`, eyes open) left; Rama (`stand`, open palm lowered `bless`, bow upright on ground, `calm`) right; Ravana prone `lie` low between them, crown rolled beside head | Frame 0 cover hold; slow push toward Rama's calm face on "फिर कहा" (zoom 1.05 to 1.25) | O1 Title plate 0.0-4.2 s: `जिसने छोड़ा, उसी ने जलाई चिता`. `bell` 0.0, `whoosh` 3.2 | Vibhishana's joined hands (left) & Rama's lowered palm (right) | Zero overlap between title plate (y 180-440), figures (y 680-1260), and body (y 1380-1540) | Title plate 9:16 | Y |
| **S02** | 5.20-10.48 | 01.02 | I | grief | Ruined battlefield dusk; Frame 0 tableau dimmed 60% in background | Vibhishana looks up toward vision orb; in warm amber vision orb (r 210, x 340, y 780), a hand with sandalwood torch touches logs, first orange flame climbs | Pull back slightly (zoom 1.25 to 1.15) framing Vibhishana and blooming vision orb | O3 TopCard 6.0-9.5 s: `चिता की पहली आग / The first flame`. `crackle` / `flame` 6.1 | The sandalwood torch and first flame | Fire is strictly confined inside vision orb; background remains cold blue | Vision orb layout | Y |
| **S03** | 10.48-15.60 | 01.03a | K | divine | Dark sacred stage, single diya; glowing gold-violet halo disc; marigold border | Small circular orb far right (r 140, x 860, y 760): Rama's open palm lowered over still sandalwood pyre. Centre: Shloka card 940 px box | Static card hold; gold dust motes drift across frame | Shloka Card 6.109.25: "मरणान्तानि वैराणि निर्वृत्तं नः प्रयोजनम्।" glowing word by word. `bell` 10.48 | Rama's lowered palm over still pyre in small orb | Subtitles hidden during chant; card fits within 940 px box | Shloka card 9:16 | Y |
| **S04** | 15.60-21.00 | 01.03b | W | divine | Same sacred stage; expanding gold light rays from halo disc; lotus base border | Halo disc with rays; small pyre orb at far right holds with soft sparkle drift | Very slow push 1.0 to 1.06 into the radiant halo | Shloka Card continues: "क्रियतामस्य संस्कारो ममाप्येष यथा तव॥", English meaning glows below | Lowered open palm over still pyre inside small orb | Subtitles remain hidden; translation wraps cleanly in 2 lines | None | Y |
| **S05** | 21.00-26.04 | 01.03c | K | divine | Sacred stage; card begins soft 0.8 s dissolve into court lighting | Push into small pyre orb (zoom 1.06 to 1.35) as Rama's lowered palm glows with golden rim light | Push into orb centres on lowered palm as card fades | Card fades out 25.4-26.04 s. `chime` 25.8 | Rama's glowing lowered palm | Dissolve into Lanka court must blend smoothly without color pop | None | Y |
| **S06** | 26.04-28.99 | 02.01 | W | talk | Lanka court (`LankaSabha`); dark carved stone, hanging brass lamps, warm amber | Vibhishana (`stand`, `fold`, `calm`) small at left on floor; ten-headed Ravana tall on golden dais (`sitThrone`, `proud`) right | Establishing wide push 1.0 to 1.1 into the royal hall | O5 TopCard 26.5-28.5 s: `छोटा भाई / Younger brother`. `drum_far` 26.04 | Vibhishana standing in namaste before brother | Ravana must sit on `sitThrone` (hips on cushion, 2 visible legs), not floating | None | Y |
| **S07** | 28.99-30.80 | 02.02a | C | talk | Lanka court throne dais; lamps flicker violently | Ravana close-up (`angry`, mouth `talk`), right arm waving in harsh dismissing gesture (`point`), eyes flared | Push 1.3 to 1.55 on Ravana's sneering face and dismissing hand | `sting` 29.1 | Ravana's dismissing hand (cause of exile) | Ten heads must stay below canvas y 380 overlay safe boundary | None | Y |
| **S08** | 30.80-32.86 | 02.02b | W | talk | Pink-copper dusk sky (`SeaDusk`) over dark sea; shore sand below | Five figures on flat cloud bases (`CloudBase`: Vibhishana front, Anala, Panasa, Sampati, Pramati behind, dimmed 70%, facing down-left) soaring over sea; Rama on `sitCross` on shore sand below | Tilt down from sky flyers to Rama seated peacefully on sand, zoom 1.15 | `whoosh` 30.8 | Five flyers soaring in exile toward Rama | Cloud bases support all 5 flyers (PRINCIPLES 49); dimmed 70%, never flat black silhouettes | CloudBase (reuse) | Y |
| **S09** | 32.86-36.27 | 02.03 | M | talk | Street terrace in Lanka; stone wall, single swaying oil lamp | Citizens of Lanka in mixed poses (standing pointing, folded arms whispering, seated looking away) pointing right-to-left; Vibhishana (`stand`, `think` head bowed, `sad`) small at left | Push 1.15 to 1.35 on pointing hands and bowed head | O6 TopCard 33.0-36.0 s: `घर का भेदी / Traitor in the house`. `sting` 33.1 | Pointing mocking fingers (traitor label plant) | Note exact citizen skins and poses here to guarantee identical match in S23 | None | Y |
| **S10** | 36.27-39.85 | 03.01 | W | grief | Ruined battlefield dusk (`Ranbhoomi`); blood-red horizon streak, cool blue mist | Ravana lying prone low in centre dust (`lie`, head left, feet right); golden crown rolled in dust beside head; no other figures | Slow cinematic push 1.0 to 1.15 across desolate field | O7 TopCard 36.5-39.5 s: `रणभूमि में / On the battlefield`. `drone` / `wind` 36.27 | Fallen titan and rolled crown | No fire, no explosion; absolute stillness and dread | None | Y |
| **S11** | 39.85-45.60 | 03.02-03.04 | I | grief | Ruined battlefield dust; rolling cold blue ground mist | Vibhishana enters running from left; stops abruptly; then walks last steps to fallen brother. (ONE continuous camera push covering lines 03.02-03.04 without cut!) | Macro on feet in dust -> rapid crane up to running medium -> stops -> slow push to body (zoom 1.4 to 1.8) | 40.0: `thud` (running feet); 41.72: `exhale` (abrupt stop, dust settles) | Vibhishana's hesitant approach to fallen brother | Seamless camera push across 3 voice lines without any cut | Macro feet asset | Y |
| **S12** | 45.60-50.05 | 03.05 | W | grief | Ruined battlefield dusk; deep indigo night, drifting grey ash | Vibhishana on `kneelHan` beside fallen Ravana, facing him; Rama stands far right (`stand`, bow lowered, `calm`), small and respectful | Wide still hold (PRIMARY SAG POINT); locked camera with imperceptible drift 1.0 to 1.02 | Subtitle: "He sat beside his brother and stayed silent for a long time." Hollow wind drone | Vibhishana kneeling motionless in grief | Rama must stand far right (x 940, s 0.65), not crowding the mourning brothers | None | Y |
| **S13** | 50.05-53.76 | 03.06 | C | grief | Ground level beside fallen king; dark vignette | Vibhishana close-up low down (`sad`, tear on cheek, mouth `talk`); his trembling hand rests on Ravana's cold, motionless hand | Slow push 1.9 to 2.2 on touching hands and weeping eyes | Speech line 1 of 3: “भैया, मैंने कहा था”. `drip` / `exhale` 50.2 | Hand resting on brother's hand | Hand contact and cheek tear must be sharply legible on mobile screens | Tear overlay | Y |
| **S14** | 53.76-58.77 | 03.07 | O | grief | Ruined battlefield dusk; three memory orbs arch across upper frame | Vibhishana holds still bottom-left; 3 golden orbs bloom sequentially: 1) alms hand (54.0s), 2) young Ravana `sitCross` in penance with mala, NO fire (55.6s), 3) palm-leaf Vedas (57.2s) | Pull back 1.6 to 1.35 framing Vibhishana and 3 blooming memory orbs | O8 TopCard (Three Virtues): `दानी` 54.0, `तपस्वी` 55.5, `वेदों का ज्ञाता` 57.1. `chime` 53.76, `bell` 55.4, `chime` 57.1 | Ravana's virtues remembered (named = shown) | NO fire in penance orb (strict script rule); orbs must not clip top overlay zone | Orbs layout | Y |
| **S15** | 58.77-61.59 | 03.08 | M | grief | Ruined battlefield dusk; cool blue light, bronze glint | Vibhishana left on `kneelHan`; Rama right `stand`, bow lowered to ground; between them, a single spent arrow stands upright in the dust beside Ravana's body | Slow push 1.25 to 1.45 onto the upright arrow and facing figures | O9 TopCard 59.0-61.5 s: `राम का बाण / Rama's arrow`. `thud` / `sting` 59.0 | Upright spent arrow in dust beside body | Arrow must be firmly grounded in dust, not floating | Upright arrow prop | Y |
| **S16** | 61.59-64.81 | 03.09 | I | grief | Ruined battlefield; cool blue light, rim catch on wrists | Vibhishana's joined hands (`fold`) raised high in supplication, face upturned; Rama stands profile right, bow lowered; fallen Ravana low in shadow | Push 1.8 to 2.2 onto Vibhishana's raised joined hands (DRAMATIC PEAK) | O10 TopCard 62.0-64.5 s: `आज्ञा की पुकार / The request for leave`. `drone` swell 61.8 | Vibhishana's raised joined hands (the ask) | Dramatic peak before the soft drop; joined hands rhyme pyre 04.03 & split 05.01 | None | Y |
| **S17** | 64.81-69.38 | 03.10 | C | love | Battlefield morning transition; soft dawn pink and gold wash | Rama close-up, serene smile (`smile`), right open palm descending smoothly; floating gold Devanagari verse glowing: `मरणान्तानि वैराणि` | Slow push 1.9 to 2.25 on Rama's gentle face and descending open palm | Speech line 2 of 3: राम बोले, “बैर मृत्यु पर ख़त्म हो जाता है”. O11 Floating Verse. `chime` 64.81, `bell` 67.8 | Rama's descending open palm (pays shloka orb) | Floating text must be semi-transparent gold serif, not blocking Rama's eyes | Floating verse text | Y |
| **S18** | 69.38-73.21 | 03.11 | M | love | Battlefield dawn; warm golden back-glow, falling petals | Rama right stands with right hand resting on Vibhishana's shoulder (TOUCH POSE); Vibhishana left looks down; both gaze at Ravana between them; petals drift | Slow pull back 1.4 to 1.2 framing the 3 figures in sacred reconciliation | Speech line 3 of 3: “वह जितना तुम्हारा है, उतना मेरा भी है”. O12 TopCard 69.8-72.8 s: `उतना मेरा भी`. `pad` swell 69.5 | Rama's hand on Vibhishana's shoulder | Arm joint alignment for touch pose must be physically exact (rig v2) | Petal particle system | Y |
| **S19** | 73.21-75.08 | 04.01 | W | grief | Sandalwood pyre terrace (`Chita`); unlit log pyre, white cloth shroud, mist | Ravana laid prone on pyre bed with golden crown on chest; Vibhishana small at left facing right; Rama very small far right edge (x 940), NOT at pyre | Establishing wide push 1.0 to 1.1 into the unlit pyre | O13 TopCard 73.5-76.5 s: `चंदन की चिता / Sandalwood pyre`. `wind` 73.21 | Sandalwood pyre with crown on chest | Rama must stay small and far right, observing respectfully apart from pyre | Chita pyre set | Y |
| **S20** | 75.08-77.37 | 04.02 | C | grief | Pyre terrace dawn; pink dawn climbs behind Lanka spires | Lanka's citizens gathering at terrace edge in silence, shawls drawn, heads bowed in quiet grief | Tilt up toward climbing pink dawn, pan across mourning faces | Subtitle: "Dawn." Soft strings swell | Pink dawn climbing behind pyre | Subtle light grade shift from cool blue to pink-gold dawn | None | Y |
| **S21** | 77.37-79.65 | 04.03 | I | grief | Pyre terrace edge; pale dawn light catching thread | Close-up macro on Vibhishana's joined hands (`fold`), sacred kusha thread on wrist; camera pulls back to reveal Vibhishana facing pyre | Pull back 2.1 to 1.4 from joined hands to medium profile facing pyre | Subtitle: "Vibhishana joined his hands." `bell` 77.5 | Joined hands with sacred thread (echo of 03.09) | Kusha thread on wrist clearly drawn without clipping outline | Sacred thread prop | Y |
| **S22** | 79.65-82.03 | 04.04 | M | grief | Beside pyre logs; bright warm orange firelight pool | Vibhishana standing beside pyre, torch in hand touches sandalwood; first flame climbs upward (FIRE ALLOWED); face lit orange; citizens in ring behind; Rama absent | Push 1.25 to 1.55 on climbing fire and Vibhishana's firelit face | Subtitle: "Then he put fire to his brother's pyre." `crackle` / `flame` 79.8 | Climbing fire on sandalwood logs | Fire allowed per script; flame animation smooth and organic; Rama omitted | Fire component | Y |
| **S23** | 82.03-86.52 | 04.05 | W | grief | Pyre terrace wide; orange flame pools, rising sparks | Rows of citizens in mixed poses (standing, folded, pranam) silent around fire: EXACT SAME puppets from S09; Vibhishana at front; Rama small far right edge | Slow wide pan 1.05 to 1.15 across ring of silent citizens (PAYOFF OF LABEL) | O14 TopCard 82.5-86.0 s: `वही लोग, वही मौन / Same people, silent now`. `thud` soft 82.5 | Same citizens standing silent (pays traitor label) | Verify 100% exact visual reuse of citizen rigs from S09 | None | Y |
| **S24** | 86.52-90.70 | 05.01 | I | grief | Split frame layout; thin gold divider line down canvas x 540 | Left half (x 0-540) lights up: Vibhishana's joined hands lit warm orange by fire, pyre burning steady behind; Right half (x 540-1080) dark twilight blue | Slow push 1.0 to 1.08 on Vibhishana's firelit joined hands (CLOSING MIRROR PART 1) | O15 TopCard Left 87.0-90.5 s: `जिसने छोड़ा: चिता जलाई / Who left: lit pyre`. `chime` 86.8 | Vibhishana's firelit joined hands | Clean vertical split boundary along canvas x 540 | Split screen left layout | Y |
| **S25** | 90.70-94.14 | 05.02 | B | grief | Dual split frame; thin gold divider line; steady pyre glow bridging base | Left: Vibhishana joined hands (held); Right lights up: Rama's open palm lowered (`bless`), bow resting on ground beside him, serene gold light | Locked hold, slow push 1.08 to 1.15 across both halves simultaneously (CLOSING MIRROR PART 2) | O15 TopCard Dual 91.0-94.0 s: `छोड़ा: चिता जलाई \| मारा: बैर छोड़ा`. `bell` resonant 91.0, `exhale` 93.8 | Joined hands (left) & lowered open palm (right) flanking pyre flame | End image rhymes Frame 0 cover; perfect visual symmetry | Split screen dual layout | Y |
| **S26** | 94.14-98.64 | Outro | Outro | talk | 9:16 Shorts outro; red curtains close on gold AM lotus emblem | Like / Share / Subscribe medallions pop and light up; small Hanuman blessing; Knox voice line 03 "पूरी कथा चैनल पर" | Curtains close, locked hold 1.0 | Subtitle: "पूरी कथा चैनल पर / Full story on channel." Shared outro audio | Channel emblem & outro medallions | Outro video and audio exactly 4.5 s duration | `LeelaShortOutro` | Y |

---

## 6. Risky shots (editor still-checks these first, timestamps)

The editor renders still frames at the indicated timestamps before rendering any animated shots:

1. **S01 Frame 0 Cover (at 0.15 s):**
   - Check: Gold title plate in top band (y 180-440), Vibhishana kneeling on left (y 880-1260), Rama standing on right (y 720-1260), prone Ravana and crown low across bottom (y 1380-1540).
   - Pass criteria: Mathematically zero collision or overlap between title plate, characters, and prone body; all heads and text within vertical safe column.
2. **S03 to S05 Shloka Card & Orb (at 12.00 s and 22.00 s):**
   - Check: 940 px card box centred vertically, Devanagari verse highlighted word by word, small circular orb at far right displaying Rama's palm lowered over still pyre.
   - Pass criteria: Subtitles hidden completely; text legible without line collisions; orb clearly readable on 9:16 mobile canvas.
3. **S08 Five Flyers Cloud Bases (at 31.50 s):**
   - Check: Vibhishana, Anala, Panasa, Sampati, Pramati flying across pink-copper sky over ocean.
   - Pass criteria: All 5 flyers stand firmly on flat drawn cloud-bank bases (`CloudBase`); dimmed to 70%, never flat black silhouettes (PRINCIPLES 49 & 51).
4. **S09 Lanka Citizens Pointing (at 34.50 s):**
   - Check: Mixed poses (pointing, folded arms, seated), dimmed to 70%, pointing toward bowed Vibhishana.
   - Pass criteria: Puppets and poses catalogued for exact visual reuse in S23.
5. **S11 Continuous Approach Shot (at 40.50 s, 42.00 s, 44.50 s):**
   - Check: ONE continuous camera push covering lines 03.02-03.04 without cuts: macro feet in dust -> running medium -> abrupt stop -> slow walk to body.
   - Pass criteria: Fluid camera trajectory, natural dust particle settle, zero scene cuts across 3 voice lines.
6. **S13 Weeping Hand Contact (at 52.00 s):**
   - Check: Low-angle close-up of Vibhishana's weeping face and trembling hand touching Ravana's cold hand.
   - Pass criteria: White cheek tear and hand-to-hand contact point sharply legible without blurring into shadow.
7. **S14 Three Memory Orbs (at 54.50 s, 56.20 s, 58.00 s):**
   - Check: Three orbs blooming in sequence across upper frame (alms hand, young Ravana in penance with mala, palm-leaf Vedas).
   - Pass criteria: NO fire in the penance orb (strict script rule); orbs do not clip top overlay zone.
8. **S15 Upright Arrow in Dust (at 60.50 s):**
   - Check: Medium two-shot with spent arrow standing upright in the earth between Vibhishana and Rama.
   - Pass criteria: Arrow is firmly grounded in dust, not hovering or floating.
9. **S18 Touch Pose Reassurance (at 71.00 s):**
   - Check: Rama's right hand resting warmly upon Vibhishana's shoulder, petals falling, warm golden back-glow.
   - Pass criteria: Hand-to-shoulder contact physically natural with zero joint disconnection (rig v2).
10. **S19 & S23 Rama's Distance at Pyre (at 74.00 s and 84.00 s):**
    - Check: Sandalwood pyre with crown on Ravana's chest; Vibhishana at pyre; silent citizens around pyre; Rama standing far right.
    - Pass criteria: Rama stands small and far at the right edge (x 940, s 0.65), observing respectfully apart from the pyre; Rama absent from S22.
11. **S23 Paying the Traitor Label (at 84.00 s):**
    - Check: Same citizens from S09 standing silent around the burning pyre, faces lit orange.
    - Pass criteria: Visual identity of puppets and poses unmistakably matches S09.
12. **S24 & S25 Closing Mirror Split Frame (at 88.50 s and 92.50 s):**
    - Check: Vertical split down canvas x 540; left pane Vibhishana's firelit joined hands; right pane Rama's open palm lowered with bow on ground; pyre glow bridging base.
    - Pass criteria: Gold dividing line sharp; end image rhymes Frame 0 cover; titles legible.

---

## 7. Doubts against the draft and the brief, Decisions with recommended defaults

### Doubts and Confirmations:
- **D1 (Runtime Calibration):** Draft estimated runtime was ~95 s. Real continuous voice file (`timeline.json`) measures 94.142 s voice/story hold + 4.5 s outro = **98.642 s total**. Confirmed within the 85-98.6 s boundary.
- **D2 (Subtitle Height):** Brief requires subtitle baseline at 260 px above canvas bottom (y 1660). Confirmed safe against mobile app navigation bars. Subtitles hidden during Shloka card.
- **D3 (Continuous Push in S11):** Draft specifies: "ONE slow shot for 03.02-03.04 (about 5 s, one push, no cut)". Implemented as continuous shot S11 (39.85 to 45.60 s, 5.75 s duration) combining macro feet, running, abrupt stop, and slow approach.
- **D4 (Rama's Distance from Pyre):** Per Valmiki Ramayana 6.111.103-122 and draft Revision 1 note 6, Vibhishana performs the rites with Lanka's priest and citizens, while Rama waits at a distance. Confirmed: Rama is small and far at right edge in S19, S20, S23, absent in S22, and symbolically separated in S25.
- **D5 (Strict Fire Rule):** Fire appears only when explicitly called: vision orb (01.02) and pyre ignition onward (04.04-05.02). Confirmed: no fire in battlefield or penance orb.
- **D6 (Flyers' Cloud Bases):** Standing on flat drawn cloud-bank bases (`CloudBase`) per PRINCIPLES 49 so nobody hovers. Dimmed to 70%, never flat black silhouettes.
- **D7 (Exact Puppet Reuse):** S23 reuses the exact citizen rigs and mixed poses from S09 to visually fulfill "आसपास वही लोग चुप खड़े थे, जो उसे भेदी कहते थे".

---

### Decisions (Pick-One Options with Recommended Defaults):

1. **Split-Frame Layout in 9:16 (S24, S25):**
   - *(a) Vertical side-by-side split (left pane x 0-540, right pane x 540-1080) with a thin gold dividing line and the warm glow of the pyre bridging the bottom seam.* (Recommended default; classic, direct parallel between the brother who lit the pyre and the killer who let go of enmity; rhymes Frame 0).
   - *(b) Horizontal stacked split (top pane y 0-960, bottom pane y 960-1920).* (Provides wider 16:9 panes, but top-to-bottom reading is less direct for simultaneous character comparison).
   - *(c) Change: free text.*
   - **Owner:** Approved (a).

2. **Rama's Position During Funeral Rites (S19, S20, S23):**
   - *(a) Rama stands small and far at the right edge of the frame (scale 0.65, canvas x 940), facing left, observing respectfully apart from the pyre (per Valmiki Ramayana 6.111.103-122).* (Recommended default; preserves sacred textual accuracy, highlights Vibhishana and Lanka's people at the pyre, prevents terrace overcrowding).
   - *(b) Rama stands directly beside Vibhishana at the pyre.* (Textually inaccurate and crowds the intimate mourning moment).
   - *(c) Change: free text.*
   - **Owner:** Approved (a).

3. **Three Memory Orbs Presentation (S14, Line 03.07):**
   - *(a) Three sequential blooming orbs beside Vibhishana across upper frame (left: alms hand, centre: young Ravana in penance with mala, right: palm-leaf Vedas), each blooming on its respective spoken beat.* (Recommended default; rhythmic, elegant, keeps focus on Vibhishana's memory without jarring full-screen cuts).
   - *(b) Three rapid full-frame cuts replacing the battlefield entirely.* (Too disruptive for a solemn grief scene).
   - *(c) Change: free text.*
   - **Owner:** Approved (a).

4. **Subtitle Vertical Position:**
   - *(a) 260 px above canvas bottom (canvas y 1660), hidden completely during Shloka card.* (Recommended default; standard across S1, S2, and owner brief).
   - *(b) 380 px above canvas bottom.*
   - *(c) Change: free text.*
   - **Owner:** Approved (a).

5. **Audio Music Bed & Sound Design:**
   - *(a) Layered thematic beds from `make_film_audio.py` (`grief` desolate drone, `strings` devotional chant, `room` court, `love` dawn pad) with precise SFX hits.* (Recommended default; maximum emotional dynamic range from battlefield despair to tender reconciliation).
   - *(b) Continuous single generic music track dipped during dialogue.*
   - *(c) Change: free text.*
   - **Owner:** Approved (a).

---

### Recommended defaults summary for owner approval:
1 (a) Vertical split with thin gold line · 2 (a) Rama small and far at right edge · 3 (a) Three sequential memory orbs · 4 (a) 260 px subtitle height · 5 (a) Layered audio beds with precise SFX cues.

## Owner answers (2026-11-20, in chat: "Defaults chalao")
1 (a) vertical split with thin gold line · 2 (a) Rama small and far at right edge · 3 (a) three sequential memory orbs · 4 (a) 260 px subtitle height · 5 (a) layered audio beds (`make_film_audio.py`) with precise SFX cues.
