# Shared preamble (paste at the top of every character prompt)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

# Character: Shiv

CHARACTER = Shiv (also written Shiva in the registry; the owner's name for this job is "Shiv"). Our own design, built with the shared Mannequin kit. Seated god, not a rig copy.

Reference (STUDY ONLY, never copy its pixels, its trident shape or its fan item): channel/characters/refs/cast-2026-11-16/shiv.png (660 x 742 crop, the figure is cut off at the bottom and the Nandi and lingam are not in the frame).

Also in the same reference folder, for later jobs and not this one: nandi.png.

## 1. Analysis of the reference (what the picture shows)

Overall read: a grey-blue god, bare chest, seated on a flat ochre-and-gold cushion, head in profile facing left. Tall dark crown. One arm out to the side (left), one arm raised (right) holding a cream fan-like item. A tall trident stands upright beside the body on the right, its shaft going down past the seat. Flat, soft vector look with thin darker outlines and dot ornaments. Mountains and a warm beige sky are behind (background only, not part of the character).

Element by element:
- **Skin**: grey-blue, flat with one soft light side. Rough hex (by eye, not sampled): base #a9b3b8, light #c6cdd0, shade #7d8990.
- **Head**: profile facing left. Brow line, small almond eye, straight nose, full lips, round jaw. Face is small compared with the crown.
- **Crown / matted hair (jata)**: a TALL dark cylinder-like crown on top of the head, with white dot rows in 2 or 3 rings. Behind the head the dark hair falls down to the shoulder in one mass. Rough hex: crown #3f3832, highlight #574d45, dots cream #e9e1cc. Reads as a tall topknot, not as many separate matted locks. Unclear whether this is meant as jata or as a crown.
- **Crescent**: NOT clearly visible. There is only a thin hook-like curve on the top of the crown. Treat as unclear; our version should place a clear crescent (see section 3).
- **Earring**: round gold disc with a red dot centre and a teardrop drop below. Gold #dca85c, red #c4553f.
- **Blue throat spot**: a small blue-grey disc at the front of the neck. Rough #7f94a8. Could be a bead, a rudraksha or a blue throat. Unclear.
- **Serpent on the neck**: a green, segmented serpent (sage green #8fb39b, shade #5d7f6c, dark edge #2f4a3d, with dot studs) wraps around the neck and drapes down across the left side of the chest. NO cobra head is visible in the crop. So "cobra on neck" is only half shown: the body is there, the hood and head are not.
- **Raised arm (right side of picture)**: upper arm and forearm with green segmented bands (sleeve or serpent, unclear), gold armlet, and a grey hand holding a fan-like item above the head.
- **Raised item (fan)**: a fan of 5 or 6 rounded cream lobes (#ebe1c6), each with a darker edge and small red dots, on a short green stem. Could be a fan, a lotus bud, a hood or a peacock-tail style item. Unclear what it is meant to be.
- **Pointing arm (left side of picture)**: arm stretched out sideways, grey, with a gold band near the elbow and at the wrist. Hand is a simple mitten with a small dot. Reads as pointing or a blessing gesture.
- **Torso**: bare grey-blue chest. Pale diagonal sacred thread from the left shoulder down to the right hip (a single thin light line). Pec and rib curves are only hinted.
- **Waist and lower cloth**: a gold waist band with a dot row (#d4a95c, dark gold #9c7434), then an ochre cloth panel (#cbb27a, pattern #a88a52) with a border.
- **Trident (trishula)**: stands upright on the right side, from about hand height down past the seat. Three prongs with dark outlines and cream fill. The middle part of the trident (the neck) is an HOURGLASS shape in red-orange (#b75d43) with cream (#efe6cc). Shaft dark brown #4a3a2c with a pale ring near the hand. Grip: a grey hand holds the shaft at hip height. We must NOT copy the hourglass shape; our own trident (see section 3).
- **Seat**: a low, wide flat seat at the bottom with a pale cream top, ochre sides and a gold border with dots at the ends. Reads as a cushion or a seat of cloth. Could be a tiger-skin or lotus seat; unclear, the reference crop hides the lower half.
- **Outline**: thin dark-brown outlines on the body and the ornaments. Glow and light halo around the serpent and the fan (FX from the Maya look). Not needed on the bare skin.
- **Size and body**: the crown is tall (about one third of the head-plus-crown height). The head is about one seventh of the full seated figure height. Shoulders wide, torso long, arms long and thin with tapered segments. Figure is heroic and upright.

Rough palette (all by eye, 14 colours or fewer): see section 4.

Unclear list (say so in the report, do not guess silently):
- What the fan-like item is.
- Whether the green on the raised arm is a serpent or a sleeve.
- Whether the blue throat spot is a bead, a rudraksha or a blue throat.
- Whether the crown is jata (matted hair) or a tall crown.
- The shape and material of the seat (lower half missing).
- Whether the crescent should be at the crown front or in the hair.
- No cobra head is visible: decide whether our version has one (recommended, see section 3).

## 2. Check against the registry list (owner list: "cobra on the neck, trident, matted hair, crescent, Nandi bull, lingam")

| Item | In the reference? | Our build |
|---|---|---|
| Cobra on the neck | Partly: green serpent body on neck and chest, no head or hood visible | Build a clear cobra hood and head on the neck, our own shape |
| Trident | Yes, upright, hourglass middle | Our own trident, plain three prongs with a simple middle (NOT the hourglass) |
| Matted hair (jata) | Partly: tall dark crown with dots, falling hair behind | Matted locks in tiers with dot rows and a flow of hair behind the head |
| Crescent | Not clear | Clear thin crescent on the crown, pale or gold |
| Nandi bull | No (outside the crop) | NOT in this job (separate prompt, reference nandi.png) |
| Lingam | No (outside the crop) | NOT in this job (separate prompt) |

## 3. Exact visual spec for OUR Shiv (own design, built from the iconography everyone knows)

Use the iconography (matted hair, crescent, serpent, trident, dhoti or tiger skin, blue-grey skin, gentle blessing hand). Do not copy the reference's exact shapes, the hourglass trident or the fan. Make our own version of each.

- **Skin**: grey-blue, flat fill with one soft light side and one darker side on each limb (README quality tip 1). No copy of the reference's highlight shapes.
- **Head**: profile facing left (main), plus a front-facing head for close-ups. Calm face: a long brow, closed-to-half eyes (the soft-look rule: closed-eye faces are the house style for calm; check the FINAL rule in FX-README and the soft look), a straight nose, small mouth. Mood set: calm (default), fierce, blessing.
- **Crown / hair**: tall matted crown in 3 tiers, each tier with a row of cream dots (2 or 3 dot sizes). Matted locks falling down the back to the shoulder, in ribbon-like strands with dark outlines. Keep the front of the head clear.
- **Crescent**: a thin, clear crescent moon on the front of the crown, pale cream with a gold edge. Must be readable at 250 px.
- **Ganga stream (optional)**: a few thin blue-white lines from the crown, only if it does not cover the face.
- **Cobra on the neck**: a green-and-cream cobra wrapped around the neck and over one shoulder. The hood is OPEN (fan shape, 5 or 6 small ribs, dark outline), the head points forward at the chest. Body segments tapered, with dot studs in one row. This is the key read of Shiv: the hood must be seen at 250 px.
- **Blue throat**: a small blue-grey disc at the throat (the blue of the neck), without outline, in our own shape. Optional, keep it simple.
- **Earring**: one gold ring with a dot, on the left ear side (profile). Keep small.
- **Trident**: our own shape: a tall shaft (dark brown with gold rings at hand and near the tip), three pointed prongs with a flat cross-bar, middle prong longer. No hourglass. Fill cream prongs with a gold edge. Grip hand at hip height, in a mitten.
- **Raised arm**: holds a small drum (damaru, our own shape, gold rim and dot pattern) OR is raised in blessing with an open hand. Decide during the first render. Do NOT draw a fan like the reference. Keep the hand clear of the face.
- **Pointing or blessing arm**: stretched out to the side, mitten hand with a clear palm, gold armlet with a dot row at the elbow.
- **Torso**: bare grey-blue chest, one pale sacred thread from shoulder to hip (a dotted line, not a plain line). Broad shoulders, slight belly curve.
- **Waist and cloth**: gold waist band with a tassel fringe (triangles and beads). Tiger-skin or ochre dhoti with a repeating pattern (small dots in a grid) and a hem fringe. No flat bands.
- **Seat**: a seated cushion or tiger-skin seat (decide one; recommended: tiger skin with stripe marks, our own stripes). Seated cross-legged, feet tucked under the cloth. Feet must touch the seat (README tip 2).
- **Outline version**: dark brown #2e2622 outline on all parts, uniform line weight. **No-outline version**: same shapes, outline={false}.

## 4. Palette (flat colours, our choices, not the reference's exact values)

- skin: base #a6b1b7, light #c4ccd0, shade #7a878e
- hair and crown: dark #3a332d, highlight #534a42
- dots and cream: #ece4cf
- crescent: #f3e7c3 with gold edge #c99f50
- serpent: #7fa98f base, shade #4f7563, edge #2c463a (outline version)
- gold: #d7aa5a, dark gold #9a7233
- cloth or tiger seat: ochre #c9ae70, stripe #6b4a2b
- trident shaft: #4b3b2e; prongs cream #efe6cc with gold edge
- red accents: #b75d43 (dots, earring centre)
- blue throat: #7f94a8
- background (for the hero still only): warm beige #b9a987, mountain #9a8e76, glow #f2e3b8
- outline: #2e2622

## 5. Pose

- Main pose: seated (asana) on the cushion or tiger-skin seat, upper body upright, head in profile facing left.
- Trident held upright in the right hand, near the right hip, shaft going down past the seat.
- Left arm out to the side in a calm blessing or pointing gesture.
- Right arm raised with the damaru or an open blessing hand (decide in render 1).
- Small idle animation: slow breath (chest up and down 2%), crown sway, serpent head bob (1 degree).
- Poses to deliver in the sheet: main seated (profile), front-facing seated, standing with trident (profile) for the crowd or walk-in shot, and a close head (profile, calm and fierce).

## 6. Size and scale

- Full figure seated: about the height of the frame, head with crown about one seventh of the full figure height.
- Crown is taller than the face (about one third of head height above the skull).
- Hero still: 1920 x 1080, figure centre-right, trident on the right third.
- Small test: 250 px tall, figure must still show the crown, serpent hood and trident.
- Silhouette: bold outline of crown, serpent hood, trident and seated body. Each must read as one clear shape.

## 7. What must NOT change

- Do not edit soft/SoftPuppet.tsx, Root.tsx, or any existing file under channel/studio/src/soft/ (read only, except the kit file soft/Mannequin.tsx which you may extend opt-in).
- Do not copy the reference's trident shape, its fan item, its exact dot layout, its earring, or its background.
- Do not draw Nandi or the lingam in this job (separate prompt).
- Do not change the old shots: md5 of any old still before and after must match.
- Do not set the status to approved. Status is `draft` until the owner says yes.
- Do not render video. Stills only. One remotion process at a time.

## 8. Quality checks before reporting (README "Quality bar for new characters")

1. Limbs tapered, with elbow and knee bend and a darker side.
2. Hands and feet clear (mitten hands, feet touch the seat).
3. Head in profile: round skull, short muzzle is not needed (this is a human god), keep the profile clean.
4. Face readable at 250 px (brow and mouth carry the mood).
5. Cloth: fold lines and a repeating pattern, hem fringe.
6. Ornament: dot rows in 2 or 3 sizes, never covering the face, the hands or the trident grip.
7. Small role check: at 60 px high the figure must have a bold silhouette and one clear prop (the trident).
8. Look at BOTH sheets after the last change: sheet.png (outline) and sheet-nooutline.png. Check 250 px and silhouette. Compare with the Maya reference side by side.
9. Honest report: list the weakest parts in plain words. Say which "unclear" items you decided and how.

## 9. Render output (save these, do not rename)

Stills in channel/characters/drafts/shiv/ (create the folder):
- sheet.png: all poses and faces, labelled, WITH outline
- sheet-nooutline.png: same sheet, WITHOUT outline (README check 8 needs both)
- front.png: front-facing seated figure, hero size 1920 x 1080 with soft glow
- small-250px.png: figure at 250 px tall
- silhouette.png: solid silhouette of the seated figure

Code file: channel/studio/src/soft/cast/Shiv.tsx (the folder soft/cast/ does not exist yet: create it; it is a new file, touch nothing else). Export a component named `Shiv`. Options: `outline` (default true), `pose` (seated, stand, bless, fierce), `mood` (calm, fierce, blessing), `variant` (profile, front).

Registry row to add (or update) in channel/characters/REGISTRY.md, in the main table, after the Vanara row:
| Shiv (Shiva) | god | draft (2026-11-16 sample: seated, cobra hood, trident, matted crown, crescent; owner has not said yes) | soft/cast/Shiv.tsx : `Shiv` (new, opt-in); test: soft/cast/ShivTest.tsx (stills only) | channel/characters/drafts/shiv/ (sheet.png, sheet-nooutline.png, front.png, small-250px.png, silhouette.png) | not used by any film yet (Puranas lane) |
Also remove or update the "Shiva" row in the "Not built yet" table (mark as `draft, see main table`).

Done = all five stills saved, both sheets checked by looking at them, tsc clean, registry row written, and the report says what is weaker and what the unclear items were decided as.
