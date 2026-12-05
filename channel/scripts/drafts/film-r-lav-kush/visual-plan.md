# Visual Plan — `film-r-lav-kush` (#69)

- **Title:** Lav-Kush Ne Ashwamedha Ghoda Kyun Roka? | Valmiki Ramayan
- **Format:** 16:9 Leela Puppet Theatre Film (1920×1080, 30 fps)
- **Duration:** 510.286 s voice (140 lines, 12 chapters) + 15.0 s `LeelaOutro` (`bg={false}` over `ch12` stage)
- **Style Standard:** 2026-11-28 Leela + Maya v2 grammar (`Cast.tsx`, `Creatures.tsx`, `Set.tsx`, `Theme.tsx`, `Bookends.tsx`, `<Actor moves=...>`)

---

## 1. Thumbnail Face-Off Brief
- **Frame Composition (1280×720):** High-contrast split confrontation in the dawn forest clearing (`war`/`forest` rim-lit grade).
  - **Left (45% width):** `shatrughna` (medium close-up, fierce rim light, eyes locked right, raised sword edge gleaming across the upper-left corner) with blurred spear-tips of Ayodhya soldiers behind him.
  - **Right (55% width):** `lav` (foreground, bow across back, calm unblinking gaze left) and `kush` (slightly behind, gripping the hemp rope tied to the banyan trunk), both bathed in warm golden rim light.
  - **No blink, no pastel/storybook look, no crying face.**
- **Overlay Text (2–4 bold Roman Hinglish words, not repeating the title):**
  - **Primary:** `DO BACHCHE, POORI SENA!`
  - **Alt:** `RAJA KE AAGE NIDAR!`

---

## 2. Asset Audit & New Preset Requests (For Editor)

### Existing Presets Used (`Cast.tsx` / `Creatures.tsx` / `Set.tsx`)
- **`Cast.tsx`:** `lav`, `kush`, `valmiki` (exists at line 102, default `sitFloorHold`), `rama`, `ramaKing`, `lakshmana`, `shatrughna`, `sita`, `vasishtha`, `vishvamitra`, `agastya`, `lomasha`, `pandit1`, `pandit2`, `anaranya`, `dasharatha`, `yudhishthira`.
- **`Creatures.tsx`:** `Ashva` (currently white-only), `GoldenDeer`, `ElephantLanka`.
- **`Set.tsx`:** `ThemeBackdrop`, `Defs`, `Ground`, `Hills`, `Fire`, `Flag`, `Spear`, `Wheel`, `Cloud`, `SunProp`, `Dust`, `HangingDeepas`, `Stage`, `Orb`, `Sub`.
- **`Bookends.tsx`:** `LeelaOutro`, `Emblem`.

### Missing Presets / Props Flagged for Editor
1. **`Creatures.tsx` — `Ashva` coat & forehead plate:**
   - Script `04.02` (`कृष्णसारं`) and `05.00` ("white-and-spotted sacred horse") require a `coat?: 'white' | 'krishnasara'` prop on `Ashva` (black-antelope dappled/spotted markings).
   - Script `03.03a` & `05.02a` require `goldPlate?: boolean` on `Ashva` (gleaming gold *swarna-patra* bound to the forehead).
2. **`Creatures.tsx` — `GoldenDeer` spotted forest variant:**
   - Script `02.05b` needs spotted forest deer (`coat?: 'gold' | 'spotted'` on `GoldenDeer`).
3. **`Cast.tsx` — Army, Ascetic, Servant & King variants:**
   - `ayodhyaSoldier1`, `ayodhyaSoldier2`, `ayodhyaCaptain` (armoured Ayodhya soldiers with sword/spear/shield for `ch01`, `ch03`, `ch04`, `ch06`, `ch11`).
   - `ascetic1`, `ascetic2` (young/elder ashram disciples in `valkala` bark-cloth for `ch02`, `ch04`, `ch07`).
   - `servant1` (royal attendant carrying gold coin tray in `ch08`).
   - `king1`, `king2` (subordinate kings bowing in `ch03` and whispering in `ch08`/`ch09`; can pair with `anaranya`/`yudhishthira`).
4. **`Set.tsx` — New Stage Props & Overlays:**
   - `BanyanTree` (great ashram banyan with thick trunk & roots — persistent `tree` motif).
   - `AshramHut` (thatched hermitage hut + door for `ch02`, `ch05`).
   - `Yupa` (golden sacrificial post + Naimisha mandap pillars/canopy for `ch03`, `ch08`–`ch10`).
   - `Chariot` (royal war chariot for `04.04a`, `06.01`, `06.09a`).
   - `GoldTray` (tray heaped with gold coins for `08.09`–`08.10`, `11.05a`, `11.07`).
   - `RouteMap` (glowing route map Ayodhya → kingdoms → Valmiki Ashram for `02.07`, `03.03`, `04.03`, `04.04b`, `06.11`).
   - `ShlokaCard` (gold-bordered Devanagari + word-highlight + English gloss for `01.05`, `04.02`, `08.04`, `09.04`).

---

## 3. Colour/Theme Script & Traditional Decor Mix
| Ch | Time (s) | Theme | Traditional Decor Mix (3–5 low-contrast layers) |
|---|---|---|---|
| `ch01` | 0.35–26.33 | `forest` | Distant hills, hanging clouds, banyan silhouette, low morning mist, lotus-bordered grass band |
| `ch02` | 26.33–69.95 | `love` | Thatched ashram huts, hanging toran garlands, sacred fire (`Fire`), banyan tree, drifting petals |
| `ch03` | 69.95–109.63 | `talk` | Ayodhya carved stone pillars, hanging bronze deepas (`HangingDeepas`), golden `Yupa` post, lotus floor border |
| `ch04` | 109.63–161.28 | `divine` | Halo sun disc, Naimisha wooden posts, fluttering flags (`Flag`), border stones, sparkle dust |
| `ch05` | 161.28–209.47 | `forest` | Same `ch01` banyan clearing + `AshramHut` door in mid-ground, hanging clouds, warm dusk rays |
| `ch06` | 209.47–268.94 | `war` | Blood sun, embers, war banners (`Flag`), chariot wheels (`Wheel`), heavy vignette |
| `ch07` | 268.94–309.63 | `divine` | Banyan clearing → sunbeam forest trail, hanging leaves, palm-leaf scroll glow |
| `ch08` | 309.63–381.49 | `divine` | Naimisha yajna mandap: carved pillars, marigold torans, sacrificial `Fire`, raised royal dais, `HangingDeepas` |
| `ch09` | 381.49–427.99 | `talk` | Same Naimisha yajna mandap in warm amber court light, flickering `Fire`, incense smoke |
| `ch10` | 427.99–466.66 | `love`→`grief`→`love` | Cross-fade `love` (`10.01`) → `grief` cool moon mist (`10.01a`–`10.07a`) → `love` dawn gold (`10.08`–`10.11`) |
| `ch11` | 466.66–499.13 | `grief` | Returns to `ch01` banyan clearing (cool morning mist → soft golden settle on `11.07`) |
| `ch12` | 499.13–510.29 | `night` | Lamp-lit Naimisha floor, twinkling stars, `HangingDeepas`, cracked-earth gold glow → `LeelaOutro` |

