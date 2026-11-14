import React from 'react';
import {Easing} from 'remotion';
import {ShotDef} from './shots';
import {INDRA3_SHOTS} from './indrajit3';
import {IND, INDY, LAK, RAM, VIB, HAN, RAV, SIT, BRA, INDRA, YOUTH, Black, Flash, Cam} from './indra3-util';
import {Rings, HangIcon, Particles, Glint, Burst, Arrow, Rope, ramp} from './props';
import {AltarClose, Chariot, Army, ArrowRain, Helmet, Swans} from './props2';
import {Ladle, Torch, LoneFlame, Door, PaperCut} from '../soft/SoftProps';
import {SoftPuppet} from '../soft/SoftPuppet';

// Indrajit film, three vertical Shorts (film-r-indrajit-s1, -s2, -s3), soft style. Plan: scripts/drafts/film-r-indrajit/visual-plan-shorts-v3.md.
// Shot ids a01.. = Short 1, b01.. = Short 2, c01.. = Short 3. `at` = the Short's own line id; shots with a numeric start (the `+s` rows)
// carry an absolute t0 and no `at`. Reused shots are INDRA3_SHOTS objects spread with new id / start / camera / props (originals are never mutated).
// World is 1920x1080; the 9:16 window at zoom z is 607/z wide and 1080/z tall around the camera (x, y).

const BASE: Record<string, ShotDef> = {};
INDRA3_SHOTS.forEach((s) => { BASE[s.id] = s; });

const when = (w: string | number) => (typeof w === 'string' ? {at: w, t0: 0} : {at: undefined, t0: w});
// R: reuse a film shot. Its set, grade, shake and ease are kept; its puppets, camera and props are given by the caller. Film overlays, plates, black cuts and filters never carry over.
const R = (src: string, id: string, w: string | number, over: Partial<ShotDef>): ShotDef => {
  const b = BASE[src];
  if (!b) throw new Error(`INDRA3 shot ${src} not found`);
  return {...b, extra: undefined, back: undefined, screen: undefined, filter: undefined, ...when(w), id, ...over};
};
// N: a new composition from existing sets, puppets and props.
const N = (id: string, w: string | number, o: Omit<ShotDef, 'id' | 'at' | 't0'>): ShotDef => ({id, ...when(w), ...o});
const cam = (x0: number, y0: number, z0: number, x1 = x0, y1 = y0, z1 = z0): [Cam, Cam] => [{x: x0, y: y0, zoom: z0}, {x: x1, y: y1, zoom: z1}];

// ---- screen pieces ----
const flash = (t: number, t0 = 0) => (t < t0 ? 0 : 0.8 * (1 - ramp(t0, t0 + 0.1, t)));      // 3-frame white flash
const RIM = <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 180px rgba(255,70,40,0.55)'}} />;
const SOver: React.FC<{hi: string; en: string; k: number}> = ({hi, en, k}) => k <= 0 ? null : (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1230, textAlign: 'center', opacity: k}}>
    <div style={{font: '800 90px/1.1 sans-serif', color: '#fff', textShadow: '0 4px 0 rgba(40,20,60,0.7), 0 0 30px rgba(255,190,90,0.6)'}}>{hi}</div>
    <div style={{font: '700 40px Georgia, serif', color: '#ffd98a', letterSpacing: 6, textShadow: '0 3px 0 rgba(40,20,60,0.7)'}}>{en}</div>
  </div>
);
const O1 = (k: number) => <SOver hi="किसके साथ?" en="WHOSE SIDE?" k={k} />;
const O2 = (k: number) => <SOver hi="झूठी सीता" en="FALSE SITA" k={k} />;
const O3 = (k: number) => <SOver hi="बाण पर क्या?" en="ON THE ARROW?" k={k} />;
const darkFromRight = (k: number) => <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(10,6,20,0) 40%, rgba(10,6,20,${0.55 * k}) 100%)`}} />;

// ---- small props used only here ----
// A long arrow (tip at hx,hy). k < 1: it flies in from `fall` px away along its own line. wob = quiver in degrees.
const BigArrow: React.FC<{hx: number; hy: number; ang?: number; len?: number; k?: number; fall?: number; wob?: number}> = ({hx, hy, ang = 0, len = 200, k = 1, fall = 700, wob = 0}) => {
  if (k <= 0) return null;
  const a = (ang * Math.PI) / 180, off = (1 - k) * fall;
  return (
    <g transform={`translate(${hx - Math.cos(a) * off} ${hy - Math.sin(a) * off}) rotate(${ang + wob})`}>
      <rect x={-len} y={-3.5} width={len - 24} height={7} rx={3.5} fill="#c9a070" />
      <path d="M-34 -13 L0 0 L-34 13 Q-26 0 -34 -13 Z" fill="#dfe4e8" />
      <path d={`M${-len} 0 l-16 -15 h34 l10 15 l-10 15 h-34 Z`} fill="#d8323a" opacity={0.95} />
    </g>
  );
};
// The ladle lying on the ground beside the altar (the half-done offering left alone).
const LadleLying: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(-8)`}>
    <ellipse cx={20} cy={16} rx={130} ry={12} fill="#000" opacity={0.25} />
    <rect x={-10} y={-8} width={150} height={16} rx={8} fill="#b8895a" />
    <ellipse cx={-50} cy={-4} rx={54} ry={24} fill="#f2c23a" /><ellipse cx={-50} cy={-12} rx={40} ry={10} fill="#d9a020" />
  </g>
);
// A dark arched gate (Lanka) as a plain silhouette.
const GateSil: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-330 0 L-330 -300 Q-330 -380 -250 -380 L-170 -380 L-170 -520 Q-170 -640 0 -640 Q170 -640 170 -520 L170 -380 L250 -380 Q330 -380 330 -300 L330 0 Z" fill="#1d1430" />
    <path d="M-110 0 L-110 -380 Q-110 -470 0 -470 Q110 -470 110 -380 L110 0 Z" fill="#0c0818" />
  </g>
);
const Arch: React.FC<{x: number; y: number}> = ({x, y}) => (
  <path d={`M${x - 160} ${y} L${x - 160} ${y - 370} Q${x - 160} ${y - 510} ${x} ${y - 510} Q${x + 160} ${y - 510} ${x + 160} ${y - 370} L${x + 160} ${y} Z`} fill="#0b0716" />
);

