# Leela style guide: puppet-theatre look, cast and mood themes

Owner, 2026-11-18: Maya Effects visuals are the **baseline**; new topics are built on top of that look. Old soft-style and v2-cast rules do not block this work. Everything is drawn fresh by us; never copy Maya's images, characters, music or watermark.
Code: `channel/studio/src/leela/`. Stills: `channel/characters/drafts/leela/v2/`. Voice side: `channel/agents/voice-playbook.md`.

## 1. The look
- **Indian puppet theatre**: jointed limbs with brass pins at every joint, thin strings from above, flat bold colours, dark-brown outline (`INK`), gold bands with tiny dot ornament, cheek blush, big almond eyes with a white highlight and a kajal flick.
- **Warm back-light** on every character (`filter="url(#lz-back)"`), light rays from above, floating particles, vignette, paper grain.
- **Stage frame**: the film opens on closed red curtains with the title, the curtains open and the camera pushes into the scene; it ends by pulling back and closing the curtains on the channel name and the next-story line (`Stage` in `Set.tsx`).
- **Props hang on strings**: clouds, sun, moon. Sets are flat layers: sky, far hills, city line-art, near hills, props, ground band.
- **Camera**: slow pushes and pans (6-10 s per hold), close-ups on faces for emotional lines, wide for scene-setting. Few hard cuts.

## 2. Natural (human) stance — rig v2 (`Figure.tsx`)
- Weight on the back leg, front knee softly bent, hips and shoulders tilted against each other, elbows never locked straight, head slightly tilted.
- Idle life from `t`: breathing, a slow weight-shift sway, blink every ~4 s, hair and tail swing.
- Poses: `stand`, `bless` (abhaya hand), `fold` (namaste), `point`, `hold` (weapon), `bow` (archer), `proud` (hands on hips), `angry`, `think`, `flute`, `veena`, `cradle` (baby), `sit` (chair pose: only on a drawn seat whose top meets the hips), `walk` (loop). Added 2026-11-18 with `body-physics` audits: `sitCross` (sukhasana on a mat or the ground), `sitThrone` (throne, hips on the cushion, two readable legs), `kneelHan` (one-knee kneel; the old two-knee `kneel` is out of ankle limits, do not use), `lungeMace` (combat lunge with gada).
- Moods (face): `calm`, `smile`, `angry`, `sad`, `wonder`; `talk` (0..1) opens the mouth while the character speaks.
- Held items stay upright in the world whatever the arm does (bow, gada, trishul, spear, staff, sword, flute, veena, chakra, conch, lotus, vajra, mala, kamandalu, branch, paduka, stone, damaru, book, baby).

## 3. Cast (`Cast.tsx`, ids)
Ayodhya: `rama`, `ramaKing`, `lakshmana`, `sita`, `bharata`, `shatrughna`, `dasharatha`, `kausalya`, `kaikeyi`, `babyRama`, `babyLakshmana`, `babyBharata`, `babyShatrughna`.
Lanka: `ravana` (ten heads), `mandodari`, `vibhishana`, `indrajit`, `kumbhakarna`, `surpanakha`.
Vanaras and allies: `hanuman`, `sugriva`, `angada`, `nala`, `nila`, `vanara`, `jambavan` (bear).
Gods: `brahma` (three faces), `vishnu` (four arms), `lakshmi`, `shiva`, `indra`, `narasimha`, `durga` (eight arms).
Sages: `vasishtha`, `vishvamitra`, `narada`, `lomasha`, `drona`. Asura: `hiranyakashipu`.
Mahabharata: `krishna`, `arjuna`, `karna`, `bhishma`, `draupadi`, `duryodhana`, `yudhishthira`.
Creatures: `Creatures.tsx` (Garuda, Shesha, Airavata, Ashva, Kamadhenu, GoldenDeer, Nandi, Lion, Crow, Jatayu).
A new character = a new preset in `Cast.tsx` (same rig), never a new drawing system.

## 4. Mood themes: the background follows the script (owner, 2026-11-18)
Each scene in the script gets `"theme"`. `ThemeBackdrop` in `Theme.tsx` draws it.

