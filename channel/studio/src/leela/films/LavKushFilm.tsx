// #69 Lav-Kush Ashwamedha film, Leela standard (id film-r-lav-kush).
// Title: Lav-Kush Ne Ashwamedha Ghoda Kyun Roka? | Valmiki Ramayan
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_D, INK, RED} from '../Figure';
import type {Char, Mood} from '../Figure';
import {CAST} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {
  AshramHut, BanyanTree, Chariot, Cloud, Defs, Dust, Fire, Flag, GoldTray, Ground,
  HangingDeepas, HangingStars, Hills, Orb, RouteMap, Spear, Stage, SunProp, Wheel, Yupa,
} from '../Set';
import {Ashva, type AshvaCoat, ElephantLanka, GoldenDeer} from '../Creatures';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import timeline from '../../../public/film-r-lav-kush/timeline.json';

const FPS = 30;
const OVER = 18; // 0.6 s smooth dissolve between transitions

export type Line = {
  id: string;
  part: string;
  scene: string;
  theme: string;
  say: string;
  cap: string;
  chant: boolean;
  start: number;
  end: number;
  next?: number;
  pic?: string;
  motif?: string;
  sfx?: string;
};

const LINES = timeline.lines as unknown as Line[];
const LAST_LINE = LINES[LINES.length - 1];
const SHOT_DUR: number = LAST_LINE.next ?? LAST_LINE.end;
export const STORY_END = SHOT_DUR;
export const STORY_END_FRAME = Math.round(STORY_END * FPS);
export const LAV_KUSH_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const fadeWindow = (lt: number, d: number, f = 0.35) =>
  Math.min(clamp01(lt / f), clamp01((d - lt) / f));

const SHLOKA_GLOSS: Record<string, string> = {
  '01.05': 'No honour shall you find for endless years, O hunter, for slaying one of a loving pair.',
  '04.02': 'Having arranged everything in full, the elder brother of Bharata loosed the black-spotted steed guarded by Lakshmana.',
  '08.04': 'If Kakutstha asks whose sons you are, say only that you are the disciples of Valmiki.',
  '08.10': 'Kusha and Lava did not accept the gold that was offered to them.',
  '09.04': 'The blessed Valmiki is the author of this poem, and he himself has arrived at this sacrifice.',
};

// ---------------------------------------------------------------- Custom Scene Props
const ShockwaveRings: React.FC<{x: number; y: number; t: number; col?: string}> = ({x, y, t, col = '#f6d68a'}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.85 + i * 0.33) % 1;
      return (
        <circle
          key={i}
          r={45 + p * 260}
          fill="none"
          stroke={col}
          strokeWidth={Math.max(1.5, 6 * (1 - p))}
          opacity={(1 - p) * 0.72}
        />
      );
    })}
  </g>
);

const ArrowStreak: React.FC<{x0: number; y0: number; x1: number; y1: number; p: number; col?: string}> = ({
  x0, y0, x1, y1, p, col = '#ffd875',
}) => {
  const cx = interpolate(p, [0, 1], [x0, x1]);
  const cy = interpolate(p, [0, 1], [y0, y1]);
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
      <line x1={-120} y1={0} x2={24} y2={0} stroke={col} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      <polygon points="24,0 8,-7 8,7" fill="#fff4cf" stroke={INK} strokeWidth={1.5} />
    </g>
  );
};

const HempKnotMacro: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const pull = Math.sin(t * 3) * 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-180} y={-280} width={360} height={560} rx={24} fill="#52321b" stroke={INK} strokeWidth={6} />
      {[-110, -40, 30, 100].map((bx, i) => (
        <path key={i} d={`M ${bx} -260 Q ${bx + (i % 2 ? 18 : -18)} 0 ${bx} 260`} fill="none" stroke="#311c0e" strokeWidth={6} opacity={0.5} />
      ))}
      <path d={`M -260 ${-16 + pull} Q 0 ${-36 + pull} 260 ${-16 + pull}`} fill="none" stroke="#c89a56" strokeWidth={28} strokeLinecap="round" />
      <path d={`M -260 ${16 - pull} Q 0 ${38 - pull} 260 ${16 - pull}`} fill="none" stroke="#a67a3b" strokeWidth={24} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={58} ry={44} fill="#d8ab64" stroke={INK} strokeWidth={5} />
      <path d="M -32 -16 L 32 16 M -32 16 L 32 -16" stroke="#7a5320" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const PalmScrollMacro: React.FC<{x: number; y: number; t: number; glow?: boolean}> = ({x, y, t, glow = true}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-300} y={-95} width={600} height={190} rx={18} fill="#ead49a" stroke={GOLD_D} strokeWidth={6} />
    <rect x={-328} y={-105} width={38} height={210} rx={12} fill="#8a5220" stroke={INK} strokeWidth={4} />
    <rect x={290} y={-105} width={38} height={210} rx={12} fill="#8a5220" stroke={INK} strokeWidth={4} />
    <text
      x={0}
      y={-18}
      textAnchor="middle"
      fontFamily="'Shobhika', 'Devanagari MT', serif"
      fontSize={38}
      fill={glow ? '#7a1f2b' : '#3a2010'}
      opacity={glow ? 0.8 + 0.2 * Math.sin(t * 3) : 0.9}
    >
      रामायणं महाकाव्यम्
    </text>
    <text x={0} y={36} textAnchor="middle" fontFamily="'Shobhika', 'Devanagari MT', serif" fontSize={30} fill="#5a3818">
      कुशीलवौ गायतः
    </text>
  </g>
);

const ThroneDais: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-44} width={420} height={44} rx={6} fill="#7a242c" stroke={GOLD} strokeWidth={4} />
    <rect x={-165} y={-88} width={330} height={44} rx={6} fill="#962c34" stroke={GOLD} strokeWidth={4} />
    <rect x={-96} y={-172} width={192} height={84} rx={10} fill="#5e161d" stroke={GOLD} strokeWidth={4.5} />
    <path d="M -98 -172 L -98 -295 Q 0 -345 98 -295 L 98 -172" fill="#461016" stroke={GOLD} strokeWidth={5} />
  </g>
);

const CrackedEarth: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={260 * p} ry={46 * p} fill="#ffdf7a" opacity={0.42 * p} />
    <path
      d={`M ${-220 * p} 6 L ${-90 * p} -12 L 0 8 L ${110 * p} -14 L ${230 * p} 10`}
      fill="none"
      stroke="#ffe58a"
      strokeWidth={7 * p}
      strokeLinecap="round"
    />
    <path
      d={`M ${-140 * p} -8 L ${-55 * p} 22 M ${40 * p} 4 L ${95 * p} 28`}
      fill="none"
      stroke="#ff9e2c"
      strokeWidth={4 * p}
      strokeLinecap="round"
    />
  </g>
);

const MandapPillars: React.FC<{y?: number}> = ({y = 920}) => (
  <g opacity={0.82}>
    {[190, 1730].map((px, i) => (
      <g key={i} transform={`translate(${px} ${y})`}>
        <rect x={-34} y={-680} width={68} height={680} fill="#5e361c" stroke={INK} strokeWidth={4} />
        <rect x={-46} y={-696} width={92} height={24} rx={4} fill={GOLD_D} stroke={INK} strokeWidth={3} />
        <rect x={-44} y={-24} width={88} height={24} rx={4} fill={GOLD_D} stroke={INK} strokeWidth={3} />
      </g>
    ))}
    <path d="M 190 245 Q 960 325 1730 245" fill="none" stroke="#d97724" strokeWidth={14} strokeDasharray="12 14" opacity={0.75} />
  </g>
);

// ---------------------------------------------------------------- Shot Spec Types
type ActorCfg = {
  id: keyof typeof CAST;
  x: number;
  x1?: number;
  y?: number;
  y1?: number;
  s?: number;
  dir?: 1 | -1;
  pose?: PoseRef;
  moves?: Move[];
  mood?: Mood;
  dim?: number;
  talk?: number;
  tear?: number;
  itemR?: Char['itemR'];
  halo?: boolean;
};

type PropId =
  | 'banyanR'
  | 'banyanL'
  | 'banyanC'
  | 'hutL'
  | 'hutR'
  | 'hutC'
  | 'fireC'
  | 'fireL'
  | 'fireR'
  | 'yupa'
  | 'mandap'
  | 'deepas'
  | 'flags'
  | 'spearsL'
  | 'daisR'
  | 'daisL'
  | 'daisC'
  | 'chariotL'
  | 'chariotLock'
  | 'goldTrayC'
  | 'goldTrayR'
  | 'ashvaC'
  | 'ashvaL'
  | 'ashvaR'
  | 'ashvaWalk'
  | 'ashvaPlateMacro'
  | 'deer'
  | 'elephant'
  | 'map'
  | 'knotMacro'
  | 'scrollMacro'
  | 'arrowVolley'
  | 'arrowFreeze'
  | 'shockC'
  | 'crackedEarth'
  | 'curtainsClose'
  | 'orbSitaFire'
  | 'orbPalace'
  | 'orbKings'
  | 'orbArmy'
  | 'orbValmiki'
  | 'orbSitaYoung'
  | 'orbBoysPlay'
  | 'orbSitaMist'
  | 'orbAshram';

