// Angada, young vanara prince (son of Vali). Soft style, sketch-based draft (2026-11-16). Own shapes, self-contained.
// Look from bible-media/05-angada.png: lean, younger than Sugriva, light golden fur, simple gold band crown with a ruby,
// big gold armlets, red-and-gold dhoti, tail raised high, gada held upright, bold defiant face.
// Owner rules (2026-11-16): monkey face (cheek ruff, round ears, brow ridge, muzzle, nose pad), not human;
// no red face (Hanuman); crown sits on the forehead line and covers the skull top (no float, no gap);
// limbs tapered and natural (no tube / ring-joint look); clean hands.
// Does not edit SoftPuppet.tsx, Mannequin.tsx, Ornate.tsx, Hanuman.tsx, Sugriva*.tsx, Root.tsx or any other cast file.
// Units: feet on the ground at y=0, figure centred on x=0, crown top near y=-533. Hero: scale 1.5 in a 1920x1080 frame.
// HEAD/BODY RULE: the crown band's lower edge is the forehead line (y -498), its width there (about +-50) matches the skull
//   width at that height, and the band top (y -533) covers the skull top (y -524). No gap, no float.
import React from 'react';

export const ANG = {
  fur: '#D9A862',
  furDark: '#9C6A34',
  furLight: '#EFCB8E',
  face: '#EBC796',
  faceShade: '#D3A16E',
  muzzle: '#F8E4BA',
  ink: '#2A1A0E',
  eyeWhite: '#FFFFFF',
  iris: '#1E120A',
  gold: '#E2AE3F',
  goldLight: '#F9DA7E',
  goldDark: '#A06F1C',
  red: '#B7322C',
  redDark: '#7A1E1A',
  ruby: '#C21F2E',
  emerald: '#2E8B6A',
  wood: '#8A5E2E',
  woodDark: '#56381A',
  sky: '#F0B06A',
  sun: '#F8D893',
  treeDark: '#3E6B3C',
  treeLight: '#55894A',
  trunk: '#4E3A28',
  stone: '#6A5340',
  stoneDark: '#44342A',
};

type P = [number, number];
export type AngOpts = {outline?: boolean; mono?: string};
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
    <path d={tubeD(ctrl, w)} fill={cc(st, ANG.fur)} {...olProps(st)} />
    {!st.mono && <path d={shadeD(ctrl, w, outward)} {...ln(ANG.furDark, 6)} />}
  </g>
);

// Arm: shoulder -> upper-arm bulge -> elbow -> forearm bulge -> wrist (slim, natural).
const armCtrl = (S: P, E: P, W: P, out: number): P[] => {
  const m = lerpP(S, E, 0.45);
  const m2 = lerpP(E, W, 0.4);
  return [S, [m[0] + out * 6, m[1]], E, [m2[0] + out * 4, m2[1]], W];
};

// Gold armlet (bazuband): a thick gold bar across the upper arm, with a dark edge on one side.
const Armlet: React.FC<{c: P; dir: P; st: St}> = ({c, dir, st}) => {
  const n: P = [-dir[1], dir[0]];
  const h = 26;
  const a: P = [c[0] - n[0] * h, c[1] - n[1] * h];
  const b: P = [c[0] + n[0] * h, c[1] + n[1] * h];
  const d = `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  return (
    <g>
      <path d={d} {...ln(cc(st, ANG.gold), 14)} />
      {!st.mono && <path d={d} {...ln(ANG.goldDark, 3)} transform={`translate(${(dir[0] * 6).toFixed(1)} ${(dir[1] * 6).toFixed(1)})`} />}
    </g>
  );
};

// Thin gold wrist band (kangan).
const Band: React.FC<{c: P; dir: P; w: number; st: St}> = ({c, dir, w, st}) => {
  const n: P = [-dir[1], dir[0]];
  const h = w / 2 + 4;
  return <path d={`M${c[0] + n[0] * h} ${c[1] + n[1] * h} L${c[0] - n[0] * h} ${c[1] - n[1] * h}`} {...ln(cc(st, ANG.gold), 7)} />;
};

// Hand: a slim mitten with finger creases. c = wrist, dir = forearm direction (local +y points along dir).
const Hand: React.FC<{c: P; dir: P; st: St; D: boolean}> = ({c, dir, st, D}) => {
  const deg = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI - 90;
  return (
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${deg})`}>
      <ellipse cx={0} cy={0} rx={15} ry={17} fill={cc(st, ANG.fur)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -9 -3 Q 0 3 9 -3" {...ln(ANG.furDark, 2.2)} />
          <path d="M -9 6 Q 0 12 9 6" {...ln(ANG.furDark, 2.2)} />
        </g>
      )}
    </g>
  );
};

