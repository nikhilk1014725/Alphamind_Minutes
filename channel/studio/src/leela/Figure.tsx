// Leela rig v2 (2026-11-18): puppet-theatre figures with a natural, human stance.
// Facing right, origin = ground between the feet. Drawn from scratch.
// Stance: weight on the back leg, free front knee bent, hips and shoulders tilted against each other,
// elbows soft, hands in real gestures (mudras), slow breathing and sway from `t`.
import React from 'react';
import type {Geo} from './anatomy/types';   // body geometry for the opt-in anatomy models (2026-11-21); undefined for every old preset

export const INK = '#3a1d0e';
export const GOLD = '#f2c14e';
export const GOLD_D = '#b9832a';
export const RED = '#c8372b';
const SW = 4;

// ---------------------------------------------------------------- types
export type FaceKind = 'hero' | 'female' | 'old' | 'child' | 'demon' | 'monkey' | 'bear' | 'lion';
export type CrownKind = 'none' | 'rama' | 'cone' | 'king' | 'ravana' | 'queen' | 'krishna' | 'indra' | 'vanara' | 'band';
export type HairKind = 'long' | 'braid' | 'bun' | 'jata' | 'open' | 'short' | 'none' | 'shikha' | 'choti';
export type Item = 'bow' | 'gada' | 'trishul' | 'chakra' | 'conch' | 'lotus' | 'veena' | 'flute' | 'spear' | 'sword' | 'staff' | 'kamandalu' | 'vajra' | 'mala' | 'branch' | 'paduka' | 'stone' | 'damaru' | 'baby' | 'shield' | 'book' | 'karchhi' | 'jaal' | 'none';
export type Lower = 'dhoti' | 'saree' | 'valkala' | 'tiger' | 'pitambar' | 'robe' | 'loin';
export type Upper = 'none' | 'blouse' | 'kavach' | 'robe' | 'fur';

export type Char = {
  id: string; name: string;
  body: 'male' | 'female' | 'child' | 'old' | 'stout' | 'lean';
  skin: string; skinD: string;
  lower: Lower; lc: string; lcD: string; trim: string;
  upper?: Upper; uc?: string;
  shawl?: string; // angavastram / pallu colour
  face: FaceKind; muzzle?: string; // vanara/bear/lion muzzle colour
  hair: HairKind; hc: string;
  beard?: 'none' | 'short' | 'long' | 'forked';
  moustache?: boolean;
  crown: CrownKind; gem?: string;
  heads?: number; headSpread?: number;
  arms?: 2 | 4 | 8;
  itemR?: Item; itemL?: Item; extra?: Item[];
  tail?: boolean;
  tilak?: 'u' | 'line' | 'tripundra' | 'dot' | 'none';
  snake?: boolean; crescent?: boolean; garland?: string;
  hairy?: boolean; // Lomasha
  nose?: 'hook' | 'broad'; jaw?: 'square' | 'narrow'; // human face variants (default = old look)
  snout?: 'long' | 'short'; mane?: 'tall' | 'low'; browRidge?: boolean; // vanara face variants
  size?: number; // overall scale
  shiver?: boolean; // cold tremble (hunter); off for every old preset
  geo?: Geo; // opt-in sex-correct proportions (anatomy/male.ts, female.ts). undefined = the old rig, pixel for pixel
};

export type PoseName = 'stand' | 'bless' | 'bow' | 'fold' | 'point' | 'hold' | 'sit' | 'walk' | 'proud' | 'flute' | 'veena' | 'cradle' | 'angry' | 'think'
  // Vibhishana film additions (2026-11-18), all optional: old presets never use them
  | 'pranam' | 'kneel' | 'kneel1' | 'lie' | 'touch' | 'coverMouth' | 'sitFloor' | 'sitFloorHold'
  // body-physics sample pose (2026-11-18): lunge with mace raised in right hand
  | 'lungeMace'
  // royal seated pose on the Lanka sabha throne (2026-11-18): hips on the cushion, legs different
  | 'sitThrone'
  // cross-legged on the floor (sukhasana, 2026-11-18): hips on the ground, shins crossed; legs foreshortened via `ls` (they turn out of the side plane)
  | 'sitCross';
export type Mood = 'calm' | 'smile' | 'angry' | 'sad' | 'wonder';

type P = {
  hipY: number; pelvis: number; torso: number; head: number;
  hipL: number; knL: number; hipR: number; knR: number; footL: number; footR: number;
  shL: number; elL: number; shR: number; elR: number;
  handL: 'relax' | 'open' | 'fist' | 'point' | 'flat'; handR: 'relax' | 'open' | 'fist' | 'point' | 'flat';
  wrL: number; wrR: number;
  // optional whole-body transform for lying poses (undefined for every old pose)
  rot?: number; ox?: number; fan?: boolean;
  // optional leg foreshortening [thighL, shankL, thighR, shankR] for poses where the legs turn out of the side plane (sitCross); undefined = 1, 1, 1, 1
  ls?: [number, number, number, number];
  // optional cloth length factor for floor poses: the waist drape and the back fall of the shawl are shortened so they rest on the floor instead of hanging through it (undefined = 1)
  cloth?: number;
  // lying poses: squeezes the trunk, hips and shoulders along the figure's own x (side view of a body lying down). undefined = 1
  depth?: number;
};

const BASE: P = {hipY: -268, pelvis: -3, torso: 4, head: -3, hipL: 3, knL: 0, hipR: -12, knR: 16, footL: 0, footR: 0,
  shL: 14, elL: -16, shR: -16, elR: -26, handL: 'relax', handR: 'relax', wrL: 0, wrR: 0};

export type {P as PoseData};
export const pose = (name: PoseName, t = 0): P => {
  const p = {...BASE};
  switch (name) {
    case 'bless': return {...p, shR: -28, elR: -112, handR: 'open', wrR: 8, shL: 10, elL: -20};
    case 'bow': return {...p, hipR: -22, knR: 10, shR: -84, elR: -4, handR: 'fist', shL: -72, elL: -118, handL: 'fist', head: 0, torso: 2};
    case 'fold': return {...p, shR: 20, elR: -146, handR: 'flat', wrR: 0, shL: -30, elL: -120, handL: 'flat', wrL: 0, head: 6};
    case 'point': return {...p, shR: -92, elR: -8, handR: 'point', head: -6};
    case 'hold': return {...p, shR: -22, elR: -74, handR: 'fist', wrR: 0};
    case 'proud': return {...p, hipR: -16, knR: 8, shR: 26, elR: -104, handR: 'fist', shL: 34, elL: -70, handL: 'fist', head: -8, torso: 2};
    case 'angry': return {...p, hipR: -18, knR: 18, torso: 10, head: 4, shR: -60, elR: -50, handR: 'fist', shL: 30, elL: -40, handL: 'fist'};
    case 'think': return {...p, shR: -30, elR: -140, handR: 'relax', wrR: 30, head: 8, shL: 18, elL: -60};
    case 'flute': return {...p, hipR: 18, knR: 6, footR: -6, shR: -70, elR: -108, handR: 'fist', shL: -58, elL: -120, handL: 'fist', head: 6, torso: 2};
    case 'veena': return {...p, shR: -40, elR: -70, handR: 'fist', shL: -30, elL: -96, handL: 'relax', head: 4};
    case 'cradle': return {...p, shR: -18, elR: -100, handR: 'flat', shL: -10, elL: -110, handL: 'flat', head: 10};
    // sitThrone: hip joint 22 above the seat cushion top (rig y -98 when the feet stand on the dais), both feet flat on the step.
    // near leg (hipR): thigh 10 deg above horizontal, shin 5 deg forward -> knee 95; far leg (hipL): thigh 6.6 deg up, foot tucked back under the knee, knee 116.6.
    case 'sitThrone': return {...p, hipY: -122, ox: -40, pelvis: 0, torso: 2, head: 0, hipL: -96.6, knL: 116.6, footL: -20, hipR: -100, knR: 95, footR: 5,
      shR: -28, elR: -100, handR: 'open', shL: 20, elL: -70, handL: 'relax'};
    // sitCross: hip joint 22 above the floor (sitting bones on it). Legs built in 3D and projected (view 5 deg), values from PhysicsSampleRamaMath.ts DESIGN (yaw 24, near knee up 22, far knee on the floor)
    case 'sitCross': return {...p, hipY: -22, ox: 0, pelvis: 0, torso: 2, head: 0, hipL: -90, knL: 166.1, footL: -76.1, hipR: -113.1, knR: 160.9, footR: -47.7, ls: [0.875, 0.16, 0.953, 0.371], cloth: 0.62,
      shR: 13.75, elR: -118, handR: 'relax', shL: -30.75, elL: -42.25, handL: 'relax'};
    case 'sit': return {...p, hipY: -150, pelvis: 0, torso: 2, hipL: -86, knL: 88, hipR: -92, knR: 96, footL: -2, footR: -4, shR: -28, elR: -100, handR: 'open', shL: 20, elL: -70, handL: 'relax'};
    // ---- Vibhishana film poses. Facing right, origin = ground between the feet / hips.
    // full prostration (dandavat): body flat on the ground, head to the right (towards the revered feet), arms stretched past the head
    case 'pranam': return {...p, rot: 90, ox: -80, hipY: -66, pelvis: 0, torso: 0, head: 0, hipL: 0, knL: 0, hipR: 0, knR: 0, footL: 0, footR: 0,
      shL: 176, elL: -8, shR: 180, elR: -6, handL: 'flat', handR: 'flat'};
    // both knees on the ground, torso upright, hands folded
    case 'kneel': return {...p, hipY: -143, pelvis: 0, torso: 3, hipL: 2, knL: 90, footL: 90, hipR: -3, knR: 90, footR: 90,
      shR: 20, elR: -146, handR: 'flat', shL: -30, elL: -120, handL: 'flat', head: 6};
    // one knee down (back leg), front shin vertical, right hand open in offering
    case 'kneel1': return {...p, hipY: -147, pelvis: 0, torso: 4, hipL: 4, knL: 90, footL: 90, hipR: -90, knR: 90, footR: 0,
      shR: -52, elR: -62, handR: 'open', shL: 26, elL: -34, handL: 'relax', head: 4};
    // lying on the back, head to the left, face to the sky; `fan` spreads extra heads (Ravana) in a fan around the head
    case 'lie': return {...p, rot: -90, ox: 40, hipY: -62, pelvis: 0, torso: 0, head: 0, hipL: 0, knL: 0, hipR: 0, knR: 0, footL: 0, footR: 0,
      shL: 8, elL: -6, shR: -10, elR: -8, handR: 'relax', handL: 'relax', fan: true};
    // right arm reaches forward, palm rests on the shoulder of a figure standing about 240 px in front, at the same height
    case 'touch': return {...p, hipR: -14, knR: 14, torso: 5, head: 3, shR: -92, elR: -10, handR: 'open', wrR: -25};
    // right hand over the mouth, head bowed (grief)
    case 'coverMouth': return {...p, torso: 6, head: 8, shR: -90, elR: -150, handR: 'flat', shL: 14, elL: -16};
    // cross-legged on the floor, hands folded (penance); sitFloorHold = right hand forward holding an item (ladle)
    case 'sitFloor': return {...p, hipY: -58, pelvis: 0, torso: 2, hipL: -72, knL: 142, footL: 108, hipR: -84, knR: 150, footR: 112,
      shR: 20, elR: -146, handR: 'flat', shL: -30, elL: -120, handL: 'flat', head: 6};
    case 'sitFloorHold': return {...p, hipY: -58, pelvis: 0, torso: 3, hipL: -72, knL: 142, footL: 108, hipR: -84, knR: 150, footR: 112,
      shR: -46, elR: -58, handR: 'fist', shL: 24, elL: -40, handL: 'relax', head: 6};
    case 'lungeMace': return {...p, hipY: -225.3, pelvis: -3, torso: 8, head: -6, hipL: 14, knL: 49, footL: 12, hipR: -45, knR: 54, footR: -6,
      shL: 18, elL: -40, shR: -88, elR: -92, wrL: 0, wrR: 0, handR: 'fist', handL: 'open', ox: 14};
    case 'walk': {
      const s = Math.sin(t / 6);
      return {...p, pelvis: 0, torso: 3, hipL: 22 * s, knL: Math.max(0, -s) * 28, hipR: -22 * s, knR: Math.max(0, s) * 28,
        footL: -22 * s * 0.4, footR: 22 * s * 0.4, shL: -18 * s, elL: -16, shR: 18 * s - 4, elR: -18, hipY: -268 + Math.abs(s) * 4};
    }
    default: return p;
  }
};

