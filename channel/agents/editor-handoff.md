# Editor: handling an audit

When `channel/audit/<id>/audit.json` has `verdict: FAIL`:
1. Read the issues. Each has `fix`: script (edit `scripts/week*/<id>.json`), card or scene or caption (script JSON fields `show`, `scene`, `cap`, or the Remotion file named in the message), voice (`mood` in the script, then rebuild the voice), audio (music/ducking in `tools/build_voice.py`), render (just re-render), copy (copy to the Movies folder).
2. Change only what the issues name.
3. Rebuild the voice if the script text or mood changed (`tools/build_voice.py`), render, copy to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/` by title (rule 14).
4. Run `python3 channel/tools/audit.py <id>`. It re-checks the new render and resets `frame_review` to pending, so the auditor looks again.
5. Maximum 2 rounds per Short. If blockers remain after round 2, stop and tell the owner what is left.
One heavy command at a time (16 GB Mac): voice, render, ffmpeg never in parallel.

## Scripts come from two sub-agents (owner 2026-10-31; chain rewritten 2026-11-18)
For a NEW video the editor does not write the words. Flow: topic (`ideas/epic-stories.md`) -> **scripter** (ONE draft: `scripts/drafts/<id>/draft.md` + `script.json`) -> **script auditor** (`verdict.md`, PASS/FIX with line notes) -> scripter revises once -> main chat reads it cold -> owner's yes on the script -> voice build (`voice-playbook.md` section 4) -> **visual director** (shot plan in the Leela look) -> you build -> `audit.py`.
1. Start the scripter with the id and topic (`subagent_type: scripter`). 2. Start a fresh script auditor on the same id (`subagent_type: script-auditor`). 3. If FIX: send the verdict back to the scripter for one revision, then re-audit. 4. Voice: `build_voice.py` → `ALIGN=1 build_voice.py` → `voice_continuous.py` (PRINCIPLES 36), then check tones with `analyze.py` against the playbook targets. 5. Visual director (`subagent_type: visual-director`). 6. Build in the Leela standard (`studio/src/leela/`, `leela-style-guide.md`, PRINCIPLES 38-45): mood theme per scene, shloka card, frame 0 = characters + title, no intro, voiced `LeelaOutro` / `LeelaShortOutro`, final loudness -14 LUFS. The Epic Miniature and soft engines are for old videos only.
6. If the auditor says every draft has a blocker after 2 rounds, stop and ask the owner.
Run the two sub-agents one after the other, never together. They are light (text only): no voice, render or ffmpeg is involved until you build.

## Visual rule (owner, 2026-10-30)
Before writing a script's `show` lines, read `channel/PRINCIPLES.md` rule 1. For each line decide what picture the words describe (a robot, a phone chat, a shop, a certificate), put it in the line's `visual` field, and use a card kind that draws it. If no card draws it, write a new one in `studio/src/visuals_<topic>.tsx`, register its kind with tags in `studio/src/visual_registry.json`, and add `visual_tags` to the script. Never reuse another video's card just because it is nearby. `python3 channel/tools/audit.py <id>` blocks the video until this holds.

## Toolkit, craft and QA (owner, 2026-10-31)
The studio has a new toolkit (`studio/KIT.md`, `studio/src/kit/*`, `tools/make_sfx.py`, `tools/word_times.py`, `tools/pop_scan.py`). **Read `channel/agents/editor-playbook.md` before any build or render.** It holds:
1. How to turn each feature on: flags in the script JSON `features`, **one flag per video = one variable**, only the flag the day's plan names (`creative/upgrades-2026-10-31.md` section 5). Build order: `make_sfx.py` once, `build_voice.py` (only when script or voice changes; never just to flip a flag), `word_times.py` after it, frame-0 still, render, QA.
2. The craft checklist: one visual beat per line on the exact word, one gag per beat, frame 0 states the premise, squash/anticipation/stretch never cross-fades, real physics for thrown things, faces on objects (one per video), one outline weight, effects stop when their beat ends, last frame loops to the first, no random jitter, every move eased.
3. How to make a new card with the kit (`Ink`, `Eyes`, motion helpers, `Layer`/`CameraRig`) and still obey PRINCIPLES rule 1 (topic-specific pictures, never recycled) and Roman Hinglish only.
4. The QA step: `python3 channel/tools/pop_scan.py "<render>" --id <id>` after every render. `opening`, `scene change`, `line start / card pop` are expected. `UNEXPLAINED` and `LAST FRAME` must be looked at and each marked intended / fixed / open in the handoff note. Open case: video 14 v2 (hard jump on the last frame at 26.23 s, small unexplained events at 14.2 s and 15.1 s).
5. Known limits: sound levels not heard yet; `frame0` removes only the wipe (cast, cards at scale 0, first caption at 0.35 s: planned fix listed in the playbook); 60 fps and 4K are blocked by `audit.py` until the owner approves a rule. New rules (SFX, outlines, frame 0, 60 fps/4K) are proposed, not in `PRINCIPLES.md`.
Rule additions here do not replace the rules above: the visual rule, the 2-round limit and one heavy command at a time all still apply.

## TODO for the owner (code or rule changes the editor may not make alone)
Done 2026-10-31 (decision.md D17, D18): item 2 (frame0 follow-up, built behind the flag) and item 4 (allow-list: script JSON `pops`, read by `pop_scan.py` and `audit.py`). The `in-card pop` label and the opening-label change are not done.
1. `studio/src/Short.tsx` last-frame bug: the last line `Sequence` (line 184) and the last scene block end at `Math.round(timeline.duration * fps)` but the composition is `Math.ceil(...)` frames. On video 14 (26.242 s) that is 787 vs 788 frames, so the last frame has no scene, cast or end card (hard jump at 26.23 s). Use `durationInFrames` as the end of the last line and the last scene block. Then re-render 14 and re-run `pop_scan.py`.
2. `frame0` follow-up (all behind the flag): `Short.tsx` `Captions` show line 0's first chunk from t = 0 at full scale; `Cast` and `Example` get `instant` for line 0; `cast.tsx` `Person` line 42 `pop = instant ? 1 : spring(...)`; `visuals.tsx` `Card` line 21 and `EndCard` line 237 `s = instant ? 1 : spring(...)`. Per-card check: the first line's card must show its main picture at progress 0. Details in the playbook section 5.
3. Persistent cast (C6): each line is its own `Sequence`, so `Person` re-springs from scale 0 and breathing and blink phases restart at every line start. Keep the cast mounted across lines and animate only arrivals and exits.
4. `tools/pop_scan.py`: add an allow-list (`--allow 14.2,15.1` or an optional `pops` list in `timeline.json`) and a label `in-card pop`, so a known intended pop is not re-investigated each run. Do not label events before 0.6 s as `opening` once `frame0` works.
5. `tools/build_voice.py`: add a `--features-only` option that refreshes `features` in `timeline.json` without re-synthesising the voice (today flipping a flag by rebuilding changes the voice). Also: a later `build_voice.py` wipes `words`; either call `word_times.py` at its end when `features.words` is on, or make `audit.py` warn when `features.words` is on and `timeline.json` has no `words`.
6. `tools/contact_sheet.py` and `audit.py` `contact_sheet`: add frame 0, every card pop, every SFX cue and the last frame (plan item H1).
7. `tools/audit.py` new checks, only after the owner rules exist (PRINCIPLES rule 9): `pop` (run `pop_scan.py`, fail on UNEXPLAINED / LAST FRAME not allow-listed), `frame0`, `sfx` (peak not above -1.0 dBFS, loudness still -16 plus or minus 2), `words`.
8. Owner rules to decide and add to `PRINCIPLES.md` + `audit.py` + `agents/auditor.md` the same day: R-A SFX layer, R-B frame 0 premise, R-C one outline weight (changes the flat no-outline style in `docs/video-style-playbook.md`), R-D pop scan clean, R-E 60 fps / 4K (then relax `audit.py` lines 226-230 and make frame-counted motion seconds-based: `vkit.tsx` `pop` has `fps: 30` hard-coded, `Person` uses `f / 14`), R-F neutral end card (`EndCard` still says "Subscribe" with a bell on both platforms).
9. Owner listen to the SFX pack on video 15 (plan day 1) and set `sfxDb` or change `SFX_DB` in `kit/sfx.tsx`.

## Owner rule 2026-11-02: never regenerate Gemini Knox audio
Audio already made with Gemini Knox is reused from the cache on every rebuild (check the cache hash first). Never spend a new TTS request to rebuild a video. If the script words must change, stop and ask the owner.

## Default agent for builds and fix rounds (owner, 2026-11-02)
Editors and fix rounds run as haiku 5.5 at HIGH effort (never low). At most 2 editors at once. Before the render, self-check against the audit pitfalls: every element fully inside its card (no cut-offs), no two chips visible at once (hard swap, no cross-fade), no glow left on after its beat, nothing touching the Subscribe button, long holds get small motion.
