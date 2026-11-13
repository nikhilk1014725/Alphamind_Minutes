# Visual plan: film-r-indrajit, How One Unfinished Fire Killed Indrajit | एक अधूरी आहुति, और इंद्रजीत का अंत

Visual Director, 2026-11-13. Format: film, 16:9, 1920x1080, 30 fps. Built on the REAL voice: `studio/public/film-r-indrajit/timeline.json` (173 lines, 602.6 s, 18080 frames, scenes ch01 to ch14). Look: the Chhaya Mandap stage (`studio/src/stage/`), but a Ramayana night look, so it does not look like the Karna film. Text only: no code, no render, no script change. Shot format copies `scripts/drafts/film-m04-karna/visual-plan.md`.

## 1. Verdict
- **70 shots** for 173 lines (every line is in exactly one shot; checked by script). Average 8.6 s; shortest 1.4 s (the "He stood up" hit, S51), longest 15.9 s (S54, Indrajit and Vibhishana).
- **A first rough render can start at once: 66 of 70 shots** (3 Y work as the engine is; 63 F work with a plain fallback: same sets, colour swaps, a tint rectangle, silhouettes made from existing People). Only **4 shots are N** and need new art first: S10 (fire chariot), S17 (snake net), S20 (Garuda), S32 (the mountain peak). They get a placeholder in the rough pass (section 7).
- **15 new picture assets** (plus the shot runner and 2 sound jobs). Ranked by shots used: CAST 36, FX 22, NITE 20, ICO 18, FLM 16, SIL 16, VAN 16, FALL 12, GRV 10, CHT 8. Build order in section 8: five small things first (SR, NITE, FX, FLM, FALL fallback) make the look right on about 50 shots.
- **Viral-guide rules are in the table:** dread beats have a slower push, g6, stillness; every roar is a hard cut with shake and flash (S16, S24, S47, S56); black or curtains before the 5 biggest turns (S05, S15, S34, S62, S65); the refrain is ONE picture (the small altar flame, S05, S12, S26, S43, S52, S69, S70); frame 0 and the thumbnail show the helmet glint and the question, not the cast.
- **Render:** 14 chunks, concurrency 1, about **26 min** for the film at 0.085 s a frame (section 9).
- **Same two blockers as the Karna film before ANY render** (shot runner `SR`): `timeline.json` needs a `chapters` array and `Film.tsx` `SCENES` must know this film. If the Karna fix is already built, reuse it.

## 2. One idea, the persistent object, three concepts (Step A)
**One idea.** A man who could not be killed was undone by one unfinished fire, and the fire was undone by his love for his soldiers.
**Persistent object: the small altar flame, close shot, always the same framing.** Cold and unlit at frame 0 (S01), tiny on the question (S05), half height at the catch (S11, S12), full and golden when he stays to the end (S26), small with a burning timer line (S43), bending when he leaves (S52), going out at the very end (S70). It is the refrain picture 'आहुति पूरी होने तक' every time the phrase is said (03.10, 06.08, 10.06, 12.06, 14.12).
**Second device: seed pictures.** Each seed pays off on a repeated picture (section 4).

| Concept | Idea | Verdict |
|---|---|---|
| A (picked) | The altar flame as clock and refrain | Cheap (one prop, three heights), says the boon without words, ends the film on the same cold altar it opened on. |
| B | The kundal glint as the thread | Loses: it is only on one head; used as the cold open and the last frame only (S01, S65). |
| C | A burning timer line along the bottom of every shot | Loses: a rule that fights the Mahabharata-like stage and reads as a game HUD; kept only under the flame in S43. |

## 3. Look rules for every shot (Ramayana night, different from Mahabharata)
- **Night only.** Mahabharata (Karna) used the gold afternoon arena. Here: g5 is dusk at most (S33 to S35, S46), g6 is the default, plus a **green-black smoke tint** (NITE) and **torch light** (warm 2700 K spot at the edge, flicker 6 Hz). No sun. Sky is black with a few stars or ink clouds.
- **Lanka reads dark and smoky.** Sabha is lamp-lit and half empty (S23, S63, S68), never gold-bright. Nikumbhila (GRV) is a dark grove: trunks, the paper-cut BANYAN at back centre, one altar spot.
- **Monkey army = silhouettes with tails**, demon army = silhouettes with crowns and spears; both are faceless (rule 19). Never a face in a crowd.
- **Dread beats (DREAD):** push speed one third of normal, g6 darkened one more step, all puppets frozen, wind drone, no effects. **Roar:** hard cut, shake 4 to 6, white flash 3 frames, Rings.
- **Curtains/black** 0.5 to 1.5 s before: the question (S05), the second attack (S15), the sword (S34), the arrow (S62), the kill (S65).
- **No blood, no wound drawn** (rule 19): the head, the sword, the snake bites and the net are shown as glint, flash, shadow or a cut to black.
- **First frame (frame 0) = S01:** the helmet with the glint of the kundal on dark ground, a cold altar beside it, a hanging question icon above (card text: कैसे? / HOW?). The same picture is the thumbnail base with the title words, not the cast.
- Text on screen is rare: name plates (मेघनाद, इंद्रजीत) and the question icon. Devanagari + English on plates (rule 22).

