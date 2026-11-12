// Epic Miniature people: the polished character rig (W5 of the plan).
// Same joints and pose idea as epic/actor.tsx, new drawing: tapered limbs, mitten hands with a thumb,
// dhoti with a centre fall, jewellery sets, headgear per person, kajal-winged lotus eyes, tilak and bindi.
// Units: feet at (0, 0), a standing figure is 600 units tall, head centre near (0, -505).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MOODS, POSES, ik} from '../actor';
import type {MoodName, Pose} from '../actor';
import {darken, lighten, mix, rnd} from '../style';
import {C} from './theme';

export type Who = 'ram' | 'lakshman' | 'sita' | 'surp' | 'ravan' | 'minister' | 'valmiki' | 'dharti'
  | 'ekalavya' | 'drona' | 'arjun' | 'pandav' | 'hiranya'
  | 'draupadi' | 'dhritarashtra' | 'yudhishthir' | 'duryodhan' | 'shakuni' | 'vidur';
export type Tier = 'vana' | 'raja';

type Def = {
  skin: string; shade: string; hair: string; idx: number; wide?: number; female?: boolean;
  sash?: string; sashEdge?: string; dhoti: string; panel: string; top?: string; moustache?: boolean;
  head: {vana: Head; raja: Head};
};
type Head = 'jata' | 'bun' | 'crown3' | 'crownflat' | 'spire10' | 'braid' | 'loose' | 'turban' | 'turbanHi' | 'leaf' | 'feather' | 'knot' | 'coil';

const DEFS: Record<Who, Def> = {
  ram: {skin: '#6F95B6', shade: '#577C9C', hair: '#1B1F2E', idx: 1, sash: '#E8912E', sashEdge: '#B76A1E', dhoti: '#F3D98B', panel: '#D8A94A', head: {vana: 'jata', raja: 'crown3'}},
  lakshman: {skin: '#D9B07A', shade: '#BC9058', hair: '#1B1F2E', idx: 0.97, sash: '#2F7C84', sashEdge: '#1F5A62', dhoti: '#E58A3E', panel: '#C96A24', head: {vana: 'bun', raja: 'crownflat'}},
  sita: {skin: '#E8BC88', shade: '#CB9C6A', hair: '#231520', idx: 0.93, female: true, top: '#A63A3A', dhoti: '#D95B52', panel: '#E2A63A', head: {vana: 'braid', raja: 'braid'}},
  surp: {skin: '#A5614A', shade: '#874C39', hair: '#231520', idx: 1.04, female: true, top: '#1F6F78', dhoti: '#6A3F7A', panel: '#E2A63A', head: {vana: 'loose', raja: 'loose'}},
  ravan: {skin: '#4B4668', shade: '#373250', hair: '#15101C', idx: 1.1, wide: 1.22, sash: '#B5394A', sashEdge: '#7A2030', dhoti: '#8E2A33', panel: '#E2A63A', moustache: true, head: {vana: 'spire10', raja: 'spire10'}},
  minister: {skin: '#B98A5E', shade: '#9C6F46', hair: '#2A2018', idx: 0.95, sash: '#9A3B2E', sashEdge: '#6A2A20', dhoti: '#E9DCC0', panel: '#CDBF9C', top: '#E9DCC0', moustache: true, head: {vana: 'turban', raja: 'turban'}},
  // video 31: Valmiki, old sage, white matted hair and beard, saffron-white robe (own design)
  valmiki: {skin: '#A9764E', shade: '#8C5C38', hair: '#E4DED2', idx: 0.97, top: '#F4E3B8', dhoti: '#F4E3B8', panel: '#E9CF8E', head: {vana: 'jata', raja: 'jata'}},
  // video 31: Dharti Devi, earth goddess, moss-green robe, earth-brown saree, lotus-leaf crown (own design, no halo)
  dharti: {skin: '#B0764E', shade: '#8E5A38', hair: '#2A1B14', idx: 1, female: true, top: '#5E7A3A', dhoti: '#7A5A34', panel: '#A8B060', head: {vana: 'leaf', raja: 'leaf'}},
  // video 32: Ekalavya, young Nishad archer, leaf-green sash, feather in the hair knot (own design)
  ekalavya: {skin: '#8C5A36', shade: '#6E4327', hair: '#1B1F2E', idx: 0.9, sash: '#2E7D4F', sashEdge: '#1F5A36', dhoti: '#B9A07A', panel: '#8E6B3E', head: {vana: 'feather', raja: 'feather'}},
  // video 32: Drona, teacher, grey topknot and short beard, saffron-white dhoti, sacred thread (own design)
  drona: {skin: '#C49A6C', shade: '#A57C52', hair: '#8E8A86', idx: 1, top: '#F6E7C1', dhoti: '#F6E7C1', panel: '#E08A2E', head: {vana: 'knot', raja: 'knot'}},
  // video 32: Arjun, Pandav prince, blue sash, gold crown (own design)
  arjun: {skin: '#D2A06E', shade: '#B0804F', hair: '#1B1F2E', idx: 0.97, sash: '#2F5FA8', sashEdge: '#1E3F78', dhoti: '#F2C94C', panel: '#2F5FA8', head: {vana: 'bun', raja: 'crownflat'}},
  // video 32: the other Pandav princes (dressed per shot with `dress`), younger
  pandav: {skin: '#B98456', shade: '#94643E', hair: '#1B1F2E', idx: 0.93, sash: '#B5472E', sashEdge: '#7E2E1B', dhoti: '#7FB069', panel: '#4E7A3F', head: {vana: 'bun', raja: 'crownflat'}},
  // video 32: Hiranyadhanu, king of the Nishadas, forest crown of leaves (own design)
  hiranya: {skin: '#7A4E30', shade: '#5E3B22', hair: '#1B1F2E', idx: 1.02, sash: '#8E2A33', sashEdge: '#5E1A22', dhoti: '#C98B3E', panel: '#A8742E', head: {vana: 'leaf', raja: 'leaf'}},
  // video 33: Draupadi, queen of Panchal, emerald saree with gold border, coiled hair (own design, upright, fully clothed)
  draupadi: {skin: '#A9744F', shade: '#8A5C3C', hair: '#1A1420', idx: 0.95, female: true, top: '#1E7A4E', dhoti: '#1E7A4E', panel: '#E2B44A', head: {vana: 'coil', raja: 'coil'}},
  // video 33: Dhritarashtra, blind old king, grey hair, crown, plain gold-trim robe (own design)
  dhritarashtra: {skin: '#C69C70', shade: '#A67E56', hair: '#B9B2A8', idx: 1.02, sash: '#A8452E', sashEdge: '#7A2E1B', dhoti: '#F0D9A0', panel: '#D8A94A', head: {vana: 'crownflat', raja: 'crownflat'}},
  // video 33: Yudhishthir, eldest Pandav, white dhoti and sash, plain crown (own design)
  yudhishthir: {skin: '#B47E55', shade: '#94643E', hair: '#1B1F2E', idx: 0.98, sash: '#F3EBD8', sashEdge: '#BFB59A', dhoti: '#F6F0E0', panel: '#D8C9A0', head: {vana: 'bun', raja: 'crownflat'}},
  // video 33: Duryodhan, eldest Kaurav, rust dhoti, plum sash, gold crown (own design)
  duryodhan: {skin: '#7E5238', shade: '#644029', hair: '#1B1420', idx: 1.04, wide: 1.08, sash: '#8A2A3A', sashEdge: '#5E1A26', dhoti: '#B5482E', panel: '#E2A63A', head: {vana: 'crown3', raja: 'crown3'}},
  // video 33: Shakuni, dice player, grey-brown turban and moustache, green-grey sash (own design)
  shakuni: {skin: '#8E6442', shade: '#72502F', hair: '#4A4540', idx: 0.92, sash: '#3E5A3A', sashEdge: '#2C4029', dhoti: '#7A5A34', panel: '#C9A24A', moustache: true, head: {vana: 'turbanHi', raja: 'turbanHi'}},
  // video 33: Vidur, wise minister, grey topknot, plain robe (own design)
  vidur: {skin: '#B98A5E', shade: '#9C6F46', hair: '#B8B0A0', idx: 0.97, sash: '#7A5A3A', sashEdge: '#4E3A22', dhoti: '#E9DCC0', panel: '#CDBF9C', top: '#E9DCC0', head: {vana: 'knot', raja: 'knot'}},
};

