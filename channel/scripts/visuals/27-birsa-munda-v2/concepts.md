# Visual concepts: 27-birsa-munda-v2

Remake of video 19 (Birsa Munda, Janjatiya Gaurav Divas). Heroes lane, question hook. Winner: draft 3 (`channel/scripts/drafts/27-birsa-munda-v2/winner.json`).
Words, `hook_type`, voice and music are not changed. Text only: no voice, render or ffmpeg.

Read before the brainstorm: `agents/visual-director.md`, `PRINCIPLES.md` (1, 2, 16, 17), `studio/KIT.md`, `agents/editor-playbook.md` section 3, `studio/src/visual_registry.json`, `studio/src/visuals_birsa.tsx` (video 19), visual plans 24, 25, 26, `creative/visual-upgrade-2026-11-02.md`, `scripts/drafts/27-birsa-munda-v2/verdict.md`, and the visual checks in `tools/audit.py`.

## Keep out (not reused)
- Video 19 cards, not used here: `calendar_nov15`, `calendar_before`, `timeline_1875`, `cabinet_stamp`, `banner_gaurav`, `tribal_figures`. The 1875 timeline is also out (the birth year is not in this script).
- Not borrowed from other topics: the child look from video 23 (Diwali) and the Arjuna bow in the Gita cast. This video draws its own child and its own bow.
- Every picture below is new for this video: 7 card kinds and 4 shared drawings.

## Verdict fixes (applied)
- Fix 1, cover: frame 0 carries the words "15 November" and "Janjatiya Gaurav Divas" (on the day block and in the text band).
- Fix 2, labels: the three cards read "Pehli baat", "Doosri baat", "Teesri baat".
- Fix 3, lamp to bow: the bow icon stands in line 5 in place of the lamp. The same bow is in line 4 (verdict "line 6" = index 5 here).

## Step A. One idea
One sentence: 15 November is the day we remember tribal freedom fighters, and three simple points tell a child what it is: its name, the 2021 Cabinet decision, and that it is Birsa Munda's birthday.

**Persistent object: THE THREE CARDS.** Three white cards labelled Pehli baat, Doosri baat, Teesri baat. Each card turns into its picture when its point is spoken: the name plate, the Cabinet date with a tick, the bow. From line 1 they sit on the table; in line 6 all three merge into one plate on the 15 day block.

Three whole-video concepts:
1. **The three cards (picked).** They show the script's structure (three points, three cards). Each card changes on its own word, so every line has a cause and an effect. The merge in line 6 pays off the three points.
2. **The day block** (a tear-off calendar with 15 in the middle). Strong for the date. It loses: it is too close to video 19's calendar page, and it carries only one of the three points. The other two would need pins or arrows added on top.
3. **The bow and arrow.** Strong hero. It loses: it says "Birsa" but not "15 November", not the Cabinet date, and not "explain it to a child". It carries one point at most.

A supporting character, the child, reacts to the cards with Eyes. The child is not the persistent object: it cannot carry the points alone.

## Step B. Line by line
Score key (0 to 2 each): **S** says it; **F** fills the frame (main object 60 to 85%); **R** reads on a phone (text 48 px or more, at most 4 words, Roman Hinglish); **D** differs from neighbours; **M** moves with a cause; **T** topic-only (drawn for this video); **B** buildable in one editor pass. Score = S+F+R+D+M+T+B, max 14.
Key words are the winner's `beat_word` for each line.

### Index 0 (key word "samjhayein"; this is frame 0, the cover)
Must see with sound off: a 15 November day, with its name.
- **A (picked): day block, macro.** S2 F2 R2 D2 M2 T2 B2 = **14**. Big tear-off block (about 560x600) with 15, "November" and the ribbon. The child looks up at it. The red ring is drawn complete at t=0.
- B: wall calendar in a room, small. S1 F1 R1 D2 M1 T1 B1 = 8. Dropped: this is video 19's look (a small calendar page).
- C: words only ("15 November", the name) on plain ground. S1 F2 R2 D2 M1 T2 B2 = 12. Dropped: text, no picture.

### Index 1 (key word "kaafi")
Must see: three things, one per card.
- **A (picked): plan view, three cards dealt onto a table.** S2 F2 R2 D2 M2 T1 B2 = **13**. The cards show the structure. T1 because the topic shows only in the labels.
- B: three steps as a staircase (generic `steps` kind). S2 F1 R2 D1 M1 T0 B2 = 9. Dropped: generic kind (25% cap) and not about this topic.
- C: big word "Teen" with three ticks. S1 F2 R2 D2 M1 T1 B2 = 11. Dropped: a word, not a picture.