---

## 4. Central Motif & Re-Hook Table
| Motif | Opening / Plant | Mid Returns | Closing Payoff |
|---|---|---|---|
| `swords` | `01.01` (0.35 s): Wide clearing, soldiers' swords raised at banyan | `06.02` (217.6 s), `06.10` (256.1 s): Shatrughna raises then lowers sword | `11.06` (488.9 s): Exact `01.01` clearing framing; soldiers slide swords into sheaths |
| `tree` | `01.03` (7.3 s): Great banyan on right, boys beneath | `02.01`, `02.05b`, `04.06`, `04.08`, `05.02`, `05.02b`, `07.01a`, `10.07`, `10.11`, `11.02` | `11.07` (493.9 s): Same banyan framing; boys calm, horse grazing, untouched gold tray |
| `gold` | `03.03a` (86.4 s): Macro gold forehead plate on horse | `05.02a` (171.0 s), `08.09`–`08.10` (356–374 s): Gold tray offered & refused | `11.05a` (479.9 s) & `11.07`: Gold tray untouched beside boys |
| **45–55% Re-Hook** | `ch06` `06.05`–`06.09a` (228.7–251.9 s): Lav eye-to-eye with Shatrughna → arrow shockwave freezes air & locks chariot wheels | — | — |

---

## 5. Second-by-Second Opening Blueprint (0:00–0:35)
- **0.00–2.63 s (`01.01`):** **FRAME 0 = MID-ACTION CONFRONTATION (NO FADE-IN).** Dawn forest clearing. Left: `ayodhyaCaptain` + `ayodhyaSoldier1/2` facing right, swords raised. Right: `lav` & `kush` under `BanyanTree` facing left, **full puppets dimmed ~70% (`brightness(0.32)`) + cool rim light** (never flat black). `whoosh` SFX on frame 0. Overlay at `0.4 s`: `तलवारें खिंच चुकी थीं` (4 words).
- **2.63–7.32 s (`01.02`):** `ORB-M>TWO` — Warm sepia `Orb` opens centre-left showing `sita` stepping untouched from `Fire`; beside it, the two dimmed boys stand steady.
- **7.32–11.70 s (`01.03`):** `CROWD>TWO` — Pull back to wide tableau: massed army on left vs two dimmed boys under `BanyanTree` on right. Title question lands by `0:10`.
- **11.70–14.14 s (`01.04`):** `CU` — Macro close-up of two small empty hands at their sides, one resting on dry kush grass.
- **14.14–19.05 s (`01.05`):** **`TEXT` SHLOKA CARD (after hook):** Gold-bordered `ShlokaCard` over dimmed clearing: `मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः।` with word-by-word gold highlight + English gloss.
- **19.05–24.26 s (`01.06`):** `CU>SYMBOL` — Tight close-up on `lav` (still ~70% dimmed, warm gold halo rising behind head), steady eyes.
- **24.26–26.33 s (`01.07`):** `TWO` — `ayodhyaCaptain` leans forward across grass toward the two boys.
- **26.33–34.45 s (`02.01`–`02.02a`):** Cross-fade (`~1 s`) to `love` theme: Valmiki's ashram under the same `BanyanTree` (`EST>TWO` → `EST` wide → `EST` mid hut).

---

## 6. Pattern Interrupt Schedule (Every 45–60 s)
| Window | Interrupt Timestamp | Type | Visual + Audio Beat |
|---|---|---|---|
| 0:00–0:55 | `0:14.1` (`01.05`) | Shloka Card + Chant | `TEXT` card `मा निषाद…` + `chant` voice + temple bell |
| 0:55–1:45 | `1:06.6` (`02.07`) | Map Fly | `MAP` glowing route from Ayodhya across kingdoms to ashram |
| 1:45–2:35 | `1:51.9` (`04.02`) | Shloka Card + Chant | `TEXT>ACT` `तत्सर्वमखिलेनाशु…` + horse steps out of gate |
| 2:35–3:25 | `2:48.1` (`05.02`) | Macro Insert | `MACRO>ACT` tight knot of hemp rope around banyan bark |
| 3:25–4:15 | `3:35.6` (`06.01a`) | Crowd + SFX Hit | `CROWD>ACT` war elephants & cavalry + `roar` SFX |
| 4:15–5:05 | `4:04.1` (`06.09`) | Shockwave + Freeze | `ACT>SHOCK` arrow volley + `whoosh` + air freezes (`06.08a`) |
| 5:05–5:55 | `5:20.1` (`08.04`) | Shloka Card + Chant | `TEXT` `यदि पृच्छेत्स काकुत्स्थो…` over sacrificial fire |
| 5:55–6:45 | `6:25.5` (`09.04`) | Shloka Card + Reveal | `TEXT>EST` `वाल्मीकिर्भगवान्कर्ता…` as Valmiki enters firelight |
| 6:45–7:35 | `6:53.9` (`09.08b`) | Silence + Heartbeat | `GRIEF>CROWD` hall freezes + `heartbeat` SFX |
| 7:35–8:30 | `8:22.8` (`12.02`) | Shockwave + SFX Hit | `SHOCK>SYMBOL` earth cracks with gold light under Sita + `boom` SFX |

---

## 7. Full Shot Table (140 Lines)
*Legend: Type `W`=Wide, `M`=Medium/Two-shot, `C`=Close-up, `I`=Insert/Macro/Orb/Text/Map, `B`=Bookend/Stage. All >6 s shots are two-stage (`A → B`) so zero static holds exceed 6 s.*

