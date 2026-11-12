# Visual concepts: 29-surpanakha-panchavati, epic-v3 (Epic Miniature, polished)

Story video, Epic stories lane (tracker R07, Aranya Kanda). Owner picked the **miniature** look out of five test renders and asked for it to be "more polished": reimagine the scene first, then rebuild the video on that imagination. This plan does two jobs:

1. a plan for the 10 shots of video 29 (sections Step A to E), and
2. the **reusable Epic Miniature world** for every epic-story video (section "Epic miniature world"). PRINCIPLES rule 19 and `agents/visual-director.md` ("Epic stories") point to that section. Extend it, do not invent a second look.

The old plan (`../visual-plan.json`, `../concepts.md`) is untouched. The audit still reads that one. This folder is the plan for the epic rebuild.

**Words and timing.** The spoken words are the ones in `studio/public/29-surpanakha-panchavati/timeline.json` (same as `winner.json` plus the auditor's fix 1, "और खर व दूषण भी मारे गए।", already in line 6). Nothing is changed. Shot windows are measured from the previous line's `next` to this line's `next` (this is how `Epic.tsx` cuts), 30 fps:

| shot | window (s) | frames | line starts / ends (s) |
|---|---|---|---|
| S0 | 0 to 2.796 | 84 | 0.35 / 2.376 |
| S1 | 2.796 to 9.15 | 190 | 2.796 / 8.93 |
| S2 | 9.15 to 14.069 | 148 | 9.15 / 13.849 |
| S3 | 14.069 to 18.932 | 146 | 14.069 / 18.712 |
| S4 | 18.932 to 23.547 | 138 | 18.932 / 23.327 |
| S5 | 23.547 to 30.202 | 200 | 23.547 / 29.982 |
| S6 | 30.202 to 38.773 | 257 | 30.202 / 38.553 |
| S7 | 38.773 to 43.205 | 133 | 38.773 / 42.985 |
| S8 | 43.205 to 49.075 | 176 | 43.205 / 48.735 |
| S9 | 49.075 to 52.544 | 104 | 49.075 / 51.644 |

Word timings inside a line are **estimates** (syllable share of the line; `pops` is empty). Beats below are given in seconds from the start of the shot, with the cue word. The editor should snap them to `chunkWords` or `word_times.py`, not to my numbers.

Scoring key (0 to 2 each, max 14): **S**ays it / **F**ills the frame / **R**eads on a phone / **D**iffers from neighbours / **M**oves with a cause / **T**opic-only / **B**uildable in one pass.

Numbering: `i` is 0-based, shot Sn = line i = n.

What I looked at before designing: the five-style compare sheet, a contact sheet of the current miniature render, and the owner's reference image. What is weak in the current miniature render (so the editor knows what "polished" fixes):

- people are small stick-limb puppets in a big empty sand floor (the bottom 40% of most shots is blank);
- the sky is five hard colour stripes with white cartoon clouds, the trees are bright green, the tents orange: three colour families fight;
- faces in wide shots are dots; only line 2 shows a face you can read;
- the border is heavy, the caption box and the thin route strip with 34 px labels crowd the top;
- armies are dark green silhouettes; the court is flat; there are no props, no layered palace or temple depth, no flags or birds.

---

## Step A. One idea

**One idea:** Surpanakha's anger travelled from the Panchavati hut to Janasthan and on to Lanka, and she paid for it (the script's own opinion, marked as one: "Mere hisaab se").

**Persistent object: THE EMBER ON THE GOLD ROAD.** A small flame (teardrop, saffron outside, gold inside, no face) that stands for her anger. It sits at the hut on frame 0, rides one winding gold dotted road across a painted map to the golden fort of Lanka, and on the story lines it lives as a lit node on a small **place plaque** (hut, camp, fort) and hops to the next node when the story moves. Same flame, same road, every time, so the viewer learns it once. A round **portrait medallion of Surpanakha** sits on the map (her face changes from steady to sad between line 0 and line 8); she is a person, never the ember.

**Three whole-video concepts:**

1. **The ember on the painted road (picked).** Shows "how far" literally (a long road to a tiny far fort), gives frame 0 a real premise (rule 16), carries all three places, and the ember's hop on the plaque is a cause-and-effect beat at each place change. The map is built as a miniature-style painted bird's-eye view, not a flat plan.
2. **One long painted scroll (lost).** The whole story as one very wide painting that the camera pans along, hut to camp to palace. Authentic to scroll painting, but the pan speed fights the line rhythm, there is no way to cut to a face, it needs one huge painting instead of ten compositions, and Surpanakha's feeling (the point of the script) gets lost in landscape.
3. **The portrait gallery (lost as the carrier, borrowed as the medallion).** Her portrait, changing mood from palace to palace, is the carrier. It makes the video about a person (good), but distance is not visible and the three places blur into backdrops. Kept only as the small medallion and the closing portrait.

---

## Step B. Line by line

Sound-off test for every line: "what must the viewer SEE on the key word".

### i0 · "शूर्पणखा का गुस्सा कितनी दूर गया?" · key: door · S0, 84 f
Must see: a far, tiny golden city at the end of a long road, a hut at the start, and an ember about to go.
- **A. Plan: painted bird's-eye map (picked): 13.** Hut bottom-left, camp mid-way, golden fort on an island top-right across the sea, one S-shaped gold dotted road, the ember at the hut, Surpanakha's medallion top-left, title plaque "Gussa kitni door?". S2 F2 R2 D2 M2 T2 B1.
- B. Wide perspective road: Surpanakha large in the foreground, the road receding to a tiny fort on the horizon. 11. S2 F2 R1 D2 M1 T2 B1. Strong picture, but it is not the same drawing as the line 8 callback and costs a second scene.
- C. Big word: "Kitni door?" over the hut with a far tower. 10. S1 F1 R2 D2 M1 T1 B2.
- **Why A:** the only option that shows the distance, the three places and who it is about, and it is the object that returns in line 8. It differs from the old map: perspective, sun, sea waves, a fort with domes, a face.

