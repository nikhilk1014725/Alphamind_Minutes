# Handoff, 2026-11-02 evening: video 26 `26-interview-kamra-awaaz` is rendered, audit not finished

Written when the owner stopped the auditor agent mid-run. Repo root `/Users/nikhilkumar/Projects/AplhaMinds`. First run `python3 channel/tools/review_inbox.py` (CLAUDE.md rule; it was empty today).

## Verdict
**Needs the auditor.** Video 26 is built end to end (script, voice, render, metadata). `audit.py` measured checks ran (PASS on measured checks), but the frame review is `pending`. The auditor agent was stopped by the owner before it wrote its verdict. Nothing is in `ready/`, nothing is posted.

## Rules the owner set in this session (all saved in memory too)
1. **Chain order, every video, no skipping** (memory `feedback-chain-order`): owner topic approval > scripter > script-auditor > visual-director > editor (script JSON and cards, voice, render, pop scan, thumbnail) > auditor (fresh agent, never the editor) > editor fix only if FAIL (max 2 rounds) > show mp4 in chat, copy to `ready/` > publish > publisher. Source of truth: `channel/agents/pipeline-runner.md`; `pipeline.py next <id>` gives the next action.
2. **Roles run as sub-agents, not in the main chat** (`feedback-follow-project-agents`). Role files live in `channel/agents/` (editor = `editor-handoff.md` + `editor-playbook.md`, auditor = `auditor.md`). No typed agent exists for editor or auditor: use a general agent told to read the role file.
3. **Model and effort** (`feedback-agent-model-effort`): every sub-agent is Sonnet 5.5 (`model: sonnet`). Only thinking and creating agents (scripter, script-auditor, visual-director, editor card-design) use effort `xhigh`. Everything else, auditor included, uses `medium`. The auditor was wrongly started at xhigh; the owner stopped it for that and other reasons below.
4. **Publish yes** (decision D25, `pipeline-runner.md` updated): when the **daily upload job** starts the publisher, its standing yes replaces the per-video yes (safety checks still apply, incl. `publisher.md` 1A for toolkit-flag videos: video 26 has `frame0` and `camera`). A publisher session started by hand still needs the owner's yes per video.
5. Older rules still hold: heavy work one process at a time (`heavy-cmd-guard.sh`, never work around it); Roman Hinglish only; never ack a review file without the owner saying so; never run `pipeline.py approve` or `yes` on your own.

## Done today for video 26
- Owner approved topic 26 and the caption fix in chat ("Yes approve 26, yes caption fix, build it"). `pipeline.py approve` was run once, on those words. Last line is now "Teen jawab mil gaye: dikhna, roshni, sunayi." (`winner.json` and script JSON).
- **Editor part 1 (Sonnet 5.5 xhigh):** 8 new hero cards in `channel/studio/src/visuals_interview.tsx` (kinds `iv_*`, tag `interview-call`), registered in `visuals_topic.tsx` and `visual_registry.json`; `EndCard` exported; `Show.castFront` and `Show.castWave` added (off for every other video; `Short.tsx` draws the card before the cast when `castFront`); script JSON `channel/scripts/week06/26-interview-kamra-awaaz.json` (features `frame0`, `camera: push`); `tsc` clean; 10 stills in `channel/out/prototype/v26-*.png` (all looked at).
- **Editor part 2 (Sonnet 5.5 medium):** voice built, engine `gemini` (Knox, 1 request), 37.3 s, 7 of 7 cuts clean; two beat retunes (line 3 tick 0.66 to 0.80, line 5 plug 0.45 to 0.36); render `channel/out/week06/26 - Interview Mein Aap Kaise Dikhte Hain v1.mp4` (7.7 MB, 1080x1920, 30 fps, 1119 frames); frame 0 still `channel/audit/26-interview-kamra-awaaz/frame0.png` (cover test looked fine); metadata entry added in `channel/metadata/week06.md` (line 70, status "built v1, audit not yet run"); 6 pops listed as intended in script `pops`.
- **Auditor (xhigh, stopped by owner):** `audit.py` wrote `channel/audit/26-interview-kamra-awaaz/` (`audit.json`, `audit.md`, `sheet.jpg`, `beats.jpg`). `frame_review` is still `pending`. No frame-level finding was recorded.
- **Docs changed:** `agents/pipeline-runner.md` (standing yes), `agents/editor-handoff.md` and `agents/visual-director.md` (model/effort), `decision.md` D25.

## Open items on video 26 (from `audit.json`, 11 warns, all warn level, none read by a human yet)
- 8 pop-scan flags UNEXPLAINED: 7.43, 9.03, 11.20, 19.70, 22.10, 26.83 s plus 2 more (peaks 2.6 to 3.7 against floor 2.5). The editor thinks caption swaps and idle motion; unverified. Needs the auditor to extract frames before and after each.
- `frame0` warn: line 0 starts at 0.35 s, the gate wants 0.3 s.
- `features` warn: 2 flags on (camera, frame0), plan says one variable per video; `frame0` is required by PRINCIPLES 16, so only `camera` is the extra.
- `thumbnail` warn: none. Thumbnails are paused (PRINCIPLES rule 12, owner 2026-11-01), but `pipeline.py next` still says `editor:thumbnail`. Do not add a thumbnail unless the owner lifts the pause.
- `delivery` warn: file not in `ready/` yet (correct for now).
- Not checked at all: sound by ear, phone view, the candidate's fake sine-mouth lip-sync in lines 0 and 6, the Instagram caption lint (`ig-caption`), real word times (beats are fractions of line length, plus or minus 0.4 s), closing-line speed (`build_voice` did not print it; `audit.py` measures it).
- Cosmetic: topic chip shows "ALPHAMIND" because topic "career" has no label in `Short.tsx` `TOPIC_LABEL`.
- Deviations from `visual-plan.json` (cast kit limits): narrator only stands bottom-left on lines 1, 3, 5, 7 (no flip, arm-raise, slide-in); line 2 head turn dropped; line 6 chip text is 62 px, not 80 px.

## Next steps
1. **Auditor, fresh general agent, Sonnet 5.5 `medium`**, told to read `channel/agents/auditor.md`. Do not run it in parallel with anything heavy. It records PASS or FAIL in `audit.json`.
2. If FAIL: editor fixes only what the audit names (medium for mechanical fixes), `pipeline.py bump-round 26-interview-kamra-awaaz`, max 2 rounds, then re-audit.
3. If PASS: send the mp4 in chat (PRINCIPLES rule 5). **Open question for the owner:** copy to `ready/` right after PASS, or only after the owner's yes (the file joins the upload queue and the daily job posts it under the standing yes; 1A applies because `frame0` and `camera` are on).
4. Pending older owner decisions (see `channel/creative/visual-upgrade-2026-11-02.md`): is the video 22 v2 prototype the right direction; rollout (one flag per video or a v2 bundle); loop ending; the visual checklist in `audit.py`; Remotion skills A / B / C; whether to ack `ig-skill-review-2026-11-02.md` (not acked).
5. Video 27 `27-birsa-munda-v2` is approved, 0 of 5 drafts exist; it must not post before 13 Nov 2026. `24`, `25` and `26` show as `proposed` or unapproved in `pipeline/state.json` for 24 and 25 (they are rendered and in `ready/`); do not run `approve` on them without the owner's words.