const POSE2: Record<string, Pose> = {
  ...POSES,
  sit: {hl: [-135, -215], hr: [135, -215], sit: true},
  sitchest: {hl: [-135, -215], hr: [36, -336], sit: true},
  sitpalm: {hl: [-135, -215], hr: [160, -300], sit: true},
  namaste: {hl: [-16, -324], hr: [16, -324]},
  chest: {hl: [-86, -205], hr: [36, -336]},
  stop: {hl: [-86, -205], hr: [210, -376]},
  bowhold: {hl: [-100, -262], hr: [86, -205]},
  rest: {hl: [-92, -214], hr: [92, -214]},
  lungeS: {hl: [-125, -330], hr: [150, -392], fl: [-72, -8], fr: [98, -8], lean: 11},
  palmS: {hl: [-86, -205], hr: [122, -348]},
  foldlow: {hl: [-22, -236], hr: [22, -236]},
  // video 30: both palms raised to the sky (Sita, line 4); bent forward to the logs (Lakshman, line 4)
  'arms-up': {hl: [-120, -560], hr: [120, -560]},
  // video 31: arms opened wide (Dharti Devi, line 7), then closed round Sita
  'arms-open': {hl: [-175, -330], hr: [175, -330]},
  'arms-hug': {hl: [-104, -205], hr: [-120, -250]},
  carry: {hl: [70, -240], hr: [110, -200], lean: 14},
  // video 32: bow hand low, right hand in a small pranam at the chest (Ekalavya, line 1)
  pranamBow: {hl: [-100, -230], hr: [30, -330]},
  // video 32: bow arm out, string hand drawn to the cheek (Ekalavya, line 16)
  draw: {hl: [-150, -330], hr: [30, -420]},
  // video 32: kneeling (folded legs), both palms raised in front of the chest for the leaf-cup offering (line 15)
  offer: {hl: [-30, -420], hr: [30, -420], sit: true},
};
export type PersonPose = keyof typeof POSE2 | string;

type Mood = {tilt: number; lift: number; lid: number; smile: number; open: number};
// 'quiet': a still, dignified sadness (no angry brows), used for Surpanakha's closing portrait.
// 'sorrow': calm grief for Drona (video 32): inner brows lifted, eyes open and soft, mouth gently down. Not used by other videos.
const MOODS2: Record<string, Mood> = {...MOODS, quiet: {tilt: -0.3, lift: 0.08, lid: 0.66, smile: -0.2, open: 0}, sorrow: {tilt: -0.8, lift: 0.22, lid: 0.95, smile: -0.45, open: 0},
  // video 33: 'firm' = neutral, steady gaze, mouth closed, no smile (Duryodhan, Shakuni); 'closed' = eyes shut, calm (blind Dhritarashtra)
  firm: {tilt: 0.08, lift: -0.04, lid: 0.72, smile: -0.12, open: 0},
  // video 33: 'steady' = Shakuni only. Open, visible eyes, calm level brows, mouth flat (no smile, no frown).
  steady: {tilt: 0, lift: 0, lid: 0.86, smile: 0, open: 0},
  closed: {tilt: 0, lift: 0.05, lid: 0.1, smile: 0.05, open: 0}};
const mixMood = (a: Mood, b: Mood, t: number): Mood => ({
  tilt: a.tilt + (b.tilt - a.tilt) * t, lift: a.lift + (b.lift - a.lift) * t, lid: a.lid + (b.lid - a.lid) * t,
  smile: a.smile + (b.smile - a.smile) * t, open: a.open + (b.open - a.open) * t,
});
const mixPt = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');

// A tapered limb: a filled shape that is thicker at the top than at the end, with an outline underlay.
const tubePath = (pts: [number, number][], ws: number[]) => {
  const L: string[] = [];
  const R: string[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const n = Math.hypot(dx, dy) || 1;
    const nx = -dy / n;
    const ny = dx / n;
    const w = ws[i] / 2;
    L.push(`${(p[0] + nx * w).toFixed(1)},${(p[1] + ny * w).toFixed(1)}`);
    R.push(`${(p[0] - nx * w).toFixed(1)},${(p[1] - ny * w).toFixed(1)}`);
  });
  return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z';
};
const Limb: React.FC<{pts: [number, number][]; ws: number[]; color: string}> = ({pts, ws, color}) => {
  const dark = darken(color, 0.38);
  const d = tubePath(pts, ws);
  return (
    <g>
      <path d={d} fill={dark} stroke={dark} strokeWidth={3.4} strokeLinejoin="round" />
      {pts.map((p, i) => <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={ws[i] / 2 + 1.7} fill={dark} />)}
      <path d={d} fill={color} />
      {pts.map((p, i) => <circle key={`c${i}`} cx={p[0]} cy={p[1]} r={ws[i] / 2} fill={color} />)}
    </g>
  );
};

