// Sugriva, MONKEY face version (2026-11-16). Vanara king of Kishkindha, soft style. Own shapes, self-contained.
// Copy of the design in Sugriva.draft.tsx (that file is untouched). Changed after owner feedback ("face looks human, make it a monkey"):
//   head (cheek ruff, round ears, brow ridge, lighter muzzle with nose pad), warm tan face, limbs with natural bulges.
// Crown, gada, tail, dhoti, necklace, sun and mountains are the same as the bible sketch (bible-media/04-sugriva.png).
// Bible watch-out: no Hanuman look (no red face, no Hanuman mace pose).
// Does not edit Mannequin.tsx, SoftPuppet.tsx, Root.tsx, Vanara.tsx, Hanuman.tsx, Jambavan.draft.tsx or any other cast file.
// Units: feet on the ground at y=0, figure centred on x=0, crown top near y=-572. Hero: scale 1.5 in a 1920x1080 frame.
// HEAD/BODY RULE: the crown cap sits on the forehead line (base y -498). The cap is wider than the skull at that height
//   and its top covers the skull top, so there is no gap and no float.
// FACE: wide skull, cheek ruff of pointed fur behind the face, round ears on the skull edge, heavy brow ridge
//   (inner ends raised: alert, a bit worried), lighter muzzle with a broad dark nose pad, two nostrils, small calm mouth.
// POSE: standing king. Left hand grips the gada shaft; the gada head is raised near shoulder height, the tip stands on the ground.
//   Right arm hangs relaxed. (Not the Hanuman shoulder-carry pose.)
// BODY: limbs with natural bulges (upper arm, forearm), tapered to the wrist. Clear mitten hands, plain foot plates with three toes.
import React from 'react';

export const SUG = {
  fur: '#B07A3E',
  furDark: '#7A4E26',
  furLight: '#C98E4E',
  face: '#D9A66F',
  faceShade: '#B9844F',
  muzzle: '#EFD2A4',
  ink: '#24160D',
  cream: '#F4E6C4',
  gold: '#D9A23C',
  goldLight: '#F4CF6A',
  goldDark: '#9A6A1A',
  saffron: '#DB8330',
  saffronDark: '#A8581A',
  ruby: '#B8252F',
  emerald: '#2E8B6A',
  wood: '#8A5E2E',
  woodDark: '#56381A',
  eyeWhite: '#FFFFFF',
  iris: '#1E120A',
  brow: '#1E120A',
  stone: '#5C4733',
  stoneDark: '#3F3024',
  mountain: '#7E6586',
  snow: '#F5F0E6',
  sky: '#E8A85C',
  sun: '#F6D18C',
};

type P = [number, number];
export type SugOpts = {outline?: boolean; mono?: string};
type St = {ol: boolean; ink: string; mono?: string};

const cc = (st: St, c: string) => st.mono ?? c;
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: st.ink, strokeWidth: 3.5, strokeLinejoin: 'round' as const} : {stroke: 'none'});
const ln = (c: string, w: number) => ({stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

const lerpP = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const unit = (a: P, b: P): P => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  return [dx / L, dy / L];
};
const normal = (a: P, b: P): P => {
  const u = unit(a, b);
  return [-u[1], u[0]];
};
const quadP = (p0: P, c: P, p2: P, t: number): P => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1],
];