// Foot: plate on the ground with three small toes at the front.
const Foot: React.FC<{x: number; st: St}> = ({x, st}) => (
  <g>
    <ellipse cx={x} cy={-16} rx={34} ry={14} fill={cc(st, ANG.fur)} {...olProps(st)} />
    {[-20, -6, 8].map((dx) => (
      <ellipse key={dx} cx={x + dx} cy={-6} rx={5.5} ry={4.8} fill={cc(st, ANG.furDark)} {...olProps(st)} />
    ))}
  </g>
);

// Dhoti (red with gold): bottom edge is a shallow curve from x -78 to 78. Fringe sits on that curve.
const DHOTI = 'M -74 -248 L 74 -248 C 82 -204 84 -156 78 -116 Q 0 -98 -78 -116 C -84 -156 -82 -204 -74 -248 Z';
const hemY = (x: number): number => -116 + 9 * (1 - (x / 78) * (x / 78));
const HEM_XS = Array.from({length: 15}, (_, i) => -70 + i * 10);

// Cheek ruff: pointed fur tufts from the skull edge, behind the head (monkey mane, kept small for a young prince).
const HEAD_CY = -462;
const TUFT_DEG = [12, 30];
const tuft = (a: number): string => {
  const at = (deg: number, rad: number): P => {
    const t = (deg * Math.PI) / 180;
    return [rad * Math.cos(t), HEAD_CY + rad * Math.sin(t)];
  };
  const b1 = at(a - 9, 46);
  const b2 = at(a + 9, 46);
  const tip = at(a, 74);
  return `M ${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L ${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L ${b2[0].toFixed(1)} ${b2[1].toFixed(1)} Z`;
};

// Gada (mace): held upright. Head near the height of the head, shaft straight down to the ground.
const STAFF_HEAD: P = [-132, -478];
const STAFF_TIP: P = [-132, -2];

// Arms. A = left (viewer's) arm, gripping the gada upright. B = right (viewer's) arm, hanging relaxed, slightly out.
const A = {S: [-62, -374] as P, E: [-100, -298] as P, W: [-126, -236] as P};
const B = {S: [62, -374] as P, E: [84, -300] as P, W: [98, -232] as P};
const armW = [40, 34, 22, 28, 18];

// Legs: slim, slightly apart.
const legL: P[] = [[-26, -250], [-38, -130], [-42, -40]];
const legR: P[] = [[26, -250], [38, -130], [42, -40]];
const legW = [58, 42, 34];

// Tail raised high, behind the body, out to the viewer's right and up, ending in a curl near ear height (confident).
const TAIL: P[] = [[46, -222], [118, -212], [166, -258], [178, -326], [166, -398], [138, -440]];
const TAIL_W = [18, 15, 13, 11, 9, 8];

