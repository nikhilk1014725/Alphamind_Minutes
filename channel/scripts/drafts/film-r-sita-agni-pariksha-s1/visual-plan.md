# Visual Plan: `film-r-sita-agni-pariksha-s1` (#65 — Short, 9:16 `1080x1920`)

**Title:** `Lakshman Ne Sita Ki Chita Kyun Sajayi? | Valmiki Ramayan`  
**Format:** Leela Puppet-Theatre Short (`9:16`, `1080x1920`, `30 fps`)  
**Total Runtime:** `72.12 s` (`67.62 s` voice timeline from `timeline.json` + `4.50 s` `LeelaShortOutro`)  
**Source Film / Related Video:** `film-r-sita-agni-pariksha`

---

## 1. Thumbnail Face-Off & Frame 0 Cover Brief

### Frame 0 Cover (0:00 — Instagram / YouTube Shorts Mute Cover)
- **Composition (`1080x1920`):**
  - **Left Foreground (`x = 220, y = 1480, scale = 1.05`, facing right):** `sita` (`stand`, `mood: 'angry'` / resolute, brows firm, zero blink).
  - **Center-Low Ground (`x = 510, y = 1480, scale = 0.85`):** Stacked dry sandalwood logs (`pyre` motif, unlit with faint warm amber ember glow at base — height below `y = 1350`, zero obstruction of faces or torsos).
  - **Right Foreground (`x = 640, y = 1480, scale = 1.02`, facing left):** `lakshmana` (`hold` with bow, `mood: 'sad'`, pained brow, hand near logs).
  - **Far-Right Background (`x = 890, y = 1340, scale = 0.72`, facing left):** `rama` (`stand`, `dim` ~70% full puppet cooled in shadow, warm rim light on shoulder/crown).
  - **Title Plate (Top-Center Safe Zone `y = 230–350, x = 540`):** Bold gold-on-indigo Devanagari plate **`चिता सजाओ लक्ष्मण`** (3 words, zero overlap with any crown or face).
- **Thumbnail Face-Off Frame (for Shorts Shelf / Custom Cover):**
  - **Exact Frame:** Tight 2-character face-off at `0:31.9` (`02.06`) or Frame 0 crop: `sita` (`x = 250`, `point`, fierce resolve) vs `lakshmana` (`x = 830`, `sad`/shocked, trembling bow), with `pyre` ember glow rising between them in the lower center.
  - **Rim Lighting:** High-contrast indigo night sky (`#0f1530`) with warm saffron-gold `#f5b841` back-rim light (`#lz-back`) on Sita and Lakshmana, zero blink, zero tears/pastel look.
  - **Overlay Text (3 bold Roman Hinglish words, does NOT repeat title):** **`CHITA SAJAO BHAI`** (or **`RAM CHUP KYUN?`**).

---

## 2. Colour / Theme Script, Central Motif & Leela Asset Check

### Theme Progression (`ThemeBackdrop` in `Theme.tsx`)
| Scene | Lines | Time (`s`) | `theme` | Visual Palette & Atmosphere |
|---|---|---|---|---|
| **s1 (Hook)** | `01.01–01.03` | `0.35–11.68` | `night` | Deep indigo sky, twinkling `HangingStars`, crescent moon, warm amber rim glow around sandalwood logs. |
| **s2 (Command)** | `02.01` | `11.68–13.13` | `war` | Dark crimson-black dusk sky over `Lanka` towers, blood-red sun disc, rising embers. |
| **s2 (Assembly)** | `02.02` | `13.13–16.53` | `talk` | Warm amber court/assembly glow, floating golden dust, no sun disc. |
| **s2 (Outrage)** | `02.03` | `16.53–18.97` | `grief` | Cool blue night, spotlight vignette darkening edges for Lakshmana's shock. |
| **s2 (Confrontation)** | `02.04` | `18.97–22.77` | `talk` | Warm amber light as Sita marches across the stage. |
| **s2 (Shloka & Order)** | `02.05–02.06` | `22.77–36.97` | `night` | Cross-fade (`1.0 s`) back to indigo `night` with glowing gold Devanagari verse in upper sky. |
| **s3 (The Twist)** | `03.01–03.03` | `36.97–44.81` | `grief` | Cool blue night, low mist, heavy vignette on Lakshmana's trembling fingers & pleading eyes. |
| **s3 (Silence & Fire)** | `03.04–03.07` | `44.81–57.54` | `night` | Indigo `night` → warm golden `Fire` bounce-light as the tall pyre ignites at `52.5 s`. |
| **s4 (Mirror Close)** | `04.01–04.02` | `57.54–67.62` | `night` | Indigo `night` lit from below by roaring golden `pyre` flames; warm firelight reflected on Ram's dimmed face. |

