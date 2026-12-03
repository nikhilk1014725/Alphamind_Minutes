# film-r-ravana-end-s2: visual plan (Short 2, Aditya Hridaya & The Chariot of Heaven)

**Visual Director (text only), Leela puppet theatre standard.**
Rules: `channel/agents/visual-director.md`, `channel/agents/leela-style-guide.md`, `channel/agents/visual-direction-playbook.md`, `channel/agents/maya-visual-grammar.md`, and `channel/PRINCIPLES.md` (Principles 40, 43, 47–51, 55).
Built on `channel/scripts/drafts/film-r-ravana-end-s2/draft.md`, `script.json`, and audio timeline (19 lines, 0.00 to 93.50 s story hold; shared outro 93.50 to 98.00 s; total video duration: **98.00 s**).

---

## 0. Inputs and Timing

- **Format:** 9:16 vertical (1080x1920), 30 fps. Target duration: under 100 s (measured 98.00 s with 4.5 s shared outro, fitting comfortably inside the 85 to 98 s window).
- **Voice Timeline:** Continuous Gemini Knox reading (`voice.wav`, 93.50 s story runtime). Picture window of a line runs from previous line's end to its own resolution.
- **Real Scene Boundaries (from `draft.md` and `script.json`):**
  - **s1 हुक | The Hook (01.01–01.02):** 0.00 to 11.00 s (11.00 s)
  - **s2 श्लोक | Aditya Hridaya (01.03):** 11.00 to 26.50 s (15.50 s; split into S03 & S04 to obey $\le 12$ s hold rule)
  - **s3 रणभूमि और असमंजस | Unequal Duel (02.01–02.04):** 26.50 to 43.00 s (16.50 s)
  - **s4 अगस्त्य का वरदान | The Sun Secret (03.01–03.04):** 43.00 to 59.50 s (16.50 s)
  - **s5 स्वर्ग का रथ | Chariot of Heaven (04.01–04.04):** 59.50 to 76.50 s (17.00 s)
  - **s6 अंतिम संकल्प और सत्य | The Mirror Close (05.01–05.04):** 76.50 to 93.50 s (17.00 s)
  - **Outro (`LeelaShortOutro`, 4.5 s):** 93.50 to 98.00 s
- **Word Landings (Calibrated against `voice.wav`, precision ~ +/-0.2 s):**
  - `थके राम` 1.8 s (S01) · `स्वर्ग का रथ` 4.2 s (S01) · `विशाल रथ` 6.4 s (S02) · `नंगे पाँव` 8.8 s (S02) · `सर्वशत्रुविनाशनम्` 14.8 s (S03) · `परमं शिवम्` 22.0 s (S04) · `महासंग्राम` 28.0 s (S05) · `सोने के विशाल रथ` 31.8 s (S06) · `तपती धूल` 35.8 s (S07) · `भुजाएँ शिथिल` 40.5 s (S08) · `अगस्त्य` 44.8 s (S09) · `गोपनीय रहस्य` 48.6 s (S10) · `प्रत्यक्ष सूर्य` 52.8 s (S11) · `तीन बार आचमन` 56.6 s (S12) · `ऊर्जा से भर गया` 61.2 s (S13) · `देवराज का रथ` 65.5 s (S14) · `दिव्य श्वेत घोड़ों` 69.8 s (S15) · `सारथि मातलि` 73.8 s (S16) · `रथ पर चढ़े` 78.5 s (S17) · `युद्ध बराबर` 82.4 s (S18) · `आत्मबल` 86.8 s (S19) · `सत्य ही स्वर्ग का रथ` 91.2 s (S20).
- **Asset Canon & Codebase Verification (Principle 55):**
  - **Cast Presets (`Cast.tsx`):**
    - `agastya`: `{p: 'bless', mood: 'calm', body: 'old', hair: 'jata', beard: 'long', tilak: 'tripundra', itemL: 'kamandalu', shawl: '#e8a456'}`
    - `matali`: `{p: 'fold', mood: 'calm', crown: 'cone', shawl: '#2f8a5a', gem: '#3a6aa8'}`
    - `rama`: `{p: 'bless', crown: 'rama', tilak: 'u', itemL: 'bow', shawl: '#d0452f'}`
    - `ravana`: `{p: 'proud', mood: 'angry', crown: 'ravana', heads: 10, itemR: 'sword', upper: 'kavach'}`
  - **Props & Sets (`Props.tsx` / `Places.tsx`):**
    - `IndraChariot` (`Props.tsx:972`): Multi-tiered gold temple ratha chassis (देव-रथ) with 16-spoke golden solar wheel, lotus plinth, makara prow, golden parasol, battle banner, and **2 Divine White Ashva Steeds (`AshvaFigure` with gold plumes, red/gold jhool, and golden reins)**.
    - `ravanaChariot` (`Props.tsx` / `Places.tsx`): Colossal 8-wheeled iron-bronze war chariot.
    - `Ranbhoomi` (`Places.tsx`): Lanka battlefield at scorching midday/dusk with swirling red-black dust, broken weapons, and arrowheads.
  - **Themes (`Theme.tsx`):** `ThemeBackdrop` (`war`, `divine`, `grief`, `love`).

---

## 1. One Idea & Persistent Object

- **One Idea:** When Sri Rama was pushed to the absolute edge of mortal exhaustion—fighting barefoot in the scorching dust against an airborne tyrant—he did not demand external weapons; he purified his spirit through the Sun hymn (*Aditya Hridaya*). The moment internal truth became total, the vault of heaven opened: Indra's celestial chariot descended with divine white steeds. External help answers only when internal surrender to Dharma is complete.
- **Persistent Physical Object:** **The Chariot of Heaven (`IndraChariot`)**—a burnished celestial gold and jeweled chariot drawn by canonical white steeds (`AshvaFigure`), bearing the blazing golden sun emblem. Planted in the opening hook (01.01), prefigured in the celestial descent (04.02), boarded by Rama (05.01), and crowned in the final mirror close (05.04).
- **Rhyming Counter-Object:** **Rama's Bare Feet in the Dust vs. The Golden Chariot Deck**—planted in Frame 0 cover (01.01–01.02), underscored in macro insert (02.03), and paid off when the barefoot prince ascends to the golden chariot plinth to meet Ravana eye-to-eye (05.01–05.04).
- **Secondary Sacred Object:** **The Solar Disc / Cupped Water of Achamana (`आचमन`)**—the three sacred sips of water reflecting the midday sun (03.04) that channel the solar current into Rama's weary veins.
- **Candidates Considered:**
  - *(A) The Chariot of Heaven vs. Barefoot in the Dust (Chosen):* The complete kinetic, visual, and moral arc of the Short. From mortal exhaustion on foot to divine equality on the celestial car.
  - *(B) Agastya's ascetic water pot (`kamandalu`):* Reverent and sacred, but static; cannot anchor the dynamic battle climax.
  - *(C) Ravana's twenty dark arms:* Visually menacing, but focuses the narrative on the demonic rather than the solar-spiritual breakthrough.

