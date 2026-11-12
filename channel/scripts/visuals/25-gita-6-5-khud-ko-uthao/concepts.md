# Visual concepts: 25-gita-6-5-khud-ko-uthao (REBUILD, v2 look)

Rule 17 brainstorm, run after the first build (v1 was built before the visual-director chain existed). Text only: nothing built, nothing rendered.

**Words used:** `scripts/week06/25-gita-6-5-khud-ko-uthao.json` (the audited script, verdict fix 1 applied to line 4, i.e. index 3). The old line 4 in `scripts/drafts/25-gita-6-5-khud-ko-uthao/winner.json` is not used. No word changed.
**Voice:** Gemini Knox, cached, not touched. **Hook:** question. **Flags:** `frame0` already on in the script. **Visual tags:** `uthao-self`.

## What the v1 build got wrong
From `audit/25-gita-6-5-khud-ko-uthao/sheet.jpg` and `audit.md`:
- Small card at the top (about 60% wide, 20% tall) on every line, empty floor below, narrator small at bottom-left. This is the old layout the owner asked us to drop.
- Card text tiny (about a sixth of the caption size). Not readable on a phone.
- Frame 0 fill 28%: the premise card is small and the character stands still.
- Narrator the same pose on every line: a frozen character.
- Pop scan: 2 unexplained jumps (21.3 s and 25.1 s). Voice and first caption start at 0.35 s with `frame0` on (voice-step fix; the words stay).
- The thumbnail warning is paused by PRINCIPLES rule 12. Ignored.

## Inputs read
`winner.json`, `verdict.md`, `scripts/week06/25-gita-6-5-khud-ko-uthao.json`, `pipeline/state.json`, `audit/25-gita-6-5-khud-ko-uthao/` (audit.md, sheet.jpg), PRINCIPLES 1, 2, 3, 5, 6, 16, 17; `studio/KIT.md`; `studio/src/visual_registry.json` (generic list, scenes, cast, the 7 v1 `uthao_*` kinds, and the gita and wisdom kinds, none reused); `studio/src/visuals_uthao.tsx` (v1 shapes, for reuse of geometry only); `studio/src/cast.tsx` (Person props and the Mitra look); `studio/src/kit/*` (Eyes, SweatDrop, ImpactRing, Sparkle, projectile, squashStretch, camera); `tools/audit.py` visual-plan check (8 lines, `one_idea`, `persistent_object`, score under 10 is a warning); plans of 20, 21, 22, 23, 24 and 26 (no repeat of their compositions); `creative/visual-upgrade-2026-11-02.md`.

**Kit limits in this plan:** the cast (Mitra) does not flip, raise an arm or slide in. No new kit flags and no kit changes: camera uses only the existing styles (push, punch, drift, none). Acting is done with talk, a nod bob, squash-and-stretch hops (vertical only), brightness, drawn marks beside his head (sweat drop), position and size inside the card. Drawn hands and feet (no face, no arms) are props, not cast. No Krishna or Arjuna figure (speaker not verified; see open questions).

**Band and sizes.** Text band y 50 to 230 (card text, up to two lines). Usable band y 240 to 1380, full width (1080 x 1140 hero, about 70% of the usable band). Captions sit below 1400. Hero target: 60 to 85% of the usable band. Card text 88 to 110 px. Chips 64 to 72 px. Bubble labels inside pictures at least 60 px. Card text max 4 words per item, Roman Hinglish. The English WISDOM chip at the top stays (owner, 2026-11-02).

**Scoring key.** Seven criteria, 0 to 2 each, in this order: [Says it, Fills frame, Reads on phone, Differs from neighbours, Moves with cause, Topic-only, Buildable]. "Differs" is judged against the line before and after in the final plan. Shown as [S,F,P,D,C,T,B] = total.

---

## Step A. One idea
**The one thing the viewer must understand:** the voice that says "so ja" is your own mind, and the same mind can get you up. Notice it, give it one small task, put your feet on the floor.

**Persistent object: THE MANN BALL.** One round glossy ball, about 240 px, ink outline, two Eyes. Dim slate-blue with shut eyes = the "so ja" voice. Warm gold with open eyes = the "utho" voice. It is the same ball in every line: pillow (i0), split into two joined by a thread (i1), rising in the light beam (i2), under a spotlight ring (i3), pivot of the scale (i4), takes the task card (i5), glows on the start line (i6), grows into the sun (i7). It carries the "one mind, two voices" idea so the lines do not feel like a slideshow.

