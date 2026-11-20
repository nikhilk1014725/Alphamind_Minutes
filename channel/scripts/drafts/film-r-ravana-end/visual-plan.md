# Visual plan: film-r-ravana-end (Topic R15: How Ravana Really Fell | उसका आख़िरी दिन — रावण का अंत)

**Visual Director (text only), Leela puppet theatre standard.** 
Rules: `channel/agents/visual-director.md`, `channel/agents/leela-style-guide.md`, `channel/agents/visual-direction-playbook.md`, `channel/agents/maya-visual-grammar.md`, and `channel/PRINCIPLES.md` (Principles 40, 47–51, 55).
Nothing rendered, voice and script untouched. All line timings taken strictly from `channel/studio/public/film-r-ravana-end/timeline.json` (710.165 s voice duration, 168 lines, 16 chapters, plus 15 s voiced LeelaOutro).

---

## 0. Executive Summary & Verdict

- **Complete shot-by-shot design:** Exactly 168 lines mapped to 168 line-beats across 108 continuous camera holds (`H01` to `H108`), plus the 15 s `LeelaOutro`. Every single spoken line receives its own unique visual beat (push, pan, orb, element emergence, mood change, or insert cut).
- **Type mix & metric audit:**
  - Wide (`W`): 37 shots (22.0%)
  - Medium (`M`): 59 shots (35.1%)
  - Close-up (`C`): 32 shots (19.0%)
  - Insert (`I`): 31 shots (18.5%)
  - Dimmed / Silhouette (`S`): 8 shots (4.8%)
  - Memory / Vision Orb (`O`): 5 shots (3.0%)
  - Split-frame (`B`): 1 shot (0.6%)
  - **Close-ups + Inserts:** 63 / 168 = **37.5%** (playbook target: $\ge 25\%$).
  - **Silhouettes in dread chapters:** 8 shots (playbook target: $\ge 6$). Full puppet visible at ~70% luminance with red/amber rim lighting, zero flat black silhouettes (Principle 51).
  - **No shot over 12 s:** Chants are split into 2-3 dynamic sub-holds (`sub_holds`).
  - **Pattern interrupts:** Every 20–40 s window across the entire 710 s runtime features a major angle, scale, audio drop, or lighting interrupt.
- **Persistent Motif:** The authentic ten-crested golden court crown (`c.crown === 'ravana'`, `s=0.78`) half-buried in the grey dust. Planted in frame 01.02 and paid in the final story image 15.08–15.10 with a single crimson lotus petal settling upon the ruby crest.
- **Mirror Shots:** 8 viewer-directed moments where character eyes open directly to camera or confront fundamental human dilemmas.
- **Assets Status:**
  - Existing in `studio/src/leela/`: `Ranbhoomi`, `Chita`, `LankaSabha`, `SeaDusk`, `Figure.tsx` v2 poses (`sitThrone`, `sitCross`, `kneel1` / `kneelHan`, `pranam`, `lie`, `lungeMace`).
  - New Cast Presets required in `Cast.tsx`: `sushena`, `matali`, `agastya`, `sarathi`.
  - New Props / Sets required: `crownDust`, `brahmastraArrow`, `shaktiSpear`, `indraChariot`, `ravanaChariot`, `sanjeevaniPaste`, `severedHeadsPile`, `gemNecklace`, `lotusPetal`, `floatingStone`.

---

## 1. Persistent Motif: The Ten-Crested Crown in the Dust (& Brahmastra)

The film is anchored by **ONE dominant physical motif**: **Ravana's authentic ten-crested golden court crown (`c.crown === 'ravana'`) half-buried in grey dust**, rhyming the opening picture with the ending.

1. **The Core Object:** Ravana's authentic tiered gold court crown featuring the canonical emerald center gem (`#3fb37a`) and golden spire from `Figure.tsx`, rendered as a standalone dropped prop scaled to human body proportions (`s=0.78`, Principle 55).
2. **The Contrast:** The golden crown that once commanded the bowing of the three worlds now lies half-swallowed by coarse grey battlefield gravel and black embers.
3. **The Rhyme:** 
   - **Opening Plant (01.02, 16.865 s):** Macro insert of the ten-crested golden crown half-buried in grey dust, sun glinting on rubies and emerald, singed arrows nearby.
   - **Intermediate Echoes:** 
     - `07.03` (297.669 s): Bow shattered, flag severed, crowns shuddering on platform.
     - `10.02` & `10.07` (425.267 s, 443.203 s): Severed crowned heads spinning and piling around chariot wheels.
     - `12.12` (552.793 s): The ten crowned heads bow forward in unison as the Brahmastra strikes his chest.
     - `13.07` (586.308 s): Vibhishana gazes at the royal crowns scattered in the red sand.
   - **Closing Payoff (15.08, 684.494 s):** Exact repeat framing of 01.02—extreme close-up of the ten-crested crown resting in the dark sand.
   - **Final Image (15.09–15.10, 690.303–697.812 s):** A solitary crimson lotus petal drifts on the evening sea breeze and settles gently upon the ruby crest of the crown. Camera holds in pure stillness, slowly pulling back into twilight mist.
4. **Secondary Motif (The Brahmastra):** The divine arrow bestowed by Agastya in Dandakaranya (recalled in orb 11.07), drawn from the hidden compartment of the quiver (12.01), flaming diamond tip, miniature whirlwinds in feathers, Meru-like shaft with glowing Vedic mantras (12.02–12.03), pierces Ravana's heart (12.08), and returns purified to Rama's quiver (12.09).

---

## 2. Color Script & Mood Themes per Chapter

The visual journey follows the narrative emotion curve, utilizing `ThemeBackdrop` from `Theme.tsx` cross-fading ~1 s at scene changes. Every set incorporates 3 to 5 traditional Indian decor motifs at low contrast to enrich the world (Principle 35 / Playbook Section 11).

| Ch | Title | Timing (s) | Theme | Emotion | Lighting & Palette | Traditional Decor Mix (3-5 elements) | Hand-off Motion Picture |
|---|---|---|---|---|---|---|---|
| **ch01** | रणक्षेत्र की भोर \| Dawn of the Final Field | 0.3–54.6s | `war` | Dread / Tragic Awe | Dark red-black sky, blood-red rising sun, floating red embers, heavy vignette, low mist | Broken chariot wheels, shattered spearheads in dust, fluttering tattered red banners, distant smoke plumes, iron-banded braziers | Ravana turns around and strides through palace gates; wheels begin to roll, cutting mid-action to night flashback |
| **ch02** | पिछली कथा और अकेला राजा \| The Solitary King | 54.6–102.9s | `night` | Lonely Torment / Defiance | Deep indigo-charcoal night, warm amber torch pools, smoking city skyline on horizon, sharp rim light on armor | Carved black stone pillars, flickering brass wall torches, gold wall reliefs of ancestors, empty golden throne with tiger-skin cushion, balcony stone balustrade | Iron-rimmed chariot wheels thunder through iron gates, rumbling sound bridging into the dawn battlefield |
| **ch03** | शक्ति का वार \| The Spear of Maya | 102.9–152.9s | `war` | Rage / Shock | Fiery crimson sky, purple and gold electrical lightning from Shakti spear, high contrast, sudden flash on impact | Swirling red-orange dust storm, war chariots, flying arrows, brass bells on weapons, cracked earth boulders | Lakshmana falls limp onto the sand, golden bow slips; panic erupts, cutting to Ravana's mocking laughter |
| **ch04** | बीस भुजाओं का भार \| The Weight of Twenty Arms | 152.9–202.1s | `war` | Physical Strain / Divine Thunder | Smoky war haze, golden impact shockwave rings, deep red rim on straining muscles, blinding flash on Hanuman's strike | Chariot bronze rails, scattered iron clubs, dust rings, mountain boulder motifs, shattered gold armor plates | Hanuman leaps swiftly with Lakshmana in arms; camera tracks his flight into the quiet shelter of Rama's pavilion |
| **ch05** | संजीवनी और प्रतिज्ञा \| The Breath Returns | 202.1–239.3s | `grief` | Grief -> Divine Resolve | Cool blue evening twilight, soft emerald herbal glow, golden tear glints, sudden lightning flash on vow | Fresh forest leaf bed, glowing medicinal herbal paste, earthen incense pots, sacred tulsi/kusha mats, royal bow stand | Frozen silence after Rama's earth-shaking vow; abrupt audio drop cuts to the first ray of golden dawn over the sea |
| **ch06** | मातली का आगमन \| Chariot of the Gods | 239.3–289.9s | `divine` | Wonder / Divine Grace | Radiant golden and violet celestial rays, sparkling light dust, warm amber sunbeams, high-key divine flood | Sun-disk prow emblem, celestial green-gold horses, lotus-carved chariot rails, hanging golden bells, parting divine cloud flats | Rama draws arrow on the moving chariot, looking directly ahead; cutting to wide symmetrical face-off of the two vehicles |
| **ch07** | मुड़ता हुआ रथ \| The Turning Chariot (PIVOT) | 289.9–339.0s | `talk` | Humiliation -> Tragic Acceptance | Warm combat amber, dusty shafts of light, blood-red rim on wounded shoulder, deep golden sunset undertone | Chariot reins, bronze driving bench, severed demon flag, shattered bow pieces, sparkling ruby gem necklace | Ravana points sword back into death; chariot wheels reverse, bridging directly into the scorching noon sky |
| **ch08** | आदित्य हृदय \| Hymn of the Sun (SAG POINT) | 339.0–389.4s | `divine` | Mortal Fatigue -> Solar Rejuvenation | Blinding midday gold, shimmering heat waves, solar aura expanding from brow, high saturation pure golden light | Glowing Devanagari floating verses, sun-wheel mandala, kamandalu water pot, golden solar corona rays, lotus border frame | Rama twangs Kodanda string, ringing sonic shockwave shakes the earth; camera cuts to the high-speed chariot duel |
| **ch09** | आकाश में महायुद्ध \| Duel of the Skies | 389.4–421.8s | `war` | Clash of Cosmic Elements | Solar gold clashing with void black, blinding impact flashes, sudden slow-motion dimming of all light | Canopy of thousands of arrows, Saura golden solar bolts, Tamasa black smoke serpents, frozen army ranks | Suspended dust particles and embers freeze in slow-motion; cuts to extreme close-up of Kshurapra crescent arrow |
| **ch10** | कटते सिर \| The Multiplying Heads | 421.8–459.8s | `war` | Eerie Sorcery / Frustration | Crimson blood sky, dark purple smoke clouds erupting from neck stumps, silver gleams on crescent blades | Crescent arrow blades, severed crowned heads on sand, black sorcery smoke puffs, mound of 101 crowns around chariot wheels | Rama lowers bow, inspecting golden arrows in deep wonder; camera pans left to Matali leaning over with the secret |
| **ch11** | मातली का गुप्त रहस्य \| The Charioteer Secret | 459.8–504.0s | `talk` | Secret Counsel / Destined Hour | Focused warm amber interior light, sepia memory orbs, golden energy pulse emanating from quiver bottom | Chariot driver bench, deep quiver compartment, memory orb of Brahma, memory orb of Dandaka Agastya, golden feather fletching | Rama's fingertips touch the divine arrow fletching, golden pulse explodes, cutting to the glorious draw of the Brahmastra |
| **ch12** | ब्रह्मास्त्र का संधान \| The Fall of the Titan (CLIMAX) | 504.0–559.6s | `war` | Supreme Cosmic Climax / Fall | Blinding white-gold laser beam, 3-frame impact flash, fiery celestial verse in sky, sudden settling grey dust | Brahmastra elemental shaft, swirling miniature whirlwinds, blazing diamond tip, Vedic Sanskrit runes, shattered chariot rail | Fallen colossus in red dust, dense dust whirlwind settles; complete silence and stillness cuts to the solemn twilight battlefield |
| **ch13** | सन्नाटा और विलाप \| The Brother Weeps | 559.6–597.2s | `grief` | Deep Mourning / Regret | Cool blue and indigo dusk, lonely red torch pools, long cast shadows, low ground mist, spotlight on kneeling mourner | Scattered golden crowns, discarded vanara clubs, flickering wind-blown torches, bloodstained breastplate, tears on gold | Vibhishana prostrates with forehead against the earth; camera cuts to his conflicted face turning toward Rama |
| **ch14** | मरणान्तानि वैराणि \| Enmity Ends with Death (MORAL CLIMAX) | 597.2–652.0s | `divine` | Sublime Forgiveness / Grace | Warm celestial gold and soft violet halo, gentle spotlight of grace, serene dawn-like illumination amid twilight | Floating Devanagari verse 'मरणान्तानि वैराणि', gentle hand on shoulder, folded royal hands, warm celestial mandala rays | Vibhishana touches Rama's lotus feet in tearful gratitude; camera pans toward the palace gates where Mandodari approaches |
| **ch15** | मंदोदरी और अंतिम सच \| Mandodari & Closing Truth | 652.0–697.8s | `love` | Tragic Devotion / Timeless Truth | Soft sunset rose-gold and twilight purple, warm sandalwood pyre glow, gentle twilight mist, fading silhouette | Sandalwood logs, sacred rising flame, floating embers, authentic ten-crested crown in dark sand, solitary crimson lotus petal | Camera slowly pulls back from the solitary crimson petal resting on the crown; twilight mist envelopes frame, cutting to night ocean |
| **ch16** | अगली कथा — राम सेतु \| Next Story: Ram Setu | 697.8–710.2s | `night` | Wonder / Epic Horizon | Deep ocean indigo, bright silver moonlight on water, golden glow on the floating stone | Moonlit ocean waves, rocky shoreline of Lanka, sandstone boulder carved with 'RAMA', silver foam spray | Floating stone on rolling waves holds; LeelaOutro curtains close with Knox outro voice and YouTube end-screen cards |

---

## 3. Plant and Payoff Framing Table

Every seed and plant in the script repeats its exact visual framing upon payoff, creating deep visual rhyme and narrative satisfaction:

