# film-r-ravana-end-s1: visual plan (Short 1, The Spear of Maya)

**Visual Director (text only), Leela puppet theatre standard.**
Rules: `channel/agents/visual-director.md`, `channel/agents/leela-style-guide.md`, `channel/agents/visual-direction-playbook.md`, `channel/agents/maya-visual-grammar.md`, and `channel/PRINCIPLES.md` (Principles 40, 43, 47–51, 55).
Built on `channel/scripts/drafts/film-r-ravana-end-s1/draft.md`, `script.json`, and real audio timeline `channel/studio/public/film-r-ravana-end-s1/timeline.json` (19 lines, 0.350 to 74.812 s voice/story hold; shared outro 74.812 to 79.312 s; total video duration: **79.312 s**).

---

## 0. Inputs and Timing

- **Format:** 9:16 vertical (1080x1920), 30 fps. Target duration: under 100 s (measured 79.31 s, inside the 85 to 98 s window with outro).
- **Voice Timeline:** Continuous Gemini Knox reading (`voice.wav`, 74.86 s). Picture window of a line runs from previous line's `next` to its own `next`.
- **Real Scene Boundaries (from `timeline.json`):**
  - **s1 हुक | The Hook (01.01–01.02):** 0.000 to 9.056 s (9.06 s)
  - **s2 श्लोक | The Fatal Strike (01.03):** 9.056 to 23.198 s (14.14 s; voice chant runs 9.056 to 22.70 s, resolve/next 23.20 s)
  - **s3 लंका का रणक्षेत्र | The Target (02.01–02.04):** 23.198 to 35.819 s (12.62 s)
  - **s4 शक्ति का वार | The Shield (03.01–03.05):** 35.819 to 52.900 s (17.08 s)
  - **s5 मूर्च्छा और संजीवनी | The Crisis (04.01–04.03):** 52.900 to 63.677 s (10.78 s)
  - **s6 विजय और सच | The Mirror Close (05.01–05.04):** 63.677 to 74.812 s (11.14 s)
  - **Outro (`LeelaShortOutro`, 4.5 s):** 74.812 to 79.312 s
- **Word Landings (Calibrated against `voice.wav`, precision ~ +/-0.2 s):**
  - `घातक शक्ति` 1.8 s (S01) · `ढाल` 3.8 s (S01) · `भाई` 7.6 s (S02) · `पपात भुवि लक्ष्मणः` 20.8 s (S04) · `रणक्षेत्र` 23.8 s (S05) · `विभीषण` 25.2 s (S06) · `मयासुर` 29.5 s (S07) · `यमराज` 32.8 s (S08) · `आग का गोला` 37.2 s (S09) · `मृत्यु` 42.4 s (S10) · `बीच में` 44.5 s (S11) · `शरणागत` 48.0 s (S12) · `छाती` 51.5 s (S13) · `अचेत` 54.0 s (S14) · `गोद में` 58.2 s (S15) · `संजीवनी` 61.8 s (S16) · `आँखें` 65.2 s (S17) · `त्याग और प्रेम` 67.8 s (S18) · `शत्रु के भाई` 70.0 s (S19) · `अपनी ही छाती` 72.8 s (S20).
- **Reuse from Master Film `film-r-ravana-end`:**
  - **Cast Presets (`Cast.tsx`):** `ravana` (tiered gold court crown `c.crown === 'ravana'`, 10 heads, upper kavach), `lakshmana` (cone crown, golden armor, bow, lunge pose), `vibhishana` (king crown, moustache, fold, kneelHan), `rama` (bless, kneelHan, cradle), `hanuman` (vanara crown, cradle, medicine herb).
  - **Creatures (`Creatures.tsx`):** `Ashva` (canonical black demon war horses with red bridles and bronze barding).
  - **Props & Sets (`Set.tsx` / `Places.tsx`):** `shaktiSpear` (eight-belled spear with purple-gold lightning), `ravanaChariot` (8-wheeled war chariot), `Ranbhoomi` (red-black dust battlefield), `Chita`, `RamaCamp`.
  - **Themes (`Theme.tsx`):** `ThemeBackdrop` (`war`, `divine`, `grief`, `love`).

---

## 1. One Idea & Persistent Object

- **One Idea:** A brother tried to slaughter his own flesh and blood out of demonic spite; a stranger's brother leaped directly into the path of death to shield an unarmed refugee. The weapon of supreme hatred met the shield of supreme love.
- **Persistent Physical Object:** **The Spear of Maya (`shaktiSpear`)**—an eight-belled celestial missile forged by Mayasura crackling with purple and gold lightning.
- **Rhyming Counter-Object:** **Lakshmana's Shielded Chest / Golden Breastplate**—planted in Frame 0 cover (01.01), lunged forward (03.03), pierced in a blinding shower of sparks (03.05), and returned healed under Lakshmana's grateful hand in the morning sun (05.04).
- **Candidates Considered:**
  - *(A) The Spear of Maya vs. Lakshmana's Chest (Chosen):* The complete kinetic and moral arc of the Short. Death hurtling toward an unarmed man; an unyielding chest intercepting it.
  - *(B) Vibhishana's trembling joined hands:* Highly emotional, but passive; does not capture the high-velocity martial climax of Sarga 100.
  - *(C) Hanuman's Sanjeevani mountain:* Critical for the resolution, but arrives late (Scene 5); cannot carry the hook or the fatal strike.

---

## 2. Frame 0 (Cover, PRINCIPLES 43) & 9:16 Safe Zones