export const AngFigure: React.FC<AngOpts> = ({outline = false, mono}) => {
  const st: St = {ol: outline && !mono, ink: ANG.ink, mono};
  const D = !mono; // detail layer off for the solid silhouette
  const f = (c: string) => cc(st, c);

  const dirA = unit(A.E, A.W);
  const dirB = unit(B.E, B.W);

  // Lean torso: shoulders a bit wider than the waist, narrower than Sugriva.
  const TORSO =
    'M -46 -398 Q -80 -390 -84 -344 Q -86 -300 -68 -262 Q -58 -250 -52 -252 L 52 -252 Q 58 -250 68 -262 Q 86 -300 84 -344 Q 80 -390 46 -398 Z';

  // Two gold chains: a short one (inner) and a longer one with a ruby pendant (outer).
  const beadsA = Array.from({length: 13}, (_, i) => quadP([-36, -392], [0, -330], [36, -392], i / 12));
  const beadsB = Array.from({length: 19}, (_, i) => quadP([-52, -400], [0, -282], [52, -400], i / 18));
  const pendant = quadP([-52, -400], [0, -282], [52, -400], 0.5);

  return (
    <g>
      {/* ground shadow */}
      {D && <ellipse cx={0} cy={2} rx={160} ry={13} fill={ANG.ink} opacity={0.35} />}

      {/* tail: behind the legs and body, raised */}
      <Tube ctrl={TAIL} w={TAIL_W} st={st} outward={-1} />

      {/* gada: tip on the ground, straight shaft up to the head */}
      <path d={`M ${STAFF_TIP[0]} ${STAFF_TIP[1]} L ${STAFF_HEAD[0]} ${STAFF_HEAD[1]}`} {...ln(f(ANG.wood), 10)} />
      {D && <path d={`M ${STAFF_TIP[0] + 3} ${STAFF_TIP[1]} L ${STAFF_HEAD[0] + 3} ${STAFF_HEAD[1]}`} {...ln(ANG.woodDark, 2.4)} />}

      {/* legs under the dhoti */}
      <Tube ctrl={legL} w={legW} st={st} outward={-1} />
      <Tube ctrl={legR} w={legW} st={st} outward={1} />
      <Foot x={-44} st={st} />
      <Foot x={44} st={st} />

      {/* arms: behind the torso */}
      <Tube ctrl={armCtrl(A.S, A.E, A.W, -1)} w={armW} st={st} outward={-1} />
      <Tube ctrl={armCtrl(B.S, B.E, B.W, 1)} w={armW} st={st} outward={1} />
      <Band c={[A.W[0] - dirA[0] * 14, A.W[1] - dirA[1] * 14]} dir={dirA} w={22} st={st} />
      <Band c={[B.W[0] - dirB[0] * 14, B.W[1] - dirB[1] * 14]} dir={dirB} w={22} st={st} />

      {/* torso: lean */}
      <path d={TORSO} fill={f(ANG.fur)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -72 -330 Q -68 -306 -72 -282" {...ln(ANG.furLight, 4)} />
          <path d="M 72 -330 Q 68 -306 72 -282" {...ln(ANG.furLight, 4)} />
          <path d="M -48 -274 Q -42 -264 -46 -256" {...ln(ANG.furDark, 3)} />
          <path d="M 48 -274 Q 42 -264 46 -256" {...ln(ANG.furDark, 3)} />
        </g>
      )}

      {/* big gold armlets on both upper arms (drawn after the torso so they read on the arm) */}
      <Armlet c={lerpP(A.S, A.E, 0.6)} dir={unit(A.S, A.E)} st={st} />
      <Armlet c={lerpP(B.S, B.E, 0.6)} dir={unit(B.S, B.E)} st={st} />

      {/* neck */}
      <path d="M -24 -414 L 24 -414 L 26 -392 L -26 -392 Z" fill={f(ANG.fur)} />

      {/* gold chains, ruby pendant */}
      {beadsA.map((p, i) => (
        <circle key={`a${i}`} cx={p[0]} cy={p[1]} r={3.2} fill={f(ANG.goldLight)} />
      ))}
      {beadsB.map((p, i) => (
        <circle key={`b${i}`} cx={p[0]} cy={p[1]} r={3.8} fill={f(i % 3 === 1 ? ANG.emerald : ANG.gold)} />
      ))}
      <circle cx={pendant[0]} cy={pendant[1]} r={8} fill={f(ANG.ruby)} stroke={st.mono ? 'none' : ANG.goldLight} strokeWidth={1.8} />

      {/* red dhoti with gold dots, pleats, gold hem and fringe */}
      <path d={DHOTI} fill={f(ANG.red)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -32 -240 Q -38 -180 -34 -112" {...ln(ANG.redDark, 3)} />
          <path d="M 32 -240 Q 38 -180 34 -112" {...ln(ANG.redDark, 3)} />
          <path d="M 0 -240 L 0 -110" {...ln(ANG.redDark, 2)} />
          {[-208, -184, -160].map((y, row) =>
            Array.from({length: 9}, (_, i) => -48 + i * 12).map((x) => (
              <circle key={`${y}-${x}`} cx={x + (row % 2 ? 6 : 0)} cy={y} r={2.2} fill={ANG.goldLight} />
            )),
          )}
          <path d="M -78 -116 Q 0 -98 78 -116" {...ln(ANG.gold, 7)} />
          {HEM_XS.map((x) => (
            <path key={x} d={`M ${x} ${hemY(x).toFixed(1)} L ${x} ${(hemY(x) + 9).toFixed(1)}`} {...ln(ANG.goldLight, 2)} />
          ))}
        </g>
      )}

      {/* gold waist band with dots, ruby centre, two tassels */}
      <path d="M -76 -262 Q 0 -252 76 -262 L 80 -238 Q 0 -228 -80 -238 Z" fill={f(ANG.gold)} {...olProps(st)} />
      {D && (
        <g>
          {Array.from({length: 13}, (_, i) => -66 + i * 11).map((x) => (
            <circle key={x} cx={x} cy={-249 + (Math.abs(x) / 80) * 6} r={2} fill={ANG.goldDark} />
          ))}
          <circle cx={0} cy={-245} r={6} fill={ANG.ruby} stroke={ANG.goldLight} strokeWidth={1.5} />
          {[38, 50].map((x) => (
            <g key={x}>
              <path d={`M ${x} -236 L ${x - 2} -206`} {...ln(ANG.gold, 2.4)} />
              <circle cx={x - 2} cy={-203} r={2.6} fill={ANG.goldLight} />
            </g>
          ))}
        </g>
      )}

      {/* cheek ruff: small pointed fur tufts behind the face (monkey mane) */}
      {[...TUFT_DEG, ...TUFT_DEG.map((a) => 180 - a)].map((a) => (
        <path key={`tuft${a}`} d={tuft(a)} fill={f(ANG.fur)} {...olProps(st)} />
      ))}

      {/* ears: big round monkey ears on the skull edge */}
      {[-60, 60].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-460} r={17} fill={f(ANG.fur)} {...olProps(st)} />
          {D && <ellipse cx={x} cy={-460} rx={9.5} ry={10.5} fill={ANG.faceShade} />}
        </g>
      ))}

      {/* head: round golden skull, then the light tan face disk */}
      <ellipse cx={0} cy={HEAD_CY} rx={60} ry={62} fill={f(ANG.fur)} {...olProps(st)} />
      {D && <path d="M -52 -480 Q -48 -508 -24 -518" {...ln(ANG.furLight, 5)} />}
      <ellipse cx={0} cy={-446} rx={39} ry={35} fill={f(ANG.face)} {...olProps(st)} />

      {/* brow ridge: outer ends raised, inner ends lowered (defiant, sure of himself) */}
      {D && (
        <g>
          <path d="M -38 -476 Q -22 -474 -6 -462" {...ln(ANG.furDark, 8)} />
          <path d="M 38 -476 Q 22 -474 6 -462" {...ln(ANG.furDark, 8)} />
        </g>
      )}
      {/* eyes: white, dark iris, small highlight, heavy upper lid */}
      {D &&
        [-20, 20].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={-449} rx={9} ry={7.5} fill={ANG.eyeWhite} />
            <circle cx={cx} cy={-449} r={5} fill={ANG.iris} />
            <circle cx={cx + 1.8} cy={-451} r={1.6} fill={ANG.eyeWhite} />
            <path d={`M ${cx - 10} -452 Q ${cx} -459 ${cx + 10} -452`} {...ln(ANG.ink, 2.8)} />
          </g>
        ))}

      {/* muzzle: lighter snout, broad dark nose pad, two nostrils, confident half-smirk */}
      <ellipse cx={0} cy={-426} rx={21} ry={13} fill={f(ANG.muzzle)} {...olProps(st)} />
      {D && (
        <g>
          <ellipse cx={0} cy={-436} rx={10.5} ry={5.8} fill={ANG.furDark} />
          <ellipse cx={-4.4} cy={-435} rx={2.5} ry={1.8} fill={ANG.ink} />
          <ellipse cx={4.4} cy={-435} rx={2.5} ry={1.8} fill={ANG.ink} />
          <path d="M -9 -420 Q 2 -413 10 -424" {...ln(ANG.ink, 2.4)} />
        </g>
      )}

      {/* simple gold band crown: lower edge on the forehead line, top covers the skull top, one ruby */}
      <path d="M -50 -498 Q -55 -516 -40 -527 Q 0 -539 40 -527 Q 55 -516 50 -498 Z" fill={f(ANG.gold)} {...olProps(st)} />
      {D && <path d="M -48 -502 L 48 -502" stroke={ANG.goldDark} strokeWidth={4} />}
      {D && (
        <g>
          <circle cx={0} cy={-514} r={6.5} fill={ANG.ruby} stroke={ANG.goldLight} strokeWidth={1.5} />
          <circle cx={-28} cy={-512} r={2.5} fill={ANG.goldLight} />
          <circle cx={28} cy={-512} r={2.5} fill={ANG.goldLight} />
        </g>
      )}

      {/* gada head: round gold knob, cross ridges, red centre gem */}
      <circle cx={STAFF_HEAD[0]} cy={STAFF_HEAD[1]} r={26} fill={f(ANG.gold)} {...olProps(st)} />
      {D && (
        <g>
          <path d={`M ${STAFF_HEAD[0]} ${STAFF_HEAD[1] - 26} L ${STAFF_HEAD[0]} ${STAFF_HEAD[1] + 26}`} {...ln(ANG.goldDark, 3.2)} />
          <path d={`M ${STAFF_HEAD[0] - 26} ${STAFF_HEAD[1]} L ${STAFF_HEAD[0] + 26} ${STAFF_HEAD[1]}`} {...ln(ANG.goldDark, 3.2)} />
        </g>
      )}
      <circle cx={STAFF_HEAD[0]} cy={STAFF_HEAD[1]} r={6.5} fill={f(ANG.ruby)} stroke={st.mono ? 'none' : ANG.goldLight} strokeWidth={1.5} />

      {/* hands: left = grip on the gada shaft, right = hanging mitten */}
      <Hand c={A.W} dir={dirA} st={st} D={D} />
      <Hand c={B.W} dir={dirB} st={st} D={D} />
    </g>
  );
};