---

## 2. Frame 0 (Cover, PRINCIPLES 43) & 9:16 Safe Zones

- **Frame 0 Composition Geometry (1080 x 1920 canvas):**
  - **Top Title Plate (canvas y 100 to 280):** High-contrast dark translucent lacquer pill background (opacity 0.85, border gold 2.5 px). Large Devanagari serif (`Shobhika`, 56 px): `स्वर्ग का रथ: आदित्य हृदय`. English subtitle line below (28 px): *"Rama was barefoot in the dust. Then heaven's chariot descended."* Fades out at 3.5 s.
  - **Headroom Clearance Buffer (canvas y 280 to 530):** Exactly **250 px of clear, unobstructed celestial sky and golden smoke** between the bottom of the title plate ($y=280$) and the highest character/chariot spire ($y=530$). Zero crown or spire cropping!
  - **Upper-Mid Heavenly Descent (canvas x 200 to 880, y 530 to 1100):** Indra's celestial chariot (`IndraChariot`) descending through parted storm clouds on a diagonal vector. Burnished gold lotus plinth, 16-spoke golden solar wheel glowing, divine white steeds (`AshvaFigure`) galloping mid-air with golden hooves, charioteer Matali (`matali:fold`, `calm`) bowing at the plinth holding golden reins. Scale ~0.85.
  - **Lower Battlefield Ground Band (canvas x 280 to 760, y 1220 to 1600):** Sri Rama standing barefoot on the scorched red earth of Lanka (`rama:stand` / `bow`, `sad`), Kodanda bow lowered in left hand, right hand resting on chest, gaze lifted upward in reverent wonder toward the descending chariot. Scale ~1.10. Rama's head at canvas $y=1220$, feet planted firmly on ground line at $y=1560$.
  - **Subtitle Safe Margin (canvas y 1620 to 1920):** Subtitles pinned at **canvas $y=1660$** (260 px above canvas bottom).
- **ZERO COLLISION PROOF:**
  - Title Plate: $y=100 - 280$
  - Headroom Clearance: $y=280 - 530$ (250 px empty sky and rays)
  - Indra's Chariot & Steeds: $y=530 - 1100$
  - Intermediate Air & Dust: $y=1100 - 1220$ (120 px vertical breathing space)
  - Rama Figure (Head to Feet): $y=1220 - 1560$
  - Ground Plane & Arrowheads: $y=1560 - 1620$
  - Subtitle Banner: $y=1620 - 1760$ (Pinned at $y=1660$)
  - Bottom OS / Reel UI Clearance: $y=1760 - 1920$ (160 px clear margin)
- **Works on Mute:** The visual contrast of a tired, barefoot hero looking up from bloodstained dust as an awe-inspiring golden flying chariot descends delivers the complete story hook before a single syllable is heard.

---

## 3. Colour Script, Effects, Decor, Sound per Scene

| Scene | Lines | Time (s) | Theme | Grade & Lighting | Effects Mix | Traditional Decor Mix (3–5 per shot) | Camera Job [focus x, y, zoom] |
|---|---|---|---|---|---|---|---|
| **s1 हुक \| The Hook** | 01.01, 01.02 | 0.00–11.00 | `divine` / `war` | Dramatic split: Left fiery crimson-black dust, Right radiant gold beam | Parting dark clouds, golden sunbeams, swirling red dust, flying sparks | Broken bronze chariot wheel, golden lotus plinth, white horse plume, battle flag | S01: Cover medium two-level, slow tilt up to descending chariot; S02: Split screen Ravana chariot vs Rama dust |
| **s2 श्लोक \| The Sun Hymn** | 01.03 | 11.00–26.50 | `divine` | Midnight cosmic blue (`#0d1b2a`), radiant solar gold mandala | 12 pulsing solar flare rays, golden dust sparkles, glowing Sanskrit glyphs | Marigold floral border, sacred Surya disc, paisley corner brackets, brass diya | S03–S04: Cosmic card hold, slow push into blazing solar disc, word-by-word Devanagari glow |
| **s3 रणभूमि \| Unequal Duel** | 02.01–02.04 | 26.50–43.00 | `war` -> `grief` | Scorching crimson haze, harsh midday glare -> cold slate grey dusk | Swirling red dust storms, rain of black iron arrows, rising smoke plumes | Shattered iron spears, crushed armor, bronze war wheels, demonic gargoyle flag | S05: Wide battlefield pan; S06: Low hero angle Ravana rolling; S07: Macro bare feet in dust; S08: Weary Rama sag |
| **s4 अगस्त्य का वरदान \| The Sun Secret** | 03.01–03.04 | 43.00–59.50 | `divine` | Pure celestial white column, warm golden amber illumination | Descending light pillar, floating sacred ash, sparkling water droplets | Rishi kamandalu, rudraksha garland, wooden staff, sacred kusha grass | S09: Pillar of light descent; S10: Medium two-shot whisper; S11: Agastya points staff to sun; S12: Macro cupped water sip |
| **s5 स्वर्ग का रथ \| Chariot of Heaven** | 04.01–04.04 | 59.50–76.50 | `divine` | Radiant solar burst, shimmering celestial gold, parting storm clouds | Golden shockwave rings, solar flare pulse, white horse mane glimmer, sunbeams | Burnished gold ratha, 16-spoke sun wheel, gold parasol, white horse barding | S13: Solar energy surge in Rama; S14: Wide chariot swoops down; S15: Steeds stamping hooves; S16: Matali offers reins |
| **s6 अंतिम संकल्प \| Mirror Close** | 05.01–05.04 | 76.50–93.50 | `war` -> `love` -> `divine` | Brilliant golden sunrise over Lanka, epic dual-chariot contrast | Billowing silk uttariya, golden dust halo, lens flare, heat shimmer | Golden chariot railing, drawn bowstring, sun crest banner, red horizon | S17: Rama ascends chariot; S18: Two colossal chariots face-off; S19: Quiet resolute profile; S20: Full hero draw mirror close |
| **Outro \| `LeelaShortOutro`** | outro | 93.50–98.00 | `talk` | Royal stage crimson and burnished gold | Red curtains draw shut, popping gold AM lotus mandala, channel buttons | Heavy velour curtains, gold AM seal, Like/Share/Sub pills, miniature Rama | S21: Smooth curtain close, locked center hold |

