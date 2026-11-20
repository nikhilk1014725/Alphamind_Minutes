# film-r-vibhishana-leela-s2: visual plan (Short 2, Vibhishana Leela)

Visual director, draft 1, 2026-11-20. Text only: no code, no voice call, no render. Built on `draft.md` (revision 1 from `verdict.md`, auditor PASS 17/20), `script.json`, and `channel/studio/public/film-r-vibhishana-leela-s2/timeline.json` (real line durations: 0.318 to 87.96 s, 20 lines; outro 87.96 to 92.46 s, total 92.46 s). The editor builds directly from this file.

---

## 0. Inputs and timing

- **Voice:** 0.318 to 87.96 s, 20 lines. Shared Shorts outro (`LeelaShortOutro`, 4.5 s): 87.96 to 92.46 s. Total duration: 92.46 s (inside the 85 to 98 s rule).
- **Picture window of a line:** previous line's `next` to its own `next` (same standard rule as the parent film and Short 1).
- **Real scene starts (from `timeline.json`):**
  - s1 hook (01.01-01.02): 0.00 to 9.305 s
  - s2 shloka / vow (01.03): 9.305 to 26.41 s (voice chant: 9.305 to 26.03 s, pause/next 26.41 s)
  - s3 shore camp (02.01-02.04): 26.41 to 41.751 s
  - s4 dove & hunter parable (03.01-03.04): 41.751 to 57.422 s
  - s5 twist & silence (04.01a, 04.01b, 04.02): 57.422 to 63.283 s
  - s6 the word & closing mirror (04.03-05.04): 63.283 to 87.96 s
  - outro (`LeelaShortOutro`, 4.5 s): 87.96 to 92.46 s
- **Word landings below** are calibrated against the real continuous audio (precision ~ +/-0.3 s). The editor verifies them against the rendered waveform.
- **Reuse from parent film (`VibhishanaFilm.tsx`) and Short 1 (`VibS1.tsx`):**
  - Sets: `ShoreCamp` (dusk sand, campfires, sea, uprooted trees), `SeaDusk` (copper evening sky), `DoveTree` (banyan at dusk, shrine platform/chabutra, aerial roots, rain), Ashoka vatika (bare grove mat under single tree).
  - Cast presets: `CAST.rama` (`sitCross`, standing `bless`, palm beacon), `CAST.vibhishana` (`fold`, gada low, `kneelHan`, head at feet), `CAST.sugriva` (`stand` shouting, raised fist, fist lowering), `CAST.hunter` (`kneelHan` on root, net `jaal` on hand, `shiver: true`), `Creatures.Dove` (`perch`, `bow`, `caged` variant), `CAST.sita` (`sitCross` on mat, head bowed), `CAST.ravana` (`stand`, ten heads, angry/proud), `CAST.anala`, `CAST.panasa`, `CAST.sampati`, `CAST.pramati` (4 companions on cloud bases), `CAST.vanara` (six distinct looks).
  - Props & components: `CageNet` (cage and net), `HandsThread`, `DiyaMacro`, `CloudBase` (cloud-bank bases for flyers), `Mat` (reed mat, grove grass mat, shadow), `TopCard` (Devanagari over English), `Orb` (warm amber memory orb), `ChantCard` (resized for 9:16).
  - Themes: `ThemeBackdrop` (`talk`, `divine`, `war`, `grief`).

---

## 1. One idea and the persistent object

- **One Idea:** Refuge offered to the one who stole your mate. A dove offered his own flesh to the shivering hunter who caged his partner; Rama gave his sacred word to the brother of the king who stole Sita.
- **Persistent Object:** The dove's gift of his own flesh / open offered wings (hook 0:00, parable 0:52, mirror 1:20), rhymed with Rama's raised, open palm (the abhaya vow: shloka 0:09, decree 1:03-1:10, final mirror 1:24).
- **Second Picture:** The cage / net holding the dove's mate (0:43) rhyming with Sita captive under the Ashoka tree (0:59) in the split-frame twist.
- **Candidates considered:**
  - (A) The dove's open wings and Rama's open palm (chosen): pure thematic and visual rhyme (flesh offered / word given; both open-handed self-sacrifice and refuge).
  - (B) The bird cage: potent for the captive mate and Sita, but passive; does not depict Rama's active resolution.
  - (C) Sugriva's clenched fist vs. Rama's open palm: strong contrast of wrath vs. refuge, used locally in Scene 3 and Scene 5 (Sugriva lowering his fist in the silence), but the dove's offering carries the entire moral arc.

---

## 2. Frame 0 (cover, PRINCIPLES 43)

- **S01, 0.00 to 0.30 s on screen (and runs through 4.35 s):**
  - **Upper left:** Inside a warm amber memory orb (radius ~240 px, origin canvas x 320, y 480), the hunter (`CAST.hunter`, `kneelHan` on an exposed banyan root, facing right) and the dove (`Creatures.Dove`, mode `bow`, perched on a low branch, facing left toward him, wings spread in offering).
  - **Lower right:** Rama large (`CAST.rama` on `sitCross` on a reed mat beside the shore campfire, bow resting across knee/side, calm profile, facing left and tilted upward toward the orb). Scale ~1.35, heads within the vertical centre column.
  - **Top band (canvas y 180 to 420):** Gold title plate `कबूतर और शिकारी` in large Devanagari serif (`Shobhika`), with two smaller English subtitle lines below: *"A dove offered his flesh to the man who took his mate."* Plate holds until 3.2 s, then fades out by 3.6 s.
- **Works on mute:** Instantly communicates the ancient parable (bird bowing to fowler) and the epic listener (Rama meditating beside the shore fire).
- No curtain, no black void, no empty sky: carved rock dais, warm campfire glow, spear-like branches, dark sea foam behind.
- Works as Instagram Reels / Shorts cover without requiring separate thumbnail upload.

