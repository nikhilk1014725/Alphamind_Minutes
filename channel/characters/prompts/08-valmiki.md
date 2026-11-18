# Shared preamble (paste at the top of every character prompt)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

---

# Prompt 08: VALMIKI (paste the shared preamble above first, then this)

Character: Valmiki (the sage who wrote the Ramayana). Our own design, built on the shared Mannequin kit. Kind: `rishi` (new rishi / sage preset family, shared with Narada, Lomasha and generic rishi later). Status in registry: `not built` today, becomes `draft` when you finish.

Owner note (2026-11-16): "Valmiki" (the sage who wrote the Ramayana).

## Reference to LOOK at (study only, never copy)

- `channel/characters/refs/cast-2026-11-16/valmiki.png` (582 x 700, flat cartoon with dark outlines, warm khaki background, soft glow, sparkle dots).
- Our own rules: `channel/characters/README.md` section "Quality bar for new characters" (tapered limbs with a darker side, mitten hands, dot rows in 2 or 3 sizes, costume fold lines and hem fringe, face readable at 250 px, 60 px silhouette with one clear prop, check outline AND no-outline sheets).

## Analysis of the reference (eyeballed, not measured)

**Pose and body**
- Seated, upper body upright, head turned in profile to the viewer's right.
- Body is a bust on a low seat: upper body from shoulders to waist, then a wide lap-cloth and a rounded seat base. Legs are NOT visible (hidden under the lap cloth).
- Proportion (rough): head + crown about 1/3 of the total figure height. Head (brow to chin) is about 155 px, crown adds about 120 px, torso about 220 px, seat about 100 px (reference scale).
- Left arm is hidden behind the body (not shown). Show it resting on the lap, mitten hand, if it needs to be seen.
- Right arm: upper arm hangs down along the side, elbow bent about 90 degrees, forearm goes horizontal to the viewer's right. The hand grips the writing tool and the palm leaf is held on the forearm and runs past the hand.
- Ring joints visible at shoulder (about 355, 355) and elbow (about 345, 490). Gold armlet on upper arm just above the elbow. Gold bangle at the wrist.

**Head and hair**
- Profile face, facing right. Brow ridge is clear. Eye is a small dark almond with a lid line (our rule: the soft look uses closed or half-closed eyes; see "Unclear" below). Nose is a long sharp line. Mouth small. Cheek round.
- Moustache strip is white and sits on the upper lip.
- Long white beard: starts under the mouth, tapers to a rounded point at about chest height (about y 365 in reference). Beard is bulky (wider than a thin goatee), with a soft white/grey shading on one side.
- Crown (jata-style top knot, our reading): a TALL white upright shape, rounded at the top, about as wide as the head. Three rows of small dots run around it (gold/tan, small, in dotted lines that curve with the crown). The crown sits high on the head, above the forehead.
- Long white hair falls from behind the crown, down the back of the head, and rests on the shoulder on the back side as a white curtain (cool grey shading).
- Gold ring earring: round disc, gold outer ring, cream inner ring, red centre dot. Hangs from the ear at the back of the face area.
- Small gold bead or stud near the beard edge (below the ear, at the jaw). One dot. Keep small.

**Costume and ornament**
- Gold collar or beaded neck band at the base of the neck (a row of small gold beads on a band).
- Bare chest in skin tone, with a soft chest line (a single curved line, not a full drawing of the chest).
- Sash: a wide diagonal band in gold/ochre, from the left shoulder (back side) down across the chest to the right hip. Thin darker edge line on both sides of the band. Keep as one solid band, no pattern.
- Waist: a band with a dotted gold border across the body at waist height (a row of small white/gold dots along a horizontal band).
- Lap cloth: a trapezoid of mustard or ochre cloth, wide at the bottom, with a darker inner border (a stitched edge) and a row of dots at the lower edge. Fold line in the cloth at the centre.
- Seat base: wide rounded mustard seat (like a cushion or low stool) under the lap cloth. Two small gold ring ornaments on the seat edge (left and right), with a dark dot inside.

**Writing tool and palm leaf (the key prop)**
- Palm leaf or manuscript: a flat cream/ivory rectangle with rounded ends, length about 170 px, thickness about 30 px (reference scale). It rests on the forearm and sticks out past the hand to the right. Light grey line in the middle (a binding line or fold).
- Writing tool: a thin pointed stylus or pen (metal or quill, not clear which; see "Unclear"). The tip rests on the leaf at the point of writing, near the hand. The shaft goes up and to the right, out past the leaf end, at about 35 to 45 degrees. Silver-grey colour.
- The hand holds the stylus with the thumb and two fingers. Mitten hand with a clear grip.

**Background and effects (reference only; our own choice later)**
- Warm khaki background with a soft yellow glow behind the figure. Pale cream sparkle dots in the air.
- Faint horizon hills (grey-brown silhouette) at the lower third.
- Our build: use the soft look (round pastel) and the Fx layer (glow, stars, paper clouds) as opt-in. Keep faces and the palm leaf clear of effects.

## Palette (rough hex, eyeballed from the image, not measured; tune them on the render)