// ---------------------------------------------------------------- small helpers
export const Pin: React.FC<{x?: number; y?: number; r?: number}> = ({x = 0, y = 0, r = 6}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={GOLD} stroke={INK} strokeWidth={2} />
    <circle cx={x} cy={y} r={r * 0.55} fill={GOLD_D} />
    <circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.2} fill="#ffffff" opacity={0.8} />
  </g>
);
export const Dots: React.FC<{pts: [number, number][]; r?: number; c?: string}> = ({pts, r = 3, c = GOLD}) => (
  <g>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />)}</g>
);
const Band: React.FC<{y: number; w: number; c?: string}> = ({y, w, c = GOLD}) => (
  <g><rect x={-w / 2 - 1} y={y - 5} width={w + 2} height={10} rx={4} fill={c} stroke={INK} strokeWidth={2} /><circle cx={0} cy={y} r={2.4} fill={RED} /></g>
);

// tapered limb with a muscle bulge: from (0,0) down to (0,L)
const Limb: React.FC<{L: number; w0: number; wm: number; w1: number; fill: string; at?: number; stroke?: string}> = ({L, w0, wm, w1, fill, at = 0.35}) => (
  <path d={`M ${-w0 / 2} 0 C ${-wm / 2 - 2} ${L * at} ${-w1 / 2 - 1} ${L * 0.8} ${-w1 / 2} ${L} Q 0 ${L + w1 * 0.6} ${w1 / 2} ${L} C ${w1 / 2 + 1} ${L * 0.8} ${wm / 2 + 2} ${L * at} ${w0 / 2} 0 Q 0 ${-w0 * 0.6} ${-w0 / 2} 0 Z`}
    fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
);

// ---------------------------------------------------------------- hands (wrist at 0,0, fingers toward +y)
const Hand: React.FC<{k: P['handL']; fill: string; dark: string}> = ({k, fill, dark}) => {
  const bangle = <g><rect x={-13} y={-7} width={26} height={9} rx={4} fill={GOLD} stroke={INK} strokeWidth={2} /><rect x={-13} y={-14} width={26} height={6} rx={3} fill={RED} stroke={INK} strokeWidth={1.5} /></g>;
  if (k === 'open' || k === 'flat') {
    return (
      <g>
        <path d="M -12 0 Q -15 16 -12 26 L 12 26 Q 15 16 12 0 Z" fill={fill} stroke={INK} strokeWidth={3} />
        {[-9, -3, 3, 9].map((x, i) => <rect key={i} x={x - 3.4} y={22} width={6.8} height={k === 'flat' ? 20 : 18 + (i === 1 || i === 2 ? 4 : 0)} rx={3.4} fill={fill} stroke={INK} strokeWidth={2.4} />)}
        <path d="M 12 8 Q 24 10 24 20" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M 12 8 Q 24 10 24 20" fill="none" stroke={fill} strokeWidth={3.4} strokeLinecap="round" />
        <circle cx={0} cy={14} r={4.5} fill={RED} opacity={0.75} />
        {bangle}
      </g>
    );
  }
  if (k === 'fist') {
    return (
      <g>
        <path d="M -13 0 Q -17 14 -13 28 Q 0 34 13 28 Q 17 14 13 0 Z" fill={fill} stroke={INK} strokeWidth={3} />
        {[8, 15, 22].map((y) => <path key={y} d={`M 4 ${y} Q 12 ${y + 1} 13 ${y + 4}`} fill="none" stroke={dark} strokeWidth={2.4} />)}
        {bangle}
      </g>
    );
  }
  if (k === 'point') {
    return (
      <g>
        <path d="M -13 0 Q -17 14 -13 26 Q 0 32 13 26 Q 17 14 13 0 Z" fill={fill} stroke={INK} strokeWidth={3} />
        <rect x={4} y={20} width={7.5} height={26} rx={3.7} fill={fill} stroke={INK} strokeWidth={2.4} />
        {bangle}
      </g>
    );
  }
  // relaxed: soft curled fingers
  return (
    <g>
      <path d="M -12 0 Q -16 16 -10 28 Q 0 36 10 30 Q 16 20 12 0 Z" fill={fill} stroke={INK} strokeWidth={3} />
      <path d="M 10 14 Q 22 18 18 30 Q 12 34 8 28" fill={fill} stroke={INK} strokeWidth={2.6} />
      <path d="M -6 28 Q 0 32 6 28" fill="none" stroke={dark} strokeWidth={2} />
      {bangle}
    </g>
  );
};