### Index 2 (key word "Divas")
Must see: the name of the day.
- **A (picked): card 1 becomes the name.** S2 F2 R2 D2 M2 T2 B2 = **14**. Card 1 lifts, flips and lands as a name plate; the small 15 block sits beside it. The cause (card) and the effect (plate) are both visible.
- B: name typed letter by letter across the block. S2 F2 R2 D2 M1 T2 B2 = 13. Dropped: close second, but typing shows no cause from the card and is slow.
- C: banner over a calendar page. S2 F1 R2 D0 M1 T2 B2 = 10. Dropped: this is video 19's line 5 (banner over page).

### Index 3 (key word "tay")
Must see: the Cabinet decided, and the decision leads to the day.
- **A (picked): Cabinet table, arc to the day.** S2 F2 R2 D2 M2 T2 B2 = **14**. Card 2 lands on a round table and flips to a green tick. A dashed arc draws to the 15 block, which pulses once. One moving part (the arc). The child's eyes go from squint to open.
- B: plan view of a Cabinet table with a folder and a stamp. S1 F2 R2 D2 M2 T1 B2 = 12. Dropped: the stamp is video 19's `cabinet_stamp` idea.
- C: calendar row with 10 and 15 circled. S1 F2 R2 D2 M1 T1 B2 = 11. Dropped: a calendar again, and it shows the dates but not the decision.

### Index 4 (key word "sipahi")
Must see: a bow, a hero, the name.
- **A (picked): the bow grows out of card 3.** S2 F2 R2 D2 M2 T2 B2 = **14**. Card 3 flips and the bow grows to about 700 px. The string plucks and the arrow flies to the right edge. The name and "Aazadi ke sipahi" sit in the text band.
- B: split, day block left and bow right, with an arrow across. S2 F1 R2 D2 M2 T2 B2 = 13. Dropped: two halves make each object small (fill 1).
- C: standing bow hero in a field. S2 F1 R2 D2 M1 T1 B1 = 10. Dropped: a full figure is harder to draw, and it is close to video 19's `tribal_figures`.

### Index 5 (key word "yaad")
Must see: remembering, between a parent and a child.
- **A (picked): wide table, parent and child, bow between them.** S2 F1 R2 D2 M2 T2 B2 = **13**. The child nods; the gold halo pulses on the word (cause: the nod; effect: the glow). The bow replaces the lamp (verdict fix 3). Fill is 1 because two figures and a table make a wide shot.
- B: plan view of the table with two head circles and the bow. S2 F1 R1 D1 M2 T2 B2 = 11. Dropped: plan view repeats index 1, and the cards are on the table here too.
- C: macro of the child's face with a bow halo. S2 F2 R2 D2 M1 T1 B2 = 12. Dropped: no parent, weaker topic. Keep as the backup if the wide shot fails the frame review.

### Index 6 (key word "samajh")
Must see: three points become one understanding.
- **A (picked): three cards merge on the day block.** S2 F2 R2 D2 M2 T2 B2 = **14**. The three cards converge and snap into one plate on the 15 block. The child's eyes turn happy.
- B: child's face with a lightbulb. S2 F2 R2 D2 M1 T1 B2 = 12. Dropped: a lightbulb is a cliche and not about this topic.
- C: big words "Samajh aa gaya" with three ticks. S1 F2 R2 D2 M1 T1 B2 = 11. Dropped: text, no picture.

### Index 7 (key word "behtar"): shared EndCard
Not brainstormed. Owner rule (2026-11-02): the last line is the shared EndCard. Sunrise scene behind it, no bespoke layout.
- S1 F2 R2 D2 M1 T1 B2 = 11 (sign-off, shared, not a picture).

## Step C. Frame 0 (the cover, PRINCIPLES 16)
- Stage 960x1140 at x 60, y 240, warm cream room. Fully drawn at t=0; nothing scales up from zero.
- Text band (y 110 to 230): "15 November ka matlab" at 72 px.
- Centre: tear-off desk day block (about 560x600). Saffron header "November" (60 px), giant "15" (about 280 px), red ring already drawn round it, saffron ribbon at the foot with "Janjatiya Gaurav Divas" (48 px).
- Bottom right: the child (round head, Eyes wide open, looking up at the 15) on a low stool, with a face-down stack of three cards at the table edge.
- Bottom left: the narrator as the parent (Person look, about 380 px), head turned toward the block.
- Nothing on frame 0 is empty or blank. The words "15 November" and "Janjatiya Gaurav Divas" are both on screen.