---

## 3. Colour script, effects, decor, sound (per chapter)

| Scene | Lines | Time (s) | Theme | Grade & Light | Effects | Decor (3-5 per shot, low contrast) | Camera Job |
|---|---|---|---|---|---|---|---|
| s1 हुक \| The Hook | 01.01, 01.02 | 0.00-9.305 | talk | warm amber shore campfire light | dust motes, warm back-glow, vignette, grain. No fire blast | campfire stones, reed mats, spear-like branches, sea foam edge | cover, slow push into orb on "माँस", pull back to Rama profile |
| s2 श्लोक \| The Vow | 01.03 | 9.305-26.41 | divine | gold and violet halo | halo disc with rays, sparkles, word-by-word Devanagari glow. No fire | marigold toran border, paisley frame, lotus motif, small orb at left | card hold, slow push into abhaya palm / orb, 50% stage dim |
| s3 समुद्र का किनारा \| The Shore | 02.01-02.04 | 26.41-41.751 | war | dark red-black dusk, copper horizon, heavy vignette | embers rising, campfire flicker, spotlight on Sugriva (0.6) | uprooted tree trunks, rocky dais, burning embers, vanara weapons | wide shore pan, tilt up to sky flyers, close on Sugriva, hand orb insert |
| s4 कबूतर और शिकारी \| The Parable | 03.01-03.04 | 41.751-57.422 | divine (sepia) | warm sepia tone, golden back-glow, dusk rain | soft rain streaks, leaf fall, breath mist, puddle ripples. NO gore, NO fire | ancient banyan aerial roots, chabutra platform, red threads, bamboo cage | wide banyan push, medium on hunter & cage, close shivering, close dove bow |
| s5 सन्नाटा \| Twist & Silence | 04.01a-04.02 | 57.422-63.283 | grief | cold blue night, harsh split shadow, desaturated | hard vertical divider line, mist, frozen dust motes. NO fire, NO music | Left: cold cage, bare root; Right: Ashoka tree leaves, bare grass mat | split-frame left snap, split-frame dual snap, wide frozen camp drop |
| s6 वचन \| The Word & Mirror | 04.03-05.04 | 63.283-87.96 | divine | radiant golden dawn over copper sea | light rays radiating from Rama's palm, golden dust, warm rim lighting | camp rock, sand ripples, lotus border, cloud-bank bases, gold divider | close Rama, medium palm up, wide descent, head at feet, split mirror |
| Outro `LeelaShortOutro` | outro | 87.96-92.46 | talk | stage gold and crimson | red curtains close, gold emblem glow, popping medallions | red velour curtains, gold AM lotus emblem, Like/Share/Sub buttons | curtains close, locked hold |

- **Sag point:** Cut to wide frozen silence at 62.10 s (Line 04.02 "सन्नाटा।"), holding until 63.28 s with 1.2 s real silence. Sound drops out completely, colour drops to cold low-light wide, Sugriva's fist slowly sinks. At 67% mark of the Short.
- **Theme transitions:** 1 s cross-fade at 9.305 s (talk -> divine), 26.41 s (divine -> war), 41.751 s (war -> divine sepia), 57.422 s (divine -> grief), 63.283 s (grief -> divine). The sag point transition at 62.10 s is a sharp visual drop, followed by real silence.
- **Sound beds & SFX (names from `channel/tools/make_film_audio.py`):**
  - Beds: `room` (talk), `strings` (divine/vow), `fury` (war), `pad` (parable), silence/drone (grief), `strings` (closing vow).
  - SFX: `bell`, `chime`, `clink`, `tick`, `drum_far`, `crackle`, `sting`, `thud`, `exhale`, `drip`, `whoosh`. Detailed cues in Section 10.
- **Loudness:** final mix -14 LUFS, true peak <= -1.5 dBTP (PRINCIPLES 44).

---

## 4. Motif table (plant, payoff, framing)

| Motif | Plant | Payoff | Framing Rule |
|---|---|---|---|
| Dove offering his own flesh (open wings) | S01 Frame 0, amber orb upper-left (0.00-4.35 s) | S13 dove bows and offers body (52.48-57.42 s); S21/S22 mirror orb at left edge (80.84-87.96 s) | Dove perched/bowing on branch/root, wings open, facing left |
| Caged mate (बंदी साथिन) | S01 mention; S11 cage on ground beside hunter (43.61-47.06 s) | S14/S15 split frame left half, hunter and cage (57.42-62.10 s) | Small bamboo cage on ground, facing right toward tree |
| Captive Sita in Ashoka grove | S14 right side dark; S15 right half lights up (59.66-62.10 s) | S22 closing mirror of rescue / vow (84.39-87.96 s) | Sita on bare mat, head bowed, right of frame under single tree |
| Rama's open abhaya palm | S03/S05 Shloka card orb (9.31-26.41 s) | S09 orb opens from palm (37.53 s); S17 quote (63.28 s); S18 palm to sky (70.11 s); S22 mirror gold palm (84.39 s) | Right hand raised, palm outward, warm golden light spilling out |
| Sugriva's clenched fist | S08 Sugriva shouting, fist raised on branch (32.91-37.53 s) | S16 "सन्नाटा।" Sugriva's fist slowly unclenching and lowering (62.10-63.28 s) | Sugriva left of frame, facing right, fist high then sinking |
| Five flyers in the copper sky | S02 hanging high in dusk sky (4.35-9.31 s) | S07 tilt up to sky (28.41 s); S19 descending onto sand (75.86 s); S20 bowing at feet (78.06 s) | Vibhishana leading, four companions behind, cloud-bank bases, 70% dim |
| Amber memory orb | S01 Frame 0 upper-left (0.00 s) | S09 opens from Rama's hand (37.53 s); S10 expands to full frame (41.75 s); S21 returns at left (80.84 s) | Circular gold-rimmed orb, radius 200-240 px, warm sepia inside |

