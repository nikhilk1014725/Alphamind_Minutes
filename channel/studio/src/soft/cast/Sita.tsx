import React, {useId} from 'react';
import {Cap, Dots, Ring, Shp, ell, ik, pd, rr} from '../Mannequin';
import type {MannSt, V2} from '../Mannequin';

// Sita: own sample on the shared Mannequin kit (soft/Mannequin.tsx: Shp, Cap, Ring, Dots, ik, pd, ell, rr).
// Seated on a round cushion (pray-sit, the reference pose) and standing poses for the sheet.
// Profile head with a 3-tier gold crown, red jewel and bindi, big gold earring, one long dark hair sheet with dot rows,
// vermilion blouse, pale cream saree with a red-orange border and dot pattern, tapered limbs with a darker side, bangles.
// Opt-in: only shots that import it draw it. No existing rig or kit part is changed.
// Units: ground at (0, 0). Drawn facing right (+x); `face` 'left' (default, as the reference) mirrors it.
// Seated: crown top about -540 at s = 1. Standing: crown top about -730.

const OL = 5;
const UA = 125, FA = 116;   // arm segment lengths (as the kit)

export type SitaPal = {
  skin: string; skinDk: string; hair: string; hairHi: string; blouse: string; blouseDk: string;
  saree: string; sareeDk: string; border: string; gold: string; goldHi: string; goldDk: string;
  red: string; lip: string; seat: string; seatRim: string; ink: string; glow: string;
};
export const SITA_PAL: SitaPal = {
  skin: '#E8D3A0', skinDk: '#C9AD72', hair: '#1F1B1A', hairHi: '#3A3330', blouse: '#C4452B', blouseDk: '#8E2F1E',
  saree: '#F1E4B8', sareeDk: '#D8C58E', border: '#C8502E', gold: '#D6A640', goldHi: '#F3D57A', goldDk: '#A87C2A',
  red: '#B3262B', lip: '#B5493A', seat: '#EEDDA6', seatRim: '#C8502E', ink: '#4A2E1C', glow: '#FFF1C0',
};
const K = '#151012';
const SIL_PAL: SitaPal = {
  skin: K, skinDk: K, hair: K, hairHi: K, blouse: K, blouseDk: K, saree: K, sareeDk: K, border: K, gold: K, goldHi: K,
  goldDk: K, red: K, lip: K, seat: K, seatRim: K, ink: K, glow: K,
};

export type SitaPose = 'pray-sit' | 'stand-profile' | 'stand-front' | 'walk-profile' | 'point-profile';
export type SitaView = 'profile' | 'front' | 'three';
export type SitaMood = 'calm' | 'devotion' | 'sad' | 'worry' | 'joy';
export type SitaProps = {
  x?: number; y?: number; s?: number; face?: 'left' | 'right'; pose?: SitaPose; mood?: SitaMood; f?: number;
  outline?: boolean; glow?: boolean; cushion?: boolean; sil?: boolean; pal?: Partial<SitaPal>;
};

