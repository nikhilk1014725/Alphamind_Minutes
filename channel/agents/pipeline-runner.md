# Pipeline runner: the chain that moves a video from approved topic to published

Written 2026-10-31 on the owner's instruction ("implement this"): after one step finishes and passes its check, the next step starts by itself. It stops only at the owner's two gates, at a failure, and at the 16 GB machine limit.

## The two owner gates
1. **Topic approved. CHANGED 2026-11-01 (owner, chat: "I don't want to approve! It should select the best topics out of the idea bank and then create those videos").** The builder run now picks topics itself (section "Topic picking" below) and records them with `pipeline.py auto-approve <id> --owner-standing-order --reason "..."`. The owner can still approve by hand with `pipeline.py approve`, and can say "stop auto-picking" or "skip <topic>" in chat at any time.
2. **Publish yes. CHANGED 2026-11-02 (owner, chat: "for the 9th step my yes is not required any more if the publisher started with the job").** When the **daily upload job** starts the publisher (`agents/daily-upload-job.md`), the owner's standing yes (owner order 2026-11-01) covers every video that passes the job's safety checks (audit PASS and frame review done, md5 match, metadata entry, and `publisher.md` section 1A for videos with a toolkit flag). No per-video yes is needed there. When the owner starts a publisher session **by hand**, the old rule stays: the owner says "yes" for that video in chat, the session runs `pipeline.py yes <id> --confirm-owner-said-yes --note "<the owner's words>"`, and one video's yes is not the next video's (PRINCIPLES rule 7).
A scheduled builder run must never run `approve` or `yes`, and must never set `owner_yes_at` by any other route. The daily upload job posts under its standing yes and does not need `owner_yes_at`. If any run is unsure whether the owner's yes or the standing yes covers a video, it does not publish. A failed safety check means nothing is posted and a review file goes to the owner.