type ShotSpec = {
  theme?: ThemeId;
  cam?: {z0: number; z1: number; px0?: number; px1?: number; py0?: number; py1?: number; fx?: number; fy?: number};
  actors: ActorCfg[];
  props?: PropId[];
  overlay?: string;
  spotlight?: boolean;
  shakeAt?: number;
};

const M = {
  sit: (p: PoseRef = 'sitCross'): PoseRef => p,
  throne: (): PoseRef => 'sitThrone',
  kneel: (): PoseRef => 'kneelUp',
};

const ACT = {
  captain: (x: number, pose: PoseRef = 'hold', dir: 1 | -1 = 1): ActorCfg => ({
    id: 'ayodhyaCaptain', x, s: 1.0, dir, pose, mood: 'angry',
  }),
  sol1: (x: number, pose: PoseRef = 'hold', dir: 1 | -1 = 1, s = 0.96): ActorCfg => ({
    id: 'ayodhyaSoldier1', x, s, dir, pose, mood: 'angry',
  }),
  sol2: (x: number, pose: PoseRef = 'hold', dir: 1 | -1 = 1, s = 0.96): ActorCfg => ({
    id: 'ayodhyaSoldier2', x, s, dir, pose, mood: 'calm',
  }),
  lav: (x: number, opts: Partial<ActorCfg> = {}): ActorCfg => ({
    id: 'lav', x, s: 0.92, dir: -1, pose: 'stand', mood: 'calm', ...opts,
  }),
  kush: (x: number, opts: Partial<ActorCfg> = {}): ActorCfg => ({
    id: 'kush', x, s: 0.92, dir: -1, pose: 'stand', mood: 'calm', ...opts,
  }),
  rama: (x: number, opts: Partial<ActorCfg> = {}): ActorCfg => ({
    id: 'ramaKing', x, s: 1.02, dir: -1, pose: M.throne(), mood: 'calm', ...opts,
  }),
  valmiki: (x: number, opts: Partial<ActorCfg> = {}): ActorCfg => ({
    id: 'valmiki', x, s: 1.0, dir: 1, pose: 'sitCross', mood: 'calm', ...opts,
  }),
};