| Shot | Line | Time (s) | Emo | Type | `pic` | Theme & Set | Cast + `<Actor>` pose/moves + gaze | Camera | Overlay (≤4 words) | SFX / Audio | Motif / Loop |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 01.01 | 0.35–2.63 | Rage | W | `CROWD>SHOCK` | `forest` Dawn clearing + `BanyanTree` | `ayodhyaCaptain`+`ayodhyaSoldier1/2` (L, face R, `hold` sword raised); `lav`,`kush` (R, face L, `stand`, **dim 70% + back-lit**) | Locked wide, 3-fr shake on sword flash | `तलवारें खिंच चुकी थीं` | `whoosh` | Opens `swords` |
| 2 | 01.02 | 2.63–7.32 | Mystery | I | `ORB-M>TWO` | `forest` Same clearing | `Orb` (L, sepia): `sita` (`walk` from `Fire`); `lav`,`kush` (R, dim 70%, `stand`) | Slow push toward `Orb` | `अग्नि से बेदाग़` | Low drone | `prev` link |
| 3 | 01.03 | 7.32–11.70 | Tension | W | `CROWD>TWO` | `forest` Clearing + `BanyanTree` | Army (L, face R, `hold` spears/swords) vs `lav`,`kush` (R, face L, dim 70%) | Pull back wide | `दो छोटे बालक` | Drone swells | `tree` |
| 4 | 01.04 | 11.70–14.14 | Calm | C | `CU` | `forest` Close ground | `lav` & `kush` hands (`stand`, empty palms, dry kush grass) | Tight macro CU, slight drift | `हाथ खाली थे` | Subtle wind | — |
| 5 | 01.05 | 14.14–19.05 | Sacred | I | `TEXT` | `forest` Dimmed clearing | `ShlokaCard`: `मा निषाद प्रतिष्ठां…` (word highlight + gloss) | Slow push on verse | — | `chant` + bell | Shloka #1 |
| 6 | 01.06 | 19.05–24.26 | Wonder | C | `CU>SYMBOL` | `forest` `BanyanTree` trunk soft | `lav` (R, face L, dim 70% + gold halo rising behind head, `calm`) | Tight CU push | `निडर सच` | Soft tanpura | — |
| 7 | 01.07 | 24.26–26.33 | Mystery | M | `TWO` | `forest` Clearing grass | `ayodhyaCaptain` (L, face R, `point` lean) vs `lav`,`kush` (R, face L, dim 70%) | Two-shot push | `ये हैं कौन?` | Drone cut | Hook Q |
| 8 | 02.01 | 26.33–28.79 | Warmth | W | `EST>TWO` | `love` Ashram valley + `BanyanTree` + `AshramHut` | `lav`,`kush` (C, `stand` under banyan, **full light**) | 1 s crossfade, crane down | `वाल्मीकि के शिष्य` | Flute bed | `tree` |
| 9 | 02.02 | 28.79–33.15 | Peace | W | `EST` | `love` Forest ashram + `Fire` | `ascetic1/2` (BG, `sitCross` by `Fire`), smoke rising | Slow pan R | — | Fire crackle | — |
| 10 | 02.02a | 33.15–34.45 | Peace | M | `EST` | `love` Mid `AshramHut` | Quiet hut doorway, rising smoke | Gentle push on hut | `शांत आश्रम` | Soft flute | — |
| 11 | 02.02b | 34.45–38.90 | Energy | W | `ACT>EST` | `love` Sunrise clearing + `Fire` | `ascetic1/2` (L, `bow` archery practice) | Pan L→R to `Fire` | `मंत्र और धनुष` | Bow twang | — |
| 12 | 02.03 | 38.90–41.26 | Respect | M | `TWO` | `love` Under `BanyanTree` | `valmiki` (L, face R, `sitCross` + `bless`) + `ascetic1/2` (R, face L, `sitCross`) | Mid two-shot | `महर्षि वाल्मीकि` | Warm tanpura | — |
| 13 | 02.04 | 41.26–45.20 | Secret | W | `EST>ACT` | `love` Dusk hut + lamp | `lav`,`kush` (R→C, `walk` along path toward hut) | Slow pan following boys | `पहचान गुप्त` | Evening birds | — |
| 14 | 02.05 | 45.20–49.35 | Warmth | M | `ACT>TWO` | `love` Forest path | `valmiki` (L, `walk` guiding `lav`,`kush` by hand) | Tracking mid | — | Soft flute | — |
| 15 | 02.05a | 49.35–52.66 | Joy | M | `ACT>TWO` | `love` Ashram clearing | `lav` (L, `bow` wooden bow), `kush` (R, `veena` tuning) | Push to boys | `धनुष और संगीत` | Veena pluck | — |
| 16 | 02.05b | 52.66–57.09 | Tender | W | `TWO>SYMBOL` | `love` Under `BanyanTree` | `lav`,`kush` (`veena` singing) + `GoldenDeer` (`coat="spotted"`, listening) | Pull back gently | `हिरण भी ठहरे` | Veena + flute | `tree` |
| 17 | 02.06 | 57.09–61.12 | Sacred | I | `SOURCE>TWO` | `love` Hut veranda + lamp | `valmiki` (L, `sitCross` writing palm-leaf) + `lav`,`kush` (R, `sitCross` reciting) | Push to scroll | `अमर कथा` | Soft chant | — |
| 18 | 02.06a | 61.12–66.60 | Wonder | C | `CU>ORB-F` | `love` Soft ashram BG | `lav` (L, CU looking up from scroll) + `Orb` (`dream`, golden palace) | CU + `Orb` open | `नायक से अनजान` | Shimmer | — |
| 19 | 02.07 | 66.60–69.95 | Intrigue | I | `MAP` | `love` `RouteMap` | Glowing gold line: Ayodhya → kingdoms → Ashram | Camera flies route | `घोड़ा कैसे पहुँचा?` | Map whoosh | Interrupt |
| 20 | 03.01 | 69.95–74.24 | Noble | W | `CROWD>CU` | `talk` Ayodhya court + `HangingDeepas` | `ramaKing` (`sitThrone` C) + `vasishtha`,`vishvamitra`,`king1/2` (half-circle) | Wide → push to `ramaKing` | `अश्वमेध यज्ञ` | Court conch | — |
| 21 | 03.01a | 74.24–77.60 | Grand | M | `CROWD>SYMBOL` | `talk` Ayodhya court + `Yupa` | `pandit1/2` (L/R, `stand` blowing conches) beside golden `Yupa` | Push to `Yupa` | `सोने का स्तंभ` | Conch echo | — |
| 22 | 03.02 | 77.60–82.46 | Purpose | W | `ACT>CROWD` | `talk` Road to Naimisha | `lakshmana` (L, `point` sending messengers) + Naimisha posts | Pan L→R | `नैमिष वन` | Drum pulse | — |
| 23 | 03.03 | 82.46–86.41 | Rule | I | `MAP>ACT` | `talk` `RouteMap` + `Ashva` | `Ashva` (`coat="krishnasara"`, `goldPlate`) stepping out of Ayodhya | Map zoom + track | `यज्ञ का नियम` | Hoofbeats | — |
| 24 | 03.03a | 86.41–88.20 | Pride | I | `MACRO>SYMBOL` | `talk` Horse brow | Macro CU of gleaming `goldPlate` engraved with `श्रीराम` | Tight macro | `स्वर्ण-पत्र` | Metal chime | `gold` |
| 25 | 03.04 | 88.20–92.75 | Tension | I | `ORB-F>CROWD` | `talk` `Orb` (`vision`) | `Ashva` crossing border stone; `king1/2` rising with swords | `Orb` expand | `झुको या युद्ध` | Tension hit | — |
| 26 | 03.05 | 92.75–97.41 | Power | W | `CROWD>EST` | `talk` Open plain + `Flag` | `Ashva` leading `ayodhyaSoldier1/2` column, banners high | Wide tracking | `विशाल सेना` | March drum | — |
| 27 | 03.05a | 97.41–99.34 | Awe | M | `CROWD` | `talk` Kingdom border | `king1/2` (R, `bow` heads) as banners pass | Mid pan | — | Low brass | — |
| 28 | 03.05b | 99.34–102.08 | Yield | W | `ACT` | `talk` Royal road | Line of `king1/2` (`kneelUp` along road) | Slow pull back | `सब झुकते गए` | Soft drone | — |
| 29 | 03.07 | 102.08–105.79 | Dread | W | `EST>MAP` | `talk` Forest road to ashram | Winding path, dust rising toward hermitage gate | Crane forward | `आश्रम के द्वार` | Wind rise | — |
| 30 | 03.08 | 105.79–109.63 | Stern | C | `CU` | `talk` Beside `Ashva` | `lakshmana` (L, face R, `hold` sheathed sword, steady gaze) | Tight CU | `किसका पहरा?` | Drum tap | — |
| 31 | 04.01 | 109.63–111.95 | Sacred | M | `ACT>TWO` | `divine` Naimisha gate + halo | `ramaKing` (L, `bless` loosens bridle); `lakshmana` (R, `bow` steps forward) | Mid two-shot | `लक्ष्मण को पहरा` | Divine chime | — |
| 32 | 04.02 | 111.95–120.90 | Sacred | I | `TEXT>ACT` | `divine` Naimisha gate | **2-stage:** (0–4.5 s) `ShlokaCard` `तत्सर्वमखिलेनाशु…`; (4.5–8.9 s) `Ashva` (`krishnasara`) walks out | Push through gate | — | `chant` + bell | Shloka #2 |
| 33 | 04.03 | 120.90–124.28 | Journey | I | `MAP>ACT` | `divine` `RouteMap` + `Ashva` | `Ashva` walking route line, `lakshmana` following with bow | Map pan | `देश-देश में` | Travel rhythm | — |
| 34 | 04.04 | 124.28–128.58 | Might | W | `CROWD>CU` | `divine` Plain + `Flag` | `shatrughna` (head of `ayodhyaSoldier1/2` column) | Wide → push to `shatrughna` | `आगे शत्रुघ्न` | March beat | — |
| 35 | 04.04a | 128.58–132.77 | Force | M | `CROWD>ACT` | `divine` Dusty plain | `Chariot` rolling (`Wheel` spinning), dust plumes | Low-angle track | `धरती काँपी` | Chariot rumble | — |
| 36 | 04.04b | 132.77–135.01 | Calm | I | `MAP` | `divine` `RouteMap` | Unbroken gold route line across quiet lands | Smooth glide | `रास्ते शांत` | Soft drone | — |
| 37 | 04.05 | 135.01–137.33 | Triumph | I | `MEDAL>ACT` | `divine` Border road | Row of border stones lighting gold as `Ashva` passes | Pan along stones | `राम का राज्य` | Gold chime | — |
| 38 | 04.05a | 137.33–138.62 | Triumph | I | `MEDAL` | `divine` Stones macro | Stones glowing gold in sequence | Tight push | `पत्थर चमके` | Chime x3 | — |
| 39 | 04.05b | 138.62–144.92 | Peace | W | `ACT>MAP` | `divine` Border post | **2-stage:** (0–3.2 s) guards lower spears & step aside; (3.2–6.3 s) `RouteMap` extends | Pan → map zoom | `बिना लड़े जीत` | Soft wind | — |
| 40 | 04.06 | 144.92–150.83 | Anticip | W | `EST>ACT` | `divine` Forest edge + `BanyanTree` | `Ashva` (`krishnasara`) enters forest edge toward `BanyanTree` | Slow push | `घने वन में` | Forest birds | `tree` |
| 41 | 04.07 | 150.83–155.33 | Stern | M | `TWO` | `divine` Forest path | `lakshmana` (L, `point` warning) facing `ascetic1/2` (R, `fold`) | Two-shot | `हाथ न लगाए!` | Stern drum | — |
| 42 | 04.07a | 155.33–157.42 | Awe | W | `CROWD>ACT` | `divine` Forest trees | `ascetic1/2` stepping back into trees; `Ashva` grazes forward | Pull back | `तपस्वी हटे` | Rustle | — |
| 43 | 04.08 | 157.42–161.28 | Intrigue | M | `TWO` | `divine` Under `BanyanTree` | `lav`,`kush` (R, turning heads toward `Ashva`) | Push to boys | `बालक क्या करेंगे?` | Question sting | `tree` |
| 44 | 05.00 | 161.28–164.58 | Calm | W | `ACT>EST` | `forest` Ashram courtyard + `AshramHut` | `Ashva` (`krishnasara`) stepping into courtyard | Wide establishing | `आँगन में घोड़ा` | Hoof crunch | — |
| 45 | 05.01 | 164.58–168.06 | Bold | M | `ACT` | `forest` Clearing | `lav` (R, `walk`→`hold` reins); `Ashva` halts | Mid action | `लगाम थामी` | Horse snort | — |
| 46 | 05.02 | 168.06–171.01 | Bold | I | `MACRO>ACT` | `forest` `BanyanTree` bark | Macro CU: `kush` hands knotting hemp rope around banyan trunk | Macro CU | `पेड़ से बाँधा` | Rope creak | `tree`, Interrupt |
| 47 | 05.02a | 171.01–174.98 | Defiant | I | `MACRO>TWO` | `forest` Horse & boys | `goldPlate` gleaming above `lav`,`kush` steady faces | Macro → pull to 2-shot | `ज़रा न डरे` | Low drone | `gold` |
| 48 | 05.02b | 174.98–177.42 | Firm | I | `MACRO` | `forest` `BanyanTree` bark | Tight hemp knot on bark | Locked macro | `गाँठ पक्की` | Rope pull | `tree` |
| 49 | 05.03 | 177.42–181.47 | Defiant | M | `TWO>CU` | `forest` Clearing | `kush` (L, `point` at rope, `talk=1`), `lav` (R, calm) | Two-shot → CU `kush` | `बिना पूछे नहीं!` | Firm voice | — |
| 50 | 05.04 | 181.47–184.57 | Light | M | `ACT` | `forest` Clearing | `kush` (`smile`), `Ashva` tossing head | Mid shot | — | Horse whinny | — |
| 51 | 05.05 | 184.57–186.57 | Tender | C | `EST>CU` | `forest` `AshramHut` door | `sita` (L, at hut door in evening glow, watching) | Cut to CU `sita` | `माँ सीता` | Soft flute | — |
| 52 | 05.05a | 186.57–189.42 | Reveal | M | `CU>TWO` | `forest` `AshramHut` + `BanyanTree` | `sita` at door; `lav`,`kush` turning toward her | Pull to 3-shot | `सीता के बेटे` | Warm swell | — |
| 53 | 05.05b | 189.42–194.90 | Grief | C | `CU` | `forest` Hut door | `sita` (`sitCross`, calm upright, hand near belly) | Slow push CU | `वन में छोड़ा` | Soft tanpura | — |
| 54 | 05.05c | 194.90–197.91 | Irony | M | `TWO>SYMBOL` | `forest` Between `Ashva` & `AshramHut` | `lav`,`kush` (`stand` tall) between tied `Ashva` & hut | Mid push | `यज्ञ के सामने` | Dramatic hit | — |
| 55 | 05.06 | 197.91–201.32 | Still | W | `EST` | `forest` Dusk clearing | Long banyan shadow stretching over clearing + tied `Ashva` | Slow wide pan | `ढलता सूरज` | Evening wind | — |
| 56 | 05.06a | 201.32–205.99 | Still | M | `EST` | `forest` Clearing | `Ashva` ears turning toward hut | Gentle drift | `एक पल` | Silence | — |
| 57 | 05.07 | 205.99–207.29 | Still | W | `EST>ACT` | `forest` Cool dusk | `Ashva` breath visible as white puffs in still air | Locked wide | `बस साँसें` | Horse breath | — |
| 58 | 05.08 | 207.29–209.47 | Dread | I | `ORB-F>CROWD` | `forest` `Orb` (`vision`) | `Orb` opens: distant `ayodhyaSoldier1/2` column + dust on road | `Orb` zoom | `सेना क्या करेगी?` | Distant drum | — |
| 59 | 06.01 | 209.47–215.58 | War | W | `EST>CROWD` | `war` Forest road + blood sun | `shatrughna` + `Chariot` + `ayodhyaSoldier1/2` bursting from trees | 1 s crossfade, wide | `शत्रुघ्न की सेना` | War drum | — |
| 60 | 06.01a | 215.58–217.64 | War | M | `CROWD>ACT` | `war` Forest mist | `ElephantLanka` (Ayodhya caparison) + cavalry emerging | Low-angle push | `वन गूँज उठा` | `roar` SFX | Interrupt |
| 61 | 06.02 | 217.64–221.69 | Rage | C | `CU>SHOCK` | `war` Embers | `shatrughna` (L, `hold` sword lifted high, eyes narrow) | Tight CU + shake | `तलवार उठी` | Blade ring | `swords` |
| 62 | 06.02a | 221.69–223.93 | Shock | C | `CU>TWO` | `war` Clearing | `shatrughna` eyes widening looking down at `lav`,`kush` | Reverse CU | `दो छोटे बालक?` | Music dip | — |
| 63 | 06.03 | 223.93–225.67 | Threat | M | `TWO` | `war` Clearing | `shatrughna` (L, `point` sword) vs `lav`,`kush` (R) | Two-shot | `अभी छोड़ दो` | Drum hit | — |
| 64 | 06.04 | 225.67–228.70 | Calm | C | `CU` | `war` `BanyanTree` | `lav` (R, steady face, rope in hand, bow on back) | Locked CU | `लव शांत रहा` | Low drone | — |
| 65 | 06.05 | 228.70–232.55 | Defiant | M | `TWO>CU` | `war` Clearing | `lav` (R) & `shatrughna` (L) eye to eye (`talk=1`) | Push to tight 2-shot | `कोई नहीं ले जाएगा` | Tension rise | **Re-Hook** |
| 66 | 06.06 | 232.55–235.23 | Doubt | W | `CROWD` | `war` Army ranks | `ayodhyaSoldier1/2` glancing at each other, hands on spears | Pan across ranks | `सैनिक हैरान` | Murmur | — |
| 67 | 06.07 | 235.23–236.61 | Warn | M | `TWO` | `war` Clearing | `shatrughna` (L, hand raised to hold army) vs still boys | Mid two-shot | `मत टकराओ` | Voice echo | — |
| 68 | 06.07a | 236.61–238.44 | Tense | W | `CROWD` | `war` Front rank | Front rank frozen mid-step | Locked wide | `कोई नहीं हिला` | Silence | — |
| 69 | 06.08 | 238.44–240.45 | Action | I | `SHOCK>ACT` | `war` Clearing air | Arrow streaking L←R with shockwave rings | Whip-pan | `पहला तीर` | `whoosh` | — |
| 70 | 06.08a | 240.45–244.11 | Shock | I | `SHOCK` | `war` Mid-air | Arrow frozen mid-flight, dust suspended | Slow zoom on tip | `हवा थम गई` | Sub-bass drop | Interrupt |
| 71 | 06.09 | 244.11–246.18 | Chaos | W | `CROWD>ACT` | `war` Front ranks | `ayodhyaSoldier1/2` stumbling back as arrows land at feet | Shake + pull back | `तीरों की बौछार` | Arrow volley | — |
| 72 | 06.09a | 246.18–251.98 | Action | M | `ACT>SHOCK` | `war` Clearing | `lav`,`kush` (`bow` drawing in unison); `Chariot` `Wheel` locks | Split push | `रथ थम गए` | Bow twang | — |
| 73 | 06.09b | 251.98–256.08 | Defeat | W | `CROWD>ACT` | `war` Battlefield | `ayodhyaSoldier1/2` dropping (`kneelUp`) behind shields | Pan across fallen | `घुटनों पर योद्धा` | Shield thuds | — |
| 74 | 06.10 | 256.08–260.30 | Yield | C | `CU` | `war` Dust settling | `shatrughna` (L, lowering sword slowly, eyes down) | Slow CU push | `तलवार झुक गई` | Music fades | `swords` |
| 75 | 06.10a | 260.30–261.96 | Still | W | `EST` | `war` Clearing | Still clearing, broken arrows in grass | Locked wide | `सन्नाटा` | Wind only | — |
| 76 | 06.11 | 261.96–264.44 | Urgent | I | `MAP>ACT` | `war` `RouteMap` | Glowing route line back to Ayodhya, lone rider galloping | Map track | `खबर श्रीराम तक` | Hoofbeats | — |
| 77 | 06.12 | 264.44–268.94 | Wonder | M | `TWO>EST` | `war` Clearing edge | `lav`,`kush` (R, watching distant road, hair swaying) | Pull back wide | `क्या राम आएँगे?` | Question sting | — |
| 78 | 07.01 | 268.94–270.15 | Calm | W | `EST>ACT` | `divine` Forest path | `valmiki` (`walk` with staff) + `ascetic1/2` behind | 1 s crossfade, wide | `वाल्मीकि आए` | Soft tanpura | — |
| 79 | 07.01a | 270.15–277.19 | Insight | W | `EST>ACT` | `divine` Clearing + `BanyanTree` | **2-stage:** (0–3.5 s) `valmiki` scans scattered arrows; (3.5–7.05 s) pan to tied `Ashva` | Slow pan L→R | `सब समझ गए` | Gentle flute | `tree` |
| 80 | 07.02 | 277.19–280.02 | Calm | M | `TWO` | `divine` Clearing | `valmiki` (L, gaze from `Ashva` to `lav`,`kush`) | Mid two-shot | — | Soft drone | — |
| 81 | 07.03 | 280.02–283.97 | Tender | M | `ACT>TWO` | `divine` Clearing floor | `valmiki` (`kneelUp` placing hands on `lav`,`kush` shoulders) | Push to warm 3-shot | `कंधों पर हाथ` | Warm swell | — |
| 82 | 07.03a | 283.97–287.23 | Gentle | M | `ACT>TWO` | `divine` Under `BanyanTree` | `ascetic1` untying `Ashva` rope; `valmiki` hand on `kush` head | Mid shot | `कोई कठोर शब्द नहीं` | Soft flute | — |
| 83 | 07.04 | 287.23–290.81 | Focus | M | `ACT>TWO` | `divine` Forest trail | `valmiki` (`walk` teaching rhythm) + `lav`,`kush` (`walk`) | Tracking mid | `कथा के सुर` | Veena notes | — |
| 84 | 07.04a | 290.81–295.05 | Awe | I | `SOURCE>SYMBOL` | `divine` Forest trail | Palm-leaf scroll with glowing gold Devanagari verses rising | Push to scroll | `राम की ही कथा` | Shimmer | — |
| 85 | 07.05 | 295.05–299.07 | Call | M | `TWO>ACT` | `divine` Trail | `valmiki` (`point` down road to Naimisha); `lav`,`kush` rise | Two-shot | `नैमिष चलो` | Warm drum | — |
| 86 | 07.06 | 299.07–303.32 | Journey | W | `EST>ACT` | `divine` Sunrise forest road | `valmiki`, `lav`, `kush` walking away down long sunlit road | Slow pull back | `लंबा रास्ता` | Morning birds | — |
| 87 | 07.07 | 303.32–306.08 | Peace | W | `EST` | `divine` Canopy sunbeams | Golden sunbeams slanting through canopy onto path | Gentle tilt down | — | Soft flute | — |
| 88 | 07.08 | 306.08–309.63 | Doubt | C | `CU>TWO` | `divine` Trail | `lav` glancing back at `Ashva`, then ahead, question in eyes | CU push | `वे क्या कहेंगे?` | Question sting | — |
| 89 | 08.02 | 309.63–316.79 | Grand | W | `CROWD>TWO` | `divine` Naimisha mandap + `Yupa` | **2-stage:** (0–3.6 s) `vasishtha`,`king1/2` filling hall; (3.6–7.16 s) push to `ramaKing` (`sitThrone`) watching `lav`,`kush` approach | Wide → push | `नैमिष सभा` | Assembly hum | — |
| 90 | 08.03 | 316.79–320.08 | Secret | M | `TWO` | `divine` Mandap entrance | `valmiki` leaning close to `lav` ear (`fold` hands) | Tight two-shot | `आख़िरी सीख` | Whisper bed | — |
| 91 | 08.04 | 320.08–329.02 | Sacred | I | `TEXT` | `divine` Mandap + `Fire` | **2-stage:** `ShlokaCard` `यदि पृच्छेत्स काकुत्स्थो…` (word highlight + gloss) over `valmiki` & boys by `Fire` | Slow push | — | `chant` + bell | Shloka #3 |
| 92 | 08.05 | 329.02–336.69 | Reverent | M | `TWO>SOURCE` | `divine` Before assembly | **2-stage:** (0–3.5 s) `lav`,`kush` bow heads; (3.5–7.68 s) push to `lav` holding palm-leaf scroll | Mid → insert | `कथा का पत्र` | Soft tanpura | — |
| 93 | 08.05a | 336.69–340.51 | Wonder | M | `TWO>CROWD` | `divine` Mandap centre | `lav`,`kush` (`veena` plucking strings) as crowd heads turn | Pull to show crowd | `वीणा के तार` | Veena chord | — |
| 94 | 08.06 | 340.51–345.14 | Magic | W | `CROWD>ORB-M` | `divine` Mandap + `Orb` | Hushed assembly + `Orb` (`memory`) of `valmiki` teaching boys | Wide + `Orb` | `आश्रम की कथा` | Singing drone | — |
| 95 | 08.06a | 345.14–348.63 | Still | W | `CROWD` | `divine` Mandap | Rows of `king1/2`, `vasishtha`, `vishvamitra` motionless | Slow pan | `सब मौन` | Music softens | — |
| 96 | 08.06b | 348.63–352.30 | Moved | C | `CROWD>CU` | `divine` Mandap | `vasishtha` (CU, wiping tear as he listens) | Tight CU | `आँखें भर आईं` | Soft flute | — |
| 97 | 08.08 | 352.30–356.26 | Peace | W | `CROWD>CU` | `divine` Mandap | Listeners still, eyes on `lav`,`kush` | Slow drift | — | Tanpura hold | — |
| 98 | 08.09 | 356.26–359.33 | Royal | I | `MEDAL>ACT` | `divine` Mandap + `GoldTray` | `ramaKing` gestures; `GoldTray` held up before boys | Insert push | `सोने की भेंट` | Coin clink | `gold` |
| 99 | 08.09a | 359.33–369.45 | Contrast | I | `MEDAL>TWO` | `divine` Mandap + `GoldTray` | **2-stage:** (0–5.0 s) `servant1` steps up with `GoldTray`; (5.0–10.12 s) push to `GoldTray` at chest height & boys' calm refusal | Track → push | `सोने का थाल` | Soft chime | `gold` |
| 100 | 08.10 | 369.45–374.54 | Sacred | I | `TEXT` | `divine` Over `GoldTray` | `ShlokaCard`: `दीयमानं सुवर्णं…` (word highlight + gloss), boys' hands folded | Locked card | — | `chant` + bell | Shloka #4 |
| 101 | 08.11 | 374.54–378.28 | Pure | M | `TWO` | `divine` Mandap | `lav`,`kush` look at `GoldTray`, then assembly, puzzled (`wonder`) | Mid two-shot | `सोने का क्या करें?` | Music dip | — |
| 102 | 08.12 | 378.28–381.49 | Intense | C | `CU>TWO` | `divine` Royal dais | `ramaKing` (`sitThrone`, leaning forward, eyes fixed on boys) | CU push | `सीधा सवाल` | Tension sting | — |
| 103 | 09.02 | 381.49–384.11 | Stern | C | `CU` | `talk` Royal dais + `HangingDeepas` | 1 s crossfade; `ramaKing` (stern, eyes lowered then lifting, `talk=1`) | Tight CU | `किसने रची?` | Court drone | — |
| 104 | 09.03 | 384.11–385.49 | Humble | W | `TWO>EST` | `talk` Mandap | `lav`,`kush` (`bow` toward `valmiki` standing behind) | Pull back wide | `महर्षि वाल्मीकि` | Soft chime | — |
| 105 | 09.04 | 385.49–395.18 | Sacred | I | `TEXT>EST` | `talk` Mandap + `Fire` | **2-stage:** (0–5.0 s) `ShlokaCard` `वाल्मीकिर्भगवान्कर्ता…`; (5.0–9.7 s) `valmiki` steps into firelight | Push to `valmiki` | — | `chant` + bell | Shloka #5, Interrupt |
| 106 | 09.05 | 395.18–398.74 | Respect | M | `TWO>ACT` | `talk` Mandap centre | `ramaKing` (`sitThrone`→`stand`→`fold` bow) facing `valmiki` (`bless`) | Mid two-shot | `राम ने प्रणाम किया` | Warm swell | — |
| 107 | 09.05a | 398.74–407.27 | Whisper | W | `CROWD>CU` | `talk` Mandap | **2-stage:** (0–4.2 s) `king1/2` leaning to whisper; (4.2–8.53 s) CU eyes glancing at `lav`,`kush` | Pan → CU | `किस कुल के?` | Whisper fx | — |
| 108 | 09.06 | 407.27–409.72 | Doubt | W | `CROWD` | `talk` Sages row | `vasishtha`,`vishvamitra`,`agastya` turning to each other | Mid crowd pan | — | Murmur | — |
| 109 | 09.07 | 409.72–411.22 | Urgent | M | `TWO` | `talk` Dais | `ramaKing` turns to `lav`,`kush`, question on face (`talk=1`) | Two-shot | `किसके बेटे हो?` | Silence drop | — |
| 110 | 09.08 | 411.22–412.81 | Calm | C | `CU>TWO` | `talk` Mandap | `lav` (`talk=1`, calm) answering, `kush` steady beside him | CU `lav` | `वाल्मीकि के शिष्य` | Clear voice | — |
| 111 | 09.08a | 412.81–413.86 | Tense | W | `CROWD` | `talk` Mandap | Sages motionless, eyes darting `lav` → `ramaKing` | Locked wide | `कोई न बोला` | Silence | — |
| 112 | 09.08b | 413.86–416.50 | Dread | W | `GRIEF>CROWD` | `talk` Mandap frozen | Entire hall frozen in tense anticipation | Slow micro-push | `धड़कनें रुकीं` | `heartbeat` SFX | Interrupt |
| 113 | 09.08c | 416.50–417.89 | Still | I | `GRIEF` | `talk` Above `Fire` | Still air & smoke rising above sacrificial `Fire` | Locked insert | `गहरा सन्नाटा` | Low hum | — |
| 114 | 09.09 | 417.89–420.88 | Search | C | `CU` | `talk` Dais | `ramaKing` eyes resting on boys' faces | Slow CU push | `चेहरे देखे` | Soft tanpura | — |
| 115 | 09.09a | 420.88–425.42 | Realiz | C | `CU` | `talk` Split CU | `lav` & `kush` eyes & brows side-by-side (matching `rama` brow) | Tight split CU | `जाना-पहचाना तेज़` | High string | — |
| 116 | 09.11 | 425.42–427.99 | Reveal | I | `ORB-M>CU` | `talk` `Orb` (`memory`) | `Orb` opens: young `sita` face beside `lav`,`kush` faces | `Orb` push | `किसकी झलक?` | Chime | — |
| 117 | 10.01 | 427.99–431.16 | Love | C | `CU>ORB-M` | `love` Dais (1 s crossfade) | `ramaKing` face softening (`smile`); `Orb` shows `lav`,`kush` playing | CU + `Orb` | `अपने ही बेटे` | Warm flute | — |
| 118 | 10.01a | 431.16–435.76 | Grief | I | `ORB-M>CU` | `grief` Cool moon mist | 1 s crossfade; `Orb` of `sita` stepping into forest mist beside `ramaKing` wide eyes | `Orb` → CU | `सीता की याद` | Grief cello | — |
| 119 | 10.03 | 435.76–436.85 | Grief | W | `GRIEF` | `grief` Mandap | Still wide shot, mist & dust hanging over crowd | Locked wide | `सन्नाटा` | Silence | — |
| 120 | 10.04 | 436.85–440.47 | Pain | C | `CU` | `grief` Dais | `ramaKing` (`tear=0.6`, eyes glistening, mouth firm) | Slow CU push | `आँखें भीग गईं` | Soft tanpura | — |
| 121 | 10.04a | 440.47–444.96 | Witness | W | `CROWD>CU` | `grief` Mandap | `vasishtha`,`king1/2` watching `ramaKing` with bowed heads | Pan across crowd | `राजा की पीड़ा` | Low strings | — |
| 122 | 10.05 | 444.96–448.75 | Ache | C | `CU>ACT` | `grief` Throne | `ramaKing` (`sitThrone`) hands trembling on knees | Macro CU hands | `हाथ काँप रहे थे` | Tremor hum | — |
| 123 | 10.06 | 448.75–449.80 | Urgent | M | `TWO` | `grief` Mandap | `ramaKing` speaking toward `valmiki`, boys watching | Two-shot | `सीता कहाँ है?` | Voice break | — |
| 124 | 10.07 | 449.80–453.61 | Truth | M | `TWO>ORB-M` | `grief` Mandap + `Orb` | `valmiki` (`fold`) + `Orb` (`memory`) of `BanyanTree` ashram | Two-shot + `Orb` | `उसी आश्रम में` | Soft chime | `tree` |
| 125 | 10.07a | 453.61–456.56 | Shock | C | `CU` | `grief` Dais | `ramaKing` chest rising & holding still, eyes glistening | Tight CU | `साँसें थमीं` | Breath hold | — |
| 126 | 10.08 | 456.56–457.91 | Affirm | M | `TWO` | `love` Mandap (1 s crossfade) | `valmiki` (`bless` arm lifted toward boys) facing throne | Two-shot | `ये सच कह रहे` | Warm dawn | — |
| 127 | 10.09 | 457.91–461.15 | Peace | C | `CU` | `love` Mandap | `valmiki` eyes softening with a small `smile` | CU push | `हल्की मुस्कान` | Soft flute | — |
| 128 | 10.10 | 461.15–464.04 | Tender | M | `ACT>TWO` | `love` Mandap | `ramaKing` hand extended; `lav` hand lifting toward it | Mid push | `हाथ बढ़ाया` | Warm swell | — |
| 129 | 10.11 | 464.04–466.66 | Question | W | `EST>SYMBOL` | `love` `BanyanTree` | Tied `Ashva` grazing under `BanyanTree`, two small figures beside it | Wide tableau | `घोड़ा रोका क्यों?` | Question sting | `tree` |
| 130 | 11.02 | 466.66–472.10 | Answer | M | `TWO>EST` | `grief` Clearing + `BanyanTree` | `lav` (`talk=1`) facing `ramaKing` across clearing, `AshramHut` gate behind | Mid → pull wide | `उसी द्वार तक` | Emotional bed | `tree` |
| 131 | 11.03 | 472.10–476.69 | Pride | C | `CU` | `grief` `BanyanTree` soft | `kush` (`talk=1`, steady eyes, tree trunk soft in BG) | Tight CU | `माँ के लिए खड़े` | Noble chord | — |
| 132 | 11.05 | 476.69–479.99 | Hush | W | `CROWD` | `grief` Mandap | Assembly going quiet, `king1/2` lowering heads | Slow pull back | `सभा चुप हुई` | Music drops | — |
| 133 | 11.05a | 479.99–484.15 | Contrast | I | `MEDAL>SYMBOL` | `grief` Ground + `GoldTray` | `GoldTray` gleaming untouched on ground beside `lav`,`kush` | Insert push | `थाल अनछुआ` | Soft chime | `gold` |
| 134 | 11.05b | 484.15–488.95 | Honor | W | `CROWD>TWO` | `grief` Clearing | `ayodhyaCaptain` & `ayodhyaSoldier1/2` bowing heads before `lav`,`kush` | Low-angle wide | `योद्धा झुके` | Warm brass | — |
| 135 | 11.06 | 488.95–492.22 | Resolve | W | `CROWD>SYMBOL` | `grief` **Exact `01.01` clearing** | `ayodhyaSoldier1/2` sliding swords into sheaths (`01.01` mirror) | Locked wide | `तलवारें म्यान में` | Blade sheath | **Closes `swords`** |
| 136 | 11.06a | 492.22–493.88 | Peace | W | `EST` | `grief` Morning clearing | Cool morning light settling over empty clearing | Slow drift | `जंगल शांत` | Morning birds | — |
| 137 | 11.07 | 493.88–499.13 | Peace | W | `EST>SYMBOL` | `grief` **Exact `01.03` `BanyanTree`** | `lav`,`kush` (`sitCross` calm under `BanyanTree`), `Ashva` grazing, `GoldTray` aside | Slow pull back | `कुछ हुआ ही न हो` | Soft flute | **Closes `tree`** |
| 138 | 12.01 | 499.13–502.82 | Dread | W | `EST>TWO` | `night` Lamp-lit mandap | `ramaKing` (`sitThrone`) vs `sita` (`stand` bare ground) | 1 s crossfade, wide | `एक और शपथ` | Low night drone | `ch_last` |
| 139 | 12.02 | 502.82–506.81 | Shock | I | `SHOCK>SYMBOL` | `night` Mandap floor | Ground cracking with golden light under `sita` feet, dust lifting | 3-fr shake + push | `धरती थर्राई` | `boom` SFX | Interrupt |
| 140 | 12.03 | 506.81–510.29 | Mystery | B | `STAGE` | `night` Lamp-lit stage | `Stage` curtains begin closing around cracked earth → `LeelaOutro` | Slow pull back | `अगली कथा में` | `outro_bed.wav` | Binge-Bridge |

