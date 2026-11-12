# Visual concepts: 24-ai-quiz-khud-ko (REBUILD, v2 look)

Rule 17 brainstorm, run after the first build (v1 was built outside the visual-director chain). Text only: nothing built, nothing rendered.

**Words used:** `scripts/week06/24-ai-quiz-khud-ko.json` (the audited script, verdict fix 1 applied to line 7). The old line 7 in `scripts/drafts/24-ai-quiz-khud-ko/winner.json` is not used. No word changed.
**Voice:** Gemini Knox, cached, not touched. **Hook:** question. **Flags:** `frame0` already on in the script.

## What the v1 build got wrong
From `audit/24-ai-quiz-khud-ko/sheet.jpg` and `audit.md`:
- Small card at the top (about 60% wide, 20% tall), empty floor below, narrator small at bottom-left. This is the old layout the owner asked us to drop.
- Frame 0 showed a blank phone; the answer lines only filled in later (audit warning).
- Pop scan: 2 unexplained jumps (15.6 s and 16.4 s).
- First caption and voice start at 0.35 s with `frame0` on. This is a voice-step fix; the words stay.
- The thumbnail warning is paused by PRINCIPLES rule 12. Ignored.

## Inputs read
`winner.json`, `verdict.md`, the week06 script, `audit/24-ai-quiz-khud-ko/` (audit.md, sheet.jpg), PRINCIPLES 1, 2, 5, 6, 16, 17; `studio/KIT.md`; `agents/editor-playbook.md` 1.1 and 3; `studio/src/visual_registry.json`; plans of 20, 21, 23 and 26; `creative/visual-upgrade-2026-11-02.md`; `tools/audit.py` visual-plan check (plan must have 8 lines, `one_idea`, `persistent_object`; a score under 10 is a warning); `cast.tsx` and `robot.tsx` props.

**Kit limits in this plan:** the cast (Mitra) does not flip, raise an arm or slide in. Acting is done with talk, a small nod bob, brightness, drawn marks beside his head (sweat drop, `?`, `!`, sparkles, tick), position and size inside the card, and a drawn teal hand (no face, not the cast) for writing and dealing. Bolt uses moods `calm`, `think`, `stern` only (no `happy`, so no arm pose).

**Band and sizes.** Text band y 50 to 230 (card text, up to two lines at 88 px). Usable band y 240 to 1380, full width (1080 x 1140 px). Captions sit below 1400. Hero target: 60 to 85% of the usable band. Smallest text 56 px. Card text is max 4 words, Roman Hinglish.

**Scoring key.** Seven criteria, 0 to 2 each, in this order: [Says it, Fills frame, Reads on phone, Differs from neighbours, Moves with cause, Topic-only, Buildable]. "Differs" is judged against the line before and after in the final plan. Shown as [a,b,c,d,e,f,g] = total.

---

## Step A. One idea
**The one thing the viewer must understand:** ask AI for questions, not answers; write your own answer first, let AI check it, and every mistake is your next page.

**Three whole-video concepts:**
1. **THE SHEET (picked).** One ruled answer sheet changes hands through the video: grey AI answer, then flipped to questions, then your blue ink, then a red check, then a circled mistake, then a stack of checked sheets. Colour carries the message without sound.
2. **The phone chat.** A phone with the AI chat as the persistent object. Loses: after line 3 the phone has no job, and the student's own writing (lines 4 to 6) happens off the phone, so the thread breaks. Frame 0 with a blank phone is also the v1 failure.
3. **Bolt the examiner.** Bolt holds the question cards and the red pen through the video. Loses: the message is "you write first", and a robot-led story puts the AI at the centre in most lines, which says the opposite.

**Pick: 1, THE SHEET.** It is the only object that is on screen in every line, and each change to it is caused by a visible action (a flip, a pen, a red circle, a drop).

**Persistent object:** THE SHEET (880x1100 at hero size, blue rules, red margin line).

---

## Step B. Line by line

