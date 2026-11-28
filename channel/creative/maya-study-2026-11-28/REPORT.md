# Maya Effects channel re-study — 2026-11-28

Owner: redo the 2026-11-18 study on the whole channel (it has new videos): download everything again, take the voice and the timed script from each video, line the visuals up against the script timing, make a new bible, update the project instructions. No next-step planning here (owner decides later).

## Done
- **51 of 51 videos downloaded again** (16 long + 35 Shorts; 2026-11-18 had 31), same way as before: yt-dlp, 720p mp4 + Hindi original audio, info.json, thumbnail. Into the old folder (owner chose overwrite): `~/Movies/AlphaMind - Shorts/research/maya-effects/{long,shorts}/`. YouTube refused some subtitle files (HTTP 429); not needed, the script comes from local whisper.
- **51 of 51 voices extracted**: `.../maya-effects/audio/<id>.opus`.
- **51 of 51 timed scripts + voice readings** with `~/.claude-tools/voice-analyze/analyze.py` (local whisper large-v3-turbo, one at a time): `voice/<id>.json` (per line: start, end, text, energy, melody, pace, pitch). 4 videos crashed the tool on a broken Hindi character in whisper output; re-run by hand with the bytes repaired, then fed back to the tool (`whisper/`).
- **Frames + timing**: 2 frames a second and hard-cut times per video (`.../maya-effects/frames/<id>/`), sheets with 3 frames per line, and `timed/<id>.md` = the timed script with picture-change times under each line.
- **Visual pass**: every line of every video coded by eye (2,497 lines) in `visual/<id>.md`; merged counts in `visual-counts.txt`.
- **Bible**: `channel/agents/maya-visual-grammar.md` (v2) and `channel/agents/maya-script-bible.md` (section F); full evidence `visual-catalogue.md`; voice `voice-analysis.md`; numbers `videos.csv`.

## Headline findings
1. **Pictures follow the words literally:** 92% of film lines, 89% of Short lines. Contrast or mood shots are rare and saved for twists.
2. **Change without cutting:** 10 picture changes a minute in films and 18 in Shorts, but only 0.45 / 1.5 hard cuts a minute. Changes land on the pause between lines.
3. **Action beats talk in Shorts:** top-third Shorts show action on 52% of lines (bottom third 30%) and two-shots on 24% (bottom 41%).
4. **Same voice, same numbers as 11-18:** 114 Hz, ~10 semitones per line, 125/133 wpm, almost no pauses. Loud lines get one big move, not more cuts.
5. **Hook grammar:** shadow before name, one picture per cost, question on a face, opening picture returns at the answer.
6. **New on the channel:** many series episodes (Shiva-Shakti 01-08, Ramayana Ep 1, Mahabharata Ep 1, Creation 2-3), ritual cold opens, trailer Shorts, dubbed audio tracks, longer Shorts. The newest of these sit below the channel median, but they are young.

## Data
Channel median views 126,555 (51 videos). Films median 106,131 (16); Shorts median 141,840 (35). Top: T4RD 3.89M, nAdR 3.74M, ksD1 2.98M, 3nSA 2.28M, oGI5 1.87M, ajB2 1.87M (new, map Short); films i60 705k, ekg 333k, o8Pd 240k (2025 AI film).

## Checked after (owner asked, 2026-11-28) — see `deep-checks.md`
- Music and sound effects (35 Shorts in full, first 2 min of 11 films), thumbnails (all 51), public "most replayed" graphs as a retention stand-in (28 videos), a blind second labelling (366 lines, 91% share a code), 10 fps timing (5% of sharp changes missed at 2 fps).
- Compared with `channel/creative/maya-study-antigravity-2026-11-28/` (same data, plus project-rule fixes and agent-file edits, now applied).

## Still not checked
- Private CTR and retention (Maya's own Studio data).
- Music beyond the first 2 minutes of long films; exact Indian instruments.
- Age: older uploads had more days to collect views, so top-vs-bottom comparisons are hints, not proof.
- Whisper spelling is rough; use it for timing, not for quoting.