const SHOT_SPECS: Record<string, ShotSpec> = {
  // ch01: Hook (0.35 - 26.33 s)
  '01.01': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.04},
    shakeAt: 0.1,
    overlay: 'तलवारें खिंच चुकी थीं',
    props: ['banyanR', 'spearsL'],
    actors: [
      ACT.sol1(230, 'hold', 1, 0.92),
      ACT.sol2(380, 'hold', 1, 0.92),
      ACT.captain(540, 'hold', 1),
      ACT.lav(1350, {dim: 0.34, pose: 'stand', dir: -1}),
      ACT.kush(1510, {dim: 0.34, pose: 'stand', dir: -1}),
    ],
  },
  '01.02': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'अग्नि से बेदाग़',
    props: ['banyanR', 'orbSitaFire'],
    actors: [
      ACT.lav(1360, {dim: 0.34, pose: 'stand', dir: -1}),
      ACT.kush(1520, {dim: 0.34, pose: 'stand', dir: -1}),
    ],
  },
  '01.03': {
    theme: 'forest',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'दो छोटे बालक',
    props: ['banyanR', 'spearsL'],
    actors: [
      ACT.sol1(210, 'hold', 1, 0.9),
      ACT.sol2(360, 'hold', 1, 0.9),
      ACT.captain(520, 'point', 1),
      ACT.lav(1360, {dim: 0.34, pose: 'stand', dir: -1}),
      ACT.kush(1520, {dim: 0.34, pose: 'stand', dir: -1}),
    ],
  },
  '01.04': {
    theme: 'forest',
    cam: {z0: 1.12, z1: 1.2, fy: 780},
    overlay: 'हाथ खाली थे',
    props: ['banyanR'],
    actors: [
      ACT.lav(840, {dim: 0.36, pose: 'stand', dir: -1, s: 1.25, itemR: 'none'}),
      ACT.kush(1080, {dim: 0.36, pose: 'stand', dir: -1, s: 1.25, itemR: 'none'}),
    ],
  },
  '01.05': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.05},
    props: ['banyanR'],
    actors: [
      ACT.valmiki(520, {pose: 'sitCross', dir: 1, dim: 0.55}),
      ACT.lav(1290, {dim: 0.36, pose: 'fold', dir: -1}),
      ACT.kush(1460, {dim: 0.36, pose: 'fold', dir: -1}),
    ],
  },
  '01.06': {
    theme: 'forest',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.18, fx: 960, fy: 610},
    overlay: 'निडर सच',
    props: ['banyanR'],
    actors: [
      ACT.lav(960, {dim: 0.38, pose: 'stand', dir: -1, s: 1.38, halo: true}),
    ],
  },
  '01.07': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'ये हैं कौन?',
    props: ['banyanR'],
    actors: [
      ACT.captain(560, 'point', 1),
      ACT.lav(1320, {dim: 0.36, pose: 'stand', dir: -1}),
      ACT.kush(1490, {dim: 0.36, pose: 'stand', dir: -1}),
    ],
  },

  // ch02: Ashram (26.33 - 69.95 s)
  '02.01': {
    theme: 'love',
    cam: {z0: 0.98, z1: 1.04},
    overlay: 'वाल्मीकि के शिष्य',
    props: ['banyanC', 'hutL'],
    actors: [
      ACT.lav(860, {pose: 'stand', dir: 1, mood: 'smile'}),
      ACT.kush(1060, {pose: 'stand', dir: -1, mood: 'smile'}),
    ],
  },
  '02.02': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05, px0: -18, px1: 20},
    props: ['hutL', 'fireC'],
    actors: [
      {id: 'ascetic1', x: 760, s: 0.88, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'ascetic2', x: 1180, s: 0.88, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '02.02a': {
    theme: 'love',
    cam: {z0: 1.04, z1: 1.12, fx: 960, fy: 740},
    overlay: 'शांत आश्रम',
    props: ['hutC', 'fireR'],
    actors: [
      {id: 'ascetic1', x: 1280, s: 0.86, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '02.02b': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06, px0: -25, px1: 25},
    overlay: 'मंत्र और धनुष',
    props: ['fireR', 'banyanL'],
    actors: [
      {id: 'ascetic1', x: 520, s: 0.94, dir: 1, pose: 'bow', mood: 'calm', itemR: 'bow'},
      {id: 'ascetic2', x: 740, s: 0.94, dir: 1, pose: 'bow', mood: 'calm', itemR: 'bow'},
    ],
  },
  '02.03': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'महर्षि वाल्मीकि',
    props: ['banyanC'],
    actors: [
      ACT.valmiki(680, {pose: 'sitCross', dir: 1, mood: 'smile'}),
      {id: 'ascetic1', x: 1160, s: 0.9, dir: -1, pose: 'sitCross', mood: 'calm'},
      {id: 'ascetic2', x: 1350, s: 0.9, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '02.04': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05, px0: 18, px1: -18},
    overlay: 'पहचान गुप्त',
    props: ['hutL'],
    actors: [
      ACT.lav(1220, {x1: 980, dir: -1, moves: [{at: 0, pose: 'walk'}, {at: 70, pose: 'stand'}]}),
      ACT.kush(1400, {x1: 1160, dir: -1, moves: [{at: 0, pose: 'walk'}, {at: 70, pose: 'stand'}]}),
    ],
  },
  '02.05': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    props: ['banyanL'],
    actors: [
      ACT.valmiki(640, {x1: 760, dir: 1, pose: 'walk'}),
      ACT.lav(940, {x1: 1060, dir: 1, pose: 'walk', mood: 'smile'}),
      ACT.kush(1120, {x1: 1240, dir: 1, pose: 'walk', mood: 'smile'}),
    ],
  },
  '02.05a': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'धनुष और संगीत',
    props: ['banyanC'],
    actors: [
      ACT.lav(720, {pose: 'bow', dir: 1, mood: 'smile'}),
      ACT.kush(1180, {pose: 'veena', dir: -1, mood: 'smile', itemR: 'veena'}),
    ],
  },
  '02.05b': {
    theme: 'love',
    cam: {z0: 1.05, z1: 0.98},
    overlay: 'हिरण भी ठहरे',
    props: ['banyanR', 'deer'],
    actors: [
      ACT.lav(640, {pose: 'veena', dir: 1, mood: 'smile', itemR: 'veena'}),
      ACT.kush(840, {pose: 'stand', dir: 1, mood: 'smile', itemR: 'none'}),
    ],
  },
  '02.06': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'अमर कथा',
    props: ['hutL'],
    actors: [
      ACT.valmiki(620, {pose: 'sitCross', dir: 1, mood: 'calm'}),
      ACT.lav(1120, {pose: 'sitCross', dir: -1, mood: 'smile', itemR: 'none'}),
      ACT.kush(1320, {pose: 'sitCross', dir: -1, mood: 'smile', itemR: 'none'}),
    ],
  },
  '02.06a': {
    theme: 'love',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'नायक से अनजान',
    props: ['orbPalace'],
    actors: [
      ACT.lav(680, {pose: 'sitCross', dir: 1, mood: 'wonder', s: 1.12, itemR: 'none'}),
    ],
  },
  '02.07': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'घोड़ा कैसे पहुँचा?',
    props: ['map'],
    actors: [],
  },

  // ch03: Ayodhya Yajna & Horse Departure (69.95 - 109.63 s)
  '03.01': {
    theme: 'talk',
    cam: {z0: 0.98, z1: 1.06},
    overlay: 'अश्वमेध यज्ञ',
    props: ['deepas', 'mandap', 'daisC'],
    actors: [
      {id: 'vasishtha', x: 380, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 560, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      ACT.rama(960, {y: 832, pose: 'sitThrone', dir: 1, mood: 'calm'}),
      {id: 'king1', x: 1360, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
      {id: 'king2', x: 1540, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '03.01a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'सोने का स्तंभ',
    props: ['deepas', 'yupa', 'fireC'],
    actors: [
      {id: 'pandit1', x: 640, s: 0.95, dir: 1, pose: 'stand', mood: 'calm', itemR: 'conch'},
      {id: 'pandit2', x: 1280, s: 0.95, dir: -1, pose: 'stand', mood: 'smile', itemR: 'conch'},
    ],
  },
  '03.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05, px0: -20, px1: 20},
    overlay: 'नैमिष वन',
    props: ['yupa', 'flags'],
    actors: [
      {id: 'lakshmana', x: 560, s: 1.0, dir: 1, pose: 'point', mood: 'calm'},
      ACT.sol1(1180, 'stand', -1, 0.92),
      ACT.sol2(1380, 'stand', -1, 0.92),
    ],
  },
  '03.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'यज्ञ का नियम',
    props: ['map'],
    actors: [],
  },
  '03.03a': {
    theme: 'talk',
    cam: {z0: 1.15, z1: 1.25, fx: 1080, fy: 520},
    overlay: 'स्वर्ण-पत्र',
    props: ['ashvaPlateMacro'],
    actors: [],
  },
  '03.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'झुको या युद्ध',
    props: ['orbKings', 'ashvaL'],
    actors: [
      {id: 'king1', x: 1320, s: 0.98, dir: -1, pose: 'hold', mood: 'angry', itemR: 'sword'},
      {id: 'king2', x: 1510, s: 0.98, dir: -1, pose: 'hold', mood: 'angry', itemR: 'spear'},
    ],
  },
  '03.05': {
    theme: 'talk',
    cam: {z0: 0.98, z1: 1.04, px0: -22, px1: 22},
    overlay: 'विशाल सेना',
    props: ['flags', 'ashvaWalk'],
    actors: [
      ACT.sol1(420, 'walk', 1, 0.94),
      ACT.sol2(600, 'walk', 1, 0.94),
      ACT.captain(780, 'walk', 1),
    ],
  },
  '03.05a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['flags'],
    actors: [
      ACT.captain(520, 'stand', 1),
      {id: 'king1', x: 1180, s: 0.96, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'king2', x: 1380, s: 0.96, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '03.05b': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'सब झुकते गए',
    props: ['flags'],
    actors: [
      {id: 'king1', x: 680, s: 0.96, dir: 1, pose: 'kneelUp', mood: 'calm'},
      {id: 'king2', x: 1120, s: 0.96, dir: -1, pose: 'kneelUp', mood: 'calm'},
    ],
  },
  '03.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'आश्रम के द्वार',
    props: ['hutR', 'banyanR'],
    actors: [
      ACT.sol1(460, 'walk', 1, 0.92),
    ],
  },
  '03.08': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.15, fx: 720, fy: 600},
    overlay: 'किसका पहरा?',
    props: ['ashvaR'],
    actors: [
      {id: 'lakshmana', x: 720, s: 1.25, dir: 1, pose: 'hold', mood: 'angry', itemR: 'sword'},
    ],
  },

  // ch04: Lakshmana, Shloka #2 & Journey (109.63 - 161.28 s)
  '04.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'लक्ष्मण को पहरा',
    props: ['yupa', 'ashvaC'],
    actors: [
      ACT.rama(540, {pose: 'bless', dir: 1, mood: 'calm'}),
      {id: 'lakshmana', x: 1360, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '04.02': {
    // 8.95 s -> 2-stage: ShlokaCard first, then Ashva walks out gate
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['yupa', 'ashvaWalk'],
    actors: [
      {id: 'lakshmana', x: 520, x1: 680, s: 0.96, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '04.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'देश-देश में',
    props: ['map', 'ashvaWalk'],
    actors: [
      {id: 'lakshmana', x: 480, x1: 620, s: 0.85, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '04.04': {
    theme: 'divine',
    cam: {z0: 0.98, z1: 1.08},
    overlay: 'आगे शत्रुघ्न',
    props: ['flags'],
    actors: [
      ACT.sol1(380, 'walk', 1, 0.9),
      ACT.sol2(540, 'walk', 1, 0.9),
      {id: 'shatrughna', x: 1080, s: 1.12, dir: 1, pose: 'hold', mood: 'angry', itemR: 'sword'},
    ],
  },
  '04.04a': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08, px0: -18, px1: 18},
    overlay: 'धरती काँपी',
    props: ['chariotL', 'flags'],
    actors: [
      {id: 'shatrughna', x: 640, y: 785, s: 0.88, dir: 1, pose: 'hold', mood: 'angry', itemR: 'sword'},
    ],
  },
  '04.04b': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'रास्ते शांत',
    props: ['map'],
    actors: [],
  },
  '04.05': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'राम का राज्य',
    props: ['ashvaWalk', 'flags'],
    actors: [
      {id: 'lakshmana', x: 520, s: 0.95, dir: 1, pose: 'stand', mood: 'smile'},
    ],
  },
  '04.05a': {
    theme: 'divine',
    cam: {z0: 1.08, z1: 1.18},
    overlay: 'पत्थर चमके',
    props: ['yupa', 'ashvaC'],
    actors: [],
  },
  '04.05b': {
    // 6.30 s -> 2-stage: guards step aside, then RouteMap extends
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'बिना लड़े जीत',
    props: ['flags', 'ashvaR'],
    actors: [
      {id: 'king1', x: 520, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'king2', x: 700, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '04.06': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'घने वन में',
    props: ['banyanR', 'ashvaWalk'],
    actors: [],
  },
  '04.07': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'हाथ न लगाए!',
    props: ['banyanR'],
    actors: [
      {id: 'lakshmana', x: 560, s: 1.0, dir: 1, pose: 'point', mood: 'angry', talk: 1},
      {id: 'ascetic1', x: 1220, s: 0.94, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'ascetic2', x: 1400, s: 0.94, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '04.07a': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'तपस्वी हटे',
    props: ['banyanL', 'ashvaC'],
    actors: [
      {id: 'ascetic1', x: 340, x1: 240, s: 0.9, dir: 1, pose: 'walk', mood: 'calm'},
      {id: 'ascetic2', x: 480, x1: 380, s: 0.9, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '04.08': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'बालक क्या करेंगे?',
    props: ['banyanR', 'ashvaL'],
    actors: [
      ACT.lav(1240, {pose: 'stand', dir: -1, mood: 'wonder'}),
      ACT.kush(1420, {pose: 'stand', dir: -1, mood: 'smile'}),
    ],
  },

  // ch05: Horse Tied + Sita Reveal (161.28 - 209.47 s)
  '05.00': {
    theme: 'forest',
    cam: {z0: 0.98, z1: 1.04},
    overlay: 'आँगन में घोड़ा',
    props: ['hutL', 'banyanR', 'ashvaWalk'],
    actors: [],
  },
  '05.01': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'लगाम थामी',
    props: ['banyanR', 'ashvaL'],
    actors: [
      ACT.lav(1160, {x1: 1030, pose: 'hold', dir: -1, mood: 'smile', itemR: 'none'}),
    ],
  },
  '05.02': {
    theme: 'forest',
    cam: {z0: 1.05, z1: 1.14},
    overlay: 'पेड़ से बाँधा',
    props: ['knotMacro'],
    actors: [],
  },
  '05.02a': {
    theme: 'forest',
    cam: {z0: 1.12, z1: 1.02},
    overlay: 'ज़रा न डरे',
    props: ['ashvaPlateMacro'],
    actors: [
      ACT.lav(520, {pose: 'proud', dir: 1, mood: 'calm'}),
      ACT.kush(1400, {pose: 'proud', dir: -1, mood: 'calm'}),
    ],
  },
  '05.02b': {
    theme: 'forest',
    cam: {z0: 1.08, z1: 1.14},
    overlay: 'गाँठ पक्की',
    props: ['knotMacro'],
    actors: [],
  },
  '05.03': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.09},
    overlay: 'बिना पूछे नहीं!',
    props: ['banyanR', 'ashvaL'],
    actors: [
      ACT.kush(920, {pose: 'point', dir: 1, mood: 'angry', talk: 1, itemR: 'none'}),
      ACT.lav(1280, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '05.04': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.06},
    props: ['banyanR', 'ashvaL'],
    actors: [
      ACT.kush(1180, {pose: 'proud', dir: -1, mood: 'smile', itemR: 'none'}),
      ACT.lav(1360, {pose: 'stand', dir: -1, mood: 'smile'}),
    ],
  },
  '05.05': {
    theme: 'forest',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16, fx: 620, fy: 600},
    overlay: 'माँ सीता',
    props: ['hutL'],
    actors: [
      {id: 'sita', x: 620, s: 1.18, dir: 1, pose: 'stand', mood: 'sad'},
    ],
  },
  '05.05a': {
    theme: 'forest',
    cam: {z0: 1.08, z1: 0.99},
    overlay: 'सीता के बेटे',
    props: ['hutL', 'banyanR'],
    actors: [
      {id: 'sita', x: 460, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
      ACT.lav(1180, {pose: 'stand', dir: -1, mood: 'smile'}),
      ACT.kush(1360, {pose: 'stand', dir: -1, mood: 'smile'}),
    ],
  },
  '05.05b': {
    theme: 'forest',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.14, fx: 960, fy: 640},
    overlay: 'वन में छोड़ा',
    props: ['hutC'],
    actors: [
      {id: 'sita', x: 960, s: 1.2, dir: -1, pose: 'sitCross', mood: 'sad', tear: 0.4},
    ],
  },
  '05.05c': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'यज्ञ के सामने',
    props: ['hutL', 'banyanR', 'ashvaR'],
    actors: [
      ACT.lav(860, {pose: 'proud', dir: -1, mood: 'calm'}),
      ACT.kush(1040, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '05.06': {
    theme: 'forest',
    cam: {z0: 0.98, z1: 1.04, px0: -18, px1: 18},
    overlay: 'ढलता सूरज',
    props: ['banyanR', 'ashvaC'],
    actors: [],
  },
  '05.06a': {
    theme: 'forest',
    cam: {z0: 1.02, z1: 1.06},
    overlay: 'एक पल',
    props: ['hutL', 'ashvaC'],
    actors: [],
  },
  '05.07': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'बस साँसें',
    props: ['banyanR', 'ashvaC'],
    actors: [],
  },
  '05.08': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'सेना क्या करेगी?',
    props: ['orbArmy', 'banyanR'],
    actors: [
      ACT.lav(1280, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1440, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },

  // ch06: Shatrughna Battle & Re-Hook (209.47 - 268.94 s)
  '06.01': {
    theme: 'war',
    cam: {z0: 0.98, z1: 1.05},
    overlay: 'शत्रुघ्न की सेना',
    props: ['chariotL', 'flags'],
    actors: [
      {id: 'shatrughna', x: 640, y: 785, s: 0.88, dir: 1, pose: 'hold', mood: 'angry', itemR: 'sword'},
      ACT.sol1(1180, 'walk', 1, 0.94),
      ACT.sol2(1380, 'walk', 1, 0.94),
    ],
  },
  '06.01a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.09},
    shakeAt: 0.15,
    overlay: 'वन गूँज उठा',
    props: ['elephant', 'flags'],
    actors: [
      ACT.sol1(1220, 'hold', 1, 0.94),
      ACT.sol2(1420, 'hold', 1, 0.94),
    ],
  },
  '06.02': {
    theme: 'war',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.1, fx: 840, fy: 660},
    shakeAt: 0.2,
    overlay: 'तलवार उठी',
    props: ['flags'],
    actors: [
      {id: 'shatrughna', x: 840, s: 1.15, dir: 1, pose: 'hold', mood: 'angry', itemR: 'sword'},
    ],
  },
  '06.02a': {
    theme: 'war',
    cam: {z0: 1.06, z1: 1.0},
    overlay: 'दो छोटे बालक?',
    props: ['banyanR'],
    actors: [
      {id: 'shatrughna', x: 560, s: 1.05, dir: 1, pose: 'stand', mood: 'wonder', itemR: 'sword'},
      ACT.lav(1320, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1490, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '06.03': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'अभी छोड़ दो',
    props: ['banyanR'],
    actors: [
      {id: 'shatrughna', x: 580, s: 1.04, dir: 1, pose: 'point', mood: 'angry', talk: 1, itemR: 'sword'},
      ACT.lav(1300, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1470, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '06.04': {
    theme: 'war',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.16, fx: 960, fy: 620},
    overlay: 'लव शांत रहा',
    props: ['banyanR'],
    actors: [
      ACT.lav(960, {s: 1.35, pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '06.05': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.1},
    overlay: 'कोई नहीं ले जाएगा',
    props: ['banyanR'],
    actors: [
      {id: 'shatrughna', x: 640, s: 1.06, dir: 1, pose: 'hold', mood: 'angry', itemR: 'sword'},
      ACT.lav(1260, {s: 1.0, pose: 'proud', dir: -1, mood: 'calm', talk: 1}),
    ],
  },
  '06.06': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.05, px0: -18, px1: 18},
    overlay: 'सैनिक हैरान',
    props: ['spearsL'],
    actors: [
      ACT.sol1(520, 'stand', 1, 0.95),
      ACT.sol2(880, 'think', -1, 0.95),
      ACT.captain(1280, 'stand', -1),
    ],
  },
  '06.07': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'मत टकराओ',
    props: ['banyanR'],
    actors: [
      {id: 'shatrughna', x: 580, s: 1.04, dir: 1, pose: 'bless', mood: 'angry', talk: 1},
      ACT.lav(1320, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1490, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '06.07a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.03},
    overlay: 'कोई नहीं हिला',
    props: ['spearsL'],
    actors: [
      ACT.sol1(420, 'stand', 1, 0.94),
      ACT.sol2(640, 'stand', 1, 0.94),
      ACT.captain(860, 'stand', 1),
    ],
  },
  '06.08': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.08},
    shakeAt: 0.1,
    overlay: 'पहला तीर',
    props: ['arrowVolley', 'shockC'],
    actors: [
      ACT.lav(1420, {pose: 'bow', dir: -1, mood: 'angry'}),
    ],
  },
  '06.08a': {
    theme: 'war',
    cam: {z0: 1.04, z1: 1.16},
    overlay: 'हवा थम गई',
    props: ['arrowFreeze', 'shockC'],
    actors: [],
  },
  '06.09': {
    theme: 'war',
    cam: {z0: 1.06, z1: 0.98},
    shakeAt: 0.15,
    overlay: 'तीरों की बौछार',
    props: ['arrowVolley'],
    actors: [
      ACT.sol1(420, 'kneelUp', 1, 0.94),
      ACT.sol2(640, 'kneelUp', 1, 0.94),
      ACT.captain(880, 'hold', 1),
    ],
  },
  '06.09a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'रथ थम गए',
    props: ['chariotLock', 'shockC'],
    actors: [
      ACT.lav(1260, {pose: 'bow', dir: -1, mood: 'angry'}),
      ACT.kush(1460, {pose: 'bow', dir: -1, mood: 'angry'}),
    ],
  },
  '06.09b': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.05, px0: -18, px1: 18},
    overlay: 'घुटनों पर योद्धा',
    props: ['spearsL'],
    actors: [
      ACT.sol1(460, 'kneelUp', 1, 0.94),
      ACT.sol2(740, 'kneelUp', 1, 0.94),
      ACT.captain(1040, 'kneelUp', 1),
    ],
  },
  '06.10': {
    theme: 'war',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16, fx: 720, fy: 600},
    overlay: 'तलवार झुक गई',
    props: ['flags'],
    actors: [
      {id: 'shatrughna', x: 720, s: 1.24, dir: 1, pose: 'stand', mood: 'sad', itemR: 'sword'},
    ],
  },
  '06.10a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.04},
    overlay: 'सन्नाटा',
    props: ['banyanR'],
    actors: [],
  },
  '06.11': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'खबर श्रीराम तक',
    props: ['map', 'ashvaWalk'],
    actors: [],
  },
  '06.12': {
    theme: 'war',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'क्या राम आएँगे?',
    props: ['banyanR'],
    actors: [
      ACT.lav(1260, {pose: 'stand', dir: -1, mood: 'wonder'}),
      ACT.kush(1440, {pose: 'stand', dir: -1, mood: 'wonder'}),
    ],
  },

  // ch07: Valmiki Arrives & Journey to Naimisha (268.94 - 309.63 s)
  '07.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'वाल्मीकि आए',
    props: ['banyanR'],
    actors: [
      ACT.valmiki(640, {x1: 760, pose: 'walk', dir: 1}),
      {id: 'ascetic1', x: 420, x1: 520, s: 0.9, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '07.01a': {
    // 7.05 s -> 2-stage: Valmiki scans, then pans to tied Ashva
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, px0: -32, px1: 32},
    overlay: 'सब समझ गए',
    props: ['banyanR', 'ashvaR'],
    actors: [
      ACT.valmiki(560, {pose: 'stand', dir: 1, mood: 'calm'}),
    ],
  },
  '07.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['banyanR', 'ashvaL'],
    actors: [
      ACT.valmiki(620, {pose: 'stand', dir: 1, mood: 'calm'}),
      ACT.lav(1280, {pose: 'fold', dir: -1}),
      ACT.kush(1460, {pose: 'fold', dir: -1}),
    ],
  },
  '07.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.09},
    overlay: 'कंधों पर हाथ',
    props: ['banyanC'],
    actors: [
      ACT.valmiki(720, {pose: 'kneelUp', dir: 1, mood: 'smile'}),
      ACT.lav(1080, {pose: 'stand', dir: -1, mood: 'smile', itemR: 'none'}),
      ACT.kush(1260, {pose: 'stand', dir: -1, mood: 'smile', itemR: 'none'}),
    ],
  },
  '07.03a': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'कोई कठोर शब्द नहीं',
    props: ['banyanR', 'ashvaR'],
    actors: [
      ACT.valmiki(620, {pose: 'bless', dir: 1, mood: 'smile'}),
      {id: 'ascetic1', x: 1120, s: 0.9, dir: 1, pose: 'hold', mood: 'calm'},
    ],
  },
  '07.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'कथा के सुर',
    props: ['banyanL'],
    actors: [
      ACT.valmiki(640, {x1: 740, pose: 'walk', dir: 1, mood: 'smile'}),
      ACT.lav(980, {x1: 1080, pose: 'walk', dir: 1, mood: 'smile', itemR: 'none'}),
      ACT.kush(1180, {x1: 1280, pose: 'walk', dir: 1, mood: 'smile', itemR: 'veena'}),
    ],
  },
  '07.04a': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.1},
    overlay: 'राम की ही कथा',
    props: ['scrollMacro'],
    actors: [],
  },
  '07.05': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'नैमिष चलो',
    props: ['banyanL'],
    actors: [
      ACT.valmiki(560, {pose: 'point', dir: 1, mood: 'calm'}),
      ACT.lav(1120, {pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1300, {pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '07.06': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'लंबा रास्ता',
    props: ['banyanL'],
    actors: [
      ACT.valmiki(720, {x1: 920, s: 0.86, pose: 'walk', dir: 1}),
      ACT.lav(920, {x1: 1120, s: 0.8, pose: 'walk', dir: 1, itemR: 'none'}),
      ACT.kush(1080, {x1: 1280, s: 0.8, pose: 'walk', dir: 1, itemR: 'none'}),
    ],
  },
  '07.07': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, py0: -14, py1: 14},
    props: ['banyanC'],
    actors: [],
  },
  '07.08': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16, fx: 960, fy: 620},
    overlay: 'वे क्या कहेंगे?',
    props: ['banyanL'],
    actors: [
      ACT.lav(960, {s: 1.3, pose: 'stand', dir: -1, mood: 'wonder', itemR: 'none'}),
    ],
  },

  // ch08: Naimisha Assembly & Gold Refusal (309.63 - 381.49 s)
  '08.02': {
    // 7.16 s -> 2-stage: wide hall, then push to Rama on throne
    theme: 'divine',
    cam: {z0: 0.98, z1: 1.1},
    overlay: 'नैमिष सभा',
    props: ['mandap', 'deepas', 'yupa', 'daisR', 'fireC'],
    actors: [
      {id: 'vasishtha', x: 340, s: 0.88, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king1', x: 520, s: 0.88, dir: 1, pose: 'sitCross', mood: 'calm'},
      ACT.lav(780, {x1: 880, pose: 'walk', dir: 1, itemR: 'none'}),
      ACT.kush(960, {x1: 1060, pose: 'walk', dir: 1, itemR: 'none'}),
      ACT.rama(1440, {y: 832, pose: 'sitThrone', dir: -1, mood: 'calm'}),
    ],
  },
  '08.03': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'आख़िरी सीख',
    props: ['mandap'],
    actors: [
      ACT.valmiki(720, {pose: 'bless', dir: 1, mood: 'calm'}),
      ACT.lav(1140, {pose: 'fold', dir: -1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1320, {pose: 'fold', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '08.04': {
    // 8.94 s -> 2-stage: ShlokaCard over Valmiki & boys by Fire
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    props: ['mandap', 'fireC'],
    actors: [
      ACT.valmiki(580, {pose: 'sitCross', dir: 1, mood: 'calm'}),
      ACT.lav(1220, {pose: 'fold', dir: -1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1400, {pose: 'fold', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '08.05': {
    // 7.67 s -> 2-stage: boys bow, then push to palm-leaf scroll
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.12},
    overlay: 'कथा का पत्र',
    props: ['mandap', 'fireL'],
    actors: [
      ACT.lav(840, {pose: 'hold', dir: 1, mood: 'calm', itemR: 'book'}),
      ACT.kush(1080, {pose: 'fold', dir: 1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '08.05a': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 0.99},
    overlay: 'वीणा के तार',
    props: ['mandap', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 340, s: 0.88, dir: 1, pose: 'sitCross', mood: 'wonder'},
      ACT.lav(820, {pose: 'veena', dir: 1, mood: 'smile', itemR: 'veena'}),
      ACT.kush(1060, {pose: 'stand', dir: -1, mood: 'smile', itemR: 'none'}),
      {id: 'king1', x: 1520, s: 0.88, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '08.06': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'आश्रम की कथा',
    props: ['mandap', 'orbValmiki'],
    actors: [
      ACT.lav(1220, {pose: 'veena', dir: -1, mood: 'smile', itemR: 'veena'}),
      ACT.kush(1420, {pose: 'stand', dir: -1, mood: 'smile', itemR: 'none'}),
    ],
  },
  '08.06a': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05, px0: -18, px1: 18},
    overlay: 'सब मौन',
    props: ['mandap', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 420, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 760, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king1', x: 1140, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
      {id: 'king2', x: 1480, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '08.06b': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16, fx: 960, fy: 640},
    overlay: 'आँखें भर आईं',
    props: ['mandap'],
    actors: [
      {id: 'vasishtha', x: 960, s: 1.24, dir: 1, pose: 'sitCross', mood: 'sad', tear: 0.5},
    ],
  },
  '08.08': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['mandap', 'deepas'],
    actors: [
      {id: 'king1', x: 420, s: 0.9, dir: 1, pose: 'sitCross', mood: 'calm'},
      ACT.lav(880, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'book'}),
      ACT.kush(1060, {pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
      {id: 'king2', x: 1500, s: 0.9, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '08.09': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'सोने की भेंट',
    props: ['mandap', 'daisR', 'goldTrayC'],
    actors: [
      ACT.rama(1440, {y: 832, pose: 'sitThrone', dir: -1, mood: 'smile'}),
      {id: 'servant1', x: 1080, s: 0.96, dir: -1, pose: 'hold', mood: 'calm'},
      ACT.lav(520, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '08.09a': {
    // 10.12 s -> 2-stage: servant steps up, then push to GoldTray & refusal
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.1},
    overlay: 'सोने का थाल',
    props: ['mandap', 'goldTrayC'],
    actors: [
      ACT.lav(540, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.kush(720, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      {id: 'servant1', x: 1380, x1: 1200, s: 0.98, dir: -1, pose: 'kneelUp', mood: 'calm'},
    ],
  },
  '08.10': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.06},
    props: ['mandap', 'goldTrayC'],
    actors: [
      ACT.lav(640, {pose: 'fold', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1280, {pose: 'fold', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '08.11': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'सोने का क्या करें?',
    props: ['mandap', 'goldTrayC'],
    actors: [
      ACT.lav(680, {pose: 'stand', dir: 1, mood: 'wonder', talk: 1, itemR: 'none'}),
      ACT.kush(1240, {pose: 'stand', dir: -1, mood: 'wonder', itemR: 'none'}),
    ],
  },
  '08.12': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.15, fx: 1360, fy: 540},
    overlay: 'सीधा सवाल',
    props: ['mandap', 'daisR'],
    actors: [
      ACT.rama(1360, {y: 832, pose: 'sitThrone', dir: -1, mood: 'calm'}),
      ACT.lav(540, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
    ],
  },

  // ch09: Identity Question & Realization (381.49 - 427.99 s)
  '09.02': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 960, fy: 560},
    overlay: 'किसने रची?',
    props: ['deepas', 'daisC'],
    actors: [
      ACT.rama(960, {y: 832, s: 1.24, pose: 'sitThrone', dir: -1, mood: 'calm', talk: 1}),
    ],
  },
  '09.03': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'महर्षि वाल्मीकि',
    props: ['mandap', 'deepas'],
    actors: [
      ACT.lav(620, {pose: 'fold', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.kush(800, {pose: 'fold', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.valmiki(1340, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '09.04': {
    // 9.69 s -> 2-stage: ShlokaCard, then Valmiki steps into firelight
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['mandap', 'fireC'],
    actors: [
      ACT.valmiki(1240, {x1: 1080, pose: 'walk', dir: -1, mood: 'calm'}),
      ACT.lav(640, {pose: 'fold', dir: 1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '09.05': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'राम ने प्रणाम किया',
    props: ['mandap', 'deepas'],
    actors: [
      ACT.rama(680, {pose: 'fold', dir: 1, mood: 'calm'}),
      ACT.valmiki(1240, {pose: 'bless', dir: -1, mood: 'smile'}),
    ],
  },
  '09.05a': {
    // 8.53 s -> 2-stage: kings whisper, then CU eyes glancing at boys
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.1, px0: -16, px1: 16},
    overlay: 'किस कुल के?',
    props: ['mandap'],
    actors: [
      {id: 'king1', x: 520, s: 0.98, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'king2', x: 760, s: 0.98, dir: -1, pose: 'sitCross', mood: 'wonder'},
      ACT.lav(1360, {pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '09.06': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -18, px1: 18},
    props: ['mandap', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 520, s: 0.94, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'vishvamitra', x: 960, s: 0.94, dir: -1, pose: 'sitCross', mood: 'wonder'},
      {id: 'agastya', x: 1400, s: 0.94, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '09.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'किसके बेटे हो?',
    props: ['mandap', 'daisR'],
    actors: [
      ACT.lav(580, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.kush(760, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.rama(1360, {y: 832, pose: 'sitThrone', dir: -1, mood: 'wonder', talk: 1}),
    ],
  },
  '09.08': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16, fx: 780, fy: 620},
    overlay: 'वाल्मीकि के शिष्य',
    props: ['mandap'],
    actors: [
      ACT.lav(780, {s: 1.24, pose: 'stand', dir: 1, mood: 'calm', talk: 1, itemR: 'none'}),
      ACT.kush(1140, {s: 1.16, pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '09.08a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.04},
    overlay: 'कोई न बोला',
    props: ['mandap', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 460, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 960, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king1', x: 1460, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '09.08b': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'धड़कनें रुकीं',
    props: ['mandap', 'fireC'],
    actors: [
      ACT.lav(640, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.rama(1340, {pose: 'stand', dir: -1, mood: 'wonder'}),
    ],
  },
  '09.08c': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 1.12, fy: 740},
    overlay: 'गहरा सन्नाटा',
    props: ['fireC', 'mandap'],
    actors: [],
  },
  '09.09': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 960, fy: 560},
    overlay: 'चेहरे देखे',
    props: ['daisC'],
    actors: [
      ACT.rama(960, {y: 832, s: 1.26, pose: 'sitThrone', dir: -1, mood: 'wonder'}),
    ],
  },
  '09.09a': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 960, fy: 620},
    overlay: 'जाना-पहचाना तेज़',
    props: ['mandap'],
    actors: [
      ACT.lav(760, {s: 1.26, pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1160, {s: 1.26, pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '09.11': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'किसकी झलक?',
    props: ['orbSitaYoung'],
    actors: [
      ACT.lav(1180, {s: 1.04, pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1390, {s: 1.04, pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },

  // ch10: Recognition, Grief & Tenderness (427.99 - 466.66 s)
  '10.01': {
    theme: 'love',
    cam: {z0: 1.02, z1: 1.1},
    overlay: 'अपने ही बेटे',
    props: ['orbBoysPlay'],
    actors: [
      ACT.rama(660, {s: 1.18, pose: 'stand', dir: 1, mood: 'smile'}),
    ],
  },
  '10.01a': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'सीता की याद',
    props: ['orbSitaMist'],
    actors: [
      ACT.rama(1260, {s: 1.16, pose: 'stand', dir: -1, mood: 'sad'}),
    ],
  },
  '10.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.03},
    overlay: 'सन्नाटा',
    props: ['mandap', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 520, s: 0.9, dir: 1, pose: 'sitCross', mood: 'sad'},
      {id: 'king1', x: 1400, s: 0.9, dir: -1, pose: 'sitCross', mood: 'sad'},
    ],
  },
  '10.04': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 960, fy: 580},
    overlay: 'आँखें भीग गईं',
    props: ['daisC'],
    actors: [
      ACT.rama(960, {y: 832, s: 1.28, pose: 'sitThrone', dir: -1, mood: 'sad', tear: 0.6}),
    ],
  },
  '10.04a': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06, px0: -18, px1: 18},
    overlay: 'राजा की पीड़ा',
    props: ['mandap'],
    actors: [
      {id: 'vasishtha', x: 520, s: 0.94, dir: 1, pose: 'sitCross', mood: 'sad'},
      {id: 'king1', x: 960, s: 0.94, dir: -1, pose: 'fold', mood: 'sad'},
      {id: 'king2', x: 1380, s: 0.94, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '10.05': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.2, fx: 960, fy: 640},
    overlay: 'हाथ काँप रहे थे',
    props: ['daisC'],
    actors: [
      ACT.rama(960, {y: 832, s: 1.32, pose: 'sitThrone', dir: -1, mood: 'sad', tear: 0.5}),
    ],
  },
  '10.06': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'सीता कहाँ है?',
    props: ['mandap'],
    actors: [
      ACT.rama(660, {s: 1.08, pose: 'stand', dir: 1, mood: 'sad', talk: 1}),
      ACT.valmiki(1320, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '10.07': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'उसी आश्रम में',
    props: ['orbAshram', 'mandap'],
    actors: [
      ACT.valmiki(620, {pose: 'fold', dir: 1, mood: 'calm'}),
    ],
  },
  '10.07a': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.16, fx: 960, fy: 580},
    overlay: 'साँसें थमीं',
    props: ['daisC'],
    actors: [
      ACT.rama(960, {y: 832, s: 1.25, pose: 'sitThrone', dir: -1, mood: 'wonder', tear: 0.4}),
    ],
  },
  '10.08': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'ये सच कह रहे',
    props: ['mandap', 'daisR'],
    actors: [
      ACT.valmiki(580, {pose: 'bless', dir: 1, mood: 'smile'}),
      ACT.rama(1360, {y: 832, pose: 'sitThrone', dir: -1, mood: 'smile'}),
    ],
  },
  '10.09': {
    theme: 'love',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 960, fy: 580},
    overlay: 'हल्की मुस्कान',
    props: ['mandap'],
    actors: [
      ACT.valmiki(960, {s: 1.28, pose: 'stand', dir: -1, mood: 'smile'}),
    ],
  },
  '10.10': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.09},
    overlay: 'हाथ बढ़ाया',
    props: ['mandap'],
    actors: [
      ACT.rama(720, {s: 1.08, pose: 'bless', dir: 1, mood: 'smile'}),
      ACT.lav(1180, {s: 1.02, pose: 'fold', dir: -1, mood: 'smile', itemR: 'none'}),
    ],
  },
  '10.11': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'घोड़ा रोका क्यों?',
    props: ['banyanR', 'ashvaL'],
    actors: [
      ACT.lav(1180, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1360, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },

  // ch11: Answer & Closing Motifs (466.66 - 499.13 s)
  '11.02': {
    theme: 'grief',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'उसी द्वार तक',
    props: ['hutL', 'banyanR'],
    actors: [
      ACT.lav(720, {pose: 'stand', dir: 1, mood: 'calm', talk: 1, itemR: 'none'}),
      ACT.rama(1320, {pose: 'stand', dir: -1, mood: 'sad'}),
    ],
  },
  '11.03': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 960, fy: 620},
    overlay: 'माँ के लिए खड़े',
    props: ['banyanR'],
    actors: [
      ACT.kush(960, {s: 1.32, pose: 'stand', dir: -1, mood: 'calm', talk: 1, itemR: 'none'}),
    ],
  },
  '11.05': {
    theme: 'grief',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'सभा चुप हुई',
    props: ['mandap'],
    actors: [
      {id: 'king1', x: 520, s: 0.92, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'vasishtha', x: 960, s: 0.92, dir: -1, pose: 'sitCross', mood: 'sad'},
      {id: 'king2', x: 1400, s: 0.92, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '11.05a': {
    theme: 'grief',
    cam: {z0: 1.02, z1: 1.1},
    overlay: 'थाल अनछुआ',
    props: ['goldTrayC'],
    actors: [
      ACT.lav(560, {pose: 'stand', dir: 1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1360, {pose: 'stand', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },
  '11.05b': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'योद्धा झुके',
    props: ['banyanR'],
    actors: [
      ACT.sol1(360, 'fold', 1, 0.92),
      ACT.sol2(540, 'fold', 1, 0.92),
      ACT.captain(740, 'fold', 1),
      ACT.lav(1320, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1490, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '11.06': {
    // Exact 01.01 clearing mirror (closes 'swords' motif)
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.03},
    overlay: 'तलवारें म्यान में',
    props: ['banyanR'],
    actors: [
      ACT.sol1(230, 'stand', 1, 0.92),
      ACT.sol2(380, 'stand', 1, 0.92),
      ACT.captain(540, 'stand', 1),
      ACT.lav(1350, {pose: 'stand', dir: -1, mood: 'calm'}),
      ACT.kush(1510, {pose: 'stand', dir: -1, mood: 'calm'}),
    ],
  },
  '11.06a': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.04},
    overlay: 'जंगल शांत',
    props: ['banyanR'],
    actors: [],
  },
  '11.07': {
    // Exact 01.03 banyan framing (closes 'tree' motif)
    theme: 'grief',
    cam: {z0: 1.04, z1: 0.98},
    overlay: 'कुछ हुआ ही न हो',
    props: ['banyanR', 'ashvaL', 'goldTrayR'],
    actors: [
      ACT.lav(1260, {pose: 'sitCross', dir: -1, mood: 'calm', itemR: 'none'}),
      ACT.kush(1450, {pose: 'sitCross', dir: -1, mood: 'calm', itemR: 'none'}),
    ],
  },

  // ch12: Climax Tease & Binge-Bridge Outro (499.13 - 510.29 s)
  '12.01': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'एक और शपथ',
    props: ['mandap', 'deepas', 'daisL'],
    actors: [
      ACT.rama(540, {y: 832, pose: 'sitThrone', dir: 1, mood: 'sad'}),
      {id: 'sita', x: 1260, s: 1.04, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '12.02': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.1},
    shakeAt: 0.15,
    overlay: 'धरती थर्राई',
    props: ['mandap', 'deepas', 'crackedEarth', 'shockC'],
    actors: [
      {id: 'sita', x: 960, s: 1.12, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '12.03': {
    theme: 'night',
    cam: {z0: 1.08, z1: 0.98},
    overlay: 'अगली कथा में',
    props: ['mandap', 'deepas', 'crackedEarth', 'curtainsClose'],
    actors: [
      {id: 'sita', x: 960, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
};

// ---------------------------------------------------------------- Shot Renderer
const ShotScene: React.FC<{line: Line; first: boolean}> = ({line, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dur = Math.max(0.2, (line.next ?? line.end) - line.start);
  const p = clamp01(t / dur);
  const spec = SHOT_SPECS[line.id] ?? {actors: []};
  const theme = (spec.theme ?? (line.theme as ThemeId) ?? 'forest') as ThemeId;

  const envOpacity = first ? 1 : clamp01(f / OVER);
  const cam = spec.cam ?? {z0: 1, z1: 1.05};
  const zoom = interpolate(p, [0, 1], [cam.z0, cam.z1]);
  const px = interpolate(p, [0, 1], [cam.px0 ?? 0, cam.px1 ?? 0]);
  const py = interpolate(p, [0, 1], [cam.py0 ?? 0, cam.py1 ?? 0]);
  const fx = cam.fx ?? 960;
  const fy = cam.fy ?? 540;

  let shakeX = 0;
  let shakeY = 0;
  if (spec.shakeAt !== undefined && t >= spec.shakeAt && t < spec.shakeAt + 0.35) {
    const k = Math.sin((t - spec.shakeAt) * 55) * 7 * (1 - (t - spec.shakeAt) / 0.35);
    shakeX = k;
    shakeY = k * 0.6;
  }

  const has = (prop: PropId) => spec.props?.includes(prop) ?? false;
  const ashvaCoat: AshvaCoat = line.scene.startsWith('ch04') || line.scene.startsWith('ch05') || line.id === '03.03' || line.id === '03.03a' ? 'krishnasara' : 'white';
  const showPlate = line.scene !== 'ch01';
  const curtainClose = has('curtainsClose') ? clamp01((p - 0.55) / 0.45) : 0;

  // 2-stage split for > 6 s shots
  const stage2 = p >= 0.48;

  return (
    <AbsoluteFill style={{opacity: envOpacity}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <ThemeBackdrop theme={theme} t={f} id={`lk-${line.id}`} />
        {theme === 'night' && <HangingStars t={f} opacity={0.75} />}
        <Cloud x={340} y={175} s={1.0} t={f} ph={0} />
        <Cloud x={1480} y={205} s={0.85} t={f} ph={2} />
        {theme === 'war' && <SunProp x={1520} y={230} r={85} t={f} />}
        <Hills y={920} c={theme === 'war' ? '#2c1518' : theme === 'grief' ? '#1c2538' : '#3a4a2a'} seed={`lk-${line.scene}`} amp={65} />

        <g transform={`translate(${fx + px + shakeX} ${fy + py + shakeY}) scale(${zoom}) translate(${-fx} ${-fy})`}>
          {has('mandap') && <MandapPillars y={920} />}
          {has('deepas') && <HangingDeepas t={f} />}
          {has('banyanR') && <BanyanTree x={1560} y={920} s={1.08} t={f} />}
          {has('banyanL') && <BanyanTree x={360} y={920} s={1.08} t={f} />}
          {has('banyanC') && <BanyanTree x={960} y={920} s={1.12} t={f} />}
          {has('hutL') && <AshramHut x={420} y={920} s={1.02} />}
          {has('hutR') && <AshramHut x={1520} y={920} s={1.02} />}
          {has('hutC') && <AshramHut x={960} y={920} s={1.18} />}
          {has('yupa') && <Yupa x={960} y={920} s={1.15} />}
          {has('daisR') && <ThroneDais x={1440} y={920} s={1.0} />}
          {has('daisL') && <ThroneDais x={540} y={920} s={1.0} />}
          {has('daisC') && <ThroneDais x={960} y={920} s={1.12} />}

          <Ground y={920} />

          {has('crackedEarth') && <CrackedEarth x={960} y={925} p={clamp01(p * 1.4)} />}
          {has('flags') && (
            <>
              <Flag x={260} y={920} t={f} s={1.0} ph={0} />
              <Flag x={1660} y={920} t={f} s={1.0} ph={1.6} />
            </>
          )}
          {has('spearsL') && (
            <>
              <Spear x={150} y={760} a={18} s={1.05} />
              <Spear x={260} y={750} a={14} s={1.05} />
              <Spear x={370} y={760} a={12} s={1.0} />
            </>
          )}

          {has('fireC') && <Fire x={960} y={920} s={1.3} t={f} />}
          {has('fireL') && <Fire x={420} y={920} s={1.2} t={f} />}
          {has('fireR') && <Fire x={1480} y={920} s={1.2} t={f} />}

          {has('chariotL') && <Chariot x={580} y={920} s={1.05} t={f} roll={1} />}
          {has('chariotLock') && <Chariot x={540} y={920} s={1.05} t={f} roll={0} />}
          {has('elephant') && (
            <g transform="translate(560 920) scale(0.9)">
              <ElephantLanka t={f} />
            </g>
          )}
          {has('deer') && (
            <g transform="translate(1380 920) scale(-0.78 0.78)">
              <GoldenDeer t={f} coat="spotted" />
            </g>
          )}

          {has('ashvaC') && (
            <g transform="translate(960 920) scale(0.84)">
              <Ashva t={f} gallop={0} coat={ashvaCoat} goldPlate={showPlate} />
            </g>
          )}
          {has('ashvaL') && (
            <g transform="translate(540 920) scale(0.84)">
              <Ashva t={f} gallop={0} coat={ashvaCoat} goldPlate={showPlate} />
            </g>
          )}
          {has('ashvaR') && (
            <g transform="translate(1380 920) scale(-0.84 0.84)">
              <Ashva t={f} gallop={0} coat={ashvaCoat} goldPlate={showPlate} />
            </g>
          )}
          {has('ashvaWalk') && (
            <g transform={`translate(${interpolate(p, [0, 1], [820, 1120])} 920) scale(0.84)`}>
              <Ashva t={f} gallop={line.id === '04.02' && !stage2 ? 0.15 : 0.7} coat={ashvaCoat} goldPlate={showPlate} />
            </g>
          )}
          {has('ashvaPlateMacro') && (
            <g transform="translate(680 1280) scale(1.75)">
              <Ashva t={f} gallop={0} coat="krishnasara" goldPlate />
            </g>
          )}

          {has('goldTrayC') && <GoldTray x={960} y={910} s={1.15} t={f} />}
          {has('goldTrayR') && <GoldTray x={1120} y={912} s={0.95} t={f} />}

          {/* Orbs */}
          {has('orbSitaFire') && (
            <Orb x={620} y={480} r={220} open={clamp01(p * 2.5)} t={f} tint="memory" id={`orb-${line.id}`}>
              <Fire x={0} y={175} s={1.25} t={f} />
              <g transform="translate(0 175) scale(0.42)">
                <Actor c={CAST.sita.c} f={f} pose="walk" mood="calm" />
              </g>
            </Orb>
          )}
          {has('orbPalace') && (
            <Orb x={1320} y={450} r={215} open={clamp01(p * 2.5)} t={f} tint="dream" id={`orb-${line.id}`}>
              <Yupa x={0} y={170} s={0.7} />
              <g transform="translate(-55 170) scale(0.4)">
                <Actor c={CAST.ramaKing.c} f={f} pose="stand" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbKings') && (
            <Orb x={540} y={450} r={225} open={clamp01(p * 2.5)} t={f} tint="vision" id={`orb-${line.id}`}>
              <g transform="translate(-60 165) scale(0.42)">
                <Actor c={CAST.king1.c} f={f} pose="fold" mood="calm" />
              </g>
              <g transform="translate(65 165) scale(-0.42 0.42)">
                <Actor c={{...CAST.king2.c, itemR: 'sword'}} f={f} pose="hold" mood="angry" />
              </g>
            </Orb>
          )}
          {has('orbArmy') && (
            <Orb x={540} y={450} r={220} open={clamp01(p * 2.5)} t={f} tint="vision" id={`orb-${line.id}`}>
              <g transform="translate(-70 165) scale(0.4)">
                <Actor c={CAST.ayodhyaSoldier1.c} f={f} pose="hold" mood="angry" />
              </g>
              <g transform="translate(55 165) scale(0.4)">
                <Actor c={{...CAST.shatrughna.c, itemR: 'sword'}} f={f} pose="hold" mood="angry" />
              </g>
            </Orb>
          )}
          {has('orbValmiki') && (
            <Orb x={560} y={450} r={225} open={clamp01(p * 2.5)} t={f} tint="memory" id={`orb-${line.id}`}>
              <g transform="translate(-70 165) scale(0.42)">
                <Actor c={CAST.valmiki.c} f={f} pose="sitCross" mood="smile" />
              </g>
              <g transform="translate(65 165) scale(-0.38 0.38)">
                <Actor c={CAST.lav.c} f={f} pose="sitCross" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbSitaYoung') && (
            <Orb x={540} y={470} r={230} open={clamp01(p * 2.5)} t={f} tint="memory" id={`orb-${line.id}`}>
              <g transform="translate(0 185) scale(0.48)">
                <Actor c={CAST.sita.c} f={f} pose="stand" mood="calm" />
              </g>
            </Orb>
          )}
          {has('orbBoysPlay') && (
            <Orb x={1340} y={470} r={225} open={clamp01(p * 2.5)} t={f} tint="memory" id={`orb-${line.id}`}>
              <g transform="translate(-60 170) scale(0.4)">
                <Actor c={CAST.lav.c} f={f} pose="stand" mood="smile" />
              </g>
              <g transform="translate(60 170) scale(-0.4 0.4)">
                <Actor c={{...CAST.kush.c, itemR: 'veena'}} f={f} pose="veena" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbSitaMist') && (
            <Orb x={560} y={470} r={235} open={clamp01(p * 2.5)} t={f} tint="memory" id={`orb-${line.id}`}>
              <g transform="translate(0 185) scale(0.46)">
                <Actor c={CAST.sita.c} f={f} pose="walk" mood="sad" />
              </g>
            </Orb>
          )}
          {has('orbAshram') && (
            <Orb x={1360} y={470} r={225} open={clamp01(p * 2.5)} t={f} tint="memory" id={`orb-${line.id}`}>
              <BanyanTree x={0} y={165} s={0.34} t={f} />
              <g transform="translate(0 165) scale(0.42)">
                <Actor c={CAST.sita.c} f={f} pose="sitCross" mood="sad" />
              </g>
            </Orb>
          )}

          {/* Cast */}
          {spec.actors.map((a, idx) => {
            const ax = a.x1 !== undefined ? interpolate(p, [0, 1], [a.x, a.x1]) : a.x;
            const ay = a.y1 !== undefined ? interpolate(p, [0, 1], [a.y ?? 920, a.y1]) : (a.y ?? 920);
            const sc = a.s ?? 1;
            const dir = a.dir ?? 1;
            const base = CAST[a.id];
            const charData = a.itemR ? {...base.c, itemR: a.itemR} : base.c;
            return (
              <g
                key={`${a.id}-${idx}`}
                filter="url(#lz-back)"
                transform={`translate(${ax} ${ay}) scale(${dir * sc} ${sc})`}
              >
                {a.halo && <circle cx={0} cy={-360} r={190} fill="url(#lz-glow)" opacity={0.75} />}
                <g style={a.dim !== undefined ? {filter: `brightness(${a.dim}) saturate(0.8)`} : undefined}>
                  <Actor
                    c={charData}
                    f={f}
                    pose={a.pose}
                    moves={a.moves}
                    mood={a.mood ?? base.mood}
                    talk={a.talk ?? 0}
                    tear={a.tear ?? 0}
                  />
                </g>
              </g>
            );
          })}

          {/* Inserts / Macros / Maps / Effects */}
          {has('map') && (
            <RouteMap
              x={960}
              y={520}
              w={1280}
              h={620}
              progress={line.id === '04.05b' ? (stage2 ? interpolate(p, [0.48, 1], [0.2, 1]) : 0) : interpolate(p, [0, 1], [0.15, 1])}
              t={f}
            />
          )}
          {has('knotMacro') && <HempKnotMacro x={960} y={540} t={f} />}
          {has('scrollMacro') && <PalmScrollMacro x={960} y={540} t={f} glow />}
          {has('shockC') && <ShockwaveRings x={960} y={540} t={f} />}
          {has('arrowVolley') && (
            <>
              <ArrowStreak x0={1360} y0={620} x1={320} y1={660} p={p} />
              <ArrowStreak x0={1420} y0={560} x1={260} y1={600} p={clamp01((p - 0.12) * 1.15)} />
            </>
          )}
          {has('arrowFreeze') && <ArrowStreak x0={1280} y0={540} x1={760} y1={540} p={0.62} />}
        </g>

        <Dust t={f} n={45} />
        {spec.spotlight && <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.55} />}
        {curtainClose > 0 && <Stage open={1 - curtainClose} t={f} />}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Captions & Overlays
function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Shri Ram', 'Ram', 'Rama', 'Sita', 'Lakshmana', 'Shatrughna', 'Valmiki',
    'Lav', 'Kush', 'Ashwamedha', 'Ayodhya', 'Naimisha', 'Vasishtha', 'Vishvamitra',
  ];
  const regex = new RegExp(`\\b(${names.join('|')})\\b`, 'gi');
  return cap.split(regex).map((part, i) =>
    names.some((n) => n.toLowerCase() === part.toLowerCase())
      ? <span key={i} style={{color: '#f6d68a', fontWeight: 600}}>{part}</span>
      : part,
  );
}

const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t > STORY_END) return null;

  let cur: Line | undefined;
  if (t < (LINES[0]?.start ?? 0)) {
    cur = LINES[0];
  } else {
    for (const l of LINES) {
      const s = l.start;
      const e = l.next ?? l.end;
      if (t >= s && t < e) { cur = l; break; }
    }
  }
  if (!cur) return null;

  const spec = SHOT_SPECS[cur.id];
  const dur = Math.max(0.1, (cur.next ?? cur.end) - cur.start);
  const txt = spec?.overlay ?? '';
  const isChip = cur.id === '01.01' || cur.id === '01.02';
  const shlokaOn = shlokaVisible(LINES, t, STORY_END);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <ShlokaCard lines={LINES} t={t} gloss={SHLOKA_GLOSS} format="film" endCap={STORY_END} />
      {!cur.chant && (
        <div style={{
          position: 'absolute', left: 120, right: 120, bottom: 50, textAlign: 'center',
          fontFamily: 'Baskerville, Georgia, serif', fontSize: 32, lineHeight: 1.4,
          color: '#fbf1dc', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 3px #000',
        }}>
          {highlightCaption(cur.cap)}
        </div>
      )}
      {txt && isChip && !shlokaOn && (
        <div style={{
          position: 'absolute', left: 80, top: 52, padding: '10px 24px', borderRadius: 999,
          background: 'rgba(34, 14, 6, 0.84)', border: `2px solid ${GOLD_D}`,
          fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 28, color: '#ffd875',
          boxShadow: '0 4px 18px rgba(0,0,0,0.6)',
        }}>
          {txt}
        </div>
      )}
      {txt && !isChip && !shlokaOn && (
        <div style={{
          position: 'absolute', left: 96, top: 56, textAlign: 'left',
          opacity: fadeWindow(Math.max(0.2, t - cur.start), dur, 0.35),
        }}>
          <div style={{fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 44, color: '#f6d68a', textShadow: '0 2px 12px rgba(0,0,0,0.95)'}}>
            {txt}
          </div>
          <div style={{width: 140, height: 2, background: 'linear-gradient(90deg, #f6d68a, transparent)', marginTop: 8}} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Main LavKushFilm Composition
export const LavKushFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#08060e'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
    </svg>

    {LINES.map((l, i) => {
      const startSec = i === 0 ? 0 : (LINES[i - 1].next ?? LINES[i - 1].end);
      const endSec = l.next ?? l.end;
      const from = FR(startSec);
      const to = i === LINES.length - 1 ? STORY_END_FRAME : Math.min(STORY_END_FRAME, FR(endSec) + OVER);
      return (
        <Sequence key={l.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotScene line={l} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={STORY_END_FRAME} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="Sita's Last Oath" nextHi="सीता की आख़िरी शपथ" theme="night" />
    </Sequence>

    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute', top: 24, right: 24, width: 72, height: 72,
        opacity: 0.85, pointerEvents: 'none', zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-lav-kush/voice.wav')} />
  </AbsoluteFill>
);
