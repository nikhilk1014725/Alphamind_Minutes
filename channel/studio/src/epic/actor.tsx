// Expressive story characters for the epic variants of video 29. One rig, original designs.
// Face: brows, eyelids, eyes that look somewhere, a mouth that smiles, frowns or opens.
// Body: two-bone arms and legs placed by target points (so poses are just hand and foot positions).
// Units: feet at (0, 0), the figure is 600 units tall, head centre at (0, -505).
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {darken, lighten, mix, useStyle} from './style';
import type {StyleId} from './style';

export type WhoId = 'ram' | 'lakshman' | 'sita' | 'surp' | 'ravan' | 'minister';

type Def = {
  skin: string; top: string; bottom: string; hair: string; sash?: string; sleeve?: string;
  hairKind: 'topknot' | 'long' | 'braid' | 'crown' | 'turban';
  female?: boolean; moustache?: boolean; wide?: number; gold?: boolean; brow?: number;
};

const DEFS: Record<WhoId, Def> = {
  ram: {skin: '#9a6a46', top: '#e9a23b', bottom: '#f1e2bd', hair: '#141414', sash: '#b5532a', hairKind: 'topknot', gold: true},
  lakshman: {skin: '#a86f4c', top: '#3d5a80', bottom: '#f1e2bd', hair: '#141414', sash: '#d4a017', hairKind: 'topknot'},
  sita: {skin: '#c68863', top: '#e76f51', bottom: '#e76f51', hair: '#141414', sash: '#f4d35e', hairKind: 'braid', female: true, gold: true, sleeve: '#e76f51'},
  surp: {skin: '#8a5a3c', top: '#6a4c93', bottom: '#6a4c93', hair: '#141414', sash: '#f4a261', hairKind: 'long', female: true, sleeve: '#6a4c93'},
  ravan: {skin: '#5c4033', top: '#264653', bottom: '#7a1f2b', hair: '#1a1a1a', sash: '#d4a017', hairKind: 'crown', moustache: true, wide: 1.22, gold: true, brow: 11},
  minister: {skin: '#8a5a3c', top: '#7a6a3a', bottom: '#d9cfae', hair: '#1a1a1a', sash: '#9a3b2e', hairKind: 'turban'},
};

// ---- Character design per style ---------------------------------------------------------
// The same people, drawn five different ways: head size and shape, eye type, nose, shoulders,
// limbs, ornaments. The style pack decides which design a video uses.
type Design = {
  headS: number;                                    // head scale (1 = natural)
  head: 'oval' | 'lotus' | 'jaw' | 'round';
  eye: 'real' | 'lotus' | 'slit' | 'oval' | 'big';
  nose: 'curve' | 'long' | 'angle' | 'none' | 'dot';
  torso: 'std' | 'vee' | 'block';
  shoulder: number; limb: number; hand: number;     // shoulder width, limb thickness, hand radius
  brow: number;                                     // brow thickness factor
  mouth: number;                                    // mouth line width
  blush: number;                                    // always-on cheek colour
  cell?: boolean;                                   // hard half-shadow (graphic novel)
  paper?: boolean;                                  // layered cut-outs with drop shadows
  jewel?: boolean;                                  // beads, bracelets, hem band, bindi
};
const DESIGN: Record<StyleId, Design> = {
  diya: {headS: 1, head: 'oval', eye: 'real', nose: 'curve', torso: 'std', shoulder: 1, limb: 1, hand: 17, brow: 1, mouth: 4.4, blush: 0},
  miniature: {headS: 0.96, head: 'lotus', eye: 'lotus', nose: 'long', torso: 'vee', shoulder: 1.08, limb: 0.8, hand: 14, brow: 0.62, mouth: 3.4, blush: 0, jewel: true},
  noir: {headS: 1, head: 'jaw', eye: 'slit', nose: 'angle', torso: 'block', shoulder: 1.2, limb: 1.2, hand: 20, brow: 1.7, mouth: 6.2, blush: 0, cell: true},
  papercut: {headS: 1.1, head: 'round', eye: 'oval', nose: 'none', torso: 'std', shoulder: 1, limb: 1.12, hand: 18, brow: 0.85, mouth: 5.4, blush: 0.55, paper: true},
  dusk: {headS: 1.24, head: 'round', eye: 'big', nose: 'dot', torso: 'std', shoulder: 0.94, limb: 1, hand: 21, brow: 0.9, mouth: 4, blush: 0.32},
};

