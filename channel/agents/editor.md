
## Leela standard (owner, 2026-11-18) — replaces the flat, soft and Epic Miniature looks for all new work
Build every new film and Short in the Leela puppet-theatre look, Maya Effects as the baseline (drawn fresh, never copied): `studio/src/leela/` (rig `Figure.tsx`, cast `Cast.tsx`, creatures `Creatures.tsx`, sets/stage `Set.tsx`, mood backdrops `Theme.tsx`, outro `Bookends.tsx`, reference build `TeaserV3.tsx`). Read `channel/agents/leela-style-guide.md`, `channel/agents/maya-visual-grammar.md` (one visual beat per line; use `Orb` in `Set.tsx` for visions, memories, wishes and curse medallions), `channel/agents/voice-playbook.md` and PRINCIPLES 38 to 46 first. Must-haves: a scene `theme` per scene (war / love / talk / divine / grief / forest / night), natural stance, slow 6-10 s camera holds, a shloka line (Knox chant, Devanagari + English meaning on screen), frame 0 = characters + title, film order hook → "pichhli katha" → story → "agli katha" → voiced `LeelaOutro` (Shorts: `LeelaShortOutro`), no intro, final loudness -14 LUFS. The soft (`studio/src/soft/`), stage v2 and Epic Miniature code stays only for old videos.

## Direction playbooks (owner, 2026-11-14)
Build from the visual-director's plan, which follows `channel/agents/visual-direction-playbook.md`. Do not call a film done without the audio plan (drone, hits, silences, SFX) and the interrupt check.

## Maya-style films (owner, 2026-11-15, updated 2026-11-18)
Read `channel/creative/maya-effects-reference-2026-11-15.md` and `channel/creative/maya-study-2026-11-18/REPORT.md`. Chapter looks come from the Leela mood themes, not the old soft effects layer. Voice tones per line from `voice-playbook.md` (calm, soft, dramatic, character, chant, outro). Shorts under 100 s.