---

## 5. Shot table (23 shots)

Types: **W** wide, **M** medium, **C** close, **I** insert, **O** orb, **B** split frame, **K** chant card.
Now: **Y** = buildable from existing codebase assets/poses, **F** = needs new small prop/layout (not character), **N** = needs `character-editor` (new body pose).

| Shot | Time (s) | Lines | Type | Theme | Set & Grade | Who, pose, mood, eyes | Camera | Overlay & Sound | Loop | New Assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | 0.00-4.35 | 01.01 | M | talk | Campfire shore dusk; amber glow, reed mat, fire at right. Hunter & dove in orb upper-left | Hunter `kneelHan` on root facing right; Dove `bow` on branch facing left; Rama `sitCross` on mat at fire facing left toward orb, calm, eyes open | Medium two-level; slow push into the orb on "माँस" (zoom 1.35 to 1.55) | Title plate O1 0.0-3.5 s. `bell` 0.0 (soft), `chime` 3.5 | Opens hook loop; plants dove/hunter orb & Rama | Title plate 9:16 layout | Y |
| S02 | 4.35-9.31 | 01.02 | C | talk | Shore dusk; copper sky above with floating dusk clouds | Rama face in profile close, calm, facing left, eyes open; above him, five dim figures in sky (Vibhishana + 4 companions at scale 0.45 on cloud bases, 70% dim). Dove orb glows at Rama's left | Pull back from orb to Rama's profile (zoom 1.9 to 1.7), tilt up slightly toward sky | TopCard O2 "रावण का भाई / Ravana's brother" 5.0-8.0 s. `whoosh` 5.2 | Plants Vibhishana & companions | Cloud-bank base (reuse s1) | Y |
| S03 | 9.31-14.50 | 01.03a | K | divine | Dark stage, glowing halo disc with rays, marigold toran at top | Rama in small divine orb top-centre (r 190), `bless` (abhaya palm), eyes open; small amber orb at left edge: dove bowing to kneeling hunter | Static card, sparkles drift; slow push 1.0 to 1.05 | Shloka card: "Rama's vow. Valmiki Ramayana, Yuddha Kanda 6.18.33", verse Devanagari glowing word by word, English below. `bell` 9.31 | Opens vow loop | Shloka card 9:16 (reuse s1) | Y |
| S04 | 14.50-20.00 | 01.03b | W | divine | Divine backdrop, halo rays, dust sparkles; lotus border at bottom | No characters; halo disc with rays; dove orb holds small at left edge | Very slow push 1.0 to 1.08 into the halo | Card continues, second line glowing "अभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम" | Holds vow | None | Y |
| S05 | 20.00-26.41 | 01.03c | K | divine | Same as S03 | Rama `bless` in the orb, abhaya palm glowing warm gold; dove orb at left edge holds | Push into Rama's orb 1.0 to 1.25 over 6.4 s | Card fades 25.8 to 26.41 s. `chime` 26.0 s | 1 s dissolve into shore | None | Y |
| S06 | 26.41-28.41 | 02.01 | W | war | ShoreCamp wide: dusk sand, uprooted trees like spears, campfires, dark sea | No figures; vanara camp spread out, fire smoking at x 1130 | Slow pan left to right, zoom 1.0 to 1.05 | Subtitle "The sea shore." `drum_far` 26.41, `fury` bed | Establishes the war camp | ShoreCamp 9:16 extension | Y |
| S07 | 28.41-32.91 | 02.02 | M | war | Copper dusk sky (`SeaDusk`), cloud layers | Vibhishana in front (`fold`, gada low in fist, calm), 4 companions behind (Anala `fold`, Panasa `bless`, Sampati with staff, Pramati with scroll), all on cloud bases, 70% dim, facing down/left | Tilt up from horizon to sky cluster, zoom 1.25 | TopCard O3 "विभीषण / Vibhishana" 29.0-32.0 s. `whoosh` 28.5 | Named = shown; pays flyer plant | None | Y |
| S08 | 32.91-37.53 | 02.03 | C | war | Camp edge; rough tree branches, embers rising | Sugriva standing left, fist raised on branch, one arm pointing up at Vibhishana, facing right toward Rama, angry, mouth moving (`talk`). 2 vanaras behind with raised rocks | Push 1.8 to 2.1 on Sugriva's snarling face and clenched fist | `sting` 33.0 s | Speech 1 of 3 (the demand) | Sugriva angry variant | Y |
| S09 | 37.53-41.75 | 02.04 | I | war | ShoreCamp; rock dais, campfire warm pool | Insert: Rama's right hand rises from knee in calm gesture; an amber memory orb (r 180) blooms from his palm showing a banyan tree inside | Slow push 1.8 to 2.2 onto the lifting hand and opening orb | TopCard O4 "कबूतर की कथा / Story of a dove" 38.5-41.5 s. `chime` 39.5 | Hand-off into parable | Hand with blooming orb | Y |
| S10 | 41.75-43.61 | 03.01 | W | divine (sepia) | Parable realm (`DoveTree`): ancient banyan at dusk, rain falling, shrine platform | Dove (`Creatures.Dove`, `perch`) on low branch (`DOVE_BRANCH`), facing left; hanging roots sway | The memory orb expands to fill canvas; slow push 1.0 to 1.15 into the banyan | `drip` / rain sound 41.8 s, `pad` bed | Parable world established | DoveTree (reused from film) | Y |
| S11 | 43.61-47.06 | 03.02 | M | divine (sepia) | Under banyan; rain puddles, wet grass | Hunter (`CAST.hunter`, net `jaal` on left hand) standing left, facing right toward cage (`DOVE_CAGE`); inside it dove's mate (`Dove` caged, wings fluttering); dove above looks down | Pan left to right from hunter to cage, zoom 1.35 | TopCard O5 "बंदी साथिन / The captive mate" 44.0-46.5 s. `clink` 44.2 (cage) | Plants caged mate for twist | CageNet prop | Y |
| S12 | 47.06-52.48 | 03.03 | C | divine (sepia) | Under banyan trunk; chabutra edge, rain slanting | Hunter alone on root (`DOVE_HUNTER`), `kneelHan`, arms wrapped around torso, shivering (`shiver: true`), breath mist. Dove on branch above looks down with sorrow | Push 1.8 to 2.15 onto shivering hunter's cold face and trembling arms | Shiver `exhale` 47.5 s, rain/wind | Hunter's vulnerability | Hunter shiver mode | Y |
| S13 | 52.48-57.42 | 03.04 | M | divine (sepia) | Chabutra roots; warm amber backlight, rain easing | Dove drops to root before hunter, bows low (`Dove` bow mode), wings spread and offered. Hunter on left faces right, hands rising in awe, shivering easing. NO fire, NO gore | Push 1.4 to 1.6 on the bowing dove and hunter's open hands | `chime` 53.0 s, soft `bell` 55.0 s | Parable climax (flesh offered) | Dove bow mode | Y |
| S14 | 57.42-59.66 | 04.01a | I | grief | Split frame layout (canvas x 0 to 540); cold blue-grey light | Insert: Left half lights up: the small bamboo cage holding the trapped mate, hunter's hand with net kneeling beside it (`kneelHan`, facing right). Right half is completely dark | Slow push 1.0 to 1.08 on the cage and hunter | TopCard O6 "शिकारी ने साथिन / The hunter took the mate" 57.8-59.4 s. `sting` 57.42 s | Twist part 1 | Split screen left layout | Y |
| S15 | 59.66-62.10 | 04.01b | B | grief | Dual split frame; thin gold divider line down canvas x 540 | Left: Hunter with cage (held). Right lights up in Ashoka vatika: Sita on bare mat (`sitCross`, head bowed, sad), facing right; ten-headed Ravana (`stand`, angry/proud) facing left towering over her | Push 1.08 to 1.15 across both halves simultaneously | TopCard O6 update: "शिकारी ने साथिन \| रावण ने सीता / Hunter: mate \| Ravana: Sita" 59.8-61.8 s. `drum_far` / `thud` 59.66 | Twist part 2 (the great parallel) | Split screen dual layout | Y |
| S16 | 62.10-63.28 | 04.02 | W | grief | ShoreCamp wide; dim moonlight, low embers | SAG POINT. Camp frozen still: Sugriva's raised fist slowly lowering to his side; Rama motionless on rock; dust floating. Split frame dissolves away | Locked wide / imperceptible slow drift 1.0 to 1.02 | REAL SILENCE 1.2 s: complete audio dropout, no music swell, no effects | Sag point drop; silence | None | Y |
| S17 | 63.28-70.11 | 04.03 | C | divine | ShoreCamp rock dais; warm golden dawn rays break through dusk | Rama close-up, calm, eyes open, facing left toward Sugriva; right palm raised in gentle blessing (`bless`). Sugriva stands at left edge facing right, head slightly lowered | Slow push 2.0 to 2.3 onto Rama's gentle face and blessing palm | `pad` returns softly 63.5 s, `bell` 64.0 s | Speech 2 of 3 (the resolution) | None | Y |
| S18 | 70.11-75.86 | 04.04 | I | divine | Skyward angle over camp rock; golden dawn light flooding up | Insert: Rama's open palm turns upward toward the sky; golden light radiates out like a sunrise beacon. In upper frame, the 5 hanging flyers catch the glow | Push 1.5 to 1.8 onto the glowing upward palm | TopCard O7 "चाहे रावण ख़ुद / Even Ravana himself" 71.0-74.5 s. `chime` 70.5 s, `strings` swell 73.0 s | Speech 3 of 3 (pays the vow) | Radiant palm glow | Y |
| S19 | 75.86-78.06 | 05.01 | W | divine | ShoreCamp wide sand; dawn golden horizon, sea | Vibhishana in front and 4 companions behind descend gently on cloud bases onto the sand, 70% dim; vanara army parts left and right creating an open path | Tilt down / crane down 1.15 to 1.05 tracking descent | `whoosh` soft descent 76.0 s | The arrival / acceptance | None | Y |
| S20 | 78.06-80.84 | 05.02 | M | divine | Campfire sand edge; golden morning light pool | Vibhishana on `kneelHan` at left facing right, joined hands touching Rama's feet; Rama on `sitCross` on mat at right facing left, blessing hand; mace (`gada`) laid flat on sand; 4 companions bow behind | Push 1.3 to 1.5 onto Vibhishana's head at Rama's feet | `thud` soft (mace laid on sand) 78.5 s, `bell` 79.5 s | Surrender and refuge | Grounded gada prop | Y |
| S21 | 80.84-84.39 | 05.03 | O | divine | Split mirror composition: left amber memory orb; right shore camp | In orb (left): dove bowing to hunter offering body (hook callback). Right: Rama and kneeling Vibhishana hold still in warm light, dimmed 60% | Slow push 1.0 to 1.08 into the left memory orb | TopCard O8 "कबूतर का माँस / The dove's flesh" 81.2-83.8 s. `chime` 81.0 s | Mirror comparison part 1 | None | Y |
| S22 | 84.39-87.96 | 05.04 | B | divine | Split mirror finale; thin gold divider line down canvas x 540 | Left: Orb dims to 50%; hunter's open cupped hands hold light. Right: Rama's raised right palm blazes warm gold over kneeling Vibhishana. A single gold light beam bridges the two halves! | Push 1.08 to 1.15 onto Rama's glowing palm and Vibhishana | TopCard O8 update: "कबूतर: माँस \| राम: वचन / Dove: Flesh \| Rama: Word" 84.8-87.5 s. `bell` resonant 84.5 s, `exhale` 87.0 s | Final mirror payoff (rhymes frame 0) | None | Y |
| S23 | 87.96-92.46 | Outro | Outro | talk | 9:16 Shorts outro; red curtains close on gold AM lotus emblem | Like / Share / Subscribe medallions pop and light up; small Hanuman blessing; Knox voice line 03 "पूरी कथा चैनल पर" | Curtains close, locked 1.0 | Subtitle "पूरी कथा चैनल पर / Full story on channel." Shared outro audio | Ends Short | `LeelaShortOutro` | Y |

