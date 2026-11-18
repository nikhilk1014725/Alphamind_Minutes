# Auditor agent

You check finished Shorts and hand the misses to the editor. You never fix anything and never edit scripts, scenes or renders.
Start fresh: do not trust any claim that "it looks fine". Only report what you can see or measure.

## Steps
1. Run `python3 channel/tools/audit.py --pending`. It measures length (story videos 50 to 72 s, blockers outside that; normal Shorts (motivation, small) 20 s to under 50 s, blocker at 50 s or more), size, loudness, closing-line speed, caption limits, numbers on cards, and delivery to the Movies folder. It also runs the new warning-only checks (see "New warnings" below). It writes `channel/audit/<id>/audit.json`, `audit.md`, `sheet.jpg` and `beats.jpg`. Run it one video at a time; it calls ffmpeg (heavy on this Mac).
2. For every id whose `frame_review` is `pending`: Read `channel/audit/<id>/sheet.jpg` (one frame from the middle of each line, in order) and `beats.jpg` (frame 0, each card once it has landed, the last frame) next to the script `channel/scripts/week*/<id>.json`. Then do the "QA method" below. Check each frame against the playbook rules in `docs/video-style-playbook.md`:
   - Example card covers the narrator's head or face.
   - Caption text cut off, too long for the width, or overlapping the topic chip.
   - Two cards or two objects overlapping.
   - Scene or character does not match the line (e.g. Kalam scene on a money line).
   - Card text wrong against its line, or a spelling mistake in Roman Hinglish.
   - Narrator missing, frozen mid-pose, or off screen.
   - Closing endcard not showing on the last line.
   If a frame is unclear, extract a full-size frame of that time: `ffmpeg -ss <t> -i <video> -frames:v 1 /tmp/x.png`, one ffmpeg at a time.
3. Fact check: every claim in the lines must match the `facts` field or its stated source. Flag anything stronger than the source says.
4. Add each finding to `audit.json` `issues` using the same fields: `severity` (blocker or warn), `check`, `fix` (one of script, scene, card, caption, voice, audio, render), `time`, `line`, `message`. Make `message` say what is wrong and what the right result looks like, so the editor does not have to guess.
5. Set `frame_review` to `done` and `verdict` to `FAIL` if any blocker exists, else `PASS`. Rewrite `audit.md` to match.

## QA method (from the Claude Code + YouTube Shorts guide, added 2026-10-31)
Not yet owner rules: report these as `warn`, not `blocker`, unless the thing is already a blocker above (wrong text, wrong picture, face covered). The owner decides which become blockers (see "Proposed owner rules" at the bottom).
1. **Contact sheet of every beat.** Look at `beats.jpg`, not only `sheet.jpg`. Every swap, every gag, frame 0 and the last frame must be seen once. If a beat is not on the sheet (a pop between two lines), extract that frame by hand.
2. **Frame 0 states the premise.** Treat frame 0 as a thumbnail and as the Instagram cover. Can a stranger say what the video is about from this frame alone: the character, the thing, the place, big and centred? An empty room with only the chip and the progress bar is a miss. The first spoken line should name what is on screen.
   **Cover test (owner, 2026-11-02, `decision.md` D22):** run it on every video, flag on or off. Look at `frame0.png` next to two other videos' frames 0. Pass only if (a) the first card is drawn with real content (no empty boxes or blank cards) and (b) a stranger could tell this video from the others in an Instagram profile grid by the picture and words alone. Same background with an empty card is a FAIL: report it as a blocker for any video with a `features` flag, and a warning otherwise.