## 4. Cast sheet (our own designs; they differ by silhouette and dress, not only colour)
| Character | Kind | Design |
|---|---|---|
| Indrajit | warrior | dark skin tone, black cloth with a gold edge, golden armour (kavach), big kundal, tall crown-less topknot, bow, brow 1.7; smirk or still, never a laugh except S35 |
| Lakshman | warrior | saffron and forest-green dhoti, kavach, small bun, calm brow 1.2 (angry brow 1.8 only in S38, S39) |
| Ram | king kind (no crown) | blue-green skin tone, white cloth, gentle face, always smaller in frame and often at the edge |
| Vibhishan | sage kind | white cloth, small crown, point pose, tear mood |
| Hanuman | NEW (VAN) | wide warrior outline, tail, mace, red-gold dhoti; tail and mace read even as a silhouette |
| Jambavan | sage kind (grey, staff) | old, grey cloth, staff (reuse VAN outline smaller) |
| Sugriv | VAN variant | same outline, shorter, a crown ring |
| Ravan | king kind, 3 shots only (S23, S67, S68) | wide, dark, ten-crest crown row (CAST) |
| Sita | queen kind | plain grey cloth, one braid, thin, tear, teal edge flicker (maya) |
| Garuda | NEW (GRD) | one paper-cut bird, 3 wing frames; fallback: a dark bird shadow |
| Snakes | NEW (SRP) | arrow lines that become snake silhouettes (paper-cut) |

**Seed pictures (every payoff is a repeat of its plant):**
| Seed | Plant | Picture | Payoff |
|---|---|---|---|
| S1 boon catch | S11 (03.07) | the small altar flame | S51, S52, S65, S70 |
| S2 Garuda warning | S22 (05.08) | one paper-cut feather hanging between the brothers | S36 (small Garuda over Hanuman) |
| S3 vow | S24 (06.05) | two lying bows on the ground (icon) | S67 (two lying bows beside one small broken bow) |
| S4 Lakshman vow | S40 (09.09) and S47 (11.04) | lone flame in his hand; swans on a lotus pond | S65 (swans fly with the arrow), S66 |
| S5 Hanuman warning | S35 (08.09) | Hanuman close, low light, tail | S66 (he carries Lakshman) |
| S6 banyan | S42 (10.04) and S55 (12.14) | the banyan icon | S66 (first line, 14.01) |
| S7 doubt | S39 (09.06) | Lakshman close, fists, brow 1.8 | S63 (same framing, sad then set) |
| S8 boast | S16 (04.08) and S7 | the Indra elephant icon next to an invisible silhouette | S58 (13.05) |

## 5. Frame 0 and the voice (Steps C and D)
- **Frame 0:** S01 as above. The first line is spoken at 0.35 s, so frame 0 is a held still, the glint breathing (opacity 0.7 to 1.0).
- **Narrator/mood per chapter:** dread (ch01), wonder and pride (ch02, 03), cold war dread (ch04), awe (ch05), father and son (ch06), grief and hope (ch07), horror then twist (ch08), collapse and rage (ch09), secret (ch10), resolve (ch11), choice (ch12), roar, hush, silence (ch13), grief and peace (ch14). The picture mood follows the voice `style` on every dread/whisper/hush/roar/punch line.

## 6. Shot list
Legend: kind W wide, M medium, C close, I insert, S silhouette, B black or curtains. Voice seconds are start to end from `timeline.json` (length). Now = Y works with the engine as it is, F works with a plain fallback, N needs new art first. NEW tags are defined in section 7.

