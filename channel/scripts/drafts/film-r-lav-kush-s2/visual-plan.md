# Visual Plan: `film-r-lav-kush-s2` (Short 2 — 9:16 `1080x1920`)

**Title:** `Ram Ki Sena Do Balakon Ke Saamne Peeche Hat Gayi | Ramayan`  
**Format:** Leela Puppet-Theatre Short (`9:16`, `1080x1920`, `30 fps`)  
**Total Runtime:** `94.58 s` (`90.08 s` voice timeline from `timeline.json` + `4.50 s` `LeelaShortOutro`)  
**Source Film / Related Video:** `film-r-lav-kush`

---

## 1. Thumbnail Face-Off & Frame 0 Cover Brief

### Frame 0 Cover (`0:00` — Instagram / YouTube Shorts Mute Cover)
- **Composition (`1080x1920`):**
  - **Background / Midground (`x = 580–900, y = 1420, scale = 0.78`):** Retreating Ayodhya army (`courtier1`, `courtier2`, `courtier3` in `dim` armour, shields raised, dust clouds swirling, `Flag`s tilting back).
  - **Left Foreground (`x = 260` & `x = 430, y = 1480, scale = 1.06`, facing right):** `lav` (`stand`, holding rope) and `kush` (`bow` raised taut) under the banyan branch (`x = 120`), both **`dim` (~70% brightness, full puppet with warm `#lz-back` rim light — never flat black silhouettes)** as they are unnamed in `01.01`.
  - **Title Plate (Top-Center Safe Zone `y = 220–350, x = 540`):** Bold gold-on-crimson Devanagari plate **`सेना पीछे हटी`** (3 words, clear of all faces and banners).
- **Thumbnail Face-Off Frame (for Shorts Shelf / Custom Cover):**
  - **Exact Frame:** Face-off at `0:42.9` (`01.08a`) or `1:11.3` (`01.13a`): `kush` (`x = 270`, `bow` drawn, fierce eyes, zero blink) vs `shatrughna` (`x = 810`, `hold` sword dipping, stunned realization), swirling golden battle dust between them.
  - **Rim Lighting:** `war` crimson-amber rim (`#ff7a3a` + `#lz-back`), high contrast, zero blink.
  - **Overlay Text (3 bold Roman Hinglish words, does NOT repeat title):** **`DO BALAK BHAARI`** (or **`KAUN HAIN YE?`**).

---

## 2. Colour / Theme Script, Central Motif & Leela Asset Check

### Theme Progression (`ThemeBackdrop` in `Theme.tsx`)
| Scene | Lines | Time (`s`) | `theme` | Visual Palette & Atmosphere |
|---|---|---|---|---|
| **s1 (Hook)** | `01.01–01.03` | `0.32–9.60` | `war` | Dark crimson-black sky, blood sun, rising embers, swirling battlefield dust. |
| **s1 (Shloka)** | `01.04` | `9.60–17.92` | `divine` | Cross-fade (`1.0 s`) to glowing gold & violet halo disc, sparkles over forest clearing. |
| **s2 (Stand-off)** | `01.05–01.08` | `17.92–42.95` | `war` | Dark red-black dusk sky, dust clouds, raised banners (`Flag`) & spears (`Spear`). |
| **s3 (Arrow Storm)** | `01.08a–01.10c` | `42.95–65.37` | `war` | Deep crimson peak, embers + shockwave rings + camera shakes on arrow volleys. |
| **s4 (Silence & Dust)** | `01.12–01.13a` | `65.37–72.92` | `war` | Smoke-hazed `war` clearing calming as dust settles around the white `Ashva`. |
| **s4 (Twist Reveal)** | `01.14–01.15` | `72.92–78.60` | `talk` | Cross-fade (`1.0 s`) to warm amber light, `Orb` memory of `ramaKing`, settling golden dust. |
| **s4 (Aftermath)** | `01.15a` | `78.60–82.36` | `war` | Brief return to `war` amber-red ground for broken bows & scattered arrows. |
| **s4 (Halt & Close)** | `01.17–01.18` | `82.36–90.08` | `talk` → `war` | `shatrughna` halts army (`talk`), then pulls back to `swords` home tableau (`war`) with rider departing. |

