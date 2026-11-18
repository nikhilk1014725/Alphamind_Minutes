# Soft effects layer (2026-11-15)

Opt-in. A shot with no `fx` and no `shloka` field draws exactly as before (checked: ShortsSheet page is pixel-identical, same md5).
Files: `Fx.tsx` (layers), `Decor.tsx` (traditional decor), `ShlokaCard.tsx` (verse card), `FxTest.tsx` (stills only), field types in `stage/shots.tsx` (`ShotDef`).
Own generic shapes only. Flat, rounded, no outlines.

## `fx` on a shot (soft style only)
Each key is `true` (defaults) or an object. Back layers sit between the set and the puppets, front layers over the whole frame.

| Key | Where | Default (`true`) | Options |
|---|---|---|---|
| `clouds` | back | 3 layers, cream-lilac, slow drift | `layers` 2\|3, `tint` hex, `alpha`, `speed`, `shiftY` (0..1 of height) |
| `stars` | back | gold stars on strings, count by width (6 on 16:9, 4 on 9:16), up to 40% of height | `n`, `kind` star\|lamp\|mix, `color`, `maxY`, `size` |
| `glow` | back | warm orange bloom, breathing, behind the puppet nearest the camera centre (neck height) | `x`,`y` (0..1 of frame, overrides the puppet), `r` (0.36 of the long side), `color`, `strength`, `speed` |
| `embers` | front | 34 small sparks rising | `n`, `kind` ember\|leaf\|mix, `size`, `color` |
| `tone` | front | none | `'warm' \| 'cool' \| 'dusk' \| 'ash'` or `{color, a}` (soft-light wash) |
| `vignette` | front | 0.5 | number 0..1 |
| `grain` | front | 0.5 (very light) | number 0..1 |

Time is shot-local, so embers and clouds restart at every cut. Put the same `fx` on neighbouring shots of a chapter to keep one look.

```ts
{id: 'S38', at: '09.01', t0: 0, set: 'riv', puppets: [...], cam: [...],
 fx: {glow: true, stars: true, clouds: true, embers: true, vignette: 0.55, grain: 0.5}}
// Short (9:16): fewer layers, fewer stars
fx: {glow: true, stars: {n: 3}, clouds: {layers: 2}, embers: {n: 26}, vignette: 0.55}
```

Notes: the shot's own `back` props (door, altar) are drawn over the back layers and can hide them. Keep `embers` size small; keep `glow` behind faces (it is, by z-order).

## `fx.decor`: traditional decor (pick a mix by name)
`decor: ['arches', 'toran', 'diyas', ...]` or `decor: {items: [...], alpha: 0.8, tint: '#e7b24c'}` (`alpha` scales all of it, `tint` = the gold). Own generic shapes, flat, no outlines, low alpha. Pieces sit at the frame edges and floor, never in the middle; back pieces are behind the puppets.