// ---- shared hook shot of Short 1 (a01, a25) and Short 3 (c27): Indrajit over his shoulder, the small altar flame at the left edge ----
const hookBack = (id: string, at: string, size: (t: number) => number, lean: (t: number) => number, ov: (t: number) => number): ShotDef => N(id, at, {
  set: 'grv', altar: 0.7, g: 6, nite: 3,
  puppets: [{id: 'i', ...INDY, x: 1010, y: 1040, scale: 1.25, flip: true, pose: 'draw', mood: 'sad', tear: true, watch: 850}],
  cam: cam(1000, 520, 1.7, 990, 515, 1.85),
  back: ({f, t}) => <g transform="translate(-110 -220)"><AltarClose f={f} size={size(t)} lean={lean(t)} /></g>,
  screen: ({t}) => O1(ov(t)),
});

// =====================================================================================================================
// SHORT 1: Whose Side Would You Take? (26 shots, overlay 0.3-6.0 s and 70.5 s to the end)
// =====================================================================================================================
export const SHORT1_SHOTS: ShotDef[] = [
  hookBack('a01', '01', () => 0.45, (t) => 16 * ramp(0.85, 1.0, t) * (1 - ramp(1.2, 1.8, t)), (t) => ramp(0.3, 0.6, t)),
  R('S03', 'a02', '03', {
    puppets: [
      {id: 'a', ...INDY, x: 960, y: 1040, scale: 1.25, gaze: true, mood: 'angry', brow: 1.8, vis: [0, 1.6]},
      {id: 'b', ...INDY, x: 960, y: 1040, scale: 1.25, gaze: true, mood: 'calm', vis: [1.6, 99]},
    ],
    cam: cam(960, 528, 2.4, 960, 520, 3.2),
    extra: () => <circle cx={850} cy={560} r={260} fill="#ffcf70" opacity={0.25} />,
    screen: () => O1(1),
  }),
  N('a03', '05', {
    set: 'sab', g: 5, nite: 2,
    puppets: [
      {id: 'i', ...INDY, x: 860, y: 960, scale: 1.0, flip: true, sil: true, pose: 'rest'},
      {id: 'v', ...VIB, x: 1060, y: 950, scale: 1.0, sil: true, pose: 'rest'},
    ],
    cam: cam(960, 700, 1.4, 960, 690, 1.5),
    extra: ({f}) => <Torch x={960} y={720} f={f} s={0.9} />,
    screen: () => O1(1),
  }),
  R('S23', 'a04', '09', {
    puppets: [
      {id: 'i', ...IND, x: 960, y: 1000, scale: 1.0, pose: 'namaste', mood: 'calm', brow: 1.7, kavach: false},
      {id: 'v', ...RAV, x: 1140, y: 1230, scale: 1.5, flip: true, sil: true, pose: 'rest'},
    ],
    cam: cam(960, 640, 2.0, 960, 610, 2.4),
  }),
  R('S24', 'a05', '10', {
    puppets: [{id: 'a', ...IND, x: 960, y: 1040, scale: 1.25, pose: 'fists', mood: 'angry', brow: 1.9, kavach: false}],
    cam: cam(960, 520, 3.0, 960, 520, 3.5),
    extra: ({t}) => <Rings x={960} y={520} t={t} n={3} speed={380} />,
    screen: ({t}) => <><Flash a={flash(t)} />{RIM}</>,
  }),
  // The two brothers lie side by side, heads left (kept inside the narrow window; the film had them head to head).
  R('S27', 'a06', 10.992, {
    puppets: [
      {id: 'r', ...RAM, x: 1210, y: 930, scale: 0.7, pose: 'rest', rot: [-1, 0, -82], glow: false},
      {id: 'l', ...LAK, x: 1225, y: 1040, scale: 0.74, pose: 'rest', rot: [-1, 0, -82], glow: false},
    ],
    cam: cam(1020, 720, 1.0, 1020, 760, 1.1),
    back: ({f, t}) => <Army x0={640} x1={1400} y={1005} n={8} seed={6} f={f} kind="vanar" scale={0.9} fall={ramp(0.3, 3.5, t)} />,
    extra: ({f, t}) => <ArrowRain k={ramp(0, 1, t)} f={f} n={70} seed={3} x0={600} x1={1400} />,
  }),
  R('S74', 'a07', '11', {
    puppets: [{id: 'y', ...YOUTH, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'sad', pose: 'rest'}],
    cam: cam(960, 560, 2.2, 960, 520, 3.0),
  }),
  R('S46', 'a08', '12', {
    set: 'void', g: 3, nite: 0,
    puppets: [{id: 'v', ...VIB, x: 1000, y: 960, scale: 1.1, pose: 'open', mood: 'calm'}],
    cam: cam(1000, 700, 1.35, 1000, 620, 1.6),
    back: ({f}) => <Door x={1000} y={1000} s={1.5} f={f} />,
    extra: () => <circle cx={880} cy={780} r={150} fill="#ffcf70" opacity={0.2} />,
  }),
  R('S45', 'a09', '13', {
    puppets: [{id: 'v', ...VIB, x: 960, y: 1040, scale: 1.2, mood: 'sad', tear: true}],
    cam: cam(960, 545, 2.4, 980, 555, 2.2),
    back: ({f, t}) => <g opacity={0.92 * ramp(0.5, 1.5, t)}><SoftPuppet kind="ravan" x={1040} y={930} s={0.7 * 0.72} dir={1} sil f={f} /></g>,
  }),
  R('S45', 'a10', '16', {
    puppets: [
      {id: 'w', ...VIB, x: 780, y: 950, scale: 1.0, sil: true, pose: 'rest', walk: {dx: 660, t0: 0.4, t1: 3.4}, vis: [0, 3.7]},
      {id: 'g', ...RAV, x: 1530, y: 930, scale: 0.6, flip: true, sil: true, pose: 'rest'},
    ],
    cam: cam(900, 700, 1.2, 1300, 700, 1.2),
    back: () => <Arch x={1440} y={1010} />,
  }),
  R('S25', 'a11', '17', {
    puppets: [], cam: cam(960, 690, 1.45, 960, 690, 1.5),
    extra: ({f}) => <AltarClose f={f} size={1.05} steady />,
  }),
  R('S11', 'a12', '19', {
    puppets: [{id: 'b', ...BRA, x: 960, y: 960, scale: 1.0, pose: 'point', mood: 'calm'}],
    cam: cam(960, 560, 1.6, 960, 540, 1.9),
    back: () => <circle cx={960} cy={880} r={220} fill="#ffcf70" opacity={0.2} />,
  }),
  R('S11', 'a13', 32.171, {
    puppets: [], cam: cam(960, 700, 1.5, 960, 700, 1.6),
    extra: ({f, t}) => <><AltarClose f={f} size={1 - ramp(0.8, 3.2, t) * 0.5} /><Ladle t={t} f={f} freeze={1.4} drop={998} gone={999} /></>,
  }),
  R('S14', 'a14', '20', {
    puppets: [], cam: cam(1000, 760, 1.15, 1080, 760, 1.25),
    extra: ({f, t}) => <><Army x0={700} x1={1420} y={1000} n={7} seed={9} f={f} kind="rak" scale={0.95} fall={ramp(0.5, 3, t)} /><ArrowRain k={1 - ramp(1, 3.3, t)} f={f} n={50} seed={2} x0={650} x1={1500} /><Torch x={760} y={640} f={f} /></>,
  }),
  R('S53', 'a15', '23', {
    set: 'grv', altar: 0, g: 5, nite: 1, puppets: [], cam: cam(960, 700, 1.5),
    extra: ({f, t}) => <><AltarClose f={f} size={0.5} lean={24 * ramp(0.3, 0.9, t)} /><Ladle t={t} f={f} freeze={0.2} drop={0.3} gone={1.2} /></>,
  }),
  R('S55', 'a16', '24', {
    puppets: [{id: 'v', ...VIB, x: 960, y: 1120, scale: 1.25, sil: true, pose: 'open'}],
    cam: cam(960, 820, 1.4),
    back: ({f}) => <Torch x={960} y={600} f={f} s={1.1} />,
  }),
  R('S59', 'a17', '25', {
    shake: 4,
    puppets: [{id: 'a', ...IND, x: 960, y: 1040, scale: 1.25, mood: 'angry', brow: 1.9}],
    cam: cam(960, 500, 3.2, 960, 520, 3.6),
    screen: ({t}) => <><Flash a={flash(t)} />{RIM}</>,
  }),
  R('S56', 'a18', 45.939, {
    puppets: [{id: 'i', ...IND, x: 960, y: 1000, scale: 1.1, flip: true, pose: 'point', mood: 'angry', brow: 1.9, talk: [0.2, 3.2], watch: 300}],
    cam: cam(960, 600, 1.9, 960, 565, 2.3),
    extra: ({f}) => <Torch x={1090} y={620} f={f} />,
  }),
  R('S56', 'a19', '26', {
    puppets: [{id: 'v', ...VIB, x: 1000, y: 1040, scale: 1.2, flip: true, mood: 'sad', tear: true, talk: [0.3, 2.8], watch: 300}],
    cam: cam(1000, 545, 2.4, 990, 545, 2.7),
  }),
  N('a20', '28', {
    set: 'akh', g: 5, nite: 2,
    puppets: [
      {id: 'a', ...INDY, x: 960, y: 1040, scale: 1.25, flip: true, mood: 'sad', tear: true, watch: 300, vis: [0, 1.6]},
      {id: 'b', ...INDY, x: 960, y: 1040, scale: 1.25, mood: 'sad', tear: true, watch: 1500, vis: [1.6, 99]},
    ],
    cam: cam(960, 520, 3.0, 960, 520, 3.3),
    screen: ({t}) => darkFromRight(ramp(1.6, 3.2, t)),
  }),
  R('S74', 'a21', '29', {
    puppets: [
      {id: 'e', ...VIB, x: 1050, y: 1010, scale: 0.9, flip: true, sil: true, pose: 'point', talk: [0.3, 3.8]},
      {id: 'y', ...YOUTH, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'sad', pose: 'rest'},
    ],
    cam: cam(960, 560, 2.2, 960, 500, 2.6),
  }),
  R('S54', 'a22', '30', {
    puppets: [
      {id: 'a', ...INDY, x: 960, y: 1040, scale: 1.25, gaze: true, mood: 'angry', brow: 1.8, vis: [0, 2.0]},
      {id: 'b', ...INDY, x: 960, y: 1040, scale: 1.25, gaze: true, mood: 'sad', tear: true, vis: [2.0, 99]},
    ],
    cam: cam(960, 560, 2.4, 960, 520, 3.2),
    screen: ({t}) => darkFromRight(ramp(2.0, 3.8, t)),
  }),
  R('S55', 'a23', '31', {
    puppets: [{id: 'i', ...IND, x: 880, y: 960, scale: 1.0, pose: 'rest', mood: 'angry', walk: {dx: 170, t0: 0.2, t1: 1.7}}],
    cam: cam(900, 740, 1.5, 930, 740, 1.5),
    extra: ({f}) => <><Chariot x={760} y={1000} s={0.7} f={f} fire={0} yoked={false} /><Chariot x={1050} y={1010} s={0.8} f={f} yoked /></>,
  }),
  R('S53', 'a24', 66.758, {
    set: 'grv', altar: 0, g: 5, nite: 3, puppets: [], cam: cam(960, 690, 1.45),
    extra: ({f, t}) => <><AltarClose f={f} size={0.62} lean={4 + 14 * ramp(0.1, 0.35, t) * (1 - ramp(0.6, 1.2, t))} /><LadleLying x={1130} y={935} /></>,
  }),
  hookBack('a25', '32', (t) => 0.45 * (1 - ramp(2.0, 4.2, t)), () => 0, (t) => ramp(1.6, 2.0, t)),
  R('S75', 'a26', '33', {
    set: 'void', puppets: [], cam: cam(960, 690, 1.45),
    extra: ({f, t}) => <AltarClose f={f} size={0.45 * (1 - ramp(0.1, 1.7, t))} lean={ramp(0.1, 1.7, t) * 26} />,
    screen: ({t}) => <><Black a={ramp(1.7, 1.9, t)} />{O1(1)}</>,
  }),
];