### Central Visual Motif (`swords`)
- **Home Picture / Motif:** Raised army swords & banners vs the two boys' bows under the banyan (`motif: "swords"`).
- **Plant & Payoff:**
  - `01.01` (`CROWD>ACT`): Retreating army with raised swords/shields behind dust; two boys under banyan in front.
  - `01.03` (`ACT>CU`): `shatrughna` raises his sword and locks eyes on the bound `Ashva`.
  - `01.13` (`ACT` — visual payoff): `shatrughna`'s raised sword slowly dips as dust settles.
  - `01.18` (`CROWD>EST`): Returns to `01.01` wide tableau — army pulled back with lowered weapons, two boys firm under the tree, a messenger rider galloping down the road.

### Leela Asset & Preset Check (`Cast.tsx`, `Creatures.tsx`, `Set.tsx`, `motion/poses.ts`)
- **Existing Cast Used:**
  - `shatrughna` (already in `Cast.tsx`, default `stand` + `spear` — override `itemR="sword"` in scene TSX for Shatrughna's sword!).
  - `lav`, `kush` (both in `Cast.tsx`).
  - `ramaKing` / `babyRama` (for `01.14` memory `Orb` of young Shri Ram).
  - `lakshmana` (mentioned in `01.04` shloka gloss; show in `01.04` or `01.05` flank).
  - **Unique Crowd Cast:** `courtier1`, `courtier2`, `courtier3`, `prahasta` (re-skinned/dimmed as Ayodhya soldiers — or **Editor note**: add `soldier1..3` or reuse `courtier1..3` in `dim` armour without demon features).
- **Existing Creatures & Set Used:**
  - `Ashva` (`Creatures.tsx`) for the sacred white horse (`01.03`, `01.12`) and rearing cavalry horses (`01.10c`).
  - `Wheel` (`Set.tsx`) for chariot wheels (`01.05a`, `01.10a`, `01.10c`).
  - `Flag`, `Spear`, `Dust`, `Ground`, `Hills`, `ThemeBackdrop` (`Set.tsx` / `Theme.tsx`).
- **Missing / Requested Additions for Editor:**
  1. **`shatrughna` Weapon Override:** `Cast.tsx` gives `shatrughna` `itemR: 'spear'`, whereas `01.03`, `01.06`, `01.13` explicitly specify **sword** (`तलवार`). Pass `itemR="sword"` in scene TSX for `shatrughna`.
  2. **`Ashva` Coat Colour (`01.10c`):** `Ashva` is hardcoded `WHITE`. Add optional `coat?: 'white' | 'brown' | 'black'` prop to `Ashva` so rearing cavalry horses (`01.10c`) are distinct from the sacred white Ashvamedha horse (`01.12`).
  3. **Custom Scene Props (SVG in scene TSX):** Conch shell (`shankh`) for `01.05a`; splintered/broken bows & scattered arrows (`01.10a`, `01.15a`); banyan trunk + rope (`01.01`, `01.06a`); chariot frame attached to `Wheel`.

---

## 3. 9:16 Safe-Zone & Pattern Interrupt Schedule

### 9:16 Safe-Zone Spec (`1080x1920`)
- **Top Safe Zone (`y = 220–360`):** Title plate `सेना पीछे हटी` (`01.01`) and Shloka Card (`01.04`).
- **Character Framing (`x = 200–880`, `y = 820–1480`):** Ground at `y = 1480`; faces centered in `y = 850–1180`.
- **Subtitle Safe Zone:** `<Sub bottom={290} size={42} pad={60} />` (≥ 260 px from bottom).

### Pattern Interrupt Schedule (zero static holds > 6 s)
1. **`0:09.6–0:17.9` (`01.04`, `8.32 s`):** Shloka Card (`TEXT`) MUST be split into 2 visual stages (`9.6–13.8 s` Devanagari verse + `lakshmana` & `Ashva` wide; `13.8–17.9 s` gold word-highlight sweep + slow camera push) so no hold exceeds 6 s.
2. **`0:44.2` (`01.09`):** `SHOCK>ACT` — first arrow streaks across with light rings + camera shake + `whoosh` SFX.
3. **`1:00.0` (`01.10c`):** `SHOCK>CROWD` — rearing horses & colliding chariots + screen shake.
4. **`1:12.9` (`01.14`):** Twist reveal `TWO>ORB-M` — theme flips `war` → `talk` + sepia memory `Orb` of young `rama` (`babyRama`) opens beside `lav` & `kush`.

---

## 4. Full Shot Table (One Beat per Line from `timeline.json`)

| Shot | Line | Time (`s`) | Emotion | Pic (`script.json`) | Type | Theme & Set | Cast + `<Actor>` Pose / `moves` + Gaze | Camera | Overlay (≤4 words) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01.01` | `0.32–3.61` | Shock | `CROWD>ACT` | W | `war` · Dusty plain, banyan edge `x=120`, `Flag`s | `lav` (`x=260`, `hold`, `dim` 70%, R), `kush` (`x=420`, `bow`, `dim` 70%, R), retreating army (`courtier1..3` `dim`, `x=680–880`) | Slow push `1.00→1.06` | `सेना पीछे हटी` (Title) | War drum slam at `0.32 s` | Opens `swords` motif |
| 2 | `01.02` | `3.61–6.58` | Threat | `ORB-F>CROWD` | M | `war` · `Orb` (`tint='vision'`) over plain | `Orb` (`x=540, y=760, r=290`): `ramaKing` army (`lakshmana`, `bharata`) vs enemy ranks face-to-face | Push into `Orb` `1.00→1.10` | `सीधा युद्ध` | Blade ring SFX | — |
| 3 | `01.03` | `6.58–9.60` | Command | `ACT>CU` | C | `war` · Ember sky, `Flag`s behind | `shatrughna` (`x=640`, `moves="stand, hold"`, `itemR="sword"`, `angry`, L) raises sword; cut-in to eyes on `Ashva` (`x=260`) | Whip push to CU | — | Sword whoosh | `swords` motif |
| 4a | `01.04` | `9.60–13.76` | Sacred | `TEXT` | B | `divine` · Forest clearing, `SunProp`, `Dust` | `lakshmana` (`x=340`, `bow`, R) & `Ashva` (`x=680`, R) in golden light | Slow push `1.00→1.05` | Shloka Card: `लक्ष्मणेनाभिगुप्ता…` | Bell + chant bed | Pattern interrupt |
| 4b | `01.04` | `13.76–17.92` | Sacred | `TEXT` | B | `divine` · Same set, golden word-highlight active | Highlight sweeps across Sanskrit words; light rays intensify behind `Ashva` | Continue push `1.05→1.10` | `वाल्मीकि रामायण` | Chant resolves | — |
| 5 | `01.05` | `17.92–21.34` | Advance | `ACT>CROWD` | W | `war` · Dust plain, banyan at `x=160` | `shatrughna` (`x=760→580`, `walk`, L) leads column (`courtier1..3` `dim`) marching toward tree, halting short | Pan L with column | — | Heavy marching boots | — |
| 6 | `01.05a` | `21.34–26.30` | Tension | `CROWD>ACT` | M | `war` · Swirling low dust | `Wheel` (`x=420`, spinning→stop) in dust; `courtier1` (`x=720`, `hold` conch) blows conch | Snap zoom on wheel halt | `रणभेरी बजी` | Conch (`shankh`) blast | — |
| 7 | `01.06` | `26.30–29.59` | Challenge | `ACT>CU` | M | `war` · Confrontation line | `shatrughna` (`x=700`, `point` with sword toward rope, `angry`, L), tight push to his face | Push `1.00→1.12` | — | Voice echo reverb | — |
| 8 | `01.06a` | `29.59–34.29` | Steadfast | `TWO>EST` | W | `war` · Banyan clearing, army line at `x=820` | `lav` (`x=280`, `stand`, R) & `kush` (`x=420`, `stand`, R) motionless under banyan | Pull back `1.10→0.98` | `ज़रा भी न हिले` | Wind + stillness | — |
| 9 | `01.07` | `34.29–37.15` | Resolve | `CU>ACT` | C | `war` · Spotlight vignette | CU `lav` (`x=520`, `calm`/firm, R), camera tilts down slightly to fist gripping hemp rope tight | Tilt down to fist | — | Rope creak | — |
| 10 | `01.07a` | `37.15–39.01` | Ready | `CU>ACT` | C | `war` · Banyan trunk edge | CU `kush` (`x=540`, `moves="stand, bow"`, R) unslings bow & strings it | Quick push `1.00→1.08` | — | Bowstring snap | — |
| 11 | `01.08` | `39.01–42.95` | Defiance | `CU>ACT` | I | `war` · Tight on rope & horse | `lav` fist (`x=460`) closing on rope; `Ashva` (`x=720`, L) pulls back slightly | Locked intense hold | `कोई नहीं ले जाएगा!` | Horse snort | — |
| 12 | `01.08a` | `42.95–44.18` | Peak | `ACT>TWO` | M | `war` · High contrast embers | `lav` (`x=300`) & `kush` (`x=480`) both in `bow` pose drawn taut against advancing line (`x=820`) | Snap zoom | `धनुष तन गए` | Double bowstring pull | — |
| 13 | `01.09` | `44.18–47.47` | Strike | `SHOCK>ACT` | M | `war` · Shockwave rings | Glowing arrow streaks L→R across frame with concentric light rings | Whip pan + shake (5 px) | — | **`whoosh`** | Pattern interrupt |
| 14 | `01.09a` | `47.47–51.76` | Volley | `ACT>CROWD` | W | `war` · Rapid arrow streaks | `lav` (`x=240`) & `kush` (`x=390`, `bow`, rapid draw) firing volleys toward `courtier1..3` (`x=780`) | Fast push `0.98→1.08` | `तीरों की बौछार` | Rapid arrow whooshes | — |
| 15 | `01.10` | `51.76–54.23` | Repel | `CROWD>ACT` | M | `war` · Dust & arrow rain | Front ranks (`courtier1`, `courtier2`, `x=660`) stumbling back, arrows sticking in ground at feet | Shake (3 px) | — | Shield hits + grunts | — |
| 16 | `01.10a` | `54.23–56.61` | Break | `MACRO>ACT` | I | `war` · Ground level beside `Wheel` | Macro: splintered bows & broken shafts dropping into dust in front of chariot `Wheel` | Macro lock | — | Wood snap SFX | — |
| 17 | `01.10b` | `56.61–59.99` | Stalled | `CROWD>ACT` | M | `war` · Locked shield wall | Soldiers (`courtier1..3`, `x=580–840`) shields locked, boots dug into dust, stalled | Slow side-slide | `एक कदम भी नहीं` | Tense low brass | — |
| 18 | `01.10c` | `59.99–65.37` | Chaos | `SHOCK>CROWD` | W | `war` · Dust storm, `Wheel`s | Brown `Ashva` cavalry horses rearing (`gallop=1`), chariots colliding, formation breaking | Camera shake (6 px) | — | Horse neigh + wood crash | Pattern interrupt |
| 19 | `01.12` | `65.37–67.96` | Stillness | `EST>ACT` | W | `war` · Haze of settling dust | Wide clearing: dust haze, sacred white `Ashva` (`x=340`, `gallop=0`) calm under banyan | Slow pull back | — | Wind dying down | — |
| 20 | `01.13` | `67.96–71.28` | Realization | `ACT` | M | `war` · Dust settling around boots | `shatrughna` (`x=660`, `moves="hold, stand"`, `itemR="sword"`, `mood='wonder'`, L) slowly lowers sword | Slow push `1.00→1.08` | — | Sword scrape/drop | `swords` payoff |
| 21 | `01.13a` | `71.28–72.92` | Gaze | `CU>TWO` | C | `war` · Spotlight vignette | CU `shatrughna` eyes (`x=660`, L) locked onto `lav` & `kush` calm faces (`x=340`, R) | Tight eye-line cut | — | Soft strings enter | — |
| 22 | `01.14` | `72.92–76.63` | Twist | `TWO>ORB-M` | M | `talk` · Cross-fade (`1.0 s`) to warm amber | `lav` (`x=320`) & `kush` (`x=480`, `stand`) + sepia `Orb` (`x=740, y=740, r=240`) showing `babyRama` | Slow push `1.00→1.08` | `श्रीराम के बेटे` | Emotional swell | Pattern interrupt |
| 23 | `01.15` | `76.63–78.60` | Quiet | `EST` | W | `talk` · Golden `Dust` drifting down | Wide clearing as dust settles gently between boys and army | Slow crane down | — | Soft tanpura | — |
| 24 | `01.15a` | `78.60–82.36` | Aftermath | `EST>MACRO` | I | `war` · Amber-red ground | Camera glides low over snapped bows & scattered arrows across clearing floor | Low tracking pan | `टूटे धनुष` | Subtle wind | — |
| 25 | `01.17` | `82.36–85.78` | Halt | `ACT>EST` | M | `talk` · Warm amber | `shatrughna` (`x=460`, `moves="turn, bless"`, R) turns to army (`x=760`) & raises hand to hold still | Pull back to wide | — | Quiet drum pulse | — |
| 26 | `01.18` | `85.78–90.08` | Cliffhanger | `CROWD>EST` | W | `war` · Exact `01.01` `swords` home set | Army pulled back (`x=720–900`, weapons lowered), `lav` & `kush` (`x=280, 420`) firm in full light, messenger rider (`Ashva` `gallop=1`) leaving down road | Slow pull back | `अब कौन आएगा?` | Hoofbeats fading + bell | Closes `swords` motif |
| 27 | `outro` | `90.08–94.58` | Outro | `OUTRO` | B | `LeelaShortOutro` (`platform: 'yt'` / `'fb'`) | Red curtains close on `Emblem` + Like / Share / Subscribe (or Follow) medallions + `"पूरी कथा चैनल पर"` | Curtain close | `पूरी कथा चैनल पर` | `short_sting.wav` + Knox outro | — |

---

## 5. Audio Plan & Staging Self-Check

- **Music & SFX:** `brand/music/cinematic.wav` with battle percussion (`0.32–65.37 s`), conch blast at `21.34 s`, arrow `whoosh` at `44.18 s`, horse neigh + chariot crash at `59.99 s`, dropping to quiet strings + tanpura at `71.28 s`.
- **Self-Check (2026-11-28 Rules):**
  - [x] **Frame 0:** Retreating army + `lav` & `kush` large + title `सेना पीछे हटी`.
  - [x] **Dimming:** `lav` & `kush` dimmed 70% in `01.01`, full light once named (`01.07` / `01.09a`).
  - [x] **Static holds ≤ 6 s:** `01.04` (`8.32 s`) split into 2 visual stages (`4.16 s` each).
  - [x] **ACT > TWO:** Action lines dominate (12+ `ACT` beats vs 3 `TWO` beats).
  - [x] **Motif continuity:** `swords` opens at `01.01`, recurs at `01.03`, `01.13`, closes at `01.18`.
  - [x] **9:16 Safe Zones:** Faces `x = 200–880`, subtitles `bottom = 290`, title `y = 220–350`.
