# Visual Plan — `#68` `film-r-sita-agni-pariksha-s4` (Short, 9:16 `1080×1920`)

- **Title:** `Sab Jaan Kar Bhi Shri Ram Ne Pariksha Kyun Li? | Ramayan`
- **Format:** 9:16 Vertical Short (`1080×1920`, 30 fps) | **Voice Runtime:** `63.56 s` (17 lines, `timeline.json`) + `4.5 s` `LeelaShortOutro` = `~68.1 s` total.
- **Look:** Leela Puppet Theatre (`channel/studio/src/leela/`: `Cast.tsx`, `Set.tsx`, `Theme.tsx`, `Bookends.tsx`, `motion/poses.ts`).
- **Central Motif (`motif: "pyre"`):** The glowing Lanka agni-kunda / pyre (`Fire` at center `x = 540`), planted at `01.01`, transformed by golden dawn at `03.03`, and softened to warm embers at `05.01`–`05.02`.

---

## 1. Frame 0 Cover & Thumbnail Brief (9:16 Shorts)

- **Frame 0 (`t = 0.00 s`, `01.01`):**
  - **Staging:** Wide Lanka clearing under `night` theme. `sita` stands left (`x = 250, y = 1420, s = 0.88`, facing right, `fold`, `mood: 'calm'`), `rama` stands right (`x = 830, y = 1420, s = 0.88`, facing left, `stand`, `mood: 'sad'`, lowered gaze), flanking the glowing `Fire` pyre centered between them (`x = 540, y = 1445, s = 1.15`).
  - **Cover Title Plate (on mute):** Bold gold-on-maroon banner in upper-middle sky (`y = 320–470`): **`LANKA KA SACH`** with subtle sub-line `Agni Pariksha Ke Baad`.
  - **Contrast & Rim Light:** Warm amber back-glow (`#f5a623`) from the central pyre onto both puppets' inner edges against deep indigo `night` sky (`#0f1328`) — zero flat black silhouettes, zero blink at Frame 0.
- **Shorts Shelf / Thumbnail Face-Off Option (if custom cover selected):**
  - Tight 2-character face-off crop (`sita` left `x = 270`, `rama` right `x = 810`, pyre glow between), 3 bold Roman Hinglish words: **`KYUN LI PARIKSHA?`** (never repeats the full title verbatim).

---

## 2. Colour / Theme Script & Asset Check

| Scene | Lines | Time (s) | `theme` (`Theme.tsx`) | Palette & Atmosphere | Traditional Set Motifs (`Set.tsx`) |
|---|---|---|---|---|---|
| `s1` | `01.01`–`01.03` | `0.00–11.45` | `night` → `divine` | Deep indigo night + ember glow → golden-violet divine rays | `Lanka` skyline silhouette, `Hills`, `Ground`, `Fire` (pyre), `HangingDeepas`, `Cloud` (divine entry) |
| `s2` | `01.04`–`02.04` | `11.45–30.57` | `talk` / `grief` / `love` | Warm amber court light, cool blue silence dip at `01.05`, soft rose-gold on `02.02` | `Lanka` distant towers, `Hills`, `Ground`, `Flag` (far background), `Dust`, `Orb` (`vision` at `02.03`) |
| `s3` | `03.01`–`03.03` | `30.57–45.45` | `love` | Soft dawn pink & warm gold, falling petals, golden sunrise rays | `Hills`, `Ground`, `Fire` (dawn-lit pyre at `03.03`), Devanagari `TEXT` overlay (`03.02`) |
| `s4` | `04.01`–`04.02` | `45.45–52.16` | `divine` | Radiant gold & violet halo disc, celestial sparkles | `Cloud` celestial tier, `Hills`, `Ground`, `Dust` |
| `s5` | `05.01`–`05.02` | `52.16–63.56` + `4.5 s` outro | `love` → `night` | Warm amber embers → deep indigo night with crimson-gold curtains | `Fire` (soft embers), `Hills`, `Ground`, `Stage` curtains → `LeelaShortOutro` |

### Cast & Asset Verification (`Cast.tsx` / `Set.tsx`)
- **All Cast Presets Exist (0 new presets needed):**
  - `sita`, `rama`, `brahma`, `hanuman`, `sugriva`, `angada`, `lakshmana`, `vibhishana`, `dasharatha`, `crowdCitizen(0)`, `crowdCitizen(1)`.
