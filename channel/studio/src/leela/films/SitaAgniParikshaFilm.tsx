// #64 Sita Agni Pariksha film, Leela standard (id film-r-sita-agni-pariksha).
// Title: Shri Ram Ne Sita Ko Aag Mein Kyun Utara? | Valmiki Ramayan
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_D, INK, RED} from '../Figure';
import type {Mood} from '../Figure';
import {CAST} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {Cloud, Defs, Dust, Fire, Flag, HangingDeepas, HangingStars, Hills, Lanka, Orb, Spear, Stage, SunProp, Wheel} from '../Set';
import {Ashva} from '../Creatures';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import timeline from '../../../public/film-r-sita-agni-pariksha/timeline.json';

const FPS = 30;
const OVER = 18; // 0.6 s smooth dissolve between chapter/place transitions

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
const LINE: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));

const LAST_LINE = LINES[LINES.length - 1];
const SHOT_DUR: number = LAST_LINE.next ?? LAST_LINE.end;
export const STORY_END = SHOT_DUR;
export const STORY_END_FRAME = Math.round(STORY_END * FPS);
export const SITA_AGNI_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const fadeWindow = (lt: number, d: number, f = 0.35) =>
  Math.min(clamp01(lt / f), clamp01((d - lt) / f));

// ---------------------------------------------------------------- Custom Props (PyreLogs, Palanquin, Ash, Mandala, Beams)
const PyreLogs: React.FC<{x: number; y: number; s?: number; embers?: boolean; t: number}> = ({
  x, y, s = 1, embers = false, t,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={12} rx={130} ry={22} fill="#140b07" opacity={0.65} />
    {[-85, -45, 0, 45, 85].map((lx, i) => (
      <rect
        key={i}
        x={lx - 26}
        y={-18 - (i % 2) * 10}
        width={52}
        height={22}
        rx={6}
        fill={i % 2 ? '#5a341c' : '#422412'}
        stroke={INK}
        strokeWidth={3}
      />
    ))}
    <rect x={-95} y={-28} width={190} height={18} rx={6} fill="#6e3e20" stroke={INK} strokeWidth={3} />
    <rect x={-70} y={-42} width={140} height={16} rx={5} fill="#7d4a26" stroke={INK} strokeWidth={3} />
    {embers && (
      <g opacity={0.65 + 0.3 * Math.sin(t * 4)}>
        <ellipse cx={0} cy={-38} rx={95} ry={16} fill="#ff9e2c" opacity={0.45} />
        {[-55, -22, 12, 48].map((ex, i) => (
          <circle key={i} cx={ex} cy={-44 - ((t * 18 + i * 9) % 24)} r={3.5} fill="#ffd970" />
        ))}
      </g>
    )}
  </g>
);

const Palanquin: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => {
  const bob = Math.sin(t * 4) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <line x1={-210} y1={-55} x2={210} y2={-55} stroke="#8a5a2a" strokeWidth={10} strokeLinecap="round" />
      <rect x={-110} y={-145} width={220} height={100} rx={14} fill="#7a1a22" stroke={GOLD} strokeWidth={5} />
      <path d="M -125 -145 Q 0 -205 125 -145 Z" fill="#c2372b" stroke={GOLD} strokeWidth={5} />
      <circle cx={0} cy={-182} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
      <path d="M -70 -145 L -70 -45 M 70 -145 L 70 -45" stroke={GOLD} strokeWidth={4} />
      <path d="M -60 -138 Q 0 -100 60 -138" fill="#521016" stroke={GOLD_D} strokeWidth={3} opacity={0.85} />
    </g>
  );
};

const AshokaTreeArch: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-26} y={-340} width={52} height={350} fill="#3a2416" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-380} r={145} fill="#1f4226" stroke={INK} strokeWidth={4} />
    <circle cx={-85} cy={-330} r={95} fill="#285430" stroke={INK} strokeWidth={3} />
    <circle cx={85} cy={-330} r={95} fill="#285430" stroke={INK} strokeWidth={3} />
    {[-60, -10, 45].map((fx, i) => (
      <circle key={i} cx={fx} cy={-350 + (i % 2) * 35} r={10} fill="#e85a2a" />
    ))}
  </g>
);

const ValmikiHut: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={-160} width={240} height={160} fill="#6b4a2b" stroke={INK} strokeWidth={4} />
    <path d="M -150 -155 L 0 -275 L 150 -155 Z" fill="#9c7238" stroke={INK} strokeWidth={5} />
    <rect x={-35} y={-105} width={70} height={105} rx={35} fill="#26160c" stroke={INK} strokeWidth={4} />
  </g>
);

const ShockwaveRings: React.FC<{x: number; y: number; t: number; col?: string}> = ({x, y, t, col = '#f6d68a'}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.85 + i * 0.33) % 1;
      return (
        <circle
          key={i}
          r={80 + p * 380}
          fill="none"
          stroke={col}
          strokeWidth={6 * (1 - p)}
          opacity={0.7 * (1 - p)}
        />
      );
    })}
  </g>
);