### i0 "Padhne baithe, aur AI se seedha jawab maang liya?" (landing word: jawab)
- **A. Macro (picked).** THE SHEET at full size with nine grey AI lines; Bolt's head peeks from behind the top-right edge; Mitra doubtful at bottom-left, sweat drop and `?` on "seedha". [2,2,2,2,2,2,1] = **13**
- **B. Wide.** A room; Bolt pushes a long paper roll across the desk to Mitra's elbow. [2,1,2,2,2,2,1] = 12. The roll is thin, its text cannot be read on a phone, and the room is the hero.
- **C. Big words.** "Seedha jawab" in big type, a small Bolt. [1,1,2,2,1,1,2] = 10. The words do the work, not the picture.

Dropped: B (hero too small), C (no picture).

### i1 "Jawab padhkar lagta hai ki sab samajh aa gaya." (landing word: samajh)
- **A. Diagram (picked).** THE SHEET with a light reading bar sweeping down its grey lines; a green tick pops above the top edge; Mitra nods; thought bubble with the same tick. [2,2,2,2,2,2,2] = **14**
- **B. Macro of Mitra's head**, nodding, tick above. [2,2,2,0,2,2,1] = 11. Same type as i0, so it fails "differs".
- **C. Split.** A neat sheet with a tick next to a pale sheet with no blue ink. [1,1,2,2,1,2,2] = 11. It shows the lesson of i6 too early.

Dropped: B (same type as i0), C (spoils i6).

### i2 "Ab ulta karke dekhiye: AI se sirf sawaal maangiye." (landing word: sawaal)
- **A. Transform (picked).** THE SHEET flips (squash to a line and back, light sheen, swaps to the question side at the midpoint) and lands with a big `?` over five faint question lines. [2,2,2,2,2,2,1] = **13**
- **B. Split.** Left: grey sheet with a red X ("jawab"); right: sheet with a `?` ("sawaal"). [2,1,2,2,1,2,2] = 12. The X has no cause, and two halves cut the one object in two.
- **C. Big `?` with Bolt thinking.** [1,2,2,2,1,1,2] = 11. A question mark alone is generic (rule 1) and says "question", not "flip".

Dropped: B (cut object, X has no cause), C (generic symbol).

### i3 "Likhiye: is chapter par paanch sawaal poochho." (landing word: paanch)
- **A. Plan view (picked).** Overhead wood desk; THE SHEET lies flat with five numbered question lines; five `?` cards are dealt onto it one by one by a drawn teal hand. Mitra is a docked inset at bottom-left. [2,2,2,2,2,2,1] = **13**
- **B. Big word "paanch"** with five question cards fanned behind it. [2,2,2,2,1,1,2] = 12. One move only, and it is a big-word again (i6).
- **C. Wide.** Bolt at a chalk board writes the whole prompt. [2,1,1,2,1,2,1] = 10. The prompt is too long to read on a phone.

Dropped: B (word-led, and a second big-word), C (too much small text).
The digit "5" is not drawn: the card uses the script's word "paanch".

### i4 "Pehle aap jawab likhiye, phir AI se check karwaiye." (landing word: likhiye)
- **A. Split (picked).** Two panels, same sheet at two stages. LEFT: teal hand writes three blue lines ("pehle aap"). RIGHT: the same lines with two red ticks ("phir AI"). [2,2,2,2,2,2,1] = **13**
- **B. Macro.** One sheet close-up, the pen writes three lines, Bolt's red ticks land. [2,2,2,2,2,2,1] = 13.
- **C. Big words "Pehle / Phir"** with two stamps. [1,1,2,2,1,2,2] = 11.

**Tie between A and B (both 13). Picked A for layout variety:** the full-size sheet already fills i0 and i6. A is the order cue (left first, right second) in one picture. This is the one tie-break on taste; the owner may prefer B.

Dropped: B (a third full-size sheet in the video, after i0 and before i6), C (no picture of the order).