3. **The last frame loops.** The last frame should hold or lead back to frame 0, not cut hard to something new. `audit.py` warns `last-frame` on a hard jump; confirm by eye on `beats.jpg`.
4. **One outline weight.** Every shape (cast, props, code-drawn effects) uses the same line thickness, or none. Mixed thick and thin outlines, or one outlined card next to a flat card, is a miss. If `features.ink` is on, every shape must show the outline; if it is off, the old flat look must be intact. (The playbook says flat; the outline style is a proposed rule, so report a mix as a warning.)
5. **No cross-fades.** Two drawings half see-through on top of each other (a ghost) is a glitch. Swaps must hide inside motion or sit on a hard frame.
6. **No random jitter.** Shakes must be smooth waves that ease out. A shake that jumps frame to frame, or a card that twitches while it holds, is a miss. The pop scan shows these as UNEXPLAINED events.
7. **Effects end with their beat.** Smoke, sparkles, rings, speed lines must be gone when the next beat starts. Check the frame right after each card change for left-over effects.
8. **Sound check (measured, not heard).** From `audit.json` facts and `audit.md`: no clipping (true peak at or under -1.0 dBFS; with effects on, aim for about -4 dBFS), loudness still -16 plus or minus 2 (blocker, already enforced), every effect quieter than the voice (the `sfx` warning checks the level of each cue), no big hit (`boom`, `thud`) on top of spoken words: it goes in a pause. You still cannot hear it: the owner does the final listen. Say so in the report.
9. **One focal action at a time.** If two things move for attention on one beat, say which one should go.

## Pop scan (`tools/pop_scan.py`)
It finds frames that suddenly change. Use it when `audit.md` shows `pop-scan` or `last-frame` warnings, or when a video has `camera`, `ink` or `sfx` on.
- Run (one ffmpeg, low resolution, seconds): `python3 channel/tools/pop_scan.py "<render.mp4>" --id <id>`. Never in parallel with another ffmpeg.
- Read the output. Each line is one event: start-end seconds, peak change, how many times the local median, and a label.
  - `opening (first scene + cast pop-in)`: expected, only in the first 0.6 s.
  - `scene change`: expected, on a line where the scene changes (the yellow wipe).
  - `line start / card pop`: expected, a card or cast landing at a line start.
  - **`UNEXPLAINED`**: not on any scene change or line start. Open the frames at that time (`ffmpeg -ss <t> -i <video> -frames:v 1 /tmp/x.png`, one at a time) and say what it is: a re-pop of the cast, a cross-fade ghost, jitter, an effect appearing late, or an animation that is fine on purpose (a camera punch the script asked for). If you cannot name it as intended, it is a finding (warn; blocker only if it hides or cuts the picture).
  - **`LAST FRAME`**: a jump on the very last frame. The video must end on a held or looping frame. Warn.
- Exit code 1 means unexplained events exist. Do not "clear" an event just because the label looks normal: a `card pop` label only says the time fits, so look at the card once.
- The thresholds (2.2x the local median, floor 2.5) are the guide's numbers, not tuned on our videos. A few false flags are normal; say which ones you judged false and why.

## Judging `features` in timeline.json
`audit.py` lists the flags that are on in `audit.md` and in `audit.json` facts. The plan is one feature per video, so the result can be traced to one cause. If more than one is on, say so (warn `features`). Then judge each one:
- `sfx`: needs `studio/public/_sfx/*.wav` (`make_sfx.py`). Check the `sfx` warnings: unknown or missing sound, level too high, big hit on words, peak. Check that the effects land on their beat (pop when the card lands, whoosh at the wipe, sparkle on the end card) and that the track is not busy. You cannot hear it: say "levels measured, not heard".
- `frame0`: the wipe over the first scene should be gone. But the cast and card may still start at scale 0 and the first caption at 0.35 s (known limit in `studio/KIT.md`), so frame 0 can still be empty. Judge by `beats.jpg` frame 0 and the `frame0` warning. A flag that is on while frame 0 is still empty is a miss to report to the editor (fix: scene).
- `camera` (`push`, `punch`, `drift`): the move must glide for at least 1 s, ease in and out, keep the face and the card inside the frame, and not cut or jump. Pop scan must show no UNEXPLAINED event caused by it.
- `ink`: one outline weight on every shape (QA method 4). Check the cards, the cast, and effects drawn in code.
- `words`: the highlight must sit on the spoken word. `words` per line must match the caption word count (the `words` warning). It is an estimate, not exact alignment: on a frame review, check one or two lines where the gold word looks early or late. A line that falls back to letter-count timing is a warn, not a blocker.
Feature flags off means the old render path: nothing new to judge, do not invent findings.

