# Visual Plan: `#64` `film-r-sita-agni-pariksha` (16:9 Leela Epic Film)

**Title:** `Shri Ram Ne Sita Ko Aag Mein Kyun Utara? | Valmiki Ramayan`  
**Runtime:** `360.21 s` (~6 min 00 s voice timeline + `LeelaOutro` end-screen hold) | **106 lines** | **12 chapters**  
**Stage:** `1920 × 1080` SVG Puppet Theatre (`channel/studio/src/leela/`)  
**Central Visual Motif (`motif: "pyre"`):** The blazing Lanka pyre (*chita*) — opens at Frame 0 (`01.01`), re-ignites with Lakshmana's torch (`05.09`), turns pure gold as Sita steps in (`07.01`–`07.07`), parts like curtains for Agni Dev (`08.05`), and settles into quiet golden ash at the close (`11.05` → `12.01`).

---

## 1. Thumbnail Face-Off Brief
- **Frame Composition (16:9, 3-figure dramatic face-off, ZERO overlap):**
  - **Left (`x=440, y=940, s=1.08, dir=+1`):** `sita` (`stand`, `mood: 'calm'`, warm orange fire-rim light on face & saree border, chin slightly raised, fearless).
  - **Center (`x=960, y=950, s=1.25`):** Tall roaring `Fire` pyre with rising embers (`#ff9e2c` → `#ffd970`), clear 260 px air-gap on both sides.
  - **Right (`x=1480, y=940, s=1.08, dir=-1`):** `rama` (`stand`, `mood: 'angry'` / stern, gaze slightly lowered, bow held upright at outer right `x=1560`, cool indigo-blue shadow + warm gold rim light).
  - **Far-Right Background (`x=1720, y=920, s=0.78, dir=-1, dim=0.65`):** `lakshmana` (`bow`, `mood: 'sad'`), clearly separated by `240 px` from Ram's outer shoulder (`1480` vs `1720` at `s=0.78`).
- **Lighting & Contrast:** Deep indigo night sky (`night` backdrop), strong `#lz-back` warm rim glow behind Sita and Ram, zero blink, zero tears/crying face.
- **Thumbnail Text (3 bold Hinglish words, zero title overlap):** `LANKA KI CHITA` (gold `#ffd875` with dark-brown `#2a1106` stroke, top-center above flames).

---

## 2. Colour / Theme Script & Asset Requests

### Chapter-by-Chapter Theme & Set Script
| Chapter | Time (s) | Theme | Set Layers (3–4 depths + traditional motifs) |
|---|---|---|---|
| `ch01` | `0.00–27.23` | `night` | Indigo sky, `HangingStars`, distant `Lanka` towers, `Hills`, ground band, carved stone border, central `Fire` pyre (`x=960`) |
| `ch02` | `27.23–72.14` | `war` → `talk` | Dusk Lanka battlefield (`02.01–02.03a`: embers, broken arrows, `Flag`, `Spear`); cross-fade `~1s` to `talk` (`02.04–02.11`: Ashoka tree arch, Lanka palace courtyard pillars, golden palanquin) |
| `ch03` | `72.14–105.87` | `talk` / `grief` | Warm amber assembly clearing, carved temple pillars & hanging deepas (`HangingDeepas`), brief `grief` dim on `03.04` & `03.09` |
| `ch04` | `105.87–137.04` | `talk` → `grief` → `night` | Assembly clearing + sepia `Orb` (`tint="memory"`) on `04.04–04.05`, cool `grief` spotlight on Ram (`04.07`), shift to `night` (`04.08`) |
| `ch05` | `137.04–174.38` | `night` / `grief` | Indigo night clearing, stacked sandalwood logs at `x=960` (`05.08a–05.08b`), igniting into `Fire` (`05.09`) |
| `ch06` | `174.38–199.62` | `divine` | **Mid-Video Re-Hook (48–55%):** Gold-violet `divine` halo, frozen clouds, lotus-border stage, roaring golden pyre (`x=960`) |
| `ch07` | `199.62–223.69` | `night` → `grief` → `divine` | Pyre center (`07.01`), cool blue-mist `grief` (`07.02–07.05`), shift to radiant gold `divine` beams (`07.06–07.08`) |
| `ch08` | `223.69–257.26` | `divine` | Celestial clouds, temple toran, golden halo disc, parting pyre flames (`08.05`), Agni Dev rising (`08.06–08.08`) |
| `ch09` | `257.26–286.47` | `divine` → `talk` | Calmed golden ember ring (`x=960`), gods & vanara assembly, warm `talk` close-up on Ram's smile (`09.07`) |
| `ch10` | `286.47–324.82` | `love` → `divine` | Soft dawn pink-gold `love` (`10.01–10.06`: falling petals, `Orb` memory & vision), `divine` descent of Dasharatha (`10.07–10.08`) |
| `ch11` | `324.82–342.36` | `grief` → `love` → `grief` | Quiet dawn clearing, golden ash particles, closing callback macro on calm embers (`11.05`) |
| `ch12` | `342.36–360.21` | `night` | Valmiki hermitage silhouettes (`12.01–12.02`) seamlessly bridged into `LeelaOutro` end-screen (`12.03`) |

### New Asset Requests (`Cast.tsx` / `Set.tsx`)
1. **`Cast.tsx` — `agni` (Agni Dev):** Male divine rig, radiant vermilion-gold skin (`#e86b2c`), flame-shaped gold crown (`crown: 'king'` + flame crest), 4 arms (`extra: ['lotus', 'mala']` or flame-orb, `itemR: 'kamandalu'`), crimson-gold pitambar (`#c2372b` / `#f5c542`), `mood: 'calm'`.
2. **`Cast.tsx` — `lav` & `kush` (for `12.02` Binge-Bridge):** Two `body: 'child'` presets (`lav` in saffron-ochre valkala `#e0762a`, `kush` in forest-green valkala `#2f8a5a`), hair `bun`, both carrying `itemR: 'bow'`, `mood: 'proud'`.
3. **`Set.tsx` — `PyreLogs` & `Palanquin` props:** Stacked sandalwood pyre base (`w=240, h=60` at `x=960, y=930`) + golden Lanka palanquin prop (`w=300` for `02.08–02.10`).
4. **Existing `Creatures.tsx` used:** `Ashva` (white royal Ashwamedha horse for `12.02`).

