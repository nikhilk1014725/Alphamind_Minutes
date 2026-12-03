# Visual Plan: `film-r-lav-kush-s3` (Short 3 — 9:16 `1080x1920`)

**Title:** `Do Balakon Ne Raja Se Apne Pita Ka Naam Chhupaya | Ramayan`  
**Format:** Leela Puppet-Theatre Short (`9:16`, `1080x1920`, `30 fps`)  
**Total Runtime:** `86.68 s` (`82.18 s` voice timeline from `timeline.json` + `4.50 s` `LeelaShortOutro`)  
**Source Film / Related Video:** `film-r-lav-kush`

---

## 1. Thumbnail Face-Off & Frame 0 Cover Brief

### Frame 0 Cover (`0:00` — Instagram / YouTube Shorts Mute Cover)
- **Composition (`1080x1920`):**
  - **Right Elevated Throne (`x = 760, y = 1320`, dais step `160 px` high, facing left):** `ramaKing` (`sitThrone`, `calm` royal posture, **`dim` ~70% brightness, full puppet with warm `#lz-back` rim light — never a flat black silhouette**) since he is only called "राजा" until `01.11`.
  - **Left Foreground (`x = 270` & `x = 450, y = 1480, scale = 1.05`, facing right):** `lav` (clasping a palm-leaf scroll `taadpatra` to his chest, `itemR="none"` + scroll prop) and `kush` (`stand` steady beside him, `itemR="none"`).
  - **Title Plate (Top-Center Safe Zone `y = 220–350, x = 540`):** Bold gold-on-indigo/amber Devanagari plate **`पिता का नाम`** (3 words, clear of throne canopy and crowns).
- **Thumbnail Face-Off Frame (for Shorts Shelf / Custom Cover):**
  - **Exact Frame:** Face-off at `0:51.9` (`01.12`) or Frame 0 crop: `lav` (`x = 270`, resolute eyes, scroll held tight, zero blink) vs `ramaKing` (`x = 790`, glistening eyes, leaning forward from throne, zero blink), sacred `Fire` altar glow between them.
  - **Rim Lighting:** Warm amber court light (`talk`) with `#lz-back` saffron-gold rim, high contrast, zero blink.
  - **Overlay Text (3 bold Roman Hinglish words, does NOT repeat title):** **`KYUN CHHUPAYA NAAM?`** (or **`APNE HI BETE?`**).

---

## 2. Colour / Theme Script, Central Motif & Leela Asset Check

### Theme Progression (`ThemeBackdrop` in `Theme.tsx`)
| Scene | Lines | Time (`s`) | `theme` | Visual Palette & Atmosphere |
|---|---|---|---|---|
| **s1 (Hook & Sabha)** | `01.01–01.04` | `0.35–11.93` | `talk` | Warm amber Naimisha yajna hall light, carved pillars, `HangingDeepas`, floating golden dust. |
| **s1 (Shloka)** | `01.05` | `11.93–20.89` | `divine` | Cross-fade (`1.0 s`) to glowing gold & violet halo disc, sparkles over the two boys. |
| **s2 (Interrogation)** | `01.05a–01.10a` | `20.89–48.88` | `talk` | Warm amber court light with `Fire` (`vedi`) flicker on faces; king remains `dim` 70% on throne. |
| **s3 (Twist & Emotion)** | `01.11–01.14a` | `48.88–67.51` | `talk` | Full golden light breaks onto `ramaKing` at `01.11` when named "श्रीराम"; `Orb` memory + spotlight vignette on trembling hand & glistening eyes. |
| **s4 (The Approach & Close)** | `01.15–01.17` | `67.51–82.18` | `talk` | Warm amber hall held in breathless stillness; `ramaKing` steps down from throne toward `lav` & `kush` with the `scroll` motif returning. |

### Central Visual Motif (`scroll`)
- **Home Picture / Motif:** Palm-leaf scroll (`taadpatra`, `motif: "scroll"`) held by `lav` before the raised throne.
- **Plant & Payoff:**
  - `01.01` (`ACT>CU`): `lav` holds the palm-leaf scroll before the dimmed king on the throne.
  - `01.07` (`ACT>CU`): `lav` clasps the palm-leaf scroll tight to his chest with both hands.
  - `01.17` (`CROWD>EST`): Returns to `01.01` hall framing — now `ramaKing` is in **full light** on his feet facing `lav` & `kush`, the `scroll` still clasped in `lav`'s hands.