// A gold band across a limb at a point along it (armlets, bangles, anklets).
const Band: React.FC<{a: [number, number]; b: [number, number]; t: number; w: number; dots?: boolean; thick?: number}> = ({a, b, t, w, dots, thick = 8}) => {
  const px = a[0] + (b[0] - a[0]) * t;
  const py = a[1] + (b[1] - a[1]) * t;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const n = Math.hypot(dx, dy) || 1;
  const nx = (-dy / n) * (w / 2 + 3);
  const ny = (dx / n) * (w / 2 + 3);
  return (
    <g>
      <line x1={px - nx} y1={py - ny} x2={px + nx} y2={py + ny} stroke={C.goldS} strokeWidth={thick + 3} strokeLinecap="round" />
      <line x1={px - nx} y1={py - ny} x2={px + nx} y2={py + ny} stroke={C.gold} strokeWidth={thick} strokeLinecap="round" />
      {dots && [-0.5, 0, 0.5].map((k, i) => <circle key={i} cx={px + nx * k} cy={py + ny * k} r={2.3} fill="#C8372D" />)}
    </g>
  );
};

const beadArc = (p0: [number, number], p1: [number, number], c: [number, number], n: number, r: number, key: string) => (
  <g key={key}>
    {Array.from({length: n}, (_, i) => {
      const t = i / (n - 1);
      const x = (1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0];
      const y = (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1];
      return <circle key={i} cx={x} cy={y} r={r} fill={i % 4 === 2 ? C.gold : '#FFF4D8'} stroke={C.goldS} strokeWidth={0.9} />;
    })}
  </g>
);

export type PersonProps = {
  who: Who; x: number; y: number; h: number; flip?: boolean; tier?: Tier;
  mood?: MoodName | 'quiet' | 'sorrow' | 'firm' | 'steady' | 'closed'; mood2?: MoodName | 'quiet' | 'sorrow' | 'firm' | 'steady' | 'closed'; moodT?: number;
  pose?: PersonPose; pose2?: PersonPose; poseT?: number;
  look?: number; talk?: number; lean?: number; tilt?: number;
  gait?: 'walk' | 'run'; gaitSpeed?: number; seed?: number; o?: number;
  bow?: boolean; quiver?: boolean; flow?: number; shadow?: boolean;
  garland?: boolean;   // jasmine garland over the neck and chest (video 30)
  tear?: number;       // 0 to 1: a tear slides down the cheek (video 30)
  dress?: {top?: string; dhoti?: string; panel?: string; sash?: string; sashEdge?: string};   // costume colours only (video 31: Sita in yellow; video 32: princes)
};