### i5 "Jahan galti nikle, wahi aapka agla page hai." (landing word: galti)
- **A. Diagram (picked).** THE SHEET (700x980, left-centre) with three blue lines; line 2 is circled in red; a red arrow flies from the circle to a fresh second sheet (300x420) at the right. Mitra dims on "galti" and brightens when the arrow lands. [2,2,2,2,2,2,1] = **13**
- **B. Transform.** The checked sheet turns over like a page to show a fresh one. [2,2,2,2,2,2,1] = 13.
- **C. Big word "GALTI"** in red with a circle. [1,1,2,2,1,1,2] = 10.

**Tie between A and B (both 13). Picked A:** B repeats the flip of i2 (the same mechanism twice in six lines).

### i6 "Aksar khud jawab nikalne se cheez zyada yaad rehti hai." (landing word: yaad)
- **A. Big word (picked).** THE SHEET at full size fills with nine lines of blue ink; the grey AI lines fade out as the blue lines write over them. Big card text at the top. Mitra lit at bottom-right with sparkles. [2,2,2,2,2,2,2] = **14**
- **B. Wide room** with a glowing notebook. [1,1,2,2,1,1,1] = 9. Generic glow, not this topic's picture.
- **C. Split, grey AI sheet vs blue own sheet.** [2,1,2,2,1,2,2] = 12. Good, but it is a split again (i4) and repeats the grey-vs-blue contrast of i0 and i4 as a second lesson.

Dropped: B (generic), C (split repeat).
The card keeps "aksar" so the claim is worded as an opinion (PRINCIPLES 6).

### i7 "Roz 1 minute. Kal se behtar." (landing word: Kal) (shared EndCard)
- **A. Diagram (picked).** A stack of checked sheets under the sunrise backdrop. One more sheet drops onto the top on "Kal", with a green tick, and the sunrise brightens. The shared EndCard sits in the text band. [2,2,2,2,2,2,1] = **13**
- **B. One checked sheet** standing in front of the sunrise. [2,1,2,2,1,2,2] = 12. One sheet says "this one time"; the stack says "every day", which is what "roz" means.
- **C. Dawn window** in a room, the sheet on the desk. [2,1,2,2,1,2,1] = 11.

Dropped: B (says "once", not "daily"), C (weaker and more build).

---

## Step C. Frame 0 (rule 16: cover states the premise)
Hero card 960x1140 at x 60, y 240 on a warm cream tint, **fully drawn at t=0 with no build-in**:
- THE SHEET (880x1100 at x 100, y 260, tilted -2 degrees): nine grey AI lines, the last one running off the bottom edge; red margin line.
- Bolt's head peeks from the top-right corner behind the sheet (calm, antenna lit, eyes open).
- Mitra at bottom-left inside the card (about 360 px), mouth closed, sweat drop and `?` bubble beside his head.
- Card text **"AI se seedha jawab?"** at 88 px in the text band (one line).
- Small English topic chip top-left (allowed).
- Nothing scales up from zero. The first 0.35 s of voice is silent, so this frame carries the cover alone.

Reads without sound: a sheet full of grey text, a figure doubting it, a robot behind, and a question. That is the premise.

## Step D. Character
**Narrator:** Mitra (`cast.tsx`, the usual look). Instant start on frame 0 (no pop-in). No `flip`, no `wave`, no slide. Mood arc: doubtful (i0), pleased and sure (i1), aha (i2), focused (i3), ready (i4), careful, dimmed (i5), relieved, lit (i6), glad (i7). He stands in every line; acting is by light, drawn marks and a small nod bob, not by arm moves.

**Bolt:** the AI. Appears in i0 (peek, calm), i2 (corner, think), i4 (red pen, stern). Out of i1, i3, i5, i6, i7 so the student is the one acting in the second half.

