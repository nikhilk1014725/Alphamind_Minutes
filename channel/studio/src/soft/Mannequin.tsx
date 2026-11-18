import React, {useId} from 'react';

// Mannequin: a generic jointed figure kit (Hanuman first; Ravana and other figures reuse it). Own drawing, opt-in. No existing rig is changed.
// Units: feet on the ground at (0, 0), facing right (+x). Head top near y -680 at s = 1. `flip` mirrors it.
// `outline`: every part gets a dark stroke (width OL) under its own fill, a cut-out look. `outline={false}`: same parts, no stroke.
// Limbs are capsules (round-capped strokes). Ring joints (gold ring, dark dot) sit at shoulder, elbow, wrist, hip, knee and ankle.
// Heads (MannHead): monkey in profile, front and three-quarter; human, bird and deer in profile. `crown` = number of temple tiers.
// Poses: stand, walk, point, hold, sit, bow, namaste, leap, mountain. Idle: breathing and head sway driven by `f` (frames).
// `children` are drawn last, in the same local units (props held in hand, see Hanuman.tsx).

export type V2 = [number, number];
export type MannPal = {
  fur: string; furDk: string; face: string; faceDk: string; ink: string;
  cloth: string; clothDk: string; gold: string; goldDk: string;
  red: string; green: string; white: string; rim: string; glow: string; leaf: string; bark: string;
};
export const MANN_PAL: MannPal = {
  fur: '#c27a2e', furDk: '#8e4f1c', face: '#f1d49a', faceDk: '#d9ad6a', ink: '#3b2010',
  cloth: '#d9522a', clothDk: '#a8361c', gold: '#f3c03c', goldDk: '#b9861c',
  red: '#c8262a', green: '#3f8a4a', white: '#fbf3dc', rim: '#fff1c4', glow: '#ffb050', leaf: '#5e8a3a', bark: '#6b4426',
};
export type MannPose = 'stand' | 'walk' | 'point' | 'hold' | 'sit' | 'bow' | 'namaste' | 'leap' | 'mountain';
export type HeadKind = 'monkey' | 'human' | 'bird' | 'deer';
export type HeadView = 'profile' | 'three' | 'front';
export type Mood = 'calm' | 'wonder' | 'angry' | 'shout' | 'sad' | 'joy';
export type MannSt = {ol: number; ink: string};
export type Joints = {
  hip: V2; neck: V2; head: V2; sN: V2; sF: V2; eN: V2; hN: V2; eF: V2; hF: V2;
  hipN: V2; hipF: V2; kN: V2; fN: V2; kF: V2; fF: V2; mace: V2 | null;
};

const OL = 5;
const UA = 125, FA = 116, TH = 136, SH = 130;   // limb lengths (upper arm, forearm, thigh, shin)

