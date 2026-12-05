// #74 Sita Dharti Mein Samaa film, Leela standard (id film-r-sita-dharti-mein-samaa).
// Title: Sita Dharti Mein Kyun Samaa Gayi? | Valmiki Ramayan
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_D, INK} from '../Figure';
import type {Char, Mood} from '../Figure';
import {CAST} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {
  AshramHut, BanyanTree, Chariot, Cloud, CrownProp, Defs, Dust, EarthCrack, EarthThrone,
  Fire, Flag, Ground, HangingDeepas, HangingStars, Hills, NaimishaPavilion, Orb,
  RiverBank, RoyalScroll, RoyalThrone, Stage, SunProp, Yupa,
} from '../Set';
import {Ashva, type AshvaCoat, Shesha, Vasuki} from '../Creatures';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import timeline from '../../../public/film-r-sita-dharti-mein-samaa/timeline.json';

const FPS = 30;
const OVER = 18; // 0.6 s smooth dissolve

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
export const SD_STORY_END = SHOT_DUR;
export const SD_STORY_END_FRAME = Math.round(SD_STORY_END * FPS);
export const SITA_DHARTI_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const fadeWindow = (lt: number, d: number, f = 0.35) =>
  Math.min(clamp01(lt / f), clamp01((d - lt) / f));

const SHLOKA_GLOSS: Record<string, string> = {
  '01.05': 'O son of Dasharatha, having heard Sita’s pure vow, let her speak her oath before the assembly.',
  '05.03': 'I have never spoken a lie, O delight of the Raghus; these two are your own sons.',
  '06.02': 'O noble knower of dharma, I have full faith in your words; yet for the people I seek her oath.',
  '09.02': 'If in thought I have never turned to anyone other than Rama, let Goddess Earth grant me an opening.',
  '11.06': 'O Rama of noble vows, do not grieve; Sita has returned to her eternal abode.',
};

const ShockwaveRings: React.FC<{x: number; y: number; t: number; col?: string}> = ({x, y, t, col = '#ffd875'}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.85 + i * 0.33) % 1;
      return (
        <circle
          key={i}
          r={55 + p * 320}
          fill="none"
          stroke={col}
          strokeWidth={Math.max(1.5, 6 * (1 - p))}
          opacity={(1 - p) * 0.72}
        />
      );
    })}
  </g>
);

const FallingPetals: React.FC<{t: number; n?: number}> = ({t, n = 28}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const x = ((i * 223 + Math.sin(t * 1.4 + i) * 45) % 1920 + 1920) % 1920;
      const y = (i * 117 + t * (48 + (i % 4) * 16)) % 1080;
      const rot = (t * 55 + i * 40) % 360;
      return (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={10}
          ry={5}
          transform={`rotate(${rot} ${x} ${y})`}
          fill={i % 3 === 0 ? '#ffd875' : '#fbf5e8'}
          opacity={0.78}
        />
      );
    })}
  </g>
);

type ActorSpec = {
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
  eyes?: number;
  tear?: number;
  itemR?: Char['itemR'];
  halo?: boolean;
};

type PropKey =
  | 'pavilion'
  | 'deepas'
  | 'royalThroneR'
  | 'royalThroneC'
  | 'crownPropR'
  | 'crownPropMacro'
  | 'ashramHutL'
  | 'ashramHutC'
  | 'banyanL'
  | 'banyanR'
  | 'yupaR'
  | 'fireL'
  | 'fireC'
  | 'tamsaRiver'
  | 'sarayuRiver'
  | 'royalScrollMacro'
  | 'royalScrollHand'
  | 'bowGroundMacro'
  | 'earthCrackFaint'
  | 'earthCrackGlow'
  | 'earthCrackWide'
  | 'earthCrackMacro'
  | 'earthCrackSealed'
  | 'earthCrackSealedMacro'
  | 'earthThroneRise'
  | 'earthThroneC'
  | 'earthThroneSink'
  | 'nagas'
  | 'ashvaRideR'
  | 'ashvaRideL'
  | 'orbLavKush'
  | 'orbBanyan'
  | 'orbLankaFire'
  | 'orbGanga'
  | 'orbTwinsHut'
  | 'orbJanaka'
  | 'petals'
  | 'shockC'
  | 'flashEarly'
  | 'curtainClose';

type ShotSpec = {
  theme?: ThemeId;
  cam?: {z0: number; z1: number; px0?: number; px1?: number; py0?: number; py1?: number; fx?: number; fy?: number};
  actors: ActorSpec[];
  props?: PropKey[];
  overlay?: string;
  spotlight?: boolean;
  shakeAt?: number;
  shakeAmp?: number;
  ashvaCoat?: AshvaCoat;
};