// ---------------------------------------------------------------- items, drawn in the hand frame (grip at about y=14)
export const ItemArt: React.FC<{it: Item; t: number}> = ({it, t}) => {
  switch (it) {
    case 'bow': return (
      <g transform="translate(0 14)">
        <path d="M -6 -190 Q 54 0 -6 190" fill="none" stroke="#7a4a1c" strokeWidth={10} strokeLinecap="round" />
        <path d="M -6 -190 Q 54 0 -6 190" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" />
        <path d="M -6 -190 q -12 -10 -4 -22 M -6 190 q -12 10 -4 22" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        <line x1={-6} y1={-190} x2={-6} y2={190} stroke="#f5e6c8" strokeWidth={2} />
      </g>
    );
    case 'gada': return (
      <g transform="translate(0 14) rotate(180)">
        <rect x={-6} y={-30} width={12} height={170} rx={5} fill="#a8742a" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={172} r={44} fill={GOLD} stroke={INK} strokeWidth={4} />
        <path d="M -44 172 Q 0 150 44 172 M -40 190 Q 0 210 40 190" fill="none" stroke={GOLD_D} strokeWidth={4} />
        <Dots pts={[[-22, 160], [0, 154], [22, 160], [-14, 182], [14, 182]]} r={4} c={RED} />
        <path d="M -8 214 L 0 236 L 8 214 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
      </g>
    );
    case 'trishul': return (
      <g transform="translate(0 14) rotate(180)">
        <rect x={-4} y={-120} width={8} height={330} rx={4} fill="#8a6a3a" stroke={INK} strokeWidth={2.5} />
        <path d="M 0 206 L 0 270 M -34 214 Q -40 250 -26 266 M 34 214 Q 40 250 26 266" fill="none" stroke="#d9d3c3" strokeWidth={10} strokeLinecap="round" />
        <path d="M -38 206 Q 0 230 38 206" fill="none" stroke="#d9d3c3" strokeWidth={10} strokeLinecap="round" />
        <path d="M -6 270 L 0 292 L 6 270 Z M -32 266 L -24 286 L -18 264 Z M 32 266 L 24 286 L 18 264 Z" fill="#d9d3c3" stroke={INK} strokeWidth={2} />
        <g transform="translate(0 170)">
          <path d="M -16 -14 L 16 -14 L 0 0 Z M -16 14 L 16 14 L 0 0 Z" fill="#b5652a" stroke={INK} strokeWidth={2.5} />
        </g>
      </g>
    );
    case 'damaru': return (
      <g transform="translate(0 30)"><path d="M -18 -22 L 18 -22 L 0 0 Z M -18 22 L 18 22 L 0 0 Z" fill="#b5652a" stroke={INK} strokeWidth={3} /><rect x={-19} y={-26} width={38} height={6} fill={GOLD} /><rect x={-19} y={20} width={38} height={6} fill={GOLD} /></g>
    );
    case 'chakra': return (
      <g transform={`translate(0 -34) rotate(${t * 4})`}>
        <circle r={34} fill={GOLD} stroke={INK} strokeWidth={3} />
        {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M -5 -34 L 0 -46 L 5 -34 Z" fill={GOLD} stroke={INK} strokeWidth={2} />)}
        <circle r={20} fill="none" stroke={GOLD_D} strokeWidth={3} strokeDasharray="3 5" />
        <circle r={8} fill={RED} stroke={INK} strokeWidth={2} />
      </g>
    );
    case 'conch': return (
      <g transform="translate(4 -6) rotate(-20)">
        <path d="M -16 0 Q -24 -34 0 -48 Q 26 -40 22 -10 Q 18 10 0 14 Q -12 12 -16 0 Z" fill="#fbf4e6" stroke={INK} strokeWidth={3} />
        <path d="M -8 -36 Q 6 -30 12 -14 M -12 -18 Q 2 -12 6 2" fill="none" stroke="#d9c7a3" strokeWidth={3} />
        <path d="M 0 14 Q 2 26 -8 30" fill="none" stroke={INK} strokeWidth={3} />
      </g>
    );
    case 'lotus': return (
      <g transform="translate(0 -6)">
        <line x1={0} y1={30} x2={0} y2={-10} stroke="#3f7f4f" strokeWidth={5} />
        <g transform="translate(0 -26)">
          {[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 0 Q -12 -22 0 -42 Q 12 -22 0 0 Z" fill="#f08aa6" stroke={INK} strokeWidth={2.5} />)}
          <circle cy={-4} r={7} fill={GOLD} stroke={INK} strokeWidth={2} />
        </g>
      </g>
    );
    case 'flute': return (
      <g transform="translate(0 14) rotate(-12)">
        <rect x={-150} y={-6} width={210} height={12} rx={6} fill="#b5652a" stroke={INK} strokeWidth={3} />
        {[-110, -86, -62, -38].map((x) => <circle key={x} cx={x} cy={0} r={2.6} fill={INK} />)}
        <path d="M 40 -6 L 40 6 M 50 -6 L 50 6" stroke={GOLD} strokeWidth={4} />
        <path d="M 60 0 q 16 6 10 26" fill="none" stroke={RED} strokeWidth={3} />
      </g>
    );
    case 'veena': return (
      <g transform="translate(0 14) rotate(-28)">
        <rect x={-200} y={-7} width={300} height={14} rx={7} fill="#8a4a1c" stroke={INK} strokeWidth={3} />
        <circle cx={-190} cy={16} r={34} fill="#c7802e" stroke={INK} strokeWidth={3} />
        <circle cx={70} cy={22} r={40} fill="#c7802e" stroke={INK} strokeWidth={3} />
        <circle cx={70} cy={22} r={22} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="3 5" />
        {[-150, -110, -70, -30, 10, 50].map((x) => <line key={x} x1={x} y1={-9} x2={x} y2={9} stroke={GOLD} strokeWidth={3} />)}
        <path d="M 100 0 q 20 -6 24 -26" fill="none" stroke="#8a4a1c" strokeWidth={8} strokeLinecap="round" />
      </g>
    );
    case 'spear': return (
      <g transform="translate(0 14) rotate(180)">
        <rect x={-4} y={-110} width={8} height={360} rx={4} fill="#8a6a3a" stroke={INK} strokeWidth={2.5} />
        <path d="M -12 250 Q 0 270 0 300 Q 0 270 12 250 Z" fill="#d9d3c3" stroke={INK} strokeWidth={3} />
        <path d="M -10 240 L 10 240" stroke={RED} strokeWidth={8} />
      </g>
    );
    case 'sword': return (
      <g transform="translate(0 14) rotate(180)">
        <rect x={-22} y={-4} width={44} height={10} rx={4} fill={GOLD} stroke={INK} strokeWidth={2.5} />
        <path d="M -9 6 L -9 150 Q 0 190 20 200 Q 10 160 9 6 Z" fill="#e0dccd" stroke={INK} strokeWidth={3} />
        <rect x={-6} y={-34} width={12} height={30} rx={4} fill="#5a2a1a" stroke={INK} strokeWidth={2} />
      </g>
    );
    case 'staff': return (
      <g transform="translate(0 14)"><rect x={-5} y={-240} width={10} height={420} rx={5} fill="#7a5226" stroke={INK} strokeWidth={2.5} /><path d="M -5 -240 q 5 -24 22 -20" fill="none" stroke="#7a5226" strokeWidth={9} strokeLinecap="round" /><Band y={-160} w={12} /></g>
    );
    case 'kamandalu': return (
      <g transform="translate(0 40)"><path d="M -26 0 Q -34 40 0 46 Q 34 40 26 0 Q 14 -8 0 -8 Q -14 -8 -26 0 Z" fill="#7a4a1c" stroke={INK} strokeWidth={3} /><path d="M 26 4 Q 46 0 50 -14" fill="none" stroke={INK} strokeWidth={6} /><path d="M -20 -6 Q 0 -40 20 -6" fill="none" stroke={INK} strokeWidth={3} /><rect x={-26} y={6} width={52} height={7} fill={GOLD} /></g>
    );
    case 'vajra': return (
      <g transform="translate(0 14) rotate(90)">
        <rect x={-30} y={-7} width={60} height={14} rx={6} fill={GOLD} stroke={INK} strokeWidth={2.5} />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M 30 -16 Q 60 -20 70 0 Q 60 20 30 16 Z" fill={GOLD} stroke={INK} strokeWidth={3} /><path d="M 30 0 L 80 0" stroke={GOLD_D} strokeWidth={4} /></g>)}
      </g>
    );
    case 'mala': return <g transform="translate(0 30)">{Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 18} cy={Math.sin(a) * 26 + 18} r={4} fill="#7a3a1c" stroke={INK} strokeWidth={1} />; })}</g>;
    case 'branch': return (
      <g transform="translate(0 14) rotate(170)">
        <path d="M -6 -60 L -4 200 L 6 200 L 8 -60 Z" fill="#6a4420" stroke={INK} strokeWidth={3} />
        {[[0, 160, -40], [0, 120, 40], [0, 200, 0]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={0} cy={30} rx={34} ry={40} fill="#3f7f4f" stroke={INK} strokeWidth={3} /><Dots pts={[[-10, 20], [8, 34], [-4, 46]]} r={4} c="#c8372b" /></g>)}
      </g>
    );
    case 'stone': return <g transform="translate(0 -20)"><path d="M -40 10 Q -46 -30 -10 -40 Q 30 -46 44 -14 Q 50 20 10 26 Q -30 30 -40 10 Z" fill="#8f8a80" stroke={INK} strokeWidth={3} /><text x={0} y={2} textAnchor="middle" fontSize={22} fill={RED} fontFamily="Shobhika, serif">राम</text></g>;
    case 'paduka': return <g transform="translate(0 -10) rotate(-20)">{[-14, 14].map((x) => <g key={x}><path d={`M ${x - 10} -30 Q ${x - 14} 0 ${x - 8} 30 L ${x + 8} 30 Q ${x + 14} 0 ${x + 10} -30 Q ${x} -38 ${x - 10} -30 Z`} fill="#c7802e" stroke={INK} strokeWidth={2.5} /><circle cx={x} cy={-16} r={4} fill={GOLD} stroke={INK} strokeWidth={1.5} /></g>)}</g>;
    case 'shield': return <g transform="translate(-6 10)"><circle r={50} fill="#7a3a1c" stroke={INK} strokeWidth={4} /><circle r={36} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="4 6" /><circle r={10} fill={GOLD} stroke={INK} strokeWidth={2} /></g>;
    case 'book': return <g transform="translate(0 -6)"><rect x={-40} y={-12} width={80} height={24} rx={3} fill="#e8d3a0" stroke={INK} strokeWidth={3} />{[-28, -14, 0, 14, 28].map((x) => <line key={x} x1={x} y1={-10} x2={x} y2={10} stroke="#b9832a" strokeWidth={1.5} />)}<rect x={-44} y={-6} width={88} height={12} rx={3} fill="none" stroke={RED} strokeWidth={3} /></g>;
    case 'karchhi': return (
      <g transform="translate(0 14) rotate(-32)">
        <rect x={-4.5} y={-150} width={9} height={180} rx={4} fill="#8a5a28" stroke={INK} strokeWidth={2.5} />
        <Band y={-60} w={11} />
        <path d="M -24 -150 Q -26 -108 0 -102 Q 26 -108 24 -150 Z" fill="#d6a23a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <ellipse cx={0} cy={-150} rx={24} ry={7} fill="#7a4a10" stroke={INK} strokeWidth={2.5} />
        <path d="M 0 -150 q 6 10 0 18" fill="none" stroke="#ffe08a" strokeWidth={3} strokeLinecap="round" />
        <Dots pts={[[-12, -122], [0, -114], [12, -122]]} r={2.4} c={RED} />
      </g>
    );
    case 'jaal': return (
      <g transform="translate(0 20)">
        <defs><clipPath id="jaal-clip"><path d="M -8 0 Q -64 30 -52 110 Q -38 170 4 176 Q 52 170 60 104 Q 62 34 8 0 Z" /></clipPath></defs>
        <path d="M -8 0 Q -64 30 -52 110 Q -38 170 4 176 Q 52 170 60 104 Q 62 34 8 0 Z" fill="#cbb98a" opacity={0.35} />
        <g clipPath="url(#jaal-clip)" stroke="#8a6a3a" strokeWidth={2.4} opacity={0.95}>
          {Array.from({length: 12}, (_, i) => <line key={'a' + i} x1={-70 + i * 14} y1={0} x2={-70 + i * 14 + 120} y2={180} />)}
          {Array.from({length: 12}, (_, i) => <line key={'b' + i} x1={70 - i * 14} y1={0} x2={70 - i * 14 - 120} y2={180} />)}
        </g>
        <path d="M -8 0 Q -64 30 -52 110 Q -38 170 4 176 Q 52 170 60 104 Q 62 34 8 0 Z" fill="none" stroke={INK} strokeWidth={3.5} />
        <circle cy={-2} r={9} fill="none" stroke="#6a4a22" strokeWidth={5} />
        {[[-40, 150], [-10, 166], [30, 160], [52, 128]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#7a5a30" stroke={INK} strokeWidth={1.5} />)}
      </g>
    );
    case 'baby': return null;
    default: return null;
  }
};

// ---------------------------------------------------------------- faces (profile facing right, head centre at 0,0)
const Eye: React.FC<{c: Char; mood: Mood; blink: number; tear?: number}> = ({c, mood, blink, tear = 0}) => {
  const fem = c.face === 'female';
  const kid = c.face === 'child';
  const animal = c.face === 'monkey' || c.face === 'bear' || c.face === 'lion';
  const open = Math.max(0.05, (mood === 'sad' ? 0.62 : mood === 'angry' ? 0.8 : mood === 'smile' ? 0.75 : 1) * blink);
  const big = kid ? 1.2 : fem ? 1.08 : 1;
  const h = 11 * big * open;
  const brow = mood === 'angry' ? 'M -14 -26 Q 6 -24 28 -14' : mood === 'sad' ? 'M -14 -16 Q 6 -30 28 -24' : mood === 'wonder' ? 'M -14 -24 Q 6 -40 28 -26' : 'M -14 -20 Q 6 -33 28 -21';
  return (
    <g transform={`translate(${animal ? 14 : 20} -6)`}>
      {animal && <ellipse cx={4} cy={-2} rx={22} ry={18} fill={c.muzzle ?? '#f0d2a6'} stroke="none" />}
      <path d={`M -16 0 Q 0 ${-h * 1.6} 22 -2 Q 6 ${h * 1.1} -16 0 Z`} fill="#fff8ea" stroke={INK} strokeWidth={3} />
      {open > 0.2 && <circle cx={5} cy={-1} r={7.6 * big * Math.min(1, open * 1.3)} fill={c.face === 'lion' ? '#7a4a10' : '#1a0f0a'} />}
      {open > 0.2 && <circle cx={7.6} cy={-4} r={2.6} fill="#fff" />}
      {!animal && <path d="M 21 -2 L 32 -9" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
      {fem && <path d="M 14 -7 l 4 -7 M 19 -5 l 6 -6" stroke={INK} strokeWidth={2} strokeLinecap="round" />}
      <path d={brow} fill="none" stroke={c.face === 'old' || c.hc === '#efe9dc' ? '#d9d2c4' : INK} strokeWidth={c.face === 'demon' ? 6 : 4} strokeLinecap="round" />
      {c.face === 'old' && <path d="M -10 12 Q 4 18 18 10 M 24 2 q 6 4 4 10" fill="none" stroke={c.skinD} strokeWidth={2.4} />}
      {tear > 0 && <path d={`M 4 ${8 + tear * 34} q -6 10 0 15 q 6 -5 0 -15 Z`} fill="#bfe8ff" stroke="#6aa9cf" strokeWidth={1.5} opacity={Math.min(1, tear * 3)} />}
    </g>
  );
};

const Mouth: React.FC<{mood: Mood; talk: number; fem?: boolean}> = ({mood, talk, fem}) => {
  const lip = fem ? '#b8323a' : '#7a2a20';
  if (talk > 0.15) return <path d={`M 40 28 Q 48 ${30 + talk * 6} 42 ${34 + talk * 7} Q 36 32 40 28 Z`} fill="#5a1a14" stroke={INK} strokeWidth={2} />;
  const d = mood === 'smile' ? 'M 33 30 Q 41 37 48 28' : mood === 'sad' ? 'M 34 34 Q 41 28 47 32' : mood === 'angry' ? 'M 33 33 L 48 30' : 'M 34 31 Q 41 34 47 30';
  return <path d={d} fill="none" stroke={lip} strokeWidth={fem ? 4 : 3} strokeLinecap="round" />;
};

const HumanHead: React.FC<{c: Char; mood: Mood; blink: number; talk: number; tear?: number}> = ({c, mood, blink, talk, tear}) => {
  const fem = c.face === 'female';
  const kid = c.face === 'child';
  const demon = c.face === 'demon';
  // profile outline: forehead, nose, lips, chin, jaw
  const nose = fem || kid ? 'L 47 -8 Q 58 8 54 14 Q 50 18 48 19' : c.nose === 'hook' ? 'L 47 -6 Q 62 4 63 15 Q 62 23 52 22' : c.nose === 'broad' ? 'L 47 -6 L 59 10 Q 67 19 56 23 L 50 21' : 'L 47 -6 L 61 13 Q 63 18 55 20 L 51 21';
  const chin = c.jaw === 'square' ? 'Q 56 36 54 46 L 40 60 L 10 60' : c.jaw === 'narrow' ? 'Q 48 36 42 46 Q 30 57 10 57' : kid ? 'Q 50 36 44 44 Q 30 56 6 54' : fem ? 'Q 50 34 46 42 Q 34 54 10 54' : 'Q 52 36 48 44 Q 36 58 10 58';
  const d = `M -44 -18 Q -46 -60 0 -62 Q 40 -60 46 -22 ${nose} Q 54 24 50 28 ${chin} Q -30 56 -42 22 Z`;
  return (
    <g>
      <path d={d} fill={c.skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={16} cy={20} r={kid ? 13 : 11} fill="#ff8a7a" opacity={fem || kid ? 0.42 : 0.28} />
      <Mouth mood={mood} talk={talk} fem={fem} />
      {/* ear + kundal */}
      <path d="M -8 -8 Q -21 2 -8 16" fill={c.skinD} stroke={INK} strokeWidth={3} />
      <circle cx={-10} cy={30} r={fem ? 8 : 9} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      <circle cx={-10} cy={30} r={3} fill={c.gem ?? RED} />
      {fem && <><circle cx={52} cy={16} r={6} fill="none" stroke={GOLD} strokeWidth={2.4} /><circle cx={34} cy={-36} r={4.2} fill={RED} /></>}
      {demon && <path d="M 44 36 L 46 46 L 49 36 Z" fill="#fff" stroke={INK} strokeWidth={1.5} />}
      {(c.moustache || demon) && <path d={demon ? 'M 30 25 Q 46 20 56 26 Q 66 30 64 18 Q 70 34 52 32 Q 40 34 30 29 Z' : 'M 31 26 Q 44 23 54 27 Q 42 33 31 29 Z'} fill={c.hc} stroke={INK} strokeWidth={2} />}
      {c.beard && c.beard !== 'none' && (
        c.beard === 'short'
          ? <path d="M -30 30 Q -20 56 10 62 Q 40 62 50 40 Q 40 52 14 50 Q -12 48 -30 30 Z" fill={c.hc} stroke={INK} strokeWidth={2.5} />
          : <path d={`M -32 24 Q -30 80 ${c.beard === 'forked' ? '-4 120 L 10 96 L 24 122' : '6 130 Q 30 110'} 40 70 Q 52 48 48 34 Q 40 50 16 50 Q -10 48 -32 24 Z`} fill={c.hc} stroke={INK} strokeWidth={2.5} />
      )}
      {c.beard && c.beard !== 'none' && c.beard !== 'short' && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-14 + i * 12} ${60 + i * 4} q 4 24 ${-2 + i} 48`} fill="none" stroke="#c9c1b0" strokeWidth={2} opacity={0.7} />)}
      {/* tilak */}
      {c.tilak === 'u' && <path d="M 30 -46 L 34 -24 L 42 -24 L 44 -46" fill="none" stroke="#f4efe2" strokeWidth={3} />}
      {c.tilak === 'u' && <path d="M 37 -42 L 38 -22" stroke={RED} strokeWidth={3} />}
      {c.tilak === 'line' && <path d="M 36 -42 L 39 -20" stroke={RED} strokeWidth={4} strokeLinecap="round" />}
      {c.tilak === 'dot' && <circle cx={37} cy={-30} r={4} fill={RED} />}
      {c.tilak === 'tripundra' && <><path d="M 18 -44 L 44 -42 M 17 -38 L 45 -35 M 18 -32 L 44 -29" stroke="#f4efe2" strokeWidth={3} /><ellipse cx={38} cy={-39} rx={3} ry={6} fill={RED} /></>}
      <Eye c={c} mood={mood} blink={blink} tear={tear} />
    </g>
  );
};

const AnimalHead: React.FC<{c: Char; mood: Mood; blink: number; talk: number}> = ({c, mood, blink, talk}) => {
  const mz = c.muzzle ?? '#f0d2a6';
  if (c.face === 'lion') {
    return (
      <g>
        {Array.from({length: 13}, (_, i) => { const a = -150 + i * 22; return <path key={i} transform={`rotate(${a})`} d="M 0 -50 Q -22 -88 0 -112 Q 22 -88 0 -50 Z" fill={i % 2 ? '#e8732a' : '#f29a2e'} stroke={INK} strokeWidth={3} />; })}
        <path d="M -40 -30 Q -36 -64 6 -62 Q 46 -56 50 -20 L 70 -4 Q 80 14 66 28 Q 54 50 20 56 Q -24 58 -40 20 Z" fill={c.skin} stroke={INK} strokeWidth={SW} />
        <path d="M 46 -6 Q 74 0 72 22 Q 60 40 36 34 Q 30 14 46 -6 Z" fill={mz} stroke={INK} strokeWidth={3} />
        <path d="M 64 0 Q 76 4 74 12 Q 66 14 62 8 Z" fill="#3a1d0e" />
        <path d={`M 44 34 Q 56 ${40 + talk * 10} 66 34`} fill="#7a1a14" stroke={INK} strokeWidth={2.5} />
        <path d="M 52 34 L 54 42 L 57 34 Z M 62 33 L 63 40 L 66 33 Z" fill="#fff" />
        <Eye c={c} mood={mood} blink={blink} />
      </g>
    );
  }
  if (c.face === 'bear') {
    return (
      <g>
        <circle cx={-26} cy={-50} r={16} fill={c.skin} stroke={INK} strokeWidth={3} />
        <circle cx={-26} cy={-50} r={7} fill={c.skinD} />
        <path d="M -44 -18 Q -44 -62 0 -62 Q 38 -60 44 -26 L 70 -8 Q 82 4 74 18 Q 60 34 34 32 Q 30 52 6 58 Q -36 56 -44 18 Z" fill={c.skin} stroke={INK} strokeWidth={SW} />
        <path d="M 40 -18 Q 78 -6 74 14 Q 60 30 34 28 Z" fill={mz} stroke={INK} strokeWidth={3} />
        <ellipse cx={72} cy={-4} rx={8} ry={6} fill={INK} />
        <path d={`M 44 26 Q 54 ${30 + talk * 8} 64 24`} fill="none" stroke={INK} strokeWidth={3} />
        <path d="M -20 40 Q 6 90 30 40 Q 14 58 -20 40 Z" fill="#efe9dc" stroke={INK} strokeWidth={2} />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${-40 + i * 12} ${-56 + Math.abs(i - 2) * 3} l 4 -10 l 4 10`} fill={c.skin} stroke={INK} strokeWidth={2} />)}
        <Eye c={c} mood={mood} blink={blink} />
      </g>
    );
  }
  // monkey (vanara): rounded skull, mane fringe, pale face mask, short muzzle
  const ml = c.mane === 'tall' ? 98 : c.mane === 'low' ? 64 : 78;
  const sn = c.snout === 'long' ? 12 : c.snout === 'short' ? -8 : 0;
  return (
    <g>
      {Array.from({length: 11}, (_, i) => { const a = -160 + i * 20; return <path key={i} transform={`rotate(${a})`} d={`M -9 -52 L 0 -${ml} L 9 -52 Z`} fill={c.hc} stroke={INK} strokeWidth={2.5} />; })}
      <path d="M -44 -14 Q -46 -60 0 -62 Q 42 -60 46 -20 Q 50 0 44 10 Q 40 40 20 54 Q -24 60 -42 22 Z" fill={c.skin} stroke={INK} strokeWidth={SW} />
      <path d={`M 2 -36 Q 40 -40 48 -12 L ${64 + sn} 6 Q ${72 + sn} 20 ${62 + sn} 32 Q 52 46 30 44 Q 8 40 4 18 Q -4 -10 2 -36 Z`} fill={mz} stroke={INK} strokeWidth={3} />
      <ellipse cx={64 + sn} cy={10} rx={4} ry={3} fill={INK} />
      {c.browRidge && <path d="M 8 -24 Q 28 -34 52 -20 L 50 -12 Q 28 -22 8 -14 Z" fill={c.skinD} stroke={INK} strokeWidth={2.5} />}
      <path d={`M 40 32 Q ${52 + sn / 2} ${36 + talk * 9} ${62 + sn} 30`} fill={talk > 0.15 ? '#7a1a14' : 'none'} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M -10 -10 Q -24 0 -10 14" fill={mz} stroke={INK} strokeWidth={3} />
      <circle cx={-12} cy={28} r={8} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      {c.tilak !== 'none' && <path d="M 24 -40 L 26 -22" stroke={RED} strokeWidth={4} strokeLinecap="round" />}
      <Eye c={c} mood={mood} blink={blink} />
    </g>
  );
};

