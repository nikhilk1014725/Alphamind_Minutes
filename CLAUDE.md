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
Both skills' word rules are English, so on Hinglish text their scores are a rough guide only. Neither publishes anything. Everything the audience reads stays Roman Hinglish.

## Instagram tools (2026-11-02, from github.com/Jakeschincariol/instagram-agent-skill, MIT)
- **`ig-caption`**: `python3 .claude/skills/ig-caption/caption.py <caption.txt>` lints an Instagram caption (125-character feed cut, hashtag cap of 5, one ask). English-tuned; tag count and cut point are reliable. Hashtag rule change is pending owner decision: see `channel/creative/ig-skill-review-2026-11-02.md`.
- **`ig-hooks`**: `hooks.json` (26 hook formulas), `hookscore.py` (reject-only: catches weak hooks, cannot pick winners), `beats.py` (timed beat sheet). English-tuned, rough guide on Hinglish.
- Neither posts anything. Everything the audience reads stays Roman Hinglish.

## Manager files must offer options (owner rule, 2026-11-01)
- Every manager, creative or research file ends with a **Decisions** section. Each decision has 2 to 4 pick-one options (Approve / Reject / Change / Later) and a free-text suggestion slot. A file that only informs still offers "Mark reviewed / Keep open".
- Never write "nothing needed from you". The owner must always have something to pick, so they can mark a file reviewed.
- When the inbox is not empty, build a review checklist page (HTML artifact with chips per decision, a notes box and a "Copy my answers" button, template: `channel/stats/review-checklist.html`). The owner pastes the answers into chat. Then ack the files they chose "Mark reviewed" on.

## Talk to the owner in Hinglish (owner rule, 2026-11-04)
- Every agent (main chat and sub-agents) speaks to the owner in Roman Hinglish: replies, summaries, questions, reports, checklist pages and manager files the owner reads.
- Keep it simple and short, verdict first. File names, commands and model names stay as they are.
- This is about talking to the owner. The audience-facing rule is unchanged: all on-screen and metadata text is Roman Hinglish (never Devanagari). Code and agent rule files stay in English.

## Epic stories use the Epic Miniature look (owner, 2026-11-05)
Every epic-story video (Ramayan, Mahabharat, Puranas, Veda or Upanishad stories) is built with the Epic Miniature engine in `channel/studio/src/epic/mini/` (composition `EpicMini`, README inside), with our own characters whose faces show feeling. The editor uses it for all such videos; the old card builds are not used for them. Rules: `channel/PRINCIPLES.md` rule 19 and `channel/agents/visual-director.md` section "Epic stories". Video 29 (Surpanakha) is the model. Never copy another channel's characters, poses or watermark.


## Restructure to epic films + Shorts (owner, 2026-11-12) — wins over older lines in this file
Owner agreed the plan in `channel/pipeline/restructure-checkpoints-2026-11-12.md` (CP0 to CP10). New hard rules: `channel/PRINCIPLES.md` rules 20 to 27.
- Indian epic stories only. One story = one 8 to 12 min film (the owner posts it on YouTube and Facebook) + 2 or 3 Shorts of 85 to 140 s (the publisher posts them on YouTube, Instagram, Facebook).
- Hindi narration, English subtitles. For NEW videos Devanagari is allowed in titles, descriptions, chapters and place labels (title: `English | देवनागरी`). The old "Roman Hinglish only, never Devanagari" rule applies to older videos only. Talking to the owner stays Roman Hinglish.
- YouTube audience answer: No, it's not Made for Kids. Films need a 1280x720 thumbnail.
- Non-epic videos are archived (`channel/pipeline/archive-note-2026-11-12.md`). `pipeline.py add` refuses non-epic lanes.
- Scheduled manager and upload jobs are PAUSED by the owner (2026-11-12) until the new format is ready; resume them one by one with the owner's yes.
- Git: this folder is a git repo (remote `Alphamind_Minutes`, private). Commit before each restructure step.


## Story and visual direction (owner, 2026-11-14: "best of the best in every thing")
- Skills copied from github.com/yaxeen/storytelling-skills (MIT, credit in `.claude/skills/STORYTELLING-SKILLS-LICENSE`): `storytelling-hooks`, `long-form-youtube`, `titles-and-thumbnails`, `retention-audit`, `channel-formula`. Dropped as not useful: carousel-narratives, email-hooks, wireframe-writer, wireframe-reviewer.
- Our rules built on them: `channel/agents/story-playbook.md` (scripting and storytelling), `channel/agents/visual-direction-playbook.md` (visual direction), `channel/agents/viral-style-guide.md` (hard checks). Scripter, script-auditor, visual-director and editor follow them; the soft style (`studio/src/soft/`) is final.
- Packaging first: title + thumbnail pair is locked before the script. After a publish, run retention-audit with the Studio retention graph and update the channel formula.


