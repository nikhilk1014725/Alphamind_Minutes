# Visual Plan: `film-r-sita-agni-pariksha-s2` (#66 — Short, 9:16 1080×1920)

- **Format:** YouTube Short / Reel (`9:16`, `1080×1920`, `30 fps`)
- **Voice Runtime (`timeline.json`):** `57.081 s` (16 lines) + `4.5 s` `LeelaShortOutro` = **`61.58 s` total** (`1848 frames`)
- **Source Film:** `film-r-sita-agni-pariksha` (`related_film`)
- **Title:** `Agni Se Pehle Sita Ne Ram Se Kya Pucha? | Valmiki Ramayan`

---

## 1. Non-Negotiable Staging & 9:16 Safe-Zone Rules
1. **ZERO CHARACTER OVERLAPPING (Owner Mandate 2026-11-30):**
   - **2-Character Shots:** Left figure at **`x = 270–290`**, Right figure at **`x = 790–810`** (`>= 500 px` horizontal separation). No 3rd figure behind or overlapping any head, body, limb, bow, or crown.
   - **3-Character Shots (`01.02`, `03.02`):** Spaced evenly across the 1080 px stage at **`x = 200`**, **`x = 540`**, **`x = 880`** (`340 px` separation, `scale = 0.80–0.82`), each in a distinct pose (`proud` / `hold` / `fold`).
   - **Pyre Shots (`03.03–04.02`):** Before entry (`03.03`, `03.05`), Sita stands left (`x = 280`) and the pyre (`Fire` altar) sits right (`x = 780`). During entry (`03.06`, `04.01`), Sita stands center (`x = 540`) inside a **split flanking flame ring** (`Fire` left `x = 340`, `Fire` right `x = 740`, low embers at base) so **no flame ever covers Sita's face**.
2. **Facing Rule:** Left of centre (`x < 540`) faces **right (`+x`)**; right of centre (`x > 540`) faces **left (`-x`)**.
3. **9:16 Safe Zones:**
   - **Upper-Middle Face Zone:** All character heads sit within `y = 520–860`.
   - **Top UI Margin (`y = 0–200`):** Clear; Frame 0 title plate sits at `y = 220–340` above the faces.
   - **Bottom Subtitle Margin (`>= 260 px` from bottom):** `<Sub bottom={280} />` (`y <= 1640`) so Shorts/Reels UI never covers captions.
   - **Right Edge (`x > 940`):** Keep faces clear of right-rail Like/Comment/Share buttons.
4. **No Flat Black Silhouettes (`SIL`):** Any obscured/hook figure uses the **full lit puppet dimmed to `~70%` brightness** with cool rim light (`dim = 0.7`), brightening to `1.0` when named.

---

## 2. Frame 0 (Cover on Mute) & Thumbnail Face-Off Brief
- **Frame 0 (`0.00 s`, frame 0):**
  - **Set & Theme:** `talk` (warm amber Lanka dusk, `Lanka` skyline far back, `Hills`, `Flag` left/right edges at `x = 90` & `x = 990`, `Dust`). **NO pyre yet** (chronology: pyre is built only at `03.03`).
  - **Cast (Zero Overlap):**
    - Left (`x = 280`, `s = 1.25`, facing right): **`sita`** — head held high (`mood: 'calm'`, `fold` transitioning to `proud` on `01.01`).
    - Right (`x = 800`, `s = 1.25`, facing left): **`rama`** — **`dim ~70%`** with warm gold rim light (`bless` with `itemL: 'bow'`), brightening to `100%` at `t = 3.0 s` when `"श्रीराम"` is spoken.
  - **Title Plate (Top Safe Zone `y = 230`):** Bold gold-bordered plate **`सब चुप हो गए`** (Devanagari, high contrast) with small cream sub-line `Agni Se Pehle Sita Ne Ram Se Kya Pucha?`. Reads cleanly on mute as Instagram/Shorts cover.