### i1 · "पहला पड़ाव: पंचवटी की कुटिया। यहाँ रावण की बहन शूर्पणखा ने सीधे राम से शादी माँगी।" · key: maangi · S1, 190 f
Must see: she walks up to a calm Ram at his hut and opens a palm to ask.
- **A. Wide Panchavati clearing (picked): 13.** Hut at the left, Ram seated cross-legged on a deerskin mat, bow and quiver leaning on the hut wall, five great trees behind, a river ribbon, tulsi pot and lamp. Surpanakha walks in from the right (Lanka side), stops, palm opens on "maangi". Plaque "Panchavati" lands first. S2 F2 R2 D2 M2 T2 B1.
- B. Over-the-shoulder: her hair and shoulder large in the foreground, Ram's face small at the hut. 11. S1 F2 R2 D2 M1 T2 B1. Hides her face on the key word.
- C. Two-shot faces, close. 10. S1 F2 R2 D0 M1 T2 B2. Same type as line 2 next to it.
- **Why A:** request is visible (walk, stop, open palm); both faces read at about 150 px head height; the wide gives the place its name first.

### i2 · "राम ने मुस्कुराकर कहा, मैं शादीशुदा हूँ। लक्ष्मण ने भी साफ़ मना कर दिया।" · key: diya · S2, 148 f
Must see: Ram's gentle smile, Lakshman's folded hands and one slow head shake.
- **A. Macro in two arched windows (picked): 13.** Ram left, Lakshman right, each in a cusped-arch panel (jharokha) like two portraits on one page, half-length so beads, armlets, sash and the folded hands show. Ram's hand rests on his chest, Lakshman folds his hands and shakes his head once on "diya". S2 F2 R2 D2 M2 T2 B1.
- B. Over-shoulder reverse on Surpanakha's shoulder with Ram's smile big. 11. S1 F2 R2 D1 M1 T2 B1. A smile past her shoulder can read as mockery.
- C. Wide two-shot of all three at the hut. 9. S2 F1 R1 D0 M1 T2 B2. Faces too small, same type as lines 1 and 3.
- **Why A:** the owner already liked this shot; the arches fix its weakness (two heads floating on a blur with cut-off bodies) and add the miniature signature.

### i3 · "गुस्से में वह सीता की ओर झपटी, और राम ने लक्ष्मण से कहा, इसे सबक सिखाओ।" · key: sikhao · S3, 146 f
Must see: she rushes in from the right, Sita steps back by the hut, Lakshman steps in between, Ram turns an open palm to Lakshman. Sita is not pointed at.
- **A. Wide five-figure scene (picked): 13.** Same clearing as line 1, new camera (slow drift). Surpanakha front lane, Lakshman and Ram mid lane, Sita at the hut door. S2 F2 R2 D2 M2 T2 B1.
- B. Diagonal split: left panel her rush, right panel Ram's palm. 12. S2 F2 R2 D2 M2 T2 B0. A comic-book device, off the painted look; two sub-scenes in one card.
- C. Macro of her angry face coming at the camera, Sita small at the edge. 13 (tie). **Cut for tone:** a close-up of an angry woman charging at the viewer is the caricature risk. S1 F2 R2 D2 M2 T2 B2.
- **Why A:** cause, effect and the instruction read in one frame, and Lakshman's body between them makes it a protection picture, not a blame picture.

### i4 · "लक्ष्मण ने उसकी नाक और कान काट दिए, और वह चिल्लाती हुई जंगल में भागी।" · key: bhaagi · S4, 138 f
Must see: a flash at the edge, leaves shaking, then her running away into the forest, hand at her cheek. No cut, no wound.
- **A. Transform (picked): 12.** Camera on the forest half. She stands alarmed, gold-white sword-arc flash on the LEFT frame edge (the hut side, where Lakshman is off-screen), shake, leaves fall, she turns and runs RIGHT into the trees, passing behind two foreground trunks. S2 F1 R2 D2 M2 T2 B1.
- B. Black flash frame: the whole picture drops to dark plum for 8 frames with only the arc, then the forest. 12. S2 F2 R2 D1 M1 T2 B2. Kept as a 6-frame beat inside A, not as the shot.
- C. Top view of the forest canopy with a ribbon of her dupatta flying across. 10. S1 F1 R1 D2 M2 T2 B1. Loses her feeling.
- **Why A:** the cut stays off-screen, the cause (flash, shake) comes before the effect (run), and her face is readable for the first 2 s. Weakest line: she shrinks as she runs.
- **Direction change from the old plan:** she now runs right, because the hut is on the left in this world (see W1, screen direction).