export const Person: React.FC<PersonProps> = ({
  who, x, y, h, flip = false, tier = 'vana', mood = 'calm', mood2, moodT = 0, pose = 'stand', pose2, poseT = 0,
  look = 0, talk = 0, lean = 0, tilt = 0, gait, gaitSpeed = 0.5, seed = 0, o = 1, bow = false, quiver = false, flow, shadow = true, garland = false, tear, dress,
}) => {
  const f = useCurrentFrame();
  const d: Def = dress ? {...DEFS[who], ...dress} : DEFS[who];
  const s = (h * d.idx) / 600;
  const sd = flip ? 1 : -1;                         // the shade side (sun is upper right)
  const wk = (d.wide ?? 1) * (d.female ? 0.9 : 1);
  const ol = (c: string) => darken(c, 0.38);
  const skin = d.skin;
  const skinO = ol(skin);

  const m0 = MOODS2[mood];
  const m = mood2 ? mixMood(m0, MOODS2[mood2], moodT) : m0;
  const blink = (f + seed * 37) % 97 < 4 ? 0.12 : 1;
  const open = Math.min(1, Math.max(m.open, talk * 0.9));

  const pa = POSE2[pose] ?? POSES.stand;
  const pb = pose2 ? (POSE2[pose2] ?? POSES.stand) : pa;
  let hl = mixPt(pa.hl, pb.hl, poseT);
  let hr = mixPt(pa.hr, pb.hr, poseT);
  let fl = mixPt(pa.fl ?? [-34, -8], pb.fl ?? [-34, -8], poseT);
  let fr = mixPt(pa.fr ?? [34, -8], pb.fr ?? [34, -8], poseT);
  const sit = !!pa.sit && (!pose2 || !!pb.sit);
  let bob = Math.sin(f / 14 + seed) * 2.5;
  const lean0 = (pa.lean ?? 0) + ((pb.lean ?? 0) - (pa.lean ?? 0)) * poseT + lean;
  let bodyLean = lean0;
  if (gait) {
    const A = gait === 'run' ? 74 : 46;
    const L = gait === 'run' ? 60 : 28;
    const ph = f * gaitSpeed + seed;
    fl = [-34 + A * Math.sin(ph), -8 - L * Math.max(0, Math.cos(ph))];
    fr = [34 - A * Math.sin(ph), -8 - L * Math.max(0, -Math.cos(ph))];
    const sw = gait === 'run' ? 34 : 20;
    if (pose === 'stand' || pose === 'run' || pose === 'rest') {
      hl = [hl[0] + sw * Math.sin(ph), hl[1]];
      hr = [hr[0] - sw * Math.sin(ph), hr[1]];
    }
    bob = -Math.abs(Math.sin(ph)) * (gait === 'run' ? 14 : 7);
    if (gait === 'run') bodyLean += 6;
  }
  const fw = flow ?? (gait === 'run' ? 1 : gait === 'walk' ? 0.35 : 0);

  const drop = sit ? 150 : 0;
  const sw = 68 * wk * 1.08;
  const wst = 36 * wk;
  const sL: [number, number] = [-sw * 0.95, -398];
  const sR: [number, number] = [sw * 0.95, -398];
  const armL = ik(sL, hl, 100, 95, 1);
  const armR = ik(sR, hr, 100, 95, -1);
  const legL = ik([-26, -255], fl, 130, 125, 1);
  const legR = ik([26, -255], fr, 130, 125, -1);

  const kind = d.female ? 'choli' : (who === 'minister' || who === 'valmiki' || who === 'vidur') ? 'robe' : 'bare';
  const head = d.head[tier];
  const hairCol = d.hair;
  const strokeP = {stroke: skinO, strokeWidth: 1.8, strokeLinejoin: 'round' as const};

  // ---- hair and headgear (relative to the head centre) ----
  const locks = (len: number) => (
    <>
      <path d={`M-54,-12 C-68,40 -64,${len * 0.6} -50,${len}`} fill="none" stroke={hairCol} strokeWidth={20} strokeLinecap="round" />
      <path d={`M54,-12 C68,40 64,${len * 0.6} 50,${len}`} fill="none" stroke={hairCol} strokeWidth={20} strokeLinecap="round" />
    </>
  );
  const cap = (
    <path d="M-58,-8 C-66,-74 66,-74 58,-8 C42,-34 -42,-34 -58,-8 Z" fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
  );
  const goldBand = (y: number, w: number) => (
    <path d={`M${-w},${y} Q0,${y + 14} ${w},${y} L${w},${y - 12} Q0,${y + 2} ${-w},${y - 12} Z`} fill={C.gold} stroke={C.goldS} strokeWidth={1.4} />
  );
  const HairBack = () => {
    if (head === 'jata') return locks(150);
    if (head === 'bun') return locks(120);
    if (head === 'crown3' || head === 'crownflat') return locks(140);
    if (head === 'loose') return null;
    if (head === 'leaf') return locks(140);
    return null;
  };
  const HeadGear = () => {
    switch (head) {
      case 'jata': {
        const sage = who === 'valmiki';   // Valmiki: no gold on the matted hair (video 31)
        return (
          <>
            {cap}
            <path d="M-50,-26 C-56,-58 -30,-92 -6,-124 L6,-124 C30,-92 56,-58 50,-26 Q0,-50 -50,-26 Z" fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
            {[-42, -62, -82, -102].map((yy, i) => (
              <path key={i} d={`M${-42 + i * 8},${yy + 12} Q0,${yy - 4 + (i % 2) * 4} ${42 - i * 8},${yy + 12}`} fill="none" stroke={sage ? '#B8B0A0' : '#3A4466'} strokeWidth={3.4} strokeLinecap="round" opacity={0.9} />
            ))}
            {!sage && goldBand(-30, 52)}
            {!sage && <circle cx={0} cy={-128} r={7} fill={C.gold} stroke={C.goldS} strokeWidth={1.4} />}
          </>
        );
      }
      case 'leaf':
        return (
          <>
            {cap}
            <path d="M-56,-34 Q-72,-100 -18,-128 Q-30,-68 -56,-34 Z" fill="#7FA356" stroke="#3E5A2A" strokeWidth={1.8} strokeLinejoin="round" />
            <path d="M56,-34 Q72,-100 18,-128 Q30,-68 56,-34 Z" fill="#7FA356" stroke="#3E5A2A" strokeWidth={1.8} strokeLinejoin="round" />
            <path d="M-24,-40 Q-30,-120 0,-146 Q30,-120 24,-40 Z" fill="#A4C872" stroke="#3E5A2A" strokeWidth={1.8} strokeLinejoin="round" />
            <path d="M0,-58 L0,-128" stroke="#3E5A2A" strokeWidth={2} />
            <circle cx={0} cy={-50} r={5} fill="#F6E3B8" stroke={C.goldS} strokeWidth={1.2} />
          </>
        );
      case 'feather':   // video 32: Ekalavya, hair knot with one feather
        return (
          <>
            {cap}
            <circle cx={0} cy={-86} r={34} fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
            <path d="M8,-100 Q42,-150 30,-196 Q14,-164 0,-112 Z" fill="#F4F1E6" stroke="#8A8270" strokeWidth={1.4} strokeLinejoin="round" />
            <path d="M6,-104 Q22,-150 28,-190" fill="none" stroke="#3E5A2A" strokeWidth={1.6} />
          </>
        );
      case 'coil':      // video 33: Draupadi, hair coiled high on the head with gold pins and a jasmine-white band
        return (
          <>
            {cap}
            <ellipse cx={0} cy={-62} rx={44} ry={20} fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
            <path d="M-36,-64 Q0,-82 36,-64" fill="none" stroke="#F4F1E6" strokeWidth={3.6} strokeLinecap="round" opacity={0.85} />
            <path d="M-34,-56 L-50,-72 M34,-56 L50,-72" stroke={C.gold} strokeWidth={3} strokeLinecap="round" />
            <circle cx={-50} cy={-72} r={3.4} fill={C.goldL} />
            <circle cx={50} cy={-72} r={3.4} fill={C.goldL} />
          </>
        );
      case 'knot':      // video 32: Drona, plain grey topknot with a white tilak band
        return (
          <>
            {cap}
            <circle cx={0} cy={-86} r={32} fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
            <path d="M-24,-96 Q0,-108 24,-96" fill="none" stroke="#F4F1E6" strokeWidth={4} strokeLinecap="round" opacity={0.85} />
          </>
        );
      case 'bun':
        return (
          <>
            {cap}
            <circle cx={0} cy={-86} r={38} fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
            <path d="M-26,-96 Q0,-112 26,-96" fill="none" stroke="#3A4466" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
            {goldBand(-52, 36)}
          </>
        );
      case 'crown3':
        return (
          <>
            {cap}
            <path d="M-58,-30 L-52,-62 L52,-62 L58,-30 Q0,-52 -58,-30 Z" fill={C.gold} stroke={C.goldS} strokeWidth={1.6} />
            <path d="M-46,-62 L-38,-98 L38,-98 L46,-62 Z" fill={C.goldL} stroke={C.goldS} strokeWidth={1.6} />
            <path d="M-32,-98 L-20,-132 L20,-132 L32,-98 Z" fill={C.gold} stroke={C.goldS} strokeWidth={1.6} />
            <path d="M-6,-132 L0,-168 L6,-132 Z" fill={C.goldL} stroke={C.goldS} strokeWidth={1.4} />
            <circle cx={0} cy={-172} r={5} fill={C.gold} />
            <path d="M0,-92 l9,12 l-9,12 l-9,-12 Z" fill="#C8372D" stroke={C.goldS} strokeWidth={1.2} />
            {[-34, -18, 18, 34].map((px, i) => <circle key={i} cx={px} cy={-50} r={4.4} fill={i % 2 ? '#2A9D8F' : '#FFF4D8'} />)}
          </>
        );
      case 'crownflat':
        return (
          <>
            {cap}
            <path d="M-56,-30 L-52,-70 L-30,-50 L-16,-86 L0,-56 L16,-86 L30,-50 L52,-70 L56,-30 Q0,-52 -56,-30 Z" fill={C.gold} stroke={C.goldS} strokeWidth={1.6} />
            <circle cx={0} cy={-46} r={5} fill="#C8372D" />
          </>
        );
      case 'spire10':
        return (
          <>
            {cap}
            <path d="M-62,-26 Q0,-52 62,-26 L58,-56 L-58,-56 Z" fill={C.gold} stroke={C.goldS} strokeWidth={1.6} />
            {Array.from({length: 5}, (_, i) => {
              const px = -48 + i * 24;
              const hh = 30 + (i === 2 ? 0 : 10);
              return (
                <React.Fragment key={i}>
                  <path d={`M${px - 10},-56 L${px},${-56 - hh} L${px + 10},-56 Z`} fill={i === 2 ? C.goldL : C.gold} stroke={C.goldS} strokeWidth={1.4} />
                </React.Fragment>
              );
            })}
            <path d="M-14,-56 L0,-132 L14,-56 Z" fill={C.goldL} stroke={C.goldS} strokeWidth={1.6} />
            <path d="M0,-98 l7,10 l-7,10 l-7,-10 Z" fill="#C8372D" />
            {[-40, -20, 20, 40].map((px, i) => <circle key={i} cx={px} cy={-44} r={4} fill={i % 2 ? '#2A9D8F' : '#C8372D'} />)}
          </>
        );
      case 'braid':
        return (
          <>
            {cap}
            <path d="M0,-72 L0,-30" stroke={skin} strokeWidth={4} />
            {[-34, -16, 0, 16, 34].map((px, i) => <circle key={i} cx={px} cy={-66 + Math.abs(px) * 0.22} r={5.6} fill="#FFF6E0" stroke="#E8D9B0" strokeWidth={1} />)}
            <path d="M0,-34 Q0,-28 0,-24" stroke={C.gold} strokeWidth={2} />
            <path d="M-3,-30 Q0,-20 3,-30 Q0,-34 -3,-30 Z" fill="#C8372D" stroke={C.gold} strokeWidth={1.4} />
          </>
        );
      case 'turbanHi':  // video 33: Shakuni only. Same turban, wound high so the brim sits above the brows and eyes
        return (
          <>
            <ellipse cx={0} cy={-66} rx={64} ry={26} fill={C.plum} stroke={ol(C.plum)} strokeWidth={1.6} />
            <path d="M-60,-56 C-30,-82 30,-82 60,-56" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            <path d="M-48,-48 C-28,-68 28,-68 48,-48" fill="none" stroke={lighten(C.plum, 0.25)} strokeWidth={4} />
            <circle cx={6} cy={-84} r={6} fill={C.gold} />
          </>
        );
      case 'loose':
        return (
          <>
            <path d="M-60,-6 C-72,-80 72,-80 60,-6 C54,-34 22,-52 0,-48 C-22,-52 -54,-34 -60,-6 Z" fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />
            <path d="M-50,-34 C-24,-60 24,-60 50,-34" fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
            <path d="M0,-52 L0,-36" stroke={C.gold} strokeWidth={2} />
            <circle cx={0} cy={-33} r={3.6} fill={C.goldS} />
          </>
        );
      default:
        return (
          <>
            <ellipse cx={0} cy={-36} rx={70} ry={36} fill={C.plum} stroke={ol(C.plum)} strokeWidth={1.6} />
            <path d="M-66,-32 C-30,-60 30,-60 66,-32" fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
            <path d="M-50,-20 C-30,-44 30,-44 50,-20" fill="none" stroke={lighten(C.plum, 0.25)} strokeWidth={4} />
            <circle cx={6} cy={-58} r={7} fill={C.gold} />
          </>
        );
    }
  };

  // ---- face ----
  const lid = Math.max(0.08, m.lid * blink);
  const yi = -30 + 13 * m.tilt - 13 * m.lift;
  const yo = -33 - 9 * m.tilt - 13 * m.lift;
  const eyeY = -4;
  const lookX = look * 5;
  const smile = m.smile;
  const cy = -smile * 4;
  const mw = 17 + Math.max(0, smile) * 4;
  const lipCol = d.female && who === 'surp' ? C.garnet : '#7A3228';
  const mouthD = open > 0.06
    ? `M${-mw},${cy} Q0,${cy + smile * 12 - 2} ${mw},${cy} Q0,${cy + smile * 12 + open * 52} ${-mw},${cy} Z`
    : `M${-mw},${cy} Q0,${cy + smile * 22} ${mw},${cy}`;
  const wing = d.female ? 1.35 : 1;
  const Eye: React.FC<{sx: number}> = ({sx}) => {
    const sh = `M-17,2 Q3,${-19 * lid} 27,-4 Q4,${13 * lid + 3} -17,2 Z`;
    const cidv = `mn${seed}${who}${sx > 0 ? 'r' : 'l'}`;
    return (
      <g transform={`translate(${sx * 20} ${eyeY}) scale(${0.86 * sx} 0.86)`}>
        <clipPath id={cidv}><path d={sh} /></clipPath>
        <path d={sh} fill="#fffaf0" />
        <g clipPath={`url(#${cidv})`}>
          <circle cx={5 + lookX * sx} cy={0} r={9.5} fill="#3a2214" />
          <circle cx={5 + lookX * sx} cy={0} r={4.6} fill="#0a0504" />
          <circle cx={2 + lookX * sx} cy={-3} r={2} fill="#fff" />
        </g>
        <path d={`M-18,2 Q3,${-19 * lid} 28,-5 L${28 + 8 * wing},${-5 - 6 * wing}`} fill="none" stroke="#120805" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M-14,-4 Q4,${-27 * lid - 2} 24,-9`} fill="none" stroke="#120805" strokeWidth={1.8} strokeLinecap="round" opacity={0.55} />
        <path d="M-17,2 Q4,12 27,-4" fill="none" stroke="#120805" strokeWidth={1.8} opacity={0.6} />
      </g>
    );
  };
  const Brow: React.FC<{sx: number}> = ({sx}) => (
    <path d={`M${sx * 7},${yi} Q${sx * 24},${(yi + yo) / 2 - 11} ${sx * 46},${yo + 4}`} fill="none" stroke={hairCol} strokeWidth={4.4 * (who === 'ravan' ? 1.7 : 1)} strokeLinecap="round" />
  );
  const headD = 'M-53,-8 C-57,-62 57,-62 53,-8 C51,30 22,70 0,72 C-22,70 -51,30 -53,-8 Z';
  const hoop = who === 'surp' ? 11 : (who === 'sita' || who === 'valmiki') ? 0 : 6;

  const Head = () => (
    <g transform={`translate(0 ${-505 + 62}) rotate(${tilt}) scale(0.98) translate(0 -62)`}>
      <ellipse cx={-53} cy={6} rx={8} ry={14} fill={skin} {...strokeP} />
      <ellipse cx={53} cy={6} rx={8} ry={14} fill={skin} {...strokeP} />
      {hoop > 0 && <><circle cx={-55} cy={22 + hoop} r={hoop} fill="none" stroke={C.gold} strokeWidth={3.4} /><circle cx={55} cy={22 + hoop} r={hoop} fill="none" stroke={C.gold} strokeWidth={3.4} /></>}
      {who === 'sita' && <>
        <circle cx={-55} cy={24} r={4.5} fill={C.gold} /><path d="M-60,28 Q-55,48 -50,28 Z" fill={C.gold} stroke={C.goldS} strokeWidth={1} />
        <circle cx={55} cy={24} r={4.5} fill={C.gold} /><path d="M50,28 Q55,48 60,28 Z" fill={C.gold} stroke={C.goldS} strokeWidth={1} />
      </>}
      <path d={headD} fill={skin} {...strokeP} />
      <path d="M12,-30 C40,-20 48,10 36,40 C28,56 14,66 4,70 C30,50 34,10 12,-30 Z" fill={d.shade} opacity={0.35} transform={`scale(${-sd} 1)`} />
      <circle cx={-30} cy={22} r={9} fill="#e8806a" opacity={0.2 * Math.max(0, smile)} />
      <circle cx={30} cy={22} r={9} fill="#e8806a" opacity={0.2 * Math.max(0, smile)} />
      <Eye sx={-1} />
      <Eye sx={1} />
      <Brow sx={-1} />
      <Brow sx={1} />
      <path d="M1,-2 Q4,16 -2,24 Q5,29 11,24" fill="none" stroke={d.shade} strokeWidth={3} strokeLinecap="round" />
      {who === 'ram' && <>
        <path d="M0,-27 C-5,-20 -4,-12 0,-9 C4,-12 5,-20 0,-27 Z" fill="#C8372D" />
        <path d="M-7,-7 Q0,-1 7,-7" fill="none" stroke={C.gold} strokeWidth={2.4} strokeLinecap="round" />
      </>}
      {who === 'lakshman' && <><path d="M0,-27 L0,-15" stroke="#C8372D" strokeWidth={4.4} strokeLinecap="round" /><circle cx={0} cy={-9} r={2.6} fill="#C8372D" /></>}
      {who === 'sita' && <><circle cx={0} cy={-17} r={5.4} fill="#C8372D" stroke={C.gold} strokeWidth={1.6} /><circle cx={9} cy={21} r={1.8} fill={C.gold} /></>}
      {who === 'minister' && <path d="M0,-27 L0,-14" stroke="#C8372D" strokeWidth={4} strokeLinecap="round" />}
      {who === 'valmiki' && <path d="M-46,4 C-50,46 -30,84 0,86 C30,84 50,46 46,4 C40,30 26,40 0,40 C-26,40 -40,30 -46,4 Z" fill="#E4DED2" stroke="#B8B0A0" strokeWidth={1.4} />}
      {who === 'drona' && <path d="M-27,22 Q-24,66 0,68 Q24,66 27,22 Q16,46 0,46 Q-16,46 -27,22 Z" fill="#9A958F" stroke="#6E6A66" strokeWidth={1.2} />}
      {d.moustache && <path d={who === 'ravan' ?'M-32,32 Q-14,18 0,30 Q14,18 32,32 Q36,24 28,18 Q14,22 0,26 Q-14,22 -28,18 Q-36,24 -32,32 Z' : who === 'shakuni' ? 'M-24,28 Q0,19 24,28 Q0,34 -24,28 Z' : 'M-24,30 Q-10,22 0,29 Q10,22 24,30 Q10,26 0,33 Q-10,26 -24,30 Z'} fill={hairCol} />}
      <g transform="translate(0 38)">
        {open > 0.06 ? (
          <>
            <path d={mouthD} fill="#5a1c1c" stroke={lipCol} strokeWidth={2.6} strokeLinejoin="round" />
            {open > 0.3 && <ellipse cx={0} cy={cy + smile * 12 + open * 32} rx={9} ry={6 * open} fill="#c4565a" />}
          </>
        ) : (
          <path d={mouthD} fill="none" stroke={lipCol} strokeWidth={who === 'surp' ? 6 : 3.8} strokeLinecap="round" />
        )}
      </g>
      {tear !== undefined && tear > 0 && (
        <g transform={`translate(28 ${12 + 40 * tear})`} opacity={Math.min(1, tear * 5)}>
          <path d="M0,-9 Q5,-2 4,2 Q2,6 0,6 Q-3,6 -4,2 Q-5,-2 0,-9 Z" fill="#BFE3F2" stroke="#3A5C7A" strokeWidth={1.2} />
        </g>
      )}
      <HeadGear />
    </g>
  );

  // ---- hands: a mitten with a thumb, pointing along the forearm ----
  const Hand: React.FC<{a: {e: [number, number]; end: [number, number]}; side: number}> = ({a, side}) => {
    const ang = (Math.atan2(a.end[1] - a.e[1], a.end[0] - a.e[0]) * 180) / Math.PI;
    return (
      <g transform={`translate(${a.end[0]} ${a.end[1]}) rotate(${ang}) scale(1 ${side})`}>
        <path d="M-4,-12 Q20,-16 38,-10 Q48,-6 46,2 Q42,10 28,12 Q12,15 -4,12 Z" fill={skin} stroke={skinO} strokeWidth={1.8} strokeLinejoin="round" />
        <path d="M10,9 Q20,25 32,19 Q30,11 24,8 Z" fill={skin} stroke={skinO} strokeWidth={1.6} strokeLinejoin="round" />
        <path d="M26,-6 L44,-4 M26,2 L44,3" stroke={d.shade} strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />
      </g>
    );
  };

  // ---- garments ----
  const hemX = (fl[0] + fr[0]) / 2;
  const longSkirt = !!d.female || who === 'minister' || who === 'valmiki';
  const hemY = longSkirt ? -64 : -108;
  const hemW = longSkirt ? 86 : 74;
  const legCol = skin;
  const sk = d.dhoti;

  const Foot: React.FC<{p: [number, number]; k: [number, number]}> = ({p, k}) => (
    <g>
      <Band a={k} b={p} t={0.92} w={26} thick={6} />
      <path d={`M${p[0] - 24},${p[1] + 2} Q${p[0] - 22},${p[1] - 14} ${p[0] + 6},${p[1] - 14} Q${p[0] + 32},${p[1] - 12} ${p[0] + 36},${p[1] + 2} Q${p[0] + 8},${p[1] + 10} ${p[0] - 24},${p[1] + 2} Z`} fill={skin} stroke={skinO} strokeWidth={1.8} strokeLinejoin="round" />
    </g>
  );

  const floorY = sit ? -14 : -8;
  const sitCross = (
    <g>
      <path d="M-62,-108 Q-208,-104 -198,-14 Q-110,30 0,14 Q110,30 198,-14 Q208,-104 62,-108 Z" fill={darken(sk, 0.38)} />
      <path d="M-62,-112 Q-204,-108 -194,-18 Q-110,24 0,8 Q110,24 194,-18 Q204,-108 62,-112 Z" fill={sk} />
      <path d="M-30,-104 Q-20,-30 -40,6 M30,-104 Q20,-30 40,6 M-110,-90 Q-120,-50 -150,-22 M110,-90 Q120,-50 150,-22" stroke={darken(sk, 0.16)} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-196,-30 Q-140,-70 -80,-40 Q-120,10 -196,-30 Z" fill={skin} stroke={skinO} strokeWidth={1.8} opacity={0} />
      <ellipse cx={-80} cy={0} rx={36} ry={13} fill={skin} stroke={skinO} strokeWidth={1.8} />
      <ellipse cx={80} cy={0} rx={36} ry={13} fill={skin} stroke={skinO} strokeWidth={1.8} />
    </g>
  );

  const flowX = -fw * 70;
  const dupatta = who === 'surp'
    ? `M${sL[0] - 20},-404 L${sL[0] + 22},-404 Q${sL[0] + 30 + flowX * 0.4},-330 ${sL[0] + 4 + flowX * 0.8},-262 Q${sL[0] - 30 + flowX + Math.sin(f / 4) * 10 * fw},-196 ${sL[0] - 20 + flowX * 1.9},${-150 - fw * 40} Q${sL[0] - 40 + flowX * 1.2},-250 ${sL[0] - 28 + flowX * 0.5},-320 Z`
    : null;
  const pallu = who === 'sita'
    ? `M${sL[0] - 18},-404 L${sL[0] + 20},-404 Q${sL[0] + 30 + flowX * 0.2},-320 ${sL[0] + 10 + flowX * 0.4},-230 Q${sL[0] - 20},-210 ${sL[0] - 26 + flowX * 0.4},-236 Q${sL[0] - 34},-320 ${sL[0] - 18},-404 Z`
    : null;
  const hairBack = who === 'surp'
    ? `M-54,-548 Q0,-604 54,-548 C${98 + flowX * 0.5},-470 ${96 + flowX},-330 ${70 + flowX * 1.4},${-250 - fw * 30} Q${flowX * 1.2},${-236 - fw * 30} ${-70 + flowX * 1.2},${-250 - fw * 30} C${-96 + flowX},-330 ${-98 + flowX * 0.5},-470 -54,-548 Z`
    : null;

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`} opacity={o}>
      {shadow && <ellipse cx={0} cy={-2} rx={sit ? 170 : 104} ry={14} fill="#3A1D10" opacity={0.22} />}
      {hairBack && <path d={hairBack} fill={hairCol} stroke={ol(hairCol)} strokeWidth={1.6} />}

      {/* legs, hem or seat */}
      {sit ? sitCross : (
        <>
          <Limb pts={[[-26, -255], legL.e, legL.end]} ws={[50, 40, 26]} color={legCol} />
          <Limb pts={[[26, -255], legR.e, legR.end]} ws={[50, 40, 26]} color={legCol} />
          <Foot p={legL.end} k={legL.e} />
          <Foot p={legR.end} k={legR.e} />
          <path d={`M${-(wst + 2)},-258 L${wst + 2},-258 Q${64 + hemX * 0.3},-180 ${hemW + hemX * 0.4},${hemY} Q0,${hemY + 20} ${-hemW + hemX * 0.4},${hemY} Q${-64 + hemX * 0.3},-180 ${-(wst + 2)},-258 Z`} fill={darken(sk, 0.36)} stroke={darken(sk, 0.36)} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M${-(wst + 2)},-258 L${wst + 2},-258 Q${64 + hemX * 0.3},-180 ${hemW + hemX * 0.4},${hemY} Q0,${hemY + 20} ${-hemW + hemX * 0.4},${hemY} Q${-64 + hemX * 0.3},-180 ${-(wst + 2)},-258 Z`} fill={sk} />
          {!d.female && who !== 'minister' && <path d={`M-16,-258 L16,-258 L${10 + hemX * 0.4},${hemY + 14} L${-10 + hemX * 0.4},${hemY + 14} Z`} fill={d.panel} stroke={darken(d.panel, 0.3)} strokeWidth={1.4} />}
          {d.female && <path d={`M${-hemW + hemX * 0.5},${hemY - 6} Q0,${hemY + 14} ${hemW + hemX * 0.5},${hemY - 6}`} fill="none" stroke={C.gold} strokeWidth={9} strokeLinecap="round" />}
          {who === 'surp' && <path d={`M${-hemW + hemX * 0.5},${hemY - 6} Q0,${hemY + 14} ${hemW + hemX * 0.5},${hemY - 6}`} fill="none" stroke="#F7D77E" strokeWidth={2} strokeDasharray="3 8" />}
          {!d.female && <path d={`M${-hemW + hemX * 0.4},${hemY} Q0,${hemY + 20} ${hemW + hemX * 0.4},${hemY}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={0.9} />}
        </>
      )}

      <g transform={`translate(0 ${drop})`}>
        <g transform={`translate(0 ${bob}) rotate(${bodyLean} 0 -255)`}>
          {quiver && (
            <g transform="translate(48,-372) rotate(16)">
              {[-9, 0, 9].map((ax, i) => (
                <g key={i} transform={`translate(${ax} ${-92 - i * 6})`}>
                  <path d="M0,0 L0,70" stroke="#E9DCC0" strokeWidth={3} />
                  <path d="M0,0 L-6,-20 L0,-14 L6,-20 Z" fill={i === 1 ? '#C8372D' : '#FFF4D8'} stroke="#8C2D19" strokeWidth={1} />
                </g>
              ))}
              <rect x={-18} y={-34} width={36} height={134} rx={14} fill="#7A4A2A" stroke="#4A2A18" strokeWidth={2} />
              <rect x={-18} y={-20} width={36} height={12} fill={C.gold} />
              <rect x={-18} y={70} width={36} height={10} fill={C.gold} />
            </g>
          )}
          {who === 'sita' && <>
            <path d="M40,-452 C78,-400 68,-330 54,-240" fill="none" stroke={hairCol} strokeWidth={22} strokeLinecap="round" />
            <path d="M40,-452 C78,-400 68,-330 54,-240" fill="none" stroke="#4A2A3A" strokeWidth={3} strokeDasharray="10 8" />
            <path d="M48,-246 L54,-218 L60,-246 Z" fill={C.gold} />
            {[-430, -396, -360].map((jy, i) => <circle key={i} cx={52 + i * 8} cy={jy} r={4.4} fill="#FFF6E0" />)}
          </>}
          <g transform="translate(0 -505)"><HairBack /></g>
          <rect x={-17} y={-452} width={34} height={58} rx={12} fill={skin} stroke={skinO} strokeWidth={1.8} />

          {/* torso */}
          <path d={`M${-sw},-402 Q0,-424 ${sw},-402 L${wst},-250 L${-wst},-250 Z`} fill={skin} stroke={skinO} strokeWidth={1.8} strokeLinejoin="round" />
          <path d={`M${sd * sw},-402 Q${sd * sw * 0.3},-416 ${sd * sw * 0.15},-402 L${sd * wst * 0.2},-250 L${sd * wst},-250 Z`} fill={d.shade} opacity={0.4} />
          {kind === 'bare' && <path d="M-32,-368 Q-15,-350 0,-364 Q15,-350 32,-368" fill="none" stroke={d.shade} strokeWidth={3} strokeLinecap="round" opacity={0.75} />}
          {who === 'drona' && <path d={`M${sL[0] + 10},-392 Q-20,-330 ${wst * 0.7},-262`} fill="none" stroke="#F6E7C1" strokeWidth={4.5} strokeLinecap="round" />}
          {kind === 'choli' && (
            <g>
              <path d={`M${-sw + 6},-400 Q0,-420 ${sw - 6},-400 L${wst + 14},-334 Q0,-322 ${-wst - 14},-334 Z`} fill={d.top} stroke={darken(d.top ?? '#000', 0.35)} strokeWidth={1.8} strokeLinejoin="round" />
              <path d={`M${-wst - 14},-334 Q0,-322 ${wst + 14},-334`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
              <path d={`M${-sw + 6},-400 Q0,-420 ${sw - 6},-400`} fill="none" stroke={C.gold} strokeWidth={3} strokeLinecap="round" />
            </g>
          )}
          {kind === 'robe' && (
            <g>
              <path d={`M${-sw},-402 Q0,-424 ${sw},-402 L${wst + 6},-250 L${-wst - 6},-250 Z`} fill={d.top} stroke={darken(d.top ?? '#000', 0.3)} strokeWidth={1.8} strokeLinejoin="round" />
              <path d="M0,-418 L0,-252" stroke={darken(d.top ?? '#000', 0.2)} strokeWidth={3} />
              <path d={`M${-sw},-402 L${-sw + 40},-330 M${sw},-402 L${sw - 40},-330`} stroke={darken(d.top ?? '#000', 0.14)} strokeWidth={3} />
            </g>
          )}
          {kind !== 'choli' && kind !== 'robe' && d.sash && (
            <g>
              <path d={`M${-sw + 8},-404 L${wst - 2},-258`} stroke={d.sashEdge} strokeWidth={30} strokeLinecap="round" />
              <path d={`M${-sw + 8},-404 L${wst - 2},-258`} stroke={d.sash} strokeWidth={24} strokeLinecap="round" />
              <path d={`M${-sw + 22},-404 L${wst + 12},-266`} stroke={lighten(d.sash, 0.35)} strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
            </g>
          )}
          {kind === 'robe' && d.sash && <path d={`M${-sw + 8},-404 L${wst - 2},-258`} stroke={d.sash} strokeWidth={20} strokeLinecap="round" />}
          {/* belt with a red stone */}
          <rect x={-wst - 4} y={-262} width={wst * 2 + 8} height={14} rx={5} fill={C.gold} stroke={C.goldS} strokeWidth={1.4} />
          <circle cx={0} cy={-255} r={5.4} fill="#C8372D" stroke={C.goldS} strokeWidth={1} />
          {who === 'lakshman' && (
            <g>
              <path d={`M${wst - 4},-256 L${wst + 38},-170`} stroke="#4A2A18" strokeWidth={13} strokeLinecap="round" />
              <path d={`M${wst - 4},-256 L${wst + 6},-232`} stroke={C.gold} strokeWidth={13} strokeLinecap="round" />
              <circle cx={wst - 6} cy={-262} r={7} fill={C.gold} stroke={C.goldS} strokeWidth={1.2} />
            </g>
          )}
          {/* necklace and collar */}
          {beadArc([-40, -410], [40, -410], [0, -340], 11, 5.4, 'n1')}
          {beadArc([-30, -412], [30, -412], [0, -366], 8, 4.4, 'n2')}
          {garland && [0, 1].map((k) => (
            <g key={`g${k}`}>
              <path d={`M-52,${-420 + k * 12} Q0,${-336 + k * 12} 52,${-420 + k * 12}`} fill="none" stroke="#E8D9B0" strokeWidth={2} />
              {Array.from({length: 11}, (_, i) => {
                const t = i / 10;
                const y0 = -420 + k * 12;
                const x = (1 - t) * (1 - t) * -52 + t * t * 52;
                const y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * (-336 + k * 12) + t * t * y0;
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r={5.2} fill="#FFF6E0" stroke="#D9C8A0" strokeWidth={1} />
                    <circle cx={x} cy={y} r={1.6} fill={C.gold} />
                  </g>
                );
              })}
            </g>
          ))}
          {who === 'ravan' && <path d={`M${-sw},-402 Q0,-424 ${sw},-402 L${sw},-374 Q0,-394 ${-sw},-374 Z`} fill={C.gold} stroke={C.goldS} strokeWidth={1.6} />}
          {(d.female) && <path d="M-44,-412 Q0,-376 44,-412" fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />}
          {who === 'surp' && <>
            <path d="M-50,-410 Q0,-346 50,-410" fill="none" stroke={C.gold} strokeWidth={13} strokeLinecap="round" />
            {[-30, -14, 0, 14, 30].map((px, i) => <circle key={i} cx={px} cy={-372 + Math.abs(px) * 0.42 - 8 * (1 - Math.abs(px) / 30)} r={4.6} fill={i % 2 ? '#2A9D8F' : '#C8372D'} />)}
          </>}
          {dupatta && <path d={dupatta} fill={C.garnet} stroke={darken(C.garnet, 0.35)} strokeWidth={1.8} strokeLinejoin="round" />}
          {pallu && <path d={pallu} fill={d.dhoti} stroke={darken(d.dhoti, 0.35)} strokeWidth={1.8} strokeLinejoin="round" />}
          {pallu && <path d={`M${sL[0] - 26},-236 Q${sL[0] - 4},-212 ${sL[0] + 12},-232`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />}

          {/* arms */}
          {(() => {
            const sleeve = kind === 'robe' ? d.top! : skin;
            const armW = who === 'ravan' ? 1.2 : who === 'lakshman' ? 1.06 : 1;
            return (
              <>
                <Limb pts={[sL, armL.e, armL.end]} ws={[32 * armW, 26 * armW, 18]} color={sleeve} />
                <Limb pts={[sR, armR.e, armR.end]} ws={[32 * armW, 26 * armW, 18]} color={sleeve} />
                {kind !== 'robe' && <Band a={sL} b={armL.e} t={0.42} w={30 * armW} dots thick={11} />}
                {kind !== 'robe' && <Band a={sR} b={armR.e} t={0.42} w={30 * armW} dots thick={11} />}
                <Band a={armL.e} b={armL.end} t={0.8} w={19} thick={6} />
                <Band a={armL.e} b={armL.end} t={0.68} w={20} thick={6} />
                <Band a={armR.e} b={armR.end} t={0.8} w={19} thick={6} />
                <Band a={armR.e} b={armR.end} t={0.68} w={20} thick={6} />
              </>
            );
          })()}
          {bow && (
            <g transform={`translate(${armL.end[0]} ${armL.end[1]})`}>
              <path d="M10,-190 Q-78,0 10,190" fill="none" stroke="#4A2A18" strokeWidth={14} strokeLinecap="round" />
              <path d="M10,-190 Q-78,0 10,190" fill="none" stroke="#7A4A2A" strokeWidth={9} strokeLinecap="round" />
              <path d="M10,-190 Q-78,0 10,190" fill="none" stroke={C.gold} strokeWidth={2.4} strokeDasharray="14 22" strokeLinecap="round" />
              <circle cx={10} cy={-190} r={8} fill={C.gold} stroke={C.goldS} strokeWidth={1.4} />
              <circle cx={10} cy={190} r={8} fill={C.gold} stroke={C.goldS} strokeWidth={1.4} />
              <path d="M10,-190 L10,190" stroke="#FFF4D8" strokeWidth={2.4} />
            </g>
          )}
          <Hand a={armL} side={-1} />
          <Hand a={armR} side={1} />
          <Head />
        </g>
      </g>
    </g>
  );
};

export {mix, rnd};