| Name | What | Where |
|---|---|---|
| `arches` | three nested layered arches (plum, gold, maroon bands), dotted carving, warm glow inside, springs from the floor | behind, far |
| `pillars` | a carved pillar each side (diamond carving, bands, tiered capital) and a brass diya stand beside it | behind, far |
| `toran` | marigold garland swags across the top, swaying, with a hanging strand at each join | behind |
| `bells` | gold bells on strings (keeps off the main puppet's head) | behind |
| `lotus` | small lotus pond accent low on the left: two lotuses, pads, ripples | behind |
| `feather` | two peacock feathers rising at the lower right | behind |
| `rangoli` | lotus / paisley / diamond strip along the bottom edge | behind |
| `smoke` | thin incense curls rising from the diya stands | behind |
| `diyas` | a row of small lamps on the floor with flames and light pools | behind |
| `frame` | dotted rail along the frame edge with a lotus fan in each corner | over the picture |

Good mixes: 16:9 temple court `['arches','pillars','toran','diyas','rangoli','smoke','frame']`; Short `['pillars','toran','bells','diyas','rangoli','smoke','frame','feather']`. Stills show both (`film-fx`, `short-fx`); `film-decor-all` and `short-decor-all` show every item at once (too busy to ship; use 4 to 7).
Notes: `smoke` is drawn from the stand positions, so use it with `pillars` (or pass nothing and accept the side positions). `lotus` and `feather` can sit on a pillar stand; on a Short they are placed above the 260 px subtitle zone. `arches` hide the set's walls and horizon behind a translucent band; the middle stays open. Keep the same `decor` on the neighbouring shots of a chapter, and change the mix per chapter for a new "tradition". `CornerOrnament` and `CornerFan` are exported for other overlays (the shloka card uses them).

## `shloka` on a shot (chanted verse card, owner rule: above the video, never over a character)
```ts
shloka: {
  ref: 'Rudrashtakam 1 - Ramcharitmanas, Uttara Kanda',
  words: [{w: 'नमामी', gloss: 'I bow'}, {w: 'ईशम्', gloss: 'to the Lord'}, ...],
  meaning: 'I bow to the Lord, the Ruler, ...',
  start: 0.5, end: 6.5,          // shot-local seconds the words are chanted (default 0.9 .. shot end - 0.9)
  // optional: times: [0.5, 1.2, ...]  start second of each word (overrides start/end)
  // optional: rows (default 1 on 16:9, 2 on 9:16), size (Devanagari multiplier), ornament (default true)
}
```
- Layout: a clean band at the TOP. While a shot has `shloka`, `SoftShotView` scales the whole scene (set, puppets, grade, front fx) to `SHLOKA_SCALE` (film 0.76, Short 0.78) and anchors it at the bottom, with a soft fade on its top and side edges. So the band is empty: top 24 percent on 16:9, top 22 percent on 9:16 (the card starts below the top 120 px app UI).
- The band has a dark-to-transparent backdrop, the Devanagari words in gold with a small English gloss under each, a dotted double border and lotus corners (`ornament: false` to drop them).
- The current word turns white-hot, its gloss turns teal, chanted words stay gold, coming words are dim. Word time is shared by word length unless `times` is given. Get exact times from the chant audio when it exists.
- The English meaning is a subtitle line at the bottom (film bottom 54 px; Short bottom 260 px, same look as the film subtitle). Leave that line's `cap` empty in the timeline so the subtitle does not repeat it.
- `shot.screen` (title plates) is still drawn; do not put a plate over the band during a shloka shot.
- Fades in 0.55 s, out 0.5 s.
- Devanagari font stack: Kohinoor Devanagari, Devanagari MT, Devanagari Sangam MN (all on this Mac; the render machine needs one of them).
- Split sandhi words into chanting words yourself (Rudrashtakam 1 line is `नमामी | ईशम् | ईशान | ...`).

## Subtitle keyword highlight (`stage/Film.tsx`)
A line in `timeline.json` may carry `"hl": ["quiet", "two words"]`. Those words are teal (#5fe0d0). Whole words, any case. No `hl` = unchanged. Same safe zone (bottom 260 px on 9:16).

## Test stills
`FxTestFilm` (1920x1080) and `FxTestShort` (1080x1920) in Root.tsx. Props: `what`, `shot` = shot id.
```
npx remotion still FxTestFilm ../out/fx-test/film-fx.png --frame=100
npx remotion still FxTestShort ../out/fx-test/shloka-short.png --frame=100 --props='{"what":"shloka","format":"short","shot":"a12","hl":[]}'
```
`what` = fx | all (every decor item) | shloka | plain. Stills in `channel/out/fx-test/`: film-fx, short-fx, film-decor-all, short-decor-all, shloka-film, shloka-short.

## Ornate skin (opt-in, 2026-11-16)
`orn` on a puppet makes the soft puppets rich like cut-leather temple puppets. Default OFF: no `orn` = draws exactly as before (checked: VibCast frames 0 and 1 and ShortsSheet page 0, same md5 before and after).
Files: `Ornate.tsx` (presets + overlay pieces), `SoftPuppet.tsx` (prop `orn`, pieces drawn inside each body part's group so they follow the rig), `OrnCast.tsx` (test stills only). `PSpec.orn` in `stage/shots.tsx` passes it from a shot; the film's cast specs (`vib-cast.ts`) are NOT changed, so no film is affected.

```ts
// in a shot:  {id: 'b', ...RAM, x: 1000, y: 960, orn: true}          // preset by kind (ram -> 'rama')
//             {id: 'a', ...VIB, orn: 'vibhishana'}                    // preset by name
//             {id: 'x', ...COMP1, orn: {preset: 'comp1', neck: 3}}    // preset + overrides
<SoftPuppet kind="ram" orn />   // same prop on the puppet itself
```
`orn` = `true` | preset name | `{preset?, ...fields}`. Silhouettes (`sil`) ignore it. Faces are never covered (head pieces stay above the brows and outside the face outline).

Presets (`ORN_PRESETS`): `vibhishana, rama, lakshmana, ravana, indrajit, hanuman, sugriva, angada, sharabha, mainda, jambavan, brahma, sita, comp1..comp4, minister, diner`. Kind defaults: laks, ram, sita, indra (kavach Indrajit), indy (young; `comp1`), hanu, vib, ravan, brahma, jamb.

| Field | What |
|---|---|
| `gold` `goldDk` `pale` `gem` `gem2` | metal, dark metal edge, pale highlight, two jewel colours |
| `glow` `glowA` | warm back-glow disc behind the figure (colour or null, alpha). Drawn per puppet before the body |
| `rim` | thin pale rim light on the left edges of torso, arms, cloth, head (null = off) |
| `border` `borderBase` `borderMotif` | hem border band on the lower cloth: `lotus` / `zigzag` / `dots` / `paisley` / null, base and motif colours |
| `pattern` `patCol` `patA` | fabric pattern clipped to the cloth (and chest sash, shawl): `dots` / `diamond` / `floral` / `stripe` / null |
| `apron` | decorated kite-shaped front panel on the dhoti (needs a border) |
| `neck` (0..4) `pendant` `collar` `beads` | necklace layers with beads, centre pendant, broad gold collar, prayer-bead string (colour) |
| `armlet` (0..2) `bracelet` `anklet` `earring` `pauldron` | jewellery; two armlets = heavier; pauldron = gold shoulder plates |
| `kavach` | lotus-scale plates, rim and medallion over the kavach (Indrajit) |
| `crown` | `none` / `simple` / `jewel` (vanara crown) / `tall` (jewelled cone) / `ten` (cone + crests, Ravana) |
| `halo` | `none` / `disc` (gold ring with dots) / `lotus` (petal fan); follows head tilt and lean |
| `shawl` `shawlBorder` | two draped panels over the shoulders with border, fringe, pattern |
| `chestCol` | recolours the Lakshmana-type diagonal chest sash |
| `headband` | coloured cloth band on a crownless vanara |
| `quiver` | quiver with arrows behind the right shoulder |
| `bun` | jewelled circlet and cord on the hair bun (crownless humans) |
| `perf` `rivets` `edge` | perforation dots on arms and torso edges; rivet circles at shoulder, elbow, wrist, hip and on the cloth (thigh, shin); thin darker inner edge on shapes |

Weapons (`mace`, `bow`) and the vanara tail get decoration too when `orn` is on.
Notes: the glow of one puppet is drawn over a neighbour that is drawn earlier (same y), keep `glowA` low in crowded shots or set `glow: null`. Pattern and clip ids are shared by colour, which is safe because identical ids always hold identical shapes.
Test stills: `npx remotion still OrnCast ../out/vib-stills/ornate-cast-1.png --frame=0` (frames 0 to 2 = cast sheets, 3 = full body, 4 = a real shot through `SoftShotView` with `orn` on the specs). Results are in `channel/out/vib-stills/ornate-*.png`.

## Garuda (creature, 2026-11-16, stills only)
`soft/Garuda.tsx`: `<Garuda pose="fan" | "perch" | "front" x y size flip glow f />`. Origin = chest centre; about 780 px wide at `size` 1 in the fan pose.
- `fan`: side view, wings raised and fanned; flap loop on by default (4 keys, 32 frames). `flap={false}` to freeze.
- `perch`: side view, wings folded, sits on a branch; chest breathing (`f` drives it).
- `front`: front view, wings spread.
- `glow`: warm back-glow. `flip`: face left. Old Garuda (`stage/props2.tsx`) is untouched.
- Test still composition: `npx remotion still GarudaTest ../out/garuda-test/garuda-fan.png --props='{"pose":"fan"}'` (small: `"size":0.32`). Stills live in `channel/out/garuda-test/` and `channel/characters/drafts/garuda/`.

## Vanara (monkey, 2026-11-16, stills only)
`soft/Vanara.tsx`: `<Vanara x y s pose variant flip f spear glow mood />`. Feet at (x, y), head top about 360 * s above. Own drawing: the `hanu` rig in `SoftPuppet.tsx` is untouched.
- `pose`: `stand`, `run` (4 keys: `f` % 4), `leap`, `hold` (raised tree trunk), `throw` (boulder), `sit`.
- `variant`: `leader` (Hanuman-like: gold armlets, jewelled headband, dotted tail), `soldier` (red waist cloth; `spear` adds a spear), `crowd` (dark silhouette with a warm rim light, no face; for big crowds).
- `mood` (leader and soldier faces): `calm`, `angry`, `wonder`, `sad`. `glow`: warm back-glow. `flip`: face left.
- Crowd at 60 px: `s` = 0.167 (about 60 px tall). Test still composition: `npx remotion still VanaraTest ../characters/drafts/vanara/vanara-stand.png --frame=0` (frames 0 to 11 = the stills listed in REGISTRY.md; 11 = head close-up, not checked yet).

## Mannequin kit and Hanuman (2026-11-16, stills only)
`soft/Mannequin.tsx`: generic jointed figure. `<Mannequin pose="stand|walk|point|hold|sit|bow|namaste|leap|mountain" view="side|front" head="monkey|human|bird|deer" headView="profile|three|front" mood="calm|wonder|angry|shout|sad|joy" outline crown={5} pal={...} f x y s flip glow>{children}</Mannequin>`. `outline={false}` = same shapes without the dark outline. `poseJoints(pose, f, view)` gives hand and foot points for props (children are drawn last, in local units). `MannHead` draws a head alone (for face sheets).
`soft/Hanuman.tsx`: `<Hanuman pose weapon="mace|spear|none" pal={...} crown flag .../>` on the kit. Default palette = `HANUMAN_PAL` (ochre, vermilion, gold). Crowd soldiers: change `pal`, `crown` (0 to 5) and `weapon`.
Units: feet at (0,0), facing right, head top about -680 at s=1 (so s 0.36 is about 250 px). Stills: `npx remotion still HanumanTest ../characters/drafts/hanuman/<name>.png --frame=N` (pages listed at the top of the file); `npx remotion still HanumanSheet ../characters/drafts/hanuman/sheet-outline.png` (`--props='{"outline":false}'` for no outline). Not used by any film yet.

## Ravana (ten heads, 2026-11-16, stills only)
`soft/Ravana.tsx`: `<Ravana x y s flip mood="calm|angry|laugh|sad|stern|smirk|shout" mourn bust outline pal />`. Feet at (0, 0), main head centre about (0, -515), tallest crown about -790 at s = 1. Own drawing: uses the kit's `Cap`, `Shp`, `Ring`, `Dots`, `Crown`, `ik`, `poseJoints` from `Mannequin.tsx` (`ik` was exported; nothing else in the kit changed). `RavHead` draws one profile head alone. Palettes: `RAVANA_PAL` (green dhoti), `RAVANA_PLUM` (dark variant), `RAVANA_SIL` (silhouette). Stills: `npx remotion still RavanaSheet ../characters/drafts/ravana/sheet-outline.png` (`--props='{"outline":false}'` for no outline), `RavanaTest --frame=N` (pages listed at the top of the file), `RavanaSmall`. Not used by any film yet.