## Step D. Character
- **Narrator (the parent).** Person look. Moves on every line: line 0 head turns toward the block; line 1 nod; line 2 nod on "naam" and "Divas"; line 3 explains, nod on "tay"; line 4 leans toward the bow; line 5 stands and turns toward the child; line 6 two nods, happy; line 7 waves (endcard default). No arm poses (the v2 kit has none).
- **Child (KidFigure, new).** Round head with Eyes, no mouth or nose. Line 0 eyes open, looking up at the 15. Line 3 squint (doubtful) to open (understood). Line 5 two nods, eyes open. Line 6 eyes happy with a sparkle.

## Step E. Critique pass (round 1 of 2)
1. **Sound off, can someone guess the point?** Yes: a 15 November day, the name on a card, a 2021 date with a tick, a bow, the three cards merging.
2. **Same layout twice in a row?** No. Order: macro, plan, transform, diagram, macro, wide, diagram, wide.
3. **Text over 4 words, or small?** No. Longest chips: "15 November ka matlab", "Aadivasi veeron ko yaad", "Teen baat, ek matlab" (4 words each). Smallest text: the 48 px ribbon tag on the cover, kept at the floor.
4. **Borrowed from another topic?** Found and fixed three: the wall calendar became a tear-off desk block (not video 19's page); the cabinet stamp became an arc (not video 19's stamp); the banner became a merge into one plate (not video 19's banner). The child and the bow are new drawings (not video 23's child, not the Gita bow).
5. **Too much for one 25 to 30 s Short?** No. Seven pictures, one persistent object, one camera move per line.

Changes made in round 1: the three fixes in item 4. No line fails now, so no round 2.
Weak spots kept on purpose: index 5 fill is 1 (wide shot, score 13, above the warning line of 10). Index 7 scores 11 because it is the shared endcard.

## What the editor builds
- **7 new card kinds** in a new file `studio/src/visuals_birsa_v2.tsx` (export `BIRSA_V2_CARDS`, spread into `visuals_topic.tsx`): `bv2_premise_day` (0), `bv2_three_deal` (1), `bv2_name_fly` (2), `bv2_cabinet_arrow` (3), `bv2_bow_grow` (4), `bv2_table_wide` (5), `bv2_merge_day` (6).
- **4 shared drawings** (used by the kinds, not kinds themselves): `DayBlock`, `PointCard`, `BowIcon`, `KidFigure`.
- **Endcard:** the shared `endcard` kind, 0 new.
- **Registry:** add the 7 kinds to `studio/src/visual_registry.json` with tags `["birsa-v2", "hero"]`. The v1 `birsa-gaurav` kinds stay as they are.
- **Script:** set `visual_tags` to `["birsa-v2", "hero"]` (the audit blocks without it). Rewrite each line's `visual` note to match this plan. The winner's notes still describe the old plan (lamp, blank cards, wall calendar). Words, `hook_type`, voice and music stay as they are.
- **Layout:** v2 hero stage as in `visuals_uthao_v2.tsx`. Card text is outside any `Ink` group. The narrator is drawn inside the stage, as in video 25. Check the topic chip ("INDIAN HEROES", top of frame) does not cover the text band (y 110 to 230) in the frame review.

## Open questions
1. **Facts not confirmed online (verdict.md).** The 10 November 2021 Cabinet decision and "15 November is Birsa Munda's birthday" rest on secondary sources only. Lines 3 and 4 show them on screen. A person must check the PM India Cabinet page before any public post. This does not block the build.
2. **Feature flags.** None suggested. `features.frame0` is already on in the winner.
3. **Index 5 wide shot.** If the frame review says the two figures look too small, use the backup concept (macro of the child's face with a bow halo, score 12).

## Handoff (5 lines for the editor)
- One idea: 15 November is the day we remember tribal freedom fighters; three points (name, 2021 Cabinet decision, Birsa Munda's birthday) explain it.
- Persistent object: the three labelled cards, which turn into their picture and merge in line 6.
- Lines scored under 10: none (scores 11 to 14; index 5 is 13 with fill 1).
- New to draw: 7 card kinds (`bv2_*`) plus 4 shared drawings (DayBlock, PointCard, BowIcon, KidFigure). Endcard shared.
- Open questions: the 10 Nov 2021 date and the birthday claim need a person's check before public post (Open question 1).