const CosmicMandala: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 8})`} opacity={0.35}>
    <circle r={260} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 10" />
    <circle r={190} fill="none" stroke={GOLD_D} strokeWidth={2} />
    {Array.from({length: 12}, (_, i) => (
      <path
        key={i}
        transform={`rotate(${i * 30})`}
        d="M 0 -190 Q -24 -225 0 -260 Q 24 -225 0 -190 Z"
        fill={GOLD}
        opacity={0.5}
      />
    ))}
  </g>
);

const SkyBeams: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.45 + 0.15 * Math.sin(t * 2)}>
    {[420, 780, 1140, 1500].map((bx, i) => (
      <polygon
        key={i}
        points={`${bx - 60},0 ${bx + 60},0 ${bx + 190},1080 ${bx - 190},1080`}
        fill="url(#lz-godray)"
      />
    ))}
  </g>
);

const GoldenAshParticles: React.FC<{t: number}> = ({t}) => (
  <g>
    {Array.from({length: 28}, (_, i) => {
      const x = ((i * 137 + t * 18) % 1820) + 50;
      const y = 880 - ((t * 26 + i * 47) % 620);
      return <circle key={i} cx={x} cy={y} r={2.5 + (i % 3)} fill="#ffd970" opacity={0.55} />;
    })}
  </g>
);

// ---------------------------------------------------------------- Shot Spec & Zero-Overlap Coordinates
type ActorSpec = {
  id: string;
  x: number;
  y?: number;
  s?: number;
  dir?: 1 | -1;
  pose?: PoseRef;
  moves?: Move[];
  mood?: Mood;
  dim?: number;
  talk?: boolean;
};

type PropKind =
  | 'pyre'
  | 'pyreGold'
  | 'pyreLow'
  | 'pyreParted'
  | 'pyreLogs'
  | 'pyreLogsEmbers'
  | 'palanquin'
  | 'lankaDusk'
  | 'battlefield'
  | 'lankaGate'
  | 'ashokaTree'
  | 'courtyard'
  | 'orbHanuman'
  | 'orbVishnu'
  | 'orbRavanaSita'
  | 'orbRavanaGrass'
  | 'orbCrowd'
  | 'shockGold'
  | 'shockRed'
  | 'mandala'
  | 'skyBeams'
  | 'sunDawn'
  | 'goldenAsh'
  | 'valmikiHut'
  | 'ashva';

type ShotSpec = {
  theme: ThemeId;
  place: 'field' | 'palace' | 'ashoka' | 'assembly' | 'sky' | 'forest';
  cam?: {z0: number; z1: number; fx?: number; fy?: number};
  actors: ActorSpec[];
  props?: PropKind[];
  overlay?: string;
  freezeCloud?: boolean;
};

// Every adjacent character in every shot has >= 280 px horizontal separation.
// Left of center (x < 960) faces right (dir = +1); right of center (x > 960) faces left (dir = -1).
const SHOT_SPECS: Record<string, ShotSpec> = {
  // ch01: Hook + Shloka
  '01.01': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.04},
    props: ['pyre'],
    actors: [
      {id: 'sita', x: 440, y: 940, s: 0.95, dir: 1, pose: 'stand', mood: 'calm', dim: 0.72},
      {id: 'rama', x: 1480, y: 940, s: 0.95, dir: -1, pose: 'stand', mood: 'angry', dim: 0.72},
    ],
    overlay: 'भाग 64 · पिछली कथा: रावण के 4 श्राप',
  },
  '01.02': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.08},
    props: ['pyreLow'],
    actors: [
      {id: 'sita', x: 460, y: 940, s: 0.98, dir: 1, pose: 'stand', mood: 'calm', dim: 0.88},
      {id: 'rama', x: 1460, y: 940, s: 0.98, dir: -1, pose: 'stand', mood: 'angry'},
    ],
    overlay: 'भाग 64 · पिछली कथा: रावण के 4 श्राप',
  },
  '01.03': {
    theme: 'night', place: 'field', cam: {z0: 1.42, z1: 1.54, fx: 760, fy: 520},
    props: ['pyreLow'],
    actors: [
      {id: 'sita', x: 760, y: 940, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.04': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.04},
    props: ['pyreLow'],
    actors: [
      {id: 'hanuman', x: 160, y: 940, s: 0.72, dir: 1, pose: 'fold', dim: 0.68},
      {id: 'sita', x: 500, y: 940, s: 0.95, dir: 1, moves: [{at: 0, pose: 'stand'}, {at: 12, walk: 60}, {at: 70, pose: 'stand'}], mood: 'calm'},
      {id: 'rama', x: 1440, y: 940, s: 0.95, dir: -1, pose: 'stand', mood: 'angry'},
      {id: 'sugriva', x: 1760, y: 940, s: 0.72, dir: -1, pose: 'stand', dim: 0.68},
    ],
  },
  '01.05': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.03, fy: 490},
    props: ['pyre'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.88, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 1440, y: 940, s: 0.88, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.06': {
    theme: 'night', place: 'field', cam: {z0: 1.38, z1: 1.45, fx: 760, fy: 520},
    props: ['pyreLow'],
    actors: [
      {id: 'sita', x: 760, y: 940, s: 1.02, dir: 1, pose: 'bless', mood: 'calm', talk: true},
    ],
  },
  '01.07': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.05},
    props: ['pyre'],
    actors: [
      {id: 'hanuman', x: 160, y: 940, s: 0.75, dir: 1, pose: 'fold'},
      {id: 'sita', x: 460, y: 940, s: 0.92, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'rama', x: 1460, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'angry'},
      {id: 'lakshmana', x: 1760, y: 940, s: 0.75, dir: -1, pose: 'bow', mood: 'sad'},
    ],
    overlay: 'क्यों ली अग्निपरीक्षा?',
  },

  // ch02: Lanka Victory -> Ashoka Vatika -> Palanquin
  '02.01': {
    theme: 'war', place: 'field', cam: {z0: 1.0, z1: 1.05},
    props: ['lankaDusk'],
    actors: [],
    overlay: 'लंका का युद्धक्षेत्र',
  },
  '02.02': {
    theme: 'war', place: 'field', cam: {z0: 1.02, z1: 1.08, fy: 620},
    props: ['battlefield'],
    actors: [
      {id: 'ravana', x: 920, y: 940, s: 0.82, dir: 1, pose: 'lieBack', mood: 'sad', dim: 0.78},
    ],
  },
  '02.03': {
    theme: 'war', place: 'field', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sugriva', x: 340, y: 940, s: 0.88, dir: 1, pose: 'proud', mood: 'smile'},
      {id: 'angada', x: 660, y: 940, s: 0.88, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'nala', x: 1260, y: 940, s: 0.88, dir: -1, pose: 'hold', mood: 'smile'},
      {id: 'nila', x: 1580, y: 940, s: 0.88, dir: -1, pose: 'proud', mood: 'smile'},
    ],
  },
  '02.03a': {
    theme: 'war', place: 'field', cam: {z0: 1.0, z1: 1.06, fx: 1020},
    props: ['lankaGate'],
    actors: [
      {id: 'hanuman', x: 360, y: 940, s: 0.85, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'jambavan', x: 680, y: 940, s: 0.85, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '02.04': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'hanuman', x: 520, y: 940, s: 0.95, dir: 1, moves: [{at: 0, pose: 'kneelUp'}, {at: 30, pose: 'stand'}, {at: 48, walk: -160}], mood: 'calm'},
      {id: 'rama', x: 1400, y: 940, s: 0.95, dir: -1, pose: 'point', mood: 'calm'},
    ],
  },
  '02.05': {
    theme: 'talk', place: 'ashoka', cam: {z0: 1.04, z1: 1.09},
    props: ['ashokaTree'],
    actors: [
      {id: 'hanuman', x: 520, y: 940, s: 0.92, dir: 1, pose: 'kneelUp', mood: 'smile', talk: true},
      {id: 'sita', x: 1360, y: 940, s: 0.92, dir: -1, pose: 'sitCross', mood: 'smile'},
    ],
  },
  '02.06': {
    theme: 'talk', place: 'ashoka', cam: {z0: 1.42, z1: 1.48, fx: 960, fy: 520},
    props: ['ashokaTree'],
    actors: [
      {id: 'sita', x: 960, y: 940, s: 1.0, dir: -1, pose: 'fold', mood: 'smile'},
    ],
  },
  '02.07': {
    theme: 'talk', place: 'palace', cam: {z0: 1.0, z1: 1.08},
    props: ['courtyard'],
    actors: [
      {id: 'vibhishana', x: 480, y: 940, s: 0.92, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'lankaCitizenF', x: 960, y: 940, s: 0.85, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'sita', x: 1440, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '02.08': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.06},
    props: ['palanquin'],
    actors: [
      {id: 'vibhishana', x: 420, y: 940, s: 0.88, dir: 1, moves: [{at: 0, walk: 80}, {at: 60, pose: 'stand'}], mood: 'calm'},
      {id: 'vanara', x: 1520, y: 940, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '02.09': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.1, z1: 1.16, fx: 1120},
    props: ['palanquin'],
    actors: [
      {id: 'rama', x: 1260, y: 940, s: 0.98, dir: -1, pose: 'bless', mood: 'angry'},
      {id: 'lakshmana', x: 1600, y: 940, s: 0.92, dir: -1, pose: 'bow', mood: 'wonder'},
    ],
  },
  '02.10': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'vibhishana', x: 220, y: 940, s: 0.82, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'sita', x: 540, y: 940, s: 0.92, dir: 1, moves: [{at: 0, walk: 140}, {at: 70, pose: 'stand'}], mood: 'calm'},
      {id: 'rama', x: 1420, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'angry'},
    ],
  },
  '02.11': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'hanuman', x: 340, y: 940, s: 0.88, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'sugriva', x: 660, y: 940, s: 0.88, dir: 1, pose: 'think', mood: 'wonder'},
      {id: 'courtier1', x: 1260, y: 940, s: 0.88, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'courtier2', x: 1580, y: 940, s: 0.88, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },

  // ch03: Harsh Words Before the Army
  '03.01': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sugriva', x: 320, y: 940, s: 0.85, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'angada', x: 640, y: 940, s: 0.85, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'hanuman', x: 1280, y: 940, s: 0.85, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'vibhishana', x: 1600, y: 940, s: 0.85, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '03.02': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.04, z1: 1.08},
    actors: [
      {id: 'vibhishana', x: 520, y: 940, s: 0.95, dir: 1, pose: 'point', mood: 'calm'},
      {id: 'lankaCitizenM', x: 1120, y: 940, s: 0.85, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'vanara', x: 1480, y: 940, s: 0.85, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '03.03': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'vibhishana', x: 500, y: 940, s: 0.95, dir: 1, pose: 'fold', mood: 'wonder'},
      {id: 'rama', x: 1420, y: 940, s: 0.95, dir: -1, pose: 'bless', mood: 'angry'},
    ],
  },
  '03.04': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.4, z1: 1.48, fx: 860, fy: 520},
    actors: [
      {id: 'sita', x: 860, y: 940, s: 1.0, dir: 1, pose: 'stand', mood: 'sad'},
    ],
  },
  '03.05': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.42, z1: 1.48, fx: 1080, fy: 520},
    actors: [
      {id: 'rama', x: 1080, y: 940, s: 1.0, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '03.06': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.12},
    props: ['shockGold'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.95, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'rama', x: 1440, y: 940, s: 0.95, dir: -1, pose: 'angry', mood: 'angry'},
    ],
  },
  '03.07': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.16, z1: 1.24, fx: 1120},
    actors: [
      {id: 'angada', x: 340, y: 940, s: 0.78, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'hanuman', x: 660, y: 940, s: 0.78, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'rama', x: 1360, y: 940, s: 1.05, dir: -1, pose: 'point', mood: 'angry', talk: true},
    ],
  },
  '03.08': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.12, z1: 1.20, fx: 1260},
    actors: [
      {id: 'rama', x: 1140, y: 940, s: 1.02, dir: -1, pose: 'angry', mood: 'angry', talk: true},
      {id: 'lakshmana', x: 1540, y: 940, s: 1.0, dir: -1, pose: 'bow', mood: 'angry'},
    ],
  },
  '03.09': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.0, z1: 1.02},
    actors: [
      {id: 'sita', x: 440, y: 940, s: 0.9, dir: 1, pose: 'stand', mood: 'sad', dim: 0.75},
      {id: 'hanuman', x: 760, y: 940, s: 0.82, dir: 1, pose: 'fold', mood: 'sad', dim: 0.75},
      {id: 'rama', x: 1220, y: 940, s: 0.9, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
      {id: 'lakshmana', x: 1560, y: 940, s: 0.85, dir: -1, pose: 'bow', mood: 'sad', dim: 0.75},
    ],
    overlay: 'सन्नाटा।',
  },
  '03.09a': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.04, z1: 1.08},
    actors: [
      {id: 'sugriva', x: 600, y: 940, s: 0.95, dir: 1, pose: 'think', mood: 'sad'},
      {id: 'vibhishana', x: 1320, y: 940, s: 0.95, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '03.09b': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.38, z1: 1.44, fy: 520},
    actors: [
      {id: 'hanuman', x: 960, y: 940, s: 1.0, dir: 1, pose: 'fold', mood: 'sad'},
    ],
  },
  '03.10': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.38, z1: 1.46, fx: 1040, fy: 520},
    actors: [
      {id: 'lakshmana', x: 1040, y: 940, s: 1.02, dir: -1, pose: 'bow', mood: 'angry'},
    ],
  },
  '03.11': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.36, z1: 1.46, fx: 860, fy: 520},
    actors: [
      {id: 'sita', x: 860, y: 940, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },

  // ch04: Sita's Answer Breaks the Silence
  '04.01': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.96, dir: 1, pose: 'proud', mood: 'calm'},
      {id: 'rama', x: 1440, y: 940, s: 0.96, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '04.02': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'sita', x: 440, y: 940, s: 0.92, dir: 1, pose: 'point', mood: 'calm'},
      {id: 'hanuman', x: 780, y: 940, s: 0.76, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'sugriva', x: 1120, y: 940, s: 0.76, dir: -1, pose: 'stand', mood: 'calm'},
      {id: 'rama', x: 1480, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '04.03': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.40, z1: 1.48, fx: 820, fy: 520},
    actors: [
      {id: 'sita', x: 820, y: 940, s: 1.02, dir: 1, pose: 'point', mood: 'angry', talk: true},
    ],
  },
  '04.04': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    props: ['orbHanuman'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.95, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'rama', x: 1460, y: 940, s: 0.95, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '04.05': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.02, z1: 1.08},
    props: ['orbHanuman'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.95, dir: 1, pose: 'point', mood: 'sad', talk: true},
      {id: 'rama', x: 1460, y: 940, s: 0.95, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '04.06': {
    theme: 'talk', place: 'assembly', cam: {z0: 1.04, z1: 1.09},
    actors: [
      {id: 'sita', x: 500, y: 940, s: 0.98, dir: 1, pose: 'fold', mood: 'calm', talk: true},
      {id: 'rama', x: 1420, y: 940, s: 0.98, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '04.07': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.40, z1: 1.46, fx: 1040, fy: 520},
    actors: [
      {id: 'rama', x: 1040, y: 940, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '04.08': {
    theme: 'night', place: 'field', cam: {z0: 1.02, z1: 1.08, fx: 1040},
    actors: [
      {id: 'sita', x: 540, y: 940, s: 0.96, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'lakshmana', x: 1440, y: 940, s: 0.96, dir: -1, pose: 'bow', mood: 'wonder'},
    ],
  },

  // ch05: The Hardest Order to Lakshmana
  '05.01': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'sita', x: 520, y: 940, s: 0.95, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'lakshmana', x: 1220, y: 940, s: 0.95, dir: -1, pose: 'bow', mood: 'sad'},
      {id: 'rama', x: 1620, y: 940, s: 0.82, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
    ],
  },
  '05.02': {
    theme: 'night', place: 'field', cam: {z0: 1.40, z1: 1.48, fx: 840, fy: 520},
    actors: [
      {id: 'sita', x: 840, y: 940, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '05.03': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.03, fy: 490},
    actors: [
      {id: 'sita', x: 500, y: 940, s: 0.88, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'lakshmana', x: 1420, y: 940, s: 0.88, dir: -1, pose: 'bow', mood: 'sad'},
    ],
  },
  '05.04': {
    theme: 'night', place: 'field', cam: {z0: 1.04, z1: 1.09},
    actors: [
      {id: 'sita', x: 460, y: 940, s: 0.95, dir: 1, pose: 'point', mood: 'calm', talk: true},
      {id: 'lakshmana', x: 1440, y: 940, s: 0.95, dir: -1, pose: 'angry', mood: 'sad'},
    ],
  },
  '05.05': {
    theme: 'grief', place: 'field', cam: {z0: 1.55, z1: 1.65, fx: 960, fy: 560},
    actors: [
      {id: 'lakshmana', x: 960, y: 940, s: 1.05, dir: -1, pose: 'bow', mood: 'angry'},
    ],
  },
  '05.06': {
    theme: 'grief', place: 'field', cam: {z0: 1.04, z1: 1.09},
    actors: [
      {id: 'lakshmana', x: 520, y: 940, s: 0.98, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'rama', x: 1420, y: 940, s: 0.98, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '05.07': {
    theme: 'night', place: 'field', cam: {z0: 1.42, z1: 1.50, fx: 1020, fy: 520},
    actors: [
      {id: 'rama', x: 1020, y: 940, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '05.08': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.05},
    props: ['pyreLogs'],
    actors: [
      {id: 'lakshmana', x: 640, y: 940, s: 0.95, dir: 1, pose: 'kneelUp', mood: 'sad'},
      {id: 'rama', x: 1520, y: 940, s: 0.85, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
    ],
  },
  '05.08a': {
    theme: 'night', place: 'field', cam: {z0: 1.04, z1: 1.06},
    props: ['pyreLogs'],
    actors: [
      {id: 'lakshmana', x: 640, y: 940, s: 0.95, dir: 1, pose: 'hold', mood: 'sad'},
      {id: 'rama', x: 1520, y: 940, s: 0.85, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
    ],
    overlay: 'एक पल।',
  },
  '05.08b': {
    theme: 'night', place: 'field', cam: {z0: 1.45, z1: 1.58, fx: 880, fy: 760},
    props: ['pyreLogsEmbers'],
    actors: [
      {id: 'lakshmana', x: 600, y: 940, s: 0.95, dir: 1, pose: 'point', mood: 'sad'},
    ],
  },
  '05.09': {
    theme: 'night', place: 'field', cam: {z0: 1.08, z1: 1.0},
    props: ['pyre'],
    actors: [
      {id: 'lakshmana', x: 480, y: 940, s: 0.92, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'sita', x: 1480, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },

  // ch06: Mid-Video Re-Hook — Vow Before Flames
  '06.01': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.05},
    props: ['pyre'],
    actors: [
      {id: 'hanuman', x: 220, y: 940, s: 0.78, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'sita', x: 520, y: 940, s: 0.92, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'rama', x: 1440, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'calm'},
      {id: 'sugriva', x: 1740, y: 940, s: 0.78, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '06.02': {
    theme: 'divine', place: 'field', cam: {z0: 1.02, z1: 1.07},
    actors: [
      {id: 'sita', x: 560, y: 940, s: 0.95, dir: 1, moves: [{at: 0, walk: 220}, {at: 65, pose: 'fold'}], mood: 'calm'},
      {id: 'rama', x: 1360, y: 940, s: 0.95, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '06.03': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sita', x: 540, y: 940, s: 0.95, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'hanuman', x: 1140, y: 940, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'vibhishana', x: 1440, y: 940, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'angada', x: 1720, y: 940, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '06.04': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.08},
    props: ['pyre'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '06.05': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.03, fy: 490},
    props: ['pyre'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.90, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '06.06': {
    theme: 'divine', place: 'field', cam: {z0: 1.35, z1: 1.42, fx: 760, fy: 520},
    props: ['pyreLow'],
    actors: [
      {id: 'sita', x: 760, y: 940, s: 1.0, dir: 1, pose: 'bless', mood: 'calm', talk: true},
    ],
  },
  '06.07': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.01},
    props: ['pyre'],
    freezeCloud: true,
    actors: [
      {id: 'hanuman', x: 240, y: 940, s: 0.80, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'sita', x: 560, y: 940, s: 0.88, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 1480, y: 940, s: 0.88, dir: -1, pose: 'stand', mood: 'calm'},
    ],
    overlay: 'सब थम गए।',
  },
  '06.08': {
    theme: 'divine', place: 'field', cam: {z0: 1.18, z1: 1.24},
    actors: [
      {id: 'hanuman', x: 620, y: 940, s: 0.95, dir: 1, pose: 'fold', mood: 'wonder'},
      {id: 'vibhishana', x: 1300, y: 940, s: 0.95, dir: -1, pose: 'fold', mood: 'wonder'},
    ],
  },
  '06.09': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.09},
    props: ['pyre'],
    actors: [
      {id: 'sita', x: 480, y: 940, s: 0.96, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },

  // ch07: Stepping Into the Fire
  '07.01': {
    theme: 'night', place: 'field', cam: {z0: 1.0, z1: 1.12},
    props: ['pyre'],
    actors: [
      {id: 'sita', x: 560, y: 940, s: 0.95, dir: 1, moves: [{at: 0, walk: 160}, {at: 110, pose: 'fold'}], mood: 'calm'},
    ],
  },
  '07.02': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'vanara', x: 320, y: 940, s: 0.88, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'lankaCitizenF', x: 660, y: 940, s: 0.88, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'lankaCitizenM', x: 1260, y: 940, s: 0.88, dir: -1, pose: 'fold', mood: 'sad'},
      {id: 'sugriva', x: 1580, y: 940, s: 0.88, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '07.03': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.04, z1: 1.08},
    actors: [
      {id: 'sugriva', x: 620, y: 940, s: 0.95, dir: 1, pose: 'sitCross', mood: 'sad'},
      {id: 'hanuman', x: 1280, y: 940, s: 0.95, dir: -1, pose: 'kneelUp', mood: 'sad'},
    ],
  },
  '07.03a': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.16, z1: 1.22},
    actors: [
      {id: 'angada', x: 620, y: 940, s: 0.95, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'vibhishana', x: 1300, y: 940, s: 0.95, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '07.04': {
    theme: 'grief', place: 'field', cam: {z0: 1.40, z1: 1.46, fx: 1080, fy: 520},
    actors: [
      {id: 'lakshmana', x: 1080, y: 940, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '07.05': {
    theme: 'grief', place: 'field', cam: {z0: 1.04, z1: 1.08},
    props: ['pyreLow'],
    actors: [
      {id: 'rama', x: 1380, y: 940, s: 1.02, dir: -1, pose: 'stand', mood: 'calm', dim: 0.72},
    ],
  },
  '07.06': {
    theme: 'divine', place: 'field', cam: {z0: 1.40, z1: 1.48, fx: 1040, fy: 520},
    actors: [
      {id: 'rama', x: 1040, y: 940, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '07.07': {
    theme: 'divine', place: 'field', cam: {z0: 1.02, z1: 1.10},
    props: ['pyreGold', 'shockGold'],
    actors: [],
  },
  '07.08': {
    theme: 'divine', place: 'sky', cam: {z0: 1.0, z1: 1.06, fy: 460},
    props: ['skyBeams'],
    actors: [],
  },

  // ch08: Gods Descend, Agni Dev Appears
  '08.01': {
    theme: 'divine', place: 'sky', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'brahma', x: 380, y: 580, s: 0.82, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'shiva', x: 760, y: 540, s: 0.82, dir: 1, pose: 'hold', mood: 'calm'},
      {id: 'indra', x: 1160, y: 540, s: 0.82, dir: -1, pose: 'hold', mood: 'calm'},
      {id: 'kubera', x: 1540, y: 580, s: 0.82, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '08.02': {
    theme: 'divine', place: 'sky', cam: {z0: 1.04, z1: 1.09},
    actors: [
      {id: 'shiva', x: 620, y: 740, s: 0.95, dir: 1, pose: 'hold', mood: 'calm'},
      {id: 'indra', x: 1280, y: 740, s: 0.95, dir: -1, pose: 'hold', mood: 'calm'},
    ],
  },
  '08.02a': {
    theme: 'divine', place: 'sky', cam: {z0: 1.0, z1: 1.05},
    props: ['skyBeams'],
    actors: [],
  },
  '08.02b': {
    theme: 'divine', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'hanuman', x: 360, y: 940, s: 0.85, dir: 1, pose: 'kneelUp', mood: 'calm'},
      {id: 'sugriva', x: 720, y: 940, s: 0.85, dir: 1, pose: 'kneelUp', mood: 'calm'},
      {id: 'vibhishana', x: 1180, y: 940, s: 0.85, dir: -1, pose: 'kneelUp', mood: 'calm'},
      {id: 'courtier2', x: 1540, y: 940, s: 0.85, dir: -1, pose: 'fold', mood: 'calm'},
    ],
    overlay: 'सब झुक गए।',
  },
  '08.03': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.04},
    props: ['mandala'],
    actors: [
      {id: 'brahma', x: 520, y: 940, s: 0.95, dir: 1, pose: 'bless', mood: 'calm', talk: true},
      {id: 'rama', x: 1400, y: 940, s: 0.95, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '08.04': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.08},
    props: ['orbVishnu'],
    actors: [
      {id: 'brahma', x: 420, y: 940, s: 0.92, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'rama', x: 1500, y: 940, s: 0.92, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '08.05': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.12},
    props: ['pyreParted', 'shockGold'],
    actors: [],
  },
  '08.06': {
    theme: 'divine', place: 'field', cam: {z0: 1.05, z1: 1.15},
    props: ['pyreParted'],
    actors: [
      {id: 'agni', x: 960, y: 940, s: 1.04, dir: 1, pose: 'bless', mood: 'calm'},
    ],
  },
  '08.07': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'agni', x: 640, y: 940, s: 0.98, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'sita', x: 1240, y: 940, s: 0.98, dir: -1, pose: 'fold', mood: 'smile'},
    ],
  },
  '08.07a': {
    theme: 'divine', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sugriva', x: 340, y: 940, s: 0.86, dir: 1, pose: 'proud', mood: 'wonder'},
      {id: 'hanuman', x: 680, y: 940, s: 0.86, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'angada', x: 1240, y: 940, s: 0.86, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'lakshmana', x: 1580, y: 940, s: 0.86, dir: -1, pose: 'stand', mood: 'smile'},
    ],
    overlay: 'सब दंग थे।',
  },
  '08.08': {
    theme: 'divine', place: 'field', cam: {z0: 1.44, z1: 1.54, fx: 960, fy: 520},
    actors: [
      {id: 'sita', x: 960, y: 940, s: 1.02, dir: 1, pose: 'fold', mood: 'smile'},
    ],
  },

  // ch09: Agni Dev's Testimony
  '09.01': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'agni', x: 460, y: 940, s: 0.92, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'sita', x: 960, y: 940, s: 0.92, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 1460, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '09.01a': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.08},
    props: ['pyreLow'],
    actors: [
      {id: 'agni', x: 580, y: 940, s: 0.95, dir: 1, pose: 'bless', mood: 'calm'},
    ],
  },
  '09.01b': {
    theme: 'divine', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'hanuman', x: 280, y: 940, s: 0.80, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'agni', x: 640, y: 940, s: 0.92, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'sita', x: 980, y: 940, s: 0.92, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'vibhishana', x: 1360, y: 940, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'sugriva', x: 1660, y: 940, s: 0.80, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '09.02': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'agni', x: 480, y: 940, s: 0.95, dir: 1, pose: 'bless', mood: 'calm', talk: true},
      {id: 'brahma', x: 1020, y: 740, s: 0.84, dir: -1, pose: 'bless', mood: 'calm'},
      {id: 'shiva', x: 1380, y: 740, s: 0.84, dir: -1, pose: 'hold', mood: 'calm'},
      {id: 'hanuman', x: 1700, y: 940, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '09.03': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'agni', x: 520, y: 940, s: 0.96, dir: 1, pose: 'point', mood: 'calm', talk: true},
      {id: 'rama', x: 1400, y: 940, s: 0.96, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '09.04': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.10},
    actors: [
      {id: 'agni', x: 520, y: 940, s: 0.98, dir: 1, pose: 'bless', mood: 'calm', talk: true},
      {id: 'sita', x: 1280, y: 940, s: 0.98, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '09.05': {
    theme: 'divine', place: 'field', cam: {z0: 1.04, z1: 1.08},
    props: ['pyreLogsEmbers'],
    actors: [
      {id: 'sita', x: 580, y: 940, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '09.06': {
    theme: 'divine', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'hanuman', x: 300, y: 940, s: 0.80, dir: 1, pose: 'kneelUp', mood: 'smile'},
      {id: 'sugriva', x: 620, y: 940, s: 0.80, dir: 1, pose: 'kneelUp', mood: 'smile'},
      {id: 'sita', x: 960, y: 940, s: 0.95, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'angada', x: 1300, y: 940, s: 0.80, dir: -1, pose: 'kneelUp', mood: 'smile'},
      {id: 'vibhishana', x: 1620, y: 940, s: 0.80, dir: -1, pose: 'kneelUp', mood: 'smile'},
    ],
  },
  '09.07': {
    theme: 'talk', place: 'field', cam: {z0: 1.42, z1: 1.50, fx: 960, fy: 520},
    actors: [
      {id: 'rama', x: 960, y: 940, s: 1.02, dir: -1, pose: 'stand', mood: 'smile'},
    ],
  },

  // ch10: Shri Ram's True Reason & Dasharatha's Blessing
  '10.01': {
    theme: 'love', place: 'field', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'sita', x: 520, y: 940, s: 0.96, dir: 1, pose: 'stand', mood: 'smile'},
      {id: 'rama', x: 1400, y: 940, s: 0.96, dir: -1, moves: [{at: 0, walk: -80}, {at: 60, pose: 'stand'}], mood: 'smile'},
    ],
  },
  '10.02': {
    theme: 'love', place: 'field', cam: {z0: 1.0, z1: 1.04},
    props: ['orbRavanaSita'],
    actors: [
      {id: 'sita', x: 460, y: 940, s: 0.92, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'rama', x: 1460, y: 940, s: 0.92, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '10.02a': {
    theme: 'love', place: 'field', cam: {z0: 1.04, z1: 1.12},
    props: ['orbRavanaGrass'],
    actors: [],
  },
  '10.03': {
    theme: 'love', place: 'field', cam: {z0: 1.04, z1: 1.10},
    props: ['orbCrowd'],
    actors: [
      {id: 'rama', x: 1360, y: 940, s: 1.0, dir: -1, pose: 'stand', mood: 'calm', talk: true},
    ],
  },
  '10.04': {
    theme: 'love', place: 'assembly', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'hanuman', x: 340, y: 940, s: 0.82, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'brahma', x: 680, y: 940, s: 0.82, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'rama', x: 1220, y: 940, s: 0.98, dir: -1, pose: 'bless', mood: 'calm', talk: true},
      {id: 'lakshmana', x: 1600, y: 940, s: 0.85, dir: -1, pose: 'stand', mood: 'smile'},
    ],
  },
  '10.05': {
    theme: 'love', place: 'field', cam: {z0: 1.0, z1: 1.03, fy: 490},
    actors: [
      {id: 'sita', x: 540, y: 940, s: 0.90, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 1380, y: 940, s: 0.90, dir: -1, pose: 'stand', mood: 'smile'},
    ],
  },
  '10.06': {
    theme: 'love', place: 'field', cam: {z0: 1.0, z1: 1.10},
    props: ['sunDawn'],
    actors: [
      {id: 'sita', x: 660, y: 940, s: 0.98, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 1260, y: 940, s: 0.98, dir: -1, pose: 'bless', mood: 'smile'},
    ],
  },
  '10.07': {
    theme: 'divine', place: 'sky', cam: {z0: 1.0, z1: 1.06},
    props: ['skyBeams'],
    actors: [
      {id: 'dasharatha', x: 960, y: 780, s: 1.0, dir: 1, pose: 'bless', mood: 'smile'},
    ],
  },
  '10.08': {
    theme: 'divine', place: 'field', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sita', x: 400, y: 940, s: 0.90, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 740, y: 940, s: 0.90, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'dasharatha', x: 1160, y: 940, s: 0.95, dir: -1, pose: 'bless', mood: 'smile'},
      {id: 'lakshmana', x: 1540, y: 940, s: 0.90, dir: -1, pose: 'fold', mood: 'smile'},
    ],
  },

  // ch11: Doubt Turned to Ash
  '11.01': {
    theme: 'grief', place: 'assembly', cam: {z0: 1.0, z1: 1.02},
    actors: [
      {id: 'hanuman', x: 280, y: 940, s: 0.80, dir: 1, pose: 'kneelUp', mood: 'calm'},
      {id: 'sita', x: 620, y: 940, s: 0.90, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 1300, y: 940, s: 0.90, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'vibhishana', x: 1640, y: 940, s: 0.80, dir: -1, pose: 'kneelUp', mood: 'calm'},
    ],
    overlay: 'सन्नाटा।',
  },
  '11.02': {
    theme: 'love', place: 'field', cam: {z0: 1.0, z1: 1.05},
    props: ['pyreLogsEmbers', 'goldenAsh'],
    actors: [],
  },
  '11.03': {
    theme: 'love', place: 'field', cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sita', x: 540, y: 940, s: 0.98, dir: 1, pose: 'stand', mood: 'smile'},
      {id: 'rama', x: 1380, y: 940, s: 0.98, dir: -1, pose: 'stand', mood: 'smile'},
    ],
  },
  '11.04': {
    theme: 'love', place: 'assembly', cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'hanuman', x: 260, y: 940, s: 0.82, dir: 1, pose: 'kneelUp', mood: 'smile'},
      {id: 'sita', x: 680, y: 940, s: 0.92, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 1240, y: 940, s: 0.92, dir: -1, pose: 'bless', mood: 'smile'},
      {id: 'sugriva', x: 1660, y: 940, s: 0.82, dir: -1, pose: 'kneelUp', mood: 'smile'},
    ],
  },
  '11.05': {
    theme: 'grief', place: 'field', cam: {z0: 1.35, z1: 1.48, fx: 960, fy: 820},
    props: ['pyreLogsEmbers', 'goldenAsh'],
    actors: [],
  },

  // ch12: Binge-Bridge Outro Tease
  '12.01': {
    theme: 'night', place: 'forest', cam: {z0: 1.0, z1: 1.05},
    props: ['valmikiHut'],
    actors: [
      {id: 'sita', x: 520, y: 940, s: 0.88, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'valmiki', x: 1340, y: 940, s: 0.88, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '12.02': {
    theme: 'night', place: 'forest', cam: {z0: 1.0, z1: 1.06},
    props: ['ashva'],
    actors: [
      {id: 'lav', x: 460, y: 940, s: 0.88, dir: 1, pose: 'bow', mood: 'smile'},
      {id: 'kush', x: 780, y: 940, s: 0.88, dir: 1, pose: 'bow', mood: 'smile'},
    ],
  },
  '12.03': {
    theme: 'night', place: 'forest', cam: {z0: 1.0, z1: 1.02},
    props: ['ashva'],
    actors: [
      {id: 'lav', x: 460, y: 940, s: 0.88, dir: 1, pose: 'bow', mood: 'smile'},
      {id: 'kush', x: 780, y: 940, s: 0.88, dir: 1, pose: 'bow', mood: 'smile'},
    ],
    overlay: 'अगली कथा: लव-कुश और अश्वमेध',
  },
};

const SHLOKA_GLOSS: Record<string, string> = {
  '01.05': 'I am not what you think I am; I swear by my own character.',
  '05.03': 'O Lakshmana, prepare a pyre for me; I do not wish to live under a false stain.',
  '06.05': 'If my mind has never strayed from Raghava, O Fire, witness of the world, protect me.',
  '10.05': 'Even though I knew Sita was pure, this trial was needed so the three worlds would witness her truth.',
};

// ---------------------------------------------------------------- Scene Rendering
const PlaceLayer: React.FC<{spec: ShotSpec; f: number; id: string}> = ({spec, f, id}) => {
  const {theme, place, freezeCloud} = spec;
  const ct = freezeCloud ? 0 : f;
  return (
    <g>
      <ThemeBackdrop theme={theme} t={f} id={id} />
      <Cloud x={360} y={170} s={0.95} t={ct} ph={0.2} />
      <Cloud x={1480} y={200} s={1.1} t={ct} ph={2.4} />
      {place === 'field' && (
        <>
          <Lanka t={f} x={1380} y={160} s={0.62} />
          <Hills y={700} c={theme === 'divine' ? '#3a2248' : '#2a1a18'} seed={`h1-${id}`} amp={55} />
        </>
      )}
      {place === 'palace' && (
        <g opacity={0.75}>
          {[260, 1660].map((px, i) => (
            <rect key={i} x={px - 32} y={140} width={64} height={740} fill="#4a2614" stroke={GOLD_D} strokeWidth={4} />
          ))}
          <rect x={220} y={120} width={1480} height={48} rx={10} fill="#5c2c16" stroke={GOLD} strokeWidth={4} />
        </g>
      )}
      {place === 'assembly' && (
        <>
          <Hills y={720} c="#281a14" seed={`ha-${id}`} amp={45} />
          <Lanka t={f} x={240} y={180} s={0.52} />
        </>
      )}
      {place === 'forest' && (
        <>
          <Hills y={710} c="#142218" seed={`hf-${id}`} amp={60} />
          {[160, 1760].map((tx, i) => (
            <g key={i} transform={`translate(${tx} 0)`}>
              <rect x={-30} y={140} width={60} height={760} fill="#261810" stroke={INK} strokeWidth={3} />
              <circle cx={0} cy={190} r={130} fill="#182e1c" opacity={0.9} />
            </g>
          ))}
        </>
      )}
      {place !== 'sky' && (
        <>
          <rect x={0} y={880} width={1920} height={200} fill={theme === 'divine' ? '#241428' : '#1b1312'} stroke={INK} strokeWidth={4} />
          <line x1={0} y1={880} x2={1920} y2={880} stroke={GOLD_D} strokeWidth={3} opacity={0.65} />
        </>
      )}
    </g>
  );
};

const PropsLayer: React.FC<{props?: PropKind[]; lt: number; f: number}> = ({props, lt, f}) => {
  if (!props || !props.length) return null;
  return (
    <>
      {props.map((p, idx) => {
        if (p === 'pyre') {
          return (
            <g key={idx}>
              <PyreLogs x={960} y={940} s={1.15} embers t={lt} />
              <Fire x={960} y={920} s={2.4} t={f + 4} />
            </g>
          );
        }
        if (p === 'pyreGold') {
          return (
            <g key={idx}>
              <PyreLogs x={960} y={940} s={1.1} embers t={lt} />
              <circle cx={960} cy={700} r={260} fill="url(#lz-glow)" opacity={0.9} />
              <Fire x={960} y={920} s={1.35} t={f} />
            </g>
          );
        }
        if (p === 'pyreLow') {
          return (
            <g key={idx}>
              <PyreLogs x={960} y={940} s={1.0} embers t={lt} />
              <Fire x={960} y={930} s={0.78} t={f} />
            </g>
          );
        }
        if (p === 'pyreParted') {
          return (
            <g key={idx}>
              <Fire x={700} y={930} s={1.05} t={f} ph={0.4} />
              <Fire x={1220} y={930} s={1.05} t={f} ph={1.8} />
            </g>
          );
        }
        if (p === 'pyreLogs') return <PyreLogs key={idx} x={960} y={940} s={1.1} t={lt} />;
        if (p === 'pyreLogsEmbers') return <PyreLogs key={idx} x={960} y={940} s={1.1} embers t={lt} />;
        if (p === 'palanquin') return <Palanquin key={idx} x={560} y={880} s={1.05} t={lt} />;
        if (p === 'lankaDusk') {
          return (
            <g key={idx}>
              <Lanka t={f} x={960} y={240} s={0.95} />
              <Flag x={360} y={900} t={f} s={1.0} />
              <Flag x={1560} y={900} t={f} s={1.0} ph={1.2} />
            </g>
          );
        }
        if (p === 'battlefield') {
          return (
            <g key={idx}>
              <Spear x={540} y={910} a={-65} s={1.0} />
              <Wheel x={1320} y={900} s={1.0} />
            </g>
          );
        }
        if (p === 'lankaGate') return <Lanka key={idx} t={f} x={1420} y={240} s={0.85} />;
        if (p === 'ashokaTree') return <AshokaTreeArch key={idx} x={1440} y={900} />;
        if (p === 'orbHanuman') {
          return (
            <Orb key={idx} x={960} y={390} r={185} open={1} t={f} tint="memory" id="orb-han">
              <g transform="translate(-70 155) scale(0.44)">
                <Actor c={CAST.hanuman.c} f={f} pose="kneelUp" mood="calm" />
              </g>
              <g transform="translate(80 155) scale(-0.44 0.44)">
                <Actor c={CAST.sita.c} f={f} pose="sitCross" mood="sad" />
              </g>
            </Orb>
          );
        }
        if (p === 'orbVishnu') {
          return (
            <Orb key={idx} x={960} y={400} r={205} open={1} t={f} tint="dream" id="orb-vis">
              <g transform="translate(-75 165) scale(0.44)">
                <Actor c={CAST.vishnu.c} f={f} pose="bless" mood="smile" />
              </g>
              <g transform="translate(75 165) scale(-0.44 0.44)">
                <Actor c={CAST.lakshmi.c} f={f} pose="bless" mood="smile" />
              </g>
            </Orb>
          );
        }
        if (p === 'orbRavanaSita') {
          return (
            <Orb key={idx} x={960} y={390} r={185} open={1} t={f} tint="memory" id="orb-rs">
              <g transform="translate(-75 155) scale(0.42)">
                <Actor c={CAST.sita.c} f={f} pose="stand" mood="calm" />
              </g>
              <g transform="translate(80 155) scale(-0.42 0.42)">
                <Actor c={CAST.ravana.c} f={f} pose="angry" mood="angry" />
              </g>
            </Orb>
          );
        }
        if (p === 'orbRavanaGrass') {
          return (
            <Orb key={idx} x={960} y={420} r={220} open={1} t={f} tint="memory" id="orb-rg">
              <g transform="translate(0 165) scale(0.48)">
                <Actor c={CAST.ravana.c} f={f} pose="angry" mood="angry" />
              </g>
            </Orb>
          );
        }
        if (p === 'orbCrowd') {
          return (
            <Orb key={idx} x={560} y={400} r={180} open={1} t={f} tint="vision" id="orb-cr">
              <g transform="translate(-65 150) scale(0.44)">
                <Actor c={CAST.lankaCitizenM.c} f={f} pose="point" mood="wonder" />
              </g>
              <g transform="translate(65 150) scale(-0.44 0.44)">
                <Actor c={CAST.lankaCitizenF.c} f={f} pose="fold" mood="wonder" />
              </g>
            </Orb>
          );
        }
        if (p === 'shockGold') return <ShockwaveRings key={idx} x={960} y={540} t={lt} col={GOLD} />;
        if (p === 'shockRed') return <ShockwaveRings key={idx} x={960} y={540} t={lt} col={RED} />;
        if (p === 'mandala') return <CosmicMandala key={idx} x={960} y={480} t={lt} />;
        if (p === 'skyBeams') return <SkyBeams key={idx} t={lt} />;
        if (p === 'sunDawn') return <SunProp key={idx} x={960} y={320} r={95} t={f} />;
        if (p === 'goldenAsh') return <GoldenAshParticles key={idx} t={lt} />;
        if (p === 'valmikiHut') return <ValmikiHut key={idx} x={1580} y={900} />;
        if (p === 'ashva') {
          return (
            <g key={idx} transform="translate(1380 940) scale(-0.92 0.92)">
              <Ashva t={f} gallop={0.25} />
            </g>
          );
        }
        return null;
      })}
    </>
  );
};

const ShotScene: React.FC<{line: Line; first: boolean}> = ({line, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sStart = line.start;
  const sEnd = line.next ?? line.end;
  const dur = Math.max(0.2, sEnd - sStart);
  const u = clamp01(t / dur);
  const fade = first ? 1 : interpolate(t, [0, OVER / FPS], [0, 1], {extrapolateRight: 'clamp'});

  const spec = SHOT_SPECS[line.id] ?? {theme: (line.theme as ThemeId) || 'night', place: 'field', actors: []};
  const cam = spec.cam ?? {z0: 1.0, z1: 1.04};
  const z = cam.z0 + (cam.z1 - cam.z0) * u;
  const fx = cam.fx ?? 960;
  const fy = cam.fy ?? 540;
  const camX = 960 - fx * z;
  const camY = 540 - fy * z;
  const sid = line.id.replace(/\W/g, '_');

  // Subtle curtain close during 12.03 so LeelaOutro takes over cleanly at STORY_END
  const curtainClose = line.id === '12.03' ? clamp01((t - 1.2) / 3.0) : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          <PlaceLayer spec={spec} f={f} id={sid} />
          <PropsLayer props={spec.props} lt={t} f={f} />
          {spec.actors.map((a, idx) => {
            const entry = CAST[a.id];
            if (!entry) return null;
            const sc = a.s ?? 0.95;
            const dir = a.dir ?? (a.x < 960 ? 1 : -1);
            const talkAmt = a.talk ? 0.85 * Math.abs(Math.sin(f * 0.85)) : 0;
            const y = a.y ?? 940;
            return (
              <g
                key={`${a.id}-${idx}`}
                transform={`translate(${a.x} ${y}) scale(${dir * sc} ${sc})`}
                opacity={a.dim ?? 1}
              >
                <Actor
                  c={entry.c}
                  f={f}
                  pose={a.moves ? undefined : (a.pose ?? entry.p)}
                  moves={a.moves}
                  total={Math.max(30, FR(dur))}
                  mood={a.mood ?? entry.mood ?? 'calm'}
                  talk={talkAmt}
                  tOffset={idx * 37}
                />
              </g>
            );
          })}
          <Dust t={f} n={24} />
        </g>
        {line.chant && <rect width={1920} height={1080} fill="#000" opacity={0.18} />}
        <HangingDeepas t={f} />
        {(spec.theme === 'night' || spec.theme === 'grief' || spec.theme === 'divine') && (
          <HangingStars t={f} opacity={spec.theme === 'night' ? 0.85 : 0.45} />
        )}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.62} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.38} />
        {curtainClose > 0 && <Stage open={1 - curtainClose} t={f} />}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ChantCard & Subtitles
function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Shri Ram', 'Ram', 'Rama', 'Sita', 'Lakshmana', 'Hanuman', 'Vibhishana',
    'Sugriva', 'Angada', 'Agni Dev', 'Agni', 'Brahma', 'Shiva', 'Dasharatha',
    'Valmiki', 'Ravana', 'Lanka', 'Lav', 'Kush', 'Ashwamedha', 'Ayodhya',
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

// ---------------------------------------------------------------- Main SitaAgniParikshaFilm Composition
export const SitaAgniParikshaFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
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
      <LeelaOutro platform={platform} bg={false} nextEn="Lav-Kush and Ashwamedha" nextHi="लव-कुश और अश्वमेध" theme="night" />
    </Sequence>

    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute', top: 24, right: 24, width: 72, height: 72,
        opacity: 0.85, pointerEvents: 'none', zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-sita-agni-pariksha/voice.wav')} />
  </AbsoluteFill>
);