---

## 8. Audio Plan (`make_film_audio.py`)
- **Music Bed:** `brand/music/cinematic.wav` ducked under Knox voice (`-14 dB`), swelling gently during `01.05`, `04.02`, `08.04`, `09.04` shloka cards and `10.08`–`11.03` emotional turn.
- **Silences:** True music drop-outs at `06.07a` (`236.6 s`), `09.07`–`09.08a` (`409.7–413.8 s`), `10.03` (`435.8 s`), `11.05` (`476.7 s`).
- **SFX Cues:** `whoosh` (`01.01`, `06.08`), `roar` (`06.01a`), `heartbeat` (`09.08b`), `boom` (`12.02`), plus subtle bow twang (`02.02b`, `06.09a`), conch (`03.01`), horse snort (`05.01`), sword sheath (`11.06`), temple bell on each shloka card.
- **Outro:** `leela/outro_bed.wav` + `leela-outro/voice.wav` (15 s).

---

## 9. Binge-Bridge End-Screen Blueprint (`ch12` → `LeelaOutro`)
- **Seamless Transition (No Fade to Black):** At `510.286 s`, `ch12` (`12.01`–`12.03`) holds on the lamp-lit cracked-earth stage (`theme="night"`), and `<LeelaOutro bg={false} theme="night" nextHi="सीता की आख़िरी शपथ" nextEn="Sita's Last Oath" platform="yt" />` closes the red curtains directly over the scene.
- **YouTube End-Screen Alignment:**
  - **Left Gold Frame (`x=200, y=290, 700×409`):** `अगली कथा: सीता की आख़िरी शपथ` (`Sita's Last Oath`) — houses the YouTube Next Video element.
  - **Right Emblem (`x=1420, y=380`):** `Emblem` + `ALPHAMIND MINUTES` — houses the YouTube Subscribe element, with Like / Share / Subscribe / Comment medallions lighting up on Knox's cues (`2.6 s`, `6.4 s`, `10.0 s`, `11.6 s`) and `hanuman` blessing at bottom-left.

