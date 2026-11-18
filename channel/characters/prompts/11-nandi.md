# Prompt 11: NANDI (paste 00-shared-preamble.md first, then this)

You are the engineer and art director for AlphaMind Minutes (repo /Users/nikhilkumar/Projects/AplhaMinds, Remotion studio in channel/studio, soft rig and effects in channel/studio/src/soft/). Make ONE character as a polished SAMPLE. Rules: stills only (no video render), no commit, do not touch published films or Shorts, ONE remotion process at a time (16 GB Mac; never run two agents on remotion together). Work in small steps and SAVE FILES EARLY (an earlier agent hung without writing code). Think briefly, then write code and look at the result.

READ FIRST: channel/characters/README.md and REGISTRY.md (the common character library: save stills to channel/characters/drafts/<name>/, update your registry row, never redraw an `approved` character), channel/creative/ornate-look-notes.md (what the Maya Effects reference has and ours lacks; the Hanuman section lists outline, mannequin joints, profile head, tiered crown, ringed tail), soft/FX-README.md (Ornate skin, Fx, Decor, Shloka card), and the Maya references in channel/characters/refs/ (study only; NEVER copy their designs: build our own from generic traditional motifs).

SHARED KIT: the Maya puppets share one construction, so build and reuse ONE kit in soft/Mannequin.tsx (create it if it does not exist; read it and extend it if it does): limbs as clean segments with RING JOINTS (a circle with a dot) at shoulder, elbow, wrist, hip, knee, ankle; mitten hands and simple feet; a uniform dark OUTLINE option (`outline` prop, colour per palette) and the same thing WITHOUT outline (`outline={false}`) so the owner can compare both; head templates in PROFILE (human, monkey, bird, deer) with a front-facing variant; tiered temple crowns with jewel dots and a red flag; ornament helpers (dot rows, borders, bead strings, tassels, flower-pattern fabric fill); a thin pale rim light and a warm back-glow; poses by named presets (stand, walk, point, hold-weapon, sit, bow) with a small idle animation. Do not break the existing rig (SoftPuppet) or old shots: everything opt-in, old shots pixel-identical (md5 of an old still before and after).

QUALITY LOOP: after the first render LOOK at every still with the Read tool, compare with the Maya reference side by side, list what is weaker, fix it, and repeat at least TWICE. The target: a viewer says this has the same richness and puppet feel as the reference, in our own design. Faces and key details must never be covered by ornament or effects. Check the character also at small size (about 250 px tall) and as a silhouette.

FINISH: `npx tsc --noEmit` in channel/studio; update REGISTRY.md (status draft, code file : component name, still paths); add a short usage note to soft/FX-README.md. REPORT in Roman Hinglish, under 100 words: what you built, the still paths, what is still weaker than the reference (honest), what is not done.

NANDI OVERRIDES (from the main chat brief; these win over the shared text above): the only reference for Nandi is channel/characters/refs/cast-2026-11-16/nandi.png. Do NOT edit soft/Mannequin.tsx, Root.tsx or any existing file under channel/studio/src/soft/ (shared; read only). Build Nandi standalone in its own file and import from the kit read-only if it helps. Skip the FX-README note. Old shots must stay pixel-identical. Final report to the main chat in plain English (not Hinglish), under 100 words.

---

## Character: Nandi

Shiva's white bull. Our own design.

### Analysis summary (from refs/cast-2026-11-16/nandi.png)
The reference image is small (about 470 x 390 px), so fine detail is a guess.
- Seen from the side, standing, head raised high, facing right.
- Flat cream-white body with a thin dark outline. Lower legs and belly shaded grey-beige.
- Red-terracotta saddle cloth draped over the back. Gold border along the bottom edge. A gold circle with a dot ring in the centre. A row of white dots across the middle.
- Two short horns curve up from the top of the head, with gold tips.
- A red and orange bead collar runs from under the head down the neck. A gold bell hangs from the throat.
- Four legs, short for the body. Gold bands above dark hooves.
- Short thin tail at the back, ending in a dark tuft.
- A warm glow (rim light) around the whole animal, against a dark temple silhouette (background only, not part of the character).

### Rough hex colours (eyeballed from the image, not measured)
| Part | Hex |
|---|---|
| Body cream (main) | #F1ECDD |
| Body shade (legs, belly, back legs) | #CBC2AE |
| Saddle red-terracotta | #C0553B |
| Gold (horn tips, saddle border, bell, ankle bands, ear ring if any) | #D9A531 |
| Bead red / orange | #D2602E |
| Hooves, tail tuft, eye, outline | #2B201A |
| Warm glow (rim) | #F6DDA6 |
| Background temple (not the character) | #4A3B2E |

### Unclear (do not guess in the build; pick our own clean version and say so in the report)
- Exact horn shape: short and curved, or longer. Thickness of the gold tips.
- Ear: shape and size. Hard to see.
- Face: eye shape, nostril, mouth. Whether the mouth is open or closed.
- Hump on the shoulders (Brahman style): not visible. Default: no hump, a broad neck.
- Saddle: exact dot count. Whether the centre gold ring is a solid circle or a dotted ring. Default: gold ring of dots, 2 sizes.
- Leg joints: a darker band at the knee, or only at the ankle. Default: knee curve plus gold ankle band.
- Tail length and tuft colour. Default: dark brown tuft.
- Scale: the image has no human for comparison. Use the size rule below.

