# Ornate look: what the Maya reference has, what ours lacks (2026-11-16)

Study only. We build our own designs from generic traditional motifs. We never copy their puppets, poses or music.

## What the reference has (4 frames studied)
1. **Every shape wears ornament.** Dhoti and sash have borders (dots, zigzag, lotus, paisley) and a fabric pattern. Layered jewellery (necklace, armlets, bracelets, anklets, earrings). Crown with jewel rows. Halo / glow disc behind gods.
2. **Cut-leather read.** Thin darker inner edge on every shape. Rows of tiny perforation dots along arms, torso edges and seams.
3. **Visible joints.** Limbs are separate segments. Round joint with a rivet at shoulder, elbow, wrist, hip, knee.
4. **Strong back-light.** Warm glow disc behind the figure. Thin pale rim light on edges. Soft dark vignette.
5. **Layered cut-out scenes.** 3 to 5 layers: far hills / towers, mid arches and trees, near pillars and lamp stands. Hanging stars, lamps and garlands on strings. Patterned floor with a dotted line. Floating particles and leaves. Low contrast but dense with small detail.
6. **Rich but limited palette per scene.** Teal + gold, plum + amber, indigo + copper. Flat colour, ornament on top.
7. **Frames and text.** Decorative panel for the shloka, small gloss under each word, keyword highlight in the subtitle.

## What ours lacks (honest)
- Characters: flat colour only. No patterned cloth, no border, no crown jewels, no halo, no rivets, no perforation dots, no inner edge, no rim light. Jewellery is one dotted necklace and plain bars.
- Joints: shoulder and elbow are smooth blobs, no rivet circles.
- Backgrounds: one flat ground plane, trees as plain discs, no far temple silhouettes, no floor pattern, thin hanging items only at the top.
- Light: glow is a faint disc, no per-figure back-light, no rim light.
- Palette: a lilac wash over everything, so scenes look alike and low in richness.

## Plan (all opt-in, default off)
- `orn: true` on a puppet spec: `soft/Ornate.tsx` overlays (cloth border + pattern, jewellery, crown jewels, halo, perforation dots, rivets, inner edge, rim light).
- `layers: true` on a set: `soft/Scenery.tsx` four-layer scenes with parallax.
- Old shots must render identically (still md5 check).

## Owner note 2026-11-16: creatures must look like the real animal (Maya's Garuda is the bar)
In the Maya reference (frame at 1:40, maya-0100s-rama-garuda.png) Garuda reads as an actual bird: a large body, hooked beak with a crown and crest, layered overlapping feathers in teal, red and gold with ornament dots, fanned wings, strong talons. Ours does not read as a bird at all. Same problem seen earlier: vanara army silhouettes looked like cats (visual-direction-playbook section 8).
**Stage 3 (after the characters and the scenery): creature pass.** Garuda (side and front view, wings fanned and folded; layered feather rows; hooked beak; crest; ornate colours), the crow (Kakbhushundi-style crow with feather layers), vanaras (proper monkey faces, tails, longer limbs, so never cat-like at any scale), serpents (patterned coils for the naga-pash), plus a few more (elephant, horse) in the same ornate style. Test as stills next to the Maya frame before any use.

## Owner reference 2026-11-16: Maya's Hanuman (2 frames, saved in `channel/characters/refs/maya-hanuman-5.png` and `-6.png`)
What I see (study only; build our own design, never copy):
1. **A bold, uniform dark-brown OUTLINE on every shape.** This is the biggest difference to our soft look (no outlines). The outline plus flat colour makes everything read like a cut-out puppet. Our ornate skin has only a thin low-alpha inner edge.
2. **Wooden-mannequin joints:** each limb is a clean segment, with a ring joint (a circle with a dot) at shoulder, elbow, wrist, hip, knee and ankle; hands and feet are simple mitten shapes. Straighter, more graphic limbs than ours.
3. **A real monkey head in PROFILE:** long muzzle in cream, brow ridge, a mane of pointed spikes at the back of the head, a gold ear ring, small eye, a tiered temple-style gold crown (5 steps with jewel dots) with a red flag/leaf. Our faces are front-facing round faces, which is why our Hanuman and vanaras read like cats.
4. **Tail:** a long ringed/segmented tail with dot rows, curling up, ending in a leaf/snake-head tip.
5. **Costume:** a patterned (small flower motifs) dhoti in orange-red with a gold border and rows of white dots; a broad gold waist band with hanging tassels (triangles and beads); a layered beaded necklace in green and red beads; a thin diagonal sacred thread drawn as a dotted line; armlets in two or three gold stripes; ornate mace as a lattice sphere with a dotted pattern and a spike.
6. **Scene:** big banana plants with white dot highlights, a lotus pond, flowering pots, a soft golden rim glow around the figure, an earthy limited palette (ochre, olive, brown, vermilion) with strong contrast of dark outline on light fill.
**Consequence for us:** (a) add an opt-in `outline` for the ornate skin (uniform dark stroke, colour per palette) and compare side by side with the no-outline version; (b) a PROFILE head view for monkeys and other animal-faced beings (muzzle, brow, mane spikes, ear ring); (c) mannequin-style limb segments with ring joints; (d) tiered temple crowns; (e) tails with ring patterns. All of this goes into the Vanara job (Hanuman first).