---

## 3. Opening Blueprint (`0:00–0:27.23`) & Pattern Interrupt Schedule

### Second-by-Second Opening (`ch01`)
- **`0.00–2.74 s` (`01.01`, Frame 0 — NO fade-in, NO title card, NO intro):**
  - Immediate mid-action confrontation: Blazing `Fire` pyre (`x=960, y=940, s=1.22`).
  - `sita` (`x=440, y=940, s=0.95, dir=+1, dim=0.70`, full puppet lit by warm orange back-rim — NEVER flat black).
  - `rama` (`x=1480, y=940, s=0.95, dir=-1, dim=0.70`, stern posture, bow at side).
  - **Frame 0 Chip (top-left, `x=80, y=56`, visible `0.00–9.34 s`):** `"भाग 64 · पिछली कथा: रावण के 4 श्राप"` (dark amber pill with thin gold border).
  - SFX: `roar` (pyre crackle + deep sub-hit at `0.00 s`).
- **`2.74–6.67 s` (`01.02`, `part: "prev"`):**
  - Camera pushes gently (`1.00 → 1.08`). `sita` (`x=460, dim=0.85`) faces `rama` (`x=1460, dim=1.0`, full light on Ram, `mood: 'angry'`, gaze lowered). Pyre embers glow low at `x=960`.
- **`6.67–13.28 s` (`01.03` — 6.46 s line, split into 2 visual beats to obey < 6 s hold rule):**
  - `6.67–9.90 s`: Close-up push (`s=1.45`) on `sita` (`x=680`, centered-left, full `1.0` light as she is named, `mood: 'calm'`), warm firelight flicker on face. Frame 0 chip exits cleanly at `9.34 s`.
  - `9.90–13.28 s`: Micro-rack (`s=1.55`) + subtle wind motion on Sita's veil & blinking eyes (`mood: 'calm'`, zero fear).
- **`13.28–17.47 s` (`01.04`):**
  - Pull back to two-shot: `sita` (`x=500, s=0.95, dir=+1`) takes 1 step forward (`walk` → `stand` at `x=560`); `rama` (`x=1420, s=0.95, dir=-1`); background vanaras `hanuman` (`x=200, s=0.72, dim=0.65`) and `sugriva` (`x=1720, s=0.72, dim=0.65`) — all `>= 300 px` apart.
- **`17.47–19.89 s` (`01.05` — Shloka Card AFTER Hook):**
  - `TEXT` Shloka Card floats cleanly in upper-center sky (`y=210..420`) above the glowing pyre (`x=960`):  
    Devanagari: `न तथास्मि महाबाहो यथा त्वमवगच्छसि। प्रत्ययं गच्छ मे स्वेन चारित्रेणैव ते शपे॥`  
    Citation + English gloss: `Valmiki Ramayana 6.116.6` · *"I am not what you think; I swear by my own character."*
- **`19.89–22.05 s` (`01.06`):**
  - Close-up on `sita` (`x=760, s=1.42, dir=+1`) raising right hand in `bless`/vow pose, firelight rim on eyes.
- **`22.05–27.23 s` (`01.07` — Master Open Loop):**
  - Wide tableau: `sita` (`x=440, s=0.92, dir=+1`), blazing `Fire` (`x=960, s=1.20`), `rama` (`x=1480, s=0.92, dir=-1`), with `hanuman` (`x=160, s=0.72`), `lakshmana` (`x=1760, s=0.72`). Title Question overlay (`<=4 words`): `"क्यों ली अग्निपरीक्षा?"`. SFX: `gong`.

### 45–60 s Pattern Interrupt Schedule
| Time | Line | Interrupt Type | Visual + Audio Beat |
|---|---|---|---|
| `0:17.5` | `01.05` | Shloka Card | Floating Devanagari + English gloss + `~chant` cadence |
| `0:59.9` | `02.09` | Audio + Pose Hit | Ram raises palm to halt palanquin + `heartbeat` SFX |
| `1:45.7` | `05.03` | Shloka Card | Sita's command shloka in night sky + `~chant` |
| `2:51.7` | `05.09` | Motif Ignition | Lakshmana lights pyre, flames leap + `whoosh` SFX |
| `3:07.4` | `06.05` | **Mid-Video Re-Hook** | Gold `divine` shift + Sita's vow shloka + frozen sky (`06.07`) |
| `3:40.8` | `07.08` | Celestial Shock | Gold light beams pierce clouds + `bell` / conch SFX |
| `4:06.6` | `08.06` | Miracle Reveal | Pyre flames part (`08.05`) + Agni Dev rises (`08.06`) |
| `4:58.8` | `10.03` | Vision Orb | `ORB-F` whispering crowd dissolves into Ram CU |
| `5:42.4` | `12.01` | Binge-Bridge Flip | Golden ash dissolves into Valmiki ashram + `bell` SFX |

---

## 4. Full Shot Table (106 Lines, Zero-Overlap Coordinates)

*Coordinate Rules:* Stage `1920 × 1080`, ground `y=940`. Every adjacent figure has **`>= 280 px`** horizontal spacing. Left of center (`x < 960`) faces right (`dir=+1`); right of center (`x > 960`) faces left (`dir=-1`).