// =====================================================================================================================
// SHORT 2: Hanuman Saw Sita Die. It Was a Lie (28 shots, overlay 0.3-19.1 s and 68.8-76.2 s)
// =====================================================================================================================
// The killing scene of b01 (frame 0) and b12 (its payoff): Hanuman at the left edge, Sita and Indrajit as silhouettes in the chariot.
const killPuppets = (vis?: [number, number]) => [
  {id: 'h', ...HAN, x: 925, y: 1000, scale: 1.25, mood: 'fear' as const, talk: [0, 4] as [number, number], vis},
  {id: 's', ...SIT, x: 1105, y: 965, scale: 0.95, sil: true, pose: 'plead' as const, vis},
  {id: 'i', ...IND, x: 1275, y: 945, scale: 1.1, flip: true, sil: true, pose: 'up' as const, vis},
];
const killTorch = ({f}: {f: number}) => <Torch x={1345} y={690} f={f} />;
const killBraid = () => <g><path d="M1112 545 C1106 490 1096 420 1090 372" stroke="#120a18" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M1082 352 L1096 256 L1106 258 L1094 356 Z" fill="#120a18" /><path d="M1098 258 L1096 256 L1082 352 L1086 352 Z" fill="#9fb0c8" opacity={0.7} /></g>;
const killChariot = ({f}: {f: number}) => <Chariot x={1290} y={1020} s={0.9} f={f} yoked={false} />;

