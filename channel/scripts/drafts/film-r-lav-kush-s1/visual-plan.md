# Visual Plan: `film-r-lav-kush-s1` (Short 1 — 9:16 `1080x1920`)

**Title:** `Do Balakon Ne Ram Ka Ashwamedha Ghoda Baandh Liya | Ramayan`  
**Format:** Leela Puppet-Theatre Short (`9:16`, `1080x1920`, `30 fps`)  
**Total Runtime:** `94.82 s` (`90.32 s` voice timeline from `timeline.json` + `4.50 s` `LeelaShortOutro`)  
**Source Film / Related Video:** `film-r-lav-kush`

---

## 1. Thumbnail Face-Off & Frame 0 Cover Brief

### Frame 0 Cover (`0:00` — Instagram / YouTube Shorts Mute Cover)
- **Composition (`1080x1920`):**
  - **Center-Left (`x = 340, y = 1480, scale = 0.85`, facing right):** Sacred white `Ashva` (from `Creatures.tsx`, `gallop={0}`), tethered by a taut hemp rope to a thick carved banyan trunk (`x = 180`). A gleaming gold plate (`suvarna-patra`) rests on the horse's forehead.
  - **Right Foreground (`x = 690` & `x = 850, y = 1480, scale = 1.05`, facing left):** `lav` (holding rope/reins, `proud` pose) and `kush` (`bow` pose, bow in hand), both **`dim` (~70% brightness, full puppet with warm `#lz-back` rim light — never flat black silhouettes)** since they are unnamed in `01.01`.
  - **Title Plate (Top-Center Safe Zone `y = 220–350, x = 540`):** Bold gold-on-crimson Devanagari plate **`राम का घोड़ा बाँधा`** (4 words, clear of crowns, horse head, and banyan canopy).
- **Thumbnail Face-Off Frame (for Shorts Shelf / Custom Cover):**
  - **Exact Frame:** Tight 2-character + horse face-off at `0:50.1` (`01.11c`) or Frame 0 crop: `lav` (`x = 260, y = 1480`, `bow` drawn taut, fierce steady eyes, zero blink) facing off against `lakshmana` / `shatrughna` (`x = 820, y = 1480`, `hold` sword raised, stunned brow), with the white `Ashva` framed low-center between them.
  - **Rim Lighting:** Deep forest-amber vs war-crimson rim (`#lz-back`), high contrast, zero blink, zero pastel/storybook softness.
  - **Overlay Text (3 bold Roman Hinglish words, does NOT repeat title):** **`BACCHON NE ROKA`** (or **`RAM KE BETE?`**).

---

## 2. Colour / Theme Script, Central Motif & Leela Asset Check

### Theme Progression (`ThemeBackdrop` in `Theme.tsx`)
| Scene | Lines | Time (`s`) | `theme` | Visual Palette & Atmosphere |
|---|---|---|---|---|
| **s1 (Hook)** | `01.01` | `0.33–4.49` | `forest` | Green-gold hermitage clearing, banyan canopy, drifting leaves, warm back-glow on dimmed boys. |
| **s1 (Army Threat)** | `01.02` | `4.49–8.93` | `war` | Dark crimson-black sky, blood sun, rising embers behind army banners. |
| **s1 (Shloka)** | `01.03` | `8.93–12.86` | `divine` | Glowing gold & violet halo disc, sparkles, Ayodhya dawn gate. |
| **s1 (Journey)** | `01.04` | `12.86–21.57` | `forest` | Green-gold route map across kingdoms, drifting leaves. |
| **s2 (Borders)** | `01.06` | `21.57–25.52` | `war` | Dark red-black sky inside vision orb / border clash. |
| **s2 (Ashram & Plate)** | `01.07–01.09a` | `25.52–38.78` | `forest` | Warm green-gold Valmiki ashram clearing, banyan home set, drifting leaves. |
| **s3 (Tying & Clash)** | `01.10–01.11` | `38.78–44.59` | `forest` | Tight focus on banyan trunk & horse reins under dappled forest light. |
| **s3 (Battle)** | `01.11a–01.12a` | `44.59–60.29` | `war` | Dark crimson-black sky, rising embers, shockwave rings, arrows streaking. |
| **s4 (Twist Reveal)** | `01.13` | `60.29–64.54` | `talk` | Warm amber light, `Orb` memory of `rama`, golden dust. |
| **s3 (Retreat & Recognition)** | `01.14–01.17a` | `64.54–86.69` | `war` → `talk` | Cross-fade (`1.0 s`) from dusty `war` retreat (`01.14`) to warm amber `talk` (`01.15–01.17a`) as commander halts and recognizes Ram's likeness. |
| **s4 (Mirror Close)** | `01.18` | `86.69–90.32` | `forest` | Return to `tree` home picture (`forest`), calm bound `Ashva`, road receding into distance. |

