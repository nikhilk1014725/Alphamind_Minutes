# Prompt 16: SURPANAKHA (paste 00-shared-preamble.md first, then this)

CHARACTER = Surpanakha, Ravana's sister, a rakshasi (our own design, shared Mannequin kit, soft style). Kind in REGISTRY: `human` with a demon-woman look. Code: its own file `channel/studio/src/soft/Surpanakha.tsx` (component `Surpanakha`), test file `SurpanakhaTest.tsx`.
REFERENCE (study only, never copy): channel/characters/refs/maya-surpanakha.png

Also read: channel/characters/README.md, section "Quality bar for new characters". Tips 1 (limbs), 4 (faces readable at 250 px), 5 (costume folds and pattern) and 6 (ornament never over the face) apply here.

DESIGN (our own):
- A tall, strong woman figure in a mannequin build. Skin: deep brown-red. Long dark hair, loose, with a flower or a tassel.
- Jewellery: gold necklaces in layers, gold armlets, a gold waist band with tassels, a nose ring and kohl eyes.
- Costume: a deep blue or plum sari or long skirt with a gold border, dot rows and a repeating pattern. Keep it modest and traditional.
- Two or three small demon marks (a sharp tooth, or dark nails) are allowed. Do not make her look sexualised. This is a story for families and children.
- Face in profile: a sharp nose, a sly eye, a thin mouth. Moods: sly and smiling, angry, wounded, wailing.
- Palette: rich flat colours (plum, gold, brown, green), with a strong dark outline version and a no-outline version.

VARIANTS TO DELIVER:
1. Full figure, standing, one hand on the hip.
2. Three-quarter bust.
3. Face moods: sly, angry, wailing.
4. Wounded pose, with only a simple red mark on the nose. No blood or gore; the film audience includes children.
5. Silhouette version for a dread scene.

DELIVER in channel/characters/drafts/surpanakha/:
- sheet-outline.png and sheet-nooutline.png: all variants, labelled.
- surpanakha-hero-outline.png: 1920x1080 in a forest at dusk, with soft glow.
- surpanakha-small.png: about 250 px tall.
- surpanakha-silhouette.png.

CHECKS (look at each still with the Read tool):
- Compare with the Maya reference side by side. Say what is weaker.
- Check the face at 250 px. Is the mood still readable?
- Check the silhouette. Are her arms and hair separate from the body?
- Old stills must keep their md5. Check Hanuman and Ravana stills, and older shots.

FINISH: `npx tsc --noEmit` in channel/studio. Add a row to channel/characters/REGISTRY.md with status `draft`. No commit. No video render.

REPORT (plain English, under 100 words): what you built, still paths, weakest points, tsc result, md5 result, and any unclear points (do not guess).