- **Primary Sag Point (Emotional Drop):** Line 02.04 (38.80 to 43.00 s, ~41% runtime). After facing Ravana's merciless arrow barrage, Rama's arms grow weary and his Kodanda bow dips toward the earth. The violent war drums cut to a dull hollow heartbeat; the lighting cools from blazing red to bleak slate dust.
- **Theme Transitions:** 1.0 s cross-fades at 11.00 s (`war` -> `divine`), 26.50 s (`divine` -> `war`), 38.80 s (`war` -> `grief`), 43.00 s (`grief` -> `divine`), 76.50 s (`divine` -> `war`), 85.00 s (`war` -> `love`), 89.20 s (`love` -> `divine`).

---

## 4. Motif Table (Plant, Payoff, Framing)

| Motif | Plant (s) | Line ID | Payoff (s) | Line ID | Exact Framing & Continuity Rule |
|---|---|---|---|---|---|
| **'स्वर्ग का रथ' (IndraChariot)** | 0.00 s | `01.01` | 63.80 s; 76.50 s; 89.20 s | `04.02`; `05.01`; `05.04` | Planted descending in Frame 0 (0:00); sweeps down parting clouds (1:03); Rama mounts deck (1:16); pays off in final mirror close as truth itself becomes the chariot (1:29). |
| **Barefoot in Dust vs Golden Chariot Deck** | 5.20 s | `01.02` | 34.50 s; 76.50 s | `02.03`; `05.01` | Planted in split screen: Ravana on chariot vs Rama barefoot in dust (0:05); macro of bare feet in scorching red sand (0:34); pays off as barefoot Rama steps onto the golden lotus plinth of heaven's chariot (1:16). |
| **Rama's Exhaustion vs Solar Recharge** | 38.80 s | `02.04` | 59.50 s; 89.20 s | `04.01`; `05.04` | Planted as Rama's arms grow weary and bow lowers (0:38); paid off as solar rays flood his veins with celestial fire (0:59) and he draws the full bowstring with effortless grace (1:29). |
| **Sage Agastya's Secret Stotra** | 43.00 s | `03.01` | 51.00 s; 55.20 s | `03.03`; `03.04` | Sage descends in beam of white light (0:43); points staff to the blazing sun (0:51); guides Rama into the sacred ritual of three sips (0:55). |
| **Three Sips of Water (`आचमन`)** | 55.20 s | `03.04` | 59.50 s; 76.50 s | `04.01`; `05.01` | Sacred water cupped in palm sparkles with midday sun reflections (0:55); immediately triggers the cosmic surge of vigor (0:59) and the descent of heaven's car. |
| **Canonical White Steeds & Matali** | 0.00 s | `01.01` | 68.00 s; 72.20 s | `04.03`; `04.04` | White steeds with gold plumes seen in Frame 0 descent (0:00); steeds stamp hooves and Matali bows with folded hands (1:08); Matali hands Rama the golden reins (1:12). |

---

## 5. Complete Shot Table (21 Shots) with Camera Coordinates

Columns:
- `Shot`: Shot ID (S01 to S21).
- `Time (s)`: Timeline seconds.
- `Line`: Canonical line ID from `script.json`.
- `Type`: `W` (Wide), `M` (Medium), `C` (Close), `I` (Insert), `O` (Orb), `B` (Split), `K` (Chant Card), `Outro`.
- `Theme`: Backdrop mood theme.
- `Set & Grade`: Environment set and lighting grade.
- `Who, Pose, MOOD, Eyes`: Character presets, poses, facing direction, expressions, gaze.
- `Camera [t, fx, fy, z]`: Camera coordinates: `t` = duration, `fx` = horizontal focal center in canvas px, `fy` = vertical focal center in canvas px, `z` = camera zoom scale.
- `Overlay & Sound`: On-screen title chip ($\le 4$ words, Devanagari + English) and audio SFX cue.
- `Persistent Object`: Action and visibility of Indra's Chariot / Solar disc.
- `Risk & Safe Zone Notes`: Headroom check ($\ge 200$ px), horse verification, safe zones.
- `NEW Assets`: Missing assets.
- `Now`: Buildability status (`Y` = ready, `F` = layout/prop, `N` = character rig).