## Step E. Critique pass
**Round 1.** Checked the five questions on the first draft.
1. Sound off, can you guess the point? Yes: grey = AI, flip = question, blue = yours, red = check, circle = mistake, stack = daily. Kept.
2. Same layout twice in a row? Draft had none. Kept.
3. Text over 4 words or small? First draft had "Is chapter par paanch sawaal" (5 words) on one card. **Changed:** split into "Paanch sawaal" (88 px) and "Is chapter par" (64 px).
4. Borrowed from another topic? The i7 stack is near video 26's stacked-tiles-on-sunrise idea. **Changed:** the stack is made of this video's sheets, with no tiles and no steps. The sunrise is only the backdrop.
5. Too much for a 25 to 30 s Short? Heaviest lines are i3, i4, i5. Kept, with a fallback (see Open questions).

Also changed in round 1: sheet enlarged from 760x980 (about 49% of the usable band) to 880x1100 (about 79%); i4 changed from macro to split (variety); i5 from transform to diagram (repeat of i2); i7 from one sheet to a stack (daily).

**Round 2.** Ran the same five checks on the changed plan. Sound-off test still passes. No layout repeats (types: macro, diagram, transform, plan, split, diagram, big-word, diagram; no two neighbours alike). Every card text is 4 words or fewer, Roman Hinglish, no digits. The i7 stack is not tiles. Nothing new failed. Stopped here.

**Lowest picks:** none under 10. Lowest is 13, highest 14.

---

## Deviations from the script's visual notes (one line each, for the handoff)
- i0: script says a phone with a long answer. Plan uses THE SHEET, the one object that runs all eight lines.
- i1: script says the student nods at the phone. Plan uses the sheet with a tick, for the same reason.
- i3: script says a three-line prompt on a board and Bolt holding five cards. Plan uses a plan view of the sheet with five dealt cards: Bolt would crowd the hero, and a prompt is too small to read on a phone.
- i4: script says the student writes and Bolt waits with a red pen. Plan uses a split (write, then check): the order needs two visible states.
- i6: script says the student smiles with a tick on a self-test sheet. Plan shows the sheet turning from grey AI lines to blue own ink: that change is the "own words" picture.
- i7: script says "End card". Plan uses a new kind `qz_stack_end` that mounts the shared EndCard on top. The script's `show.kind` changes from `endcard` to `qz_stack_end`; words and mood do not change.
- i2 and i5: follow the script's notes.

## New card kinds (register in `studio/src/visual_registry.json` with tags `quiz-self-test` and `ai`)
1. `qz_answer_sheet` (i0)
2. `qz_read_tick` (i1)
3. `qz_flip_question` (i2)
4. `qz_five_deal` (i3)
5. `qz_pen_split` (i4)
6. `qz_wrong_next` (i5)
7. `qz_own_ink` (i6)
8. `qz_stack_end` (i7; includes the shared EndCard)

Keep the seven v1 `quiz_*` kinds registered so the old render still reproduces (as in video 21). None of the new names contains "empty" or "blank" (audit `cover` check reads line 0's kind). No generic kind is used. Not recycled: no card from another topic.

**Editor note:** the card on i0 must be drawn complete at t=0; no build-in on frame 0.

---

## Open questions
1. **Camera flags.** Per-line `camera` values (push, punch, drift) are fully drawn-in-card moves if `features.camera` stays off. The day's plan decides flags (`editor-playbook.md` 1.1). The plan works either way: the editor draws a 3 to 5% push inside each card when the flag is off.
2. **Heavy lines and a fallback.** i3, i4 and i5 are the heaviest builds. If the editor runs short, i3 can fall back to the big-word "paanch" with five cards fanned (score 12, the runner-up). Owner or editor decides; no fallback is written in the plan.
3. **Optional head tilt for Mitra** (a new `Person` prop, no arm) on i1, i3 and i6. Not in the plan; the nod bob is used instead. Owner decides whether the small build is worth it.
4. **Ties on i4 and i5** were broken for layout variety and not repetition (see Step B). Owner may prefer the other pick.
5. **Voice lead-in (0.35 s).** Not a visual issue, but frame 0 is picture-only for that first 0.35 s. The voice step decides; no word changes.
