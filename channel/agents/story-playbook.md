# Story playbook (scripting and storytelling), 2026-11-14

> **2026-11-18:** where this file disagrees with `agents/scripter.md` (Leela standard, Maya study) or `voice-playbook.md`, those win: hook 20-40 s (no 3-surprise teaser, no 1:20 cold open), at most 2 lines talking to the viewer (no 5-8 "mirror lines"), tone tags from the voice playbook, shloka required (Knox chant). **2026-11-28 (owner, 2026-11-28): films open on the hook with the title's question by 0:10, the shloka comes after the hook, no पिछली कथा line in the first minute (section 12).**


Owner rule: "best of the best in every thing". This playbook is the single place the scripter, the script-auditor and the editor read before any film or Short script. It adapts the MIT-licensed skills of github.com/yaxeen/storytelling-skills (copied unchanged into `.claude/skills/`: `storytelling-hooks`, `long-form-youtube`, `titles-and-thumbnails`, `retention-audit`, `channel-formula`; licence in `.claude/skills/STORYTELLING-SKILLS-LICENSE`) to OUR format: Indian epic stories, Hindi narration in Devanagari, English subtitles, 10-minute films and 85 to 140 s Shorts. It sits on top of `viral-style-guide.md` (which keeps the script rules and the checklist). Where the two disagree, the stricter one wins.

Read order for a scripter: this file, then `.claude/skills/storytelling-hooks/SKILL.md` and `patterns.md`, then `.claude/skills/long-form-youtube/SKILL.md` for films, then `viral-style-guide.md`.

## 0. The six levers, in our words
1. **Curiosity gap:** open a question, close it late. 2. **Emotional mirror:** aim at the feeling, not the fact. 3. **Conflict engine:** a goal plus an obstacle; the best obstacles are self-made (pride, fear, a promise). 4. **Relatability:** the broadest shared feeling INSIDE our audience. 5. **Pattern + surprise:** set an expectation, then break it with "lekin". 6. **Three acts:** setup, problem, resolution.
Every hook line and every chapter must name which levers it uses (write them in the script as tags L1 to L6). A flat line means a missing lever.

## 1. Before the first word: packaging and the viewer
1. **Target viewer in one sentence** (never "everyone who likes epics"): e.g. "20 se 30 saal ka Indian, jo Instagram par Ramayan dekhta hai, ghar ke dabav aur faislon se jujh raha hai". The hook qualifies this person; it is fine if it costs reach.
2. **Lock the pair first:** title + thumbnail (use `.claude/skills/titles-and-thumbnails` for the craft, `.claude/skills/yt-package` to lint). The script exists to keep the promise of the pair. Cover test: hide the title, does the thumbnail still raise a question? Hide the thumbnail, does the title still pull? Thumbnail text never copies the title.
3. **Channel formula check** (`.claude/skills/channel-formula`): does the premise keep the channel's promise? If a premise breaks it, reframe it, do not polish it.
4. **One theme sentence** (human, today): the thing a 20 to 30 year old lives. Chosen before outlining.

## 2. Hook = 3 layers, not one line (Shorts and the first 25 s of a film)
Most feeds autoplay muted. Deliver all three:
| Layer | Rule |
|---|---|
| First frame (0:00) | Works with sound off: motion, an odd object, a mid-action moment, a face already feeling something. Never a title card, a sky or a crowd. |
| Spoken line | The 5-part hook of `viral-style-guide.md` 7.1 (pattern break, viewer stake, loop, promise, no names before 20 s). |
| Text overlay | The OTHER half of the gap, 4 words or fewer, Devanagari with English under it. Never a caption of the spoken words. |
The spoken line and the overlay pair like title and thumbnail: one names the gap, the other shows the stake.
**Qualify the viewer:** one word or situation in the first two lines that the right viewer recognises ("ghar", "baap", "dost", "exam", "naukri"). Wrong-audience attention kills retention.