### i5 · "दूसरा पड़ाव: जनस्थान, जहाँ खर अपने राक्षसों के साथ रहता था। उसने चौदह राक्षस भेजे।" · key: bheje · S5, 200 f
Must see: a camp at dusk, Khara seated, a row of fourteen plain figures that stand up and march.
- **A. Wide camp with a frieze of fourteen (picked): 13.** Copper-rose dusk, low big sun, tents with plum pennants, Khara as a faceless seated silhouette on a boulder, three band silhouettes, the fourteen crouched in a row along the front, rising one by one on "chaudah" and marching left on "bheje". Plaque "Janasthan", ember hops to node 2. S2 F2 R2 D2 M2 T2 B1.
- B. Map band: fourteen dots march along the gold road on the map. 11. S2 F1 R1 D1 M2 T2 B2. Third use of the map; figures read as dots.
- C. Macro: Khara's raised hand with fourteen spear-tips rising behind. 11. S1 F2 R1 D2 M1 T2 B2. Counting is lost.
- **Why A:** the only option where the order (Khara's hand), the count (14 in one visible row) and the march are one picture.

### i6 · "वे चौदह भी राम के तीरों से मारे गए, फिर चौदह हज़ार की सेना आई। और खर व दूषण भी मारे गए।" · key: gaye · S6, 257 f
Must see: arrows from the left, the fourteen go down (arrows stand in the ground), a dense army rises behind, Khara and Dushan go down. No blood.
- **A. Transform on the same plain, pulled back (picked): 12.** Higher horizon, army in five registers (rows) behind. Ram's arrows cross from the left edge and each figure drops as an arrow passes it. S2 F2 R2 D1 M2 T2 B1 (D1: same plain as line 5, differs by camera and horizon).
- B. Plan view of the battlefield from above. 12. S2 F2 R1 D2 M1 T2 B2. **Cut:** it reads as casualties seen from above and muddles the map object.
- C. Giant typographic "14,000" with crowd silhouettes inside the digits. 10. S2 F2 R2 D2 M1 T1 B0. Off the painted look.
- **Why A:** the only option with a clear chain (arrow, fall, army arrives, leaders fall). Dense line: three beats in 8.5 s. If timing is tight, cut the "arrow stuck upright" detail first, then the army registers from five to three.

### i7 · "तीसरा पड़ाव: लंका, जहाँ रावण उसका भाई था। वहाँ शूर्पणखा ने दरबार में अपनी हालत सुनाई।" · key: sunayi · S7, 133 f
Must see: a golden night court, Ravan on a throne, Surpanakha speaking at the left edge, ministers turning to her.
- **A. Wide court (picked): 13.** Lamp-lit hall, big central arch window showing Lanka's golden night skyline and a moon, hanging lamps, throne with a makara arch under a chhatra, Ravan seated, two ministers, Surpanakha at the left facing right. Plaque "Lanka", ember hops to node 3. S2 F2 R2 D2 M2 T2 B1.
- B. Exterior: the golden fort from across the sea, then push through the gate. 11. S1 F2 R2 D2 M2 T2 B0. Two scenes in 4.4 s; the skyline already appears in the court window.
- C. Over-shoulder on Ravan's face with her raised hand in the foreground. 11. S1 F2 R2 D2 M1 T2 B1.
- **Why A:** the court is the place, her speech is the action, turning heads are the effect.

### i8 · "कुटिया से लंका तक, गुस्सा बहुत दूर गया। मेरे हिसाब से, कीमत उसने खुद चुकाई।" · key: chukayi · S8, 176 f
Must see: the road glowing from hut to Lanka, then her face, quiet and sad, as the opinion line is said.
- **A. Plan: the map again (end state) then a portrait window slides up (picked): 13.** First half on the map (glow runs hut to Lanka, medallion turns sad), at "Mere hisaab se" a single arched window rises over the map and holds a half-length Surpanakha looking toward the far fort, plaque "Mere hisaab se". S2 F2 R2 D2 M2 T2 B1.
- B. Map alone, ember at Lanka, hut lamp dims. 13 (old pick). S1 F2 R2 D2 M2 T2 B2. No face; the cost is not shown, only the distance. Rule 19 asks for a face of feeling.
- C. Scales: ember on one pan, hut lamp on the other. 9. S1 F1 R1 D2 M1 T2 B1. A new symbol, too abstract.
- **Why A:** it keeps the callback to frame 0 and adds the human payoff. Dignified, not mocked: eyes level, head up, hands folded low.

### i9 · "रोज़ एक मिनट। कल से बेहतर।" · key: behtar · S9, 104 f
- **Hut at dusk behind the shared EndCard, picked: 11.** Lamp lit, tulsi, five tree silhouettes, low sun, birds going home. Picture sits in the lower 800 px so the EndCard block (y 560 to 1080) stays clear. S2 F1 R2 D2 M1 T1 B2.
- Alternatives: EndCard over the map (10; fourth map use); EndCard over a plain sunset (9; loses the hut as the closing picture).
- **Why:** the hut was the first real place and is where the story started; ending on it is calm. EndCard is the shared one (owner rule 2026-11-02).

---

## Step C. Frame 0 (exact)

Everything is drawn at t = 0, nothing scales in (rule 16; `features.frame0` stays on). Canvas 1080x1920. Layers back to front:

1. **Heaven band** y 36 to 540: smooth honey sky (#F3D08F top to #FCEBC6 at the horizon), sun disc at (840, 500) r 110 with a ring r 230 and 14 faint rays, two swirl-cloud ribbons at left (150, 470) and right (930, 360), five tiny birds near (400, 470).
2. **Sea** on the right: from the horizon (x 480 to 1044) down to y 800, deep teal-blue (#3F7BA6) with cream wave strokes. **Lanka**: an island at (830, 650), about 280 wide: a golden fort with three domes with kalash tips, two small orange flags, ramparts and a gate, a soft warm glow behind it. This is the far end and it is small on purpose.
3. **Land** y 540 to 1884, parchment-wash ground (#E9CB85 to #D9AE67). Scalloped hill mounds in two bands (y 760 and 960) at the left, tree groves (olive-gold greens) on both sides of the road.
4. **Janasthan camp** at (560, 1080): three small terracotta tents, a plum pennant on a pole, one small fire.
5. **The road:** one gold dotted S-curve, 46 dots: hut (390, 1500), up through the camp (560, 1080), across the shore into the sea, ending on the island (830, 650).
6. **Panchavati:** the new hut at (240, 1430), scale 0.8, lamp lit, tulsi pot, five trees behind it. Label tag "Panchavati" under it at (240, 1560).
7. **Ember** (flame, 70 px) at the road start (390, 1480), flickering.
8. **Medallion:** round portrait of Surpanakha (r 130) at top-left (190, 700), gold rim with a lotus-petal ring, mood calm to stern, looking right toward the sea.
9. **Labels** (cream tags with madder border, Palatino bold 54 px): "Panchavati", "Janasthan" (560, 1190), "Lanka" (830, 800, on the sea).
10. **Title plaque** at y 256 to 386: "Gussa kitni door?" (64 px).
11. **Caption tablet** y 124 to 236: the first chunk of the line, already popped. **ALPHAMIND** mark at y 84. **Border** on top.

Sound off, the viewer reads: a hut, a woman's portrait, a long gold road to a tiny golden city across the sea, a question about distance. That is the premise. On "door" the ember leaves the hut and runs the road (about 1.6 s), landing on the fort glow just before the cut.

---

## Step D. Character (the cast acts; there is no host on screen)

The epic look has no narrator character; the story people are the cast. No figure stands still: every one has a gesture or a look on every line.

| shot | who | what they do (mood) |
|---|---|---|
| S0 | Surpanakha (medallion) | eyes move to the fort on "door" (calm to stern) |
| S1 | Ram | sits, breathes, looks up and turns to her as she arrives (calm, gentle) |
| S1 | Surpanakha | walks in slowly, dupatta trails; palm opens on "maangi" (smile to hopeful plead) |
| S2 | Ram | gentle closed-mouth smile, hand on chest (smile) |
| S2 | Lakshman | folds hands, one slow head shake on "diya" (calm to firm, not angry) |
| S3 | Surpanakha | wind-up, lunge (stern to angry, open palm, not a claw) |
| S3 | Sita | steps back to the hut wall, hands folded (calm, a little concern) |
| S3 | Lakshman | steps between, right palm out to stop her, nods at the end (stern) |
| S3 | Ram | turns open palm toward Lakshman on "sikhao" (calm) |
| S4 | Surpanakha | alarmed, hand to cheek, runs right into the trees, dupatta and hair streaming (alarm to hurt) |
| S5 | Khara and band | silhouettes: Khara lifts one hand on "bheje"; the fourteen rise and march |
| S6 | silhouettes | fall as arrows pass; army rises; Khara and Dushan drop |
| S7 | Surpanakha | speaks, one hand raised, palm up; head level (plead to hurt) |
| S7 | Ravan | listens, still body, eyes follow her, brows slowly lower (stern to a little angry) |
| S7 | ministers | heads turn to her one after the other (calm, one stern) |
| S8 | Surpanakha | medallion turns sad; then portrait: slow blink, slow breath, eyes on the far fort (sad, dignified) |
| S9 | lamp, birds, flag | no people; lamp flickers, birds cross the low sun |

**Story-safety rules for every figure** (also in W11): Ram, Lakshman and Sita are calm and human, no halo, no glow on them. Surpanakha is dignified: no fangs, no horns, no grotesque face, no mocking mood. No blood or wounds; the cut is a flash at the edge. Sita is never pointed at and never shown as the cause. Khara's band and the fourteen are plain faceless silhouettes.

---

## Step E. Critique pass

### Round 1
1. **Sound off, can someone guess the point?** Yes: far golden city, long road, hut, her face (S0); place, ask, refusal, rush, run, fourteen, army, court, road again with her face. Pass.
2. **Same layout twice in a row?** Sequence: plan, wide, macro (arches), wide, transform, wide camp, transform, wide court, plan then macro, big-word end. S5 and S6 share the plain: S5 is a low-horizon camp with the frieze in front, S6 is a pulled-back high-horizon field with registers; the camera and the action differ. Pass with a note.
3. **Text over 4 words or small?** Longest plaque is "Gussa kitni door?" (3 words, 64 px); tags and labels 40 to 58 px; caption chunks are 3 to 4 words at 72 px. Pass.
4. **Anything borrowed?** No card or scene from another topic. From the owner's reference we use only the quality bar (flat finish, one warm family, layered silhouettes, birds and flags, beads, armlets, bow and quiver). Our crowns are lotus-tier or matted-hair cones, our tilaks, faces and costumes are our own, and our palace is not the reference's centre-dome-and-two-side-domes layout. Pass.
5. **Too much for one 52 s story?** Within rule 18. S6 is dense, S8 has two beats; both have a cut order. Pass.

**Changes from round 1:**
- Top of the frame was crowded (mark, caption, plaque, medallion). Moved the caption up to y 124 to 236, reserved y 256 to 386 for the plaque, and made the stage start at y 420. The plaque appears only on arrival lines (S1, S5, S7) and on the map lines (S0, S8), not on every line.
- S2: heads in the arches were clipped at the shoulders. Lowered the figure scale (head about 270 px tall, not 330) and gave each arch 468 px width.
- S3: her reaching hand pointed along the line to Sita. Moved Lakshman and Ram between them, kept her hand at least 260 px from anyone, open palm, angled forward-down.
- S4: flash and run direction fixed to the new screen direction (hut left, she flees right).
- S8: the map alone had no face. Added the portrait beat.
- Ember: first draft had the old cross-face on the dot. Removed: a cartoon angry face on "her anger" next to her portrait risks reading as mockery. A plain flame is cleaner.

### Round 2
1. Frame 0 clutter again: medallion (left, y 570 to 830), plaque (y 256 to 386) and the sun do not overlap. Pass.
2. S6 timing: arrows 0.18 to 0.38 of the shot, fall 0.22 to 0.42, army 0.42 to 0.70, leaders 0.74 to 0.92. Matches the syllable share of the line. Pass.
3. S8 mid-line change: a hard cut on "Mere" with the warm dip would be the third dip in 5 s of story; used the rising arch window instead (12 frames), no dip. Pass.
4. Faces: every shot except S5, S6 and S9 has a face moment at 150 px head height or larger. S5 and S6 are silhouettes by rule; S9 has no people. Pass.

Nothing is weak (no line under 10). Weakest are S4 (12), S6 (12) and S9 (11, the EndCard line).

---

## Epic miniature world

This is the reusable sheet. A new epic video chooses: a place palette (W3), a cast (W5), a backdrop recipe (W6), one persistent object, and follows W1, W7, W8, W9.

### W1. The twelve rules of the look
1. **One warm hazy family per place.** Haze Gold = Ram's world and any morning or noon in the forest; Copper Rose = dusk, danger, camps; Indigo Lamp = Lanka, night, courts; Parchment Wash = maps and titles. A video moves through these like a day.
2. **Flat shapes, two tones.** Each shape has a base fill and one shade shape (the side away from the sun and under things) and at most one thin highlight line. Gradients only in the sky and haze, never on people.
3. **Outline only where hands touch.** People and hand-held or sat-on props (bow, throne, hut, boulder, mat) get a 2 px outline in a darker tone of their own fill (about 35% darker, never black). Scenery has no outline.
4. **Full-height people.** In wide shots a figure is 700 to 900 px tall (60 to 80% of the stage). In close shots, a half-length figure with the head 270 px tall. A face that carries a feeling is at least 150 px tall.
5. **Depth by lanes and haze.** Four lanes (below) and every layer behind the actors is mixed toward the horizon colour (far 55%, mid 30%, near 12%), plus one or two soft haze bands between layers.
6. **Light.** One sun, upper right in Haze Gold scenes. No glow on heroes. Glow is for lamps, ember, sun, flash only.
7. **Quiet sky.** The top 420 px holds the mark, the caption tablet and the plaque. The sky, sun, clouds, flag tips and birds live there; no face or key prop goes above y 450.
8. **Always alive.** Every shot has at least 3 ambient movers (flags, birds, leaves, lamp flicker, haze drift, river shimmer, petals). Nothing frozen for more than 0.6 s.
9. **A face moment.** Every shot with people has one readable feeling (9 moods). Armies are silhouettes with none.
10. **Props say who.** Bow and quiver mark the brothers, tulsi and lamp mark Panchavati, the makara throne marks Lanka's court, plum pennants mark Rakshasa camps.
11. **Screen direction.** Ram's world is on the LEFT, Lanka and its people on the RIGHT, journeys run left to right (or bottom-left to top-right on a map). A person arriving from the antagonist's side enters from the right; fleeing back goes right.
12. **Roman Hinglish only** on every label, plaque, tag and caption; never Devanagari. No number on screen that is not in the script.

### W2. Canvas, zones and lanes (1080x1920)
- **Border** occupies the outer 40 px. **Safe picture:** x 40 to 1040.
- **Mark** "ALPHAMIND" centre at y 84 (30 px, letter-spaced, cream #FFF1C9). **Caption tablet** y 124 to 236. **Plaque slot** y 256 to 386. **Stage** y 420 to 1600. **Ground and foreground** y 1600 to 1880: texture only, no faces, no text (phone UI covers it).
- **Lanes** (feet y, figure height `h` in the rig, the same `h` the actor takes):

| lane | feet y | h | use |
|---|---|---|---|
| front | 1590 | 860 (Surpanakha 895) | the person the line is about |
| mid | 1470 | 700 | second and third people, ministers |
| back | 1350 | 560 | silhouettes, far people |
| far | 1260 | 440 | crowds, camps |
| close-up | half-length, head centre y 800, `h` about 1150 to 1230 | | arch portraits |

- Seated figure: use the same `h`; seated height is about 0.64 of standing, so a seated Ram at `h` 700 is about 450 px tall. A matted-hair cone or crown adds about 17% above `h`.
- **Parallax depths** (camera `dx` multiplier): sky 0, sun 0.02, clouds 0.05 (plus slow drift), far silhouettes 0.12, river 0.2, far trees 0.25, mid trees 0.45, ground props 0.7, actors 1.0, foreground trunks 1.25, foreground grass 1.4.

### W3. Palettes (hex)
All text colour is #3A1D10 (deep brown) unless noted. Outline and ink colour #3A1D10. Gold #E2A63A, gold light #F7D77E, gold shade #B7802A in every palette.

**Haze Gold (day, Panchavati, palace days)**
- Sky top #F3D08F, mid #F8DDA6, horizon #FCEBC6. Sun core #FFF3CE, ring #FFE3A0, rays #FFF0C0 at 8%. Cloud #FFF5DD, cloud shade #EBC27C.
- Silhouette ladder (far to near): #EBC58E, #E2B070, #D79B58.
- Ground top #E9C27A, bottom #D49B4F, path #F3D9A0, ground shade #B8832F at 30%.
- Trees (far to near, hazed): #A5AB70, #7F9558, #4E7A4A; leaf shade #35603C; leaf light #8DB064; trunk #7A4A2A, trunk shade #5A3320.
- Hut thatch #D9A85C (shade #B7803A, course lines #8E5C26); bamboo #C58E4A; mud wall #E8C99A; door reed #C9A06A; door cloth #B4432A.
- Stone #F2E1B6 (shade #D2AD6E, dark #A97F3C). River #BAD3C1 with ripples #F1EAD0. Terracotta #C4552A, deep #8F2F1A. Saffron flag #E8742B.

**Copper Rose (dusk, Janasthan, hut at dusk)**
- Sky top #7C557A, mid #D2706A, horizon #F6B26B. Sun #FFD789, ring #FFB864. Clouds #F8B88A at 70%, shade #B7586A.
- Silhouette ladder: #C47E70, #A5605F, #7A4357. Silhouette people fill #4A2B3C; rim line (sunward side only) #7A4A52.
- Ground top #D9965A, bottom #A96640, path #E8B374. Tents #A63F2A, deep #6E2A22; pennants plum #7A2C52; fire and lamp #FFC46B.

**Indigo Lamp (night, Lanka court and skyline)**
- Sky top #1E2250, mid #4B3C7C, horizon #8E5C8A. Moon #FFF1CC. Stars #FFE8AE.
- Wall #4A2B4E, wall lit #7D4660, window night #2B2E63. Columns #D9A94E (lit #F1CF7A, shade #8E6A2A).
- Floor tiles #6A3B55 and #8A506B. Carpet madder #8C2D19 with gold border. Lamp glow #FFD27A. Teal banner #1F6F78, garnet #B5394A.

**Parchment Wash (maps, titles)**
- Paper #F4E2B4, shade #E8CC8E. Land wash #E9CB85, hills #D9AE67. Forest #7F9558 and #4E7A4A. Sea #3F7BA6, deep #2E5F8A, wave stroke #F2E6C4. Road dots gold #E2A63A with outline #8E5C26. Lanka sand #F0D9A0.

**Frame and type colours**: madder #8C2D19, deep madder #6E1F12, caption tablet #FFF3D2, hot-word red #A8261B.

### W4. The ornamental border (always on top)
Outer to inner, total 40 px: madder band 12 px (#8C2D19), gold hairline 3 px, motif band 16 px (deep madder #6E1F12 with cream lotus buds #F6E3B0, one bud every 40 px), gold hairline 3 px, 6 px of the picture's own colour is left as a quiet margin. Four corner rosettes (r 44): madder disc, gold eight-petal lotus, cream centre. The border never changes between shots or palettes; it is the one constant of the look. No inner vignette; a very light paper grain over the whole picture at 12% (the current 22% is too gritty).

### W5. Character design sheet

**Shared head and face template** (keeps the owner-approved look): lotus-shaped head (narrow chin), long lotus eyes with a kajal wing and a double lid line, thin arched brows, a small long nose line, a small mouth, round gold ear rings. Narrow waist (vee torso, waist about 0.5 of shoulder width). Hands: mitten with a thumb and a flat finger block (not a circle). Limbs: **tapered filled shapes** (upper arm and thigh thicker, wrist and ankle thinner), not stroke lines. Armlet ring on every upper arm, bangles on wrists, bare feet with a thin gold anklet line. Jewellery is drawn in gold with tiny red and teal stones.
**Height index** (multiplies `h`): Ram 1.00, Lakshman 0.97, Sita 0.93, Surpanakha 1.04, Ravan 1.10 (shoulders x1.22), minister 0.95.

**Colour sides:** Ayodhya side (Ram, Lakshman, Sita) = saffron, cream, teal, rose and gold. Lanka side (Surpanakha, Ravan, ministers there) = plum, deep teal, garnet and dark gold. The two sides never share a main costume colour, so the picture says who belongs where even in silhouette.

**Costume tiers.** *Vana* (forest) tier: matted-hair headgear, bark-cloth-look dhoti, fewer jewels. *Raja* (court) tier: tall gold crown, silk dhoti, full jewels. Video 29 uses Vana for Ram, Lakshman and Sita. The tier is a `tier` flag on the actor.

**RAM.** Skin sky-blue #6F95B6 (shade #577C9C). Face: gentle, rests at a very soft closed smile. Mark: red teardrop tilak #C8372D with a thin gold crescent under it (our own, not the white-U mark). Hair, Vana: a **tall matted-hair cone** (jata-mukut), one head tall, 5 spiral bands in blue-black #1B1F2E, a gold band at its base (#E2A63A), a tiny gold bead on top, two long locks behind the ears. Raja: a tall gold crown in three lotus-petal tiers with a small ruby and a lotus-bud finial. Upper body: bare chest, a saffron shoulder cloth (#E8912E, edge #B76A1E) across the chest as a diagonal sash, a pearl-and-gold bead necklace in two arcs. Lower: dhoti #F3D98B (bark-cloth fibre lines in Vana) with a centre fall panel #D8A94A, thin gold belt with a red stone. Jewellery: gold armlets with three red dots, wrist bangles, round ear rings. Props: bow in the left hand (dark brown with gold tips and a cream string), quiver on the back with three feathered arrows (flights cream and red). Gestures: open palm (not a pointing finger), hand on chest. Never: halo, glow, a smirk.

**LAKSHMAN.** Skin wheat-gold #D9B07A (shade #BC9058). Broader, a firmer straight brow, steady mouth. Mark: a small red vertical line and dot. Hair, Vana: a **round high bun** (dome, not a cone) with a gold band; Raja: a shorter flat-top gold crown with three petals. Upper: bare chest, a deep-teal sash #2F7C84 (edge #1F5A62), a plain pearl strand. Lower: dhoti orange-ochre #E58A3E with centre panel #C96A24. Props: bow and quiver like Ram's, a sword hilt at the waist, **always sheathed; the blade is never drawn**. Gestures: namaste (folded hands), a stop-palm. Cue: the round bun and the teal sash.

**SITA.** Skin warm fair #E8BC88 (shade #CB9C6A). Longest kajal wing, soft thin brows, tiny nose, a small mouth. Marks: round red bindi with a gold ring, a gold maang-tikka at the parting with a red drop, a tiny gold nose stud. Hair: centre parting, **one long braid** down the back with jasmine flowers (#FFF6E0) at the crown and a gold tassel at the tip; no bun. Upper: short choli #A63A3A with gold edge. Lower: saree #D95B52 with a gold-bordered hem (#E2A63A), the end (pallu) over the left shoulder and hanging. Jewellery: gold choker and a longer pendant necklace, jhumka bell earrings, a stack of five red-and-gold bangles, armlets, anklets. Props: none (a flower at most). Gestures: namaste, hands folded at the chest when she steps back. Never pointed at, no halo, no glow.

**SURPANAKHA.** Skin deep copper #A5614A (shade #874C39). Dignified: strong brows, full rose-red lips (#B5394A), strong chin, **no fangs, no horns, nothing grotesque**. Marks: a thin gold forehead chain along the parting, a tiny dark-gold dot. Hair: loose, very long, black with a garnet sheen (#231520, sheen #4A2030), down to the hips, a thin gold circlet; strands lift in motion. Upper: short deep-teal choli #1F6F78 with gold edge. Lower: a long plum skirt #6A3F7A with a gold hem band. A **long garnet-rose dupatta** #B5394A over one shoulder, an animated cloth (trails behind in the walk and run, falls still in the portrait). Jewellery: heavy gold: a broad collar necklace with red and teal stones, large hoop earrings (larger than Sita's), two armlets each side, stacked bangles, a waist chain. Props: none; her hands do the acting. Silhouette cue: dupatta, loose hair, big hoops. Moods used: smile to hopeful plead, stern, angry (brows and pressed lips only), alarm, hurt, sad. Never: a mocking mood, clawed hands, a wound.

**RAVAN.** Skin slate-plum #4B4668 (shade #373250). Broad, heavy lids, thick brows, a curled moustache. One head (the story rule), with a **crown of ten small gold spires** around a taller central spire with a ruby; large gold ear rings. Upper: bare chest, broad gold shoulder guards and collar, a garnet sash #B5394A, spiked armlets. Lower: garnet dhoti #8E2A33 with a gold border, a gold waist plate. Seated on the makara throne under a chhatra. Mood: stern, slowly a little angry. No multiple heads on screen.

**MINISTERS (mantri).** Skin #B98A5E (variants #B07A52, #C79A68). Plum turban #6A3F7A with a gold stripe and a gold pin (Lanka side), long cream robe (#E9DCC0) with a front tie, shoulder cloth, moustache; one elder with a white beard. Hands folded or held at the belt. Moods: calm, stern.

**KHARA, DUSHAN, THE BAND, THE FOURTEEN, THE ARMY.** Plain faceless silhouettes, fill #4A2B4E to #4A2B3C depending on the palette, rim line on the sunward side. Variants: stand with spear, march (leg swing), crouch (rises), fallen (rotated 84 degrees, sunk 30 px), large (x1.7, for Khara seated on a boulder with a spiked conical helmet and a long spear, and Dushan standing with a mace). Army = registers (rows) of the same silhouette with spear tips and small plum pennants, lighter toward the back by the haze rule.

**Recipe for a new character** (so the sheet grows without a second look): same head template; pick one skin hex; one headgear shape that reads as a silhouette (cone, dome, crown tiers, loose hair, braid, turban); one sash colour from the side palette; one mark (tilak or bindi); one prop; one gesture. Heroes who are human get no halo. Open question 9 asks about gods.

### W6. Backdrop kit (layers, back to front, with parallax depth)

Shared parts (new, W-kit): `Sky` (smooth 3-stop gradient), `SunDisc` (core, ring, 14 rays, slow turn), `SwirlCloud` (Pahari-style S-curved ribbons in cloud colour with a shade line below, not puffs), `Birds` (V of 3 to 5 chevrons, flap every 2 frames, drift 40 px/s), `Haze` (soft horizontal ellipse bands #FFF1C9 at 20%, drift 12 px/s), `Flag` (swallow-tail pennant, flutters), `Dome` (dome with kalash and flag), `Chhatri` (small pavilion), `CuspArch` (the multi-foil arch), `Balustrade` (row of vase-shaped balusters), `LeafTree` (scalloped leaf layers with comma-shaped leaf dabs), `GrassTufts`, `Lamp` (diya).

**Forest clearing (Panchavati, used S1 to S4)**
1. Sky, sun (840, 500 for day; moves with palette), swirl clouds, birds (depth 0 to 0.05)
2. Far hills silhouette y 960 to 1010 (0.12)
3. Godavari: a hazed blue-green ribbon y 1000 to 1040 with 6 cream ripple strokes (0.2)
4. Far tree line, 9 slender trees, hazed green (0.25)
5. Haze band (0.3)
6. The **five great trees** (Pancha-vati, the name means five trees; no labels): two at the left, one centre-back, two at the right, broad scalloped crowns, one with hanging aerial roots (0.45)
7. Ground from y 1010: ochre, a path of light ochre curling from the hut door to the lower right, grass tufts and tiny flowers, pebbles (0.7)
8. Hut, plinth, tulsi, water pot, bow rack, lamp (0.7)
9. Actors in lanes (1.0)
10. Foreground trunks at the edges and leaf frames (1.25), foreground tufts in the bottom 250 px (1.4)
Ambient: leaves sway 1.5 degrees, six petals fall at 20 px/s, birds, river shimmer, lamp flicker, haze drift.

**Hut (parnashala), a reusable prop.** A raised mud plinth (440 x 60, #E8C99A, white chalk dot border); bamboo post frame; woven-mat walls (thin cross-hatch at 25%); a tall hip roof of thatch in five courses, each with a scalloped lower edge and a darker line; a bundle of leaves at the peak; a doorway with a half-raised reed curtain and a warm dark interior (#6A3F2A) that glows when the lamp is lit; a toran of nine mango leaves and marigold dots over the lintel; a diya on a small stand; a water pot (terracotta); Ram's bow and quiver leaning at the wall. A tulsi pot stands in front (a small plinth with a green plant, two tiny flame-like leaves).

**Palace (reusable; used here only as the Lanka skyline in the map and the court window).** 1. Sky and haze. 2. Far spires with orange flags (0.12). 3. Main domes block with kalash tips (0.2). 4. Facade with arcades of cusped arches and two chhatris (0.35), arches are 12% darker than the wall. 5. Terrace with a balustrade (0.6). 6. Floor or steps. 7. Actors. 8. Foreground pillars or lamp posts (1.25). Rules: asymmetry (no centre dome with two matching side domes), the tallest dome at about 55% of the stage, 70 to 90 px flags, 5 to 7 arch niches per facade. Lanka is the same kit in gold on Indigo Lamp.

**Court (Lanka, S7).** 1. Night sky seen through the windows. 2. Back wall in plum with a frieze band y 420 to 470 (gold lotus buds on deep madder). 3. Three cusped-arch windows: the large one behind the throne (x 480 to 920, y 520 to 1150) shows Lanka's golden domes at night and a moon (r 52) at (700, 640); a smaller one at the left (x 70 to 300) shows swirl clouds. 4. Columns with lotus capitals and gold bands (x 330, 1010, at the edges 40 and 1040 at depth 1.25). 5. Three hanging lamps on chains (x 200, 540, 880, y 440 to 560) with flicker and a gentle 2 degree swing. 6. Dais with three steps and the **makara throne** (x 540 to 860): tall arched back, makara heads at the arch ends, madder lining; a gold chhatra with fringe above it (top at y 480). 7. Chequer floor in perspective, a red carpet runner with a gold border from the dais to the bottom centre. 8. Actors in lanes. 9. Foreground column pair.

**Camp (Janasthan, S5 and S6).** Sky Copper Rose with a big low sun at (260, 980) r 150 and a very large soft glow; far hills y 930 to 1000; far registers; mid tents (three, terracotta with plum pennants, base y 1200, 230 to 300 px tall); Khara's boulder at (760, 1330); dusty ground with tracks; dust motes drifting left; a small fire; banners rippling.

**Road scene (reusable for journeys).** Sky and sun; far hills; tree rows on both sides converging; the road as a ribbon in perspective (#F3D9A0, pebble dots, edge stones); shrubs and stones; actors on lanes along the road; foreground grass. Used by later stories, not by video 29.

**Map (S0 and S8).** The painted bird's-eye map (see frame 0): heaven band, sea with scale-wave strokes and the island fort, land wash with scalloped mounds and tree groves, camp, hut, the S-curve gold road of 46 dots, medallion, tags. Near = bottom-left, far = top-right, so the road rises into the distance. The same drawing for S0 and S8.

**Arch window (portrait frame, S2 and S8).** A cusped (ogee) arch panel with a cream-gold sill; inside, a hazed painting of the place; the figure is clipped to the arch. Two arches at 468 px width (S2) or one at 600 px (S8).

### W7. Type, plaque, tags
- **Caption tablet:** Palatino bold 72 px, deep brown #3A1D10, the word being spoken in hot red #A8261B with a thin gold underline; cream tablet #FFF3D2 at 96% with a 4 px madder outer line and a 2 px gold inner line, corner radius 26, tiny gold lotus-bud finials at left and right ends; soft shadow 0 8 18 #3A1D1033. Position y 124 to 236. Max 4 words per chunk (the engine's `chunkWords`).
- **Place plaque:** 620 x 130 at x 230, y 256: a cream tablet with a three-lobed arch top and a madder border. Place name Palatino bold 62 px. Under it a track of three small lamp nodes (hut, tent, fort) joined by a gold dotted line; the current node is gold with the ember on it. On arrival the plaque drops in over 8 frames, the ember hops from the old node to the new one (a 0.35 s arc) when the story moves.
- **Name tag** (Khara, Dushan): cream tablet 150 x 56 hanging from two thin strings above the silhouette's head, 40 px bold.
- **Map tags:** cream tablets with a madder border, 54 to 58 px bold.
- Never below 40 px. Text never sits on a face.

### W8. Motion rules
1. Gestures ease in 0.4 to 0.6 s (ease in-out), no squash and stretch except a 0.92 wind-up before a lunge.
2. Breathing 2.5 px, blink every 3 to 4 s, eyes move to the thing they look at before the head.
3. The camera is slow: push 3 to 7%, or drift up to 40 px; a punch only on a story beat. Parallax uses the W2 depths.
4. Cloth is cause and effect: the dupatta trails while she moves and settles over 0.5 s after she stops.
5. A beat gets an anticipation (0.2 s) before the action and 0.3 s of rest after it.
6. Silhouette groups move with a stagger (0.07 s per figure), never all at once.
7. Light moves only for a reason: the ember, a lamp, the flash.
8. Cut: a 6-frame dip to warm black #2A0F08 at 80% (not pure black), never on line 0. Mid-line changes use a rising window or a slide, never a second dip.
9. Ambient movers per palette: Haze Gold: leaves, petals, birds, river, lamp. Copper Rose: banners, dust motes, fire, birds. Indigo Lamp: lamp swing and flicker, stars twinkle. Parchment: ember flicker, waves slide 12 px/s, sun rays turn 1 degree/s.

### W9. Shot-level conventions
- Frame 0 of line 0 is the finished cover. Each later shot's first frame is also complete (no scale-in of the world).
- A shot has one hero, one supporting, the rest is world. No more than five figures in a shot.
- Where the story names a place, the plaque appears and the ember hops. Opinion lines carry the plaque "Mere hisaab se" (PRINCIPLES 6).
- The shared EndCard is the last shot's overlay: the picture leaves y 560 to 1080 clear.

### W10. How to reuse this for the next epic story
1. Pick palettes per place from W3 (add one family only if needed, and add it here).
2. Cast from W5; add characters by the recipe; keep heroes without halo.
3. Build the backdrops from W6 and add a new recipe here when you add a place type (mountain, ashram, ghat, battlefield).
4. Pick one persistent object that carries the video's one idea (here the ember); add a place plaque only if the story walks through places.
5. Block the shots on lanes, W11 safety rules, and the screen direction rule.
6. Write "New to build" for anything the engine cannot do and extend this sheet.

### W11. Story-safety rules (always)
- Ram, Lakshman, Sita: calm, human, no halo, no glow.
- A woman who is a villain in the story is still dignified: no fangs, no mocking, no caricature.
- No blood, no wounds, no weapon strike on screen; a cut is a flash at the frame edge; fallen silhouettes are plain.
- A woman is never pointed at as the cause; hands are open palms.
- Armies and groups of fighters are faceless silhouettes.
- All text Roman Hinglish; no invented numbers.
- No copied characters, poses or watermarks from anyone's work.

---

## New to build (ordered; S small, M medium, L large)

What the engine **can already do** and stays: 6 characters and 9 moods, 11 poses, walk and run cycles, look direction, `Par` parallax, camera push, drift and punch, the 7-frame dip (colour to change), route map points, `Sil` silhouettes, `Glow`.

1. [S] **Palette and style data.** Add the four palettes (W3) to `style.ts` as `times` (day, dusk, night, map) and the new character colours. Edit `miniature` in place (the old test mp4 stays in `creative/graphics-upgrade`). Add pal keys: haze, sun, plum, teal, madder, cream.
2. [S] **Frame layer.** New border (W4); caption tablet v2; move the mark to y 84 and the caption to y 124; paper grain 12%.
3. [S] **Plaque, name tag and map tag** components (W7), including the ember hop between plaque nodes.
4. [M] **Sky kit:** `Sky` smooth gradient, `SunDisc` with rays, `SwirlCloud`, `Birds`, `Haze`, `Flag`.
5. [L] **Actor drawing upgrade** (the biggest visible gain). Keep the rig joints and the pose table; change the drawing: tapered limbs with sleeves, armlet and bangle; mitten hands with a thumb; dhoti with a centre fall panel and a belt; feet with anklet; shoulder-cloth sash; per-character jewellery sets; per-character headgear (jata cone, round bun, lotus-tier crown, ten-spire crown, turban, loose hair, braid); tilak, bindi, maang-tikka; kajal wing and double lid line on the lotus eye; proportions to W5; costume `tier` flag; Surpanakha's dupatta as an animated cloth; hair strands that move.
6. [M] **New poses and hand shapes:** `sit-cross` (replaces the blob seat), `namaste` (the `fold` target with a palms-together hand), `chest` (right hand on the chest), `stop-palm`, `bow-hold` (left hand grips the bow), a `lunge` with an open palm and a head-up face, `run` with hand-to-cheek and a flying dupatta.
7. [M] **Props:** bow, quiver with feathered arrows, an arrow planted upright, deerskin mat, boulder seat, tulsi pot, diya, water pot, bow rack, chhatra, makara throne, hanging lamp, pennant pole, spear, mace.
8. [L] **Scenes** (in this order, each reuses earlier parts): `LeafTree` and `GrassTufts`; the Hut v2 and the clearing (S1, S3, S4, S9); the arch window (S2, S8); the Camp (S5, S6); the Court (S7); the Lanka skyline (map and court window); the painted Map v2 with the medallion (S0, S8).
9. [S] **Ember:** flame shape, flicker, trail, travel along the road with a glow; replaces the cross-face dot.
10. [M] **Silhouette kit v2:** crouch-to-rise, march, fallen, large variants; the army in registers; the arrow volley with feathered flights and planted arrows.
11. [S] **Ambient loops** per palette (W8 item 9).
12. [S] **Cut colour** (warm dip) and the **rising window** for the mid-line change in S8.
13. [S] **Check:** render one still per shot first and compare with this sheet before a full render (one render at a time on this 16 GB Mac). Then the audit, the frame review and the shared EndCard.

---

## Open questions

1. **Matted-hair cone (Vana tier) or gold crown for Ram and Lakshman in the forest?** The story text has them in forest dress with matted hair, so the plan uses a tall hair cone with a gold band (it keeps the tall cone silhouette the owner liked in the reference). The gold lotus-tier crown is kept for the Raja tier (palace stories). If the owner wants crowns in the forest too, it is a one-flag change (`tier`).
2. **Screen direction flipped from the old build** (hut now on the left, she enters from the right and flees right, flash on the left). This is a reusable rule (W1 item 11). Confirm.
3. **Ember is a plain flame, not a face.** The old cross-face is gone. Confirm.
4. **No host character (Mitra) in the epic look.** The old plan had Mitra docked bottom-left; the epic build has none and the story people act instead. Confirm.
5. **Ravan has one head and a ten-spire crown** (calm court scene, no multiple heads). Confirm, or ask for the ten heads later in a different story.
6. **Plaque instead of the slim route strip** on story lines. Confirm.
7. **Shared EndCard.** The epic engine currently draws its own end text in the last shot. The final cut must use the shared EndCard. Who wires the epic video into it? The plan only leaves the area y 560 to 1080 clear.
8. **Sound effects.** A swish for the flash, whooshes for the arrows and soft thuds would help S4 and S6. The `sfx` flag is not decided by me; suggest it for the day's plan.
9. **Gods and divine beings** (Hanuman, Vishnu, Shiva, Krishna). The no-halo rule is for human heroes. Do gods get a soft aura or a plain look? Needed before the first Puranas video.
10. **Border colour for night.** The border is constant madder. Keep it constant (plan) or tint the motif band blue for night palettes?
11. **Palatino** is a Mac system font. Fine for this Mac; if the render ever runs elsewhere the fallback is Georgia.
12. **Verses and Sanskrit** are not drawn anywhere in this video. If a later epic story shows a verse, it stays Roman Hinglish (rule 2).
