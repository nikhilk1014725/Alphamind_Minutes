# Visual Plan: `film-r-lav-kush-s4` (Short 4 — 9:16 `1080x1920`)

**Title:** `Do Balakon Ne Ram Ka Sona Thukra Diya | Valmiki Ramayan`  
**Format:** Leela Puppet-Theatre Short (`9:16`, `1080x1920`, `30 fps`)  
**Total Runtime:** `93.24 s` (`88.74 s` voice timeline from `timeline.json` + `4.50 s` `LeelaShortOutro`)  
**Source Film / Related Video:** `film-r-lav-kush`

---

## 1. Thumbnail Face-Off & Frame 0 Cover Brief

### Frame 0 Cover (`0:00` — Instagram / YouTube Shorts Mute Cover)
- **Composition (`1080x1920`):**
  - **Center-Low Foreground (`x = 540, y = 1280`):** A gleaming gold tray (`suvarna-thali`) piled with gold coins (`mudra`), pushed gently back by a small hand (`lav`, `x = 340`).
  - **Left & Right Behind Tray (`x = 310` & `x = 770, y = 1480, scale = 1.04`):** `lav` (`x = 310`, facing R) and `kush` (`x = 770`, facing L), both **`dim` (~70% brightness, full puppet with warm `#lz-back` rim light — never flat black silhouettes)** as they are unnamed in `01.01`.
  - **Title Plate (Top-Center Safe Zone `y = 220–350, x = 540`):** Bold gold-on-crimson Devanagari plate **`सोना ठुकराया`** (2 words, crisp and legible on mute).
- **Thumbnail Face-Off Frame (for Shorts Shelf / Custom Cover):**
  - **Exact Frame:** Face-off at `0:31.6` (`01.08`) or `1:15.3` (`01.15b`): `lav` & `kush` (`x = 290`, chins raised, fists behind backs, zero blink) facing `ramaKing` (`x = 790`, standing, glistening eyes, zero blink), with the untouched gold tray glowing on the floor between them.
  - **Rim Lighting:** Warm golden lamplight (`talk`) + `#lz-back` saffron-gold rim, high contrast, zero blink.
  - **Overlay Text (3 bold Roman Hinglish words, does NOT repeat title):** **`KYUN NAHI LIYA?`** (or **`SITA KAHAN HAI?`**).

---

## 2. Colour / Theme Script, Central Motif & Leela Asset Check

### Theme Progression (`ThemeBackdrop` in `Theme.tsx`)
| Scene | Lines | Time (`s`) | `theme` | Visual Palette & Atmosphere |
|---|---|---|---|---|
| **s1 (Hook & Offering)** | `01.01–01.04a` | `0.35–16.05` | `talk` | Warm amber Naimisha yajna hall, `HangingDeepas`, golden coin reflections, `Dust`. |
| **s1 (Shloka)** | `01.05` | `16.05–26.75` | `divine` | Cross-fade (`1.0 s`) to glowing gold & violet halo disc, sparkles over the gold tray (`TEXT`). |
| **s2 (Refusal)** | `01.06–01.11a` | `26.75–53.96` | `talk` | Warm amber court light; `lav` & `kush` in full light from `01.05`/`01.06` onward, sages rising in disbelief. |
| **s3 (Twist & Stillness)** | `01.12–01.14a` | `53.96–73.57` | `talk` | Memory `Orb` of `ramaKing` (`01.12`); gold tray set on floor, hall frozen in silent firelight (`Fire`). |
| **s4 (Recognition & Close)** | `01.15–01.16` | `73.57–88.74` | `talk` | Spotlight vignette on `ramaKing` rising (`01.15–01.15a`), returning to `gold` tray on the floor (`01.16`) as the Sita question echoes. |

### Central Visual Motif (`gold`)
- **Home Picture / Motif:** Gleaming gold tray (`suvarna-thali`) piled with coins (`motif: "gold"`).
- **Plant & Payoff:**
  - `01.01` (`ACT>CU`): Gold tray pushed back by a small hand in front of dimmed `lav` & `kush`.
  - `01.04` (`MEDAL>ACT`): Gold coins laid out on the tray before the boys after their song.
  - `01.13–01.14` (`ACT>MEDAL`, `MEDAL>ACT`): Attendant lowers the heavy gold tray to the floor; it gleams untouched.
  - `01.16` (`CROWD>SYMBOL`): Returns to `01.01` framing — untouched gold tray on the floor in foreground, `ramaKing` & sages frozen around the question *"सीता कहाँ है?"*

