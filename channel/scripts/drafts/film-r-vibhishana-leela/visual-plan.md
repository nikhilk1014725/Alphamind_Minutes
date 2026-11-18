# Visual plan: film-r-vibhishana-leela (Vibhishana, Leela remake)

Visual director, text only, 2026-11-18. Nothing rendered, voice and script untouched. Owner talk is Hinglish, this file is English (agent file).

**Inputs (read only):** `channel/scripts/film-r-vibhishana-leela.json` (179 lines, 16 scenes), `draft.md`, `verdict.md`, `studio/public/film-r-vibhishana-leela/timeline.json` (line times, 670.9 s of voice, file 672.3 s, then LeelaOutro 15 s). Rules: CLAUDE.md Leela standard, PRINCIPLES 38-46, `leela-style-guide.md`, `maya-visual-grammar.md`, `visual-direction-playbook.md`. Machine-readable twin: `shots.json` (line id -> shot).

## 0. Summary (verdict first)

- **Plan is complete: 179 line shots in 107 camera holds, plus the 15 s outro shot.** Every line has its own visual beat. Frame 0 = both brothers + title plate. Four shloka cards (01.00a, 07.08, 08.03, 13.13) carry Devanagari + English meaning (word-by-word gloss from 07.08).
- Type mix: {'S': 26, 'W': 33, 'I': 47, 'C': 26, 'M': 37, 'B': 1, 'O': 9}. Close-ups + inserts = 41% (need 25%+). Orbs: 9. Mirror shots: 7.
- **Buildable now** with Places.tsx (SABHA, CAMP, DUSK, COUNCIL) and Cast.tsx: roughly 60% of the film. **Missing:** 5 places (yajnashala, dove tree, Nikumbhila, ranbhoomi, chita), 5 new cast presets, 3 creatures (dove, jackal, grey elephant), 5 poses, 14 props/inserts and 3 orb contents (hands+thread macro and diya macro matter most; list in section 9).
- Camera: slow holds. Hold = 6-10 s where the lines allow it; many lines are only 2-3 s, so one camera move carries 2-4 lines and each line gets a new beat inside the move (element appears, light shifts, orb opens, mood change, object cut-in). Longest holds are the four chants (16-17 s), each split into 2-3 camera moves (`sub_holds`).
- **Doubts for the owner are in section 10** (frame 0 vs the script's 'black frame', the ch03 'night' theme on a dawn scene, new assets budget).

## 1. How to read the shot table

Columns: `id` (line id) / `t` (screen start-end s, tiles the film with no gaps; voice times are in `shots.json`) / `hold` (camera move id, same id = one continuous camera move) / `type` (W wide, M medium, C close-up, I insert, S silhouette/dark, B split/black, O orb) / `place + theme` (theme comes from the script; **NEW PLACE NEEDED** = not in Places.tsx) / `cast + pose, mood` (`talk` = mouth moves; a preset marked NEW does not exist yet) / `camera` / `beat` (what is new on the screen for this line) / `text` (on-screen overlay, 4 words or fewer, Devanagari and English; subtitles in English run under every line and are not listed).

Places: `SABHA` = `LankaSabha` (Ravana at `SABHA_SEAT`), `CAMP` = `ShoreCamp` (`CAMP_FIRE`), `DUSK` = `SeaDusk` (open air for hovering figures), `COUNCIL` = `RamaCouncil` (`COUNCIL_SEATS`, 8 seats). `INSERT` = macro crop on a ThemeBackdrop of the line's theme with a prop on it. Pose ids are `Figure.tsx` names (`stand, bless, bow, fold, point, hold, sit, walk, proud, angry, think`); `kneel`, `pranam`, `lie`, `touch`, `coverMouth` are new (section 9).

## 2. Colour script and effects (per chapter)

Actual start/end from the timeline (the script's chapter list times are estimates).

| Ch | Title | Start-end | Theme(s) | Emotion | Place(s) | Effects mix | Hand-off picture (last shot) |
|---|---|---|---|---|---|---|---|
| ch01 | भोर की सभा \| Court at Dawn | 0:00.0-1:01.6 | talk+night | authority vs truth | SABHA | lamp glow, embers, gold dust, light shafts | pull back into night: "एक रात पहले" (flashback to the Night Plea) |
| ch02 | रात की विनती \| The Night Plea | 1:01.6-1:53.2 | talk | lonely courage | SABHA (night) | torch flicker, smoke curls, drift of dust | smoke curls up from the lamp (insert) -> dawn shaft opens ch03 |
| ch03 | भोर के अपशकुन \| Omens at Dawn | 1:53.2-2:36.3 | night | dread (omens) | NEW yajnashala + SABHA | black smoke, dawn shaft, crow/jackal silhouettes | his hand pushes the carved door: opens onto the full court (cut mid-action) |
| ch04 | रावण के शब्द \| Ravana's Words | 2:36.3-3:15.6 | war | rage | SABHA | red-black sky, embers, screen shake on the loudest word | "वह वाक्य सुनकर सभा सन्न रह गई" -> hold on silent faces, then his hand closes on the mace |
| ch05 | आसमान की उड़ान \| Into the Sky | 3:15.6-3:56.4 | war | grief, then flight | SABHA + DUSK + CAMP | pink dawn, shadow noose, spotlight on face | five specks over the dark sea -> shore camp wide (new place) |
| ch06 | किनारे पर पाँच परछाइयाँ \| Five Shadows over the Shore | 3:56.4-4:38.8 | war | suspicion | CAMP + DUSK + COUNCIL | copper dusk, tree-spears, torch flare | orb opens: a tree, a hunter (question: why does Rama tell a dove story?) |
| ch07 | कबूतर और शिकारी \| The Dove and the Hunter | 4:38.8-5:40.5 | divine | mercy, the vow | NEW dovetree (orb) + COUNCIL | rain lines, sepia orb edge, marigold card, incense smoke | smoke from incense -> shloka card; closes on "चाहे वह शत्रु ही हो" (eyes) |
| ch08 | रावण भी आए तो \| Even Ravana Himself | 5:40.5-6:25.2 | divine | welcome, relief | COUNCIL + CAMP + DUSK | halo disc + gold sparkle, glowing word on card | Sugriva bowing; far lights, the unheard vow drifts to Lanka |
| ch09 | सागर का जल \| Sea Water | 6:25.2-7:25.4 | love | belonging, crown | CAMP | dawn pink, petals, sea foam, gold line from the vow | "पर लंका अब भी रावण की थी" -> far lights (question for ch10) |
| ch10 | रात का सवाल \| The Question in the Night | 7:25.4-7:41.1 | night | doubt | CAMP | indigo night, stars, tide shine | tide draws back; silence -> Nikumbhila (new place and time) |
| ch11 | निकुंभिला \| Nikumbhila | 7:41.1-8:21.9 | war | quiet guilt | NEW nikumbhila + CAMP | black grove, single ember, torch red-gold | Vibhishana alone at the edge of the firelight -> ruined field wide |
| ch12 | गिरा हुआ राजा \| The Fallen King | 8:21.9-8:55.4 | war | aftermath | NEW ranbhoomi | ash, red sun, quiet; no shake | his feet stop; dust settles -> kneeling wide |
| ch13 | मैंने कहा था \| I Told You | 8:55.4-10:14.6 | grief | grief, forgiveness | NEW ranbhoomi | blue mist, falling ash, lone lamp, soft gold light | gold light falls on the fallen king -> sandalwood pyre wide |
| ch14 | चिता \| The Pyre | 10:14.6-10:41.2 | grief | release | NEW chita | mist, sandalwood flame, orange mourner light | merged hands glow -> five silhouettes walk back across the dawn |
| ch15 | कलंक कौन \| The Closing Truth | 10:41.2-11:06.1 | love | the closing truth | DUSK + SABHA + inserts | soft pink-gold, twin lamps | two cupped hands + diya, hold -> a battlefield sunset |
| ch16 | अगली कथा \| Next Story | 11:06.1-11:12.3 | night | hook to next film | NEW ranbhoomi | violet sunset, long ten shadows | crown and arrow; voiced LeelaOutro closes the curtains |

Theme changes blend ~1 s (cross-fade two backdrops) at each chapter start and at the turns marked in the table. Close-ups always darken the edges (spotlight), whatever the theme. Effects never cover a face. Backgrounds carry 3-5 traditional elements (jharokha, carved pillars, diyas, torans, marigold borders, bells, incense) mixed differently per chapter: SABHA = pillars + hanging lamps, COUNCIL = kusha seats + sacred fire, CAMP = torch + flags, DUSK = copper clouds, new places must follow the same rule.

## 3. Motif table (plants and payoffs repeat the same framing)

| Motif | One recurring picture | Plant | Pay / echo | Rule |
|---|---|---|---|---|
| **Joined hands + sacred thread** (carries the film) | tight macro crop of anjali on the wrist, thread visible | 01.00a frame 0, 01.04 | 02.09, 05.01, 08.08 (feet of Rama), 13.04, 14.04, 14.06-14.08 (merge), 15.06 (cupped around the diya) | same crop and light every time; the thread is the audience's anchor |
| **Lamp (diya): dark vs lit** | bronze lamp macro | 01.00a hook lamp, 02.14, 05.09 (unlit on the doorstep) | 07.10 (steady), 13.13 (lone lamp), 15.02, 15.04, **15.06-15.07 final image: lit diya in the two hands** | the lamp that went out on the doorstep is lit in the last image |
| **Flame: smoke vs upright** | pyre flame | 03.04 (black smoke), 01.10 teaser | 14.03 (straight gold flame), 02.10-02.11 and 13.03 (three flames) | same framing at 03.04 and 14.03 |
| **Three times / the flames** | row of flickers | 02.10 | 13.03 (goes out one by one) | same row |
| **Five, then four** | five silhouettes in the sky | 05.08, 06.03 | 08.09 (four bow), 15.01 (five walk back) | same camera angle for 05.08 and 15.01 |
| **The gate on the map** | gold gate marker | 04.07 | 09.11-09.12 | same top-down framing |
| **Crown on a rock** | crown beside fallen bow | 06.09 | 10.02 | same framing |
| **The unheard vow** | one gold dot drifting to Lanka | 08.06 | 13.16 (lands on Ravana's chest) | the dot is the same size and colour |
| **Empty throne / crown in dust** | Ravana's throne | 02.13 | 15.05, 16.02 | end image rhymes with frame 0 (throne, brothers) |

**End image rhymes with frame 0:** frame 0 = Ravana + Vibhishana facing; the last story image 15.06 = the same Vibhishana's hands alone with a lit diya, then 15.05's empty throne (the court from frame 0).

## 4. Frame 0, the shloka opening and the first 15 s (second by second)

The script note for 01.00a says 'Black frame, one oil lamp lights'. The owner rule (PRINCIPLES 43) says frame 0 = characters + title, and the 01.02 note says 'frame 0 shows Vibhishana and Ravana facing each other'. **Plan: frame 0 is the tableau; the lamp lights over it.** (Decision 1.)

| Seconds | Screen | Sound |
|---|---|---|
| 0.00-0.35 | **Frame 0 (cover): Ravana on the throne, ten heads, pointing; Vibhishana, hands joined, thread on wrist; title plate 'विभीषण \| VIBHISHANA' on top; SABHA, theme talk.** Gold back-glow on both. | room tone only |
| 0.35-2 | The tableau dims to a warm silhouette. ONE oil lamp lights in the foreground (the hook lamp). | chime (lamp), chant starts on 0.35 |
| 2-7 | Verse line 1 (Devanagari, gold) floats up over the dark court, each word glows as chanted. Camera: very slow push, 2%. | Knox chant |
| 7-14 | Verse line 2 floats in. Camera pushes toward the lamp and the two joined hands (they come into focus under the verse). No gloss yet (plant for ch07). | chant |
| 14-16.9 | Verse holds; marigold border closes in; the lamp steadies. Small ref line 'Valmiki Ramayana, Yuddha Kanda 6.18.33' and the English meaning under it. | chant ends, 1 s silence |
| 17.5 | Wide of the sabha opens (01.02): the film starts. | drone enters |
Why this works muted: Ravana pointing at a man with joined hands, big title, an oil lamp. Frame 0 matches the thumbnail ('कलंक कौन?', Ravana's pointing hand over Vibhishana's joined hands).

## 5. Shot table (line by line)

### ch01: भोर की सभा | Court at Dawn  (0:00.0-1:01.6, talk, night)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 01.00a | 0.0-17.5 | H01 | S | SABHA / talk | ravana:sit,angry; vibhishana:fold,calm | 0-0.35 s frame 0 cover: title plate + both brothers large. Then slow push-in 16 s, tableau dims to silhouette | 0-0.35 s frame 0 = Ravana (throne) and Vibhishana (joined hands) facing each other, title plate 'विभीषण / VIBHISHANA' on top; 0.35 s tableau dims to warm silhouette, ONE oil lamp lights in the foreground (hook lamp); 0.35-7 s Devanagari verse line 1 floats up in gold over the dark court, word glows as chanted; 7-14 s line 2 floats in, camera pushes toward the lamp and the two hands; 14-16.9 s verse holds, gloss NOT shown (plant for ch07), marigold border closes in **[holds: 0.0-8.7, 8.7-17.5 s]** | सकृदेव प्रपन्नाय… (Devanagari verse) + ref line 'Valmiki Ramayana, Yuddha Kanda 6.18.33'; English meaning small under it (cap). Gloss word-by-word held for 07.08 |
| 01.02 | 17.5-19.9 | H02 | W | SABHA / talk | ravana:sit,angry; vibhishana:fold,calm; courtier:stand,calm | Wide, slow push from far back; hold ~4.8 s | Establishing wide of the sabha: carved black pillars, hanging lamps, dawn light through a jharokha; courtiers line both walls | भोर की सभा / Court at Dawn + लंका की सभा |
| 01.03 | 19.9-22.8 | H02 | W | SABHA / talk | same | cont. (H02): Same push continues; light shaft sweeps the floor | NEW element on the beat: a pale dawn light shaft from the jharokha slides across the carpet to Vibhishana's feet; dust turns gold; lamp flames lean | भोर |
| 01.04 | 22.8-25.8 | H03 | I | INSERT / talk | vibhishana:fold,calm (hands only) | Macro crop on the hands, tiny push-in | Joined hands (anjali) fill frame, sacred thread (raksha sutra) on the wrist, lamp-glow on the knuckles; the thread is the object that returns at 08.08, 14.04, 14.06, 15.06 | none (silent punch) |
| 01.05 | 25.8-30.2 | H04 | S | SABHA / talk | ravana:sit,proud (silhouette); courtier shadows | Static, 1% drift; pull-back 3 s | Ravana's ten-headed silhouette on the golden throne, ten shadow-heads climb the wall behind him, throne gold stays lit | - |
| 01.06 | 30.2-33.2 | H05 | C | SABHA / talk | ravana:sit,angry,talk (profile close) | Camera cuts to profile close-up, slow push | Ravana's mouth in profile, he speaks; red embers rise from his breath into the dark; spotlight edges | - |
| 01.07 | 33.2-37.3 | H06 | M | SABHA / talk | ravana:sit,angry,talk; vibhishana:fold,sad | Medium, push toward the pointing hand | Ravana leans forward, pointing hand fills the left; his huge shadow falls over Vibhishana (small, right); hit on the word 'कलंक' | तू कुल पर कलंक है |
| 01.08 | 37.3-41.6 | H07 | C | SABHA / talk | vibhishana:fold,calm | Close-up, very slow push; no cut | Vibhishana's face steady, not flinching, lamp-glow under the jaw, eyes open to camera (mirror shot 1) | - |
| 01.09 | 41.6-43.9 | H08 | B | SABHA / talk | ravana (dark) / vibhishana (lit) | Split frame, wipe from centre line | Split frame: left Ravana's dark throne, right Vibhishana's lit face; the dividing line glows gold; question hangs | कलंक कौन? |
| 01.10 | 43.9-48.3 | H09 | I | INSERT / talk | none | Insert, slow push | A flame touching sandalwood logs, no face, no body: a teaser of the pyre (paid at ch14); flame is gold, smoke thin | - |
| 01.11 | 48.3-51.6 | H10 | W | SABHA / talk | ravana:sit,angry; vibhishana:fold,calm | Pull-back from the court, night closing in; vignette tightens | Pull back to a wide; torches come on, sky outside the jharokha darkens: night closing in | - |
| 01.12 | 51.6-55.1 | H11 | O | SABHA / night | vibhishana:fold,sad (small, left) | Orb opens at right of Vibhishana, slow push into the orb | Memory orb (sepia): a dark grove, a banyan tree, a fallen figure (Indrajit) in silhouette; orb pops in with a soft ring | पिछली कथा |
| 01.13 | 55.1-57.7 | H11 | C | SABHA / night | vibhishana:calm (face) | cont. (H11): Orb dissolves into the face; push to close-up | Memory orb dissolves INTO Vibhishana's face: the grove's glow becomes the lamp-glow on his cheek; eyes open to camera | - |
| 01.14 | 57.7-61.6 | H12 | M | SABHA / night | vibhishana:stand,sad | Medium, push-in 8% | Vibhishana medium shot, lit by a flickering fire from below, a half-shadow behind him (Ravana's throne); hold on the name | विभीषण |

### ch02: रात की विनती | The Night Plea  (1:01.6-1:53.2, talk)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 02.01 | 61.6-61.9 | H13 | W | SABHA / talk | none (empty first) | Wide establish, slow pan L→R | Night court wide: torches, smoke curling to the beams, thrones in shadow, ministers entering as silhouettes; theme stays talk | रात की विनती / The Night Plea |
| 02.02 | 61.9-64.6 | H13 | W | SABHA / talk | courtier:sit,calm | cont. (H13): Pan continues | Pan finds the ministers' row, lamps lit one by one; timestamp lamp 'एक रात पहले' appears as floating Devanagari | एक रात पहले |
| 02.03 | 64.6-67.2 | H14 | S | SABHA / talk | courtier:stand (silhouettes, fists up); ravana:sit (dark, back) | Static low angle | Shadow figures with raised fists against the lamps; Ravana's throne dark at the back, hit on the loudest fist | - |
| 02.04 | 67.2-73.1 | H14 | M | SABHA / talk | courtier:sit,smile,talk; prahasta:stand,smile,talk | cont. (H14): Medium pan across three ministers | Ministers laughing, one slaps his thigh; a second points at a tiny drawn bow ('राम वनवासी') on the wall | - |
| 02.05 | 73.1-79.0 | H15 | O | SABHA / talk | ministers (small) | Orb pops over the ministers, push into the orb | Memory orb: Hanuman's blazing tail over Lanka's rooftops, rooftops lit orange; orb rim red-gold | एक वानर |
| 02.06 | 79.0-81.4 | H15 | W | SABHA / talk | courtier:stand,smile; vibhishana:stand,calm | cont. (H15): Tilt down to Vibhishana (hold) | The laughter peaks; camera finds Vibhishana, the only one not laughing, centre of frame, lamp light on his face | - |
| 02.07 | 81.4-83.5 | H16 | M | SABHA / talk | vibhishana:stand,calm (rising); courtier:sit,smile | Tilt up with him as he rises | One figure rises among seated ones, only his face lit, the others dim | - |
| 02.08 | 83.5-87.7 | H16 | C | SABHA / talk | vibhishana:stand,calm,talk | cont. (H16): Close-up, push 6% | His face close-up, calm, head up, eyes open to the throne; speaks | - |
| 02.09 | 87.7-91.0 | H17 | I | INSERT / talk | vibhishana:fold (hands) then open palm | Insert, hands, then tilt to open palm | Joined hands (thread on wrist), then an open palm turns toward the throne; Devanagari line floats | सीता को लौटा दीजिए |
| 02.10 | 91.0-93.9 | H17 | I | INSERT / talk | none | cont. (H17): Static insert, flicker | A row of flame-flickers appears one by one, one for each time he said it (number made visible) | - |
| 02.11 | 93.9-96.1 | H17 | I | INSERT / talk | none | cont. (H17): Push-in to the last flame | The flames merge into ONE flame that stands upright and still | - |
| 02.12 | 96.1-100.2 | H18 | W | SABHA / talk | ravana:sit,calm (silent) | Pull-back, wide; people leave | Ravana silent on the throne; the hall empties from both walls as ministers file out; one lamp burns low in the foreground | - |
| 02.13 | 100.2-102.0 | H18 | S | SABHA / talk | ravana:sit (dark) | cont. (H18): Hard cut to static | Frame of the empty throne: pillars, a single lamp, dust still; music drops to silence | - |
| 02.14 | 102.0-104.4 | H19 | M | SABHA / talk | vibhishana:sit,sad | Slow push, low light | Night: Vibhishana sits by a lamp, his huge shadow on the wall behind; eyes open, awake | - |
| 02.15 | 104.4-107.9 | H19 | M | SABHA / talk | vibhishana:think,calm | cont. (H19): Drift right 5% | He thinks; the wall shadow shifts, the lamp flame bends once | - |
| 02.16 | 107.9-113.2 | H20 | I | INSERT / talk | none | Insert, tilt up following smoke | A bronze lamp, black smoke curls up (insert); the smoke forms the shape of a bird that flies off (the omens are coming) | संकेत |

### ch03: भोर के अपशकुन | Omens at Dawn  (1:53.2-2:36.3, night)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 03.01 | 113.2-114.5 | H21 | W | NEW PLACE NEEDED: yajnashala / night | none | Wide establish, push through the carved window | Dawn light through a carved jali window into the yajnashala, theme night with a gold dawn shaft | भोर के अपशकुन / Omens at Dawn + भोर के अपशकुन |
| 03.02 | 114.5-116.1 | H21 | W | NEW PLACE NEEDED: yajnashala / night | pandit:sit,calm | cont. (H21): Pan down to the altar | Floating label; the camera slides down to the hawan kund and the priests | यज्ञशाला |
| 03.03 | 116.1-120.3 | H22 | M | NEW PLACE NEEDED: yajnashala / night | pandit:sit,calm,talk; vasishtha:sit,calm | Medium, pan L→R across the priests | Brahmins at the fire altar, brass bells, curd and flower bowls; they pour ghee into the fire | - |
| 03.04 | 120.3-123.8 | H22 | I | INSERT / night | none | cont. (H22): Insert, tilt up | The hawan kund throws black smoke, not flame (insert), smoke spreads across the frame; thud hit | - |
| 03.05 | 123.8-128.6 | H23 | M | NEW PLACE NEEDED: yajnashala / night | elephantLanka:stand; ashva:stand | Pan L→R, 8 s hold | An elephant turns away from its keeper, then a horse's wet eye in close-up (macro of the eye); the keeper's hands drop the goad | - |
| 03.06 | 128.6-133.5 | H23 | S | NEW PLACE NEEDED: yajnashala / night | crow (many); jackal | cont. (H23): Tilt up to the roofs | Crow silhouettes shriek on tiled roofs, a jackal howls on a wall in broad daylight (sun disc pale) | - |
| 03.07 | 133.5-137.5 | H24 | I | INSERT / night | none | Insert, static | A spear clatters on stone from a rakshasa's hand, rolls out of frame (insert); sting | - |
| 03.08 | 137.5-140.8 | H25 | M | SABHA / night | vibhishana:fold,sad (bowing); ravana:sit,angry (back to camera) | Over-shoulder from behind Ravana | A bow, forehead near the floor (Vibhishana touches the ground before his brother), Ravana seen from behind; the thread on the wrist shows | - |
| 03.09 | 140.8-145.0 | H25 | M | SABHA / night | courtier:stand,sad x3 (heads down) | cont. (H25): Pan along the row | Row of ministers looking at the floor, one empty seat among them (Prahasta's); no one speaks | सब चुप हैं |
| 03.10 | 145.0-146.8 | H26 | S | SABHA / night | ravana:sit,smile,talk | Static, hit on 'हँसा' | Ten shadows laugh on the wall, shaking, while Ravana's body stays still | - |
| 03.11 | 146.8-149.2 | H26 | M | SABHA / night | ravana:sit,smile,talk; vibhishana:fold,calm | cont. (H26): Medium, hold | Ravana laughing, hand on the armrest; Vibhishana small in the foreground, eyes open to camera | मुझे किसी का डर नहीं |
| 03.12 | 149.2-152.0 | H27 | W | SABHA / night | vibhishana:walk,sad | Wide track behind him | Vibhishana's back walking out, one lamp on each landing, light fading with each step | - |
| 03.13 | 152.0-154.1 | H27 | I | INSERT / night | vibhishana:stand (hand only) | cont. (H27): Insert, push on the door | His hand on a carved door, pushing it open, thread on the wrist | - |
| 03.14 | 154.1-156.3 | H27 | M | SABHA / night | vibhishana:stand,calm | cont. (H27): Door swings open, light floods in | The door opens from the dark side onto the lit court: courtiers turn to see him coming back; theme cuts to war on next shot | - |

### ch04: रावण के शब्द | Ravana's Words  (2:36.3-3:15.6, war)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 04.01 | 156.3-157.7 | H28 | W | SABHA / war | ravana:sit,angry; vibhishana:stand,calm; courtier:stand,calm x4 | Wide, push-in; sudden hard theme cut to war | The full court, courtiers lining both walls, red-black sky in the jharokha | रावण के शब्द / Ravana's Words |
| 04.02 | 157.7-159.2 | H28 | S | SABHA / war | same | cont. (H28): Push continues | Torches flare one by one around the full court; every head turns to the throne | भरी सभा |
| 04.03 | 159.2-160.9 | H29 | C | SABHA / war | ravana:sit,angry (eyes) | Extreme close-up on eyes | Ravana's eyes in close-up, red glow starting in the iris | - |
| 04.04 | 160.9-164.3 | H29 | C | SABHA / war | ravana:sit,angry | cont. (H29): Pull back to full face | Embers drop INTO his eyes and burn; red light washes the pillars | - |
| 04.05 | 164.3-168.2 | H30 | M | SABHA / war | ravana:sit,angry,talk | Medium, slow push | Ravana leans forward, voice low and dangerous, hand on the armrest; a black cobra shadow slides across the dais | - |
| 04.06 | 168.2-175.3 | H30 | C | SABHA / war | ravana:sit (hand) | cont. (H30): Insert on hand | Close on his hand tightening on the throne arm, knuckles pale; gold glints on the rings | - |
| 04.07 | 175.3-180.3 | H31 | I | INSERT / war | none | Top-down on the table | A map of Lanka on a table, one finger traces the route to a gate (plant: the gate returns at 09.11) | - |
| 04.08 | 180.3-184.3 | H31 | I | INSERT / war | none | cont. (H31): Macro, slow push | A water drop rolls off a lotus leaf (insert), Ravana's lip curls in the glass-reflection of the drop | - |
| 04.09 | 184.3-187.8 | H32 | S | INSERT / war | none | Wide sky, tilt up | A dry cloud over Lanka's walls, a flicker of lightning, no rain (a dry cloud on a string) | - |
| 04.10 | 187.8-193.1 | H32 | M | SABHA / war | ravana:angry,talk (half-risen, hand on sword) | cont. (H32): Low angle, push-in | Ravana half-risen from the throne, hand on his sword, huge shadow; screen shake on 'मर गया होता' | - |
| 04.11 | 193.1-195.6 | H33 | C | SABHA / war | courtier:stand,wonder x4 | Pan along the faces | Courtiers' faces, a held breath; one clutches a pillar; Vibhishana at the edge; all quiet | - |

### ch05: आसमान की उड़ान | Into the Sky  (3:15.6-3:56.4, war)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 05.01 | 195.6-198.1 | H34 | I | INSERT / war | none | Insert, hit | His hand closes on a mace (insert), the gold bands flex; thread on the wrist | आसमान की उड़ान / Into the Sky |
| 05.02 | 198.1-201.4 | H34 | C | SABHA / war | vibhishana:stand,sad | cont. (H34): Close-up, push | His face, grief only, no anger, tears welling, eyes open to camera (mirror shot 2) | - |
| 05.03 | 201.4-206.8 | H35 | M | SABHA / war | vibhishana:stand,sad,talk (mace lowering); ravana:sit,angry | Medium, over-shoulder | The mace lowers an inch in his hands, shoulders drop; Ravana still seated, silhouette | आप मेरे पिता जैसे हैं |
| 05.04 | 206.8-212.2 | H36 | I | INSERT / war | vibhishana:stand,calm (hand) | Insert, pull-back reveal | A platter of laddus pushed aside, a bare lamp held in his hand (insert) | - |
| 05.05 | 212.2-216.3 | H36 | W | SABHA / war | none | cont. (H36): Wide through the jharokha, slow push | Lanka's rooftops outside, one beginning to glow red; fire in the sky | - |
| 05.06 | 216.3-220.1 | H37 | I | INSERT / war | ravana:sit (crown, silhouette) | Push on the crown | A noose of shadow closes slowly around Ravana's crown; he does not see it | - |
| 05.07 | 220.1-223.9 | H37 | I | INSERT / war | none | cont. (H37): Macro on an eye | Golden arrows reflected in a wet eye (insert), the tear trembles | - |
| 05.08 | 223.9-228.0 | H38 | W | DUSK / war | vibhishana/anala/panasa/sampati/pramati: stand (silhouettes, hovering) | Wide, crane up with them | Five silhouettes lift off a carved balcony against a pink dawn; their shadows fall on the wall below | - |
| 05.09 | 228.0-231.8 | H38 | I | INSERT / war | none | cont. (H38): Insert, hold | An open gate with an unlit diya on the doorstep (insert); the flame is missing (plant for the diya at 15.06) | - |
| 05.10 | 231.8-236.4 | H39 | S | CAMP / war | five silhouettes (dots); vanara x6 (far) | Wide high angle, slow pan down | Five specks over a dark sea, campfires far below; the shore camp comes up in the frame bottom | - |

### ch06: किनारे पर पाँच परछाइयाँ | Five Shadows over the Shore  (3:56.4-4:38.8, war)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 06.01 | 236.4-238.0 | H40 | W | CAMP / war | vanara:stand x8; sugriva:proud | Wide establish, pan L→R 8 s | Vanara camp at dusk, uprooted trees leaning like spears, the sea behind | किनारे पर पाँच परछाइयाँ / Five Shadows over the Shore |
| 06.02 | 238.0-238.7 | H40 | W | CAMP / war | same | cont. (H40): Pan continues | Copper dusk sky deepens, first stars appear | साँझ |
| 06.03 | 238.7-242.9 | H41 | S | DUSK / war | five silhouettes: stand (hands raised) | Static low angle | Five dark silhouettes hang against a copper cloud, hands raised; the vanaras' shadows point up from the sand | - |
| 06.04 | 242.9-246.5 | H41b | C | CAMP / war | sugriva:angry,talk (face up, fist on branch) | Medium, whip-pan to Sugriva | Sugriva's face turned up, a fist on a branch; he is alarmed and hard | ये मारने आए हैं! |
| 06.05 | 246.5-249.6 | H42 | W | CAMP / war | vanara:hold,angry x6 | Wide, low angle, push-in | Vanaras lift trees and rocks over their heads; the branches form a cage of spears | - |
| 06.06 | 249.6-253.1 | H43 | M | COUNCIL / war | angada:sit,calm; sharabha:sit,think; jambavan:sit,calm; mainda:sit,calm | Pan around the ring, 6 s | Angada, Sharabha, Jambavan and Mainda seated in a ring round the sacred fire, torches lit | - |
| 06.07 | 253.1-260.4 | H43 | M | COUNCIL / war | angada:sit,talk; sharabha:sit,talk; jambavan:sit,talk | cont. (H43): Cut to each in turn, small push each | Three elders speak in turn: Angada cautions (palm up), Sharabha points to the sky (scouts), Jambavan shakes his head; each lit by the fire in turn | - |
| 06.08 | 260.4-264.6 | H44 | C | COUNCIL / war | hanuman:sit,calm,talk | Close-up, push | Hanuman's close-up, calm, one palm pressed to his chest, steady eyes to camera (mirror shot 3) | इसके चेहरे पर छल नहीं |
| 06.09 | 264.6-270.4 | H44 | I | INSERT / war | none | cont. (H44): Insert, slow push | A crown resting on a rock beside a fallen bow (plant paid at 10.02, same framing) | - |
| 06.10 | 270.4-272.4 | H45 | M | COUNCIL / war | rama:sit,calm | Medium, hold | Rama seated on a rock, bow resting across his knee, hears all | - |
| 06.11 | 272.4-276.0 | H45 | C | COUNCIL / war | rama:sit,smile | cont. (H45): Close push | Rama's nod, a small smile; warm gold back-glow brightens | - |
| 06.12 | 276.0-278.8 | H46 | O | COUNCIL / war | rama:sit,calm | Orb opens beside Rama, large | Memory orb: a tree at dusk, a hunter below, a dove above (the dove's story begins) | कबूतर की कहानी |

### ch07: कबूतर और शिकारी | The Dove and the Hunter  (4:38.8-5:40.5, divine)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 07.01 | 278.8-280.2 | H47 | O | NEW PLACE NEEDED: dovetree / divine | dove:stand; hunter:sit,sad | Orb grows to fill the frame (orb-to-diorama), pan down the banyan 8 s | Orb expands to full frame: a banyan tree, rain, a shivering hunter below, a dove on a branch; sepia warm edges | कबूतर और शिकारी / The Dove and the Hunter |
| 07.02 | 280.2-280.9 | H47 | O | NEW PLACE NEEDED: dovetree / divine | same | cont. (H47): Pan continues | Rain falls in diagonal silver lines; floating word appears | बहुत पहले |
| 07.03 | 280.9-286.2 | H48 | I | INSERT / divine | hunter (hands only) | Insert, tilt | A cage and net at the hunter's feet, a small dove (the mate) inside the cage (insert) | - |
| 07.04 | 286.2-292.6 | H48 | C | NEW PLACE NEEDED: dovetree / divine | hunter:sit,sad (cupped hands) | cont. (H48): Medium, push | The hunter shivers under the tree, hands cupped to his breath, rain on his shoulders | - |
| 07.05 | 292.6-297.7 | H49 | M | NEW PLACE NEEDED: dovetree / divine | dove:stand (bowing); hunter:sit,wonder | Medium two-shot, hold 6 s | The dove bows low to the hunter, no gore; a small fire is lit between them; the hunter's face softens | - |
| 07.06 | 297.7-305.5 | H50 | C | COUNCIL / divine | rama:sit,calm,talk | Orb closes; close-up, push | Orb closes to a point; Rama's calm face, one raised palm, bow resting on the ground (eyes open, mirror shot 4) | - |
| 07.07 | 305.5-308.9 | H50 | I | INSERT / divine | none | cont. (H50): Insert | A bow of the head; incense in a bowl; smoke rises into the shloka card (the card fades in from the smoke) | - |
| 07.08 | 308.9-326.1 | H51 | S | COUNCIL / divine | rama:sit,calm (dim backdrop) | Static card, slow push 6%; second hold for last words | 0-8 s: Shloka card over a dimmed Rama tableau: reference line, large Devanagari, marigold border; word-by-word English gloss glows as chanted (the plant from 01.00a is paid here); 8-16.6 s: camera pushes into the last words; the gloss for 'सकृदेव' is highlighted for 1 s **[holds: 308.9-317.5, 317.5-326.1 s]** | सकृदेव प्रपन्नाय… + gloss |
| 07.09 | 326.1-331.5 | H52 | C | COUNCIL / divine | rama:sit,calm | Close-up on the palm | Rama's palm open toward the sky, light spills out of it onto the fire | - |
| 07.10 | 331.5-337.5 | H52 | M | COUNCIL / divine | rama:sit,calm,talk | cont. (H52): Pull-back | Rama's palm open; a lamp steady in front of him (diya macro), flame not moving | - |
| 07.11 | 337.5-340.5 | H53 | C | COUNCIL / divine | rama:sit,calm | Close-up, push 4% | Rama's eyes, calm and level, looking toward camera | चाहे वह शत्रु ही हो |

### ch08: रावण भी आए तो | Even Ravana Himself  (5:40.5-6:25.2, divine)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 08.01 | 340.5-344.4 | H54 | M | COUNCIL / divine | sugriva:sit,calm; vanara:stand x2 | Medium, pan to Sugriva | Sugriva's face, vanaras silent around him; theme brightens | रावण भी आए तो / Even Ravana Himself + रात का सवाल |
| 08.02 | 344.4-346.7 | H54 | C | COUNCIL / divine | rama:sit,smile | cont. (H54): Close-up, push | Rama's smile close-up, warm gold back-glow; hold on the smile | - |
| 08.03 | 346.7-363.4 | H55 | S | COUNCIL / divine | rama:sit,smile (dim backdrop) | Static card, push; word रावणः glows last | 0-8 s: Shloka card with gloss; 8-16 s: the word रावणः glows last, Devanagari swells for 1 s, gold light floods upward **[holds: 346.7-355.0, 355.0-363.4 s]** | आनयैनं हरिश्रेष्ठ… + gloss |
| 08.04 | 363.4-369.2 | H56 | M | COUNCIL / divine | rama:sit,calm,talk; sugriva:sit,calm | Medium, hold | Rama's raised hand, Sugriva's head bowing; Rama's tone gentle and complete | उसे ले आओ |
| 08.05 | 369.2-371.8 | H56 | I | COUNCIL / divine | rama:sit,calm (hand on chest); sugriva:sit,sad (lowered head) | cont. (H56): Cut, close two-shot | Rama's hand on his chest, Sugriva lowering his head; both eyes level | मेरे मन ने उसे पहचान लिया |
| 08.06 | 371.8-375.8 | H57 | S | CAMP / divine | none (far lights) | Wide, pan L→R, 6 s | Wide shot of Lanka's far lights across dark water; a single gold dot (the unheard vow) drifts toward Lanka and fades (plant: paid at 13.16) | - |
| 08.07 | 375.8-377.8 | H58 | W | DUSK / divine | vibhishana/anala/panasa/sampati/pramati: stand (descending) | Wide, crane down with them | Five figures descend through the sky onto the sand; their gold back-glow trails | विभीषण आया |
| 08.08 | 377.8-380.8 | H58b | C | CAMP / divine | vibhishana:fold (kneeling); rama:sit,calm | Close-up, push to the feet | His joined hands open and touch Rama's feet; the mace on the sand beside him; the thread on the wrist is the hero (motif payoff 1/3) | - |
| 08.09 | 380.8-385.2 | H59 | S | CAMP / divine | anala/panasa/sampati/pramati: fold (kneeling) x4 | Static low angle, slow pan | Four silhouettes bowing in a line on the sand (plant paid: four); campfire behind | - |

### ch09: सागर का जल | Sea Water  (6:25.2-7:25.4, love)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 09.01 | 385.2-390.8 | H60 | C | CAMP / love | vibhishana:fold,sad,talk (tear) | Close-up, push | His face lifted, tears, voice low and cracked, eyes open to camera (mirror shot 5); theme love softens the sand to dawn pink | सागर का जल / Sea Water + मैं आपका हूँ |
| 09.02 | 390.8-394.1 | H60 | S | CAMP / love | vibhishana:stand,sad (looking back) | cont. (H60): Over-shoulder, pan to the far lights | A glance back at the far lights of Lanka across the sea | - |
| 09.03 | 394.1-399.2 | H61 | M | CAMP / love | rama:sit,calm,talk; vibhishana:sit,calm | Medium two-shot, slow push | Rama and Vibhishana seated on the sand, a map drawn in the dust between them | - |
| 09.07 | 399.2-402.2 | H61 | I | INSERT / love | none | cont. (H61): Top-down insert | His finger drawing figures in the sand, one by one, the grains lit gold | - |
| 09.08 | 402.2-404.0 | H62 | I | INSERT / love | none | Three quick inserts, 0.8 s each | Insert 1: a giant's foot in the sand (Kumbhakarna's strength) | कुम्भकर्ण का बल |
| 09.09 | 404.0-405.8 | H62 | I | INSERT / love | none | cont. (H62): Cut | Insert 2: a veiled bow (Indrajit's maya), smoke around it | इंद्रजित की माया |
| 09.10 | 405.8-408.9 | H62 | I | INSERT / love | none | cont. (H62): Cut | Insert 3: a boon-lit palm, light flows from it (Ravana's boon) | रावण का वरदान |
| 09.11 | 408.9-412.3 | H63 | I | INSERT / love | vibhishana (finger) | Cut back to the map, hold | The finger rests on the gate of Lanka on the map: same framing as 04.07 (plant paid) | - |
| 09.12 | 412.3-416.1 | H63 | I | INSERT / love | none | cont. (H63): Light change | The same gate on the map, lit by a lamp that slides in from the right; the finger lifts away | - |
| 09.04 | 416.1-419.1 | H64 | I | CAMP / love | rama:sit,calm (hand on shoulder) | Insert, push | Rama's hand on his shoulder (insert) | - |
| 09.05 | 419.1-424.0 | H64 | M | CAMP / love | rama:sit,calm,talk (bow lifting) | cont. (H64): Close-up, push | Rama's face firm, the bow lifts slightly; the fire flickers behind | - |
| 09.06 | 424.0-428.1 | H65 | C | CAMP / love | vibhishana:sit,wonder | Close-up, push | Vibhishana's eyes widen, gold glow washes his face | - |
| 09.13 | 428.1-430.7 | H66 | M | CAMP / love | rama:stand,calm,talk (hand on hilt) | Medium, low angle | Rama's hand on the sword hilt, firm; the sea behind him | - |
| 09.14 | 430.7-434.7 | H66 | S | CAMP / love | rama:stand (silhouette) | cont. (H66): Static, slow pull-back | Rama's silhouette against the sea, the vow made visible: a gold line from his hand to Lanka's lights | - |
| 09.15 | 434.7-439.8 | H67 | W | CAMP / love | lakshmana:walk,calm | Track alongside, pan with him | Lakshmana runs to the surf with a conch pot (kalash); waves foam around his feet | समुद्र का जल |
| 09.16 | 439.8-443.3 | H68 | M | CAMP / love | vibhishana:fold,calm (head bowed); rama:stand,calm; vanara:stand,smile x6 | Medium, push, 7 s hold | Sea water poured over his bowed head, marigold petals falling, vanaras cheering; the gold crown set on his head | - |
| 09.17 | 443.3-445.4 | H68 | W | CAMP / love | none | cont. (H68): Pull back to wide | The far lights across the dark water; Lanka still glows; a chime | पर लंका अब भी रावण की थी |

### ch10: रात का सवाल | The Question in the Night  (7:25.4-7:41.1, night)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 10.01 | 445.4-447.6 | H69 | M | CAMP / night | vibhishana:sit,sad; vanara:stand,calm x4; hanuman:stand,calm | Medium, pan across faces | Faces turn toward Vibhishana, who sits apart on the sand; night, one fire | रात का सवाल / The Question in the Night + रात का सवाल |
| 10.02 | 447.6-451.6 | H69 | O | CAMP / night | hanuman:stand,calm | cont. (H69): Orb opens beside Hanuman | Memory orb: the crown on the rock beside the fallen bow (same framing as 06.09: plant paid) | - |
| 10.03 | 451.6-455.9 | H70 | W | CAMP / night | hanuman:stand,calm; sugriva:stand,calm | Wide, crane down, 7 s | The vast dark sea, a tiny army on the sand, no way across | - |
| 10.04 | 455.9-459.6 | H70 | M | CAMP / night | vibhishana:stand,calm,talk (pointing); rama:stand,calm | cont. (H70): Medium, push | Vibhishana's hand points across the water, Rama looks out | समुद्र से रास्ता माँगिए |
| 10.05 | 459.6-461.1 | H71 | S | CAMP / night | none | Wide, hold | The tide draws back from the sand, wet shine on the sand; a long silence | - |

### ch11: निकुंभिला | Nikumbhila  (7:41.1-8:21.9, war)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 11.01 | 461.1-464.0 | H72 | S | NEW PLACE NEEDED: nikumbhila / war | none | Wide establish, slow pan 8 s | A dark grove, an unlit altar, torn banners | निकुंभिला / Nikumbhila + निकुंभिला |
| 11.02 | 464.0-465.7 | H72 | W | NEW PLACE NEEDED: nikumbhila / war | none | cont. (H72): Pan continues | One torn banner stirs; Devanagari label floats | कई दिन बाद |
| 11.03 | 465.7-469.1 | H73 | S | NEW PLACE NEEDED: nikumbhila / war | indrajit:sit,calm (eyes closed) | Medium, push | A figure kneels at a fire, eyes closed; Indrajit in a trance; his armour is off | - |
| 11.04 | 469.1-472.8 | H73 | I | INSERT / war | none | cont. (H73): Insert, push | A black grove, a single ember glowing; no lamp, no sound (music drops) | - |
| 11.05 | 472.8-476.5 | H74 | M | NEW PLACE NEEDED: nikumbhila / war | indrajit:sit,calm | Medium, push-in | The altar fire flares higher, throwing gold light onto the banyan roots | - |
| 11.06 | 476.5-480.6 | H74 | M | NEW PLACE NEEDED: nikumbhila / war | vibhishana:stand,calm (pointing); lakshmana:bow,calm | cont. (H74): Two-shot, pan | His finger points to a banyan; Lakshmana's bow rises; both stand in dark leaves | - |
| 11.07 | 480.6-484.1 | H75 | I | INSERT / war | none | Top-down insert | A fingertip draws a banyan tree in the sand (insert); the line is gold | अपने भतीजे की मौत का रास्ता |
| 11.08 | 484.1-487.4 | H75 | M | NEW PLACE NEEDED: nikumbhila / war | lakshmana:bow,angry | cont. (H75): Whip-pan following the arrow | The arrow in flight through dark leaves, a ring of light; hit | - |
| 11.09 | 487.4-492.3 | H76 | I | INSERT / war | none | Insert, slow | The altar fire dying, smoke bending sideways | - |
| 11.10 | 492.3-494.9 | H77 | W | CAMP / war | vanara:stand,smile x10; hanuman:stand,smile | Wide, low angle | Vanaras with raised fists, torches; red-gold light | - |
| 11.11 | 494.9-498.4 | H77 | W | CAMP / war | vibhishana:stand,sad (still) | cont. (H77): Medium, slow push | Vibhishana a still figure in the cheering crowd, no one near him (mirror shot 6) | - |
| 11.12 | 498.4-501.9 | H78 | M | CAMP / war | vibhishana:stand,sad (hand over mouth) | Medium, slow push to close | He is alone at the edge of the firelight, one hand over his mouth, eyes wet; theme war, but only a thin light | - |

### ch12: गिरा हुआ राजा | The Fallen King  (8:21.9-8:55.4, war)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 12.01 | 501.9-503.1 | H79 | W | NEW PLACE NEEDED: ranbhoomi / war | none | Wide establish, pan L→R 8 s | Banners hanging still over a ruined field, red-black sky | गिरा हुआ राजा / The Fallen King + रणभूमि |
| 12.02 | 503.1-504.5 | H79 | W | NEW PLACE NEEDED: ranbhoomi / war | none | cont. (H79): Pan continues | Broken wall, smoke columns lean; floating label | कई दिन |
| 12.03 | 504.5-507.1 | H80 | M | NEW PLACE NEEDED: ranbhoomi / war | vibhishana:stand,sad (small, far left) | Wide, slow push | Lanka towers glow red, smoke on the sky; Vibhishana small and alone in the foreground | - |
| 12.04 | 507.1-511.7 | H80 | S | NEW PLACE NEEDED: ranbhoomi / war | rakshasa fighters (cut-outs) x5 | cont. (H80): Pan down the line | Cut-out fighters topple in a line like paper dominoes, a quiet thud | - |
| 12.05 | 511.7-513.1 | H81 | I | NEW PLACE NEEDED: ranbhoomi / war | none | Static, hit | Three fallen banners in a row: the first banner is dropped (Kumbhakarna) | कुम्भकर्ण |
| 12.06 | 513.1-514.7 | H81 | I | NEW PLACE NEEDED: ranbhoomi / war | none | cont. (H81): Cut | The second banner falls (Indrajit), the fall echoes | इंद्रजित |
| 12.07 | 514.7-517.4 | H81 | I | NEW PLACE NEEDED: ranbhoomi / war | none | cont. (H81): Pull-back | The third banner: a field of broken banners, innumerable (अनगिनत रथ) | अनगिनत रथ |
| 12.08 | 517.4-519.4 | H82 | I | NEW PLACE NEEDED: ranbhoomi / war | none | Insert, tilt | Broken wheels in the dust, a cold horse lying down, ash drifting | - |
| 12.09 | 519.4-521.3 | H82 | C | NEW PLACE NEEDED: ranbhoomi / war | ashva:stand (lowered head) | cont. (H82): Close-up on the horse | The horse's cold eye, no blink, ash on the lashes | - |
| 12.10 | 521.3-523.6 | H82 | S | NEW PLACE NEEDED: ranbhoomi / war | none | cont. (H82): Wide pull-back | Ash fills the air; a pale sun shows through it | - |
| 12.11 | 523.6-526.1 | H83 | W | NEW PLACE NEEDED: ranbhoomi / war | none | Wide, slow push | The sun red at the horizon: the biggest sky of the film, a full-width red disc | फिर वह दिन आया |
| 12.12 | 526.1-530.1 | H83 | W | NEW PLACE NEEDED: ranbhoomi / war | ravana:lie,sad | cont. (H83): Medium, high angle, slow push | A silent field: Ravana lies on his back, the crown rolled aside; ten heads quiet; screen quiet, no wind | - |
| 12.13 | 530.1-532.0 | H84 | M | NEW PLACE NEEDED: ranbhoomi / war | vibhishana:walk,sad | Track beside his feet, ground-level | His feet running in the dust, the dust rises behind | - |
| 12.14 | 532.0-533.1 | H84 | C | NEW PLACE NEEDED: ranbhoomi / war | vibhishana:stand,sad | cont. (H84): Hold, no move | His feet stop; dust settles; hold still | - |
| 12.15 | 533.1-535.4 | H85 | M | NEW PLACE NEEDED: ranbhoomi / war | vibhishana:walk,sad; ravana:lie | Slow push toward Ravana | He walks slowly toward the fallen king; gold dust floats | - |

### ch13: मैंने कहा था | I Told You  (8:55.4-10:14.6, grief)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 13.01 | 535.4-539.1 | H86 | W | NEW PLACE NEEDED: ranbhoomi / grief | vibhishana:kneel,sad; ravana:lie | Wide still, hold 6 s (no push) | Vibhishana kneeling at his brother's side, ash drifting; theme grief, cool blue and low mist | मैंने कहा था / I Told You |
| 13.02 | 539.1-541.1 | H87 | C | NEW PLACE NEEDED: ranbhoomi / grief | vibhishana:sad,talk (tear) | Close-up, very close | His face, tears, very low voice; eyes open to camera (mirror shot 7) | भैया, मैंने कहा था |
| 13.03 | 541.1-544.7 | H87 | I | INSERT / grief | none | cont. (H87): Insert, hold | Three flame-flickers go out one by one (number made visible; same framing as the flames in 02.10) | - |
| 13.04 | 544.7-546.4 | H88 | I | INSERT / grief | vibhishana (hands); ravana (hand) | Insert, push | His joined hands tremble over Ravana's still hand (thread on the wrist) | - |
| 13.05 | 546.4-550.5 | H88 | M | NEW PLACE NEEDED: ranbhoomi / grief | vibhishana:kneel,sad | cont. (H88): Medium, slow push | His shoulders shake, one hand lifts and falls | - |
| 13.06 | 550.5-555.4 | H89 | I | INSERT / grief | none | Quick montage, 4 cuts of 0.9 s | The lamps from ch03 smoulder; the omens return in a quick flash montage: black smoke, crying horse, crows, jackals, spear (callbacks, same framing as ch03) | - |
| 13.07 | 555.4-557.7 | H90 | O | NEW PLACE NEEDED: ranbhoomi / grief | vibhishana:kneel,sad | Orb opens beside him | Memory orb: young Ravana at his penance fire | - |
| 13.08 | 557.7-564.0 | H90 | I | INSERT / grief | none | cont. (H90): Four inserts, 1.6 s each | A hand giving alms, a penance fire, a palm-leaf Veda, an agnihotra flame: four gifts | दान, तप, वेद, अग्निहोत्र |
| 13.09 | 564.0-568.3 | H91 | I | INSERT / grief | none | Push-in | A crown tilted on the dust, ten reflections in its gold; the reflections are of ten faces | - |
| 13.10 | 568.3-576.3 | H91b | M | NEW PLACE NEEDED: ranbhoomi / grief | rama:stand,calm,talk; vibhishana:kneel,sad | Medium two-shot, slow push | Rama's hand on Vibhishana's shoulder, soft gold light falls on both; Rama's tone gentle | - |
| 13.11 | 576.3-582.0 | H92 | S | NEW PLACE NEEDED: ranbhoomi / grief | vibhishana:stand,calm,talk | Medium, low angle | His hands raised, steady now; he rises | अंतिम संस्कार |
| 13.12 | 582.0-585.2 | H92 | C | NEW PLACE NEEDED: ranbhoomi / grief | rama:stand,calm | cont. (H92): Profile, close-up, push | Rama's profile in soft gold light, eyes open to camera | - |
| 13.13 | 585.2-601.1 | H93 | S | NEW PLACE NEEDED: ranbhoomi / grief | rama:stand,calm (dim backdrop) | Static card, push; the lamp rises 0-16 s | 0-8 s: Shloka card with gloss; 8-15.4 s: a lone lamp glows at the foot of the card, the gloss's last word lights from it **[holds: 585.2-593.2, 593.2-601.1 s]** | मरणान्तानि वैराणि… + gloss |
| 13.14 | 601.1-604.2 | H94 | C | NEW PLACE NEEDED: ranbhoomi / grief | rama:stand,calm; vibhishana:stand,sad | Medium two-shot, hold | Rama's hand resting on Vibhishana's shoulder, the frame still | - |
| 13.15 | 604.2-608.8 | H94 | C | NEW PLACE NEEDED: ranbhoomi / grief | rama:stand,calm,talk | cont. (H94): Close, push | Rama's face, eyes soft, tone gentle and sure; hold | वह मेरा भी है |
| 13.16 | 608.8-614.6 | H95 | S | NEW PLACE NEEDED: ranbhoomi / grief | ravana:lie; rama (light only) | Wide, pull-back; gold light | Gold light falls across the fallen king; the dot from 08.06 arrives at last and lands on his chest: the vow, paid | - |

### ch14: चिता | The Pyre  (10:14.6-10:41.2, grief)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 14.01 | 614.6-616.3 | H96 | W | NEW PLACE NEEDED: chita / grief | none | Wide establish, slow push | Pyre of sandalwood logs, soft mist, a few torches | चिता / The Pyre |
| 14.02 | 616.3-618.0 | H96 | W | NEW PLACE NEEDED: chita / grief | none | cont. (H96): Push continues | A thin blue-gold dawn comes through the mist | भोर का समय |
| 14.03 | 618.0-623.0 | H97 | I | INSERT / grief | none | Insert, tilt up | The flame rises straight and gold, not smoke (pay: 03.04's black smoke) | - |
| 14.04 | 623.0-626.8 | H97 | I | INSERT / grief | vibhishana:fold,sad (hands only) | cont. (H97): Macro push on the hands | Close-up of joined hands, the sacred thread on the wrist (echo of frame 0 and 01.04: the same crop) | - |
| 14.05 | 626.8-630.2 | H98 | W | NEW PLACE NEEDED: chita / grief | lankaCitizen:fold,sad x8 | Wide, pan across the rows | Rows of citizens with folded hands, faces lit orange; the pyre glow | - |
| 14.06 | 630.2-634.2 | H98 | O | NEW PLACE NEEDED: chita / grief | vibhishana:fold,sad | cont. (H98): Orb splits in two: left is the court, right is the pyre | Split memory orb: left the hands in the court (01.04 framing), right the hands at the pyre | वही हाथ |
| 14.07 | 634.2-637.6 | H99 | O | NEW PLACE NEEDED: chita / grief | none | The two orbs slide together | The two images merge into one pair of hands | तब सच के लिए |
| 14.08 | 637.6-641.2 | H99 | I | NEW PLACE NEEDED: chita / grief | none | cont. (H99): Hold, no move | The merged hands glow gold | आज प्रेम के लिए |

### ch15: कलंक कौन | The Closing Truth  (10:41.2-11:06.1, love)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 15.01 | 641.2-643.9 | H100 | W | DUSK / love | vibhishana/anala/panasa/sampati/pramati: walk (silhouettes) | Wide, pull-back, 6 s | The five silhouettes in the dawn sky, now walking back toward the shore; theme love | कलंक कौन / The Closing Truth + कलंक कौन |
| 15.02 | 643.9-647.4 | H100 | I | INSERT / love | none | cont. (H100): Insert, hold | Two lamps, one dark and one lit | - |
| 15.03 | 647.4-650.2 | H101 | S | SABHA / love | courtier:stand (pointing shadows) | Static, fade-out | The court's finger-pointing shadows on the wall, fading to nothing | - |
| 15.04 | 650.2-655.1 | H101 | I | INSERT / love | none | cont. (H101): Push-in | The white lamp burning, the dark one extinguished (twin of 15.02) | - |
| 15.05 | 655.1-659.5 | H102 | S | SABHA / love | none | Static, hold | Ravana's empty throne in the grey dawn; mist on the dais; hit | - |
| 15.06 | 659.5-663.5 | H103 | I | INSERT / love | vibhishana (hands only) | Macro, slow push, hold 4 s, no cut | FINAL IMAGE: Vibhishana's two hands cupped around a lit diya, no words, the sacred thread on the wrist | - |
| 15.07 | 663.5-666.1 | H103 | I | INSERT / love | none | cont. (H103): Hold, no move | The flame steadies and grows; hold on the lit diya, music rises | - |

### ch16: अगली कथा | Next Story  (11:06.1-11:12.3, night)

| id | t (s) | hold | type | place + theme | cast: pose, mood | camera | visual beat | text |
|---|---|---|---|---|---|---|---|---|
| 16.01 | 666.1-669.0 | H104 | W | NEW PLACE NEEDED: ranbhoomi / night | ten shadows (ravana silhouette) | Wide, slow push | A battlefield at sunset, ten long shadows on the ground (the next story's picture); theme night; sky turns violet | अगली कथा / Next Story + पर रावण कैसे गिरा? |
| 16.02 | 669.0-672.3 | H104 | I | NEW PLACE NEEDED: ranbhoomi / night | none | cont. (H104): Push to the crown | Ravana's crown lying in the dust, one arrow standing beside it | अगली कथा |

### OUTRO: LeelaOutro (15 s, voiced)

| id | t (s) | place + theme | beat | text |
|---|---|---|---|---|
| OUTRO | 672.3-687.3 | ch16 scene held under it, `LeelaOutro bg={false}`, theme night | Curtains close; left gold frame = YouTube end-screen 'next video' ("अगली कथा: Ravana's End" **title not final: tracker R15**), right emblem = subscribe; medallions Like / Share / Subscribe / Comment light up as Knox says each word (cues 2.6 / 6.4 / 10.0 / 11.6 s); a small Hanuman blesses. Voice file `leela-outro/`. | अगली कथा |

(The 16.02 shot holds the crown and the arrow until 672.3 s, then the outro closes the curtains over it.)

## 6. Mirror shots, sag-point shot, interrupt check

**Mirror shots (viewer-directed, face to camera or an everyday object): 01.08, 05.02, 06.08, 07.06, 09.01, 11.11, 13.02** (7 of them). Plus 'object as mirror': 01.10 flame, 15.06 diya in two hands (the viewer's own hands).

**Sag-point shot (40-60% = 268-403 s), planned first: 07.01 (278.8 s, 41%).** The orb of the dove story grows to the full frame and the stage turns into a rainy banyan diorama (sepia warm edge, silver rain lines): the biggest visual surprise of the film and a place no one has seen yet. Second surprise at 56%: the descent of five figures through the copper sky (08.07, 375.8 s), then the feet shot 08.08. The shloka at 07.08 (51%) is the film's quiet peak.

**Interrupt check (every 40 s window has an orb, insert, silhouette, split or shloka):**

| Window | Interrupts (first 4) |
|---|---|
| 0-40 s | 01.00a(S), 01.04(I), 01.05(S) |
| 40-80 s | 01.09(B), 01.10(I), 01.12(O), 02.03(S) |
| 80-120 s | 02.09(I), 02.10(I), 02.11(I), 02.13(S) |
| 120-160 s | 03.04(I), 03.06(S), 03.07(I), 03.10(S) |
| 160-200 s | 04.07(I), 04.08(I), 04.09(S), 05.01(I) |
| 200-240 s | 05.04(I), 05.06(I), 05.07(I), 05.09(I) |
| 240-280 s | 06.09(I), 06.12(O), 07.01(O) |
| 280-320 s | 07.02(O), 07.03(I), 07.07(I), 07.08(S) |
| 320-360 s | 08.03(S) |
| 360-400 s | 08.05(I), 08.06(S), 08.09(S), 09.02(S) |
| 400-440 s | 09.08(I), 09.09(I), 09.10(I), 09.11(I) |
| 440-480 s | 10.02(O), 10.05(S), 11.01(S), 11.03(S) |
| 480-520 s | 11.07(I), 11.09(I), 12.04(S), 12.05(I) |
| 520-560 s | 12.10(S), 13.03(I), 13.04(I), 13.06(I) |
| 560-600 s | 13.09(I), 13.11(S), 13.13(S) |
| 600-640 s | 13.16(S), 14.03(I), 14.04(I), 14.06(O) |
| 640-680 s | 15.02(I), 15.03(S), 15.04(I), 15.05(S) |

## 7. Audio plan (cues use the names in `tools/make_film_audio.py`)

| Ch | Bed | Hits / silences | Chant |
|---|---|---|---|
| ch01 | pad (hook), room | chime on the lamp lighting; gong on "कलंक" (01.07); silence 0.5 s after 01.09 | chant 01.00a (Knox chant) |
| ch02 | room (night) | tick on each flame (02.10); sting on empty throne (02.13); silence 02.12-02.13 | - |
| ch03 | dread | hiss (smoke 03.04); thud (spear 03.07); crackle; heartbeat 03.09-03.11 | - |
| ch04 | fury | drum_far on each of Ravana's big lines; horn at 04.10; 1 s silence after 04.11 | - |
| ch05 | strings (grief, low) | whoosh at lift-off 05.08; drip on the wet eye 05.07 | - |
| ch06 | minor | drum_far at 06.04; steps (vanaras) | - |
| ch07 | pad, rain bed under the orb | drip x3 (rain); bell on card; long silence after 07.11 | chant 07.08 |
| ch08 | pad (hope) | chime 08.02; choir swell on रावणः 08.03; whoosh descent 08.07; bell on the feet 08.08 | chant 08.03 |
| ch09 | strings | chime on crown/sea water 09.16; clink (kalash); drum_far at the far lights 09.17 | - |
| ch10 | room + night wind | drip (tide) 10.05; silence ~1 s before 11.01 | - |
| ch11 | dread then drop | silence at 11.04 (music drops); thud on the arrow 11.08; hiss (fire dies) 11.09; cheers; silence 11.11 | - |
| ch12 | dread, thinning | thud x3 on banners 12.05-12.07; ash room; music fully off at 12.12-12.15 | - |
| ch13 | strings (grief) | tick x3 (three flames); bell; choir hold on 13.16 | chant 13.13 |
| ch14 | strings, rising | crackle (pyre); bell at 14.04; chime on the merged hands | - |
| ch15 | pad, rising | tick (lamps); sting-less; one bell on 15.06; music swells on 15.07 | - |
| ch16 | minor, sunset drone | horn on 16.01; gong on the crown 16.02; then LeelaOutro audio | LeelaOutro voice (outro folder) |

Music: `brand/music/cinematic.wav` under every chapter at the bed level above (script `music` field); Knox voice sits on top. Silences: 02.12-02.13, 11.04, 11.11, 12.12-12.15, between 15.05 and 15.06. No music on the last 2 s of 15.07 before the question 16.01.

Shorts 9:16 framing: not part of this plan (this is the 16:9 film). The three Shorts will get their own plan.

## 8. Pace checks and checklist

- Neighbour holds with the same type (C/M/W): **0** (target 0). PASS
- Close-ups + inserts: 73/179 = 41% (target 25%+). PASS
- Silhouette or black/split cuts in the dread chapters ch03, ch04, ch11, ch12: 8 (target 6+). PASS
- Longest non-chant hold: 11.8 s (limit 12 s). PASS. Chants are 16-17 s each and are split into 2-3 camera moves (see `sub_holds`).
- Frame 0 = characters + title. PASS (see section 4).
- Shloka cards: 01.00a, 07.08, 08.03, 13.13 with Devanagari + English meaning. PASS (gloss word by word from 07.08; at 01.00a only the meaning line is shown: a deliberate plant).
- Orb for every memory or vision line: 01.12, 02.05, 06.12, 07.01, 10.02, 13.07, 14.06, 14.07 + the orb-to-diorama at 07.01. PASS
- Joined-hands motif at 01.04, 14.04, 14.06 (and 08.08, 15.06). PASS. Next-film pointer at 16.01-16.02. PASS. Voiced LeelaOutro at the end. PASS
- Culture and place: Lanka court in carved black stone, shore camp with uprooted trees, kusha seats round a sacred fire, sandalwood pyre; no ritual shown wrongly (no gore at the dove story, the dove only bows). PASS
- Visual director checklist (visual-direction-playbook 9): all 10 ticked; items needing owner eyes: the new places and presets (not drawn yet).
- Never copied: all picture ideas are drawn from the script lines; no other channel's character, puppet or music.

## 9. Missing assets (what the editor cannot build today)

Everything not listed here exists today: cast presets (`rama, lakshmana, vibhishana, ravana, indrajit, kumbhakarna, hanuman, sugriva, angada, sharabha, mainda, jambavan, vasishtha, anala, panasa, sampati, pramati, prahasta, vanara` ...), `Crow`, `Ashva`, `Fire`, `Flag`, `Spear`, `Wheel`, `Lanka`, `Hills`, `Cloud`, `SunProp`, `Orb`, places SABHA / CAMP / DUSK / COUNCIL, `ThemeBackdrop`, `LeelaOutro`.

### New cast presets (same rig, `Cast.tsx`)

| asset | what | used in lines |
|---|---|---|
| `courtier` | Rakshasa courtier, 3 variants (ministers lining the court, laughing, bowing). Same rig, no crown, plain dhoti, varied skin/hair. | 01.02, 02.04, 03.09, 04.01 |
| `pandit` | Brahmin priest (yajnashala): shaved head with tuft, sacred thread, white dhoti, `sit` pose, ladle item. 2 variants. | 03.02-03.03 |
| `hunter` | Hunter (nishada): lean, dark skin, loincloth, net item, shivering mood (sad + cupped hands). | 07.01-07.05 |
| `lankaCitizen` | Lanka citizen (mourners at the pyre), 2 variants (man/woman), folded hands, plain cloth. Used x8 as a crowd. | 14.05 |
| `ravanaYoung` | Young Ravana at penance: ONE head, no crown, matted hair, sit pose, fire in front (inside an orb). | 13.07 |

### New creatures (`Creatures.tsx`)

| asset | what | used in lines |
|---|---|---|
| `dove` | Dove (kabootar) in Creatures.tsx: wings fold/open, bows low. Crow exists but there is no dove. Also a caged mate variant. | 07.01-07.05 |
| `jackal` | Jackal (siyar): howls, sits on a wall; silhouette use is enough. | 03.06 |
| `elephantLanka` | War elephant for Lanka (grey): Airavata is divine white; recolour variant `Airavata` palette prop or new grey variant. Turns from keeper. | 03.05 |

### New poses (`Figure.tsx`)

| asset | what | used in lines |
|---|---|---|
| `pranamPose` | `pranam` = full prostration, forehead at the floor / feet (03.08, 08.08). Today only `bow` (archer) and `fold` exist. | 03.08, 08.08 |
| `kneelPose` | `kneel` = one or both knees down, hands folded or open. Needed for the Vibhishana scenes. | 08.08, 08.09, 13.01, 13.05, 13.10 |
| `liePose` | `lie` = Ravana fallen on his back, ten heads still. Needs rig support for a horizontal body. | 12.12, 12.15, 13.16 |
| `touchPose` | `touch` = one arm reaches and rests on another figure's shoulder (Rama on Vibhishana). Today it is faked by placing hands near. | 09.04, 13.10, 13.14 |
| `coverMouth` | `coverMouth` = one hand over the mouth, grief (Vibhishana, 11.12). | 11.12 |

### New places (NEW PLACE NEEDED)

| asset | what | used in lines |
|---|---|---|
| `yajnashala` | Yajnashala (sacrificial hall): carved jali windows, fire altar, bells, bowls, dawn light shaft. Not in Places.tsx. Could be a Sabha re-skin if short of time. | 03.01-03.07 |
| `dovetree` | Banyan tree in rain (dove story). Shown inside a large orb; sepia edge. | 07.01-07.05 |
| `nikumbhila` | Nikumbhila grove: black banyan grove, unlit altar, torn banners. | 11.01-11.08 |
| `ranbhoomi` | Ranbhoomi (battlefield): flat field, broken wheels, banners, ash, Lanka towers on the horizon, red sun. Compose from Set.tsx pieces (Lanka, Wheel, Flag, Spear, Ground, Hills) + ThemeBackdrop, or one new Place. | 12.01-13.16, 16.01-16.02 |
| `chita` | Sandalwood pyre at dawn: logs, mist, torches, mourners row. Not in Places.tsx. | 14.01-14.08 |

### New props and insert pictures

| asset | what | used in lines |
|---|---|---|
| `handsThread` | Joined-hands macro insert with the SACRED THREAD (raksha sutra) on the wrist. ONE crop reused at 01.04, 08.08, 14.04, 15.06 (identical framing). Plain cropped Figure fold arms will not look good. | 01.04, 08.08, 14.04, 15.06 |
| `diyaMacro` | Diya macro: bronze oil lamp, flame states: unlit, lit, steady, guttering. Also two-lamp setup (dark / lit) and cupped-hands-around-diya. | 05.09, 07.10, 15.02, 15.04, 15.06, 15.07 |
| `hawanKund` | Hawan kund (fire pit) with ghee ladle, black smoke vs gold flame states. Fire exists in Set.tsx but not an altar. | 03.03, 03.04 |
| `mapTable` | Map of Lanka on a table (top-down), a finger tracing a route to a gate. Gate is a gold marker. | 04.07 |
| `mapSand` | Map drawn in the sand (top-down), same gate marker, same framing as 04.07 (payoff). | 09.03, 09.07, 09.11, 09.12 |
| `lotusDrop` | Lotus leaf with a water drop that rolls off (4.7 s loop). | 04.08 |
| `dryCloud` | Dry thundercloud on a string with a lightning flicker (Cloud exists; lightning is new). | 04.09 |
| `ladduThali` | Platter of laddus (insert), pushed aside. | 05.04 |
| `shadowNoose` | Shadow noose closing round a crown (animated). | 05.06 |
| `eyeArrows` | Wet eye macro with golden arrows reflected. | 05.07 |
| `crownRock` | Crown on a rock beside a fallen bow. SAME framing at 06.09 (plant) and 10.02 (pay). | 06.09, 10.02 |
| `crownDust` | Ravana's crown in the dust with one arrow standing beside it (last image). | 16.02, 12.12, 13.09 |
| `cageNet` | Cage and net with a small caged dove. | 07.03 |
| `kalash` | Conch-shaped water pot (kalash) for the sea water; Lakshmana carries it. Conch item exists, pot does not. | 09.15, 09.16 |

### Orb contents

| asset | what | used in lines |
|---|---|---|
| `orbGrove` | Orb content: dark grove, banyan, fallen figure (01.12). | 01.12 |
| `orbDove` | Orb content: tree at dusk, hunter below, dove above (06.12, 07.01). | 06.12, 07.01 |
| `orbPenance` | Orb content: young Ravana at his penance fire (13.07). | 13.07 |

Priority: **place + poses + hands/diya macro first** (ch01-ch04 and the final image need them; they pay the film's motif), then dove tree + dove (the sag-point shot), then Nikumbhila, ranbhoomi, chita. Minimal fallback if time is short: use SABHA (re-skinned) for the yajnashala and `lie`/`kneel` approximated by `sit`/`bow` (visibly weaker).

## 10. Doubts and Decisions

**Doubts (for the editor and the owner):**

1. 01.00a script note says 'black frame'; the owner rule says frame 0 = characters + title. I planned the tableau as frame 0 then dimmed under the verse. If the owner wants a black frame, Instagram's cover would be blank.
2. ch03 (omens at dawn) is `night` in the script but the picture is dawn. Plan: `night` backdrop with a gold dawn shaft. If it looks too dark, change to `divine`/`love` for the dawn shaft only. Not changed (script untouched).
3. ch15 15.05 (empty throne at grey dawn) has `love` theme; I planned a muted grey `love` (low saturation). Alternative: `grief`.
4. Many lines are 1.3-3 s; a new picture for each would be a hard cut every 2 s (too choppy). Plan keeps 107 camera holds; line beats inside a hold are elements appearing, light shifts, mood changes, not hard cuts.
5. Hold on the 16 s chants: planned as 2-3 camera moves each. The editor may keep one slow move if the card reads well.
6. Outro 'next video' title is not final (tracker R15 'Ravan's end'); placeholder "Ravana's End | रावण का अंत".
7. Pose names `kneel`, `pranam`, `lie`, `touch`, `coverMouth` do not exist in Figure.tsx today; the character-agent must add them (or approve substitutes).

### Decisions

**D1. Frame 0 and the hook:**
- (a) Tableau as frame 0, dims under the verse (recommended)
- (b) Black frame with the lamp (script text); cover would be blank
- (c) Tableau for 0-3 s, then black + lamp
- Later

**D2. Missing assets (section 9): build order:**
- (a) Places and poses first, then props (recommended)
- (b) Everything at once (slow)
- (c) Re-skin SABHA for yajnashala and ranbhoomi; build only chita and dovetree
- Later

**D3. ch03 theme:**
- (a) Keep `night` + gold dawn shaft (recommended)
- (b) Change to `divine`
- (c) Change to `love`
- Later

**D4. Mark this plan:**
- (a) Approve, editor builds shots
- (b) Change (write what below)
- (c) Reject, redo
- Later

**Suggestion slot (free text):** ______________________________

## 11. Owner decisions (2026-11-18)
- **D1 Frame 0:** films open normally, as the script says (01.00a: dark stage, one lamp lights, verse card). Frame 0 = characters + title is for Shorts only (owner: "Long video films ka frame0 normal hi hona chaiye, but only shorts mai frame0 hume active chaeiye"). PRINCIPLES 43 updated.
- **D2 Missing assets:** owner runs them in other agents from prompts given in chat (places; cast + creatures + poses; props + inserts). Orb contents are composed by the editor from those assets.
- **D3 ch03 theme:** keep `night` + a gold dawn shaft.
- **D4:** plan accepted; editor builds.
