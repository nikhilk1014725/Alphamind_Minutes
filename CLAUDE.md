# AlphaMind Minutes — rules for every session in this repo

## Review inbox first (owner rule, 2026-10-31)
The scheduled manager jobs (daily stats, creative ideas, research, Monday brief, Sunday report) write files the owner must review. **At the start of every session, before any other work (new videos, scripts, builds, publishing), check the inbox:**

```
python3 channel/tools/review_inbox.py
```

- **The first reply of every chat starts with a "Manager feedback waiting" block**, whatever the owner's first message is about. It lists each pending file with a one-line verdict and the step the owner can take (approve a topic, approve an idea, say "reviewed"). If the inbox is empty, say nothing about it.
- If it lists files, tell the owner first. Read them, give a short summary of each (verdict first, what it recommends, what needs the owner's yes), then ask: review now, or skip for today?
- Only after that, do the owner's request. If the owner only asks a quick question, answer it but raise the inbox in one line first.
- Mark a file reviewed (`python3 channel/tools/review_inbox.py ack <path>`) only when the owner says so in chat. Never ack on your own.
- A SessionStart hook in `.claude/settings.json` prints the inbox at the start of each session. If the hook did not run, run the command yourself.
- Topics are approved and videos go public only on the owner's own words in chat (see `channel/agents/manager.md`, "Pipeline"). (Superseded for topic picking and public posting by the 2026-11-01 standing order in `channel/decision.md`.)

## Project skills (owner, 2026-11-01)
Two skills live in `.claude/skills/` (from github.com/Jakeschincariol/youtube-agent-skill, only these two kept):
- **`yt-package`**: lints a title (and thumbnail words) with `title.py`. Used by the scripter (draft titles), the manager (3 title candidates per slot) and `growth-playbook.md` section 2. Its 3-word thumbnail limit does **not** apply here: `PRINCIPLES.md` rule 12 does.
- **`yt-viral`**: ranks competitor videos by multiple over each channel's own median with `swipe.py`. Optional second look in the Research agent (`agents/research.md`, step 3). Needs 4 or more videos per channel; public data only.
Both skills' word rules are English, so on Hindi/Hinglish text their scores are a rough guide only. Neither publishes anything. Audience text follows the 2026-11-12 rule below.

## Instagram tools (2026-11-02, from github.com/Jakeschincariol/instagram-agent-skill, MIT)
- **`ig-caption`**: `python3 .claude/skills/ig-caption/caption.py <caption.txt>` lints an Instagram caption (125-character feed cut, hashtag cap of 5, one ask). English-tuned; tag count and cut point are reliable. Hashtag rule change is pending owner decision: see `channel/creative/ig-skill-review-2026-11-02.md`.
- **`ig-hooks`**: `hooks.json` (26 hook formulas), `hookscore.py` (reject-only: catches weak hooks, cannot pick winners), `beats.py` (timed beat sheet). English-tuned, rough guide on Hinglish.
- Neither posts anything. Audience text follows the 2026-11-12 rule below.

## Manager files must offer options (owner rule, 2026-11-01)
- Every manager, creative or research file ends with a **Decisions** section. Each decision has 2 to 4 pick-one options (Approve / Reject / Change / Later) and a free-text suggestion slot. A file that only informs still offers "Mark reviewed / Keep open".
- Never write "nothing needed from you". The owner must always have something to pick, so they can mark a file reviewed.
- When the inbox is not empty, build a review checklist page (HTML artifact with chips per decision, a notes box and a "Copy my answers" button, template: `channel/stats/review-checklist.html`). The owner pastes the answers into chat. Then ack the files they chose "Mark reviewed" on.

## Talk to the owner in Hinglish (owner rule, 2026-11-04)
- Every agent (main chat and sub-agents) speaks to the owner in Roman Hinglish: replies, summaries, questions, reports, checklist pages and manager files the owner reads.
- Keep it simple and short, verdict first. File names, commands and model names stay as they are.
- This is about talking to the owner. Audience-facing text follows the 2026-11-12 restructure rule below (Hindi narration, English subtitles, Devanagari allowed in titles and descriptions of new videos). Code and agent rule files stay in English.

## Restructure to epic films + Shorts (owner, 2026-11-12) — wins over older lines in this file
Owner agreed the plan in `channel/pipeline/restructure-checkpoints-2026-11-12.md` (CP0 to CP10). New hard rules: `channel/PRINCIPLES.md` rules 20 to 27.
- Indian epic stories only. One story = one 8 to 12 min film (posted on YouTube and Facebook) + 2 or 3 Shorts under 100 s (85 to 98 s) (the publisher posts them on YouTube, Instagram, Facebook).
- Hindi narration, English subtitles. For NEW videos Devanagari is allowed in titles, descriptions, chapters and place labels (title: `English | देवनागरी`). The old "Roman Hinglish only, never Devanagari" rule applies to older videos only. Talking to the owner stays Roman Hinglish.
- YouTube audience answer: No, it's not Made for Kids. Films need a 1280x720 thumbnail.
- **Where each video goes (owner, 2026-11-19):** long films (8-12 min) go only to YouTube and Facebook (Instagram Reels are about 3 min max). Every Short (85-98 s) goes to all three: YouTube, Instagram and Facebook. Films and Shorts are never deleted or replaced to make room for a new one: old and new stay side by side.
- Non-epic videos are archived (`channel/pipeline/archive-note-2026-11-12.md`). `pipeline.py add` refuses non-epic lanes.
- Scheduled manager and upload jobs are PAUSED by the owner (2026-11-12) until the new format is ready; resume them one by one with the owner's yes.
- Upload rule (owner, 2026-11-19): every upload goes Public directly on the day it is posted (no Private-first step). Long films: YouTube + Facebook. Shorts: YouTube + Instagram + Facebook.
- Git: this folder is a git repo (remote `Alphamind_Minutes`, private). Commit before each restructure step.


## Story and visual direction (owner, 2026-11-14: "best of the best in every thing")
- Skills copied from github.com/yaxeen/storytelling-skills (MIT, credit in `.claude/skills/STORYTELLING-SKILLS-LICENSE`): `storytelling-hooks`, `long-form-youtube`, `titles-and-thumbnails`, `retention-audit`, `channel-formula`. Dropped as not useful: carousel-narratives, email-hooks, wireframe-writer, wireframe-reviewer.
- Our rules built on them: `channel/agents/story-playbook.md` (scripting and storytelling), `channel/agents/visual-direction-playbook.md` (visual direction), `channel/agents/viral-style-guide.md` (hard checks). Scripter, script-auditor, visual-director and editor follow them; the look is the Leela standard below.
- Packaging first: title + thumbnail pair is locked before the script. After a publish, run retention-audit with the Studio retention graph and update the channel formula.


## Maya-style films (owner, 2026-11-15) — read before any new film or Short; wins over older lines
Owner agreed the plan in `channel/creative/maya-effects-reference-2026-11-15.md` (target: Maya Effects' Kakbhushundi video). Hard rules: `channel/PRINCIPLES.md` rules 28 to 35 (35 = scripts that work for young AND elder viewers, and backgrounds full of traditional design elements). In short:
- **Film opens with a shloka** (required in every film and Short, see Leela standard / PRINCIPLES 45), then a mid-action hook; **every chapter ends with the question the next chapter answers** (handoff lines listed in the script); `story-playbook.md` section 12.
- **Voice: Gemini Knox only**, tone per line from `channel/agents/voice-playbook.md`; no Cruz. **Shorts under 100 s**, 9:16.
- **Look: the Leela standard below** (the soft style and its effects layer are retired for new work). Never copy another channel's characters, puppets or music.
- **The scripter prompt was rewritten 2026-11-15** (`agents/scripter.md`, and `agents/visual-director.md` for the pictures) from the storytelling-skills repo + Maya study: chant cold open, chapter ladder, a picture note per line. Scripter writes films and Shorts (rewritten 2026-11-18 from the Maya study); the main chat reads each draft cold before the visual plan. **Next film: Ravan's end** (promised in the Vibhishana outro, line 13.11.2, `ideas/epic-stories.md` R15). The Vibhishana film (R13) is done.
- State of work on 2026-11-18 (later): Vibhishana Leela remake (#50, `film-r-vibhishana-leela`) v3 owner-approved, in `ready/` with thumbnail B and English .srt; NOT published (owner decides publish and what to do with the live #49).
- State of work on 2026-11-18: Vibhishana film #49 live since 2026-11-17 on YouTube (https://youtu.be/8LCWQSZSguA) and Facebook (https://www.facebook.com/reel/2209071093819503/); file in `uploaded/`; it was built in the OLD look (soft style, v2 cast). Any remake or new film follows the Leela standard below. Indrajit Short 1 posted 16 Nov; Shorts 2 and 3 go out 18 and 20 Nov 19:00 IST.
- **Script chain (2026-11-18):** scripter writes ONE draft (`draft.md` + `script.json`, `agents/scripter.md`), `tools/leela_script_check.py` checks it, script-auditor reads it cold (`verdict.md`), scripter revises once, main chat reads it cold, owner says yes, then voice → visual director → editor → `audit.py`.

## Character library (owner, 2026-11-16)
All characters and creatures live in ONE place: `channel/characters/` (`README.md` has the rules, `REGISTRY.md` is the table with status, code file and stills; drafts in `drafts/<name>/`, owner-approved finals in `approved/<name>/`; code in `channel/studio/src/leela/`, older looks in `soft/`). Every agent reads `REGISTRY.md` before drawing a character, saves its stills in `drafts/`, updates its registry row, and never redraws an `approved` character without the owner's yes. Only the owner's words move a character to `approved`.
Quality bar for new characters (limbs, animal heads, faces, costume, small-size and silhouette checks, the no-outline sheet): `channel/characters/README.md`, section "Quality bar for new characters". Every character agent follows it (owner, 2026-11-16).


## Voice check before every Gemini voice (owner, 2026-11-16)
Before any Gemini voice request, and again before the owner hears the result, follow `channel/PRINCIPLES.md` rule 36: one script line = one whole sentence, keep each reading whole, join with `channel/tools/voice_continuous.py` (cuts only at voice-style changes; line times come from `tools/align_cuts.py`), then check the cut count and line speeds. Never rebuild a film voice piece-per-line.

## Maya re-study (owner, 2026-11-28) — whole channel, 51 videos; its numbers win over the 2026-11-18 study
Study: `channel/creative/maya-study-2026-11-28/` (REPORT.md; visual-catalogue.md = every picture type and how it sits on the script timing; voice-analysis.md; videos.csv; timed/ = timed scripts; visual/ = line-by-line picture tables). Bible updated: `channel/agents/maya-visual-grammar.md` v2 (timing rules 1-8, new line types) and `channel/agents/maya-script-bible.md` section F. Owner rules below (shloka, order, outro, frame 0, look) still win.
- **One line, one showable thing, shown literally** (Maya: 92% of film lines, 89% of Short lines). The visual director gives every line a picture code from `visual-catalogue.md` section 2; a line nobody can draw goes back to the scripter.
- **Change pictures on the breath, not by cutting**: about 10 picture changes a minute in films and 18 in Shorts, hard cuts under 1-2 a minute (dissolve, push, new element, puppet move), landing in the pause between lines. Quiet lines (grief, silence, a question) may hold; long still stretches may not.
- **Shorts: show deeds, not talk** (top-third Shorts: 52% action lines, 24% two-shots; bottom third: 30% / 41%). Keep one home picture that returns; plant one symbol and repeat it 2-4 times.
- **Hooks**: unnamed person obscured first (ours: full puppet dimmed ~70%, never a flat shadow, PRINCIPLES 51), one picture per cost, the question on a face, the opening picture returns at the answer. Violence behind a lit cloth screen with dimmed puppets. Last line: curtains close on the final image.
- **Voice**: Maya's narrator is the same everywhere (114 Hz, ~10 semitones per line, 125 wpm films / 133 Shorts, no pause over 1 s); light and shade by melody, not loudness. Loud lines get one big move, not more cuts.
- **Do not copy** Maya's newest weak patterns: ritual cold opens before the story, trailer Shorts that end on a still card, "Episode N" series. The 2025 photoreal hard-cut films and the hymn films are not the model.
- **New videos are built on this study (PRINCIPLES 72).** Every `script.json` line carries `see` + `pic` (picture codes from `visual-catalogue.md` section 2) and the home picture / symbol lines carry `motif`; `channel/tools/leela_script_check.py` blocks a new draft without them, a talk-heavy Short (`TWO` > `ACT`), > 30% held pictures, flat black silhouettes, menu/"presents" cold opens and "click here" Short endings. Scripter: `agents/scripter.md` section 4; visual director and editor keep the codes.
- **Sound, rewatch points, thumbnails, label double-check, sub-second timing** (owner asked, 2026-11-28): `channel/creative/maya-study-2026-11-28/deep-checks.md`. Voice on top from 0:00, quiet strings bed that rises ~8-10 dB in pauses, a sound hit at most every 20-30 s on a picture change; first 10 s = most rewatched part; thumbnails follow PRINCIPLES 66 (owner); Maya's style is reference only. Script bible F 11-13.
- Media is outside git: `~/Movies/AlphaMind - Shorts/research/maya-effects/` (long/, shorts/, audio/, frames/ with per-line sheets). Re-run order, heavy steps one at a time: yt-dlp → voice tool per video → frames → align → visual pass.

## Leela standard (owner, 2026-11-18) — wins over every older line about look, cast, voice tones and video order
Owner: "Maya Effects ke visuals aur videos ko base line mano, uske upar naye topics banao"; "jo aaj banaya aur discuss kiya, project mein likho, standard banao, purane rules hata sakte ho". Hard rules: `channel/PRINCIPLES.md` 38 to 46. **Script craft: `channel/agents/maya-script-bible.md`** (from the full 31-video study: `channel/creative/maya-study-2026-11-18/analysis-films.md`, `analysis-shorts.md`, `corpus/`); visual beats per line: `channel/agents/maya-visual-grammar.md`. Detail: `channel/agents/leela-style-guide.md` (look, cast, themes, outro) and `channel/agents/voice-playbook.md` (which line gets which tone). Study behind it: `channel/creative/maya-study-2026-11-18/` (REPORT.md, voice-analysis.md, 31 transcripts).
- **Look**: Leela puppet theatre (`channel/studio/src/leela/`): jointed puppets with brass pins and strings, warm back-glow, light rays, dust, vignette, paper grain; slow 6-10 s camera holds. Drawn fresh, never copied.
- **Cast**: 45 people/gods/vanaras on rig v2 (`Figure.tsx` + presets in `Cast.tsx`, natural human stance) and 11 creatures in `Creatures.tsx` (Garuda as a bird, Shesha, Vasuki, Airavata, Ashva, Kamadhenu, golden deer, Nandi, lion, crow, Jatayu). All `draft` in `channel/characters/REGISTRY.md` until the owner says yes. A missing character = a new preset on the same rig. The old soft/v2/Epic Miniature casts are retired for new work.
- **Mood themes**: every scene has `"theme"` (`war` dark-dramatic, `love` soft, `talk` discussion, `divine`, `grief`, `forest`, `night`) and the background follows it.
- **Voice**: every line has a tone tag (calm, soft, dramatic, character, chant, outro). Soft = low and fully voiced, never a whisper. Check each build with `uv run --project ~/.claude-tools/voice-analyze ~/.claude-tools/voice-analyze/analyze.py <wav>`.
- **Order of every film**: hook → "pichhli katha" line → story → "agli katha" line → voiced outro (~15 s: curtains close, Knox asks like / share / subscribe / comment, next-video frame + subscribe emblem for the YouTube end screen). **No intro** (owner dropped it). Shorts: no "last time" line, claim first (≤ 12 words) and shloka right after, story ends on a mirror line, then the 4.5 s voiced Shorts outro.
- **Shloka in every film and every Short (owner, 2026-11-18): "bina shlok k video nahi bani chaeiye".** A verse from the text the story comes from, `"chant": true` + source in `"cap"`, voiced with Knox chant (owner approved 2026-11-18), Devanagari on screen with English meaning. Films open with it; Shorts carry at least one. Only teasers may skip it. PRINCIPLES 45; `tools/audit.py` blocks a video without it.
- **Frame 0 = characters + title in every Short only** (Instagram uses the first frame as the cover; it must show what the Short is about). **Films open normally** (the shloka opening as scripted, e.g. dark stage + lamp); no forced character frame 0 (owner, 2026-11-18).
- **Loudness -14 LUFS** on every final file.
- Reference sample: `channel/creative/maya-study-2026-11-18/teaser-v3-film.mp4` and `teaser-v3-short.mp4` (code `studio/src/leela/TeaserV3.tsx`).

## Staging + body physics (owner, 2026-11-18, from the Vibhishana Leela fix pass) — PRINCIPLES 47-53
- Characters face each other (left faces right, right faces left). A line that names a person shows that person; fire only on fire/lamp lines.
- People sit on something: `sitCross` (ground), `sitThrone` (throne), `kneelHan` (kneel); nobody floats or sits over a fire; vary poses in a group. Same person = same preset all film; "a/b/c/d xN" = each once. No flat-colour silhouettes.
- New poses: `character-editor` agent with the `body-physics` skill (`.claude/agents/character-editor.md`, `.claude/skills/body-physics/SKILL.md`), additive in `Figure.tsx`, audited.
- Voice pace: after the build run `channel/tools/voice_speed.py <id> 1.1` (speech 1.1x, chants 1.0x, target 138-146 wpm, no Gemini request).
- Stills of the risky shots before every full render; render muted chunks, build the audio with ffmpeg (Remotion's audio-only render is as slow as video). Two renders in parallel only when the owner says so. GPU render is the default (owner, 2026-11-19; `remotion.config.ts`: ANGLE + VideoToolbox, ~3x faster than before, a film in ~20 min). Loudness on the final AAC: -14 ±0.5 LUFS, true peak ≤ -1.5 (gain + alimiter 0.70).

## Delegate changes to the original subagent (owner rule, 2026-11-20)
When the owner asks to change, fix or adjust already completed work (visuals, poses, props, script, voice, plan), DO NOT do the changes yourself in the main coordinator chat. Always dispatch the task to the subagent who originally created that work:
- Visuals, composition, poses, props, card layouts -> `editor`
- Script, story, lines, shlokas -> `scripter`
- Camera, shot structure, visual plan -> `visual-director`
- Rigs and new physical poses -> `character-editor`
Why: The subagent already has full context, file awareness, and specialized playbook instructions. Editing directly in the coordinator wastes tokens, requires re-reading dozens of files from scratch, and risks missing stylistic context.

## Asset canon and continuity across films and shorts (owner rule, 2026-11-20)
Props, weapons, costumes, and character items (like crowns, jewellery, sacred threads) must strictly maintain continuity between master films and all derived shorts. Never use generic or improvised placeholder graphics when a canonical design exists in the codebase (e.g. Ravana's authentic tiered court crown with emerald gem `#3fb37a` and spire from `Figure.tsx`). All standalone or dropped props must be scaled to realistic human body proportions (e.g., `s=0.78-0.80`) and positioned naturally relative to the ground and figures.

## Audio loudness calibration & AAC True-Peak rule (2026-11-20)
Target: **-14.0 LUFS (±0.5)**, True Peak **≤ -1.5 dBFS**.
- FFmpeg's `alimiter` defaults to auto-makeup gain (`asc=1`). Blindly applying positive gain pushes audio to -11.3 LUFS (+2.7 dB overshoot).
- AAC lossy encoding introduces inter-sample reconstruction peaks of +1.5 to +2.0 dBFS over raw PCM.
- Golden mux calibration: calibrate using fine negative gain + strict limiter (e.g., `volume=-0.8dB,alimiter=limit=0.67,apad=whole_dur=<dur>`), and always verify with `ffmpeg -filter:a ebur128=peak=true -f null -`.

## Chunked GPU rendering and operational stability (2026-11-20)
- For long Remotion vertical compositions (60s+ / 1800+ frames), render muted chunks of 1500 frames on GPU (`concurrency=4`, ANGLE + VideoToolbox), then concatenate via ffmpeg `-c copy`. This avoids Chromium memory crashes and finishes full 98s renders in ~2 minutes.
- Remotion renders and copying to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/` require sandbox bypass on macOS.
- Always run `python3 channel/tools/ready_guard.py <id>` before declaring ready. NEVER auto-publish; store in `ready/` and wait for explicit owner approval.