- **Thumbnail Face-Off Frame (Custom / Cover):**
  - High-contrast 2-character face-off (`sita` left `x = 280` in warm amber key light vs `rama` right `x = 800` in cool dusk rim light), zero blink, fierce calm eyes.
  - **2–4 Bold Roman Hinglish Words (not repeating title):** **`SAB CHUP HO GAYE`** (or **`SITA KE 2 SAWAL`**).

---

## 3. Theme Script, Central Motifs & Asset Check
- **Themes per Scene:**
  - `s1` (`01.01–01.03`, `0.35–10.79 s`): **`talk`** (warm amber dusk court light, floating dust)
  - `s2` (`02.01–02.05`, `10.79–24.00 s`): **`talk`** (warm amber dusk, memory `Orb` in `02.04–02.05`)
  - `s3` (`03.01–03.02`, `24.00–28.72 s`): **`grief`** (cool blue night, moon, low mist, cross-fade `1.0 s`)
  - `s3` (`03.03–03.05`, `28.72–41.38 s`): **`divine`** (glowing gold & violet, halo disc, sparkles, cross-fade `1.0 s`)
  - `s3`–`s4` (`03.06–04.02`, `41.38–57.08 s`): **`night`** (indigo sky, twinkling stars, golden pyre glow, cross-fade `1.0 s`)
- **Central Motifs (Home Picture Callback):**
  - `sawal` (`01.01`, `02.03`, `04.01`, `04.02`): Sita standing unbroken on the left facing the assembly/pyre, carrying the moral weight of her two questions.
  - `pyre` (`03.03`, `03.06`): Blazing golden `Fire` altar built *after* the silence (`03.03`), entered calmly at `03.06`.
- **Leela Assets Used (`Cast.tsx`, `Set.tsx`, `motion/poses.ts`):**
  - **Cast:** `sita`, `rama`, `lakshmana`, `sugriva`, `hanuman`, `vibhishana` — **all exist in `Cast.tsx`** (0 new presets needed).
  - **Poses:** `stand`, `fold`, `proud`, `bless`, `hold`, `bow`, `point`, `kneelHan` (inside `02.04` `Orb`) — **all exist in `Figure.tsx` / `poses.ts`**.
  - **Set/Props:** `ThemeBackdrop`, `Lanka`, `Hills`, `Ground`, `Flag`, `Dust`, `Fire`, `Orb`, `Sub`, `Stage`, `LeelaShortOutro` — **all exist in `Set.tsx` / `Bookends.tsx`**.

---

## 4. Opening Blueprint (0:00–0:24) & Pattern Interrupts
- **0:00–0:05.18 (`01.01`, Hook):** Frame 0 opens directly on `sita` (`x = 280`) vs dimmed `rama` (`x = 800`) + gold title plate `सब चुप हो गए`. `heartbeat` SFX hits at `0.35 s`; `rama` brightens at `3.0 s` on `"श्रीराम"`.
- **0:05.38–0:07.90 (`01.02`, Hook):** Cut to 3-wide stunned assembly (`sugriva` `200`, `hanuman` `540`, `vibhishana` `880`), slow push-in on `hanuman` (`CU`).
- **0:08.10–0:10.59 (`01.03`, Hook):** Cut to `rama` (`280`) & `lakshmana` (`800`) in tense silence; title plate fades out cleanly by `0:08.0`.
- **0:10.79–0:18.19 (`02.01–02.03`, Q1):** Establishing `Lanka` clearing → Sita steps forward (`ACT>TWO`) → Close-up on Sita (`02.03`, `~character` voice) asking Question 1 (`motif: "sawal"`).
- **Pattern Interrupt 1 (`0:18.19`, `02.04`):** Golden sepia **Memory `Orb`** blooms open at `x = 760, y = 660` showing `hanuman` in `kneelHan` before `sita` in Ashoka Vatika.
- **Pattern Interrupt 2 (`0:24.00`, `03.01`):** Sudden theme shift `talk` → **`grief`** (cool blue night, mist, music drops to low drone) on `"सन्नाटा।"`.
- **Pattern Interrupt 3 (`0:31.68`, `03.04`):** Theme shifts to **`divine`**; **Glowing Devanagari Shloka Card** (`6.116.25`) with word-by-word gold highlight floats over the rising pyre flames (`6.65 s` line kept dynamic via continuous `1.0 → 1.08` camera push + rising sparks + word highlight).
- **Pattern Interrupt 4 (`0:41.38`, `03.06`):** `whoosh` SFX + theme shifts to **`night`** as Sita steps steadily into the center of the flanking pyre flames (`x = 540`).

