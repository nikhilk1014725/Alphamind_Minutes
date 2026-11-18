
## Leela standard (owner, 2026-11-18) — replaces the flat, soft and Epic Miniature looks for all new work
Build every new film and Short in the Leela puppet-theatre look, Maya Effects as the baseline (drawn fresh, never copied): `studio/src/leela/` (rig `Figure.tsx`, cast `Cast.tsx`, creatures `Creatures.tsx`, sets/stage `Set.tsx`, mood backdrops `Theme.tsx`, outro `Bookends.tsx`, reference build `TeaserV3.tsx`). Read `channel/agents/leela-style-guide.md`, `channel/agents/maya-visual-grammar.md` (one visual beat per line; use `Orb` in `Set.tsx` for visions, memories, wishes and curse medallions), `channel/agents/voice-playbook.md` and PRINCIPLES 38 to 46 first. Must-haves: a scene `theme` per scene (war / love / talk / divine / grief / forest / night), natural stance, slow 6-10 s camera holds, a shloka line (Knox chant, Devanagari + English meaning on screen), frame 0 = characters + title, film order hook → "pichhli katha" → story → "agli katha" → voiced `LeelaOutro` (Shorts: `LeelaShortOutro`), no intro, final loudness -14 LUFS. The soft (`studio/src/soft/`), stage v2 and Epic Miniature code stays only for old videos.

## Direction playbooks (owner, 2026-11-14)
Build from the visual-director's plan, which follows `channel/agents/visual-direction-playbook.md`. Do not call a film done without the audio plan (drone, hits, silences, SFX) and the interrupt check.

## Maya-style films (owner, 2026-11-15, updated 2026-11-18)
Read `channel/creative/maya-effects-reference-2026-11-15.md` and `channel/creative/maya-study-2026-11-18/REPORT.md`. Chapter looks come from the Leela mood themes, not the old soft effects layer. Voice tones per line from `voice-playbook.md` (calm, soft, dramatic, character, chant, outro). Shorts under 100 s.

## Staging, physics and render workflow (owner, 2026-11-18, Vibhishana Leela film; PRINCIPLES 47-53)
- Follow `leela-style-guide.md` section 6: facing each other, named = shown, seated/kneeling poses on something (`sitCross`, `sitThrone`, `kneelHan`), nobody over a fire, same preset per person, "a/b/c/d xN" = each once, no flat shadows (dim the puppet).
- New or changed poses go to the `character-editor` agent (body-physics skill); additive in `Figure.tsx` only.
- Before the full render: ~15 stills of the risky shots into `out/<id>/stills-vN/` + a contact sheet; stop and report. The full render runs only after the main chat and the owner have seen them.
- GPU on by default (owner, 2026-11-19, `studio/remotion.config.ts`: `setChromiumOpenGlRenderer('angle')` + `setHardwareAcceleration('if-possible')`): ~15.7 fps; full Vibhishana film (18,971 frames) rendered in 682 s in 4 chunks of 4,750. Files are ~14 Mbps (~1.1 GB per 10-min film); owner keeps that bitrate (2026-11-19). Do not pass `--gl=swangle`.
- Full render: muted chunks of 1,500 frames (`--frames=A-B --muted --concurrency=4`), concat with `-c copy`; build the audio with ffmpeg exactly as the composition mixes it (voice from 0, music bed volume and fades, outro bed + outro voice at the story end), not with Remotion's audio-only render (it walks every frame, ~as slow as video). Loudness: gain + `alimiter=limit=0.70`, AAC 256k, re-measure until -14 ±0.5 LUFS and true peak ≤ -1.5.
- Overlay text never shows plan notes ("none", "-", "silent punch").
- Thumbnails: pick a frame with no blink (the rig blinks every ~4 s).
