# Prompt 03: SITA (paste 00-shared-preamble.md first, then this)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

Note for this prompt: the preamble above is copied from 00-shared-preamble.md. Its "Maya references" and "FX-README" steps apply here too. Sita is NOT a Maya character: the reference is the cast image below, not a Maya frame.

Owner note (2026-11-16): the owner wrote "Site" for this character. It is SITA, Ram's wife.

## Character: Sita

### 1. Analysis of the reference (study only)

Reference: `channel/characters/refs/cast-2026-11-16/sita.png` (small image, about 280 x 456 px, flat poster style with a thick dark outline, warm glow, light beam from the top, faint mountain behind).

- **Pose:** seated low to the ground on a round, cushion-like base (pale cream with a red-orange rim). Torso upright, leaning slightly forward. Body turned three-quarter to the left, head in profile facing left and tilted down. Both hands are brought together at chest height in front of the body (a prayer or holding gesture). The forearm is bent up. Legs are folded under the saree; only the seat mass is visible at the bottom.
- **Head:** profile face to the left. A small tiered gold crown with a single red jewel at the front. A red dot (bindi) on the forehead just under the crown. Eye is almond-shaped, looking down. Nose is a sharp, straight line. Lips are small and closed. One large round gold earring.
- **Hair:** black, very dark. Drawn as one long, thick sheet or braid running from the crown down the back to about waist level. Reads as a single dark band. It is the main silhouette line at the back.
- **Face and expression:** calm, downcast, devotional, a little sad or meditative. Read it with the eye line and the mouth, not with detail.
- **Costume:** a vermilion (red-orange) blouse, cut as a clear shape across the chest and shoulder. A pale cream saree wraps the body and drapes diagonally across the lap, with a red-orange border line along its edge. Gold trim at the neckline and waist.
- **Jewellery:** gold crown, gold round earring, gold bangles on the wrists (one visible), possibly a thin gold necklace (not clear).
- **Props:** none. What the hands hold is unclear (see section 9).
- **Proportions:** head (crown top to chin) about 1/4 of the seated figure height. Neck long and thin. Arms thin with a clear elbow. The figure fills about 75 percent of the frame height.
- **Lighting:** soft warm glow around the figure. Light beam from the top, with small dots (sparkles) in the beam. Background is grey-taupe, plain.

### 2. Rough colours (estimates from a small image, not measured)

| Use | Hex (estimate) | Note |
|---|---|---|
| Skin | #E8D3A0 | cream-gold; shade #C9AD72 |
| Hair | #1F1B1A | near black; highlight #3A3330 |
| Blouse | #C4452B | vermilion; shade #8E2F1E |
| Saree | #F1E4B8 | pale cream; fold shade #D8C58E |
| Saree border | #C8502E | red-orange line |
| Gold (crown, earring, bangles, trim) | #D6A640 | highlight #F3D57A; shade #A87C2A |
| Bindi and crown jewel | #B3262B | red |
| Seat (cushion) | #EEDDA6 | rim #C8502E |
| Outline (outline version) | #4A2E1C | dark brown, one width for the whole figure |
| Glow and rim light | #FFF1C0 | soft, low opacity |

These are our palette choices, taken as a starting point from the reference. Our shapes and drawing are our own.

### 3. Exact visual spec (what to build)

- **Build:** on the shared Mannequin kit (`channel/studio/src/soft/Mannequin.tsx`, `poseJoints`, `MannHead`). Ring joints at shoulder, elbow, wrist, hip, knee, ankle. Tapered limb segments with one darker shade side. Mitten hands. Simple feet hidden under the saree.
- **Head:** human profile template, facing left, with the tiered gold crown (3 steps is enough for Sita, to keep her distinct from the 5-step crowns of male kings and Hanuman), a red jewel at the crown front, one red bindi, one large gold round earring, almond eye looking down, small closed lips, straight nose.
- **Hair:** one long dark sheet from the crown down the back to waist level, with a gold clasp at the top and a few dot rows on the braid if it is a braid. The hair is the main back silhouette. Keep it one solid shape, not many strands.
- **Costume:** blouse in vermilion with a gold neck trim and a gold waist band. Saree in pale cream with 2 or 3 soft fold lines, a red-orange border on the drape edge, and a small repeating dot or flower pattern (2 sizes). A hem fringe on the drape edge.
- **Jewellery:** gold bangles (2 or 3 stripes) on the visible wrist, gold armlet optional. Do not cover the face, the hands or the clasp with ornament.
- **Seat:** round low cushion, pale cream with a red-orange rim and a dot row along the edge. Keep it low so the figure reads as seated, not floating.
- **Glow:** warm halo behind the head and shoulders, plus the light beam with dots, from the Fx layer (`soft/Fx.tsx`). Opt-in only.
- **Outline:** a uniform dark-brown outline option (`outline` prop), and the same figure with `outline={false}`, so the owner can compare both.

