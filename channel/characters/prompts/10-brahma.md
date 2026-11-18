# Prompt 10: BRAHMA (paste this shared preamble first, then the character block)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

## Character: Brahma (the creator god)

CHARACTER = Brahma, seated, our own design, built with the shared Mannequin kit.
REFERENCE to LOOK at (study only, never copy pixels or pose one-to-one): channel/characters/refs/cast-2026-11-16/brahma.png
REGISTRY: row "Brahma", kind `brahma`, status "in use; ornate = draft", code SoftPuppet.tsx : `brahma`, used in Indrajit film. DO NOT touch that row's kind or code. The new sample is a separate opt-in component (`Brahma`, file soft/cast/Brahma.tsx). Old `brahma` stays as it is for the published film.

### Analysis of the reference (study only)

Overall: a seated, frontal bust of an elder god, in a rich gold-and-cream palette, on a sepia-gold background. The reference is cropped by a large dark-gold curved shape on the right, so the right side of the figure is partly hidden.

- **Faces: 2 visible.** A front face looks straight out (heavy brows, big almond eye, broad nose, full white beard). A second face sits behind it on the right, in three-quarter view, showing one eye and the tip of a white beard. A third or fourth head could be hidden by the overlay, so the count is UNCLEAR.
- **Arms: 4 visible.** Upper-left arm reaches out flat to the side and holds a small pink lotus on a green stem. Lower-left arm bends at the elbow, hand low, holding a cream book with dot rows. Upper-right arm reaches out flat to the right and runs off the edge of the frame (hand hidden). Lower-right arm bends at the elbow, hand low at the hip, holding a round gold water pot (kamandalu) with a handle. Gold armlets on both upper arms.
- **Crown:** tiered temple crown, about 5 to 6 steps, gold, narrowing up to a point. Dot jewels in red and green on the tiers. A small red flag or leaf at the top on the right. The crown is tall (about the height of the head, twice).
- **Hair:** a long black strand runs from under the crown down the middle of the chest on the right side of the front face (jata-like or a braid). Visible as one dark band, not a mass.
- **Beard:** white, full, from under the mouth down to the upper chest. Second face has a shorter white beard tip.
- **Jewellery:** gold disc-earring on the front face's cheek, gold necklace at the throat, gold armlets (2 per arm or 1 wide), gold band at the waist with dots.
- **Body:** bare chest, ochre skin, soft shading under the pecs. Broad shoulders. Thin cream sacred thread running diagonally across the chest from the right shoulder to the left hip (cream band with a gold edge).
- **Cloth:** cream dhoti (pale yellow) with vertical fold lines, a gold waist band with dots at the top of the cloth, and a thin red line at the bottom of the cloth.
- **Seat:** a pale cream rounded base (cushion or swan-shaped hamsa body?), with a red line underneath. The shape is oval and low, about one-third of the figure's height. Can't tell if it is a lotus, a cushion or the hamsa swan vehicle. UNCLEAR. Our sample: plain cream cushion with dots (safe choice, see below).
- **Size in the reference:** figure is about 690 px wide and 665 px tall in a 1032 x 966 frame, so the figure fills about 70% of the frame height.

Palette estimates (rough hex, from eye, not measured):
- skin ochre #BE8452, shadow #94602F, highlight #D39A66
- cream cloth #EEE3B4, cream book #F3EBD0
- gold (crown, armlets, pot) #D8A92E, bright gold #E6C35C, dark gold #A87A22
- jewel red #B8322A, jewel green #3E8E4A
- red flag #C8402E
- lotus pink #E9919F, stem green #5C9A48
- beard white #F1EEE4
- hair black #1F1B17
- background (not ours to copy) sepia-gold #B59A63

What is UNCLEAR: exact number of faces and arms (the overlay hides parts); whether the seat is a cushion, a lotus or a swan; the hand shape at the top right (hidden); the exact crown tier count.

### Our design (own version, study only)