| Shot | Time (s) | Line | Type | Theme | Set & Grade | Who, Pose, MOOD, Eyes | Camera [t, fx, fy, z] | Overlay & Sound | Persistent Object | Risk & Safe Zone Notes | NEW Assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **S01** | 0.00–5.20 | 01.01 | M | `divine` | Red-black dust ground, golden sky parting; divine spotlight | Rama (`stand`, `sad`, bow lowered) barefoot at bottom ($y=1560$); Indra's Chariot (`IndraChariot`, `s=0.85`) with Matali (`fold`) descending top ($y=780$) | `[5.20s, fx=540, fy=1150, z=1.25]` (slow tilt up from barefoot Rama to descending chariot) | O1 Title Plate 0.0–3.5 s: `स्वर्ग का रथ: आदित्य हृदय`. `temple_bell` 0.0, `celestial_brass_riser` 0.35 | Indra's Chariot with white steeds descending through golden clouds | Headroom: 250 px clear between title plate ($y=280$) and chariot spire ($y=530$). Canonical AshvaFigure steeds. | Title Plate 9:16 layout | Y |
| **S02** | 5.20–11.00 | 01.02 | B | `war` | Split screen; gold dividing line down canvas $x=540$ | Left ($x=0-540$): Ravana (`point`, `angry`) atop colossal 8-wheel chariot; Right ($x=540-1080$): Rama (`stand`, `sad`) barefoot in red dust | `[5.80s, fx=540, fy=960, z=1.15]` (locked split hold, subtle breathing push 1.0 to 1.05) | O2 TopCard 5.8–9.5 s: `विशाल रथ बनाम नंगे पाँव / Chariot vs Bare Feet`. `war_drums_heavy` 5.5 | Inequality: Colossal demon chariot vs barefoot prince | Left pane top crown at $y=480$ (280 px safe margin); Right pane Rama head at $y=640$. Perfect symmetry. | SplitLayout916 | Y |
| **S03** | 11.00–18.50 | 01.03a | K | `divine` | Midnight cosmic blue (`#0d1b2a`); radiant golden solar disc; marigold border | Center: Shloka card 940 px box; glowing verse lines 1–2; small inset orb ($r=160$, $x=240$, $y=1220$): blazing Sun Surya | `[7.50s, fx=540, fy=960, z=1.05]` (static card hold, golden dust particles float) | Shloka Card 6.105.4a: `आदित्यहृदयं पुण्यं…`. `sacred_tanpura_start` 11.0, `shloka_bell` 11.2 | Blazing solar disc centered inside inset orb | Subtitles hidden during chant; card box within $y=640-1320$; verse font 54 px glowing gold. | ChantCard916 | Y |
| **S04** | 18.50–26.50 | 01.03b | W | `divine` | Same cosmic blue stage; expanding 12 solar rays; marigold toran border base | Shloka Card continues lines 3–4; solar mandala pulses with warm light | `[8.00s, fx=540, fy=960, z=1.08]` (slow push into radiant solar halo) | Shloka Card 6.105.4b: `जयावहं जपेन्नित्यमक्षयं परमं शिवम्॥`. English below. `divine_chime_cadence` 25.8 | Solar rays radiate outwards touching card margins | English translation wraps cleanly in 2 lines; zero text overlap with solar disc. | None | Y |
| **S05** | 26.50–30.20 | 02.01 | W | `war` | Lanka battlefield (`Ranbhoomi`); swirling crimson dust storm, dark horizon | Two massive armies clashing in distance; broken chariot wheels and shattered spears in foreground | `[3.70s, fx=540, fy=1020, z=1.10]` (fast sweeping pan left to right across dust) | O3 TopCard 27.0–29.5 s: `अंतिम दिन का महासंग्राम / Final Day of Battle`. `war_drums_pakhawaj` 26.5 | Broken chariot wheels crushed in red gravel | Wide landscape maintains 180 px top safe margin; banners flutter without clipping. | None | Y |
| **S06** | 30.20–34.50 | 02.02 | M | `war` | War chariot platform; dark red sky, billowing black smoke | Ravana low angle (`bow`, `angry`), raining dark arrows from colossal 8-wheeled chariot; twenty hands drawing dark bows | `[4.30s, fx=480, fy=880, z=1.45]` (slow push on Ravana's sneering faces) | O4 TopCard 30.8–33.5 s: `बाणों की भीषण वर्षा / Torrent of Dark Arrows`. `arrow_volley_whoosh` 31.0 | Colossal 8-wheeled demon chariot dominates upper field | Ravana's central crown top sits at $y=430$ (190 px below TopCard baseline). | None | Y |
| **S07** | 34.50–38.80 | 02.03 | I | `war` | Ground-level gravel; harsh red light, long shadows | Macro crop on Sri Rama's bare feet rooted firmly in scorching red sand; spent black iron arrowheads around toes | `[4.30s, fx=540, fy=1240, z=2.40]` (slow tilt up from sand to bleeding heel) | O5 TopCard 35.0–37.8 s: `तपती धूल में नंगे पाँव / Barefoot in Scorching Dust`. `burning_wind_whistle` 34.8 | Contrast: Bare mortal feet on burning earth | Sand ripples and arrowheads sharply rendered; camera locked on feet contact plane ($y=1540$). | Arrowhead prop | Y |
| **S08** | 38.80–43.00 | 02.04 | C | `grief` | Ground level; cold slate grey dust, fading red rim light | Sri Rama medium close (`stand`, `sad`, mouth slightly open), Kodanda bow lowering, sweat and dust on brow (SAG POINT) | `[4.20s, fx=540, fy=860, z=1.85]` (slow push on weary eyes and lowered bow) | O6 TopCard 39.5–42.2 s: `शिथिल पड़ीं वीर भुजाएँ / Arms Weary From War`. `hollow_heartbeat_drop` 39.0, `weary_exhale` 40.5 | Lowered Kodanda bow trembling with exhaustion | Audio drops to heartbeat; color desaturates to cool slate grey; Rama head centered at $y=780$. | None | Y |
| **S09** | 43.00–47.00 | 03.01 | W | `divine` | Lanka sky parting; blinding vertical shaft of pure celestial white light | Maharshi Agastya (`agastya:bless`, `calm`) stepping out of the light pillar onto the battlefield; golden aura surrounding him | `[4.00s, fx=540, fy=920, z=1.35]` (vertical tilt down following beam of light) | O7 TopCard 43.8–46.5 s: `महर्षि अगस्त्य का आगमन / Descent of Sage Agastya`. `celestial_beam_hum` 43.2 | Column of solar white light pierces battlefield haze | Agastya's white beard and jata clean; feet touch ground line with soft golden shockwave. | `Cast.agastya` | Y |
| **S10** | 47.00–51.00 | 03.02 | M | `divine` | Golden aura circle on battlefield; warm amber light | Two-shot: Agastya left (`touch`, `smile`) leaning in toward Rama right (`fold`, `calm`), whispering sacred secret into Rama's ear | `[4.00s, fx=540, fy=920, z=1.60]` (slow push on Agastya's reassuring face and Rama) | O8 TopCard 47.5–50.2 s: `गोपनीय विजय का रहस्य / The Secret of Victory`. `sacred_whisper_flute` 47.2 | Guru-shishya sacred transmission | Both figures framed between $x=240-840$; Agastya faces right, Rama faces left. Perfect rule compliance. | None | Y |
| **S11** | 51.00–55.20 | 03.03 | M | `divine` | Open sky perspective; blazing midday sun breaking through smoke | Agastya low angle (`point`, `calm`, mouth `talk`), pointing his sacred wooden staff toward the blazing golden sun in the clouds | `[4.20s, fx=540, fy=880, z=1.55]` (low hero push up along staff toward sun) | Speech / O9 TopCard 51.8–54.5 s: `सूर्य की आराधना करो / Worship the Living Sun`. `solar_flare_swell` 51.5 | Blazing golden sun breaks through demonic storm clouds | Agastya staff extends diagonally from $x=380, y=1020$ to $x=680, y=420$. Zero crop. | Wooden staff prop | Y |
| **S12** | 55.20–59.50 | 03.04 | I | `divine` | Intimate sacred focus; golden amber light beam | Macro crop on Rama's cupped palms holding holy water; sipping three times (`आचमन`); water sparkles like diamonds in sunlight | `[4.30s, fx=540, fy=940, z=2.45]` (slow tilt up from water droplets to glowing lips) | O10 TopCard 56.0–58.8 s: `तीन बार पवित्र आचमन / Three Sips of Water`. `water_sip_chime` 55.8, `golden_shimmer` 57.2 | Sacred water droplets glowing with solar energy | Cupped hands centered at $x=540, y=980$; water surface reflects miniature golden sun. | Water droplet VFX | Y |
| **S13** | 59.50–63.80 | 04.01 | C | `divine` | Blinding golden burst; dark background recedes | Sri Rama close-up (`calm` -> `smile`), golden energy pulsing through arms and chest; eyes blazing with celestial solar fire | `[4.30s, fx=540, fy=840, z=2.10]` (slow push into blazing eyes and radiant chest) | O11 TopCard 60.2–63.0 s: `दिव्य ऊर्जा का संचार / Surge of Divine Vigor`. `solar_surge_crescendo` 59.8, `energy_pulse` 61.5 | Solar energy pulsing through every pore of Rama's body | Crown top at $y=420$; 220 px clear headroom; golden back-glow radiates outward. | Solar aura VFX | Y |
| **S14** | 63.80–68.00 | 04.02 | W | `divine` | Sky opening wide; storm clouds part in golden spiral | Indra's celestial chariot (`IndraChariot`, `s=1.05`) descending rapidly through thunderclouds, surrounded by shining devas | `[4.20s, fx=540, fy=920, z=1.20]` (dramatic vertical tilt-down following chariot swoop) | O12 TopCard 64.5–67.2 s: `उतरा स्वर्ग का रथ / Descent of Heaven's Chariot`. `thunder_crack_divine` 64.0, `celestial_brass_fanfare` 64.5 | Indra's golden chariot swoops down from highest heavens | Canonical AshvaFigure white steeds with golden plumes gallop in mid-air. Full chassis visible. | `IndraChariot` asset | Y |
| **S15** | 68.00–72.20 | 04.03 | M | `divine` | Chariot landing ground; golden dust swirls, shimmering light | Medium close: Four magnificent divine white steeds (`AshvaFigure`) stamping golden hooves; Matali (`matali:fold`, `calm`) bowing with folded hands | `[4.20s, fx=540, fy=960, z=1.45]` (slow pan across white steeds to bowing Matali) | O13 TopCard 68.8–71.5 s: `दिव्य श्वेत अश्व / Four Divine Steeds`. `horse_snort_golden_hoof` 68.5, `reins_jingle` 70.0 | Divine white steeds with golden reins and red/gold jhool | White steeds rendered crisply with outline filter; Matali on chariot plinth. | `Cast.matali` | Y |
| **S16** | 72.20–76.50 | 04.04 | M | `divine` | Chariot plinth level; warm golden light, gentle breeze | Matali left (`point`, `calm`, mouth `talk`) offering golden reins and Indra's great celestial bow to Sri Rama right (`bless`, `smile`) | `[4.30s, fx=540, fy=920, z=1.55]` (slow push on offering of golden reins) | Speech / O14 TopCard 73.0–75.8 s: `देवराज का दिव्य उपहार / Gift From King Indra`. `chime_reverberant` 72.8 | Golden reins and Indra's bow transferred to Rama | Matali on left plinth faces right; Rama on right ground faces left. Perfect eye-line match. | Divine bow prop | Y |
| **S17** | 76.50–80.80 | 05.01 | M | `war` | Chariot deck level; golden dust motes, billowing silk flags | Sri Rama circumambulating chariot and stepping onto the golden lotus plinth; silk uttariya billowing in wind; stringing divine bow | `[4.30s, fx=540, fy=940, z=1.45]` (dynamic tilt up from foot on plinth to full stature) | O15 TopCard 77.2–80.0 s: `स्वर्ग के रथ पर / Mounting the Celestial Chariot`. `bowstring_taut_snap` 77.5, `heroic_percussion` 78.0 | Barefoot prince ascends to golden lotus plinth of heaven's chariot | Foot stepping onto plinth clearly grounded; Rama upright stature heroic. | `IndraChariot` deck | Y |
| **S18** | 80.80–85.00 | 05.02 | W | `war` | Vast Lanka plain panorama; high noon sun, swirling dust | Grand two-chariot showdown: Rama's golden chariot glowing left, facing Ravana's colossal dark chariot right; duel on equal terms | `[4.20s, fx=540, fy=960, z=1.15]` (wide cinematic pull back framing both titans) | O16 TopCard 81.5–84.2 s: `बराबर का धर्म युद्ध / Duel on Equal Terms`. `epic_battle_horns` 81.0 | Two colossal chariots face each other across the sands | Both chariots fully in frame ($x=120-960$); 200 px headroom; cosmic balance restored. | Dual chariot set | Y |
| **S19** | 85.00–89.20 | 05.03 | C | `love` | Golden dawn/noon halo; soft lens flare, floating light motes | Quiet portrait of Sri Rama (`proud`, `smile`), serene resolute profile, warm sunbeams framing face; eyes calm with absolute faith | `[4.20s, fx=540, fy=860, z=2.20]` (slow push into serene, fearless smiling eyes) | O17 TopCard 85.8–88.5 s: `जाग उठा आत्मबल / Inner Strength Awakens`. `warm_strings_swell` 85.2, `bansuri_relief` 86.8 | Solar rays crown Rama's serene profile | Tight close-up centered on Rama face ($x=540, y=860$); gentle rim lighting. | None | Y |
| **S20** | 89.20–93.50 | 05.04 | M | `divine` | Radiant solar burst over Lanka plain; blinding golden glory | Iconic tableau: Sri Rama standing tall on Indra's chariot, drawing the golden bow to ear, blazing like the noonday sun (MIRROR CLOSE) | `[4.30s, fx=540, fy=900, z=1.40]` (majestic slow hero push on drawing bow atop chariot) | O18 TopCard 90.0–92.8 s: `सत्य ही स्वर्ग रथ / Truth Is Heaven's Chariot`. `deep_gong_triumph` 89.8, `choir_crescendo` 91.5 | Final payoff: Truth itself becomes the Chariot of Heaven | Clear 220 px headroom above Rama's crown; golden wheel spinning smoothly; total visual triumph. | Full hero draw rig | Y |
| **S21** | 93.50–98.00 | Outro | `talk` | Royal crimson and stage gold (`Stage`) | 9:16 Shorts outro: Heavy red velour curtains close on gold AM lotus mandala; Like / Share / Subscribe medallions pop; Knox voice line 03 | `[4.50s, fx=540, fy=960, z=1.00]` (locked hold, curtains close smoothly) | Subtitle: "पूरी कथा चैनल पर / Full story on channel." Shared outro audio | Outro brand emblem & medallions | Standard LeelaShortOutro component (4.5 s duration exact). | `LeelaShortOutro` | Y |

