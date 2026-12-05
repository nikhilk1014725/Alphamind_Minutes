# Maya visual grammar (v2): what the screen shows for each kind of line

Owner, 2026-11-18: make our agents work like Maya Effects.
**v2 (2026-11-28) — Full-Channel 51-Video Edition:** Verified across **all 51 videos** (**16 long-form, 35 Shorts**; **2,497 timed lines** via `~/.claude-tools/voice-analyze/analyze.py`, 3 frames/line at 15%/50%/88%, double-coded on 12 videos / 366 lines with 91% code and 85% relation agreement).
- Full 20-code catalogue & counts: `channel/creative/maya-study-2026-11-28/visual-catalogue.md` & `visual-counts.txt`
- Per-video line tables: `channel/creative/maya-study-2026-11-28/visual/<id>.md`
- Film & Short breakdowns: `channel/creative/maya-study-2026-11-28/analysis-films.md` & `analysis-shorts.md`

We copy the **grammar** (timing, literalism, staging, motion), never their drawings, puppets, or music. And where Leela owner rules differ (e.g., no flat silhouettes → use `dim`; film Frame 0 = mid-action hook before shloka), **Leela owner rules win**.

---

## 1. The core rule: one line, one literal visual beat
- **Literalism (`LIT`):** **92% of film lines** and **89% of Short lines** show *literally* what the words say (say "foot", show the foot; say "bow", show the bow). Decorative/mood-only shots (`MOOD` 1% films / 3% Shorts) and intentional contrast (`CONTRA` 0% / 1%) are rare and reserved for twists.
- **Change without hard-cutting:** Films average **10 picture-change beats/min** (`0.45` hard cuts/min); Shorts average **18 beats/min** (`1.5` hard cuts/min). A beat is a dissolve, slow push/pan, puppet gesture, orb opening, or new prop entering — almost never a jarring hard cut.
- **Allowed holds (`HOLD` 5% / 3%, 0-beat lines 28% / 17%):** Only on silence, grief, a held question face, a verse card, or a cosmic diagram being explained. Never let zero-beat stretches dominate (the slow explainers with 48-69% zero-beat lines sit at or below the channel median).

---

## 2. Timing rules (measured on 46 narrated 2026 videos)
1. **Change on the breath:** Land the visual beat in the pause between lines as the next line begins. Beats arrive within 0.6 s of line start on **26%** of film lines and **47%** of Short lines — jumping to **35%** (films) and **63%** (Shorts) when the line follows a pause > 0.6 s.
2. **The verb moves the puppet (`ACT`):** `ACT` is #1 in Shorts (**38%**) and tied #1 in films (**31%**). Start the physical gesture or movement on the verb itself, not before.
3. **Intense/loud lines get ONE big continuous move, not rapid cuts:** Lines tagged intense (3% films / 0% Shorts) have *fewer* separate beats (1.6 per 10 s vs 1.9 normal) but **nearly double the visual motion score** (13.8 vs 5.8): one sustained push, camera shake, shockwave, or blast, then hold.
4. **Soft lines keep gentle motion:** Soft lines (10-11%) average **2.1 gentle beats per 10 s** (small facial shifts, slow drifts, dimming) rather than a dead freeze.
5. **Name later, shadow first (`LEAD` 1%):** In hooks, show an unnamed person as a shadow/silhouette first before naming them (`ekg` 0:07-0:21 kick-shadow, `qO9` 30 s giant shadow, `2HDH` goat shadow). *(In our Leela builds, satisfy PRINCIPLES 51 by using `dim` 70% lit puppets or obscured framing rather than flat black silhouettes.)*
6. **Return to the opening picture at the answer:** When the hook's question is finally answered, bring back the exact opening tableau or symbol (`oGI` lake 1:25, `ekg` kick 11:56, `nwZ` pyre 16:25).
7. **Shorts: Do, don't talk + one home picture:** Top-third Shorts run **52% `ACT` / 24% `TWO`** vs bottom-third **30% `ACT` / 41% `TWO`**. Anchor each Short with one recurring "home" set (door, lake, twin thrones, moon window, parchment map) returning 2-4 times.
8. **Last line = curtains:** All 11 narrated 2026 films and 31 of 35 Shorts close curtains (`STAGE`) on the final image or cast. *(In our films, `ch_last` Binge-Bridge plays directly over the `LeelaOutro` end-screen frame with no goodbye words.)*

---