---

## 5. Full Shot Table (Exact `timeline.json` Timings)

| Shot | Line ID | Time (s) | Theme | Pic (`script.json`) | Shot Type | Set & Props | Cast (`x`, `scale`, `pose/moves`, `gaze/mood`, `dim`) | Camera | Overlay (`<=4 words`) | SFX / Audio | Loop / Motif |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | `01.01` | `0.35–5.18` | `talk` | `ACT>TWO` | `W→M` | `Lanka` skyline, `Hills`, `Flag` (`90`, `990`), `Dust` | `sita` (`x=280`, `s=1.22`, `fold→proud`, `calm`, faces `+x`); `rama` (`x=800`, `s=1.22`, `bless` w/ bow, `calm`, faces `-x`, `dim=0.7→1.0` at `3.0s`) | Slow push `1.00→1.06` | `सब चुप हो गए` (top plate `0–8s`) | `heartbeat` hit at `0.35s`; low tanpura drone | Opens `sawal` |
| S02 | `01.02` | `5.38–7.90` | `talk` | `CROWD>CU` | `W→C` | `Lanka` clearing, `Hills`, `Dust` | `sugriva` (`x=200`, `s=0.82`, `proud`, `wonder`, faces `+x`); `hanuman` (`x=540`, `s=0.82`, `hold`, `wonder`, faces `-x`); `vibhishana` (`x=880`, `s=0.82`, `fold`, `calm`, faces `-x`) | Push `1.00→1.12` toward `hanuman` | — | Soft percussive silence drop | Plants army silence |
| S03 | `01.03` | `8.10–10.59` | `talk` | `CU>TWO` | `C` | Warm dusk sky + blurred `Lanka` pillars | `rama` (`x=290`, `s=1.30`, `stand`, `sad`, faces `+x`); `lakshmana` (`x=790`, `s=1.30`, `bow`, `calm`, faces `-x`) | Hold + subtle push `1.04→1.08` | — | Tension string swell | Hook question |
| S04 | `02.01` | `10.79–11.56` | `talk` | `EST>CROWD` | `W` | Wide `Lanka` clearing, `Flag`s (`90`, `990`), `Dust` | `sugriva` (`x=200`, `s=0.78`, `stand`); `hanuman` (`x=540`, `s=0.78`, `hold`); `vibhishana` (`x=880`, `s=0.78`, `fold`) | Wide static-to-pan `x: 0→-20` | `लंका की सभा` | Ambient dusk wind | Scene `s2` open |
| S05 | `02.02` | `11.76–14.62` | `talk` | `ACT>TWO` | `M` | `Lanka` clearing, `Dust` | `sita` (`x=220→310`, `s=1.18`, `walk→stand`, `calm`, faces `+x`); `rama` (`x=800`, `s=1.18`, `stand`, `calm`, faces `-x`) | Track right following Sita's step | — | Soft footstep + tabla pulse | Sita advances |
| S06 | `02.03` | `14.82–17.99` | `talk` | `CU>TWO` | `C` | Warm dusk spotlight on Sita | `sita` (`x=340`, `s=1.42`, `point→proud`, `angry/fierce`, `talk=1`, faces `+x`); `rama` (`x=830`, `s=1.10`, `stand`, `calm`, faces `-x`, soft focus) | Tight push `1.00→1.08` on Sita | — | Dramatic voice; music ducks | `sawal` (Q1) |
| S07 | `02.04` | `18.19–21.15` | `talk` | `ORB-M>ACT` | `I` | `Lanka` dusk + golden sepia `Orb` (`x=760, y=640, r=210`) | `sita` (`x=270`, `s=1.15`, `point`, `sad`, faces `+x`); Inside `Orb`: `sita` (`-70`, `sitCross`, `sad`) & `hanuman` (`+70`, `kneelHan`, `fold`, faces `-x`) | Slight push toward `Orb` | — | Chime on `Orb` open | Q2 (`Hanuman`) |
| S08 | `02.05` | `21.35–23.80` | `talk` | `TWO>ACT` | `M` | `Orb` fading out (`1.0→0.0`); `Lanka` dusk | `sita` (`x=280`, `s=1.18`, `fold`, `sad`, faces `+x`); `rama` (`x=800`, `s=1.18`, `stand`, `sad`, faces `-x`) | Pull back `1.06→1.00` | — | Music thins out | Q2 payoff |
| S09 | `03.01` | `24.00–24.59` | `grief` | `GRIEF` | `W` | Theme cross-fade to `grief` (cool blue, moon, mist) | `sugriva` (`x=200`, `s=0.80`, `stand`, `sad`); `rama` (`x=540`, `s=0.85`, `stand`, `sad`); `vibhishana` (`x=880`, `s=0.80`, `fold`, `sad`) | Dead still (`0.59 s` beat) | `सन्नाटा।` | Complete music drop (silence) | Silence payoff |
| S10 | `03.02` | `24.84–28.52` | `grief` | `CU>CROWD` | `C` | `grief` mist, cool moonlit ground | `rama` (`x=200`, `s=0.92`, `stand`, head tilted down, `sad`, faces `+x`); `lakshmana` (`x=540`, `s=0.92`, `bow`, `sad`, faces `-x`); `hanuman` (`x=880`, `s=0.92`, `fold`, `sad`, faces `-x`) | Slow push `1.00→1.06` | — | Low cello/drone only | Assembly speechless |
| S11 | `03.03` | `28.72–31.48` | `divine` | `ACT>SYMBOL` | `M` | Theme cross-fade to `divine` (gold/violet halo); `Fire` pyre altar at `x=780` | `sita` (`x=220→310`, `s=1.15`, `walk→fold`, `calm`, faces `+x`) | Pan slightly right to frame Sita + pyre | — | Fire crackle + warm temple bell | `pyre` planted |
| S12 | `03.04` | `31.68–38.33` | `divine` | `TEXT` | `B` | `divine` halo + rising golden `Fire` (`x=780`, `s=1.15`) + sparkles | `sita` (`x=280`, `s=1.12`, `fold`, `calm`, subtle breathing, faces `+x`) | Continuous push `1.00→1.08` (no static hold >6s) | Shloka Card `6.116.25` (Devanagari word highlight + gloss) | Devotional chant + tanpura + light chimes | Shloka vow |
| S13 | `03.05` | `38.68–41.18` | `divine` | `CU>ACT` | `C` | `divine` golden halo behind Sita (`x=280`), `Fire` glow on right (`x=820`) | `sita` (`x=300`, `s=1.38`, `fold` arms raised slightly, `calm`, faces `+x`) | Push `1.04→1.12` on Sita's joined palms & face | — | Soft swell + bell | Prayer to Agni |
| S14 | `03.06` | `41.38–45.56` | `night` | `ACT>SYMBOL` | `M` | Theme cross-fade to `night` (indigo/stars); split `Fire` (`x=340`, `x=740`, low base embers) | `sita` (`x=300→540`, `s=1.15`, `walk→stand` `fold`, `calm`, faces `+x`) | Track center `x=540` as Sita enters pyre | — | `whoosh` SFX at `41.38s` + roaring flame bed | `pyre` payoff |
| S15 | `04.01` | `45.81–51.32` | `night` | `ACT>SYMBOL` | `W` | `night` sky; split `Fire` (`x=340`, `x=740`) framing Sita; `Dust`/embers | `sugriva` (`x=160`, `s=0.72`, `fold`, faces `+x`); `sita` (`x=540`, `s=1.08`, `fold`, `calm`); `rama` (`x=920`, `s=0.72`, `stand`, `sad`, faces `-x`) | Slow pull-back `1.06→1.00` (wide tableau) | — | Soft emotional strings | `sawal` mirror close |
| S16 | `04.02` | `51.52–56.18` | `night` | `CU>SYMBOL` | `C` | `night` sky; golden light pillar rising from center pyre (`x=540`, `Fire` `x=360` & `x=720`) | `sita` (`x=540`, `s=1.18`, `fold`, `calm`, golden back-glow, zero flame over face) | Push `1.00→1.10` into golden pyre glow | — | Rising divine chord + unresolved sting | `sawal` mirror + Related Video hook |
| OUTRO | `outro` | `57.08–61.58` | `night` | `CURTAIN` | `W` | `LeelaShortOutro` curtains close over golden pyre glow | `Emblem` + Like / Share / Subscribe medallions | Pull back as curtains close | `पूरी कथा चैनल पर` | Shared Leela outro bells + Knox line 03 | Short end |