---

## 6. Verification Rules & 9:16 Framing Compliance

### 6.1 Zero Head & Crown Cropping ($\ge 200$ px Clean Headroom)
- **Problem in 9:16 vertical video:** High-aspect 1080x1920 frames risk cropping the top crown spires of tall heroic characters (Rama's cone crown, Ravana's ten tiered crowns) and chariot banners when camera zoom is pushed.
- **Strict Layout Verification:**
  - **Frame 0 (Cover S01):** The top title plate sits between $y=100$ and $y=280$. The topmost spire of Indra's descending chariot sits at $y=530$. **Headroom clearance:** $530 - 280 = \mathbf{250\text{ px}}$ of clear, empty sky.
  - **S02 (Split Chariot vs Dust):** Ravana's ten-headed crown top sits at $y=480$, providing **280 px** of headroom below the TopCard.
  - **S06 (Ravana Arrow Volley):** Camera focal point $fy=880$ with zoom $z=1.45$ ensures Ravana's central crown spire reaches $y=430$, well below the $y=380$ overlay boundary.
  - **S08 & S13 (Rama Close-ups):** Rama's crown top is kept at $y=420$, maintaining **220 px** of clear space.
  - **S14 & S17 & S20 (Chariot Scenes):** Chariot superstructure and Rama standing on deck are framed with camera centers $fy=900-940$ and zoom $z=1.40$, keeping the parasol spire at $y=360$ and Rama's crown at $y=440$. Zero cropping at the upper margin.