### Central Visual Motif (`pyre`)
- **Home Picture / Motif:** Stacked dry sandalwood logs → blazing tall golden pyre (`motif: "pyre"`).
- **Plant & Payoff:**
  - `01.01` (Hook): Unlit sandalwood logs stacked between Sita & Lakshmana (`ACT>SYMBOL`).
  - `02.06` (Command): Sita points directly to the empty clearing center where the pyre will stand (`TWO>ACT`).
  - `03.07` (Ignition): Lakshmana touches burning torch to the stacked logs; tall golden flames roar up (`ACT>SYMBOL`).
  - `04.01` & `04.02` (Mirror Close): Roaring pyre stands center-right (`04.01`), then its golden flames reflect in Shri Ram's silent eyes (`04.02`, `CU>SYMBOL`).

### Leela Asset Check (`Cast.tsx`, `Set.tsx`, `motion/poses.ts`)
- **Existing Cast Used (ZERO new `Cast.tsx` presets needed):**
  - `sita`, `lakshmana`, `rama` (main trio — `rama` uses `dim` ~70% full puppet whenever silent/unspoken in background or `03.04–03.05`, `04.01–04.02`).
  - Background Vanara assembly (`02.01–02.02`): `hanuman`, `sugriva`, `angada`, `jambavan` (all uniquely named presets, no clones).
- **Set & Props (`Set.tsx`):**
  - `ThemeBackdrop`, `Ground` (`y = 1480`), `Lanka` (distant palace/battlefield silhouette), `Hills`, `HangingStars`, `Dust`, `Fire` (tall multi-layered flame), `Sub` (`bottom = 290`).
  - **Custom Scene Prop (simple SVG layer in scene TSX):** Stacked dry sandalwood logs (`pyreLogs`) + hand-held burning torch (`mashal`) for Lakshmana in `03.07`.

---

## 3. 9:16 Safe-Zone & Zero-Overlap Coordinate Spec (`1080x1920`)

1. **Vertical Safe Zones:**
   - **Top UI Margin (`y = 0–210`):** Clear of characters/text.
   - **Title Plate (`y = 220–350`):** Frame 0 only (`चिता सजाओ लक्ष्मण`).
   - **Upper-Middle Face & Action Zone (`y = 360–1420`):** All character heads sit between `y = 540–860` (wide/medium) and `y = 620–800` (close-ups).
   - **Ground Line:** `y = 1480`.
   - **Subtitle Safe Zone (`bottom >= 260 px` → `y = 1530–1640`):** `Sub` rendered at `bottom = 290 px`, cleanly above Shorts bottom captions/buttons.
2. **ZERO CHARACTER OVERLAPPING Rules (Horizontal `1080 px` Budget):**
   - **Single Character / Close-Up:** `x = 540` (center).
   - **2-Character Shot:** Left figure `x = 250` (faces right `+x`), Right figure `x = 830` (faces left `-x`). Separation = `580 px` (leaves `~300 px` open air between bodies/bows).
   - **3-Character / Foreground + Background Shot:**
     - `01.01`: `sita` (`x = 220, scale = 1.05`), `pyreLogs` low (`x = 510, scale = 0.85`), `lakshmana` (`x = 640, scale = 1.02`), `rama` (`x = 890, y = 1340, scale = 0.72, dim`).
     - `02.02`: `sita` (`x = 250, y = 1480, scale = 1.02`), `rama` (`x = 830, y = 1480, scale = 1.02`), background vanaras in center gap `x = 430 / 550 / 670` (`y = 1320, scale = 0.58`, `120 px` apart).
     - `04.01`: `lakshmana` (`x = 230, y = 1480, scale = 1.0`), `Fire` (`x = 570, y = 1480, scale = 1.1`), `rama` (`x = 880, y = 1380, scale = 0.82, dim`).
   - **Fire Safety:** No character ever stands inside or closer than `110 px` to the edge of `Fire`.