### Leela Asset & Preset Check (`Cast.tsx`, `Set.tsx`, `motion/poses.ts`)
- **Existing Cast Used:**
  - `lav`, `kush` (in `Cast.tsx` — pass `itemR="none"` in scene TSX so bows are hidden in the sabha; `lav` holds `scroll` in `01.11`).
  - `ramaKing` (in `Cast.tsx` — `sitThrone` in `01.03`, `stand` in `01.15–01.16`, `Orb` in `01.12`).
  - **Unique Crowd Cast (no `xN` clones):** `vasishtha`, `vishvamitra`, `narada`, `lomasha`, `pandit1`, `pandit2` (sages), plus `courtier1`, `courtier2`, `courtier3` (royal attendants carrying/lowering the gold tray in `01.11a`, `01.13`).
- **Existing Set Used:**
  - `ThemeBackdrop`, `Ground` (`y = 1480`), `HangingDeepas`, `Fire` (yajna `vedi` altar), `Dust`, `Orb` (`tint='memory'`), `Sub` (`bottom = 290`).
- **Missing / Requested Additions for Editor:**
  1. **Gold Tray & Coins (`suvarna-thali` + `mudra`) Prop (`01.01–01.04a`, `01.13–01.16`):** Custom SVG ornate gold tray with stacked coins & warm specular glint.
  2. **Palm-leaf Scroll (`taadpatra`) Prop (`01.11`):** Same SVG scroll prop as Short 3; pass `itemR="none"` to `lav` & `kush` to hide bows.
  3. **Hands-Behind-Back Pose (`01.07`):** `Figure.tsx` / `poses.ts` doesn't have a dedicated `handsBack` pose; Editor can either use `proud` / `stand` with `shL/shR` angled slightly back in scene TSX or add a small `handsBack` pose override.

---

## 3. 9:16 Safe-Zone & Pattern Interrupt Schedule

### 9:16 Safe-Zone Spec (`1080x1920`)
- **Top Safe Zone (`y = 220–360`):** Title plate `सोना ठुकराया` (`01.01`) and Shloka Card (`01.05`).
- **Character Framing (`x = 200–880`, `y = 820–1480`):** Ground at `y = 1480`, faces in `y = 850–1180`, gold tray at `y = 1280` (hand-off) and `y = 1460` (floor).
- **Subtitle Safe Zone:** `<Sub bottom={290} size={42} pad={60} />` (≥ 260 px from bottom).

### Pattern Interrupt Schedule (zero static holds > 6 s)
1. **`0:16.1–0:26.8` (`01.05`, `10.71 s`):** Shloka Card (`TEXT`) MUST be split into 2 visual stages (`16.1–21.4 s` Devanagari verse over `gold` tray in `divine` glow; `21.4–26.8 s` word-highlight sweep + push to `lav` & `kush` stepping into full light) so no hold exceeds 6 s.
2. **`0:31.6` (`01.08`):** Character dialogue CU (`"इस सोने का हम क्या करेंगे"`) with puzzled brows + audio drop.
3. **`0:46.7–0:54.0` (`01.11a`, `7.26 s`):** Split into 2 visual stages (`46.7–50.3 s` `courtier1` & `courtier2` exchanging bewildered glances; `50.3–54.0 s` pan to `courtier3` & untouched gold tray) so no hold exceeds 6 s.
4. **`0:54.0` (`01.12`):** Twist reveal `TWO>ORB-M` — sepia memory `Orb` of `ramaKing` opens beside `lav` & `kush`.

---

## 4. Full Shot Table (One Beat per Line from `timeline.json`)