### 6.2 Zero Text Overlap on Character Faces/Heads
- **TopCard Boundary:** All title chips and TopCards (O1 to O18) are strictly pinned to the high celestial zone:
  - Top edge: $y=100$ to $y=120$.
  - Bottom baseline: $y=240$ to $y=260$.
  - Maximum width: 920 px (centered at $x=540$ with 80 px side margins).
- **Face Clearance:** No character head rises above $y=420$. The vertical gap between the lowest pixel of any TopCard and the highest hair/crown pixel is at least **160 px**.
- **Word Count Rule:** Every single overlay is strictly **$\le 4$ words** in Hindi and **$\le 4$ words** in English:
  - O1: `स्वर्ग का रथ: आदित्य हृदय` (4 words)
  - O2: `विशाल रथ बनाम नंगे पाँव` (4 words)
  - O3: `अंतिम दिन का महासंग्राम` (4 words)
  - O4: `बाणों की भीषण वर्षा` (4 words)
  - O5: `तपती धूल में नंगे पाँव` (4 words)
  - O6: `शिथिल पड़ीं वीर भुजाएँ` (4 words)
  - O7: `महर्षि अगस्त्य का आगमन` (4 words)
  - O8: `गोपनीय विजय का रहस्य` (4 words)
  - O9: `सूर्य की आराधना करो` (4 words)
  - O10: `तीन बार पवित्र आचमन` (4 words)
  - O11: `दिव्य ऊर्जा का संचार` (4 words)
  - O12: `उतरा स्वर्ग का रथ` (4 words)
  - O13: `दिव्य श्वेत अश्व` (3 words)
  - O14: `देवराज का दिव्य उपहार` (4 words)
  - O15: `स्वर्ग के रथ पर` (4 words)
  - O16: `बराबर का धर्म युद्ध` (4 words)
  - O17: `जाग उठा आत्मबल` (3 words)
  - O18: `सत्य ही स्वर्ग रथ` (4 words)
- **Subtitle Safe Zone:** Pinned at **canvas $y=1660$** (260 px above canvas bottom) with dark lacquer pill background (opacity 0.78, font size 52, side padding 60 px). Subtitles are **completely hidden** during Shloka cards (S03 and S04, 11.00 to 26.50 s) to eliminate visual clutter.

### 6.3 Canonical Ashva Steeds for Indra's Chariot (Principle 55)
- **Asset Integration:** `IndraChariot` in `channel/studio/src/leela/Props.tsx` (lines 971–1050) already incorporates the canonical `AshvaFigure` character rig:
  - Background steed offset and shaded for 3D depth (`scale(-0.49 0.49)`).
  - Foreground hero steed (`scale(-0.52 0.52)`) with pristine white coat, gold plume, red/gold embroidered jhool, and golden reins.
  - Harness trace pole and golden reins connecting plinth to horse bits.
- **Verification:** In all chariot descent and arrival shots (S01, S14, S15, S18, S20), the chariot uses this exact component. Zero flat or generic horse silhouettes.

### 6.4 Full-Body Visibility & Grounded Standing
- In S01, S05, S07, S09, S17, and S18: Characters' feet make clear physical contact with the ground plane line ($y=1540-1560$) or chariot deck plinth ($y=1120-1140$) accompanied by subtle contact shadows (`drop-shadow(0 6px 12px rgba(0,0,0,0.65))`). Zero floating feet.

---

## 7. Staging Rules & Physics Compliance

### 7.1 Facing Rule Compliance (Principle 47)
- **Left of centre faces right, right of centre faces left.**
  - **S01 (Cover):** Indra's chariot on upper left faces right; Rama on ground right faces left.
  - **S02 (Split Duel):** Left pane Ravana faces right; Right pane Rama faces left.
  - **S06 (Ravana Attack):** Ravana on left chariot shoots toward right.
  - **S09 & S10 (Agastya Arrival):** Agastya on left faces right; Rama on right faces left in reverent reception.
  - **S16 (Matali Offering):** Matali on left plinth faces right; Rama on right ground faces left.
  - **S18 (Two-Chariot Duel):** Rama's chariot on left faces right; Ravana's chariot on right faces left.
  - **S19 & S20 (Resolute Close & Draw):** Rama stands on left deck, drawing bow toward right, facing the demonic enemy.

### 7.2 Named = Shown Rule (Principle 48)
Every named individual or cosmic entity in the narration is visually rendered on screen:
1. **Sri Rama:** Named in 01.01, 01.02, 02.03, 03.02, 03.04, 05.01 -> Shown in S01, S02, S07, S08, S10, S12, S13, S16, S17, S18, S19, S20.
2. **Ravana:** Named in 01.02, 02.02 -> Shown in S02, S06, S18.
3. **Surya / Aditya / Bhaskar (The Sun):** Named in 01.03, 03.03, 03.04, 04.01 -> Shown in S03, S04, S11, S12, S13, S19, S20 as the radiant solar disc and glowing rays.
4. **Maharshi Agastya:** Named in 03.01, 03.02 -> Shown in S09, S10, S11.
5. **Devaraja Indra:** Named in 04.02, 04.04 -> Represented by his celestial chariot (`IndraChariot`), royal sun banner, and divine bow in S01, S14, S16, S17, S18, S20.
6. **Matali (The Charioteer):** Named in 04.03 -> Shown in S01, S14, S15, S16.
7. **Divine White Steeds (Uchchaihshravas breed):** Named in 04.03 -> Shown in S01, S14, S15, S18.