// ---------- geometry helpers (tapered ribbons: a centre line with a half-width at each point)
const normals = (pts: V2[]): V2[] => pts.map((_, i) => {
  const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
  const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
  return [-dy / m, dx / m];
});
const offsetPts = (pts: V2[], ws: number[], k: number): V2[] => {
  const N = normals(pts);
  return pts.map((p, i) => [p[0] + N[i][0] * ws[i] * k, p[1] + N[i][1] * ws[i] * k] as V2);
};
const ribbon = (pts: V2[], ws: number[]): string => pd([...offsetPts(pts, ws, 1), ...offsetPts(pts, ws, -1).reverse()]) + ' Z';
// darker (or lighter) strip along one side of a ribbon: side +1 or -1
const shade = (pts: V2[], ws: number[], side: number): string => ribbon(offsetPts(pts, ws, 0.5 * side), ws.map((w) => w * 0.5));
const lerpV = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// ---------- pose geometry
type Geo = {
  H: V2; N: V2; Hd: V2; shN: V2; shF: V2; eN: V2; hN: V2; eF: V2; hF: V2; fingerN: V2 | null;
  seated: boolean; front: boolean; feetN: V2; feetF: V2; pallu: V2[]; pw: number[]; hairLen: number;
};
const geo = (pose: SitaPose, f: number): Geo => {
  const b = 2.2 * Math.sin((f * 2 * Math.PI) / 90);   // breathing
  const a = [0, 1, 0, -1][f % 4];                      // walk swing
  if (pose === 'pray-sit') {
    const H: V2 = [0, -100], N: V2 = [12, -340 + b], Hd: V2 = [22, -436 + b];
    const shN: V2 = [N[0] + 18, N[1] + 24], shF: V2 = [N[0] - 30, N[1] + 26];
    const hN: V2 = [120, -314 + b], hF: V2 = [104, -326 + b];
    return {
      H, N, Hd, shN, shF, eN: ik(shN, hN, UA, FA, 'down'), hN, eF: ik(shF, hF, UA, FA, 'down'), hF, fingerN: null,
      seated: true, front: false, feetN: [0, 0], feetF: [0, 0],
      pallu: [[shF[0] + 10, shF[1] + 12], [-4, -250], [38, -180], [104, -112]], pw: [24, 30, 34, 30], hairLen: 260,
    };
  }
  const front = pose === 'stand-front';
  const H: V2 = [0, -290], N: V2 = [front ? 0 : 8, -530 + b], Hd: V2 = [front ? 0 : 18, -626 + b];
  const shN: V2 = front ? [56, N[1] + 24] : [N[0] + 18, N[1] + 24], shF: V2 = front ? [-56, N[1] + 24] : [N[0] - 30, N[1] + 26];
  let hN: V2 = [H[0] + 52, -336], hF: V2 = [H[0] - 40, -342];
  let feetN: V2 = [40, 0], feetF: V2 = [-30, 0];
  let fingerN: V2 | null = null;
  let pallu: V2[] = [[-14, -494], [-8, -400], [24, -290], [56, -170], [66, -70]];
  let pw = [22, 28, 32, 34, 30];
  if (pose === 'walk-profile') {
    hN = [70, -380 + b]; hF = [-56, -372];
    feetN = [60 + 44 * a, 0]; feetF = [-40 - 44 * a, 0];
  } else if (pose === 'point-profile') {
    hN = [200, -512]; fingerN = [240, -518];
  } else if (front) {
    hN = [70, -340]; hF = [-70, -340];
    feetN = [18, 0]; feetF = [-18, 0];
    pallu = [[-50, -494], [-30, -400], [0, -310], [30, -230], [56, -140]];
    pw = [22, 26, 30, 32, 30];
  }
  const eN = ik(shN, hN, UA, FA, front ? 'down' : pose === 'walk-profile' ? 'fwd' : 'out');
  const eF = ik(shF, hF, UA, FA, front ? 'down' : 'back');
  return {
    H, N, Hd, shN, shF, eN, hN, eF, hF, fingerN, seated: false, front, feetN, feetF, pallu, pw, hairLen: 300,
  };
};

// ---------- body parts
const skirtD = (g: Geo): string => {
  const H = g.H, fn = g.feetN, ff = g.feetF;
  return `M${H[0] - 64} ${H[1] - 10} L${H[0] + 70} ${H[1] - 10} C${H[0] + 86} ${H[1] - 160} ${fn[0] + 64} ${-120} ${fn[0] + 66} 0 L${ff[0] - 54} 0 C${ff[0] - 58} ${-120} ${H[0] - 76} ${H[1] - 160} ${H[0] - 64} ${H[1] - 10} Z`;
};
const lapD = (H: V2): string => pd([
  [H[0] - 78, H[1] - 50], [H[0] - 88, H[1] + 4], [H[0] - 30, H[1] + 28], [H[0] + 60, H[1] + 28],
  [H[0] + 132, H[1] + 18], [H[0] + 148, H[1] - 10], [H[0] + 120, H[1] - 38], [H[0] + 40, H[1] - 62], [H[0] - 30, H[1] - 64],
]) + ' Z';

// Saree pattern: two dot sizes in staggered rows, clipped to the saree shape.
const SareePattern: React.FC<{clipId: string; top: number; bottom: number; x0: number; x1: number; pal: SitaPal}> = ({clipId, top, bottom, x0, x1, pal}) => {
  const big: V2[] = [], small: V2[] = [];
  let row = 0;
  for (let y = top; y <= bottom; y += 26) {
    for (let x = x0 + (row % 2) * 14; x <= x1; x += 28) (row % 2 ? small : big).push([x, y] as V2);
    row++;
  }
  return (
    <g clipPath={`url(#${clipId})`}>
      <Dots pts={big} r={3.2} c={pal.border} />
      <Dots pts={small} r={1.6} c={pal.goldHi} />
    </g>
  );
};

