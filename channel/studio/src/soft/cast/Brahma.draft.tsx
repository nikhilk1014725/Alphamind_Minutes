import React from 'react';
import {Cap, Shp, pd, ell, rr, ik, type MannSt, type V2} from '../Mannequin';

// BRAHMA sample (4-face idea, 3 faces visible). Own drawing, opt-in. Uses only helpers from Mannequin.tsx (Mannequin itself is not changed).
// Units like Mannequin: seat base at (0,0), crown top near y -604. Hero still: scale 1.25 in a 1920x1080 frame.
// Faces: front (full face + white beard), left and right (profile). Back of the head: dark skull + hair, hidden under the crown.
// Crown: 6 tiers, base at y -464 = forehead line (the crown sits on the skull top, it never floats above a gap).
// BODY REDO (2026-11-16): tapered torso (broad shoulders, narrow waist), tapered arms with soft joints (no gold ring joints),
// seated lap with two knees instead of a drum-shaped dhoti, waist band with 2 tassels instead of 5 pegs.

export type BrahmaPal = {
  skin: string; skinDk: string; skinLt: string; cloth: string; clothLn: string; gold: string; goldDk: string; cream: string;
  red: string; green: string; white: string; hair: string; ink: string; lotus: string; stem: string; flag: string;
};
export const BRAHMA_PAL: BrahmaPal = {
  skin: '#B9793F', skinDk: '#8A5227', skinLt: '#D59A5C', cloth: '#F2E6B8', clothLn: '#D8C68A',
  gold: '#D9A52B', goldDk: '#9E7018', cream: '#F7EFD6', red: '#B8322A', green: '#2F7D3E',
  white: '#F4F1E6', hair: '#1C1814', ink: '#3A2412', lotus: '#EE93A6', stem: '#4F8F3D', flag: '#CC3B2B',
};
// All colours one value: used for the solid silhouette.
const monoPal = (c: string): BrahmaPal => ({
  skin: c, skinDk: c, skinLt: c, cloth: c, clothLn: c, gold: c, goldDk: c, cream: c,
  red: c, green: c, white: c, hair: c, ink: c, lotus: c, stem: c, flag: c,
});

const UA = 120, FA = 110;   // arm segment lengths
const soft = (st: MannSt): MannSt => ({ol: 0, ink: st.ink});
const lerp = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Leaf-shaped petal from (cx, cy) at angle ang (degrees), length len, half-width w.
const petal = (cx: number, cy: number, ang: number, len: number, w: number): string => {
  const a = (ang * Math.PI) / 180;
  const ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux;
  const mx = cx + ux * len * 0.5, my = cy + uy * len * 0.5;
  const tx = cx + ux * len, ty = cy + uy * len;
  return `M${cx} ${cy} Q${(mx + px * w).toFixed(1)} ${(my + py * w).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(mx - px * w).toFixed(1)} ${(my - py * w).toFixed(1)} ${cx} ${cy} Z`;
};

// Gold ring joint: disc with a dark dot (same look as Mannequin's ring). Used only for ear rings now.
const JRing: React.FC<{p: V2; r?: number; pal: BrahmaPal; st: MannSt}> = ({p, r = 9, pal, st}) => (
  <g>
    <Shp d={ell(p[0], p[1], r, r)} c={pal.gold} st={st} />
    <circle cx={p[0]} cy={p[1]} r={r * 0.36} fill={st.ink} />
  </g>
);

// Gold armlet: short bar across a limb at fraction t.
const Band: React.FC<{a: V2; b: V2; t: number; pal: BrahmaPal; st: MannSt}> = ({a, b, t, pal, st}) => {
  const m = lerp(a, b, t);
  const L = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 1e-3);
  const px = (-(b[1] - a[1]) / L) * 18, py = ((b[0] - a[0]) / L) * 18;
  return <Cap pts={[[m[0] + px, m[1] + py], [m[0] - px, m[1] - py]]} w={6} c={pal.gold} st={st} />;
};

// Tapered segment as a closed path: width wa at a, width wb at b.
const taper = (a: V2, b: V2, wa: number, wb: number): string => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
  const nx = -dy / L, ny = dx / L;
  return pd([
    [a[0] + (nx * wa) / 2, a[1] + (ny * wa) / 2], [b[0] + (nx * wb) / 2, b[1] + (ny * wb) / 2],
    [b[0] - (nx * wb) / 2, b[1] - (ny * wb) / 2], [a[0] - (nx * wa) / 2, a[1] - (ny * wa) / 2],
  ]) + ' Z';
};