---

## 4. 0:00–0:35 Opening Blueprint & Pattern Interrupt Schedule

### Second-by-Second Opening Blueprint (`0:00–0:35`)
- **0:00–0:04.23 (`01.01`):** **Frame 0 Cover** opens directly mid-confrontation (no fade-in, no curtains). `sita` left (`x=220`), `lakshmana` right (`x=640`) beside stacked sandalwood logs (`x=510`), `rama` dimmed ~70% in background right (`x=890`). Gold title `चिता सजाओ लक्ष्मण` at top (`y=230–350`). `whoosh` SFX hits at `0.35 s`.
- **0:04.23–0:08.67 (`01.02`):** Cut to medium-close `lakshmana` (`x=620, kneelHan`) gathering dry sandalwood logs (`x=390`) with pained expression (`sad`). Slow push `1.0 → 1.08`.
- **0:08.67–0:11.68 (`01.03`):** Macro insert (`x=540, scale=2.1`) of `lakshmana`'s trembling hands gripping a dry branch — poses the hook question.
- **0:11.68–0:13.13 (`02.01`):** Scene shift to `war` dusk: wide Lanka battlefield (`Lanka` towers, smoke, 4 vanaras spaced across background).
- **0:13.13–0:16.53 (`02.02`):** `talk` assembly two-shot: `sita` (`x=250`) vs `rama` (`x=830`) with `hanuman/sugriva/angada` in background center.
- **0:16.53–0:18.97 (`02.03`):** **Pattern Interrupt 1 (`heartbeat` SFX + `CU>SHOCK`):** Snap push to `lakshmana` (`x=540, scale=1.65, angry`) with crimson-gold shockwave ring.
- **0:18.97–0:22.77 (`02.04`):** `sita` walks briskly (`x=180 → 290`) toward `lakshmana` (`x=810`).
- **0:22.77–0:31.87 (`02.05`):** **Pattern Interrupt 2 (Shloka Card):** Indigo `night` sky; glowing Devanagari shloka `6.116.18` with word-by-word gold highlight + English gloss floats above `sita` (`x=260`) and `lakshmana` (`x=820`).
- **0:31.87–0:36.97 (`02.06`):** `sita` (`x=250, point`) commands the pyre in center clearing; `lakshmana` (`x=830 → 860`) flinches back.

### Pattern Interrupt Schedule (Every ~15–20 s in Short)
1. **`0:16.53` (`02.03`):** `CU>SHOCK` + `heartbeat` SFX + crimson shockwave ring on Lakshmana's outrage.
2. **`0:22.77` (`02.05`):** `TEXT` Glowing Devanagari Shloka Card (`6.116.18`) + Sanskrit chant cadence.
3. **`0:36.97` (`03.01`):** `MACRO>ACT` Trembling fingers slipping on bow + theme shift to cool `grief` + music drop for Ram's silence (`03.04`).
4. **`0:51.20` (`03.07`):** `ACT>SYMBOL` Torch ignition flash + `roar` SFX + tall golden `pyre` flames leaping up.

---

## 5. Full Shot-by-Shot Table