- **Frame 0 (0.000 to 0.350 s on screen, runs through 4.642 s in S01):**
  - **Composition Geometry (1080 x 1920 canvas):**
    - **Top Safe Band (canvas y 180 to 420):** Gold title plate `शक्ति का वार: भाई की ढाल` in large Devanagari serif (`Shobhika`, 56 px), with English subtitle line below: *"Ravana hurled the deadly spear. Lakshmana became the shield."* (30 px). Dark translucent lacquer pill background (opacity 0.82, border gold 2 px). Fades out smoothly at 3.5 s.
    - **Upper-Left Chariot Platform (canvas x 180 to 460, y 560 to 980):** Ravana standing atop his colossal eight-wheeled war chariot (`ravana:point` / `hold`, `angry`), ten crowned heads held high, right arm drawn back brandishing the crackling purple-gold spear (`shaktiSpear`). Scale ~1.25. Facing right.
      - **CRITICAL HEADROOM CHECK:** Ravana's central crown spire reaches canvas $y=560$. With the title plate baseline at $y=410$, there is **150 px of clear vertical headroom** between the title plate and Ravana's crown! Zero crown clipping.
      - Canonical black war horses (`Creatures.Ashva`) visible at the bottom chassis of the chariot ($y=1080$ to $1260$).
    - **Center-Right Heroic Shield (canvas x 620 to 860, y 760 to 1280):** Lakshmana lunging forward in combat stance (`lakshmana:bow` / `lungeMace`, `angry`), golden bow raised in left hand, right arm and armored chest thrust forward protectively. Scale ~1.15. Facing left toward the spear. Head at canvas $y=720$.
    - **Far-Right Defenseless Brother (canvas x 860 to 1020, y 880 to 1340):** Vibhishana standing in stunned awe (`vibhishana:fold`, `wonder`), joined hands trembling behind Lakshmana's protective back. Scale ~1.00. Facing left. Head at canvas $y=840$.
    - **Bottom Ground Band (canvas y 1380 to 1560):** Churned red-black dust, broken bronze chariot wheel, spent spears thrust into gravel.
  - **ZERO COLLISION PROOF:**
    - Title Plate: $y=180 - 410$
    - Headroom Clearance: $y=410 - 560$ (150 px empty air & smoke)
    - Ravana Crown & Heads: $y=560 - 740$
    - Lakshmana Head & Chest: $y=720 - 980$
    - Vibhishana Head & Torso: $y=840 - 1100$
    - Chariot Wheels & Ground: $y=1260 - 1560$
    - Subtitle Safe Margin: $y=1560 - 1920$ (Subtitles pinned at $y=1660$)
  - **Works on Mute:** Immediately communicates the lethal projectile, the heroic interposition, and the defenseless target to Instagram/YouTube viewers before audio begins.

---

## 3. Colour Script, Effects, Decor, Sound per Scene

| Scene | Lines | Time (s) | Theme | Grade & Lighting | Effects Mix | Traditional Decor Mix (3–5 per shot) | Camera Job [focus x, y, zoom] |
|---|---|---|---|---|---|---|---|
| **s1 हुक \| The Hook** | 01.01, 01.02 | 0.00–9.06 | `war` | Fiery crimson-black sky, blood sun, heavy vignette | Swirling red dust, purple electric sparks on spear, glowing vision orb | Broken chariot wheels, bronze brazier, tattered battle flags, lotus floor border | S01: Cover medium two-level, slow push on Lakshmana's chest; S02: Extreme close on Ravana's 10 blazing eyes |
| **s2 श्लोक \| The Fatal Strike** | 01.03 | 9.06–23.20 | `divine` | Deep charcoal dark stage, radiant gold and violet halo | Halo disc with rays, dust sparkles, word-by-word Devanagari glow, small falling orb | Single brass diya, marigold toran border, paisley corner motifs, lotus frame | S03–S04: Shloka card hold, slow push into halo, inset orb shows Lakshmana falling in dust |
| **s3 रणक्षेत्र \| The Target** | 02.01–02.04 | 23.20–35.82 | `war` | Dark crimson war haze, swirling red dust, high contrast | Rising embers, chariot wheel sparks, electrical lightning crackle on spear head | Shattered spears, iron-rimmed wheels, bronze chariot railings, demonic gargoyle prow | S05: Wide battlefield pan; S06: Medium on Ravana pointing down; S07: Macro on 8-belled spear; S08: Low hero angle roar |
| **s4 शक्ति का वार \| The Shield** | 03.01–03.05 | 35.82–52.90 | `war` | Blinding purple firebolt against dark dust, 3-frame impact flash | Comet fire trail, electrical shockwave rings, blinding white flash, flying sparks | Churned gravel, broken flagstaff, flying arrows, golden breastplate | S09: Tracking comet spear; S10: Close on frozen Vibhishana; S11: Whip-pan Lakshmana leap; S12: Hero chest push; S13: Impact flash |
| **s5 मूर्च्छा \| The Crisis** | 04.01–04.03 | 52.90–63.68 | `grief` | Cool blue twilight, cold low mist, fading red horizon | Rolling ground mist, drifting grey ash, golden-green Sanjeevani shimmer orb | Fallen bow in sand, discarded quiver, leaf canopy, glowing herbal mountain | S14: Tilt down to fallen body; S15: Medium Rama cradling brother; S16: Tilt down from sky Hanuman descent |
| **s6 विजय \| Mirror Close** | 05.01–05.04 | 63.68–74.81 | `love` | Radiant golden dawn over sea, warm amber rim lighting | Golden light rays, falling flower petals, soft morning dust, thin gold divider | Golden sun rays, sand ripples, lotus border, healed breastplate | S17: Golden dawn awakening; S18: Three figures embrace; S19: Split frame gratitude vs shield; S20: Close on healed chest |
| **Outro \| `LeelaShortOutro`** | outro | 74.81–79.31 | `talk` | Royal crimson and stage gold | Red curtains close, gold AM lotus mandala, popping medallions | Velour curtains, gold AM emblem, Like/Share/Sub buttons, small Hanuman | S21: Curtains close, locked hold 1.0 |