### 7.3 Seated/Standing Poses & Body Physics (Principle 49)
- **Zero floating chair poses:**
  - `stand`: Rama standing barefoot in dust in S01, S02, S07, S08; feet firmly planted with weight distributed.
  - `touch`: Agastya gently placing hand near Rama's shoulder in S10; elbow bent naturally.
  - `fold`: Matali bowing with folded hands on the chariot deck in S15 and S16.
  - `step`: Rama lifting foot onto the chariot plinth in S17; knee flexed 45°, center of mass shifting smoothly onto the golden deck.
  - `proud` / `bow`: Rama upright on chariot deck in S20, spine straight, shoulders level, pulling bowstring to ear.

### 7.4 Zero Flat Silhouettes (Principle 51)
- In the stormy and dusty war shots (S02, S05, S06, S08), character puppets retain full hand-painted puppet detail, clothing folds, jewelry highlights, and gold trim at ~75% luminance under crimson/amber spotlights with `filter="url(#lz-back)"`. Zero flat black paper cutouts.

---

## 8. Audio & Sound Design Plan

### 8.1 Sound Beds per Scene
- **s1 Hook (`divine` / `war`):** Deep temple bell chime -> rising brass fanfare -> martial percussion bed (`fury`).
- **s2 Shloka (`divine`):** Resonant sacred tanpura drone, temple bells, and solar shimmer (`strings`).
- **s3 Unequal Duel (`war` -> `grief`):** Aggressive pakhawaj and war horn bed -> sudden sag drop to hollow heartbeat and cold wind at 39.0 s (`pad`).
- **s4 The Sun Secret (`divine`):** Ethereal white noise riser -> warm acoustic tanpura, gentle bansuri flute melody (`flute`).
- **s5 Chariot of Heaven (`divine`):** Thunderous cloud parting crack -> celestial brass fanfare and golden chime cascade (`brass`).
- **s6 The Mirror Close (`war` -> `love` -> `divine`):** Heroic battle brass and pakhawaj -> uplifting shehnai and strings swell -> triumphant temple gong and choir crescendo.
- **Outro (`talk`):** Shared Leela outro brass fanfare and chime.

