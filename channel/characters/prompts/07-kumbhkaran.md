# Prompt 07: KUMBHKARAN (paste 00-shared-preamble.md first, then this)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

## Character: Kumbhakaran

Name: Kumbhakarna in the registry and the story; code and file names use Kumbhkaran (`Kumbhkaran`, `drafts/kumbhkaran/`). Story role: Ravana's giant brother, asleep for months, woken by Ravana for the war. Priority 2 in the not-built list (REGISTRY.md). Status today: not built, no approved look.

### 1. Analysis of the references (study only; our own design)

Sources:
- `channel/characters/refs/cast-2026-11-16/kumbhkaran-standing.png` (MAIN DESIGN SOURCE: standing, three-quarter view facing right, trident in the left hand, right fist raised).
- `channel/characters/refs/cast-2026-11-16/kumbhkaran-lying.png` (BODY MASS AND SIZE ONLY: lying on his side, head to the left, legs stretched right).

Owner notes (MUST KEEP): Kumbhakaran has a BIG, FAT BELLY and is VERY LARGE in size, much bigger than the other characters. The render must read as giant and heavy.

What the standing reference shows (rough, from one frame; proportions are estimates):
- Height: crown tip to sole = 100 units (H). Head (crown base to chin) about 14 units. Head is SMALL against the body: about 7 heads tall overall, with the crown on top.
- Belly: the biggest single shape. A round, heavy belly that pushes forward and out over the dhoti. It is WIDER than the shoulders. Belly spans about 40 to 58 units from the top.
- Chest: broad, sloping into the belly. Shoulders about 36 units wide, narrower than the belly.
- Arms: thick, not thin. Upper arm about 11 to 13 units wide, forearm about 9 to 10. Gold armlets (2 bands) on the upper arm and one on the forearm.
- Legs: short and thick, like stumps under a huge torso. Thigh about 15 to 17 units wide, calf about 13, ankle about 8. Legs are about 28 units long (hip to sole). Feet wide-set, flat, toes forward.
- Head details: grey skin, one heavy brow ridge, a hooked nose that points forward, a thick dark moustache with drooping ends, a closed firm mouth with a small tooth shown. Long dark hair pulled back to the shoulder. A big gold earring ring with a red centre dot at the ear.
- Crown: 5 gold tiers, stepped, with small green, red and teal jewels. Small red flag or leaf at the back (viewer's left). The flag is small; do not make it a big fan.
- Neck: short and thick, with a dotted gold necklace.
- Sash: a rust-brown strap from the figure's left shoulder across the chest and over the belly to the right hip, ending in a tassel.
- Dhoti: mustard gold, wide, falling to about 78 units. Repeating dot pattern in V rows (cream). Red hem edge. A red triangle of cloth hangs down in front between the legs from the belt.
- Belt: gold band with dots, sitting just under the belly (about 56 to 58 units).
- Trident: held in the left hand at the side. Three tines at the top (about 41 units from the top), butt at about 69 units. Tines: centre prong tall, side prongs angled out. Shaft is thin (about 0.8 unit). Trident is about 28 units long, about a quarter of his height. It reads at small size because the tines are bold.
- Raised right arm: elbow bent out to the side, fist at about crown-to-chin height beside the head.

What the lying reference shows (mass and size only):
- Torso is huge compared with the head. Head is small and sits at the far left, on the floor level.
- The belly drapes down and out toward the floor. The mass sits low and heavy.
- Top arm lies across the belly. Legs are long and stretched to the right, with thick thighs and calves.
- Use this only to check that the sleeping body is still giant and heavy. Do not copy the pose.

Rough colours (hex, eyeballed from the standing still; check with a colour picker if you can):
- Skin base grey-blue `#7C8187`; skin shade `#565B62`; skin highlight `#9AA0A6`.
- Gold `#E2B84A`; dark gold `#9C7324`.
- Dhoti mustard `#D9B554`; dhoti shade `#A9822F`; dot pattern cream `#FFF4D6`.
- Red hem and flag `#B9382B`.
- Sash rust `#8E4B2A`; sash shade `#5E2E18`.
- Jewels: red `#C0392B`, green `#2E9A6A`, teal `#5FC9D6`.
- Outline ink dark brown `#2B2118`.
- Pale rim light `#F3E3B5`. Warm back-glow `#E8C77A` at about 35 percent.

What is UNCLEAR (say so in the report; do not guess silently):
- Exact proportions: all numbers above are eyeballed from one frame. The lying still has no clear height scale.
- Exact trident head shape: three tines, the side ones angled out. Our version may differ slightly.
- The raised fist: the arm length and where the elbow sits are not fully clear.
- Foot shape: the reference feet are dark and simple; ours should be mitten-like simple feet, not a copy.
- Eye: the reference eye is open. The soft rule (feedback-flat-vector-graphics, 2026-11-13) says closed-eye faces. Decide with the owner; default to a closed-eye soft face with heavy brow and mouth to show the stern mood.

### 2. Size and scale (the owner's main note)

Use H = 100 units (crown tip to sole) in the code. Make it a named constant so the scale can be changed in one place.

Scale rule:
- Kumbhakaran stands at least 1.5 times the height of Ravana (same frame, same camera) and about 1.6 times a normal adult. Use the Ravana figure in `channel/studio/src/soft/Ravana.tsx` (read only) as the scale check in the sheet.
- His belly is at about the chest height of Ravana when both stand in one frame. Shoulders are about 2 times Ravana's shoulder width.
- Head stays small: about 14 units tall on a 100-unit figure. Do not enlarge the head to match the body. Heavy body, small head = giant feel.

Key sizes (units of H):
- Crown: tiers from base at y=13 to tip at y=0; 5 tiers; base width about 13 units.
- Head: crown base to chin = 14 (chin at y=27). Head width ear to nose about 15.
- Neck: 9 wide, 3 tall (y 27 to 31).
- Shoulders: width 36, shoulder line at y=32.
- Belly: width 48 (wider than shoulders), centre at y=49, top at y=40, bottom at y=58. Pushes forward about 14 units past the chest.
- Chest depth at the nipple line: 26.
- Belt: y=57, width 42.
- Dhoti: from belt (y=57) to hem (y=78), width 42 at the hem, slightly wider at the knees.
- Arms (hanging side): upper arm 13 long, forearm 12, hand 6 long. Arm width 11 at shoulder, 10 at elbow, 7 at wrist. Hand is a mitten, 8 wide.
- Legs: hip at y=72, knee at y=85, ankle at y=94, sole at y=100. Thigh width 16, calf 13, ankle 8.
- Feet: 14 units long, 5 units high, toes forward. Feet set 30 units apart (wide stance).
- Trident: tines top at y=41, tine head 7 long, butt at y=69, shaft 0.8 wide.
- Ground shadow: wide dark ellipse about 80 units wide, under both feet. It helps the figure feel heavy.

Camera and framing for the hero still: the figure fills most of the frame height, feet on the bottom third. Optional: low camera (look up at him) to add giant feel. Do not crop the belly or the trident.

### 3. Exact visual spec

Body (the big mass):
- Torso as one large soft shape: broad chest sloping into the belly. Belly is the widest part and must read at a glance as a big round fat belly, with a soft fold line at its lower edge and a navel dot.
- Shade the belly with one darker side (lower right, away from the light) so it has volume.
- Chest: a slight pec curve and a few chest hair lines, kept faint so the face and belly stay the focus.
- Limbs: tapered segments, never equal-width sticks. Show the elbow and knee bends with a curve. Each limb gets a darker shade on one side (quality bar, item 1).
- Ring joints (kit) at shoulder, elbow, wrist, hip, knee, ankle. Gold armlets on upper arm (2 bands) and forearm (1 band), drawn over the ring joint at the elbow.
- Hands: mitten shape with a clear grip. The left hand grips the trident shaft.
- Feet: flat on the ground, both soles touching the shadow. No floating legs.

Head and face (Kumbhakaran, side three-quarter facing right):
- Grey skin, round wide jaw, pronounced hooked nose pointing forward.
- Heavy single brow ridge over a half-closed or closed eye (see UNCLEAR, eye).
- Thick moustache with drooping ends. Closed firm mouth; a small tooth may show.
- Long dark hair pulled back, falling to the shoulder; small top-knot under the crown.
- Gold earring: ring with red dot, at the ear. Keep it small so it does not cover the jaw.
- Face must be readable at 250 px: brow and mouth carry the mood, not fine detail.

Crown:
- 5 gold tiers, stepped, with 2 or 3 sizes of jewel dots (green, red, teal).
- Small red flag or leaf at the back (viewer's left). Keep it small.
- Crown must not cover the brow or the eye.

Costume:
- Dhoti: mustard gold, wide, falling to the knees. Repeating V-row dot pattern (cream), 2 sizes of dots. Fold lines from the belt down the front (3 to 4 soft curves) so the cloth reads as cloth.
- Red hem edge with a short fringe (quality bar, item 5).
- Red triangle of cloth hanging between the legs from the belt, drawn as one soft shape with the same fold lines.
- Belt: gold band with dots, sits under the belly. Do not cover the belly with a flat band.
- Necklace: dotted gold strand at the neck.
- Sash: rust-brown strap from the left shoulder across the chest and over the belly to the right hip, with a small gold tassel at the end. Give it a dotted gold edge. Own treatment only.

Trident (standing):
- Held in the left hand, shaft down, tines up. Tines at about 41 units from the top; butt at 69.
- Centre tine tall, the two side tines angled out, all three with small barbs or a crossbar. Bold enough to read at 60 px.
- Shaft thin, gold-brown, with one grip wrap at the hand.
- Never cover the grip hand or the face with the trident.

Raised arm (standing):
- Right arm bent at the elbow, out to the side, fist at about crown-to-chin height beside the head.
- Gold armlet on upper arm; forearm band near the wrist.

### 4. Palette (map onto MannPal fields)

Use a new palette `KUMBH_PAL: MannPal` (not an edit of MANN_PAL or RAVANA_PAL):
- fur (skin base): `#7C8187`; furDk (skin shade): `#565B62`
- face: `#8E949A`; faceDk: `#6A7077`
- ink (outline): `#2B2118`
- cloth (dhoti): `#D9B554`; clothDk: `#A9822F`
- gold: `#E2B84A`; goldDk: `#9C7324`
- red: `#B9382B`
- green (jewel): `#2E9A6A`
- white (dot pattern): `#FFF4D6`
- rim: `#F3E3B5`; glow: `#E8C77A`
- leaf (flag): `#B9382B` (same as red); bark (trident shaft): `#6B4426`
- Teal jewel `#5FC9D6` is an extra; add as a jewel colour in the crown helper only.
- Sash: rust `#8E4B2A`, shade `#5E2E18` (add as extra, not in MannPal).

Keep contrast: the grey body needs the gold and mustard to pop. Do not use grey for the dhoti.

### 5. Poses

1. STAND WITH TRIDENT (main pose, three-quarter facing right): feet wide, belly forward, raised right fist, trident in left hand. Mood: stern, hungry. Idle: slow breath (belly rises and falls by about 1 unit), tiny sway of the crown flag.
2. ASLEEP, ON HIS SIDE (second pose, body mass check): lying on his side, head to the left on the ground, belly draped down and out, top arm across the belly, top leg straight out to the right, bottom leg bent. Eyes closed, mouth slightly open, crown slid a little to one side. Idle: slow breath, belly rises and falls.
3. Optional front stance for the sheet (not required): front view, both arms down, trident in left hand, to show the width of the belly from the front.

Do not add other poses unless the owner asks.

### 6. Variants and moods

- Face moods (use the kit's Mood where it fits): stern (default), angry, sad, joy, sleep. The sleep face is for the asleep pose only.
- No alternate costumes in this sample.

### 7. What must NOT change

- Do not edit soft/SoftPuppet.tsx, soft/Ravana.tsx, soft/Hanuman.tsx, soft/Garuda.tsx, soft/Vanara.tsx or any published still or film. Read them only, for the scale check and for kit patterns.
- Mannequin.tsx: only extend it, all new options opt-in. Old shots (any still or film already published) must stay pixel-identical: md5 before and after the change.
- Do not redraw any character with status `approved`.
- Do not copy the reference characters, poses, dhoti pattern or sash design from the Maya reference or the cast reference. Our own design, built from generic motifs.
- Do not let the crown, earring, flag, or trident cover the face, the grip hand or the hook of the nose.
- Do not make the head bigger to fit the body. The body is the giant; the head stays small.
- Do not make the limbs thin. Thighs and arms are fat, not sticks.
- Do not change the scale constant H = 100 or the belly width without noting the change in the report.

### 8. Render output

Stills (save all in `channel/characters/drafts/kumbhkaran/`):
- `sheet.png`: all poses and faces, labelled. Show BOTH versions: outline and no-outline side by side. Include the Ravana figure at the same scale as a scale check.
- `front.png`: standing front view, with outline (the hero for the registry).
- `small-250px.png`: standing figure at 250 px tall, outline version.
- `silhouette.png`: standing silhouette only, flat colour, to check that the belly, the trident and the crown read as one shape.
- `asleep.png`: asleep on his side, with outline.

Code file: `channel/studio/src/soft/cast/Kumbhkaran.tsx`, exporting a React component `Kumbhkaran` with props at least: `x`, `y`, `s` (scale), `flip`, `f` (frame), `pose` (`'stand' | 'asleep'`), `mood`, `outline` (default true), `pal` (partial override). Import the kit as `../Mannequin` and `../Ravana` only for the scale check in the test file. Create the `soft/cast/` folder if it does not exist. Note: the existing characters sit directly in `soft/`; the caller asked for `soft/cast/`, so keep that path and say so in the report.

Test file (optional, new): `channel/studio/src/soft/cast/KumbhkaranTest.tsx` with a still-only composition, for the sheet renders. Do not add it to Root.tsx; the owner will say when to register it.

Registry row (add to REGISTRY.md, status `draft`):
- Name: Kumbhakarna (code: Kumbhkaran)
- Kind: giant, rig: Mannequin kit (new `Kumbhkaran` component)
- Status: draft (2026-11-16 sample; owner has not said yes)
- Code: `soft/cast/Kumbhkaran.tsx : Kumbhkaran`
- Stills: `channel/characters/drafts/kumbhkaran/` (sheet.png, front.png, small-250px.png, silhouette.png, asleep.png)
- Used in: not used by any film yet (Ravana's end film planned; Kumbhakarna waking scene)
- Remove him from the not-built list in the same change, or mark him as built with a link to the row.

### 9. Checks before reporting (from the quality bar)

1. Look at the outline sheet AND the no-outline sheet after the last change.
2. Check the figure at 250 px and as a silhouette.
3. Compare with the Maya reference side by side: belly weight, limb thickness, crown richness.
4. Check the scale: is he clearly bigger than Ravana in the sheet? If not, fix H or the body widths.
5. Check the belly: is it the widest shape and does it read as fat at a glance?
6. Give the md5 check result for the old stills (any still in channel/characters/drafts/ruled as published).
7. Honest report: list the weakest parts in plain words (for example: face at 250 px, trident tine shape, feet). Do not say "done" until 1 to 6 are done.