| Shot | Lines | Voice s | Set / light | Puppets, poses, moods, props | Camera | Beat / rule | NEW | Now |
|---|---|---|---|---|---|---|---|---|
| S01 C | 01.01 to 01.02 | 0.3-5.5 (5.1) | GRV g6 + green-black smoke, one cold rim light, no sun | Helmet on dark ground, one kundal glint; cold ALTAR (no flame); no body shown. FRAME 0 + THUMBNAIL: hanging question icon above (? in Devanagari plate: कैसे?) | very slow push to the glint, hold | DREAD (dread voice): wind drone, stillness | NITE GRV ICO FLM | F |
| S02 I | 01.03 to 01.04 | 6.0-12.8 (6.8) | GRV g6 | Broken bow in two pieces (drum hit on 01.03); then cut-in to head-less armour edge + kundal glint (no blood, no neck shown) | hard cut in, then macro drift | Punch hit line, drum | GRV NITE | F |
| S03 W | 01.05 to 01.06 | 13.3-19.1 (5.8) | VOID g6 + faint teal | Row of 5 faded god silhouettes (HangIcon) hanging; the Indra white-elephant icon; one by one they dim on "no god could kill" | slow pull back | Seed S8 look (Indra) | ICO NITE | F |
| S04 W | 01.07 | 19.6-22.4 (2.8) | GRV g6, curtains half drawn | Same ground, now WIDE; a tiny Lakshman silhouette far at the edge (a mere man), question icon swings | slow pull, curtains half | THE QUESTION (0:19 to 0:22) | GRV ICO NITE | F |
| S05 C | 01.08 | 23.2-26.3 (3.1) | Black, then ALTAR close, tiny flame, g6 | REFRAIN picture: close of the small altar flame, same framing every time. 1.5 s curtains close after the line | locked (no move) + curtains | Whisper; breath gap 1.5 s; BLACK 1.5 s | FLM FX | F |
| S06 W | 02.01 to 02.05 | 27.8-41.9 (14.1) | SAB g5 -> g6, lamp-lit, hangings | Mandodari queen (small, bundle), Ravan king laughing (crest row), crowd flinches; Rings from the infant on the cry; name plate मेघनाद 1 s; small scroll icon on the Uttara Kanda clause | crane down, whip-cut at 02.02 | B02 cry; sound ring | NITE CAST SIL ICO | F |
| S07 W | 02.06 to 02.08 | 42.4-52.5 (10.1) | VOID g6 with moving ink clouds, thin gold arrow lines from off-frame | Indrajit young (warrior, kundal, long hair) fades to invisible; Airavat elephant icon; Indra king puppet bound with Rope, plead pose | slow push into the dark; hold on Indra bound | B03 Indra bound; seed S8 (invisible) | NITE CAST ICO FX | F |
| S08 M | 02.09 to 02.11 | 53.0-58.3 (5.3) | SAB g5, Brahma glow, lotus HangIcon | Brahma sage with glow raises a hand; Indrajit kneels; name plate इंद्रजीत + INDRAJIT 1.2 s on 02.11 (drum) | push, then hard cut to plate | Punch + place-label | CAST ICO | F |
| S09 M | 03.01 to 03.02 | 59.3-65.5 (6.2) | SAB g5, lamps, emptier | Brahma (sage, glow) raised seat; Indrajit namaste then open; Ravan behind; Indra bound at the side; Indrajit neutral mood | slow push Brahma to Indrajit | Boon scene begins | CAST | F |
| S10 W | 03.03 to 03.05 | 66.0-76.8 (10.8) | SAB g5 -> g4, altar with HALF flame | ALTAR, a paper-cut fire chariot rises from the flame; Indrajit smirk | crane up with the chariot | Boon: chariot of fire | CHT FLM CAST | N |
| S11 M | 03.06 to 03.09 | 77.3-90.9 (13.6) | SAB g6, lights drop, flame shrinks | Brahma, Indrajit (neutral: does not flinch); half flame in the corner; ICO scroll for "in this text" (03.08) | very slow push, hold the small flame | B04 THE CATCH (S1 planted); dread feel, no voice style | NITE FLM CAST ICO | F |
| S12 C | 03.10 to 03.11 | 91.4-94.3 (2.8) | ALTAR close, half flame, g6 | REFRAIN picture: same framing as S05. 03.11: Brahma hand glow enters, one drum, hard cut after | locked | Refrain 1 (whisper) + punch | FLM FX | F |
| S13 W | 04.01 to 04.03 | 95.3-105.6 (10.3) | AKH night g6, torch points, army blocks | Rama (teal, bow) + Lakshman (green) small at the gate; monkey silhouettes with tails (left) and demon silhouettes (right) blur into one mass on "friend and foe the same" | slow push, grade darkens | War at night | NITE SIL VAN CAST | F |
| S14 M | 04.04 to 04.05 | 106.1-111.8 (5.7) | AKH night g6, hit flash | Angada (warrior, mace, slap pose) hits the chariot icon, flash; Indrajit leaves frame | whip pan | B05 Angada hits | CHT FX CAST | F |
| S15 S | 04.06 to 04.07 | 112.3-114.9 (2.6) | Cut to BLACK 0.5 s, then AKH night g6 | Indrajit returns as a dark silhouette only: no face, no glow | hold black, hard cut in, still | Hit lines; stillness | NITE FX SIL | F |
| S16 M | 04.08 | 115.4-119.0 (3.6) | AKH night, flash | Indrajit silhouette in chariot, arms wide, Rings; seed S8 planted ("not even Indra can see me") | HARD CUT, shake 6, flash | ROAR | FX CHT | F |
| S17 W | 04.09 to 04.10 | 119.5-126.3 (6.8) | AKH night g6 + green tint | Net of thin lines drops over Rama and Lakshman; the lines turn into snake silhouettes (paper-cut). All other puppets freeze | slow push, slower than normal | B06 DREAD: snakes, not arrows | SRP NITE FX | N |
| S18 M | 04.11 to 04.13 | 126.8-136.2 (9.4) | AKH night g6 | Rama stiff then lean back, falls; one drum on 04.12 (hold 0.9 s); cut-in to Lakshman close (fear, tear), net gone | hold, then push into Lakshman face | Punch; loss | FALL CAST | F |
| S19 W | 05.01 to 05.02 | 137.2-145.3 (8.1) | RIV night sea g6, stars, storm, one Lightning | Vibhishana (sage, tear) with the two lying brothers; vanar silhouettes weep; storm rain Particles; a huge shadow crosses the moon | slow tilt up | Storm builds | VAN FALL NITE SIL | F |
| S20 W | 05.03 to 05.04 | 145.8-149.7 (3.9) | Warm flood g5, then back g6 | GARUDA huge paper-cut bird fills the frame (punch, drum); snake silhouettes peel off and flee | HARD CUT, whip | B07 Garuda | GRD SRP FX | N |
| S21 M | 05.05 to 05.06 | 150.2-160.5 (10.2) | Warm g5 | Garuda wing tip touches the two faces; Glint on wounds closing; two brothers sit up; Garuda: "I am your friend" | slow push | Healing | GRD FALL CAST | F |
| S22 M | 05.07 to 05.09 | 161.0-169.8 (8.8) | g6, quiet two-shot | Garuda small in a corner, Rama + Lakshman standing; a single paper-cut feather icon hangs between them (S2 picture); no effects, so the warning reads | locked, quiet | S2 planted (warning) | GRD ICO CAST | F |
| S23 W | 06.01 to 06.04 | 170.8-183.2 (12.4) | SAB night g6, lamps low | Ravan (king, crest row, tear) on throne; 3 small empty seats with dark cloths over them (3 sons gone); Indrajit steps before him, namaste | slow push to Ravan, then 2-shot | Villain made human: son comforts father | CAST NITE | F |
| S24 C | 06.05 | 183.7-187.3 (3.5) | SAB night | Indrajit close, fists, angry; Rings | HARD CUT, shake 5, flash | ROAR (S3 vow planted) | FX CAST | F |
| S25 W | 06.06 to 06.07 | 187.8-196.5 (8.7) | AKH night g5, fire light | Indrajit lights the fire, weapons stacked around the altar (Arrow, LyingBow); goat NOT shown: cut to flame on 06.07 | slow push | Rite begins | FLM CAST NITE | F |
| S26 C | 06.08 | 197.0-199.9 (2.9) | ALTAR close, flame FULL and golden, g5 | REFRAIN picture, same framing; steady, no flicker | locked | Refrain 2 (he stayed) | FLM | F |
| S27 W | 06.09 to 06.11 | 200.4-208.6 (8.2) | AKH night g6 | Indrajit raises glowing arrow icon; sun, moon, stars (HangIcon) shake with Rings; puppet fades to invisible; dark sky | slow push, shake 3 | B09 Brahma weapon; DREAD stillness at the end | ICO FX NITE | F |
| S28 W | 07.01 to 07.04 | 209.6-215.9 (6.2) | AKH night g6, whole field with lying silhouettes | Arrows as gold lines pour from the top; each name (Hanuman, Sugriv, Angada) = one hard beat: a vanar silhouette drops, hold 0.4 s | handheld small shake, hard cuts on names | Loss, three hits | VAN SIL FALL | F |
| S29 M | 07.05 to 07.07 | 216.4-230.1 (13.8) | AKH night g6 | Arrows on Jambavan (old, staff) 10, Nila 30, Gandhamadana 18, Nala 9, Mainda 7 as groups of gold lines; Rama and Lakshman fall (stiff, lean back); a tiny chariot silhouette leaves; roar as sound only | cuts on counts | Numbers that hurt; trim candidates 07.05 | VAN FALL SIL CHT | F |
| S30 W | 07.08 to 07.09 | 230.6-234.4 (3.8) | AKH night g6 darker, drone drops | Field fills with lying silhouettes row by row (count rises, no numeral shown on screen); 07.09 hold still | slow push, slowest of the film | B10 DREAD (sixty-seven crore) | SIL NITE | F |
| S31 M | 07.10 to 07.12 | 234.9-245.9 (11.0) | AKH night g6 | Two torch Flames (Hanuman, Vibhishana) cross the field; cut to Jambavan close (sad, then wonder) on "is Hanuman alive?"; hard cut | follow, then close | Hope; seed hint of Hanuman | VAN CAST SIL | F |
| S32 W | 07.13 to 07.15 | 246.4-256.6 (10.1) | VOID g6 + HangIcon mountain, Particles sparks | Hanuman silhouette tears a mountain peak, mountain swells and glows; Rama and Lakshman sit up (lean pose) in its light | crane up, warm light flood | Hope turn | PEAK VAN FALL | N |
| S33 W | 08.01 to 08.04 | 257.6-270.4 (12.8) | AKH dusk g5, west gate (Gate prop, light 0.3) | Indrajit in chariot icon; Sita queen puppet (grey cloth, one braid, thin, tear) in it with a thin teal edge flicker (maya, subtle); Hanuman wide, wonder, then tear; monkey silhouettes | slow push on Sita and Hanuman | Setup | VAN MAYA CHT NITE | F |
| S34 M | 08.05 to 08.08 | 270.9-280.5 (9.6) | AKH dusk g5 | Hand reaches her hair; her cry as Rings; cut to BLACK 0.4 s with a flash on the sword (no sword drawn); then Sita lies down, shimmer ends (hush) | push, hard cut black, hold | B11 horror, no blood | MAYA FX FALL | F |
| S35 M | 08.09 to 08.10 | 281.0-287.9 (7.0) | AKH dusk g5 -> g6 | Hanuman close, low light, tail visible: "you will not live long" (S5 plant); Indrajit laughs; monkeys flee as silhouettes | hold on Hanuman, whip to the flee | S5 planted (warning) | VAN SIL | F |
| S36 W | 08.11 to 08.13 | 288.4-297.6 (9.2) | AKH dusk g6, wind drop | Hanuman small and alone; camera pulls back; lying Sita dissolves into drifting teal petals at the same spot; small Garuda cutout hangs above Hanuman 1 s (S2 payoff) | slow pull back, slowest push rules | B12 DREAD "Hanuman did not know"; S2 PAYOFF | MAYA GRD NITE | F |
| S37 M | 09.01 to 09.03 | 298.6-312.2 (13.6) | SAB night tent, one lamp, g6 | Rama (teal, calm) stiff; Hanuman (tear) reports; water drops on his face at 09.02a; on 09.03 Rama falls (lean back then down), one drum, curtains nearly closed, hold 0.9 s | slow push, hold | B13 hush; pause 0.9 s | FALL VAN CAST FX | F |
| S38 M | 09.04 to 09.05 | 313.1-318.1 (5.0) | Same tent g6 | Lakshman hug pose over Rama, fear then angry; brow 1.8 | slow push | Collapse into rage | CAST | F |
| S39 C | 09.06 | 318.6-320.1 (1.5) | Same tent g6 | Lakshman close, fists, angry, brow 1.8; this exact framing returns at S63 (S7 doubt) | hard slow push | S7 planted (doubt "dharma nowhere") | CAST | Y |
| S40 M | 09.07 to 09.10 | 320.6-330.1 (9.5) | Tent g6 -> g5 | Lakshman raises one hand (up pose), a lone small Flame in the other hand; Vibhishana (sage, pale blue) steps in from the left | push, then pan to Vibhishana | S4 planted (vow); B13b | CAST FLM | F |
| S41 M | 10.01 to 10.03 | 331.1-344.7 (13.6) | Tent g6, low key | Vibhishana (sage, small crown, point) leans in; empty chariot icon hangs on a string (the Sita lie); flame icon shielded by shimmer | locked, close two-shot | Secret | ICO CAST MAYA | F |
| S42 W | 10.04 to 10.05 | 345.2-351.4 (6.2) | VOID g6 + green-black, grove silhouette | HangIcon grove with the great BANYAN (S6 picture, recurring); Indrajit tiny at its altar | slow push in to the banyan | B14 Nikumbhila | GRV ICO NITE | F |
| S43 C | 10.06 | 351.9-354.9 (3.0) | ALTAR close, flame SMALL, g6 | REFRAIN picture, same framing; thin timer line under it burns shorter | locked | Refrain 3 (we have until...) | FLM | F |
| S44 M | 10.07 to 10.08 | 355.4-363.1 (7.7) | Tent g6 | Two-shot: the small flame icon and Lakshman bow; Vibhishana points; no sound effects | slow push | B14b the plan | FLM CAST ICO | F |
| S45 M | 10.09 to 10.11 | 363.6-375.8 (12.2) | Tent g6, soft light at the end | Two hanging icons lowered with a bob: sleeping moon (14 years), lotus; far platform with sleeping queen silhouette Urmila in soft light (later tellings) | slow tilt down then drift | Later telling; breath | ICO FALL CAST | F |
| S46 W | 11.01 to 11.03a | 376.8-391.5 (14.7) | AKH dusk g5 -> g6 | Rama small at the edge (namaste for touching feet, quick turn for the circle); Lakshman, Hanuman, Vibhishana; long line of monkey silhouettes with tails | pan along the line | Mission starts | VAN SIL CAST | F |
| S47 M | 11.04 | 392.0-396.9 (4.9) | AKH night g6 | Lakshman close; paper-cut swans on strings fly over a lotus pond icon (S4 swans picture); Rings | HARD CUT, shake 4, flash | ROAR (S4 vow swans) | ICO FX | F |
| S48 W | 11.05 to 11.06 | 397.4-405.4 (8.0) | AKH night g6 | Hanuman lifts Lakshman on his back (carried pose); Vibhishana leads; ahead a block of dark demon silhouettes fills the frame, hold 2.5 s | low tracking, then locked | Threat: whole army | FALL VAN SIL | F |
| S49 W | 11.07 to 11.08 | 405.9-413.9 (8.0) | AKH night g6 | Monkeys lift paper-cut trees and peaks, flung with Particles sparks; Vibhishana: break it | crane up, shake 3 | Army clash begins | SIL VAN FX | F |
| S50 W | 12.01 to 12.04 | 414.9-428.1 (13.3) | GRV g6 | ALTAR, steady full flame at centre; split by lighting: flame at left, a line of dying silhouettes at right; Indrajit kneels | locked, slow push in | B15 the choice | GRV FLM SIL CAST | F |
| S51 M | 12.05 | 428.6-430.1 (1.4) | GRV g6 | Indrajit stands up (hard cut), the flame LEANS over | HARD CUT, drum | B16 punch | FLM FX CAST | F |
| S52 C | 12.06 | 430.6-433.4 (2.8) | ALTAR close, flame BENDING, g6 | REFRAIN picture, same framing as S05, S12, S26, S43, now leaning, flickering | locked | Refrain 4 (could not wait) | FLM | F |
| S53 M | 12.07 to 12.08 | 433.9-444.1 (10.2) | GRV g6 | Indrajit medium: angry then set (commander); the already-yoked chariot icon waits, no flame around it | slow push | Opinion line; commander heart | CHT CAST GRV | F |
| S54 M | 12.09 to 12.12 | 444.6-460.5 (15.9) | GRV g6 | Shot / reverse: Indrajit angry (brow 1.7) vs Vibhishana (pale blue, point, tear); the faceless army behind. Vibhishana lesson in his own mouth | shot-reverse, slow push | Spoken lesson 1 | CAST SIL GRV | F |
| S55 W | 12.13 to 12.14 | 461.0-466.1 (5.1) | GRV g6 darker, wind drops | The banyan shadow grows over Indrajit; banyan icon (S6 plant) fills the top; all puppets still | slowest push | B17 DREAD "never reach the banyan"; S6 planted | GRV ICO NITE | F |
| S56 M | 13.01 | 467.1-470.1 (3.0) | GRV g6, flame behind | Indrajit in chariot icon, roars, arms wide | HARD CUT, shake 6, flash | ROAR | FX CHT CAST | F |
| S57 M | 13.02 to 13.03 | 470.9-476.3 (5.4) | GRV g6 | Indrajit: memory of the night (flash of lying silhouettes); Lakshman (calm brow 1.2) on Hanuman | cut, push | Dare | CAST VAN SIL | F |
| S58 M | 13.04 to 13.06 | 476.8-489.7 (12.8) | GRV g6 | Shot / reverse: Lakshman calm; Indrajit angry. On 13.05 invisible silhouette icon fades next to the Indra elephant icon (S8 payoff); lesson 2 in his mouth | shot-reverse, slow | Spoken lesson 2; S8 PAYOFF | CAST ICO | Y |
| S59 W | 13.07 to 13.09 | 490.2-503.0 (12.8) | GRV g6 + gold lines | Arrow lines in groups 7, 10, 100, 5 into the chest, then a screen of a thousand gold lines; Lakshman armour breaks with a Glint; Vibhishana, Hanuman take hits | cuts on counts, shake 4 | Numbers that hurt; trim 13.06 | FX CAST VAN | F |
| S60 C | 13.10 | 503.5-507.6 (4.1) | GRV g6 darkest | Everything stops: puppets freeze, wind drone cut; the flame behind stands still (hold frame); extreme close on Lakshman eye | slowest push, then hard hold | B18 DREAD "wind stopped" | FX FLM NITE | F |
| S61 W | 13.11 to 13.12 | 508.1-515.2 (7.1) | GRV g6, flame-lit | Four arrows into four horses (icons), one into the charioteer (small silhouette falls), then monkeys swarm and smash the chariot (shake) | cuts, shake 4 | Collapse of the chariot | CHT SIL VAN FX | F |
| S62 B | 13.13 | 515.7-518.6 (3.0) | Curtains half closed, single point of light | Lakshman fits Indra arrow to bow: only a tiny arrow tip glint; 2.5 s breath | locked, curtains | B18b; breath gap 2.5 s | NOCK FX | F |
| S63 C | 13.14 to 13.15 | 521.1-529.2 (8.1) | GRV g6 -> g5 | Lakshman close, sad then set: same framing as S39 (S7 PAYOFF "dharma nowhere"); Rama as a small light behind him | slow push | S7 PAYOFF; feeling | CAST | Y |
| S64 C | 13.16 to 13.18 | 529.7-540.0 (10.3) | GRV g6, hush | Close on the hand on the arrow nock, Rama silhouette as light behind; the three if-lines | locked, very slow push | Hush; DREAD stillness | NOCK CAST | F |
| S65 M | 13.19 to 13.20 | 540.5-546.8 (6.3) | GRV g6 -> BLACK 1.5 s -> g6 | String drawn to ear; arrow flies, swans (S4 PAYOFF) fly along it; hard cut to BLACK 1.5 s; on return the helmet and kundal on the ground = frame 0 of ch01 | hard cut, then locked | B19 THE KILL; pause 3.0 s; S1 and S4 PAYOFF | NOCK ICO FX GRV | F |
| S66 W | 14.01 to 14.04 | 549.8-565.4 (15.6) | GRV g6 -> AKH dusk g5 | The banyan with its shadow; Hanuman carries wounded Lakshman (S5 PAYOFF "you will not live long"); Lakshman bow; Rama hug pose (again and again) | slow tracking, then locked | S6 PAYOFF; S5 PAYOFF; promise kept | FALL VAN CAST | F |
| S67 M | 14.05 to 14.07 | 565.9-578.1 (12.3) | SAB night g6 | Ravan (king, crest row) falls (fall pose, drum); two small lying bows (the vow picture, S3 PAYOFF) beside one small broken bow; empty throne drifts | slow drift | B20; S3 PAYOFF (vow) | CAST FALL ICO | F |
| S68 M | 14.08 to 14.10 | 578.6-587.9 (9.3) | SAB night g6 | Ravan kneels over a draped cloth shape (no body shown), Tear prop; hush voice on 14.10 | slow push, hold | Grief of a father | CAST | F |
| S69 W | 14.11 to 14.12 | 588.4-596.3 (7.9) | GRV g6 -> push to ALTAR close, flame leans | Rhyme shot: same frame as ch01 (altar, broken bow, helmet+kundal glint), then a slow push to the close flame framing at 14.12 (REFRAIN 5, the same close picture) | slow push to the refrain framing | Loop closes; Refrain 5 | GRV FLM | F |
| S70 C | 14.13 to 14.14 | 596.8-601.7 (4.9) | ALTAR close, flame goes out; then wide, one petal on the cold altar; curtains close slowly | Flame leans, shrinks, goes out on 14.14 (never finished); one petal on the altar; last image = cold altar as frame 0 | locked, curtains close | Last image (loop) | FLM FX | F |