// Path helpers
export const pd = (pts: V2[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
export const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`;
export const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
const lerp = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Two-bone IK: elbow/knee for a shoulder (or hip) s reaching for w. `pick` chooses the bend.
export const ik = (s: V2, w: V2, l1: number, l2: number, pick: 'down' | 'fwd' | 'out' | 'back'): V2 => {
  const dx = w[0] - s[0], dy = w[1] - s[1];
  const len = Math.max(Math.hypot(dx, dy), 1e-3);
  const d = Math.min(len, (l1 + l2) * 0.999);
  const ux = dx / len, uy = dy / len;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const bx = s[0] + ux * a, by = s[1] + uy * a;
  const c1: V2 = [bx - uy * h, by + ux * h], c2: V2 = [bx + uy * h, by - ux * h];
  const score = (c: V2) => (pick === 'down' ? c[1] : pick === 'fwd' ? c[0] : pick === 'back' ? -c[0] : Math.abs(c[0]));
  return score(c1) >= score(c2) ? c1 : c2;
};

// Pose targets (side view, facing right). Hands and feet are absolute; elbows and knees come from IK.
type Tg = {hN: V2; hF: V2; fN: V2; fF: V2; lean?: number; hipY?: number; headY?: number; mace?: V2 | null};
const targets = (pose: MannPose, f: number): Tg => {
  const a = [0, 1, 0, -1][f % 4];   // walk swing: -1, 0, 1
  const feet: Pick<Tg, 'fN' | 'fF'> = {fN: [40, -22], fF: [-14, -22]};
  switch (pose) {
    case 'walk': return {hN: [135 - 34 * a, -310], hF: [-30 + 34 * a, -300], fN: [40 + 48 * a, -22 - 16 * Math.max(0, a)], fF: [-14 - 48 * a, -22 - 16 * Math.max(0, -a)], mace: [-15, -310]};
    case 'point': return {hN: [168, -444], hF: [-30, -300], ...feet, mace: null};
    case 'hold': return {hN: [-40, -430], hF: [-62, -420], ...feet, mace: [-80, -260]};
    case 'sit': return {hN: [146, -120], hF: [120, -124], fN: [46, -20], fF: [14, -16], hipY: -86, lean: 8, mace: null};
    case 'bow': return {hN: [190, -330], hF: [170, -334], ...feet, lean: 64, mace: null};
    case 'namaste': return {hN: [92, -418], hF: [72, -424], ...feet, mace: null};
    case 'leap': return {hN: [210, -470], hF: [176, -520], fN: [130, -150], fF: [-160, -100], lean: 40, headY: -10, mace: null};
    case 'mountain': return {hN: [120, -560], hF: [96, -596], ...feet, mace: null};
    default: return {hN: [135, -310], hF: [-30, -300], ...feet, mace: [-15, -310]};
  }
};

// Joint points for a pose at frame f. Used by the figure and by props (Hanuman's mace, the mountain).
export const poseJoints = (pose: MannPose, f = 0, view: 'side' | 'front' = 'side'): Joints => {
  const bob = 2.5 * Math.sin((f * 2 * Math.PI) / 60);
  const sway = 2 * Math.sin((f * 2 * Math.PI) / 90);
  if (view === 'front') {
    const hip: V2 = [0, -286 + bob], neck: V2 = [0, -436];
    const sN: V2 = [62, -430], sF: V2 = [-62, -430];
    const hipN: V2 = [34, hip[1]], hipF: V2 = [-34, hip[1]];
    const hN: V2 = [112, -300], hF: V2 = [-112, -300], fN: V2 = [38, -22], fF: V2 = [-38, -22];
    const kN = ik(hipN, fN, TH, SH, 'down'), kF = ik(hipF, fF, TH, SH, 'down');
    return {hip, neck, head: [sway, -520], sN, sF, eN: ik(sN, hN, UA, FA, 'down'), hN, eF: ik(sF, hF, UA, FA, 'down'), hF, hipN, hipF, kN, fN, kF, fF, mace: null};
  }
  const t = targets(pose, f);
  const hip: V2 = [0, (t.hipY ?? -286) + bob];
  const lean = t.lean ?? 0;
  const neck: V2 = [hip[0] + lean, hip[1] - 150];
  const sN: V2 = [neck[0] + 6, neck[1] + 24], sF: V2 = [neck[0] - 8, neck[1] + 24];
  const head: V2 = [neck[0] + 18 + sway, neck[1] - 72 + (t.headY ?? 0)];
  const hipN: V2 = [hip[0] + 8, hip[1]], hipF: V2 = [hip[0] - 8, hip[1]];
  return {
    hip, neck, head, sN, sF, hipN, hipF,
    eN: ik(sN, t.hN, UA, FA, t.hN[1] < sN[1] ? 'out' : 'fwd'), hN: t.hN, eF: ik(sF, t.hF, UA, FA, 'back'), hF: t.hF,
    kN: ik(hipN, t.fN, TH, SH, 'fwd'), fN: t.fN, kF: ik(hipF, t.fF, TH, SH, 'fwd'), fF: t.fF,
    mace: t.mace ?? null,
  };
};

// Parts. Each one is drawn with its own outline (if st.ol > 0) under its fill.
export const Cap: React.FC<{pts: V2[]; w: number; c: string; st: MannSt}> = ({pts, w, c, st}) => {
  const d = pd(pts);
  return (
    <g>
      {st.ol > 0 && <path d={d} fill="none" stroke={st.ink} strokeWidth={w + 2 * st.ol} strokeLinecap="round" strokeLinejoin="round" />}
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
export const Shp: React.FC<{d: string; c: string; st: MannSt}> = ({d, c, st}) => (
  <g>
    {st.ol > 0 && <path d={d} fill={st.ink} stroke={st.ink} strokeWidth={2 * st.ol} strokeLinejoin="round" />}
    <path d={d} fill={c} />
  </g>
);
// Ring joint: gold disc with a dark dot in the middle.
export const Ring: React.FC<{p: V2; r?: number; pal: MannPal; st: MannSt}> = ({p, r = 10, pal, st}) => (
  <g>
    <Shp d={ell(p[0], p[1], r, r)} c={pal.gold} st={st} />
    <circle cx={p[0]} cy={p[1]} r={r * 0.36} fill={st.ink} />
  </g>
);
// Dots along a line (dot rows, bead strings). No outline.
export const Dots: React.FC<{pts: V2[]; r: number; c: string}> = ({pts, r, c}) => (
  <g>{pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={r} fill={c} />)}</g>
);
// Armlet: stripes across a limb at fraction t between a and b.
const Armlet: React.FC<{a: V2; b: V2; t: number; n: number; w: number; pal: MannPal; st: MannSt}> = ({a, b, t, n, w, pal, st}) => {
  const c = lerp(a, b, t);
  const L = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 1e-3);
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const o = (i - (n - 1) / 2) * 9;
        const p0: V2 = [c[0] + ux * o - uy * w, c[1] + uy * o + ux * w];
        const p1: V2 = [c[0] + ux * o + uy * w, c[1] + uy * o - ux * w];
        return <Cap key={i} pts={[p0, p1]} w={6} c={pal.gold} st={st} />;
      })}
    </g>
  );
};

// Tiered temple crown (tiers from the bottom up, jewel dots, a spike and a red flag).
export const Crown: React.FC<{cx: number; base: number; tiers: number; flag: boolean; pal: MannPal; st: MannSt}> = ({cx, base, tiers, flag, pal, st}) => {
  const h = 16;
  const top = base - tiers * h;
  return (
    <g>
      {flag && (
        <Shp d={pd([[cx - 40, base - 2 * h + 6], [cx - 98, base - 2 * h - 14], [cx - 84, base - 2 * h + 4], [cx - 100, base - 2 * h + 18], [cx - 44, base - 2 * h + 22]]) + ' Z'} c={pal.red} st={st} />
      )}
      {Array.from({length: tiers}).map((_, j) => {
        const w = Math.max(30, 92 - j * 14), y = base - (j + 1) * h;
        return (
          <g key={j}>
            <Shp d={rr(cx - w / 2, y, w, h + 2, 6)} c={pal.gold} st={st} />
            {[-w / 4, 0, w / 4].map((dx, k) => <circle key={k} cx={cx + dx} cy={y + h / 2 + 1} r={4} fill={(j + k) % 2 ? pal.red : pal.green} />)}
          </g>
        );
      })}
      <Shp d={pd([[cx - 10, top + 2], [cx, top - 34], [cx + 10, top + 2]]) + ' Z'} c={pal.gold} st={st} />
      <circle cx={cx} cy={top - 34} r={5} fill={pal.red} />
    </g>
  );
};

// Mouth and brow per mood, monkey profile (muzzle to the right of the head centre).
const profileBrow = (mood: Mood, cx: number, cy: number) => {
  switch (mood) {
    case 'wonder': return `M${cx + 8} ${cy - 28} Q${cx + 24} ${cy - 38} ${cx + 42} ${cy - 28}`;
    case 'angry': case 'shout': return `M${cx + 6} ${cy - 28} L${cx + 42} ${cy - 16}`;
    case 'sad': return `M${cx + 6} ${cy - 16} L${cx + 42} ${cy - 30}`;
    default: return `M${cx + 8} ${cy - 20} Q${cx + 24} ${cy - 26} ${cx + 42} ${cy - 18}`;
  }
};
const MouthP: React.FC<{mood: Mood; cx: number; cy: number; pal: MannPal}> = ({mood, cx, cy, pal}) => {
  const stroke = {stroke: pal.ink, strokeWidth: 3.5, fill: 'none', strokeLinecap: 'round' as const};
  switch (mood) {
    case 'wonder': return <ellipse cx={cx + 46} cy={cy + 38} rx={5} ry={6} fill={pal.ink} />;
    case 'angry': return <path d={`M${cx + 36} ${cy + 38} Q${cx + 46} ${cy + 32} ${cx + 56} ${cy + 38}`} {...stroke} strokeWidth={4} />;
    case 'sad': return <path d={`M${cx + 36} ${cy + 42} Q${cx + 46} ${cy + 34} ${cx + 56} ${cy + 40}`} {...stroke} />;
    case 'shout': return (<g><ellipse cx={cx + 46} cy={cy + 40} rx={12} ry={10} fill={pal.ink} /><ellipse cx={cx + 46} cy={cy + 42} rx={7} ry={5} fill={pal.red} /></g>);
    case 'joy': return (<g><path d={`M${cx + 34} ${cy + 32} Q${cx + 46} ${cy + 58} ${cx + 58} ${cy + 30} Z`} fill={pal.ink} /><ellipse cx={cx + 46} cy={cy + 46} rx={6} ry={4} fill={pal.red} /></g>);
    default: return <path d={`M${cx + 36} ${cy + 36} Q${cx + 46} ${cy + 40} ${cx + 56} ${cy + 34}`} {...stroke} />;
  }
};

const MonkeyProfile: React.FC<{cx: number; cy: number; pal: MannPal; st: MannSt; mood: Mood; earRing: boolean}> = ({cx, cy, pal, st, mood, earRing}) => {
  const eye = mood === 'wonder' ? [9, 9] : mood === 'angry' ? [7, 3.5] : mood === 'shout' ? [8, 5] : mood === 'sad' ? [6.5, 5] : [6.5, 6];
  return (
    <g>
      <Shp d={ell(cx, cy, 54, 50)} c={pal.fur} st={st} />
      <Shp d={ell(cx - 46, cy - 6, 16, 19)} c={pal.furDk} st={st} />
      <ellipse cx={cx - 45} cy={cy - 4} rx={8} ry={11} fill={pal.faceDk} />
      {earRing && <Ring p={[cx - 46, cy + 16]} r={7} pal={pal} st={st} />}
      <Shp d={ell(cx + 30, cy + 18, 30, 23)} c={pal.face} st={st} />
      <ellipse cx={cx + 58} cy={cy + 10} rx={8} ry={6} fill={pal.ink} />
      <path d={profileBrow(mood, cx, cy)} stroke={pal.furDk} strokeWidth={9} fill="none" strokeLinecap="round" />
      {mood === 'joy'
        ? <path d={`M${cx + 18} ${cy - 2} Q${cx + 26} ${cy - 12} ${cx + 34} ${cy - 2}`} stroke={pal.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
        : <g><ellipse cx={cx + 26} cy={cy - 4} rx={eye[0]} ry={eye[1]} fill={pal.ink} /><circle cx={cx + 28} cy={cy - 6} r={2} fill={pal.white} /></g>}
      {mood === 'sad' && <path d={`M${cx + 24} ${cy + 2} q-4 10 0 14 q4 -4 0 -14 Z`} fill="#bfe4ff" />}
      <MouthP mood={mood} cx={cx} cy={cy} pal={pal} />
    </g>
  );
};

// Front and three-quarter monkey. `sx` moves the face (three-quarter view), the far ear is smaller.
const MonkeyFront: React.FC<{cx: number; cy: number; pal: MannPal; st: MannSt; mood: Mood; earRing: boolean; sx: number}> = ({cx, cy, pal, st, mood, earRing, sx}) => {
  const eyeR = mood === 'wonder' ? 8 : 6;
  const eyeRy = mood === 'angry' || mood === 'sad' ? 3.5 : eyeR;
  const brow = mood === 'angry' ? [`M${cx - 32} ${cy - 22} L${cx - 8} ${cy - 30}`, `M${cx + 8} ${cy - 30} L${cx + 32} ${cy - 22}`]
    : mood === 'sad' ? [`M${cx - 32} ${cy - 30} L${cx - 8} ${cy - 22}`, `M${cx + 8} ${cy - 22} L${cx + 32} ${cy - 30}`]
    : [`M${cx - 32} ${cy - 22} Q${cx - 18} ${cy - 30} ${cx - 6} ${cy - 22}`, `M${cx + 6} ${cy - 22} Q${cx + 18} ${cy - 30} ${cx + 32} ${cy - 22}`];
  return (
    <g>
      <Shp d={ell(cx - 54, cy - 4, 15, 17)} c={pal.furDk} st={st} />
      <Shp d={ell(cx + 54, cy - 4, sx ? 10 : 17, sx ? 13 : 19)} c={pal.furDk} st={st} />
      <ellipse cx={cx - 54} cy={cy - 2} rx={8} ry={10} fill={pal.faceDk} />
      {earRing && <Ring p={[cx - 54, cy + 18]} r={7} pal={pal} st={st} />}
      <Shp d={ell(cx, cy, 56, 50)} c={pal.fur} st={st} />
      <g transform={`translate(${sx} 0)`}>
        <ellipse cx={cx} cy={cy + 14} rx={42} ry={34} fill={pal.face} />
        {brow.map((d, i) => <path key={i} d={d} stroke={pal.furDk} strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {mood === 'joy'
          ? [-18, 18].map((dx) => <path key={dx} d={`M${cx + dx - 8} ${cy - 3} Q${cx + dx} ${cy - 12} ${cx + dx + 8} ${cy - 3}`} stroke={pal.ink} strokeWidth={4} fill="none" strokeLinecap="round" />)
          : [-18, 18].map((dx) => <g key={dx}><ellipse cx={cx + dx} cy={cy - 4} rx={eyeR} ry={eyeRy} fill={pal.ink} /><circle cx={cx + dx + 2} cy={cy - 6} r={1.8} fill={pal.white} /></g>)}
        <ellipse cx={cx - 5} cy={cy + 14} rx={3} ry={2.5} fill={pal.ink} />
        <ellipse cx={cx + 5} cy={cy + 14} rx={3} ry={2.5} fill={pal.ink} />
        {mood === 'shout'
          ? <ellipse cx={cx} cy={cy + 30} rx={12} ry={10} fill={pal.ink} />
          : mood === 'joy' ? <path d={`M${cx - 14} ${cy + 28} Q${cx} ${cy + 46} ${cx + 14} ${cy + 28} Z`} fill={pal.ink} />
          : <path d={mood === 'sad' || mood === 'angry' ? `M${cx - 12} ${cy + 34} Q${cx} ${cy + 27} ${cx + 12} ${cy + 34}` : `M${cx - 12} ${cy + 30} Q${cx} ${cy + 36} ${cx + 12} ${cy + 30}`} stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      </g>
    </g>
  );
};

// Human, bird and deer heads (profile). Simple shapes; the same skin colour is `pal.fur`.
const HumanProfile: React.FC<{cx: number; cy: number; pal: MannPal; st: MannSt; mood: Mood}> = ({cx, cy, pal, st, mood}) => (
  <g>
    <Shp d={ell(cx - 52, cy - 26, 14, 14)} c={pal.ink} st={st} />
    <Shp d={ell(cx, cy, 46, 50)} c={pal.fur} st={st} />
    <Shp d={pd([[cx + 40, cy - 8], [cx + 56, cy + 8], [cx + 40, cy + 12]]) + ' Z'} c={pal.fur} st={st} />
    <Shp d={`M${cx - 46} ${cy} Q${cx - 42} ${cy - 66} ${cx + 10} ${cy - 54} Q${cx + 50} ${cy - 44} ${cx + 46} ${cy - 18} L${cx + 30} ${cy - 22} Q${cx - 20} ${cy - 30} ${cx - 46} ${cy + 6} Z`} c={pal.ink} st={st} />
    <ellipse cx={cx + 22} cy={cy - 6} rx={5} ry={mood === 'joy' ? 2 : 5} fill={pal.ink} />
    <path d={`M${cx + 30} ${cy + 30} Q${cx + 38} ${cy + 34} ${cx + 44} ${cy + 28}`} stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
  </g>
);
const BirdProfile: React.FC<{cx: number; cy: number; pal: MannPal; st: MannSt; mood: Mood}> = ({cx, cy, pal, st, mood}) => (
  <g>
    <Shp d={pd([[cx - 20, cy - 30], [cx - 62, cy - 62], [cx - 10, cy - 36]]) + ' Z'} c={pal.red} st={st} />
    <Shp d={pd([[cx - 26, cy - 22], [cx - 74, cy - 40], [cx - 22, cy - 6]]) + ' Z'} c={pal.green} st={st} />
    <Shp d={ell(cx, cy, 42, 42)} c={pal.fur} st={st} />
    <Shp d={`M${cx + 26} ${cy - 14} Q${cx + 64} ${cy - 12} ${cx + 58} ${cy + 14} Q${cx + 50} ${cy + 4} ${cx + 26} ${cy + 12} Z`} c={pal.gold} st={st} />
    <Shp d={ell(cx + 12, cy - 8, 11, 11)} c={pal.white} st={st} />
    <circle cx={cx + 14} cy={cy - 8} r={mood === 'wonder' ? 5 : 4} fill={pal.ink} />
  </g>
);
const DeerProfile: React.FC<{cx: number; cy: number; pal: MannPal; st: MannSt; mood: Mood}> = ({cx, cy, pal, st, mood}) => (
  <g>
    <Cap pts={[[cx - 6, cy - 30], [cx - 14, cy - 70], [cx - 30, cy - 96]]} w={6} c={pal.gold} st={st} />
    <Cap pts={[[cx - 14, cy - 70], [cx + 10, cy - 88]]} w={5} c={pal.gold} st={st} />
    <Cap pts={[[cx - 10, cy - 40], [cx + 6, cy - 80]]} w={5} c={pal.gold} st={st} />
    <Shp d={ell(cx - 26, cy - 8, 22, 9)} c={pal.furDk} st={st} />
    <Shp d={ell(cx, cy, 40, 36)} c={pal.fur} st={st} />
    <Shp d={ell(cx + 36, cy + 12, 22, 14)} c={pal.face} st={st} />
    <ellipse cx={cx + 56} cy={cy + 10} rx={4} ry={3} fill={pal.ink} />
    <circle cx={cx + 14} cy={cy - 6} r={mood === 'wonder' ? 6 : 4.5} fill={pal.ink} />
  </g>
);

export type MannHeadProps = {head?: HeadKind; view?: HeadView; mood?: Mood; cx: number; cy: number; pal: MannPal; st: MannSt; crown?: number; flag?: boolean; mane?: boolean; earRing?: boolean};
// Head only. (cx, cy) = skull centre. Crown sits on the top of the skull and never covers the face.
export const MannHead: React.FC<MannHeadProps> = ({head = 'monkey', view = 'profile', mood = 'calm', cx, cy, pal, st, crown = 5, flag = true, mane = true, earRing = true}) => {
  const spikes = mane && head === 'monkey' && view === 'profile'
    ? [110, 130, 150, 170, 190, 210, 230].map((deg) => {
        const a = (deg * Math.PI) / 180;
        const b1: V2 = [cx + Math.cos(a - 0.2) * 52, cy + Math.sin(a - 0.2) * 48];
        const b2: V2 = [cx + Math.cos(a + 0.2) * 52, cy + Math.sin(a + 0.2) * 48];
        const tip: V2 = [cx + Math.cos(a) * 84, cy + Math.sin(a) * 80];
        return pd([b1, tip, b2]) + ' Z';
      })
    : [];
  return (
    <g transform={`translate(${cx} ${cy}) scale(1.12) translate(${-cx} ${-cy})`}>
      {spikes.map((d, i) => <Shp key={i} d={d} c={pal.furDk} st={st} />)}
      {head === 'monkey' && view === 'profile' && <MonkeyProfile cx={cx} cy={cy} pal={pal} st={st} mood={mood} earRing={earRing} />}
      {head === 'monkey' && view !== 'profile' && <MonkeyFront cx={cx} cy={cy} pal={pal} st={st} mood={mood} earRing={earRing} sx={view === 'three' ? 12 : 0} />}
      {head === 'human' && <HumanProfile cx={cx} cy={cy} pal={pal} st={st} mood={mood} />}
      {head === 'bird' && <BirdProfile cx={cx} cy={cy} pal={pal} st={st} mood={mood} />}
      {head === 'deer' && <DeerProfile cx={cx} cy={cy} pal={pal} st={st} mood={mood} />}
      {crown > 0 && <Crown cx={cx - 4} base={cy - 36} tiers={crown} flag={flag} pal={pal} st={st} />}
    </g>
  );
};

export type MannProps = {
  x?: number; y?: number; s?: number; flip?: boolean; f?: number;
  pose?: MannPose; view?: 'side' | 'front';
  head?: HeadKind; headView?: HeadView; mood?: Mood;
  outline?: boolean; pal?: Partial<MannPal>;
  crown?: number; flag?: boolean; mane?: boolean; earRing?: boolean;
  tail?: boolean; ornaments?: boolean; armlets?: number; glow?: boolean; rim?: boolean;
  children?: React.ReactNode;
};

export const Mannequin: React.FC<MannProps> = ({
  x = 0, y = 0, s = 1, flip = false, f = 0, pose = 'stand', view = 'side',
  head = 'monkey', headView = 'profile', mood = 'calm', outline = true, pal: palO,
  crown = 5, flag = true, mane = true, earRing = true, tail = true, ornaments = true, armlets = 2, glow = false, rim = true, children,
}) => {
  const pal: MannPal = {...MANN_PAL, ...palO};
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const st: MannSt = {ol: outline ? OL : 0, ink: pal.ink};
  const J = poseJoints(pose, f, view);
  const {hip, neck, head: HD, sN, sF, eN, hN, eF, hF, hipN, hipF, kN, fN, kF, fF} = J;
  const front = view === 'front';
  const W = front ? 150 : 132;

  // tail: ringed segments that curl up behind the body; the tip is a leaf
  const sw = 10 * Math.sin((f * 2 * Math.PI) / 60 + 1);
  const tp: V2[] = [[hip[0] - 40, hip[1] + 30], [hip[0] - 150, hip[1] + 76 + sw], [hip[0] - 196, hip[1] - 66 + sw], [hip[0] - 150, hip[1] - 182]];
  const tailPts = Array.from({length: 15}, (_, i) => {
    const t = i / 14, u = 1 - t;
    return [0, 1].map((k) => u * u * u * tp[0][k] + 3 * u * u * t * tp[1][k] + 3 * u * t * t * tp[2][k] + t * t * t * tp[3][k]) as V2;
  });
  const tip = tailPts[14];

  const hx = hip[0], hy = hip[1];
  const dhoti = pd([[hx - 66, hy - 16], [hx + 66, hy - 16], [hx + 64, hy + 36], [hx - 62, hy + 42]]) + ' Z';
  const necklaceC: V2 = [neck[0] + 14, neck[1] + 34];
  const beads = (r: number, n: number) => Array.from({length: n}, (_, i) => {
    const a = -1.1 + (2.2 * i) / (n - 1);
    return [necklaceC[0] + r * Math.cos(a), necklaceC[1] + r * Math.sin(a)] as V2;
  });

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {glow && (
        <g>
          <defs><radialGradient id={`mg${uid}`}><stop offset="0" stopColor={pal.glow} stopOpacity={0.55} /><stop offset="1" stopColor={pal.glow} stopOpacity={0} /></radialGradient></defs>
          <circle cx={0} cy={-360} r={380} fill={`url(#mg${uid})`} />
        </g>
      )}
      <ellipse cx={0} cy={4} rx={130} ry={16} fill="#000" opacity={0.3} />

      {/* back: tail (side view only), far leg and far arm (darker) */}
      {tail && !front && tailPts.slice(0, -1).map((p, i) => <Cap key={`t${i}`} pts={[p, tailPts[i + 1]]} w={24 - (11 * i) / 14} c={i % 2 ? pal.fur : pal.furDk} st={st} />)}
      {tail && !front && ornaments && tailPts.map((p, i) => (i % 2 === 1 ? <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={2.6} fill={pal.gold} /> : null))}
      {tail && !front && <Shp d={`M${tip[0]} ${tip[1] + 24} C${tip[0] + 32} ${tip[1] + 10} ${tip[0] + 16} ${tip[1] - 22} ${tip[0]} ${tip[1] - 36} C${tip[0] - 16} ${tip[1] - 22} ${tip[0] - 32} ${tip[1] + 10} ${tip[0]} ${tip[1] + 24} Z`} c={pal.leaf} st={st} />}
      <Cap pts={[hipF, kF]} w={40} c={pal.furDk} st={st} />
      <Cap pts={[kF, fF]} w={34} c={pal.furDk} st={st} />
      <Shp d={ell(fF[0] + 14, fF[1] - 6, 26, 12)} c={pal.furDk} st={st} />
      <Cap pts={[sF, eF]} w={30} c={pal.furDk} st={st} />
      <Cap pts={[eF, hF]} w={26} c={pal.furDk} st={st} />
      <Shp d={ell(hF[0], hF[1], 15, 14)} c={pal.furDk} st={st} />

      {/* torso (capsule from hip to neck) */}
      <Cap pts={[hip, neck]} w={W} c={pal.fur} st={st} />
      {rim && <path d={pd([[hip[0] - W / 2 + 8, hip[1] - 12], [neck[0] - W / 2 + 8, neck[1] + 10]])} stroke={pal.rim} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} />}

      {/* near leg */}
      <Cap pts={[hipN, kN]} w={42} c={pal.fur} st={st} />
      <Cap pts={[kN, fN]} w={36} c={pal.fur} st={st} />
      <Shp d={ell(fN[0] + 14, fN[1] - 6, 26, 13)} c={pal.fur} st={st} />

      {/* cloth: dhoti with hem border, flower dots and waist band with tassels */}
      <Shp d={dhoti} c={pal.cloth} st={st} />
      {ornaments && (
        <g>
          <Cap pts={[[hx - 62, hy + 40], [hx + 62, hy + 36]]} w={8} c={pal.gold} st={st} />
          {[-40, -14, 12, 38].map((dx, i) => <g key={i}><circle cx={hx + dx} cy={hy + 4 + (i % 2) * 14} r={4.5} fill={pal.gold} /><circle cx={hx + dx} cy={hy + 4 + (i % 2) * 14} r={1.8} fill={pal.red} /></g>)}
          <Dots pts={[[hx - 46, hy - 4], [hx - 26, hy - 4], [hx - 6, hy - 4], [hx + 14, hy - 4], [hx + 34, hy - 4]]} r={2.2} c={pal.white} />
        </g>
      )}
      {ornaments && (
        <g>
          <Shp d={rr(hx - 64, hy - 40, 128, 24, 8)} c={pal.gold} st={st} />
          <Dots pts={[-48, -32, -16, 0, 16, 32, 48].map((dx) => [hx + dx, hy - 28] as V2)} r={3} c={pal.white} />
          {[-48, -24, 0, 24, 48].map((dx, i) => (
            <g key={i}>
              <Shp d={rr(hx + dx - 4, hy - 18, 8, 28, 4)} c={i % 2 ? pal.gold : pal.goldDk} st={st} />
              <circle cx={hx + dx} cy={hy + 14} r={4} fill={pal.red} />
            </g>
          ))}
        </g>
      )}

      {/* chest: beaded necklace, sacred thread */}
      {ornaments && (
        <g>
          <path d={pd([[neck[0] - 14, neck[1] + 20], [hx + 46, hy - 42]])} stroke={pal.white} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 10" fill="none" />
          <Dots pts={beads(40, 9)} r={4.5} c={pal.green} />
          <Dots pts={beads(40, 9).filter((_, i) => i % 2 === 1)} r={3} c={pal.red} />
          <Dots pts={beads(54, 11)} r={2.6} c={pal.white} />
          <Shp d={ell(necklaceC[0] + 40, necklaceC[1] + 16, 9, 9)} c={pal.gold} st={st} />
          <circle cx={necklaceC[0] + 40} cy={necklaceC[1] + 16} r={3} fill={pal.red} />
        </g>
      )}

      {/* neck, near arm, head */}
      <Cap pts={[neck, HD]} w={44} c={pal.fur} st={st} />
      <Cap pts={[sN, eN]} w={30} c={pal.fur} st={st} />
      <Cap pts={[eN, hN]} w={26} c={pal.fur} st={st} />
      {ornaments && armlets > 0 && <Armlet a={sN} b={eN} t={0.4} n={armlets} w={15} pal={pal} st={st} />}
      {ornaments && armlets > 0 && <Armlet a={eN} b={hN} t={0.45} n={armlets} w={13} pal={pal} st={st} />}
      <Shp d={ell(hN[0], hN[1], 15, 14)} c={pal.fur} st={st} />
      <Ring p={sN} pal={pal} st={st} />
      <Ring p={eN} pal={pal} st={st} />
      <Ring p={hN} r={8} pal={pal} st={st} />
      <Ring p={hipN} pal={pal} st={st} />
      <Ring p={kN} pal={pal} st={st} />
      <Ring p={fN} r={8} pal={pal} st={st} />

      <MannHead head={head} view={front ? 'front' : headView} mood={mood} cx={HD[0]} cy={HD[1]} pal={pal} st={st} crown={crown} flag={flag} mane={mane} earRing={earRing} />
      {children}
    </g>
  );
};