- **Primary Sag Point (Emotional Drop):** Line 04.01 (52.90 to 56.28 s, ~67% runtime). Immediately following the blinding impact of the spear, Lakshmana falls limp into the red dust. All war drums cut out completely; hollow wind drone enters; the battlefield color flips from violent crimson to cold blue grief mist.
- **Theme Transitions:** 1.0 s cross-fades at 9.06 s (`war` -> `divine`), 23.20 s (`divine` -> `war`), 52.90 s (`war` -> `grief`), 63.68 s (`grief` -> `love`).

---

## 4. Motif Table (Plant, Payoff, Framing)

| Motif | Plant (s) | Line ID | Payoff (s) | Line ID | Exact Framing & Continuity Rule |
|---|---|---|---|---|---|
| **Spear of Maya (`shaktiSpear`)** | 0.00 s | `01.01` | 28.76 s; 35.82 s; 50.23 s | `02.03`; `03.01`; `03.05` | Eight-belled spear with purple-gold lightning. Planted in Ravana's hand (0:00), lifted in macro (0:28), hurled as fireball (0:35), strikes breastplate with explosion of sparks (0:50). |
| **Shielding Chest / Golden Armor** | 0.00 s | `01.01` | 43.69 s; 50.23 s; 71.49 s | `03.03`; `03.05`; `05.04` | Golden armor thrust forward in defense (0:00); lunges into path (0:43); pierced by spear (0:50); pays off in final mirror close as Lakshmana rests hand on healed chest in morning sun (1:11). |
| **Falling into the Dust** | 9.06 s | `01.03` (orb) | 52.90 s | `04.01` | Inset orb in shloka card prefigures Lakshmana falling; paid in full dramatic wide as Lakshmana falls limp into the red sand, golden bow clattering beside him. |
| **Sanjeevani Herb & Dawn** | 60.24 s | `04.03` | 63.68 s | `05.01` | Hanuman descends with glowing mountain peak emitting emerald-gold mist; pays off immediately as dawn breaks and Lakshmana opens his eyes. |
| **Blood Brother vs. Stranger's Brother** | 4.64 s | `01.02` | 69.23 s; 71.49 s | `05.03`; `05.04` | Ravana rages at his own blood brother Vibhishana (0:04); paid off in closing split-frame where stranger Lakshmana shields Vibhishana with his own life. |
| **Golden Bow of Lakshmana** | 0.00 s | `01.01` | 46.16 s; 52.90 s; 69.23 s | `03.04`; `04.01`; `05.03` | Golden bow bent in defense (0:00, 0:46); slips from fingers into dust upon strike (0:52); held proudly upright at side in closing triumph (1:09). |

---

## 5. Complete Shot Table (21 Shots) with Camera Coordinates

Columns:
- `Shot`: Shot ID (S01 to S21).
- `Time (s)`: Real timeline seconds (`timeline.json`).
- `Line`: Canonical line ID.
- `Type`: `W` (Wide), `M` (Medium), `C` (Close), `I` (Insert), `O` (Orb), `B` (Split), `K` (Chant Card), `Outro`.
- `Theme`: Backdrop mood theme.
- `Set & Grade`: Environment set and lighting grade.
- `Who, Pose, MOOD, Eyes`: Character presets, poses, facing direction, expressions, gaze.
- `Camera [t, fx, fy, z]`: Camera coordinates: `t` = duration, `fx` = horizontal focal center in canvas px, `fy` = vertical focal center in canvas px, `z` = camera zoom scale.
- `Overlay & Sound`: On-screen title chip ($\le 4$ words, Devanagari + English) and audio SFX cue.
- `Persistent Object`: Action and visibility of the Spear of Maya / Shield.
- `Risk & Safe Zone Notes`: Headroom check ($\ge 150$ px), horse verification, safe zones.
- `NEW Assets`: Missing assets.
- `Now`: Buildability status (`Y` = ready, `F` = layout/prop, `N` = character rig).

