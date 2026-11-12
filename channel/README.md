# AlphaMind Minutes: where everything lives

Start here. One line per file. If two files say different things, the one marked **owns** wins.
Written 2026-11-01 from file names and headers (full files not re-read). The root `ALPHAMIND_PLAN.md`
is a different project (the phone app) and is not part of this channel.

## Rules (read first)
| File | What it owns |
|---|---|
| `PRINCIPLES.md` | **Owns** the hard rules (15 so far). `tools/audit.py` enforces them. |
| `decision.md` | **Owns** the why behind big choices, with status (Decided / In test / Dropped). |
| `growth-playbook.md` | **Owns** platform facts: titles, tags, posting time, CTA, risks. |
| `agents/publisher.md` | **Owns** every posting step on YouTube, Instagram, Facebook. |
| `../docs/video-style-playbook.md` | **Owns** how a video must look and sound (editor reads it). |
| `../CLAUDE.md` | **Owns** session start rules (review inbox, manager options, project skills). |

## Who does what (agents)
| Agent file | Job |
|---|---|
| `agents/manager.md` | Daily stats, weekly brief, Sunday report. |
| `agents/creative-manager.md` | Reach ideas from our own numbers. |
| `agents/research.md` | Topics people already search for. |
| `agents/scripter.md`, `agents/script-auditor.md` | Five drafts, then one winner. (Short copies in `../.claude/agents/`.) |
| `agents/editor-playbook.md`, `agents/editor-handoff.md` | Building a video. |
| `agents/auditor.md` | Blocks a video that breaks a rule. |
| `agents/pipeline-runner.md`, `agents/daily-upload-job.md` | Running the daily steps. |

## Live material (changes every day)
`ideas/` (topic banks, hook bank, `used.md`) · `scripts/weekNN/` · `metadata/weekNN.md` (title, description,
status per video) · `stats/log.md` · `pipeline/state.json` · `out/weekNN/` · `thumbs/` · `tools/`.

## Archived (moved 2026-11-01, read only for history)
`archive/audit-2026-10-30/` (4 dated handoff and report files) · `archive/ideas/fo556-wide-pass.md` ·
`archive/scheduled-task-backup-2026-10-30/` (old scheduled-job text).

## Old but NOT archived (tools or jobs still read them by path)
- `creative/ideas-*`, `creative/upgrades-*`, `ideas/research-*`: `tools/review_inbox.py` scans these
  paths, `tools/audit.py`, the manager and the scheduled jobs name them, and `reviews/reviewed.json`
  keys on them.
- `ideas/fo376-wide-pass.md`: `agents/research.md` and the weekly research job read it every run.
- `audit/NN-*` per-video audit folders (pictures and reports, not docs).

## Project skills
`../.claude/skills/yt-package` (title lint) and `yt-viral` (competitor ranking). See `../CLAUDE.md`.