**Three whole-video concepts:**
1. **Mann ball** (dim to gold, one object, two voices). **PICK.** It is the only idea that makes the script's one meaning visible in every line, and it turns the friend and enemy words into one object on the scale.
2. **Alarm clock to floor** (a morning timeline, the clock as the persistent object). Loses: it shows a routine, not the idea. The clock cannot show "mind is friend or enemy", and the verse 6.5 has no picture.
3. **Self-lift** (a figure lifts itself, a rope or light as the persistent object). Loses: a self-lift needs an arm raise or a rope held by hand, which the cast cannot do. It reads as a stunt gag, not as the verse.

---

## Step B. Line by line

Compositions used in order: macro, split, big-word, macro, diagram, big-word, plan, transform. No two neighbours share a type.

### i0. "अलार्म बजे तो अंदर से कौन कहता है, और सो जा?" (Alarm baje toh andar se kaun kehta hai, aur so ja?) — key word: **so ja**
Sound-off test: an alarm rings, a dim ball over the pillow says "so ja". The viewer knows the premise.
- **A (picked): bedside macro.** Bed and pillow across the lower-middle, alarm clock (about 340 px) at the right with bell lines shaking, dim mann ball over the pillow, "so ja" bubble pops out on the key word. Mitra at bottom-left with a doubtful tilt. [S2 F2 P2 D2 C2 T2 B1] = **13**
- **B (dropped):** wide room, the alarm small on a shelf. [S1 F1 P2 D2 C1 T2 B2] = 11. Alarm too small; Mitra becomes the hero.
- **C (dropped):** big words "so ja" at 220 px with a small alarm. [S1 F2 P2 D2 C0 T1 B2] = 10. Words only; generic, the picture does not say alarm.

### i1. "वो आवाज़ भी आपकी है, और उठाने वाली आवाज़ भी।" (Wo awaaz bhi aapki hai, aur uthane wali awaaz bhi.) — key word: **aapki**
- **A (picked): split.** Two panels (about 500x900 each), a seam in the middle. Left (dim): the mann ball with shut eyes and a "so ja" bubble. Right (gold): the same ball gold, open eyes, a "utho" bubble. A bright ink thread joins the two balls across the seam and pulses on "aapki". Chip "Aapki awaaz" on each panel. Mitra docked bottom-centre, two small nods. [S2 F2 P2 D2 C1 T2 B2] = **13**
- **B (dropped):** one macro ball splitting in two. [S2 F2 P2 D0 C2 T2 B1] = 11. Same composition as i0, which is its neighbour.
- **C (dropped):** wide, Mitra centred with two bubbles on each side. [S2 F1 P2 D2 C1 T2 B2] = 12. Close, but Mitra becomes the hero and the two voices get small (fill 1).

### i2. "गीता 6.5 कहती है: खुद को अपने मन से उठाओ।" (Gita 6.5 kehti hai: khud ko apne mann se uthao.) — key word: **uthao**
- **A (picked): big-word, verse page and light beam.** Tall open verse page (about 880x1040) with a giant gold "6.5" (about 380 px). A gold beam rises from the bottom through the page. The gold ball sits above Mitra at the foot of the beam. On "uthao", Mitra crouches (squash 0.2 s) and hops up about 80 px with a landing squash, and the ball rises with him. Cause: beam. Effect: lift. The lift is his own act, which matches "khud". Chip "Khud ko uthao" at the bottom of the page. [S2 F2 P2 D2 C2 T2 B1] = **13**
- **B (dropped):** transform. The closed book opens and the page light turns into a sunrise. [S1 F2 P2 D2 C2 T2 B1] = 12. The sunrise is kept for i7; "uthao" is not shown on this picture.
- **C (dropped):** diagram. A drawn hand lifts the ball by a light collar. [S2 F1 P2 D2 C2 T2 B1] = 12. The lift is done to the ball by an outside hand, so "khud" is lost, and the hand is small.

### i3. "गिराने वाली आवाज़ को पहचान लेना ही पहला कदम है।" (Girane wali awaaz ko pehchaan lena hi pehla kadam hai.) — key word: **pehchaan**
- **A (picked): macro, spotlight on the bubble.** Mann ball (about 300 px, dim, squint eyes) beside its "so ja" bubble (about 480x180). An ink spotlight ring draws around the bubble on "pehchaan" (0.4 s). The ball looks at the bubble. The bubble shrinks to 0.8 and stops wobbling. Cause: the look and ring. Effect: calm. Card: "Pehchaan" (110 px) and chip "Pehla kadam" (72 px). Mitra docked bottom-left, one slow nod. [S2 F2 P2 D2 C2 T2 B2] = **14**
- **B (dropped):** plan view, magnifier over the bubble on the bed. [S2 F1 P2 D2 C1 T2 B1] = 11. From above the bubble is small in frame.
- **C (dropped):** wide, Mitra looks at a floating bubble with a label. [S1 F1 P2 D2 C1 T2 B2] = 11. Mitra is the hero, not the bubble.

