# Visual concepts: 34-chhath-arghya

Winner: draft 1 "everyday scene" (verdict.md). Words are not changed here. Card text is Roman Hinglish. Notes are in English.

Score key (0 to 2 each, max 14):
- S = Says it (the picture alone shows the line's point)
- F = Fills the frame (main object 60 to 85% of the usable frame)
- R = Reads on a phone (text at most 4 words, large, Roman Hinglish)
- D = Different from its neighbours (composition type differs from the line before and after, as picked)
- M = Moves with a cause (cause then effect; nothing frozen over about 0.6 s)
- T = Topic-only (drawn for this video, not a recycled card)
- B = Buildable (kit can draw it in one editor pass; new items listed in the plan)

Date rule used throughout: 13, 15 and 16 Nov are calendar-site dates, not confirmed. They are drawn only as date pills inside the DayCard component, which reads them from one constant (CH_DATES). The composition does not change if the dates change. No date is decided here.

---

## Step A. One idea

**The one thing the viewer must understand:** Chhath has two arghya on four days. Day 3 is the setting sun (shaam) and day 4 is the rising sun (subah). The fast ends after the rising-sun arghya.

Three whole-video concepts:
1. **The sun disc on the river line (PICK).** One gold disc on one river horizon. It is the same disc in every line: it sets (day 3), it clears the water at dawn (day 4). The question "kis suraj ko?" is answered by watching one sun go down and come up. Cause and effect are visible. Dates sit as small day cards beside it, so they can change.
2. **The bamboo soop (offering tray) carried through the four days.** The tray moves from home, to the ghat, to the river, back home. Strong ritual object, but it does not show which sun gets the arghya. The sun would only be background. Dropped.
3. **A four-day strip as the spine, with a marker sliding along it.** Clear order, easy to swap dates. But it leans on dates (still open), on the generic calendar kind (capped at 25% of lines), and most of the picture would be tags, not drawings. Fails "fills the frame". Dropped.

**Persistent object:** THE SUN DISC (one shared `SunDisc` drawing). Supporting pieces: the bamboo soop (`BambooSoop`) and four day cards (`DayCard`). The disc appears in every line.

---

## Shared pieces (build once, reuse in lines)

- `SunDisc` (new, shared): one gold disc with two states, setting (half under the river line) and rising (clearing the line). Positions set by props.
- `BambooSoop` (new, shared): ink bamboo tray with fruit, about 300 px wide.
- `DayCard` (new, shared): small card 150 x 170 px with label (Din 1 to Din 4, or the day name) and icon (river, plate, setting sun, rising sun). Optional `DatePill` under it, text from `CH_DATES` (see date note). Not the generic `calendar` kind.
- `RiverLine` scene (new): water line, ghat steps, far bank. Used in wide and plan views.
- `FamilyFigures` (new, shared): simple round figures (adult, adult and child) with `Eyes`. Not the `KidFigure` of video 27. Used in lines 1, 2, 4, 5, 6.
- `BrassLamp` (new, shared): small brass lamp with a flame. Not the diya cards of video 23 (`dw_*`).
- `PrasadPlate` (new): plate with fruit.
- `EndCard` (shared, existing, unchanged).

---

## Step B. Line by line

### Line 0 (beat word "arghya"): "Chhath mein kis din kis suraj ko arghya diya jaata hai?"
- **A. split (PICK).** Left half: the sun disc half-sunk on the river line at dusk. Right half: the same disc just clearing the water at dawn. Soop at centre-bottom. Text band "Kis suraj ko arghya?". Day cards Din 1 to Din 4 along the bottom edge, no dates. S2 F2 R2 D2 M2 T2 B1 = **13**.
- B. macro: one huge sun disc over the river, soop in front. S1 F2 R2 D2 M1 T2 B2 = 12. Says "sun", not "which sun or which day".
- C. wide: first light on the river, soop, four day cards (the scripter's own frame 0 note). S1 F1 R1 D2 M1 T2 B2 = 10. Day cards too small to read; the disc is not the hero.
- **Pick A.** Dropped B (cannot show "which sun"). Dropped C (small, weak hero).

### Line 1 (beat word "ghaat"): "Kartik mein, Diwali ke chhe din baad, ghaat par."
- **A. plan (PICK).** Overhead view: ghat steps as bands running down to the water. Family walks down the steps with brass pots and the soop. Small SunDisc in the top corner (low morning sun). Chip "Diwali + 6 din". S1 F2 R2 D2 M1 T2 B1 = **11**.
- B. wide, ghat steps in perspective with the family. S2 F1 R1 D2 M1 T2 B1 = 10. Steps run off the frame; the tag is small.
- C. big-word "Diwali + 6 din" over a ghat silhouette. S0 F1 R2 D2 M1 T2 B2 = 10. Text only, no ghat.
- **Pick A.** Only the plan view puts steps, people and the 6-day tag in one frame at about 70%. Dropped B (steps cut off, tag small). Dropped C (no picture of the ghat).

### Line 2 (beat word "nahana"): "Pehla din, Nahay Khay, 13 November: nadi mein nahana."
- **A. macro (PICK).** One drawn figure (plain kurta) waist-deep in a pale river, cupping water. Splash and ripples on "nahana" (cause: the cupping; effect: the splash). Small SunDisc top right (morning). DayCard Din 1 bottom-right with label "Nahay khay" and DatePill from CH_DATES.day1. S2 F2 R2 D2 M2 T2 B1 = **13**.
- B. wide morning river with many small figures. S1 F1 R1 D2 M1 T2 B2 = 10.
- C. transform: a water drop turns into the Din 1 card. S0 F1 R2 D2 M2 T2 B1 = 10. The metaphor does not read.
- **Pick A.** Dropped B (figures too small). Dropped C (metaphor unclear).

### Line 3 (beat word "vrat"): "Doosra din: poora vrat, shaam ko suraj doobne ke baad khulta hai."
- **A. diagram (PICK).** Ink arc across the stage. SunDisc rides the arc from high to the far bank. When the disc touches the river line, a BrassLamp on the step lights (cause), and a PrasadPlate pops in beside it (effect). Chip "Din 2: poora vrat" at the top. Corner DayCard Din 2, no date (the script has no date for day 2). S2 F2 R2 D2 M2 T2 B1 = **13**.
- B. wide dusk ghat: family on the steps, lamp, plate. S1 F1 R1 D2 M1 T2 B2 = 10. The break moment is not shown.
- C. macro: lamp and plate close-up. S1 F2 R1 D0 M1 T2 B2 = 9. Same type as line 2, so not different.
- **Pick A.** Dropped B (the break moment is lost). Dropped C (same type as line 2, too small).
- Health check: no weakness, hunger or body picture. The plate and the lamp are the only food and light shown.

### Line 4 (beat word "doobte"): "Teesri shaam, 15 November: doobte suraj ko arghya."
- **A. wide (PICK).** River at dusk. SunDisc half-sunk under the far water line (the same disc as line 0). Soop on the lowest step at lower-left, angled to the sun. Family small on the steps. DayCard Din 3 bottom-right, label "Shaam ka arghya", DatePill from CH_DATES.day3. S2 F2 R2 D2 M2 T2 B2 = **14**.
- B. macro: soop huge, facing a small sun in the top corner. S2 F2 R1 D2 M1 T2 B2 = 12. Sun too small to carry "doobte".
- C. big-word "Doobte suraj" over a sinking disc. S1 F1 R2 D2 M1 T2 B2 = 11.
- **Pick A.** Dropped B (sun too small). Dropped C (no river, no soop).
- Risk: the setting-sun arghya on day 3 comes only from calendar sites (verdict, "biggest gap"). If the owner drops it, this line changes (see Open questions).

### Line 5 (beat word "ugte"): "Chauthi subah, 16 November: ugte suraj ko Usha arghya."
- **A. transform (PICK).** The same SunDisc rises out of the river line into the sky. In the shallows the family lifts the soop overhead on the beat. Cause: the lift. Effect: the disc clears the water (ImpactRing). Corner DayCard Din 4 with label "Usha arghya" and DatePill from CH_DATES.day4. S2 F2 R2 D2 M2 T2 B1 = **13**.
- B. macro: family and soop raised, small sun top right. S2 F2 R2 D2 M1 T2 B1 = 12. Sun static, weaker cause and effect.
- C. wide sunrise, families far on the steps. S1 F1 R1 D2 M1 T2 B2 = 10.
- **Pick A.** Dropped B (sun does not move). Dropped C (figures too small).

### Line 6 (beat word "baad"): "Ugte suraj ke arghya ke baad hi vrat tootta hai."
- **A. big-word (PICK).** Two-line text "Usha arghya ke baad" across the upper stage (96 px). Full SunDisc above a calm river behind it. Family seated on the steps, soop set down. Tick chip "Vrat tootta" lands after "baad". S1 F2 R2 D2 M1 T2 B2 = **12**.
- B. transform: a lock opens into a prasad plate. S1 F2 R2 D0 M2 T2 B1 = 10. Same type as line 5 (fails D). Also a lock could read as a health or discipline picture.
- C. split: morning arghya ticked, evening side left plain. S1 F2 R2 D2 M1 T2 B1 = 11. Rejected: the evening side would have to show "does not end the fast", which relies on the day-3 evening claim (calendar-only). Too risky for a picture.
- **Pick A.** Dropped B (same type as line 5). Dropped C (implies a claim not in the sourced facts).
- Verdict fix 1 (optional, editor): if applied, the chip reads "Aakhri vrat tootta" (3 words). Still within the 4-word limit.

### Line 7 (beat word "behtar"): "Roz ek minute. Kal se behtar." (end card)
- **A. wide (PICK).** Last line: all four day cards in a row, now lit (Din 1 to Din 4), a callback to frame 0. Full sun over the river behind. Shared EndCard on top, unchanged. S1 F1 R2 D2 M1 T2 B2 = **11**.
- B. wide sunrise, shared EndCard only (no strip). S1 F1 R2 D2 M1 T1 B2 = 10. Generic: could be any video.
- C. big-word "Kal se behtar" over the sunrise. S1 F1 R1 D0 M1 T1 B1 = 6. Repeats the EndCard tag line and is the same type as line 6.
- **Pick A.** Dropped B (no link to this video). Dropped C (repeats the end card text).

Line 7 note: the end card is shared (owner rule 2026-11-02). No bespoke Subscribe layout. "WISDOM" chip and Subscribe allowed.

---

## Score summary (picks)

| Line | Composition | Pick score |
|---|---|---|
| 0 | split | 13 |
| 1 | plan | 11 |
| 2 | macro | 13 |
| 3 | diagram | 13 |
| 4 | wide | 14 |
| 5 | transform | 13 |
| 6 | big-word | 12 |
| 7 | wide | 11 |

Average 12.5. Lines under 10: none.

Composition order: split, plan, macro, diagram, wide, transform, big-word, wide. No layout repeats on lines next to each other. No "heading above a card" layout is used.

---

## Step C. Frame 0 (rule 16: states the premise, finished, no empty box)

Split at centre of a full stage (960x1140 at x 60, y 240). Left half: the sun disc half-sunk on the river line at dusk. Right half: the same disc clearing the water at dawn. Text band at top (y 110 to 230): "Kis suraj ko arghya?" at 96 px. Bamboo soop at centre-bottom on the ghat step. Four labelled day cards (Din 1, Din 2, Din 3, Din 4) across the bottom, right of the narrator. No date pills in frame 0. Everything is drawn at t=0; nothing scales up from zero.

Why this differs from the scripter's frame 0 note: the scripter had four "empty" day cards. Rule 16 says no empty boxes, so each card carries its label and icon. The two-sun split states the premise (which sun) better than one sun on its own.

---

## Step D. Narrator (default Cast figure unless the editor picks another)

- i0: standing bottom-left (about 300 px); looks up at the split on "kis"; one nod on "arghya"; curious.
- i1: bottom-left inset (about 260 px, head and shoulders); points down the steps on "ghaat"; calm.
- i2: bottom-left inset (about 240 px); warm nod on "nahana"; eyes open. Placed left so the Din 1 card at bottom-right does not clash.
- i3: bottom-left (about 300 px); head tilts toward the disc on "shaam"; small smile on "khulta".
- i4: standing at the left (about 320 px); hands together at the chest on "doobte"; one small bow (squash) on the beat; calm.
- i5: bottom-right (about 320 px); arm raised toward the rising disc on "ugte"; bright; brightness 1.05.
- i6: seated on the steps bottom-left (about 300 px); settles back on "baad"; relieved look (Eyes happy); mouth moves.
- i7: bottom-left inset (about 300 px); smile and one small bounce on "behtar".

No line has the narrator still for the whole line. No pose holds over about 0.6 s.

---

## Step E. Critique pass (round 1, no second round needed)

1. **Sound off, can someone guess the point?** Frame 0 shows two suns and the question. Line 4 shows a setting sun with the soop facing it, line 5 a rising sun with the soop lifted. Yes.
2. **Same layout on two lines in a row?** No (see the order above).
3. **Any text over 4 words or small?** No. Longest: "Kis suraj ko arghya?" (4), "Din 2: poora vrat" (4), "Usha arghya ke baad" (4). Smallest: day labels and date pills at 56 px or more.
4. **Borrowed from another topic?** Checked against `visual_registry.json`. No existing card kind is reused. Not used: `calendar_nov15` (Birsa, also 15 Nov), `dw_*` diya cards (video 23), `uv2_sun_rise` (video 2 of uthao-self), `KidFigure` (video 27). The `sunrise` scene is untagged and shared, so it is allowed.
5. **Too much for one Short?** Line 3 is the busiest (arc, disc, lamp, plate, day card). Fix: the PrasadPlate is optional. If the frame looks crowded, drop it.

Changes made in the critique: frame 0 day cards labelled, not empty (rule 16); lamp drawn as a new BrassLamp, not a diya card; line 6 split dropped (it would need a claim not in the sourced facts); day 3 label uses "Shaam ka arghya" (from the script), not "Sandhya arghya" (a calendar-only name); line 2 narrator moved left so the date card has room.

---

## Date tags (open issue, not decided)

- Date pills appear only at lines 2 (13 Nov), 4 (15 Nov) and 5 (16 Nov). Frame 0 and line 3 carry no date. Day 2 has no date pill because the script names no date for day 2.
- All three dates come from one constant, `CH_DATES` (day1, day3, day4). If the owner or the date check changes them, change the constant only. The composition stays the same.
- The spoken words and captions in the winner also say the dates (lines 2, 4, 5). Changing the dates means changing the script's `say` and `cap` too. That is the scripter's job, not this plan's.
- The calendar note on day 3 (setting-sun arghya) is also unconfirmed. If it changes, line 4 changes; see Open questions.

---

## Open questions (for the editor and owner; nothing here is decided)

1. **Dates 13, 15, 16 Nov:** drawn as one-constant date pills. Owner or date check to confirm. Scripter must change `say` and `cap` if the dates move.
2. **Day 3 setting-sun arghya:** the core picture of line 4 rests on a calendar-only claim. If the owner or the check drops it, line 4 switches to pick B or C, and the day-3 DayCard label changes.
3. **Verdict fix 1 (line 7 "aakhri vrat"):** adopt? It only changes the line 6 chip text from "Vrat tootta" to "Aakhri vrat tootta". No picture change.
4. **End card space:** the four-day strip in line 7 needs room above or behind the shared EndCard. If it does not fit, the editor drops the strip to low opacity behind the card. The EndCard itself stays unchanged.
5. **Narrator figure:** default Cast assumed. If the owner wants a new narrator for this lane, say so.
6. **Feature flags:** `frame0` on (PRINCIPLES 16). Other flags follow the day's plan (editor-playbook 1.1). Not decided here.
7. **Registry:** the new kinds (`ch_premise_split`, `ch_ghat_plan`, `ch_nahay_macro`, `ch_vrat_arc`, `ch_doobte_wide`, `ch_ugte_rise`, `ch_usha_big`, `ch_strip_end`) need tag `chhath` in `studio/src/visual_registry.json`, and the script needs `visual_tags: ["chhath"]`. Neither was edited here (text-only brief).