## 3. Script line → what the screen shows (20-Code Grammar)
| Script moment / line type | Visual Code | What Maya shows (with 2026-11-28 evidence) | Leela tool / rule |
|---|---|---|---|
| Physical action verb ("walk, bow, strike, fall, lift, fly") | `ACT` (31% / 38%) | Puppet performs the exact verb on the word; move starts on the verb | `<Actor moves=...>` / `MOVES` |
| Dialogue, curse, boon, debate between people | `TWO` (31% / 34%) | Two-shot facing each other; speaker lit or gesturing as quote starts | Facing slot logic (PRINCIPLES 47) |
| Key object carrying story meaning (lamp, bow, lotus, sandal, idol) | `SYMBOL` (19% / 20%) | Isolated object or motif repeated 2-4x across hooks (24-38%) & endings (29%) | Persistent motif prop |
| Scene opener / place word ("कैलाश।", "त्रेता में…") | `EST` (18% / 19%) | Dissolve or slow pan to wide layered set landing on the place word (`i60`, `T4RD`) | Set + `ThemeBackdrop` crossfade |
| Feeling in a face ("आंखें जल उठीं", "मुस्कुराए", question) | `CU` (14% / 20%) | Held close-up on face; expression shifts on the feeling word | Camera push + face `mood` + spotlight |
| Unnamed hook figure, war/killing, ghosts, inner conflict | `SIL` (9% / 14%) | Shadow-play screen (`nwZ` 4:47, 7:49), wall shadow (`fJ5p` 0:58), or dual inner ghosts (`_mPAN` 6:28) | **Leela rule 51:** use `dim` (~70% lit) puppet, never flat black fill |
| Court, army, council, villagers | `CROWD` (8% / 7%) | Wide short group tableau (varied poses, no identical clones) | Named cast presets (`Cast.tsx`) |
| Shloka, title banner, chapter/kanda label | `TEXT` (7% / 5%) | Devanagari verse card with English gloss held 5-15 s; small Kanda cards (`ajB2`) | Shloka card (films: at 0:10-0:25, after hook) |
| Big abstract idea ("ब्रह्मांड", "तीनों लोक", golden egg) | `COSMIC` (6% / 4%) | Literal diorama (stacked worlds, cosmic ocean, yuga bull losing legs `IWAi`) — slow drift, keep rare in films | Custom diorama set |
| Small act with huge result / key detail (toe, sole, tear, arrow tip) | `MACRO` (6% / 7%) | 1-2 s extreme close insert, then cut/pull to wide result (`qmWd` carved bow 0:37, `nwZ` toenail 1:44) | Extreme close-up framing |
| Backstory / prophecy / wish ("कभी…", "तेरी लंका…") | `ORB-M/F/D` (6% / 4%) | Glowing circular window beside speaker (memory/future/dream) or sepia/smoky stage shift (`_mPAN` 3:22) | `Orb` (`Set.tsx`) |
| Curse spoken, weapon impact, divine burst | `SHOCK` (4% / 4%) | Flash, shockwave rings, or rare mid-line hard cut (`fJ5p` 1:03 curse swirl, `nwZ` 11:29 fire pillar) | Ring animation + shake |
| Proscenium opening / closing, cast lineup | `STAGE` (3% / 9%) | Red curtains frame story/outro (`LeelaOutro`, `LeelaShortOutro`); **note:** films open on Frame 0 action hook | `Bookends.tsx` |
| Death, silence, regret ("रावण गिरा।", "चुप रहा।") | `GRIEF` (3% / 3%) | Still, low light, fallen/seated small figure, dust floats, 0-1 beats (`nwZ` 2:23, 9:09) | `grief` theme + spotlight |
| Duration ("हज़ार बरस", "14 साल", fortnights) | `TIME` (3% / 4%) | Sun-moon arc on strings (`oGI`, `JAGw` 4:42), moon-phase arc (`fJ5p` 2:00), time-spiral dial (`JAGw` 1:18) | Animated sky props / dial |
| Explicit number ("27 बहनें", "100 बार", "8 पुत्र") | `COUNT` (2% / 3%) | Figures/items multiplied or repeated on beat (`fJ5p` 27 sisters, `ovn2` eggs, `_mPAN` cradles) | Repeated prop/figure stagger |
| Payoff of prior curses / list of avatars or abodes | `MEDAL` (2% / 1%) | Ring or arched wall of small glowing icons lighting one by one (`i60` curses, `Uxgg` 11 abodes, `JAGw` 17:41) | `Orb` ring / alcove wall |
| Source citation / frame story ("वाल्मीकि कहते हैं…") | `SOURCE` (2% / 2%) | Author writing (`qmWd` bow relief) or recurring frame-story fire circle (`_mPAN` 3x) | Sage + frame set |
| Travel / route ("अयोध्या से लंका तक") | `MAP` (1% / 4%) | Tabletop/parchment map with glowing/dashed route line flying between labels (`ajB2` 1.87M) | Map + route line |
| Rare special devices (<1%) | `TRANS` / `POV` / `SPLIT` | Morph in place (`T4RD` 0:50 Shesha→Lakshmana), cloth-mesh `POV` (`nwZ` 2:06), split eras | Crossfade / overlay |

---

## 4. Target Visual Mix & Frame Rules
- **Target picture-type mix (Films / Shorts % of lines; one line may hold up to 3 codes):**
  `ACT` 31/38% · `TWO` 31/34% · `SYMBOL` 19/20% · `EST` 18/19% · `CU` 14/20% · `SIL` (Leela `dim`) 9/14% · `CROWD` 8/7% · `TEXT` 7/5% · `COSMIC` 6/4% (near 0% in top films) · `MACRO` 6/7% · `ORB` 6/4% · `SHOCK` 4/4% · `STAGE` 3/9% · `GRIEF` 3/3% · `TIME` 3/4% · `COUNT` 2/3% · `MEDAL` 2/1% · `MAP` 1/4%.
- **Depth & lighting:** 3-4 layered stage flats (sky, hanging sun/moon/clouds on strings, far architecture/hills, mid props, ground band, large cast filling 40-70% of height). Warm back-glow on every character and orb; floating dust; vignette; paper grain; night scenes in warm-brown/indigo, never flat black.
- **Colour tagging:** Keep fixed distinct palettes/props on easily confused pairs (e.g., `T4RD` white Shesha vs green Vasuki; `3nSA` purple Rahu vs blue Ketu; `misf` gold Lanka vs blue Kailash).
- **Subtitles:** Short English phrase at a time, small caps, one key word coloured; safe-zone ≥ 260 px from bottom in 9:16 Shorts.
- **Frame 0 (Leela owner rules win):** Films open directly on the most intense mid-action hook (`0:00-0:10`, never closed curtains or language-menu UI), followed by the shloka card (`0:10-0:25`). Shorts open with Frame 0 = large characters + readable title.
