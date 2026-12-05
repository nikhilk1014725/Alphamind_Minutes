# Visual Plan: `film-r-sita-dharti-mein-samaa` (#74)

- **Format:** Leela Puppet Theatre Film (`16:9`, `1920x1080`, `30 fps`)
- **Length:** `138` lines | `529.234 s` voice + `15.0 s` `LeelaOutro` = `544.234 s` (`~9m 04s`)
- **Title:** `Sita Dharti Mein Kyun Samaa Gayi? | Valmiki Ramayan`
- **Binge-Bridge Target:** `film-r-ram-sarayu-jal-samadhi` (*"राम सरयू में क्यों समा गए?"* / `अगली कथा: सरयू का अंतिम पग`)
- **Rule Baseline:** 2026-11-28 Leela + Maya v2 grammar (`visual-director.md`, `maya-visual-grammar.md`, `leela-style-guide.md`, `visual-direction-playbook.md`).

---

## 1. Thumbnail Face-Off Brief

- **Composition (`1280x720`, actual Leela rig):**
  - **Left (`x ≈ 420`, facing right):** `sita` (plain ochre saree, `crown: 'none'`, unadorned throat, `fold` or calm lowered-gaze posture, `mood: 'calm'`, zero blink). Warm golden rim light rising from the cracked earth below her.
  - **Right (`x ≈ 1480`, facing left):** `ramaKing` (king crown, `mood: 'sad'` / conflicted furrow, gripping throne arm / bow at side, zero blink). Cool indigo-amber split rim light.
  - **Center Divider (`x ≈ 960`):** A jagged golden crack splitting the dark Naimisha pavilion floor, light surging upward between them. `valmiki` dimmed (~50% opacity) in the deep background center.
  - **Contrast & Tone:** High-contrast dramatic rim light (`#ffcf73` gold vs `#1a2238` deep indigo), zero pastel/storybook wash, zero crying face.
- **Bold Roman Hinglish Text (3 words, does NOT repeat title):**
  - **`EK AUR PARIKSHA`** (or alternate: **`AAKHIRI SHARAT`**) — placed upper-center in bold gold serif with dark-brown stroke.

---

## 2. Colour / Theme Script & Traditional Set Decor

Every set carries 3–5 low-contrast traditional architectural/cultural motifs (`Set.tsx` + `Theme.tsx`) — never an empty sky and floor. Theme transitions cross-fade over `~1.0 s` (`30 frames`).