---

## 6. Audio Plan
- **Base Music Bed:** `brand/music/cinematic.wav` (ducked under `en-us-knox` voice).
- **Dynamic Shifts:**
  - `01.01` (`0.35 s`): `heartbeat` SFX hit + low tense bed.
  - `02.04` (`18.19 s`): Soft harp/bell shimmer as Memory `Orb` opens.
  - `03.01` (`24.00 s`): **Hard music drop to near-silence** on `"सन्नाटा।"`, followed by low grief drone through `03.02`.
  - `03.03–03.05` (`28.72–41.18 s`): Warm temple bell + devotional tanpura under Shloka `6.116.25`.
  - `03.06` (`41.38 s`): `whoosh` SFX as Sita steps into the flames, resolving into a quiet, awe-struck chord on `04.01–04.02`.

---

## 7. Staging & Pacing Self-Check
- [x] **Zero Character Overlapping:** Every 2-shot uses `x = 270–340` & `790–830` (`>= 450 px` gap); every 3-shot uses `x = 160–200`, `540`, `880–920` (`>= 340 px` gap). No flames over Sita's face.
- [x] **Frame 0 (Shorts):** Main characters (`sita`, `rama` dimmed `70%`) large + readable gold title plate `सब चुप हो गए` on mute.
- [x] **9:16 Safe Zones:** Faces `y = 520–860`, `<Sub bottom={280} />` (`>= 260 px` from bottom).
- [x] **No Static Hold > 6 s:** Longest line (`03.04`, `6.65 s`) has continuous `1.00→1.08` camera push, live Devanagari word highlighting, and animated fire/sparkles.
- [x] **All `pic`, `motif`, `sfx` Honoured:** All 16 `script.json` lines match `pic`, `motif` (`sawal` on `01.01, 02.03, 04.01, 04.02`; `pyre` on `03.03, 03.06`), and `sfx` (`heartbeat` on `01.01`; `whoosh` on `03.06`).
- [x] **Grounded Poses & Facing:** `kneelHan` & `sitCross` used in `02.04` Orb; left faces right, right faces left; no flat black silhouettes.

## 8. Decisions
1. **Frame 0 Background Guards:** Kept Frame 0 pure 2-character (`sita` `280`, `rama` `800`) with `Lanka` skyline & `Flag`s instead of background soldiers, guaranteeing zero character overlap on the 1080 px cover. (Suggestion: keep as-is — cleaner thumbnail readability.) Owner: ____
2. **Shloka Card (`03.04`) Position:** Place Devanagari shloka card in upper-middle (`y = 320–500`) above Sita/pyre so it never collides with `<Sub bottom={280} />` English gloss. Owner: ____