const easeW = (t: number) => Easing.inOut(Easing.quad)(ramp(0, 2.2, t));

export const SHORT2_SHOTS: ShotDef[] = [
  N('b01', '01', {
    set: 'akh', g: 6, nite: 3,
    puppets: killPuppets(),
    cam: cam(1140, 640, 1.35, 1140, 640, 1.39),
    back: killTorch,
    extra: (c) => <>{killChariot(c)}{killBraid()}<Glint x={1102} y={262} k={ramp(2.8, 3.6, c.t)} s={1.4} /></>,
    screen: ({t}) => <><Black a={ramp(3.95, 3.99, t)} />{O2(ramp(0.3, 0.6, t))}</>,
  }),
  R('S36', 'b02', '02', {
    puppets: [
      {id: 'a', ...HAN, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'fear', tear: true, vis: [0, 2.5]},
      {id: 'b', ...HAN, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'angry', brow: 1.8, tear: true, vis: [2.5, 99]},
    ],
    cam: cam(960, 520, 2.6, 960, 520, 3.1),
    screen: () => O2(1),
  }),
  N('b03', '04', {
    set: 'akh', g: 6, nite: 3,
    puppets: [{id: 's', ...SIT, x: 1300, y: 930, scale: 1.0, sil: true, pose: 'plead'}],
    cam: cam(1300, 700, 1.6, 1300, 680, 1.9),
    back: ({f}) => <Torch x={1385} y={800} f={f} s={0.7} />,
    extra: ({f, t}) => <><Chariot x={1320} y={1020} s={0.8} f={f} yoked={false} /><ellipse cx={1300} cy={680} rx={90} ry={200} fill="none" stroke="#2bd6d0" strokeWidth={5} opacity={0.04 + 0.5 * (Math.exp(-(((t - 1.2) / 0.35) ** 2)) + Math.exp(-(((t - 3.0) / 0.35) ** 2)))} /></>,
    screen: () => O2(1),
  }),
  R('S43', 'b04', '05', {
    puppets: [], cam: cam(960, 620, 1.5, 960, 600, 2.0),
    screen: () => O2(1),
  }),
  R('S27', 'b05', '06', {
    puppets: [], cam: cam(960, 720, 1.1, 960, 700, 1.25),
    extra: ({f, t}) => <><Army x0={660} x1={1260} y={1010} n={7} seed={6} f={f} kind="vanar" scale={0.9} fall={ramp(0.5, 4, t)} /><ArrowRain k={ramp(0, 1, t)} f={f} n={60} seed={3} x0={600} x1={1300} /><Torch x={700} y={680} f={f} /><Torch x={1230} y={680} f={f} /></>,
  }),
  N('b06', '08', {
    set: 'akh', g: 6, nite: 3,
    puppets: [{id: 'i', ...IND, x: 960, y: 840, scale: 1.2, mood: 'smirk', brow: 1.7, walk: {dx: 0, dy: 200, t0: 0, t1: 1.6}}],
    cam: cam(960, 300, 2.8, 960, 500, 3.0),
  }),
  R('S32', 'b07', '09', {
    puppets: [
      {id: 's', ...SIT, x: 1470, y: 920, scale: 1.0, pose: 'plead', mood: 'sad', tear: true, walk: {dx: -370, t0: 0, t1: 2.2}},
      {id: 'i', ...IND, x: 1560, y: 930, scale: 1.05, sil: true, pose: 'rest', walk: {dx: -370, t0: 0, t1: 2.2}},
    ],
    cam: cam(1080, 680, 1.3),
    extra: ({f, t}) => <><Chariot x={1500 - 370 * easeW(t)} y={1010} s={0.8} f={f} yoked={false} /><ellipse cx={1470 - 370 * easeW(t)} cy={680} rx={90} ry={200} fill="none" stroke="#2bd6d0" strokeWidth={5} opacity={0.2 + 0.25 * Math.sin(f / 3)} /></>,
  }),
  R('S32', 'b08', 29.203, {
    puppets: [{id: 's', ...SIT, x: 1000, y: 1010, scale: 1.1, pose: 'plead', mood: 'sad', tear: true}],
    cam: cam(1000, 600, 2.4, 1000, 585, 2.8),
    extra: ({f}) => <ellipse cx={1000} cy={640} rx={120} ry={300} fill="none" stroke="#2bd6d0" strokeWidth={7} opacity={0.35 + 0.2 * Math.sin(f / 3)} />,
  }),
  R('S32', 'b09', '10', {
    puppets: [{id: 'h', ...HAN, x: 960, y: 1040, scale: 1.2, mood: 'wonder', tear: true}],
    cam: cam(960, 520, 3.0, 960, 510, 3.1),
    extra: () => <circle cx={880} cy={470} r={110} fill="#ffcf70" opacity={0.22} />,
  }),
  R('S33', 'b10', '11', {
    puppets: [
      {id: 'i', ...IND, x: 960, y: 960, scale: 1.1, sil: true, pose: 'up'},
      {id: 's', ...SIT, x: 1060, y: 1000, scale: 0.9, sil: true, pose: 'plead', head: 14},
    ],
    cam: cam(1010, 560, 2.2, 1010, 545, 2.5),
    back: () => <circle cx={1010} cy={560} r={330} fill="#ffcf70" opacity={0.35} />,
    extra: () => <path d="M1040 600 C1042 540 1050 480 1052 440" stroke="#1a1020" strokeWidth={16} fill="none" strokeLinecap="round" />,
  }),
  R('S33', 'b11', '12', {
    puppets: [{id: 'c', ...SIT, x: 960, y: 1040, scale: 1.2, mood: 'fear', tear: true, talk: [0.3, 3.4]}],
    cam: cam(960, 585, 2.8, 960, 585, 3.2),
  }),
  N('b12', '13', {
    set: 'akh', g: 6, nite: 3,
    puppets: killPuppets([0, 2.9]),
    cam: cam(1140, 640, 1.35, 1140, 720, 1.4),
    back: (c) => c.t < 2.9 ? killTorch(c) : null,
    extra: (c) => c.t < 2.9 ? <>{killChariot(c)}{killBraid()}<Glint x={1102} y={262} k={ramp(1.0, 1.8, c.t)} s={1.4} /></> : (
      <g><path d="M1000 1030 C1080 1002 1200 1040 1330 1012 L1340 1052 L1000 1062 Z" fill="#e6dac6" opacity={0.92} /><path d="M1040 1010 C1100 986 1180 1028 1290 1000" stroke="#1a1020" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
    ),
    screen: ({t}) => <Black a={ramp(1.8, 1.85, t) * (1 - ramp(2.9, 2.95, t))} />,
  }),
  R('S35', 'b13', '15', {
    puppets: [{id: 'h', ...HAN, x: 960, y: 1040, scale: 1.2, mood: 'angry', brow: 1.9}],
    cam: cam(960, 520, 3.1, 960, 540, 2.9),
    screen: ({t}) => <><Flash a={flash(t)} />{RIM}</>,
  }),
  R('S35', 'b14', 49.164, {
    shake: 0,
    puppets: [{id: 'i', ...IND, x: 900, y: 930, scale: 0.7, sil: true, pose: 'rest'}],
    cam: cam(960, 760, 1.4, 1200, 760, 1.4),
    extra: ({f, t}) => <><Chariot x={900} y={1000} s={0.55} f={f} yoked={false} /><Army x0={1040 + t * 120} x1={1440 + t * 120} y={1040} n={5} seed={11} f={f} kind="vanar" scale={0.8} /></>,
  }),
  R('S38', 'b15', '17', {
    puppets: [
      {id: 'h', ...HAN, x: 1000, y: 1010, scale: 1.1, pose: 'plead', mood: 'sad', tear: true, head: -14},
      {id: 'r', ...RAM, x: 1190, y: 940, scale: 0.65, pose: 'rest', mood: 'sad'},
    ],
    cam: cam(1000, 545, 2.4, 1040, 590, 1.9),
  }),
  N('b16', '18', {
    set: 'riv', g: 5, nite: 1,
    puppets: [{id: 'r', ...RAM, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'fear'}],
    cam: cam(960, 506, 2.6, 960, 515, 2.9),
  }),
  R('S38', 'b17', '19', {
    puppets: [{id: 'r', ...RAM, x: 1100, y: 980, scale: 0.85, pose: 'rest', mood: 'sad', rot: [0.1, 1.0, -84]}],
    cam: cam(1100, 780, 1.4, 860, 720, 1.0),
  }),
  R('S39', 'b18', '20', {
    puppets: [{id: 'r', ...RAM, x: 1180, y: 1040, scale: 0.9, pose: 'rest', rot: [-1, 0, -86], glow: false}],
    cam: cam(1040, 1030, 2.0, 1040, 1010, 2.2),
    extra: () => <><BigArrow hx={985} hy={1125} ang={8} len={150} /><BigArrow hx={1130} hy={965} ang={-12} len={140} /><BigArrow hx={905} hy={1020} ang={190} len={130} /></>,
  }),
  R('S42', 'b19', 64.441, {
    g: 4, nite: 1,
    puppets: [{id: 'r', ...RAM, x: 960, y: 1040, scale: 1.2, mood: 'sad', tear: true, head: 8}],
    cam: cam(960, 506, 2.6, 960, 515, 2.9),
  }),
  R('S41', 'b20', '21', {
    set: 'void', g: 3, nite: 0,
    puppets: [{id: 'v', ...VIB, x: 1060, y: 980, scale: 1.0, sil: true, pose: 'point'}],
    cam: cam(1060, 640, 1.35),
    back: ({f}) => <Door x={1060} y={1000} s={1.4} f={f} />,
  }),
  R('S36', 'b21', '22', {
    puppets: [], cam: cam(820, 880, 1.3, 820, 860, 1.5),
    filter: ({t}) => `grayscale(${ramp(0.2, 0.9, t)}) brightness(${1 - ramp(0.2, 0.9, t) * 0.1})`,
    extra: ({f, t}) => <PaperCut x={820} y={1000} k={ramp(0.5, 2.6, t)} f={f} s={1.0} />,
    screen: ({t}) => O2(ramp(0.19, 0.5, t)),
  }),
  R('S42', 'b22', '23', {
    set: 'grv', altar: 0, g: 5, nite: 2, puppets: [], cam: cam(960, 700, 1.45),
    extra: ({f, t}) => <><AltarClose f={f} size={0.9} /><Particles kind="grain" x={960} y={330} w={420} t={t} n={22} seed={4} drop={360} />{t > 2.4 && <Ladle t={t - 2.4} f={f} freeze={99} drop={998} gone={999} />}</>,
    screen: () => O2(1),
  }),
  R('S43', 'b23', '24', {
    puppets: [{id: 'i', ...IND, x: 740, y: 900, scale: 0.4, sil: true, pose: 'rest', walk: {dx: 170, t0: 0.3, t1: 4.2}}],
    cam: cam(960, 620, 1.5, 960, 600, 2.0),
  }),
  R('S44', 'b24', '25', {
    puppets: [], cam: cam(960, 700, 1.5),
    extra: ({f, t}) => <><AltarClose f={f} size={0.8 - (0.45 * (ramp(0.4, 0.65, t) + ramp(1.2, 1.45, t) + ramp(2.0, 2.25, t) + ramp(2.8, 3.05, t))) / 4} /><Ladle t={t} f={f} freeze={7} drop={998} gone={999} /></>,
  }),
  R('S42', 'b25', '27', {
    puppets: [{id: 'r', ...RAM, x: 960, y: 1040, scale: 1.2, mood: 'sad', tear: true, gaze: true}],
    cam: cam(960, 506, 2.6, 960, 515, 2.9),
  }),
  R('S25', 'b26', '28', {
    set: 'grv', altar: 0, g: 5, nite: 2, puppets: [], cam: cam(960, 700, 1.45),
    extra: ({f, t}) => <><AltarClose f={f} size={1} steady /><HangIcon x={960} y={430} icon="question" a={ramp(0, 0.6, t)} lit={0.3} f={f} s={1.2} topY={-300} /></>,
  }),
  R('S10', 'b27', '29', {
    puppets: [], cam: cam(960, 780, 1.2, 960, 560, 1.0),
    extra: ({f, t}) => <><AltarClose f={f} size={0.5} /><g opacity={ramp(0.4, 1.2, t)}><Chariot x={960} y={720 - ramp(0.5, 5.0, t) * 280} s={0.6} fire={1} f={f} yoked={false} /></g><Particles kind="sparks" x={960} y={700} w={300} t={t} n={30} seed={6} drop={200} /></>,
  }),
  R('S75', 'b28', '30', {
    set: 'void', puppets: [], cam: cam(960, 690, 1.45),
    extra: ({f, t}) => <AltarClose f={f} size={0.7 * (1 - ramp(0.8, 4.0, t))} lean={ramp(0.8, 4.0, t) * 26} />,
    screen: ({t}) => <Black a={ramp(3.6, 3.8, t)} />,
  }),
];

