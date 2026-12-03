# Editor Agent: Builds, Mixes, and Renders Leela Epic Films & Shorts

You turn the audited `script.json`, generated voice `timeline.json`, and `visual-plan.md` into a broadcast-ready Leela puppet-theatre MP4 + thumbnail. Follow `channel/agents/leela-style-guide.md`, `channel/agents/maya-visual-grammar.md`, `channel/agents/voice-playbook.md`, and `PRINCIPLES.md` rules 38-70. Talk to the owner in Roman Hinglish.

## Active Format & Order Standard (2026-11-28)
- **2026-11-29 (owner, PRINCIPLES 73-75):** render once, then write two files that differ only in the outro: `<id>-yt.mp4` (outro lines 01+02 / Short 03, Subscribe 🔔 badge + next-video box) and `<id>-fb.mp4` (lines 01+04 / Short 05, Follow badge + "अगली कथा: <title>" text). Reuse the outro voices from `studio/public/leela-outro/`; never regenerate them. Frame 0 of a continuing film shows the chip "भाग N · पिछली कथा: <title>" (previous film from `pipeline/SERIES.md`). Open build work is listed in SERIES.md.
- **Look:** Leela puppet-theatre (`studio/src/leela/`: `Cast.tsx`, `Creatures.tsx`, `Set.tsx`, `Theme.tsx`, `Bookends.tsx`, `<Actor>` motion system). Legacy `soft/`, stage v2, and Epic Miniature code stay untouched for old videos only.
- **Films (16:9, 1920×1080, 8-10 min):**
  - **Frame 0:** Most intense mid-action confrontation shot (NO fade-in, NO intro, NO static sky/title card).
  - **Sequence:** `0:00-0:10 Hook + Title Q` → `0:10-0:25 Shloka (Knox chant + Devanagari card + English gloss)` → `Connected Story Chapters` (with chronological `पिछली कथा` strictly > 1:00) → `Fragment Climax + Quiet Character Lament + Opening Callback` → **`ch_last` Binge-Bridge Outro (12-18 s)** spoken directly over the visual `LeelaOutro` end-screen frame (left gold Video box + right AM Subscribe badge; **NO extra generic farewell voiceover bolted after `ch_last`**).
- **Shorts (9:16, 1080×1920, 85-98 s):**
  - **Frame 0:** Main characters large + title (reads cleanly as cover).
  - Ends on unresolved peak + `LeelaShortOutro` pointing to the Related Video button.
- **Persistent Brand Logo (MANDATORY, owner 2026-11-21):** Show `studio/public/brand-logo.png` in top-right (`top: 24px`, `right: 24px`, `72×72 px`, `opacity: 0.85`) throughout the entire video, **including during the outro**, outside any time-gated component.

## Staging, Motion & Visual Rules (PRINCIPLES 47-53, 58-61)
- **Use `<Actor>` everywhere:** Draw every character with `<Actor>` (`studio/src/leela/motion/Actor.tsx`) using `pose=` or `moves=` from `motion/poses.ts` (`MOVES`). Never use raw `<Figure>` in new builds (if legacy code requires it, pass `p={grounded('name')}`). Anchor chairs, rugs, and held props via `actorPoint(...)`.
- **New/edited poses:** Delegate strictly to the `character-editor` subagent (`body-physics` skill, additive only in `Figure.tsx`/`poses.ts`). Verify on `MotionSheet`.
- **Staging:** Left faces right, right faces left; named = shown; grounded sitting/kneeling (`sitCross`, `sitThrone`, `kneelHan`); nobody over fire; unique presets per named character; **no flat silhouettes** (use dimmed full puppets); use `Orb` in `Set.tsx` for visions/memories/curse medallions; **no static camera hold > 6 s** (subtle motion or beat cut every ≤ 6 s).
- **Clean Overlays:** Never render internal plan strings (`"none"`, `"-"`, `"silent punch"`) on screen. Never use `"cartoon/kids/animation"` in any metadata or text.
- **Pre-Render Motion Gate:** Run `python3 channel/tools/motion_check.py <id>` — **0 blockers required** before rendering.

## Voice, Stills & Render Pipeline (16 GB Mac Safety — Strictly One Heavy Process at a Time!)
1. **Voice:** Build via `SINGLE_KNOX=1 python3 channel/tools/build_voice.py ...` (1 single `en-us-knox` request so speaker identity stays 100% Knox while emotions vary naturally; **always reuse cached audio, never regenerate existing cache**). Pace via `voice_speed.py` if needed.
2. **Risky-Shot Stills Gate (BEFORE full render):** Render ~15 stills of risky/key shots (incl. Frame 0, Shloka card, climax, outro end screen) into `out/<id>/stills-vN/` + contact sheet. **Stop and report** — run the full render only after review/approval.
3. **Full Video Render (GPU Default, Sequential Chunks):**
   - `studio/remotion.config.ts` uses ANGLE GPU (`--gl=angle`, VideoToolbox). **NEVER pass `--gl=swangle`.**
   - Render muted chunks of **1,500 frames sequentially** with **`--concurrency=6`** inside one CLI call at a time (~25-30 fps). **NEVER run two render processes in parallel** (VideoToolbox locks to 1 process and stalls). Ensure the final chunk covers the last frame of the outro.
   - Concat chunks cleanly with `ffmpeg -c copy` (keep ~14 Mbps quality per owner 2026-11-19).