| Shot | Line | Time (`s`) | Emotion | Pic (`script.json`) | Type | Theme & Set | Cast + `<Actor>` Pose / `moves` + Gaze | Camera | Overlay (≤4 words) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01.01` | `0.35–3.45` | Defiance | `ACT>CU` | M | `talk` · Naimisha hall, `HangingDeepas` | `lav` (`x=310`, `dim` 70%, R) & `kush` (`x=770`, `dim` 70%, L) behind `suvarna-thali` (`x=540, y=1280`); small hand pushes tray back | Push onto tray & hand | `सोना ठुकराया` (Title) | Metallic tray slide + chime | Opens `gold` motif |
| 2 | `01.02` | `3.45–6.03` | Wonder | `MEDAL>ACT` | I | `talk` · Golden coin shimmer | Rows of gold coins (`mudra`) catching warm `Fire` & `HangingDeepas` light | Slow pan across coins | `सोने की चमक` | Coin jingle shimmer | — |
| 3 | `01.03` | `6.03–8.46` | Command | `CU>ACT` | M | `talk` · Raised throne `x=760` | `ramaKing` (`x=760`, `sitThrone`, `bless` gesture, L) gives order; `courtier1` (`x=420`) holds tray out toward boys | Rack push to tray | — | Court bell | — |
| 4 | `01.04` | `8.46–12.76` | Offering | `MEDAL>ACT` | M | `talk` · Sabha floor `y=1480` | `courtier1` (`x=720`, `kneelHan`, L) sets gold tray down before `lav` (`x=280`) & `kush` (`x=420`) | Low-angle push | `गाने का इनाम` | Tray set down clink | `gold` motif |
| 5 | `01.04a` | `12.76–16.05` | Detail | `MEDAL>MACRO` | I | `talk` · Tight lamp flame + coins | Macro: gold coins on `suvarna-thali` gleaming in flickering oil-lamp light | Slow macro push `1.00→1.12` | — | Warm lamp crackle | — |
| 6a | `01.05` | `16.05–21.40` | Sacred | `TEXT` | B | `divine` · Gold halo disc, sparkles | Gold tray center-low (`x=540`), glowing Devanagari shloka card above | Slow push `1.00→1.05` | Shloka Card: `दीयमानं सुवर्णं…` | Temple bell + chant | Pattern interrupt |
| 6b | `01.05` | `21.40–26.75` | Sacred | `TEXT` | B | `divine` · Word-highlight active | Gold highlight sweeps across `"कुशीलवौ"`; `lav` & `kush` brighten to **100% full light** | Continue push `1.05→1.10` | `कुश और लव` | Chant resolves | — |
| 7 | `01.06` | `26.75–29.99` | Refusal | `ACT` | M | `talk` · Sabha floor | `lav` (`x=340`, R) & `kush` (`x=740`, L) pull both hands cleanly back from the tray | Snap pull back | — | Crisp stillness | — |
| 8 | `01.07` | `29.99–31.63` | Pride | `ACT>CU` | C | `talk` · Tight on posture | `lav` (`x=400`) & `kush` (`x=680`, fists clasped behind backs, chins raised high) | Low-angle push up | — | Firm chord | — |
| 9 | `01.08` | `31.63–35.46` | Innocence | `CU` | C | `talk` · Spotlight vignette | CU `lav` (`x=400`, `talk=1`, `mood='wonder'`) & `kush` (`x=680`, `wonder`), calm puzzled faces | Tight locked CU | `सोने का क्या करेंगे?` | Voice echo + hush | Pattern interrupt |
| 10 | `01.09` | `35.46–38.11` | Poise | `CU>CROWD` | M | `talk` · Over-shoulder toward hall | `lav` & `kush` (`x=280, 420` foreground) lifting eyes from tray toward assembly (`vasishtha`, `narada`) | Tilt up toward crowd | — | Soft strings | — |
| 11 | `01.10` | `38.11–42.08` | Shock | `CROWD>ACT` | W | `talk` · Sabha rows | `vasishtha` (`x=260`), `vishvamitra` (`x=540`), `lomasha` (`x=820`) rising from `sitCross` to `stand` | Pull back `1.06→0.96` | `ऋषि उठ खड़े हुए` | Murmur + robe rustle | — |
| 12 | `01.10a` | `42.08–44.49` | Tension | `CROWD>MEDAL` | M | `talk` · Sabha floor | `narada` (`x=280`) & `pandit1` (`x=780`) glancing down at untouched gold tray (`x=540`) and back | Subtle side-pan | — | Tension pulse | — |
| 13 | `01.11` | `44.49–46.70` | Bond | `ACT>TWO` | M | `talk` · Foreground | `lav` (`x=420`, `hold` `scroll` tight) & `kush` (`x=580`, leaning against `lav`'s shoulder) | Medium push `1.00→1.08` | — | Warm string sustain | — |
| 14a | `01.11a` | `46.70–50.33` | Disbelief | `CROWD>ACT` | M | `talk` · Court attendants | `courtier1` (`x=340`, `wonder`) & `courtier2` (`x=720`, `wonder`) staring at each other beside tray | Push `1.00→1.06` | `दरबारी हैरान` | Whispering hush | — |
| 14b | `01.11a` | `50.33–53.96` | Disbelief | `CROWD>ACT` | C | `talk` · Cut-in to `courtier3` | `courtier3` (`x=540`, `think`, bewildered) looking down at untouched gold tray | Pan down to tray | — | Low drone | — |
| 15 | `01.12` | `53.96–56.15` | Twist | `TWO>ORB-M` | M | `talk` · Reveal | `lav` (`x=300`) & `kush` (`x=460`) beside throne; sepia `Orb` (`x=740, y=720, r=240`) of `ramaKing` | Snap push + `Orb` glow | `श्रीराम के बेटे` | Emotional swell | Pattern interrupt |
| 16 | `01.13` | `56.15–60.22` | Yield | `ACT>MEDAL` | M | `talk` · Sabha floor | `courtier1` (`x=660`, `moves="stand, kneelHan"`, L) lifts heavy tray and sets it gently on floor (`y=1460`) | Tilt down with tray | — | Soft brass thud | `gold` motif |
| 17 | `01.13a` | `60.22–62.02` | Silence | `CROWD` | W | `talk` · Wide frozen hall | `vasishtha`, `vishvamitra`, `narada`, `pandit1`, `pandit2` frozen, every head turned toward floor tray | Locked wide | `सब कुछ थम गया` | Audio cuts to silence | — |
| 18 | `01.13b` | `62.02–66.15` | Sacred | `EST>SYMBOL` | I | `talk` · Yajna `Fire` altar | Sacred `Fire` burning gently in silent pavilion, sparks drifting | Slow push `1.00→1.06` | — | Gentle fire crackle | — |
| 19 | `01.14` | `66.15–70.24` | Contrast | `MEDAL>ACT` | M | `talk` · Floor tray | Untouched gold tray glowing on floor (`x=540`); `lav` & `kush` hands folded (`fold`) away from it | Slow crane up | — | Soft tanpura | `gold` payoff |
| 20 | `01.14a` | `70.24–73.57` | Reflection | `CROWD>CU` | C | `talk` · Warm golden bounce-light | Warm yellow coin-glow reflecting on `vasishtha` (`x=360`) & `narada` (`x=720`) silent faces | Slow pan across faces | — | Subtle chime | — |
| 21 | `01.15` | `73.57–75.32` | Emotion | `ACT` | M | `talk` · Raised throne | `ramaKing` (`x=680`, `moves="sitThrone, stand"`, `mood='sad'`, L) rises slowly from royal seat | Slow push `1.00→1.08` | — | Robe rustle + strings | — |
| 22 | `01.15b` | `75.32–78.12` | Recognition | `CU>TWO` | C | `talk` · Eye-line across hall | `ramaKing` (`x=740`, L) looking straight across hall into `lav` & `kush` (`x=300, 440`, R) eyes | Tight eye-line push | `पहली बार देखा` | Deep emotional chord | — |
| 23 | `01.15a` | `78.12–82.05` | Heartbreak | `CU>ACT` | C | `talk` · Spotlight vignette | Extreme CU `ramaKing` (`x=540`, `mood='sad'`, brimming eyes, parted lips trembling) | Slowest push `1.00→1.10` | — | Breath + soft flute | — |
| 24 | `01.16` | `82.05–88.74` | Cliffhanger | `CROWD>SYMBOL` | W | `talk` · Exact `01.01` `gold` home set | Untouched gold tray on floor (`x=540`), `ramaKing` (`x=760`, standing), `lav` & `kush` (`x=280, 420`), sages turned toward question | Slow pull back | `सीता कहाँ है?` | Tanpura + bell decay | Closes `gold` motif |
| 25 | `outro` | `88.74–93.24` | Outro | `OUTRO` | B | `LeelaShortOutro` (`platform: 'yt'` / `'fb'`) | Red curtains close on `Emblem` + Like / Share / Subscribe (or Follow) medallions + `"पूरी कथा चैनल पर"` | Curtain close | `पूरी कथा चैनल पर` | `short_sting.wav` + Knox outro | — |

---

## 5. Audio Plan & Staging Self-Check

- **Music & SFX:** `brand/music/cinematic.wav` warm court bed; metallic tray slide at `0.35 s`; temple bell at `16.05 s`; audio drops to pure yajna fire crackle at `60.22–66.15 s`; tender flute enters on Shri Ram rising at `73.57 s`.
- **Self-Check (2026-11-28 Rules):**
  - [x] **Frame 0:** `lav`, `kush` (dimmed 70%), and gold tray large + bold title `सोना ठुकराया`.
  - [x] **Dimming:** `lav` & `kush` dimmed 70% until named in `01.05` (`21.40 s`), then 100% full light.
  - [x] **Static holds ≤ 6 s:** `01.05` (`10.71 s`) and `01.11a` (`7.26 s`) both split into 2 distinct visual stages (`< 5.4 s` each).
  - [x] **ACT > TWO:** Action lines dominate (11+ `ACT` beats vs 3 `TWO` beats).
  - [x] **Motif continuity:** `gold` (gold tray) opens at `01.01`, recurs at `01.04`, `01.13–01.14`, closes at `01.16`.
  - [x] **9:16 Safe Zones:** Faces `x = 200–880`, subtitles `bottom = 290`, title `y = 220–350`.