const HairBack: React.FC<{c: Char; t: number}> = ({c, t}) => {
  const sw = Math.sin(t / 30) * 3;
  switch (c.hair) {
    case 'long': return <path d={`M -36 -40 Q -78 10 ${-60 + sw} 96 Q -40 80 -26 40 Q -20 10 -10 -20 Z`} fill={c.hc} stroke={INK} strokeWidth={3} />;
    case 'open': return <path d={`M -30 -50 Q -96 20 ${-74 + sw} 190 Q -50 170 -40 120 Q -30 60 -10 -20 Z`} fill={c.hc} stroke={INK} strokeWidth={3} />;
    case 'braid': return (
      <g>
        <path d="M -38 -40 Q -60 0 -50 40 Q -36 30 -26 0 Z" fill={c.hc} stroke={INK} strokeWidth={3} />
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-52 + Math.sin(i + t / 30) * 3} cy={44 + i * 22} rx={12 - i * 0.8} ry={13} fill={c.hc} stroke={INK} strokeWidth={2.5} />)}
        <path d={`M -52 196 l -8 22 l 16 0 Z`} fill={RED} stroke={INK} strokeWidth={2} />
        <Dots pts={[[-50, 30], [-40, 10], [-30, -10]]} r={4} c="#fff" />
      </g>
    );
    case 'jata': return (
      <g>
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${-30 + i * 4} -30 Q ${-70 - i * 6} ${40 + i * 8} ${-56 - i * 4 + sw} ${110 + i * 10}`} fill="none" stroke={c.hc} strokeWidth={12} strokeLinecap="round" />)}
        {Array.from({length: 6}, (_, i) => <path key={'o' + i} d={`M ${-30 + i * 4} -30 Q ${-70 - i * 6} ${40 + i * 8} ${-56 - i * 4 + sw} ${110 + i * 10}`} fill="none" stroke={INK} strokeWidth={1.5} strokeDasharray="6 10" />)}
      </g>
    );
    default: return null;
  }
};

const HairTop: React.FC<{c: Char}> = ({c}) => {
  if (c.face === 'monkey' || c.face === 'lion' || c.face === 'bear') return null;
  if (c.hair === 'bun') return <g><path d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -50 -20 -40 Q -36 -30 -46 -16 Z" fill={c.hc} stroke={INK} strokeWidth={3} /><ellipse cx={-6} cy={-80} rx={26} ry={22} fill={c.hc} stroke={INK} strokeWidth={3} /><path d="M -24 -82 Q -6 -96 14 -80" fill="none" stroke={GOLD} strokeWidth={3} /><Dots pts={[[-18, -66], [6, -64]]} r={4} c="#fff" /></g>;
  if (c.hair === 'choti') return (
    <g>
      <path d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -50 -46 -16 Z" fill={c.skinD} opacity={0.28} />
      <path d="M -22 -64 Q -42 -96 -22 -116 Q -8 -96 -8 -66 Z" fill={c.hc} stroke={INK} strokeWidth={2.5} />
      <path d="M -26 -70 L -6 -72" stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <path d="M -24 -94 q -10 6 -4 16" fill="none" stroke={c.hc} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  if (c.hair === 'shikha') return <g><path d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -46 -46 -16 Z" fill={c.hc} stroke={INK} strokeWidth={3} /><path d="M -14 -64 Q -30 -96 -8 -110 Q -2 -90 -4 -66 Z" fill={c.hc} stroke={INK} strokeWidth={2.5} /><circle cx={-8} cy={-110} r={7} fill="#f6f0e0" stroke={INK} strokeWidth={2} /></g>;
  if (c.hair === 'jata') return (
    <g>
      <path d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -46 -46 -16 Z" fill={c.hc} stroke={INK} strokeWidth={3} />
      <path d="M -32 -54 Q -40 -110 -12 -150 Q 2 -176 16 -152 Q 40 -112 30 -56 Z" fill={c.hc} stroke={INK} strokeWidth={3} />
      {[-70, -88, -106, -124, -140].map((y, i) => <path key={i} d={`M ${-32 + i * 3} ${y + 8} Q 0 ${y - 8} ${30 - i * 3} ${y + 4}`} fill="none" stroke={c.hc === '#efe9dc' ? '#bdb4a2' : '#5a4636'} strokeWidth={3} />)}
      <path d="M -34 -62 Q 0 -78 32 -62" fill="none" stroke="#7a3a1c" strokeWidth={6} strokeDasharray="5 4" />
      {c.crescent && <path d="M 18 -150 Q 44 -140 40 -112 Q 34 -132 14 -136 Z" fill="#f4f1e6" stroke={INK} strokeWidth={2.5} />}
      {c.crescent && <path d="M -24 -120 Q -40 -150 -20 -170" fill="none" stroke="#9fd3f0" strokeWidth={5} strokeLinecap="round" />}
      
    </g>
  );
  if (c.crown === 'none' || c.crown === 'band' || c.crown === 'queen') return <path d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -46 -20 -38 Q -36 -30 -46 -16 Z" fill={c.hc} stroke={INK} strokeWidth={3} />;
  return null;
};

const CrownArt: React.FC<{c: Char; t: number}> = ({c, t}) => {
  const gem = c.gem ?? RED;
  switch (c.crown) {
    case 'cone': return (
      <g>
        <path d="M -42 -44 Q 0 -70 44 -40 L 32 -60 Q 6 -124 -8 -156 Q -20 -112 -36 -62 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -32 -66 Q 2 -82 36 -62" fill="none" stroke={RED} strokeWidth={5} />
        <Dots pts={[[-22, -90], [-10, -104], [2, -116], [-8, -132]]} r={3.2} c={RED} />
        <path d="M -46 -42 Q 0 -68 48 -38" fill="none" stroke={INK} strokeWidth={3} />
      </g>
    );
    case 'band': return <g><path d="M -46 -30 Q 0 -54 46 -30" fill="none" stroke={GOLD} strokeWidth={10} /><path d="M -46 -30 Q 0 -54 46 -30" fill="none" stroke={INK} strokeWidth={2} /><circle cx={30} cy={-40} r={6} fill={gem} stroke={INK} strokeWidth={2} /></g>;
    case 'queen': return (
      <g>
        <path d="M -40 -38 Q 0 -60 42 -36 L 34 -70 L 22 -60 L 12 -84 L 0 -64 L -12 -84 L -22 -60 L -34 -70 Z" fill={GOLD} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <Dots pts={[[12, -84], [-12, -84], [34, -70], [-34, -70]]} r={4} c={gem} />
        <path d="M 30 -46 Q 36 -40 38 -30" fill="none" stroke={GOLD} strokeWidth={3} /><circle cx={38} cy={-27} r={5} fill={gem} stroke={INK} strokeWidth={1.5} />
      </g>
    );
    case 'vanara': return (
      <g>
        <path d="M -40 -44 Q 0 -66 44 -40 L 34 -90 L 20 -80 L 6 -120 L -8 -80 L -24 -96 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <circle cx={6} cy={-66} r={8} fill={gem} stroke={INK} strokeWidth={2} />
        <path d="M -38 -50 Q 0 -70 40 -48" fill="none" stroke={RED} strokeWidth={5} />
      </g>
    );
    case 'krishna': return (
      <g>
        <path d="M -42 -40 L -36 -78 L -18 -94 L 0 -122 L 18 -94 L 36 -78 L 44 -40 Q 0 -60 -42 -40 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <circle cx={0} cy={-68} r={8} fill={gem} stroke={INK} strokeWidth={2} />
        <g transform={`translate(-18 -100) rotate(${-30 + Math.sin(t / 20) * 3})`}>
          <path d="M 0 0 Q -12 -60 0 -110 Q 14 -60 0 0 Z" fill="#2f8a5a" stroke={INK} strokeWidth={2.5} />
          <ellipse cx={0} cy={-90} rx={11} ry={14} fill="#1f5fa8" stroke={INK} strokeWidth={2} />
          <ellipse cx={0} cy={-90} rx={5} ry={7} fill={GOLD} />
          <circle cx={0} cy={-90} r={2.6} fill="#123" />
        </g>
      </g>
    );
    case 'none': case undefined: return null;
    default: {
      const tall = c.crown === 'ravana' ? 1.12 : c.crown === 'indra' ? 1.2 : c.crown === 'king' ? 0.92 : 1;
      const wide = c.crown === 'king' ? 1.14 : 1;
      return (
        <g transform={`scale(${wide} ${tall})`}>
          <path d="M -46 -40 L -40 -80 L -26 -96 L -20 -132 L -8 -150 L 0 -186 L 10 -150 L 22 -132 L 28 -96 L 42 -80 L 48 -40 Q 0 -60 -46 -40 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {[-80, -110, -140].map((y, i) => <path key={i} d={`M ${-36 + i * 10} ${y} Q 4 ${y - 10} ${38 - i * 10} ${y}`} fill="none" stroke={GOLD_D} strokeWidth={4} />)}
          <circle cx={2} cy={-66} r={9} fill={gem} stroke={INK} strokeWidth={2.5} />
          <Dots pts={[[-30, -56], [-16, -60], [18, -60], [32, -56]]} r={3} c={RED} />
          <path d="M 0 -186 Q 14 -200 4 -212" fill="none" stroke={GOLD} strokeWidth={4} />
          {c.crown === 'rama' && <path d="M 30 -120 q 26 -16 30 6 q -14 -2 -26 8 Z" fill={RED} stroke={INK} strokeWidth={2.5} />}
          {c.crown === 'indra' && <g transform="translate(0 -110)"><circle r={16} fill="#fff3c4" stroke={INK} strokeWidth={2} /><circle r={7} fill={gem} /></g>}
          {c.crown === 'king' && <path d="M -46 -40 L -60 -60 L -44 -66 Z M 48 -40 L 62 -60 L 46 -66 Z" fill={GOLD} stroke={INK} strokeWidth={2.5} />}
        </g>
      );
    }
  }
};

export const Head: React.FC<{c: Char; mood: Mood; blink: number; talk: number; t: number; dim?: boolean; tear?: number}> = ({c, mood, blink, talk, t, dim, tear}) => {
  const cc = dim ? {...c, skin: c.skinD} : c;
  const animal = c.face === 'monkey' || c.face === 'bear' || c.face === 'lion';
  return (
    <g transform={c.face === 'child' ? 'scale(1.08)' : undefined}>
      <HairBack c={cc} t={t} />
      {animal ? <AnimalHead c={cc} mood={mood} blink={blink} talk={talk} /> : <HumanHead c={cc} mood={mood} blink={blink} talk={talk} tear={tear} />}
      <HairTop c={cc} />
      <CrownArt c={cc} t={t} />
    </g>
  );
};

// ---------------------------------------------------------------- body parts
// foot outline (Leg); shared by the default rig and the anatomy scale
const footArt = (sk: string) => (
  <>
    <path d="M -13 -6 Q -15 12 -7 17 L 30 17 Q 37 13 30 7 Q 16 1 11 -6 Z" fill={sk} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M 18 17 l 0 -5 M 24 17 l 0 -5" stroke={INK} strokeWidth={1.6} />
    <circle cx={6} cy={8} r={3} fill={RED} opacity={0.7} />
  </>
);

const Leg: React.FC<{x: number; hip: number; kn: number; foot: number; c: Char; front: boolean; s: number; l1?: number; l2?: number; g?: Geo}> = ({x, hip, kn, foot, c, front, s, l1 = 1, l2 = 1, g}) => {
  const sk = front ? c.skin : c.skinD;
  const cl = front ? c.lc : c.lcD;
  const short = c.lower === 'dhoti' || c.lower === 'pitambar' || c.lower === 'valkala' || c.lower === 'tiger' || c.lower === 'loin';
  const L1 = (g ? g.thigh : 124) * s * l1, L2 = (g ? g.shank : 126) * s * l2;
  const fur = c.face === 'monkey' || c.face === 'bear';
  return (
    <g transform={`translate(${x} 0) rotate(${hip})`}>
      <Limb L={L1} w0={c.body === 'stout' ? 50 : 44} wm={c.body === 'stout' ? 56 : 48} w1={32} fill={fur ? sk : (short || c.lower === 'robe' ? cl : sk)} at={0.3} />
      {short && c.lower !== 'loin' && <path d={`M ${-26} ${L1 * 0.55} Q 0 ${L1 * 0.8} 26 ${L1 * 0.55} L 22 ${L1 * 0.7} Q 0 ${L1 * 0.95} -22 ${L1 * 0.7} Z`} fill={front ? c.trim : c.lcD} stroke={INK} strokeWidth={2.5} opacity={fur ? 0 : 1} />}
      <g transform={`translate(0 ${L1}) rotate(${kn})`}>
        <Limb L={L2} w0={31} wm={33} w1={20} fill={c.lower === 'robe' ? cl : sk} at={0.28} />
        <Band y={L2 * 0.92} w={22} />
        <g transform={`translate(0 ${L2 + 4}) rotate(${foot})`}>
          {g && g.footSX !== 1 ? <g transform={`scale(${g.footSX} 1)`}>{footArt(sk)}</g> : footArt(sk)}
        </g>
        <Pin r={6} />
      </g>
    </g>
  );
};

const Arm: React.FC<{x: number; y: number; sh: number; el: number; wr: number; hand: P['handL']; c: Char; front: boolean; item?: Item; t: number; s: number; base?: number; rods?: boolean; g?: Geo}> = ({x, y, sh, el, wr, hand, c, front, item, t, s, base = 0, rods = true, g}) => {
  const up = -(base + sh + el + wr);
  const sk = front ? c.skin : c.skinD;
  const thin = c.body === 'female' || c.body === 'child' || c.body === 'lean';
  const L1 = (g ? g.upper : c.body === 'child' ? 80 : 94) * s, L2 = (g ? g.fore : c.body === 'child' ? 74 : 88) * s;
  const sleeve = c.upper === 'robe' || c.upper === 'fur' ? (c.uc ?? c.lc) : null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sh})`}>
      <Limb L={L1} w0={thin ? 26 : 33} wm={thin ? 27 : 36} w1={thin ? 20 : 24} fill={sleeve ?? sk} at={0.36} />
      {!sleeve && <Band y={L1 * 0.22} w={thin ? 24 : 32} />}
      <g transform={`translate(0 ${L1}) rotate(${el})`}>
        <Limb L={L2} w0={thin ? 20 : 25} wm={thin ? 21 : 27} w1={thin ? 16 : 19} fill={sk} at={0.3} />
        <g transform={`translate(0 ${L2 + 2}) rotate(${wr})`}>
          {item && item !== 'none' && !['chakra', 'lotus', 'conch', 'stone', 'paduka', 'book'].includes(item) && <g transform={`translate(0 14) rotate(${up}) translate(0 -14)`}><ItemArt it={item} t={t} /></g>}
          {g && g.handS !== 1 ? <g transform={`scale(${g.handS})`}><Hand k={hand} fill={sk} dark={c.skinD} /></g> : <Hand k={hand} fill={sk} dark={c.skinD} />}
          {item && ['chakra', 'lotus', 'conch', 'stone', 'paduka', 'book'].includes(item) && <g transform={`translate(0 30) rotate(${up})`}><ItemArt it={item} t={t} /></g>}
          {rods && front && (
            <g opacity={0.52} pointerEvents="none" transform={`rotate(${up + 90})`}>
              <line x1={0} y1={12} x2={0} y2={420} stroke="#180e08" strokeWidth={2.4} strokeLinecap="round" />
              <circle cx={0} cy={12} r={3.8} fill="#cda84b" stroke="#180e08" strokeWidth={1.2} />
            </g>
          )}
        </g>
        <Pin y={L2} r={4.5} />
      </g>
      <Pin y={L1} r={5.5} />
      <Pin r={7} />
    </g>
  );
};

