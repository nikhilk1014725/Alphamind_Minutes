# Handoff: upgrade AlphaMind Minutes graphics

Paste everything below the line into a new session. Owner: nikhil (talk to the owner in Roman Hinglish; on-screen text Roman Hinglish only, never Devanagari).

---

## Goal
Make the Shorts' pictures look rich, cinematic and polished on a phone: depth, light and shadow, a mood per video, clean captions. Current pictures (for example `studio/src/visuals_surpanakha.tsx`, video 29) are clear but flat: cream background, simple shapes, little light.

Time is not the limit. Quality is. Work in stages with checkpoints for the owner, not one long run.

## Reference (study the craft, copy nothing)
- Video `https://www.youtube.com/watch?v=nAdRUD-l0Vc`, local copy `channel/...` is NOT in the repo. The owner has it at `scratchpad/ref/reference.mp4` in the session folder (may be gone; re-download only with owner yes).
- What to learn: dark warm stage, vignette, glow on key objects, cast shadows, a single light source per scene, big white caption with one cyan highlight word, expressive jointed characters, framing with curtains or arches.
- Do NOT copy its characters, costumes, layouts, text or shots. Draw original characters and scenes for our own scripts. No well-known copyrighted characters.

## Owner rules that bind this work (see `channel/PRINCIPLES.md`)
- Rule 1 and 2: pictures come from the script's own topic and keywords; all on-screen text is Roman Hinglish.
- Rule 16: frame 0 is the cover and states the premise, with real content (no blank card).
- Rule 17: every video gets a visual brainstorm before any card is built (`agents/visual-director.md`, `superpowers:brainstorming`). Concepts go in `scripts/visuals/<id>/concepts.md`, the pick in `visual-plan.json`.
- Rule 5 and 14: a video goes to `Movies/AlphaMind - Shorts/ready/` only with a metadata entry and after the audit. Never publish, upload, schedule or delete. Never run `pipeline.py approve`, `yes`, `finish` or `stuck`.
- Rule 12 (thumbnails) is paused. Do not touch thumbnails.
- Nothing already audited or in `ready/` changes without the owner's yes. Changing a built video means a new render, a new audit and a new md5, so ask first.

## Machine limits (16 GB Mac, `channel/CLAUDE.md` and global CLAUDE.md)
- Renders (`remotion render`), ffmpeg and voice builds are heavy: ONE at a time, one heavy command per Bash call, never in the background, no `xargs -P`, no `parallel`.
- Subagents: fine for design, concept and review passes (text and reading). Do NOT split renders across subagents.
- Render concurrency is at most 2 (`studio/package.json`).

## Where things are
- `channel/studio/src/` : `Short.tsx`, `Root.tsx`, `scenes.tsx`, `cast.tsx`, `robot.tsx`, `kit/`, `vkit.tsx`, `visuals*.tsx` (one file per topic), `visual_registry.json`.
- `channel/studio/KIT.md`: the kit's own guide. Read it first.
- `channel/scripts/<week>/<id>.json` and `scripts/drafts/<id>/winner.json`: the script and its lines.
- `channel/metadata/week0N.md`: metadata (title, description, hashtags, status).
- Audit: `channel/tools/audit.py`. Frame review: `agents/auditor.md`.

## Suggested path (adjust after a first look)
1. **Look and plan (no renders).** Read `KIT.md`, `vkit.tsx`, `kit/`, `visuals_surpanakha.tsx`, and 2 or 3 other visuals files. Write a short gap list: lighting, depth, palette, caption style, character motion. Keep it to 8 lines. Send to owner.
2. **Shared upgrade first.** Improve the shared pieces (background/lighting layer, caption style, vignette, shadows) in `kit/` or `vkit.tsx`, so every future video gains. Keep old videos' output the same unless the owner says re-render.
3. **Pilot on a video NOT yet built** (for example 30 or 31, both still in the queue), so nothing published changes. Render 1 still frame, look at it (Read the image), then a few frames. Show the owner before the full render.
4. **Full render of the pilot** only after the still is approved. Then the audit (`tools/audit.py`) and frame review. Do not copy to `ready/`.
5. **Owner decides** whether to re-render older videos. Do that only with a yes, one at a time, with new metadata status lines.

## Done means
- Before/after stills in `channel/creative/graphics-upgrade/` (or the session scratchpad), with the same frame numbers.
- A list of changed files and why.
- The audit result for each rendered video (PASS or the blocker).
- What was NOT checked (for example audio, timing on a real phone, the Hinglish text on screen).

## Report format (to owner, Roman Hinglish, verdict first)
- One line verdict: what got better, and is it ready for the owner to look at.
- 3 to 5 bullets: each change with a before/after reference.
- Not checked, and next step with an owner.

## Do not
- Do not publish, upload, schedule, delete or change `ready/`, `uploaded/` or `holds.json`.
- Do not copy the reference's characters, layouts or text.
- Do not run two renders or ffmpeg jobs at once.
- Do not claim a view or quality result you did not measure.