### Leela Asset & Preset Check (`Cast.tsx`, `Set.tsx`, `motion/poses.ts`)
- **Existing Cast Used:**
  - `ramaKing` (already in `Cast.tsx` — uses `sitThrone` on raised dais in `01.01–01.14a`, then `stand` / `walk` down dais in `01.15`).
  - `lav`, `kush` (in `Cast.tsx` — pass `itemR="none"` in scene TSX so bows are hidden in the yajna hall; `lav` holds custom `scroll` prop).
  - `valmiki` (already in `Cast.tsx` — override pose to `stand` / lean forward for `01.04` whispering).
  - `sita` (for `01.13` memory `Orb` alongside `babyRama` / young boy likeness).
  - **Unique Crowd Cast (no `xN` clones):** `vasishtha`, `vishvamitra`, `narada`, `lomasha`, `pandit1`, `pandit2` (all seated in `sitCross` in Naimisha assembly rows, each unique).
- **Existing Set Used:**
  - `ThemeBackdrop`, `Ground` (`y = 1480`), `HangingDeepas`, `Fire` (sacrificial yajna `vedi` altar), `Dust`, `Orb` (`tint='memory'`), `Sub` (`bottom = 290`).
- **Missing / Requested Additions for Editor:**
  1. **Palm-leaf Scroll (`taadpatra`) Prop (`01.01`, `01.07`, `01.17`):** `Cast.tsx` has `book` (a bound pothi) but not a narrow tied palm-leaf `taadpatra` scroll. Add a simple SVG `taadpatra` scroll prop in scene TSX (and pass `itemR="none"` to `lav` & `kush` so they don't carry bows into the yajna sabha).
  2. **Raised Throne Dais & Carved Armrest (`01.01`, `01.08`, `01.12a`, `01.15`):** Custom 2-step carved wooden/gold throne dais SVG (`seatY` matching `sitThrone` hip height) + macro hand-on-armrest insert (`01.12a`).
  3. **Yajna Altar (`vedi`) (`01.02`, `01.07a`):** Low brick-and-gold altar base under `Fire` in `Set.tsx`.

---

## 3. 9:16 Safe-Zone & Pattern Interrupt Schedule

### 9:16 Safe-Zone Spec (`1080x1920`)
- **Top Safe Zone (`y = 220–360`):** Title plate `पिता का नाम` (`01.01`) and Shloka Card (`01.05`).
- **Character Framing (`x = 200–880`, `y = 800–1480`):** Ground at `y = 1480`, throne dais top at `y = 1320` so `ramaKing`'s crown (`~y = 760`) stays well below the top safe zone.
- **Subtitle Safe Zone:** `<Sub bottom={290} size={42} pad={60} />` (≥ 260 px from bottom).

### Pattern Interrupt Schedule (zero static holds > 6 s)
1. **`0:11.9–0:20.9` (`01.05`, `8.96 s`):** Shloka Card (`TEXT`) MUST be split into 2 visual stages (`11.9–16.4 s` Devanagari verse over `lav` & `kush` in `divine` glow; `16.4–20.9 s` gold word-highlight sweep + camera push toward `valmiki` in background) so no hold exceeds 6 s.
2. **`0:28.6` (`01.07a`):** Warm firelight (`Fire` bounce-light) shifts across `lav` & `kush` faces (`EST>CU`).
3. **`0:48.9` (`01.11`):** **Major Visual Reveal** — `ramaKing` transitions from `dim` 70% to **100% full golden light** as his name "श्रीराम" is spoken, while memory `Orb` opens beside `lav` & `kush`.
4. **`0:54.6` (`01.12a`):** Macro insert (`MACRO>ACT`) on `ramaKing`'s trembling fingers gripping the carved throne armrest.

---

## 4. Full Shot Table (One Beat per Line from `timeline.json`)

| Shot | Line | Time (`s`) | Emotion | Pic (`script.json`) | Type | Theme & Set | Cast + `<Actor>` Pose / `moves` + Gaze | Camera | Overlay (≤4 words) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01.01` | `0.35–3.62` | Mystery | `ACT>CU` | M | `talk` · Naimisha hall, `HangingDeepas`, throne dais `x=760` | `ramaKing` (`x=760`, `sitThrone`, `dim` 70%, L), `lav` (`x=280`, `hold` scroll, R), `kush` (`x=440`, `stand`, R) | Push toward `lav` & scroll | `पिता का नाम` (Title) | Deep tanpura + hall chime | Opens `scroll` motif |
| 2 | `01.02` | `3.62–5.77` | Grandeur | `EST` | W | `talk` · Wide yajna sabha, `Fire` altar center | `vasishtha`, `vishvamitra`, `narada`, `lomasha`, `pandit1`, `pandit2` seated (`sitCross`) in rows | Slow pull back | `नैमिष यज्ञ सभा` | Gentle fire crackle | — |
| 3 | `01.03` | `5.77–7.83` | Authority | `CROWD>ACT` | W | `talk` · Low angle toward raised throne | `ramaKing` (`x=540`, `sitThrone`, `dim` 70%, `calm`), sages (`vasishtha`, `narada`) in foreground lower corners | Low crane up | — | Soft brass drone | — |
| 4 | `01.04` | `7.83–11.93` | Secret | `ACT>TWO` | M | `talk` · Ashram corner / memory edge | `valmiki` (`x=340`, leaning slightly, `point`/`bless`, R) whispering to `lav` (`x=620`, L) & `kush` (`x=780`, L) | Medium push `1.00→1.08` | `गुरु की सीख` | Whispering hush | — |
| 5a | `01.05` | `11.93–16.41` | Sacred | `TEXT` | B | `divine` · Gold halo disc, sparkles | `lav` (`x=380`, `fold`, R) & `kush` (`x=700`, `fold`, L) under glowing Devanagari verse | Slow push `1.00→1.05` | Shloka Card: `वाल्मीकेरथ शिष्यौ…` | Temple bell + chant | Pattern interrupt |
| 5b | `01.05` | `16.41–20.89` | Sacred | `TEXT` | B | `divine` · Same set, word-highlight active | Gold highlight sweeps across Sanskrit words; warm halo behind `lav` & `kush` | Continue push `1.05→1.10` | `वाल्मीकि के शिष्य` | Chant resolves | — |
| 6 | `01.05a` | `20.89–22.58` | Poise | `ACT>TWO` | M | `talk` · Polished hall stone | `lav` (`x=240→360`, `walk`, R) & `kush` (`x=140→260`, `walk`, R) walking barefoot before dimmed throne (`x=780`) | Tracking pan R | — | Soft barefoot steps | — |
| 7 | `01.06` | `22.58–25.05` | Silence | `CROWD>CU` | C | `talk` · Sabha rows | `vasishtha` (`x=300`), `vishvamitra` (`x=540`), `lomasha` (`x=780`) in `sitCross`, leaning forward | Slow pan across faces | `सभा में सन्नाटा` | Audio drops to hush | — |
| 8 | `01.07` | `25.05–28.62` | Resolve | `ACT>CU` | C | `talk` · Spotlight on `lav` | `lav` (`x=540`, `hold` scroll with both hands against chest, `calm`, R) | Push to tight CU | — | Crisp palm-leaf rustle | `scroll` motif |
| 9 | `01.07a` | `28.62–34.85` | Warmth | `EST>CU` | C | `talk` · `Fire` altar glow in foreground | Golden firelight flickering over `lav` (`x=380`) & `kush` (`x=700`) calm faces | Slow push `1.00→1.08` | — | Altar flame crackle | Pattern interrupt |
| 10 | `01.08` | `34.85–36.35` | Question | `ACT` | M | `talk` · Raised throne | `ramaKing` (`x=680`, `sitThrone`, `dim` 70%, `moves="sitThrone, point"`, L) lifts one hand to ask | Medium push on king | `किसके बेटे हो?` | Deep court chord | — |
| 11 | `01.09` | `36.35–40.99` | Answer | `CU>TWO` | C | `talk` · Eye-level boys | CU `lav` (`x=420`, `talk=1`, `calm`, R) answers firmly; `kush` (`x=680`, `stand`, R) steady beside him | Slow push `1.00→1.06` | `वाल्मीकि के शिष्य` | Clear chime | — |
| 12 | `01.10` | `40.99–44.02` | Bond | `CU>ACT` | M | `talk` · Tight two-shot | `lav` (`x=420`, `moves="stand, bless"`) places hand on `kush`'s (`x=640`) shoulder, both steady | Gentle push `1.00→1.08` | — | Warm strings | — |
| 13 | `01.10a` | `44.02–48.88` | Secret | `TWO>CU` | C | `talk` · Spotlight vignette | Tight CU `lav` (`x=380`) & `kush` (`x=700`), lips set firm in silence | Locked CU | `नाम नहीं लिया` | Tense string sustain | — |
| 14 | `01.11` | `48.88–51.97` | Twist | `TWO>ORB-M` | M | `talk` · Full golden light reveal | `ramaKing` (`x=760`, `sitThrone`, **full 100% light**), `lav` & `kush` (`x=280, 420`), sepia `Orb` (`x=540, y=680`) of `babyRama` | Snap light-up + push | `उनके अपने पिता` | Emotional swell | Pattern interrupt |
| 15 | `01.12` | `51.97–54.59` | Wonder | `CU>TWO` | C | `talk` · Eye-line on `ramaKing` | CU `ramaKing` (`x=540`, `mood='wonder'`, eyes fixed on the boys) | Slow push `1.00→1.10` | — | Soft flute | — |
| 16 | `01.12a` | `54.59–57.37` | Emotion | `MACRO>ACT` | I | `talk` · Tight on throne armrest | Macro: `ramaKing`'s fingers trembling on the carved gold armrest | Tight macro + micro-shake | — | Subtle tremor swell | Pattern interrupt |
| 17 | `01.13` | `57.37–60.58` | Memory | `ORB-M>CU` | C | `talk` · `Orb` (`tint='memory'`) | Sepia `Orb` (`x=360, y=760, r=240`) holding `sita`'s calm face beside `lav` & `kush` (`x=720`) | Push into `Orb` | `बेटों की झलक` | Tender sitar/flute | — |
| 18 | `01.14` | `60.58–63.68` | Awe | `CROWD>CU` | C | `talk` · Reaction shot | `vasishtha` (`x=280`), `narada` (`x=540`), `pandit1` (`x=800`) watching as cut-in shows `ramaKing`'s glistening eyes | Reaction push | — | Soft chime | — |
| 19 | `01.14a` | `63.68–67.51` | Grief / Love | `CU` | C | `talk` · Darkened spotlight vignette | Extreme CU `ramaKing` (`x=540`, `mood='sad'`, beneath gold crown, lips parted in silence) | Slowest push `1.00→1.08` | `आँखों में नमी` | Breath + low drone | — |
| 20 | `01.15` | `67.51–69.45` | Action | `ACT>CROWD` | M | `talk` · Dais steps | `ramaKing` (`x=760→600`, `moves="sitThrone, stand, walk to x 600"`, `bless`, L) steps down from throne, arms half open | Pull back slightly | — | Soft footsteps | — |
| 21 | `01.15a` | `69.45–72.83` | Suspense | `CROWD>ACT` | W | `talk` · Wide sabha floor | Silent sages (`vasishtha`, `vishvamitra`, `narada`, `lomasha`) watching `ramaKing`'s slow steps | Slow tracking pan L | `साँसें थम गईं` | Heartbeat pulse | — |
| 22 | `01.16` | `72.83–74.84` | Focus | `CROWD` | M | `talk` · Sabha rows | Rows of sages (`pandit1`, `pandit2`, `vasishtha`, `narada`) turning heads as one toward `ramaKing` | Pan across turned heads | — | Subtle rustle | — |
| 23 | `01.16a` | `74.84–77.68` | Steadfast | `TWO>ACT` | M | `talk` · Foreground floor | `lav` (`x=380`, `stand`, R) & `kush` (`x=560`, `stand`, R) shoulder to shoulder, feet planted firm | Low-angle push | — | Firm chord | — |
| 24 | `01.17` | `77.68–82.18` | Cliffhanger | `CROWD>EST` | W | `talk` · Exact `01.01` `scroll` home set | Sabha in **full light**: `ramaKing` (`x=720`, `stand`, L) facing `lav` (`x=300`, holding `scroll`) & `kush` (`x=450`), sages watching | Slow pull back | `श्रीराम क्या कहेंगे?` | Tanpura + temple bell | Closes `scroll` motif |
| 25 | `outro` | `82.18–86.68` | Outro | `OUTRO` | B | `LeelaShortOutro` (`platform: 'yt'` / `'fb'`) | Red curtains close on `Emblem` + Like / Share / Subscribe (or Follow) medallions + `"पूरी कथा चैनल पर"` | Curtain close | `पूरी कथा चैनल पर` | `short_sting.wav` + Knox outro | — |

---

## 5. Audio Plan & Staging Self-Check

- **Music & SFX:** `brand/music/cinematic.wav` soft emotional bed; temple bell on shloka `11.93 s`; audio drops to near-silence at `22.58 s` (`सभा में सन्नाटा`) and `44.02 s`; warm emotional swell at `48.88 s` on Shri Ram's full-light reveal.
- **Self-Check (2026-11-28 Rules):**
  - [x] **Frame 0:** `ramaKing` (dimmed 70%), `lav` & `kush` large + title `पिता का नाम`.
  - [x] **Dimming:** `ramaKing` dimmed 70% until named at `01.11` (`48.88 s`), then 100% full light.
  - [x] **Static holds ≤ 6 s:** `01.05` (`8.96 s`) split into 2 stages (`4.48 s` each).
  - [x] **ACT > TWO:** Action lines dominate (11+ `ACT` beats vs 4 `TWO` beats).
  - [x] **Motif continuity:** `scroll` opens at `01.01`, recurs at `01.07`, closes at `01.17` in full light.
  - [x] **9:16 Safe Zones:** Faces `x = 200–880`, subtitles `bottom = 290`, title `y = 220–350`.