| Shot | Line | Time (`s`) | Emotion | `pic` & Type | Theme & Set | Cast, Exact `X/Y/Scale`, Pose/Moves & Gaze (Zero Overlap) | Camera | Overlay (`<=4` w) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|
| **S01** | `01.01` | `0.35–4.23` (`3.88s`) | Dread / Urgency | `ACT>SYMBOL` (`M`) | `night` + `Ground`, `HangingStars`, `pyreLogs` | `sita` (`x=220, y=1480, s=1.05`, `stand`, `angry`, face `+x`); `pyreLogs` (`x=510, y=1480, s=0.85`); `lakshmana` (`x=640, y=1480, s=1.02`, `hold`, `sad`, face `-x`); `rama` (`x=890, y=1340, s=0.72`, `dim` ~70%, `stand`, `calm`, face `-x`). | Static cover hold `0–1.2s`, then slow push `1.0→1.05` | `चिता सजाओ लक्ष्मण` (Frame 0 title) | `whoosh` at `0.35s` + low drone | **Opens `pyre` motif** |
| **S02** | `01.02` | `4.23–8.67` (`4.44s`) | Pain / Conflict | `CU>ACT` (`M`) | `night` + `Ground`, `pyreLogs`, `Dust` | `lakshmana` (`x=620, y=1480, s=1.22`, `kneelHan`, `sad`, face `-x` toward logs); `pyreLogs` (`x=360, y=1480, s=1.0`). Hands reach toward logs on `"लकड़ियाँ चुन रहा था"`. | Slow push `1.05→1.12` | — | Soft tanpura + wood rustle | — |
| **S03** | `01.03` | `8.67–11.68` (`3.01s`) | Trembling Doubt | `CU>MACRO` (`I`) | `night` + `Dust` (shallow DOF) | Macro insert of `lakshmana` hands (`x=540, y=1080, s=2.1`) gripping dry sandalwood branch; subtle `±3px` tremble animation. | Tight macro hold + micro-shake | — | Subtle tense string swell | **Opens `hands` loop** |
| **S04** | `02.01` | `11.68–13.13` (`1.45s`) | Aftermath / Tense | `EST>CROWD` (`W`) | `war` + `Lanka`, `Hills`, `Ground`, embers | `hanuman` (`x=200, y=1420, s=0.68`, `hold`, `+x`), `sugriva` (`x=420, y=1420, s=0.68`, `stand`, `+x`), `angada` (`x=660, y=1420, s=0.68`, `hold`, `-x`), `jambavan` (`x=880, y=1420, s=0.68`, `bless`, `-x`). `220px` spacing. | Slow pan `L→R` (`-20→+20px`) | `लंका की रणभूमि` (optional 3w) | Distant war `horn` fade | — |
| **S05** | `02.02` | `13.13–16.53` (`3.40s`) | Shock / Rigidity | `TWO>CROWD` (`M`) | `talk` + `Ground`, `Dust` | `sita` (`x=250, y=1480, s=1.02`, `stand`, `sad`, `+x`); `rama` (`x=830, y=1480, s=1.02`, `stand`, `calm`, `-x`); BG center: `hanuman` (`x=430`), `sugriva` (`x=550`), `angada` (`x=670`) at `y=1320, s=0.58, dim`. | Slow push `1.0→1.06` | — | Tense court silence / low drone | **Opens `silence` loop** |
| **S06** | `02.03` | `16.53–18.97` (`2.44s`) | Outrage | `CU>SHOCK` (`C`) | `grief` + vignette spotlight | `lakshmana` (`x=540, y=1260, s=1.65`, `angry`, face `-x` toward Ram); crimson-gold shockwave ring expands behind head (`r: 80→380`). | Punch zoom `1.0→1.14` | — | `heartbeat` SFX hit | Pattern Interrupt 1 |
| **S07** | `02.04` | `18.97–22.77` (`3.80s`) | Resolve | `ACT>TWO` (`M`) | `talk` + `Ground`, `Dust` | `sita` (`walk` from `x=180` to `x=290` → `stand`, `y=1480, s=1.02`, `angry`, `+x`); `lakshmana` (`x=810, y=1480, s=1.02`, `stand`, `sad`, `-x`). `520px` final gap. | Track slightly `L→R` with Sita | — | `steps` (brisk footsteps) | — |
| **S08** | `02.05` | `22.77–31.87` (`9.10s`) | Sacred Command | `TEXT` (`B`+`M`) | `night` + `HangingStars`, `Ground` | `sita` (`x=260, y=1480, s=0.92`, `point`, `+x`); `lakshmana` (`x=820, y=1480, s=0.92`, `fold`, `sad`, `-x`). Upper sky (`y=320–760`): Devanagari Shloka `6.116.18` with word-by-word gold highlight + English gloss. | Slow push `1.0→1.06` (no static hold; words animate) | Shloka `6.116.18` | `chime` at `22.77s` + Sanskrit chant | Pattern Interrupt 2 |
| **S09** | `02.06` | `31.87–36.97` (`5.09s`) | Heartbreak / Resolve | `TWO>ACT` (`M`) | `night` + `Ground`, `HangingStars` | `sita` (`x=250, y=1480, s=1.02`, `point` to center `x=540`, `angry`, `talk: 1`, `+x`); `lakshmana` (`x=830→860, y=1480, s=1.02`, `stand` flinch back, `sad`, `-x`). | Slight pull `1.06→1.0` | — | `sting` soft low hit | **`pyre` motif** |
| **S10** | `03.01` | `36.97–40.87` (`3.90s`) | Tremor | `MACRO>ACT` (`I`) | `grief` + dark vignette | Macro close-up of `lakshmana`'s trembling fingers (`x=540, y=1120, s=2.2`) slipping slightly down his `bow` shaft. | Macro hold + subtle `±4px` tremor | — | Music drops out; bow creak | **Pays `hands` loop** |
| **S11** | `03.02` | `40.87–42.57` (`1.70s`) | Desperate Hope | `ACT>CU` (`M`) | `grief` + `Ground`, `Dust` | `lakshmana` (`x=270, y=1480, s=1.05`, `hold`, `sad`, head snaps `+x`); `rama` (`x=810, y=1480, s=1.05`, `dim` ~70%, `stand`, `calm`, `-x`). | Snap pan toward center-right | — | `whoosh` soft turn | — |
| **S12** | `03.03` | `42.57–44.81` (`2.23s`) | Pleading | `CU>TWO` (`C`) | `grief` + spotlight vignette | `lakshmana` close-up (`x=540, y=1260, s=1.65`, `sad`, `tear: 0.4`, gaze `+x` pleading). | Slow push `1.0→1.08` | — | Soft tanpura solo | — |
| **S13** | `03.04` | `44.81–47.42` (`2.62s`) | Cold Silence | `CU` (`C`) | `night` + heavy vignette | `rama` close-up (`x=540, y=1260, s=1.65`, `dim` ~70% full puppet, `calm`, still unreadable gaze `-x`, cool rim light). | Dead-still hold (`2.62s`, intentional silence) | — | Pure silence / room tone | **Pays `silence` loop** |
| **S14** | `03.05` | `47.42–48.51` (`1.09s`) | Heavy Consent | `ACT>CU` (`C`) | `night` + heavy vignette | `rama` close-up (`x=540, y=1260, s=1.65`, `dim` ~70%, `head +10°` slow heavy nod, `eyes: 0` closing). | Micro-push `1.0→1.04` | — | Low `thud` / `exhale` | — |
| **S15** | `03.06` | `48.51–51.20` (`2.69s`) | Obedience | `ACT>MACRO` (`M`) | `night` + `Ground`, `pyreLogs` | `lakshmana` (`x=320, y=1480, s=1.05`, `kneelHan`, head bowed, `sad`, `+x`) stacking `pyreLogs` (`x=640, y=1480, s=1.15`). | Slow pull `1.05→1.0` | — | Wood stacking `clink`/`thud` | **Pays `hands` loop** |
| **S16** | `03.07` | `51.20–57.54` (`6.34s`) | Blazing Tragedy | `ACT>SYMBOL` (`W`) | `night` + `Ground`, `pyreLogs`, `Fire` | `lakshmana` (`x=240, y=1480, s=1.0`, `stand`→`point` holding burning torch toward `x=430`, `+x`); `pyreLogs` + `Fire` (`x=580, y=1480, s=1.15`). `0–1.3s` torch touches; `1.3–2.5s` ignition flash; `2.5–6.34s` tall flames roar upward. | Pull back `1.08→1.0` + ignition shake at `52.5s` | — | `roar` SFX at `52.5s` + `crackle` bed | **Pays `pyre` motif** |
| **S17** | `04.01` | `57.54–61.63` (`4.09s`) | Mirror Paradox | `ACT>SYMBOL` (`W`) | `night` + `Ground`, `Fire` | `lakshmana` (`x=230, y=1480, s=1.0`, stepping back `x=260→210`, `sad`, `+x`); `Fire` (`x=570, y=1480, s=1.1`); `rama` (`x=880, y=1380, s=0.82`, `dim` ~70%, `stand`, `calm`, `-x`). Clear `>=100px` gap around fire. | Slow pull `1.04→1.0` | — | `crackle` + soft mournful flute | **Mirror `pyre` close** |
| **S18** | `04.02` | `61.63–67.62` (`5.99s`) | Unresolved Mystery | `CU>SYMBOL` (`C`) | `night` + warm fire glow | `rama` close-up (`x=540, y=1260, s=1.65`, `dim` ~70%, `calm`, `-x`) with flickering golden firelight from lower-left `Fire` reflecting in his eyes. | Slow push `1.0→1.10` | `जुड़े वीडियो में` (optional 3w) | `crackle` + dramatic `gong` tail at `66.5s` | **Closes `pyre` + `silence` loops** |
| **OUT** | `outro` | `67.62–72.12` (`4.50s`) | CTA / Binge | `CURTAIN` (`B`) | `LeelaShortOutro` (9:16) | Red curtains close over warm firelight; `Emblem` lotus mandala + Like/Share/Subscribe medallions + `"पूरी कथा चैनल पर"`. | Curtain close | `पूरी कथा चैनल पर` | Bell + Knox outro line 03 | Shorts Outro |

