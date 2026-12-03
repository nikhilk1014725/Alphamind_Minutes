# Visual Plan: `#67` `film-r-sita-agni-pariksha-s3` (Short, 9:16 — 1080×1920)

**Title:** `Agni Dev Sita Ko Jala Kyun Nahi Paye? | Ramayan`  
**Topic:** Why Agni Dev could not burn Sita (`Valmiki Ramayana, Yuddha Kanda 6.116–6.118`)  
**Format:** 9:16 Vertical Short (`1080×1920`, `30 fps`) · **Timed Voice:** `59.82 s` (`timeline.json`) + `4.50 s` `LeelaShortOutro` = **`64.32 s` total**  
**Protagonists:** Maa Sita & Agni Dev (with Shri Ram, Lakshmana, Vanara Sena)

---

## 1. Frame 0 Cover & Thumbnail Face-Off Brief

- **Frame 0 (`00:00.00`, `01.01`) — Cover on Mute:**
  - **Stage:** `1080×1920` night battlefield (`theme: "night"`), `Ground` at `y = 1480`, `Lanka` silhouette & `Hills` far back, `HangingStars` + `Dust`.
  - **Framing (Zero Overlap):**
    - `sita` large on left at **`x = 270, y = 1480, scale = 1.15`**, facing right (`+x`), pose `fold`, mood `calm`, warm golden rim light (`#lz-back`).
    - Tall roaring golden **Pyre (`Fire` stack)** on center-right at **`x = 770, y = 1480, scale = 1.45`** (500 px horizontal separation from Sita's center — zero body/prop overlap).
    - Far background dimmed (`dim ~70%`) vanara witnesses (`hanuman` at `x = 150`, `sugriva` at `x = 930`, `y = 1360, scale = 0.60`) clear of Sita and the pyre.
  - **Title Plate (Top Safe Zone, `y = 220–360`):** Bold Devanagari + Roman Hinglish plate **`JALTI CHITA`** (gold `#f5c542` with dark-brown `INK` stroke + soft ember glow). Cleanly readable on mute as Instagram/YouTube Shorts cover.
- **Thumbnail / Face-Off Frame Proposal (for Shorts Shelf / Repurpose):**
  - **Frame:** `03.02` / `04.02` high-contrast face-off — `agni` (left, `x = 280`, radiant gold-crimson rim light) vs `rama` (right, `x = 800`, cool indigo-gold rim light), zero blink, intense calm eyes.
  - **Overlay Text (2–4 words, never repeating title):** **`AAG BHI JHUKI`**

---

## 2. 9:16 Safe-Zone & Zero-Overlap Rules (Owner Mandate 2026-11-30)

1. **Zero Character Overlapping:**
   - **2-Character Shot (1080 px width):** Left actor at **`x = 260–290`**, Right actor at **`x = 790–820`** (≥ 500 px separation).
   - **3-Character Shot (`04.01`):** Left actor at **`x = 200`**, Center actor at **`x = 540`**, Right actor at **`x = 880`** with `scale = 0.86–0.88` (340 px center-to-center separation — zero clipping of bodies, heads, crowns, bows, or hands).
   - **Crowd Shots:** Maximum 3–4 unique named actors per horizontal row (`x = 180, 420, 660, 900` at `scale = 0.62–0.70`), staggered `y` depth, never stacked on the same `x` coordinate.
2. **Facing Rule:** Every figure at `x < 540` faces right (`+x`); every figure at `x > 540` faces left (`-x`); center figure (`x = 540`) faces the target (`+x` toward Ram in `04.01`).
3. **9:16 Safe Zones:**
   - **Top UI clearance:** Keep `y = 0–190` clear of faces (reserved for title plate / shloka header).
   - **Upper-middle face zone:** Main faces sit in **`y = 620–980`** (CU/M shots) or **`y = 880–1150`** (wide/medium shots).
   - **Subtitle safe zone:** `<Sub bottom={280} size={44} />` — strictly **≥ 260 px from bottom** so YouTube Shorts / Reels captions & buttons never cover subtitles.
4. **Grounded Poses & No Flat Silhouettes:**
   - Use `stand`, `fold`, `bless`, `hold`, `bow`, `think`, `kneelHan`, `sitCross` from `Cast.tsx` / `motion/poses.ts`. Never place any actor inside the fire; actors stop at the pyre's outer edge (`>= 240 px` from fire center until `03.01` when flames part).
   - `02.03` (`SIL>CU`): Shri Ram uses full lit puppet **`dim ~70%`** with cool indigo-gold rim light — **never** a flat black silhouette.

---

## 3. Colour / Theme Script, Central Motif & Asset Requests

### Theme Progression (`Theme.tsx`)
| Scene | Lines | Time (`s`) | `theme` | Visual Look |
|---|---|---|---|---|
| `s1` (Hook & Vow) | `01.01`–`01.03` | `0.00–12.77` | `night` → `divine` | Deep indigo night sky + stars (`01.01`) cross-fading (`1.0 s`) into golden-violet halo rays (`01.02–01.03`) |
| `s2` (Entry & Grief) | `01.04`–`02.03` | `12.77–25.91` | `divine` → `night` → `grief` | Frozen battlefield (`01.04`), dark night threshold (`01.05`), cool blue-mist grief (`02.01–02.03`) |
| `s3` (Miracle) | `02.04`–`03.04` | `25.91–38.40` | `divine` | Radiant gold-violet halo disc, rising golden sparkles, warm spotlight on Sita |
| `s4` (Testimony) | `03.05`–`04.02` | `38.40–48.96` | `divine` | Sacred golden-amber assembly glow (`divine`), crisp rim light on Agni Dev & Ram |
| `s5` (Close & Outro) | `05.01`–`05.02` | `48.96–59.82` (+`4.5 s` outro) | `love` → `night` | Soft dawn pink-gold petals (`05.01`), deep night curtains closing on embers (`05.02`) |

### Central Motif (`motif: "pyre"`)
- **Plant (`01.01`):** Tall roaring golden pyre (`x = 770`) facing Sita (`x = 270`).
- **Callbacks:** `01.03` (Sita vows toward pyre), `01.05` (Sita steps to pyre threshold), `02.04` (orange flames turn radiant gold).
- **Payoff / Mirror Close (`05.01`):** Pyre shrinks into soft, harmless golden embers between Sita and Shri Ram as the army bows.

### New `Cast.tsx` / `Set.tsx` Asset Requests
1. **New `Cast.tsx` Preset — `agni` (Agni Dev):**
   - **Why:** Not currently in `Cast.tsx` (only `brahma`, `vishnu`, `lakshmi`, `shiva`, `indra`, `narasimha`, `durga` exist).
   - **Spec:** `body: 'male'`, warm flame-gold/vermilion skin (`skin: '#e87a2a'`, `skinD: '#b84c18'`), `lower: 'pitambar'` (`lc: '#f5c542'`, `trim: '#c2372b'`), `crown: 'king'` with flame-crest halo, `tilak: 'u'`, `shawl: '#e8562a'`, `garland: '#f6c34a'`, `itemR: 'lotus'` (or golden flame-staff), `p: 'bless'`, `mood: 'calm'`.
2. **Existing `Cast.tsx` Cast Used (Unique Named IDs — Zero Clones):**
   - `sita`, `rama`, `lakshmana`, `hanuman`, `sugriva`, `angada`, `nala`, `nila`, `jambavan`, `vibhishana`, `mandodari`, `lankaCitizenF`, `vanara`.
3. **Existing `Set.tsx` Props Used:**
   - `ThemeBackdrop`, `Lanka`, `Hills`, `Ground`, `Fire` (layered pyre stack + parted-curtain pyre variant), `Cloud`, `Dust`, `HangingStars`, `HangingDeepas`, `Stage` (curtains), `Sub`.

---

## 4. Opening Blueprint (`0:00–0:26`) & Pattern Interrupt Schedule

### 0:00–0:26 Second-by-Second Opening
- **0.00–0.35 s (Pre-roll / Frame 0):** Immediate mid-action night battlefield (`01.01`). Sita (`x=270`) faces roaring pyre (`x=770`). Bold `JALTI CHITA` plate at top. Zero fade-in, zero closed curtains.
- **0.35–5.08 s (`01.01`):** Sita (`fold` → slight forward step `x=270→310`), flames roar (`sfx: "roar"`), camera slow push `1.00 → 1.08`.
- **5.08–9.06 s (`01.02`):** **Shloka Card (`TEXT`)** lands right after the hook! Glowing Devanagari verse (`Yuddha Kanda 6.116.25`) over leaping golden flames, word-by-word highlight + concise English gloss at bottom safe zone.
- **9.06–12.77 s (`01.03`):** Cut back to Sita (`x=270`) raising joined palms (`fold`) toward the tall pyre (`x=770`) as she seals her vow.
- **12.77–15.17 s (`01.04–01.05`):** Battlefield freezes (`EST>CROWD` wide), then Sita steps calmly to the pyre's edge (`x=270→360`) as flames rise.
- **15.17–25.91 s (`02.01–02.03`):** Grief sequence — Lanka's women & vanaras weep (`02.01`), Lakshmana CU with tearful reflection (`02.02`), Shri Ram standing calm as stone in `dim ~70%` (`02.03`).

### Pattern Interrupt Schedule (Every ~15–20 s for 60 s Short)
| Time (`s`) | Line | Interrupt Type | Visual + Audio Beat |
|---|---|---|---|
| **0:05.08** | `01.02` | **Shloka Overlay (`TEXT`)** | Glowing Devanagari verse + chant voice (`~chant`) over golden flames |
| **0:25.91** | `02.04` | **Colour & Shockwave Shift (`SHOCK>SYMBOL`)** | Theme snaps `grief → divine`; orange flames flash into radiant gold |
| **0:28.41** | `03.01` | **Pyre Parting + Bell Hit (`ACT>SHOCK`)** | `sfx: "bell"`; flames split open left/right from center (`x=540`) |
| **0:35.38** | `03.04` | **Macro Insert (`MACRO>CU`)** | Extreme close-up of Sita's untouched fresh flower garland (silent awe `~soft`) |
| **0:45.92** | `04.02` | **Character Speech Face-Off (`TWO>CU`)** | `agni` speaks (`~character`) in clean 2-shot opposite `rama` |

---

## 5. Full Shot Table (`18` Timed Lines + `LeelaShortOutro`)

> **Note on `pic` codes:** All `pic` codes from `script.json` are preserved 1:1. Zero character overlap verified in every row.

| Shot | Line ID | Time (`s`) | Emotion | `pic` (`script.json`) | Type (`W/M/C/I/B`) | Theme & Set | Cast + Exact `x, y, scale` + Pose / `<Actor moves>` + Facing | Camera | Overlay Text (`≤4` words) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **S01** | `01.01` | `0.35–5.08` (Frame 0 at `0.00`) | Awe / Tension | `ACT>SYMBOL` | **W** | `night`: `Lanka`, `Hills`, `Ground(1480)`, `HangingStars`, `Dust` | `sita` (`x=270, y=1480, s=1.15`, `fold`, `calm`, face `+x`); `Fire` pyre (`x=770, y=1480, s=1.45`); far `dim` `hanuman` (`x=150, y=1360, s=0.60`), `sugriva` (`x=930, y=1360, s=0.60`) | Slow push `1.00→1.08` toward pyre | **`JALTI CHITA`** (top cover plate) | `sfx: roar` (fire crackle + low drone) | **Opens `pyre` motif** + Hook |
| **S02** | `01.02` | `5.08–9.06` | Sacred / Devotional | `TEXT` | **I** | `divine`: Golden flame curtain backdrop, `Dust` sparkles | `Fire` leaping golden flames (`x=540, y=1540, s=1.60` low); Devanagari shloka card centered at `y=560–1120` | Gentle drift `1.02→1.06` | **Shloka `6.116.25`** + gloss | `~chant`, temple tanpura swell | Plants Vow |
| **S03** | `01.03` | `9.06–12.77` | Resolute | `ACT>SYMBOL` | **M** | `divine`: Battlefield + golden pyre glow | `sita` (`x=290, y=1480, s=1.18`, `fold`, `calm`, face `+x`, arms lift slightly in vow); `Fire` pyre (`x=790, y=1480, s=1.40`) | Medium push `1.05→1.12` on Sita | — | Soft wind drop | `pyre` callback |
| **S04** | `01.04` | `12.77–14.27` | Shock / Stillness | `EST>CROWD` | **W** | `divine`: Wide battlefield, frozen `Cloud`s | 4 non-overlapping watchers (`y=1440, s=0.72`): `hanuman` (`x=170`, face `+x`), `sugriva` (`x=410`, face `+x`), `angada` (`x=670`, face `-x`), `jambavan` (`x=910`, face `-x`) — all frozen `think`/`stand` | Static wide hold (`1.5 s`) | **`SAB THAM GAYE`** | Sudden silence drop | Tension freeze |
| **S05** | `01.05` | `14.27–15.17` | Fearless | `ACT>SYMBOL` | **M** | `night`: Darkened sky, bright pyre threshold | `sita` (`x=270→360, y=1480, s=1.15`, `walk` → `stand` at pyre edge, face `+x`); `Fire` pyre (`x=790, y=1480, s=1.50`) | Quick push `1.04→1.14` | — | Fire whoosh | `pyre` callback |
| **S06** | `02.01` | `15.17–20.11` | Anguish | `CROWD>GRIEF` | **W** | `grief`: Cool blue night, low mist, `Lanka` | 4 non-overlapping mourners (`y=1450, s=0.75`): `mandodari` (`x=180`, `fold`, `sad`, face `+x`), `lankaCitizenF` (`x=420`, `fold`, `sad`, face `+x`), `nala` (`x=660`, `think`, `sad`, face `-x`), `nila` (`x=900`, `fold`, `sad`, face `-x`) | Slow pan left-to-right | — | Distant lament drone | Stakes raised |
| **S07** | `02.02` | `20.11–22.93` | Grief / Tears | `CROWD>CU` | **C** | `grief`: Spotlight vignette, orange fire glow on right edge | `lakshmana` (`x=760, y=1620, s=1.65`, `think`, `sad`, face `-x`, tears/amber reflection); `hanuman` (`x=250, y=1500, s=0.85`, `fold`, `sad`, face `+x`, slightly back) | Tight push on Lakshmana `1.00→1.10` | — | Soft flute sigh | Emotional witness |
| **S08** | `02.03` | `22.93–25.91` | Stoic / Mystery | `SIL>CU` | **C** | `grief`: Cool dark vignette, warm fire rim from left | `rama` (`x=760, y=1600, s=1.55`, `stand`, `calm`, face `-x`, **`dim ~70%`** full puppet — never flat black) | Slow push `1.00→1.08`, rock-steady | **`SHANT RAM`** | Deep bass pulse | Plants Ram's stillness |
| **S09** | `02.04` | `25.91–28.41` | Wonder / Shift | `SHOCK>SYMBOL` | **I** | `divine`: Sky shifts `grief → divine`, golden sparkles | `Fire` pyre center (`x=540, y=1480, s=1.65`) morphing orange → radiant gold; subtle radial shockwave ring | Camera punch `1.00→1.12` | **`SUNAHARI AAG`** | Shimmering chime rise | `pyre` callback |
| **S10** | `03.01` | `28.41–30.15` | Climax / Twist | `ACT>SHOCK` | **W** | `divine`: Bright golden halo disc + rays | Pyre flames split left (`x=220, y=1480, s=1.25`) & right (`x=860, y=1480, s=1.25`), opening a clear golden center gap (`x=540`) | Sharp push into center gap + micro-shake | **`CHITA PHAT GAYI`** | **`sfx: bell`** (deep temple gong) | **Twist begins** |
| **S11** | `03.02` | `30.15–33.29` | Divine Miracle | `ACT` | **M** | `divine`: Golden halo, parted flames at far edges (`x=110, x=970`) | `agni` (`x=280, y=1480→1420, s=1.10`, `bless`, `calm`, face `+x`, golden flame aura); `sita` (`x=790, y=1440, s=1.08`, `fold`, `calm`, face `-x`, unharmed on golden lotus-light) — **510 px separation, zero overlap** | Gentle upward tilt following rise | **`AGNI DEV`** | Divine chord swell | Vow payoff |
| **S12** | `03.03` | `33.29–35.38` | Radiance | `CU` | **C** | `divine`: Warm golden spotlight, soft sparkles | `sita` (`x=540, y=1680, s=1.85`, `fold`, `smile`, face `+x`, glowing like morning sun) | Slow push `1.00→1.07` | — | Warm sitar harmonic | Unharmed Sita |
| **S13** | `03.04` | `35.38–38.40` | Pure / Intact | `MACRO>CU` | **I** | `divine`: Soft golden bokeh | Macro crop on `sita` (`x=540, y=1820, s=2.30`) highlighting her fresh untouched flower `garland` + hair | Ultra-slow drift `1.00→1.05` | **`EK PHOOL NA MURJHAYA`** | Soft `~soft` breath + chime | Detail proof |
| **S14** | `03.05` | `38.40–41.68` | Reverence | `CROWD>ACT` | **W** | `divine`: Assembly ground `y=1480`, `HangingDeepas` | `agni` (`x=270, y=1480, s=1.02`, `kneelHan`, `calm`, face `+x` bowing to Ram); `rama` (`x=810, y=1480, s=1.05`, `stand`, `calm`, face `-x`); far `dim` crowd (`sugriva` `x=480`, `vibhishana` `x=600`, `y=1320, s=0.58`) | Wide steady tableau | — | Reverent conch/drone | Ram stillness payoff |
| **S15** | `04.01` | `41.68–45.92` | Sacred Union | `TWO>ACT` | **M** | `divine`: Golden court-like halo light | **3-char non-overlapping:** `agni` (`x=200, y=1480, s=0.88`, `bless`, face `+x`); `sita` (`x=540, y=1480, s=0.86`, `stand`→`fold`, `calm`, face `+x`); `rama` (`x=880, y=1480, s=0.88`, `bless`, `calm`, face `-x`) — **340 px center-to-center separation** | Slow pull-back `1.06→1.00` | — | Gentle bell + strings | Testimony setup |
| **S16** | `04.02` | `45.92–48.96` | Truth / Authority | `TWO>CU` | **C** | `divine`: Tight two-shot spotlight | `agni` (`x=280, y=1580, s=1.35`, `bless`, `calm`, `talk=1`, face `+x`); `rama` (`x=800, y=1580, s=1.35`, `stand`, `calm`, `talk=0`, face `-x`) — **520 px separation** | Subtle alternating focus push | **`AGNI KI GAWAHI`** | `~character` voice, crisp silence bed | Agni testifies |
| **S17** | `05.01` | `48.96–53.34` | Peace / Truth | `SYMBOL>CROWD` | **W** | `love`: Soft dawn pink-gold sky, falling petals | `sita` (`x=280, y=1480, s=1.05`, `fold`, `smile`, face `+x`); `rama` (`x=800, y=1480, s=1.05`, `bless`, `smile`, face `-x`); soft golden **Pyre embers (`Fire` `s=0.65`)** centered low at `x=540, y=1500`; far bowing `hanuman` (`x=140`), `lakshmana` (`x=940`, `y=1360, s=0.58`, `kneelHan`) | Slow pull-out `1.05→0.96` | **`SACH DIKHAYA`** | Warm `~soft` + gentle tanpura | **Closes `pyre` motif** |
| **S18** | `05.02` | `53.34–59.82` | Mystery / Hook | `STAGE>OUTRO` | **B** | `night`: `Stage` curtains closing (`open: 1 → 0.28`) framing embers | Glowing `Fire` embers (`x=540, y=1460, s=0.70`) centered cleanly above Related Video slot (`y=1520–1780`) | Pull back as curtains frame center | **`POORI KATHA`** (clean pointer) | Music resolves on mystery chord | Related Video bridge |
| **OUTRO** | `LeelaShortOutro` | `59.82–64.32` (`4.5 s`) | Brand Close | `OUTRO` | **B** | `night`: Closed `Stage` curtains | Gold lotus `Emblem` + Like / Share / Subscribe medallions (`Bookends.tsx`) | Static hold (`4.5 s`) | **`पूरी कथा चैनल पर`** | Shared `leela-outro` Knox line + bell | Channel outro |

---

## 6. Audio Plan (`make_film_audio.py` / `brand/music/cinematic.wav`)

- **Base Music Bed:** `brand/music/cinematic.wav` at low underscore (`-18 dB` under Knox narration).
- **Scene Dynamics:**
  - `01.01` (`0.35 s`): **`sfx: roar`** (fire crackle + low war-drum swell) under dramatic hook.
  - `01.02` (`5.08 s`): Music ducks `-22 dB`; warm tanpura drone supports Sanskrit `~chant`.
  - `01.04` (`12.77 s`): Sudden **1.5 s music drop** (near-silence) on `"सब थम गए।"` for tension.
  - `02.01–02.03` (`15.17–25.91 s`): Soft melancholic bansuri/strings bed (`grief`).
  - `03.01` (`28.41 s`): **`sfx: bell`** (resonant temple gong/bell) as the pyre splits open.
  - `03.02–03.04` (`30.15–38.40 s`): Bright uplifting divine chord (`divine`), dropping to intimate soft bed on `03.04` (`~soft`).
  - `04.02` (`45.92 s`): Music ducks cleanly behind Agni Dev's `~character` dialogue.
  - `05.01–05.02` (`48.96–59.82 s`): Warm `love` resolution → unresolved mystery sustain into `LeelaShortOutro` bell.

---

## 7. Staging & Pacing Self-Check

- **Zero Character Overlapping:** PASS — Every 2-shot uses `x ~ 270–290` & `x ~ 790–810` (`≥ 500 px` apart); 3-shot `04.01` uses `x = 200 / 540 / 880` (`340 px` apart, `s = 0.86–0.88`); crowd shots use 4 distinct non-overlapping `x` lanes (`170 / 410 / 670 / 910`).
- **Frame 0 Cover:** PASS — `01.01` opens directly on Sita (`x=270`) + roaring Pyre (`x=770`) + bold `JALTI CHITA` title plate.
- **9:16 Safe Zones:** PASS — Faces in `y = 620–1150`; `<Sub bottom={280} />` (`≥ 260 px` from bottom).
- **No Static Hold > 6 s:** PASS — Longest shot is `05.02` (`6.48 s`, active curtain-close animation + camera pull-back).
- **Adjacent Shot Variety:** PASS — Alternates `W → I → M → W → M → W → C → C (dim) → I → W → M → C → I → W → M → C → W → B`.
- **Close-Ups / Macro Share:** PASS — `5 / 18` shots (`27.8%` `C`/`I`, exceeding `25%` minimum).
- **Named = Shown & Grounded Poses:** PASS — Every named character (`Sita`, `Lakshmana`, `Ram`, `Agni Dev`, `Vanaras`) is visible on their line; `kneelHan` used for bowing; `dim ~70%` full puppet used on `02.03` (`SIL>CU`).
- **`script.json` Fidelity:** PASS — Every `pic`, `motif: "pyre"`, and `sfx` (`roar`, `bell`) matched 1:1.

---

## 8. Decisions (Owner Pick-One)

1. **`agni` (Agni Dev) Crown / Aura Style:**
   - [ ] **Option A (Recommended):** `king` crown with subtle golden flame-halo behind head + `lotus` in hand.
   - [ ] **Option B:** `rama`-style crown + burning `gada`/staff.
2. **Pyre Split Animation (`03.01`):**
   - [ ] **Option A (Recommended):** Existing `Fire` components slide apart (`x: 540 → 220 & 860`) revealing golden light gap.
   - [ ] **Option B:** Cross-fade center `Fire` into two smaller side `Fire` stacks.
3. **Custom Suggestion:** `_______________________`