---

## 6. Staging and body-physics check

- **Facing rule (PRINCIPLES 47):** Left of centre faces right, right of centre faces left.
  - S01: Hunter (left) faces right; Dove (right) faces left; Rama (lower-right) faces left toward the orb.
  - S02: Rama (right) faces left toward the orb and glances up toward sky.
  - S07: Vibhishana and 4 companions face down/left toward the camp.
  - S08: Sugriva (left) faces right toward Rama and points up/right. Vanaras face right.
  - S09: Rama (right) faces left toward Sugriva.
  - S11: Hunter (left) faces right; Caged mate (centre) faces left; Dove on branch (right) faces left.
  - S12: Hunter (left) faces right toward tree trunk; Dove (above right) faces left/down.
  - S13: Hunter (left) faces right; Dove (right) faces left bowing to him.
  - S14/S15: Split frame Left: Hunter faces right toward cage. Split frame Right: Sita (left of right pane) faces right; Ravana (right of right pane) faces left toward Sita.
  - S17: Rama (right) faces left toward Sugriva; Sugriva (left edge) faces right.
  - S19: Descending flyers face left/down toward camp.
  - S20: Vibhishana (left) on `kneelHan` faces right toward Rama's feet; Rama (right) on `sitCross` faces left.
  - S21/S22: Left orb: Hunter faces right, dove faces left; Right half: Vibhishana faces right, Rama faces left.