const SHOT_SPECS: Record<string, ShotSpec> = {
  // ---- CH 01: Hook & Opening Shloka
  '01.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'नैमिषारण्य सभा',
    props: ['pavilion', 'deepas', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 360, y: 920, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', dim: 0.7},
      {id: 'vasishtha', x: 860, y: 920, s: 0.9, dir: -1, pose: 'sitCross', mood: 'wonder', dim: 0.85},
      {id: 'vishvamitra', x: 1120, y: 920, s: 0.9, dir: -1, pose: 'sitCross', mood: 'wonder', dim: 0.85},
      {id: 'ramaKing', x: 1540, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '01.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'अंतिम परीक्षा?',
    props: ['pavilion', 'deepas', 'orbLavKush'],
    actors: [
      {id: 'sitaAshram', x: 460, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm', dim: 0.7},
    ],
  },
  '01.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.04, px0: -40, px1: 40},
    props: ['pavilion', 'deepas', 'royalThroneR'],
    actors: [
      {id: 'ascetic1', x: 320, y: 920, s: 0.9, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king1', x: 640, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king2', x: 960, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'ramaKing', x: 1520, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '01.04': {
    theme: 'talk',
    cam: {z0: 1.15, z1: 1.32, fy: 880},
    props: ['pavilion', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.15, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.05': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.1},
    props: ['pavilion', 'deepas', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 520, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm', halo: true},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'calm', dim: 0.8},
    ],
  },
  '01.06': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.24, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.18, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '01.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'किसने बुलाया था?',
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 480, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ramaKing', x: 1440, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },

  // ---- CH 02: Royal Summons
  '02.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'servant1', x: 580, y: 920, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'calm'},
    ],
  },
  '02.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'orbLavKush'],
    actors: [
      {id: 'ramaKing', x: 1420, y: 920, s: 1.02, dir: -1, pose: 'think', mood: 'calm'},
    ],
  },
  '02.03': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.22, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.15, dir: -1, pose: 'stand', mood: 'smile'},
    ],
  },
  '02.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -40, px1: 40},
    props: ['banyanL', 'ashvaRideR'],
    ashvaCoat: 'brown',
    actors: [
      {id: 'ayodhyaSoldier1', x: 460, x1: 1120, y: 920, s: 0.94, dir: 1, pose: 'hold', mood: 'calm'},
    ],
  },
  '02.04a': {
    theme: 'talk',
    cam: {z0: 1.02, z1: 1.1, px0: -30, px1: 30},
    props: ['banyanR', 'ashvaRideR'],
    ashvaCoat: 'black',
    actors: [
      {id: 'ayodhyaSoldier1', x: 520, x1: 1080, y: 920, s: 0.96, dir: 1, pose: 'hold', mood: 'calm'},
      {id: 'ayodhyaSoldier2', x: 320, x1: 880, y: 920, s: 0.92, dir: 1, pose: 'hold', mood: 'calm'},
    ],
  },
  '02.05': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.14},
    overlay: 'एक कठोर शर्त',
    props: ['pavilion', 'royalScrollMacro'],
    actors: [],
  },
  '02.06': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'royalThroneR', 'royalScrollHand'],
    actors: [
      {id: 'servant1', x: 640, y: 920, s: 0.98, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1360, y: 920, s: 1.02, dir: -1, pose: 'point', mood: 'calm', talk: 1},
    ],
  },
  '02.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['ashramHutL', 'banyanR'],
    actors: [
      {id: 'ayodhyaSoldier1', x: 1400, x1: 960, y: 920, s: 0.96, dir: -1, pose: 'walk', mood: 'calm'},
    ],
  },
  '02.08': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['ashramHutL', 'banyanR'],
    actors: [
      {id: 'servant1', x: 620, y: 920, s: 0.98, dir: 1, pose: 'bow', mood: 'calm'},
      {id: 'valmiki', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '02.09': {
    theme: 'talk',
    cam: {z0: 1.02, z1: 1.1},
    props: ['ashramHutL'],
    actors: [
      {id: 'servant1', x: 560, y: 920, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'valmiki', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '02.10': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.22, fy: 460},
    props: ['fireL'],
    actors: [
      {id: 'valmiki', x: 960, y: 920, s: 1.15, dir: -1, pose: 'sitCross', mood: 'calm', talk: 1},
    ],
  },
  '02.11': {
    theme: 'talk',
    cam: {z0: 1.08, z1: 1.0},
    props: ['banyanL', 'ashvaRideL'],
    ashvaCoat: 'brown',
    actors: [
      {id: 'ayodhyaSoldier1', x: 1320, x1: 680, y: 920, s: 0.94, dir: -1, pose: 'hold', mood: 'calm'},
    ],
  },
  '02.12': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.04},
    props: ['ashramHutC', 'banyanL', 'banyanR'],
    actors: [],
  },
  '02.13': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -25, px1: 25},
    overlay: 'क्या वे राजी हुईं?',
    props: ['ashramHutC', 'banyanL'],
    actors: [
      {id: 'valmiki', x: 560, x1: 860, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },

  // ---- CH 03: Night at Tamsa Ashram
  '03.01': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    props: ['ashramHutL', 'petals'],
    actors: [
      {id: 'valmiki', x: 620, y: 920, s: 1.0, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'sitaAshram', x: 1260, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '03.02': {
    theme: 'love',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.24, fy: 540},
    props: ['ashramHutL', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.16, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '03.03': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05, px0: -30, px1: 30},
    props: ['ashramHutL', 'tamsaRiver', 'petals'],
    actors: [],
  },
  '03.04': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05},
    props: ['ashramHutL'],
    actors: [
      {id: 'lav', x: 740, y: 920, s: 0.94, dir: 1, pose: 'lieBack', mood: 'smile', itemR: 'none'},
      {id: 'kush', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'lieBack', mood: 'smile', itemR: 'none'},
    ],
  },
  '03.05': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.08},
    props: ['ashramHutL', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 640, y: 920, s: 1.0, dir: 1, pose: 'kneelHan', mood: 'smile'},
      {id: 'lav', x: 1080, y: 920, s: 0.92, dir: -1, pose: 'lieBack', mood: 'smile', itemR: 'none'},
      {id: 'kush', x: 1380, y: 920, s: 0.92, dir: -1, pose: 'lieBack', mood: 'smile', itemR: 'none'},
    ],
  },
  '03.06': {
    theme: 'love',
    cam: {z0: 1.08, z1: 1.18, fy: 780},
    props: ['earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.06, dir: 1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '03.07': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.08},
    props: ['ashramHutL', 'orbBanyan'],
    actors: [
      {id: 'sitaAshram', x: 560, y: 920, s: 1.0, dir: 1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '03.08': {
    theme: 'love',
    cam: {z0: 1.18, z1: 0.96, fy: 500},
    props: ['ashramHutL', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', talk: 1},
    ],
  },
  '03.09': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05},
    props: ['ashramHutC', 'banyanL', 'banyanR', 'petals'],
    actors: [],
  },
  '03.09a': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    props: ['ashramHutL'],
    actors: [
      {id: 'sitaAshram', x: 760, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'},
      {id: 'lav', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 1360, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '03.09b': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    props: ['ashramHutL', 'banyanR'],
    actors: [
      {id: 'sitaAshram', x: 640, x1: 1200, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '03.10': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06, px0: -30, px1: 30},
    props: ['banyanL', 'banyanR', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 560, x1: 860, y: 920, s: 0.98, dir: 1, pose: 'walk', mood: 'calm'},
      {id: 'valmiki', x: 960, x1: 1260, y: 920, s: 1.02, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '03.11': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.04},
    props: ['banyanL', 'banyanR'],
    actors: [
      {id: 'sitaAshram', x: 760, y: 920, s: 0.85, dir: 1, pose: 'walk', mood: 'calm'},
      {id: 'valmiki', x: 1080, y: 920, s: 0.88, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '03.12': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'आगे क्या हुआ?',
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'king1', x: 420, y: 920, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'king2', x: 740, y: 920, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'servant1', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'ascetic1', x: 1480, y: 920, s: 0.92, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },

  // ---- CH 04: Naimisha Grand Assembly
  '04.01': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.0, py0: -25, py1: 15},
    props: ['pavilion', 'deepas', 'yupaR'],
    actors: [
      {id: 'vasishtha', x: 320, y: 920, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king1', x: 680, y: 920, s: 0.92, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'sugriva', x: 1200, y: 920, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
      {id: 'vibhishana', x: 1560, y: 920, s: 0.92, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '04.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, px0: -80, px1: 80},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 340, y: 920, s: 0.96, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 740, y: 920, s: 0.96, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'sugriva', x: 1180, y: 920, s: 0.96, dir: -1, pose: 'sitCross', mood: 'calm'},
      {id: 'vibhishana', x: 1560, y: 920, s: 0.96, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '04.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, px0: -25, px1: 25},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'servant1', x: 360, y: 920, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'ascetic1', x: 740, y: 920, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'ascetic2', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'king1', x: 1540, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '04.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07, px0: 30, px1: -30},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'king1', x: 520, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'king2', x: 960, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'vasishtha', x: 1400, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '04.05': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 340, y: 920, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'vishvamitra', x: 740, y: 920, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'king1', x: 1180, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'king2', x: 1560, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '04.05a': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.08},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 480, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'king1', x: 960, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'king2', x: 1440, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '04.05b': {
    theme: 'divine',
    cam: {z0: 1.08, z1: 1.15},
    props: ['pavilion'],
    actors: [
      {id: 'ascetic1', x: 640, y: 920, s: 1.06, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'ascetic2', x: 1280, y: 920, s: 1.06, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '04.06': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'deepas', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 640, x1: 960, y: 920, s: 1.04, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '04.07': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 480},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '04.08': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.18, fy: 480},
    props: ['pavilion', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '04.09': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 480, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '04.10': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 480},
    props: ['pavilion', 'royalThroneC'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.12, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '04.11': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.0},
    overlay: 'सबसे पहले किसने कहा?',
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 400, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'valmiki', x: 560, x1: 820, y: 920, s: 1.02, dir: 1, pose: 'walk', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },

  // ---- CH 05: Valmiki's Oath
  '05.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 760, y: 920, s: 1.06, dir: 1, pose: 'bless', mood: 'calm', halo: true},
    ],
  },
  '05.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 540, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ramaKing', x: 1440, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'calm'},
    ],
  },
  '05.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.1},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 520, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'calm', halo: true},
      {id: 'lav', x: 1140, y: 920, s: 0.98, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 1420, y: 920, s: 0.98, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
    ],
  },
  '05.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.14, fy: 480},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 640, y: 920, s: 1.06, dir: 1, pose: 'point', mood: 'calm', talk: 1},
      {id: 'ramaKing', x: 1420, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'calm'},
    ],
  },
  '05.05': {
    theme: 'divine',
    cam: {z0: 1.08, z1: 0.98},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 400, y: 920, s: 1.02, dir: 1, pose: 'point', mood: 'calm'},
      {id: 'sitaAshram', x: 960, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'lav', x: 1300, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 1520, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '05.06': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.14},
    overlay: 'हज़ारों वर्षों की तपस्या',
    props: ['pavilion', 'fireL'],
    actors: [
      {id: 'valmiki', x: 1180, y: 920, s: 1.08, dir: -1, pose: 'bless', mood: 'calm', halo: true},
    ],
  },
  '05.07': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'valmiki', x: 960, y: 920, s: 1.16, dir: 1, pose: 'bless', mood: 'calm', talk: 1, halo: true},
    ],
  },
  '05.08': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 420, y: 920, s: 0.98, dir: 1, pose: 'bow', mood: 'wonder'},
      {id: 'vishvamitra', x: 960, y: 920, s: 0.98, dir: 1, pose: 'bow', mood: 'wonder'},
      {id: 'king1', x: 1500, y: 920, s: 0.98, dir: -1, pose: 'bow', mood: 'wonder'},
    ],
  },
  '05.08a': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion'],
    actors: [
      {id: 'lakshmana', x: 480, y: 920, s: 1.0, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'bharata', x: 960, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'wonder'},
      {id: 'shatrughna', x: 1440, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '05.09': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.1},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 640, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'calm', halo: true},
      {id: 'sitaAshram', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '05.10': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.15, fy: 480},
    props: ['pavilion', 'royalThroneC'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.08, dir: -1, pose: 'sitThrone', mood: 'calm'},
    ],
  },
  '05.11': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'श्रीराम ने क्या कहा?',
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 520, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ramaKing', x: 1420, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },

  // ---- CH 06: Ram's Dilemma & Demand
  '06.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 540, y: 920, s: 1.02, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'ramaKing', x: 1380, y: 920, s: 1.02, dir: -1, pose: 'bow', mood: 'calm'},
    ],
  },
  '06.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.09},
    props: ['pavilion', 'deepas', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 560, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ramaKing', x: 1380, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '06.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'valmiki', x: 560, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ramaKing', x: 1380, y: 920, s: 1.04, dir: -1, pose: 'fold', mood: 'calm', talk: 1},
    ],
  },
  '06.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.1, px0: 20, px1: -40},
    props: ['pavilion'],
    actors: [
      {id: 'valmiki', x: 600, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ramaKing', x: 1340, y: 920, s: 1.04, dir: -1, pose: 'stand', mood: 'sad', talk: 1},
    ],
  },
  '06.05': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'orbLankaFire'],
    actors: [
      {id: 'ramaKing', x: 1420, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '06.06': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.16, fy: 780},
    overlay: 'राजधर्म का बोझ',
    props: ['pavilion', 'crownPropMacro'],
    actors: [],
  },
  '06.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -30, px1: 30},
    props: ['pavilion'],
    actors: [
      {id: 'servant1', x: 360, y: 920, s: 0.94, dir: 1, pose: 'think', mood: 'calm', dim: 0.7},
      {id: 'king1', x: 760, y: 920, s: 0.94, dir: -1, pose: 'think', mood: 'calm', dim: 0.7},
      {id: 'king2', x: 1180, y: 920, s: 0.94, dir: 1, pose: 'fold', mood: 'calm', dim: 0.7},
      {id: 'ascetic1', x: 1560, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7},
    ],
  },
  '06.08': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.14, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '06.09': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'ramaKing', x: 1420, y: 920, s: 1.04, dir: -1, pose: 'point', mood: 'sad', talk: 1},
      {id: 'vasishtha', x: 420, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'king1', x: 840, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '06.10': {
    theme: 'talk',
    shakeAt: 0.1,
    shakeAmp: 3.5,
    cam: {z0: 1.04, z1: 1.12},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 640, y: 920, s: 1.04, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'vishvamitra', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '06.11': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'फिर से परीक्षा',
    props: ['pavilion', 'royalThroneR', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 480, y: 920, s: 0.98, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '06.12': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 460},
    overlay: 'क्या सीता ने विरोध किया?',
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },

  // ---- CH 07: Sita's Silence & Memory Cascade
  '07.01': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '07.02': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.04},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 480, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '07.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'deepas'],
    actors: [],
  },
  '07.04': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'लंका की अग्नि',
    props: ['pavilion', 'orbLankaFire'],
    actors: [
      {id: 'sitaAshram', x: 1360, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '07.05': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'गंगा तट पर अकेली',
    props: ['pavilion', 'orbGanga'],
    actors: [
      {id: 'sitaAshram', x: 520, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'sad'},
    ],
  },
  '07.06': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.1},
    overlay: 'बारह वर्ष का वनवास',
    props: ['pavilion', 'orbTwinsHut'],
    actors: [
      {id: 'sitaAshram', x: 460, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '07.07': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.04},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 480, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '07.08': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06, px0: -35, px1: 35},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 320, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm', dim: 0.7},
      {id: 'king1', x: 740, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm', dim: 0.7},
      {id: 'king2', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'sitCross', mood: 'calm', dim: 0.7},
      {id: 'servant1', x: 1580, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7},
    ],
  },
  '07.09': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.2, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.15, dir: 1, pose: 'fold', mood: 'sad', eyes: 0.2},
    ],
  },
  '07.10': {
    theme: 'grief',
    cam: {z0: 1.1, z1: 1.02},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.1, dir: 1, pose: 'fold', mood: 'calm', talk: 1},
    ],
  },
  '07.11': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.08, z1: 0.98},
    props: ['pavilion', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '07.12': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06, py0: 0, py1: 30},
    overlay: 'किसके सामने?',
    props: ['pavilion', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.06, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },

  // ---- CH 08: Turning to Mother Earth
  '08.01': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 520, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '08.02': {
    theme: 'grief',
    cam: {z0: 1.15, z1: 1.3, fy: 880},
    props: ['pavilion', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '08.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'orbJanaka'],
    actors: [
      {id: 'sitaAshram', x: 1360, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '08.04': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 480},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'fold', mood: 'calm', eyes: 0.25},
    ],
  },
  '08.05': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion'],
    actors: [
      {id: 'lakshmana', x: 380, y: 920, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'bharata', x: 760, y: 920, s: 0.96, dir: 1, pose: 'fold', mood: 'wonder'},
      {id: 'vasishtha', x: 1180, y: 920, s: 0.96, dir: -1, pose: 'sitCross', mood: 'wonder'},
      {id: 'vishvamitra', x: 1540, y: 920, s: 0.96, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '08.06': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion'],
    actors: [
      {id: 'lakshmana', x: 640, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'bharata', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'hold', mood: 'sad'},
    ],
  },
  '08.07': {
    theme: 'grief',
    cam: {z0: 1.02, z1: 1.1},
    props: ['pavilion', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.06, dir: 1, pose: 'bow', mood: 'calm'},
    ],
  },
  '08.08': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.28, fy: 450},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.18, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '08.09': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'धरती माँ',
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 520, y: 920, s: 1.02, dir: 1, pose: 'bow', mood: 'calm', talk: 1},
      {id: 'ramaKing', x: 1460, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
  '08.10': {
    theme: 'grief',
    shakeAt: 0.1,
    shakeAmp: 3,
    cam: {z0: 1.06, z1: 1.16, fy: 480},
    props: ['pavilion', 'royalThroneC'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.1, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '08.11': {
    theme: 'grief',
    cam: {z0: 1.1, z1: 1.22, fy: 880},
    overlay: 'अंतिम शपथ?',
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },

  // ---- CH 09: The Final Oath & Earthquake
  '09.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'deepas', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.06, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '09.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.1},
    props: ['pavilion', 'deepas', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '09.03': {
    theme: 'divine',
    cam: {z0: 1.12, z1: 1.24, fy: 620},
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.14, dir: 1, pose: 'fold', mood: 'calm', talk: 1, halo: true},
    ],
  },
  '09.04': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'तीन बार शपथ',
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '09.05': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.12},
    props: ['pavilion', 'earthCrackWide', 'shockC'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.08, dir: 1, pose: 'bless', mood: 'calm', talk: 1, halo: true},
    ],
  },
  '09.06': {
    theme: 'divine',
    shakeAt: 0.0,
    shakeAmp: 6,
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'deepas', 'earthCrackWide', 'shockC'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.04, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '09.06c': {
    theme: 'divine',
    shakeAt: 0.0,
    shakeAmp: 4,
    cam: {z0: 1.15, z1: 1.26, fy: 900},
    props: ['pavilion', 'earthCrackMacro'],
    actors: [],
  },
  '09.06a': {
    theme: 'divine',
    shakeAt: 0.0,
    shakeAmp: 3,
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 420, y: 920, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'king1', x: 960, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'king2', x: 1500, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '09.06b': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion'],
    actors: [
      {id: 'bharata', x: 640, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'shatrughna', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '09.07': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08, py0: 25, py1: -30},
    props: ['pavilion', 'petals'],
    actors: [
      {id: 'brahma', x: 580, y: 520, s: 0.85, dir: 1, pose: 'bless', mood: 'wonder'},
      {id: 'indra', x: 1340, y: 520, s: 0.85, dir: -1, pose: 'hold', mood: 'wonder'},
    ],
  },
  '09.08': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, px0: -25, px1: 25},
    props: ['pavilion', 'earthCrackWide'],
    actors: [
      {id: 'lav', x: 380, x1: 680, y: 920, s: 0.98, dir: 1, pose: 'walk', mood: 'sad', itemR: 'none'},
      {id: 'kush', x: 560, x1: 840, y: 920, s: 0.98, dir: 1, pose: 'walk', mood: 'sad', itemR: 'none'},
      {id: 'sitaAshram', x: 1280, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '09.09': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion'],
    actors: [
      {id: 'valmiki', x: 660, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'lav', x: 1080, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'sad', itemR: 'none'},
      {id: 'kush', x: 1320, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'sad', itemR: 'none'},
    ],
  },
  '09.10': {
    theme: 'divine',
    shakeAt: 0.1,
    shakeAmp: 4,
    cam: {z0: 1.12, z1: 1.24, fy: 880},
    props: ['pavilion', 'earthCrackMacro'],
    actors: [],
  },
  '09.11': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'धरती से क्या निकला?',
    props: ['pavilion', 'earthCrackWide', 'flashEarly', 'shockC'],
    actors: [
      {id: 'sitaAshram', x: 960, y: 920, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },

  // ---- CH 10: Bhumi Devi & Golden Throne
  '10.01': {
    theme: 'divine',
    shakeAt: 0.0,
    shakeAmp: 5,
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthCrackWide', 'shockC'],
    actors: [
      {id: 'sitaAshram', x: 520, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '10.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 360, y: 920, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'vishvamitra', x: 740, y: 920, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'king1', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'wonder'},
      {id: 'king2', x: 1560, y: 920, s: 0.94, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '10.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, py0: 30, py1: -20},
    props: ['pavilion', 'earthCrackWide', 'earthThroneRise'],
    actors: [],
  },
  '10.04': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.1},
    props: ['pavilion', 'earthCrackWide', 'nagas', 'earthThroneC'],
    actors: [],
  },
  '10.05': {
    theme: 'divine',
    cam: {z0: 1.12, z1: 1.04, fy: 620},
    overlay: 'धरती माता',
    props: ['pavilion', 'earthThroneC'],
    actors: [
      {id: 'bhumiDevi', x: 960, y: 840, s: 1.06, dir: 1, pose: 'sitThrone', mood: 'smile', halo: true},
    ],
  },
  '10.06': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'earthThroneC', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 800, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'bhumiDevi', x: 1120, y: 920, s: 1.02, dir: -1, pose: 'bless', mood: 'smile'},
    ],
  },
  '10.07': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'earthThroneC', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 860, y: 840, s: 0.96, dir: 1, pose: 'sitThrone', mood: 'calm'},
      {id: 'bhumiDevi', x: 1060, y: 840, s: 0.96, dir: -1, pose: 'sitThrone', mood: 'smile'},
    ],
  },
  '10.08': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'earthThroneC', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 860, y: 840, s: 0.94, dir: 1, pose: 'sitThrone', mood: 'calm'},
      {id: 'bhumiDevi', x: 1060, y: 840, s: 0.94, dir: -1, pose: 'sitThrone', mood: 'smile'},
    ],
  },
  '10.08a': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'petals'],
    actors: [
      {id: 'servant1', x: 360, y: 920, s: 0.94, dir: 1, pose: 'kneelHan', mood: 'calm'},
      {id: 'king1', x: 740, y: 920, s: 0.94, dir: 1, pose: 'kneelHan', mood: 'calm'},
      {id: 'ascetic1', x: 1180, y: 920, s: 0.94, dir: -1, pose: 'kneelHan', mood: 'calm'},
      {id: 'ascetic2', x: 1560, y: 920, s: 0.94, dir: -1, pose: 'kneelHan', mood: 'calm'},
    ],
  },
  '10.08b': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.1},
    props: ['pavilion', 'earthThroneC', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 860, y: 840, s: 0.98, dir: 1, pose: 'sitThrone', mood: 'calm', halo: true},
      {id: 'bhumiDevi', x: 1060, y: 840, s: 0.98, dir: -1, pose: 'sitThrone', mood: 'smile', halo: true},
    ],
  },
  '10.09': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, py0: -20, py1: 30},
    props: ['pavilion', 'earthCrackWide', 'earthThroneSink', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 870, y: 840, y1: 1080, s: 0.94, dir: 1, pose: 'sitThrone', mood: 'calm'},
      {id: 'bhumiDevi', x: 1050, y: 840, y1: 1080, s: 0.94, dir: -1, pose: 'sitThrone', mood: 'smile'},
    ],
  },
  '10.10': {
    theme: 'divine',
    shakeAt: 0.4,
    shakeAmp: 4,
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthCrackSealed', 'shockC'],
    actors: [
      {id: 'ramaKing', x: 1380, x1: 960, y: 920, s: 1.04, dir: -1, pose: 'kneelHan', mood: 'sad'},
    ],
  },
  '10.11': {
    theme: 'divine',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.0},
    overlay: 'सीता के जाने के बाद?',
    props: ['pavilion', 'earthCrackSealed'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.06, dir: -1, pose: 'kneelHan', mood: 'sad', tear: 1},
    ],
  },

  // ---- CH 11: Aftermath, Brahma's Consolation & Callbacks
  '11.01': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.03},
    props: ['pavilion', 'earthCrackSealed', 'petals'],
    actors: [],
  },
  '11.02': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.2, fy: 560},
    props: ['pavilion', 'earthCrackSealed'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.1, dir: -1, pose: 'kneelHan', mood: 'sad', tear: 1, itemR: 'staff'},
    ],
  },
  '11.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthCrackSealed'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.06, dir: -1, pose: 'bow', mood: 'angry'},
    ],
  },
  '11.04': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.22, fy: 460},
    props: ['pavilion'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.14, dir: -1, pose: 'bow', mood: 'angry', tear: 1, talk: 1},
    ],
  },
  '11.05': {
    theme: 'grief',
    cam: {z0: 1.04, z1: 0.98},
    props: ['pavilion', 'earthCrackSealed'],
    actors: [
      {id: 'brahma', x: 640, y: 760, s: 1.02, dir: 1, pose: 'bless', mood: 'calm', halo: true},
      {id: 'ramaKing', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '11.06': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.09},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'brahma', x: 660, y: 840, s: 1.02, dir: 1, pose: 'bless', mood: 'calm', halo: true},
      {id: 'ramaKing', x: 1260, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '11.07': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'earthCrackSealed'],
    actors: [
      {id: 'brahma', x: 660, y: 920, s: 1.02, dir: 1, pose: 'bless', mood: 'calm', talk: 1},
      {id: 'ramaKing', x: 1280, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'sad', itemR: 'none'},
    ],
  },
  '11.08': {
    theme: 'grief',
    cam: {z0: 1.06, z1: 1.14, fy: 880},
    props: ['pavilion', 'bowGroundMacro'],
    actors: [],
  },
  '11.09': {
    theme: 'grief',
    cam: {z0: 1.1, z1: 1.02},
    props: ['pavilion'],
    actors: [
      {id: 'brahma', x: 640, y: 920, s: 1.0, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'ramaKing', x: 1280, y: 920, s: 1.04, dir: -1, pose: 'fold', mood: 'sad', talk: 1, itemR: 'none'},
    ],
  },
  '11.10': {
    theme: 'grief',
    cam: {z0: 1.04, z1: 1.12, fy: 880},
    overlay: 'धरती ने निगला नहीं',
    props: ['pavilion', 'earthCrackSealed', 'petals'],
    actors: [],
  },
  '11.11': {
    theme: 'grief',
    cam: {z0: 1.06, z1: 0.98},
    props: ['pavilion', 'earthCrackSealed', 'petals'],
    actors: [],
  },
  '11.12': {
    theme: 'grief',
    cam: {z0: 1.12, z1: 1.24, fy: 880},
    props: ['pavilion', 'earthCrackSealedMacro'],
    actors: [],
  },
  '11.13': {
    theme: 'grief',
    cam: {z0: 1.04, z1: 0.96},
    props: ['pavilion', 'deepas', 'royalThroneR', 'earthCrackSealed'],
    actors: [],
  },

  // ---- CH 12: Binge-Bridge to Sarayu
  '12.01': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'कितने दिन और?',
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'ramaKing', x: 1360, y: 920, s: 0.98, dir: -1, pose: 'stand', mood: 'sad', itemR: 'staff'},
    ],
  },
  '12.02': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'सरयू की ओर क्यों?',
    props: ['sarayuRiver', 'banyanL'],
    actors: [
      {id: 'ramaKing', x: 580, x1: 1020, y: 920, s: 1.02, dir: 1, pose: 'walk', mood: 'calm', itemR: 'staff'},
    ],
  },
  '12.03': {
    theme: 'night',
    cam: {z0: 1.04, z1: 0.98},
    overlay: 'अगली कथा: सरयू का अंतिम पग',
    props: ['sarayuRiver', 'curtainClose'],
    actors: [
      {id: 'ramaKing', x: 960, y: 920, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', itemR: 'staff'},
    ],
  },
};

