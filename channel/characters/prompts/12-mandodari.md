# Shared preamble (paste at the top of every character prompt)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

# Prompt 12: MANDODARI (paste 00-shared-preamble.md first, then this; the Mannequin kit in soft/Mannequin.tsx must exist and is reused, never forked)

## Character: Mandodari (Ravana's wife)

Status: NOT BUILT. Registry row to add: `draft` after the first still set. Owner note (2026-11-16): "Ravana ki biwi Mandodari".

### 1. Reference analysis (study only, never copy pixels)

Reference: `channel/characters/refs/cast-2026-11-16/mandodari.png` (590 x 1042 px, one full-length figure, facing the viewer's right in profile head).

Read this first: the whole frame sits under a warm sepia-gold wash and glow. Every sampled colour below is darker and more yellow than the real colour. The "de-washed" hex values are our estimates, not measured truth.

- **Skin:** warm tan to light brown. Sampled #AD875E (cheek), #B48C60 (neck). No mauve or purple is visible in this image. The owner's note did not mention a colour, so use tan. Estimate: #C48B5C, shade #9E6A43. (If the owner wants mauve, they must say so; do not guess it.)
- **Crown:** gold, a zigzag top of about 5 points on a band. A row of cream dots runs along the band. A red jewel sits on the front temple (above the brow) and a second red jewel sits on the back band, near where the braid starts. Sampled gold #9A8848 (dim) -> estimate #D9B04A. Red #9E5839 (dim) -> estimate #B8382A.
- **Hair:** long, dark brown-black, parted in the middle, gathered into one thick braid that hangs down the back to the waist and ends in a pointed tip. A single column of cream/white dot beads runs down the braid (8 to 9 visible). Sampled #51483A -> estimate #2A2118, highlight #4A3B2E.
- **Face (profile, facing right):** almond eye with a heavy brow line and lashes; small nose, slightly upturned; full closed lips; rounded chin. The face is calm and regal, not angry.
- **Jewellery:**
  - Nose ring: a small gold ring on the nostril.
  - Earring: a large gold hoop with a red centre dot and a small gold triangle drop below. It sits at the ear.
  - Throat: a small gold ring with a dot (pendant), on the neck.
  - Forehead: a small red dot (tilak/jewel) between the brows and the crown.
- **Blouse (choli):** sage or olive green (sampled #747F5F -> estimate #6E8B6A, dark #50664E). A gold beaded collar runs along the neckline, with cream dots on it. The blouse stops above the waist, so the midriff is bare.
- **Saree:** brick terracotta red (sampled #8F604B -> estimate #A64F3C, pleat shadow #7E3A2C). Vertical pleat lines run from the waist down to the hem. A pallu (end of the saree) crosses the body diagonally and drapes over the arm that hangs at the side.
- **Hem:** a gold border band at the bottom (sampled #C2A960 -> estimate #D9B44A), with one row of cream dots just above it.
- **Arms and armlets:**
  - Raised arm: two gold stripe bands (armlets) on the forearm near the hand. A gold ring joint at the shoulder and another at the elbow.
  - Hanging arm: covered by the red cloth with a gold edge. The hand is at hip level, mostly hidden. No bangles are clear on it.
- **Pose:**
  - Upper arm goes out to the viewer's left from the shoulder. The elbow bends down at a sharp angle.
  - Forearm goes up and a bit forward to a round mitten hand at about chin-to-mouth height. The hand is out in front of the shoulder and does NOT touch the face. The gap is about 80 px at reference scale.
  - Gesture reads as: raised hand, pensive or lamenting, mouth closed.
- **Body and size:** slim to medium build, not heavy. Crown top to feet is about 900 px. Crown top to chin is about 160 px. So the figure is about 5.5 head-heights tall, stylised and flat. Shoulders look broad against a narrow waist.
- **Feet:** small rounded flat shoes just under the hem.
- **Unclear, flag to the owner:**
  - Two thin straight tan rods run from the raised hand ring and from the shoulder ring down to the bottom of the frame. They may be puppet control rods (like shadow-puppet rods), or props, or set dressing. We will NOT draw them unless the owner says yes.
  - The exact crown tier count (4 or 5) is hard to read through the wash.
  - Whether the red saree is a single cloth or a cloth with a separate sleeve. We treat it as one cloth.

### 2. Our design (own design; the reference is a study only)

Keep the identity cues that make Mandodari recognisable. Draw each one with our own shapes from the Mannequin kit:
- gold crown with red jewels;
- one long braid with white dot beads down the back;
- nose ring and a big hoop earring with a red centre;
- sage-green blouse with a gold beaded collar;
- terracotta saree with vertical pleats, a diagonal pallu and a gold hem band with a dot row;
- one raised forearm, hand at chin height, not touching the face.

Our own choices (not in the reference):
- Head: `MannHead` with `head='human'`, `view='profile'`, facing right. Crown: the kit's `Crown` helper with `tiers=4`, `flag=false`, plus our own red jewels added in `Mandodari.tsx`.
- Braid: one tapered shape with `Dots` in a column; no separate hair strands.
- Pose: build the raised arm with the kit's joints (`poseJoints`). Use the `point` preset as a base and move the hand to chin height. If the kit cannot do this, add ONE new opt-in pose name (for example `lament`) to `Mannequin.tsx` and do not change the existing poses.
- Moods for the face (kit `Mood`): `calm` (default), `sad` (for the mourning scene), `wonder`, `angry` (only if a later film asks). Use the brow and mouth to show the mood, not detail.
- Ornament: dot rows and borders in 2 or 3 sizes. Never cover the face, the hand or the braid's dot column.

### 3. Palette (flat colours, our own; estimates above)

| Part | Colour |
|---|---|
| Skin | #C48B5C |
| Skin shade (far arm, neck) | #9E6A43 |
| Cheek highlight (optional) | #D49C6E |
| Hair | #2A2118 (highlight #4A3B2E) |
| Crown and gold | #D9B04A (dark gold #A9822E) |
| Red jewels, tilak, earring centre | #B8382A |
| Beads and dot rows | #F1EAD6 (cream) |
| Blouse | #6E8B6A (dark #50664E) |
| Saree | #A64F3C (pleat shadow #7E3A2C) |
| Hem band | #D9B44A |
| Outline (outline version) | #2B1D14 |

### 4. Pose and size

- Pose: standing, head in profile facing right. The raised forearm is on the viewer's left side, as in the reference, with the hand at chin height. The other arm hangs at the side under the pallu.
- Size: about 5.5 head-heights from crown top to feet. Use the same scale `s` as the other Maya-style figures in `soft/` so she fits next to Ravana and Hanuman on one set.
- Silhouette: must read as a woman in a long saree with one raised arm and a braid down the back. The pleated saree bell and the braid column are the two shapes that carry the silhouette.

### 5. What must NOT change (from the reference study)

- The raised hand at chin height, pensive, not touching the face.
- One long braid down the back with white dot beads.
- Gold crown with red jewels.
- Sage-green blouse with gold collar, terracotta saree, gold hem band with a dot row.
- Nose ring and the hoop earring with a red centre.
- Calm, dignified face. No mauve skin unless the owner says yes.

Do NOT copy: the reference's rods, the sepia wash, the exact outline shapes, or any pixel. Build our own.

### 6. Code and deliverables

- Code file: `channel/studio/src/soft/cast/Mandodari.tsx`, exporting `Mandodari` (React component). Props at least: `x`, `y`, `s`, `flip`, `mood`, `outline` (default true), `pal`, `pose`. Import the kit from `../Mannequin` (path from `soft/cast/`).
- Test file for stills only (same pattern as `soft/HanumanTest.tsx`): `channel/studio/src/soft/cast/MandodariTest.tsx`. No video render.
- Stills in `channel/characters/drafts/mandodari/`:
  - `sheet.png`: outline and no-outline versions side by side, labelled, with the moods (calm, sad, wonder).
  - `front.png`: the figure full length, as the hero still.
  - `small-250px.png`: the figure at about 250 px tall.
  - `silhouette.png`: a solid silhouette of the figure.
- Registry: add or update the Mandodari row in `channel/characters/REGISTRY.md`. Status `draft`. Code `soft/cast/Mandodari.tsx : Mandodari`. Still paths as above. Used in: planned, Ravana's end film (queue item 06+). Change the "Not built yet" table row for Mandodari only if the registry format requires it.
- Do not touch: any file in `channel/studio/src/soft/` other than the new `cast/` folder (opt-in only, if the kit must be extended), any old still, any published film or Short.

### 7. Checks before reporting (README "Quality bar" items 1 to 9)

1. Limbs: tapered segments, elbow bend shown with a curve, a darker shade on one side of each limb.
2. Hands: mitten hand on the raised arm with a clear shape. Feet: small rounded shoes that sit on the ground line.
3. Head profile: a clean profile with brow, nose and chin. (The profile is human, not monkey.)
4. Face readable at 250 px: the mood shows through brow and mouth.
5. Costume: pleat lines and a dot-row or border pattern on the saree; hem fringe or gold band. No flat bands.
6. Ornament: dot rows and borders in 2 or 3 sizes; nothing covers the face, the hand or the braid.
7. Crowd or small-role check: not needed for Mandodari (single hero), but check her silhouette at 60 px high.
8. Look at `sheet.png` (both outline versions) AND `small-250px.png` AFTER the last change. Compare side by side with the reference. Give the md5 check result for any old still that existed before you started (there should be none for Mandodari; say so).
9. Honest report: list the weakest parts in plain words. Do not say "done" until the checks above are done.

Also check `npx tsc --noEmit` in `channel/studio`.

### 8. Open questions for the owner (put them in the report, do not guess)

1. Skin colour: tan (as the reference shows) or mauve/purple (as the owner's first note hinted)?
2. The two thin rods in the reference: puppet rods, props, or nothing? (We draw nothing unless told.)
3. Which scene is her first? (Ravana's end film is the guess.) This sets the mood list and whether a `sad` or mourning pose is needed first.
4. Code location: the repo README says character code goes directly in `soft/` (for example `soft/Garuda.tsx`). This prompt says `soft/cast/`. The prompt wins unless the lead changes it; flag it in the report.