// Arm: sleeve (upper arm), bare forearm, bangles, mitten hand. `far` = behind the body (darker).
const Arm: React.FC<{sh: V2; el: V2; hd: V2; sleeve: string; skin: string; finger?: V2 | null; pal: SitaPal; st: MannSt; far?: boolean}> = ({sh, el, hd, sleeve, skin, finger, pal, st, far}) => {
  const sk = far ? pal.skinDk : skin;
  const L = Math.max(Math.hypot(hd[0] - el[0], hd[1] - el[1]), 1e-3);
  const nx = -(hd[1] - el[1]) / L, ny = (hd[0] - el[0]) / L;
  const bangles = [0.6, 0.72, 0.84].map((t) => lerpV(el, hd, t));
  return (
    <g>
      <Shp d={ribbon([sh, el], [22, 18])} c={sleeve} st={st} />
      <path d={shade([sh, el], [22, 18], 1)} fill={pal.blouseDk} />
      {[0.3, 0.4].map((t, i) => {
        const p = lerpV(sh, el, t), U = Math.max(Math.hypot(el[0] - sh[0], el[1] - sh[1]), 1e-3);
        const ux = (el[0] - sh[0]) / U, uy = (el[1] - sh[1]) / U;
        return <Cap key={i} pts={[[p[0] - uy * 19, p[1] + ux * 19], [p[0] + uy * 19, p[1] - ux * 19]]} w={5} c={pal.gold} st={st} />;
      })}
      <Shp d={ribbon([el, hd], [16, 12])} c={sk} st={st} />
      <path d={shade([el, hd], [16, 12], -1)} fill={pal.skinDk} />
      {finger && <Shp d={ribbon([hd, finger], [6, 4])} c={sk} st={st} />}
      <Shp d={ell(hd[0], hd[1], 15, 13)} c={sk} st={st} />
      <Ring p={el} r={7} pal={pal as any} st={st} />
      {bangles.map((p, i) => (
        <Cap key={i} pts={[[p[0] + nx * 12, p[1] + ny * 12], [p[0] - nx * 12, p[1] - ny * 12]]} w={4} c={pal.gold} st={st} />
      ))}
    </g>
  );
};

// Hair: one long sheet from the crown down the back, with a gold clasp and two dot rows.
const hairPts = (cx: number, cy: number, len: number): V2[] => [
  [cx - 14, cy - 44], [cx - 46, cy - 16], [cx - 58, cy + 40], [cx - 62, cy + 120], [cx - 58, cy + 200], [cx - 50, cy + len],
];
const HAIR_W = [22, 30, 34, 32, 28, 20];
const HairProfile: React.FC<{cx: number; cy: number; len: number; pal: SitaPal; st: MannSt}> = ({cx, cy, len, pal, st}) => {
  const P = hairPts(cx, cy, len);
  return (
    <g>
      <Shp d={ribbon(P, HAIR_W)} c={pal.hair} st={st} />
      <path d={shade(P, HAIR_W, -1)} fill={pal.hairHi} />
      <Dots pts={P.slice(1, -1).map((p) => [p[0] + 8, p[1]] as V2)} r={2.4} c={pal.gold} />
      <Dots pts={P.slice(2, -1).map((p) => [p[0] - 6, p[1] + 12] as V2)} r={1.8} c={pal.goldHi} />
      <Shp d={rr(cx - 28, cy - 48, 14, 10, 3)} c={pal.gold} st={st} />
    </g>
  );
};
const HairFront: React.FC<{cx: number; cy: number; len: number; pal: SitaPal; st: MannSt}> = ({cx, cy, len, pal, st}) => {
  const L: V2[] = [[cx - 34, cy - 36], [cx - 50, cy], [cx - 58, cy + 90], [cx - 56, cy + len]];
  const R: V2[] = L.map((p) => [2 * cx - p[0], p[1]] as V2);
  const W = [18, 26, 26, 22];
  return (
    <g>
      <Shp d={ribbon(L, W)} c={pal.hair} st={st} />
      <Shp d={ribbon(R, W)} c={pal.hair} st={st} />
      <Dots pts={L.slice(1).map((p) => [p[0] + 6, p[1] + 10] as V2)} r={2} c={pal.gold} />
      <Dots pts={R.slice(1).map((p) => [p[0] - 6, p[1] + 10] as V2)} r={2} c={pal.gold} />
    </g>
  );
};

