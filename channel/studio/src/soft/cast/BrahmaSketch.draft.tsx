import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// BRAHMA, sketch redo (2026-11-16). Copies the bible sketch look (scratchpad bible-media/23-brahma.png):
// standing figure in water, three faces (the fourth is at the back, hidden), a crown on each head sitting on the skull top,
// white beard, red sash, white dhoti, Veda (palm-leaf), kamandalu, rudraksha mala, lotus, gold halo, dark blue sky.
// Flat soft look, no outline (the sketch has none). No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.
// Units: the sketch itself, 800 x 960. Feet about y 862, crown top about y 146, water line y 740.

export const SK = {
  bg: '#3D407C', lilac: '#6E71B5', star: '#FFF6DA',
  halo: '#F6DC8C', haloLn: '#D9A93F',
  skin: '#E39F6C', skinDk: '#B8714A', skinLt: '#F0B684',
  white: '#F3F1F5', grey: '#CFC8D6', ink: '#3B2417', mouth: '#9A3A2A',
  red: '#B9322B', gold: '#D8A437', goldDk: '#A97A22', green: '#2E8A4A',
  cloth: '#F5F1EA', clothLn: '#CDC6CF',
  cream: '#EBDCA9', creamLn: '#B5914F',
  brown: '#8C5A2E', brownDk: '#5C3A1B',
  lotus: '#F2A6BA', lotusDk: '#E07F9C', stem: '#4E8B3A',
  bead: '#8E3D27', beadLt: '#C0715A',
  water: '#2F5F8F', wave: '#9ECBEA',
};
export type SkPal = Record<keyof typeof SK, string>;
export const monoPal = (c: string): SkPal => Object.keys(SK).reduce((o, k) => ({...o, [k]: c}), {} as SkPal);

const NO: MannSt = {ol: 0, ink: SK.ink};

// Tapered segment as a closed path: width wa at a, width wb at b.
const taper = (a: V2, b: V2, wa: number, wb: number): string => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
  const nx = -dy / L, ny = dx / L;
  return pd([
    [a[0] + (nx * wa) / 2, a[1] + (ny * wa) / 2], [b[0] + (nx * wb) / 2, b[1] + (ny * wb) / 2],
    [b[0] - (nx * wb) / 2, b[1] - (ny * wb) / 2], [a[0] - (nx * wa) / 2, a[1] - (ny * wa) / 2],
  ]) + ' Z';
};
// Unit normal of a segment a -> b.
const nrm = (a: V2, b: V2): V2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
  return [-dy / L, dx / L];
};
const off = (p: V2, n: V2, k: number): V2 => [p[0] + n[0] * k, p[1] + n[1] * k];

// Upper arm + forearm as tapered shapes, soft elbow, darker shade strip on one side (volume).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: SkPal}> = ({sh, el, hand, pal}) => {
  const n1 = nrm(sh, el), n2 = nrm(el, hand);
  return (
    <g>
      <Shp d={taper(sh, el, 40, 32)} c={pal.skin} st={NO} />
      <Shp d={taper(el, hand, 32, 22)} c={pal.skin} st={NO} />
      <Shp d={ell(sh[0], sh[1], 20, 20)} c={pal.skin} st={NO} />
      <Shp d={ell(el[0], el[1], 16, 16)} c={pal.skin} st={NO} />
      <g opacity={0.3}>
        <Shp d={taper(off(sh, n1, 12), off(el, n1, 10), 14, 11)} c={pal.skinDk} st={NO} />
        <Shp d={taper(off(el, n2, 9.6), off(hand, n2, 6.6), 11, 8)} c={pal.skinDk} st={NO} />
      </g>
    </g>
  );
};

// Mitten hand with a thumb, on top of whatever it holds.
const Hand: React.FC<{el: V2; hand: V2; pal: SkPal}> = ({el, hand, pal}) => {
  const n = nrm(el, hand);
  const th = off(hand, n, 12);
  return (
    <g>
      <Shp d={ell(hand[0], hand[1], 15, 14)} c={pal.skin} st={NO} />
      <Shp d={ell(th[0], th[1], 6, 9)} c={pal.skin} st={NO} />
    </g>
  );
};

