# Prompt 09: THE PUBLIC (paste this whole file as the prompt)

## Shared preamble

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

## Character set: The public

### What this is
Ordinary village people, not gods or kings. Four people, one shared look, from the scene in `channel/characters/refs/cast-2026-11-16/public.png`. The reference is a village evening: two drummers standing at a fire, people sitting under a thatched hut and under trees with red flowers. We build the PEOPLE only (no hut, no fire, no trees in this job).

Hard limits for this set:
- NO crowns, NO divine marks, NO halos, NO tiered temple crowns, NO peacock or jewel crowns. Headband = plain cloth wrap only.
- No weapons. The drum is the only prop (for the young man).
- Ordinary, warm, humble. Not heroic poses.

Reference is study only. Our own design. Do not copy the reference's pixels or its exact shapes.

### Look (the set)
- Flat, warm, village-painting look: solid colour fills, a clear form shadow on one side of each limb, a soft warm glow around the figure (the reference has a warm halo; ours via the Fx glow layer).
- Outline: the reference has a thin dark-brown outline. Our default is the soft style rule (no outlines, round pastel). Build BOTH: `outline={true}` (dark brown outline, same width on every part) and `outline={false}`. The owner decides which is final.
- Gold round earring on every person: a ring with a red centre dot. This is the set's signature. Keep it on all four.

### Shared proportions (eyeballed from the reference, rough)
- Standing figure (young man): head about 1/4 of total height (puppet-style big head, like the reference). Shoulders about 2 head widths wide. Legs short (about 40% of height). Limbs tapered: upper arm thicker than forearm, thigh thicker than shin.
- Seated figures (elder man, elder woman, young woman): head top to seat about 1 head + torso. Seat cushion is a flat low oval under them.
- Head in PROFILE, facing right (three of four). Use the human profile head from the kit: strong nose, a small mouth, a round ear hidden behind hair, a round gold earring under the ear. Front view is NOT needed for this set; if the kit gives one, leave it unused for now.

### Shared palette (eyeballed by eye, NOT pixel-sampled; PIL was not installed, so treat these as rough. Confirm against the reference by eye and adjust)
| Use | Hex (rough) |
|---|---|
| Skin, light / mid / shadow | #B57F52 / #A56E45 / #8A5A36 |
| Hair dark / hair highlight | #2A1F18 / #4A372A |
| White cloth (dhoti, cushion) / cloth shadow | #EFE8D6 / #CFC3A3 |
| Gold (earring, armlets, bangles, bands) / gold light / gold shadow | #D9A441 / #F0CD6E / #A87A2C |
| Red centre of earring, red edge, red sash | #B8322A / #B8402E / #8E2E22 |
| Young man headband (yellow cloth) | #E2B84E |
| Green (dhoti edge, sash tassel, mat edge) | #5E9A4A (mat #4E8A4A, dark #386B36) |
| Elder woman garment, yellow-ochre / shadow | #C9A24F / #9C7838 |
| Young woman garment, red-orange with yellow edge | #C4502E, edge #E0B24A |
| Drum body / lacing / end caps | #B8703F / #F4EEDC / #E6D9B8 |
| Outline (when on) | #2B1A10 |
| Rim light (pale warm) | #F6E2B8 |
| Back glow (warm, low opacity) | #C98A3E |

### Spec: four people

