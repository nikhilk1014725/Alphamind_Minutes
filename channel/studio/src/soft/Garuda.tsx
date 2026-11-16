import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';

// Garuda, our own design (2026-11-16). Soft style: flat rounded shapes, no outlines, one flat shadow side.
// Built from generic traditional motifs only: crest, gold collar with jewels, layered feather rows, dotted edges.
// Study-only reference: the Maya Effects frame in channel/creative/maya-ref/. Nothing copied.
// Origin (0, 0) = centre of the chest. About 760 px wide at size 1 in the fan pose.
// Poses: 'fan' = side view, wings raised and fanned (flap loop on by default);
//        'perch' = side view, wings folded, sits on a branch (breathing idle);
//        'front' = front view, wings spread.
// Opt-in: no existing shot imports this file. The old Garuda (stage/props2.tsx) is untouched.

export type GarudaPose = 'fan' | 'perch' | 'front';
export type GarudaProps = {x?: number; y?: number; size?: number; pose?: GarudaPose; flip?: boolean; glow?: boolean; flap?: boolean; f?: number};

type Pair = [string, string]; // [fill, darker inner edge]
const C = {
  teal: ['#1f8a7a', '#145e55'] as Pair,
  verm: ['#d8523a', '#9a2e22'] as Pair,
  gold: ['#f2c23a', '#b8851c'] as Pair,
  body: '#e9b04a',
  bodyDk: '#b87a2a',
  cream: '#fff4de',
  ink: '#2a1a14',
  jewel: '#d8323a',
  branch: '#6a3f2a',
};
// Far wing in side view: darker, so it reads as behind the body.
const FAR = {
  teal: ['#0f5a50', '#0a3d37'] as Pair,
  verm: ['#7a2e20', '#4f1c14'] as Pair,
  gold: ['#8a6a22', '#5a4216'] as Pair,
};

// Flap loop: 4 keys in degrees, one key every 8 frames, 32 frames in all (about 1 s at 30 fps).
const FLAP_KEYS = [-10, 4, 14, 4];
const flapAt = (f: number) => {
  const p = ((f % 32) + 32) % 32, i = Math.floor(p / 8), k = (p % 8) / 8;
  return FLAP_KEYS[i] + (FLAP_KEYS[(i + 1) % 4] - FLAP_KEYS[i]) * k;
};