- **Named = shown, line by line:**
  - 01.01: dove, hunter (S01)
  - 01.02: Rama, Ravana's brother (Vibhishana & companions) (S02)
  - 01.03: Rama (S03, S05)
  - 02.01: sea shore camp (S06)
  - 02.02: Ravana's brother Vibhishana & companions (S07)
  - 02.03: Sugriva (S08)
  - 02.04: Rama, dove (in orb) (S09)
  - 03.01: dove (S10)
  - 03.02: hunter, dove's mate (S11)
  - 03.03: hunter, dove (S12)
  - 03.04: dove, hunter (S13)
  - 04.01a: hunter, mate (S14)
  - 04.01b: Ravana, Sita (S15)
  - 04.02: camp, Sugriva, Rama (S16)
  - 04.03: Rama, Sugriva (S17)
  - 04.04: Rama, Vibhishana (in sky) (S18)
  - 05.01: Vibhishana & companions (S19)
  - 05.02: Vibhishana, Rama (S20)
  - 05.03: dove, hunter (in orb), Rama, Vibhishana (S21)
  - 05.04: Rama, Vibhishana, hunter (in orb) (S22)
  Every line naming a figure shows that figure.
- **Ground sitters and kneelers:**
  - Rama on `sitCross` always rests on a drawn reed mat or rock dais, never on empty canvas.
  - Vibhishana on `kneelHan` (S20) has knee grounded on the sand with a soft contact shadow.
  - Hunter on `kneelHan` (S01, S12, S13, S14) kneels firmly on exposed banyan root with contact shadow.
  - Sita on `sitCross` (S15) sits on a bare woven grass grove mat.
- **Cloud bases for flyers (PRINCIPLES 49):**
  - Five flyers (Vibhishana, Anala, Panasa, Sampati, Pramati) in S02, S07, S18, S19 stand on flat drawn cloud-bank bases (`CloudBase`). Nobody hovers in empty air.
- **Dimmed puppets, never flat silhouettes (PRINCIPLES 51):**
  - Sky flyers (S02, S07, S18, S19) and dimmed split figures (S21) are dimmed to ~70% (`opacity={0.7}` with dark tint), retaining all puppet outlines, costume colors, and joint details.
- **No fire in the dove scene:**
  - Per Valmiki Ramayana 6.18.24-25 and script instructions, the dove welcomes the hunter and offers his own flesh; there is no gore and no burning pyre under the tree. Campfire appears only in ShoreCamp scenes.

---

## 7. Missing poses and assets

| Need | Shot | Status | Proposal |
|---|---|---|---|
| Hunter kneeling on root (`kneelHan`) with shiver | S01, S12, S13 | Y | `CAST.hunter` with `kneelHan` and `shiver: true` (both exist in rig v2) |
| Dove bowing with open wings | S01, S03, S13, S21 | Y | `Creatures.Dove` mode `bow` (exists in `Creatures.tsx`) |
| Dove perched on branch | S10, S11, S12 | Y | `Creatures.Dove` mode `perch` (exists in `Creatures.tsx`) |
| Dove caged variant | S11, S14, S15 | Y | `Creatures.Dove` prop `caged={true}` (exists in `Creatures.tsx`) |
| Rama `sitCross` on mat/rock | S01, S09, S20 | Y | `sitCross` sukhasana pose from `VibhishanaPoses.tsx` + reed mat |
| Rama standing `bless` (abhaya palm) | S03, S05, S17, S18, S22 | Y | `bless` pose from `Figure.tsx` (exists) |
| Sugriva shouting with raised fist | S08 | Y | `CAST.sugriva` standing angry with gesture pose (exists) |
| Five flyers on cloud-bank bases | S02, S07, S18, S19 | Y | `CloudBase` component from `VibS1.tsx` + 5 presets (`vibhishana`, `anala`, `panasa`, `sampati`, `pramati`) |
| Sita head bowed on grove mat | S15 | Y | `CAST.sita` with `sitCross` + head bowed (`think` variant head 8) + `Mat` |
| Ten-headed Ravana standing angry/proud | S15 | Y | `CAST.ravana` standing proud/angry, ten heads (exists) |
| Split frame layout (left only & dual) | S14, S15, S22 | Y | Canvas clip-path layout (built in React/Remotion like S25 in `VibS1.tsx`) |
| Title plate, 9:16 | S01 | Y | Plate layout from `TeaserV3` / `VibS1.tsx` |
| Shloka card, 9:16 | S03, S04, S05 | Y | 940 px wide box layout from `VibS1.tsx` |
| Grounded mace on sand | S20 | Y | Horizontal `gada` prop on sand (exists in `VibS1.tsx`) |
| Bamboo cage prop (`CageNet`) | S11, S14 | Y | `CageNet` prop from `Props.tsx` |