### Hook patterns (adapted, Hinglish; never reuse a worked example word for word)
- Claim + stake: "[Karan] ne [kuch] sab jaante hue kiya. Tum hote to?" (ex: "Use pata tha, baap galat hai. Phir bhi saath khada raha.")
- Forbidden image: open on the last or darkest picture, ask what led to it (we already use this; keep the question about the viewer, not about a dead stranger).
- Number first: "Dus hazaar saal. Ek galti." (the number must come from the source).
- Self-made obstacle: "Uski sabse badi taaqat hi uski sabse badi kamzori thi." Then name the weakness only at the end.
- Everyone says X: "Sab kehte hain [Ravan] bura tha. Ek baat jo koi nahi batata: [uska ek sach]."
- Direct challenge: "Agar tumhare ghar mein [situation], to ye kahani tumhare liye hai."
- Reversal: "Wo jeeta. Aur wahin se sab haar gaya."
Write 5+ hook candidates per video across 4 different patterns, label levers, score with the 5 parts, pick one and say who it qualifies.

## 3. Film skeleton (10 minutes) with the sag point
| Block | Time | Job | Levers |
|---|---|---|---|
| Hook | 0:00 to 0:25 | stop the click-away, confirm the title's promise, open the loop | 1, 4, 2 |
| Setup | 0:25 to 1:30 | stakes, who wants what, what blocks it. Backstory only as scenes need it (25% rule) | 3, 6 |
| Body | 1:30 to 9:00 | loop chain: every chapter opens the next before it closes itself | all |
| **Sag re-hook** | **4:00 to 6:00** (40 to 60%) | the biggest twist or reversal of the film, planned and marked; the viewer must feel the story just changed shape | 1, 5 |
| Payoff | 9:00 to 9:45 | close the opening loop explicitly, return to the mirror, bookend (same image or phrase as the hook) | 6 |
| Outro | last 15 s | one action only; tease the next film as a fresh gap | 1 |
Rules from `long-form-youtube`, kept: cold open (no "namaskar doston"), never close a loop without opening another, micro-cliffhangers at chapter ends, callbacks that pay an earlier loop, pace varies (dense then breath), cut any line that neither opens nor pays a loop.
**Chapter titles are curiosity gaps, not labels** ("The Silence at Nikumbhila" is a label; "Jis raat baap ne beta kho diya" is a gap). Titles are `हिंदी | English`.

## 4. Short skeleton (85 to 140 s)
0 to 3 s hook (all 3 layers), 3 to 20 s stake and conflict, middle: one reversal at about 60 to 70 percent, then payoff, last line points to the film as a gap, not a command. Maximum two open loops. One idea only; a Short never tries to tell the whole story.

## 5. Open-loop tracker (required output of every script)
| Loop | Opens (line id) | Pays (line id) | Gap in seconds |
|---|---|---|---|
The auditor fails a script with a loop that is never paid, a payoff with no plant, or a gap over 90 s with no re-hook in between.

## 6. Emotion curve (the film is a rhythm, not a list of events)
Write one emotion per chapter (dread, wonder, pride, grief, rage, hope, shock, peace, guilt). Rules: no three chapters in a row with the same emotion; the biggest swing sits at the sag point; the last chapter ends in a feeling that is NOT the same as the first. The visual-director uses this curve for grade, camera and sound, so it is part of the script file.

## 7. Voice direction in the script (Edge now, a paid model later)
`style` tag per line (dread, whisper, roar, hush, punch), never more than 2 lines in a row; hit lines of 1 to 3 words; breath gaps (`pause_after` 1.5 to 3 s) before and after the biggest turns; a question to the viewer is spoken slower with a longer pause after it. Line length: median 7 words, none over 18. Spoken Hindi a friend uses at night; no Sanskrit-heavy sentences; one register (aap) all film.

## 8. Honesty (keeps the channel safe and trusted)
No gap the film does not pay (clickbait kills retention and trust). Where traditions differ, one short aside ("Valmiki kehte hain X, lekin kahani kehti hai Y"); the full note goes in the description. No invented numbers, quotes or verses.