- **All Set / Prop Elements Exist (`Set.tsx`):**
  - `ThemeBackdrop`, `Lanka`, `Hills`, `Ground`, `Fire`, `Cloud`, `Orb`, `HangingDeepas`, `HangingStars`, `Flag`, `Dust`, `Stage`, `Sub`.

---

## 3. 9:16 Safe-Zone & Zero-Overlap Geometry (`1080×1920`)

1. **Zero Character Overlapping (Owner Mandate 2026-11-30):**
   - **2-Character Shots:** Left puppet at `x = 250–270` (facing right); Right puppet at `x = 810–830` (facing left). Minimum horizontal separation = **`540–580 px`**.
   - **3-Character Shots (`01.04`, `01.05`, `02.00`, `02.04`, `03.01`):** Left `x = 210–230`, Center `x = 490–540`, Right `x = 840–860` at `s = 0.74–0.78`. Minimum center-to-center separation = **`280–320 px`** (clear air gap between all limbs, bows, and crowns).
   - **Celestial Descent (`01.02` Brahma, `04.01` Dasharatha):** Dedicated upper-sky cut (`x = 540, y = 760→960`), with **zero puppets on the ground below** (`01.02` has only calmed pyre embers; `04.01` has empty clearing ground).
   - **Elevated Blessing (`04.02`):** `dasharatha` sits in the upper celestial cloud tier (`x = 540, y = 760, s = 0.74`), while `sita` (`x = 220`), `rama` (`x = 540`), and `lakshmana` (`x = 860`) stand/kneel on the ground (`y = 1440, s = 0.72–0.74`). Vertical clearance between ground crowns (`y ≈ 1030`) and Dasharatha's cloud (`y ≈ 780`) = **`250 px`**.
2. **9:16 Safe Zones:**
   - **Top UI clearance (`y = 0–200`):** Keep empty sky/clouds only; title plate sits at `y = 320–470`.
   - **Faces & Heads:** Centered in upper-middle safe zone (`y = 620–1060` in wide/medium shots; `y = 720–880` in close-ups).
   - **Right Action Rail (`x > 940`):** All characters stay inside `x = 180–900`.
   - **Subtitles (`Sub`):** `bottom = 280` (`>= 260 px` from bottom, `y <= 1640`), max 2 short lines, key word highlighted in gold.

---

## 4. Opening Blueprint (`0:00–0:20`) & Pattern Interrupt Schedule

- **`0:00–0:05.01` (`01.01`, `TWO>SYMBOL`, `motif: "pyre"`, `sfx: "gong"`):** Frame 0 opens directly on Sita (`x = 250`) and Ram (`x = 830`) flanking the glowing pyre (`x = 540`) with bold title `LANKA KA SACH` (`y = 320–470`). Deep temple `gong` hits on frame 0; gentle push `1.00 → 1.05`.
- **`0:05.01–0:08.52` (`01.02`, `EST>ACT`):** Theme cross-fades `night → divine` (`1.0 s`). Title plate fades out at `5.2 s`. Golden 3-faced `brahma` descends in upper sky (`y = 780 → 960`) as pyre flames below calm to low embers.
- **`0:08.52–0:11.45` (`01.03`, `TWO>COSMIC`):** Two-shot of `brahma` (`x = 270`, gesturing) and `rama` (`x = 810`, listening) with faint cosmic mandala high above (`y = 620`).
- **`0:11.45–0:15.18` (`01.04`–`01.05`, `CROWD>CU` → `GRIEF`):** Vanara warriors (`hanuman`, `sugriva`, `angada`) wait breathlessly, then cool `grief` silence dip (`01.05`, `dim` 70% lit puppets, music drops).
- **`0:15.18–0:19.59` (`02.00`–`02.01`, `CROWD` → `CU>ACT`):** Assembly turns eyes right toward Ram → tight close-up of `rama` lifting his eyes to break silence.
- **Pattern Interrupts:**
  1. **`0:23.61` (`02.03`, `ORB-F>CU`):** Glowing `Orb` (`vision`) opens in upper-left sky (`x = 340, y = 780`) showing whispering city crowds, then dissolves back to Ram CU.
  2. **`0:33.67` (`03.02`, `TEXT`):** Valmiki Ramayana `6.118.19` floating Devanagari shloka in warm gold (`y = 420–780`) with word-by-word highlight + tanpura/bell resonance (keeps `7.72 s` line visually alive under 6 s hold limit).
  3. **`0:45.45` (`04.01`, `ACT`):** Celestial `divine` flash as King `dasharatha` descends from heaven.

