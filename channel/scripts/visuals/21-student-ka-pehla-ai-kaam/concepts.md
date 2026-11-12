# Visual concepts: 21-student-ka-pehla-ai-kaam (REBUILD, v2 look)

Read first: `scripts/week05/21-student-ka-pehla-ai-kaam.json` (the audited words, used as the text of record), `scripts/drafts/21-student-ka-pehla-ai-kaam/winner.json` and `verdict.md`, PRINCIPLES 1/2/3/16/17, `studio/KIT.md`, `agents/editor-playbook.md` 1, 3 and 5, `studio/src/visual_registry.json`, `studio/src/cast.tsx`, `studio/src/robot.tsx`, `studio/src/visuals.tsx` (Card, Show), `studio/src/Short.tsx` (layout, castFront), `studio/src/visuals_firsttask.tsx` (the v1 cards), `creative/visual-upgrade-2026-11-02.md`, `audit/21-student-ka-pehla-ai-kaam/audit.md` (v1: frame 0 fill 46%), the timing in `studio/public/21-student-ka-pehla-ai-kaam/timeline.json`, and the worked plans of 20, 23 and 26.

**Words.** `winner.json` is draft 5 before the verdict fixes. The week05 script has the fixes (line 4 "pehla draft", line 6 "aksar bharosa"). This plan uses the week05 words. No word is changed here. Key words are the `beat_word` values.

**Voice and timing.** Voice stays Gemini Knox (cached). No `build_voice` re-run. Card times below come from the cached timeline (duration 28.415 s). Each card runs from the previous line's `next` to its own `next`.

**Numbering.** i0 to i7, 0-based, same as the script lines.

## Frame budget (1080 x 1920)

- Topic chip: about y 110 to 170.
- Text lane (card text): y 200 to 330. Every line's big card text sits here, in a yellow sticker with an ink outline, 92 px (96 px max). This keeps the bottom free for the narrator.
- Hero band: y 360 to 1330 (about 1000 x 970). Lines 1 and 3 let the picture run to y 280 or 150 under the lane.
- Usable band for fill: 1080 x 1230 (y 150 to 1380) = about 1.33 M px. 60% = 0.80 M px, 85% = 1.13 M px.
- Narrator keep-out (castFront on, all 8 lines): x 60 to 340, y 820 to 1340. Narrator stands at x 230, 500 px tall (head top about y 830). No key content in that zone.
- Captions start at y 1400.
- Text floor: 92 to 96 px lane text, 72 px labels, 52 px minimum inside a bubble. Max 4 words on every text item.

## Step A. One idea

**The one thing the viewer must understand (sound off):** a small message arrives, and three clear steps (say yes or no, check the AI draft, give a time and send) build trust.

**Three whole-video concepts**

1. **The Dost chat thread (pick).** One teal-header chat grows by one bubble per line. A real small exchange: question, answer, check, send, trust, note. Every key word of the script (sandesh, poocha, jawab, bharosa) is a chat word, so the picture and the words match. Cause and effect are built in: each new bubble is a reply to the last one.
2. **One notebook page.** A single sheet gets written on: the question, Haan and Nahi, the draft ticks, the time, the note. Loses: "sandesh" and "bharosa" have no picture on a page, and the trust moment is weak.
3. **Bolt as the persistent guide.** Bolt carries each step. Loses: Bolt is in only 2 or 3 lines, and the kit cast can't flip or raise an arm, so the story would be about the robot and not the student's reply.

**Pick: 1.** Concept 2 loses on "says it" for the two words that matter most (sandesh, bharosa). Concept 3 loses because the AI helper is one step of three, not the whole story.