const ShotScene: React.FC<{line: Line; first?: boolean}> = ({line, first = false}) => {
  const f = useCurrentFrame();
  const lt = f / FPS;
  const dur = Math.max(0.2, (line.next ?? line.end) - line.start + (first ? line.start : 0));
  const p = clamp01(lt / dur);

  const spec = SHOT_SPECS[line.id] ?? {actors: []};
  const cam = spec.cam ?? {z0: 1, z1: 1.05};
  const z = interpolate(p, [0, 1], [cam.z0, cam.z1]);
  const px = interpolate(p, [0, 1], [cam.px0 ?? 0, cam.px1 ?? 0]);
  const py = interpolate(p, [0, 1], [cam.py0 ?? 0, cam.py1 ?? 0]);
  const fx = cam.fx ?? 960;
  const fy = cam.fy ?? 540;

  let shakeX = 0;
  let shakeY = 0;
  if (spec.shakeAt !== undefined && lt >= spec.shakeAt && lt <= spec.shakeAt + 1.2) {
    const amp = (spec.shakeAmp ?? 4) * (1 - clamp01((lt - spec.shakeAt) / 1.2));
    shakeX = Math.sin(lt * 55) * amp;
    shakeY = Math.cos(lt * 48) * amp * 0.6;
  }

  const theme = (spec.theme ?? line.theme ?? 'talk') as ThemeId;
  const has = (k: PropKey) => (spec.props ?? []).includes(k);
  const fadeIn = first ? 1 : clamp01(lt / 0.35);

  const throneRise = has('earthThroneRise')
    ? interpolate(p, [0, 1], [0.1, 1])
    : has('earthThroneSink')
    ? interpolate(p, [0, 1], [1, 0])
    : 1;
  const curtainClose = has('curtainClose') ? interpolate(p, [0.35, 1], [0, 0.72], {extrapolateLeft: 'clamp'}) : 0;

  return (
    <AbsoluteFill style={{opacity: fadeIn}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme={theme} t={f} w={1920} h={1080} id={`sd-f-${line.id}`} />

        <g transform={`translate(${fx + px + shakeX} ${fy + py + shakeY}) scale(${z}) translate(${-fx} ${-fy})`}>
          {theme === 'night' && <HangingStars t={f} opacity={0.85} />}
          <Cloud x={340} y={170} s={0.95} t={f} ph={0.3} />
          <Cloud x={1520} y={200} s={0.88} t={f} ph={1.8} />
          {theme === 'divine' && <SunProp x={960} y={260} r={110} t={f} />}
          <Hills y={790} c="#3e281a" seed={`sd-${line.id}`} amp={55} />

          {has('pavilion') && <NaimishaPavilion t={f} shake={shakeX} w={1920} h={1080} />}
          {has('deepas') && <HangingDeepas t={f} />}
          {has('banyanL') && <BanyanTree x={220} y={920} s={1.05} t={f} />}
          {has('banyanR') && <BanyanTree x={1680} y={920} s={1.05} t={f} />}
          {has('ashramHutL') && <AshramHut x={320} y={920} s={1.0} />}
          {has('ashramHutC') && <AshramHut x={960} y={920} s={1.08} />}
          {has('yupaR') && <Yupa x={1540} y={920} s={1.0} />}

          <Ground y={920} />

          {has('tamsaRiver') && <RiverBank y={920} w={1920} t={f} variant="tamsa" />}
          {has('sarayuRiver') && <RiverBank y={920} w={1920} t={f} variant="sarayu" />}

          {has('royalThroneR') && <RoyalThrone x={1460} y={920} s={0.96} />}
          {has('royalThroneC') && <RoyalThrone x={960} y={920} s={1.02} />}
          {has('crownPropR') && <CrownProp x={1440} y={880} s={0.88} t={f} />}
          {has('crownPropMacro') && <CrownProp x={960} y={580} s={2.1} t={f} />}

          {(has('earthCrackFaint') || has('earthCrackGlow') || has('earthCrackWide') || has('earthCrackSealed')) && (
            <EarthCrack
              x={960}
              y={935}
              crack={has('earthCrackWide') ? 0.95 : has('earthCrackGlow') ? 0.55 : 0.22}
              glow={has('earthCrackWide') ? 1 : has('earthCrackGlow') ? 0.85 : 0.45}
              sealed={has('earthCrackSealed')}
              s={1.35}
              t={f}
            />
          )}
          {has('earthCrackMacro') && <EarthCrack x={960} y={640} crack={0.75} glow={1} s={2.2} t={f} />}
          {has('earthCrackSealedMacro') && <EarthCrack x={960} y={620} sealed glow={0.75} s={2.3} t={f} />}

          {has('nagas') && (
            <g transform="translate(960 930)">
              <g transform="translate(-140 0) scale(0.85)">
                <Shesha t={f} hoods={7} />
              </g>
              <g transform="translate(180 10) scale(0.85)">
                <Vasuki t={f} pose="rise" />
              </g>
            </g>
          )}
          {(has('earthThroneRise') || has('earthThroneC') || has('earthThroneSink')) && (
            <EarthThrone x={960} y={920} s={1.05} t={f} rise={throneRise} />
          )}

          {has('fireL') && <Fire x={420} y={920} s={1.35} t={f} />}
          {has('fireC') && <Fire x={960} y={920} s={1.35} t={f} />}

          {has('ashvaRideR') && (
            <g transform={`translate(${interpolate(p, [0, 1], [460, 1120])} 920) scale(0.9)`}>
              <Ashva t={f} gallop={1} coat={spec.ashvaCoat ?? 'brown'} />
            </g>
          )}
          {has('ashvaRideL') && (
            <g transform={`translate(${interpolate(p, [0, 1], [1320, 680])} 920) scale(-0.9 0.9)`}>
              <Ashva t={f} gallop={1} coat={spec.ashvaCoat ?? 'brown'} />
            </g>
          )}

          {/* Memory Orbs */}
          {has('orbLavKush') && (
            <Orb x={1180} y={420} r={210} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sd-ok-${line.id}`}>
              <g transform="translate(-85 155) scale(0.45)">
                <Actor c={{...CAST.lav.c, itemR: 'veena'}} f={f} pose="veena" mood="smile" />
              </g>
              <g transform="translate(85 155) scale(-0.45 0.45)">
                <Actor c={{...CAST.kush.c, itemR: 'veena'}} f={f} pose="veena" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbBanyan') && (
            <Orb x={1220} y={420} r={210} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sd-ob-${line.id}`}>
              <BanyanTree x={0} y={160} s={0.35} t={f} />
              <g transform="translate(-75 160) scale(0.42)">
                <Actor c={CAST.sitaAshram.c} f={f} pose="sitCross" mood="smile" />
              </g>
              <g transform="translate(65 160) scale(-0.38 0.38)">
                <Actor c={CAST.lav.c} f={f} pose="sitCross" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbLankaFire') && (
            <Orb x={720} y={420} r={215} open={clamp01(p * 2.5)} t={f} tint="vision" id={`sd-olf-${line.id}`}>
              <Fire x={0} y={165} s={1.1} t={f} />
              <g transform="translate(0 165) scale(0.45)">
                <Actor c={CAST.sitaAshram.c} f={f} pose="fold" mood="calm" />
              </g>
            </Orb>
          )}
          {has('orbGanga') && (
            <Orb x={1260} y={420} r={215} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sd-og-${line.id}`}>
              <Chariot x={90} y={145} s={0.42} t={f} />
              <g transform="translate(-75 165) scale(0.44)">
                <Actor c={CAST.sitaAshram.c} f={f} pose="stand" mood="sad" />
              </g>
            </Orb>
          )}
          {has('orbTwinsHut') && (
            <Orb x={1180} y={420} r={215} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sd-oth-${line.id}`}>
              <AshramHut x={0} y={165} s={0.48} />
              <g transform="translate(0 165) scale(0.44)">
                <Actor c={{...CAST.sitaAshram.c, itemR: 'baby'}} f={f} pose="cradle" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbJanaka') && (
            <Orb x={680} y={420} r={210} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sd-oj-${line.id}`}>
              <g transform="translate(0 165) scale(0.45)">
                <Actor c={{...CAST.janaka.c, itemR: 'baby'}} f={f} pose="cradle" mood="smile" />
              </g>
            </Orb>
          )}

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
                {a.halo && <circle cx={0} cy={-360} r={195} fill="url(#lz-glow)" opacity={0.78} />}
                <g style={a.dim !== undefined ? {filter: `brightness(${a.dim}) saturate(0.8)`} : undefined}>
                  <Actor
                    c={charData}
                    f={f}
                    pose={a.pose}
                    moves={a.moves}
                    mood={a.mood ?? base.mood}
                    talk={a.talk ?? 0}
                    eyes={a.eyes}
                    tear={a.tear ?? 0}
                  />
                </g>
              </g>
            );
          })}

          {has('royalScrollMacro') && <RoyalScroll x={960} y={540} s={2.2} seal />}
          {has('royalScrollHand') && <RoyalScroll x={960} y={640} s={0.78} seal />}
          {has('bowGroundMacro') && (
            <g transform="translate(960 680) rotate(-14)">
              <path d="M -220 0 Q 0 -75 220 0" fill="none" stroke="#b97728" strokeWidth={18} strokeLinecap="round" />
              <line x1={-220} y1={0} x2={220} y2={0} stroke="#f6ebd0" strokeWidth={4} />
            </g>
          )}
          {has('shockC') && <ShockwaveRings x={960} y={640} t={f} />}
          {has('flashEarly') && f < 4 && (
            <rect width={1920} height={1080} fill="#fff4c4" opacity={0.45 * (1 - f / 4)} />
          )}
        </g>

        {has('petals') && <FallingPetals t={lt} n={26} />}
        <Dust t={f} n={45} />
        {spec.spotlight && <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.55} />}
        {curtainClose > 0 && <Stage open={1 - curtainClose} t={f} />}
      </svg>
    </AbsoluteFill>
  );
};

function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Shri Ram', 'Ram', 'Rama', 'Sita', 'Valmiki', 'Bhumi Devi', 'Mother Earth',
    'Lav', 'Kush', 'Lakshmana', 'Bharata', 'Shatrughna', 'Naimisha', 'Vasishtha',
    'Brahma', 'Sarayu', 'Tamsa', 'Ayodhya', 'Lanka', 'Janaka',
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
  if (t > SD_STORY_END) return null;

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
  const shlokaOn = shlokaVisible(LINES, t, SD_STORY_END);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <ShlokaCard lines={LINES} t={t} gloss={SHLOKA_GLOSS} format="film" endCap={SD_STORY_END} />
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

export const SitaDhartiFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#08060e'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
    </svg>

    {LINES.map((l, i) => {
      const startSec = i === 0 ? 0 : (LINES[i - 1].next ?? LINES[i - 1].end);
      const endSec = l.next ?? l.end;
      const from = FR(startSec);
      const to = i === LINES.length - 1 ? SD_STORY_END_FRAME : Math.min(SD_STORY_END_FRAME, FR(endSec) + OVER);
      return (
        <Sequence key={l.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotScene line={l} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={SD_STORY_END_FRAME} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="The Final Step into Sarayu" nextHi="सरयू का अंतिम पग" theme="night" />
    </Sequence>

    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute', top: 24, right: 24, width: 72, height: 72,
        opacity: 0.85, pointerEvents: 'none', zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-sita-dharti-mein-samaa/voice.wav')} />
  </AbsoluteFill>
);