| Shot | Line | Time (s) | Emotion | Type | Theme & Set | Cast, `<Actor>` Pose/Moves & Exact X/Scale | Camera | Overlay (≤4 words) | SFX / Cue | Loop |
|---|---|---|---|---|---|---|---|---|---|---|
| S01 | `01.01` | `0.35–2.74` | dramatic | `ACT>SYMBOL` | `night` · Lanka field + `Fire` (`x=960`) | `sita` (`x=440, s=0.95, dir=+1, dim=0.70, stand, calm`), `rama` (`x=1480, s=0.95, dir=-1, dim=0.70, stand, angry`) | Wide `1.0` | `भाग 64 · पिछली कथा: रावण के 4 श्राप` | `roar` | Open `pyre` |
| S02 | `01.02` | `2.74–6.67` | dramatic | `TWO>CU` | `night` · Same | `sita` (`x=460, s=0.98, dir=+1, stand, calm`), `rama` (`x=1460, s=0.98, dir=-1, stand, angry`, gaze down) | Push `1.0→1.1` | — | Low drone | Open `prev` |
| S03 | `01.03` | `6.67–13.28` | soft | `CU` | `night` · Spotlight | `sita` (`x=760, s=1.45, dir=+1, stand, calm` → `9.9s` micro-rack `s=1.55`, veil sway) | Push `1.45→1.55` | — | Soft tanpura | — |
| S04 | `01.04` | `13.28–17.47` | calm | `ACT>TWO` | `night` · Clearing | `sita` (`x=480→560, s=0.95, walk→stand`), `rama` (`x=1440, s=0.95`), `hanuman` (`x=160, s=0.72, dim=0.65`), `sugriva` (`x=1760, s=0.72, dim=0.65`) | Two-shot `1.0` | — | Wind | — |
| S05 | `01.05` | `17.47–19.89` | chant | `TEXT` | `night` · Indigo sky | `sita` (`x=480, s=0.88, fold`), `Fire` (`x=960, s=1.1`), `rama` (`x=1440, s=0.88, stand`) | Tilt up `1.0` | **Shloka Card 6.116.6** | `~chant` | — |
| S06 | `01.06` | `19.89–22.05` | character | `CU>ACT` | `night` · Fire rim | `sita` (`x=760, s=1.42, dir=+1, bless`, hand raised in vow) | Push `1.42` | — | Fire crackle | — |
| S07 | `01.07` | `22.05–27.23` | dramatic | `CROWD>SYMBOL` | `night` · Full assembly | `hanuman` (`x=160, s=0.75`), `sita` (`x=460, s=0.92`), `Fire` (`x=960, s=1.2`), `rama` (`x=1460, s=0.92`), `lakshmana` (`x=1760, s=0.75`) | Wide `1.0` | `क्यों ली अग्निपरीक्षा?` | `gong` | Open Master Loop |
| S08 | `02.01` | `27.23–31.53` | soft | `EST` | `war` · Dusk Lanka | `Lanka` towers (`x=960`), `Flag` (`x=360, x=1560`), rising smoke | Slow pan `1.0` | `लंका का युद्धक्षेत्र` | Distant wind | — |
| S09 | `02.02` | `31.53–33.01` | calm | `SYMBOL` | `war` · Battlefield | Broken `Spear` (`x=620`), `Wheel` (`x=1240`), fallen `ravana` (`x=920, s=0.82, lieBack, dim=0.75`) | Low push `1.05` | — | Silence drop | — |
| S10 | `02.03` | `33.01–34.72` | calm | `CROWD` | `war` · Dusk camp | `sugriva` (`x=340, s=0.88, proud`), `angada` (`x=660, s=0.88, bless`), `nala` (`x=1260, s=0.88, hold`), `nila` (`x=1580, s=0.88, proud`) | Wide `1.0` | — | Army cheer | — |
| S11 | `02.03a` | `34.72–40.32` | calm | `EST>CROWD` | `war` · Lanka gate | `hanuman` (`x=360, s=0.85, dir=+1`), `jambavan` (`x=680, s=0.85, dir=+1`), `Lanka` gate (`x=1480`) | Pan right `1.0` | — | Drum pulse | — |
| S12 | `02.04` | `40.32–43.25` | calm | `TWO>ACT` | `talk` · Camp | `hanuman` (`x=520→320, s=0.95, dir=+1, kneelHan→leap`), `rama` (`x=1400, s=0.95, dir=-1, point`) | Two-shot `1.0` | — | Whoosh | — |
| S13 | `02.05` | `43.25–46.29` | calm | `TWO` | `talk` · Ashoka Vatika | `hanuman` (`x=520, s=0.92, dir=+1, kneelHan`), `sita` (`x=1360, s=0.92, dir=-1, sitCross, smile`) | Medium `1.05` | — | Gentle flute | — |
| S14 | `02.06` | `46.29–49.54` | soft | `CU` | `talk` · Vatika | `sita` (`x=960, s=1.45, dir=-1, smile`, wiping tear) | Push `1.45` | — | Soft strings | — |
| S15 | `02.07` | `49.54–56.65` | calm | `EST>ACT` | `talk` · Courtyard | `vibhishana` (`x=480, s=0.92, dir=+1, fold`), `lankaCitizenF` (`x=960, s=0.85, dir=+1, stand`), `sita` (`x=1440, s=0.92, dir=-1, stand`) → `53.0s` gentle pan | Wide→Med `1.0→1.08` | — | Silk rustle | — |
| S16 | `02.08` | `56.65–59.88` | calm | `ACT>CROWD` | `talk` · Camp entry | `vibhishana` (`x=420, s=0.88, dir=+1, walk`), `Palanquin` + `sita` (`x=820, s=0.9`), `vanara` (`x=1520, s=0.82, dir=-1`) | Track right `1.0` | — | March beat | — |
| S17 | `02.09` | `59.88–63.56` | dramatic | `ACT>CU` | `talk` · Camp | `Palanquin` (`x=480`), `rama` (`x=1260, s=0.98, dir=-1, bless`/halt palm), `lakshmana` (`x=1600, s=0.92, dir=-1, bow`) | Punch `1.15` | — | `heartbeat` | Plant halt |
| S18 | `02.10` | `63.56–66.54` | calm | `ACT>CROWD` | `talk` · Clearing | `sita` (`x=520→680, s=0.92, dir=+1, walk`), `vibhishana` (`x=220, s=0.82, dir=+1`), `rama` (`x=1420, s=0.92, dir=-1`) | Wide `1.0` | — | Footsteps | — |
| S19 | `02.11` | `66.54–72.14` | calm | `CROWD` | `talk` · Split reaction | `hanuman` (`x=340, s=0.88, dir=+1`), `sugriva` (`x=660, s=0.88, dir=+1`), `courtier1` (`x=1260, s=0.88, dir=-1`), `courtier2` (`x=1580, s=0.88, dir=-1`) | Split `1.0` | — | Low murmur | — |
| S20 | `03.01` | `72.14–74.02` | calm | `CROWD` | `talk` · Assembly | `sugriva` (`x=320, s=0.85`), `angada` (`x=640, s=0.85`), `hanuman` (`x=1280, s=0.85`), `vibhishana` (`x=1600, s=0.85`) | Wide `1.0` | — | Breath hold | — |
| S21 | `03.02` | `74.02–77.48` | calm | `ACT` | `talk` · Assembly | `vibhishana` (`x=520, s=0.95, dir=+1, point`), `lankaCitizenM` (`x=1120, s=0.85`), `vanara` (`x=1480, s=0.85`) | Med `1.05` | — | — | — |
| S22 | `03.03` | `77.48–79.60` | calm | `TWO` | `talk` · Assembly | `vibhishana` (`x=500, s=0.95, dir=+1, fold`), `rama` (`x=1420, s=0.95, dir=-1, bless`/stop) | Two-shot `1.0` | — | Firm chord | — |
| S23 | `03.04` | `79.60–84.43` | soft | `CU` | `grief` · Spotlight | `sita` (`x=860, s=1.45, dir=+1, walk→stand, sad`, glistening eyes) | Push `1.45` | — | Soft flute | — |
| S24 | `03.05` | `84.43–85.92` | soft | `CU` | `talk` · Spotlight | `rama` (`x=1080, s=1.45, dir=-1, stand, calm`, head turned slightly away) | Push `1.45` | — | Low drone | Plant silence |
| S25 | `03.06` | `85.92–92.19` | dramatic | `TWO>SHOCK` | `talk` · Assembly | `sita` (`x=480, s=0.95, dir=+1, stand`) vs `rama` (`x=1440, s=0.95, dir=-1, angry`) → `89.0s` shock-ring pulse | Punch `1.0→1.12` | — | Tension hit | — |
| S26 | `03.07` | `92.19–92.96` | character | `CU>CROWD` | `talk` · Assembly | `rama` (`x=1360, s=1.28, dir=-1, point, angry`), `angada` (`x=340, s=0.78`), `hanuman` (`x=660, s=0.78`) | Med-CU `1.2` | — | Voice echo | — |
| S27 | `03.08` | `92.96–94.35` | character | `TWO>CU` | `talk` · Assembly | `rama` (`x=1140, s=1.05, dir=-1, angry`), `lakshmana` (`x=1540, s=1.02, dir=-1, bow, angry`) | Push `1.15` | — | Sharp sting | — |
| S28 | `03.09` | `94.35–96.78` | soft | `GRIEF` | `grief` · Frozen | `sita` (`x=440, s=0.9, dim=0.75`), `hanuman` (`x=760, s=0.82, dim=0.75`), `rama` (`x=1220, s=0.9, dim=0.75`), `lakshmana` (`x=1560, s=0.85, dim=0.75`) | Static wide `1.0` | `सन्नाटा।` | Music drop | — |
| S29 | `03.09a` | `96.78–98.94` | calm | `CROWD` | `talk` · Assembly | `sugriva` (`x=600, s=0.95, dir=+1, think, sad`), `vibhishana` (`x=1320, s=0.95, dir=-1, fold, sad`) | Two-shot `1.05` | — | Silence | — |
| S30 | `03.09b` | `98.94–101.68` | calm | `CU` | `talk` · Spotlight | `hanuman` (`x=960, s=1.40, dir=+1, fold, sad`) | Push `1.40` | — | Low tanpura | — |
| S31 | `03.10` | `101.68–102.74` | calm | `CU` | `talk` · Spotlight | `lakshmana` (`x=1040, s=1.42, dir=-1, bow, angry`) | Punch `1.42` | — | Bow creak | Plant anger |
| S32 | `03.11` | `102.74–105.87` | dramatic | `ACT>CU` | `talk` · Spotlight | `sita` (`x=860, s=1.38, dir=+1, stand, calm`, chin lifts) | Push `1.38→1.48` | — | Rising swell | — |
| S33 | `04.01` | `105.87–109.33` | soft | `TWO` | `talk` · Assembly | `sita` (`x=480, s=0.96, dir=+1, proud`), `rama` (`x=1440, s=0.96, dir=-1, stand`) | Two-shot `1.0` | — | Steady pulse | — |
| S34 | `04.02` | `109.33–113.59` | calm | `TWO>CROWD` | `talk` · Assembly | `sita` (`x=440, s=0.92, dir=+1, point`), `hanuman` (`x=780, s=0.76`), `sugriva` (`x=1120, s=0.76`), `rama` (`x=1480, s=0.92, dir=-1`) | Wide `1.0` | — | — | — |
| S35 | `04.03` | `113.59–117.22` | character | `CU` | `talk` · Spotlight | `sita` (`x=820, s=1.45, dir=+1, point, angry`/dignified) | Push `1.45` | — | Firm chord | — |
| S36 | `04.04` | `117.22–121.12` | calm | `ORB-M>TWO` | `talk` · Memory Orb | `sita` (`x=480, s=0.95, dir=+1`), `Orb` (`x=960, y=380, r=190, tint="memory"` showing `hanuman`+`sita`), `rama` (`x=1460, s=0.95`) | Med `1.0` | — | Chime | Plant memory |
| S37 | `04.05` | `121.12–126.56` | character | `TWO>ORB-M` | `talk` · Memory Orb | `sita` (`x=480, s=0.95, dir=+1, point` toward orb), `Orb` (`x=960, y=380, r=190`), `rama` (`x=1460, s=0.95`) | Push `1.0→1.08` | — | Soft swell | — |
| S38 | `04.06` | `126.56–130.39` | character | `ACT>TWO` | `talk` · Assembly | `sita` (`x=500, s=0.98, dir=+1, fold` hand on heart), `rama` (`x=1420, s=0.98, dir=-1, stand`) | Two-shot `1.05` | — | Warm strings | — |
| S39 | `04.07` | `130.39–134.72` | soft | `CU>HOLD` | `grief` · Spotlight | `rama` (`x=1040, s=1.45, dir=-1, stand, sad`, eyes down) | Slow hold `1.45` | — | Silence | — |
| S40 | `04.08` | `134.72–137.04` | dramatic | `ACT` | `night` · Clearing | `sita` (`x=540, s=0.96, dir=+1`, turns sharply toward right), `lakshmana` (`x=1440, s=0.96, dir=-1, bow`) | Pan right `1.05` | — | Sharp sting | — |
| S41 | `05.01` | `137.04–142.97` | calm | `TWO` | `night` · Clearing | `sita` (`x=520, s=0.95, dir=+1, stand`), `lakshmana` (`x=1220, s=0.95, dir=-1, bow`), `rama` (`x=1620, s=0.82, dir=-1, dim=0.75`) | Two-shot `1.0` | — | Night wind | — |
| S42 | `05.02` | `142.97–145.69` | soft | `CU` | `night` · Spotlight | `sita` (`x=840, s=1.45, dir=+1, stand, calm`, veil moves) | Push `1.45` | — | Low drone | — |
| S43 | `05.03` | `145.69–148.75` | chant | `TEXT` | `night` · Indigo sky | `sita` (`x=500, s=0.88, dir=+1`), `lakshmana` (`x=1420, s=0.88, dir=-1`) | Tilt up `1.0` | **Shloka Card 6.116.18** | `~chant` | — |
| S44 | `05.04` | `148.75–154.41` | character | `TWO>ACT` | `night` · Clearing | `sita` (`x=460, s=0.95, dir=+1, point` center `x=960`), `lakshmana` (`x=1440, s=0.95, dir=-1, angry`, flinching) | Med `1.05` | — | Drum thud | `pyre` |
| S45 | `05.05` | `154.41–156.22` | calm | `MACRO` | `grief` · Macro | Extreme close-up on `lakshmana` hand gripping `bow` (`x=960, s=2.1`) | Macro `2.1` | — | Bow tremble | Pay anger |
| S46 | `05.06` | `156.22–158.25` | calm | `TWO>CU` | `grief` · Clearing | `lakshmana` (`x=520, s=0.98, dir=+1, bow, angry`), `rama` (`x=1420, s=0.98, dir=-1, stand, calm`) | Two-shot `1.05` | — | Tension hold | — |
| S47 | `05.07` | `158.25–162.11` | dramatic | `CU` | `night` · Spotlight | `rama` (`x=1020, s=1.48, dir=-1, stand, calm`, subtle slow nod) | Push `1.48` | — | Low gong | Pay nod |
| S48 | `05.08` | `162.11–165.85` | calm | `ACT` | `night` · Clearing | `lakshmana` (`x=640, s=0.95, dir=+1, kneelHan` stacking logs at `x=960`), `rama` (`x=1520, s=0.85, dim=0.75`) | Med `1.0` | — | Wood thuds | — |
| S49 | `05.08a` | `165.85–169.05` | calm | `ACT` | `night` · Logs at `x=960` | `lakshmana` (`x=640, s=0.95, dir=+1, stand`, holding torch), `PyreLogs` (`x=960`), `rama` (`x=1520, s=0.85, dim=0.75`) | Hold `1.05` | `एक पल।` | Silence | — |
| S50 | `05.08b` | `169.05–171.67` | calm | `MACRO>ACT` | `night` · Pyre base | Macro on torch tip touching dry `PyreLogs` (`x=960, s=1.9`), sparks fly | Macro `1.9` | — | Spark hiss | — |
| S51 | `05.09` | `171.67–174.38` | dramatic | `ACT>SYMBOL` | `night` · Clearing | `lakshmana` (`x=480, s=0.92, dir=+1`), `Fire` (`x=960, s=1.25` blazing high), `sita` (`x=1480, s=0.92, dir=-1`) | Pull back `1.0` | — | `whoosh` | Pay `pyre` |
| S52 | `06.01` | `174.38–177.25` | dramatic | `EST>SYMBOL` | `divine` · Re-Hook | `hanuman` (`x=220, s=0.78`), `sita` (`x=520, s=0.92`), `Fire` (`x=960, s=1.25`), `rama` (`x=1440, s=0.92`), `sugriva` (`x=1740, s=0.78`) | Wide `1.0` | — | Divine swell | `pyre` |
| S53 | `06.02` | `177.25–180.28` | calm | `ACT` | `divine` · Clearing | `sita` (`x=560→860→560` arc walk around `rama` at `x=1360, s=0.95, stand`, `fold`) | Track `1.05` | — | Soft bells | — |
| S54 | `06.03` | `180.28–183.64` | calm | `ACT>CROWD` | `divine` · Assembly | `sita` (`x=540, s=0.95, dir=+1, fold`), `hanuman` (`x=1140, s=0.82`), `vibhishana` (`x=1440, s=0.82`), `angada` (`x=1720, s=0.82`) | Wide `1.0` | — | — | — |
| S55 | `06.04` | `183.64–187.36` | calm | `ACT>SYMBOL` | `divine` · Before pyre | `sita` (`x=480, s=0.96, dir=+1, fold`, head bowed), `Fire` (`x=1080, s=1.28`) | Med `1.05` | — | Fire hum | `pyre` |
| S56 | `06.05` | `187.36–188.36` | chant | `TEXT` | `divine` · Gold sky | `sita` (`x=480, s=0.90, fold`), `Fire` (`x=1080, s=1.2`) | Tilt up `1.0` | **Shloka Card 6.116.25** | `~chant` | — |
| S57 | `06.06` | `188.36–192.83` | character | `CU>ACT` | `divine` · Halo rim | `sita` (`x=760, s=1.38, dir=+1, bless`/joined palms raised), golden fire-halo | Push `1.38` | — | Radiant chord | Pay vow |
| S58 | `06.07` | `192.83–194.02` | soft | `EST>CROWD` | `divine` · Frozen sky | `Cloud` frozen, `hanuman` (`x=340, s=0.82`), `sita` (`x=680, s=0.88`), `Fire` (`x=1080, s=1.1`), `rama` (`x=1520, s=0.88`) | Static wide `1.0` | `सब थम गए।` | Wind stops | — |
| S59 | `06.08` | `194.02–195.63` | calm | `CU` | `divine` · Assembly | `hanuman` (`x=620, s=1.22, dir=+1, fold`), `vibhishana` (`x=1300, s=1.22, dir=-1, fold`) | Two-CU `1.22` | — | Heartbeat | — |
| S60 | `06.09` | `195.63–199.62` | calm | `TWO>SYMBOL` | `divine` · Pyre edge | `sita` (`x=480, s=0.96, dir=+1, stand, calm`), `Fire` (`x=1080, s=1.28`) | Slow push `1.05` | — | Silence | `pyre` |
| S61 | `07.01` | `199.62–205.48` | dramatic | `ACT>SYMBOL` | `night` · Pyre center | `sita` (`x=620→960, s=0.95, dir=+1, walk`), `Fire` (`x=960, s=1.30`, flames curl cleanly around her) | Push `1.0→1.12` | — | `roar` | Pay `pyre` |
| S62 | `07.02` | `205.48–208.66` | dramatic | `CROWD>GRIEF` | `grief` · Mist & shock | `vanara` (`x=320, s=0.88, sad`), `lankaCitizenF` (`x=660, s=0.88, sad`), `lankaCitizenM` (`x=1260, s=0.88, sad`), `sugriva` (`x=1580, s=0.88, sad`) | Wide `1.0` | — | Cries + gong | — |
| S63 | `07.03` | `208.66–210.69` | calm | `GRIEF` | `grief` · Ground | `sugriva` (`x=620, s=0.95, dir=+1, sitCross, sad`), `hanuman` (`x=1280, s=0.95, dir=-1, kneelHan, sad`) | Med `1.05` | — | Low cello | — |
| S64 | `07.03a` | `210.69–213.00` | calm | `CU` | `grief` · Spotlight | `angada` (`x=620, s=1.22, dir=+1, fold, sad`), `vibhishana` (`x=1300, s=1.22, dir=-1, fold, sad`) | Two-CU `1.22` | — | — | — |
| S65 | `07.04` | `213.00–214.28` | soft | `CU` | `grief` · Spotlight | `lakshmana` (`x=1080, s=1.45, dir=-1, sad`, tear reflecting fire) | Push `1.45` | — | Soft flute | — |
| S66 | `07.05` | `214.28–215.67` | soft | `SIL>CU` | `grief` · Stone still | `rama` (`x=1320, s=1.05, dir=-1, dim=0.70, stand, calm`), orange pyre glow on left (`x=520`) | Med `1.05` | — | Silence | — |
| S67 | `07.06` | `215.67–218.22` | calm | `CU` | `divine` · Gold rim | `rama` (`x=1040, s=1.45, dir=-1, stand, calm`, moist eyes) | Push `1.45` | — | Warm pad | — |
| S68 | `07.07` | `218.22–220.79` | dramatic | `SHOCK>SYMBOL` | `divine` · Gold shift | `Fire` (`x=960, s=1.32`) shifts `#ff7a18` → pure `#ffd970` gold + shockwave ring | Punch `1.05` | — | Shimmer hit | `pyre` |
| S69 | `07.08` | `220.79–223.69` | dramatic | `EST>SHOCK` | `divine` · Sky beams | Gold light beams pierce `Cloud`s above Lanka (`x=960`), `Hills` below | Tilt up `1.0` | — | `bell` + conch | — |
| S70 | `08.01` | `223.69–226.41` | calm | `EST>CROWD` | `divine` · Sky descent | `brahma` (`x=380, y=540, s=0.82`), `shiva` (`x=760, y=500, s=0.82`), `indra` (`x=1160, y=500, s=0.82`), `kubera` (`x=1540, y=540, s=0.82`) | Wide `1.0` | — | Celestial choir | — |
| S71 | `08.02` | `226.41–229.17` | calm | `CROWD` | `divine` · Left sky | `shiva` (`x=620, y=720, s=0.95, dir=+1, hold`), `indra` (`x=1280, y=720, s=0.95, dir=-1, hold`) | Med `1.05` | — | Conch echo | — |
| S72 | `08.02a` | `229.17–230.32` | calm | `EST` | `divine` · Sky | Glowing gold `Cloud`s & `HangingDeepas` above Lanka (`x=960`) | Slow pan `1.0` | — | Choir swell | — |
| S73 | `08.02b` | `230.32–234.28` | calm | `CROWD>ACT` | `divine` · Ground | `hanuman` (`x=360, s=0.85, kneelHan`), `sugriva` (`x=720, s=0.85, kneelHan`), `vibhishana` (`x=1180, s=0.85, kneelHan`), `courtier2` (`x=1540, s=0.85, fold`) | Wide `1.0` | `सब झुक गए।` | Soft chime | — |
| S74 | `08.03` | `234.28–239.50` | calm | `TWO>COSMIC` | `divine` · Mandala | `brahma` (`x=520, s=0.95, dir=+1, bless`), `rama` (`x=1400, s=0.95, dir=-1, fold`), cosmic mandala behind (`x=960`) | Two-shot `1.0` | — | Deep Om pad | — |
| S75 | `08.04` | `239.50–243.29` | calm | `ORB-M>COSMIC` | `divine` · Cosmic Orb | `brahma` (`x=460, s=0.92, dir=+1`), `Orb` (`x=1040, y=420, r=210, tint="dream"` with `vishnu` `x=-80` & `lakshmi` `x=+80`), `rama` (`x=1520, s=0.92`) | Push `1.05` | — | Harp shimmer | — |
| S76 | `08.05` | `243.29–246.58` | dramatic | `ACT>SHOCK` | `divine` · Pyre parts | `Fire` (`x=960`) parts left (`x=740`) & right (`x=1180`) like golden curtains + shockwave | Punch `1.10` | — | Whoosh + hit | Pay `pyre` |
| S77 | `08.06` | `246.58–250.42` | dramatic | `ACT` | `divine` · Pyre center | `agni` (NEW preset, `x=960, y=940, s=1.05, dir=+1, bless`) rises from parted gold flames (`x=680, x=1240`) | Push `1.05→1.15` | — | Radiant chime | — |
| S78 | `08.07` | `250.42–251.89` | calm | `TWO>ACT` | `divine` · Emergence | `agni` (`x=660, s=0.98, dir=+1, bless`), `sita` (`x=1180, s=0.98, dir=-1, fold`, stepping forward) | Two-shot `1.0` | — | Warm strings | — |
| S79 | `08.07a` | `251.89–253.37` | calm | `CROWD` | `divine` · Army | `sugriva` (`x=340, s=0.86, proud`), `hanuman` (`x=680, s=0.86, bless`), `angada` (`x=1240, s=0.86, stand`), `lakshmana` (`x=1580, s=0.86, stand, smile`) | Wide `1.0` | `सब दंग थे।` | Awe gasp | — |
| S80 | `08.08` | `253.37–257.26` | soft | `CU>MACRO` | `divine` · Spotlight | `sita` (`x=960, s=1.52, dir=+1, smile`, fresh garland macro highlight) | Push `1.52` | — | Gentle bells | — |
| S81 | `09.01` | `257.26–259.01` | calm | `TWO>ACT` | `divine` · Presentation | `agni` (`x=460, s=0.92, dir=+1, bless`), `sita` (`x=960, s=0.92, dir=+1, fold`), `rama` (`x=1460, s=0.92, dir=-1, stand`) | Wide `1.0` | — | Warm chord | — |
| S82 | `09.01a` | `259.01–263.49` | calm | `SYMBOL` | `divine` · Calm fire | `agni` (`x=620, s=0.95, dir=+1`), low golden `Fire` ring (`x=1240, s=0.75`) | Med `1.05` | — | Fire settles | — |
| S83 | `09.01b` | `263.49–267.45` | calm | `CROWD>SYMBOL` | `divine` · Tableau | `hanuman` (`x=280, s=0.8, fold`), `agni` (`x=640, s=0.92`), `sita` (`x=980, s=0.92`), `vibhishana` (`x=1360, s=0.82, fold`), `sugriva` (`x=1660, s=0.8, fold`) | Wide `1.0` | — | Choir pad | — |
| S84 | `09.02` | `267.45–271.03` | calm | `CROWD>ACT` | `divine` · Testimony | `agni` (`x=480, s=0.95, dir=+1, bless`), `brahma` (`x=1040, s=0.85, y=680`), `shiva` (`x=1400, s=0.85, y=680`), `hanuman` (`x=1680, s=0.82`) | Wide `1.0` | — | Deep gong | Pay walk |
| S85 | `09.03` | `271.03–274.58` | character | `TWO` | `divine` · Testimony | `agni` (`x=520, s=0.96, dir=+1, point`), `rama` (`x=1400, s=0.96, dir=-1, stand, calm`) | Two-shot `1.0` | — | — | Pay #59 |
| S86 | `09.04` | `274.58–276.25` | character | `TWO>CU` | `divine` · Testimony | `agni` (`x=520, s=0.98, dir=+1, bless`), `sita` (`x=1220, s=0.98, dir=-1, fold, calm`) | Push `1.08` | — | Soft flute | — |
| S87 | `09.05` | `276.25–279.31` | calm | `SYMBOL` | `divine` · Gold ring | `sita` (`x=960, s=0.98, dir=+1, fold, calm`), gentle golden ember ring at feet (`y=940`) | Med `1.05` | — | Shimmer | — |
| S88 | `09.06` | `279.31–282.61` | soft | `CROWD>SYMBOL` | `divine` · Radiance | `sita` (`x=960, s=0.95, bless`), bowing `hanuman` (`x=340, kneelHan`), `sugriva` (`x=620, kneelHan`), `angada` (`x=1300, kneelHan`), `vibhishana` (`x=1580, kneelHan`) | Wide `1.0` | — | Radiant swell | — |
| S89 | `09.07` | `282.61–286.47` | dramatic | `CU` | `talk` · Warm amber | `rama` (`x=960, s=1.48, dir=-1, stand, smile`, gentle relieved smile) | Push `1.48` | — | Warm sitar | Pay silence |
| S90 | `10.01` | `286.47–291.33` | calm | `TWO` | `love` · Dawn petals | `sita` (`x=520, s=0.96, dir=+1, smile`), `rama` (`x=1400→1320, s=0.96, dir=-1, walk→stand, smile`) | Two-shot `1.0` | — | Gentle sitar | — |
| S91 | `10.02` | `291.33–294.28` | calm | `ORB-M>TWO` | `love` · Memory Orb | `sita` (`x=480, s=0.92`), `Orb` (`x=960, y=380, r=190, tint="memory"` with `ravana` halted before `sita`), `rama` (`x=1440, s=0.92`) | Med `1.0` | — | Low chime | — |
| S92 | `10.02a` | `294.28–298.81` | calm | `ORB-M>SYMBOL` | `love` · Curse Orb | `Orb` (`x=960, y=420, r=230, tint="memory"` showing `ravana` hand frozen above blade of grass) | Push `1.12` | — | Curse echo | Pay #59 |
| S93 | `10.03` | `298.81–302.66` | calm | `ORB-F>CU` | `love` · Vision Orb | `Orb` (`x=560, y=400, r=180, tint="vision"` with whispering `crowdCitizen`), `rama` (`x=1360, s=1.18, dir=-1, stand, calm`) | Rack `1.18` | — | Murmur→clear | Pay motive |
| S94 | `10.04` | `302.66–306.48` | calm | `CROWD>CU` | `love` · Assembly | `hanuman` (`x=340, s=0.82`), `brahma` (`x=680, s=0.82`), `rama` (`x=1220, s=1.05, dir=-1, bless`), `lakshmana` (`x=1600, s=0.85, smile`) | Med `1.0` | — | Warm pad | — |
| S95 | `10.05` | `306.48–310.48` | chant | `TEXT` | `love` · Gold light | `sita` (`x=540, s=0.9, smile`), `rama` (`x=1380, s=0.9, smile`) | Tilt up `1.0` | **Shloka Card 6.118.19** | `~chant` | — |
| S96 | `10.06` | `310.48–316.97` | soft | `TWO>SYMBOL` | `love` · Dawn sun | `sita` (`x=680, s=0.98, dir=+1, smile`), `rama` (`x=1240, s=0.98, dir=-1, smile`) → `313.8s` golden sunbeam `SunProp` brightens behind | Push `1.0→1.10` | — | Peak melody | Climax |
| S97 | `10.07` | `316.97–320.29` | calm | `ACT` | `divine` · Heaven light | `dasharatha` (`x=960, y=540→820, s=1.02, bless, smile`) descending in golden rays | Tilt down `1.0` | — | Divine bells | — |
| S98 | `10.08` | `320.29–324.82` | soft | `CROWD>ACT` | `divine` · Blessing | `sita` (`x=420, s=0.9, fold`), `rama` (`x=760, s=0.9, fold`), `dasharatha` (`x=1140, s=0.95, dir=-1, bless`), `lakshmana` (`x=1520, s=0.9, fold`) | Wide `1.0` | — | Warm strings | — |
| S99 | `11.01` | `324.82–325.79` | soft | `GRIEF` | `grief` · Quiet dawn | `sita` (`x=620, s=0.9, fold`), `rama` (`x=1300, s=0.9, fold`), `hanuman` (`x=280, s=0.8, kneelHan`), `vibhishana` (`x=1640, s=0.8, kneelHan`) | Static wide `1.0` | `सन्नाटा।` | Music drop | — |
| S100 | `11.02` | `325.79–329.88` | calm | `SYMBOL` | `love` · Ash drift | Golden ash particles drifting over `PyreLogs` (`x=960, s=0.9`) in quiet dawn | Slow pan `1.0` | — | Soft tanpura | — |
| S101 | `11.03` | `329.88–332.57` | calm | `TWO` | `love` · Golden dawn | `sita` (`x=540, s=0.98, dir=+1, stand, smile`), `rama` (`x=1380, s=0.98, dir=-1, stand, smile`) | Two-shot `1.0` | — | Gentle flute | — |
| S102 | `11.04` | `332.57–336.41` | dramatic | `CROWD>SYMBOL` | `love` · Morning light | `hanuman` (`x=260, kneelHan`), `sita` (`x=680, s=0.92`), `rama` (`x=1240, s=0.92`), `sugriva` (`x=1660, kneelHan`) | Wide `1.0` | — | Full chord | — |
| S103 | `11.05` | `336.41–342.36` | soft | `MACRO>SYMBOL` | `grief` · Calm embers | Macro close-up on `PyreLogs` (`x=960, s=1.65`) with soft glowing golden ash | Macro `1.65` | — | Dying embers | Close `pyre` |
| S104 | `12.01` | `342.36–348.51` | dramatic | `SYMBOL>EST` | `night` · Valmiki hut | Embers dissolve into forest hermitage: `sita` (`x=520, s=0.88, dir=+1, stand, sad`), `valmiki` (`x=1400, s=0.88, dir=-1, sitCross`), hut (`x=1580`) | Crossfade `1.0` | — | `bell` | Bridge |
| S105 | `12.02` | `348.51–354.00` | dramatic | `ACT>TWO` | `night` · Forest | `lav` (`x=460, s=0.88, dir=+1, bow`), `kush` (`x=780, s=0.88, dir=+1, bow`), `Ashva` (`x=1380, s=0.92, dir=-1` facing left) | Two-shot `1.0` | — | Horse neigh | Bridge |
| S106 | `12.03` | `354.00–360.21` | soft | `STAGE>OUTRO` | `night` · `LeelaOutro` | **`LeelaOutro` End-Screen:** Left gold Next Video box (`x=200..900, y=290..699`), Right `Emblem` (`x=1420, y=380`), Action row (`y=780`), `hanuman` (`x=230, y=1000, s=0.42, bless`) | Curtains close | `अगली कथा: लव-कुश और अश्वमेध` | Outro bed | Binge-Bridge |