// Scene (sketch): light orange sky, pale sun behind the head, green trees with brown trunks, dark ground ellipse.
// Feet at ty, figure scaled by s. plain = true leaves out the sun and trees (for tiny stills).
export const AngScene: React.FC<AngOpts & {w?: number; h?: number; tx?: number; ty?: number; s?: number; glow?: boolean; plain?: boolean; bg?: string}> = ({
  w = 1920,
  h = 1080,
  tx = 960,
  ty = 1010,
  s = 1.5,
  glow = false,
  plain = false,
  bg,
  ...o
}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
    <defs>
      <radialGradient id="angGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFE2A8" stopOpacity={0.55} />
        <stop offset="1" stopColor="#FFE2A8" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={w} height={h} fill={bg ?? ANG.sky} />
    {!plain && (
      <g>
        <circle cx={960} cy={317} r={300} fill={ANG.sun} />
        {[
          [170, 1.0],
          [1750, 1.0],
        ].map(([x, k]) => (
          <g key={x} transform={`translate(${x} 0) scale(${k})`}>
            <rect x={-17} y={500} width={34} height={580} fill={ANG.trunk} />
            <circle cx={-44} cy={430} r={100} fill={ANG.treeDark} />
            <circle cx={36} cy={380} r={112} fill={ANG.treeDark} />
            <circle cx={-6} cy={286} r={84} fill={ANG.treeLight} />
            <circle cx={-70} cy={520} r={70} fill={ANG.treeLight} />
          </g>
        ))}
      </g>
    )}
    {/* ground under the feet */}
    <ellipse cx={tx} cy={ty + 40} rx={600} ry={70} fill={ANG.stoneDark} />
    <ellipse cx={tx} cy={ty} rx={560} ry={60} fill={ANG.stone} />
    <g transform={`translate(${tx} ${ty}) scale(${s})`}>
      {glow && <ellipse cx={0} cy={-462} rx={240} ry={260} fill="url(#angGlow)" />}
      <AngFigure {...o} />
    </g>
  </svg>
);
