# Build notes: film-r-vibhishana-leela (editor, 2026-11-18)

Composition: `channel/studio/src/leela/films/VibhishanaFilm.tsx` (id `FilmVibhishanaLeela`, registered in `channel/studio/src/Root.tsx`).
1920x1080, 30 fps, 20619 frames = 687.3 s (voice 672.3 s + LeelaOutro 15 s). Type check: clean for the new file. One old error in `src/soft/cast/Sita.tsx` was already there.

## How it is driven
- Line times, English subtitles (`cap`), shloka text: `public/film-r-vibhishana-leela/timeline.json`.
- Hold (camera move) timing, place, type, cast, theme, on-screen text, new assets: `shots.json` (read only).
- Holds play in order; each hold crossfades 0.6 s into the next. Inside a hold the active line decides the picture (place, theme, cast, insert or orb).
- Camera per hold: W/S/O slow push 1.0 to 1.08; M 1.2 to 1.34 on the focal figure; C 1.9 to 2.2 on the focal head; I 1.1 to 1.22. Frame stays covered at every zoom level.
- Cast text is parsed at runtime: names, poses, moods, talk, `xN` crowds (crowds drawn first, on a back row), silhouettes (type S, "dark", "shadow").
- Shloka cards (01.00a, 07.08, 08.03, 13.13): Devanagari verse, word-by-word glow as it is sung, reference line, English meaning.
- 01.00a = owner D1 opening: black stage, one lamp lights at 0.35 s, verse reveals at 2 s and 7 s, meaning at 14 s.
- On-screen text from `on_screen_text`: Devanagari line over English line, 2.6 s per part.
- Outro: `LeelaOutro bg={false}`, next = "Ravana's End" / "रावण का अंत" (title not final, tracker R15), starts at 672.29 s.

## Placeholders (`<Missing name="..."/>`)
35 names in total. To swap one: replace its `<Missing>` with the real asset. For presets, creatures and poses, add the real entry to `CAST` / `CREATURES` and drop the name from `MISSING_NAMES` / `MISSING_POSE` in the file. Place placeholders (`place:<name>`) are a full-frame dim box over a theme backdrop.

Exact line ids per placeholder (also in `channel/out/film-r-vibhishana-leela/placeholders.json`):

- `place:chita`: 14.01, 14.02, 14.05, 14.06, 14.07
- `place:dovetree`: 07.01, 07.02, 07.04, 07.05
- `place:nikumbhila`: 11.01, 11.02, 11.03, 11.05, 11.06, 11.08
- `place:ranbhoomi`: 12.01, 12.02, 12.03, 12.04, 12.09, 12.10, 12.11, 12.12, 12.13, 12.14, 12.15, 13.01, 13.02, 13.05, 13.07, 13.10, 13.11, 13.12, 13.13, 13.14, 13.15, 13.16, 16.01
- `place:yajnashala`: 03.01, 03.02, 03.03, 03.05, 03.06
- `courtier`: 01.02, 01.03, 01.05, 02.02, 02.03, 02.04, 02.05, 02.06, 02.07, 03.09, 04.01, 04.02, 04.11, 12.04, 15.03
- `pandit`: 03.02, 03.03
- `hunter`: 07.01, 07.02, 07.04, 07.05
- `dove`: 07.01, 07.02, 07.05
- `lankaCitizen`: 14.05
- `ravanaYoung`: 13.07
- `jackal`: 03.06
- `elephantLanka`: 03.05
- `kneelPose`: 08.08, 13.01, 13.05, 13.07, 13.10
- `liePose`: 12.12, 12.15, 13.01, 13.16
- `touchPose`: 09.04, 13.10
- `pranamPose`: 03.08, 08.08
- `coverMouth`: 11.12
- `handsThread`: 01.04, 14.04, 15.06
- `diyaMacro`: 05.09, 15.02, 15.06
- `hawanKund`: 03.03
- `mapTable`: 04.07
- `mapSand`: 09.11
- `lotusDrop`: 04.08
- `dryCloud`: 04.09
- `ladduThali`: 05.04
- `shadowNoose`: 05.06
- `eyeArrows`: 05.07
- `crownRock`: 06.09, 10.02
- `crownDust`: 16.02
- `cageNet`: 07.03
- `kalash`: 09.15
- `orbGrove`: 01.12
- `orbDove`: 06.12
- `orbPenance`: 13.07

## Stills (channel/out/film-r-vibhishana-leela/stills/)
- `f00_frame0_hook.png`: 0 s, dark stage, lamp not yet lit.
- `ch01_01-07_sabha_insult.png`: 36.7 s, court, Ravana and Vibhishana.
- `ch02_02-05_orb_hanuman.png`: 77 s, memory orb (flame fallback inside), courtier placeholder.
- `ch04_04-10_war_shake.png`: 191 s, war theme, Ravana.
- `ch07_07-01_orb_dovetree.png`: 282 s, shows insert 07.03 (cageNet placeholder), not the 07.01 orb.
- `chant_08-03_ravana_shloka.png`: 353 s, shloka card.
- `ch09_09-16_sea_water_crown.png`: 443 s, vanara crowd, Vibhishana, Rama.
- `ch15_15-06_final_diya.png`: 662 s, final image (diyaMacro and handsThread placeholders).
- `outro_680s_leela_outro.png`: 680 s, LeelaOutro.

## Known gaps (not built)
- No full video render, no audit.py, no voice or Gemini calls, no git commit, no edits to script, timeline or voice (per brief).
- Music: uses `public/film-r-vibhishana-leela/music.wav` looped at 0.14. Not checked against `channel/brand/music/cinematic.wav`. The SFX cues in visual-plan section 7 are NOT applied yet (`tools/make_film_audio.py` not run).
- Word-by-word gloss for 07.08 / 08.03 / 13.13 not built. Cards show the Devanagari glow and English meaning only.
- Orb content: Missing where an orb asset is named (orbGrove, orbDove, orbPenance). Otherwise a flame placeholder sits inside the orb.
- Theme change is a hard cut per line (no 1 s blend yet). Hold-to-hold crossfade is 0.6 s.
- Poses Figure does not have yet (kneel, lie, touch, pranam, coverMouth) show as placeholders. No sit/bow approximation.
- Pose changes happen at a line change (cut), not blended.
- Figure scale and camera values are first guesses. Tune after the real assets land.