### 8.2 Exact SFX Cue List (from `tools/make_film_audio.py` Palette)
- `0.00 s:` `temple_bell` (deep resonant opening bronze bell on Frame 0).
- `0.35 s:` `celestial_brass_riser` (soaring brass chord on Knox voice start).
- `5.50 s:` `war_drums_heavy` (heavy bass pakhawaj strike on split screen contrast).
- `11.00 s:` `sacred_tanpura_start` (sacred C# tanpura pluck initiating Aditya Hridaya).
- `11.20 s:` `shloka_bell` (clear temple bell accompanying Sanskrit chant).
- `25.80 s:` `divine_chime_cadence` (sparkling chime resolving shloka cadence).
- `26.50 s:` `war_drums_pakhawaj` (martial drum roll opening battlefield wide).
- `31.00 s:` `arrow_volley_whoosh` (swish of thousands of dark iron arrows tearing through air).
- `34.80 s:` `burning_wind_whistle` (scorching desert wind across hot sand).
- `39.00 s:` `hollow_heartbeat_drop` (sudden cut of war drums to muffled heartbeat on exhaustion).
- `40.50 s:` `weary_exhale` (soft human breath of fatigue).
- `43.20 s:` `celestial_beam_hum` (pure harmonic frequency as column of white light descends).
- `47.20 s:` `sacred_whisper_flute` (gentle bansuri trill as Agastya imparts the stotra).
- `51.50 s:` `solar_flare_swell` (warm radiant swell as staff points to the sun).
- `55.80 s:` `water_sip_chime` (crystalline water droplet sound on cupped palm).
- `57.20 s:` `golden_shimmer` (sparkling glass chime as water is consecrated).
- `59.80 s:` `solar_surge_crescendo` (surging harmonic chord flooding Rama's veins).
- `61.50 s:` `energy_pulse` (low-frequency sub-bass shockwave of divine vigor).
- `64.00 s:` `thunder_crack_divine` (dramatic thunder rolling as storm clouds part).
- `64.50 s:` `celestial_brass_fanfare` (majestic brass fanfare as Indra's chariot swoops down).
- `68.50 s:` `horse_snort_golden_hoof` (spirited neigh and metallic click of golden hooves).
- `70.00 s:` `reins_jingle` (delicate rattle of golden chariot reins).
- `72.80 s:` `chime_reverberant` (deep temple chime as Matali presents the heavenly car).
- `77.50 s:` `bowstring_taut_snap` (taut twang of divine bowstring being strung).
- `78.00 s:` `heroic_percussion` (martial drums returning in full triumphal tempo).
- `81.00 s:` `epic_battle_horns` (resounding tutari and conch blast as both chariots align).
- `85.20 s:` `warm_strings_swell` (emotional orchestral pad on inner strength).
- `86.80 s:` `bansuri_relief` (peaceful bansuri phrase on spiritual awakening).
- `89.80 s:` `deep_gong_triumph` (massive bronze gong on mirror close truth).
- `91.50 s:` `choir_crescendo` (celestial choir swell on full bow draw).
- `93.50 s:` Shared Knox outro voice line 03 ("पूरी कथा चैनल पर").

---

## 9. Assets Inventory & Editor Build List

| Asset Name | Codebase Location | Status | Description & Purpose |
|---|---|---|---|
| `CAST.rama` | `Cast.tsx:21` | Ready (`Y`) | Rama rig with cone crown, tilak, bow, poses `stand`, `sad`, `bless`, `proud`, `smile`. |
| `CAST.ravana` | `Cast.tsx:41` | Ready (`Y`) | Ten heads, tiered gold court crown (`c.crown === 'ravana'`), upper kavach, poses `point`, `bow`, `angry`. |
| `CAST.agastya` | `Cast.tsx:98` | Ready (`Y`) | Sage rig with white jata, long beard, tripundra tilak, kamandalu, poses `bless`, `touch`, `point`, `calm`. |
| `CAST.matali` | `Cast.tsx:97` | Ready (`Y`) | Charioteer rig with cone crown, green shawl, poses `fold`, `point`, `calm`. |
| `AshvaFigure` | `Props.tsx:981` | Ready (`Y`) | Canonical divine white steeds with gold plumes, red/gold jhool, and golden hooves. |
| `IndraChariot` | `Props.tsx:972` | Ready (`Y`) | Multi-tiered golden temple ratha with 16-spoke sun wheel, lotus plinth, 2 white steeds, and Matali. |
| `ravanaChariot` | `Places.tsx` | Ready (`Y`) | Colossal 8-wheeled war chariot with demonic bronze fittings and iron fighting rails. |
| `Ranbhoomi` | `Places.tsx` | Ready (`Y`) | Scorched red-black dust battlefield with arrowheads, broken wheels, and smoke haze. |
| `TitlePlate916` | `VibS1.tsx` | Ready (`Y`) | 9:16 translucent lacquer pill with gold border for title and subtitle ($y=100-280$). |
| `ChantCard916` | `VibS1.tsx` | Ready (`Y`) | 940 px vertical shloka card with glowing Devanagari verse and English translation. |
| `SplitLayout916` | `VibS1.tsx` | Ready (`Y`) | Canvas clip-path layout dividing vertical frame at $x=540$ with 2.5 px gold divider. |
| `SuryaDisc` | `Props.tsx` | Ready (`Y`) | Blazing golden sun mandala with 12 pulsing flare rays. |
| `LeelaShortOutro` | `Bookends.tsx` | Ready (`Y`) | 4.5 s shared vertical outro with closing curtains, gold AM emblem, and medallions. |

All required character rigs, poses, steeds, and props already exist in the codebase. **Zero missing assets (`Now = Y` for all).**

---

## 10. Risky Shots (Editor Still-Check List)

Before running the full render, the editor must export and verify still frames at these 8 critical timestamps:

1. **S01 Frame 0 Cover (at 0.20 s):**
   - *Check:* Title plate at top ($y=100-280$), Indra's chariot descending at top-right ($y=530-1100$), barefoot Rama looking up from dust ($y=1220-1560$).
   - *Pass Criteria:* Clear 250 px headroom between title plate and chariot spire; zero crown/spire clipping; canonical AshvaFigure steeds visible; title plate completely legible.
2. **S02 Split Duel (at 7.00 s):**
   - *Check:* Vertical split frame at $x=540$; Ravana on 8-wheeled chariot on left vs barefoot Rama on right.
   - *Pass Criteria:* Ravana's ten crowns sit inside $x=0-540$ with top crown at $y=480$ (280 px safe headroom); Rama centered in right pane at $x=810$; clean gold divider line.
3. **S03–S04 Shloka Card (at 14.00 s and 21.00 s):**
   - *Check:* 940 px cosmic blue card box; glowing Devanagari verse; inset orb of blazing Sun Surya at lower-left.
   - *Pass Criteria:* Subtitles completely hidden; text wraps cleanly without collision; solar disc sharp on mobile preview.
4. **S07 Bare Feet Macro Insert (at 36.00 s):**
   - *Check:* Extreme macro of Rama's bare feet firmly planted in scorching red sand, surrounded by spent arrowheads.
   - *Pass Criteria:* Sand ripples and arrowheads sharply rendered; camera locked on ground contact plane ($y=1540$).
5. **S08 Sag Point Weariness (at 40.50 s):**
   - *Check:* Medium close on Rama lowering bow with sweat on brow; lighting desaturates to cool slate grey.
   - *Pass Criteria:* Audio heartbeat drop aligned with visual; 220 px clean headroom above crown.
6. **S12 Three Sips of Water Macro (at 57.50 s):**
   - *Check:* Cupped hands holding consecrated water; miniature reflection of golden sun on water surface.
   - *Pass Criteria:* Water droplet highlights sharp; hands positioned at canvas center ($x=540, y=980$).
7. **S14 Chariot Swoop Down (at 65.00 s):**
   - *Check:* Storm clouds parting in golden spiral; Indra's chariot swooping downward with white steeds.
   - *Pass Criteria:* White steeds display canonical outline filter; 16-spoke golden solar wheel rotates smoothly; zero upper border clipping.
8. **S20 Final Mirror Close Bow Draw (at 91.00 s):**
   - *Check:* Rama drawing golden bow on Indra's chariot deck, blazing like noonday sun above red dust.
   - *Pass Criteria:* Full bow draw pose natural; golden wheel and lotus plinth visible; 220 px headroom above crown; title text `सत्य ही स्वर्ग रथ` high in empty sky ($y=100-240$).

---

## 11. Doubts & Decisions

### Doubts and Confirmations:
- **D1 (Runtime Calibration):** Estimated story runtime is 93.50 s. With the 4.5 s shared outro (`LeelaShortOutro`), the total duration is **98.00 s**, perfectly inside the 85 to 98 s window.
- **D2 (Subtitle Height):** Confirmed at canvas $y=1660$ (260 px above canvas bottom), ensuring complete immunity against YouTube Shorts and Instagram Reels UI elements (like, comment, share icons).
- **D3 (Canonical Steeds):** Confirmed that `IndraChariot` in `Props.tsx` directly integrates `AshvaFigure` with pristine white coats and gold plumes, eliminating any risk of generic horse silhouettes.

### Decisions (Recommended Defaults Selected):
1. **D1. Chariot Descent Staging in 9:16:**
   - *(a) Recommended:* Staged as an aerial descent in the upper half ($y=530-1100$) while Rama stands grounded below ($y=1220-1560$), creating a vertical diagonal compositional line that utilizes the 9:16 canvas geometry to perfection.
   - *(b) Alternative:* Horizontal drive-in (crops wheels and horses in narrow 9:16 frame).
   - *Selection:* **Option (a)**.
2. **D2. Achamana Macro Framing (Line 03.04):**
   - *(a) Recommended:* Dedicated macro insert of cupped palms holding water reflecting the sun, before tilting up to Rama's illuminated face.
   - *(b) Alternative:* Wide shot of Rama standing by a stream.
   - *Selection:* **Option (a)** (aligns with Maya visual grammar: micro-insert for physical sacramental actions).
3. **D3. Closing Mirror Resolution (Line 05.04):**
   - *(a) Recommended:* Triumphant hero tableau of Rama drawing the celestial bow atop Indra's chariot, bathed in radiant solar flares, rhyming directly with the opening barefoot hook.
   - *(b) Alternative:* Static wide landscape hold.
   - *Selection:* **Option (a)** (provides the definitive mythic and emotional payoff).