## 7. NEW engine assets, ranked by shots used
| # | Tag | Asset | Shots | Effort | Fallback for the rough render |
|---|---|---|---|---|---|
| 0 | SR | Shot runner: `chapters` array in `timeline.json`, `SCENES` entry for this film (shared with Karna) | all 70 | S (M if Karna's is not built) | none: blocker |
| 1 | CAST | Cast pack: Indrajit (topknot, bow, golden kavach), Lakshman, Ram (blue-green), Vibhishan, Jambavan, Ravan crest row | 36 | M | colour swaps and scale of the existing warrior/king/sage |
| 2 | FX | Hard cut, white flash, shake preset, hold-frame (freeze), cut-to-black 0.5 to 1.5 s | 22 | S | existing `shake` + Lightning flash + Curtains |
| 3 | NITE | Night grade pack: g6 darker step, green-black smoke tint, torch flicker spot | 20 | S | g6 + a tint rectangle |
| 4 | ICO | Hanging icons: question, Indra elephant, gods row, scroll, banyan/grove, lotus + swans, moon, lotus, two lying bows, empty chariot, sun-moon-stars, name plates | 18 | M | existing HangIcon shapes with plain text |
| 5 | FLM | Altar flame kit: cold, tiny, half, full, leaning, out, timer line; one locked close camera | 16 | S | existing Altar prop scaled up |
| 6 | SIL | Army silhouettes: monkeys with tails, demons with spears, lying variant, rows that fill | 16 | M | People as they are |
| 7 | VAN | Hanuman (tail, mace), Sugriv, Angada variants | 16 | M | warrior kind, width 1.3, a tail as a rectangle |
| 8 | FALL | Poses: fall, lying, carried (Hanuman carries Lakshman), lean-up | 12 | M | rotate the puppet 90 degrees for lying; no carried pose: overlap two |
| 9 | GRV | Nikumbhila grove set: trunks, banyan, altar spot, smoke | 10 | M | VOID with one tree |
| 10 | CHT | Chariot icons: yoked chariot, fire chariot | 8 | S | one plain wheel + box icon |
| 11 | GRD | Garuda paper-cut bird, 3 wing frames, warm flood | 4 | M | big dark bird shadow, no wing frames |
| 12 | MAYA | Shimmer edge + petal dissolve | 4 | S | teal edge only |
| 13 | NOCK | Arrow nock close-up, string draw, arrow flight | 3 | S | Arrow prop + Glint |
| 14 | SRP | Arrow net and snake silhouettes | 2 | M | gold lines only, no snakes (placeholder) |
| 15 | PEAK | Carried mountain peak + glow | 1 | S | HangIcon mountain only (placeholder) |
| A1 | MUS | `make_music.py` mood `dread` (low drone) plus a quiet `drum` loop | whole film | S | silence |
| A2 | SFX | `make_sfx.py` new hits: `drum`, `ring`, `wind`, `snap` (existing: whoosh, boom, thud, riser, ding, chime) | all beats | S | existing boom + thud + riser |

## 8. Build order (smallest set that unlocks the most shots first)
1. **SR + FX + NITE + FLM** (all S). Unlocks the right look and the refrain on about 50 shots, and the hard cuts on every roar.
2. **CAST + FALL** (M + M). Unlocks about 40 shots with the right faces and the falls.
3. **VAN + SIL** (M + M). Unlocks the monkey army and Hanuman in about 25 shots.
4. **ICO + GRV** (M + M). Unlocks the seed pictures and the grove, 25 shots.
5. **CHT, MAYA, NOCK** (S each). 15 shots; also S10 gets its chariot.
6. **GRD, SRP, PEAK** (M + M + S). Only the 4 N shots (S10, S17, S20, S32) change; the rest of the film is already rendering with fallbacks.
7. Audio A1 and A2 any time after step 1; they are separate and light.

## 9. Render plan
- **One composition, 14 chunks.** `EpicFilm` (1920x1080, 30 fps, 18080 frames), props `id=film-r-indrajit`, `mute=true`, one chunk per chapter, `--frames=A-B --concurrency=1`. Boundaries are the midpoint of the gap between chapters. Measured: about **0.085 s a frame** at 1080p, so about **26 minutes** for the whole film; chapter 4 of the Karna film took 107 s for 1259 frames. Effects-heavy chunks (ch07, ch13) may run 1.5 times slower.
- **Video only, audio once.** After all chunks: one `ffmpeg -f concat -c copy`, then one mux of `voice.wav` + `music.wav` (ducked) + the SFX bed. One heavy command per Bash call, never in the background.
- **Rough pass first:** all chunks at `--scale=0.5` with fallbacks, review, then full-size per chapter as assets arrive; re-render only the chapters that changed.
- **Per chunk checks:** frame count equals B-A+1 (ffprobe), then 3 stills (first, middle, last), one ffmpeg call at a time. Delete chunks and temp WAVs after the final mux is checked.

| Chunk | Shots | Chunk s | Frames A-B | Frames | At 0.085 s |
|---|---|---|---|---|---|
| ch01 | 5 | 0.0-27.1 | 0-812 | 813 | 1.2 min |
| ch02 | 3 | 27.1-58.8 | 813-1763 | 951 | 1.3 min |
| ch03 | 4 | 58.8-94.8 | 1764-2843 | 1080 | 1.5 min |
| ch04 | 6 | 94.8-136.7 | 2844-4100 | 1257 | 1.8 min |
| ch05 | 4 | 136.7-170.3 | 4101-5109 | 1009 | 1.4 min |
| ch06 | 5 | 170.3-209.1 | 5110-6273 | 1164 | 1.6 min |
| ch07 | 5 | 209.1-257.1 | 6274-7712 | 1439 | 2.0 min |
| ch08 | 4 | 257.1-298.1 | 7713-8941 | 1229 | 1.7 min |
| ch09 | 4 | 298.1-330.6 | 8942-9918 | 977 | 1.4 min |
| ch10 | 5 | 330.6-376.3 | 9919-11288 | 1370 | 1.9 min |
| ch11 | 4 | 376.3-414.4 | 11289-12431 | 1143 | 1.6 min |
| ch12 | 6 | 414.4-466.6 | 12432-13997 | 1566 | 2.2 min |
| ch13 | 10 | 466.6-548.3 | 13998-16447 | 2450 | 3.5 min |
| ch14 | 5 | 548.3-602.7 | 16448-18079 | 1632 | 2.3 min |
| total | 70 | | 0-18079 | 18080 | 25.6 min |

## 10. Audio plan (the film plays no music today; fix before the next full render)
Tools: `tools/make_music.py <mood> <out.wav> --seconds N` (moods today: modern, upbeat, calm, cinematic) and `tools/make_sfx.py` (whoosh, swish, pop, plop, thud, ding, click, tick, boing, sparkle, riser, boom, coin, chime, buzz). Needed: a `dread` mood (low drone, D minor, no pluck) and 4 SFX (drum, ring, wind, snap) = assets A1, A2. Music sits 12 dB under the voice and ducks on every line.
| Chapter | Bed | Hits and silence |
|---|---|---|
| ch01 | wind drone only (no chord) | drum S02 (01.03); silence on 01.07 to 01.08; black 1.5 s after 01.08 is dead silent |
| ch02 | drone to low strings, rising | ring on the cry (02.02); riser into 02.11; drum on INDRAJIT plate |
| ch03 | warm low pad, flame crackle | drone drops at 03.06 (the catch); crackle only on S12; drum on 03.11 |
| ch04 | war drone, torch crackle | silence in the 0.5 s black S15; BOOM + shake + flash on 04.08; low drone + hiss under 04.10; drum on 04.12 |
| ch05 | storm wind, then warm pad on Garuda | thunder at 05.02; drum on 05.03; pad opens on the touch (05.05); quiet on the warning |
| ch06 | sad low strings, then fire drone | BOOM on 06.05 (roar); crackle S25, S26; riser into 06.09; ring on the stars (06.10) |
| ch07 | heavy drone, arrows as thud | thud on each name (07.02, 07.03, 07.04); the drone drops out for 07.09 (dread); two torches: a single chime |
| ch08 | thin pad | silence over 08.07 black (0.4 s) then thud; drone swell on 08.11 (dread); wind drop; chime on the petals |
| ch09 | silence, one low note | silence on the fall (09.03 hush), one drum; drone grows on 09.06 |
| ch10 | quiet, secret pad | no SFX in S41; tick (timer) under 10.06; a held note on 10.11 |
| ch11 | march pulse, drum every 2 s | BOOM on 11.04 (roar); swish for the swans; riser on 11.08 |
| ch12 | single held drone | drum on 12.05; wind drop on 12.14 (dread) and a long low note, then CUT to the roar |
| ch13 | drone, the loudest chapter | BOOM + flash on 13.01; wind dead on 13.10 (silence); breath gap 2.5 s at 13.13 (no music); hush S64 = a single note; string snap + riser on 13.19; 1.5 s silence after the kill |
| ch14 | warm pad returns, low | pad swells at 14.04; drum at the fall (14.05); the pad thins to nothing on 14.14; last frame silent |
**Silence rule:** no music in the 3 breath gaps (01.08, 13.13, 13.20), and on S60 (wind stop). **Drum** only on hit lines (01.03, 02.11, 03.11, 04.12, 05.03, 12.05).

## 11. Critique pass (Step E): what I changed
- First pass had 94 shots; merged to 70 (each merge is a cut-in inside the shot, not a new set) so the cut rate matches Karna.
- The refrain was in 3 different framings in the first draft; locked to ONE close of the altar flame (S05, S12, S26, S43, S52, S69, S70).
- Frame 0 first showed Indrajit's face; changed to the helmet glint and the question icon (viral guide: not the cast).
- Ravan limited to S23, S67 and S68 (3 shots, one more than the 1 to 2 asked; all three are the father's grief).
- Weak spots: S06 and S54 are about 14 to 16 s each (can be split in two if the rough render looks static); the five add-back lines in the script are inside shots S21, S29, S37, S46, S59 and are the first to trim if over length.

## 12. Open questions
1. **Line 09.02a ("the monkeys sprinkled water on Rama, and he came to") is voiced BEFORE 09.03 ("Rama fell like a tree").** The script's add-back table said "after 09.02", but the water line only makes sense after the fall. Plan: S37 shows water drops then the fall, which reads wrong. The scripter should move 09.02a to after 09.03 or cut it; then S37 splits cleanly.
2. Ravan is in 3 shots (S23, S67, S68), not 1 to 2. Fine to keep.
3. The goat (06.07) is voiced but not drawn (cut to the flame).

## Decisions
1. **Look:** Approve Ramayana night look (g6 + smoke tint, torch light) / Change (more colour) / Reject. Suggestion: ____
2. **Refrain picture:** Approve one locked altar-flame close (as planned) / Change to a different object / Later. Suggestion: ____
3. **Build order:** Approve (SR, FX, NITE, FLM first, then CAST + FALL) / Change order (say what first) / Start rough render now with fallbacks. Suggestion: ____
4. **Rough render now:** Yes, 14 chunks at half scale with fallbacks / No, wait for CAST and VAN / Only chapters 1 to 4 first. Suggestion: ____
5. **Hanuman and Garuda NEW art:** Approve the paper-cut style (M effort each) / Use shadows only (S) / Later. Suggestion: ____
6. **Music:** Add `dread` mood + 4 SFX (as in section 10) / Silence plus SFX only / Later. Suggestion: ____
7. **Line 09.02a order:** send back to the scripter / keep as is / cut the line. Suggestion: ____
8. **This file:** Mark reviewed / Keep open. Suggestion: ____
