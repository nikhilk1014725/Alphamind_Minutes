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