// Tiered gold crown: 3 steps (Sita's; the male kings and Hanuman have 5), red jewel on the front.
const SitaCrown: React.FC<{cx: number; base: number; pal: SitaPal; st: MannSt}> = ({cx, base, pal, st}) => {
  const W = [62, 46, 32], H = 13;
  return (
    <g>
      {W.map((w, j) => {
        const y = base - (j + 1) * H;
        return (
          <g key={j}>
            <Shp d={rr(cx - w / 2, y, w, H + 2, 5)} c={pal.gold} st={st} />
            <Dots pts={[[cx - w / 3, y + H / 2 + 1], [cx + w / 3, y + H / 2 + 1]]} r={2.2} c={pal.goldHi} />
          </g>
        );
      })}
      <Shp d={pd([[cx - 8, base - 3 * H + 2], [cx, base - 3 * H - 24], [cx + 8, base - 3 * H + 2]]) + ' Z'} c={pal.gold} st={st} />
      <circle cx={cx + 10} cy={base - 1.5 * H} r={4.5} fill={pal.red} />
    </g>
  );
};

// Profile head, facing +x. Calm eyes lowered, straight nose, small closed lips, one bindi, round gold earring.
const profileSkin = (cx: number, cy: number): string => [
  `M${cx - 40} ${cy + 4}`,
  `C${cx - 46} ${cy - 30} ${cx - 20} ${cy - 56} ${cx + 6} ${cy - 52}`,
  `C${cx + 30} ${cy - 50} ${cx + 44} ${cy - 30} ${cx + 46} ${cy - 14}`,
  `L${cx + 46} ${cy - 6}`, `L${cx + 44} ${cy - 2}`,
  `L${cx + 60} ${cy + 12}`, `L${cx + 50} ${cy + 17}`,
  `Q${cx + 55} ${cy + 24} ${cx + 51} ${cy + 30}`,
  `Q${cx + 50} ${cy + 35} ${cx + 53} ${cy + 39}`,
  `Q${cx + 50} ${cy + 45} ${cx + 44} ${cy + 51}`,
  `C${cx + 36} ${cy + 60} ${cx + 18} ${cy + 60} ${cx + 4} ${cy + 54}`,
  `C${cx - 12} ${cy + 50} ${cx - 26} ${cy + 46} ${cx - 36} ${cy + 30}`,
  'Z',
].join(' ');
const ProfileHead: React.FC<{cx: number; cy: number; mood: SitaMood; pal: SitaPal; st: MannSt}> = ({cx, cy, mood, pal, st}) => {
  const brow = mood === 'sad' ? `M${cx + 14} ${cy - 20} Q${cx + 26} ${cy - 34} ${cx + 38} ${cy - 22}`
    : mood === 'worry' ? `M${cx + 14} ${cy - 26} L${cx + 38} ${cy - 18}`
    : `M${cx + 14} ${cy - 20} Q${cx + 26} ${cy - 28} ${cx + 38} ${cy - 20}`;
  const eye = mood === 'devotion' ? <path d={`M${cx + 14} ${cy - 6} Q${cx + 24} ${cy + 2} ${cx + 36} ${cy - 6}`} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
    : mood === 'joy' ? <path d={`M${cx + 14} ${cy - 2} Q${cx + 24} ${cy - 12} ${cx + 36} ${cy - 2}`} stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    : <path d={`M${cx + 14} ${cy - 6} Q${cx + 24} ${cy - 12} ${cx + 36} ${cy - 7} Q${cx + 24} ${cy + 1} ${cx + 14} ${cy - 6} Z`} fill={pal.ink} />;
  const mouth = mood === 'devotion' ? `M${cx + 43} ${cy + 30} Q${cx + 50} ${cy + 37} ${cx + 56} ${cy + 28}`
    : mood === 'sad' ? `M${cx + 44} ${cy + 36} Q${cx + 50} ${cy + 31} ${cx + 55} ${cy + 36}`
    : mood === 'worry' ? `M${cx + 46} ${cy + 33} L${cx + 52} ${cy + 33}`
    : `M${cx + 44} ${cy + 31} Q${cx + 50} ${cy + 34} ${cx + 54} ${cy + 30}`;
  return (
    <g>
      <Shp d={ell(cx - 6, cy + 6, 9, 12)} c={pal.skinDk} st={st} />
      <Shp d={profileSkin(cx, cy)} c={pal.skin} st={st} />
      <Shp d={ell(cx - 6, cy + 24, 10, 10)} c={pal.gold} st={st} />
      <circle cx={cx - 6} cy={cy + 24} r={3} fill={pal.ink} />
      <circle cx={cx + 30} cy={cy - 34} r={4} fill={pal.red} />
      <path d={brow} stroke={pal.hair} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {eye}
      <path d={`M${cx + 50} ${cy + 14} q3 2 5 -1`} stroke={pal.skinDk} strokeWidth={2} fill="none" strokeLinecap="round" />
      {mood === 'joy'
        ? <path d={`M${cx + 42} ${cy + 29} Q${cx + 50} ${cy + 44} ${cx + 58} ${cy + 27} Z`} fill={pal.ink} />
        : <path d={mouth} stroke={pal.ink} strokeWidth={2.8} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// Frontal head (front and three-quarter). `shift` moves the face a little for the three-quarter view.
const FrontHead: React.FC<{cx: number; cy: number; mood: SitaMood; shift: number; pal: SitaPal; st: MannSt}> = ({cx, cy, mood, shift, pal, st}) => {
  const L = (d: number) => cx + shift + d;
  const eyeL = (x: number) => (mood === 'devotion'
    ? <path d={`M${x - 9} ${cy - 4} Q${x} ${cy + 3} ${x + 9} ${cy - 4}`} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
    : mood === 'joy'
      ? <path d={`M${x - 9} ${cy - 2} Q${x} ${cy - 11} ${x + 9} ${cy - 2}`} stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      : <path d={`M${x - 9} ${cy - 4} Q${x} ${cy - 11} ${x + 9} ${cy - 4} Q${x} ${cy + 2} ${x - 9} ${cy - 4} Z`} fill={pal.ink} />);
  const brows = mood === 'worry'
    ? [`M${L(-27)} ${cy - 22} L${L(-7)} ${cy - 16}`, `M${L(7)} ${cy - 16} L${L(27)} ${cy - 22}`]
    : [`M${L(-27)} ${cy - 20} Q${L(-17)} ${cy - (mood === 'sad' ? 32 : 26)} ${L(-7)} ${cy - 20}`, `M${L(7)} ${cy - 20} Q${L(17)} ${cy - (mood === 'sad' ? 32 : 26)} ${L(27)} ${cy - 20}`];
  const mouth = mood === 'devotion' ? `M${L(-9)} ${cy + 27} Q${L(0)} ${cy + 36} ${L(9)} ${cy + 27}`
    : mood === 'sad' ? `M${L(-8)} ${cy + 34} Q${L(0)} ${cy + 28} ${L(8)} ${cy + 34}`
    : mood === 'worry' ? `M${L(-5)} ${cy + 31} L${L(5)} ${cy + 31}`
    : '';
  return (
    <g>
      <Shp d={ell(cx, cy + 4, 40, 48)} c={pal.skin} st={st} />
      <Shp d={`M${cx - 44} ${cy + 4} C${cx - 46} ${cy - 58} ${cx + 46} ${cy - 58} ${cx + 44} ${cy + 4} C${cx + 30} ${cy - 22} ${cx - 30} ${cy - 22} ${cx - 44} ${cy + 4} Z`} c={pal.hair} st={st} />
      {brows.map((d, i) => <path key={i} d={d} stroke={pal.hair} strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
      {eyeL(L(-17))}
      {eyeL(L(17))}
      <path d={`M${L(0)} ${cy + 2} L${L(-3)} ${cy + 14} Q${L(0)} ${cy + 17} ${L(3)} ${cy + 14}`} stroke={pal.skinDk} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {mood === 'joy'
        ? <path d={`M${L(-11)} ${cy + 27} Q${L(0)} ${cy + 42} ${L(11)} ${cy + 27} Z`} fill={pal.ink} />
        : mood === 'calm'
          ? <path d={`M${L(-8)} ${cy + 28} Q${L(0)} ${cy + 25} ${L(8)} ${cy + 28} Q${L(0)} ${cy + 33} ${L(-8)} ${cy + 28} Z`} fill={pal.lip} />
          : <path d={mouth} stroke={pal.ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
      <circle cx={cx} cy={cy - 34} r={3.8} fill={pal.red} />
      <Shp d={ell(cx - 38, cy + 12, 7, 7)} c={pal.gold} st={st} />
      <Shp d={ell(cx + 38, cy + 12, 7, 7)} c={pal.gold} st={st} />
      <circle cx={cx - 38} cy={cy + 12} r={1.8} fill={pal.ink} />
      <circle cx={cx + 38} cy={cy + 12} r={1.8} fill={pal.ink} />
    </g>
  );
};

// Head only (for the face sheet and the close-up). Centre = (0, 0) of the head.
export const SitaHead: React.FC<{view?: SitaView; mood?: SitaMood; outline?: boolean; pal?: Partial<SitaPal>}> = ({view = 'profile', mood = 'calm', outline = true, pal: palO}) => {
  const pal: SitaPal = {...SITA_PAL, ...palO};
  const st: MannSt = {ol: outline ? OL : 0, ink: pal.ink};
  if (view === 'profile') {
    return (
      <g>
        <HairProfile cx={0} cy={0} len={90} pal={pal} st={st} />
        <ProfileHead cx={0} cy={0} mood={mood} pal={pal} st={st} />
        <SitaCrown cx={-2} base={-50} pal={pal} st={st} />
      </g>
    );
  }
  return (
    <g>
      <HairFront cx={0} cy={0} len={90} pal={pal} st={st} />
      <FrontHead cx={0} cy={0} mood={mood} shift={view === 'three' ? 10 : 0} pal={pal} st={st} />
      <SitaCrown cx={0} base={-56} pal={pal} st={st} />
    </g>
  );
};

// ---------- the figure
export const Sita: React.FC<SitaProps> = ({
  x = 0, y = 0, s = 1, face = 'left', pose = 'pray-sit', mood = 'calm', f = 0, outline = true, glow = false, cushion = true, sil = false, pal: palO,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const pal: SitaPal = sil ? SIL_PAL : {...SITA_PAL, ...palO};
  const st: MannSt = {ol: outline && !sil ? OL : 0, ink: pal.ink};
  const g = geo(pose, f);
  const {H, N, Hd, shN, shF, eN, hN, eF, hF, fingerN, front, seated, pallu, pw, hairLen} = g;
  const showSeat = seated && cushion && !sil;
  const torso: V2[] = [[H[0], H[1] - 8], [(H[0] + N[0]) / 2, (H[1] + N[1]) / 2], [N[0], N[1] + 6]];
  const tw = [60, 46, 52];
  const neck: V2[] = [[N[0], N[1] + 4], [Hd[0] - 2, Hd[1] + 40]];
  const shape = seated ? lapD(H) : skirtD(g);
  const clipId = `sk${uid}`;
  const arc: V2[] = [-1, -0.5, 0, 0.5, 1].map((t) => [N[0] + 30 * t, N[1] + 10 + 14 * (1 - t * t)] as V2);
  const top = seated ? H[1] - 60 : -280;
  const folds = seated
    ? [`M${H[0] - 50} ${H[1] - 116} Q${H[0] - 10} ${H[1] - 92} ${H[0] + 40} ${H[1] - 100}`, `M${H[0] + 20} ${H[1] - 40} Q${H[0] + 60} ${H[1] - 60} ${H[0] + 110} ${H[1] - 66}`]
    : [-36, -6, 26].map((dx) => `M${H[0] + dx} ${H[1] + 10} Q${H[0] + dx * 1.2 + 8} -120 ${H[0] + dx * 1.4} -20`);
  const glowId = `sg${uid}`;

  return (
    <g transform={`translate(${x} ${y}) scale(${face === 'left' ? -s : s} ${s})`}>
      {glow && (
        <g>
          <defs><radialGradient id={glowId}><stop offset="0" stopColor={pal.glow} stopOpacity={0.6} /><stop offset="1" stopColor={pal.glow} stopOpacity={0} /></radialGradient></defs>
          <circle cx={Hd[0]} cy={Hd[1] + 120} r={330} fill={`url(#${glowId})`} />
        </g>
      )}
      {showSeat && (
        <g>
          <Shp d={ell(H[0] + 12, -46, 178, 46)} c={pal.seat} st={st} />
          <ellipse cx={H[0] + 12} cy={-46} rx={178} ry={46} fill="none" stroke={pal.seatRim} strokeWidth={10} />
          <Dots pts={[20, 45, 70, 95, 120, 145, 160].map((deg) => {
            const t = (deg * Math.PI) / 180;
            return [H[0] + 12 + 160 * Math.cos(t), -46 + 36 * Math.sin(t)] as V2;
          })} r={3} c={pal.gold} />
        </g>
      )}

      {/* back: hair sheet and far arm (darker) */}
      {front
        ? <HairFront cx={Hd[0]} cy={Hd[1]} len={hairLen} pal={pal} st={st} />
        : <HairProfile cx={Hd[0]} cy={Hd[1]} len={hairLen} pal={pal} st={st} />}
      <Arm sh={shF} el={eF} hd={hF} sleeve={pal.blouseDk} skin={pal.skin} pal={pal} st={st} far />

      {/* lower body: saree lap or skirt, with pattern, folds */}
      <Shp d={shape} c={pal.saree} st={st} />
      <defs><clipPath id={clipId}><path d={shape} /></clipPath></defs>
      <SareePattern clipId={clipId} top={top} bottom={seated ? H[1] + 20 : -10} x0={H[0] - 110} x1={H[0] + 160} pal={pal} />
      {folds.map((d, i) => <path key={i} d={d} stroke={pal.sareeDk} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      {seated
        ? <Cap pts={[[H[0] - 80, H[1] + 10], [H[0] + 60, H[1] + 26], [H[0] + 134, H[1] + 14]]} w={7} c={pal.border} st={st} />
        : <Cap pts={[[g.feetF[0] - 50, -10], [g.feetN[0] + 60, -10]]} w={9} c={pal.border} st={st} />}

      {/* blouse (torso), saree waist band */}
      <Shp d={ribbon(torso, tw)} c={pal.blouse} st={st} />
      <path d={shade(torso, tw, 1)} fill={pal.blouseDk} />
      <Dots pts={[0.2, 0.4, 0.6, 0.8].map((t) => [lerpV(H, N, t)[0] + 28, lerpV(H, N, t)[1]] as V2)} r={2.6} c={pal.goldHi} />
      <Cap pts={[[H[0] - 54, H[1] - 30], [H[0], H[1] - 26], [H[0] + 56, H[1] - 24]]} w={6} c={pal.gold} st={st} />

      {/* saree drape over the front, red-orange border on its front edge, fringe at the end */}
      <Shp d={ribbon(pallu, pw)} c={pal.saree} st={st} />
      <path d={shade(pallu, pw, -1)} fill={pal.sareeDk} />
      <path d={pd(offsetPts(pallu, pw, -1))} stroke={pal.ink} strokeWidth={6 + 2 * st.ol} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={pd(offsetPts(pallu, pw, -1))} stroke={pal.border} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[-14, -7, 0, 7, 14].map((dx, i) => {
        const p = pallu[pallu.length - 1];
        return <path key={i} d={`M${p[0] + dx} ${p[1] + 2} L${p[0] + dx * 0.4} ${p[1] + 16}`} stroke={pal.sareeDk} strokeWidth={3} strokeLinecap="round" />;
      })}

      {/* neck, gold collar */}
      <Shp d={ribbon(neck, [17, 15])} c={pal.skin} st={st} />
      <path d={shade(neck, [17, 15], -1)} fill={pal.skinDk} />
      <Cap pts={arc} w={6} c={pal.gold} st={st} />
      <Dots pts={arc.map((p) => [p[0], p[1] + 6] as V2)} r={2} c={pal.goldHi} />

      {/* near arm, head */}
      <Arm sh={shN} el={eN} hd={hN} sleeve={pal.blouse} skin={pal.skin} finger={fingerN} pal={pal} st={st} />
      {front
        ? <FrontHead cx={Hd[0]} cy={Hd[1]} mood={mood} shift={0} pal={pal} st={st} />
        : <ProfileHead cx={Hd[0]} cy={Hd[1]} mood={mood} pal={pal} st={st} />}
      {front
        ? <SitaCrown cx={Hd[0]} base={Hd[1] - 56} pal={pal} st={st} />
        : <SitaCrown cx={Hd[0] - 2} base={Hd[1] - 50} pal={pal} st={st} />}
    </g>
  );
};