// Torso + lower garment + upper garment, in the pelvis frame (hip pivot at 0,0)
const Torso: React.FC<{c: Char; br: number; g?: Geo; dx?: number}> = ({c, br, g, dx = 1}) => {
  const fem = c.body === 'female';
  const kid = c.body === 'child';
  const stout = c.body === 'stout';
  const old = c.body === 'old' || c.body === 'lean';
  const sh = g ? g.sh : fem ? 48 : kid ? 40 : stout ? 70 : old ? 54 : 62;
  const wa = g ? g.wa : fem ? 28 : kid ? 32 : stout ? 60 : old ? 36 : 38;
  const hw = g ? g.hw : wa;   // half-width at the hip (= waist for the old rig)
  const top = g ? g.top : kid ? -128 : -168;
  const d = `M ${-hw} -2 C ${-wa - 8} -60 ${-sh - 4} ${top + 58} ${-sh} ${top + 18} Q ${-sh * 0.5} ${top - 4} 0 ${top - 4} Q ${sh * 0.5} ${top - 4} ${sh} ${top + 18} C ${sh + 4} ${top + 58} ${wa + 8} -60 ${hw} -2 Z`;
  const sc = 1 + br * 0.012;
  return (
    <g transform={`scale(${sc * dx} ${1 + br * 0.008})`}>
      <path d={d} fill={c.upper === 'robe' || c.upper === 'fur' ? (c.uc ?? c.lc) : c.skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {!fem && (!c.upper || c.upper === 'none') && !kid && !old && <><path d={`M -40 ${top + 50} Q -20 ${top + 66} 0 ${top + 56} Q 20 ${top + 66} 40 ${top + 50}`} fill="none" stroke={c.skinD} strokeWidth={3} /><circle cx={0} cy={-46} r={3} fill={c.skinD} /></>}
      {old && (!c.upper || c.upper === 'none') && <path d={`M -30 ${top + 60} q 30 10 60 0 M -26 ${top + 74} q 26 8 52 0`} fill="none" stroke={c.skinD} strokeWidth={2.4} />}
      {stout && <path d="M -56 -40 Q 0 10 56 -40" fill="none" stroke={c.skinD} strokeWidth={3} />}
      {c.hairy && Array.from({length: 18}, (_, i) => <path key={i} d={`M ${-sh + (i % 6) * (sh / 3)} ${top + 20 + Math.floor(i / 6) * 50} q 6 20 -2 40`} fill="none" stroke="#efe9dc" strokeWidth={6} strokeLinecap="round" />)}
      {c.upper === 'blouse' && <path d={`M ${-sh} ${top + 18} Q 0 ${top - 6} ${sh} ${top + 18} L ${sh - 4} ${top + 72} Q 0 ${top + 86} ${-sh + 4} ${top + 72} Z`} fill={c.uc} stroke={INK} strokeWidth={3} />}
      {c.upper === 'kavach' && (
        <g>
          <path d={`M ${-sh + 4} ${top + 20} Q 0 ${top} ${sh - 4} ${top + 20} L ${wa + 4} -20 Q 0 -6 ${-wa - 4} -20 Z`} fill={c.uc} stroke={INK} strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-wa - 8} ${top + 50 + i * 26} Q 0 ${top + 62 + i * 26} ${wa + 8} ${top + 50 + i * 26}`} fill="none" stroke={GOLD_D} strokeWidth={3} />)}
          <circle cx={0} cy={top + 40} r={12} fill={c.gem ?? RED} stroke={INK} strokeWidth={2.5} />
        </g>
      )}
      {c.snake && <g><path d={`M -44 ${top + 6} Q 0 ${top + 60} 44 ${top + 6}`} fill="none" stroke="#3f7f6f" strokeWidth={12} /><path d={`M -44 ${top + 6} Q 0 ${top + 60} 44 ${top + 6}`} fill="none" stroke="#bfe0b0" strokeWidth={3} strokeDasharray="2 8" /><g transform={`translate(48 ${top - 10})`}><path d="M 0 10 Q -4 -24 14 -28 Q 30 -24 26 -4 Q 20 6 10 12 Z" fill="#3f7f6f" stroke={INK} strokeWidth={2.5} /><circle cx={18} cy={-16} r={2.5} fill="#fff" /></g></g>}
      {/* necklace */}
      {!kid && <path d={`M -32 ${top + 6} Q 0 ${top + 48} 32 ${top + 6}`} fill="none" stroke={GOLD} strokeWidth={7} />}
      <Dots pts={[[-22, top + 24], [-11, top + 34], [0, top + 38], [11, top + 34], [22, top + 24]]} r={kid ? 3 : 4} c={c.gem ?? RED} />
      {c.garland && <g><path d={`M ${-sh * 0.8} ${top + 16} Q 0 ${top + 250} ${sh * 0.8} ${top + 16}`} fill="none" stroke="#2f6a3a" strokeWidth={4} />{Array.from({length: 25}, (_, i) => { const a = i / 24; const x = (1 - a) * (1 - a) * (-sh * 0.8) + a * a * (sh * 0.8); const y = (1 - a) * (1 - a) * (top + 16) + 2 * a * (1 - a) * (top + 250) + a * a * (top + 16); return <circle key={i} cx={x} cy={y} r={7.5} fill={i % 3 === 1 ? '#f6c34a' : c.garland} stroke={INK} strokeWidth={1.4} />; })}</g>}
      {/* sacred thread / sash */}
      {!fem && (!c.upper || c.upper === 'none') && <path d={`M ${-sh + 10} ${top + 14} Q 0 ${top + 80} ${wa + 4} -10`} fill="none" stroke="#f4efe2" strokeWidth={3} />}
    </g>
  );
};

const Waist: React.FC<{c: Char; cloth?: number; g?: Geo}> = ({c, cloth = 1, g}) => {
  const fem = c.body === 'female';
  const wa = g ? g.hw : fem ? 30 : c.body === 'stout' ? 62 : c.body === 'child' ? 34 : 40;
  if (c.lower === 'saree') return null;
  return (
    <g>
      <path d={`M ${-wa - 6} -24 Q 0 -14 ${wa + 6} -24 L ${wa + 14} ${-24 + 54 * (cloth === 1 ? 1 : cloth * 0.9)} Q 0 ${-24 + 68 * (cloth === 1 ? 1 : cloth * 0.9)} ${-wa - 14} ${-24 + 54 * (cloth === 1 ? 1 : cloth * 0.9)} Z`} fill={c.lc} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {c.lower === 'tiger' && [-20, 0, 20].map((x) => <path key={x} d={`M ${x - 6} -10 q 6 14 0 30`} stroke={INK} strokeWidth={5} fill="none" />)}
      {c.lower === 'valkala' && [-24, -8, 8, 24].map((x) => <path key={x} d={`M ${x} -16 L ${x} 34`} stroke={c.lcD} strokeWidth={3} />)}
      {(c.lower === 'dhoti' || c.lower === 'pitambar') && (
        <g transform={cloth === 1 ? undefined : `translate(0 -12) scale(1 ${cloth * 0.4}) translate(0 12)`}>
          <path d="M 4 -12 Q 18 40 6 110 L 26 110 Q 36 40 22 -12 Z" fill={c.lcD} stroke={INK} strokeWidth={3} />
          {[10, 16].map((x) => <path key={x} d={`M ${x} -6 Q ${x + 8} 40 ${x + 2} 104`} fill="none" stroke={c.lc} strokeWidth={2} />)}
          <path d="M 6 104 L 26 104" stroke={c.trim} strokeWidth={6} />
        </g>
      )}
      <rect x={-wa - 8} y={-30} width={wa * 2 + 16} height={16} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} />
      <circle cx={0} cy={-22} r={6} fill={c.gem ?? RED} stroke={INK} strokeWidth={2} />
      <Dots pts={[[-wa + 2, -22], [-wa / 2, -22], [wa / 2, -22], [wa - 2, -22]]} r={2.4} c={INK} />
      {[-wa + 6, -wa / 2 + 4, wa / 2 - 4, wa - 6].map((x) => <path key={x} d={`M ${x} -14 l -3 12 l 6 0 Z`} fill={GOLD} stroke={INK} strokeWidth={1.5} />)}
    </g>
  );
};

// saree skirt spanning both legs (needs feet positions)
const Skirt: React.FC<{c: Char; fl: [number, number]; fr: [number, number]}> = ({c, fl, fr}) => {
  const xl = Math.min(fl[0], fr[0]) - 40, xr = Math.max(fl[0], fr[0]) + 46;
  const y = Math.max(fl[1], fr[1]) - 26;
  return (
    <g>
      <path d={`M -44 -24 Q 0 -14 44 -24 Q 60 ${y * 0.5} ${xr} ${y} Q ${(xl + xr) / 2} ${y + 14} ${xl} ${y} Q -60 ${y * 0.5} -44 -24 Z`} fill={c.lc} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {[-0.6, -0.2, 0.2, 0.5].map((k) => <path key={k} d={`M ${k * 40} -14 Q ${k * 60 + 6} ${y * 0.6} ${(xl + xr) / 2 + k * (xr - xl) * 0.45} ${y + 6}`} fill="none" stroke={c.lcD} strokeWidth={3} />)}
      <path d={`M ${xl + 2} ${y - 2} Q ${(xl + xr) / 2} ${y + 12} ${xr - 2} ${y - 2}`} fill="none" stroke={c.trim} strokeWidth={10} />
      <Dots pts={Array.from({length: 7}, (_, i) => [xl + 14 + i * (xr - xl - 28) / 6, y + 3] as [number, number])} r={2.6} c={GOLD} />
      <rect x={-40} y={-30} width={80} height={14} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} />
    </g>
  );
};

const Tail: React.FC<{c: Char; t: number}> = ({c, t}) => {
  const w = Math.sin(t / 18) * 10;
  return (
    <g>
      <path d={`M -30 -10 C -120 0 -150 -120 ${-110 + w} -200 C -90 -240 -50 -230 ${-60 + w} -196`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M -30 -10 C -120 0 -150 -120 ${-110 + w} -200 C -90 -240 -50 -230 ${-60 + w} -196`} fill="none" stroke={c.skin} strokeWidth={14} strokeLinecap="round" />
      <Pin x={-34} y={-10} r={6} />
    </g>
  );
};

// ---------------------------------------------------------------- full figure
export const Figure: React.FC<{c: Char; p?: P | PoseName; t?: number; mood?: Mood; talk?: number; strings?: boolean; rods?: boolean; glow?: boolean; eyes?: number; tear?: number}> = ({c, p = 'stand', t = 0, mood = 'calm', talk = 0, strings = false, rods = true, glow = true, eyes = 1, tear = 0}) => {
  const P0 = typeof p === 'string' ? pose(p, t) : p;
  const s = c.body === 'child' ? 0.68 : 1;
  // idle: breathing, tiny weight-shift sway, blink every ~4 s
  const br = Math.sin(t / 22);
  const sway = Math.sin(t / 45) * 1.2;
  const blinkPh = (t + c.id.length * 17) % 120;
  const blink = (blinkPh < 4 ? Math.abs(blinkPh - 2) / 2 : 1) * eyes;
  const g = c.geo;
  const dz = P0.depth ?? 1;
  const hipY = P0.hipY * s + (c.body === 'child' ? 0 : 0);
  const legX = g ? g.legX : c.body === 'stout' ? 26 : 19;
  const fem = c.body === 'female';
  const torsoTop = g ? g.top : c.body === 'child' ? -128 : -168;
  const shY = torsoTop + 18;
  const shX = g ? g.shX : fem ? 44 : c.body === 'child' ? 36 : c.body === 'stout' ? 64 : 56;
  // foot positions for the skirt (FK)
  const fk = (x: number, a: number, k: number): [number, number] => {
    const r = Math.PI / 180, L1 = (g ? g.thigh : 124) * s, L2 = (g ? g.shank + 4 : 130) * s;   // saree feet and skirt follow the geo legs
    return [x - L1 * Math.sin(a * r) - L2 * Math.sin((a + k) * r), L1 * Math.cos(a * r) + L2 * Math.cos((a + k) * r)];
  };
  const extra = c.extra ?? [];
  const arms = c.arms ?? 2;
  const heads = c.heads ?? 1;
  const sp = c.headSpread ?? 40;
  const headScale = g ? g.headScale : c.body === 'child' ? 1.0 : 1.14;
  return (
    <g
      transform={[c.size ? `scale(${c.size})` : '', c.shiver ? `translate(${(Math.sin(t * 1.9) * 2.2).toFixed(2)} ${(Math.sin(t * 2.7) * 1.2).toFixed(2)})` : ''].join(' ').trim() || undefined}
      style={glow ? {filter: 'drop-shadow(0 0 16px rgba(255, 210, 110, 0.55)) drop-shadow(0 0 5px rgba(242, 193, 78, 0.35))'} : undefined}
    >
      {rods && P0.rot === undefined && (
        <g opacity={0.55} pointerEvents="none">
          <line x1={P0.ox ?? 0} y1={hipY + torsoTop - 24} x2={P0.ox ?? 0} y2={hipY + 360} stroke="#180e08" strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={P0.ox ?? 0} cy={hipY + torsoTop + 24} r={4.5} fill="#cda84b" stroke="#180e08" strokeWidth={1.5} />
          <circle cx={P0.ox ?? 0} cy={hipY} r={5.5} fill="#cda84b" stroke="#180e08" strokeWidth={1.5} />
        </g>
      )}
      {strings && P0.rot === undefined && (
        <g stroke="#f6e3b8" strokeWidth={1.3} opacity={0.4}>
          <line x1={4} y1={hipY - 420} x2={4} y2={-1700} />
          <line x1={70} y1={hipY - 120} x2={86} y2={-1700} />
          <line x1={-60} y1={hipY - 120} x2={-74} y2={-1700} />
        </g>
      )}
      <g transform={`translate(${P0.ox ?? 0} ${hipY}) rotate(${(P0.rot ?? 0) + P0.pelvis + sway * 0.4})`}>
        {c.tail && <Tail c={c} t={t} />}
        {/* back leg */}
        {c.lower !== 'saree' && <Leg x={-legX * dz} hip={P0.hipL} kn={P0.knL} foot={P0.footL} c={c} front={false} s={s} l1={P0.ls?.[0]} l2={P0.ls?.[1]} g={g} />}
        {/* torso group */}
        <g transform={`rotate(${P0.torso - P0.pelvis + sway})`}>
          {/* back arms (extra) */}
          {arms > 2 && extra.slice(0, (arms - 2) / 2).map((it, i) => (
            <Arm key={'xb' + i} x={-shX + 8} y={shY + 6 + i * 6} sh={160 - i * 38} el={22 - i * 8} wr={0} hand="fist" c={c} front={false} item={it} t={t} s={s * 0.94} base={P0.torso + sway} />
          ))}
          <Arm x={-shX * dz} y={shY} sh={P0.shL} el={P0.elL} wr={P0.wrL} hand={P0.handL} c={c} front={false} item={c.itemL} t={t} s={s} base={P0.torso + sway} g={g} />
          {/* shawl back fall */}
          {c.shawl && <path d={`M ${-shX + 6} ${shY - 4} Q ${-shX - 30} ${shY + 120 * (P0.cloth ?? 1)} ${-shX - 12 + sway * 3} ${shY + 260 * (P0.cloth ?? 1)} L ${-shX + 14} ${shY + 250 * (P0.cloth ?? 1)} Q ${-shX + 4} ${shY + 120 * (P0.cloth ?? 1)} ${-shX + 24} ${shY + 6} Z`} fill={c.shawl} stroke={INK} strokeWidth={3} />}
          <Torso c={c} br={br} g={g} dx={dz} />
        </g>
        {/* front leg + waist garment */}
        {c.lower !== 'saree' && <Leg x={legX * dz} hip={P0.hipR} kn={P0.knR} foot={P0.footR} c={c} front s={s} l1={P0.ls?.[2]} l2={P0.ls?.[3]} g={g} />}
        {c.lower === 'saree'
          ? <Skirt c={c} fl={fk(-legX, P0.hipL, P0.knL)} fr={fk(legX, P0.hipR, P0.knR)} />
          : <Waist c={c} cloth={P0.cloth} g={g} />}
        {c.lower === 'saree' && <g>{[[-legX, P0.hipL, P0.knL, P0.footL], [legX, P0.hipR, P0.knR, P0.footR]].map(([x, a, k], i) => { const [fx, fy] = fk(x, a, k); return <g key={i} transform={`translate(${fx} ${fy - 4})`}><path d="M -13 -6 Q -15 12 -7 17 L 30 17 Q 37 13 30 7 Q 16 1 11 -6 Z" fill={i ? c.skin : c.skinD} stroke={INK} strokeWidth={SW} /><rect x={-12} y={-8} width={26} height={6} rx={3} fill={GOLD} stroke={INK} strokeWidth={1.5} /></g>; })}</g>}
        <g transform={`rotate(${P0.torso - P0.pelvis + sway})`}>
          {/* pallu / shawl front drape over the shoulder */}
          {(c.shawl || c.lower === 'saree') && <path d={`M ${shX - 6} ${shY - 6} Q ${10} ${shY + 40} ${-shX + 4} ${-30} L ${-shX + 26} ${-20} Q ${18} ${shY + 64} ${shX + 6} ${shY + 10} Z`} fill={c.shawl ?? c.lc} stroke={INK} strokeWidth={3} opacity={0.96} />}
          {/* neck + head(s) */}
          <rect x={-14} y={torsoTop - 26} width={28} height={30} fill={c.skin} stroke={INK} strokeWidth={SW} />
          {heads > 1 && P0.fan && (
            <g transform={`translate(4 ${g ? g.headY : torsoTop - 70}) rotate(${-((P0.rot ?? 0) + P0.torso + sway * 1.4)}) scale(${headScale})`}>
              {Array.from({length: heads - 1}, (_, k) => {
                // positions on an arc around the main head (world-aligned); orientation = the body's own (faces to the sky) plus a gentle fan tilt
                const n = heads - 1, a = -168 + k * (156 / Math.max(1, n - 1)), r = (a * Math.PI) / 180;
                const order = Math.abs(k - (n - 1) / 2), R0 = (P0.rot ?? 0) + P0.torso + sway * 1.4;
                return <g key={'ff' + k} transform={`translate(${Math.cos(r) * 215} ${Math.sin(r) * 132}) rotate(${R0 + (a + 90) * 0.3}) scale(${0.94 - order * 0.012})`}><Head c={c} mood={mood} blink={blink} talk={0} t={t} dim /></g>;
              })}
            </g>
          )}
          <g transform={`translate(4 ${g ? g.headY : torsoTop - 70}) rotate(${P0.head + Math.sin(t / 40) * 1.2}) scale(${headScale})`}>
            {heads > 1 && !P0.fan && Array.from({length: Math.floor((heads - 1) / 2) + ((heads - 1) % 2)}, (_, k) => (
              <g key={'hl' + k} transform={`translate(${-(k + 1) * sp} ${(k + 1) * 5}) scale(${1 - (k + 1) * 0.06})`}><Head c={c} mood={mood} blink={blink} talk={0} t={t} dim /></g>
            ))}
            {heads > 1 && !P0.fan && Array.from({length: Math.floor((heads - 1) / 2)}, (_, k) => (
              <g key={'hr' + k} transform={`translate(${(k + 1) * sp} ${(k + 1) * 5}) scale(${1 - (k + 1) * 0.06})`}><Head c={c} mood={mood} blink={blink} talk={0} t={t} dim /></g>
            ))}
            <Head c={c} mood={mood} blink={blink} talk={talk} t={t} tear={tear} />
          </g>
          <Pin y={torsoTop - 12} r={5} />
                    {/* front arm */}
          <Arm x={shX * dz} y={shY} sh={P0.shR} el={P0.elR} wr={P0.wrR} hand={P0.handR} c={c} front item={c.itemR === 'baby' ? 'none' : c.itemR} t={t} s={s} base={P0.torso + sway} g={g} />
{c.itemR === 'baby' && <g transform={`translate(64 ${shY + 96}) rotate(-12)`}>
            <path d="M -70 -10 Q -60 -40 0 -36 Q 50 -34 58 -6 Q 50 26 0 28 Q -60 28 -70 -10 Z" fill="#fbf4e6" stroke={INK} strokeWidth={3} />
            <path d="M -60 4 Q 0 -6 50 4" fill="none" stroke={RED} strokeWidth={4} /><Dots pts={[[-40, 12], [-20, 14], [0, 14], [20, 12]]} r={3.4} c={GOLD} />
            <circle cx={52} cy={-30} r={28} fill="#3f8fbf" stroke={INK} strokeWidth={3} />
            <path d="M 30 -50 Q 52 -66 76 -46 Q 60 -54 40 -44 Z" fill="#1d1410" />
            <path d="M 50 -32 q 6 -4 12 0 M 62 -20 q 5 4 10 0" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={58} cy={-16} r={6} fill="#ff8a7a" opacity={0.45} /><circle cx={56} cy={-46} r={3} fill={RED} />
          </g>}
          {/* front extra arms */}
          {arms > 2 && extra.slice((arms - 2) / 2).map((it, i) => (
            <Arm key={'xf' + i} x={shX - 6} y={shY + 6 + i * 6} sh={-160 + i * 38} el={-22 + i * 8} wr={0} hand={it === 'none' ? 'open' : 'fist'} c={c} front item={it} t={t} s={s * 0.94} base={P0.torso + sway} />
          ))}
        </g>
        <Pin r={7} x={legX} />
      </g>
    </g>
  );
};