---

## 5. Full Shot Table

| Shot | Line | Time (s) | Emotion | Type (`pic`) | Theme & Set | Cast, Exact `(x, y, s)`, Pose/Moves & Facing | Camera | Overlay Text (`<= 4` words) | SFX / Audio Cue | Loop |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01.01` | `0.35–5.01` *(Frame 0 at 0.00)* | Awe / Tension | `TWO>SYMBOL` | `night` (`Lanka`, `Hills`, `Ground`, `Fire`, `HangingDeepas`) | `sita` (`x=250, y=1420, s=0.88`, face R, `fold`, `calm`); `Fire` pyre (`x=540, y=1445, s=1.15`); `rama` (`x=830, y=1420, s=0.88`, face L, `stand`, `sad`, head tilted down) | Static 0–0.4s (cover), slow push `1.00→1.05` | `LANKA KA SACH` (`y=320–470`) | **`gong`** hit at `0.00 s` + low drone | **OPEN** `pyre` motif + Hook Q |
| 2 | `01.02` | `5.01–8.52` | Reverence | `EST>ACT` | `divine` (1s blend; `Cloud`, `Hills`, `Ground`, low `Fire` embers at `x=540, y=1480, s=0.75`) | `brahma` (`x=540, y=780→960, s=0.88`, face R, `bless`, `calm`, descends from glowing clouds; **0 ground puppets below**) | Slow tilt down `y: -40→0` following descent | — | Shimmering celestial chime | Plant: Brahma arrives |
| 3 | `01.03` | `8.52–11.45` | Solemnity | `TWO>COSMIC` | `divine` (`Cloud`, `Wheel` mandala at `x=540, y=620, s=1.1` high above heads) | `brahma` (`x=270, y=1380, s=0.85`, face R, `point`→`bless`, `talk: 0.4`); `rama` (`x=810, y=1410, s=0.85`, face L, `fold`, `wonder`) | Gentle push `1.00→1.04` | — | Soft divine pad swell | Plant: Narayana reminder |
| 4 | `01.04` | `11.45–14.07` | Anticipation | `CROWD>CU` | `talk` (1s blend; `Lanka` far, `Hills`, `Ground`, `Flag`, `Dust`) | `hanuman` (`x=230, y=1420, s=0.78`, face R, `hold`, `calm`); `sugriva` (`x=540, y=1400, s=0.78`, face R, `stand`, `calm`); `angada` (`x=850, y=1420, s=0.78`, face L, `hold`, `calm`) | Wide → push/pan left onto `hanuman` CU (`s=1.22`) | — | Subtle tense strings | Plant: Army waits |
| 5 | `01.05` | `14.07–15.18` | Silence / Grief | `GRIEF` | `grief` (`Hills`, `Ground`, `HangingStars`, **dim 70% lit**, no flat silhouettes) | `sita` (`x=230, y=1420, s=0.76`, face R, `fold`, `sad`, `dim`); `lakshmana` (`x=540, y=1420, s=0.76`, face L, `stand`, `sad`, `dim`); `vibhishana` (`x=850, y=1420, s=0.76`, face L, `fold`, `sad`, `dim`) | Dead still (`1.00`) | `SAB SHAANT THE` | Music drops to near-silence | — |
| 6 | `02.00` | `15.18–16.48` | Focus | `CROWD` | `talk` (`Lanka` far, `Hills`, `Ground`, `Dust`) | `hanuman` (`x=210, y=1420, s=0.74`, face R, `stand`); `lakshmana` (`x=490, y=1420, s=0.74`, face R, `hold`); `rama` (`x=840, y=1410, s=0.84`, face L, `stand`, `calm`) | Slow pan right toward `rama` | — | Low tanpura drone enters | — |
| 7 | `02.01` | `16.48–19.59` | Resolve | `CU>ACT` | `talk` (warm spotlight vignette on edges) | `rama` (`x=540, y=1520, s=1.35`, face L, `stand`, `mood: 'sad'→'calm'`, head lifts + eyes raise at `17.5 s`) | Push `1.00→1.07` on face (`y=720–880`) | `MAUN TOOTA` | Soft breath / bow draw swell | Twist begins |
| 8 | `02.02` | `19.59–23.61` | Tenderness / Truth | `TWO>ACT` | `love` (1s blend; `Hills`, `Ground`, soft petals) | `sita` (`x=270, y=1420, s=0.86`, face R, `fold`, `calm`); `rama` (`x=830→760, y=1420, s=0.86`, face L, `walk` 1 step → `bless`, `talk: 0.85`, `calm`) | Medium two-shot, subtle track left | `"SITA PAVITRA HAIN"` | Warm flute / strings | **ANSWER** begins |
| 9 | `02.03` | `23.61–27.41` | Warning / Doubt | `ORB-F>CU` | `talk` (`Hills`, `Ground`, `Orb` `vision` at `x=340, y=780, r=220`) | `rama` (`x=800, y=1420, s=0.84`, face L, `think`, `sad`); Inside `Orb`: `crowdCitizen(0)` (`-70, s=0.42`, `point`) & `crowdCitizen(1)` (`+70, s=0.42`, `talk`). Last 1.4s: Orb closes → `rama` CU (`x=540, y=1520, s=1.32`) | Orb opens `0.4s` → push into `rama` CU | — | Whispering crowd texture + orb shimmer | — |
| 10 | `02.04` | `27.41–30.57` | Duty / Resolve | `CROWD>CU` | `talk` (`Lanka` far, `Hills`, `Ground`, `Dust`) | `brahma` (`x=220, y=1390, s=0.74`, face R, `stand`, `calm`); `hanuman` (`x=500, y=1420, s=0.74`, face R, `fold`, `calm`); `rama` (`x=840, y=1410, s=0.84`, face L, `proud`, `calm`) | Push onto `rama` (`x=840`) | — | Firm cello/string sustain | Payoff: Brahma's reminder |
| 11 | `03.01` | `30.57–33.67` | Emotion | `CROWD>ACT` | `love` (`Hills`, `Ground`, petals) | `hanuman` (`x=220, y=1420, s=0.78`, face R, `fold`, `sad`); `lakshmana` (`x=540, y=1420, s=0.78`, face R, `kneelHan`, `sad`); `vibhishana` (`x=860, y=1420, s=0.78`, face L, `fold`, `sad`) | Slow push `1.00→1.05`, heads bow at `31.8 s` | — | Soft emotional flute | Payoff: Army moved |
| 12 | `03.02` | `33.67–41.39` | Sacred Devotion | `TEXT` | `love` (`Hills`, `Ground`, golden petals) | `sita` (`x=270, y=1440, s=0.82`, face R, `fold`, `smile`); `rama` (`x=810, y=1440, s=0.82`, face L, `bless`, `calm`; subtle arm sway + Sita nod at `37.5 s` to prevent >6s static hold) | Continuous slow push `1.00→1.08` | **Shloka Card (`y=420–780`):** Devanagari `6.118.19` + word highlight + English gloss | Tanpura + temple bell resonance | — |
| 13 | `03.03` | `41.39–45.45` | Dawn / Union | `TWO>SYMBOL` | `love` (`Hills`, `Ground`, `Fire` dawn-lit at `x=540, y=1445, s=1.05`) | `sita` (`x=250, y=1420, s=0.88`, face R, `fold`, `smile`); `rama` (`x=830, y=1420, s=0.88`, face L, `bless`, `smile`) | Gentle pull-back `1.04→1.00` as dawn rays bloom | — | Warm major chord bloom | **CALLBACK** `pyre` motif |
| 14 | `04.01` | `45.45–47.82` | Celestial Awe | `ACT` | `divine` (1s blend; `Cloud` left/right, `Hills`, `Ground`, **0 ground puppets**) | `dasharatha` (`x=540, y=760→960, s=0.90`, face R, `bless`, `smile`, descends in radiant halo) | Tilt down `y: -30→0` | — | Celestial chime + harp swell | — |
| 15 | `04.02` | `47.82–52.16` | Blessing | `CROWD>ACT` | `divine` (`Cloud` upper tier, `Hills`, `Ground`, sparkles) | **Upper tier:** `dasharatha` (`x=540, y=760, s=0.74`, face R, `bless`, `smile`). **Ground (`y=1440`):** `sita` (`x=220, s=0.72`, face R, `fold`), `rama` (`x=540, s=0.74`, face R, `fold`), `lakshmana` (`x=860, s=0.72`, face L, `kneelHan`) | Slow pull-back `1.04→1.00` | — | Warm choir/string resolve | Payoff: Family blessed |
| 16 | `05.01` | `52.16–57.31` | Catharsis | `SYMBOL>ACT` | `love` (`Hills`, `Ground`, `Fire` embers at `x=540, y=1450, s=0.95`) | `hanuman` (`x=220, y=1430, s=0.76`, face R, `kneelHan`, `calm`); `vibhishana` (`x=860, y=1430, s=0.76`, face L, `fold`, `calm`); warm embers glow center | Slow push `1.00→1.05` toward embers | `SANDEH JALAYA` | Deep resonant bell + warm swell | **CLOSE** `pyre` motif + Mirror Close |
| 17 | `05.02` | `57.31–63.56` (+`4.5 s` outro) | Mystery Hook | `STAGE>OUTRO` | `night` (1s blend; `Fire` soft embers `x=540, y=1450, s=0.80`, `Stage` curtains) | `Stage` red-gold curtains draw inward cleanly framing embers (`57.31–63.56 s`), then close into `LeelaShortOutro` (`63.56–68.06 s`, AM Lotus Emblem + Like/Share/Subscribe) | Pull-back into Stage frame | `AGLI KATHA NEECHE` | Curtain whoosh + outro bells | **NEXT VIDEO** peak |

---

## 6. Audio Plan

- **Music Bed (`brand/music/cinematic.wav`):**
  - `0.00–14.07 s` (`s1`–`01.04`): Low dramatic bed (-14 dB under voice).
  - `14.07–15.18 s` (`01.05`): **Hard dip to -28 dB** for `"सब शांत थे।"` silence beat.
  - `15.18–33.67 s` (`02.00`–`03.01`): Warm emotional strings/flute swell (-13 dB).
  - `33.67–41.39 s` (`03.02` shloka): Sacred tanpura + soft temple bell resonance under `en-us-knox~chant`.
  - `41.39–57.31 s` (`03.03`–`05.01`): Uplifting dawn/divine resolve (-12 dB).
  - `57.31–68.06 s` (`05.02` + outro): Soft mystery fade into `LeelaShortOutro` bells.
- **SFX Cues:**
  - `0.00 s` (`01.01`): Deep `gong` hit (matches `script.json` `"sfx": "gong"`).
  - `5.01 s` (`01.02`) & `45.45 s` (`04.01`): Celestial shimmer chime on Brahma / Dasharatha descent.
  - `23.61 s` (`02.03`): Soft `Orb` open shimmer.
  - `57.31 s` (`05.02`): Subtle stage curtain draw.

---

## 7. Staging & Pacing Self-Check

- **Zero Character Overlapping (2026-11-30):** **PASS** — Every 2-shot (`540–580 px` gap), 3-shot (`280–320 px` gap), and celestial tier (`250 px` vertical gap) has explicit non-overlapping `(x, y, s)` coordinates.
- **Frame 0 Cover:** **PASS** — `sita` + `rama` + glowing `pyre` + bold `LANKA KA SACH` title plate at `0.00 s` on mute.
- **9:16 Safe Zones:** **PASS** — Faces in `y = 620–1060`, subtitles `bottom = 280` (`>= 260 px`), right rail `x > 940` clear.
- **Named = Shown:** **PASS** — Brahma (`01.02`–`01.03`), Ram, Sita, Hanuman, Lakshmana, Vibhishana, Dasharatha all shown whenever named.
- **Grounded Poses & No Flat Silhouettes:** **PASS** — `kneelHan` used for kneeling (`03.01`, `04.02`, `05.01`), nobody inside fire, `01.05` uses `dim` 70% lit puppets.
- **No Static Hold > 6 s:** **PASS** — Longest line (`03.02`, `7.72 s`) has continuous camera push, progressive Devanagari highlight, and puppet motion at `37.5 s`.
- **`script.json` `pic` / `motif` / `sfx` fidelity:** **PASS** — 100% preserved across all 17 lines.

---

## 8. Decisions

- [ ] **Approve** `visual-plan.md` as written for `LeelaShort` build
- [ ] **Tweak** (specify shot # or coordinate adjustment)
- **Suggestion:** On `03.02` (`TEXT`, `7.72 s`), highlight the final phrase `भास्करेण प्रभा यथा` in bright gold (`#f5c542`) right as Knox chants it (~`38.5 s`) so the metaphor lands visually before `03.03` dawn breaks.