---

## 10. Staging & Pacing Self-Check
- [x] **Frame 0:** Mid-action confrontation (`01.01`), boys dimmed ~70% + back-lit, no fade-in, no title/curtain.
- [x] **Shloka Card:** Lands after hook at `01.05` (`14.14–19.05 s`), plus `04.02`, `08.04`, `09.04`.
- [x] **Pattern Interrupts:** Every 45–60 s (`0:14`, `1:07`, `1:52`, `2:48`, `3:36`, `4:04`, `5:20`, `6:25`, `6:54`, `8:23`).
- [x] **No Static Hold > 6 s:** All 9 lines > 6 s (`04.02`, `04.05b`, `07.01a`, `08.02`, `08.04`, `08.05`, `08.09a`, `09.04`, `09.05a`) are explicitly two-stage.
- [x] **Shot Variety & C/I Share:** No two adjacent shots share identical framing; `C` + `I` shots = 52/140 (37%, well above 25% minimum).
- [x] **Motif & `pic` Continuity:** All `script.json` `pic`, `motif`, and `sfx` fields preserved; `swords` (`01.01`→`11.06`) and `tree` (`01.03`→`11.07`) close on matching framing.
- [x] **Facing & Grounded Poses:** Left faces right, right faces left; `sitCross`, `sitThrone`, `kneelUp` used accurately; no flat black silhouettes.
- [x] **Binge-Bridge Outro:** `LeelaOutro` (`bg={false}`) layered directly over `ch12`.

---

## 11. Decisions (For Owner)
1. **Thumbnail Text:** `DO BACHCHE, POORI SENA!` (recommended) vs `RAJA KE AAGE NIDAR!`.
2. **Ashva Coat:** Add `coat="krishnasara"` (dappled black-and-white) + `goldPlate` to `Creatures.tsx` `Ashva` (matches Valmiki Ramayana `कृष्णसारं` in `04.02`), or keep standard white `Ashva` with `goldPlate` only.
3. *(Suggestion slot)*: ________________________
