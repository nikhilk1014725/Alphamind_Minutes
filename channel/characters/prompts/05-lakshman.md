# Prompt 05: LAKSHMAN (paste 00-shared-preamble.md first, then this)

# Shared preamble (paste at the top of every character prompt)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---


## Character: Lakshman

### Reference
File: channel/characters/refs/cast-2026-11-16/ram-lakshman-pair.png (578 x 754). It shows two standing figures side by side. Ram is the LEFT (teal) figure. Lakshman is the RIGHT (golden) figure. Study only. Design Lakshman, not Ram. Ram is another agent's job.

### Analysis summary (from looking at the reference)
- Head: faces left in profile. Tall, flat-topped, stepped crown in dark grey-brown with two or three bands of small white dots. No visible flag or jewel. Crown is about one head high.
- Hair: long dark hair falls down the back of the head, behind the crown, to the shoulder. A dark hair knot shape sits behind the crown.
- Face: a pointed nose, a small eye with a brow line, a round gold earring with a red-brown centre and a dot. A thin neck with a small necklace.
- Body: bare upper body, slim and upright. Shoulders square. A thin pale diagonal line (sacred thread) runs from the left shoulder to the right hip.
- Arms: slim, straight, with gold armbands above the elbow and gold cuffs at the wrists. Hands are simple mittens, near the hips. The right hand (viewer's right) holds the bow.
- Quiver: on the back, over the right shoulder. Red-brown tube with arrow feathers sticking up above the shoulder.
- Bow: tall, held upright at the viewer's right side. Golden wood with small red dots along it. Thin string.
- Costume: short tan dhoti with a fold down the front. The fold is a green-edged panel (dark green centre with a green lower edge). A row of pale dots runs across the thigh area. Fringe or tassels hang at the front. A gold waist band sits above the dhoti.
- Legs: straight, a little apart, with gold anklets above the feet. Feet flat on the ground. Knees show a slight ring joint.
- Proportions: about 6.5 heads tall with the crown. Head about 1/7 of height. Shoulders about 1.6 heads wide.
- Background: warm glow. Pale dotted scroll shapes at the bottom. Keep our own background.
- Glow: the image has a strong warm glow over everything. Colours below are rough, not exact.

### Rough palette (sampled from the reference, muddy because of the glow)
- Skin (golden): #c8b27a (face and chest). Shadow side: #a88f5c.
- Crown: #4b4232 (dark grey-brown). Crown dots: #e6dcc0 (pale cream).
- Hair: #2c2a22 (very dark).
- Outline (dark brown, if used): #2e2418.
- Gold (armbands, earring, waist band): #d6c598 (light gold), #bc7351 is the earring rim (copper-red).
- Quiver: #a35b3d (red-brown). Arrow feathers: #c9a46a.
- Bow: #6d5943 (dark wood), red dots: #a8402e.
- Dhoti (tan): #b0915d main, #c9ab6e light fold, #8a6f45 shadow.
- Dhoti dot rows: #efe6c8 (cream).
- Dhoti edge panel (green): #5f7a3e (dark green), edge line #7d9650.
- Anklets and feet tone: #a69465.
- Sacred thread: #e8e2cf (pale cream).

### Exact visual spec (our design, same family as Ram so the pair reads as brothers, but with its own accents)
- Skin: golden, not teal. Ram stays teal, so the two never look the same.
- Crown: tiered temple crown, 4 steps, dark slate-brown with 2 rows of cream dots per step and a tiny red jewel at the front. No flag.
- Face: profile head (faces viewer's left). Calm, serious brow. Small eye, pointed nose, round gold earring with a red-brown centre and dot. Show mood with brow and mouth only.
- Hair: dark, long, tied in a low knot behind the crown, falls to the shoulder blade.
- Upper body: bare chest, clean muscle lines (2 lines, not full detail). Sacred thread as a thin cream line.
- Arms: tapered segments with a darker shade on one side for volume. Gold armbands (2 bands on upper arm, 1 cuff at wrist). Mitten hands.
- Quiver: on back over the right shoulder, 3 to 4 arrow shafts visible above the shoulder line. Small, not covering the face.
- Bow: held upright in the viewer's right hand. Golden wood with 3 red dots. String visible as a thin line. The grip must be visible and not covered by ornament.
- Dhoti: tan, with a centre fold panel dark green with a green edge, dot rows in 2 sizes across the thigh, a hem fringe. No flat bands.
- Waist band: gold, with 2 small hanging tassels.
- Legs: slim, straight, with ring joints at knee and ankle. Gold anklets. Flat feet on the ground.

### Pose
- Stand, feet apart, weight even, both feet touching the ground.
- Head in profile facing viewer's left. Torso 3/4 toward the viewer.
- Left arm down by the side, relaxed. Right arm down, holding the upright bow at the side.
- Provide also: front-facing stand (for the front still), and a small walk loop with 4 keys (feet must touch ground).

### Size and frame
- Sheet: 1920 x 1080. Figure about 80 % of frame height.
- Small still: 250 px tall (silhouette must read as a man with a tall crown and a bow).
- Silhouette still: solid fill, no details, on pale background.

### What must NOT change
- Golden skin (not teal, not ochre).
- Tall stepped crown with dot bands.
- Bow in the viewer's right hand, upright.
- Quiver with feathers over the right shoulder.
- Green-edged centre fold on the dhoti.
- Never copy the reference's pixels, poses, outlines or exact costume shapes. Build our own from generic traditional motifs.
- Never cover the face, hands or bow grip with ornament or effects.

### Render output (stills and code)
- Stills (channel/characters/drafts/lakshman/):
  - sheet.png (outline version, all poses and faces, labelled)
  - sheet-nooutline.png (same sheet with `outline={false}`, for the owner to compare)
  - front.png (front stand, hero)
  - small-250px.png (250 px tall)
  - silhouette.png (solid silhouette)
- Code: channel/studio/src/soft/cast/Lakshman.tsx, exporting `Lakshman`. The `cast/` folder is new, create it. Use the Mannequin kit from soft/Mannequin.tsx.
- Test file (optional, same pattern as HanumanTest.tsx): channel/studio/src/soft/cast/LakshmanTest.tsx. Do NOT edit channel/studio/src/Root.tsx in this phase; the main chat registers the test composition.
- Registry: add a NEW row to channel/characters/REGISTRY.md named `Lakshman (new sample, cast-2026-11-16)`, kind `human, own build`, status `draft`, code `soft/cast/Lakshman.tsx : Lakshman`, stills as listed above, used in `not used by any film yet`. Leave the existing `Lakshmana` row (rig `laks`, in use) unchanged.

### Checks before reporting
- Look at sheet.png AND sheet-nooutline.png after the last change.
- Look at small-250px.png and silhouette.png.
- Compare with the reference side by side.
- Give the md5 check result of an old still before and after (old stills must not change).
- List the weakest parts in plain words.

### Open questions (not clear from the reference; decide, then note in the report)
- Exact dhoti dot pattern: unclear, the image shows dot rows but not the full pattern. Use our own repeat.
- Exact hand grip on the bow: the right hand is small and partly in shadow. Make it a clear mitten grip.
- Whether the crown has a flag or jewel at the front: not visible. Our choice: small red jewel, no flag.
- Quiver count of arrows: 3 to 4 visible. Our choice: 4.
- Exact skin tone: the glow changes the colours. Our choice: golden with a shadow side, as in the palette above.