### Central Visual Motif (`tree`)
- **Home Picture / Motif:** The hermitage banyan trunk (`tree`) with the sacred white `Ashva` beside it.
- **Plant & Payoff:**
  - `01.01` (`ACT`): `Ashva` tied to banyan trunk, dimmed `lav` & `kush` beside it (`tree` home set).
  - `01.07–01.08` (`EST>ACT`, `EST>SYMBOL`): `Ashva` arrives at the same banyan edge; two boys seated calmly beneath it.
  - `01.11` (`MACRO>ACT`): Kush knots the rope tightly around the exact banyan trunk.
  - `01.18` (`EST>SYMBOL`): Returns to the exact `01.01` framing — bound `Ashva` calm beside the banyan trunk, camera panning slightly toward the empty road.

### Leela Asset & Preset Check (`Cast.tsx`, `Creatures.tsx`, `Set.tsx`, `motion/poses.ts`)
- **Existing Cast Used:**
  - `lav`, `kush` (both exist in `Cast.tsx` with `body: 'child'`, `lower: 'valkala'`, `itemR: 'bow'`).
  - `lakshmana` (guards the horse), `shatrughna` (army commander in `01.15–01.17a`, or `lakshmana` as commander — use `shatrughna` as the commander who halts and sees Ram's likeness, keeping `lakshmana` with the horse column).
  - `rama` / `ramaKing` (in `Orb` memory in `01.13`, `01.17a`).
  - **Unique Crowd Cast (no `xN` clones):** `courtier1`, `courtier2`, `courtier3`, `lankaCitizenM` (re-themed/armoured as Ayodhya soldiers or distinct named warriors `anala`, `panasa`? Better: Editor should use distinct soldier variants or `shatrughna` + `lakshmana` + `bharata` + `courtier1..3` in `dim` background armour — **note for Editor** below).
- **Existing Creatures Used:**
  - `Ashva` (`Creatures.tsx`) — already white (`WHITE` body, gold mane/tail, red saddle cloth).
- **Missing / Requested Additions for Editor:**
  1. **Gold Forehead Plate (`suvarna-patra`) on `Ashva` (`01.09a`):** `Ashva` in `Creatures.tsx` has no forehead plate prop; add an optional `plate?: boolean` prop (or overlay a small inscribed gold tablet on the brow in `01.09a` macro & `01.01`).
  2. **Army War-Horse Coat Colour (`01.11a`):** `Ashva` in `Creatures.tsx` is hardcoded `WHITE` with `{t?: number; gallop?: number}`. For soldiers' horses in `01.11a`, add an optional `coat?: 'white' | 'brown' | 'black'` prop to `Ashva` (default `'white'`) so the sacred white Ashvamedha horse stands out clearly from cavalry horses.
  3. **Custom Scene Props (SVG in scene TSX):** Banyan tree trunk + hanging aerial roots + hemp rope knot (`tree` motif); 3-layer Ayodhya dawn gate (`01.03`); glowing route map of Bharat (`01.04`).

---

## 3. 9:16 Safe-Zone & Pattern Interrupt Schedule

### 9:16 Safe-Zone Spec (`1080x1920`)
- **Top Safe Zone (`y = 220–360`):** Title plate (`01.01`) and Shloka Card (`01.03`).
- **Character Framing (`x = 200–880`, `y = 820–1480`):** Ground line at `y = 1480`. Faces sit in `y = 850–1180`, keeping `x > 920` clear of YouTube/IG right-rail icons.
- **Subtitle Safe Zone:** `<Sub bottom={290} size={42} pad={60} />` (≥ 260 px from bottom edge).

### Pattern Interrupt Schedule (every 30–45 s, zero static holds > 6 s)
1. **`0:08.9` (`01.03`):** Theme shift `war` → `divine` + Shloka Card (`TEXT>ACT`) with Devanagari word highlight.
2. **`0:12.8–0:21.5` (`01.04`, `8.7 s`):** Split into 2 visual stages (`12.9–17.2 s` glowing map route; `17.2–21.5 s` camera pan to `Ashva` + `lakshmana` marching) so no hold exceeds 6 s.
3. **`0:36.2` (`01.09a`):** Macro insert (`MACRO>ACT`) on the gleaming gold forehead plate.
4. **`0:53.0` (`01.12`):** `SHOCK>ACT` shockwave rings + screen shake + `whoosh` SFX as arrows repel the army.
5. **`1:00.3` (`01.13`):** Twist reveal `ORB-M>ACT` — sepia memory `Orb` of `ramaKing` opens behind `lav` & `kush` as theme shifts `war` → `talk`.
6. **`1:11.4–1:26.7` (`01.17` `7.4 s` & `01.17a` `7.8 s`):** Both split into 2 stages (`< 4.5 s` each) with slow camera push + `Orb` expansion so no hold exceeds 6 s.

---

## 4. Full Shot Table (One Beat per Line from `timeline.json`)

| Shot | Line | Time (`s`) | Emotion | Pic (`script.json`) | Type | Theme & Set | Cast + `<Actor>` Pose / `moves` + Gaze | Camera | Overlay (≤4 words) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01.01` | `0.33–4.49` | Awe / tension | `ACT` | M | `forest` · Banyan clearing, hanging roots, 4 layers | `Ashva` (`x=340`, facing R, tied to trunk `x=180`), `lav` (`x=680`, `hold` rope, `dim` 70%), `kush` (`x=840`, `bow`, `dim` 70%), both facing L | Slow push `1.00→1.06` | `राम का घोड़ा बाँधा` (Title) | Deep war-taiko hit at `0.33 s` | Opens `tree` motif |
| 2 | `01.02` | `4.49–8.93` | Threat | `CROWD>SYMBOL` | W | `war` · Crimson dusk, banners (`Flag`), spears (`Spear`) | `Ashva` foreground (`x=280`, R), `lakshmana` (`x=540`, `bow`, R), background army (`shatrughna`, `bharata`, `courtier1..3` in `dim` armour, facing L) | Pull back `1.06→0.96` | `पूरी सेना से युद्ध` | Marching drums + banner snap | — |
| 3 | `01.03` | `8.93–12.86` | Sacred | `TEXT>ACT` | B | `divine` · Ayodhya dawn gate, `HangingDeepas`, `SunProp` | `Ashva` (`gallop=0.4`, walking out gate `x=380→560`, R), `lakshmana` (`walk`, following at `x=260`, R) | Slow crane up + golden shimmer | Shloka Card: `हयं लक्ष्मणसम्पन्नं…` | Temple bell + chant bed | — |
| 4a | `01.04` | `12.86–17.20` | Journey | `MAP>ACT` | I | `forest` · Stylized Bharat map parchment + glowing gold route | Route line drawing across 3 kingdom markers (`Ayodhya → Ganga → Van`) | Pan along route | `देश-देश की यात्रा` | Light flute + hoofbeats | — |
| 4b | `01.04` | `17.20–21.57` | Journey | `MAP>ACT` | W | `forest` · Cross-dissolve to forest trail, `Hills`, drifting leaves | `Ashva` (`gallop=0.5`, `x=320→540`, R), `lakshmana` (`walk`, `x=180→360`, R) | Tracking pan R | — | Hoofbeats continue | — |
| 5 | `01.06` | `21.57–25.52` | Tension | `ORB-F>CROWD` | M | `war` · `Orb` (`tint='vision'`) over forest edge | `Orb` (`x=540, y=760, r=280`): `courtier1` (`kneelHan`, bowing) vs `courtier2` (`hold` sword, fighting) | Push into `Orb` `1.00→1.10` | `झुका या लड़ा` | Sword clash SFX | — |
| 6 | `01.07` | `25.52–30.08` | Mystery | `EST>ACT` | W | `forest` · Dense Valmiki ashram edge, distant banyan | `Ashva` (`x=300`, `gallop=0.2`, entering L→R), distant banyan visible at `x=760` | Slow pan R | `वाल्मीकि आश्रम` | Birdsong + leaves rustle | Returns `tree` |
| 7 | `01.08` | `30.08–31.26` | Calm | `EST>SYMBOL` | W | `forest` · Banyan home set (`tree`), `Ground` at `1480` | `lav` (`x=420`, `sitCross`, `calm`, R), `kush` (`x=660`, `sitCross`, `calm`, L) under banyan | Quick settle | — | Calm tanpura | `tree` home |
| 8 | `01.09` | `31.26–36.23` | Fearless | `CU>EST` | C | `forest` · Banyan shade, dappled light rays | Tight 2-shot: `lav` (`x=380`, `sitCross`, `smile`, steady eyes) & `kush` (`x=700`, `sitCross`, `calm`), zero flinch | Slow push `1.00→1.14` | `बिना किसी डर के` | Soft wind | — |
| 9 | `01.09a` | `36.23–38.78` | Wonder | `MACRO>ACT` | I | `forest` · Tight crop on `Ashva` head & brow | `Ashva` brow filling frame; gleaming gold `suvarna-patra` plate catching sun glint | Macro push `1.00→1.12` | `सोने का पत्र` | Metallic chime | — |
| 10 | `01.10` | `38.78–42.18` | Action | `ACT` | M | `forest` · Banyan clearing | `lav` (`moves="stand, walk to x 460, hold"`, `proud`, L) grabs `Ashva` (`x=680`, L) reins; horse halts | Snap push on halt | — | Bridle jingle + hoof stop | — |
| 11 | `01.11` | `42.18–44.59` | Action | `MACRO>ACT` | I | `forest` · Tight on banyan trunk (`x=260`) | `kush` hands (`x=460`, `hold`) knotting thick hemp rope tightly around banyan bark | Tight lock + slight shake on knot pull | — | Rope creak SFX | `tree` motif |
| 12 | `01.11a` | `44.59–46.69` | Rage | `ACT>CROWD` | W | `war` · Crimson sky, dust clouds, `Flag`s | Cavalry soldiers (`courtier1`, `courtier2`, `courtier3` in `dim` armour + brown `Ashva` horses, `x=760→540`, L) draw swords | Whip pan L | — | Sword unsheathe + war horn | — |
| 13 | `01.11b` | `46.69–50.11` | Resolve | `ACT` | M | `war` · Banyan edge, ember glow | `lav` (`x=360`, `moves="stand, bow"`, `angry` focus, R) raises bow & draws string taut | Low-angle push `1.00→1.10` | — | Bowstring creak | — |
| 14 | `01.11c` | `50.11–53.04` | Defiance | `CU>ACT` | C | `war` · Darkened spotlight vignette | Extreme CU `lav` (`x=540`, `bow`, fierce eyes over arrow tip, zero blink) | Locked tight CU | `यहीं रुकेगा!` | Breath + bow tension | — |
| 15 | `01.12` | `53.04–56.77` | Impact | `SHOCK>ACT` | M | `war` · Embers + concentric shockwave rings | `lav` & `kush` (`x=280, 420`, `bow`, R) loose glowing arrows; front rank (`courtier1`, `courtier2` at `x=780`) thrown back | Camera shake (5 px) + flash | — | **`whoosh`** + impact thud | Pattern interrupt |
| 16 | `01.12a` | `56.77–60.29` | Echo | `ACT>EST` | W | `war` · Ripples of air over treetops | Bowstring vibration rings expanding from `lav` (`x=340`), `Crow` / birds scattering above canopy | Tilt up slightly | `धनुष की टंकार` | Bow twang reverb | — |
| 17 | `01.13` | `60.29–64.54` | Twist | `ORB-M>ACT` | M | `talk` · Warm amber light, `Dust` | `lav` (`x=340`) & `kush` (`x=740`) stand firm (`proud`); sepia `Orb` (`tint='memory'`, `x=540, y=680`) reveals `ramaKing` (`calm`) | Slow push `1.00→1.08` | `श्रीराम के बेटे` | Deep emotional swell | Pattern interrupt |
| 18 | `01.14` | `64.54–68.90` | Retreat | `CROWD>ACT` | W | `war` · Swirling dust, `Hills` | Front ranks (`courtier1..3` `dim`, `x=680→900`, facing L while backing R) retreating, shields glinting | Pull back `1.08→0.98` | — | Shield clatter + retreating steps | — |
| 19 | `01.15` | `68.90–71.44` | Halt | `ACT>CROWD` | M | `talk` · Cross-fade (`1.0 s`) to warm amber | `shatrughna` (`x=680`, `moves="hold, stand"`, L) lowers sword, raises left hand to halt column behind (`x=860`) | Medium push on `shatrughna` | — | Sword drop + silence cue | — |
| 20a | `01.17` | `71.44–75.15` | Shock | `CU>TWO` | C | `talk` · Spotlight vignette | Tight CU `shatrughna` (`x=540`, `mood='wonder'`, eyes wide, sword hanging loose at side) | Slow push `1.00→1.12` | `भाई की झलक` | Heartbeat thump | — |
| 20b | `01.17` | `75.15–78.85` | Recognition | `CU>TWO` | M | `talk` · Warm amber court-like glow | Over-shoulder two-shot: `shatrughna` (`x=760`, L) staring at `lav` & `kush` (`x=300, 440`, R) | Slow pan L toward boys | — | Soft strings sustain | — |
| 21a | `01.17a` | `78.85–82.77` | Memory | `ORB-M` | C | `talk` · `Orb` (`tint='memory'`) beside `shatrughna` | `shatrughna` (`x=740`, L, `wonder`) + sepia `Orb` (`x=360, y=780, r=240`) showing `rama` face | Push into `Orb` `1.00→1.08` | — | Emotional flute motif | — |
| 21b | `01.17a` | `82.77–86.69` | Memory | `ORB-M` | I | `talk` · Split visual inside `Orb` | `Orb` morphs/overlays `rama`'s brow & eyes over `lav`'s brow & eyes | Gentle glow pulse | `श्रीराम का चेहरा` | Flute resolves | — |
| 22 | `01.18` | `86.69–90.32` | Cliffhanger | `EST>SYMBOL` | W | `forest` · Exact `01.01` `tree` home set | `Ashva` (`x=340`, R) calm beside banyan trunk (`x=180`), `lav` & `kush` (`x=560, 700`) in full light; camera pans R toward empty Ayodhya road | Slow pan R toward road | `अब कौन आएगा?` | Low tanpura + bell decay | Closes `tree` motif |
| 23 | `outro` | `90.32–94.82` | Outro | `OUTRO` | B | `LeelaShortOutro` (`platform: 'yt'` / `'fb'`) | Red curtains close on `Emblem` + Like / Share / Subscribe (or Follow) medallions + `"पूरी कथा चैनल पर"` | Curtain close | `पूरी कथा चैनल पर` | `short_sting.wav` + Knox outro | — |

---

## 5. Audio Plan & Staging Self-Check

- **Music & SFX:** `brand/music/cinematic.wav` ducked under narration; taiko hit at `0.33 s`; temple bell on shloka `8.93 s`; `whoosh` + bow twang at `53.04 s`; sudden drop to low tanpura at `68.90 s` when `shatrughna` halts the army.
- **Self-Check (2026-11-28 Rules):**
  - [x] **Frame 0:** Main characters (`Ashva`, `lav`, `kush`) large + bold title `राम का घोड़ा बाँधा` on mute.
  - [x] **Dimming (no flat silhouettes):** `lav` & `kush` dimmed 70% in `01.01` (`dim` + `#lz-back`), full light once named (`01.10`).
  - [x] **Static holds ≤ 6 s:** `01.04` (`8.71 s`), `01.17` (`7.42 s`), `01.17a` (`7.83 s`) all split into 2 distinct visual stages (`< 4.5 s` each).
  - [x] **ACT > TWO:** Action lines dominate (11+ `ACT` beats vs 1 `TWO` beat).
  - [x] **Motif continuity:** `tree` (banyan + bound `Ashva`) opens at `01.01`, returns at `01.07–01.08`, `01.11`, and closes at `01.18`.
  - [x] **9:16 Safe Zones:** Faces `x = 200–880`, subtitles `bottom = 290`, title `y = 220–350`.