#### 1. Young man (kind `young-man`) — the drummer
- Head: profile facing right. Short sharp nose, thin brow, almond eye (see FACES below), firm mouth, a thin dark moustache line (keep it small; drop it if it reads as a face mark at 250 px).
- Headband: a thick yellow cloth wrap (#E2B84E, light #F0CD6E) around the top of the head, with a visible fold and a darker shadow underneath.
- Hair: long, dark, down past the ear, falling to the shoulder, with a clear single shape (not many strands).
- Ear and earring: round gold earring with red centre and a small drop underneath.
- Neck: a beaded collar (cream/gold dots in one row) across the base of the neck.
- Body: bare chest, shoulders broad. A diagonal sash (gold/ochre band) runs from the left shoulder to the right hip.
- Arms: upper arms with a gold armlet (one band each); elbows bent; hands are mittens on the drum.
- Drum: tan body (#B8703F) with white zig-zag lacing and cream end caps, held at the waist with both hands. Drum sits across the front of the hips, slightly angled.
- Lower body: white dhoti (short, knee-length) with a yellow waistband (dot row) and a green edge along the bottom. A green tassel hangs down the front centre.
- Legs: bare, tapered, feet apart (stance), gold ankle bands, simple feet.
- Pose: standing, slight weight shift, body 3/4 turned to the right, head in profile.

#### 2. Young woman (kind `young-woman`)
- Head: profile facing right. Calm face, eye almond, small mouth, a fine brow.
- Hair: dark, pulled back, one long single braid hanging down the back to below the waist. The braid is the key shape: keep it as one clean ribbon with 2-3 darker bands.
- Ear and earring: round gold earring with red centre and a longer drop.
- Neck: gold beaded necklace (one row of round beads).
- Garment: red-orange (#C4502E) wrap over the shoulder, yellow (#E0B24A) border on the edge, a small yellow-gold blouse at the chest. Fold lines on the cloth, one repeating dot pattern on the border (not a flat band).
- Arms: hands clasped at the chest, forearms crossed in front, one gold bangle on each wrist.
- Seat: sitting on a red-and-green mat (flat low oval) with the legs folded under the garment.
- Pose: seated, upright, head turned to the right in profile.

#### 3. Elder man (kind `elder-man`)
- Head: profile facing right. Lined face: a clear brow line, deep eye corner, a short white beard with a few curved lines, a small mouth under the beard.
- Hair: white, long, swept back from the forehead and falling behind the ear to the shoulder. One simple shape, not many locks.
- Ear and earring: round gold earring with red centre ONLY (no drop), like the reference.
- Body: bare chest (older, slightly rounder), a white diagonal sash over the chest from the right shoulder to the left hip (cream-white, with a thin gold edge).
- Arms: forearms crossed at the chest, hands folded (mittens); a gold armlet on the upper arm of the arm nearest the viewer.
- Seat: sitting on a cream cushion (oval) with a red edge (#8E2E22), under a thatch roof (the roof is NOT in this job; just the cushion).
- Lower body: white dhoti, simple, folded at the knees.
- Pose: seated, upright, slight forward lean, head in profile facing right.

#### 4. Elder woman (kind `elder-woman`)
- Head: profile facing right. Gentle face: fine brow, small eye with a soft lid line, a calm closed or half-closed mouth.
- Hair: dark, long, straight down the back to the hip. Parted in the middle at the front. Keep it as one clean shape (a few darker bands, not many strands). Hair is dark, not grey, so she reads apart from the elder man.
- Ear and earring: round gold earring with red centre and a short drop.
- Neck: a gold necklace (a thin chain with one bead).
- Garment: yellow-ochre (#C9A24F, shadow #9C7838) long garment falling to the seat, with a RED bodice (#B8402E) under a green-edged shoulder cloth (#5E9A4A edge). A repeating fold pattern on the garment (not flat).
- Arms: hands folded at the chest, two gold bangles on each wrist, one armlet on each upper arm.
- Seat: sitting on a yellow-green cushion (oval) with a green edge.
- Pose: seated, upright, head in profile facing right.

### Poses (summary)
| Kind | Pose | Head | Hands | Prop / seat |
|---|---|---|---|---|
| young-man | stand, 3/4 turn, weight on one foot | profile right | on drum at waist | drum (tan, white lacing) |
| young-woman | sit, upright | profile right | clasped at chest | red-green mat |
| elder-man | sit, slight forward lean | profile right | folded at chest | cream cushion, red edge |
| elder-woman | sit, upright | profile right | folded at chest | yellow-green cushion, green edge |

Idle animation (small): a slow breath (chest rises 2-3%), blink (only if the face allows; see FACES), and for the young man a tiny drum hit (hand moves 3 px up and back once every 1.2 s). Keep idle motion very small.

### Faces and moods
- Moods to support in the kit: calm (default), wonder, joy, sad. Keep the set to these four for now. No shouting, no anger (not in this scene).
- Mood is shown with brow and mouth, not detail. Must read at 250 px.
- CONFLICT TO RESOLVE (see UNCLEAR): the soft-style rule says closed-eye faces, but the reference has small OPEN eyes with a glance. Default for this set: small open almond eye with a clear brow, because the people are looking at things (the fire, each other). Closed-eye version as an option. Ask the owner before final.

### What must NOT change (the signature of this set)
1. The round gold earring with red centre on all four (the signature).
2. Young man: yellow headband, drum at waist, white dhoti with green edge.
3. Young woman: one long braid, red-orange garment with yellow edge.
4. Elder man: white hair and white beard (the only white-haired figure).
5. Elder woman: long dark straight hair (not braid), yellow-ochre garment with red bodice.
6. Skin in the same warm tan family for all four (no fair/dark change between them, except small shade).
7. All four: ordinary people. NO crown, NO divine marks, NO halo, NO weapon.

### Ornament rules
- Dot rows and borders in 2 or 3 sizes, never on the face, the hands or the drum face.
- Keep the face clean: no ornament over the eye, mouth, or hair edge.
- Fabric: one fold line pattern per garment, not a flat colour; hem fringe on the young woman's garment and the elder woman's garment.
- Limbs: tapered, darker shade on one side (volume). Ring joints at shoulder, elbow, wrist, knee (small dot in a circle) per kit.

### Render output (stills only; NO video)
Folder: `channel/characters/drafts/public/`
- `sheet.png` — all four people, labelled (name under each), in a row, on a plain warm-brown ground. Show BOTH looks: row 1 with outline (`outline={true}`), row 2 without outline (`outline={false}`).
- `small-250px.png` — the four at about 250 px tall, same row, to check readability.
- `silhouette.png` — the four as solid silhouettes (one colour, no detail), to check the shape reads (braid, dhoti, drum, seated shapes).

Code file: `channel/studio/src/soft/cast/Public.tsx` (folder `soft/cast/` is new; create it). Export a component named `Public` with props:
- `kind: "young-man" | "young-woman" | "elder-man" | "elder-woman"` (required)
- `mood?: "calm" | "wonder" | "joy" | "sad"` (default `calm`)
- `outline?: boolean` (default `false`, soft style rule)
- Keep the kit calls in `soft/Mannequin.tsx`. Do not edit existing files under `soft/` other than adding the opt-in pieces the kit needs, and do not edit Root.tsx for stills (use the test file pattern used by Hanuman/Vanara: a test composition for stills only).

### Registry row (add to REGISTRY.md when the sample is made, status `draft`)
| Name | Kind | Status | Code (file : name) | Still(s) | Used in |
|---|---|---|---|---|---|
| The public (young man, young woman, elder man, elder woman) | human, ordinary villagers (no divine marks) | draft (2026-11-16 prompt; not yet rendered) | soft/cast/Public.tsx : `Public` (kind prop) | channel/characters/drafts/public/ (sheet.png, small-250px.png, silhouette.png) | not used by any film yet |

Also remove "Public" from the not-built list if it is there (it is not on the list as of 2026-11-16; add a note under "Not built yet" only if it is still missing when the sample is done).

### Checks before reporting (README "Quality bar", tips 1-9)
1. Limbs tapered, shaded one side, elbow and knee bend shown.
2. Hands are mittens with a clear grip (drum for the young man, clasped for the others). Feet touch the ground (young man); seated figures sit on the cushion.
3. Costume has fold lines and a repeating pattern; hem fringe on the two women.
4. Ornament: dot rows in 2-3 sizes; no ornament on faces or hands.
5. Look at the outline sheet AND the no-outline sheet after the last change.
6. Check at 250 px and as a silhouette (young woman braid and young man drum must still read).
7. Compare with the reference side by side: same earring, same white/dark hair split, same braid, same drum.
8. Report the weakest parts in plain words (do not say "done" before these checks).
9. Note md5 of any old still that could be touched (none expected: new files only).

### UNCLEAR (say so in the report; do not guess)
1. **Fifth seated figure.** The reference also shows a seated figure on a green mat (between the fire and the young woman), with bare chest, a sash and long hair. Not in the four-person brief. Gender unclear at this size. Not built in this job; ask the owner whether to add a fifth person.
2. **Eyes.** Soft-style rule says closed-eye faces; reference has open eyes. Default here: small open eyes. Owner to decide.
3. **Exact colours.** Hex values above are eyeballed. PIL was not installed, so no pixel sampling. Check against the reference by eye before the final sheet.
4. **Young woman's forehead mark.** Not clear at reference size. Default: no mark. Add only if the owner asks.
5. **Drum angle and hand positions.** The reference drum is seen from the side and partly hidden by the arms. Build a clear version; say if it differs.
6. **Elder woman's exact hair parting and whether the hair is one piece or several locks.** Default: one clean shape.
7. **Shade of the red on the elder woman's bodice and the young woman's garment** — very close; keep them different (bodice darker, garment brighter).

### Our own design (reminder)
Study only. Build from generic village motifs (dot rows, borders, plain cloth, gold bands, a thatch-free background). Never copy the reference pixels or its exact poses.