| Chapters | Lines | `ThemeId` | Mood & Grade | Traditional Set & Decor Mix |
|---|---|---|---|---|
| `ch01` | `01.01`–`01.07` | `talk` | Warm amber court light, calm dust, heavy vignette | **Naimisha Pavilion:** carved wooden pillars, marigold torans, white/gold cloth canopy, packed earth center circle, raised royal dais, `HangingDeepas` |
| `ch02` | `02.01`–`02.13` | `talk` | Warm amber -> dusk forest shadow | **Pavilion -> Forest Path -> Valmiki Ashram:** `AshramHut`, `BanyanTree`, hanging oil lamps, kusha grass mat, sal trees |
| `ch03` | `03.01`–`03.12` | `love` | Soft dawn pink & gold, falling petals | **Tamsa Ashram & Dawn Trail:** `AshramHut`, moonlit Tamsa river flat, woven mat, `BanyanTree`, morning mist & golden petals |
| `ch04` | `04.01`–`04.11` | `divine` | Glowing gold & violet, halo disc, sparkles | **Naimisha Grand Assembly:** multi-tier pavilion pillars, `Yupa` / ceremonial banners, packed earth center, `HangingDeepas`, `Dust` |
| `ch05` | `05.01`–`05.11` | `divine` | Radiant gold-violet court light | **Naimisha Grand Assembly:** sacred yajna `Fire` beside `valmiki`, dais, carved arches, lotus floor border |
| `ch06` | `06.01`–`06.12` | `talk` | Tightened warm amber, darker vignette | **Naimisha Assembly (King's Dilemma):** raised dais, royal crown prop, carved pillars, dimmed outer citizen rows |
| `ch07` | `07.01`–`07.12` | `grief` | Cool blue night, moon, low mist | **Naimisha Assembly (Isolated Center):** cooled spotlight (`lz-spot`) on `sita` in center circle, swaying white pavilion curtains, `Orb` memory insets |
| `ch08` | `08.01`–`08.11` | `grief` | Cool blue night + rising golden soil glow | **Naimisha Assembly (Bare Earth Focus):** packed earth floor close-ups, `sita` bowing toward soil, golden under-glow starting at `08.11` |
| `ch09` | `09.01`–`09.11` | `divine` | Bright gold & violet surge, heavy halo rays | **Naimisha Assembly (Earthquake):** trembling pillars, golden ground ripples, `EarthCrack` opening with surging light |
| `ch10` | `10.01`–`10.11` | `divine` | Blinding divine gold, floral shower | **Split Earth & Divine Throne:** `EarthCrack` chasm, `Shesha`/`Vasuki` Nagas, `EarthThrone` ascending, falling petals, sealing earth at `10.10` |
| `ch11` | `11.01`–`11.13` | `grief` | Cool blue mist + soft lingering gold | **Sealed Pavilion:** sealed `EarthCrack` seam with white petal, `ramaKing` bow on earth, `brahma` descent glow, empty threshold at `11.13` |
| `ch12` | `12.01`–`12.03` | `night` | Indigo sky, stars, moon + Sarayu silver | **Binge-Bridge:** empty Ayodhya throne room -> dawn silver `SarayuRiver` -> `Stage` curtains closing into `LeelaOutro` |

---

## 3. Central Visual Motifs & Continuity Table

Shots sharing a `motif` reuse the same set and framing. The hook's `robes` and `earth` motifs return at the close (`11.10`–`11.13`).

| Motif | Planted | Recurring Beats | Payoff / Close Callback |
|---|---|---|---|
| `robes` | `01.01` (dimmed figure in plain ochre robes at Naimisha threshold) | `03.02` (folded hands on ochre robe), `03.10` (walking behind Valmiki), `08.07` (ochre veil stirring before bowing) | `11.13` (exact `01.01` empty Naimisha threshold framing; quiet memory of ochre robes in evening light) |
| `earth` | `01.04` (CU: Sita's bare feet on packed earth floor) | `03.06` (hand on bare soil), `04.06` (stepping onto bare earth), `06.11` (standing below on bare earth), `08.02` (gaze on bare earth), `09.05` (golden ripples), `09.10` (glowing crack), `10.01` (earth splits), `10.09` (throne descends) | `11.10` (sealed crack glowing softly) & `11.12` (macro sealed seam with single white petal) |

---

## 4. Cast, Creature & Set Asset Audit (For Editor)

### Existing Presets Used (`Cast.tsx`, `Creatures.tsx`, `Set.tsx`)
- **Cast (`Cast.tsx`):** `ramaKing` (Shri Ram — keep one preset consistently throughout), `sita`, `valmiki`, `lav`, `kush`, `vasishtha`, `vishvamitra`, `sugriva`, `vibhishana`, `lakshmana`, `bharata`, `shatrughna`, `brahma`, `ayodhyaSoldier1`, `ayodhyaSoldier2`, `servant1`, `king1`, `king2`, `ascetic1`, `ascetic2`.
- **Creatures (`Creatures.tsx`):** `Ashva` (`coat='brown'` / `'black'`, `gallop` prop for `02.04`, `02.04a`, `02.11`), `Shesha` (`hoods={7}`) & `Vasuki` (`pose='rise'`) for Nagas supporting the throne (`10.04`).
- **Set (`Set.tsx`):** `ThemeBackdrop`, `Stage`, `Orb`, `AshramHut`, `BanyanTree`, `Yupa`, `HangingDeepas`, `Dust`, `Fire`, `Ground`, `Sub`.

### New Presets / Props Needed (Flagged for Editor)
1. **`Cast.tsx` — `bhumiDevi` (Bhumi Devi / Mother Earth):** Needed in `ch10` (`10.05`–`10.09`). Spec: `body: 'female'`, `WHEAT` skin, `lower: 'saree'` in rich earth-emerald & gold (`#2f7a4a` / `#f2c14e`), `crown: 'queen'`, `tilak: 'dot'`, `mood: 'smile'`, `extra: ['lotus', 'lotus']` or `bless` arms.
2. **`Cast.tsx` — `sitaAshram` (or `sita` override props):** Script explicitly stresses plain ochre robes and *no necklace/ornaments* (`01.04`, `04.08`). Use `sita` with `crown: 'none'`, `gem: 'none'`, plain ochre `lc: '#d87624'` so she contrasts cleanly with `ramaKing`'s royal regalia.
3. **`Cast.tsx` — `janaka` (optional for `08.03` `ORB-M`):** Elder bearded king (`body: 'old'`, `crown: 'king'`, `lc: '#f5c542'`), or reuse `king1` with `baby` prop (`sita` infant).
4. **`Set.tsx` — New Props:**
   - `NaimishaPavilion`: Grand yajna mandap pillars with marigold torans, white/gold canopy drapes, raised royal dais, packed earth center circle.
   - `EarthCrack`: Animated ground fissure (`crack: 0..1` width + surging golden glow underneath; `sealed: true` mode for `11.10`–`11.12` with single white petal).
   - `EarthThrone`: Radiant jeweled golden throne (`sitThrone` compatible) rising from `EarthCrack` on `Shesha`/`Vasuki` heads (`10.03`–`10.09`).
   - `RoyalScroll`: Wax-sealed parchment scroll prop for `02.05`–`02.08`.
   - `RiverBank`: Reusable water band for `Tamsa` (moonlit night, `03.03`) and `Sarayu` (dawn silver, `12.02`–`12.03`).

---

## 5. Opening Blueprint (0:00–0:38, Second-by-Second)

- **0.00–2.97 s (`01.01`, Frame 0):** **NO fade-in, NO closed curtains, NO title card.** Frame 0 opens mid-confrontation inside Naimisha assembly (`CROWD>SIL`): sages & kings leaning forward; at the threshold stands **`sita` dimmed ~70%**, cooled rim light, back-lit in plain ochre robes (full puppet visible, never flat black). `sfx: whoosh`.
- **2.97–7.80 s (`01.02`):** `ORB-M>TWO` — Memory orb opens beside dimmed Sita showing `lav` & `kush` with veenas singing in court (`0:03–0:08` hook question lands).
- **7.80–12.03 s (`01.03`):** `CROWD` — Pan across royal dais: `ramaKing` seated high (`sitThrone`), surrounded by `vasishtha`, `vishvamitra`, `king1`, `king2`, citizens.
- **12.03–16.24 s (`01.04`):** `CU>SYMBOL` — Tight macro on Sita's bare feet on the packed earth (`earth` motif) and plain ochre hem (`robes` motif).
- **16.24–29.67 s (`01.05`):** **Shloka Card (`TEXT`)** lands **after the hook (~0:16)**. *Uttara Kanda 96.16* in gold Devanagari with word highlight + English gloss. Two-stage hold: `16.2–22.8 s` verse over hushed hall; `22.8–29.7 s` slow push toward Sita + English gloss.
- **29.67–34.67 s (`01.06`):** `CU>SYMBOL` — Full warm light on Sita's steady lowered eyes (`mood: 'calm'`), golden halo glow behind head.
- **34.67–38.13 s (`01.07`):** `TWO` — Master Loop question: `ramaKing` looking across the hall toward `valmiki`.

---

## 6. Pattern Interrupt Schedule (Every 45–60 s)

| Window | Time | Line | Interrupt Type (Visual + Audio) |
|---|---|---|---|
| `0:00–0:45` | `0:03`, `0:16` | `01.02`, `01.05` | Memory `Orb` (`Lav-Kush`) + Shloka Card `TEXT` + `whoosh` |
| `0:45–1:40` | `0:46`, `0:55`, `1:30` | `02.04`, `02.05`, `03.03` | Galloping `Ashva` night ride + Macro wax seal + `talk`->`love` Tamsa moonlit river shift |
| `1:40–2:35` | `1:40`, `2:27` | `03.07`, `04.05` | Banyan `ORB-M` + `divine` theme + `sfx: bell` as entire crowd rises |
| `2:35–3:30` | `3:02`, `3:24` | `05.03`, `05.06` | Shloka Card 2 `TEXT` + Sacred `Fire` tapasya symbol beside Valmiki |
| `3:30–4:35` | `3:54`, `4:11`, `4:32` | `06.02`, `06.05`, `06.10` | Shloka Card 3 `TEXT` + Lanka fire `ORB-M` + `SHOCK>CROWD` stunned sages |
| `4:35–5:35` | `4:48–5:05`, `5:30` | `07.04–07.06`, `08.03` | **Sag-Point Triple Memory Orb Cascade** (Lanka fire -> Ganga bank -> 12 yrs) + Janaka furrow `ORB-M` |
| `5:35–6:30` | `5:44`, `5:54`, `6:05` | `08.08`, `08.10`, `09.02` | `CU` + `sfx: bell` + `SHOCK` Ram half-rising + Shloka Card 4 `TEXT` |
| `6:30–7:30` | `6:31`, `6:50`, `6:57`, `7:02` | `09.06`, `09.10`, `10.01`, `10.03` | `SHOCK` + `sfx: boom` earthquake + `MACRO` crack + Earth splits + `EarthThrone` on Nagas |
| `7:30–8:30` | `7:32`, `7:56`, `7:59` | `10.10`, `11.05`, `11.06` | `ACT>SHOCK` + `sfx: whoosh` Ram lunges + `brahma` descent + Shloka Card 5 `TEXT` |
| `8:30–9:04` | `8:23`, `8:27`, `8:41` | `11.12`, `11.13`, `12.02` | `MACRO` petal on seam + Hook `robes` callback + `sfx: bell` Sarayu Binge-Bridge |

---

## 7. Full Shot Table (All 138 Lines; >6 s Lines Split into Two-Stage Moves)

> **Conventions:** Type = `W` (Wide/Est/Crowd), `M` (Medium/Two), `C` (Close-Up), `I` (Insert/Macro/Symbol/Orb), `B` (Bookend/Text/Stage). Facing = left of center faces right (`R`), right of center faces left (`L`). Never two adjacent identical shot types without a camera/stage change; static holds `<= 6 s`.

| Shot | Line | Time (s) | Emotion | Type | Pic | Theme & Set | Cast + `<Actor>` Pose / `moves` + Gaze | Camera | Overlay (≤4 words) | SFX / Motif |
|---|---|---|---|---|---|---|---|---|---|---|
| S01 | `01.01` | 0.35–2.97 | Tense | W | `CROWD>SIL` | `talk` / Naimisha Pavilion | `ramaKing` (`sitThrone`, R), `vasishtha`/`vishvamitra` (`sitCross`, R); `sita` (`stand`, **dim 70%**, L) at threshold | Locked wide, subtle push | — | `whoosh` / `robes` |
| S02 | `01.02` | 2.97–7.80 | Mystery | I | `ORB-M>TWO` | `talk` / Pavilion Gate | `sita` (dim 70%, L) + `Orb(memory)` w/ `lav`, `kush` (`veena`, R/L) | Slow push onto `Orb` | — | — |
| S03 | `01.03` | 7.80–12.03 | Grandeur | W | `CROWD` | `talk` / Naimisha Dais | `ramaKing` (`sitThrone`, R), `king1`, `king2`, `ascetic1`, `ascetic2` (`sitCross`) | Slow pan L->R across dais | — | — |
| S04 | `01.04` | 12.03–16.24 | Poignant | I | `CU>SYMBOL` | `talk` / Pavilion Floor | `sita` lower hem & bare feet on earth | Macro tilt down to feet | — | `earth`, `robes` |
| S05a | `01.05` | 16.24–22.80 | Reverent | B | `TEXT` | `talk` / Pavilion | `sita` & assembly held soft behind gold Devanagari card | Static wide hold | *Uttara Kanda 96.16* | Shloka 1 (pt 1) |
| S05b | `01.05` | 22.80–29.67 | Reverent | C | `TEXT` | `talk` / Pavilion | Slow push toward `sita` (light warming) + English gloss reveal | Slow push-in | *Pure vows, rumors* | Shloka 1 (pt 2) |
| S06 | `01.06` | 29.67–34.67 | Resolve | C | `CU>SYMBOL` | `talk` / Pavilion | `sita` (`calm`, eyes lowered, full warm light + halo glow) | Tight CU, spotlight | — | — |
| S07 | `01.07` | 34.67–38.13 | Inquiry | M | `TWO` | `talk` / Pavilion | `ramaKing` (`sitThrone`, R, looking L) across to `valmiki` (`stand`, L) | Medium two-shot | *WHO SUMMONED HER?* | — |
| S08 | `02.01` | 38.13–40.37 | Thoughtful | W | `EST` | `talk` / Naimisha Dais | `ramaKing` (`sitThrone`, `think`, R), `servant1` (`fold`, L) | Establishing wide | — | — |
| S09 | `02.02` | 40.37–43.48 | Realization | I | `ORB-M` | `talk` / Dais | `ramaKing` (R) + `Orb(memory)` w/ `lav`, `kush` (`veena`) | Push toward `Orb` | — | — |
| S10 | `02.03` | 43.48–46.47 | Tender | C | `CU` | `talk` / Dais | `ramaKing` (`mood: 'smile'`, soft eyes) | CU face | — | — |
| S11 | `02.04` | 46.47–51.02 | Urgent | W | `ACT` | `talk` / Forest Dusk | `ayodhyaSoldier1` on `Ashva` (`coat='brown'`, `gallop=1`) riding L->R | Tracking pan L->R | — | — |
| S12 | `02.04a` | 51.02–54.82 | Urgent | M | `ACT` | `talk` / Sal Forest | `ayodhyaSoldier1`, `ayodhyaSoldier2` on `Ashva` (`gallop=1.2`) w/ torches | Medium tracking | — | — |
| S13 | `02.05` | 54.82–57.54 | Stern | I | `CU>SYMBOL` | `talk` / Dais | Macro: `RoyalScroll` being stamped with wax seal | Extreme macro | *ONE STERN CONDITION* | — |
| S14 | `02.06` | 57.54–63.61 | Stern | M | `TWO>ACT` | `talk` / Dais | `ramaKing` (`point`, `talk`, R) handing `RoyalScroll` to `servant1` (`fold`, L) | Medium two-shot | — | — |
| S15 | `02.07` | 63.61–66.00 | Journey | W | `EST>ACT` | `talk` / Tamsa Ashram | `AshramHut`, `BanyanTree`, `ayodhyaSoldier1` dismounting (`walk`) | Wide establishing | — | — |
| S16 | `02.08` | 66.00–70.68 | Respect | M | `TWO` | `talk` / Ashram Yard | `servant1` (`pranam`/`bow`, L) before `valmiki` (`sitCross`, R) | Medium two-shot | — | — |
| S17 | `02.09` | 70.68–74.58 | Calm | M | `TWO` | `talk` / Ashram Yard | `valmiki` (`sitCross`, `calm`, R) listening to `servant1` (L) | Slight push on Valmiki | — | — |
| S18 | `02.10` | 74.58–76.75 | Resolute | C | `CU` | `talk` / Ashram Fire | `valmiki` (`mood: 'calm'`, `talk`, firelight rim) | CU face | — | — |
| S19 | `02.11` | 76.75–79.14 | Departure | W | `ACT` | `talk` / Forest Dusk | `ayodhyaSoldier1` on `Ashva` (`gallop=1`) riding away R->L | Wide pull-back | — | — |
| S20 | `02.12` | 79.14–81.61 | Quiet | W | `EST` | `talk` / Dark Ashram | `AshramHut` under darkening trees, faint diya glow | Locked wide | — | — |
| S21 | `02.13` | 81.61–84.39 | Inquiry | M | `ACT` | `talk` / Ashram Path | `valmiki` (`moves="walk to x 860"`, L->R) toward `sita`'s hut | Slow tracking | *DID SHE AGREE?* | — |
| S22 | `03.01` | 84.39–86.79 | Humility | M | `TWO` | `love` / Hut Door | `sita` (`fold`, head bowed, R) before `valmiki` (`bless`, L) | Medium two-shot | — | — |
| S23 | `03.02` | 86.79–90.03 | Devotion | C | `CU` | `love` / Hut Door | `sita` folded hands against plain ochre saree | Macro CU hands | — | `robes` |
| S24 | `03.03` | 90.03–94.64 | Serene | W | `EST` | `love` / Tamsa River | Moonlit `RiverBank` beside `AshramHut` | Slow wide pan | — | — |
| S25 | `03.04` | 94.64–97.10 | Tender | M | `TWO` | `love` / Inside Hut | `lav`, `kush` (`lieBack` on woven mat, sleeping) | Medium low angle | — | — |
| S26 | `03.05` | 97.10–99.53 | Maternal | M | `ACT>TWO` | `love` / Inside Hut | `sita` (`kneelHan`, leaning gently over `lav`, `kush`) | Soft push-in | — | — |
| S27 | `03.06` | 99.53–100.25 | Quiet | I | `ACT>SYMBOL` | `love` / Outside Hut | `sita` (`sitCross`, L) palm resting on bare soil | Tilt down to hand/earth | — | `earth` |
| S28 | `03.07` | 100.25–104.71 | Memory | I | `ORB-M` | `love` / Outside Hut | `sita` (L) + `Orb(memory)` w/ `sita` teaching `lav`/`kush` under `BanyanTree` | Push into `Orb` | — | — |
| S29a | `03.08` | 104.71–108.00 | Resolve | C | `CU>EST` | `love` / Outside Hut | `sita` (`talk`, tearless resolve, looking up) | CU face (`achernar`) | — | — |
| S29b | `03.08` | 108.00–111.28 | Resolve | W | `CU>EST` | `love` / Outside Hut | Pull back to `EST` `sita` small beneath vast night sky | Slow pull-back | — | — |
| S30 | `03.09` | 111.28–115.01 | Dawn | W | `EST` | `love` / Forest Dawn | Pale golden dawn light over `AshramHut` & `BanyanTree` | Establishing wide | — | — |
| S31 | `03.09a` | 115.01–117.75 | Farewell | M | `TWO>ACT` | `love` / Hut Door | `sita` (`stand`, turning back toward `lav` & `kush` inside) | Medium two-shot | — | — |
| S32 | `03.09b` | 117.75–122.31 | Resolve | W | `ACT` | `love` / Ashram Gate | `sita` (`moves="walk to x 1200"`, L->R) past `BanyanTree` | Tracking wide | — | — |
| S33 | `03.10` | 122.31–126.26 | Solemn | M | `ACT>TWO` | `love` / Forest Trail | `valmiki` (`walk`, R) ahead, `sita` (`walk`, L) behind in ochre | Side tracking L->R | — | `robes` |
| S34 | `03.11` | 126.26–127.28 | Silence | W | `TWO` | `love` / Misty Trees | `valmiki` & `sita` small among tall misted sal trees | Wide locked | — | — |
| S35 | `03.12` | 127.28–131.25 | Awe | W | `EST>CROWD` | `love` / Pavilion Gate | Grand Naimisha gate packed with citizens & kings | Establishing wide | *WHAT AWAITED THEM?* | — |
| S36 | `04.01` | 131.25–134.57 | Grandeur | W | `CROWD` | `divine` / Pavilion | Wide tiered crowd: sages, kings, vanaras, citizens | Slow crane down | — | — |
| S37a | `04.02` | 134.57–137.90 | Reverent | M | `CROWD` | `divine` / Dais | `vasishtha` (`sitCross`, L) & `vishvamitra` (`sitCross`, R) | Slow pan L->R | — | — |
| S37b | `04.02` | 137.90–141.28 | Reverent | M | `CROWD` | `divine` / Dais | Pan continues to `sugriva` (`sitCross`, L) & `vibhishana` (`sitCross`, R) | Slow pan L->R | — | — |
| S38 | `04.03` | 141.28–144.14 | Eager | W | `CROWD` | `divine` / Outer Hall | Citizens (`servant1`, `ascetic1`, `ascetic2`, `king1`) craning forward | Medium-wide pan | — | — |
| S39 | `04.04` | 144.14–147.67 | Anticipation | W | `ACT>CROWD` | `divine` / Hallway | Heads turning in ripple toward pavilion archway | Pan toward arch | — | — |
| S40 | `04.05` | 147.67–149.64 | Awe | W | `CROWD` | `divine` / Pavilion | Entire assembly rising to feet (`stand`) in unison | Wide locked | — | `bell` |
| S41 | `04.05a` | 149.64–150.99 | Silence | M | `CROWD` | `divine` / Pavilion | Elders (`vasishtha`, `king1`, `king2`) standing still (`fold`) | Medium hold | — | — |
| S42 | `04.05b` | 150.99–152.82 | Eager | C | `CROWD` | `divine` / Archway | Close faces in crowd looking toward entrance | Tight crowd | — | — |
| S43 | `04.06` | 152.82–154.69 | Poise | M | `ACT` | `divine` / Center | `sita` (`moves="walk to x 960"`) stepping onto bare earthen center | Medium low angle | — | `earth` |
| S44 | `04.07` | 154.69–157.56 | Serene | C | `CU` | `divine` / Center | `sita` (`fold`, eyes cast down, serene `calm`) | CU face & hands | — | — |
| S45a | `04.08` | 157.56–160.80 | Radiant | C | `CU>SYMBOL` | `divine` / Center | `sita` unadorned throat & calm face | CU face | — | — |
| S45b | `04.08` | 160.80–163.94 | Radiant | I | `CU>SYMBOL` | `divine` / Center | Golden sun-halo radiance blooming behind `sita`'s head | Push + glow bloom | — | — |
| S46 | `04.09` | 163.94–166.21 | Pain | M | `TWO` | `divine` / Pavilion | `ramaKing` (`sitThrone`, R) gazing across at `sita` (`fold`, L) | Over-shoulder two-shot | — | — |
| S47 | `04.10` | 166.21–170.04 | Grief | C | `GRIEF` | `divine` / Dais | `ramaKing` (`mood: 'sad'`, bowed head, gripping seat arm) | Tight CU | — | — |
| S48 | `04.11` | 170.04–173.33 | Inquiry | M | `TWO>CROWD` | `divine` / Center | `valmiki` (`moves="walk to x 720"`) stepping between `ramaKing` & `sita` | Medium pull-back | *WHO SPOKE FIRST?* | — |
| S49 | `05.01` | 173.33–177.70 | Authority | M | `ACT` | `divine` / Center | `valmiki` (`bless` raised hand, L) facing dais | Medium action | — | — |
| S50 | `05.02` | 177.70–182.37 | Firm | M | `TWO` | `divine` / Dais | `valmiki` (`stand`, L) tall before `ramaKing` (`sitThrone`, R) | Two-shot | — | — |
| S51a | `05.03` | 182.37–186.60 | Sacred | B | `TEXT` | `divine` / Pavilion | Devanagari shloka card over `valmiki`, `lav`, `kush` | Static hold | *Uttara Kanda 96.19* | Shloka 2 (pt 1) |
| S51b | `05.03` | 186.60–190.95 | Sacred | C | `TEXT` | `divine` / Pavilion | Slow push on `valmiki` & twins + English gloss | Slow push | *No lie — your sons* | Shloka 2 (pt 2) |
| S52a | `05.04` | 190.95–194.30 | Truth | M | `TWO>CU` | `divine` / Dais | `valmiki` (`talk`, L) addressing `ramaKing` (R) | Two-shot | — | — |
| S52b | `05.04` | 194.30–197.69 | Truth | C | `TWO>CU` | `divine` / Dais | Push to CU `valmiki` (`talk`, steady eyes) | Push to CU | — | — |
| S53a | `05.05` | 197.69–201.00 | Vindication | M | `TWO>CROWD` | `divine` / Center | `valmiki` (`point`, L) gesturing toward `sita`, `lav`, `kush` (R) | Medium | — | — |
| S53b | `05.05` | 201.00–204.40 | Vindication | W | `TWO>CROWD` | `divine` / Pavilion | Pull back to `CROWD` watching in awe | Pull-back wide | — | — |
| S54 | `05.06` | 204.40–206.50 | Sacred | I | `SYMBOL>ACT` | `divine` / Center | `Fire` burning bright beside `valmiki`'s raised staff | Macro/insert | *THOUSANDS OF YEARS* | — |
| S55 | `05.07` | 206.50–212.50 | Solemn | C | `ACT>CU` | `divine` / Center | `valmiki` (`bless` vow hand, `talk`) in solemn oath | Tight CU | — | — |
| S56 | `05.08` | 212.50–214.17 | Stunned | W | `CROWD` | `divine` / Pavilion | Sages & kings (`vasishtha`, `vishvamitra`, `king1`) bowing in awe | Wide crowd | — | — |
| S57 | `05.08a` | 214.17–216.43 | Still | M | `CROWD` | `divine` / Pavilion | `lakshmana`, `bharata`, `shatrughna` frozen still | Medium group | — | — |
| S58a | `05.09` | 216.43–220.00 | Awe | M | `TWO>SYMBOL` | `divine` / Center | `valmiki` (L) & `sita` (R) in shared golden light | Two-shot | — | — |
| S58b | `05.09` | 220.00–223.59 | Awe | I | `TWO>SYMBOL` | `divine` / Center | Golden tapasya aura rising between them | Glow bloom | — | — |
| S59 | `05.10` | 223.59–226.71 | Tension | C | `CROWD>CU` | `divine` / Dais | Crowd heads turn -> push onto `ramaKing` (`calm`) | Push to CU | — | — |
| S60 | `05.11` | 226.71–230.53 | Inquiry | M | `TWO` | `divine` / Dais | `ramaKing` (`moves="sitChairLean, stand, fold"`, R) before `valmiki` (L) | Medium two-shot | *WHAT DID RAM SAY?* | — |
| S61 | `06.01` | 230.53–234.09 | Respect | M | `ACT` | `talk` / Dais | `ramaKing` (`pranam`/`bow`, `fold`, R) bowing to `valmiki` (L) | Medium action | — | — |
| S62a | `06.02` | 234.09–238.10 | Reverent | B | `TEXT` | `talk` / Dais | Devanagari shloka card over `ramaKing` & `valmiki` | Static hold | *Uttara Kanda 96.24* | Shloka 3 (pt 1) |
| S62b | `06.02` | 238.10–242.21 | Reverent | C | `TEXT` | `talk` / Dais | Slow push + English gloss reveal | Slow push | *Full faith in your words* | Shloka 3 (pt 2) |
| S63 | `06.03` | 242.21–245.27 | Earnest | M | `TWO` | `talk` / Dais | `ramaKing` (`talk`, `fold`, R) speaking to `valmiki` (L) | Medium two-shot | — | — |
| S64a | `06.04` | 245.27–248.40 | Sincere | M | `TWO` | `talk` / Dais | `ramaKing` (`talk`, R) & `valmiki` (L) facing each other | Two-shot | — | — |
| S64b | `06.04` | 248.40–251.51 | Sincere | C | `TWO` | `talk` / Dais | Reaction push on `valmiki` (`calm`, slight nod) | Push on listener | — | — |
| S65 | `06.05` | 251.51–254.98 | Memory | I | `ORB-M>CROWD` | `talk` / Pavilion | `Orb(memory)` showing `sita` stepping from `Fire` in Lanka | `Orb` + assembly | — | — |
| S66 | `06.06` | 254.98–257.15 | Burden | I | `SYMBOL` | `talk` / Dais | Macro: heavy golden royal crown beside `ramaKing` | Macro insert | *BOUND AS KING* | — |
| S67 | `06.07` | 257.15–262.35 | Dread | W | `CROWD` | `talk` / Outer Hall | Whispering citizens in outer rows (dim 70% rim-lit) | Slow pan | — | — |
| S68 | `06.08` | 262.35–264.95 | Conflict | C | `CU` | `talk` / Dais | `ramaKing` (`mood: 'sad'`, conflicted eyes) | CU face | — | — |
| S69a | `06.09` | 264.95–268.50 | Stern | M | `TWO>CROWD` | `talk` / Dais | `ramaKing` (`point`, `talk`, R) gesturing toward hall | Medium | — | — |
| S69b | `06.09` | 268.50–272.19 | Stern | W | `TWO>CROWD` | `talk` / Pavilion | Cut to `CROWD` absorbing the demand | Wide crowd | — | — |
| S70 | `06.10` | 272.19–273.34 | Shock | W | `SHOCK>CROWD` | `talk` / Pavilion | `vasishtha`, `vishvamitra` exchanging stunned glances | Quick zoom/shake | — | — |
| S71 | `06.11` | 273.34–276.77 | Contrast | M | `TWO` | `talk` / Pavilion | `ramaKing` high on dais (R), `sita` small below on bare earth (L) | High-low two-shot | *PROOF ALL OVER AGAIN* | `earth` |
| S72 | `06.12` | 276.77–280.30 | Inquiry | C | `CU` | `talk` / Center | `sita` (`calm`, still face) as hall waits | CU face | *DID SITA PROTEST?* | — |
| S73 | `07.01` | 280.30–284.05 | Stillness | C | `CU` | `grief` / Center | `sita` (`calm`, motionless, spotlight vignette) | Slow push CU | — | — |
| S74 | `07.02` | 284.05–286.61 | Silence | M | `TWO` | `grief` / Pavilion | `sita` (L) silent across from `ramaKing` (R) | Wide two-shot | — | — |
| S75 | `07.03` | 286.61–288.14 | Chill | W | `EST` | `grief` / Pavilion | White pavilion curtains swaying gently and falling still | Establishing wide | — | — |
| S76 | `07.04` | 288.14–293.25 | Memory | I | `ORB-M` | `grief` / Center | `Orb(memory)` #1: blazing `Fire` of Lanka pyre | `Orb` open (L) | *LANKA FIRE* | — |
| S77 | `07.05` | 293.25–298.74 | Grief | I | `ORB-M>TWO` | `grief` / Center | `Orb(memory)` #2: `sita` alone on `RiverBank` as `Chariot` leaves | `Orb` open (R) | *LONELY GANGA* | — |
| S78a | `07.06` | 298.74–302.00 | Endurance | I | `ORB-M>TWO` | `grief` / Center | `Orb(memory)` #3: `sita` (`cradle`) holding infant twins in `AshramHut` | `Orb` open (C) | *TWELVE YEARS* | — |
| S78b | `07.06` | 302.00–305.23 | Endurance | M | `ORB-M>TWO` | `grief` / Center | Push into `Orb` before soft dissolve back to hall | Push on `Orb` | — | — |
| S79 | `07.07` | 305.23–307.63 | Weariness | M | `TWO` | `grief` / Pavilion | `ramaKing` above (R), `sita` below (L) | Two-shot | — | — |
| S80 | `07.08` | 307.63–310.70 | Isolation | W | `CROWD` | `grief` / Pavilion | Watching faces circling the pavilion (dim 70%) | Slow arc pan | — | — |
| S81 | `07.09` | 310.70–314.83 | Grief | C | `GRIEF>CU` | `grief` / Center | `sita` closing her eyes for one slow breath (`eyes=0.2`) | CU face | — | — |
| S82 | `07.10` | 314.83–315.58 | Resolve | C | `CU>CROWD` | `grief` / Center | `sita` (`talk`, `achernar`) resolute against silent crowd | CU (`achernar`) | — | — |
| S83 | `07.11` | 315.58–319.11 | Solitude | W | `HOLD` | `grief` / Center | `sita` standing alone in center circle, spotlighted | Pull-back wide | — | — |
| S84 | `07.12` | 319.11–323.58 | Inquiry | M | `ACT` | `grief` / Center | `sita` slowly lowering her gaze downward | Medium tilt down | *BEFORE WHOM?* | — |
| S85 | `08.01` | 323.58–327.44 | Resolve | M | `TWO` | `grief` / Pavilion | `ramaKing` (R) watching intently as `sita` (L) looks away | Two-shot | — | — |
| S86 | `08.02` | 327.44–330.62 | Grounded | I | `CU>SYMBOL` | `grief` / Center Floor | Macro: `sita`'s bare feet pressing gently on packed earth | Macro feet | — | `earth` |
| S87 | `08.03` | 330.62–333.34 | Origin | I | `ORB-M` | `grief` / Center | `Orb(memory)`: `king1` (`janaka`) lifting infant Sita from golden furrow | `Orb` open | — | — |
| S88 | `08.04` | 333.34–335.96 | Prayer | C | `ACT>CU` | `grief` / Center | `sita` (`fold`, closing eyes) | CU hands -> face | — | — |
| S89 | `08.05` | 335.96–340.03 | Breathless | W | `CROWD` | `grief` / Pavilion | `lakshmana`, `bharata`, sages leaning forward in stillness | Wide crowd | — | — |
| S90 | `08.06` | 340.03–342.32 | Frozen | M | `TWO` | `grief` / Side Dais | `lakshmana` (`stand`, L) & `bharata` (`hold`, R) frozen | Medium two-shot | — | — |
| S91 | `08.07` | 342.32–344.65 | Reverence | M | `ACT` | `grief` / Center | `sita` (`bow`/`pranam` torso tilt) bowing head in ochre veil | Medium action | — | `robes` |
| S92a | `08.08` | 344.65–348.30 | Sacred | C | `CU` | `grief` / Center | `sita` (`calm`, lips parting softly) | CU face | — | `bell` |
| S92b | `08.08` | 348.30–352.10 | Sacred | C | `CU` | `grief` / Center | Slow tighten to extreme CU on `sita`'s eyes & lips | Extreme CU push | — | — |
| S93 | `08.09` | 352.10–354.27 | Justice | W | `TWO>EST` | `grief` / Pavilion | `sita` (`talk`, `achernar`, bowing L) while `ramaKing` watches (R) | Wide two-shot | *MOTHER EARTH* | — |
| S94 | `08.10` | 354.27–358.26 | Shock | C | `SHOCK` | `grief` / Dais | `ramaKing` (`mood: 'wonder'`, gripping seat, half-rising) | Sudden push + shake | — | — |
| S95 | `08.11` | 358.26–361.80 | Wonder | I | `SYMBOL` | `grief` / Center Floor | Faint golden light beginning to glow beneath `sita`'s feet | Macro glow | *FINAL OATH?* | — |
| S96 | `09.01` | 361.80–365.37 | Divine | W | `EST>ACT` | `divine` / Pavilion | `divine` halo rays pouring onto `sita` at center | Establishing wide | — | — |
| S97a | `09.02` | 365.37–370.20 | Sacred | B | `TEXT` | `divine` / Center | Devanagari oath card glowing in warm gold above `sita` | Static hold | *Uttara Kanda 97.15* | Shloka 4 (pt 1) |
| S97b | `09.02` | 370.20–375.11 | Sacred | C | `TEXT` | `divine` / Center | Golden earth-glow rising + English gloss reveal | Slow push | *Grant me an opening* | Shloka 4 (pt 2) |
| S98a | `09.03` | 375.11–379.30 | Luminous | C | `CU>SYMBOL` | `divine` / Center | `sita` (`talk`, `achernar`, luminous face looking down) | CU face | — | — |
| S98b | `09.03` | 379.30–383.62 | Luminous | I | `CU>SYMBOL` | `divine` / Center | Tilt down to golden light pooling beneath her feet | Tilt down | — | — |
| S99 | `09.04` | 383.62–384.74 | Solemn | M | `ACT` | `divine` / Center | `sita` touching forehead to folded palms (`fold`) | Medium action | *THREE TIMES* | — |
| S100a | `09.05` | 384.74–388.10 | Sacred | I | `SYMBOL>ACT` | `divine` / Center Floor | Golden ripples spreading outward across floor around `sita` | Wide low angle | — | `earth` |
| S100b | `09.05` | 388.10–391.58 | Sacred | M | `SYMBOL>ACT` | `divine` / Center | `sita` (`talk`, `achernar`, `bless` palms open toward earth) | Medium push | — | — |
| S101 | `09.06` | 391.58–393.92 | Quake | W | `SHOCK` | `divine` / Pavilion | Wooden pillars trembling, dust lifting (`shake=5`) | Screen shake | — | `boom` |
| S102 | `09.06c` | 393.92–396.78 | Quake | I | `MACRO` | `divine` / Floor | Macro: fine dust vibrating on packed earthen floor | Macro shake | — | — |
| S103 | `09.06a` | 396.78–400.07 | Alarm | W | `CROWD` | `divine` / Pavilion | Kings & sages steadying themselves as floor vibrates | Wide crowd | — | — |
| S104 | `09.06b` | 400.07–402.82 | Fear | M | `TWO` | `divine` / Side | `bharata` (L) & `shatrughna` (R) looking down at floor | Two-shot | — | — |
| S105 | `09.07` | 402.82–404.98 | Radiance | W | `COSMIC` | `divine` / Sky | Golden clouds parting above open pavilion | Tilt up sky | — | — |
| S106 | `09.08` | 404.98–408.65 | Panic | M | `ACT>TWO` | `divine` / Side | `lav`, `kush` (`moves="walk to x 760"`) rushing toward `sita` | Tracking pan | — | — |
| S107 | `09.09` | 408.65–410.23 | Gentle | M | `TWO` | `divine` / Side | `valmiki` (`bless` hands on `lav`/`kush` shoulders, holding back) | Medium two-shot | — | — |
| S108 | `09.10` | 410.23–412.69 | Rumble | I | `MACRO` | `divine` / Center Floor | Macro: `EarthCrack` opening beneath `sita`'s feet | Extreme macro | — | `earth` |
| S109 | `09.11` | 412.69–416.83 | Climax | I | `SHOCK>SYMBOL` | `divine` / Center | Blinding golden light pouring upward from `EarthCrack` | Flash + tilt up | *WHAT ROSE OUT?* | — |
| S110 | `10.01` | 416.83–417.90 | Shock | W | `SHOCK` | `divine` / Center | `EarthCrack` parting cleanly across pavilion floor | Wide shock | — | `earth` |
| S111 | `10.02` | 417.90–422.58 | Awe | W | `CROWD` | `divine` / Pavilion | Entire assembly gasping & shielding eyes (`mood: 'wonder'`) | Wide crowd | — | — |
| S112 | `10.03` | 422.58–426.37 | Miracle | I | `ACT>SYMBOL` | `divine` / Chasm | `EarthThrone` (jeweled gold) ascending smoothly from chasm | Tilt up w/ throne | — | — |
| S113 | `10.04` | 426.37–426.90 | Cosmic | W | `COSMIC` | `divine` / Chasm | `Shesha` (`hoods=7`) & `Vasuki` bearing `EarthThrone` below | Low angle cosmic | — | — |
| S114 | `10.05` | 426.90–430.99 | Grace | C | `CU>COSMIC` | `divine` / Throne | `bhumiDevi` (`sitThrone`, `mood: 'smile'`, arms open) | CU -> pull slightly | *BHUMI DEVI* | — |
| S115 | `10.06` | 430.99–435.76 | Embrace | M | `TWO` | `divine` / Throne | `bhumiDevi` (R) clasping `sita` (L) warmly in both arms | Medium two-shot | — | — |
| S116 | `10.07` | 435.76–439.43 | Tenderness | M | `TWO` | `divine` / Throne | `bhumiDevi` & `sita` seated together (`sitThrone`) | Medium two-shot | — | — |
| S117 | `10.08` | 439.43–442.46 | Blessing | W | `COSMIC` | `divine` / Sky-Throne | Petals showering through golden beams onto `EarthThrone` | Wide cosmic | — | — |
| S118 | `10.08a` | 442.46–446.99 | Reverence | W | `CROWD` | `divine` / Pavilion | Citizens (`servant1`, `king1`, `ascetic1`, `ascetic2`) `kneelHan` & `fold` | Wide crowd | — | — |
| S119 | `10.08b` | 446.99–448.82 | Peace | M | `TWO` | `divine` / Throne | `bhumiDevi` holding `sita`'s hand in golden aura | Medium two-shot | — | — |
| S120 | `10.09` | 448.82–452.53 | Descent | W | `ACT` | `divine` / Chasm | `EarthThrone` sinking steadily back into `EarthCrack` | Slow tilt down | — | `earth` |
| S121 | `10.10` | 452.53–457.91 | Despair | M | `ACT>SHOCK` | `divine` / Chasm | `ramaKing` (`moves="walk to x 920, kneelHan"`) lunging as `EarthCrack` seals | Tracking + shock | — | `whoosh` |
| S122 | `10.11` | 457.91–462.06 | Grief | C | `GRIEF` | `divine` / Center | `ramaKing` (`kneelHan`, `mood: 'sad'`) alone before sealed earth | Slow pull-back | *AFTER SITA LEFT?* | — |
| S123 | `11.01` | 462.06–463.25 | Silence | W | `EST` | `grief` / Pavilion | Vast pavilion completely still under drifting petals | Locked wide | — | — |
| S124 | `11.02` | 463.25–467.05 | Grief | C | `GRIEF` | `grief` / Center | `ramaKing` (`kneelHan`, leaning on bow/staff, `tear=1`) | CU grief | — | — |
| S125 | `11.03` | 467.05–470.85 | Wrath | M | `ACT` | `grief` / Center | `ramaKing` (`stand`, `bow` raised toward sealed ground, `mood: 'angry'`) | Medium low angle | — | — |
| S126 | `11.04` | 470.85–476.30 | Fierce | C | `CU>ACT` | `grief` / Center | `ramaKing` (`tear=1`, `mood: 'angry'`, `talk`, drawing bowstring) | Tight CU | — | — |
| S127 | `11.05` | 476.30–479.34 | Divine | W | `COSMIC>TWO` | `grief` / Sky-Center | `brahma` (`bless`, 3 heads, 4 arms) descending in golden light beside `ramaKing` | Wide cosmic | — | — |
| S128a | `11.06` | 479.34–484.80 | Sacred | B | `TEXT` | `grief` / Center | Devanagari shloka card over `brahma` & `ramaKing` | Static hold | *Uttara Kanda 98.12* | Shloka 5 (pt 1) |
| S128b | `11.06` | 484.80–490.40 | Sacred | C | `TEXT` | `grief` / Center | Divine halo glow + English gloss reveal | Slow push | *Do not grieve* | Shloka 5 (pt 2) |
| S129 | `11.07` | 490.40–493.77 | Console | M | `TWO>ACT` | `grief` / Center | `brahma` (`bless`, `talk`, L) speaking gently; `ramaKing` (R) lowers bow | Medium two-shot | — | — |
| S130 | `11.08` | 493.77–495.09 | Release | I | `ACT` | `grief` / Floor | Bow resting silently on the earth | Macro insert | — | — |
| S131 | `11.09` | 495.09–496.22 | Acceptance | C | `CU>TWO` | `grief` / Center | `ramaKing` (`mood: 'sad'`, `talk`) looking at earth, `brahma` beside | CU -> two-shot | — | — |
| S132 | `11.10` | 496.22–501.15 | Truth | I | `SYMBOL` | `grief` / Center Floor | `EarthCrack` (`sealed=true`) glowing softly w/ fallen petals | Macro symbol | *NOT SWALLOWED* | `earth` |
| S133 | `11.11` | 501.15–502.92 | Peace | W | `EST>SYMBOL` | `grief` / Center | Quiet center of pavilion bathed in soft golden light | Wide pull-back | — | — |
| S134 | `11.12` | 502.92–507.45 | Stillness | I | `MACRO` | `grief` / Center Floor | Macro: faint sealed seam in soil w/ single white petal resting on it | Macro insert | — | `earth` |
| S135a | `11.13` | 507.45–511.50 | Memory | W | `EST` | `grief` / Threshold | **Hook Callback (`01.01` framing):** empty Naimisha threshold, ochre dust | Locked wide | — | `robes` |
| S135b | `11.13` | 511.50–515.59 | Memory | W | `EST` | `grief` / Threshold | Slow pull-back as evening light softens | Slow pull-back | — | `robes` |
| S136 | `12.01` | 515.59–520.96 | Lonelines | W | `EST>TWO` | `night` / Ayodhya Hall | Empty throne room of Ayodhya in cool twilight, `ramaKing` alone | Establishing wide | *HOW MANY DAYS?* | — |
| S137 | `12.02` | 520.96–524.56 | Mystery | M | `ACT>SYMBOL` | `night` / Sarayu Bank | `ramaKing` (`walk` L->R) stepping calmly toward silver `SarayuRiver` | Medium tracking | *WHY SARAYU?* | `bell` |
| S138 | `12.03` | 524.56–529.23 | Bridge | B | `STAGE` | `night` / Sarayu Bank | `Stage` curtains begin closing softly across `SarayuRiver` -> `LeelaOutro` | Pull-back into outro | *NEXT STORY* | — |

---

## 8. Audio Plan (`make_film_audio.py`)

- **Base Music Bed:** `brand/music/cinematic.wav` (ducked `-14 dB` under voice, gentle swell in `09.06`–`10.08` and `11.10`–`11.13`).
- **Chapter Mood Arc:**
  - `ch01`–`ch02` (`talk`): low tanpura/bansuri drone + soft tabla pulse on `02.04` horse ride.
  - `ch03` (`love`): warm bansuri + gentle river ambience (`Tamsa`).
  - `ch04`–`ch05` (`divine`): temple bell resonance (`04.05`) + bright tanpura.
  - `ch06` (`talk`): taut low drone under Ram's dilemma.
  - `ch07`–`ch08` (`grief`): sparse, deep drone; drop music to near-silence at `07.01` & `08.08` (`bell`).
  - `ch09`–`ch10` (`divine`): low rumble build at `09.06` (`boom`) -> radiant chord at `10.03` (`EarthThrone`) -> `whoosh` at `10.10`.
  - `ch11` (`grief`): complete silence at `11.01` (`0.45 s` pause) -> soft weeping string/bansuri -> warm resolution at `11.10`.
  - `ch12` (`night`): soft `bell` at `12.02` -> seamless handoff into `leela/outro_bed.wav` + `leela-outro/voice.wav`.
- **Scripted `sfx` Cues (all aligned to picture changes):**
  - `01.01` (`0.35 s`): `whoosh` (Frame 0 confrontation)
  - `04.05` (`147.67 s`): `bell` (entire assembly rises)
  - `08.08` (`344.65 s`): `bell` (Sita's quiet voice rings out)
  - `09.06` (`391.58 s`): `boom` (pavilion trembles)
  - `10.10` (`452.53 s`): `whoosh` (earth seals shut)
  - `12.02` (`520.96 s`): `bell` (Sarayu Binge-Bridge)

---

## 9. Binge-Bridge End-Screen Blueprint (`ch12` + `LeelaOutro`, 15 s)

- **No fade to black.** `12.03` (`STAGE`, `524.56–529.23 s`) transitions directly into `LeelaOutro` (`529.234–544.234 s`) with `bg={false}` over the lamp-lit `night` Sarayu River backdrop (`Stage` curtains closing smoothly):
  - **Left Gold Frame (`x=200, y=290, 700x409`):** YouTube Next Video card slot — `nextHi="सरयू का अंतिम पग"`, `nextEn="Next Story: The Final Step into Sarayu"` (linking to `film-r-ram-sarayu-jal-samadhi`).
  - **Right Emblem (`x=1420, y=380`):** Gold lotus mandala `Emblem` + `ALPHAMIND MINUTES` Subscribe element.
  - **Action Row (`y=780`):** 4 medallions (`like`, `share`, `subscribe`, `comment`) lighting up on `leela-outro/voice.wav` cues.
  - **Bottom-Left (`x=230, y=1000`):** Little `hanuman` (`p="bless"`, `mood="smile"`) blessing viewers.

---

## 10. Staging & Pacing Self-Check

- [x] **Frame 0:** Intense mid-action confrontation in Naimisha assembly (`01.01`), no fade-in, no closed curtains, `sita` dimmed ~70% (full puppet, never flat black).
- [x] **Shloka Card:** Lands after hook (`01.05` at `16.24 s`, inside `0:10–0:25` window).
- [x] **Thumbnail:** 2-character face-off (`sita` vs `ramaKing`) + cracked earth + 3 bold Hinglish words (`EK AUR PARIKSHA`), zero blink, high-contrast rim light.
- [x] **Static Holds <= 6 s:** All 18 lines `> 6 s` (`01.05`, `03.08`, `04.02`, `04.08`, `05.03`, `05.04`, `05.05`, `05.09`, `06.02`, `06.04`, `06.09`, `07.06`, `08.08`, `09.02`, `09.03`, `09.05`, `11.06`, `11.13`) explicitly split into two-stage visual beats.
- [x] **Pattern Interrupts:** Every `45–60 s` mapped with visual + audio shifts.
- [x] **Motif & Callback:** `robes` (`01.01` -> `11.13`) and `earth` (`01.04` -> `11.12`) maintain identical set/framing callbacks.
- [x] **Grounded Poses & Facing:** `sitThrone`, `sitCross`, `kneelHan`, `lieBack`, `fold`, `bless`, `stand`; left faces right, right faces left.
- [x] **Binge-Bridge:** `ch12` + `LeelaOutro` (`bg={false}`) staged directly for `film-r-ram-sarayu-jal-samadhi`.

---

## 11. Decisions for Owner / Editor

1. **Thumbnail Text:** Pick **`EK AUR PARIKSHA`** (clear tension) or **`AAKHIRI SHARAT`** (curiosity) — or suggest another 2–4 word Roman Hinglish phrase.
2. **Sita's Ashram Look (`sitaAshram`):** Use `sita` with `crown: 'none'`, `gem: 'none'`, plain ochre saree (`#d87624`) to honour *"गले में कोई हार नहीं था"* (`04.08`), or keep standard `sita` preset?
3. **Bhumi Devi (`bhumiDevi`):** New `Cast.tsx` preset (`WHEAT` skin, emerald-gold saree, `queen` crown, `smile`) — confirm 2-arm `bless` or 4-arm with `lotus`.
