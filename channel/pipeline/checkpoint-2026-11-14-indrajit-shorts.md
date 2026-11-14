# Checkpoint 2026-11-14: Indrajit film published, Shorts at the build step (paused by the owner)

Resume rule: read this file first. Do not post anything without the owner's words. Inbox still has 3 unreviewed manager files (ideas-2026-11-10, publish-review 2026-11-11-1900 and 2026-11-12-1230): raise them first, do not ack.

## Done
- **Film** `film-r-indrajit-v3g` (11:33): published Public on YouTube https://youtu.be/IE3d2c5_21A (thumbnail `thumbs/film-r-indrajit-v2.png`, 24 tags, language Hindi, English subtitles `subs/film-r-indrajit-v3g.en.srt` published, audience No, AI use No, no playlist: channel has none). Posted on the Facebook Page (shows as a Reel, 11:32, live). Metadata entry: `metadata/week08.md` entry 45 (also `metadata/film-r-indrajit-v3.md`). File copy: `~/Movies/AlphaMind - Shorts/ready/film-r-indrajit.mp4` (not yet moved to uploaded/). Commits up to `32ef805`.
- **Shorts scripts** `scripts/drafts/film-r-indrajit/shorts-v3.md` (audited: `shorts-v3-verdict.md`; fixes applied; words S1 179, S2 173, S3 177). Owner rule 2026-11-14: Shorts UNDER 100 s (memory `feedback-shorts-under-100s`), 9:16 1080x1920.
- **Shorts JSON** `scripts/film-r-indrajit-s1.json`, `-s2.json`, `-s3.json` (S1 22 lines, S2 27, S3 25; Knox lines = lever L4).
- **Shorts voice** (Gemini Cruz + Knox, cached raw audio, no more requests needed unless text changes): S1 76.2 s, S2 99.4 s (VOICE_TEMPO=1.05), S3 98.9 s (VOICE_TEMPO=1.08). Outputs `studio/public/film-r-indrajit-s{1,2,3}/{voice.wav,timeline.json}`; copies `out/shorts-voice/short{1,2,3}-voice.wav` (sent to the owner). Rebuild command: `VOICE_TEMPO=<x> GEMINI_TRIES=1 ALIGN=1 python3 tools/build_voice.py scripts/film-r-indrajit-sN.json --engine gemini`. Weak cuts to check by ear: S2 boundaries 9, 10; S3 boundaries 3, 11, 16. Commit `7e775f2`.
- **Visual plan** `scripts/drafts/film-r-indrajit/visual-plan-shorts-v3.md`: S1 26, S2 28, S3 28 shots (71 of 82 reused from INDRA3 shots, 11 new). Not committed.

## In progress, UNVERIFIED (editor agent was stopped mid-work)
- `studio/src/stage/indra3-shorts.tsx` (SHORT1/2/3_SHOTS), `studio/src/stage/ShortsSheet.tsx` (contact sheet helper), edits in `studio/src/stage/Film.tsx` and `studio/src/Root.tsx` (the Root.tsx edit also holds the older SoftThumb change). Not typechecked, no stills seen, no renders. Treat as a draft: run `npx tsc --noEmit` in `channel/studio` first.
- Known issues from the plan: (1) Film.tsx black fade at frame 0 hides the hook frame for Shorts: must be skipped for ids `film-r-indrajit-s*`; (2) MOODMAP maps worry, grit, joy to calm (same as the film, left as is); (3) camera numbers are a first guess; (4) subtitle bottom for short format should be about 260 px, not 150.

## Next steps (in order)
1. Finish the Shorts shot code, typecheck, stills of hook + 2 mid frames per Short (one remotion process at a time), fix problems.
2. Render S1, then S2, then S3 (`EpicFilmShort`, chunks, `--concurrency=1 --crf=17`, last frame = ceil(duration*30)-1; about 4 to 5 min each; one heavy job per call, never parallel).
3. Audio: `tools/make_film_audio.py <id> <cues.json>` with a Shorts cue sheet (plan section sound plan) then mux; check loudness -16 LUFS and length under 100 s.
4. Shorts SRT (`tools/make_srt.py`), metadata entries in `metadata/week08.md` (titles and descriptions are in `shorts-v3.md`; boon line says "later telling"), copy to `ready/` only after the metadata entry exists (ready-folder guard).
5. Owner reviews the 3 Shorts; only on the owner's yes the publisher posts (YouTube, Instagram, Facebook), one per slot over 1 to 3 days. Put the film link in the descriptions: https://youtu.be/IE3d2c5_21A.

## Open / later
- 9 possibly mis-cut Gemini lines in the film (02.08, 02.09, 02.12, 08.06, 12.02, 12.13, 14.06, 14.07, 14.13b) if the owner reports them.
- Create playlists (Full-Length Films, Gods and Avatars, Epic Untold) on YouTube if the owner wants; add the film to them.
- Move `ready/film-r-indrajit.mp4` to `uploaded/` once the Facebook link is confirmed.
- After retention data: run retention-audit and channel-formula (owner shares Studio retention screenshots).
- Gemini free tier: 10 requests a day, 3 a minute; the Shorts used about 5 today.