| Script is about | theme | Look |
|---|---|---|
| War, fight, threat, anger | `war` | dark red-black sky, blood-red sun, rising embers, heavy vignette |
| Love, tenderness, family warmth, devotion between people | `love` | soft dawn pink and gold, falling petals, bright gentle light |
| Discussion, court, advice, planning | `talk` | warm amber court light, calm dust, no sun disc |
| God appears, blessing, boon, miracle | `divine` | glowing gold and violet, halo disc with rays, sparkles |
| Grief, death, loss, regret | `grief` | cool blue night, moon, low mist |
| Forest, journey, exile, nature | `forest` | green-gold day, drifting leaves |
| Night, secret, mystery, waiting | `night` | indigo sky, twinkling stars, moon |

Rules:
1. Pick the theme from the **feeling** of the scene, not only the place (a talk on a battlefield at night can be `night`; Ravana's death on the battlefield is `grief`, not `war`).
2. Change theme only at a scene change or a big turn, and blend over ~1 s (cross-fade two backdrops).
3. Match the voice: `war` scenes carry most `dramatic` lines; `grief` and `love` carry `soft` lines; `talk` is mostly `calm` (see `voice-playbook.md`).
4. Close-ups on emotional lines darken the edges (spotlight) whatever the theme.

## 5. Outro and frame 0 (same in every video, owner 2026-11-18). No intro.
Code: `studio/src/leela/Bookends.tsx`. Sample: `channel/creative/maya-study-2026-11-18/teaser-v3-film.mp4` / `teaser-v3-short.mp4` (`TeaserV3.tsx`). Sounds: `studio/public/leela/` (bells + drone made by us), shared outro voice `studio/public/leela-outro/`.
- **No intro**: the owner dropped it ("intro sahi nahi lag raha"). `LeelaIntro` stays in the code, unused.
- **Frame 0 (Shorts)**: the main characters, large, plus the title plate (Hindi + English). Instagram shows frame 0 as the cover. No curtain, black or empty sky at frame 0. **Films** open normally (the scripted shloka opening; a dark stage and lamp is fine), owner 2026-11-18 (PRINCIPLES 43). **From the Ravana's Curses film on (owner, 2026-11-28): films open on the mid-action hook (title's question by 0:10), the shloka card comes right after the hook, and the "last time" line stays out of the first 60 s (PRINCIPLES 42, 45).**
- **Emblem**: the brand "AM" ring redrawn as a gold lotus mandala (`Emblem`).
- **Film outro (~15 s, `LeelaOutro`, placed over the last scene with `bg={false}`)**: curtains close; left gold frame = YouTube end-screen "next video" element ("अगली कथा: <title>"); right emblem = subscribe element; four medallions Like / Share / Subscribe / Comment pop and light up as Knox says each word; a small Hanuman blesses the viewers. Set the YouTube end screen to these two boxes.
- **Shorts outro (4.5 s, `LeelaShortOutro`, 9:16)**: curtains close on the emblem, Like / Share / Subscribe light up with Knox line 03, "पूरी कथा चैनल पर".
- Voice for the "last time" / "next time" lines and the outro: `voice-playbook.md` section 6.

## 6. Staging rules (owner, 2026-11-18, PRINCIPLES 47-53)
- **Facing:** left of centre faces right, right of centre faces left, middle faces its nearest neighbour, a lone figure faces whom it speaks to (slot logic mirrors the figure around its own x; lying/pranam/creatures are not mirrored).
- **Named = shown:** a line that names a person shows that person (figure, fallen body, or orb/inset). Fire only on fire/lamp lines.
- **Seated right:** `sitCross` on the ground, `sitThrone` on a throne, `sit` only on a drawn seat, `kneelHan` for kneeling; nobody over a fire; no two neighbours in a group in the same pose.
- **Consistency:** one person = one preset all film; "a/b/c/d xN" = each named person once; travelling groups stay the same people.
- **No flat shadows:** dread shots dim the full puppet (~70%), never a one-colour fill.
- **Physics:** every new pose passes the `body-physics` skill (`.claude/skills/body-physics/SKILL.md`), built by the `character-editor` agent, additive in `Figure.tsx`. Reference builds: `PhysicsSampleVib.tsx` (lunge + throne), `PhysicsSampleRama.tsx` (sitCross), audits in `channel/characters/drafts/vibhishana/` and `drafts/rama/`.