### 4. Pose and size

- **Pose preset (new, named `pray-sit`):** seated on the cushion, torso upright with a slight forward lean, head in profile to the left, eyes lowered. Hands clasped at chest height in front of the body, right forearm up, elbow close to the body. Legs folded under the saree.
- Add the pose as an additive preset in the kit, or keep it local in `Sita.tsx`. Never change the poses that existing shots use.
- **Idle animation:** slow breath (chest and shoulder rise, 2 to 3 px), blink very rare, the glow pulses slowly. No hand movement.
- **Size:** use the same human scale as Rama and Sita in the existing soft rig (check the `ram` and `sita` sizes in `soft/SoftPuppet.tsx`), so the new Sita can stand in the same frame as them. Seated, the head should be about 1/4 of the figure height, as in the reference.
- **Other poses to deliver (for the sheet):** stand (front), stand (profile, hands at sides), walk (profile), point (one arm out), and a three-quarter head close-up. Keep the same costume in every pose.

### 5. Faces

Show mood with brow and mouth. Five faces on the sheet: calm (default, eyes lowered), devotion (eyes closed, small smile), sad (brow lifted in the middle, mouth down), worry (brow down, small mouth), joy (eyes narrowed, wide small smile). Every face must read at 250 px.

### 6. What must NOT change

- The existing `sita` rig kind in `soft/SoftPuppet.tsx` stays untouched. The Indrajit film uses it. Do not edit it.
- Do not edit any existing file under `channel/studio/src/soft/` except by adding new exports. Read-only for the shared files (`Mannequin.tsx`, `Fx.tsx`, `SoftPuppet.tsx`). If the kit needs a new helper, add it as an additive export and check that old stills are pixel-identical.
- Do not change `Root.tsx`. Do not render video. Do not commit.
- Old shots keep their md5. Before the first edit, record the md5 of any existing Sita still (for example a stage still of the Indrajit film). After the change, check the md5 again.
- Do not copy reference pixels or any reference's pose, costume or pattern in exact form. Build the figure from our own shapes.

### 7. Code and files

- **Code file:** `channel/studio/src/soft/cast/Sita.tsx`, exporting `export const Sita` (create the `cast/` folder if it does not exist). Import the kit from `../Mannequin`. Also add a test file `channel/studio/src/soft/cast/SitaTest.tsx` (exports `SitaTest`, `SitaSheet`), to make stills. Stills only.
- **Stills to save in `channel/characters/drafts/sita/`:**
  - `sheet.png`: all poses and faces, labelled, outline version
  - `sheet-nooutline.png`: same sheet, no outline
  - `front.png`: hero still, 1920 x 1080, with the glow and the light beam
  - `small-250px.png`: the figure at 250 px tall
  - `silhouette.png`: solid black silhouette of the seated figure, to check the outline shape
- **Registry:** add a NEW row in `channel/characters/REGISTRY.md` for the new look (for example "Sita (mannequin look, new)"). Status `draft`. Code `soft/cast/Sita.tsx : Sita`. Still paths as above. Used in: none yet. Do NOT change the existing `Sita` row (kind `sita`, in use).
- Run `npx tsc --noEmit` in `channel/studio`. One remotion process at a time.

### 8. Checks before reporting (look at each still with the Read tool)

1. Compare `sheet.png` and `sheet-nooutline.png` with each other.
2. Look at `small-250px.png`: can the viewer tell it is Sita (crown, long hair, red blouse, cream saree)?
3. Look at `silhouette.png`: is the seated pose clear, and do the hair and the saree drape read as one shape?
4. Check the outline sheet after the last change, not before.
5. Check md5 of any old still.
6. Name the weakest parts in plain words in the report.

### 9. Unclear (say so in the report, do not guess)

- What the hands hold. The reference is too small to tell. It may be a flower, a bead string, a small lamp, or only the clasped hands. Default in our build: clasped hands, no object. If the owner wants an object, ask first.
- Whether the hair is a braid or one loose sheet. Default: one sheet with 2 or 3 dot rows at the back.
- Whether the seat is a cushion, a rock or a lotus base. Default: round cushion with a rim.
- Whether there is a necklace, and how many bangles are visible. Default: no necklace, 2 bangles.
- Lower body and the saree ends are not visible. Default: fold under the drape, no feet shown.
- The face is tiny in the reference. Expressions beyond calm are our design, not from the reference.

### 10. Report (under 100 words, Roman Hinglish, to the owner)

What was built, still paths, what is weaker than the reference (honest), what is not done. Say which of section 9 is still open.