## Topic picking (builder run, owner standing order 2026-11-01)
Step 0 of every builder run, before the loop:
1. Count videos that are approved and not yet in `ready/` (`pipeline.py status`). If **2 or more**, skip picking. Otherwise pick enough topics (1 or 2) to have 2 to build this run.
2. Candidates: unused rows in `ideas/bank.md` ("Used in" is "—"), the newest `ideas/research-<date>.md` (use its ranking and outlier proof), and story topics: rows marked `researched` in `ideas/epic-stories.md` (2026-11-03, see "Story videos"). Skip anything already built, queued or in `metadata/week*.md`.
3. Choose the best by this order: (a) a dated topic whose date is within 14 days; (b) lane balance: not the lane of the last 3 videos, fill the thinnest lane (`pipeline.py lanes` prints both); (c) higher research score or ★ strength; (d) prefer a source other than FO376 (11 of 15 videos share it, templating risk, `growth-playbook.md` section 6); (e) fact status: a topic with an unverified fact is allowed only if you can read an official or reliable source yourself first (PRINCIPLES rule 6), otherwise pick the next one. No income-promise angle (rule 4). Different angle from every existing video on the same idea. **Gen-Z spirituality lane (owner, 2026-11-02):** a topic is picked only if every verse it uses has its book, chapter and verse checked in one reliable edition; no comparison between religions; never mock non-believers. **Story lanes (owner, 2026-11-03):** story topics follow section "Story videos" below. Otherwise pick the next one.
4. Register: next free id is `NN-slug` (NN = highest number in `state.json`, `ready/` and `uploaded/` plus 1), `pipeline.py add <id> --week N --topic "<topic and angle>" --hook <type> --lane "<lane>"` (hook type: the one the current week's brief fixes; lane: one of the chips in `research.md`). For a story video add `--kind story` (a Gen-Z spirituality or Epic stories lane) and `--part N` when it is one part of a split story, then `pipeline.py auto-approve <id> --owner-standing-order --reason "<one line: why this topic won>"`. Append a line to `decision.md`.
   **Mark the idea used (owner, 2026-11-04, same step, before the loop):** (a) add a row `| <id> | <topic> | <source> |` to the table in `ideas/used.md`; (b) if the topic came from a row in `ideas/bank.md`, set that row's "Used in" cell to `<id>` (do not delete the row); (c) epic-stories rows: set `in build` (already required). A topic is not registered until (a) and (b) are done.
5. Also fill missing metadata: any video in `ready/` or in build with no entry in `metadata/week*.md` gets a title, description, hashtags and hidden tags written per `agents/publisher.md` section 2 (the upload queue blocks on it, rule 14).

## Story videos (owner, 2026-11-03)
- **Look (owner, 2026-11-18, PRINCIPLES 38-45):** every new epic film and Short is built in the Leela standard (`studio/src/leela/`, `agents/leela-style-guide.md`), planned by the visual director in that look.
A story video is a Gen-Z spirituality or Epic stories video. Its length is 50 to 72 seconds (1.2 min, PRINCIPLES rule 18). Motivation and small videos are under 50 s. A longer story is split into parts.

1. **Topic pool.** Rows marked `researched` in `ideas/epic-stories.md`, or Gen-Z topics that passed the verse check in step 3. Never a `sensitive` or `owner decides` row. When you register a tracker row, set it to `in build`. The publisher run sets it to `done` after publishing.
2. **Parts.** A story that needs more than 72 seconds is registered as Part 1 and Part 2 (and more if needed): `--part 1`, `--part 2`. The topic text says "<story> — Part N of M". Each part is its own video in the loop.
3. **Register.** `pipeline.py add <id> --week N --topic "<story and angle>" --hook <type> --kind story --lane "Epic stories"` (or `--lane "Gen-Z spirituality"`), plus `--part N` when split. The command refuses a story without a story lane.
4. **Length check before any heavy step.** After `editor:script`, run `python3 channel/tools/audit.py <id>` (light) and read its length line. `audit.py` allows 50 to 72 seconds for story videos (owner, 2026-11-03; changed 2026-11-10):
   - Under 50 seconds: a blocker. Back to `editor:script` to add beats. Count it as a fix round (`pipeline.py bump-round <id>`).
   - Over 72 seconds: a blocker. Do not cut the story to pass the check. `pipeline.py stuck <id> "story over 72 s: split into Part 1 and Part 2"`, then report it. The owner or manager decides the split.
   - 50 to 72 seconds: carry on as normal, including voice and render.
5. **Never** shorten a story to pass a check, and never invent a verse, quote or number to fill the length.
6. **Heavy steps are unchanged:** voice and render still run one at a time.

## State
`channel/pipeline/state.json`, managed only through `channel/tools/pipeline.py` (read its docstring). It stores the gates, fix-round counts and platform flags. Everything else is read from the real files (drafts, winner, script, voice, render, audit, thumbnail, ready folder), so it cannot drift from reality. The Monday plan registers each slot with `pipeline.py add <id> --week N --topic T --hook <type>` (not approved).

`python3 channel/tools/pipeline.py status` shows every video: stage, next action, and whether it waits for the owner.

## The loop (both runs use it)
1. `python3 channel/tools/pipeline.py next` (all videos). Each line says `action`, `heavy` and `gate`.
2. Take the first video (lowest id) whose action is yours (see the two modes below) and not a gate. Do exactly that action, nothing more.
3. Ask `pipeline.py next <id>` again. Continue with that video's next action if it is yours; otherwise go to the next video.
4. Stop when: no action is left for you; **2 videos have reached `ready/` this run** (owner, 2026-11-01: one builder run builds 2 videos); 24 actions have been done; a step fails twice; the machine guard blocks a command (never work around it). There is no cap on heavy actions per run (owner, 2026-11-01), but they run strictly one after another, each waiting for the previous to exit (global machine rules, 16 GB Mac).
5. On a step you cannot finish: `pipeline.py stuck <id> "<what failed, in one line>"` and notify the owner (PushNotification, if the tool is loadable; else say it in the run's report).
6. End with a short report in the communicating-findings style: verdict first, what moved (video, step, result), what waits for the owner, what failed, one next step with an owner.

## How to do each action
| `action` | Who does it | Heavy | Notes |
|---|---|---|---|
| `scripter` | Agent tool, `subagent_type: scripter` (if not listed, a general agent told to read `channel/agents/scripter.md`). Give it the id, topic, hook type from state and the slot in `metadata/weekNN.md` | no | one draft: `scripts/drafts/<id>/draft.md` + `script.json`, checked with `tools/leela_script_check.py` |
| `script-auditor` | Agent tool, `subagent_type: script-auditor` (or general agent told to read `channel/agents/script-auditor.md`), a fresh agent, never the scripter | no | writes `verdict.md` (PASS/FIX + line notes); on FIX the scripter revises once |
| `visual-director` | Agent tool, `subagent_type: visual-director` (or a general agent told to read `channel/agents/visual-director.md`, with the Skill tool). A fresh agent, after `script-auditor` and before `editor:script` | no | writes `scripts/visuals/<id>/concepts.md` and `visual-plan.json` (PRINCIPLES 17; `audit.py` check `visual-plan` blocks #26 and up without it) |
| `editor:script` | you, following `agents/editor-handoff.md` and `agents/editor-playbook.md` | no | full script JSON from the scripter's `script.json`, `visual_tags`; run `audit.py <id>` early; story videos: the length check in "Story videos" |
| `editor:voice` | you | **yes** | `build_voice.py`; one heavy command at a time. Story videos: only after the length check in "Story videos" passes (50 to 72 s) |
| `editor:render` | you | **yes** | one render, `--concurrency=2`; run `pop_scan.py` after |
| `editor:thumbnail` | you | no | SPEC in `tools/make_thumbs.py`, then run it (PRINCIPLES 12) |
| `video-audit` | you, following `agents/auditor.md` (fresh eyes, only report what you see or measure) | no | sets `audit.json` PASS or FAIL |
| `editor:fix` | you | maybe | change only what `audit.json` names; then `pipeline.py bump-round <id>`; the third FAIL means stuck |
| `editor:copy-to-ready` | you | no | copy by title to `ready/` (rule 5) |
| `publisher:private-upload` | publisher run only | no | see below |
| `publisher:publish` | publisher run only | no | only when the state says the owner's yes exists, or when the daily upload job posts under its standing yes (2026-11-02) |
| `finish` | publisher run only | no | `pipeline.py finish <id>` after both platforms are verified live |

## Publishing: by hand, or by the daily upload job (owner, 2026-10-31 D16; updated 2026-11-02)
The owner can start publishing in a session ("upload the ready videos" or "publish <id>"); the session then runs the publisher loop below by hand and needs the owner's yes per video. Since 2026-11-01 the **daily upload job** (`agents/daily-upload-job.md`, 12:30 PM and 7:00 PM, 1 video per slot) also starts publisher subagents on its own, under the owner's standing yes (see "The two owner gates"). The builder run is on a timer too.

## Two runs
- **Builder run (`pipeline-builder`, daily at 11:30 PM since 2026-11-04):** does `scripter`, `script-auditor`, every `editor:*`, `video-audit`. Never any `publisher:*` or `finish`. Builds 2 videos per run, heavy actions one at a time.
- **Publisher run (started by the owner in a session, or by the daily upload job at 12:30 PM and 7:00 PM; the job's standing yes replaces the per-video yes, 2026-11-02):** does `publisher:private-upload`, `publisher:publish`, `finish`, following `agents/publisher.md` exactly. Uses the owner's signed-in Chrome (Claude in Chrome tools, `agents/publisher.md` section 0). Never builds.

### Publisher rules (they stay as in `agents/publisher.md`)
- **Private upload is allowed without a new yes** (owner decision 2026-10-31, `decision.md` D11): upload to YouTube as **Private**, fill the metadata, attach the captioned thumbnail (verify after reload), then `pipeline.py set <id> private_uploaded=true yt_url=<link>`. Never Public, never Scheduled, nothing on Instagram at this point.
- **Publish only with the owner's yes for that video** (`owner_yes_at` in state), **or under the daily upload job's standing yes** (2026-11-02, see "The two owner gates"). Then: pre-publish gate (`publisher.md` section 1, and 1A for toolkit videos), YouTube Public and verified after a reload, the Instagram Reel the same day (crop Original), verified after a reload; then `set yt_public=true ig_public=true`, add the status line to `metadata/weekNN.md`, then `pipeline.py finish <id>`.
- **Browser not connected, sign-in page, phone verification, or a dialog that behaves oddly:** stop, change nothing, `stuck` or just report, and tell the owner. Never type a password, code or phone number.
- Never post one video twice, never re-post with an upgrade (publisher.md 5A.1).

## Limits and honesty
- The timers run only while the Claude app is open; if it is closed, the run happens at the next launch.
- One heavy command at a time, never in the background, never in parallel (16 GB Mac). If `heavy-cmd-guard` blocks, stop the run.
- The editor steps change the look and write code for new cards: they can fail. Two fix rounds, then the owner is told.
- This chain has not yet run end to end on a real video. The first real run should be watched.
- A new owner rule goes into `PRINCIPLES.md`, `audit.py` and `agents/auditor.md` the same day; the runner proposes it, never edits them.

## Agent defaults (owner, 2026-11-04; replaces every earlier model/effort rule)
Think / brainstorm = Sonnet 5.5 medium. Defined, repeatable, follow-the-steps work = Haiku 5.5 (medium or high).
| Job | Model | Effort |
|---|---|---|
| Topic picking (step 0), scripter, script auditor, visual director, card design | sonnet 5.5 | medium |
| Audits (fresh auditor, frame review, re-audits) | sonnet 5.5 | medium |
| Builds and fix rounds (editor: cards, voice from cache, render, pop scan, metadata line) | haiku 5.5 | high |
| Copy to ready/, metadata fill, other step-following jobs | haiku 5.5 | high |
| Publishers (daily upload job orchestrator and its per-platform subagents) | haiku 5.5 | medium |
The main scheduled session only runs `pipeline.py` and dispatches; it does no building, scripting or auditing itself. Every Agent call names `model` and `effort` from this table.
Never `low` effort anywhere.

Parallelism:
- Planners (visual directors, scripters: text only) run in PARALLEL, one per video.
- Builds (editors): at most 2 at a time.
- Audits: ONE at a time. Best pattern: build video N+1 while video N is audited.
- Heavy commands (ffmpeg, render, voice build) still one per Bash call, never batched or backgrounded.
- Gemini Knox audio is reused from the cache, never regenerated.