// Catmull-Rom spline through control points (smooth limb centre line).
const catmull = (pts: P[], per: number): P[] => {
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < per; s++) {
      const t = s / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (k: number): number =>
        0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

const widthAt = (widths: number[], i: number, n: number, m: number): number => {
  const u = (i / (n - 1)) * (m - 1);
  const k = Math.min(m - 2, Math.floor(u));
  const f = u - k;
  return widths[k] * (1 - f) + widths[k + 1] * f;
};

// One closed tapered shape along a smooth centre line.
const tubeD = (ctrl: P[], widths: number[]): string => {
  const pts = catmull(ctrl, 14);
  const n = pts.length;
  const L: P[] = [];
  const R: P[] = [];
  for (let i = 0; i < n; i++) {
    const w = widthAt(widths, i, n, ctrl.length) / 2;
    const nn = normal(pts[Math.max(0, i - 1)], pts[Math.min(n - 1, i + 1)]);
    L.push([pts[i][0] + nn[0] * w, pts[i][1] + nn[1] * w]);
    R.push([pts[i][0] - nn[0] * w, pts[i][1] - nn[1] * w]);
  }
  const all = [...L, ...R.reverse()];
  return 'M' + all.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';
};

// Soft shade line along one side of a limb (volume without ring joints).
const shadeD = (ctrl: P[], widths: number[], outward: number): string => {
  const pts = catmull(ctrl, 14);
  const n = pts.length;
  const mid = Math.floor(n / 2);
  const n0 = normal(pts[mid - 1], pts[mid + 1]);
  const side = Math.sign(n0[0] * outward) || 1;
  const out: P[] = [];
  for (let i = 5; i < n - 5; i++) {
    const w = widthAt(widths, i, n, ctrl.length) / 2;
    const nn = normal(pts[Math.max(0, i - 1)], pts[Math.min(n - 1, i + 1)]);
    out.push([pts[i][0] + nn[0] * side * w * 0.62, pts[i][1] + nn[1] * side * w * 0.62]);
  }
  return 'M' + out.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
};

const Tube: React.FC<{ctrl: P[]; w: number[]; st: St; outward: number}> = ({ctrl, w, st, outward}) => (
  <g>
    <path d={tubeD(ctrl, w)} fill={cc(st, SUG.fur)} {...olProps(st)} />
    {!st.mono && <path d={shadeD(ctrl, w, outward)} {...ln(SUG.furDark, 7)} />}
  </g>
);

// Arm: shoulder -> upper-arm bulge -> elbow -> forearm bulge -> wrist (natural shape, not a pipe).
const armCtrl = (S: P, E: P, W: P, out: number): P[] => {
  const m = lerpP(S, E, 0.45);
  const m2 = lerpP(E, W, 0.4);
  return [S, [m[0] + out * 7, m[1]], E, [m2[0] + out * 5, m2[1]], W];
};

// Gold band across a limb: centre c, dir = direction of the limb.
const Band: React.FC<{c: P; dir: P; w: number; st: St}> = ({c, dir, w, st}) => {
  const n: P = [-dir[1], dir[0]];
  const h = w / 2 + 5;
  return <path d={`M${c[0] + n[0] * h} ${c[1] + n[1] * h} L${c[0] - n[0] * h} ${c[1] - n[1] * h}`} {...ln(cc(st, SUG.gold), 9)} />;
};

// Hand: a mitten with finger creases. c = wrist, dir = forearm direction (local +y points along dir).
const Hand: React.FC<{c: P; dir: P; st: St; D: boolean}> = ({c, dir, st, D}) => {
  const deg = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI - 90;
  return (
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${deg})`}>
      <ellipse cx={0} cy={0} rx={17} ry={19} fill={cc(st, SUG.fur)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -10 -3 Q 0 3 10 -3" {...ln(SUG.furDark, 2.4)} />
          <path d="M -10 7 Q 0 13 10 7" {...ln(SUG.furDark, 2.4)} />
        </g>
      )}
    </g>
  );
};

// Foot: wide plate on the ground with three small toes at the front.
const Foot: React.FC<{x: number; st: St}> = ({x, st}) => (
  <g>
    <ellipse cx={x} cy={-16} rx={36} ry={15} fill={cc(st, SUG.fur)} {...olProps(st)} />
    {[-22, -7, 8].map((dx) => (
      <ellipse key={dx} cx={x + dx} cy={-6} rx={6} ry={5} fill={cc(st, SUG.furDark)} {...olProps(st)} />
    ))}
  </g>
);

// Hem of the orange dhoti: a shallow curve from x -84 to 84.
const yHem = (x: number): number => -116 + 18 * (1 - (x / 84) * (x / 84));
const HEM_XS = Array.from({length: 17}, (_, i) => -80 + i * 10);

// Cheek ruff: pointed fur tufts that stick out from the skull edge, drawn behind the head (monkey mane).
// Each tuft: two base points on a circle of radius 46 around the skull centre, one tip at radius 80.
const HEAD_CY = -462;
const TUFT_DEG = [10, 28, 44];
const tuft = (a: number): string => {
  const at = (deg: number, rad: number): P => {
    const t = (deg * Math.PI) / 180;
    return [rad * Math.cos(t), HEAD_CY + rad * Math.sin(t)];
  };
  const b1 = at(a - 9, 46);
  const b2 = at(a + 9, 46);
  const tip = at(a, 80);
  return `M ${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L ${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L ${b2[0].toFixed(1)} ${b2[1].toFixed(1)} Z`;
};

// Gada (mace): head raised near shoulder height, shaft down to the ground at the tip.
const STAFF_HEAD: P = [-164, -360];
const STAFF_TIP: P = [-158, 0];

// Arms. A = left (viewer's) arm, gripping the gada. B = right (viewer's) arm, hanging relaxed.
const A = {S: [-72, -372] as P, E: [-118, -290] as P, W: [-162, -206] as P};
const B = {S: [72, -372] as P, E: [88, -290] as P, W: [96, -206] as P};
const armW = [52, 44, 28, 36, 22];

// Legs: slightly apart, wide stance.
const legL: P[] = [[-30, -250], [-42, -130], [-46, -40]];
const legR: P[] = [[30, -250], [42, -130], [46, -40]];
const legW = [70, 50, 40];

// Long tail, behind the body, out to the viewer's right and up, ending in a round curl (sketch).
const TAIL: P[] = [[48, -226], [124, -196], [176, -232], [184, -300], [162, -346], [134, -366]];
const TAIL_W = [20, 17, 15, 13, 11, 9];

export const SugFigure: React.FC<SugOpts> = ({outline = false, mono}) => {
  const st: St = {ol: outline && !mono, ink: SUG.ink, mono};
  const D = !mono; // detail layer off for the solid silhouette
  const f = (c: string) => cc(st, c);

  const dirA = unit(A.E, A.W);
  const dirB = unit(B.E, B.W);

  const dhoti =
    'M -80 -248 L 80 -248 C 90 -204 92 -156 84 -116 Q 0 -98 -84 -116 C -92 -156 -90 -204 -80 -248 Z';

  const TORSO =
    'M -52 -398 Q -92 -390 -96 -344 Q -98 -300 -76 -262 Q -62 -250 -56 -252 L 56 -252 Q 62 -250 76 -262 Q 98 -300 96 -344 Q 92 -390 52 -398 Z';

  // Two gold chains: a short one (inner) and a longer one with a ruby pendant (outer).
  const beadsA = Array.from({length: 13}, (_, i) => quadP([-40, -390], [0, -326], [40, -390], i / 12));
  const beadsB = Array.from({length: 19}, (_, i) => quadP([-58, -400], [0, -280], [58, -400], i / 18));
  const pendant = quadP([-58, -400], [0, -280], [58, -400], 0.5);

  // Crown spikes: centre tallest (sketch). Bases sit inside the cap, so no gap.
  const SPIKES: [number, number][] = [[-40, -546], [-20, -560], [0, -572], [20, -560], [40, -546]];

  return (
    <g>
      {/* ground shadow */}
      {D && <ellipse cx={0} cy={2} rx={170} ry={14} fill={SUG.ink} opacity={0.35} />}

      {/* tail: behind the legs and body */}
      <Tube ctrl={TAIL} w={TAIL_W} st={st} outward={-1} />

      {/* gada: tip on the ground, shaft up to the raised head */}
      <path d={`M ${STAFF_TIP[0]} ${STAFF_TIP[1] - 2} L ${STAFF_HEAD[0]} ${STAFF_HEAD[1]}`} {...ln(f(SUG.wood), 11)} />
      {D && <path d={`M ${STAFF_TIP[0] + 3} ${STAFF_TIP[1] - 2} L ${STAFF_HEAD[0] + 3} ${STAFF_HEAD[1]}`} {...ln(SUG.woodDark, 2.5)} />}

      {/* legs under the dhoti */}
      <Tube ctrl={legL} w={legW} st={st} outward={-1} />
      <Tube ctrl={legR} w={legW} st={st} outward={1} />
      <Foot x={-48} st={st} />
      <Foot x={48} st={st} />

      {/* arms: behind the torso */}
      <Tube ctrl={armCtrl(A.S, A.E, A.W, -1)} w={armW} st={st} outward={-1} />
      <Tube ctrl={armCtrl(B.S, B.E, B.W, 1)} w={armW} st={st} outward={1} />
      <Band c={lerpP(A.S, A.E, 0.72)} dir={unit(A.S, A.E)} w={44} st={st} />
      <Band c={lerpP(B.S, B.E, 0.72)} dir={unit(B.S, B.E)} w={44} st={st} />
      <Band c={[A.W[0] - dirA[0] * 16, A.W[1] - dirA[1] * 16]} dir={dirA} w={26} st={st} />
      <Band c={[B.W[0] - dirB[0] * 16, B.W[1] - dirB[1] * 16]} dir={dirB} w={26} st={st} />

      {/* torso: lean, shoulders wider than the waist */}
      <path d={TORSO} fill={f(SUG.fur)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -84 -330 Q -80 -306 -84 -282" {...ln(SUG.furLight, 4)} />
          <path d="M 84 -330 Q 80 -306 84 -282" {...ln(SUG.furLight, 4)} />
          <path d="M -54 -274 Q -48 -264 -52 -256" {...ln(SUG.furDark, 3)} />
          <path d="M 54 -274 Q 48 -264 52 -256" {...ln(SUG.furDark, 3)} />
        </g>
      )}

      {/* neck */}
      <path d="M -26 -414 L 26 -414 L 28 -392 L -28 -392 Z" fill={f(SUG.fur)} />

      {/* gold chains, ruby pendant */}
      {beadsA.map((p, i) => (
        <circle key={`a${i}`} cx={p[0]} cy={p[1]} r={3.4} fill={f(SUG.goldLight)} />
      ))}
      {beadsB.map((p, i) => (
        <circle key={`b${i}`} cx={p[0]} cy={p[1]} r={4} fill={f(i % 3 === 1 ? SUG.emerald : SUG.gold)} />
      ))}
      <circle cx={pendant[0]} cy={pendant[1]} r={9} fill={f(SUG.ruby)} stroke={st.mono ? 'none' : SUG.goldLight} strokeWidth={1.8} />

      {/* orange dhoti: pleats, dot rows, gold hem and fringe */}
      <path d={dhoti} fill={f(SUG.saffron)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -34 -240 Q -40 -180 -36 -112" {...ln(SUG.saffronDark, 3)} />
          <path d="M 34 -240 Q 40 -180 36 -112" {...ln(SUG.saffronDark, 3)} />
          <path d="M 0 -240 L 0 -110" {...ln(SUG.saffronDark, 2)} />
          {[-208, -184, -160].map((y, row) =>
            Array.from({length: 9}, (_, i) => -48 + i * 12).map((x) => (
              <circle key={`${y}-${x}`} cx={x + (row % 2 ? 6 : 0)} cy={y} r={2.2} fill={SUG.goldLight} />
            )),
          )}
          <path d="M -84 -116 Q 0 -98 84 -116" {...ln(SUG.gold, 7)} />
          {HEM_XS.map((x) => (
            <path key={x} d={`M ${x} ${yHem(x).toFixed(1)} L ${x} ${(yHem(x) + 10).toFixed(1)}`} {...ln(SUG.goldLight, 2)} />
          ))}
        </g>
      )}

      {/* gold waist band with dots, ruby centre, two tassels */}
      <path d="M -80 -262 Q 0 -252 80 -262 L 84 -238 Q 0 -228 -84 -238 Z" fill={f(SUG.gold)} {...olProps(st)} />
      {D && (
        <g>
          {Array.from({length: 13}, (_, i) => -66 + i * 11).map((x) => (
            <circle key={x} cx={x} cy={-249 + (Math.abs(x) / 80) * 6} r={2} fill={SUG.goldDark} />
          ))}
          <circle cx={0} cy={-245} r={6} fill={SUG.ruby} stroke={SUG.goldLight} strokeWidth={1.5} />
          {[40, 52].map((x) => (
            <g key={x}>
              <path d={`M ${x} -236 L ${x - 2} -206`} {...ln(SUG.gold, 2.6)} />
              <circle cx={x - 2} cy={-203} r={2.8} fill={SUG.goldLight} />
            </g>
          ))}
        </g>
      )}

      {/* cheek ruff: pointed fur tufts behind the face (monkey mane). Drawn before the head. */}
      {[...TUFT_DEG, ...TUFT_DEG.map((a) => 180 - a)].map((a) => (
        <path key={`tuft${a}`} d={tuft(a)} fill={f(SUG.fur)} {...olProps(st)} />
      ))}

      {/* ears: big round monkey ears on the skull edge */}
      {[-60, 60].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-460} r={17} fill={f(SUG.fur)} {...olProps(st)} />
          {D && <ellipse cx={x} cy={-460} rx={9.5} ry={10.5} fill={SUG.faceShade} />}
        </g>
      ))}

      {/* head: round golden-brown skull, then the warm tan face disk */}
      <ellipse cx={0} cy={HEAD_CY} rx={60} ry={62} fill={f(SUG.fur)} {...olProps(st)} />
      {D && <path d="M -52 -480 Q -48 -508 -24 -518" {...ln(SUG.furLight, 5)} />}
      <ellipse cx={0} cy={-446} rx={40} ry={36} fill={f(SUG.face)} {...olProps(st)} />

      {/* brow ridge: heavy fur over the eyes, inner ends raised (alert, a bit worried) */}
      {D && (
        <g>
          <path d="M -38 -462 Q -22 -468 -6 -477" {...ln(SUG.furDark, 8)} />
          <path d="M 38 -462 Q 22 -468 6 -477" {...ln(SUG.furDark, 8)} />
        </g>
      )}
      {/* eyes: white, dark iris, small highlight, heavy upper lid */}
      {D &&
        [-20, 20].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={-449} rx={9.5} ry={8} fill={SUG.eyeWhite} />
            <circle cx={cx} cy={-449} r={5.2} fill={SUG.iris} />
            <circle cx={cx + 1.8} cy={-451} r={1.6} fill={SUG.eyeWhite} />
            <path d={`M ${cx - 10} -453 Q ${cx} -460 ${cx + 10} -453`} {...ln(SUG.ink, 2.8)} />
          </g>
        ))}

      {/* muzzle: lighter snout, broad dark nose pad, two nostrils, small calm mouth */}
      <ellipse cx={0} cy={-426} rx={22} ry={14} fill={f(SUG.muzzle)} {...olProps(st)} />
      {D && (
        <g>
          <ellipse cx={0} cy={-436} rx={11} ry={6} fill={SUG.furDark} />
          <ellipse cx={-4.5} cy={-435} rx={2.6} ry={1.9} fill={SUG.ink} />
          <ellipse cx={4.5} cy={-435} rx={2.6} ry={1.9} fill={SUG.ink} />
          <path d="M -9 -422 Q 0 -416 9 -422" {...ln(SUG.ink, 2.4)} />
        </g>
      )}

      {/* spiky gold crown (sketch): spikes, then the cap on the forehead line that covers the skull top */}
      {SPIKES.map(([x, tip], i) => (
        <path key={i} d={`M ${x - 11} -520 L ${x} ${tip} L ${x + 11} -520 Z`} fill={f(SUG.gold)} {...olProps(st)} />
      ))}
      <path d="M -54 -498 L -54 -512 Q -40 -527 0 -528 Q 40 -527 54 -512 L 54 -498 Z" fill={f(SUG.gold)} {...olProps(st)} />
      {D && <path d="M -50 -500 L 50 -500" stroke={SUG.goldDark} strokeWidth={4} />}
      {D && (
        <g>
          <circle cx={0} cy={-510} r={5.5} fill={SUG.ruby} stroke={SUG.goldLight} strokeWidth={1.5} />
          <circle cx={-30} cy={-508} r={3.6} fill={SUG.emerald} />
          <circle cx={30} cy={-508} r={3.6} fill={SUG.emerald} />
        </g>
      )}

      {/* gada head: round gold, cross ridges, red centre gem */}
      <circle cx={STAFF_HEAD[0]} cy={STAFF_HEAD[1]} r={28} fill={f(SUG.gold)} {...olProps(st)} />
      {D && (
        <g>
          <path d={`M ${STAFF_HEAD[0]} ${STAFF_HEAD[1] - 28} L ${STAFF_HEAD[0]} ${STAFF_HEAD[1] + 28}`} {...ln(SUG.goldDark, 3.4)} />
          <path d={`M ${STAFF_HEAD[0] - 28} ${STAFF_HEAD[1]} L ${STAFF_HEAD[0] + 28} ${STAFF_HEAD[1]}`} {...ln(SUG.goldDark, 3.4)} />
        </g>
      )}
      <circle cx={STAFF_HEAD[0]} cy={STAFF_HEAD[1]} r={7} fill={f(SUG.ruby)} stroke={st.mono ? 'none' : SUG.goldLight} strokeWidth={1.5} />

      {/* hands: left = grip on the gada shaft, right = hanging mitten */}
      <Hand c={A.W} dir={dirA} st={st} D={D} />
      <Hand c={B.W} dir={dirB} st={st} D={D} />
    </g>
  );
};

// Scene (sketch): orange sky, pale sun behind the head, purple snow-capped mountains, dark ground ellipse.
// Feet at ty, figure scaled by s.
export const SugScene: React.FC<SugOpts & {w?: number; h?: number; tx?: number; ty?: number; s?: number; glow?: boolean; bg?: string}> = ({
  w = 1920,
  h = 1080,
  tx = 960,
  ty = 1010,
  s = 1.5,
  glow = false,
  bg,
  ...o
}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
    <defs>
      <radialGradient id="sugGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFE2A8" stopOpacity={0.55} />
        <stop offset="1" stopColor="#FFE2A8" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={w} height={h} fill={bg ?? SUG.sky} />
    {bg === undefined && (
      <g>
        <circle cx={960} cy={317} r={300} fill={SUG.sun} />
        <path d="M -20 1080 L 330 440 L 720 1080 Z" fill={SUG.mountain} />
        <path d="M 1200 1080 L 1600 430 L 1940 1080 Z" fill={SUG.mountain} />
        <path d="M 300 500 L 330 440 L 360 500 L 345 492 L 330 510 L 315 492 Z" fill={SUG.snow} />
        <path d="M 1570 470 L 1600 430 L 1630 470 L 1615 462 L 1600 480 L 1585 462 Z" fill={SUG.snow} />
      </g>
    )}
    {/* ground under the feet */}
    <ellipse cx={tx} cy={ty + 40} rx={600} ry={70} fill={SUG.stoneDark} />
    <ellipse cx={tx} cy={ty} rx={560} ry={60} fill={SUG.stone} />
    <g transform={`translate(${tx} ${ty}) scale(${s})`}>
      {glow && <ellipse cx={0} cy={-462} rx={240} ry={260} fill="url(#sugGlow)" />}
      <SugFigure {...o} />
    </g>
  </svg>
);