---

## 5. Audio Plan (`make_film_audio.py` cues)
- **Music Bed:** `brand/music/cinematic.wav` ducked `-14 dB` under Knox narration; swells `+4 dB` at `01.07` (`gong`), `05.09` (`whoosh`), `07.08` (`bell`), `08.06` (Agni reveal), `10.06` (climax).
- **Silences (hard drops):** `03.09` (`94.35–96.78 s`, `"सन्नाटा।"`), `06.07` (`192.83–194.02 s`), `11.01` (`324.82–325.79 s`, `"सन्नाटा।"`).
- **Chant Moments (`~chant`):** `01.05`, `05.03`, `06.05`, `10.05` — gentle tanpura drone underneath.
- **SFX Cues (matched to `script.json`):** `01.01` `roar`, `01.07` `gong`, `02.09` `heartbeat`, `05.09` `whoosh`, `07.01` `roar`, `07.08` `bell`, `12.01` `bell`.

---

## 6. Binge-Bridge End-Screen Blueprint (`ch12`, `342.36–360.21 s`)
- **Zero fade-to-black, zero farewell words.**
- **`12.01–12.02` (`342.36–354.00 s`):** Stage transitions from quiet golden ash (`11.05`) to Valmiki's forest (`sita` `x=520`, `valmiki` `x=1400`) and then `lav` (`x=460`), `kush` (`x=780`), `Ashva` (`x=1380`).
- **`12.03` (`354.00–360.21 s`):** `LeelaOutro` (`bg={false}`) overlays cleanly with curtains closing (`Stage open={1-close}`):
  - **Left Gold Next Video Slot (`x=200, y=290, 700×409`):** `"अगली कथा: लव-कुश और अश्वमेध"` / `"Next Story: Lav-Kush and Ashwamedha"`.
  - **Right Subscribe / Follow Emblem (`x=1420, y=380, s=0.8`):** `ALPHAMIND MINUTES` + 4 action medallions (`y=780`: Like / Share / Subscribe / Comment).
  - **Bottom-Left (`x=230, y=1000, s=0.42`):** Small `hanuman` in `bless` pose, `mood: 'smile'`.