// Limb parts drawn as ONE shape: all outlines first, then all fills, so the joins show no seams.
const Limb: React.FC<{parts: string[]; c: string; st: MannSt}> = ({parts, c, st}) => (
  <g>
    {st.ol > 0 && parts.map((d, i) => <path key={`o${i}`} d={d} fill={st.ink} stroke={st.ink} strokeWidth={2 * st.ol} strokeLinejoin="round" />)}
    {parts.map((d, i) => <path key={`f${i}`} d={d} fill={c} />)}
  </g>
);

// One arm: tapered upper arm and forearm, soft shoulder/elbow/wrist, mitten hand with thumb, gold armlet.
type ArmP = {sh: V2; hand: V2; pick: 'down' | 'fwd' | 'out' | 'back'; pal: BrahmaPal; st: MannSt};
const Arm: React.FC<ArmP> = ({sh, hand, pick, pal, st}) => {
  const el = ik(sh, hand, UA, FA, pick);
  const dx = hand[0] - el[0], dy = hand[1] - el[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
  const thumb: V2 = [hand[0] + (-dy / L) * 12, hand[1] + (dx / L) * 12];
  const parts = [
    taper(sh, el, 38, 30), taper(el, hand, 30, 21),
    ell(sh[0], sh[1], 19, 19), ell(el[0], el[1], 15, 15),
    ell(hand[0], hand[1], 14, 13), ell(thumb[0], thumb[1], 5, 8),
  ];
  return (
    <g>
      <Limb parts={parts} c={pal.skin} st={st} />
      <Band a={sh} b={el} t={0.5} pal={pal} st={st} />
    </g>
  );
};

// Side face (profile). Drawn facing +x; mirror it for the left side.
const SideFace: React.FC<{pal: BrahmaPal; st: MannSt}> = ({pal, st}) => (
  <g>
    <Shp d={ell(0, 0, 24, 32)} c={pal.skinLt} st={st} />
    <Shp d={pd([[20, -4], [36, 8], [20, 12]]) + ' Z'} c={pal.skinLt} st={st} />
    <ellipse cx={8} cy={-8} rx={5} ry={3} fill={pal.ink} />
    <path d="M0 -18 Q8 -24 18 -18" stroke={pal.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M10 20 Q16 22 20 18" stroke={pal.ink} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    <Shp d={pd([[-10, 18], [14, 18], [14, 28], [4, 50], [-8, 40]]) + ' Z'} c={pal.white} st={st} />
    <JRing p={[-20, 2]} r={6} pal={pal} st={st} />
  </g>
);

// Front face: heavy brows, big almond eyes, broad nose, full white beard with dot texture.
const FrontFace: React.FC<{pal: BrahmaPal; st: MannSt}> = ({pal, st}) => (
  <g>
    <Shp d={pd([[-30, -372], [30, -372], [28, -336], [14, -300], [0, -290], [-14, -300], [-28, -336]]) + ' Z'} c={pal.white} st={st} />
    {[-16, -8, 0, 8, 16].map((x) => <circle key={`b1${x}`} cx={x} cy={-340} r={2.2} fill={pal.clothLn} />)}
    {[-12, -4, 4, 12].map((x) => <circle key={`b2${x}`} cx={x} cy={-318} r={2} fill={pal.clothLn} />)}
    <Shp d={ell(0, -412, 46, 50)} c={pal.skinLt} st={st} />
    <path d="M-36 -438 Q-24 -450 -8 -438 M8 -438 Q24 -450 36 -438" stroke={pal.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-30 -420 Q-18 -432 -6 -420 Q-18 -414 -30 -420 Z M6 -420 Q18 -432 30 -420 Q18 -414 6 -420 Z" fill={pal.ink} />
    <circle cx={-16} cy={-422} r={1.8} fill={pal.white} />
    <circle cx={16} cy={-422} r={1.8} fill={pal.white} />
    <path d="M0 -414 Q-4 -402 -8 -398 Q0 -392 7 -398" stroke={pal.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M-11 -378 Q0 -372 11 -378" stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
    <JRing p={[-46, -410]} r={7} pal={pal} st={st} />
  </g>
);

// Crown: tiers narrow going up, jewel dots (red and green), gold spike, red flag at the top right.
const BCrown: React.FC<{base: number; tiers: number; pal: BrahmaPal; st: MannSt}> = ({base, tiers, pal, st}) => {
  const h = 16;
  const top = base - tiers * h;
  return (
    <g>
      {Array.from({length: tiers}).map((_, j) => {
        const w = 150 - j * 20, y = base - (j + 1) * h;
        return (
          <g key={j}>
            <Shp d={rr(-w / 2, y, w, h + 2, 6)} c={pal.gold} st={st} />
            {[-w / 4, 0, w / 4].map((dx, k) => <circle key={k} cx={dx} cy={y + h / 2 + 1} r={4} fill={(j + k) % 2 ? pal.red : pal.green} />)}
          </g>
        );
      })}
      <Shp d={pd([[-12, top + 2], [0, top - 40], [12, top + 2]]) + ' Z'} c={pal.gold} st={st} />
      <circle cx={0} cy={top - 40} r={5} fill={pal.red} />
      <Shp d={pd([[7, top - 12], [60, top - 30], [52, top - 18], [66, top - 6], [10, top - 2]]) + ' Z'} c={pal.flag} st={st} />
    </g>
  );
};

export type BrahmaProps = {outline?: boolean; mono?: string};

// Tapered torso: broad shoulders, narrow waist, rounded shoulder tops.
const TORSO = 'M-30 -302 Q-90 -300 -128 -290 Q-152 -282 -146 -256 Q-140 -226 -100 -196 Q-92 -186 -104 -160 L104 -160 Q92 -186 100 -196 Q140 -226 146 -256 Q152 -282 128 -290 Q90 -300 30 -302 Z';
// Shade on the left side of the torso (drawn with low opacity).
const TORSO_SHADE = 'M-30 -302 Q-90 -300 -128 -290 Q-152 -282 -146 -256 Q-140 -226 -100 -196 Q-92 -186 -104 -160 L-40 -160 Q-62 -200 -56 -246 Q-48 -282 -30 -302 Z';
// Seated lap: wide, low, draped over the cushion.
const LAP = 'M-116 -160 Q-150 -150 -162 -112 Q-170 -72 -132 -58 Q-60 -48 0 -52 Q60 -48 132 -58 Q170 -72 162 -112 Q150 -150 116 -160 Z';

// The figure. outline = dark stroke on every part (false = same parts, no stroke). mono = solid silhouette colour.
export const BrahmaFigure: React.FC<BrahmaProps> = ({outline = true, mono}) => {
  const pal = mono ? monoPal(mono) : BRAHMA_PAL;
  const st: MannSt = {ol: outline && !mono ? 5 : 0, ink: mono ?? pal.ink};
  const sf = soft(st);
  const seatXs = [-132, -108, -84, -60, -36, -12, 12, 36, 60, 84, 108, 132];
  return (
    <g>
      {/* seat: plain cream cushion with dots and a red line */}
      <Shp d={ell(0, -46, 175, 42)} c={pal.cloth} st={st} />
      {seatXs.map((x, i) => <circle key={x} cx={x} cy={-46} r={3.5} fill={i % 2 ? pal.gold : pal.red} />)}
      <Cap pts={[[-160, -8], [160, -8]]} w={5} c={pal.red} st={st} />

      {/* torso: tapered, shade on the left, pectoral lines, navel */}
      <Shp d={TORSO} c={pal.skin} st={st} />
      <g opacity={0.35}><Shp d={TORSO_SHADE} c={pal.skinDk} st={sf} /></g>
      <path d="M-64 -258 Q-36 -230 -6 -256 M64 -258 Q36 -230 6 -256" stroke={pal.skinDk} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-22 -196 Q0 -188 22 -196" stroke={pal.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={-204} r={3} fill={pal.skinDk} />

      {/* beaded necklace across the chest */}
      {Array.from({length: 9}, (_, i) => i).map((i) => {
        const a = Math.PI * (0.1 + (0.8 * i) / 8);
        return <circle key={`n${i}`} cx={Math.cos(a) * 60} cy={-300 + Math.sin(a) * 40} r={3.5} fill={i % 2 ? pal.green : pal.gold} />;
      })}

      {/* jata strand down the chest, sacred thread (dotted cream, gold edge) from right shoulder to left hip */}
      <Cap pts={[[44, -462], [66, -390], [70, -320], [60, -250]]} w={14} c={pal.hair} st={st} />
      <path d={pd([[92, -292], [-100, -132]])} stroke={pal.gold} strokeWidth={13} strokeLinecap="round" fill="none" />
      <path d={pd([[92, -292], [-100, -132]])} stroke={pal.cream} strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d={pd([[92, -292], [-100, -132]])} stroke={pal.white} strokeWidth={3} strokeDasharray="0 9" strokeLinecap="round" fill="none" />

      {/* seated lap (dhoti): cloth, fold lines, two rounded knees, gold hem */}
      <Shp d={LAP} c={pal.cloth} st={st} />
      <Cap pts={[[0, -150], [4, -104], [0, -62]]} w={3} c={pal.clothLn} st={sf} />
      <Cap pts={[[-44, -150], [-72, -116], [-100, -84]]} w={3} c={pal.clothLn} st={sf} />
      <Cap pts={[[44, -150], [72, -116], [100, -84]]} w={3} c={pal.clothLn} st={sf} />
      <Shp d={ell(-106, -104, 46, 36)} c={pal.cloth} st={st} />
      <Shp d={ell(106, -104, 46, 36)} c={pal.cloth} st={st} />
      <Cap pts={[[-128, -56], [128, -56]]} w={6} c={pal.gold} st={st} />

      {/* gold waist band with dots and two small tassels */}
      <Shp d={rr(-112, -180, 224, 24, 8)} c={pal.gold} st={st} />
      {Array.from({length: 9}, (_, i) => -96 + i * 24).map((x, i) => <circle key={`w${x}`} cx={x} cy={-168} r={2.6} fill={i % 2 ? pal.red : pal.white} />)}
      {[-84, 84].map((x) => (
        <g key={`t${x}`}>
          <Cap pts={[[x, -156], [x, -138]]} w={3} c={pal.goldDk} st={st} />
          <circle cx={x} cy={-134} r={5} fill={pal.red} />
        </g>
      ))}

      {/* neck */}
      <Cap pts={[[0, -296], [0, -364]]} w={50} c={pal.skin} st={st} />

      {/* back of the head (hidden under the crown), then the skull, black hair band, side faces, front face */}
      <Shp d={ell(-10, -440, 60, 58)} c={pal.skinDk} st={st} />
      <Shp d={ell(0, -432, 62, 58)} c={pal.skin} st={st} />
      <Shp d={'M-62 -436 Q-60 -496 0 -498 Q60 -496 62 -436 L52 -448 Q0 -476 -52 -448 Z'} c={pal.hair} st={st} />
      <g transform="translate(-58 -420) scale(-1 1)"><SideFace pal={pal} st={st} /></g>
      <g transform="translate(58 -420)"><SideFace pal={pal} st={st} /></g>
      <FrontFace pal={pal} st={st} />
      <BCrown base={-464} tiers={6} pal={pal} st={st} />

      {/* objects first, so the hands grip them on top */}
      <Cap pts={[[-236, -352], [-248, -430]]} w={5} c={pal.stem} st={st} />
      {[-150, -115, -90, -65, -30].map((a) => <Shp key={`p${a}`} d={petal(-248, -436, a, 34, 10)} c={pal.lotus} st={st} />)}
      <circle cx={-248} cy={-436} r={5} fill={pal.gold} />
      <Shp d={rr(-246, -188, 64, 46, 4)} c={pal.cream} st={st} />
      {[-174, -158].map((y) => [-232, -220, -208, -196].map((x) => <circle key={`k${x}${y}`} cx={x} cy={y} r={2.4} fill={pal.goldDk} />))}
      <Cap pts={[[212, -124], [238, -110]]} w={7} c={pal.gold} st={st} />
      <path d="M212 -158 Q242 -172 226 -188" stroke={pal.goldDk} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Shp d={ell(186, -132, 30, 34)} c={pal.gold} st={st} />
      <Shp d={rr(176, -178, 20, 20, 4)} c={pal.goldDk} st={st} />
      {Array.from({length: 11}, (_, i) => i).map((i) => (
        <circle key={`r${i}`} cx={236 + 8 * Math.sin(i * 0.6)} cy={-346 + i * 13} r={4} fill={i % 2 ? pal.red : pal.gold} />
      ))}

      {/* four arms: upper pair raised (lotus left, rosary right), lower pair bent (book left, water pot right) */}
      <Arm sh={[-130, -272]} hand={[-236, -352]} pick="fwd" pal={pal} st={st} />
      <Arm sh={[130, -272]} hand={[236, -352]} pick="back" pal={pal} st={st} />
      <Arm sh={[-130, -236]} hand={[-214, -170]} pick="down" pal={pal} st={st} />
      <Arm sh={[130, -236]} hand={[192, -150]} pick="down" pal={pal} st={st} />
    </g>
  );
};