| Role | Rough hex | Notes |
|---|---|---|
| Skin (face, chest, arms) | #c8a076 | warm tan-ochre; shade side about #a87a55 |
| Hair and beard (white) | #ece9e0 | highlight; shade side #c7c2b4 |
| Crown dots and gold | #d4a94a | gold for dots, sash, collar, armlets, bangle |
| Gold dark (outline/edge) | #6b4a1f | sash edges, seat rings |
| Earring red | #b8322a | centre dot only |
| Earring cream | #f2e6c0 | inner ring |
| Lap cloth (mustard) | #c9a24e | shade #a57f36 |
| Seat (ochre) | #cfa654 | shade #a07a35 |
| Palm leaf | #efe6c8 | with grey line #9b927a |
| Stylus | #bfc4c8 | silver-grey |
| Dark outline (outline version) | #4a3520 | warm dark brown, not black |
| Background khaki | #a39560 | glow lighter #c2b07a; hills #7e7350 |

Keep the whole palette warm and flat. Ornaments in gold or cream. No bright colour except the red earring dot.

## Pose (exact)

- Seated on the seat base, back straight, head in profile facing the viewer's right.
- Right arm: upper arm down, elbow at waist height, forearm horizontal to the right, wrist and hand at chest height, palm leaf on the forearm.
- Left arm: resting on the lap, mitten hand (optional; the reference hides it).
- Head slightly tilted forward (attentive, writing mood).
- Idle animation (small): slow breathing (chest up and down 2 to 3 px), crown dots shimmer very slightly, glow pulse. No walking or leaping.

## Size

- Figure height (crown top to seat base) about 600 px at reference scale. In our 1920x1080 frame, use a size where the figure is about 70 to 80 percent of frame height for a hero still.
- Must read at 250 px tall (small still): the white crown and white beard silhouette, the gold sash, and the palm leaf must still be visible.
- Must read as a silhouette: the tall white crown and the long white beard must give a bold shape.

## Must NOT change (the owner's words are the spec)

- Tall white crown with three dot rows. This is the main recognition mark.
- Long white beard and white hair falling on the back of the shoulder.
- Gold sash diagonal across the chest.
- Palm leaf + stylus in the right hand. This is his prop: a writing sage. No weapon, no staff, no lute.
- Seated pose. Do not make him stand.
- Earring: gold disc with red centre.
- Old age feel: wrinkles only by line (a brow line and a cheek line), no detail that gets lost at 250 px.

## Unclear (do not guess silently; report these)

1. Crown shape: is it a jata top-knot, a tall cap, or a crown? The reference shows a smooth white tall shape with dotted lines. Build it as a tall rounded white crown with three dot rows and say so in the report. Ask the owner if it is wrong.
2. Writing tool: a metal stylus or a quill? The tip is thin and pointed; the shaft is straight and long. Build a thin metal stylus (silver-grey) first. Mark this as a question for the owner.
3. Eye: the reference shows an open eye. Our soft-style rule (memory: "closed-eye faces") says closed or half-closed eyes for the soft look. Build a half-closed calm eye (lid line, dark lash). Report that the open-eye reference differs on purpose. Owner to decide.
4. Left arm and legs: not visible in the reference. Build a plausible resting pose; say it is our choice.
5. Palm leaf vs scroll: the leaf is flat with a grey centre line (binding). Build a palm-leaf manuscript. If the owner wants a scroll, that is a later change.
6. Seat: a cushion or a low stool? Build a round cushion-like seat. Say it is our choice.

## Render output (phase 2, the builder does this after this prompt is approved)

- Stills in `channel/characters/drafts/valmiki/` (create the folder):
  - `sheet.png`: the outline sheet, all key views and faces (hero seated, front, three-quarter, face moods: calm, reading, speaking). Labelled.
  - `sheet-nooutline.png`: the same sheet WITHOUT outline (`outline={false}`), so the owner can compare. Required by README rule 8.
  - `front.png`: 1920x1080 hero still with a soft glow and a simple background.
  - `small-250px.png`: the figure at about 250 px tall, checked by eye.
  - `silhouette.png`: a solid silhouette of the figure (one colour) to check the shape.
- Code file: `channel/studio/src/soft/cast/Valmiki.tsx` exporting the component `Valmiki` (create `soft/cast/` if it does not exist). Shared kit: use `soft/Mannequin.tsx` (read-only unless an opt-in helper is needed; never change old shots).
- Registry row (update `channel/characters/REGISTRY.md`): Name `Valmiki`, Kind `rishi`, Status `draft`, Code `soft/cast/Valmiki.tsx : Valmiki`, Stills `channel/characters/drafts/valmiki/` (sheet.png, sheet-nooutline.png, front.png, small-250px.png, silhouette.png), Used in: Ramayan films where Valmiki appears (planned; check `channel/ideas/epic-stories.md`).
- Remove Valmiki from the "Not built yet" list in REGISTRY.md when the row is set to draft.
- Quality checks before reporting (README rule 8): look at both sheets after the last change; check the figure at 250 px and as a silhouette; compare with the reference side by side; list the weakest parts in plain words.
- Do not commit. Do not render any video. ONE remotion process at a time.