// Costume and skin colours per style, so a character looks like it belongs to that picture.
const recolour = (d: Def, id: StyleId, who: WhoId): Def => {
  const map = (f: (c: string) => string): Def => ({
    ...d, skin: f(d.skin), top: f(d.top), bottom: f(d.bottom), sleeve: d.sleeve ? f(d.sleeve) : undefined,
  });
  switch (id) {
    case 'miniature': {
      const skin: Partial<Record<WhoId, string>> = {ram: '#6f95b6', lakshman: '#d1aa72', sita: '#e3b57e', surp: '#a8644c', ravan: '#4a4660', minister: '#b98a5e'};
      return {...d, skin: skin[who] ?? d.skin};
    }
    case 'noir': return {...map((c) => mix(c, '#0d1620', 0.38)), skin: mix(d.skin, '#1c2a38', 0.14)};
    case 'papercut': return map((c) => lighten(c, 0.1));
    case 'dusk': return map((c) => mix(c, '#6a5a8a', 0.14));
    default: return d;
  }
};

// ---- Moods -------------------------------------------------------------------------------
// tilt: +1 angry (inner brow ends down), -1 worried or sad (inner ends up). lift: brows up (surprise).
// lid: how open the eyes are. smile: -1 frown .. +1 broad smile. open: mouth open 0..1.
export type MoodName = 'calm' | 'smile' | 'stern' | 'angry' | 'plead' | 'hurt' | 'alarm' | 'proud' | 'sad';
type Mood = {tilt: number; lift: number; lid: number; smile: number; open: number};
export const MOODS: Record<MoodName, Mood> = {
  calm: {tilt: 0, lift: 0, lid: 0.85, smile: 0.2, open: 0},
  smile: {tilt: -0.15, lift: 0.15, lid: 0.7, smile: 0.95, open: 0},
  stern: {tilt: 0.55, lift: -0.1, lid: 0.62, smile: -0.3, open: 0},
  angry: {tilt: 1, lift: -0.25, lid: 0.78, smile: -0.8, open: 0.45},
  plead: {tilt: -0.85, lift: 0.4, lid: 1.05, smile: 0.1, open: 0.08},
  hurt: {tilt: -0.75, lift: 0.25, lid: 0.5, smile: -0.9, open: 0.25},
  alarm: {tilt: -0.3, lift: 0.95, lid: 1.2, smile: -0.25, open: 0.55},
  proud: {tilt: 0.2, lift: -0.1, lid: 0.58, smile: 0.12, open: 0},
  sad: {tilt: -0.6, lift: 0.1, lid: 0.55, smile: -0.55, open: 0},
};
const mixMood = (a: Mood, b: Mood, t: number): Mood => ({
  tilt: a.tilt + (b.tilt - a.tilt) * t, lift: a.lift + (b.lift - a.lift) * t, lid: a.lid + (b.lid - a.lid) * t,
  smile: a.smile + (b.smile - a.smile) * t, open: a.open + (b.open - a.open) * t,
});