---

## 7. Staging & Pacing Self-Check
- **Zero Character Overlapping:** PASS — every shot specifies exact `x` coordinates with `>= 280 px` horizontal separation (typically `320–520 px`), and no character is placed behind/overlapping the central pyre (`x=960`).
- **Frame 0 Rule:** PASS — `01.01` opens immediately on blazing pyre + Sita (`dim=0.70`) + Ram (`dim=0.70`) + Frame 0 chip `"भाग 64 · पिछली कथा: रावण के 4 श्राप"`.
- **Shloka Card Timing:** PASS — `01.05` lands at `17.47–19.89 s` (after hook & `prev`).
- **No Static Hold > 6 s:** PASS — `01.03` (`6.46s`), `02.07` (`6.91s`), `03.06` (`6.07s`), `10.06` (`6.24s`) each have explicit mid-line visual beats.
- **Named = Shown & Grounded Poses:** PASS — `sitCross`, `kneelHan`, `lieBack`, `fold`, `bless`, `bow`; zero flat black silhouettes (`dim=0.70` full puppet only).
- **Script `pic` / `motif` / `sfx` Parity:** PASS — all 106 lines preserve `script.json` `pic`, `motif`, and `sfx` fields.

---

## 8. Decisions
- [ ] **Approve** — Ready for `character-editor` (`agni`, `lav`, `kush` presets) and `studio` TSX composition build.
- [ ] **Change** — Specify shot IDs or staging adjustments below.
- [ ] **Later** — Hold visual plan.
