# Handoff, 2026-11-12 evening (restructure to epic films + Shorts)

Read first in the next session: `CLAUDE.md` (bottom section "Restructure"), `channel/PRINCIPLES.md` rules 20 to 27, `channel/pipeline/restructure-checkpoints-2026-11-12.md` (status table at the bottom), `channel/creative/visual-upgrade-plan-2026-11-12.md`, `channel/pipeline/weekly-rhythm-2026-11-12.md`.
Owner talks Roman Hinglish: reply in Roman Hinglish, verdict first. Git repo (private, remote `Alphamind_Minutes`), last commit `7408884`. Commit before each step.

## Decisions the owner made (2026-11-12, in chat)
- Epic stories only; non-epic archived, not deleted (`pipeline/archive-note-2026-11-12.md`, videos in `~/Movies/AlphaMind - Shorts/archive-non-epic/`, held in `pipeline/holds.json`).
- One story = one 10 to 11 min film (owner posts it on YouTube and Facebook) + 2 or 3 Shorts, 85 to 140 s (publisher posts them on YouTube, Instagram, Facebook), last line points to the film.
- Hindi narration, English subtitles, titles `English | देवनागरी`. Made for Kids = No. Film needs a 1280x720 thumbnail. Channel name stays AlphaMind Minutes.
- Facebook: do not wait for the link after Post; count the video as uploaded (`published <date>, link not captured`).
- Pilot story: **M04 Karna** (Hastinapur archery show, insult, Duryodhan's friendship). It is a long film, not a Short.
- Voice: **Edge Madhur for now** (`hi-IN-MadhurNeural`, `EDGE_BASE_RATE=-8 EDGE_PITCH=-4`, sample `creative/voice-samples/karna-test/A-edge-madhur.mp3`). Paid model (Gemini Cruz, sample C) later.
- All scheduled jobs are PAUSED by the owner. Do not resume without his yes.
- Inbox: 3 files pending (`creative/ideas-2026-11-10.md`, `publish-review/2026-11-11-1900.md`, `publish-review/2026-11-12-1230.md`); owner skipped them today. Never ack on your own.

## Done
- CP0 git repo. CP1: Agent hook removed from context-mode plugin (`~/.claude/plugins/cache/context-mode/context-mode/1.0.169/hooks/hooks.json`, backup `.bak-2026-11-12`; a plugin update may bring it back); `ready_guard.py batch` works with one video; **#33 posted** (YouTube https://www.youtube.com/shorts/9CUBQfRsEz4, Instagram https://www.instagram.com/alphamindminutes/reel/DfpAtaxxIqU/, Facebook link not captured).
- CP2 queue cleared (only epics). CP3 rules, `audit.py` kinds `film` and `epicshort`, `pipeline.py add` epic-only, agent override blocks, idea banks archived (stubs left).
- CP4 to CP6 tools: `EpicFilm`, `EpicFilmShort`, `FilmThumb` compositions (`studio/src/Root.tsx`), `tools/make_srt.py`, `metadata/TEMPLATE-film.md`, publisher.md Made for Kids = No.
- CP7 (started): `studio/src/stage/` ("Chhaya Mandap" look): 4 original puppets (king, queen, sage, warrior), poses, `useMouth` (lip-sync from audio), sabha (night) and akhada (day) sets, lamps, hanging clouds, dust, curtains. Stills in `creative/stage-pilot/`. Speed test: 60 frames in 6.7 s (simple scene; a full film is not measured: estimate 16 to 36 min).

## Not done / blocked
1. **Karna film script (CP8) not started.** `channel/scripts/drafts/film-m04-karna/` does not exist. The old session could not run subagents (Agent hook still loaded there; starting a helper session was denied by auto mode). Run it in a FRESH window: scripter subagent (`subagent_type: scripter`, sonnet, xhigh) then script-auditor. Brief: kind `film`, 600 to 660 s Hindi, 14 chapters `हिंदी | English`, bilingual twist title, 3 hooks of different types, facts verified (Ganguli, Adi Parva), no invented numbers, verses only if verified; plus metadata draft and 3 Short outlines. Outputs: `draft.md`, `metadata-draft.md`, `shorts.md`, `verdict.md`. If an Agent launch is refused with "a hook changed this call's input", retry once, then report the appended text.
2. After the script: Hindi voice with Edge (one heavy job, alone; check the 10 min length), `make_srt.py`, visual-director plan (16:9 film scenes, not one card per line), chapters in `timeline.json`, render in chapters (one heavy render at a time, `--concurrency=1`), audit, owner's yes.
3. Stage look NOT yet approved by the owner (look at `creative/stage-pilot/hero-film-f150.png`, `arena-film-f200.png`). Needed still: more sets (forest, hut, battlefield, river, fire), walk/bow poses, two warriors that differ by face and dress not only colour, camera library, scene for each Karna chapter registered in `SCENES` (`studio/src/stage/Film.tsx`).
4. Film >100 MB upload: owner posts films himself. `tools/bigfile_server.py` exists for the publisher's Shorts over 10 MB.
5. 3 YouTube playlists not created (suggested: Full-Length Films, Gods and Avatars, Epic Untold; owner may rename). `tools/make_thumbs.py` still makes only 1080x1920 thumbnails; the film thumbnail comes from `FilmThumb`.
6. Scheduled-job prompts (`~/.claude/scheduled-tasks/*/SKILL.md`) are NOT rewritten for the new format; they stay paused.
7. Gemini free tier was 10 requests/day (seen 2026-10-31): not enough for a film; paid tier needed before switching back to Cruz.
8. Not tested: `audit.py` on a real `film` or `epicshort`; YouTube caption upload of the `.srt`.

## Paste into the next session
> AlphaMind project at /Users/nikhilkumar/Projects/AplhaMinds. Read `channel/pipeline/handoff-2026-11-12-evening.md` first, then do "Not done" item 1: run the scripter subagent then the script-auditor for the Karna pilot film (M04). Report in Roman Hinglish, verdict first. Do not resume scheduled jobs, do not ack the inbox, do not post anything.

## Decisions
1. **Next session starts with:** Karna script (Recommended) / stage look changes first / playlists and thumbnails first / Other. Suggestion: ____
2. **Yeh file:** Mark reviewed / Keep open. Suggestion: ____