// ---- Poses -------------------------------------------------------------------------------
// Hand targets (hl, hr) and foot targets (fl, fr) in rig units. Right = +x. `sit`: legs folded.
export type Pose = {hl: [number, number]; hr: [number, number]; fl?: [number, number]; fr?: [number, number]; sit?: boolean; lean?: number};
export type PoseName = 'stand' | 'sit' | 'point' | 'plead' | 'face' | 'recoil' | 'lunge' | 'run' | 'speak' | 'palm' | 'fold';
export const POSES: Record<PoseName, Pose> = {
  stand: {hl: [-86, -205], hr: [86, -205]},
  sit: {hl: [-70, -150], hr: [70, -150], sit: true},
  point: {hl: [-86, -205], hr: [255, -392]},
  plead: {hl: [-70, -300], hr: [205, -345]},
  face: {hl: [-92, -215], hr: [42, -468]},
  recoil: {hl: [-62, -345], hr: [62, -345], lean: -7},
  lunge: {hl: [-125, -330], hr: [215, -430], fl: [-72, -8], fr: [98, -8], lean: 13},
  run: {hl: [-120, -330], hr: [120, -300], lean: 8},
  speak: {hl: [-86, -205], hr: [150, -400]},
  palm: {hl: [-86, -205], hr: [175, -330]},
  fold: {hl: [-30, -318], hr: [30, -318]},
};
const poseOf = (p: PoseName | Pose) => (typeof p === 'string' ? POSES[p] : p);
const mixPt = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Two-bone arm or leg: returns the middle joint (elbow or knee) and the reachable end point.
export const ik = (s: [number, number], t: [number, number], l1: number, l2: number, bend: number) => {
  const dx = t[0] - s[0];
  const dy = t[1] - s[1];
  const d = Math.max(20, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const base = Math.atan2(dy, dx);
  const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ang = base + bend * a;
  const e: [number, number] = [s[0] + Math.cos(ang) * l1, s[1] + Math.sin(ang) * l1];
  const end: [number, number] = [s[0] + Math.cos(base) * d, s[1] + Math.sin(base) * d];
  return {e, end};
};

const poly = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');

export type ActorProps = {
  who: WhoId; x: number; y: number; h: number; flip?: boolean;
  mood?: MoodName; mood2?: MoodName; moodT?: number;
  pose?: PoseName; pose2?: PoseName; poseT?: number;
  look?: number; talk?: number; lean?: number; tilt?: number;
  gait?: 'walk' | 'run'; gaitSpeed?: number; seed?: number; o?: number; tell?: number;
};

export const Actor: React.FC<ActorProps> = ({
  who, x, y, h, flip = false, mood = 'calm', mood2, moodT = 0, pose = 'stand', pose2, poseT = 0,
  look = 0, talk = 0, lean = 0, tilt = 0, gait, gaitSpeed = 0.5, seed = 0, o = 1,
}) => {
  const f = useCurrentFrame();
  const st = useStyle();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const dd = DESIGN[st.id];
  const d = recolour(DEFS[who], st.id, who);
  const s = h / 600;
  const ow = st.outline;
  const oc = st.outlineColor;
  const wk = (d.wide ?? 1) * (d.female ? 0.9 : 1);

  // mood, with the speaking mouth on top
  const m0 = MOODS[mood];
  const m = mood2 ? mixMood(m0, MOODS[mood2], moodT) : m0;
  const blink = (f + seed * 37) % 97 < 4 ? 0.12 : 1;
  const open = Math.min(1, Math.max(m.open, talk * 0.9));

  // pose, with a walking or running cycle on top
  const pa = poseOf(pose);
  const pb = pose2 ? poseOf(pose2) : pa;
  let hl = mixPt(pa.hl, pb.hl, poseT);
  let hr = mixPt(pa.hr, pb.hr, poseT);
  let fl = mixPt(pa.fl ?? [-34, -8], pb.fl ?? [-34, -8], poseT);
  let fr = mixPt(pa.fr ?? [34, -8], pb.fr ?? [34, -8], poseT);
  const sit = pa.sit && (!pose2 || pb.sit);
  let bob = Math.sin(f / 14 + seed) * 2.5;
  let bodyLean = (pa.lean ?? 0) + (pb.lean ?? 0) * poseT - (pa.lean ?? 0) * poseT + lean;
  if (gait) {
    const A = gait === 'run' ? 74 : 46;
    const L = gait === 'run' ? 60 : 28;
    const ph = f * gaitSpeed + seed;
    fl = [-34 + A * Math.sin(ph), -8 - L * Math.max(0, Math.cos(ph))];
    fr = [34 - A * Math.sin(ph), -8 - L * Math.max(0, -Math.cos(ph))];
    const sw = gait === 'run' ? 34 : 20;
    if (!pa.hr || pose === 'stand' || pose === 'run') {
      hl = [hl[0] + sw * Math.sin(ph), hl[1]];
      hr = [hr[0] - sw * Math.sin(ph), hr[1] + (pose === 'face' ? 0 : 0)];
    }
    bob = -Math.abs(Math.sin(ph)) * (gait === 'run' ? 14 : 7);
    if (gait === 'run') bodyLean += 6;
  }

  const sw = 68 * wk * dd.shoulder;
  const wst = dd.torso === 'vee' ? 36 : dd.torso === 'block' ? 62 : 58;   // waist half-width
  const lw = dd.limb;
  const sL: [number, number] = [-sw * 0.95, -398];
  const sR: [number, number] = [sw * 0.95, -398];
  const armL = ik(sL, hl, 100, 95, 1);
  const armR = ik(sR, hr, 100, 95, -1);
  const legL = ik([-26, -255], fl, 130, 125, 1);
  const legR = ik([26, -255], fr, 130, 125, -1);

  // colours and shading
  const skin = d.skin;
  const skinHi = lighten(skin, 0.2);
  const skinLo = darken(skin, 0.3);
  const gSkin = `${uid}s`;
  const gTop = `${uid}t`;
  const gBot = `${uid}b`;
  const fillSkin = st.shade ? `url(#${gSkin})` : skin;
  const fillTop = st.shade ? `url(#${gTop})` : d.top;
  const fillBot = st.shade ? `url(#${gBot})` : d.bottom;
  const strokeP = ow > 0 ? {stroke: oc, strokeWidth: ow, strokeLinejoin: 'round' as const} : {};
  const gold = '#e8b030';

  const Limb: React.FC<{pts: [number, number][]; w: number; color: string}> = ({pts, w, color}) => (
    <>
      {ow > 0 && <path d={poly(pts)} stroke={oc} strokeWidth={w + ow * 2} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <path d={poly(pts)} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );

  // ---- hair and head gear (relative to the head centre) ----
  const hairCol = d.hair;
  const Hair = () => {
    switch (d.hairKind) {
      case 'topknot':
        return (
          <>
            <circle cx={0} cy={-80} r={24} fill={hairCol} {...strokeP} />
            <path d="M-59,-8 C-66,-74 66,-74 59,-8 C42,-36 -42,-36 -59,-8 Z" fill={hairCol} {...strokeP} />
            <rect x={-20} y={-60} width={40} height={7} rx={3} fill={gold} />
          </>
        );
      case 'long':
        return (
          <>
            <path d="M-60,-10 C-70,-80 70,-80 60,-10 C54,-34 20,-52 -10,-48 C-40,-42 -52,-28 -60,-10 Z" fill={hairCol} {...strokeP} />
            <path d="M-56,-30 C-30,-62 30,-62 56,-30" fill="none" stroke={gold} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      case 'braid':
        return (
          <>
            <circle cx={0} cy={-76} r={20} fill={hairCol} {...strokeP} />
            <path d="M-59,-8 C-66,-74 66,-74 59,-8 C42,-30 6,-44 0,-44 C-6,-44 -42,-30 -59,-8 Z" fill={hairCol} {...strokeP} />
            <circle cx={0} cy={-34} r={4.5} fill="#c8272d" />
          </>
        );
      case 'crown':
        return (
          <>
            <path d="M-62,-6 C-70,-62 70,-62 62,-6 C48,-30 -48,-30 -62,-6 Z" fill={hairCol} {...strokeP} />
            <path d="M-54,-38 L-50,-92 L-30,-60 L-14,-110 L0,-66 L14,-110 L30,-60 L50,-92 L54,-38 Z" fill={gold} {...strokeP} />
            <rect x={-56} y={-46} width={112} height={14} rx={5} fill="#f2c14e" {...strokeP} />
            <circle cx={0} cy={-39} r={6} fill="#d62839" />
            <circle cx={-30} cy={-39} r={4} fill="#2a9d8f" />
            <circle cx={30} cy={-39} r={4} fill="#2a9d8f" />
          </>
        );
      default:
        return (
          <>
            <ellipse cx={0} cy={-34} rx={68} ry={34} fill={d.sash} {...strokeP} />
            <path d="M-66,-30 C-30,-58 30,-58 66,-30" fill="none" stroke={lighten(d.sash ?? '#9a3b2e', 0.35)} strokeWidth={6} />
            <circle cx={0} cy={-56} r={6} fill={gold} />
          </>
        );
    }
  };

  // ---- the face ----
  const lid = Math.max(0.08, m.lid * blink);
  const browW = (d.brow ?? 7.5) * dd.brow;
  const yi = -30 + 13 * m.tilt - 13 * m.lift;
  const yo = -33 - 9 * m.tilt - 13 * m.lift;
  const eyeY = -4;
  const lookX = look * 5;
  const smile = m.smile;
  const cy = -smile * 4;
  const mw = (17 + Math.max(0, smile) * 4) * (dd.eye === 'big' ? 0.82 : 1);
  const mouthD = open > 0.06
    ? `M${-mw},${cy} Q0,${cy + smile * 12 - 2} ${mw},${cy} Q0,${cy + smile * 12 + open * 56} ${-mw},${cy} Z`
    : `M${-mw},${cy} Q0,${cy + smile * 22} ${mw},${cy}`;
  const lineCol = ow > 0 ? oc : '#2a1a14';
  const eyeX = dd.eye === 'lotus' ? 20 : dd.eye === 'big' ? 25 : dd.eye === 'oval' ? 22 : 23;

  const eyeShape = (sx: number) => `M${-15 * sx},0 Q0,${-17 * lid} ${15 * sx},0 Q0,${12 * Math.min(lid, 1) + 2} ${-15 * sx},0 Z`;
  // Each eye type is drawn for the right eye (outer corner = +x) and mirrored with scale(sx, 1).
  const Eye: React.FC<{sx: number}> = ({sx}) => {
    const cid = `${uid}e${sx > 0 ? 'r' : 'l'}`;
    const lk = lookX * sx;
    if (dd.eye === 'lotus') {
      const sh = `M-17,2 Q3,${-19 * lid} 27,-4 Q4,${13 * lid + 3} -17,2 Z`;
      return (
        <g transform={`translate(${sx * eyeX} ${eyeY}) scale(${0.86 * sx} 0.86)`}>
          <clipPath id={cid}><path d={sh} /></clipPath>
          <path d={sh} fill="#fffaf0" />
          <g clipPath={`url(#${cid})`}>
            <circle cx={5 + lk} cy={0} r={9.5} fill="#3a2214" />
            <circle cx={5 + lk} cy={0} r={4.6} fill="#0a0504" />
            <circle cx={2 + lk} cy={-3} r={2} fill="#fff" />
          </g>
          <path d={`M-18,2 Q3,${-19 * lid} 28,-5 L35,-10`} fill="none" stroke="#120805" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-17,2 Q4,12 27,-4" fill="none" stroke="#120805" strokeWidth={1.8} opacity={0.6} />
        </g>
      );
    }
    if (dd.eye === 'slit') {
      const sh = `M-16,1 L0,${-13 * lid} L18,0 L2,${7 * lid + 1} Z`;
      return (
        <g transform={`translate(${sx * eyeX} ${eyeY}) scale(${sx} 1) rotate(${-m.tilt * 11})`}>
          <clipPath id={cid}><path d={sh} /></clipPath>
          <path d={sh} fill="#fffdf6" />
          <g clipPath={`url(#${cid})`}>
            <circle cx={3 + lk} cy={-1} r={7.2} fill="#05080c" />
            <circle cx={0 + lk} cy={-4} r={2.4} fill="#fff" />
          </g>
          <path d={sh} fill="none" stroke={oc} strokeWidth={3.4} strokeLinejoin="miter" />
          <path d={`M-18,0 L0,${-14 * lid} L20,-1 L20,-7 L0,${-20 * lid} L-18,-6 Z`} fill={oc} />
        </g>
      );
    }
    if (dd.eye === 'oval') {
      return (
        <g transform={`translate(${sx * eyeX} ${eyeY})`}>
          <ellipse cx={lookX * 0.6} cy={0} rx={11.5} ry={Math.max(2.5, 15.5 * lid)} fill="#3a2330" />
          <circle cx={lookX * 0.6 - 3.5} cy={-4.5 * lid} r={4} fill="#fff" />
          {lid > 0.5 && <circle cx={lookX * 0.6 + 4} cy={5 * lid} r={1.8} fill="#fff" opacity={0.85} />}
        </g>
      );
    }
    if (dd.eye === 'big') {
      const ry = Math.max(2.4, 21 * Math.min(lid, 1.12));
      return (
        <g transform={`translate(${sx * eyeX} ${eyeY})`}>
          <clipPath id={cid}><ellipse cx={0} cy={0} rx={16.5} ry={ry} /></clipPath>
          <ellipse cx={0} cy={0} rx={16.5} ry={ry} fill="#fffaf0" />
          <g clipPath={`url(#${cid})`}>
            <ellipse cx={lk * 1.3} cy={2} rx={12.4} ry={15} fill="#4a2c20" />
            <ellipse cx={lk * 1.3} cy={4} rx={9.6} ry={11.4} fill="#8a5636" />
            <ellipse cx={lk * 1.3} cy={2} rx={6.4} ry={8} fill="#140806" />
            <circle cx={lk * 1.3 - 4.8} cy={-5} r={4.6} fill="#fff" />
            <circle cx={lk * 1.3 + 5} cy={7} r={2.2} fill="#fff" opacity={0.9} />
          </g>
          <path d={`M-16.5,0 Q0,${-ry - 3} 16.5,0`} fill="none" stroke="#2a1a24" strokeWidth={4.2} strokeLinecap="round" />
          {d.female && <path d={`M${15},-3 l9,-7`} stroke="#2a1a24" strokeWidth={3.4} strokeLinecap="round" transform={`scale(${sx} 1)`} />}
        </g>
      );
    }
    return (
      <g transform={`translate(${sx * eyeX} ${eyeY})`}>
        <clipPath id={cid}><path d={eyeShape(1)} /></clipPath>
        <path d={eyeShape(1)} fill="#fff8ee" />
        <g clipPath={`url(#${cid})`}>
          <circle cx={lookX} cy={0} r={8.5} fill="#2b1a10" />
          <circle cx={lookX} cy={0} r={4.2} fill="#0a0504" />
          <circle cx={lookX - 3} cy={-3} r={2.2} fill="#ffffff" />
        </g>
        <path d={`M-16,0 Q0,${-17 * lid} 16,0`} fill="none" stroke={lineCol} strokeWidth={3.4} strokeLinecap="round" />
        {d.female && <path d={`M${sx * 14},-2 l${sx * 6},-5`} stroke="#1a0f0a" strokeWidth={3} strokeLinecap="round" />}
      </g>
    );
  };
  const Brow: React.FC<{sx: number}> = ({sx}) => {
    const e = dd.eye === 'lotus' ? 46 : 41;
    return (
      <path
        d={dd.eye === 'slit'
          ? `M${sx * 6},${yi} L${sx * 24},${(yi + yo) / 2 - 7} L${sx * 43},${yo}`
          : `M${sx * 7},${yi} Q${sx * 24},${(yi + yo) / 2 - (dd.eye === 'lotus' ? 11 : 5)} ${sx * e},${yo + (dd.eye === 'lotus' ? 4 : 0)}`}
        fill="none" stroke={dd.eye === 'oval' ? '#3a2330' : hairCol} strokeWidth={browW}
        strokeLinecap={dd.eye === 'slit' ? 'butt' : 'round'} strokeLinejoin="miter" />
    );
  };

  const hx = dd.head === 'lotus' ? 53 : dd.head === 'round' ? (dd.eye === 'big' ? 64 : 61) : 58;
  const headD =
    dd.head === 'lotus' ? 'M-53,-8 C-57,-62 57,-62 53,-8 C51,30 22,70 0,72 C-22,70 -51,30 -53,-8 Z'
    : dd.head === 'jaw' ? 'M-58,-28 C-60,-66 60,-66 58,-28 L56,20 L32,60 L-32,60 L-56,20 Z'
    : null;
  const headRy = dd.head === 'round' ? (dd.eye === 'big' ? 61 : 62) : 66;
  const headShape = (extra: Record<string, unknown>) =>
    headD ? <path d={headD} {...extra} /> : <ellipse cx={0} cy={0} rx={hx} ry={headRy} {...extra} />;
  const cheekOp = 0.28 * Math.max(0, smile) + dd.blush;
  const cheekR = dd.eye === 'big' ? 13 : 9;
  const cheekCol = dd.paper ? '#ff8f86' : '#e8806a';

  const Nose = () => {
    switch (dd.nose) {
      case 'none': return null;
      case 'dot': return <ellipse cx={0} cy={19} rx={3.6} ry={2.6} fill={skinLo} opacity={0.8} />;
      case 'angle': return <path d="M1,-2 L9,22 L-3,24" fill="none" stroke={oc} strokeWidth={4} strokeLinejoin="miter" />;
      case 'long': return <path d="M1,-2 Q4,16 -2,24 Q5,29 11,24" fill="none" stroke={skinLo} strokeWidth={3} strokeLinecap="round" />;
      default: return <path d="M0,4 Q9,18 2,25" fill="none" stroke={skinLo} strokeWidth={3.6} strokeLinecap="round" />;
    }
  };

  const mouthCol = dd.cell ? oc : '#6b2626';
  const hs = dd.headS;
  const Head = () => (
    <g transform={`translate(0 ${-505 + 62}) rotate(${tilt}) scale(${hs}) translate(0 -62)`} filter={dd.paper ? `url(#${uid}ps)` : undefined}>
      <ellipse cx={-hx} cy={6} rx={9} ry={15} fill={fillSkin} {...strokeP} />
      <ellipse cx={hx} cy={6} rx={9} ry={15} fill={fillSkin} {...strokeP} />
      {(d.female || d.gold) && <circle cx={-hx} cy={24} r={dd.jewel ? 6.5 : 5} fill={gold} />}
      {(d.female || d.gold) && <circle cx={hx} cy={24} r={dd.jewel ? 6.5 : 5} fill={gold} />}
      {headShape({fill: fillSkin, ...strokeP})}
      {dd.cell && (
        <g>
          <clipPath id={`${uid}hc`}>{headShape({})}</clipPath>
          <g clipPath={`url(#${uid}hc)`}>
            <rect x={14} y={-70} width={60} height={150} fill="#050a12" opacity={0.42} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${24 + i * 11},-30 L${34 + i * 11},62`} stroke={oc} strokeWidth={2.2} opacity={0.55} />)}
          </g>
        </g>
      )}
      <circle cx={-hx * 0.57} cy={20} r={cheekR} fill={cheekCol} opacity={cheekOp} />
      <circle cx={hx * 0.57} cy={20} r={cheekR} fill={cheekCol} opacity={cheekOp} />
      <Eye sx={-1} />
      <Eye sx={1} />
      <Brow sx={-1} />
      <Brow sx={1} />
      <Nose />
      {dd.jewel && (d.female
        ? <circle cx={0} cy={-19} r={4.4} fill="#c8272d" />
        : <path d="M0,-24 L0,-10" stroke="#d3452a" strokeWidth={5} strokeLinecap="round" />)}
      {d.moustache && <path d="M-30,30 Q-12,18 0,29 Q12,18 30,30 Q12,25 0,34 Q-12,25 -30,30 Z" fill={hairCol} />}
      <g transform="translate(0 38)">
        {open > 0.06 ? (
          <>
            <path d={mouthD} fill={dd.cell ? '#14070a' : '#5a1c1c'} stroke={ow > 0 ? oc : 'none'} strokeWidth={ow > 0 ? ow * 0.7 : 0} strokeLinejoin="round" />
            {open > 0.3 && <ellipse cx={0} cy={cy + smile * 12 + open * 34} rx={10} ry={7 * open} fill={dd.cell ? '#7a2630' : '#c4565a'} />}
          </>
        ) : (
          <path d={mouthD} fill="none" stroke={mouthCol} strokeWidth={dd.mouth} strokeLinecap={dd.cell ? 'butt' : 'round'} />
        )}
      </g>
      <Hair />
    </g>
  );

  // ---- upper body ----
  const torsoD = dd.torso === 'block'
    ? `M${-sw},-396 L${-sw * 0.5},-430 L${sw * 0.5},-430 L${sw},-396 L${wst * wk},-250 L${-wst * wk},-250 Z`
    : `M${-sw},-402 Q0,-424 ${sw},-402 L${wst * wk},-250 L${-wst * wk},-250 Z`;
  const hemX = (fl[0] + fr[0]) / 2;
  const longSkirt = d.female;
  const pf = dd.paper ? `url(#${uid}ps)` : undefined;     // paper: each layer casts a soft shadow on the one below
  const wrist = (a: {e: [number, number]; end: [number, number]}): [number, number] =>
    [a.end[0] + (a.e[0] - a.end[0]) * 0.2, a.end[1] + (a.e[1] - a.end[1]) * 0.2];
  const wL = wrist(armL);
  const wR = wrist(armR);
  const beads = Array.from({length: 9}, (_, i) => {
    const t = i / 8;
    const px = (1 - t) * (1 - t) * -40 + 2 * t * (1 - t) * 0 + t * t * 40;
    const py = (1 - t) * (1 - t) * -410 + 2 * t * (1 - t) * -330 + t * t * -410;
    return [px, py, i % 3 === 1] as const;
  });
  const hemY0 = longSkirt ? -64 : -120;
  const hemW = longSkirt ? 86 : 78;
  const hemK = longSkirt ? 0.6 : 0.4;

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`} opacity={o}>
      <defs>
        {st.shade && (
          <>
            <radialGradient id={gSkin} cx="35%" cy="30%" r="78%"><stop offset="0%" stopColor={skinHi} /><stop offset="55%" stopColor={skin} /><stop offset="100%" stopColor={skinLo} /></radialGradient>
            <linearGradient id={gTop} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={lighten(d.top, 0.16)} /><stop offset="100%" stopColor={darken(d.top, 0.3)} /></linearGradient>
            <linearGradient id={gBot} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={lighten(d.bottom, 0.12)} /><stop offset="100%" stopColor={darken(d.bottom, 0.3)} /></linearGradient>
          </>
        )}
        {dd.paper && (
          <filter id={`${uid}ps`} x="-30%" y="-30%" width="160%" height="175%">
            <feDropShadow dx={-5} dy={9} stdDeviation={3.4} floodColor="#4a2f3a" floodOpacity={0.45} />
          </filter>
        )}
        {dd.cell && <clipPath id={`${uid}tc`}><path d={torsoD} /></clipPath>}
      </defs>
      <ellipse cx={0} cy={-2} rx={sit ? 150 : 100} ry={14} fill="#000" opacity={dd.paper ? 0.16 : 0.28} />
      {d.hairKind === 'long' && <path d={`M-62,-520 C-90,-420 -80,-330 -56,-300 L56,-300 C80,-330 90,-420 62,-520 Z`} fill={hairCol} {...strokeP} />}

      {/* legs, or a folded seat */}
      <g filter={pf}>
        {sit ? (
          <>
            <ellipse cx={0} cy={-42} rx={170} ry={58} fill={fillBot} {...strokeP} />
            <ellipse cx={-110} cy={-60} rx={46} ry={34} fill={fillBot} {...strokeP} />
            <ellipse cx={110} cy={-60} rx={46} ry={34} fill={fillBot} {...strokeP} />
          </>
        ) : (
          <>
            <Limb pts={[[-26, -255], legL.e, legL.end]} w={52 * lw} color={d.female ? darken(d.bottom, 0.15) : d.bottom} />
            <Limb pts={[[26, -255], legR.e, legR.end]} w={52 * lw} color={d.female ? darken(d.bottom, 0.15) : d.bottom} />
            <ellipse cx={legL.end[0]} cy={legL.end[1] + 2} rx={34 * Math.min(lw, 1.15)} ry={14} fill="#2b2118" />
            <ellipse cx={legR.end[0]} cy={legR.end[1] + 2} rx={34 * Math.min(lw, 1.15)} ry={14} fill="#2b2118" />
            {longSkirt ? (
              <path d={`M${-(wst + 2) * wk},-258 L${(wst + 2) * wk},-258 Q${74 + hemX * 0.5},-150 ${86 + hemX * 0.6},-64 Q0,-46 ${-86 + hemX * 0.6},-64 Q${-74 + hemX * 0.5},-150 ${-(wst + 2) * wk},-258 Z`} fill={fillBot} {...strokeP} />
            ) : (
              <path d={`M${-(wst - 2) * wk},-258 L${(wst - 2) * wk},-258 Q${70 + hemX * 0.3},-190 ${78 + hemX * 0.4},-120 Q0,-100 ${-78 + hemX * 0.4},-120 Q${-70 + hemX * 0.3},-190 ${-(wst - 2) * wk},-258 Z`} fill={fillBot} {...strokeP} />
            )}
            {dd.jewel && (
              <path d={`M${-hemW + hemX * hemK},${hemY0} Q0,${hemY0 + 20} ${hemW + hemX * hemK},${hemY0}`} fill="none" stroke={gold} strokeWidth={9} strokeLinecap="round" />
            )}
          </>
        )}
      </g>

      <g transform={`translate(0 ${bob}) rotate(${bodyLean} 0 -255)`}>
        {d.hairKind === 'braid' && <path d="M40,-452 C74,-400 66,-330 54,-240" fill="none" stroke={hairCol} strokeWidth={20} strokeLinecap="round" />}
        <g filter={pf}>
          <path d={torsoD} fill={fillTop} {...strokeP} />
          {d.sash && <path d={`M${-sw + 10},-396 L${wst * wk - 6},-262`} stroke={d.sash} strokeWidth={24} strokeLinecap="round" opacity={0.95} />}
          {d.gold && <path d={`M-42,-412 Q0,-352 42,-412`} fill="none" stroke={gold} strokeWidth={6} strokeLinecap="round" />}
          {who === 'ravan' && <path d={`M${-sw},-402 Q0,-424 ${sw},-402 L${sw},-372 Q0,-392 ${-sw},-372 Z`} fill={gold} {...strokeP} />}
          {dd.paper && [[-30, -372], [8, -340], [-6, -300], [34, -380], [-38, -318], [28, -292]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={6} fill={lighten(d.top, 0.3)} opacity={0.7} />
          ))}
          {dd.cell && (
            <g clipPath={`url(#${uid}tc)`}>
              <rect x={8} y={-440} width={sw * 1.4} height={200} fill="#050a12" opacity={0.42} />
              {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${18 + i * 12},-420 L${6 + i * 12},-250`} stroke={oc} strokeWidth={2.4} opacity={0.5} />)}
            </g>
          )}
          {dd.jewel && beads.map(([bx, by, g], i) => <circle key={i} cx={bx} cy={by} r={6} fill={g ? gold : '#fff4d8'} stroke={oc} strokeWidth={0.8} />)}
        </g>
        <rect x={-17} y={-452} width={34} height={58} rx={12} fill={fillSkin} {...strokeP} />
        <g filter={pf}>
          <Limb pts={[sL, armL.e]} w={30 * lw} color={d.sleeve ?? skin} />
          <Limb pts={[armL.e, armL.end]} w={26 * lw} color={skin} />
          <circle cx={armL.end[0]} cy={armL.end[1]} r={dd.hand} fill={fillSkin} {...strokeP} />
          {dd.jewel && <circle cx={wL[0]} cy={wL[1]} r={11} fill="none" stroke={gold} strokeWidth={5} />}
        </g>
        <g filter={pf}>
          <Limb pts={[sR, armR.e]} w={30 * lw} color={d.sleeve ?? skin} />
          <Limb pts={[armR.e, armR.end]} w={26 * lw} color={skin} />
          <circle cx={armR.end[0]} cy={armR.end[1]} r={dd.hand} fill={fillSkin} {...strokeP} />
          {dd.jewel && <circle cx={wR[0]} cy={wR[1]} r={11} fill="none" stroke={gold} strokeWidth={5} />}
        </g>
        <Head />
      </g>
    </g>
  );
};

// ---- Plain silhouettes: Khara's band, the fourteen, the crowd (rule: no faces on them) --------
export const Sil: React.FC<{
  x: number; y: number; h: number; fill: string; kind?: 'stand' | 'march' | 'fall' | 'sit';
  ph?: number; rot?: number; flip?: boolean; o?: number; spear?: boolean; sink?: number;
}> = ({x, y, h, fill, kind = 'stand', ph = 0, rot = 0, flip = false, o = 1, spear = true, sink = 0}) => {
  const sw = kind === 'march' ? Math.sin(ph) * 9 : 0;
  return (
    <g transform={`translate(${x} ${y + sink}) rotate(${rot}) scale(${(flip ? -1 : 1) * h / 100} ${h / 100})`} opacity={o}>
      {kind !== 'sit' && (
        <>
          <path d={`M-6,-38 L${-9 + sw},0`} stroke={fill} strokeWidth={9} strokeLinecap="round" />
          <path d={`M6,-38 L${9 - sw},0`} stroke={fill} strokeWidth={9} strokeLinecap="round" />
        </>
      )}
      {kind === 'sit' && <ellipse cx={0} cy={-14} rx={32} ry={16} fill={fill} />}
      <path d={kind === 'sit' ? 'M-20,-26 L-16,-68 Q0,-76 16,-68 L20,-26 Z' : 'M-16,-38 L-13,-74 Q0,-80 13,-74 L16,-38 Z'} fill={fill} />
      <circle cx={0} cy={kind === 'sit' ? -82 : -88} r={11} fill={fill} />
      {spear && <path d="M20,-6 L22,-122" stroke={fill} strokeWidth={3.2} strokeLinecap="round" />}
      {spear && <path d="M22,-122 l-4,10 l8,0 z" fill={fill} />}
      <path d={kind === 'sit' ? 'M-18,-62 L20,-50' : 'M-14,-70 L20,-58'} stroke={fill} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

export {mix};
