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
- Poses: `stand`, `bless` (abhaya hand), `fold` (namaste), `point`, `hold` (weapon), `bow` (archer), `proud` (hands on hips), `angry`, `think`, `flute`, `veena`, `cradle` (baby), `sit` (throne), `walk` (loop).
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

## 5. Intro and outro (same in every video, owner 2026-11-18)
Code: `studio/src/leela/Bookends.tsx`. Previews: `channel/creative/leela-bookends/` (`intro-4s.mp4`, `outro-10s.mp4`, `short-outro-3s.mp4`). Sounds: `studio/public/leela/` (bells + tanpura-style drone made by us, outro bed uses `brand/music/cinematic.wav`).
- **Emblem**: the brand "AM" ring redrawn as a gold lotus mandala (`Emblem`), with the line "कथाएँ जो याद रह जाएँ".
- **Intro (4 s, `LeelaIntro`)**: closed curtains, emblem and name glow in with two diyas and bells, curtains open onto the story's first scene (`theme` prop = first scene's theme). Placed **after** the hook, never at 0:00.
- **Outro (10 s, `LeelaOutro`)**: curtains close; left gold frame = YouTube end-screen "next video" element (title in `nextHi` / `nextEn`), right emblem + SUBSCRIBE = subscribe element. Set the end screen in YouTube Studio to these two boxes.
- **Shorts (3 s, `LeelaShortOutro`, 9:16)**: curtains close on the emblem and "पूरी कथा चैनल पर". No intro in Shorts.
- Voice for the "last time" / "next time" lines: `voice-playbook.md` section 6.