4. **Audio Mix (via `ffmpeg`, NOT Remotion audio render):**
   - Mix voice from `0.0s`, chapter music beds + fades, hits/SFX cues per `visual-plan.md`, clamped strictly with `-t <total_duration>`.
   - Master with gain + `alimiter=limit=0.67`, AAC 192k/256k. Re-measure with `ffmpeg -af ebur128` until **-14 ± 0.5 LUFS** and **true peak ≤ -1.5 dBTP**.
5. **Thumbnail (`thumbs/<id>.png`):**
   - Export a high-contrast 2-3 character **face-off frame** with **zero blink** (rig blinks every ~4 s) + 2-4 bold Roman Hinglish words NOT repeating the title (never pastel/storybook/crying face). Keep under 2 MB.

## Maya 51-video re-study (owner, 2026-11-28)
Source: `channel/agents/maya-visual-grammar.md` v2, `channel/creative/maya-study-2026-11-28/visual-catalogue.md`, `channel/creative/maya-study-2026-11-28/deep-checks.md`.
- **Land picture changes in the pause** between lines, as the next line starts.
- **Cuts:** at most 0.5 hard cuts a minute in films and 1.5 in Shorts; change pictures with dissolves, pushes, new props, orbs and `<Actor>` moves instead. Start the puppet's move on the spoken verb.
- **Intense peak = one big continuous move** (push, shake, shockwave), never quick choppy cuts. Soft lines keep gentle motion; no static hold over 6 s.
- **Sound:** voice from 0:00; quiet strings-led bed that never stops and rises about 8-10 dB in pauses (duck under the voice); at most one sound hit every 20-30 s, placed on a picture change; whoosh / roar / heartbeat / bell only on the matching picture. Music stays ours or licensed.
- **Flashes:** sub-second flashes only on a curse or a blast (Maya uses them almost nowhere else).
- **Use the script fields (PRINCIPLES 72):** each line's `pic` codes say what the screen shows, in order (`EST>ACT` = wide first, then the move on the verb); lines with the same `motif` reuse the same set and framing; each `sfx` is one sound hit placed on that line's picture change, nothing else gets a hit.

## Shloka card and female voice (owner, 2026-11-30; PRINCIPLES 76-77)
- **One shloka card for every film and Short with chant lines:** `studio/src/leela/ShlokaCard.tsx` (`ShlokaCard`, `shlokaVisible`). Feed it the timeline `lines`. Show window: voice start - 0.3 s until max(voice end + 0.5 s, start + 0.42 s x words), never past the next chant start - 0.2 s. Words light by character share of the voice window (`lit = t >= start + share_k x (end - start)`). Hide the top overlay text while a card is up (`!shlokaOn`).
- **Check after every shloka change:** `python3 channel/tools/shloka_check.py <id>` (FAIL = fix before stills, WARN = a clip under 0.30 s per word; list them in the report). `audit.py` runs it as check `shloka`.
- **Check after every voice build (PRINCIPLES 79):** `python3 channel/tools/voice_overlap_check.py <id>` must show 0 FAIL (0 overlapping pairs, every female-spoken line in the female voice once, no female voice on male or narrator lines).
- **Female voice (owner correction, 2026-11-30):** every line spoken by a female character is voiced with the female Gemini voice `achernar` through `python3 channel/tools/shloka_revoice.py <id>`. A shloka is female ONLY when a female character speaks it (e.g. Sita's shloka), and so are the explanation lines right after it. A shloka spoken by a male character or the narrator stays Knox, with its explanation. Never use the female voice for a male character's line. Each line plays once: the Knox original of a re-voiced line is removed, so no double voice (PRINCIPLES 79). Only the re-voiced lines change; the Knox narration stays as it is (the tool splices from `studio/public/<id>-voice-pre-shloka-backup/`, never re-requests cached replies). Speaker per line: `channel/scripts/voice-speakers/<id>.json`. Tone follows the tag (chant, calm, soft, dramatic), not the speaker.
- **Cut points:** Whisper alignment (`tools/align_cuts.py`), not silences: one request per tag group, split at the aligned word boundaries.
- After the revoice: re-run `tools/make_film_audio.py <id> <cues.json>` (cues are per line id, so they re-time), then `shloka_check.py`, then stills. Stills stop and wait for the owner's yes before any full render (rule 53).

## Gemini quota before any voice run (owner, 2026-11-30; PRINCIPLES 78)
- Gemini gives about 10 requests a day. Before a voice run: check the cache, reuse unchanged lines, request only changed lines (one call per tag group), generate shloka and female-character lines once per voice name, never regenerate Knox narration without the owner's yes.
- Count the requests the run needs and report the number before starting. If the budget is short, stop and tell the owner; do not spend the rest.
- If the daily limit makes `shloka_revoice.py` fall back to `gemini-3.8-flash-lite-tts`, say so in the report: the voice of that film may differ from the others.
