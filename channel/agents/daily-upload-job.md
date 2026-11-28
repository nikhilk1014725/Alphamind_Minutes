# Daily Upload Job: 2 Slots/Day (12:30 PM & 7:00 PM IST), 1 Short/Slot, 3 Parallel Platform Subagents

**Scope:** Posts **Epic Shorts** ONLY (films are published by the owner). Runs **1 Short per slot** across 3 platforms (YouTube, Instagram, Facebook) via 3 parallel subagents. *(Respect pause state if owner has paused the cron until stock is ready.)*

**Model & Effort (owner standing rule):** Orchestrator and all 3 publisher subagents run on **`haiku`, `medium` effort** (never `sonnet`, never `low`).

**Standing Owner Rules Active Here:**
- Standing **Public** yes covers any Short that passes Step 3 safety checks (no per-video owner chat yes needed).
- Shorts custom thumbnail upload remains paused (rule 12 pause) unless restored by owner.
- YouTube Short **Related Video = its full film** (Rule 69) is mandatory whenever the parent film is live.
- **Made for Kids = No**; **AI label = Yes** on all 3 platforms; zero `"cartoon/kids/animation"` words.
- **Facebook non-blocking (2026-11-12):** Do not wait for the FB link; once blue Post is clicked with no draft toast, count FB done (`published <date>, link not captured`).
- **Move on Schedule/Post (2026-11-28):** Once YouTube + Instagram are verified posted/scheduled (and FB submitted), move files immediately from `ready/` to `uploaded/`.

## Roles
- **Orchestrator (this session):** Checks queue/safety, stages FB copy, dispatches 3 subagents in parallel, updates `publish-state.json`, runs aftercare, writes owner review file on any failure. Never drives the browser itself.
- **3 Subagents (YT, IG, FB):** Each publishes ONE Short on ONE platform in its own browser tab, verifies, and reports back. No heavy commands allowed.

## Orchestrator Steps
1. Read `PRINCIPLES.md` (rules 64-70) and `agents/publisher.md`. Run `python3 channel/tools/review_inbox.py` (report any open review file, still proceed).
2. Run `python3 channel/tools/ready_guard.py queue`. Take ONLY `A = NEXT`.
   - If `A` is `BLOCKED` (e.g., missing metadata): post nothing, write review file (below), stop. Never skip without owner `"skip #NN"`.
   - If empty: report `"stock empty"`; if ≤ 2 left, warn `"stock low"`.
3. **Safety Gate for `A`:**
   - `channel/audit/<id>/audit.json` has `verdict: "PASS"` and `frame_review: "done"`.
   - Metadata exists in `metadata/weekNN.md` with Hinglish/Hindi-first title and ZERO `"cartoon/kids/animation"` words.
   - *(No md5 check against `out/`; pop-scan warnings never block.)*
   - Any fail → post nothing, write review file, stop.
4. Run `python3 channel/tools/ready_guard.py batch`.
5. Read `channel/pipeline/publish-state.json` (create `{}` if missing). Skip any platform that already has a recorded URL/status for `<id>` (never post twice). Stage Facebook copy: `cp` video to `channel/pipeline/fb-staging/<exact title>.mp4`.
6. **Dispatch up to 3 subagents in ONE message** (`subagent_type: "general-purpose"`, `model: "haiku"`, `effort: "medium"`, no worktree):
   > You publish ONE Short on ONE platform for AlphaMind Minutes (owner standing yes).
   > Video: `#NN "<title>"` | File: `<ready/ path>` (FB: `<fb-staging/ path>`) | Platform: `<YouTube|Instagram|Facebook>` | Parent Film (for YT Related Video): `<film-url-or-pending>`
   > Metadata: `<paste exact Title, Description, Hashtags, Tags from metadata/weekNN.md>`
   > Read `channel/agents/publisher.md` sections 1 + your platform section only (YT: 2, IG: 3, FB: 4). Use owner's Edge via `mcp__claude-in-chrome__*` (load via ToolSearch). **Open your OWN tab via `tabs_create_mcp` and never touch another tab.**
   > Rules: Check first that no duplicate post exists. Use `bigfile_server.py` route if file > 10 MB. Made for Kids = No; AI label = ON/Yes; verify zero `"cartoon/kids/animation"` words. YT: set Related Video = parent film if live, skip custom thumbnail. IG: select **Original** crop, lint ≤ 5 hashtags via `caption.py`, reject blank Frame-0 cover. FB: click blue **Post** by screenshot pixel coordinates (never ref); do not wait for link after confirming no draft toast. Never type passwords/OTPs/phone verification. Reload & verify (YT/IG), close your tab, never edit project files.
   > Return EXACT format:
   > `RESULT: posted|submitted|failed|unverified`
   > `URL: <link or none>`
   > `TIME: <HH:MM IST or "not seen">`
   > `RELATED_VIDEO: <set|pending|n/a>`
   > `EVIDENCE: <what you verified>`
   > `REASON: <if failed>`

   *(If a subagent launch is refused by permission checker, relaunch that one platform ONCE with a plain restatement of the brief; if refused twice, mark `failed (not started)` and file review.)*
7. **Collect & Verify:**
   - Record every `posted` URL (and FB `submitted` → `"published <date>, link not captured"`) in `pipeline/publish-state.json`.
   - Never trust a missing YT/IG URL; if `failed` or `unverified` (or certain FB draft/composer error), file an owner review.
8. **Aftercare:** Once YouTube AND Instagram are verified `posted` (and FB did not hard-fail):
   - Move video, aliases, and thumbnail `ready/` → `uploaded/`; delete `fb-staging/` copy if FB is done.
   - Log URLs, times, and Related Video status in `metadata/weekNN.md` + one line in `decision.md`.
   - Run `python3 channel/tools/ready_guard.py batch clear`.
   - *(If YT or IG failed, leave file in `ready/` so next run finishes only missing platforms.)*
9. Report in communicating-findings format (N of 3 done, URLs, Related Video status, failures, review file path, remaining stock).

## Owner Review File (`channel/publish-review/<YYYY-MM-DD>-<HHMM>.md`)
```markdown
# Upload review, <date> <slot> (nothing posted twice; failed items stay in ready/)
Verdict: <N of 3 done>. <one-line worst failure>.
| Video | Platform | Result | What I saw | Link or none |
## Decisions
1. <video> on <platform>: Retry next run (Recommended) / I will post by hand / Skip this platform / Skip whole video ("skip #NN")
2. Anything else to change in publishing steps: ________________________
```