## Maya-style films (owner, 2026-11-15) — read before any new film or Short; wins over older lines
Owner agreed the plan in `channel/creative/maya-effects-reference-2026-11-15.md` (target: Maya Effects' Kakbhushundi video). Hard rules: `channel/PRINCIPLES.md` rules 28 to 35 (35 = scripts that work for young AND elder viewers, and backgrounds full of traditional design elements). In short:
- **Film opens with a real chant** (a person or a licensed recording; never fake it with TTS; ask the owner if none), then a mid-action hook; **every chapter ends with the question the next chapter answers** (handoff lines listed in the script); `story-playbook.md` section 12.
- **Voice: Gemini Knox only**, dramatic for peaks and calm for quiet/viewer lines; no Cruz. **Shorts under 100 s**, 9:16.
- **Look: soft style stays, plus the opt-in effects layer** (`studio/src/soft/Fx.tsx`, `ShlokaCard.tsx`, `FX-README.md`): glow, stars, paper clouds, embers, vignette, keyword highlight, shloka card with word-gloss; vary per chapter (`visual-direction-playbook.md` section 10). Never copy another channel's characters, puppets or music.
- **The scripter prompt was rewritten 2026-11-15** (`agents/scripter.md`, and `agents/visual-director.md` for the pictures) from the storytelling-skills repo + Maya study: chant cold open, chapter ladder, a picture note per line. Scripter writes films and Shorts; the main chat reads each draft cold (retention checklist) before the visual plan. **Next film: Ravan's end** (promised in the Vibhishana outro, line 13.11.2, `ideas/epic-stories.md` R15). The Vibhishana film (R13) is done.
- State of work on 2026-11-18: Vibhishana film #49 live since 2026-11-17 on YouTube (https://youtu.be/8LCWQSZSguA) and Facebook (https://www.facebook.com/reel/2209071093819503/); file in `uploaded/`; built with the v2 cast and sets, music mix, English subtitles, thumbnail; opening chant is still Knox TTS (rule 29 open). No Shorts from it yet. Indrajit Short 1 posted 16 Nov; Shorts 2 and 3 go out 18 and 20 Nov 19:00 IST.
- State of work on 2026-11-15: Indrajit film live (YouTube + Facebook); its 3 Shorts are scheduled on YouTube and Facebook (16, 18, 20 Nov 19:00 IST) and Instagram has 3 auto-post tasks; plan in `channel/pipeline/publish-schedule-indrajit-2026-11-15.md`; checkpoint `channel/pipeline/checkpoint-2026-11-14-indrajit-shorts.md`.

## Character library (owner, 2026-11-16)
All characters and creatures live in ONE place: `channel/characters/` (`README.md` has the rules, `REGISTRY.md` is the table with status, code file and stills; drafts in `drafts/<name>/`, owner-approved finals in `approved/<name>/`; code in `channel/studio/src/soft/`). Every agent reads `REGISTRY.md` before drawing a character, saves its stills in `drafts/`, updates its registry row, and never redraws an `approved` character without the owner's yes. Only the owner's words move a character to `approved`.
Quality bar for new characters (limbs, animal heads, faces, costume, small-size and silhouette checks, the no-outline sheet): `channel/characters/README.md`, section "Quality bar for new characters". Every character agent follows it (owner, 2026-11-16).


## Voice check before every Gemini voice (owner, 2026-11-16)
Before any Gemini voice request, and again before the owner hears the result, follow `channel/PRINCIPLES.md` rule 36: one script line = one whole sentence, keep each reading whole, join with `channel/tools/voice_continuous.py` (cuts only at voice-style changes; line times come from `tools/align_cuts.py`), then check the cut count and line speeds. Never rebuild a film voice piece-per-line.

## Only new characters (owner, 2026-11-16)
"naye characters hi use kro! purane nahi!" Every video uses only the v2 cast (`studio/src/soft/cast/V2Cast.tsx`, Vibhishana v2, `stage/v2-adapter.tsx`), drawn lit, never as black silhouettes. A missing character is built in v2 first, never taken from the old puppets. `channel/PRINCIPLES.md` rule 37. Put this rule in every sub-agent brief that draws or builds shots.