// One feather: a rounded leaf that starts at its base (0,0) and points along +y, then turned to angle a (0 = right, -90 = up).
const leafD = (L: number, w: number) => `M0 0 C${w} ${L * 0.22} ${w * 0.9} ${L * 0.78} 0 ${L} C${-w * 0.9} ${L * 0.78} ${-w} ${L * 0.22} 0 0 Z`;
type Plume = {x: number; y: number; a: number; L: number; w: number; c: string; d: string; dots?: boolean};
const plume = (p: Plume, k: number) => (
  <g key={k} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(p.a - 90).toFixed(1)})`}>
    <path d={leafD(p.L, p.w)} fill={p.c} />
    <path d={leafD(p.L * 0.84, p.w * 0.4)} transform={`translate(${(p.w * 0.32).toFixed(1)} ${(p.L * 0.05).toFixed(1)})`} fill={p.d} opacity={0.5} />
    {p.dots && <circle cx={(-p.w * 0.42).toFixed(1)} cy={(p.L * 0.55).toFixed(1)} r={Math.max(2, p.w * 0.12).toFixed(1)} fill={C.gold[0]} />}
  </g>
);

// A row of n feathers. Angles and lengths run from the first to the last feather; base(t) places each one (t = 0..1).
const spread = (n: number, a0: number, a1: number, L0: number, L1: number, base: (t: number) => [number, number], w: number, cols: Pair[], dots = false): Plume[] =>
  Array.from({length: n}, (_, i) => {
    const t = n > 1 ? i / (n - 1) : 0, [x, y] = base(t), k = i % cols.length;
    return {x, y, a: a0 + (a1 - a0) * t, L: L0 + (L1 - L0) * t, w, c: cols[k][0], d: cols[k][1], dots};
  });

// One wing. S = shoulder, arm = angle of the wing bone, armLen = bone length. pri/sec/cov = [first angle, last angle, first length, last length].
type WingSpec = {S: [number, number]; arm: number; armLen: number; pri: [number, number, number, number]; sec: [number, number, number, number]; cov: [number, number, number, number]; knob?: boolean};
const wingEl = (sp: WingSpec, fl: number, dim: boolean, key: string) => {
  const c = dim ? FAR : C;
  const [sx, sy] = sp.S, rad = (sp.arm * Math.PI) / 180;
  const wx = sx + Math.cos(rad) * sp.armLen, wy = sy + Math.sin(rad) * sp.armLen;
  const at = (t: number): [number, number] => [sx + (wx - sx) * t, sy + (wy - sy) * t];
  // Each row turns around the shoulder by its own share of the flap: primaries most, coverts least.
  const rot = (k: number) => `rotate(${(fl * k).toFixed(2)} ${sx} ${sy})`;
  const pri = spread(9, sp.pri[0], sp.pri[1], sp.pri[2], sp.pri[3], () => [wx, wy], 30, [c.teal, c.gold], true);
  const sec = spread(8, sp.sec[0], sp.sec[1], sp.sec[2], sp.sec[3], (t) => at(0.5 + 0.42 * t), 36, [c.verm, c.gold]);
  const cov = spread(9, sp.cov[0], sp.cov[1], sp.cov[2], sp.cov[3], (t) => at(0.22 + 0.22 * t), 40, [c.teal, c.verm]);
  const cov2 = spread(8, sp.cov[0], sp.cov[1], sp.cov[2] * 0.9, sp.cov[3] * 0.9, (t) => at(0.1 + 0.2 * t), 36, [c.gold, c.teal]);
  return (
    <g key={key}>
      <g transform={rot(1)}>{pri.map(plume)}</g>
      <g transform={rot(0.55)}>
        <path d={`M${sx} ${sy} L${wx.toFixed(1)} ${wy.toFixed(1)}`} stroke={dim ? '#3a2a18' : C.bodyDk} strokeWidth={16} strokeLinecap="round" />
        <path d={`M${sx} ${sy} L${wx.toFixed(1)} ${wy.toFixed(1)}`} stroke={C.gold[0]} strokeWidth={4} strokeDasharray="0 12" strokeLinecap="round" />
      </g>
      <g transform={rot(0.6)}>{sec.map(plume)}</g>
      <g transform={rot(0.3)}>{cov.map(plume)}{cov2.map(plume)}</g>
      {!dim && sp.knob !== false && <circle cx={sx} cy={sy} r={30} fill={C.body} />}
    </g>
  );
};

// Feet: three toes, curled at the tips. side = toes point forward (+x); front = toes spread.
const footSide = (x: number, y: number) => (
  <g key={`${x}-${y}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" fill="none">
    <path d={`M${x} ${y} Q${x + 22} ${y + 2} ${x + 34} ${y - 14}`} />
    <path d={`M${x} ${y} Q${x + 4} ${y + 18} ${x + 24} ${y + 20}`} />
    <path d={`M${x} ${y} Q${x - 16} ${y + 2} ${x - 24} ${y - 12}`} />
  </g>
);
const footFront = (x: number, y: number) => (
  <g key={`${x}-${y}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" fill="none">
    <path d={`M${x} ${y} Q${x - 18} ${y + 2} ${x - 28} ${y - 12}`} />
    <path d={`M${x} ${y} Q${x} ${y + 20} ${x + 18} ${y + 20}`} />
    <path d={`M${x} ${y} Q${x + 18} ${y + 2} ${x + 28} ${y - 12}`} />
  </g>
);

// Feather scales: where the small flat half-moons sit (side view, and front view on the two flanks only, so the chest stays clean).
const SIDE_SCALES: [number, number][] = [-14, 12, 38, 64].flatMap((y, r) => [-96, -74, -52, -30, -8, 14, 36].map((x) => [x + (r % 2) * 11, y] as [number, number]));
const FRONT_SCALES: [number, number][] = [[-100, -6], [-78, -6], [-100, 22], [-78, 22], [-100, 50], [-78, 50], [-84, 78]].flatMap(([x, y]) => [[x, y], [-x, y]] as [number, number][]);

// Chest breathing: scales the body only, around the belly.
const puff = (br: number) => `translate(0 20) scale(${1 + br} ${1 + br * 0.6}) translate(0 -20)`;

const sideBird = (perch: boolean, fl: number, br: number) => {
  const near: WingSpec = perch
    ? {S: [-20, -50], arm: 160, armLen: 260, pri: [150, 178, 230, 180], sec: [140, 170, 190, 150], cov: [130, 165, 140, 110]}
    : {S: [-30, -66], arm: -150, armLen: 230, pri: [-100, -192, 250, 185], sec: [-112, -180, 190, 150], cov: [-118, -168, 130, 105]};
  const far: WingSpec = {...near, S: [12, -92]};
  const tail = perch
    ? spread(7, 96, 130, 230, 200, () => [-100, 40], 34, [C.teal, C.gold, C.verm])
    : spread(7, 140, 178, 230, 200, () => [-100, 30], 34, [C.teal, C.gold, C.verm]);
  return (
    <>
      {!perch && wingEl(far, fl, true, 'far')}
      <g>{tail.map(plume)}</g>
      {perch && <path d="M-300 210 Q0 202 300 216" stroke={C.branch} strokeWidth={26} strokeLinecap="round" fill="none" />}
      <path d="M20 96 Q30 150 0 200" stroke={C.bodyDk} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d="M-8 96 Q2 150 -30 200" stroke={C.bodyDk} strokeWidth={22} strokeLinecap="round" fill="none" />
      {footSide(0, 200)}
      {footSide(-30, 200)}
      <g transform={puff(br)}>
        <path d="M-130 30 C-130 -50 -50 -92 30 -90 C120 -90 170 -20 160 40 C150 110 60 132 -20 126 C-100 120 -130 90 -130 30 Z" fill={C.body} />
        <path d="M-130 30 C-130 90 -100 120 -40 124 C-64 88 -74 40 -66 0 Z" fill={C.bodyDk} />
        {/* feather scales: small flat half-moons on the body */}
        {SIDE_SCALES.map(([x, y], i) => <path key={i} d={`M${x - 9} ${y} a9 7 0 0 0 18 0 Z`} fill={C.bodyDk} opacity={0.4} />)}
        <ellipse cx={128} cy={20} rx={42} ry={68} fill={C.cream} opacity={0.55} />
        {[[-62, 96], [-22, 110], [18, 112], [58, 104]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill={C.verm[0]} />)}
      </g>
      {wingEl(near, fl, false, 'near')}
      {/* neck (short and thick, heavy chest above it), collar, head */}
      <path d="M120 -50 Q170 -120 190 -196" stroke={C.teal[0]} strokeWidth={84} strokeLinecap="round" fill="none" />
      <path d="M146 -128 L206 -170" stroke={C.gold[0]} strokeWidth={22} strokeLinecap="round" />
      {[0.3, 0.5, 0.7].map((t, i) => <circle key={i} cx={146 + 60 * t} cy={-128 - 42 * t} r={6.5} fill={i === 1 ? C.teal[0] : C.jewel} stroke={C.gold[1]} strokeWidth={2} />)}
      {spread(5, -96, -150, 96, 58, () => [176, -262], 20, [C.verm, C.gold]).map(plume)}
      <circle cx={200} cy={-215} r={54} fill={C.teal[0]} />
      <path d="M170 -180 C190 -150 230 -160 246 -186 C226 -170 196 -168 170 -180 Z" fill={C.teal[1]} />
      <path d="M160 -258 Q200 -292 244 -258" stroke={C.gold[0]} strokeWidth={12} strokeLinecap="round" fill="none" />
      <circle cx={202} cy={-282} r={9} fill={C.jewel} stroke={C.gold[1]} strokeWidth={2} />
      {/* beak: long, strong, hooked at the tip */}
      <path d="M244 -236 C290 -246 326 -218 324 -180 C322 -168 312 -164 304 -170 C300 -190 280 -196 250 -192 Z" fill={C.gold[0]} />
      <path d="M250 -192 C280 -196 300 -190 304 -170 C296 -178 280 -180 258 -180 Z" fill={C.gold[1]} />
      <circle cx={276} cy={-222} r={3.5} fill={C.ink} />
      {/* eye: fierce brow, calm gaze */}
      <circle cx={216} cy={-232} r={13} fill={C.cream} />
      <circle cx={221} cy={-232} r={7} fill={C.ink} />
      <circle cx={224} cy={-235} r={2.2} fill={C.cream} />
      <path d="M196 -252 L238 -242" stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
    </>
  );
};

const frontBird = (fl: number, br: number) => {
  const wing: WingSpec = {S: [-86, -40], arm: -170, armLen: 230, pri: [-150, -205, 240, 190], sec: [-160, -200, 180, 140], cov: [-165, -195, 120, 95], knob: false};
  const tail = spread(7, 62, 118, 200, 240, () => [0, 100], 34, [C.teal, C.gold, C.verm]);
  return (
    <>
      <g>{tail.map(plume)}</g>
      <path d="M-34 96 Q-40 150 -36 200" stroke={C.bodyDk} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M34 96 Q40 150 36 200" stroke={C.bodyDk} strokeWidth={20} strokeLinecap="round" fill="none" />
      {footFront(-36, 200)}
      {footFront(36, 200)}
      <g transform={puff(br)}>
        <path d="M0 -88 C80 -88 122 -30 116 40 C110 104 60 126 0 126 C-60 126 -110 104 -116 40 C-122 -30 -80 -88 0 -88 Z" fill={C.body} />
        <path d="M-116 40 C-110 104 -60 126 0 126 C-40 110 -54 66 -46 10 C-70 -6 -110 4 -116 40 Z" fill={C.bodyDk} />
        {FRONT_SCALES.map(([x, y], i) => <path key={i} d={`M${x - 9} ${y} a9 7 0 0 0 18 0 Z`} fill={C.bodyDk} opacity={0.4} />)}
        <ellipse cx={0} cy={36} rx={58} ry={74} fill={C.cream} opacity={0.5} />
        {[[-30, 64], [0, 80], [30, 64]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill={C.verm[0]} />)}
      </g>
      {wingEl(wing, fl, false, 'left')}
      <g transform="scale(-1 1)">{wingEl(wing, fl, false, 'right')}</g>
      {/* neck, collar, head (facing us) */}
      <rect x={-46} y={-160} width={92} height={96} rx={40} fill={C.teal[0]} />
      <path d="M-70 -150 Q0 -110 70 -150" stroke={C.gold[0]} strokeWidth={22} strokeLinecap="round" fill="none" />
      {[[-35, -135, C.jewel], [0, -130, C.teal[0]], [35, -135, C.jewel]].map(([x, y, col], i) => <circle key={i} cx={x} cy={y} r={6.5} fill={col as string} stroke={C.gold[1]} strokeWidth={2} />)}
      {spread(5, -60, -120, 92, 62, () => [0, -246], 20, [C.verm, C.gold]).map(plume)}
      <circle cx={0} cy={-200} r={54} fill={C.teal[0]} />
      <path d="M-44 -226 Q0 -262 44 -226" stroke={C.gold[0]} strokeWidth={12} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={-252} r={8} fill={C.jewel} stroke={C.gold[1]} strokeWidth={2} />
      {/* beak: hooked, pointing down */}
      <path d="M-20 -188 C-24 -156 -12 -124 2 -118 C14 -122 18 -138 14 -150 C12 -166 20 -178 18 -188 C8 -180 -10 -180 -20 -188 Z" fill={C.gold[0]} />
      <path d="M-4 -150 C2 -146 8 -150 10 -158 C8 -168 12 -176 14 -180 C6 -170 -4 -162 -4 -150 Z" fill={C.gold[1]} />
      {/* eyes with a fierce brow */}
      {[-20, 20].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-206} r={11} fill={C.cream} />
          <circle cx={x + (x < 0 ? 2 : -2)} cy={-206} r={6} fill={C.ink} />
        </g>
      ))}
      <path d="M-36 -226 L-8 -214" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <path d="M36 -226 L8 -214" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
    </>
  );
};

export const Garuda: React.FC<GarudaProps> = ({x = 0, y = 0, size = 1, pose = 'fan', flip = false, glow = false, flap, f}) => {
  const now = useCurrentFrame();
  const t = f ?? now;
  const fl = (flap ?? pose === 'fan') ? flapAt(t) : 0;
  const br = pose === 'perch' ? Math.sin(t / 14) * 0.025 : 0;
  const gid = 'gar' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
      {glow && (
        <>
          <defs>
            <radialGradient id={gid}>
              <stop offset="0" stopColor="#ffc56a" stopOpacity={0.6} />
              <stop offset="0.45" stopColor="#ff8a2e" stopOpacity={0.22} />
              <stop offset="1" stopColor="#ff8a2e" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={-20} cy={-120} r={470} fill={`url(#${gid})`} />
        </>
      )}
      {pose === 'front' ? frontBird(fl, br) : sideBird(pose === 'perch', fl, br)}
    </g>
  );
};