Build our own Brahma, do not copy the reference's layout 1:1:
- **Faces: 4 faces** (front, back, left, right), each on a profile or three-quarter head template from the Mannequin kit, all sharing one crown. This is our choice for the sample; it is the classic four-faced form, not the reference's two. If the crown cannot fit four faces without hiding the front face, show 3 faces (front, left, right) and say so in the report.
- **Arms: 4** (two upper, two lower, in the same place as the reference: upper-left holds a LOTUS, lower-left holds a BOOK (cream, dot rows), lower-right holds a KAMANDALU (round gold water pot), upper-right holds a SCEPTRE or a rosary (bead string) that stays in frame).
- **Crown:** tiered temple crown, 6 steps, gold, jewel dots (red and green) on each tier, red flag on the top. Keep the crown tall but never cover the front face's brows.
- **Beard:** white, full, dotted hair texture (3 short rows of dots), down to the upper chest. Second and third faces: short beard tips.
- **Hair:** black, long, one jata strand down the back, plus a small topknot under the crown.
- **Body:** ochre, mannequin with ring joints at shoulder, elbow, wrist, hip. Mitten hands with a clear grip on the lotus, book, pot and sceptre. Broad chest with the sacred thread (dotted cream line, gold edge) diagonally.
- **Cloth:** cream dhoti with fold lines and a dot-row hem fringe, gold waist band with hanging tassels (triangles and beads).
- **Seat:** plain cream cushion with dots and a red line, low and wide. Hides the lower body. Do NOT draw a swan or a lotus in this sample (that is a second character).
- **Pose:** seated frontal bust, centred, arms spread in a balanced X: two up, two down. Front face straight at camera, other faces turned slightly.

### Palette (our own, flat colours)

- skin ochre #B9793F, shadow #8A5227, light #D59A5C
- cream cloth #F2E6B8, cream book #F7EFD6
- gold #D9A52B, bright gold #EFC65A, dark gold #9E7018
- red jewels #B8322A, green jewels #2F7D3E
- red flag #CC3B2B, lotus pink #EE93A6, stem #4F8F3D
- beard #F4F1E6, hair #1C1814
- outline (outline version only) dark brown #3A2412
- background glow: warm gold #E8C77A at 20 percent opacity (the effects layer only, not part of the figure)

### Pose and size

- Seated frontal bust, figure centred, one-quarter of the frame margin on each side.
- Full-size still: 1920 x 1080 frame, figure about 70 percent of frame height.
- Small still: 250 px tall (crown to cushion).
- Silhouette still: solid fill of #1C1814 on white, figure must read as "four arms, tall crown, big beard" with no detail.

### Must NOT change

- The four-arm layout (two up, two down), the lotus in the upper-left hand, the book in the lower-left hand, the water pot in the lower-right hand.
- The tiered crown (tall, gold, jewel dots). Brahma is always easy to tell from Vishnu and Shiva by the crown and the white beard.
- The white beard on the front face.
- Cream cloth with gold edges, no bright colours on the body except the jewels.
- Faces and hands must not be covered by ornament, effects, glow or the Fx layer.
- Old still of the existing `brahma` (SoftPuppet kind) must be pixel-identical before and after (md5 check).

### Render output (stills only; no video)

- Stills folder: channel/characters/drafts/brahma/
  - sheet.png (all poses and faces, labelled; outline AND no-outline versions: sheet-outline.png and sheet-nooutline.png if the kit supports both)
  - front.png (1920 x 1080, hero shot, plain warm background with the FX glow, no scenery)
  - small-250px.png (250 px tall, check readability)
  - silhouette.png (solid fill, see above)
- Code file: channel/studio/src/soft/cast/Brahma.tsx, exporting `Brahma` (opt-in, new component; not in SoftPuppet.tsx)
- Registry row: add a NEW row "Brahma (sample, 4 faces)" or update the sample line under the existing Brahma row. Status `draft`. Code: soft/cast/Brahma.tsx : `Brahma`. Still paths as above. Do NOT change the existing "in use" row's kind or status.
- Usage note: one short paragraph in soft/FX-README.md.

### Checks before reporting (from the quality bar in README.md)

1. Limbs tapered, ring joints visible at shoulder, elbow, wrist, hip.
2. Hands show a clear grip on the lotus, book, pot and sceptre.
3. Faces readable at 250 px (brow and mouth carry the mood).
4. Costume: fold lines and dot-row hem; gold waist band with tassels.
5. Ornament: dot rows in 2 or 3 sizes; nothing covers the front face, hands or grips.
6. Look at outline and no-outline sheets after the last change. Check the 250 px still and the silhouette. Compare with the reference side by side.
7. Report the weakest parts in plain words. Give the md5 result for the old `brahma` still.