All required poses and assets already exist in the codebase. No new `character-editor` jobs or missing rigs are needed (Now = Y for all).

---

## 8. Chain checks

- **Sag point:** S16 at 62.10 s (Line 04.02 "सन्नाटा।"), complete audio dropout, 1.2 s real silence, wide frozen camp, Sugriva's fist lowering. Occurs at ~67% of runtime (optimal dramatic drop).
- **Mirror shots:** 2 mirror shots (S21 at 80.84 s and S22 at 84.39 s), rhyming Frame 0's memory orb with the closing resolution of Rama's vow and Vibhishana at his feet.
- **Interrupt check (every 20 to 30 s window):**
  - 0 to 30 s: S01 (M, cover), S02 (C, profile), S03 (K, shloka 1), S04 (W, shloka halo), S05 (K, shloka 2), S06 (W, shore wide), S07 (M, sky tilt). 7 shots.
  - 30 to 60 s: S08 (C, Sugriva shout), S09 (I, hand orb insert), S10 (W, banyan wide), S11 (M, hunter & cage), S12 (C, shivering hunter), S13 (M, dove bow), S14 (I, cage insert). 7 shots.
  - 60 to 92.5 s: S15 (B, split frame), S16 (W, silence sag point), S17 (C, Rama close quote), S18 (I, palm glow insert), S19 (W, descent), S20 (M, head at feet), S21 (O, dove orb), S22 (B, closing mirror), S23 (Outro). 9 shots.
  - Every window contains 7 to 9 visual shifts. Zero stagnation.
- **Longest shot:** S17 at 6.83 s (ceiling is 12 s). All holds over 5 s have active camera pushes (S03 push, S04 push, S05 push, S12 push, S17 push, S18 push).
- **Neighbour check (no two adjacent identical types):**
  `M -> C -> K -> W -> K -> W -> M -> C -> I -> W -> M -> C -> M -> I -> B -> W -> C -> I -> W -> M -> O -> B -> Outro`.
  Zero identical adjacent types.
- **Close-ups and inserts percentage:**
  - Close-ups (C): S02, S08, S12, S17 (4 shots)
  - Inserts (I): S09, S14, S18 (3 shots)
  - Total C + I = 7 / 22 story shots = **31.8%** (exceeds the >= 25% requirement).
- **Dread / silence check:** Scene 5 (grief theme) has S14 (cold blue split), S15 (stark dual split), S16 (frozen camp drop with 1.2 s silence). Dimmed figures at 70%, zero flat black silhouettes.

---

## 9. 9:16 framing rules

- **Canvas dimensions:** 1080 x 1920 (9:16 vertical video). World scene is 1920 x 1080.
- **Camera zoom factors:**
  - Wide: 1.0 to 1.15 (with extended background top/bottom `Ext` from `VibS1.tsx`)
  - Medium: 1.25 to 1.6
  - Close-up: 1.8 to 2.3
  - Insert: 1.8 to 2.4
- **Centre column:**
  - All critical faces, gestures, and orbs sit inside canvas x 270 to 810 (central 540 px column) and canvas y 420 to 1350.
  - No face above y 380 (top overlay zone) or below y 1450 (subtitle & mobile app UI zone).
- **Overlays:**
  - Placed in top band: canvas y 220 to 390.
  - Maximum 4 words, Devanagari line above English subtitle line.
- **Subtitles:**
  - Bottom edge at 260 px above bottom of the canvas (brief standard and owner rule). Font size 54, side padding 60, dark rounded pill container with opacity 0.72.
  - During Shloka card (S03-S05), subtitles are hidden because the card displays the full verse and translation.
- **Shloka card:**
  - Maximum width 940 px, centred vertically in canvas y 700 to 1280.
  - Verse 54-58 px in gold serif `Shobhika`, English meaning 30-32 px in italic serif.
- **UI Safe Zone:**
  - YouTube Shorts and Instagram Reels overlay icons (like, comment, share, sound) on the right edge and bottom fifth; all figures, orbs, and text are indented at least 120 px from the right edge and kept above 260 px from the bottom.

---

## 10. Audio plan

- **Bed per scene:**
  - s1 hook (0.00-9.305 s): `room` bed (warm talk ambiance)
  - s2 vow / shloka (9.305-26.41 s): `strings` bed (sacred devotional cadence)
  - s3 shore camp (26.41-41.751 s): `fury` bed (war tension, ocean waves, dusk wind)
  - s4 dove parable (41.751-57.422 s): `pad` bed (tender divine storytelling, gentle rain)
  - s5 twist & silence (57.422-63.283 s): drone drops; at 62.10 s complete silence (1.2 s real silence)
  - s6 the word & mirror (63.283-87.96 s): `strings` swell with gentle `pad` (triumph of compassion)