**Persistent object: the Dost chat thread.** One teal header ("Dost", avatar drawn with kit `Eyes`), grey bubbles on the left, mint bubbles on the right, a typing-dots bubble. It is:
- full screen in i0 and i1,
- two bubble-shaped panels in i2 (the answers take the thread's shape),
- off screen in i3 (the AI draft page is the picture; this is the one line without the thread),
- a docked tile in i4, i5 and i6 (bubbles drawn as bars, no text, so nothing tiny is read),
- the tile inside the timer ring in i7.

## Step B. Line by line

Score key (0 to 2 each): **S** Says it / **F** Fills the frame / **R** Reads on a phone / **N** Different from neighbours / **M** Moves with a cause / **T** Topic-only / **B** Buildable. Shown as `[S,F,R,N,M,T,B]=total`. Pick is the top score; no line has a pick under 10.

Card windows and times are seconds from the card's start. Key-word times are estimates from word position (see the note at the end).

---

### i0 "Pehla kaam aksar ek chhote sandesh se shuru hota hai." Key word: **sandesh**. Card 0.00 to 3.65 s (speech 0.35 s on).

Sound off, the viewer must see: a small message arriving on a phone.

- **A (pick) Macro: the chat screen at full size.** The screen (840 x 970, x 120 to 960, y 360 to 1330) fills about 61% of the band. A banner ("Naya sandesh aaya") is already on screen at frame 0, a grey bubble shows typing dots, a yellow glow sits behind the screen. Lane sticker: "Pehla kaam, chhota sandesh". `[2,2,2,2,2,2,1]=13`
- B. Wide: a small phone on a desk in a room (the v1 look). The phone is about a quarter of the band and the text is small. `[2,0,1,2,1,1,2]=9`
- C. Big word "SANDESH" with a glowing bubble. The word reads, but there is no chat object for the rest of the video to carry. `[1,1,2,2,1,2,2]=11`

Dropped: B (too small; the v1 look that the upgrade plan is replacing), C (no thread object to carry the video). Runner-up: C.

Timeline: 0.00 frame 0 (all drawn at full size, no scale from zero). 0.00 to 2.04 typing dots cycle every 0.5 s, glow pulses (1.2 s), camera push starts at 0.6 s. 2.04 ("sandesh"): banner squash, ImpactRing, two Sparkles. 2.04 to 3.65: banner settles, dots and glow keep moving.

---

### i1 "Maan lijiye kisi ne poocha: kya aap mere notes saaf kar denge?" Key word: **poocha**. Card 3.65 to 7.87 s.

Sound off: somebody asked a small favour.

- **A (pick) Plan view: overhead desk.** The phone lies face up at top centre (640 x 1000, x 220 to 860, y 330 to 1330) with the Dost thread. A messy notes pile sits bottom right with a highlighter. The desk is the whole band. The phone and the pile fill about 58 to 60%. Lane: "Dost ne poocha". Bubbles inside the phone: "Kya aap mere notes" and "saaf kar denge?". `[2,2,2,2,2,2,1]=13`
- B. Wide: a room with the phone and the notes pile seen from the side. Same story, but the phone is about 45% of the band. `[2,1,2,2,2,2,2]=13`. Ties with A. Loses on fill, which is the owner's main goal, so A wins.
- C. Transform: the banner from i0 opens into the question bubble. Neat link to i0, but the notes (the topic) are not shown. `[1,1,2,2,2,2,1]=11`

Dropped: C (no notes, weak "says it"). Runner-up: B (tie, smaller).

Timeline: 0.00 phone with header, avatar and one grey bubble with typing dots; notes pile still. 0.00 to 1.38 dots cycle, avatar blinks. 1.38 ("poocha"): dots turn into bubble 1 (pop, squash); avatar eyes change to squint (kit `Eyes`, asking face). 1.90: bubble 2 pops. 2.30: question mark pops over bubble 2. 2.50: top page of the notes pile nudges (4 degrees) and a yellow ring pulses around it until 3.4. 3.00: highlighter swipes across the top page. 3.4 to 4.2: ring pulse and blinks keep motion.

---

### i2 "Pehla: saaf bataiye ki aap kya karenge aur kya nahi." Key word: **saaf**. Card 7.87 to 11.35 s.

Sound off: say clearly what you will do and what you will not.

- **A (pick) Split: Haan and Nahi as two chat-bubble panels.** Left panel mint with a big green tick, label "notes saaf". Right panel pale red with a big red cross, label "poori kitaab". Lane: "Kya karoge, kya nahi". Both panels together fill about 70%. `[2,2,2,2,2,2,2]=14`
- B. Macro of the chat composer: typing "Haan" with a blinking caret. Clear, but it is macro again next to i3 (also macro), so N is 0. `[1,2,2,0,2,2,2]=11`
- C. Balance scale: "kya karenge" on one pan, "kya nahi" on the other. Abstract. The chat and the topic are not shown. `[1,1,2,2,2,1,1]=10`

Dropped: B (same composition as i3), C (abstract, no topic object).

Timeline: 0.00 both panels up, tick and cross as empty rings, caret blinks at the lower right of the left panel. 0.49 ("saaf"): tick draws on (0.3 s) with overshoot, ImpactRing, label "notes saaf" rises 20 px. 0.5 to 2.9: caret blinks every 0.5 s, mint panel glow pulses. 2.90 ("kya nahi"): cross pops with squash, red ring pulses, label "poori kitaab" pops. 2.9 to 3.48: both rings pulse in turn.

---

### i3 "Doosra: AI se pehla draft banwaiye, phir khud jaanchiye." Key word: **jaanchiye**. Card 11.35 to 15.51 s.

Sound off: an AI makes a first draft, and you check it.

- **A (pick) Macro: the draft page with Bolt and a pencil.** The draft page is the picture (760 x 1050, x 200 to 960, y 280 to 1330). Header "Pehla draft" and four grey text lines. Bolt (kit `Robot`, in the card) thinks, then calms, then is happy at the end. A pencil in a teal hand ticks lines 1 to 3, then circles line 4 in red on "jaanchiye". Lane (overlapping the top edge of the page on purpose): "Pehle AI, phir jaanch". Fill about 60%. `[2,2,2,2,2,2,1]=13`
- B. Transform: Bolt's screen opens and a clean draft slides out onto the desk, then the pencil checks it. Good story, but the page is about 45% of the band. `[2,1,2,2,2,2,1]=12`
- C. Flow diagram: Bolt, arrow, draft, arrow, hand, tick. Small boxes, so the text is small. It is a diagram next to i4 (also diagram), so N is 0. `[2,1,1,0,2,1,2]=9`

Dropped: C (small, same type as i4), B (runner-up, page too small). The AI keyword in the caption is covered by the card's `ai` tag and by the lab scene.

Timeline: 0.00 page with lines, Bolt in "think" (thought dots), pencil at the page edge. 0.00 to 1.2 thought dots pulse and the pencil moves. 0.60 ("AI"): Bolt goes "calm". 1.20, 1.80, 2.40: ticks on lines 1, 2, 3, with the pencil moving between them. 3.61 ("jaanchiye"): red circle draws around line 4, ImpactRing. 3.80: Bolt "happy" (arm up, kit mood), two Sparkles. Ends 4.16 s.

---

### i4 "Teesra: samay bataiye aur seedhe bhej dijiye." Key word: **bhej**. Card 15.51 to 18.71 s.

Sound off: pick a time, then send.

- **A (pick) Diagram with one moving part: clock and send arrow.** A big clock face (980 px, centre 540, 830, no digits) with a sweeping hand. A gold flash when the time is set. On "bhej" a teal arrow flies from the clock into a docked Dost tile at top right (x 700 to 1020, y 420 to 830). Lane: "Samay batao, seedha bhejo". Clock and tile together fill about 62%. `[2,2,2,2,2,2,1]=13`
- B. Macro: a big phone with a finger tapping send. Fills, but it is macro next to i3 (also macro), so N is 0. `[2,2,2,0,2,2,1]=11`
- C. Big word "SAMAY" with an arrow. Readable, but no clock and no send action are shown. `[1,1,2,2,1,1,2]=10`

Dropped: B (macro next to i3), C (no clock or send action, weak "says it").

Timeline: 0.00 to 1.00 minute hand sweeps about 90 degrees, second hand ticks every 0.5 s. 1.00 to 1.40 gold ring flashes at the top (time set). 1.40 to 2.25 hands keep moving. 2.25 ("bhej"): arrow launches from the clock centre on a curved arc into the docked tile, lands at 2.85. 2.95: the tile's mint bubble gets two ticks (pop). Hold with second hand to 3.20.

---

### i5 "Chhota, saaf jawab aksar saamne wale ko bharosa deta hai." Key word: **bharosa**. Card 18.71 to 22.36 s.

Sound off: a clear reply makes the other person trust you.

- **A (pick) Big word: a poster block with a thumbs-up.** Yellow block 960 x 1000 (x 60 to 1020, y 330 to 1330), ink outline. Inside, top left: a grey bubble from the other person, "Haan, theek hai". Centre right: a huge white thumbs-up (about 520 px). Lane above the block: "Saaf jawab, bharosa". Block fills about 72%. `[2,2,2,2,2,2,2]=14`
- B. Macro: the chat thread at full size with the reply and a thumbs reaction. Clear, but it repeats the full screen of i0 across the video. `[2,2,2,2,2,2,1]=13`
- C. Transform: the reply bubble turns into a thumbs circle. Good, but transform is next to i6 (also transform), so N is 0. `[2,2,2,0,2,2,1]=11`

Dropped: C (same type as i6), B (repeats i0's full screen; the variety goal wins over the 13 score).

Timeline: 0.00 block and bubble in place, thumb is an empty ring. 0.00 to 0.50 block breathes (1.5% scale, 1.6 s period). 0.50 ("saaf jawab"): bubble pops (squash). 0.50 to 2.48: empty thumb ring pulses, block breathes. 2.48 ("bharosa"): thumb pops with overshoot, ImpactRing, three Sparkles, camera punch 6% (back to 100% by 2.9 s). 2.9 to 3.65: thumb wiggles plus or minus 4 degrees (sine).

---

### i6 "Tip: ek aisa jawab aaj hi likhkar rakh lijiye." Key word: **jawab**. Card 22.36 to 25.45 s.

Sound off: write your first reply down today.

- **A (pick) Transform: the reply bubble becomes a note.** The mint bubble "Haan, notes saaf" lifts off the docked thread and morphs into a yellow notebook note (860 x 980, x 110 to 970, y 350 to 1330), titled "Mera pehla jawab". A pen draws three ruled lines; a tick lands in the corner. Lane: "Aaj hi likhkar rakho". Note fills about 63%. `[2,2,2,2,2,2,1]=13`
- B. Macro: a pen writes the line on a notebook page in handwriting. Clear idea, but handwriting at phone size is hard to read. `[2,2,1,2,2,2,1]=12`
- C. Wide: a student's desk with phone, notebook and pen. Small, and no clear action. `[1,1,2,2,1,2,2]=11`

Dropped: B (handwriting reads poorly on a phone), C (too small, no clear action). Runner-up: B.

Timeline: 0.00 to 1.07 the mint bubble floats above the docked tile (bob, 1.2 s period). 1.07 ("jawab"): bubble lifts 40 px, morph starts (0.6 s): its corners become the note's corners, colour changes mint to yellow. 1.67: title "Mera pehla jawab" appears word by word. 1.80 to 2.40: pen draws three ruled lines. 2.50: tick pops. 2.50 to 3.09: pen dot blinks, note bobs.

---

### i7 "Roz 1 minute. Kal se behtar." Key word: **behtar**. Card 25.45 to 28.42 s (speech ends at 2.07 s; 0.9 s tail).

Sound off: one minute a day, and tomorrow is better.

- **A (pick) Diagram: a one-minute timer ring around the thread.** A gold ring (980 px, band 120 px, centre 540, 830) draws one full turn in 1.1 s around the Dost tile (600 x 800), which shows all its bubbles as bars. On "behtar" the tile rises and a gold up-arrow pops; the lane changes to "Kal se behtar". Ring and tile fill about 60%. If short, widen the band to 130 px. `[2,2,2,2,2,2,1]=13`
- B. Big words only: "Roz 1 minute" and "Kal se behtar" in 120 px with a small tile. Clear words, but the picture is about 40%. `[2,1,2,2,1,1,2]=11`
- C. The shared end card (AlphaMind Minutes, Subscribe) on the sunrise scene. It is the current format, but it does not say "one minute", it holds still for 2 s, it is shared (not this topic), and the kit makes the narrator wave on this card, which breaks the arm limit. `[0,1,1,2,0,0,2]=6`

Dropped: C (static brand card, shared, arm wave), B (too small). Runner-up: B.

Timeline: 0.00 empty ring track, tile in ring, lane "Roz 1 minute". 0.00 to 1.10 gold arc draws one full turn. 1.10: tick pops at the top of the ring. 1.10 to 1.90: tile bobs (sine). 1.90 ("behtar"): tile rises 40 px (spring), gold up-arrow pops above its top-right corner, lane cross-fades to "Kal se behtar" (0.2 s). 2.0 to 2.97 (tail included): arrow bobs (1 s period), ring glow pulses, one bubble tick pops at 2.4.

---

## Step C. Frame 0

Full-height Dost chat screen (840 x 970, x 120 to 960, y 360 to 1330) on a yellow glow. Teal header with the "Dost" avatar. A banner "Naya sandesh aaya" is already dropped at the top of the screen. A grey bubble shows typing dots. The yellow sticker "Pehla kaam, chhota sandesh" (96 px, tilted -3 degrees) crosses the top text lane. Narrator stands bottom left, in front of the card, mouth ready. Nothing starts at scale 0 (`frame0` instant start). Hero fill about 61%. The premise is clear with the sound off: a message has arrived, and this is the first small task.

## Step D. Character

- **Narrator (cast, Mitra):** stands at bottom left in front of the card on all 8 lines (`castFront: true`). Talks on the speech. Blinks and breathes. The kit cannot flip, raise an arm or slide in, so the narrator never raises an arm and never walks. He does not wave on any line (the shared end card is not used). Optional, needs a small build: a head tilt (no arm) toward the picture on i1 ("poocha"), i4 ("bhej") and i6 ("jawab"). Not counted in the plan.
- **Dost avatar (inside the thread, kit `Eyes`):** blinks, then squints when the question lands on i1.
- **Bolt (kit `Robot`, inside a card, not a cast member):** i3 think, calm, then happy with the arm up at the end of the check.
- **Hands:** a teal pencil hand on i3, a pen on i6. Drawn, no sleeve detail, no arms that the cast would need.
- **Clock hand:** i4, always moving.
- **Thumb:** i5, pops and wiggles.

Every line has at least one character or object doing something. No line has the narrator as the only moving thing for more than 0.6 s: the cards carry the motion.

## Step E. Critique pass (round 1 of 2)

1. **Sound off: can someone guess the point?** Yes. Message arrives, then yes or no, then check the AI draft, then send with a time, then trust, then note it, then one minute a day. Each picture has one clear action.
2. **Same layout twice in a row?** No. Order: macro, plan, split, macro, diagram, big-word, transform, diagram. No neighbours match.
3. **Any text longer than 4 words, or small?** No. Every text item is 4 words or fewer. Lane text is 92 to 96 px. Labels 72 px. Bubble text 52 to 60 px.
4. **Borrowed from another topic?** No. The v1 cards (`phone_ping_chat` and the others) are replaced by new `fai_*` kinds. The chat thread is new, not the `message_sent_tick` card of video 17. The shared end card is removed from i7 so that the brand card does not carry the topic.
5. **Too much for a 28 s Short?** Eight picture lines of 2.9 to 4.2 s each, with 4 to 7 events each. i1 and i3 are the densest. Optional trims if the render is busy: drop the i1 highlighter swipe, and shorten the i3 thought dots.

**Changes made after the critique:**
- First draft used the old 900 x 620 card. Now the picture is a full-width hero band, so the fill goal (60 to 85%) can be met.
- i2 labels cut to one word plus a two-word label, so no text block is more than 4 words.
- i7 uses a topic card, not the shared end card, and has no arm wave.
- Narrator is castFront on every line, so no hero covers him, and the bottom-left stays empty.

## Build notes for the editor (text only, the editor builds)

**One shared build first (used by all 8 lines):**
- `FaiHero`: a 1080 x 1230 container at top 150, with the frame-0 instant start (no scale from zero). Not `Card`. `Card` is 900 x 620 at 87%, too small for these pictures.
- `ChatThread`: full mode (header with avatar, bubbles, typing dots, composer) and docked mode (same bubbles as bars, no text).
- `Lane`: yellow sticker, ink outline, 92 px text, tilt, cross-fade on swap.
- Ring draw-on helper (gold band, arc), tick draw-on with overshoot, pen stroke helper, and a bubble-to-note morph (fallback: cross-fade plus scale if the morph is slow).
- `castFront: true` on all 8 lines in the script JSON.

**Registry (`studio/src/visual_registry.json`):** add 8 kinds with tags `["first-ai-task"]` (`fai_draft_check` also gets `"ai"`):
`fai_chat_banner`, `fai_question_plan`, `fai_haan_nahi_split`, `fai_draft_check`, `fai_send_clock`, `fai_trust_thumbs`, `fai_note_transform`, `fai_minute_ring`. Keep the 7 v1 kinds registered so that old renders still reproduce. Generic kinds used: 0 of 8 lines (limit 25%).

**New file:** `studio/src/visuals_firsttask_v2.tsx`, registered in `studio/src/visuals_topic.tsx`. Keep `visuals_firsttask.tsx` as it is.

**Script JSON (`scripts/week05/21-student-ka-pehla-ai-kaam.json`):** set `show.kind` to the `fai_*` kinds and `show.castFront: true` on all lines. Update each `visual` note to match this plan (at least 15 characters). Clear the v1 `pops` list (re-measure with the pop scan after the build). Do not touch `say`, `cap`, `beat_word`, `hook_type`, `voice` or `music`. `visual_tags` stays `["first-ai-task"]`. `features.frame0` stays on.

**Scenes:** i0 room, i1 room, i2 lab, i3 lab (the AI keyword), i4 room (v1 used studio, which carries creator tags), i5 sunrise, i6 room, i7 sunrise.

**Camera:** per-line `camera` values are the plan's intent. The kit has only a video-wide camera flag today, and "one flag per video" applies. See open question 2.

**Key-word times:** estimated from word position inside each caption (about ±0.3 s). With `features.words` on, check them with `tools/word_times.py`. Then check the gold word on the contact sheet.

**Audit notes:** `visual-plan` (blocker) only applies from #26, but this plan is complete and every line scores 13 or 14 (none under 10). `visual-keyword`: the caption word "AI" in i3 is covered by `fai_draft_check` (tag `ai`) and by the lab scene. `visual-offtopic`: all new kinds carry `first-ai-task`.

## Open questions (the owner decides; the editor builds the default)

1. **i7 without the shared end card.** The plan uses the topic card (score 13). The shared "AlphaMind Minutes / Subscribe" card would score about 6 and bring back the narrator's arm wave. Default: topic card. Owner: keep the topic card / put the end card back for this video only.
2. **Per-line camera.** The plan asks for push (i0, i3, i7), punch (i2, i5) and drift (i6). Today the kit has one camera flag for the whole video, and the day's plan picks it. Options: (a) build a small per-line camera (`show.camera` into `Cam2D`), or (b) use one video-wide push only and set the others to none. Default: (b) until approved.
3. **Narrator actions.** The kit cannot flip, raise an arm or slide in, so the narrator only talks, blinks and breathes. The optional head tilt (no arm, a new `Person` prop) would add nods on i1, i4 and i6. Owner: approve the small build or keep the narrator still.
4. **Words of record.** The plan uses `scripts/week05/21`. `winner.json` still has the pre-fix wording on lines 4 and 6 (masauda, bharosa without "aksar"). The key words are the same either way. Confirm week05 is the text of record.
5. **Not checked (no render, text only):** actual fill percentages (estimated from the layout numbers), sound-off reading on a phone, and the morph speed on i6. These come from the frame review after the build.