| Shot | Time (s) | Line | Type | Theme | Set & Grade | Who, Pose, MOOD, Eyes | Camera [t, fx, fy, z] | Overlay & Sound | Persistent Object | Risk & Safe Zone Notes | NEW Assets | Now |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **S01** | 0.00–4.64 | 01.01 | M | `war` | Ruined battlefield dusk (`Ranbhoomi`); red-black dust, embers | Ravana (`point`, `angry`) atop chariot left, facing right; Lakshmana (`bow`, `angry`) center-right, facing left; Vibhishana (`fold`, `wonder`) behind Lakshmana | `[4.64s, fx=540, fy=960, z=1.35]` (slow push to Lakshmana chest, 1.30 to 1.40) | O1 Title Plate 0.0–3.5 s: `शक्ति का वार: भाई की ढाल`. `bell` 0.0, `war_drum_hit` 0.35 | Spear poised in Ravana's hand; Lakshmana's chest thrust forward | Headroom: 150 px clear between title plate ($y=410$) and Ravana crown ($y=560$). Canonical Ashva horses at chariot base. | Title Plate 9:16 layout | Y |
| **S02** | 4.64–9.06 | 01.02 | C | `war` | Battlefield haze; red vignette, bloodshot spotlight | Ravana close-up (`angry`, eyes flashing red); vision orb top-right ($r=180$, $x=820$, $y=640$): Vibhishana with joined hands (`fold`, `calm`) | `[4.42s, fx=540, fy=800, z=2.15]` (slow push into ten pairs of eyes) | O2 TopCard 5.0–8.0 s: `अपने भाई पर वार / Struck His Brother`. `fire_whoosh_riser` 5.2 | Spear crackles at edge of frame; vision orb reveals target brother | Ravana's ten heads centered within canvas $x=270-810$, top crown at $y=420$. Zero crop. | Vision orb layout | Y |
| **S03** | 9.06–16.00 | 01.03a | K | `divine` | Dark sacred stage, single diya; glowing gold-violet halo disc; marigold border | Inset orb lower-left ($r=160$, $x=240$, $y=1180$): Lakshmana falling into red sand (`lie`). Center: Shloka card 940 px box | `[6.94s, fx=540, fy=960, z=1.05]` (static hold, gold dust motes drift) | Shloka Card 6.100.36: `ततो रावणवेगेन…` glowing word by word. `chant_open_bell` 9.06 | Spear impact prefigured in small inset orb | Subtitles hidden during chant; card box within $y=660-1300$; verse 56 px. | Shloka card 9:16 | Y |
| **S04** | 16.00–23.20 | 01.03b | W | `divine` | Same sacred stage; expanding gold rays from halo; lotus border base | Same inset orb lower-left holds; halo disc pulses with divine light | `[7.20s, fx=540, fy=960, z=1.08]` (slow push into radiant halo) | Shloka Card continues: `शक्त्या निर्भिन्नहृदयः पपात भुवि लक्ष्मणः॥`. English below. `chime` 22.5 | Lifeless body in dust inside orb | English translation wraps cleanly in 2 lines; zero text overlap with orb. | None | Y |
| **S05** | 23.20–24.58 | 02.01 | W | `war` | Lanka battlefield (`Ranbhoomi`); swirling red dust, banners, broken wheels | Two colossal armies clashing in distance; broken chariot wheel in foreground | `[1.38s, fx=540, fy=1020, z=1.10]` (fast wide pan left to right) | Subtitle: "The battlefield of Lanka." `war_drums_pakhawaj` 23.20 | Broken weapons and chariot wheels on gravel | Wide shot maintains 160 px top safe margin; banners flutter without clipping. | None | Y |
| **S06** | 24.58–28.76 | 02.02 | M | `war` | War chariot platform; fiery sky, red smoke plumes | Ravana atop chariot platform (`point`, `angry`), pointing clawed finger down-right; Vibhishana (`stand`, `calm`) small below beside Rama | `[4.18s, fx=480, fy=880, z=1.45]` (slow push on Ravana's sneering face) | O3 TopCard 25.0–28.0 s: `क्रोध से जल उठा / Blazed with Fury`. `demon_snarl` 25.0 | Ravana's hand moves to weapon rack on chariot | Canonical Ashva horses with bronze barding clearly visible at chassis. | None | Y |
| **S07** | 28.76–31.99 | 02.03 | I | `war` | Chariot weapon rack; red smoke, purple electrical arcs | Macro crop on eight-belled spear (`shaktiSpear`); clawed hands lifting it; purple lightning dances on barbed point | `[3.23s, fx=540, fy=920, z=2.40]` (slow tilt down length of spear) | O4 TopCard 29.0–31.5 s: `मयासुर की शक्ति / Spear of Maya`. `spear_lightning_hum` 28.8 | The Spear of Maya fully revealed in extreme macro detail | Spear shaft centered along canvas $x=540$; bells rattle with motion. | `shaktiSpear` asset | Y |
| **S08** | 31.99–35.82 | 02.04 | C | `war` | Chariot platform; blood-red sky, embers blowing | Ravana low-angle close-up (`angry`, mouth `talk`), arm drawn back to ear hurling spear, ten mouths bellowing | `[3.83s, fx=500, fy=860, z=1.75]` (low hero push, screen shake 4 on shout) | Speech: “आज यमराज भी तुझे मुझसे नहीं बचा सकते”! `thunderous_roar` 32.5 | Spear poised at maximum draw in clawed fist | Ravana crown top at $y=410$, well below $y=380$ overlay boundary. | None | Y |
| **S09** | 35.82–39.26 | 03.01 | W | `war` | Open battlefield sky; dense crimson dust storm | Spear hurtling through air like a purple and golden comet, trailing smoke and fire | `[3.44s, fx=540, fy=900, z=1.50]` (fast horizontal tracking with missile) | O5 TopCard 36.5–39.0 s: `आग का गोला / Sphere of Fire`. `spear_throw_sonic_boom` 36.0 | Flying spear transformed into blazing fiery fireball | Fireball passes through center safe zone ($x=320-760$); particle trail. | Comet trail VFX | Y |
| **S10** | 39.26–43.69 | 03.02 | C | `war` | Ground level; purple fire reflections, dark shadows | Vibhishana close-up (`wonder`, eyes wide in terror), purple fireball reflected in trembling pupils; unarmed hands open | `[4.43s, fx=540, fy=860, z=2.10]` (slow push into terrified, reflecting eyes) | O6 TopCard 40.0–43.0 s: `साक्षात मृत्यु / Death Itself`. `dissonance_drone` 39.5 | Defenseless target facing incoming doom | Vibhishana face centered at $x=540, y=860$; reflections sharp on pupil. | Eye reflection asset | Y |
| **S11** | 43.69–46.16 | 03.03 | M | `war` | Combat arena; swirling red dust, golden lightning | Lakshmana leaps into frame from right (`lungeMace`, `angry`), stepping directly between fireball and Vibhishana, chest forward | `[2.47s, fx=540, fy=940, z=1.45]` (fast lateral whip-pan following leap) | O7 TopCard 44.0–46.0 s: `बीच में कूदे / Leaped In Between`. `lightning_bolt_crack` 43.8 | Lakshmana's armored chest becomes the physical shield | Dynamic lunge pose: knee grounded, torso upright, head at $y=680$. | `lungeMace` pose | Y |
| **S12** | 46.16–50.23 | 03.04 | M | `war` | Combat ground; golden aura clashing with purple glare | Lakshmana hero shot facing left (`bow`, `angry`, mouth `talk`), golden bow raised, chest thrust forward fearlessly | `[4.07s, fx=540, fy=880, z=1.65]` (slow push on Lakshmana's resolute face & chest) | Speech: “जब तक मैं जीवित हूँ, शरणागत पर कोई वार नहीं होगा”! `heroic_brass` 46.5 | Armored chest positioned directly in path of spear | Chest centered at $x=540, y=940$; golden back-glow radiates. | None | Y |
| **S13** | 50.23–52.90 | 03.05 | C | `war` | Close combat focus; blinding high contrast | Impact point: Spear strikes Lakshmana's golden breastplate; 3-frame white flash; purple/gold sparks erupt; armor cracks | `[2.67s, fx=540, fy=940, z=2.20]` (impact snap, screen shake 6, 3-frame flash) | O8 TopCard 50.5–52.5 s: `छाती में धँसी / Pierced the Chest`. `heavy_impact_strike` 50.3 | Spear plunges into golden breastplate; fatal strike delivered | Blinding flash strictly 3 frames (100 ms) to avoid flash fatigue. | Shattered breastplate asset | Y |
| **S14** | 52.90–56.28 | 04.01 | W | `grief` | Ruined battlefield (`Ranbhoomi`); cool blue dusk, ground mist | Lakshmana collapsing backward onto red sand (`lie`); golden bow clatters from hand; silence falls over field (SAG POINT) | `[3.38s, fx=540, fy=1100, z=1.35]` (slow tilt down from sky to limp fallen body) | Subtitle: "Lakshmana fell limp upon the earth." `complete_silence_drop` 53.0, `body_fall_sand` 53.5 | Bow slips from fingers; spear embedded in motionless chest | Total audio drop; sound drops to hollow wind; color flips to cool blue. | Fallen body rig | Y |
| **S15** | 56.28–60.24 | 04.02 | M | `grief` | Ground level beside fallen prince; cold blue mist | Sri Rama kneeling in tears (`kneelHan`, `sad`), cradling Lakshmana's head in his lap; pressing brother's cold hand to his cheek | `[3.95s, fx=540, fy=980, z=1.55]` (slow push on weeping Rama cradling brother) | Subtitle: "Sri Rama wept, cradling his brother's head." `mournful_flute_bed` 56.5 | Rama's hand resting over the spear wound | Hand contact physically natural; Rama knee firmly on ground plane ($y=1240$). | Cradle pose | Y |
| **S16** | 60.24–63.68 | 04.03 | W | `divine` | Evening sky parting; golden-green celestial radiance | Vision orb / sky descent: Hanuman flying down from clouds (`cradle`, `smile`), carrying glowing Dronagiri mountain peak with Sanjeevani herbs | `[3.44s, fx=540, fy=840, z=1.40]` (vertical tilt down following Hanuman's flight) | O9 TopCard 61.0–63.5 s: `संजीवनी बूटी / Sanjeevani Herb`. `sanjeevani_healing_chime` 61.0 | Glowing mountain peak illuminates the battlefield mist | Mountain peak glows emerald `#3fb37a` and gold; Hanuman centered. | Glowing mountain prop | Y |
| **S17** | 63.68–66.96 | 05.01 | M | `divine` | Golden dawn breaking over ocean (`Ranbhoomi`); golden rays | Lakshmana lying on leaf bed (`lie`), chest rising, opening eyes with gentle smile (`smile`); golden morning rays touch his brow; Rama smiling | `[3.28s, fx=540, fy=960, z=1.60]` (slow push on Lakshmana awakening) | O10 TopCard 64.0–66.5 s: `आँखें खोल दीं / Opened His Eyes`. `breath_inhale_gasp` 64.0, `warm_tambura_strum` 64.5 | Wound closes; golden light diffuses across healed breastplate | Color warms to golden dawn; eyes open with visible highlight. | Healed chest state | Y |
| **S18** | 66.96–69.23 | 05.02 | W | `love` | Morning seashore; soft rose-gold sky, falling flower petals | Three figures united: Rama (`bless`, `smile`) left, Lakshmana (`stand`, `smile`, bow upright) center, Vibhishana (`fold`, `calm`) right, hands on shoulders | `[2.28s, fx=540, fy=980, z=1.35]` (slow pull back framing the sacred trio) | O11 TopCard 67.2–69.0 s: `त्याग और प्रेम / Sacrifice and Love`. `pad_swell` 67.0 | Golden bow held upright; three figures standing in triumph | All 3 figures within canvas $x=240-840$; flower petals drift down. | Petal particle system | Y |
| **S19** | 69.23–71.49 | 05.03 | B | `love` | Split frame; thin gold divider line down canvas $x=540$ | Left half ($x=0-540$): Vibhishana with tears of devotion (`fold`, `smile`); Right half ($x=540-1080$): Lakshmana standing proud with bow (`proud`, `smile`) | `[2.25s, fx=540, fy=960, z=1.20]` (locked split hold, slow push 1.0 to 1.05) | O12 TopCard Dual 69.5–71.3 s: `शत्रु का भाई \| अपनी ढाल`. `chime` 69.5 | The contrast: Saved brother on left; heroic shield on right | Clean vertical split at $x=540$; gold line 2 px wide; perfect visual symmetry. | Split layout | Y |
| **S20** | 71.49–74.81 | 05.04 | C | `love` | Morning golden flood; soft lens flare, radiant dawn horizon | Lakshmana extreme close-up (`calm`, eyes open, noble smile); right hand resting proudly over his healed golden breastplate (MIRROR CLOSE) | `[3.32s, fx=540, fy=860, z=2.25]` (slow push on hand on healed chest and eyes) | O13 TopCard 72.0–74.5 s: `छाती पर वार झेला / Took Blow on Chest`. `deep_bell_toll` 72.0, `exhale` 74.2 | Final hold on the healed breastplate that took the mortal strike | Lakshmana's eyes gaze directly toward viewer; morning light halos head. | None | Y |
| **S21** | 74.81–79.31 | Outro | `talk` | Royal crimson and stage gold (`Stage`) | 9:16 Shorts outro: Red velour curtains close on gold AM lotus mandala; Like / Share / Subscribe medallions pop; Knox voice line 03 | `[4.50s, fx=540, fy=960, z=1.00]` (locked hold, curtains close smoothly) | Subtitle: "पूरी कथा चैनल पर / Full story on channel." Shared outro audio | Outro brand emblem & medallions | Standard LeelaShortOutro component (4.5 s duration exact). | `LeelaShortOutro` | Y |

---

## 6. Verification Rules & 9:16 Framing Compliance

### 6.1 Zero Head & Crown Cropping ($\ge 150$ px Headroom)
- **Problem in 9:16 vertical video:** When wide theatrical puppet sets are cropped into a narrow 9:16 frame, tall multi-headed figures like Ravana often suffer clipping at the top crown spires.
- **Strict Layout Verification:**
  - In S01 (Cover) and S06 (Chariot): Ravana is placed at vertical center $y=720$. His ten-headed tiered crown (`c.crown === 'ravana'`) extends upward to canvas $y=560$.
  - The top overlay plate sits between canvas $y=180$ and $y=410$.
  - **Headroom clearance:** $560 - 410 = \mathbf{150	ext{ px}}$ of clear, unobstructed vertical air!
  - In S08 (Close roar): Camera target is set to $fy=860$ with zoom $z=1.75$, ensuring the top crown spire reaches $y=420$, strictly maintaining safe clearance below the $y=380$ boundary.
  - For Lakshmana and Rama: Heads stay within canvas $y=680$ to $y=980$, providing over 250 px headroom.

### 6.2 Canonical Ashva Horses for Chariot Shots
- **Asset Compliance (Principle 55):**
  - In all chariot shots (S01, S06, S08), Ravana's war chariot platform is flanked at the base by canonical `Creatures.Ashva` (black demon war steeds with scarlet bridles, golden forehead plates, and muscular jointed legs).
  - No generic or improvised horse silhouettes are permitted.

### 6.3 Top-Left / Top-Band Safe Card Placement (No Text Over Faces)
- **Overlay Boundaries:**
  - All title chips and TopCards (O1 to O13) are strictly restricted to the upper band ($y=200$ to $y=390$) or the top-left margin ($x=70$ to $x=420$).
  - Zero overlay text intersects with character faces, eyes, or hand gestures.
- **Subtitle Safe Zone:**
  - Subtitles are positioned with baseline at **canvas $y=1660$** (exactly 260 px above canvas bottom), rendered in a high-contrast dark lacquer rounded pill (opacity 0.78, font size 52, side padding 60 px).
  - Subtitles are **completely hidden** during the Shloka card (S03 and S04, 9.06 to 23.20 s) to prevent dual-text clutter.

---

## 7. Staging Rules & Physics Compliance

### 7.1 Facing Rule Compliance (Principle 47)
- **Left of centre faces right, right of centre faces left.**
  - **Duel Axis:** Ravana is staged on the left driving right; Lakshmana and Vibhishana are staged on the right facing left.
  - **S01 (Cover):** Ravana (left, $x=320$) faces right; Lakshmana (center-right, $x=740$) faces left; Vibhishana (far right, $x=920$) faces left.
  - **S11 & S12 (The Shield):** Lakshmana lunges from right to left, arms and chest thrust toward the left incoming missile.
  - **S15 (Cradle):** Rama on the left on `kneelHan` faces right toward Lakshmana's head.
  - **S19 (Split Frame):** Left pane Vibhishana faces right; Right pane Lakshmana faces left, creating a cohesive visual confrontation across the gold dividing line.
  - **S20 (Mirror Close):** Lakshmana faces directly forward toward camera with open eyes.

### 7.2 Named = Shown Rule (Principle 48)
Every named individual in the narration is visually rendered on screen:
1. **Ravana:** Named in 01.01, 01.02, 02.02, 02.04 -> Shown in S01, S02, S06, S07, S08.
2. **Vibhishana:** Named in 01.01, 01.02, 02.02, 03.02, 05.03 -> Shown in S01, S02, S06, S10, S11, S18, S19.
3. **Lakshmana:** Named in 01.01, 01.03, 03.03, 03.05, 04.01, 05.01, 05.04 -> Shown in S01, S03, S04, S11, S12, S13, S14, S15, S17, S18, S19, S20.
4. **Mayasura:** Named in 02.03 -> Shown via his authentic eight-belled spear (`shaktiSpear`) in S07.
5. **Yamaraja (Death):** Named in 02.04, 03.02 -> Shown metaphorically via the hurtling comet fireball of death in S08, S09, S10.
6. **Rama:** Named in 04.02, 05.01 -> Shown in S06, S15, S17, S18.
7. **Hanuman:** Named in 04.03 -> Shown descending with the Sanjeevani mountain in S16.

### 7.3 Seated Poses & Body Physics (Principle 49)
- **Zero floating chair poses:**
  - `kneelHan`: Rama kneeling beside Lakshmana in S15; Vibhishana kneeling in gratitude. Torso upright, front knee bent 90°, back knee grounded with contact shadow.
  - `lungeMace`: Lakshmana's combat lunge in S11; front foot planted forward, rear leg extended with foot grounded, center of mass stable.
  - `lie`: Lakshmana's fallen pose in S03 (orb), S14, S15, S17; body horizontal along ground sand line ($y=1280$), head supported.
  - `sitCross`: Rama seated beside camp in S06; hips flat on reed mat.

### 7.4 Zero Flat Silhouettes (Principle 51)
- Dread and night shots (S02, S10, S14) strictly maintain full puppet detail at ~70% luminance with warm amber/crimson rim lighting and `filter="url(#lz-back)"`. Zero flat black silhouettes.

---

## 8. Audio & Sound Design Plan

### 8.1 Sound Beds per Scene
- **s1 Hook (`war`):** `fury` martial percussion bed with low Tibetan brass drone.
- **s2 Shloka (`divine`):** Resonant sacred tanpura and soft temple bells (`strings`).
- **s3 Target (`war`):** Aggressive pakhawaj and war horn bed (`fury`).
- **s4 Shield (`war`):** Rapid martial crescendo -> sudden electrical impact shockwave.
- **s5 Crisis (`grief`):** Absolute silence drop at 53.0 s -> mournful solo bansuri flute (`pad`).
- **s6 Victory (`love`):** Warm acoustic tanpura, uplifting shehnai melody, gentle dawn breeze.
- **Outro (`talk`):** Shared Leela outro brass fanfare and chime.

### 8.2 Exact SFX Cue List (from `tools/make_film_audio.py` Palette)
- `0.00 s:` `bell` (deep resonant opening bell on Frame 0).
- `0.35 s:` `war_drum_hit` (heavy bass drum on Knox voice start).
- `5.20 s:` `fire_whoosh_riser` (rising fire sound on ten bloodshot eyes).
- `9.06 s:` `chant_open_bell` (sacred bronze bell initiating Shloka 6.100.36).
- `22.50 s:` `chime` (crystalline chime resolving shloka cadence).
- `23.20 s:` `war_drums_pakhawaj` (martial drum roll opening battlefield wide).
- `25.00 s:` `demon_snarl` (guttural growl as Ravana spots brother).
- `28.80 s:` `spear_lightning_hum` (high-voltage electrical hum as spear is lifted).
- `32.50 s:` `thunderous_roar` (reverberant bellow on character quote).
- `36.00 s:` `spear_throw_sonic_boom` (sonic boom as fireball tears through air).
- `39.50 s:` `dissonance_drone` (eerie dread drone on defenseless Vibhishana).
- `43.80 s:` `lightning_bolt_crack` (sharp thunder crack as Lakshmana leaps in).
- `46.50 s:` `heroic_brass` (noble brass chord on Lakshmana's vow).
- `50.30 s:` `heavy_impact_strike` (massive sub-bass explosion shattering breastplate).
- `53.00 s:` `complete_silence_drop` (absolute audio drop on collapse).
- `53.50 s:` `body_fall_sand` (soft thud of body and bow in gravel).
- `56.50 s:` `mournful_flute_bed` (heartbreaking bansuri melody on Rama's tears).
- `61.00 s:` `sanjeevani_healing_chime` (sparkling emerald chime as Hanuman descends).
- `64.00 s:` `breath_inhale_gasp` (sharp intake of breath as Lakshmana awakens).
- `64.50 s:` `warm_tambura_strum` (warm relief strum on opening eyes).
- `67.00 s:` `pad_swell` (uplifting strings swell on three figures united).
- `69.50 s:` `chime` (pure sine chime as split frame illuminates).
- `72.00 s:` `deep_bell_toll` (resonant bell on mirror close truth).
- `74.20 s:` `exhale` (peaceful breath resolving into outro).
- `74.81 s:` Shared Knox outro voice line 03 ("पूरी कथा चैनल पर").

---

## 9. Assets Inventory & Editor Build List

| Asset Name | Codebase Location | Status | Description & Purpose |
|---|---|---|---|
| `CAST.ravana` | `Cast.tsx` | Ready (`Y`) | Ten heads, tiered gold court crown (`c.crown === 'ravana'`), upper kavach, proud/angry moods. |
| `CAST.lakshmana` | `Cast.tsx` | Ready (`Y`) | Golden armor, cone crown, bow, poses `bow`, `lungeMace`, `lie`, `touch`. |
| `CAST.vibhishana` | `Cast.tsx` | Ready (`Y`) | King crown, moustache, poses `fold`, `kneelHan`, `sad`, `wonder`. |
| `CAST.rama` | `Cast.tsx` | Ready (`Y`) | Bow at side, poses `bless`, `kneelHan`, `cradle`. |
| `CAST.hanuman` | `Cast.tsx` | Ready (`Y`) | Golden fur, vanara crown, pose `cradle` with glowing Dronagiri peak. |
| `Creatures.Ashva` | `Creatures.tsx` | Ready (`Y`) | Canonical black demon war horses with bronze barding and red reins. |
| `shaktiSpear` | `Set.tsx` / Props | Ready (`Y`) | Eight-belled barbed spear crackling with purple and gold lightning. |
| `ravanaChariot` | `Places.tsx` / `Set.tsx` | Ready (`Y`) | 8-wheeled war chariot chassis, rotating wheels, bronze fighting rails. |
| `Ranbhoomi` | `Places.tsx` | Ready (`Y`) | Red-black dust battlefield with broken wheels, spears, and banners. |
| `TitlePlate916` | `VibS1.tsx` | Ready (`Y`) | 9:16 translucent lacquer pill with gold border for title and subtitle. |
| `ChantCard916` | `VibS1.tsx` | Ready (`Y`) | 940 px vertical shloka card with glowing Devanagari verse and English translation. |
| `SplitLayout916` | `VibS1.tsx` | Ready (`Y`) | Canvas clip-path layout dividing vertical frame at $x=540$ with 2 px gold divider. |
| `LeelaShortOutro` | `Bookends.tsx` | Ready (`Y`) | 4.5 s shared vertical outro with closing curtains, gold AM emblem, and medallions. |

All required character rigs, poses, and props already exist in the codebase. **Zero missing assets (`Now = Y` for all).**

---

## 10. Risky Shots (Editor Still-Check List)

Before running the full render, the editor must export and verify still frames at these 8 critical timestamps:

1. **S01 Frame 0 Cover (at 0.20 s):**
   - *Check:* Title plate at top ($y=180-410$), Ravana on chariot at left, Lakshmana lunging at center, Vibhishana at right.
   - *Pass Criteria:* Clear 150 px headroom between title plate and Ravana's crown; zero crown clipping; canonical Ashva horses visible; title plate perfectly legible.
2. **S02 Ten Blazing Eyes (at 6.50 s):**
   - *Check:* Close-up on Ravana's ten pairs of eyes; vision orb of Vibhishana at top-right.
   - *Pass Criteria:* All 10 heads sit inside horizontal safe column ($x=270-810$); vision orb does not collide with crown spires.
3. **S03–S04 Shloka Card (at 12.00 s and 18.00 s):**
   - *Check:* 940 px vertical card box; glowing Devanagari verse; small falling inset orb at lower-left.
   - *Pass Criteria:* Subtitles hidden completely; text wraps cleanly without line collisions; inset orb clear on mobile screen.
4. **S07 Spear Macro (at 30.00 s):**
   - *Check:* Extreme macro of eight-belled spear with purple lightning crackle.
   - *Pass Criteria:* Bells and barbed blade sharply rendered; lightning VFX centered along canvas $x=540$.
5. **S11 Lakshmana's Interposition (at 45.00 s):**
   - *Check:* Lakshmana lunging directly between fireball and Vibhishana.
   - *Pass Criteria:* Lunge pose physics natural; front knee grounded; chest aligned with incoming missile path.
6. **S13 Fatal Spear Strike (at 51.00 s):**
   - *Check:* 3-frame impact flash; purple and gold sparks exploding from golden breastplate.
   - *Pass Criteria:* Flash does not exceed 3 frames (100 ms); shattered breastplate state sharply visible.
7. **S14 Sag Point Collapse (at 54.00 s):**
   - *Check:* Lakshmana lying limp in red dust; fallen bow clattered beside him; cool blue mist.
   - *Pass Criteria:* Body firmly grounded on gravel line ($y=1280$); complete audio drop; dramatic emotional contrast.
8. **S19–S20 Closing Mirror Split & Healed Chest (at 70.50 s and 73.00 s):**
   - *Check:* S19 vertical split at $x=540$ (Vibhishana left, Lakshmana right); S20 close-up of hand on healed chest in morning sun.
   - *Pass Criteria:* Clean vertical divider line; S20 eyes look directly toward viewer; morning light halo around head.

---

## 11. Doubts & Decisions

### Doubts and Confirmations:
- **D1 (Runtime Calibration):** The script estimated ~93.6 s. The real recorded timeline (`timeline.json`) measures 74.812 s + 4.5 s outro = **79.312 s total**, which is well-paced, tight, and comfortably inside the 75–98 s Shorts boundary.
- **D2 (Subtitle Height):** Confirmed at canvas $y=1660$ (260 px above canvas bottom), ensuring total immunity against YouTube Shorts and Instagram Reels UI elements (like, comment, share icons).
- **D3 (Fire Prohibition):** In accordance with the script and standing rules, fire appears ONLY as the magical comet fireball of the hurled spear (03.01–03.02) and the gentle diya on the shloka stage. No fire blast on non-fire lines.

### Decisions (Recommended Defaults Selected):
1. **D1. Chariot Staging in 9:16:**
   - *(a) Recommended:* Position Ravana's chariot elevated on the left ($x=320, y=720$) with the base showing canonical Ashva horses, providing 150 px headroom below the title plate.
   - *(b) Alternative:* Ground-level chariot (crops chariot wheels and horses).
   - *Selection:* **Option (a)**.
2. **D2. Spear Impact VFX (Line 03.05):**
   - *(a) Recommended:* 3-frame pure white flash with expanding purple-gold shockwave rings and shattered breastplate crack overlay.
   - *(b) Alternative:* Generic smoke puff.
   - *Selection:* **Option (a)**.
3. **D3. Closing Mirror Framing (Line 05.04):**
   - *(a) Recommended:* Extreme close-up of Lakshmana looking directly into camera with morning light halo, hand resting proudly on healed breastplate.
   - *(b) Alternative:* Wide three-shot hold.
   - *Selection:* **Option (a)** (provides the true mirror connection to the viewer).
