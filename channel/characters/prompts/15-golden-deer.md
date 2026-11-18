# Prompt 15: GOLDEN DEER (Maricha in deer form; paste 00-shared-preamble.md first, then this)

CHARACTER = the golden deer, a shining animal that Maricha takes to lure Rama away (our own design, soft style, creature). Kind in REGISTRY: `creature`. Code: its own file `channel/studio/src/soft/GoldenDeer.tsx` (component `GoldenDeer`), test file `GoldenDeerTest.tsx`. If the animal head template in `soft/Mannequin.tsx` fits, reuse it (deer head is already in the kit).
REFERENCE (study only, never copy): channel/characters/refs/maya-golden-deer.png

Also read: channel/characters/README.md, section "Quality bar for new characters". Tips 1 (limbs), 2 (feet touch the ground), 3 (animal head: round skull and short muzzle) and 7 (60 px test) apply here.

DESIGN (our own):
- A slim, graceful deer with long legs, a pale golden coat and a dot pattern of spots in darker gold.
- Antlers as branches with small dots at each tip.
- A calm face in profile. A bright eye with a pale ring.
- Neck ornament: a thin gold chain with a red stone.
- Palette: gold, cream, brown, a little red. Flat colours.
- Its shine is shown with a soft glow and a few small stars (use the effects layer in `soft/Fx.tsx`, opt-in only).
- Important: this is a magical creature in an epic story. It must look gentle and beautiful, not scary.

POSES TO DELIVER:
1. Standing in profile.
2. Grazing (head down).
3. Running leap.
4. Looking back over the shoulder.
5. Lying down, calm.
6. Front view, for the small-size check.

DELIVER in channel/characters/drafts/golden-deer/:
- sheet-outline.png and sheet-nooutline.png: all poses, labelled.
- golden-deer-hero-outline.png: 1920x1080 in a forest clearing with soft glow.
- golden-deer-small.png: about 250 px tall.
- golden-deer-silhouette.png.

CHECKS (look at each still with the Read tool):
- Compare with the Maya reference side by side. Say what is weaker.
- Check the legs in the running leap: do the feet hit the ground in a believable way?
- Check the small still and the silhouette. Does it still read as a deer with antlers?
- Old stills must keep their md5. Check Hanuman and Ravana stills, and older shots.

FINISH: `npx tsc --noEmit` in channel/studio. Add a row to channel/characters/REGISTRY.md with status `draft`. No commit. No video render.

REPORT (plain English, under 100 words): what you built, still paths, weakest points, tsc result, md5 result, and any unclear points (do not guess).