// Face: beard (white, pointed), mustache, white brows (as in the sketch), eyes, nose, mouth.
// Drawn in units around (cx, cy); s = scale, L = beard length in units.
const Face: React.FC<{cx: number; cy: number; s: number; L: number; pal: SkPal}> = ({cx, cy, s, L, pal}) => {
  const p = (x: number, y: number) => `${(cx + x * s).toFixed(1)} ${(cy + y * s).toFixed(1)}`;
  const sw = (w: number) => Math.max(1.5, w * s);
  return (
    <g>
      <path
        d={`M${p(-30, 28)} Q${p(-46, 90)} ${p(-24, L * 0.62)} Q${p(0, L)} ${p(24, L * 0.62)} Q${p(46, 90)} ${p(30, 28)} Q${p(0, 50)} ${p(-30, 28)} Z`}
        fill={pal.white}
      />
      {[-16, 0, 16].map((x) => (
        <path key={`s${x}`} d={`M${p(x, 66)} Q${p(x * 0.8, L * 0.45)} ${p(x * 0.4, L * 0.8)}`} stroke={pal.grey} strokeWidth={sw(2.5)} fill="none" strokeLinecap="round" />
      ))}
      <path d={`M${p(-26, 30)} Q${p(-13, 20)} ${p(0, 28)} Q${p(13, 20)} ${p(26, 30)} Q${p(13, 38)} ${p(0, 34)} Q${p(-13, 38)} ${p(-26, 30)} Z`} fill={pal.white} />
      <path d={`M${p(-26, -20)} Q${p(-17, -31)} ${p(-6, -21)}`} stroke={pal.white} strokeWidth={sw(6)} fill="none" strokeLinecap="round" />
      <path d={`M${p(6, -21)} Q${p(17, -31)} ${p(26, -20)}`} stroke={pal.white} strokeWidth={sw(6)} fill="none" strokeLinecap="round" />
      <ellipse cx={cx - 19 * s} cy={cy - 8 * s} rx={11 * s} ry={6.5 * s} fill={pal.white} />
      <ellipse cx={cx + 19 * s} cy={cy - 8 * s} rx={11 * s} ry={6.5 * s} fill={pal.white} />
      <circle cx={cx - 19 * s} cy={cy - 8 * s} r={4.2 * s} fill={pal.ink} />
      <circle cx={cx + 19 * s} cy={cy - 8 * s} r={4.2 * s} fill={pal.ink} />
      <path d={`M${p(0, -2)} Q${p(-5, 12)} ${p(-9, 16)} Q${p(0, 20)} ${p(8, 16)}`} stroke={pal.skinDk} strokeWidth={sw(3)} fill="none" strokeLinecap="round" />
      <path d={`M${p(-12, 44)} Q${p(0, 54)} ${p(12, 44)}`} stroke={pal.mouth} strokeWidth={sw(3.5)} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Crown: gold tiers (band on the skull top, two tiers, spike), red and green gems. k = size.
// The band starts at `top` (the skull top), so the crown sits on the head with no gap.
const Crown: React.FC<{cx: number; top: number; k: number; pal: SkPal}> = ({cx, top, k, pal}) => (
  <g>
    <Shp d={rr(cx - 62 * k, top, 124 * k, 24 * k, 5 * k)} c={pal.gold} st={NO} />
    <circle cx={cx - 34 * k} cy={top + 12 * k} r={4.5 * k} fill={pal.green} />
    <circle cx={cx} cy={top + 12 * k} r={5 * k} fill={pal.red} />
    <circle cx={cx + 34 * k} cy={top + 12 * k} r={4.5 * k} fill={pal.green} />
    <Shp d={rr(cx - 46 * k, top - 34 * k, 92 * k, 36 * k, 6 * k)} c={pal.gold} st={NO} />
    <circle cx={cx - 28 * k} cy={top - 16 * k} r={3.5 * k} fill={pal.green} />
    <circle cx={cx} cy={top - 16 * k} r={5 * k} fill={pal.red} />
    <circle cx={cx + 28 * k} cy={top - 16 * k} r={3.5 * k} fill={pal.green} />
    <Shp d={rr(cx - 26 * k, top - 62 * k, 52 * k, 30 * k, 5 * k)} c={pal.gold} st={NO} />
    <Shp d={pd([[cx - 14 * k, top - 58 * k], [cx, top - 90 * k], [cx + 14 * k, top - 58 * k]]) + ' Z'} c={pal.gold} st={NO} />
    <circle cx={cx} cy={top - 90 * k} r={5 * k} fill={pal.red} />
  </g>
);

// One head: skull, face, crown on top. top = skull top = crown band top.
const HeadSet: React.FC<{cx: number; top: number; rx: number; ry: number; s: number; L: number; k: number; pal: SkPal}> = ({cx, top, rx, ry, s, L, k, pal}) => (
  <g>
    <Shp d={ell(cx, top + ry, rx, ry)} c={pal.skin} st={NO} />
    <Face cx={cx} cy={top + ry} s={s} L={L} pal={pal} />
    <Crown cx={cx} top={top} k={k} pal={pal} />
  </g>
);

// Lotus petal from (cx, cy) at angle ang (degrees), length len, half-width w.
const petal = (cx: number, cy: number, ang: number, len: number, w: number): string => {
  const a = (ang * Math.PI) / 180;
  const ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux;
  const mx = cx + ux * len * 0.5, my = cy + uy * len * 0.5;
  const tx = cx + ux * len, ty = cy + uy * len;
  return `M${cx} ${cy} Q${(mx + px * w).toFixed(1)} ${(my + py * w).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(mx - px * w).toFixed(1)} ${(my - py * w).toFixed(1)} ${cx} ${cy} Z`;
};

const TORSO = 'M372 372 Q336 380 310 400 Q296 416 302 470 Q310 530 318 584 L482 584 Q490 530 498 470 Q504 416 490 400 Q464 380 428 372 Z';
const TORSO_SHADE = 'M372 372 Q336 380 310 400 Q296 416 302 470 Q310 530 318 584 L356 584 Q346 530 348 470 Q350 410 372 372 Z';
const DHOTI = 'M316 590 L484 590 Q498 720 494 856 L404 856 Q401 760 400 700 Q399 760 396 856 L306 856 Q302 720 316 590 Z';
const MALA: V2[] = Array.from({length: 12}, (_, i) => {
  const t = i / 11, u = 1 - t;
  return [u * u * 588 + 2 * u * t * 616 + t * t * 552, u * u * 312 + 2 * u * t * 340 + t * t * 374];
});

// Sky, halo, lilac sun, stars, water and waves. Sketch coordinates (drawn wide, so any frame is covered).
const STARS = Array.from({length: 34}, (_, i) => ({x: ((i * 157) % 1000) - 120, y: ((i * 89) % 700) + 12, r: 1.6 + (i % 3) * 0.7}));
export const SketchBg: React.FC = () => (
  <g>
    <rect x={-1000} y={0} width={2400} height={960} fill={SK.bg} />
    {STARS.map((s, i) => <circle key={`st${i}`} cx={s.x} cy={s.y} r={s.r} fill={SK.star} />)}
    <circle cx={400} cy={322} r={236} fill={SK.lilac} />
    <path d="M238 480 L238 300 A162 170 0 0 1 562 300 L562 480 Z" fill={SK.halo} stroke={SK.haloLn} strokeWidth={6} />
    <rect x={-1000} y={740} width={2400} height={220} fill={SK.water} />
    <g fill="none" stroke={SK.wave} strokeWidth={4} strokeLinecap="round">
      {[776, 830, 884].map((y, r) =>
        Array.from({length: 20}, (_, i) => -900 + r * 40 + i * 96).map((x) => <path key={`w${r}${x}`} d={`M${x} ${y} q 22 -16 44 0`} />),
      )}
    </g>
  </g>
);

// The figure, in sketch coordinates. pal = SK for the look, monoPal(c) for a silhouette.
export const BrahmaSketchFigure: React.FC<{pal?: SkPal}> = ({pal = SK}) => (
  <g>
    {/* neck and torso, tapered, shade on the left side */}
    <Cap pts={[[400, 330], [400, 390]]} w={46} c={pal.skin} st={NO} />
    <Shp d={TORSO} c={pal.skin} st={NO} />
    <g opacity={0.22}><Shp d={TORSO_SHADE} c={pal.skinDk} st={NO} /></g>

    {/* red sash, from left shoulder to right hip */}
    <Cap pts={[[334, 404], [470, 590]]} w={36} c={pal.red} st={NO} />

    {/* white dhoti with fold lines and hem */}
    <Shp d={DHOTI} c={pal.cloth} st={NO} />
    <Cap pts={[[356, 606], [346, 720], [342, 842]]} w={3.5} c={pal.clothLn} st={NO} />
    <Cap pts={[[444, 606], [454, 720], [458, 842]]} w={3.5} c={pal.clothLn} st={NO} />
    <Cap pts={[[306, 846], [396, 846]]} w={4} c={pal.clothLn} st={NO} />
    <Cap pts={[[404, 846], [494, 846]]} w={4} c={pal.clothLn} st={NO} />
    <Shp d={rr(314, 576, 172, 22, 6)} c={pal.gold} st={NO} />

    {/* feet in the water */}
    <Shp d={ell(348, 862, 44, 14)} c={pal.skin} st={NO} />
    <Shp d={ell(452, 862, 44, 14)} c={pal.skin} st={NO} />

    {/* side heads (behind the arms) */}
    <HeadSet cx={287} top={276} rx={44} ry={50} s={0.8} L={150} k={0.66} pal={pal} />
    <HeadSet cx={513} top={276} rx={44} ry={50} s={0.8} L={150} k={0.66} pal={pal} />

    {/* four arms: upper pair raised (Veda left, mala right), lower pair bent (kamandalu left, lotus right) */}
    <Limb sh={[312, 418]} el={[226, 396]} hand={[262, 340]} pal={pal} />
    <Limb sh={[488, 418]} el={[574, 400]} hand={[572, 330]} pal={pal} />
    <Limb sh={[318, 456]} el={[262, 524]} hand={[276, 606]} pal={pal} />
    <Limb sh={[482, 456]} el={[540, 524]} hand={[522, 626]} pal={pal} />

    {/* kamandalu (water pot) with handle loop */}
    <path d="M264 618 Q276 586 290 618" stroke={pal.brownDk} strokeWidth={5} fill="none" strokeLinecap="round" />
    <Shp d={rr(264, 614, 24, 24, 4)} c={pal.brown} st={NO} />
    <Shp d={ell(276, 664, 32, 30)} c={pal.brown} st={NO} />
    <g opacity={0.35}><Shp d={ell(288, 672, 16, 22)} c={pal.brownDk} st={NO} /></g>

    {/* Veda: palm-leaf manuscript, held at the upper left */}
    <Shp d={rr(146, 326, 152, 32, 4)} c={pal.cream} st={NO} />
    <path d={rr(146, 326, 152, 32, 4)} fill="none" stroke={pal.creamLn} strokeWidth={2.5} />
    {[334, 342, 350].map((y) => <Cap key={`v${y}`} pts={[[162, y], [284, y]]} w={2.5} c={pal.creamLn} st={NO} />)}

    {/* rudraksha mala, held at the upper right */}
    {MALA.map((b, i) => (
      <g key={`m${i}`}>
        <circle cx={b[0]} cy={b[1]} r={5.5} fill={pal.bead} />
        <circle cx={b[0] - 1.5} cy={b[1] - 1.5} r={1.6} fill={pal.beadLt} />
      </g>
    ))}

    {/* lotus at the lower right: stem, back petals, front petals, centre */}
    <Cap pts={[[523, 604], [523, 684]]} w={6} c={pal.stem} st={NO} />
    {[-140, -40].map((a) => <Shp key={`lb${a}`} d={petal(523, 604, a, 36, 14)} c={pal.lotusDk} st={NO} />)}
    {[-160, -125, -90, -55, -20].map((a) => <Shp key={`lf${a}`} d={petal(523, 604, a, 46, 16)} c={pal.lotus} st={NO} />)}
    <circle cx={523} cy={604} r={5} fill={pal.gold} />

    {/* hands on top of what they hold */}
    <Hand el={[226, 396]} hand={[262, 340]} pal={pal} />
    <Hand el={[574, 400]} hand={[572, 330]} pal={pal} />
    <Hand el={[262, 524]} hand={[276, 606]} pal={pal} />
    <Hand el={[540, 524]} hand={[522, 626]} pal={pal} />

    {/* front head (the big face), last so it sits over the neck and torso */}
    <HeadSet cx={400} top={238} rx={60} ry={60} s={1} L={230} k={1} pal={pal} />
  </g>
);