### i4. "श्लोक के हिसाब से मन ही दोस्त है, मन ही दुश्मन।" (Shlok ke hisaab se mann hi dost hai, mann hi dushman.) — key word: **dushman**
- **A (picked): diagram, balance scale.** Beam about 860 px wide on a pivot post. The one mann ball (about 220 px, gold) sits at the pivot top: one mind in the middle. Left pan: teal smiling ball (dost, happy eyes). Right pan: red-tinted ball (dushman, angry eyes). On "dushman" the beam tips right (cause: the mind's weight moves) and settles with one bounce. Card "Mann dost ya dushman" (88 px, 4 words) above. Mitra docked bottom-right, sways with the beam (plus or minus 4 px). [S2 F2 P2 D2 C2 T2 B2] = **14**
- **B (dropped):** split, friend on the left, enemy on the right. [S2 F2 P2 D2 C0 T2 B2] = 12. Two faces, but nothing moves with a cause, and the "one mind" is lost.
- **C (dropped):** wide room with two voices floating. [S1 F1 P2 D2 C1 T2 B2] = 11. Hard to tell which voice is the mind.

### i5. "आज दोस्त वाली आवाज़ को एक छोटा काम दे दो।" (Aaj dost wali awaaz ko ek chhota kaam de do.) — key word: **kaam**
- **A (picked): big-word, task card.** Gold mann ball (about 300 px, happy eyes) at left-centre. A big white task card (620x360, ink outline, paper clip) drops onto the ball's top on a projectile arc. The ball takes it (squash, impact ring). Card "Ek chhota kaam" (96 px) lands on "kaam". Mitra at the left (about 380 px), brightness 1.1, one small happy hop on "kaam". [S2 F2 P2 D2 C2 T2 B2] = **14**
- **B (dropped):** wide room with a to-do list on the wall. [S1 F1 P2 D2 C1 T1 B2] = 10. Generic; the list says nothing about a voice.
- **C (dropped):** checklist with three tick boxes, one ticked. [S1 F1 P2 D2 C1 T1 B2] = 10. Reads like the generic "steps" card (generic cards are capped at 25% of lines).

### i6. "बिस्तर छोड़ो, पानी पियो, बस वहीं से शुरू।" (Bistar chhodo, paani piyo, bas wahin se shuru.) — key word: **shuru**
- **A (picked): plan, overhead.** The bed from above (blanket pulled to one side, pillow at the top, about 900 px) fills the upper part of the hero. Two bare feet (drawn, no face, no arms) step off the bed edge onto the tile floor (projectile, 0.6 s, small squash on landing). A glass of water on the floor beside them. A gold dashed start line glows at the feet on "shuru". The small gold ball rests on the line. Card "Bas wahin se shuru" (96 px, 4 words). Mitra docked bottom-left, talking. [S2 F2 P2 D2 C2 T2 B1] = **13**
- **B (dropped):** wide, Mitra walks from the bed to the floor. [S2 F1 P2 D2 C2 T2 B1] = 12. Walking is not clearly "feet off the bed" to the viewer, and the bed is small.
- **C (dropped):** macro of the feet on the floor and the glass. [S2 F2 P2 D2 C1 T2 B2] = 13. Tied with A. Not picked: the foot landing has no visible cause (cause 1), while in A the step causes the start line to light (cause 2). Plan is also the only overhead shot in the video.

### i7. "रोज़ एक मिनट। कल से बेहतर।" (Roz ek minute. Kal se behtar.) — key word: **behtar** — shared EndCard
- **A (picked): transform, sunrise.** Sunrise scene. The gold ball starts small on the horizon and grows into the sun over about 1 s (cause: the morning steps; effect: the ball becomes the sun). Mitra in front of the sunrise, bottom-left. Shared EndCard on top (Subscribe, tag line "Roz 1 minute. Kal se behtar.", WISDOM chip). [S2 F1 P2 D2 C2 T2 B2] = **13**
- **B (dropped):** wide sunrise with a diya. [S1 F1 P2 D2 C0 T0 B2] = 8. The diya is the Diwali topic (video 23). Borrowed, not this video's topic.
- **C (dropped):** big words "Kal se behtar" over the sun. [S1 F1 P2 D2 C0 T1 B2] = 9. Repeats the EndCard tag line.

**Scores summary:** i0 13, i1 13, i2 13, i3 14, i4 14, i5 14, i6 13, i7 13. Sum 107 over 8 lines (average 13.4). No line under 10.

---

## Step C. Frame 0 (rule 16: the cover states the premise)
Line 0 is a finished picture at t=0. Hero card 960x1140 at x 60, y 240 on a warm dawn wall (room scene, window light at the right). Fully drawn, nothing builds in:
- a rumpled bed across the lower half with a pillow;
- the alarm clock (about 340 px, bell lines already shaking) on a bedside table at the right;
- the dim mann ball (shut eyes) over the pillow, with the "so ja" bubble already out;
- Mitra standing bottom-left (about 420 px, mouth closed, brightness 0.9, sweat drop already beside his head);
- card text "Alarm baje, so ja?" at 96 px in the text band (y 110 to 230);
- WISDOM chip top centre.
Nothing starts at scale 0; the push starts at 1.0. The cover differs from the other wisdom and Diwali covers by the alarm, the bed and the ball, and it asks the question of the hook.

## Step D. Character (what Mitra does on each line)
- i0: doubtful at the bedside; tilt, brightness 0.9, sweat drop on "kaun".
- i1: docked; two small nods on "uthane wali".
- i2: crouches (squash) then hops up about 80 px on "uthao"; determined.
- i3: docked; one slow calm nod on "pehchaan".
- i4: docked bottom-right; sways with the beam (plus or minus 4 px).
- i5: brightens to 1.1; one small happy hop on "kaam".
- i6: docked bottom-left; talks on "shuru"; encouraging.
- i7: in front of the sunrise; brightness rises 1.0 to 1.05 as the sun grows.
No arm raise, no flip, no slide-in, no walk. Mitra does something on every line (a tilt, nod, sway, hop or brightness change), and the ball, beam or feet add the rest.

## Step E. Critique pass (round 1 of 2)
1. **Sound off, could someone guess the point?** Read: alarm and dim ball (sleep voice), then two halves (both voices yours), then gold ball lifts with Mitra under "6.5" (lift), then spotlight on the dim bubble (see it, do not fight it), scale (one mind, friend or enemy), gold ball takes a task, feet off the bed to the start line, sun. The shift from dim to gold is visible without sound. Weak point: the link "both voices are yours" in i1 is a thin thread. **Fix applied:** thread drawn as a bright 8 px ink line with a pulse on "aapki", and the "Aapki awaaz" chip on both panels.
2. **Same layout twice in a row?** No. Types: macro, split, big-word, macro, diagram, big-word, plan, transform. Hero positions differ too (bed right, split centre, verse page centre, ball centre-left, scale centre, task card centre, bed top, sun centre).
3. **Text longer than 4 words, or small?** No. Longest items are 4 words ("Alarm baje, so ja?", "Mann dost ya dushman", "Bas wahin se shuru"). Smallest card text is 72 px (chip "Pehla kadam"); bubble labels 60 px. **Fix applied:** i3 was first one 4-word sentence; now the key word "Pehchaan" is big (110 px) with a chip. i6 first read "Bistar chhodo, paani piyo"; changed to "Bas wahin se shuru" so the card lands on the key word "shuru". i2: "Khud ko uthao" moved to the bottom of the page, so the big "6.5" is read first.
4. **Borrowed from another topic?** No. The diya (Diwali) was dropped in i7. Krishna and Arjuna cast are not used (speaker not verified). The seven v1 `uthao_*` kinds are not reused; the rebuild uses eight new kinds. The scenes (room, sunrise, sky) are plain backdrops, not topic cards.
5. **Too much for one 25 to 30 s Short?** No new lines; the script still has 8 lines and the v1 run was 34.0 s. The heaviest builds are i2 (beam and hop) and i4 (scale tilt). Fallbacks if either fails in the build: i2 keeps the beam and the ball and drops the hop (score stays 12 to 13); i4 tilts once and holds (score 13).

Result: no further round needed. The plan passes all five checks after the fixes above.

## Motion beats (no hold longer than about 0.6 s)
Each line has a camera move (see the plan) and at least two beats from the list below:
- i0: alarm bell shakes (continuous), dim ball blinks about every 2.2 s, Mitra breathes (built into the cast), bubble pops on "so ja".
- i1: thread pulses (about 0.5 s), two nods of Mitra (about 1 s apart), drift.
- i2: beam pulses continuously, crouch at 0.0 to 0.2 s, hop at 0.2 to 0.8 s, impact ring on landing.
- i3: spotlight ring draws on (0.4 s), bubble shrinks (0.8), eyes look at the bubble, slow nod.
- i4: beam tilts at about 0.5 s and bounces, Mitra sways with the beam, pan balls blink.
- i5: task card drops (0.6 s), impact ring, small hop on "kaam", sparkle on the card.
- i6: feet step (0.6 s), start line pulses, glass steady, ball glow pulses.
- i7: ball grows over about 1 s, rays pulse, sun glow pulses, drift.

## Deviations from the script's visual notes (one line each, for the handoff note)
The week06 script's `visual` field is replaced by this plan. The words do not change.
- i0: old "two bubbles, so ja and utho"; new one dim ball and one "so ja" bubble. "Utho" moves to i1 with the gold ball.
- i1: old one person with two bubbles on a thread; new two split panels (fills the frame, two voices read at once).
- i2: old "hand lifting the reader by the collar of light"; new Mitra's own hop in a beam (the word is "khud", the self-lift must be his).
- i3: kept the idea (a thought bubble looked at, not fought); added the spotlight ring and the shrink.
- i4: old friend and enemy figures on a scale; new the gold mann ball as the pivot, dost and dushman balls on the pans (the one mind is the same object as the rest of the video).
- i5: old small bubble with a tiny task card; new big task card dropped onto the gold ball (fills the frame).
- i6: old "feet leave the bed, glass beside it"; new overhead plan with a start line (action kept).
- i7: old sunrise end card with a small diya; new the ball grows into the sun (diya dropped: it is the Diwali topic).

## New card kinds (register in `studio/src/visual_registry.json` with tags `uthao-self` and `wisdom`)
Eight new kinds, all drawn for this video. The v1 `uthao_*` kinds stay in the registry for the v1 render; the v2 render uses only `uv2_*`.
- `uv2_bedside_premise` (i0): bedside macro, alarm, dim ball, "so ja" bubble.
- `uv2_two_halves` (i1): split panels with the ball in two states and an ink thread.
- `uv2_verse_lift` (i2): verse page with giant 6.5, light beam, Mitra's hop.
- `uv2_spot_bubble` (i3): macro, spotlight ring on the bubble, eyes look.
- `uv2_mind_scale` (i4): balance scale with the mann ball as pivot, dost and dushman pans.
- `uv2_task_gift` (i5): big task card dropped onto the gold ball.
- `uv2_plan_feet` (i6): overhead bed, feet step to the floor, glass, start line.
- `uv2_sun_rise` (i7): sunrise scene, ball grows into the sun, shared EndCard on top.
Shared piece: one `MannBall` component (dim and gold states, Eyes moods shut, open, squint, happy, angry) used by all eight. Mitra uses the existing `narrator` look; no new cast look.

---

## Open questions
1. **Per-line camera.** The kit runs one camera style per video (`features.camera`, `autocam.ts`). This plan asks for push, drift and punch on different lines. Editor: build per-line camera keys if it fits in one pass; otherwise use one style for the whole video (`features.camera` set to `push`). Owner or editor decides.
2. **Mitra's hop (i2, i5).** The owner's kit limits name no slide-in, no arm raise and no flip. A vertical squash hop is not on that list, so this plan assumes it is allowed. If the editor reads it as a move the cast does not have, use a squash-only bob; the beam and ball still carry the cause.
3. **Speaker of the verse.** The facts field says Krishna to Arjuna is not re-verified and the script does not name the speaker. So no Krishna or Arjuna figure is drawn. If the owner wants one, verify the speaker in `facts` first (PRINCIPLES 6).
4. **Line length.** The voice timeline is not built yet, so the motion beats are planned, not timed. Editor checks i2 and i4 first, as they may run long, and adds a beat if any hold passes 0.6 s.
5. **Feature flags.** `frame0` is on in the script. The v2 look may also want `ink` (outline every shape) and `sfx`. Those flags are set by the day's plan (`editor-playbook.md` 1.1), so this plan does not set them. Suggestion only.
6. **Old v1 kinds.** Keep the seven `uthao_*` kinds in the registry for the v1 render, or remove them once v2 ships. Owner call.