### Exact visual spec (our design)
- **Pose:** standing, side view, facing right. Head raised, neck arched a little up. Four legs on one ground line, feet flat.
- **Proportions (from the body height at the withers, call it H):**
  - Body length (chest to rump): about 2.0 x H.
  - Legs: about 0.45 x H each, tapered.
  - Head length: about 0.45 x H. Neck thick, arched.
- **Head:** round skull, broad forehead, short broad muzzle (bull, not cat, not horse). Small eye with a heavy brow ridge (mood shows here). Round ear to the side. Two short horns curved up from the top of the head, gold tips.
- **Neck and collar:** two thin bead rows (red and orange) from under the head to the chest. A gold bell hangs from the centre of the throat. Keep the bell and beads clear of the face.
- **Body:** tapered barrel, dark outline, shade on the underside and the back legs.
- **Saddle cloth:** rounded rectangle, rust red, lying on the back from withers to rump. Gold hem with small tassels. Centre: a gold circle with a dot ring. A row of 5 to 7 white dots across the middle. No more than 3 dot sizes in total on the whole animal.
- **Legs:** four tapered segments. Front pair a little ahead of the back pair. Gentle knee curve. Gold ankle band above a dark hoof with a rounded toe. Shade on one side of each leg for volume.
- **Tail:** thin, from the rump, hanging down. Dark tuft at the end.
- **Size on screen:** at full frame, Nandi's height at the withers is about half the height of a standing adult figure. Use this for the sheet.

### Quality bar (README rules, applied to a bull)
- Limbs: tapered, with a curve at the knee and a shade side. No equal-width sticks.
- Hooves: flat on the ground line in standing and in any walk. No floating legs.
- Head: round skull and short muzzle in profile. Keep the horns and ears small, few and inside the outline, so the silhouette reads as a bull and not as a cow or a horse.
- Face: readable at 250 px. Show mood with brow and mouth, not fine detail.
- Costume: saddle fold lines and dot pattern. Gold hem fringe. No flat bands.
- Ornament: dot rows and borders in 2 or 3 sizes. Never cover the face, the eye or the hooves.

### Palette (from the table above, adjust for our look)
- Body cream #F1ECDD, shade #CBC2AE, saddle #C0553B, gold #D9A531, beads #D2602E, outline and hooves #2B201A, glow #F6DDA6.

### What must NOT change (identity)
- White (cream) body. Not brown, not grey.
- Gold-tipped horns on top of the head.
- Red saddle cloth with a gold circle and dot rows.
- Red and orange bead collar with a gold bell at the throat.
- Four legs with dark hooves, standing, side view, facing right.
- Not a cow (no hump needed, no dewlap) and not a horse (short muzzle, horns).

### Poses to deliver
1. Standing, side view, facing right (main still).
2. Front or three-quarter head close-up (calm face, then a second face: wonder or shout).
3. Idle loop: head gentle nod, tail flick (for the sheet only; no video render).

---

## Render output (stills only)
Save in `channel/characters/drafts/nandi/`:
- `sheet.png`: all poses and faces, labelled, on a neutral background, with outline on.
- `front.png`: front or three-quarter head close-up, outline on.
- `small-250px.png`: the full bull at 250 px tall, same frame as the main pose.
- `silhouette.png`: the main pose as a flat dark shape on white, to check that it reads as a bull.

Also make a no-outline version of `sheet.png` (for example `sheet-nooutline.png`) if the kit supports it, so the owner can compare.

Code file: `channel/studio/src/soft/cast/Nandi.tsx`, exporting `Nandi`.
- Note: the owner brief uses the path `soft/cast/`. This folder does not exist yet and other creatures sit directly in `soft/` (for example `soft/Garuda.tsx`, `soft/Vanara.tsx`). Create `soft/cast/` only if you need it, and say so in the report.
- Opt-in only. Do not change `SoftPuppet.tsx` or any old look.

Registry row (update `channel/characters/REGISTRY.md`, add a row for Nandi):
| Nandi | creature (Shiva's bull) | draft (2026-11-16 sample; owner has not said yes) | soft/cast/Nandi.tsx : `Nandi` | channel/characters/drafts/nandi/ (sheet.png, front.png, small-250px.png, silhouette.png) | not used by any film yet (planned: Shiva / Puranas) |

Also update the "Not built yet" list in REGISTRY.md: Nandi row, priority 1, status draft.

## Checks before reporting
- Look at `sheet.png` (outline and no-outline if made), `front.png`, `small-250px.png` and `silhouette.png` with the Read tool. Compare with the reference side by side.
- `npx tsc --noEmit` in channel/studio (one remotion process at a time).
- Give the md5 of any old still you touched (should be unchanged).
- Report in plain English, under 100 words: what you built, still paths, the weakest parts, what is not done, and the path choice (`soft/cast/`).