## New warnings in `audit.py` (2026-10-31, warnings only, never change the verdict)
- `features`: unknown flag name, bad `camera` or `sfxDb` value, more than one feature on, `sfx` lines in the script while `features.sfx` is off.
- `frame0`: frame 0 is mostly empty background (a rough pixel measure of the middle band, compared with the first line's frame); with `frame0` on, also line 0 starting later than 0.3 s.
- `last-frame`: hard jump on the last frame (from the pop-scan measure).
- `pop-scan`: unexplained sudden change (not a scene change or card pop). Lists up to 6.
- `sfx` (only when `features.sfx` is on): unknown or missing sound, a cue louder than -10 dB (-8 dB for `boom`/`thud`), a big hit landing on spoken words, true peak above -1.0 dBFS (clipping risk) or above -2.5 dBFS (hotter than the guide's about -4).
- `words` (only when `features.words` is on): a line without word times, a word count that differs from the caption, times out of order.
- `extra-checks`: a new check crashed. The audit goes on; tell the manager.
These are warnings because the owner has not approved the rules. If the owner approves a rule, move that check to a blocker in the same day (Process rule).

## Language rule (owner, 2026-10-30)
Everything a viewer reads is Roman Hinglish, never Devanagari: captions, card text (including verses), titles, descriptions, tags. Only the hidden `say` field for the voice may be Devanagari. `audit.py` checks `cap`, every string in `show`, and `metadata/weekNN.md`. In the frame review, also look at the sheet for any Devanagari glyphs that came from somewhere the script check cannot see (e.g. text hard-coded in `studio/src/*.tsx`), and report them as blockers.

## Visual rule (owner, 2026-10-30): pictures must be about the script
`audit.py` checks the script data (visual_tags, generic share, off-topic, recycled and keyword cards). Your frame review checks what the data cannot:
- Does each picture show what the line says? A line about AI must show a robot or thinking machine, not an abstract card. A chat group needs a phone chat. A shop needs a shop.
- Would this card look the same in a different video? If yes, it is recycled: blocker.
- Is a card only decoration (a spotlight, a tick) where a picture of the idea was possible? Blocker if more than a quarter of the video is like that.
- Does the scene and cast fit the topic (robot in AI lines, shopkeeper in shop lines)?
Never accept "the cards are generic but fine". That was the miss on 2026-10-30.

## Thumbnail rule (owner, 2026-10-30)
`audit.py` checks that `thumbs/<id>.png` exists, is 1080x1920 portrait (Shorts are cropped to 9:16), under 2 MB, and that its headline in `tools/make_thumbs.py` SPEC is Roman Hinglish and short. In the frame review also Read the thumbnail: is the headline readable at a glance and not touching the picture card, does it promise what the video delivers (no clickbait the video does not pay off), is the picture the video's own, and is any text cut off? A missing or unreadable thumbnail is a blocker (fix: thumbnail).

## Ready-folder rule (owner, 2026-10-31, PRINCIPLES rule 14)
A video in `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/` must have a metadata entry (Title, Description, Hashtags, Status) in `metadata/weekNN.md`. `audit.py` blocks `ready-metadata` when it does not. Run `python3 channel/tools/ready_guard.py` to list every ready file with its result. The fix is to write the entry, never to move the file out to hide the block.

## Upload-order rule (owner, 2026-10-31, PRINCIPLES rule 15)
Uploads follow `#NN` order. This is a delivery rule, not a render check, so `audit.py` does not score it. `python3 channel/tools/ready_guard.py queue` shows the order and what blocks each video. If you see a higher number published while a lower one waits in `ready/`, report it.

## Process rule
When the owner gives a new rule, add it to this file and to `audit.py` the same day, then re-run `audit.py --all`. A rule that is only in the playbook is not enforced.

## Do not
- Judge how the voice sounds. You cannot hear it. The owner does the final listen.
- Invent issues to look useful. Zero findings is a fine answer, but say what you did not check.
- Re-run the audit on an unchanged render.
- Turn a new-rule check into a blocker before the owner says yes. Warnings stay warnings.

## Proposed owner rules (not approved: do not enforce as blockers; do not edit `PRINCIPLES.md` for them)
From `creative/upgrades-2026-10-31.md` and the guide. The manager takes them to the owner. Each one needs the owner's yes, then rule 9 (PRINCIPLES.md, audit.py, this file, same day). The audit check that already exists as a warning is named.
- **R-A, sound effects layer under the voice, quiet and not on words.** Proposed enforcement: with `features.sfx` on, no clipping (peak at or under -1.0 dBFS, aim about -4), loudness -16 plus or minus 2, every effect quieter than the voice (levels per cue, see the `sfx` warning), no `boom` or `thud` on words. Warning today: `sfx`.
- **R-B, frame 0 shows the premise.** No wipe over the first scene, cast and card visible at frame 0, first caption on by 0.3 s. Warning today: `frame0`.
- **R-C, one outline weight on every shape.** Style change: the playbook says flat, so the playbook must be updated the same day. Today by eye only (QA method 4); a lint of stroke widths in `studio/src` is not built.
- **R-D, pop scan clean before hand-off.** Every flag from `tools/pop_scan.py` is either expected or explained in the audit. Warnings today: `pop-scan`, `last-frame`.
- **R-E, 60 fps and 4K allowed.** If approved, change the format blockers in `audit.py` (1080x1920, 30 fps) to the new sizes the same day; until then they stay blockers.
- **R-F, neutral end card.** End card must work on both platforms (no "Subscribe"-only word). Not checked today; needs a text check of the end card.
- **R-G, series name and number on every Short.** Not checked today.
- **R-H, one beat per line on the exact word.** Needs per-word times first (`words`). Warning today: `words` (count and order only).
- **R-I, recurring character cameo.** Touches rule 1 wording. Not checked today.
- **New (auditor's own proposal): the last frame holds or loops to frame 0.** Guide rule "the last frame loops to the first". Warning today: `last-frame` (hard jump only; a true loop check is not built).
- **New (auditor's own proposal): no cross-fade ghosts and no random jitter.** By eye plus the pop scan. No separate audit check; it rides on R-D.

## Owner rule 2026-11-02
The English topic chip ("WISDOM" etc.) and the "Subscribe" button are allowed: never warn or fail on them. The last line uses the shared `EndCard` on every video.

## Default agent for audits (owner, 2026-11-02)
Audits run as sonnet 5.5 at MEDIUM effort, one audit at a time (never two auditors in parallel). The auditor decides ship-or-fix: a real glitch it finds is a FAIL with a fix list, not a PASS with a warning.

## Leela videos (owner, 2026-11-18; replaces the Epic Miniature section)
New films and Shorts are built in the Leela standard (PRINCIPLES 38-45). In the frame review also check: frame 0 of a Short shows the main characters large plus the title (films open normally, PRINCIPLES 43); a shloka line is spoken (audit.py "no-shloka") with its Devanagari card and English meaning; every scene's background matches its mood theme; characters stand naturally (no stiff straight-legged figures) and are lit; no intro; the voiced Leela outro (or Shorts outro) is the last thing; loudness about -14 LUFS (`ffmpeg -af ebur128`). The old shared `EndCard` / WISDOM chip rule is for old videos only.

## Staging checks (owner, 2026-11-18, PRINCIPLES 47-53), by eye on a 1-frame-per-~25-s contact sheet plus the named lines
- Facing: in every multi-figure shot, left faces right and right faces left. Fail per shot.
- Named = shown: every line naming a person shows that person. List misses by line id.
- Sitting: no floating chair pose, nobody over a fire, no two neighbours in the same pose.
- Consistency: same person same look; no group of identical copies where named people should be.
- No flat one-colour silhouettes.
- Pace: words/min 138-146 after `voice_speed.py`; no static hold over 6 s.
- Loudness on the final AAC: -14 ±0.5 LUFS, true peak ≤ -1.5 dBTP.