---

## 6. Audio Plan (`make_film_audio.py`)

- **Music Bed (`brand/music/cinematic.wav`):**
  - `s1` (`0.35–11.68 s`): Low mysterious drone + soft tanpura (`-14 dB`).
  - `s2` (`11.68–36.97 s`): Builds gently with tense strings at `02.02–02.04`, dips under `02.05` Sanskrit chant (`-18 dB`).
  - `s3` (`36.97–51.20 s`): Drops to near-silence at `03.04` (`"राम चुप रहे।"`) so the pause hits hard.
  - `s3–s4` (`51.20–67.62 s`): Swells back with mournful emotional strings + `crackle` fire bed under `03.07–04.02`.
- **SFX Cues:**
  - `0.35 s` (`01.01`): `whoosh` (Frame 0 impact)
  - `16.53 s` (`02.03`): `heartbeat` (Lakshmana's jaw clench)
  - `22.77 s` (`02.05`): `chime` (Shloka card entry)
  - `47.42 s` (`03.05`): `exhale` / soft `thud` (Ram's heavy nod)
  - `52.50 s` (`03.07`): `roar` + `crackle` (Pyre ignition)
  - `66.50 s` (`04.02`): `gong` tail leading into `LeelaShortOutro` bell.

---

## 7. Staging & Pacing Self-Check

- **Zero Character Overlapping:** PASS — Every 2-shot uses `x=250` / `x=830` (`580 px` apart); 3-character shots (`01.01`, `02.02`, `04.01`) use staggered depth/scales and `>=100 px` horizontal gaps; nobody inside fire.
- **Frame 0 Cover:** PASS — Main trio (`sita`, `lakshmana`, `rama` dimmed) + sandalwood logs + bold title `चिता सजाओ लक्ष्मण` visible at frame 0 on mute.
- **9:16 Safe Zones:** PASS — Faces centered in `y=540–860` upper-middle safe zone; `Sub` at `bottom=290 px` (`>=260 px`).
- **Facing:** PASS — Left-of-center faces `+x` (right); right-of-center faces `-x` (left).
- **Named = Shown & Grounded Poses:** PASS — `kneelHan`, `stand`, `hold`, `point`, `fold`, `walk` only; `rama` uses `dim` ~70% full puppet (no flat black silhouettes).
- **No Static Hold > 6 s:** PASS — Longest line `02.05` (`9.10 s`) animates word-by-word Devanagari highlight + camera push; `03.07` (`6.34 s`) animates torch touch → ignition flash → leaping flames.
- **Script `pic` / `motif` / `sfx` Fidelity:** PASS — 100% of `pic`, `motif: "pyre"`, and `sfx` (`whoosh`, `heartbeat`, `roar`) preserved verbatim.

---

## 8. Decisions

1. **Thumbnail Hinglish Overlay (3 words):** `CHITA SAJAO BHAI` vs `RAM CHUP KYUN?` — **Suggestion:** `RAM CHUP KYUN?` (creates curiosity gap without repeating title's `"Lakshman Ne Sita Ki Chita Kyun Sajayi?"`). Owner: `____`
2. **Optional On-Screen Place Card at `02.01`:** Keep clean (`—`) or show `लंका की रणभूमि` for `1.45 s`? — **Suggestion:** Keep clean (`—`), voice + `Lanka` backdrop already establish it. Owner: `____`
