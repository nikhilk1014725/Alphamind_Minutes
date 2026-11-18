You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

# Prompt 06: VIBHISHAN (paste 00-shared-preamble.md first, then this)

CHARACTER = Vibhishan (the devout brother of Ravana who gives good counsel; the film name is "Vibhishana"). Our own design, built with the shared Mannequin kit.

REFERENCE to LOOK at (study only, never copy pixels or design): channel/characters/refs/cast-2026-11-16/vibhishan.png (small, 298 x 724 px, so fine detail is not readable). OWNER NOTE (must keep): Vibhishan holds a MALA (prayer garland of beads) in his hand. The mala must be clearly visible in the hand in the final image.
Our current Vibhishana (kind `vib`, in use in the Indrajit film). DO NOT TOUCH: soft/SoftPuppet.tsx `vib`, soft/VibCast.tsx, soft/VibProps.tsx, out/vib-stills/characters.png, and the registry row "Vibhishana".

## Analysis of the reference (by eye; no pixel tool was available, so hex values are estimates)
- CROWN: tiered gold temple crown, about 4 steps narrowing upward, pointed pale-gold top. Small red jewel dots on the tiers. A red-orange curled flag with white dot edging sticks out at the back of the crown (viewer's left). The flag is the main cue. Tier count may be 4 or 5 (unclear).
- EARRING: gold round disc with a red centre dot, in the ear at mid-face.
- FACE: profile facing the viewer's right. Long straight nose, brow ridge, small eye, thin dark moustache, firm mouth. Beard: unclear (default: none). Hair: long, dark, straight, falls to the shoulder behind the ear.
- SKIN: warm ochre tan. Estimate #C9A072 (lit side), shade #A97E55.
- BODY: bare chest, broad shoulders, slim waist. A green sash runs from the left shoulder across the chest to the right hip. Sash estimate #6FA86A, shade #4F8452.
- ARMLET and WAIST: gold band on the raised upper arm. Gold waist band with dots. Estimate #E2B94F.
- DHOTI: off-white / cream #EFE6CF, shade #D8CCB0. Centre front pleat with a green vertical strip (#6FA86A) and green hem lines. Pleat folds visible. Any repeating pattern: not visible (unclear).
- LEGS and FEET: tapered legs in skin tone. Two gold ankle bands each (#E2B94F). Feet small, flat, simple.
- MALA: held in the raised fist at chest height. Cream / ivory beads (estimate #F3EBDC) hang from the fist past the wrist, about half the forearm length. About 8 beads visible. Full bead count, thread colour and grip detail: unclear.
- POSE: standing, body front-on, head in profile. Forearm raised across the chest holding the mala. Other arm down at the side, mostly hidden by the sash.
- SIZE: body about 6 head-heights; the crown adds about 1 head. Broad, adult, heroic, a little stocky.
- BACKGROUND (warm tan with blue-grey waves): ignore. Ours uses the soft backdrop. Do not copy.

## Visual spec (our own design)

### MALA (must be clearly visible in the final image)
- A prayer garland (mala) in the raised hand. Draw 27 visible beads plus 1 larger guru bead at the bottom, with a small tassel below it. (Traditional mala has 108; only part of the strand is drawn so it reads at size.)
- Bead colour: ivory #F3EBDC with a thin shade ring #8A6A3A on each bead, so the beads read on skin and on cream cloth. Guru bead gold #E2B94F.
- Bead sizes: 2 sizes in the strand (the guru bead is the largest).
- Hanging: the closed fist wraps the string. The string enters the fist between thumb and index finger. The strand drops past the wrist in a loose curve. The lower end stops at about the middle of the forearm.
- Placement for contrast: the strand hangs over the GREEN SASH, not over the cream dhoti.
- Grip: fingers visible wrapped around the strand. Ornament, effects and the sash never cover the hand or the mala.
- At 250 px: the beads must still show as a light dotted line against the body.

### CROWN
- 4 tiers, gold #E3B848 with shade #B8862E. Each tier narrower than the one below. Pointed top in pale gold #F2DE8A.
- Dot rows on each tier, in 2 sizes. Red jewels #C8452E on tiers 2 and 3.
- Red-orange flag #C8452E curling from the back of the crown, edged with white dots #FFF4E0. Keep it: it is the main silhouette cue.

### FACE
- Profile facing right. Long straight nose, brow ridge, one eye, thin dark moustache #2B1D16, firm closed mouth.
- Eye: a half-closed calm eye by default (see OPEN QUESTIONS, point 1).
- Hair #2B1D16: long, straight, to the shoulder, behind the ear.
- Earring: gold disc #E0B040 with a red centre #B3322A, at the ear.
- Moods (brow and mouth only): calm (default), grave (sad counsel), firm (speaking to Ravana).

### BODY and COSTUME
- Bare chest skin #C9A072 with shade #A97E55 on the side away from the light. Broad shoulders, tapered arms, elbows drawn with a curve.
- Sash: green #6FA86A, shade #4F8452, from the left shoulder to the right hip. Two dot rows along its edge.
- Armlet: gold #E2B94F, two thin lines, on the raised upper arm.
- Waist band: gold #E2B94F with a dot row and a fringe of hanging tassels (triangles and beads).
- Dhoti: cream #EFE6CF, fold shade #D8CCB0. Centre front pleat as a green strip #6FA86A. Hem fringe. Repeat pattern: a small gold dot-and-diamond repeat in 2 sizes, subtle, never over the mala.
- Legs: tapered, skin tone. Gold ankle bands #E2B94F. Feet small, flat, simple toes, planted on the ground.

### POSE and SIZE
- Main pose "stand-mala": body front-on, chest and dhoti facing the viewer, head in profile to the viewer's right. Raised forearm across the chest, fist with mala at chest height in front of the sash. Other arm down at the side, relaxed, open hand.
- Second pose "stand-low": same body, mala hand lowered to the waist, mala still visible.
- Size: body about 6 head-heights, crown about 1 more head. In the full-figure still the figure fills about 85% of the frame height.

### PALETTE (summary, estimates)
| Part | Hex |
|---|---|
| Gold (crown, bands, waist, guru bead) | #E3B848 / #E2B94F, shade #B8862E |
| Pale gold (finial) | #F2DE8A |
| Red (jewels, flag, earring centre) | #C8452E, earring centre #B3322A |
| White dots (flag edging) | #FFF4E0 |
| Skin | #C9A072, shade #A97E55 |
| Hair, moustache | #2B1D16 |
| Green sash, dhoti pleat | #6FA86A, shade #4F8452 |
| Dhoti cream | #EFE6CF, fold shade #D8CCB0 |
| Mala beads | #F3EBDC, ring #8A6A3A |
| Outline (outline version only) | #3A2A1C |

### OUTLINE
- The shared preamble asks for an outline version and a no-outline version. Build both with `outline` on and off. The soft-look rule for films is no outline (see OPEN QUESTIONS, point 2).

## MUST NOT CHANGE
- The mala in the raised hand, clearly visible at every size.
- The 4-tier crown with the red flag.
- The diagonal green sash and the cream dhoti with the green centre pleat.
- Profile face with the moustache.
- Gold earring with red centre.
- Our old `vib` rig and the Vibhishana films: no edits; md5 of out/vib-stills/characters.png before and after must match.
- No copied reference pixels, poses or designs. Build from generic traditional motifs.

## RENDER OUTPUT
- Stills in channel/characters/drafts/vibhishan/ (new folder):
  - sheet.png: all poses and faces, labelled.
  - sheet-outline.png and sheet-nooutline.png: the outline comparison (per the shared preamble).
  - front.png: full figure, mala in hand.
  - small-250px.png: figure at 250 px tall.
  - silhouette.png: solid dark shape. Check the crown flag and the raised hand still read.
- Code: channel/studio/src/soft/cast/Vibhishan.tsx exporting `Vibhishan`. The folder soft/cast/ does not exist yet; create it. Other characters sit directly in soft/ (e.g. soft/Hanuman.tsx, soft/Garuda.tsx). Use the kit in soft/Mannequin.tsx.
- Optional test: soft/cast/VibhishanTest.tsx exporting `VibhishanSheet`, like soft/HanumanTest.tsx.
- Registry: ADD a NEW row "Vibhishan (new sample, prompt 06)": status `draft`, code `soft/cast/Vibhishan.tsx : Vibhishan`, the still paths above, Used in: none yet. Leave the existing "Vibhishana" row unchanged.
- Do NOT render video. Do NOT edit Root.tsx or any existing file under soft/ except adding the FX-README usage note and extending Mannequin.tsx opt-in.

## CHECKS BEFORE REPORTING (channel/characters/README.md, "Quality bar for new characters")
- Limbs tapered, one darker shade side, elbow and knee curves.
- Hands: mitten shape; the mala-hand grip is clear.
- Feet planted on the ground.
- Face readable at 250 px (brow and mouth carry the mood).
- Dhoti: fold lines, repeat pattern, hem fringe.
- Ornament never on the face, the hands or the mala.
- Look at sheet-outline.png AND sheet-nooutline.png after the last change. Compare with the reference side by side. List the weakest parts in plain words.

## OPEN QUESTIONS (not decided by the render agent; the main chat or owner decides)
1. Eye: the reference has an open eye. Soft-look memory says closed-eye faces. Default here: half-closed calm eye. Owner to confirm.
2. Outline: the shared preamble asks for outline and no-outline; the soft-look memory says no outline for films. Build both; recommend the no-outline look for films.
3. Mala: the reference is too small to count beads or see the thread. Spec above is 27 visible beads plus a guru bead, ivory with shade ring. Owner to confirm the colour if the mala must match a specific look.
4. Beard: unclear in the reference. Default none.
5. Folder: the brief's path soft/cast/ is new. Confirm or move the file to soft/Vibhishan.tsx.
6. Name: the film is "Vibhishana"; the code and the new registry row use "Vibhishan" as the brief says.
7. Colours: hex values are eye estimates (no pixel tool was available). Final colours come from the render.