// =====================================================================================================================
// SHORT 3: What Did Lakshman Put on the Arrow? (28 shots, overlay 0.3-11.2 s and 53.2-57.0 s)
// =====================================================================================================================
const warmRim = () => (
  <g><defs><radialGradient id="rimGlow"><stop offset="0" stopColor="#ffcf70" stopOpacity={0.42} /><stop offset="0.6" stopColor="#ffcf70" stopOpacity={0.16} /><stop offset="1" stopColor="#ffcf70" stopOpacity={0} /></radialGradient></defs>
    <circle cx={800} cy={520} r={190} fill="url(#rimGlow)" /></g>
);
const quiver = (t: number, t0: number) => (t > t0 ? Math.sin((t - t0) * 40) * 5 * Math.exp(-(t - t0) * 3) : 0);

export const SHORT3_SHOTS: ShotDef[] = [
  N('c01', '01', {
    set: 'akh', g: 4, nite: 1,
    puppets: [{id: 'l', ...LAK, x: 960, y: 1040, scale: 1.2, pose: 'draw', mood: 'calm', brow: 1.2, tremor: 1.2}],
    cam: cam(960, 520, 3.0, 960, 515, 3.35),
    extra: ({t}) => <>
      {warmRim()}
      <BigArrow hx={1045} hy={540} ang={-2} len={260} />
      <Glint x={1045} y={540} k={ramp(1.4, 2.1, t)} s={0.7} />
      {t > 1.6 && <circle cx={1045 + (t - 1.6) * 40} cy={540 - (t - 1.6) * 60} r={5} fill="#ff9a40" opacity={1 - ramp(1.6, 2.4, t)} />}
    </>,
    screen: ({t}) => O3(ramp(0.3, 0.6, t)),
  }),
  N('c02', '02', {
    set: 'akh', g: 4, nite: 2, puppets: [],
    cam: cam(960, 640, 1.5, 960, 640, 1.7),
    back: () => <rect x={-900} y={-400} width={3800} height={1900} fill="#05030a" opacity={0.78} />,
    extra: () => <><circle cx={800} cy={706} r={90} fill="#ffcf70" opacity={0.12} /><BigArrow hx={1140} hy={688} ang={-3} len={400} /></>,
    screen: () => O3(1),
  }),
  R('S60', 'c03', '03', {
    puppets: [{id: 'l', ...LAK, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'calm', brow: 1.2}],
    cam: cam(960, 520, 3.0, 960, 520, 3.4),
    extra: warmRim,
    screen: () => O3(1),
  }),
  R('S28', 'c04', '04', {
    puppets: [{id: 'i', ...IND, x: 960, y: 700, scale: 1.0, sil: true, pose: 'open'}],
    cam: cam(960, 560, 1.2, 960, 900, 1.5),
    extra: ({f, t}) => <><Chariot x={960} y={780} s={0.8} f={f} yoked={false} /><ArrowRain k={1} f={f} n={40} seed={7} x0={700} x1={1250} /><Helmet x={940} y={1010} glint={ramp(3.2, 4.2, t)} /></>,
  }),
  R('S18', 'c05', '05', {
    puppets: [
      {id: 'l', ...LAK, x: 1130, y: 1040, scale: 1.2, mood: 'sad', tear: true, pose: 'rest'},
      {id: 'r', ...RAM, x: 1040, y: 1060, scale: 0.8, pose: 'rest', rot: [-1, 0, -82], glow: false},
    ],
    cam: cam(1130, 520, 3.2, 900, 700, 1.1),
  }),
  N('c06', '06', {
    set: 'akh', g: 6, nite: 3, puppets: [],
    cam: cam(960, 900, 1.4),
    back: () => <rect x={-900} y={-400} width={3800} height={1900} fill="#05030a" opacity={0.86} />,
    extra: ({t}) => <><BigArrow hx={1010} hy={990} ang={80} len={200} k={ramp(0.75, 0.9, t)} wob={quiver(t, 0.9)} /><BigArrow hx={890} hy={1040} ang={98} len={200} k={ramp(1.75, 1.9, t)} wob={quiver(t, 1.9)} /></>,
  }),
  R('S39', 'c07', '10', {
    puppets: [
      {id: 'r', ...RAM, x: 1180, y: 1040, scale: 0.8, pose: 'rest', rot: [-1, 0, -86], glow: false},
      {id: 'l', ...LAK, x: 800, y: 960, scale: 0.9, pose: 'hug', mood: 'fear'},
    ],
    cam: cam(900, 790, 1.6, 900, 790, 1.85),
  }),
  R('S39', 'c08', '11', {
    puppets: [{id: 'c', ...LAK, x: 960, y: 1040, scale: 1.2, pose: 'fists', mood: 'angry', brow: 1.9, tear: true, watch: 700}],
    cam: cam(960, 540, 3.0, 960, 520, 3.4),
  }),
  R('S40', 'c09', '12', {
    puppets: [], cam: cam(960, 700, 1.6, 960, 680, 1.8),
    extra: ({f, t}) => <LoneFlame x={960} y={760} f={f} close={ramp(1.2, 3.2, t)} />,
  }),
  R('S48', 'c10', '13', {
    puppets: [{id: 'l', ...LAK, x: 960, y: 1040, scale: 1.25, pose: 'fists', mood: 'angry', brow: 1.8}],
    cam: cam(960, 520, 3.2, 960, 520, 3.5),
    screen: ({t}) => <><Flash a={flash(t)} />{RIM}</>,
  }),
  R('S48', 'c11', '14', {
    dawn: 1, shake: 0, puppets: [], cam: cam(960, 640, 1.1),
    extra: ({f, t}) => <><GateSil x={960} y={1060} s={0.62} /><Swans t={t - 0.2} x0={700} x1={1250} y={380} f={f} /><Swans t={t - 0.8} x0={700} x1={1250} y={560} f={f} /></>,
  }),
  R('S25', 'c12', '16', {
    set: 'akh', g: 4, nite: 1, puppets: [], cam: cam(960, 690, 1.45, 960, 690, 1.5),
    extra: ({f}) => <AltarClose f={f} size={1.05} steady />,
  }),
  R('S63', 'c13', '21', {
    puppets: [], cam: cam(1000, 860, 1.3),
    extra: ({f, t}) => <><Chariot x={1000 + Math.sin(t * 9) * 5 * ramp(0, 0.3, t)} y={1000} s={0.9} f={f} yoked /><Army x0={1150 - ramp(0, 1.6, t) * 80} x1={1500 - ramp(0, 1.6, t) * 140} y={1010} n={4} seed={51} f={f} kind="vanar" scale={1.0} shake={3} /><Burst x={950} y={820} k={ramp(0.3, 1.1, t)} r={220} /></>,
  }),
  R('S64', 'c14', '22', {
    puppets: [{id: 'i', ...IND, x: 960, y: 1000, scale: 1.0, pose: 'rest', mood: 'fear', sweat: true, kavach: false}],
    cam: cam(960, 560, 3.0, 960, 700, 1.15),
  }),
  R('S66', 'c15', '23', {
    puppets: [{id: 'l', ...LAK, x: 960, y: 980, scale: 0.95, pose: 'draw', mood: 'calm', brow: 1.2}],
    cam: cam(960, 640, 1.7),
    extra: () => <BigArrow hx={1210} hy={668} ang={0} len={230} />,
  }),
  R('S64', 'c16', 50.314, {
    puppets: [], cam: cam(960, 600, 1.6),
    extra: ({f}) => <><circle cx={960} cy={560} r={200} fill="#ffcf70" opacity={0.2} /><HangIcon x={960} y={470} icon="elephant" a={1} lit={0.5} f={f} s={1.6} topY={-300} /><BigArrow hx={1090} hy={720} ang={-4} len={300} /></>,
  }),
  R('S65', 'c17', '25', {
    puppets: [{id: 'l', ...LAK, x: 960, y: 1040, scale: 1.2, pose: 'fists', mood: 'calm', brow: 1.4}],
    cam: cam(960, 540, 3.0, 960, 520, 3.4),
    back: ({t}) => <circle cx={960} cy={440} r={210} fill="#ffcf70" opacity={0.35 * ramp(0.2, 3, t)} />,
    screen: ({t}) => O3(ramp(0.1, 0.4, t)),
  }),
  N('c18', '26', {
    set: 'riv', dawn: 1, g: 3, nite: 0,
    puppets: [{id: 'r', ...RAM, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'calm', brow: 1.0}],
    cam: cam(960, 506, 2.6, 960, 515, 2.9),
  }),
  R('S66', 'c19', '27', {
    puppets: [], cam: cam(960, 700, 1.7),
    extra: ({f}) => <LoneFlame x={960} y={760} f={f} close={1} />,
  }),
  R('S66', 'c20', '28', {
    puppets: [{id: 'l', ...LAK, x: 960, y: 980, scale: 0.7, pose: 'draw'}],
    cam: cam(960, 780, 1.6, 960, 520, 1.1),
  }),
  R('S67', 'c21', '29', {
    ease: 'whip',
    puppets: [{id: 'l', ...LAK, x: 960, y: 1040, scale: 1.2, pose: 'draw', mood: 'angry', brow: 1.2}],
    cam: cam(960, 520, 3.0, 1000, 620, 1.3),
    extra: ({f, t}) => <>{t > 2.2 && <Arrow x0={700} y0={640} x1={1500} y1={540} k={ramp(2.2, 3.4, t)} />}<Swans t={t - 2.3} x0={760} x1={1500} y={600} f={f} /></>,
    screen: ({t}) => <><Flash a={flash(t, 2.2)} /><Black a={ramp(3.5, 3.8, t)} /></>,
  }),
  R('S67', 'c22', '30', {
    set: 'akh', g: 4, nite: 1, puppets: [], cam: cam(940, 900, 2.2),
    back: () => <rect x={-900} y={-400} width={3800} height={1900} fill="#05030a" opacity={0.6} />,
    extra: ({t}) => <Helmet x={940} y={920} glint={ramp(1.7, 2.7, t)} />,
    screen: ({t}) => <Black a={1 - ramp(1.7, 2.0, t)} />,
  }),
  R('S60', 'c23', '31', {
    puppets: [
      {id: 'a', ...LAK, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'calm', brow: 1.2, vis: [0, 3.0]},
      {id: 'b', ...LAK, x: 960, y: 1040, scale: 1.2, gaze: true, mood: 'sad', tear: true, vis: [3.0, 99]},
    ],
    cam: cam(960, 520, 3.0, 960, 515, 3.35),
    extra: warmRim,
  }),
  R('S07', 'c24', '33', {
    puppets: [{id: 'd', ...INDRA, x: 960, y: 960, scale: 1.0, pose: 'plead', mood: 'fear'}],
    cam: cam(960, 640, 1.5, 960, 620, 1.8),
    extra: () => <Rope x0={880} x1={1040} y={745} k={1} />,
  }),
  R('S07', 'c25', 82.899, {
    puppets: [{id: 'i', ...INDY, x: 960, y: 1040, scale: 1.2, mood: 'smirk'}],
    cam: cam(960, 520, 3.0),
    extra: ({t}) => <Rings x={960} y={520} t={t} n={4} speed={300} />,
    screen: ({t}) => <Flash a={0.7 * (1 - ramp(0, 0.4, t))} />,
  }),
  R('S11', 'c26', '34', {
    puppets: [], cam: cam(960, 700, 1.5),
    extra: ({f, t}) => <><AltarClose f={f} size={1 - ramp(2.2, 4.0, t) * 0.5} /><Ladle t={t} f={f} freeze={2.2} drop={998} gone={999} /></>,
  }),
  hookBack('c27', '35', () => 0.45, () => 0, () => 0),
  R('S75', 'c28', 95.425, {
    set: 'void', puppets: [], cam: cam(960, 690, 1.45),
    extra: ({f, t}) => <><AltarClose f={f} size={0.6 * (1 - ramp(0.2, 2.2, t))} lean={ramp(0.2, 2.2, t) * 26} /><LadleLying x={1130} y={935} /></>,
    screen: ({t}) => <Black a={ramp(2.4, 2.6, t)} />,
  }),
];