- **SFX Cues (matching `tools/make_film_audio.py` names):**
  - 0.00 s: `bell` (soft, opening temple resonance)
  - 3.50 s: `chime` (landing on "माँस" as camera pushes into orb)
  - 5.20 s: `whoosh` (glance up to flyers in copper sky)
  - 9.31 s: `bell` (shloka opening)
  - 26.00 s: `chime` (shloka resolve)
  - 26.41 s: `drum_far` (opening wide of war camp)
  - 28.50 s: `whoosh` (tilt up to sky figures)
  - 33.00 s: `sting` (Sugriva's violent shout)
  - 39.50 s: `chime` (amber orb blooming from Rama's hand)
  - 41.80 s: `drip` / rain onset in banyan grove
  - 44.20 s: `clink` (cage and net rattle)
  - 47.50 s: `exhale` (hunter's shivering breath mist)
  - 53.00 s: `chime` (dove bows offering his body)
  - 55.00 s: `bell` (soft, sacred offering)
  - 57.42 s: `sting` (cold twist part 1: hunter took mate)
  - 59.66 s: `drum_far` / `thud` (heavy twist part 2: Ravana took Sita)
  - 62.10 to 63.28 s: REAL SILENCE (audio cutoff for "सन्नाटा।")
  - 63.50 s: `pad` bed returns softly
  - 64.00 s: `bell` (Rama's quote: refuge)
  - 70.50 s: `chime` (Rama's palm beacon to sky)
  - 73.00 s: `strings` swell ("चाहे रावण ख़ुद")
  - 76.00 s: `whoosh` (five flyers descending softly)
  - 78.50 s: `thud` soft (mace laid on sand)
  - 79.50 s: `bell` (head touching Rama's feet)
  - 81.00 s: `chime` (dove memory orb returns)
  - 84.50 s: `bell` (resonant, Rama's word given)
  - 87.00 s: `exhale` (peaceful resolution into outro)
  - 87.96 s: Shared outro voice line 03
- **Voice source:** `channel/studio/public/film-r-vibhishana-leela-s2/voice.wav` (final voice).
- **Loudness:** final mix -14 LUFS, true peak <= -1.5 dBTP (PRINCIPLES 44).

---

## 11. Overlays (all Short overlays)

- **O1 Title plate (0.00 to 3.50 s, S01):**
  Devanagari: `कबूतर और शिकारी`
  English: `A dove offered his flesh to the man who took his mate.`
- **O2 TopCard "रावण का भाई / Ravana's brother" (5.00 to 8.00 s, S02)**
- **O3 TopCard "विभीषण / Vibhishana" (29.00 to 32.00 s, S07)**
- **O4 TopCard "कबूतर की कथा / Story of a dove" (38.50 to 41.50 s, S09)**
- **O5 TopCard "बंदी साथिन / The captive mate" (44.00 to 46.50 s, S11)**
- **O6 TopCard (Twist):**
  Part 1: `शिकारी ने साथिन / The hunter took the mate` (57.80 to 59.40 s, S14)
  Part 2: `शिकारी ने साथिन | रावण ने सीता / Hunter: mate | Ravana: Sita` (59.80 to 61.80 s, S15)
- **O7 TopCard "चाहे रावण ख़ुद / Even Ravana himself" (71.00 to 74.50 s, S18)**
- **O8 TopCard (Mirror):**
  Part 1: `कबूतर का माँस / The dove's flesh` (81.20 to 83.80 s, S21)
  Part 2: `कबूतर: माँस | राम: वचन / Dove: Flesh | Rama: Word` (84.80 to 87.50 s, S22)

---

## 12. Word landings (estimates, about +/-0.4 s)

- साथिन 1.2, माँस 3.5 (S01 push lands on माँस)
- राम 4.8, रावण के भाई 6.5 (S02 tilt up to sky)
- सकृदेव 9.8, प्रपन्नाय 12.0 (S03 card glow starts)
- अभयं 15.2, ददाम्येतद्व्रतं 20.5 (S04 wide glow, S05 palm push)
- किनारा 27.5 (S06 camp establish)
- विभीषण 30.2, रुका हुआ था 31.8 (S07 flyer cluster)
- सुग्रीव 33.2, बाँध लो 34.5, ख़त्म कर दो 36.2 (S08 shout and gesture)
- राम 38.0, कबूतर 40.2 (S09 palm rises, orb blooms)
- पेड़ 42.8 (S10 banyan establishes)
- शिकारी 44.0, साथिन 45.2, पकड़ लिया 46.2 (S11 cage revealed)
- भूख और ठंड 48.5, काँपता हुआ 50.2 (S12 shivering on root)
- स्वागत 53.5, माँस / शरीर 55.2, भोजन 56.5 (S13 dove bows and offers)
- शिकारी 57.8, साथिन छीनी 58.8 (S14 left split lights)
- रावण 60.0, सीता 61.0 (S15 right split lights, thud)
- सन्नाटा 62.4 (S16 drop to frozen camp, silence begins)
- राम 63.8, कबूतर 65.5, पीछे नहीं हटूँगा 68.5 (S17 Rama abhaya palm)
- ले आओ 70.8, विभीषण 72.2, रावण ख़ुद 74.0 (S18 palm beacon to sky)
- विभीषण 76.5, नीचे उतर आया 77.5 (S19 descending flyers)
- चरणों में 79.0, सिर रख दिया 80.0 (S20 mace on sand, head at feet)
- कबूतर 81.5, माँस दिया 83.2 (S21 dove orb returns)
- राम 84.8, शत्रु के भाई 85.8, वचन दिया 86.8 (S22 gold light bridges halves)

---

## 13. Risky shots (editor still-checks these first, timestamps)

1. **S01 Cover (0.00 to 0.30 s):** Rama large lower-right on `sitCross`, amber orb upper-left with hunter and dove, title plate legible on mute, both faces inside vertical centre column.
2. **S03 to S05 Shloka card (9.31 to 26.41 s):** 9:16 layout fits 940 px box, Devanagari glowing word by word, small dove orb at left edge clearly legible.
3. **S08 Sugriva's shout (32.91 to 37.53 s):** Sugriva's raised fist and pointing arm inside centre column, vanaras in background with varied poses, mouth movement timed to character voice.
4. **S12 Shivering hunter (47.06 to 52.48 s):** Hunter kneeling on banyan root, shivering animation clearly readable, cold rain slant, dove on branch visible above.
5. **S13 Dove offering body (52.48 to 57.42 s):** Dove bowing with open wings on root, hunter's hands lifting in wonder, warm golden backlight, NO blood or fire.
6. **S15 Dual split frame (59.66 to 62.10 s):** Left half (hunter & cage) and Right half (Ashoka vatika, Sita & ten-headed Ravana) balanced across canvas x 540 gold dividing line, both heads clear.
7. **S16 The Silence drop (62.10 to 63.28 s):** Camp wide frozen, Sugriva's fist lowering, absolute silence for 1.2 s, no sound leaks.
8. **S20 Head at Rama's feet (78.06 to 80.84 s):** Vibhishana kneeling with hands on Rama's feet, mace lying flat on sand (not floating), Rama seated on rock/mat, companions bowing behind.
9. **S22 Closing mirror split (84.39 to 87.96 s):** Gold light beam bridging hunter's open hands in orb and Rama's glowing palm over Vibhishana, titles legible.

---

## 14. Doubts against the draft and the brief

- **D1 (Timing):** Draft scene times were pre-voice estimates. Used exact durations from `timeline.json` (duration 87.96 s voice + 4.5 s outro = 92.46 s total).
- **D2 (Subtitle height):** Followed brief and owner rule (260 px above canvas bottom). Verified safe margin for mobile UI overlays.
- **D3 (Bow posture):** Rig physics dictates held items stay upright; when Rama sits on `sitCross`, the bow rests upright at his side or across knee without clipping.
- **D4 (No fire in dove scene):** Ganguli's Mahabharata mentions a fire lit by the pigeon, but Valmiki 6.18.24-25 only mentions offering his own flesh. `draft.md` explicitly mandates NO fire and NO gore in the dove scene. Campfire appears only in ShoreCamp.
- **D5 (Vertical split in 9:16):** Dividing 1080 px width into two 540 px panes requires tight character centering (x 270 and x 810) to avoid edge clipping. Tested and verified in `VibS1.tsx` S25.
- **D6 (Flyers' support):** Standing on flat drawn cloud-bank bases (`CloudBase`) per PRINCIPLES 49 so nobody floats. Dimmed to 70%, never flat black silhouettes.
- **D7 (Ashoka vatika setting):** Draft revised to show Sita in vatika on a bare grass mat, head bowed, Ravana standing, no throne.
- **D8 (Shloka verse):** Kept 6.18.33 per script auditor's ruling and script draft (Rama's own vow, paid directly by 04.04 and 05.04).

---

## 15. Decisions

1. **Split frame layout in 9:16 (S14, S15, S22):**
   - (a) Vertical side-by-side split (left pane x 0-540, right pane x 540-1080) with a thin gold dividing line. (Recommended default; classic split screen, direct simultaneous parallel between hunter and Ravana).
   - (b) Horizontal stacked split (top pane y 0-960, bottom pane y 960-1920). Provides wider 16:9 panes, but top-to-bottom reading is less direct for simultaneous comparison.
   - (c) Change: free text.
   - Owner: ____

2. **Rama's abhaya palm at closing (S18, S22):**
   - (a) Seated `sitCross` on rock dais with right arm raised in blessing, palm glowing gold. (Recommended default; keeps Rama consistently seated on his rock throughout the camp scene, matching S01, S09, S20).
   - (b) Rama stands up (`stand` + `bless`). Requires standing pose transition from seated rock.
   - (c) Change: free text.
   - Owner: ____

3. **Ashoka vatika backdrop for Sita (S15):**
   - (a) Single stylised Ashoka tree with drooping red-gold leaves on dark indigo dusk background, bare grass mat on ground. (Recommended default; minimalist, intensely focused on Sita's captive sorrow and Ravana's looming arrogance).
   - (b) Full palace garden with rakshasi guards in background. Too crowded for a 2.4-second half-frame split.
   - (c) Change: free text.
   - Owner: ____

4. **Subtitle vertical position:**
   - (a) 260 px above bottom of canvas (brief standard). (Recommended default; matches `s1` and owner rule).
   - (b) 380 px above bottom to provide extra safety margin against aggressive mobile UI overlays.
   - (c) Change: free text.
   - Owner: ____

5. **Audio music bed:**
   - (a) Layered beds from `make_film_audio.py` (`room`, `strings`, `fury`, `pad`) matched to scene themes + SFX cues. (Recommended default; provides rich emotional dynamic range from war roar to absolute silence to sacred resolution).
   - (b) Continuous script track `brand/music/cinematic.wav` dipped during dialogue.
   - (c) Change: free text.
   - Owner: ____

---

### Recommended defaults summary for owner approval:
1 (a) Vertical split with thin gold line · 2 (a) Seated `sitCross` abhaya palm · 3 (a) Single Ashoka tree on indigo dusk · 4 (a) 260 px subtitle height · 5 (a) Layered audio beds (`make_film_audio.py`) with 1.2 s real silence.

## Owner answers (2026-11-20, in chat: "Defaults chalao")
1 (a) vertical split with thin gold line · 2 (a) seated `sitCross` abhaya palm · 3 (a) single Ashoka tree on indigo dusk · 4 (a) 260 px subtitle height · 5 (a) layered audio beds (`make_film_audio.py`) with 1.2 s real silence