## 9. Bad to good (use as the quick test)
- Bad: "Ye Indrajit ki kahani hai, Ravan ke bete ki." (a label)
- Good: "Use pata tha, baap galat hai. Phir bhi saath khada raha. Tum hote to?" (stake, loop, qualifies family)
- Bad: "Brahma ne varadan diya, jiski teen shartein thi." (textbook)
- Good: "Usne amar hona maanga. Brahma hanse. Aur ek aisi cheez di, jo uski jaan bhi thi aur jaal bhi." (a gap)

## 10. Common mistakes
| Mistake | Fix |
|---|---|
| Hook answers its own question | Keep the gap open until the payoff line |
| Hook about a stranger, not the viewer | Add the stake line (tum, ghar, dost) |
| Chasing everyone ("ruko!") | Qualify with a situation word |
| Only the spoken line written | First frame and overlay specified too |
| Backstory first | Start in the scene; backstory in 1 to 2 lines when needed |
| A chapter ends on a summary | End on an open loop |
| One mood throughout | Emotion curve, with the swing at the sag point |
| Clickbait packaging | Honest pair, the film pays it |

## 11. Script checklist (the auditor scores these before the rest; all must pass)
- [ ] Target viewer in one sentence, theme in one sentence
- [ ] Title + thumbnail pair locked first, cover test passed
- [ ] Hook: 3 layers, 5 parts, levers labelled, qualifies the viewer
- [ ] Open-loop tracker complete, no unpaid loop
- [ ] A marked re-hook at 40 to 60 percent
- [ ] Emotion curve written, no 3 in a row
- [ ] Every chapter ends on an open loop (except the last two)
- [ ] At most 2 viewer lines, each right after the beat that proves it
- [ ] Voice styles and breath gaps marked
- [ ] Honest source aside present, no unverified quote

## 12. Maya-style structure (owner, 2026-11-15; PRINCIPLES 28 to 34) wins over older film-skeleton lines
Study: `channel/creative/maya-effects-reference-2026-11-15.md`.
- **Opening (owner, 2026-11-28, from the Ravana's Curses film on): mid-action hook with the title's question by 0:10, then the shloka (never first, still required); no पिछली कथा line in the first minute. The old order below applies to older films only.**
- **Cold open = chant, then mid-action.** Line 1 is the shloka (Knox chant, owner-approved 2026-11-18; the shloka's English gloss appears on screen later in the story, so the opening verse is also a plant). Then the most dramatic moment of the story as an action, not a summary; then a teaser of 3 concrete surprises; then the promise; then the first bridge question. No greeting, no "today we will".
- **Chapter ladder.** For every chapter write a `handoff` line: the question or problem that the NEXT chapter answers. Chapter N+1 opens by answering it. List them in a table under the open-loop tracker. The script-auditor fails a film with a chapter that has no handoff.
- **Repeating beats:** when the film has several parallel parts (worlds, sons, vows), give each the same shape (how it began, one surprise that differs), so viewers can follow without effort.
- **Numbers as punches** and **one myth-busting line** per 3 minutes, with the source named.
- **Calm narrator with lifts.** Mark in the script which lines are Knox dramatic (peaks: curse, roar, reveal) and which are Knox calm (quiet, viewer-directed). Mark where a chant plays (emotional peaks, over music).
- **Payoff rhymes with the opening** (answer the opening question; close on the same image or sound).
- **Description:** hook (Hindi + English), summary, "Verses chanted in the film" with exact references, named sources, one viewer question, chapters named as story beats.


## 13. Maya 51-video re-study (owner, 2026-11-28) — wins over sections above where they differ
Use `channel/agents/maya-script-bible.md` section F and `channel/agents/scripter.md` section "Maya 51-video re-study": write for the picture (one showable thing per line), clean stops for picture changes, Shorts built on deeds not talk, one home picture and one repeated symbol, a surprising link mid-Short, a surprise every 2-4 minutes in films, no series episodes or trailer endings. Evidence: `channel/creative/maya-study-2026-11-28/`.