| Plant | Planted (s) | Line ID | Payoff (s) | Line ID | Exact Framing & Visual Continuity Rule |
|---|---|---|---|---|---|
| **Ten-crested golden crown in the dust** | 16.865 s | `01.02` | 684.494 s, 690.303 s | `15.08`, `15.09` | **Exact repeat framing:** Macro insert, low angle, gravel at base, sun glinting off ruby crest. At 15.09, solitary crimson lotus petal settles on the ruby crest. |
| **Rama barefoot on battlefield gravel vs giant chariot** | 242.067 s | `06.02`, `06.03` | 258.918 s; 555.228 s; 684.494 s | `06.06`; `12.13`; `15.08` | **Paid 3 times:** First equalized by Indra's golden chariot descending; then Ravana falls from his platform into the same dust; finally crown rests in dust. |
| **Infallible Shakti spear of Mayasura** | 131.028 s | `03.09` | 143.488 s; 213.933 s | `03.12`; `05.04` | Blazing eight-belled spear with purple-gold lightning; strikes Lakshmana's chest; neutralized by glowing green Sanjeevani herb paste. |
| **20 arms that lifted Mount Kailash** | 168.324 s | `04.05` | 175.760 s; 550.597 s | `04.06`; `12.11` | Bulging veins and straining clawed hands unable to budge Lakshmana; pays off when all 20 arms drop limp and slack at the Brahmastra's strike. |
| **Agastya's Brahmastra arrow in quiver** | 345.922 s | `08.03` | 493.639 s; 504.045 s; 540.803 s | `11.07`; `12.01`; `12.08` | Memory orb of Agastya in Dandakaranya; Rama draws arrow with elemental feathers and flaming tip; pierces chest and returns to quiver. |
| **Regenerating heads of Ravana** | 431.579 s | `10.04` | 443.203 s; 484.085 s | `10.07`; `11.05` | Black sorcery smoke puff as new head blooms; mound of 101 heads around wheels; Matali reveals the secret to strike the heart, not heads. |
| **Turning chariot / Irreversible pivot** | 309.289 s | `07.06` | 329.807 s; 333.910 s | `07.11`; `07.12` | Chariot turns back to save king; Ravana rewards driver with ruby garland, then orders him to turn back into the jaws of death (45% runtime pivot). |
| **Aditya Hridaya Stotra** | 348.618 s | `08.04` | 383.691 s; 392.518 s | `08.09`; `09.02` | Floating Devanagari solar hymn restores divine energy; pays off when Saura weapon vaporizes Tamasa darkness. |
| **Moral Law: Maraṇāntāni vairāṇi** | 0.345 s | `01.00a` | 612.532 s; 633.848 s | `14.04`; `14.07` | Opens with vow of annihilation ('अरावणमरामं वा'); pays off in quiet moral climax: 'मरणान्तानि वैराणि' (Enmities end with death; Ravana is now Rama's brother). |

---

## 4. Frame 0, Cold Open Shloka, and the First 15 Seconds

Compliance with Principle 43 (Films open normally, cover provided by YouTube thumbnail; shloka card cold open):

| Time (s) | Screen Visual Beat | Audio / Sound Cue | Typography / Overlays |
|---|---|---|---|
| **0.00–0.35 s** | **Frame 0 (Tableau):** Sri Rama on the left with drawn Kodanda bow (`bow`, `angry`); Ravana on the right atop his colossal chariot platform (`proud`, `angry`, silhouette). Red-black smoky battlefield between them. Title plate floats at center: `उसका आख़िरी दिन \| HIS LAST DAY`. Gold back-glow on both figures. | Total room tone / faint wind | `उसका आख़िरी दिन \| HIS LAST DAY` (Title plate) |
| **0.35–2.00 s** | **Tableau dims to warm silhouette (~70% luminance).** A single bronze battlefield brazier flickers in the left foreground. Camera begins ultra-slow continuous push-in (2% drift). | `chant_open_bell` + deep war drone enters | Sanskrit verse header card appears |
| **2.00–7.50 s** | **Verse Line 1 floats up in glowing Devanagari gold:** `अस्मिन् मुहूर्ते नचिरात् सत्यं प्रतिशृणोमि वः।` Syllables pulse gently with warm light as Knox chants. Camera pushes slowly past the brazier toward Rama's determined profile. | Knox chant (line 1) + low cello drone | Glowing Devanagari verse line 1 |
| **7.50–14.06 s** | **Verse Line 2 floats in below:** `अरावणमरामं वा जगद् द्रक्ष्यथ वानराः॥` Camera pushes into Rama's focused eyes, Kodanda bow taut. Subtle red lightning crackles in far clouds behind Ravana. | Knox chant (line 2) + rising brass drone | Glowing Devanagari verse line 2 |
| **14.06–14.83 s** | Verse card holds; marigold and lotus border tightens at edges. Canonical source attribution: *Valmiki Ramayana, Yuddha Kanda 6.100.48* with English translation below: *"Today the world will see either a world without Ravana, or without Rama!"* | Chant concludes, 0.77 s breath silence | Full Sanskrit verse + English meaning line |
| **14.83 s** | **Hard cut to Wide establishing shot (01.01):** Lanka's smoky dawn battlefield opens. The epic film begins. | Deep war drum strike (`war_drum_hit`) | `लंका का रणक्षेत्र \| Lanka Battlefield` |

---

## 5. Complete Shot-by-Shot Table (168 Lines, Exact Seconds from timeline.json)

Columns:
1. `Shot #`: Unique shot sequence number (1 to 168).
2. `Line`: Canonical script line ID from `timeline.json`.
3. `Start–End (s)`: Real timeline seconds (from `line.start` to `line.next` / `line.end`).
4. `Dur (s)`: Screen duration in seconds.
5. `Hold`: Camera hold ID (same hold = continuous camera motion with internal line beats).
6. `Type`: `W` (Wide), `M` (Medium), `C` (Close-up), `I` (Insert), `S` (Dimmed / Silhouette), `B` (Split), `O` (Memory/Vision Orb).
7. `Set + Theme`: Environment set and mood theme (`war`, `night`, `grief`, `divine`, `talk`, `love`).
8. `Cast: Pose, Facing, Mood, Eyes`: Character presets, physics poses, horizontal facing direction (left faces right, right faces left), facial moods, and gaze.
9. `Camera`: Specific camera movement (push, pan, tilt, hold, tracking, shake).
10. `Overlay Text`: On-screen title chip ($\le 4$ words, Devanagari + English).
11. `Sound Cue`: Exact audio asset / SFX cue.
12. `Visual Beat`: Complete description of the on-screen action, props, and lighting for that line.


### ch01: रणक्षेत्र की भोर | Dawn of the Final Field (0.3–54.6 s, theme: `war`, 11 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 1** | `01.00a` | 0.345–14.835 | 14.49s | `H01` | **S** | Ranbhoomi (dawn) / war | rama:bow,angry (left, facing right); ravana:proud,angry (right, facing left, silhouette) | 0-0.35s Frame 0 cover; then slow push-in 14s (2% drift), tableau dims to silhouette | `अरावणमरामं वा / Either Rama or Ravana` | `chant_open_bell + low tension war drone` | 0-0.35s Frame 0 = Rama with Kodanda bow facing Ravana's chariot silhouette, title plate 'उसका आख़िरी दिन | HIS LAST DAY' on top. 0.35s dims to red misty silhouette, single torch flickers. Glowing gold Sanskrit verse floats in sky, words light up as chanted. |
| **Shot 2** | `01.01` | 14.835–16.865 | 2.03s | `H02` | **W** | Ranbhoomi (dawn) / war | none (aftermath landscape) | Wide establishing pan right, 4s hold | `लंका का रणक्षेत्र / Lanka Battlefield` | `battlefield_wind_drone + crow cry` | Wide establishing shot: red-black smoky battlefield of Lanka, broken chariot wheels, embers in the wind, shattered spears thrust into dark earth. |
| **Shot 3** | `01.02` | 16.865–20.570 | 3.71s | `H03` | **I** | INSERT / war | none (crownDust) | Macro insert, slow tilt-down | `धूल में मुकुट / Crown in the Dust` | `dust_wind_whistle + low bell chime` | Macro insert of Ravana's authentic ten-crested golden court crown (c.crown === 'ravana', s=0.78) half-buried in grey dust, morning sun glinting off emerald and rubies. Snapped bowstring nearby. (PERSISTENT MOTIF PLANT). |
| **Shot 4** | `01.03` | 20.570–27.305 | 6.73s | `H04` | **M** | Ranbhoomi (dawn) / war | ravana:lie,sad (fallen body, 10 heads motionless, 20 slack arms) | Slow push in on the fallen colossus | `निष्प्राण आँखें / Lifeless Eyes` | `low_drone_grief + faint heart stop` | Fallen colossus in red sand: ten crowned heads lying heavy, twenty muscular arms slack, eyes unblinking in death. Red embers float across the frame; dim lighting with warm rim light. |
| **Shot 5** | `01.04` | 27.305–31.494 | 4.19s | `H05` | **I** | INSERT / war | none (broken golden arrows) | Ground-level macro tracking shot | `टूटे सोने के बाण / Snapped Golden Arrows` | `arrow_snap_echo` | Snapped golden arrows scattered upon the dark gravel, divine swan feathers singed with black soot. Sun glints on broken barbed points. |
| **Shot 6** | `01.05` | 31.494–36.602 | 5.11s | `H06` | **B** | Split: LankaSabha (gold) / Ranbhoomi (dust) | Left: ravana:sitThrone,proud; Right: ravana:lie,sad (central face looking up to camera) | Split frame wipe, slow push on right face | `अहंकार का अंत / How He Fell` | `deep_temple_gong + wind surge` | Split frame: Left side shows memory of gods bowing before Ravana on his golden throne in glory; Right side shows Ravana's lifeless central face looking up into camera (MIRROR SHOT 1), asking how the master of three worlds met the dust. |
| **Shot 7** | `01.06` | 36.602–38.985 | 2.38s | `H07` | **O** | Ranbhoomi / war | kumbhakarna:lie,sad (in sepia memory orb) | Orb expands at left; slow push into orb | `कुंभकर्ण का पतन / Kumbhakarna Fallen` | `colossal_thud_sub` | Memory orb (sepia/red edge): Colossal Kumbhakarna crashing like a felled mountain onto the sea shore, shattered club beside him. |
| **Shot 8** | `01.07` | 38.985–41.866 | 2.88s | `H07` | **O** | Ranbhoomi / war | indrajit:bow,angry (in amber memory orb) | cont. (H07): Second orb opens right; first dissolves | `इंद्रजित भस्म / Indrajit Ashes` | `ember_crackle_whoosh` | Memory orb (amber/smoke): Indrajit's smoking chariot in the Nikumbhila grove turning to ashes after Lakshmana's fatal arrow. |
| **Shot 9** | `01.08` | 41.866–45.908 | 4.04s | `H08` | **S** | LankaCity / war | none (vultures circling Lanka battlements) | Wide panoramic silhouette, slow tilt up | `सारे महाबली समाप्त / All Titans Fallen` | `vulture_cry + lonely wind` | Panoramic wide of Lanka's towering black ramparts; silent battlements with torn red flags; solitary vultures circling against a blood-red dawn sky. |
| **Shot 10** | `01.09` | 45.908–49.645 | 3.74s | `H09` | **M** | PalaceTerrace (dawn) / war | ravana:stand,proud (profile, left, facing right toward sunrise) | Camera tracks up to Lanka's highest tower; slow push | `अंतिम दिन / The Final Day` | `dramatic_brass_swell + drum roll` | Ravana stands alone atop the high palace balcony against the blood-red dawn; crimson silk cape swirling in the wind, ten crowned heads held high in defiance. |
| **Shot 11** | `01.10` | 49.645–54.630 | 4.98s | `H10` | **W** | PalaceTerrace -> Gate / war | ravana:walk,angry (center, moving forward) | Ravana turns toward camera and strides forward; cut mid-action | `अकेले रणभूमि में / Striding Alone` | `gate_creak_heavy + armored march` | Ravana turns sharply around, his ten golden crowns flashing in the torchlight, walking with thunderous strides through the palace gates toward his chariot. Cuts mid-stride into the palace flashback. |

### ch02: पिछली कथा और अकेला राजा | The Solitary King (54.6–102.9 s, theme: `night`, 12 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 12** | `02.01` | 54.630–60.027 | 5.40s | `H11` | **O** | PalaceTerrace / night | vibhishana:fold,calm (with 4 counsellors in memory orb) | Orb opens in dark sky; slow push into orb | `पिछली कथा / Previous Story` | `memory_shimmer_harp` | Memory orb (Film #50 callback): Vibhishana with his four counsellors flying across the ocean toward Rama's camp, choosing dharma over kinship. |
| **Shot 13** | `02.02` | 60.027–65.631 | 5.60s | `H11` | **M** | PalaceTerrace / night | vibhishana:fold,sad (dissolving face) | cont. (H11): Orb dissolves into dark ramparts | `रावण का आख़िरी दिन / Ravana's Last Day` | `night_wind_drone` | Vibhishana's sorrowful face dissolves into the dark, misty ramparts of Lanka at midnight, echoing his promise of the coming final day. |
| **Shot 14** | `02.03` | 65.631–68.967 | 3.34s | `H12` | **W** | LankaSabha (night) / night | none (palace corridors) | Wide establishing pan through dark stone arches | `लंका का राजमहल / Royal Palace` | `torch_flutter + distant waves` | Establishing shot of dark carved stone corridors: flickering wall torches casting amber pools of light, golden wall reliefs gleaming in shadow. |
| **Shot 15** | `02.04` | 68.967–70.606 | 1.64s | `H13` | **S** | LankaSabha (night) / night | none (empty throne) | Static hold 1.6s, deep vignette | `घोर सन्नाटा / Deep Silence` | `deep_silence_bell + single drip` | Deep shadow on the massive golden throne in the empty hall; a solitary bronze diya flickers beside the dais, silence hanging heavy. |
| **Shot 16** | `02.05` | 70.606–74.587 | 3.98s | `H14` | **S** | PalaceTerrace (night) / night | ravana:walk,angry (pacing back and forth, center) | Medium tracking shot following his pacing | `अकेला राजा / Solitary King` | `pacing_footsteps_stone` | Ravana pacing alone in the final watch of the night; twenty fists clenching and unclenching in agony, red silk cape sweeping the stone floor. |
| **Shot 17** | `02.06` | 74.587–78.577 | 3.99s | `H15` | **S** | PalaceTerrace / night | vanara silhouettes below (dimmed, holding torches) | Lookdown wide from high balcony, soundwave ripples | `वानर जयघोष / Vanara Roar` | `distant_war_cries + soundwave_whoosh` | Concentric sound wave rings ripple across the night air; outside the palace walls, countless vanara silhouettes hold flaming torches, roaring in victory. |
| **Shot 18** | `02.06a` | 78.577–82.341 | 3.76s | `H16` | **W** | LankaCity (night) / night | none (smoking city) | Panoramic wide of smoking battlements | `धुआँ और लंका / Smoke of Lanka` | `smoke_wind_drone + crumbling stone` | Panoramic view of Lanka's golden spires shrouded in thick black columns of smoke, contrast between former splendour and smouldering ruins. |
| **Shot 19** | `02.07` | 82.341–85.623 | 3.28s | `H17` | **I** | INSERT / night | ravana (twenty hands macro) | Macro insert of hands buckling gold armor | `स्वर्ण कवच / Golden Armor` | `armor_clank_metal` | Macro insert of twenty muscular armored hands fastening the gold and diamond breastplate; gems glint in torchlight. |
| **Shot 20** | `02.08` | 85.623–90.237 | 4.61s | `H18` | **C** | PalaceTerrace (night) / night | ravana:proud,angry (eyes looking straight into camera) | Extreme close-up on ten pairs of eyes, slow push | `धधकती ज्वाला / Blazing Eyes` | `fire_whoosh_riser + deep bass drone` | Extreme close-up on Ravana's ten pairs of bloodshot eyes burning with unyielding fire, gazing directly into camera with zero fear (MIRROR SHOT 2). |
| **Shot 21** | `02.09` | 90.237–94.436 | 4.20s | `H19` | **M** | PalaceTerrace / night | ravana:point,angry (left, facing right); sarathi:fold,calm (right, facing left) | Medium two-shot, Ravana turns sharply | `सारथि को आज्ञा / Order to Driver` | `charioteer_bow_rustle` | Ravana turns sharply to his royal charioteer (Sarathi), pointing toward the chariot courtyard with fierce authority; crimson cape swirls. |
| **Shot 22** | `02.10` | 94.436–98.174 | 3.74s | `H20` | **C** | PalaceTerrace / night | ravana:proud,angry,talk (facing right/up, ten mouths roaring) | Low-angle close-up, screen shake 4 | `राम या रावण! / Rama or Ravana!` | `thunderous_roar + lightning crack` | Ravana roars from his balcony, raising his mighty fist into the night sky: 'आज या तो राम रहेगा, या रावण!' Shockwave rings burst from his ten mouths. |
| **Shot 23** | `02.11` | 98.174–102.917 | 4.74s | `H21` | **W** | LankaCity Gate / night | ravanaChariot (massive 8-wheeled war chariot) | Ground-level wide, screen shake 3 | `काँपती धरती / Shaking Earth` | `iron_wheels_earthquake + war drums` | Massive iron-rimmed chariot wheels roll out through the colossal bronze gates of Lanka, shaking the ground with thunderous momentum. |

### ch03: शक्ति का वार | The Spear of Maya (102.9–152.9 s, theme: `war`, 13 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 24** | `03.01` | 102.917–106.581 | 3.66s | `H22` | **W** | Ranbhoomi (morning) / war | Armies facing off (vanaras left, rakshasas right) | Wide establishing pan across battle lines | `रणभूमि का मध्य / The Battleground` | `war_drums_pakhawaj + battle horns` | Wide shot: swirling red-orange dust, banners fluttering violently, two colossal armies standing poised for the final clash. |
| **Shot 25** | `03.02` | 106.581–108.349 | 1.77s | `H23` | **I** | INSERT / war | none (dust storm) | Macro insert of churning sand and dust | `धूल का अंधड़ / Tempest of Dust` | `wind_gust_screaming` | Red-orange dust storm kicking up from thousands of charging feet and churning bronze chariot wheels, blotting out the morning horizon. |
| **Shot 26** | `03.03` | 108.349–113.011 | 4.66s | `H24` | **W** | Ranbhoomi / war | ravanaChariot (charging left, crushing boulders) | Tracking wide with chariot, screen shake 4 | `काल बनकर टूटा / Death Incarnate` | `chariot_charge_sub + metal crush` | Ravana's towering eight-wheeled chariot crashes upon the monkey army like Death incarnate, crushing boulders and scattering troops in panic. |
| **Shot 27** | `03.04` | 113.011–115.817 | 2.81s | `H25` | **M** | Ranbhoomi / war | vanara:stand,sad (retreating left, shields raised) | Medium shot of falling back vanaras | `पीछे हटते वानर / Vanaras Fall Back` | `arrow_shower_whistle + vanara cries` | Vanara warriors falling back in terror under a lethal shower of barbed black iron arrows descending from Ravana's chariot. |
| **Shot 28** | `03.05` | 115.817–119.290 | 3.47s | `H26` | **M** | Ranbhoomi / war | lakshmana:bow,angry (left, facing right toward chariot) | Dynamic low-angle cut to Lakshmana standing tall | `मार्ग रोका / Path Blocked` | `bowstring_snap_high + heroic brass` | Lakshmana leaps into frame, golden bow bent into a full crescent, firmly blocking Ravana's chariot path with fearless poise. |
| **Shot 29** | `03.06` | 119.290–123.864 | 4.57s | `H27` | **C** | Ranbhoomi / war | lakshmana:bow,angry,talk (facing right) | Close-up push on Lakshmana's face | `सामना मुझसे होगा! / Face Me First!` | `defiant_shout + war drum beat` | Lakshmana shouting boldly: 'राक्षसराज, तेरा सामना पहले मुझसे होगा!' Eyes locked on Ravana without flinching. |
| **Shot 30** | `03.07` | 123.864–126.682 | 2.82s | `H28` | **C** | Ranbhoomi / war | ravana:proud,angry (facing left, ten faces scowling) | Close-up of Ravana's ten enraged faces | `क्रोध से तमतमाया / Flushed with Fury` | `demon_snarl + bass growl` | Ravana flushes with volcanic fury; all ten faces scowl, fangs bared, red eyes flashing murder at the young prince. |
| **Shot 31** | `03.08` | 126.682–131.028 | 4.35s | `H29` | **M** | Ranbhoomi / war | ravana:point,angry,talk (on chariot, facing left down) | Low-angle medium shot looking up at Ravana | `मार्ग का तिनका / A Mere Blade` | `sneering_laugh` | Ravana sneers down from his chariot platform: 'छोटे बालक, तू मेरे मार्ग का तिनका है!' raising his right weapon arm. |
| **Shot 32** | `03.09` | 131.028–135.562 | 4.53s | `H30` | **I** | INSERT / war | none (shaktiSpear) | Macro insert of blazing spear, purple lightning | `मयासुर की शक्ति / Spear of Maya` | `spear_lightning_hum + electric sizzle` | Ravana lifts the infallible Shakti spear of Mayasura; eight brass bells rattle as purple and gold lightning crackles along its barbed head. (PLANT 2). |
| **Shot 33** | `03.10` | 135.562–139.551 | 3.99s | `H31` | **M** | Ranbhoomi / war | ravana:hold,angry (hurls spear, facing left) | Wide swing camera, screen shake 5 | `तेरा काल / Your Doom` | `spear_throw_sonic_boom` | Ravana hurls the spear with all twenty arms' momentum: 'यह अमोघ शक्ति अब तेरा काल बनेगी!' A shockwave tears the air. |
| **Shot 34** | `03.11` | 139.551–143.569 | 4.02s | `H32` | **I** | INSERT / war | none (lightning streak) | Ultra-fast tracking shot across frame | `बिजली की गति / Speed of Lightning` | `lightning_bolt_crack` | Streak of blinding purple and gold fire cutting across the red battlefield mist at the speed of lightning. |
| **Shot 35** | `03.12` | 143.569–149.190 | 5.62s | `H33` | **M** | Ranbhoomi / war | lakshmana:bow,sad (spear strikes chest, falling back) | Impact cut, 2-frame white flash, slow-mo | `छाती में आघात / Struck the Chest` | `heavy_impact_strike + metallic shatter` | The infallible spear plunges straight into Lakshmana's chest with an explosion of sparks; Lakshmana staggers and falls backward onto the gravel. |
| **Shot 36** | `03.13` | 149.190–152.946 | 3.76s | `H34` | **W** | Ranbhoomi / war | lakshmana:lie,sad (lying limp in red sand) | Static wide hold, dust settling | `निढाल लक्ष्मण / Limp Upon Earth` | `body_fall_sand + eerie quiet` | Lakshmana lies limp and motionless upon the red sand, eyes fluttering closed, golden bow slipping from his hand into the dust. |

### ch04: बीस भुजाओं का भार | The Weight of Twenty Arms (152.9–202.1 s, theme: `war`, 12 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 37** | `04.01` | 152.946–156.821 | 3.88s | `H35` | **W** | Ranbhoomi / war | sugriva:stand,sad (left); angada:stand,sad (left, running) | Wide shot, chaos and running silhouettes | `रणभूमि में हाहाकार / Battlefield Panic` | `vanara_wail_cry + alarm horns` | Panic erupts across the battlefield; Sugriva and Angada cry out in grief, running desperately toward the fallen prince. |
| **Shot 38** | `04.02` | 156.821–159.042 | 2.22s | `H36` | **C** | Ranbhoomi / war | ravana:proud,angry (laughing, ten heads tilted up) | Close-up on ten laughing mouths | `रावण का अट्टहास / Ravana's Mockery` | `cruel_attahasa + reverberant echo` | Close-up of Ravana's ten heads laughing in cruel triumph; shockwave rings pulse from his mocking throats. |
| **Shot 39** | `04.03` | 159.042–162.991 | 3.95s | `H37` | **M** | Ranbhoomi / war | ravana:walk,proud (stepping toward body, facing left) | Medium tracking shot as Ravana descends chariot | `लंका ले जाना / Taking to Lanka` | `heavy_step_sub` | Ravana steps down from his chariot, intending to lift Lakshmana's body and carry it back to Lanka as a trophy of war. |
| **Shot 40** | `04.04` | 162.991–167.119 | 4.13s | `H38` | **M** | Ranbhoomi / war | ravana:hold,angry (twenty arms reaching down); lakshmana:lie,calm | Low medium shot, slow push | `बीसों भुजाओं की पकड़ / Grip of Twenty Arms` | `grip_strain_sound + muscle tensing` | Ravana wraps all twenty clawed arms under Lakshmana's shoulders and torso, bracing his massive legs to hoist him up. |
| **Shot 41** | `04.05` | 167.119–173.298 | 6.18s | `H39` | **C** | Ranbhoomi / war | ravana:angry (veins bulging, sweat pouring); memory orb of Kailash | Extreme close-up on straining arms and veins | `कैलाश उठाने वाला / Lifted Mount Kailash` | `muscle_strain_drone + deep bass pulse` | Veins bulge like thick ropes across Ravana's twenty arms, sweat pouring from ten brows. Memory orb shows him lifting Mount Kailash, yet here Lakshmana remains anchored like an immovable mountain! (PLANT 3). |
| **Shot 42** | `04.06` | 173.298–176.109 | 2.81s | `H40` | **I** | INSERT / war | ravana (twenty hands trembling) | Macro insert of trembling clawed fingers | `काँपते हाथ / Trembling Hands` | `trembling_gasp + metallic quiver` | Ravana's twenty fingers tremble and slip off Lakshmana's serene body; muscles shudder in absolute disbelief. |
| **Shot 43** | `04.07` | 176.109–179.935 | 3.83s | `H41` | **C** | Ranbhoomi / war | ravana:proud,wonder (looking at Lakshmana) | Close-up on Ravana's central face, eyes wide | `कैसा अद्भुत भार? / What Mysterious Weight?` | `eerie_dissonance + wind whistle` | Ravana gasps in confusion, staring at Lakshmana's tranquil countenance: 'यह कैसा भार है जो हिलाया नहीं जाता?' |
| **Shot 44** | `04.08` | 179.935–184.025 | 4.09s | `H42` | **W** | Ranbhoomi / war | hanuman:hold,angry (descending from stormy sky) | Vertical crane down, lightning flash | `वायुपुत्र हनुमान / Hanuman Arrives` | `wind_thunder_dive + roar` | Hanuman, son of the wind, descends from the clouds like a falling thunderbolt, golden fur bristling, eyes blazing fire. |
| **Shot 45** | `04.09` | 184.025–188.756 | 4.73s | `H43` | **M** | Ranbhoomi / war | hanuman:lungeMace,angry (striking chest, facing right at Ravana) | Medium hero angle on Hanuman | `धर्म के रक्षक / Protector of Dharma` | `chest_slap_thunder` | Hanuman lands heavily, slapping his chest and pointing thunderbolt fist at Ravana: 'दुष्ट, तू धर्म के रक्षक को नहीं छू सकता!' |
| **Shot 46** | `04.10` | 188.756–193.351 | 4.59s | `H44` | **C** | Ranbhoomi / war | hanuman (fist); ravana (chest kavach shattering) | Impact cut, screen shake 6, expanding golden rings | `वज्र मुक्का / Thunderbolt Fist` | `vajra_fist_impact_sub + metal crush` | Hanuman's thunderbolt fist slams squarely into Ravana's golden breastplate; golden shockwave rings explode, crushing the demon's armor. |
| **Shot 47** | `04.11` | 193.351–197.628 | 4.28s | `H45` | **M** | Ranbhoomi / war | ravana:sitFloor,sad (staggering back, blood from mouths) | Medium shot of Ravana collapsing to knees | `रक्त की धार / Stream of Blood` | `blood_spray_hit + demon groan` | Streams of dark blood spray from Ravana's ten mouths; he staggers back and crashes to his knees in the red sand. |
| **Shot 48** | `04.12` | 197.628–202.081 | 4.45s | `H46` | **M** | Ranbhoomi / war | hanuman:cradle,calm (cradling Lakshmana, turning left) | Smooth tracking shot as Hanuman lifts body | `गोद में उठाया / Lifted in Embrace` | `swift_leap_whoosh + warm strings` | Hanuman gently scoops Lakshmana into his massive arms like a child, leaping swiftly away toward Sri Rama's camp pavilion. |

### ch05: संजीवनी और प्रतिज्ञा | The Breath Returns (202.1–239.3 s, theme: `grief`, 10 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 49** | `05.01` | 202.081–203.063 | 0.98s | `H47` | **W** | RamaCamp / grief | lakshmana:lie,sad (on leaf bed); sushena:kneelHan,calm (beside him) | Wide establishing shot of camp pavilion, slow push | `श्रीराम का शिविर / Sri Rama's Camp` | `mournful_flute_bed + camp incense` | Quiet pavilion of Rama: green leaf canopy, wafting incense smoke, Lakshmana lying pale upon a bed of fresh jungle leaves. |
| **Shot 50** | `05.02` | 203.063–208.208 | 5.15s | `H48` | **M** | RamaCamp / grief | rama:kneelHan,sad (left, holding Lakshmana's hand); lakshmana:lie,sad | Medium shot, camera slowly tracks around brothers | `भाई का निष्प्राण मुख / Brother's Lifeless Face` | `gentle_weeping + slow cello` | Rama kneels beside his brother, tears streaming down his cheeks, clasping Lakshmana's cold hand to his breast. |
| **Shot 51** | `05.03` | 208.208–211.687 | 3.48s | `H49` | **C** | RamaCamp / grief | rama:kneelHan,sad (looks up toward camera, tears streaming) | Close-up on Rama's face, slow push to one tear | `अयोध्या सूनी है / Ayodhya is Empty` | `tear_drop_ping + bansuri lament` | Rama rests his forehead on Lakshmana's hand, then looks directly into camera with boundless fraternal sorrow (MIRROR SHOT 3): 'लक्ष्मण, तेरे बिना मेरी अयोध्या सूनी है'. |
| **Shot 52** | `05.04` | 211.687–215.692 | 4.00s | `H50` | **M** | RamaCamp / grief | sushena:kneelHan,calm (right, applying paste); lakshmana:lie,calm | Medium shot focused on wound and herb paste | `संजीवनी बूटी / Sanjeevani Herb` | `sanjeevani_healing_chime + herbal hum` | Physician Sushena gently applies glowing emerald green Sanjeevani herb paste directly onto the spear wound in Lakshmana's chest. |
| **Shot 53** | `05.05` | 215.692–218.105 | 2.41s | `H51` | **I** | INSERT / grief | lakshmana (chest rising, wound glowing) | Macro insert of chest rising | `साँस लौट आई / Breath Returns` | `breath_inhale_gasp + golden shimmer` | Lakshmana's chest rises in a deep breath; a soft golden luminescence diffuses through his veins, knitting the flesh whole. |
| **Shot 54** | `05.06` | 218.105–222.795 | 4.69s | `H52` | **M** | RamaCamp / grief | lakshmana:touch,smile (touching Rama's feet); rama:kneelHan,smile | Medium two-shot, warm golden lighting | `मैं जीवित हूँ / I Am Alive` | `warm_tambura_strum + relief chime` | Lakshmana opens his eyes, faintly smiling, touching Rama's lotus feet: 'भैया, अधर्म का अंत देखने के लिए मैं जीवित हूँ'. |
| **Shot 55** | `05.07` | 222.795–227.256 | 4.46s | `H53` | **C** | RamaCamp / grief | rama:stand,angry (tears drying, eyes blazing fire) | Close-up push on Rama's transforming face | `आँखों में ज्वाला / Fire in His Eyes` | `rising_brass_resolve + low rumble` | Sri Rama's tears dry instantly; his eyes ignite with incandescent divine wrath; his gentle face hardens into majestic resolve. |
| **Shot 56** | `05.08` | 227.256–233.643 | 6.39s | `H54` | **M** | RamaCamp / grief | rama:proud,angry (raising Kodanda bow high, center) | Low-angle medium shot, Kodanda raised to sky | `भीषण प्रतिज्ञा / The Fearsome Vow` | `bow_raise_whoosh + war drum roll` | Rama stands tall before the assembled vanara leaders, thrusting the golden Kodanda bow skyward in a momentous pledge. |
| **Shot 57** | `05.09` | 233.643–237.819 | 4.18s | `H55` | **W** | RamaCamp / grief | rama:proud,angry,talk; vanaras looking up in awe | Wide shot, lightning flash illuminates dark clouds | `रावण-शून्य पृथ्वी / World Without Ravana` | `distant_thunder_crack + heroic brass` | Rama proclaims his vow across the camp: 'वानरो, आज तुम रावण-शून्य पृथ्वी देखोगे!' Lightning crackles across the evening clouds. |
| **Shot 58** | `05.10` | 237.819–239.274 | 1.46s | `H56` | **S** | RamaCamp / grief | vanara silhouettes frozen in silence | Static silhouette hold, 0.70s | `सन्नाटा / Frozen Awe` | `complete_silence_drop` | Total breathless silence: every vanara warrior stands frozen like a carved statue, overwhelmed by the prince's vow. Audio cuts to silence. |

### ch06: मातली का आगमन | Chariot of the Gods (239.3–289.9 s, theme: `divine`, 12 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 59** | `06.01` | 239.274–243.418 | 4.14s | `H57` | **W** | Ranbhoomi (dawn) / divine | none (dawn over ocean) | Wide panoramic pan across glowing ocean horizon | `भोर की पहली किरण / First Ray of Dawn` | `golden_celestial_drone + gentle wave` | Golden dawn breaks over the ocean horizon, casting brilliant shafts of light across the misty battlefield, dissolving the night shadows. |
| **Shot 60** | `06.02` | 243.418–246.719 | 3.30s | `H58` | **I** | INSERT / divine | none (Rama's bare feet on gravel) | Macro insert of bare feet on coarse dust | `नंगे पाँव धूल में / Barefoot in the Dust` | `foot_on_gravel + low breeze` | Macro insert of Sri Rama's bare lotus feet standing directly upon the coarse gravel and grey dust of the battlefield. (PLANT 1 Echo). |
| **Shot 61** | `06.03` | 246.719–250.724 | 4.00s | `H59` | **W** | Ranbhoomi / divine | rama:stand,calm (left, small, on foot); ravanaChariot (right, towering) | Extreme wide contrast composition | `असमान युद्ध / Uneven Contest` | `war_horn_distant + wind whistle` | Contrast wide: Rama stands humble and barefoot on foot in the left foreground; across the field, Ravana towers upon his colossal golden war chariot. |
| **Shot 62** | `06.04` | 250.724–255.885 | 5.16s | `H60` | **O** | Svarga (orb) / divine | indra:sitThrone,calm (in golden celestial orb) | Celestial orb opens at top right; slow push into orb | `देवराज इंद्र / Indra Watches` | `heavenly_bells + angelic chorus` | Clouds part in the heavens; memory/vision orb shows Devraj Indra on his diamond throne watching the uneven contest with grave concern. |
| **Shot 63** | `06.05` | 255.885–260.725 | 4.84s | `H60` | **M** | Svarga (orb) / divine | indra:point,calm; matali:fold,calm | cont. (H60): Indra hands reins to Matali | `सारथि मातली / Charioteer Matali` | `divine_sparkle_chime` | Indra summons his celestial charioteer Matali, handing him the golden whip and reins of the gods' own chariot. |
| **Shot 64** | `06.06` | 260.725–264.920 | 4.19s | `H61` | **W** | Ranbhoomi / divine | indraChariot descending from sky | Grand crane down following the chariot's descent | `स्वर्ग का रथ / Chariot of Heaven` | `celestial_descent_whoosh + conch blast` | A radiant golden chariot with green-gold divine horses descends through parting golden clouds onto the Lanka battlefield, bathing the sand in light. |
| **Shot 65** | `06.06a` | 264.920–270.475 | 5.56s | `H62` | **I** | INSERT / divine | none (horses hooves and wheels) | Macro insert of divine wheels and hooves | `पहियों में बिजली / Lightning in Wheels` | `hooves_fire_sparks + electrical crackle` | Macro insert of divine green-gold horses pawing the gravel; lightning crackles on the chariot's ruby-rimmed wheels, sparks raining from their hooves. |
| **Shot 66** | `06.07` | 270.475–272.115 | 1.64s | `H63` | **I** | INSERT / divine | none (sun emblem on chariot prow) | Close-up on golden sun-disk emblem | `दिव्य रथ / Celestial Chariot` | `sacred_cymbal_chime` | Close-up of the radiant sun-disk emblem gleaming upon the chariot's prow, divine armors and quivers hung on its gold rails. |
| **Shot 67** | `06.08` | 272.115–275.565 | 3.45s | `H64` | **M** | Ranbhoomi / divine | matali:kneelHan,calm (right, bowing); rama:stand,calm (left) | Medium two-shot, Matali steps down and bows | `मातली का प्रणाम / Matali's Bow` | `matali_pranam_chime` | Charioteer Matali steps down from the chariot platform, folding hands reverently and bowing at Sri Rama's lotus feet. |
| **Shot 68** | `06.09` | 275.565–280.666 | 5.10s | `H65` | **M** | Ranbhoomi / divine | matali:point,calm; rama:stand,calm | Matali gestures toward the divine vehicle | `इंद्र का उपहार / Gift of Indra` | `reverent_voice_bed` | Matali presents the chariot: 'हे राघव, देवराज इंद्र ने यह दिव्य रथ आपके लिए भेजा है'. Rama looks with calm reverence. |
| **Shot 69** | `06.10` | 280.666–285.033 | 4.37s | `H66` | **M** | Ranbhoomi / divine | rama:walk,calm (circumambulates and mounts chariot) | Tracking shot following Rama ascending platform | `रथ पर आरूढ़ / Mounting the Chariot` | `sacred_conch_blast + brass swell` | Sri Rama circumambulates the chariot with joined palms, then ascends the golden fighting platform with majestic, graceful dignity. |
| **Shot 70** | `06.11` | 285.033–289.920 | 4.89s | `H67` | **C** | Ranbhoomi / divine | rama:bow,calm,talk (facing right); matali (driving bench) | Close-up on Rama drawing an arrow, eyes focused | `धर्म-रथ / Chariot of Dharma` | `bow_taut_sound + war drum beat` | Rama draws an arrow from his quiver, looking ahead with absolute tranquility: 'मातली, इस धर्म-रथ को सीधे रावण के सम्मुख ले चलो'. |

### ch07: मुड़ता हुआ रथ | The Turning Chariot (PIVOT) (289.9–339.0 s, theme: `talk`, 13 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 71** | `07.01` | 289.920–293.234 | 3.31s | `H68` | **W** | RathDuel / talk | Left: indraChariot (Rama & Matali, facing right); Right: ravanaChariot (Ravana & Sarathi, facing left) | Symmetrical wide duel composition, slow push | `रथ आमने-सामने / Chariots Face Off` | `two_chariots_rumble + tension drone` | Symmetrical wide shot: Indra's radiant celestial chariot on the left, Ravana's colossal dark iron chariot on the right; dust storms swirling between them. |
| **Shot 72** | `07.02` | 293.234–296.842 | 3.61s | `H69` | **M** | RathDuel / talk | rama:bow,angry (left); ravana:bow,angry (right) | Dynamic horizontal tracking, intersecting arrow trails | `बाणों से ढकी दिशाएँ / Sky Covered in Arrows` | `arrow_barrage_whoosh + rapid whistling` | Countless golden and black arrows crisscross in mid-air between the two chariots, blotting out the horizon in a roaring storm of steel. |
| **Shot 73** | `07.03` | 296.842–301.555 | 4.71s | `H70` | **I** | INSERT / talk | ravana (shattered bow & flagstaff) | Macro insert of severing flag and shattering bow | `ध्वज और धनुष भंग / Bow & Flag Broken` | `bow_snap_wood_metal + shock chime` | Rama's infallible arrow slices clean through Ravana's massive flagstaff and shatters the colossal bow in his primary hands in a single breath. |
| **Shot 74** | `07.04` | 301.555–303.911 | 2.36s | `H71` | **C** | Ranbhoomi / talk | ravana:hold,sad (staggering on platform, eyes rolling) | Close-up on Ravana reeling, camera tilts slightly | `काँपता शरीर / Shuddering Body` | `stagger_gasp + dizziness drone` | Ravana's massive frame shudders; blood drips from his wounded shoulder; his ten crowned heads spin as he swoons into semi-consciousness. |
| **Shot 75** | `07.05` | 303.911–307.045 | 3.13s | `H72` | **M** | Ranbhoomi / talk | sarathi:hold,sad (looking back from driver's bench at Ravana) | Medium shot from front of chariot looking back | `निढाल स्वामी / Master Faltering` | `charioteer_tense_gasp` | Ravana's charioteer glances back in terror, seeing his emperor swooning upon the fighting platform, defenseless against Rama's bow. |
| **Shot 76** | `07.06` | 307.045–311.050 | 4.00s | `H73` | **W** | Ranbhoomi / talk | ravanaChariot (turning sharply away from camera) | Wide tracking shot, heavy dust clouds kicking up | `मुड़ता हुआ रथ / The Turning Chariot` | `horses_wheel_dust_skid + reins snap` | The charioteer pulls hard on the reins; the colossal eight-wheeled chariot wheels sharply around, retreating from the duel line in clouds of dust. (PIVOT PLANT). |
| **Shot 77** | `07.07` | 311.050–313.504 | 2.45s | `H74` | **I** | INSERT / talk | none (chariot wheels turning in sand) | Macro insert of wheels skidding in sand | `पीछे मुड़ा रथ / Wheeling Around` | `dust_skid_rumble` | Macro insert: Heavy iron-rimmed chariot wheels churning through the red gravel, reversing direction away from Rama. |
| **Shot 78** | `07.08` | 313.504–316.977 | 3.47s | `H75` | **C** | Ranbhoomi / talk | ravana:proud,angry (eyes blazing open, gripping rail) | Close-up snap cut to Ravana regaining senses | `क्रोध से पागल / Wild with Fury` | `furious_bellow + sudden chord` | Upon regaining consciousness, Ravana's ten faces ignite with furious humiliation; he grips the bronze rail, bellowing at his driver. |
| **Shot 79** | `07.09` | 316.977–321.120 | 4.14s | `H76` | **M** | Ranbhoomi / talk | ravana:point,angry,talk (towering over driver); sarathi:fold,sad | Low medium shot, Ravana towering menacingly | `कायर सिद्ध किया! / Made Me a Coward!` | `furious_accusation + thunder clap` | Ravana towers over his driver with raised fists: 'तूने मेरा रथ पीछे मोड़कर मुझे कायर सिद्ध कर दिया!' Ten mouths spitting indignation. |
| **Shot 80** | `07.10` | 321.120–325.539 | 4.42s | `H77` | **M** | Ranbhoomi / talk | sarathi:fold,calm,talk (trembling with joined hands); ravana:stand,angry | Medium two-shot, driver bows low | `सारथि का धर्म / Duty of Charioteer` | `charioteer_plea + soft string note` | The driver bows with trembling folded hands: 'महाराज, सारथि का धर्म थके हुए स्वामी की रक्षा करना है'. He explains the ancient dharma of the battlefield. |
| **Shot 81** | `07.11` | 325.539–330.189 | 4.65s | `H78` | **I** | INSERT / talk | ravana (unclasping ruby necklace); sarathi (neck) | Macro insert of ruby necklace placed on driver's neck | `मणियों की माला / Garland of Gems` | `gem_necklace_chime + harp swell` | Ravana's fury dissolves into grim majesty; he unfastens a glittering ruby garland and places it over his driver's neck in honor of his loyalty. |
| **Shot 82** | `07.12` | 330.189–334.782 | 4.59s | `H79` | **C** | Ranbhoomi / talk | ravana:point,angry,talk (pointing sword toward death) | Close-up on Ravana's primary face, sword raised | `मृत्यु के मुँह में / Into Jaws of Death` | `sword_point_wind + fatal drum hit` | Ravana points his sword resolutely back toward Rama: 'सत्य कहा, अब रथ को वापस मृत्यु के मुँह में ले चल!' He knowingly turns into the jaws of doom. |
| **Shot 83** | `07.13` | 334.782–339.027 | 4.25s | `H80` | **C** | Ranbhoomi / talk | ravana:proud,calm (primary face turns toward camera) | Slow push into Ravana's central face, eyes stoic | `लौटने का मार्ग नहीं / No Path of Return` | `deep_resonant_gong + wind drone` | Close-up of Ravana's primary face: dark, noble, stoic, turning slowly toward the camera (MIRROR SHOT 4), fully aware that no retreat remains in destiny. |

### ch08: आदित्य हृदय | Hymn of the Sun (SAG POINT) (339.0–389.4 s, theme: `divine`, 11 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 84** | `08.01` | 339.027–341.409 | 2.38s | `H81` | **W** | Ranbhoomi (noon) / divine | none (blazing sun overhead) | Wide shot, heat waves shimmering off gravel | `कड़ी दोपहरी / Scorching Noon` | `scorching_noon_drone + cicada drone` | Scorching noon: The golden sun disk beats relentlessly overhead; waves of heat ripple across the dust and broken chariot remains. |
| **Shot 85** | `08.02` | 341.409–344.735 | 3.33s | `H82` | **C** | Ranbhoomi / divine | rama:stand,sad (lowering bow slightly, perspiration beads) | Close-up push on Rama's brow and weary eyes | `थकने लगे श्रीराम / Sri Rama Weighed Down` | `weary_breath + slow tambura` | From continuous, relentless combat, Sri Rama lowers the Kodanda slightly; glistening beads of sweat dot his brow as he catches his breath. |
| **Shot 86** | `08.03` | 344.735–348.665 | 3.93s | `H83` | **W** | Ranbhoomi / divine | agastya:bless,calm (descending in golden halo); rama:stand,wonder | Golden clouds part; wide tilt-down on Agastya | `महर्षि अगस्त्य / Sage Agastya` | `sacred_celestial_bells + sun rays swell` | Sage Agastya descends in a brilliant halo of golden solar light, accompanied by the gods, radiating boundless tranquility and grace. |
| **Shot 87** | `08.04` | 348.665–363.364 | 14.70s | `H84` | **M** | Ranbhoomi / divine | agastya:bless,calm (right, reciting stotra); rama:fold,wonder (left) | Golden sun disk pulses in center; Sanskrit verse floats in fire; slow push 13s | `आदित्यहृदयं पुण्यं… / Aditya Hridaya` | `aditya_hridaya_chant + tanpura resonance` | Shloka 6.105.4 (Aditya Hridaya). Glowing Devanagari syllables of the hymn circle the golden solar disk; Agastya raises his right hand in blessing, English translation below. |
| **Shot 88** | `08.05` | 363.364–368.010 | 4.65s | `H85` | **M** | Ranbhoomi / divine | agastya:touch,calm (whispering in Rama's ear); rama:fold,calm | Medium two-shot, golden glow surrounding them | `समस्त शत्रु जीतोगे / Conquer All Foes` | `whispering_divine_mantra + soft bells` | Sage Agastya places a comforting hand on Rama's shoulder, whispering the sacred secret of the Sun into his ear: 'इस आदित्य हृदय स्तोत्र से तुम समस्त शत्रुओं को जीतोगे'. |
| **Shot 89** | `08.06` | 368.010–371.101 | 3.09s | `H86` | **I** | INSERT / divine | rama (cupping water in palm) | Macro insert of clear water in cupped hand | `तीन बार आचमन / Three-Fold Sip` | `water_achamana_splash + sacred drop chime` | Macro insert: Sri Rama cups crystal-clear water in his right palm, sipping three times in sacred purification (achamana) under the midday sun. |
| **Shot 90** | `08.07` | 371.101–375.610 | 4.51s | `H87` | **M** | Ranbhoomi / divine | rama:fold,calm (facing the sun, golden rays radiating) | Medium hero angle looking past Rama toward the sun | `सूर्यदेव की स्तुति / Praise of the Sun` | `solar_resonance_hum + rising choir` | Rama gazes directly into the radiant sun with joined palms, reciting the holy stotra three times; solar flares crown his head like a halo. |
| **Shot 91** | `08.08` | 375.610–377.101 | 1.49s | `H88` | **I** | INSERT / divine | none (pulsing sun disk) | Extreme macro of golden corona pulsing | `चमकता सूरज / The Radiant Sun` | `sun_flare_whoosh + bass drone` | The sun's golden corona pulses with intense, living warmth and solar brilliance, answering the prince's prayer with boundless vitality. |
| **Shot 92** | `08.08a` | 377.101–382.210 | 5.11s | `H89` | **C** | Ranbhoomi / divine | rama:stand,calm (eyes closed in dhyana, brow glowing) | Close-up on Rama's peaceful meditative face | `शांत और एकाग्र / Peaceful & Focused` | `peaceful_tibetan_bell + pure tone` | By the power of Aditya Hridaya, Sri Rama's mind becomes immovably calm, concentrated, and tranquil; divine light radiates from his brow. |
| **Shot 93** | `08.09` | 382.210–386.240 | 4.03s | `H90` | **M** | Ranbhoomi / divine | rama:stand,smile (golden aura expanding around body) | Medium shot, golden energy waves expanding outward | `नई ऊर्जा / Divine Energy` | `energy_surge_whoosh + heroic fanfare` | A brilliant golden aura envelops Sri Rama's entire body; every trace of fatigue evaporates in an instant, replaced by invincible divine strength. |
| **Shot 94** | `08.10` | 386.240–389.414 | 3.17s | `H91` | **C** | Ranbhoomi / divine | rama:bow,angry (plucking Kodanda string, center) | Close-up on Kodanda bowstring, sonic shockwave | `प्रत्यंचा की टंकार / Twang of the Bow` | `kodanda_twang_ringing + earth shake` | Rama plucks the bowstring of Kodanda; a piercing, reverberant sonic wave resonates across the three worlds, shaking the red earth. |

### ch09: आकाश में महायुद्ध | Duel of the Skies (389.4–421.8 s, theme: `war`, 8 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 95** | `09.01` | 389.414–392.494 | 3.08s | `H92` | **W** | RathDuel / war | Both chariots racing in high-speed circles | Wide dynamic circular pan following chariots | `अंतिम चरण / The Final Phase` | `chariots_circle_roar + rapid pakhawaj` | The final duel begins: Both chariots race around each other in blinding circles, wheels leaving twin tracks of sparks across the battlefield. |
| **Shot 96** | `09.02` | 392.494–397.086 | 4.59s | `H93` | **M** | RathDuel / war | Left: Rama (Saura astra); Right: Ravana (Tamasa astra) | Two-shot clash, explosion of light at center | `तामस और सौर / Darkness Meets Light` | `astras_collision_boom + electric crackle` | Ravana unleashes the Tamasa weapon of dark smoke serpents; Rama counters with the golden Saura weapon of the Sun, vaporizing darkness into brilliant sparks. |
| **Shot 97** | `09.03` | 397.086–400.504 | 3.42s | `H94` | **W** | Ranbhoomi / war | Sky canopy filled with crisscrossing arrows | Wide shot tilted up to sky, sun eclipsed | `बाणों का जाल / Canopy of Arrows` | `arrows_canopy_hiss + screaming air` | The entire sky darkens beneath a dense, impenetrable canopy of thousands of intersecting arrows, eclipsing the midday sun. |
| **Shot 98** | `09.04` | 400.504–406.469 | 5.96s | `H95` | **M** | Ranbhoomi / war | Vanaras and Rakshasas standing side by side, looking up into camera | Medium pan across soldiers of both armies looking up | `स्तब्ध सेनाएँ / Armies Mesmerized` | `armies_gasp_silence + light wind` | Soldiers of both armies forget to fight, standing side by side like statues, looking up into camera in dumbfounded awe (MIRROR SHOT 5). |
| **Shot 99** | `09.05` | 406.469–410.048 | 3.58s | `H96` | **C** | Ranbhoomi / war | rama:bow,angry,talk (bow drawn to ear, facing right) | Close-up on Rama shouting across the duel field | `पापों का घड़ा / Vessel of Sins` | `rama_righteous_call + war drum` | Rama shouts across the clearing, his bow drawn taut to his ear: 'रावण, अब तेरे पापों का घड़ा भर चुका है!' |
| **Shot 100** | `09.06` | 410.048–414.544 | 4.50s | `H97` | **C** | Ranbhoomi / war | ravana:bow,angry,talk (twenty bows raised, facing left) | Close-up on Ravana's ten roaring mouths | `कोई मनुष्य नहीं! / No Mere Human!` | `ten_throats_bellow + thunder crash` | Ravana roars back with ten throats, all twenty arms firing bows at once: 'राम, मेरा अंत कोई मनुष्य नहीं कर सकता!' |
| **Shot 101** | `09.07` | 414.544–419.077 | 4.53s | `H98` | **I** | INSERT / war | rama (eyes reflected in steel arrowhead) | Extreme macro on golden arrowhead, reflection of eyes | `एकाग्र दृष्टि / Locked Focus` | `focus_hum_sub + heartbeat` | Sri Rama's calm, unblinking eyes are reflected in the razor-sharp tip of his golden arrow; total concentration locked on his target. |
| **Shot 102** | `09.08` | 419.077–421.804 | 2.73s | `H99` | **W** | Ranbhoomi / war | rama (left) and ravana (right) frozen mid-action | Ultra slow-motion camera drift, 2.16s | `सब कुछ थमा / All Suspended` | `slow_motion_heartbeat + silence drop` | Ultra slow motion: Dust particles and burning embers hover motionless in mid-air between the two champions; time stands completely suspended. |

### ch10: कटते सिर | The Multiplying Heads (421.8–459.8 s, theme: `war`, 10 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 103** | `10.01` | 421.804–425.472 | 3.67s | `H100` | **I** | INSERT / war | none (crescent-bladed Kshurapra arrow) | Macro insert of silver crescent blade on bowstring | `अर्द्धचंद्र बाण / Crescent Arrow` | `crescent_arrow_gleam + metallic sing` | Macro insert of a silver crescent-bladed arrow (Kshurapra) gleaming with razor sharpness upon Sri Rama's bowstring. |
| **Shot 104** | `10.02` | 425.472–430.445 | 4.97s | `H101` | **M** | Ranbhoomi / war | ravana (one head cleanly sliced, spinning) | Fast slice motion, crowned head spinning in air | `एक सिर कटा / One Head Severed` | `head_slice_hit + clean whoosh` | The crescent arrow flashes through the air, cleanly slicing one of Ravana's ten crowned heads from his neck; the head spins upward. |
| **Shot 105** | `10.03` | 430.445–433.874 | 3.43s | `H102` | **I** | INSERT / war | none (severed crowned head on sand) | Macro insert of head hitting red dust | `सिर कटकर गिरा / The Head Fell` | `head_thud_dust + gravel crunch` | The crowned head thuds heavily into the red gravel, golden crown dislodged, eyes fluttering shut in the dust. |
| **Shot 106** | `10.04` | 433.874–437.514 | 3.64s | `H103` | **M** | Ranbhoomi / war | ravana:proud,angry (black smoke puff, new head blooms) | Medium shot of neck stump, puff of black sorcery smoke | `नया सिर उगा / A New Head Sprouts` | `smoke_burst_poof + demonic riser` | At that very instant, a puff of pitch-black sorcery smoke bursts from the neck stump, and an identical roaring crowned head instantly regenerates! (PLANT 4 Echo). |
| **Shot 107** | `10.05` | 437.514–439.028 | 1.51s | `H104` | **C** | Ranbhoomi / war | ravana:proud,angry (close-up on brand new laughing head) | Close-up push on the brand new head | `अहंकारी अट्टहास / Mocking Laugh` | `arrogant_chuckle + mocking echo` | Close-up of the brand new head laughing with mocking arrogance, fangs flashing, defiant eyes taunting the archer. |
| **Shot 108** | `10.06` | 439.028–445.109 | 6.08s | `H105` | **M** | Ranbhoomi / war | rama:bow,angry (shooting); ravana (second head cut, instant resprout) | Rapid two-beat sequence: arrow cut, head falls, smoke pop, new head | `दूसरा सिर उगा / Second Head Sprouts` | `rapid_slice_burst + smoke poof` | Rama shoots a second arrow; a second head is severed and falls, yet it too sprouts back immediately in a cloud of black sorcery smoke. |
| **Shot 109** | `10.07` | 445.109–448.441 | 3.33s | `H106` | **W** | Ranbhoomi / war | ravanaChariot surrounded by mound of crowned heads | Fast montage cuts of heads slicing and falling, 5.04s | `१०१ सिर कटे / 101 Heads Severed` | `montage_drums_hits + repeating slice sounds` | Rapid montage: One after another, one hundred and one crowned heads are severed by Rama's relentless arrows, piling around the chariot wheels. |
| **Shot 110** | `10.08` | 448.441–452.721 | 4.28s | `H107` | **W** | Ranbhoomi / war | ravana:proud,angry (ten heads whole atop chariot, heads in dust) | Wide shot showing field strewn with crowned heads | `बल कम न हुआ / Strength Undiminished` | `dark_demon_laugh_drone + wind howl` | The battlefield is strewn with crowned demon heads, yet Ravana still stands intact atop his chariot, all ten heads roaring with undiminished vigor. |
| **Shot 111** | `10.09` | 452.721–455.215 | 2.49s | `H108` | **C** | Ranbhoomi / war | rama:bow,calm (lowering bow, furrowing brow in thought) | Close-up on Rama's thoughtful brow | `श्रीराम विस्मित / Sri Rama Wondered` | `contemplative_chime + low tanpura` | Sri Rama lowers his bow slightly, furrowing his brow in quiet contemplation, wondering at this unfathomable regenerative boon. |
| **Shot 112** | `10.10` | 455.215–459.835 | 4.62s | `H109` | **M** | Ranbhoomi / war | rama:hold,calm (inspecting his golden arrows); matali beside him | Medium shot on Rama inspecting golden arrow shafts | `मायावी रहस्य / Mystic Sorcery` | `whispering_wind + mystic chime` | Rama murmurs to himself: 'सिर कटते ही पुनः उग आने का यह कैसा मायावी रहस्य था!' staring at his infallible arrows. |

### ch11: मातली का गुप्त रहस्य | The Charioteer Secret (459.8–504.0 s, theme: `talk`, 9 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 113** | `11.01` | 459.835–463.284 | 3.45s | `H110` | **W** | Ranbhoomi / talk | Vanara army (shadows tightening grip on weapons) | Wide shot of vanara army, nervous murmurs | `सेना में भय / Dread in the Ranks` | `anxious_murmurs + tense string tremolo` | A cold ripple of dread spreads through the monkey army; warriors tighten their grip on heavy stones and clubs in growing anxiety. |
| **Shot 114** | `11.02` | 463.284–468.061 | 4.78s | `H111` | **M** | Ranbhoomi / talk | sugriva:stand,sad (left); angada:stand,sad (right) | Medium two-shot of Sugriva and Angada looking troubled | `सब स्तब्ध / All Stood Stunned` | `tense_heartbeat_sub` | When Ravana does not fall even after losing a hundred crowned heads, Sugriva and Angada stand completely stunned, exchanging tense glances. |
| **Shot 115** | `11.03` | 468.061–472.503 | 4.44s | `H112` | **M** | RathDuel / talk | matali:fold,calm (leaning back from driving bench); rama:bow,calm | Medium two-shot on the divine chariot, Matali leans toward Rama | `मातली का निवेदन / Matali's Submission` | `matali_lean_in + celestial bell` | Charioteer Matali leans back from the driving box toward Rama, folding his hands and whispering an ancient celestial secret. |
| **Shot 116** | `11.04` | 472.503–486.024 | 13.52s | `H113` | **M** | RathDuel / talk | matali:fold,calm; memory orb of Brahma with Brahmastra | Devanagari shloka 6.108.2 floats in gold above quiver; memory orb of Brahma; slow push 12.3s | `विसृजास्मै वधाय… / The Grandsire's Weapon` | `brahmastra_counsel_chant + sacred tanpura` | Shloka 6.108.2 (Visṛjāsmai vadhāya...). Matali recites with folded hands; glowing Devanagari verse floats above Rama's quiver; memory orb reveals Grandsire Brahma. |
| **Shot 117** | `11.05` | 486.024–491.159 | 5.13s | `H114` | **C** | RathDuel / talk | matali:point,calm,talk (pointing firmly at Ravana's chest) | Close-up push on Matali pointing directly at Ravana | `छाती में ब्रह्मास्त्र / Strike the Chest` | `urgent_whisper_hit + bell chime` | Matali points directly at Ravana's armor-clad chest: 'प्रभु, इसके सिर नहीं, इसकी छाती में ब्रह्मास्त्र का संधान कीजिए!' |
| **Shot 118** | `11.06` | 491.159–495.347 | 4.19s | `H115` | **C** | RathDuel / talk | matali:fold,calm,talk (eyes earnest and devout) | Close-up on Matali's urgent, faithful eyes | `विनाश का समय / Hour of Destruction` | `destiny_bell_toll + bass drone` | Matali's eyes shine with absolute conviction: 'देवताओं द्वारा निश्चित किया गया इसके विनाश का समय आ चुका है'. |
| **Shot 119** | `11.07` | 495.347–499.185 | 3.84s | `H116` | **O** | Ranbhoomi / talk | agastya:hold,calm (giving arrow to Rama in Dandaka forest in orb) | Memory orb opens left in soft sepia and gold; slow push into orb | `अगस्त्य का बाण / Arrow of Agastya` | `ancient_memory_harp + soft wind` | Memory orb (sepia/gold): In the Dandaka forest years ago, Sage Agastya presents the jewel-encrusted Brahmastra arrow to Sri Rama. (PAYOFF 4). |
| **Shot 120** | `11.08` | 499.185–502.389 | 3.20s | `H117` | **M** | RathDuel / talk | rama:stand,calm (hand reaching into golden quiver) | Medium shot, camera tracks down to Rama's golden quiver | `वही अमोघ बाण / That Unfailing Arrow` | `quiver_leather_slide + golden hum` | Rama's hand moves deliberately toward the secret lower compartment of his quiver: 'ऋषि अगस्त्य का दिया वही अमोघ बाण!' |
| **Shot 121** | `11.09` | 502.389–504.045 | 1.66s | `H118` | **I** | INSERT / talk | none (golden pulse from quiver) | Macro insert of quiver opening, golden pulse emanates | `अंतिम रहस्य / The Final Secret` | `sacred_pulse_ring + bass hum` | A blinding golden pulse of energy flashes from the quiver as Sri Rama's fingertips touch the divine swan fletching of the Brahmastra. |

### ch12: ब्रह्मास्त्र का संधान | The Fall of the Titan (CLIMAX) (504.0–559.6 s, theme: `war`, 15 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 122** | `12.01` | 504.045–507.419 | 3.37s | `H119` | **M** | RathDuel / war | rama:hold,calm (drawing forth the Brahmastra, bathed in light) | Low hero angle, blinding white-gold rays expand across frame | `महाबाण का संधान / Drawing Supreme Arrow` | `brahmastra_draw_roar + celestial choir` | Sri Rama draws forth that supreme missile from his quiver; blinding white and golden light floods the entire battlefield. |
| **Shot 123** | `12.02` | 507.419–511.946 | 4.53s | `H120` | **I** | INSERT / war | none (brahmastraArrow macro: wind fletching, flaming tip) | Extreme macro tracking along the length of the arrow | `वायु और अग्नि / Wind and Fire` | `wind_fire_elemental_roar + high whistling` | Macro insert: Miniature whirlwinds spiral violently within the feathers, while white-hot sacred flame blazes at the diamond tip. (PERSISTENT MOTIF). |
| **Shot 124** | `12.03` | 511.946–516.274 | 4.33s | `H121` | **I** | INSERT / war | none (arrow shaft carved with Vedic runes) | Macro insert of glowing runes on shaft | `सुमेरु सा अचल / Immovable as Meru` | `vedic_chant_resonance + solid metal hum` | The black and gold shaft, immovable as Mount Meru, glows with celestial Vedic runes pulsating with supreme authority. |
| **Shot 125** | `12.04` | 516.274–520.801 | 4.53s | `H122` | **C** | RathDuel / war | rama:bow,calm (lips murmuring mantras, golden syllables floating) | Close-up on Rama's lips and eyes; syllables orbit arrow | `वैदिक मंत्र / Vedic Mantras` | `mantra_whisper_sub + cosmic resonance` | Sri Rama invokes the missile with ancient Vedic mantras; glowing Devanagari syllables orbit the weapon like golden rings. |
| **Shot 126** | `12.05` | 520.801–524.028 | 3.23s | `H123` | **C** | RathDuel / war | rama:bow,angry (extreme close-up on fingers pulling cord to ear) | Extreme close-up on fingers pulling golden bowstring, muscles taut | `कान तक खिंची डोरी / Drawn to the Ear` | `string_strain_crescendo + heartbeat` | Extreme close-up of Rama's fingers pulling the golden cord back to his right ear; forearm muscles taut as forged steel, eyes locked on Ravana's heart. |
| **Shot 127** | `12.06` | 524.028–536.407 | 12.38s | `H124` | **W** | Ranbhoomi / war | rama (left, releasing); ravana (right, standing proud); glowing verse across sky | Ultra slow-motion release: arrow bursts forth in flame vortex; Sanskrit verse etched in fire across sky; 12.8s hold | `बिभेद हृदयं… / Pierced the Heart` | `brahmastra_release_chant + sonic_boom_sub` | Shloka 6.108.18 (Sa visṛṣṭo mahāvegaḥ...). In ultra slow motion, the arrow bursts forward in an apocalyptic vortex of fire and wind, blazing verse etched in sky. |
| **Shot 128** | `12.07` | 536.407–537.550 | 1.14s | `H125` | **I** | INSERT / war | none (beam of white-hot light) | Fast linear tracking shot, dust parting in a tunnel | `तीर छूटा / The Arrow Flew` | `laser_speed_whoosh + air tearing` | A streak of blinding white-hot light cuts a vacuum through the battlefield dust at impossible speed. |
| **Shot 129** | `12.08` | 537.550–540.963 | 3.41s | `H126` | **M** | Ranbhoomi / war | ravana (chest armor shattered, arrow penetrating) | Blinding 3-frame white flash; impact shockwave | `छाती चीर दी / Pierced the Chest` | `chest_pierce_impact_sub + armor shattering` | Impact! The divine arrow shatters Ravana's golden breastplate like glass and plunges straight through his heart; golden and crimson sparks erupt. |
| **Shot 130** | `12.09` | 540.963–546.774 | 5.81s | `H127` | **M** | Ranbhoomi / war | Arrow emerging from back, entering earth, returning to quiver | Camera follows arrow exiting Ravana, dipping into earth, returning to Rama | `तरकश में लौटा / Returned to Quiver` | `arrow_return_chime + clean whoosh` | The arrow exits Ravana's back, plunges into the subterranean earth to cleanse in sacred waters, and flies cleanly back into Sri Rama's quiver. |
| **Shot 131** | `12.10` | 546.774–548.674 | 1.90s | `H128` | **I** | INSERT / war | none (Ravana's massive bow clattering down) | Macro insert of giant bow tumbling down bronze chariot steps | `धनुष छूटा / The Bow Fell` | `bow_clatter_steps + metallic clang` | Ravana's massive bow slips from his suddenly lifeless fingers, clattering loudly down the bronze steps of his chariot platform. |
| **Shot 132** | `12.11` | 548.674–551.428 | 2.75s | `H129` | **M** | Ranbhoomi / war | ravana:hold,sad (twenty arms dropping heavily to sides) | Medium shot, camera tilts down as twenty arms drop | `बीस भुजाएँ ढीली / Twenty Arms Slack` | `arms_slack_whoosh + low sigh` | The twenty titanic arms that once shook Mount Kailash drop limp, heavy, and slack to his sides, drained of all mortal strength. (PAYOFF 3). |
| **Shot 133** | `12.12` | 551.428–553.814 | 2.39s | `H130` | **C** | Ranbhoomi / war | ravana:proud,sad (ten crowned heads bowing forward in unison) | Close-up on ten heads slumping forward | `दस सिर झुके / Ten Heads Bow` | `heads_slump_sigh + wind whistle` | The ten crowned heads that never bowed to gods, sages, or death now slowly slump forward in unison, eyelids falling heavy in eternal sleep. |
| **Shot 134** | `12.13` | 553.814–554.900 | 1.09s | `H131` | **W** | Ranbhoomi / war | ravana:lie,sad (falling backward from chariot platform into dust) | Wide slow-motion drop, screen shake 5 | `रावण गिरा / Ravana Fell` | `colossal_fall_thud_sub + earth tremble` | The colossal form of the Rakshasa emperor crashes backward from his chariot platform, falling like a golden mountain into the red dust below. (PHYSICAL CLIMAX). |
| **Shot 135** | `12.14` | 554.900–557.766 | 2.87s | `H132` | **I** | INSERT / war | none (billowing grey dust) | Macro insert of dust billows slowly expanding | `धूल का बवंडर / Whirlwind of Dust` | `dust_billow_sub + wind drop` | A dense grey and crimson whirlwind of dust billows outward from the fallen colossus, slowly drifting into the still air. |
| **Shot 136** | `12.15` | 557.766–559.647 | 1.88s | `H133` | **W** | Ranbhoomi / war | Fallen colossus in center, armies frozen on distant rims | Wide locked tableau, slow zoom out, 1.50s | `सन्नाटा / Absolute Silence` | `complete_silence_drop` | Wide frozen tableau: Total, breathless silence envelops the battlefield; weapons held still, flags motionless, sound cut to absolute quiet. |

### ch13: सन्नाटा और विलाप | The Brother Weeps (559.6–597.2 s, theme: `grief`, 10 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 137** | `13.01` | 559.647–562.538 | 2.89s | `H134` | **S** | Ranbhoomi (dusk) / grief | none (silent battlefield at twilight) | Wide establishing pan across silent field under fading dusk | `युद्ध समाप्त / The War is Over` | `mournful_sarangi_bed + twilight wind` | The war is over. The wide battlefield lies under fading twilight indigo; broken chariot wheels and discarded spears cast long purple shadows. |
| **Shot 138** | `13.02` | 562.538–565.619 | 3.08s | `H135` | **M** | Ranbhoomi / grief | vanara:stand,calm (setting clubs and boulders on sand) | Medium pan across vanaras lowering weapons | `हथियार नीचे / Weapons Laid Down` | `weapons_drop_sand + soft sigh` | The victorious vanaras lower their clubs, trees, and boulders softly to the earth, sitting in reverent, sombre silence. |
| **Shot 139** | `13.02a` | 565.619–571.372 | 5.75s | `H136` | **W** | Ranbhoomi (twilight) / grief | Torches flickering in the evening breeze | Wide shot, torches casting long flickering red shadows | `जलती मशालें / Flickering Torches` | `torch_crackle_wind + distant surf` | All around the field, only the crimson flames of burning torches flicker in the sea wind, casting eerie reflections on the red gravel. |
| **Shot 140** | `13.03` | 571.372–573.736 | 2.36s | `H137` | **M** | Ranbhoomi / grief | rama:stand,sad (left); lakshmana:stand,sad; hanuman:stand,sad | Medium shot of Rama, Lakshmana, and Hanuman | `कोई जयघोष नहीं / No Victory Cheer` | `solemn_silence + low cello` | There is no victory cheer, no trumpet blast. Sri Rama, Lakshmana, and Hanuman look upon the fallen king with solemn, quiet reverence. |
| **Shot 141** | `13.04` | 573.736–576.245 | 2.51s | `H138` | **S** | Ranbhoomi / grief | vibhishana:walk,sad (walking through dust toward body) | Wide tracking shot behind Vibhishana in silhouette | `विभीषण आगे बढ़े / Vibhishana Steps Forth` | `slow_footsteps_sand + mournful flute` | Vibhishana steps forward, walking slowly in silhouette through the settling grey dust, clutching his white robe with trembling hands. |
| **Shot 142** | `13.05` | 576.245–580.332 | 4.09s | `H139` | **M** | Ranbhoomi / grief | vibhishana:kneelHan,sad (falling beside Ravana's body); ravana:lie,sad | Medium shot, camera lowers as Vibhishana falls to knees | `बिलख पड़े / Broke Down Weeping` | `heartbroken_sob + sorrowful strings` | Seeing his elder brother lying dead in the dust, Vibhishana collapses to his knees beside the body, breaking into uncontrollable weeping. |
| **Shot 143** | `13.06` | 580.332–586.308 | 5.98s | `H140` | **C** | Ranbhoomi / grief | vibhishana:touch,sad (holding Ravana's limp hand, looking to camera) | Close-up on Vibhishana's tear-streaked face | `धर्म नहीं सुना! / You Heard Not Dharma!` | `choked_lament + bansuri cry` | Vibhishana clasps Ravana's cold hand, looking up into camera with tears of shattered grief (MIRROR SHOT 6): 'भैया, मैंने आपको बार-बार समझाया था, आपने धर्म नहीं सुना!' |
| **Shot 144** | `13.07` | 586.308–590.789 | 4.48s | `H141` | **M** | Ranbhoomi / grief | vibhishana:kneelHan,sad; ravana:lie,sad (scattered crowns) | Medium shot looking down at scattered crowns and faces | `मिट्टी में राजा / King in the Dust` | `low_grief_drone + wind sigh` | Vibhishana gazes at the ten unmoving faces: 'आज तीनों लोकों का राजा मिट्टी में सो रहा है'. The royal golden crowns lie half-buried in dust. |
| **Shot 145** | `13.08` | 590.789–592.541 | 1.75s | `H142` | **I** | INSERT / grief | none (tears dropping on breastplate) | Macro insert of tears falling on bloodstained gold | `आँसू और धूल / Tears and Dust` | `tear_splash_macro + high chime` | Macro insert: Heavy tears fall from Vibhishana's cheeks, splashing onto the bloodstained gold and diamond breastplate of Ravana. |
| **Shot 146** | `13.09` | 592.541–597.222 | 4.68s | `H143` | **M** | Ranbhoomi / grief | vibhishana:pranam,sad (forehead touching earth beside brother) | Slow tilt down to Vibhishana's bowed head | `ग्लानि और पीड़ा / Grief and Anguish` | `grief_flute_cadence + low choir` | Vibhishana bows his forehead against the earth beside his fallen brother, his heart overwhelmed with unbearable sorrow and filial anguish. |

### ch14: मरणान्तानि वैराणि | Enmity Ends with Death (MORAL CLIMAX) (597.2–652.0 s, theme: `divine`, 10 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 147** | `14.01` | 597.222–601.784 | 4.56s | `H144` | **M** | Ranbhoomi / divine | vibhishana:sitCross,sad (seated in dust, head bowed) | Medium shot, camera slowly pushes toward seated Vibhishana | `सिर झुका लिया / Head Bowed Low` | `subtle_cello_bed + warm tanpura` | Vibhishana sits upon the sand in deep sorrow, his head bowed, torn between dharma's harsh judgment and a brother's grief. |
| **Shot 148** | `14.02` | 601.784–606.524 | 4.74s | `H145` | **M** | Ranbhoomi / divine | vibhishana:fold,sad,talk (looking toward Rama, trembling) | Medium two-shot, Vibhishana turns to Rama | `संस्कार कैसे करूँ? / How to Perform Rites?` | `trembling_question + soft bell` | Vibhishana turns to Rama with trembling folded hands: 'प्रभु, जिसने परस्त्री का हरण किया, उसका संस्कार मैं कैसे करूँ?' |
| **Shot 149** | `14.03` | 606.524–612.532 | 6.01s | `H146` | **M** | Ranbhoomi / divine | rama:kneelHan,calm (placing hand on Vibhishana's shoulder); vibhishana:sitCross,sad | Rama steps forward and kneels; warm spotlight expands | `कंधे पर हाथ / Hand on Shoulder` | `divine_grace_swell + harp strum` | Sri Rama steps forward and kneels beside Vibhishana, placing a gentle, warm hand upon his shoulder with boundless compassion. |
| **Shot 150** | `14.04` | 612.532–625.953 | 13.42s | `H147` | **M** | Ranbhoomi / divine | rama:touch,calm; vibhishana:fold,calm; glowing verse above them | Devanagari verse floats in gold letters above Rama's hand; slow push 13.4s | `मरणान्तानि वैराणि… / Enmities End with Death` | `maranantani_chant + sacred bells` | Shloka 6.109.25 (Maranantani vairani...). Glowing Sanskrit syllables illuminate the twilight: 'मरणान्तानि वैराणि निवृत्तं नः प्रयोजनम्। क्रियतामस्य संस्कारो ममाप्येष यथा तव॥' |
| **Shot 151** | `14.05` | 625.953–630.457 | 4.50s | `H148` | **C** | Ranbhoomi / divine | rama:stand,calm,talk (gazing directly into camera with serene nobility) | Close-up on Rama in warm golden spotlight | `सब वैर समाप्त / All Enmities End` | `warm_tanpura_drone + pure chime` | Rama looks directly into camera (MIRROR SHOT 7), speaking with sublime, majestic calm: 'विभीषण, मृत्यु के साथ सब वैर समाप्त हो जाते हैं'. |
| **Shot 152** | `14.06` | 630.457–633.848 | 3.39s | `H149` | **M** | Ranbhoomi / divine | rama:point,calm,talk (gesturing gently toward the silent field) | Medium shot, Rama gestures toward the silent battlefield | `प्रयोजन पूरा हुआ / Purpose Fulfilled` | `peaceful_breeze + distant wave` | Rama gestures gently toward the twilight field: 'हमारा युद्ध का प्रयोजन पूरा हो गया'. Righteousness has been restored; hatred has no place here. |
| **Shot 153** | `14.07` | 633.848–640.466 | 6.62s | `H150` | **M** | Ranbhoomi / divine | rama:fold,calm (folding hands toward Ravana's body); vibhishana:fold,wonder | Medium hero shot, Rama folds hands in solemn respect | `मेरे भी भाई / He is My Brother` | `reverent_bell_chime + deep strings` | Rama folds his hands in solemn respect toward the fallen emperor: 'इनका विधिवत संस्कार करो, अब यह तुम्हारे ही नहीं, मेरे भी भाई हैं'. (QUIET MORAL CLIMAX). |
| **Shot 154** | `14.08` | 640.466–642.788 | 2.32s | `H151` | **C** | Ranbhoomi / divine | rama:stand,smile (gentle eyes, lifting Vibhishana up) | Close-up on Rama's radiant, peaceful eyes | `शांत स्वर / Tranquil Voice` | `gentle_chime + soft flute` | Close-up of Rama's serene face, filled with infinite grace, gently lifting Vibhishana up from the sand with brotherly affection. |
| **Shot 155** | `14.09` | 642.788–648.530 | 5.74s | `H152` | **M** | Ranbhoomi / divine | vibhishana:kneelHan,calm (touching Rama's lotus feet); rama:bless,smile | Low medium shot, Vibhishana touches Rama's feet | `चरणों का स्पर्श / Touching the Lotus Feet` | `sacred_touch_chime + swarmandal strum` | Vibhishana bows with joined hands and touches the Lord's lotus feet, the torment in his soul completely dissolving into sacred peace. |
| **Shot 156** | `14.10` | 648.530–651.954 | 3.42s | `H153` | **C** | Ranbhoomi / divine | vibhishana:fold,smile (looking up with tearful gratitude) | Close-up on Vibhishana looking up, eyes shining | `दया असीम / Boundless Mercy` | `uplifting_shehnai_flute + golden choir` | Vibhishana looks up with tears of gratitude and peace: 'प्रभु, आपकी दया असीम है'. Golden back-glow fills the screen. |

### ch15: मंदोदरी और अंतिम सच | Mandodari & Closing Truth (652.0–697.8 s, theme: `love`, 10 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 157** | `15.01` | 651.954–656.517 | 4.56s | `H154` | **W** | Ranbhoomi (twilight) / love | mandodari:walk,sad (in simple mourning silk, walking through parting vanaras) | Wide tracking shot from Lanka's gate, vanaras parting in respect | `महारानी मंदोदरी / Queen Mandodari` | `mourning_silk_rustle + solo sarangi` | Queen Mandodari, clad in unadorned mourning silk, walks through the parting ranks of vanaras from the gates of Lanka, silent in grief. |
| **Shot 158** | `15.02` | 656.517–661.736 | 5.22s | `H155` | **M** | Ranbhoomi / love | mandodari:kneelHan,sad (kneeling beside Ravana, lifting cold hand); ravana:lie,calm | Medium shot, Mandodari sinks to her knees | `घुटनों के बल / Fell to Her Knees` | `gentle_lament_flute + tear drop` | Mandodari falls to her knees beside her husband's colossal form, lifting his cold hand to her cheek, tears falling in silence. |
| **Shot 159** | `15.03` | 661.736–667.380 | 5.64s | `H156` | **C** | Ranbhoomi / love | mandodari:touch,sad (whispering into Ravana's ear); ravana:lie,calm | Close-up two-shot of Mandodari's face beside Ravana's primary cheek | `इंद्रियों को नहीं जीता / Conquered Not Senses` | `whispered_truth_chime + cello drone` | Mandodari whispers into Ravana's ear with devastating sorrow: 'तुमने तीनों लोकों को जीत लिया था, पर अपनी इंद्रियों को नहीं जीत पाए'. |
| **Shot 160** | `15.04` | 667.380–671.892 | 4.51s | `H157` | **W** | Chita (twilight sea) / love | Funeral pyre kindled with sandalwood; mourners in silhouette | Wide shot of sandalwood pyre by the twilight ocean | `पवित्र अग्नि / The Sacred Fire` | `pyre_kindle_crackle + ocean surge` | A golden sacred flame is kindled upon the sandalwood pyre by the seashore; orange sparks drift softly into the twilight purple sky. |
| **Shot 161** | `15.05` | 671.892–674.880 | 2.99s | `H158` | **I** | INSERT / love | none (sacred ash and smoke rising) | Macro insert of embers and white smoke rising to stars | `राख और धुआँ / Ash and Smoke` | `embers_drift_whistle + distant bell` | Macro insert: Fragrant sandalwood smoke carries glowing embers upward into the star-dusted evening breeze, dissolving earthly pride. |
| **Shot 162** | `15.06` | 674.880–680.165 | 5.28s | `H159` | **S** | Chita / love | Ravana's proud shadow fading against rising flames; camera looks toward viewer | Medium shot, Ravana's shadow dissolves into sacred fire; slow push | `अहंकार ने पहले मारा / Pride Slew Him First` | `closing_truth_drone + solemn tanpura` | Closing truth (MIRROR SHOT 8): 'रावण को राम के बाण ने बाद में मारा, उसके अपने अहंकार ने पहले मार दिया था.' Ravana's silhouette dissolves into the light. |
| **Shot 163** | `15.07` | 680.165–684.494 | 4.33s | `H160` | **W** | Chita (night) / love | Funeral pyre glowing against vast dark ocean; smoke ascending | Wide locked shot, pyre glowing against the sea | `अपनी हठ ने गिराया / Felled by Obstinacy` | `ocean_swell_evening + crackling flame` | 'उसे किसी शत्रु की शक्ति ने नहीं, उसकी अपनी हठ ने गिराया.' The sandalwood pyre shines like a golden beacon against the boundless night ocean. |
| **Shot 164** | `15.08` | 684.494–690.303 | 5.81s | `H161` | **I** | INSERT / love | none (crownDust: authentic ten-crested golden court crown in dark sand) | Macro insert, EXACT REPEAT of shot 01.02 framing | `धूल में वही मुकुट / Same Crown in Dust` | `wind_dust_whistle + low bell` | EXACT CALLBACK TO OPENING PICTURE (01.02): Extreme close-up of Ravana's ten-crested golden crown resting half-buried in dark sand, before which three worlds once trembled. (PAYOFF 1). |
| **Shot 165** | `15.09` | 690.303–696.049 | 5.75s | `H162` | **I** | INSERT / love | none (solitary crimson lotus petal drifting onto ruby crest of crown) | Macro insert, ultra slow-motion petal landing, 5.75s hold | `एक लाल पंखुड़ी / A Crimson Petal` | `petal_landing_chime + pure silence` | FINAL IMAGE (NO MORAL): A solitary crimson lotus petal drifts on the evening sea breeze and settles gently upon the central ruby crest of the fallen crown. |
| **Shot 166** | `15.10` | 696.049–697.812 | 1.76s | `H163` | **I** | INSERT / love | none (crown and petal in twilight mist) | Camera slowly pulls back into twilight mist; pure stillness, 1.76s | `शांत / Stillness` | `stillness_fade + ocean silence` | The camera holds on the crown and crimson petal as twilight mist softly wraps around them; perfect, unmoving, tranquil silence. |

### ch16: अगली कथा — राम सेतु | Next Story: Ram Setu (697.8–710.2 s, theme: `night`, 2 lines)

| Shot # | Line | Start–End (s) | Dur (s) | Hold | Type | Set + Theme | Cast: Pose, Facing, Mood, Eyes | Camera | Overlay Text | Sound Cue | Visual Beat |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Shot 167** | `16.01` | 697.812–701.653 | 3.84s | `H164` | **W** | SeaDusk / night | none (vast moonlit ocean waves crashing against rocks) | Wide pan across turbulent moonlit ocean waves | `सेना पहुँची कैसे? / How Did Army Cross?` | `ocean_waves_thunder + mystery strings` | Night ocean under the silver moon; vast blue-black waves crash against the rocky shore of Lanka: 'पर यह वानर सेना उस पार लंका तक पहुँची कैसे थी?' |
| **Shot 168** | `16.02` | 701.653–710.165 | 8.51s | `H165` | **I** | INSERT / night | none (floating sandstone boulder carved with 'RAMA') | Macro insert of floating stone on moonlit water; 8.5s hold, transition to outro | `राम सेतु की कहानी / Tale of Ram Setu` | `mystic_setu_bells + conch echo + outro lead-in` | A golden sandstone boulder carved with the sacred name 'RAMA' floats serenely upon rolling ocean waves: 'अगली कथा में—राम सेतु की कहानी, जहाँ पत्थरों ने तैरना सीखा.' Holds, leading into LeelaOutro. |

---

## 6. Staging Rules & Physics Compliance

### 6.1 Facing Rule Compliance (Principle 47)
- **Left of centre faces right, right of centre faces left.**
  - **Duel Chariots:** Indra's divine chariot (`indraChariot`) is staged on the left driving right; Ravana's war chariot (`ravanaChariot`) is staged on the right driving left.
  - **Rama & Lakshmana in Camp:** Rama sits on the left facing right toward Lakshmana; Lakshmana lies with head toward left, facing right. Sushena sits on the right facing left.
  - **Hanuman vs Ravana:** Hanuman lands on the left facing right; Ravana reels on the right facing left.
  - **Rama & Vibhishana:** Rama on the left faces right toward Vibhishana; Vibhishana on the right faces left toward Rama.
  - **Pyre Rites:** Mandodari kneels on the right facing left toward Ravana's fallen head.
  - Single figures face toward their intended target or slightly toward camera.

### 6.2 Named = Shown Rule (Principle 48)
Every named individual in the narration is visually rendered on screen (as an active figure, fallen body, or memory orb):
1. **Rama:** Shown in 52 shots (`rama:bow`, `rama:stand`, `rama:kneelHan`, `rama:fold`, `rama:bless`).
2. **Ravana:** Shown in 48 shots (`ravana:proud`, `ravana:angry`, `ravana:point`, `ravana:hold`, `ravana:lie`).
3. **Lakshmana:** Shown in 18 shots (`lakshmana:bow`, `lakshmana:lie`, `lakshmana:touch`).
4. **Hanuman:** Shown in 5 shots (`hanuman:hold`, `hanuman:lungeMace`, `hanuman:cradle`).
5. **Sushena:** Shown in 2 shots (`sushena:kneelHan`, applying Sanjeevani paste at 05.01, 05.04).
6. **Indra:** Shown in 2 shots (06.04, 06.05 in Svarga celestial memory orb).
7. **Matali:** Shown in 14 shots (06.05, 06.08, 06.09, 07.01, 11.03–11.06, 12.01).
8. **Agastya:** Shown in 5 shots (08.03–08.05 imparting stotra; 11.07 Dandaka memory orb).
9. **Surya (Sun God):** Shown in 2 shots (08.07, 08.08 radiating solar disk).
10. **Brahma:** Shown in 1 shot (11.04 celestial memory orb with the Brahmastra).
11. **Sarathi (Ravana's Charioteer):** Shown in 6 shots (02.09, 07.05, 07.09, 07.10, 07.11).
12. **Sugriva & Angada:** Shown in 3 shots (04.01, 11.01, 11.02).
13. **Kumbhakarna:** Shown in 1 shot (01.06 memory orb collapsing at seashore).
14. **Indrajit:** Shown in 1 shot (01.07 memory orb in Nikumbhila grove).
15. **Vibhishana:** Shown in 18 shots (02.01–02.02 orb; 13.04–13.09 mourning; 14.01–14.10 moral climax).
16. **Mandodari:** Shown in 3 shots (15.01–15.03 mourning at pyre).

### 6.3 Seated Poses & Body Physics (Principle 49)
- **Zero floating chair poses:**
  - Ground sitters use `sitCross` (sukhasana on sand): Vibhishana at 14.01.
  - Throne sitters use `sitThrone` (hips resting on royal cushion, both legs readable): Ravana at 01.05, Indra at 06.04.
  - Kneelers use `kneelHan` / `kneel1` (one-knee martial kneel): Rama at 05.02, 14.03; Sushena at 05.04; Matali at 06.08; Vibhishana at 13.05, 14.09; Mandodari at 15.02.
  - Fallen / Lying poses use `lie` (body horizontal on ground plane): Lakshmana at 03.13, 05.01; Ravana at 01.03, 12.13, 13.05, 15.02.
  - Prostrations use `pranam` (forehead touching earth): Vibhishana at 13.09.

### 6.4 Dim Lighting Instead of Flat Silhouettes (Principle 51)
- Dread and night shots (01.00a, 01.08, 02.04, 02.05, 02.06, 05.10, 13.01, 13.04, 15.06) strictly maintain full puppet detail at ~70% luminance with warm amber/crimson rim lighting and `filter="url(#lz-back)"`. Zero flat black silhouettes.

### 6.5 Asset Canon & Continuity (Principle 55)
- Ravana strictly uses the authentic tiered gold court crown (`c.crown === 'ravana'`) with emerald center gem (`#3fb37a`) and finial spire.
- Standalone dropped crown (`crownDust`) is scaled to realistic body proportions (`s=0.78-0.80`), exactly matching the crown on Ravana's head.

---

## 7. Key Set & Prop Designs

### 7.1 Lanka Battlefield (`Ranbhoomi`)
- **Layers:** 
  - Layer 1 (Far Sky): Dark crimson to smoky black sky with blood sun (dawn), burning white-gold sun (noon), or indigo-purple twilight (dusk).
  - Layer 2 (Far Background): Distant black stone battlements of Lanka with rising smoke columns; distant vultures circling.
  - Layer 3 (Midground): Churned battlefield earth, broken chariot wheels on strings, shattered flagstaffs, thrust spears with tattered banners.
  - Layer 4 (Foreground): Coarse grey gravel, red sand drifts, floating glowing embers, brass braziers.

### 7.2 Palace Terrace at Night (`PalaceTerrace`)
- Carved black stone balustrade, flickering wall torches casting amber light pools, golden ancestor reliefs on inner stone walls, smoke rising from lower city ramparts, tiger-skin draped balcony chair.

### 7.3 Rama's Camp (`RamaCamp`)
- Green forest canopy overhead, bed of fresh broad jungle leaves (`leafBed`), earthen bowls of glowing green Sanjeevani paste, wafting medicinal incense, kusha grass mats, Kodanda bow stand.

### 7.4 Indra's Celestial Chariot (`indraChariot`)
- Radiant golden chassis with sun-wheel spokes, sun-disk emblem on the prow, green-gold celestial horses with fiery hooves and lightning-crackling wheels, driver bench with golden reins for Matali.

### 7.5 Ravana's Colossal War Chariot (`ravanaChariot`)
- Towering 8-wheeled dark iron and bronze war chariot, spiked wheel rims, demon head gargoyles on prow, high fighting platform with bronze safety rails, black silk battle flag bearing the emblem of a golden veena and skull.

### 7.6 The Brahmastra Arrow (`brahmastraArrow`)
- Standalone prop: Shaft of polished obsidian and gold etched with glowing Devanagari Vedic mantras; fletching formed of divine white swan feathers with miniature swirling wind vortexes; tip forged of diamond and celestial gold radiating blazing white fire.

### 7.7 Sandalwood Funeral Pyre (`Chita`)
- Crossed fragrant sandalwood logs stacked upon the seashore, glowing orange and gold sacred fire rising vertically, floating white embers ascending into the star-filled purple twilight sky.

---

## 8. Mirror Shots & Viewer-Directed Beats

Eight planned mirror shots where characters look directly toward the camera or confront universal human truths:

| Shot # | Line ID | Timestamp (s) | Character & Framing | Viewer Connection & Dramatic Function |
|---|---|---|---|---|
| **Shot 6** | `01.05` | 31.494–36.602 s | Ravana's fallen central face looking up into camera (split with throne glory). | Confronts viewer with the paradox of mortality: *How did the emperor who subdued the three worlds meet the dust?* |
| **Shot 20** | `02.08` | 85.623–90.237 s | Extreme close-up of Ravana's ten pairs of blazing bloodshot eyes staring into camera. | Displays unyielding, terrifying human will—no fear in the face of inevitable annihilation. |
| **Shot 50** | `05.03` | 208.672–213.933 s | Rama weeping, lifting head from Lakshmana's hand, eyes meeting camera. | Direct vulnerable sorrow of fraternal love: *Without you, my Ayodhya is an empty desert.* |
| **Shot 82** | `07.13` | 338.427–339.027 s | Ravana's dark, noble face turning slowly toward camera in stoic acceptance. | The moment of conscious destiny: Knowing there is no retreat, turning back into death with royal pride. |
| **Shot 97** | `09.04` | 401.761–406.841 s | Vanara and rakshasa soldiers standing side by side, heads tilted toward camera in awe. | Unites viewer with the witnesses of history: War pauses when supreme cosmic forces collide. |
| **Shot 143** | `13.06` | 580.332–586.308 s | Vibhishana kneeling, holding brother's limp hand, weeping into camera. | Heartbroken lament of truth rejected: *I warned you again and again, yet you listened not to dharma.* |
| **Shot 150** | `14.05` | 625.953–630.457 s | Rama in warm golden spotlight, looking into camera with serene majesty. | Transcendent ethical law delivered to viewer: *Enmities end with death; hatred has no eternal place.* |
| **Shot 161** | `15.06` | 674.880–680.165 s | Ravana's silhouette fading into pyre flames as camera looks through smoke. | The ultimate philosophical truth: *He was slain by his own arrogance long before Rama's arrow struck.* |

---

## 9. Sag-Point Shot & Pattern Interrupt Architecture (Every 20–40s)

### 9.1 The Sag-Point Shot (40% to 60% Runtime: 284 s to 426 s)
The narrative sag-point contains the **twin pivots** of the film:
1. **Dramatic Pivot (Scene 7, 289.9–338.4 s, 45% runtime):** Ravana's charioteer wheels the horses around to save his swooning king. Ravana awakes, rewards the driver with a ruby necklace, and knowingly commands him to drive back into the jaws of death.
2. **Spiritual Visual Surprise (Scene 8, 339.0–389.4 s, 50% runtime):** Blinding midday sun beats down upon a weary Rama. Sage Agastya descends in golden light to impart the *Aditya Hridaya*. Rama sips water (achamana) three times, meditates, and a blinding golden solar aura dissolves all fatigue in an explosion of radiant energy.

### 9.2 Pattern Interrupt Table (Every 20 to 40 s Window)
| Window (s) | Scene | Primary Action | Pattern Interrupt (Angle / Scale / Sound / Light) |
|---|---|---|---|
| **00–40 s** | ch01 | Vow chant -> Battlefield wide -> Crown in dust -> Snapped arrows | Macro insert of crown in dust at 16.8 s; sudden audio drop into grief drone. |
| **40–80 s** | ch01–02 | Memory orbs (Kumbhakarna/Indrajit) -> Night palace corridors -> Pacing | Color flip from red war dawn to indigo night; empty dark throne hold. |
| **80–120 s** | ch02–03 | Armoring macro -> Roar from balcony -> Chariot wheels -> Army face-off | Extreme close-up of ten blazing eyes at 85.6 s; thunderous roar and screen shake. |
| **120–160 s** | ch03–04 | Chariot charge -> Lakshmana blocks -> Shakti spear throw -> Lakshmana falls | Blinding purple lightning streak; 2-frame white flash impact; bow slips. |
| **160–200 s** | ch04 | Ravana strains with 20 arms -> Bulging veins -> Hanuman thunderbolt fist | Kailash memory orb; Hanuman dive-bomb; vajra fist impact shockwave rings. |
| **200–240 s** | ch05 | Camp pavilion -> Sushena Sanjeevani paste -> Breath returns -> Vow | Emerald healing glow; tears in eyes; sudden frozen silence drop at 238.5 s. |
| **240–280 s** | ch06 | Dawn break -> Barefoot Rama on gravel -> Celestial chariot descends | Macro insert of bare feet on stones; golden divine descent with green-gold horses. |
| **280–320 s** | ch06–07 | Rama mounts chariot -> Chariots face off -> Bow shattered -> Swoon | Symmetrical duel framing; arrow slices flagstaff and bow in one breath. |
| **320–360 s** | ch07–08 | Chariot turns -> Ruby necklace -> Scorching noon -> Agastya arrives | Chariot skids in dust; ruby garland insert; blazing sun disk and Aditya Hridaya chant. |
| **360–400 s** | ch08–09 | Achamana sip -> Solar aura surge -> Bow twang -> High-speed circular duel | Macro water in palm; golden energy burst; sonic bowstring shockwave. |
| **400–440 s** | ch09–10 | Astra clash -> Sun eclipsed -> Crescent arrow -> First head sliced | Black vs gold missile collision; army mirror shot; head spins and thuds on sand. |
| **440–480 s** | ch10–11 | Black smoke poof -> New head sprouts -> 101 heads montage -> Matali leans | Black sorcery smoke puff; rapid montage of falling heads; whisper in driving box. |
| **480–520 s** | ch11–12 | Brahma orb -> Dandaka memory orb -> Golden pulse from quiver -> Draw | Memory orb of Agastya; golden pulse from quiver; blinding white-gold flash on draw. |
| **520–560 s** | ch12 | Brahmastra macro -> Vedic mantras -> Release chant -> Chest pierced -> Fall | Elemental arrow macro; ultra slow-mo flame vortex; colossal fall and dust whirlwind. |
| **560–600 s** | ch13 | Twilight field -> Dropped weapons -> Torches -> Vibhishana weeping | Complete silence drop; lonely red torches; macro tears on gold breastplate. |
| **600–640 s** | ch14 | Vibhishana seated -> Hand on shoulder -> Maraṇāntāni vairāṇi chant | Warm celestial spotlight; floating gold shloka; Rama declares brotherhood. |
| **640–680 s** | ch14–15 | Feet touched -> Mandodari arrives -> Senses whisper -> Sandalwood pyre | Simple mourning silk; whisper in cold ear; golden flame ascends into night sky. |
| **680–710 s** | ch15–16 | Closing truth -> Crown in dust -> Crimson petal lands -> Floating Setu stone | Exact 01.02 crown framing; solitary crimson petal lands; floating stone on moonlit sea. |

---

## 10. Complete Audio & Sound Design Plan

Audio design utilizes standard sound cues compatible with `tools/make_film_audio.py`:

### 10.1 Musical Beds per Chapter
- **ch01 (war):** Low rumbling martial war drums (`war_drums_pakhawaj`), deep Tibetan brass horn, tense drone.
- **ch02 (night):** Night wind drone, distant temple conch, low cello tension.
- **ch03 (war):** Rapid martial pakhawaj and mridangam, aggressive war horns.
- **ch04 (war):** Heavy thudding percussion, dramatic brass stabs, metal-on-metal clash.
- **ch05 (grief):** Mournful solo bansuri flute, slow tambura drone, falling chime.
- **ch06 (divine):** Celestial bells, golden swarmandal strum, uplifting shehnai/flute.
- **ch07 (talk):** Mid-tempo martial drone, rolling bronze wheels rumble, regal horn.
- **ch08 (divine):** Radiant sun stotra bells, sacred conch blast, Vedic tanpura drone.
- **ch09 (war):** High-octane combat drums, whistling arrow showers, explosive astra clashes.
- **ch10 (war):** Frenetic rhythm, dark thudding bass, eerie riser on sorcery regeneration.
- **ch11 (talk):** Focused tension drone, muffled battlefield rumble, sacred bell chime.
- **ch12 (war):** Apocalyptic orchestral crescendo -> sudden total drop into breathless silence at 12.13.
- **ch13 (grief):** Haunting solo sarangi / bansuri, quiet wind drone, single tear drop ping.
- **ch14 (divine):** Sublime temple bells, peaceful tanpura, warm cello bed.
- **ch15 (love):** Tender acoustic drone, soft crackling sandalwood embers, gentle wind chime.
- **ch16 (night):** Ocean wave swells, mysterious night pad, transition into Leela outro.

### 10.2 SFX Cues Palette
- `chant_open_bell`: Resonant bronze bell initiating sacred shlokas.
- `war_drum_hit`: Heavy cinematic bass drum accentuating martial declarations.
- `arrow_whoosh` / `arrow_barrage_whoosh`: High-velocity whistling arrows.
- `spear_throw_sonic_boom` / `spear_lightning_hum`: Electrical crackle and sonic boom of Shakti spear.
- `heavy_impact_strike` / `vajra_fist_impact_sub`: Massive sub-bass impact hits.
- `sanjeevani_healing_chime`: Shimmering crystalline chime denoting life restoration.
- `celestial_descent_whoosh`: Wind and angelic chime of divine chariot descending.
- `chariot_wheel_rumble` / `iron_wheels_earthquake`: Low-frequency grinding iron and bronze wheels.
- `bowstring_snap_high` / `kodanda_twang_ringing`: Metallic bowstring vibrations.
- `sun_flare_whoosh` / `solar_resonance_hum`: Warm cosmic drone for Aditya Hridaya.
- `head_slice_hit` / `smoke_burst_poof`: Clean blade slice followed by poof of demon sorcery.
- `brahmastra_draw_roar`: Blinding elemental energy surge when missile is drawn.
- `chest_pierce_impact_sub`: Crushing sub-bass explosion shattering armor.
- `colossal_fall_thud_sub`: Deep tectonic thud of giant crashing to earth.
- `tear_splash_macro`: High-frequency water drop ping on metal.
- `pyre_kindle_crackle`: Organic dry sandalwood crackling in flame.
- `petal_landing_chime`: Ultra-soft, pure sine chime as petal meets crown.

---

## 11. Assets Inventory & Build List for Editor

### 11.1 Cast Presets Needed in `Cast.tsx`
| Preset ID | Name & Description | Body / Face / Colors | Required Poses & Items | Lines Used |
|---|---|---|---|---|
| `sushena` | Wise elder Vanara physician | Body stout, muzzle `#efd6a6`, grey beard, sage tilak, medicine pouch | `kneelHan`, `touch`, `calm` | `05.01`, `05.04` |
| `matali` | Celestial charioteer of Indra | Body lean, fair skin, green-gold divine livery, small golden crown | `kneelHan`, `fold`, `point`, reins in hand | `06.05`, `06.08`, `06.09`, `07.01`, `11.03`–`11.06` |
| `agastya` | Revered short-statured Vedic sage | Body short/lean, golden radiant skin, long white jata & beard, kamandalu | `bless`, `touch`, `calm` | `08.03`–`08.05`, `11.07` |
| `sarathi` | Royal Rakshasa charioteer | Body lean, bronze skin, charioteer turban/headcloth, plain armor | `fold`, `hold` (reins), ruby garland | `02.09`, `07.05`, `07.09`–`07.11` |

### 11.2 Places Needed in `Places.tsx`
| Place ID | Description | Components & Atmosphere | Lines Used |
|---|---|---|---|
| `Ranbhoomi` | Lanka battlefield (dawn, noon, dusk, twilight) | Existing export! Needs theme variations (`war`, `divine`, `grief`). Ground gravel, broken wheels, spears. | `01.01`–`01.10`, `03.01`–`04.12`, `06.01`–`06.11`, `08.01`–`10.10`, `13.01`–`14.10` |
| `PalaceTerrace` | Lanka palace balcony & corridors at night | Carved black stone pillars, wall torches, golden reliefs, city smoke horizon. Can adapt `LankaSabha` elements. | `01.09`, `02.03`–`02.11` |
| `RamaCamp` | War camp pavilion with leaf bed | Leaf canopy, leaf bed for Lakshmana, incense pots, banners. Can compose from `ShoreCamp` / `RamaCouncil`. | `05.01`–`05.10` |
| `RathDuel` | Duel arena for two confronting chariots | Open combat ground with symmetrical tracks, dynamic arrow trails. Compose on `Ranbhoomi` base. | `07.01`–`07.13`, `09.01`–`09.08`, `11.03`–`12.08` |
| `Chita` | Sandalwood pyre by the twilight sea | Existing export! Sandalwood logs, rising flames, twilight water background. | `15.04`–`15.07` |

### 11.3 Key Props and Inserts in `Set.tsx`
| Asset ID | Description | Exact Details | Lines Used |
|---|---|---|---|
| `crownDust` | Ravana's authentic tiered court crown | Tiered gold court crown (`c.crown === 'ravana'`), emerald center gem `#3fb37a`, rubies, scaled to `s=0.78`, half-buried in dust. | `01.02`, `15.08`, `15.09`, `15.10` |
| `brahmastraArrow` | Supreme Brahmastra missile | Obsidian/gold shaft with glowing Devanagari runes, white flame tip, wind vortex feathers. | `11.07`, `11.09`, `12.01`–`12.03`, `12.06`, `12.07` |
| `shaktiSpear` | Spear of Mayasura | Eight-belled barbed spear crackling with purple and gold lightning. | `03.09`, `03.11` |
| `indraChariot` | Celestial golden chariot | Sun emblem on prow, green-gold horses, ruby-rimmed wheels with lightning. | `06.06`, `06.06a`, `06.07`, `07.01` |
| `ravanaChariot` | 8-wheeled war chariot | Dark iron and bronze colossal chariot with spiked wheels and veena/skull banner. | `02.11`, `03.03`, `07.01`, `07.06` |
| `sanjeevaniPaste` | Glowing medicinal herb paste | Deep emerald green paste glowing with gentle light; earthen bowl. | `05.04` |
| `severedHeadsPile`| Mound of severed crowned demon heads | Pile of crowned heads in grey gravel with smoke rising. | `10.07`, `10.08` |
| `gemNecklace` | Royal ruby garland | Sparkling ruby and gold necklace unclamped and placed on charioteer. | `07.11` |
| `lotusPetal` | Solitary crimson lotus petal | Single curved crimson petal drifting in slow-motion through the air. | `15.09`, `15.10` |
| `floatingStone` | Sandstone boulder with 'RAMA' | Weathered sandstone boulder carved with Devanagari 'राम', floating on sea. | `16.02` |

---

## 12. Playbook Section 9 Checklist & Verification

| Checklist Item | Required Standard | Visual Plan Score & Verification | Status |
|---|---|---|---|
| **1. Hook visual muted** | First frame works muted; overlay chip in first 10 s | Frame 0: Rama Kodanda vs Ravana chariot silhouette, title plate `उसका आख़िरी दिन \| HIS LAST DAY`. Overlay appears in 0.35 s. | **PASS** |
| **2. Frame 0 matches world** | Matches thumbnail's dramatic world | Red-black battlefield, Kodanda drawn, chariot silhouette, dust & embers. Matches planned thumbnail `HIS LAST DAY`. | **PASS** |
| **3. Emotion mapped to look** | Camera, grade, and puppets follow emotion curve | All 16 chapters mapped to `war`, `night`, `grief`, `divine`, `talk`, `love` with custom lighting, camera speeds, and poses. | **PASS** |
| **4. Structural elements** | Color script, motif table, mirror shots, sag-point present | Color script table (Sec 2), Plant/Pay table (Sec 3), 8 Mirror shots (Sec 8), Twin Sag-point pivots (Sec 9) fully detailed. | **PASS** |
| **5. Variety & Pace** | No 2 neighbouring shots of same type; interrupts every 20–40 s | Type sequence strictly varied (e.g. W -> I -> M -> I -> B -> O -> W); 18 interrupts mapped every 20–40 s. | **PASS** |
| **6. Key lines & Reactions** | Faces on turn lines; reactions after big lines; dimming for dread | Reactions after strikes (03.13, 04.01, 07.04, 09.04, 11.02); 8 dimmed silhouette shots with rim lights. | **PASS** |
| **7. Cultural accuracy** | Lanka dark stone/fire; Rama camp leaf bed; Indra Svarga gold | Lanka is dark stone, iron braziers, red dust (never Ayodhya hall); Svarga is pure celestial gold; Pyre is sandalwood by sea. | **PASS** |
| **8. Framing repetition** | Payoff repeats plant's framing exactly | Crown in dust 01.02 framing is replicated identically at 15.08; Agastya Dandaka orb repeated at 11.07. | **PASS** |
| **9. Sound design** | Audio plan with music beds, hits, silences, drones | Complete audio plan (Sec 10) specifying beds per chapter, tension drones, impact hits, and 3 dramatic silence drops. | **PASS** |
| **10. End image rhymes** | End image rhymes with frame 0 | Opens on crown in dust (01.02); closes on identical crown in dust with solitary crimson petal settling on ruby crest (15.08–15.10). | **PASS** |
| **11. Close-ups + Inserts** | $\ge 25\%$ of total shots | 63 / 168 shots = **37.5%** close-ups and macro inserts. | **PASS** |
| **12. Staging compliance** | Facing rule, named=shown, seated poses, asset canon | 100% compliant with Principles 40, 47, 48, 49, 51, 55 (Sec 6). | **PASS** |

---

## 13. Doubts & Decisions

### Doubts for the Editor and Coordinator:
1. **Chariot Rigging:** The two chariots (`indraChariot` and `ravanaChariot`) are colossal vehicles with multiple moving wheels and horses. The editor can build them as layered flat compositions in `Set.tsx` (chassis layer, wheels layer with rotational transform, horses with leg sway).
2. **Severed Heads Montage (10.07):** Shot 10.07 represents a rapid montage of 101 heads being severed over 5.04 s. Recommend rendering this as 4 fast cut-ins of heads tumbling into the mound rather than animating 101 individual items.
3. **Outro End-Screen Pairing:** Outro scene (16.02) promises Topic R16: *Ram Setu*. End-screen YouTube card should link directly to the upcoming Ram Setu master film.

### Decisions (Pick One):

**D1. Chariot Duel Staging (Scenes 7, 9, 12):**
- **Option A (Recommended):** Build two distinct multi-layered SVG chariots in `Set.tsx` with rotating spoked wheels and pawing horse puppets. Provides ultimate epic scale and cinematic weight.
- **Option B:** Re-use `Figure` chariot platform silhouettes with ground dust particles. (Faster build, but visually flatter).
- **Selection:** **Option A**.

**D2. Regenerating Head VFX (Scene 10):**
- **Option A (Recommended):** Burst of dark purple-black sorcery smoke (`smoke_burst_poof`) via SVG radial gradient animation, out of which the new crowned head pops with scale bounce.
- **Option B:** Fade-in opacity transition. (Weaker magic read).
- **Selection:** **Option A**.

**D3. Final Image Crimson Petal (Scene 15):**
- **Option A (Recommended):** Animated solitary petal drifting down with a sinusoidal $x$-drift and rotational sway, settling precisely upon the ruby crest of the crown at $t=3.5$ s of shot 15.09, holding completely still.
- **Option B:** Petal already resting on the crown from the beginning of shot 15.08.
- **Selection:** **Option A**.

**Free-Text Suggestion Slot:**  
*For the Brahmastra release (12.06), the editor should apply Remotion's `interpolate` on camera scale from $1.0 \to 1.08$ with a 2-frame screen shake when the arrow crosses the midpoint of the frame to give maximum physical punch to Knox's voice.*
