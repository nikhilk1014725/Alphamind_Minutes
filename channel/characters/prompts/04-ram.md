# Prompt 04: RAM (paste the shared preamble first, then this)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

## Character: Ram

Owner note (2026-11-16): "Ram ka character" (the hero, with bow and quiver).
Reference (study only, never copy pixels): channel/characters/refs/cast-2026-11-16/ram.png (748 x 748 frame; Ram is the figure in the centre-left, a second pale figure stands behind him on the right, temple spires and a warm sepia sky behind).

### Analysis summary (from the reference)

- **Pose:** full-draw archer, standing. Head in profile facing the viewer's left. Torso mostly front-facing. Feet turned to the left, legs apart, knees slightly bent. The bow arm reaches straight out to the left to hold the grip. The bowstring is straight and vertical at the grip line, and an arrow runs left out of the frame. Read it as the release moment. The string hand is hidden behind the chest and is not important for the silhouette.
- **Head and crown:** a tall, rounded, tiered crown (kirīṭa-like), dark charcoal-brown, with two bands of small gold dots (one near the top, one near the base). It is about 1 head tall, which makes the head look heroic. The crown base sits level with the brow.
- **Face:** profile, pointed straight nose, small eye with a clear brow line, small closed-looking mouth, calm and noble. At the reference size the eye is very small, so mood must come from brow and mouth.
- **Ear and earring:** a gold ring with a red-orange centre dot, hanging at ear level, just behind the jaw.
- **Hair:** dark brown, from under the crown, falls down the back of the head and nape to about shoulder-blade height, tapering to a point.
- **Skin:** teal / blue-green, flat fill with a darker shade on the far side of each limb and a thin pale highlight on the top edges.
- **Neck and chest:** short neck, gold collar with dot beads across the upper chest. Chest bare, simple, slightly broad. Shoulders rounded.
- **Armlets:** gold bands on the upper arms.
- **Quiver:** a red-orange tube on the back, over the right shoulder (figure's right, image right). Three arrows stick out of the top, with dark tips and small white fletching. A thin cream strap runs diagonally from the quiver across the chest to the left hip.
- **Waist:** a cream / white wide band with a dark bottom line and dotted pattern.
- **Dhoti:** yellow, with a narrow red-brown centre pleat running down the front. A row of white dots forms a chevron across the thighs. A red hem with a scalloped edge at the bottom.
- **Legs:** teal skin, knees with a ring joint, gold or cream ankle bands, simple flat feet. Both feet touch the ground.
- **Bow:** a long, curved gold / yellow limb with a dark outline. A thin white bowstring. A red-orange round grip in the middle.
- **Arrow:** light grey-white shaft, dark tip, fletching at the nock.
- **Size and proportions (estimates from the 748 px frame):** figure height about 584 px from crown top to feet, about 78% of the frame height. Head (skull top to chin) about 85 px, so the figure is about 6.5 to 7 head-heights tall including the crown. Shoulder width about 1.5 head widths in profile. Hips at about half the figure height. The figure is slim-heroic, not bulky.

### Unclear in the reference (decide, do not guess silently)

- Exact eye shape and nose at that size. Our version may draw a simple closed-eye face (see the conflict below).
- Whether the crown has two or three dot bands.
- Whether the diagonal cream strap is the quiver strap or the sacred thread. Default: quiver strap.
- Exact hand and string detail at the release point.
- The second pale figure on the right is NOT part of this prompt. Do not draw it here.

### Conflict to tell the owner (do not decide alone)

The soft style is FINAL (feedback-flat-vector-graphics.md: round pastel look, closed-eye faces, no outlines). The reference has open eyes and dark outlines. Plan: build BOTH variants from the same rig with the `outline` prop: (a) soft no-outline with closed-eye face (default for film use), (b) outline version with a simple open-eye face, for the owner to compare. Ask the owner which one is the look for Ram before any `approved` step.

### Exact visual spec (our own shapes; keep the colour roles and the silhouette read)

- Silhouette must read at 60 px high: tall crown on top, bow out to the left, quiver tips on the right, yellow dhoti below.
- Crown: tiered, rounded top, tapering slightly to the base; two bands of gold dots (small and medium dots, 2 sizes); dark base band. Keep the crown height at about 1 head.
- Face (profile, facing left): pointed nose, brow line, small eye, small mouth, rounded chin. Moods (for later use): calm (default), focus (brow lowered), wonder, sad. Face must never be covered by ornament.
- Earring: gold ring with a red centre dot, at ear height.
- Hair: dark brown shape from the crown down the back of the head, tapering to a point at shoulder-blade height.
- Body: teal skin, chest with two simple pectoral curves, navel dot, gold collar with dot beads, two gold armlets, cream waist band with dotted pattern and dark bottom line.
- Dhoti: yellow with a red centre pleat (narrow triangle from waist to mid-shin), a white dotted chevron row, red scalloped hem. Show two or three fold lines.
- Legs: tapered segments, ring joints at hips, knees and ankles; gold / cream ankle bands; mitten hands and simple flat feet touching the ground.
- Bow: gold curved limb (two sides), dark outline, thin white string, red grip with a small gold ring.
- Arrow: nocked, grey-white shaft, dark tip, small fletching. Optional: a second arrow in flight as a separate element (not stuck in the bow).
- Quiver: red-orange tube, dark strap, three arrows with dark tips and small white fletching; the quiver must not cover the face or the bow grip.
- Strap: thin cream line from the quiver across the chest to the left hip.

### Palette (rough hex, from the reference; our version may refine)

| Role | Hex (approx) | Notes |
|---|---|---|
| Skin (main) | #76B0A6 | teal / blue-green, flat fill |
| Skin shade | #4F8C84 | far side of limbs |
| Skin highlight | #9CCBC0 | thin top edges |
| Outline (outline variant only) | #2B2420 | dark brown-black, never pure black; 2 to 3 px at 1080p |
| Crown | #3B3330 | dark charcoal-brown |
| Crown dots | #E8C25A | gold; 2 sizes |
| Hair | #2A211D | dark brown |
| Earring / armlets / collar / bow | #E0B040 | gold |
| Earring centre, grip, quiver | #C8412E | red-orange |
| Quiver dark | #8A2E22 | shade and strap edge |
| Bowstring, strap, waist band | #F0E4C0 | cream / off-white |
| Arrow shaft | #D8D2C4 | light grey-white |
| Arrow tip | #5A524C | dark grey-brown |
| Dhoti (main) | #F3D26B | yellow |
| Dhoti shade | #D9A943 | fold shadow |
| Dhoti red pleat and hem | #B8442E | centre pleat, hem edge |
| Dot pattern on dhoti | #FFF7E0 | white dots, 2 sizes |
| Ankle bands | #E0B040 | gold |
| Backdrop (not the character) | #8C6748 to #5C4032 | warm sepia; use the soft look, not a copy |
| Back-glow (optional) | #F7D9A0 | low opacity, warm |

### Pose and size

- Pose 1 (hero, required): standing full-draw, head in profile facing left, bow arm straight out to the grip, string hand at the chest (may be partly hidden), arrow nocked, feet apart, knees slightly bent, both feet on the ground.
- Pose 2 (required): standing, bow lowered at the side (idle). Same costume, same face.
- Pose 3 (optional): release, arrow in flight as a separate element.
- Size: figure height about 78% of the frame height in the hero still. In the 250 px still, the figure is about 250 px tall; in the crowd use about 60 px tall (bold silhouette, crown + bow).

### What must NOT change (the identity)

- Teal / blue-green skin, the tall dotted crown, the gold bow, the red-orange quiver with arrows, the yellow dhoti with red pleat and red hem, the white dotted chevron, the gold collar and armlets.
- The face is never covered by the crown strap, the hair, the quiver or the effects.
- The bow grip and the hand are always visible.
- No second character in this still.

### Things to keep out

- No copy of the reference's exact shapes, pixels, poses or frame composition. Our own draw.
- No copyright watermark or channel mark.
- No open-eye face in the default soft variant (unless the owner chooses the outline variant).

### Render output (stills and code)

- Stills folder: channel/characters/drafts/ram/
  - sheet.png: all poses and faces, labelled (outline and no-outline in two sheets if both are built: sheet-outline.png and sheet-nooutline.png; the default name is sheet.png for the chosen look)
  - front.png: hero pose at full size (1920 x 1080, figure centred, soft back-glow)
  - small-250px.png: the same figure at about 250 px tall
  - silhouette.png: solid silhouette of the hero pose at 250 px (check the read)
- Code file: channel/studio/src/soft/cast/Ram.tsx, exporting `Ram` (create the folder `cast/` if missing). Use the shared kit from soft/Mannequin.tsx. Do NOT edit existing soft/ files (they are shared and read only in this job). If the kit lacks a piece, write the helper inside Ram.tsx. Opt-in only: no change to `ram` in SoftPuppet.tsx.
- Test file (optional, new): channel/studio/src/soft/cast/RamTest.tsx (still stills only). Do NOT touch Root.tsx in this job.
- REGISTRY.md: add or update the row for Ram with status `draft`, code `soft/cast/Ram.tsx : Ram`, still paths, and "Used in: Indrajit film (old look), Vibhishana film (planned)". Note in the row that the registry name is "Rama" (rig kind `ram`, in use). Do not change the existing `ram` row's status.
- Quality checks before reporting: look at the outline sheet AND the no-outline sheet; check the figure at 250 px and as a silhouette; compare with the reference side by side; give the md5 check result for the old stills (out/vib-stills/characters.png and the ornate stills) before and after.
