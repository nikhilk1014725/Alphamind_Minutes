// #79 Shri Ram Sarayu Jal Samadhi film, Leela standard (id film-r-ram-sarayu-jal-samadhi).
// Title: Shri Ram Sarayu Nadi Mein Kyun Samaa Gaye? | Valmiki Ramayan
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD_D, INK} from '../Figure';
import type {Char, Mood} from '../Figure';
import {CAST, crowdCitizen} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {
  BanyanTree, Defs, Dust, Fire, Ground, HangingDeepas, HangingStars, Hills,
  NaimishaPavilion, Orb, RiverBank, RoyalScroll, RoyalThrone, Stage,
} from '../Set';
import {Shesha} from '../Creatures';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import timeline from '../../../public/film-r-ram-sarayu-jal-samadhi/timeline.json';

const FPS = 30;
const OVER = 18;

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
export const SARAYU_STORY_END = SHOT_DUR;
export const SARAYU_STORY_END_FRAME = Math.round(SARAYU_STORY_END * FPS);
export const SARAYU_FILM_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const fadeWindow = (lt: number, d: number, f = 0.35) =>
  Math.min(clamp01(lt / f), clamp01((d - lt) / f));

const SHLOKA_GLOSS: Record<string, string> = {
  '01.04': 'While Rama stood firm in dharma, Kaal himself came to the palace gate in the guise of an ascetic.',
  '05.07': 'O Saumitri, if you do not announce me this very instant, I will curse you, this city, this realm, and Rama.',
  '07.05': 'O gentle one, abandon me without hesitation and keep your vow; men who break their word fall into hell.',
  '10.06': 'Leaving Ayodhya empty of people, Raghava and Bharata prepared for the journey to heaven.',
};

const PalaceDoorProp: React.FC<{x: number; y: number; open?: number}> = ({x, y, open = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-420} width={220} height={420} rx={8} fill="#140c08" stroke="#6a4522" strokeWidth={6} />
    <g transform={`scale(${1 - open * 0.72} 1)`}>
      <rect x={-102} y={-412} width={100} height={412} fill="#3a2112" stroke="#8a5a2b" strokeWidth={4} />
      <circle cx={-16} cy={-205} r={8} fill="#f5c542" />
    </g>
    <g transform={`scale(${1 - open * 0.72} 1)`}>
      <rect x={2} y={-412} width={100} height={412} fill="#3a2112" stroke="#8a5a2b" strokeWidth={4} />
      <circle cx={16} cy={-205} r={8} fill="#f5c542" />
    </g>
  </g>
);

const FallingPetals: React.FC<{t: number; n?: number}> = ({t, n = 26}) => (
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
  | 'stars'
  | 'hills'
  | 'royalThroneR'
  | 'royalThroneC'
  | 'banyanL'
  | 'banyanR'
  | 'fireL'
  | 'fireC'
  | 'sarayuRiver'
  | 'doorClosed'
  | 'doorOpen'
  | 'royalScroll'
  | 'sheshaRise'
  | 'orbBrahma'
  | 'orbForest'
  | 'orbAyodhya'
  | 'orbLamps'
  | 'petals'
  | 'curtainClose';

type ShotSpec = {
  theme?: ThemeId;
  cam?: {z0: number; z1: number; px0?: number; px1?: number; py0?: number; py1?: number};
  actors: ActorSpec[];
  props?: PropKey[];
  overlay?: string;
  spotlight?: boolean;
  crowdCount?: number;
};

const SHOT_SPECS: Record<string, ShotSpec> = {
  // CH 01
  '01.01': {theme: 'night', cam: {z0: 1.0, z1: 1.07}, overlay: 'सरयू तट', props: ['stars', 'sarayuRiver'], actors: [{id: 'ramaWhite', x: 760, y: 920, s: 1.05, dir: 1, pose: 'walk', mood: 'calm', dim: 0.7}]},
  '01.02': {theme: 'night', cam: {z0: 1.05, z1: 1.12}, overlay: 'अंतिम पग?', props: ['stars', 'sarayuRiver'], actors: [{id: 'ramaWhite', x: 960, y: 920, s: 1.18, dir: 1, pose: 'stand', mood: 'calm', dim: 0.7}]},
  '01.03': {theme: 'night', cam: {z0: 1.0, z1: 1.05}, props: ['pavilion', 'deepas', 'doorClosed'], actors: [{id: 'lakshmana', x: 560, y: 920, s: 0.98, dir: 1, pose: 'hold', mood: 'calm', dim: 0.8}]},
  '01.04': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'deepas', 'doorClosed'], actors: [{id: 'kaal', x: 640, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm', dim: 0.72, halo: true}]},
  '01.05': {theme: 'night', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion', 'doorClosed'], actors: [{id: 'kaal', x: 540, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'calm', dim: 0.7}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'hold', mood: 'wonder'}]},
  '01.06': {theme: 'night', cam: {z0: 1.0, z1: 1.08}, props: ['stars', 'sarayuRiver', 'doorClosed'], actors: [{id: 'ramaWhite', x: 1280, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75}]},

  // CH 02
  '02.01': {theme: 'talk', cam: {z0: 1.0, z1: 1.05}, overlay: 'अयोध्या राजदरबार', props: ['pavilion', 'deepas', 'royalThroneR'], actors: [{id: 'ramaKing', x: 1460, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'calm'}, {id: 'vasishtha', x: 520, y: 920, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'}]},
  '02.02': {theme: 'talk', cam: {z0: 1.0, z1: 1.04}, props: ['pavilion', 'deepas'], actors: [], crowdCount: 4},
  '02.03': {theme: 'talk', cam: {z0: 1.02, z1: 1.06, px0: -25, px1: 25}, props: ['banyanL', 'banyanR', 'deepas'], actors: [{id: 'servant1', x: 540, y: 920, s: 0.94, dir: 1, pose: 'fold', mood: 'smile'}], crowdCount: 3},
  '02.04': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.04, dir: 1, pose: 'sitThrone', mood: 'calm'}, {id: 'bharata', x: 520, y: 920, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'}]},
  '02.05': {theme: 'grief', cam: {z0: 1.04, z1: 1.1}, props: ['pavilion', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.08, dir: 1, pose: 'sitThrone', mood: 'sad'}]},
  '02.06': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'fireC'], actors: [{id: 'ramaKing', x: 640, x1: 720, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'sad'}]},
  '02.07': {theme: 'grief', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion', 'fireC'], actors: [{id: 'ramaKing', x: 660, y: 920, s: 1.0, dir: 1, pose: 'sitCross', mood: 'sad'}, {id: 'sita', x: 1180, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'calm', halo: true}]},
  '02.08': {theme: 'talk', cam: {z0: 1.0, z1: 1.05}, props: ['pavilion', 'deepas', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.0, dir: 1, pose: 'sitThrone', mood: 'calm'}, {id: 'lakshmana', x: 540, y: 920, s: 0.98, dir: 1, pose: 'stand', mood: 'calm'}, {id: 'bharata', x: 1340, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'calm'}, {id: 'shatrughna', x: 1560, y: 920, s: 0.96, dir: -1, pose: 'stand', mood: 'calm'}]},
  '02.09': {theme: 'talk', cam: {z0: 1.0, z1: 1.08}, props: ['pavilion', 'doorClosed'], actors: [{id: 'kaal', x: 520, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'calm', halo: true}]},
  '02.10': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'ayodhyaSoldier1', x: 660, y: 920, s: 0.96, dir: -1, pose: 'hold', mood: 'wonder'}, {id: 'ayodhyaSoldier2', x: 1260, y: 920, s: 0.96, dir: -1, pose: 'hold', mood: 'wonder'}]},
  '02.11': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'kaal', x: 540, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm', halo: true}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'wonder'}]},
  '02.12': {theme: 'talk', cam: {z0: 1.04, z1: 1.1}, props: ['pavilion'], actors: [{id: 'kaal', x: 860, y: 920, s: 1.1, dir: 1, pose: 'point', mood: 'calm'}]},
  '02.13': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'kaal', x: 560, y: 920, s: 1.04, dir: 1, pose: 'point', mood: 'calm', talk: 1}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'calm'}]},
  '02.14': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 960, x1: 1080, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'}]},
  '02.15': {theme: 'talk', cam: {z0: 1.05, z1: 1.12}, props: ['pavilion', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.1, dir: 1, pose: 'stand', mood: 'wonder'}]},

  // CH 03
  '03.01': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, overlay: 'गुप्त शर्त', props: ['pavilion', 'deepas'], actors: [{id: 'ramaKing', x: 640, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'}, {id: 'kaal', x: 1260, y: 920, s: 1.02, dir: -1, pose: 'sitCross', mood: 'calm'}]},
  '03.02': {theme: 'talk', cam: {z0: 1.04, z1: 1.1}, props: ['pavilion', 'deepas'], actors: [{id: 'kaal', x: 960, y: 920, s: 1.1, dir: -1, pose: 'stand', mood: 'calm'}]},
  '03.03': {theme: 'talk', cam: {z0: 1.08, z1: 1.16}, props: ['pavilion'], actors: [{id: 'kaal', x: 960, y: 920, s: 1.18, dir: -1, pose: 'point', mood: 'calm'}]},
  '03.04': {theme: 'talk', cam: {z0: 1.04, z1: 1.12}, props: ['pavilion', 'deepas'], actors: [{id: 'kaal', x: 580, y: 920, s: 1.06, dir: 1, pose: 'point', mood: 'angry', talk: 1}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'}]},
  '03.05': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'kaal', x: 580, y: 920, s: 1.04, dir: 1, pose: 'point', mood: 'calm'}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'}]},
  '03.06': {theme: 'talk', cam: {z0: 1.0, z1: 1.02}, props: ['pavilion'], spotlight: true, actors: [{id: 'kaal', x: 560, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'}, {id: 'ramaKing', x: 1340, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'}]},
  '03.07': {theme: 'talk', cam: {z0: 1.04, z1: 1.1}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.1, dir: 1, pose: 'stand', mood: 'calm'}]},
  '03.08': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorOpen'], actors: [{id: 'servant1', x: 1120, x1: 1380, y: 920, s: 0.96, dir: 1, pose: 'walk', mood: 'calm'}]},
  '03.09': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 1380, y: 920, s: 0.98, dir: -1, pose: 'hold', mood: 'calm'}]},
  '03.10': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 640, y: 920, s: 1.02, dir: 1, pose: 'hold', mood: 'calm'}]},
  '03.11': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion', 'doorClosed'], actors: [{id: 'ramaKing', x: 600, y: 920, s: 1.02, dir: 1, pose: 'point', mood: 'calm', talk: 1}, {id: 'lakshmana', x: 1300, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'}]},
  '03.12': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.04, dir: 1, pose: 'hold', mood: 'calm'}]},

  // CH 04
  '04.01': {theme: 'divine', cam: {z0: 1.0, z1: 1.08}, overlay: 'महाकाल', props: ['pavilion', 'doorClosed'], actors: [{id: 'kaal', x: 960, y: 920, s: 1.06, dir: 1, pose: 'bless', mood: 'calm', halo: true}]},
  '04.02': {theme: 'divine', cam: {z0: 1.06, z1: 1.14}, props: ['pavilion'], actors: [{id: 'kaal', x: 960, y: 920, s: 1.16, dir: 1, pose: 'stand', mood: 'calm', halo: true}]},
  '04.03': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'deepas'], actors: [{id: 'kaal', x: 580, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'calm', halo: true}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'}]},
  '04.04': {theme: 'divine', cam: {z0: 1.0, z1: 1.05}, props: ['pavilion', 'stars'], actors: [{id: 'kaal', x: 580, y: 920, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', halo: true}, {id: 'ramaKing', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'calm'}]},
  '04.05': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'orbBrahma'], actors: [{id: 'kaal', x: 520, y: 920, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'}, {id: 'ramaKing', x: 1380, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'calm'}]},
  '04.06': {theme: 'divine', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'kaal', x: 640, y: 920, s: 1.04, dir: 1, pose: 'fold', mood: 'calm'}]},
  '04.07': {theme: 'divine', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'kaal', x: 580, y: 920, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', talk: 1}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'}]},
  '04.08': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'orbBrahma'], actors: [{id: 'kaal', x: 560, y: 920, s: 1.02, dir: 1, pose: 'point', mood: 'calm', talk: 1}]},
  '04.09': {theme: 'divine', cam: {z0: 1.05, z1: 1.12}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.12, dir: -1, pose: 'stand', mood: 'smile'}]},
  '04.10': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'deepas'], actors: [{id: 'kaal', x: 580, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'smile'}]},
  '04.11': {theme: 'war', cam: {z0: 1.0, z1: 1.08}, props: ['pavilion', 'doorClosed'], actors: [{id: 'durvasa', x: 540, y: 920, s: 1.06, dir: 1, pose: 'point', mood: 'angry'}]},

  // CH 05
  '05.01': {theme: 'war', cam: {z0: 1.06, z1: 1.14}, overlay: 'दुर्वासा का क्रोध', props: ['pavilion'], actors: [{id: 'durvasa', x: 960, y: 920, s: 1.16, dir: 1, pose: 'point', mood: 'angry'}]},
  '05.02': {theme: 'war', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'durvasa', x: 540, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'angry'}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'calm'}]},
  '05.03': {theme: 'war', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'durvasa', x: 960, y: 920, s: 1.06, dir: 1, pose: 'point', mood: 'angry'}]},
  '05.04': {theme: 'war', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'durvasa', x: 540, y: 920, s: 1.04, dir: 1, pose: 'stand', mood: 'angry'}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'}]},
  '05.05': {theme: 'war', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'lakshmana', x: 580, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'}, {id: 'durvasa', x: 1300, y: 920, s: 1.04, dir: -1, pose: 'stand', mood: 'angry'}]},
  '05.06': {theme: 'war', cam: {z0: 1.06, z1: 1.14}, props: ['pavilion'], actors: [{id: 'durvasa', x: 960, y: 920, s: 1.14, dir: 1, pose: 'point', mood: 'angry'}]},
  '05.07': {theme: 'war', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'fireL'], actors: [{id: 'durvasa', x: 540, y: 920, s: 1.04, dir: 1, pose: 'point', mood: 'angry'}]},
  '05.08': {theme: 'war', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion', 'fireL'], actors: [{id: 'durvasa', x: 580, y: 920, s: 1.06, dir: 1, pose: 'point', mood: 'angry'}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'sad'}]},
  '05.09': {theme: 'war', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'durvasa', x: 560, y: 920, s: 1.06, dir: 1, pose: 'point', mood: 'angry', talk: 1}, {id: 'lakshmana', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'sad'}]},
  '05.10': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 540, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'sad'}], crowdCount: 3},
  '05.11': {theme: 'grief', cam: {z0: 1.06, z1: 1.12}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.12, dir: 1, pose: 'stand', mood: 'sad'}]},

  // CH 06
  '06.01': {theme: 'grief', cam: {z0: 1.06, z1: 1.14}, overlay: 'मौन बलिदान', props: ['pavilion'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.14, dir: 1, pose: 'stand', mood: 'calm'}]},
  '06.02': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'orbAyodhya'], actors: [{id: 'lakshmana', x: 540, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'sad'}]},
  '06.03': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'}]},
  '06.04': {theme: 'grief', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion', 'doorOpen'], actors: [{id: 'lakshmana', x: 860, x1: 980, y: 920, s: 1.04, dir: 1, pose: 'walk', mood: 'calm'}]},
  '06.05': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorOpen'], actors: [{id: 'kaal', x: 540, y: 920, s: 1.02, dir: 1, pose: 'stand', mood: 'wonder'}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'wonder'}]},
  '06.06': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'lakshmana', x: 560, y: 920, s: 1.0, dir: 1, pose: 'kneelHan', mood: 'calm', talk: 1}, {id: 'ramaKing', x: 1280, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'}]},
  '06.07': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'kaal', x: 560, x1: 420, y: 920, s: 1.02, dir: -1, pose: 'walk', mood: 'calm', dim: 0.7}, {id: 'ramaKing', x: 1300, y: 920, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'}]},
  '06.08': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'deepas'], actors: [{id: 'ramaKing', x: 600, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'}, {id: 'durvasa', x: 1300, y: 920, s: 1.02, dir: -1, pose: 'sitCross', mood: 'calm'}]},
  '06.09': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'durvasa', x: 600, y: 920, s: 1.02, dir: 1, pose: 'bless', mood: 'smile'}, {id: 'ramaKing', x: 1300, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'sad'}]},
  '06.10': {theme: 'grief', cam: {z0: 1.06, z1: 1.14}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.14, dir: 1, pose: 'stand', mood: 'sad'}]},

  // CH 07
  '07.01': {theme: 'grief', cam: {z0: 1.04, z1: 1.1}, overlay: 'धर्मसंकट', props: ['pavilion', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.08, dir: 1, pose: 'sitThrone', mood: 'sad', tear: 1}]},
  '07.02': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'orbForest'], actors: [{id: 'ramaKing', x: 540, y: 920, s: 1.0, dir: 1, pose: 'sitThrone', mood: 'sad'}]},
  '07.03': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['stars', 'orbForest'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.02, dir: 1, pose: 'hold', mood: 'calm'}]},
  '07.04': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'lakshmana', x: 580, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'smile'}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'}]},
  '07.05': {theme: 'divine', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'lakshmana', x: 600, y: 920, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', halo: true}]},
  '07.06': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'lakshmana', x: 580, y: 920, s: 1.02, dir: 1, pose: 'fold', mood: 'calm', talk: 1}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'}]},
  '07.07': {theme: 'talk', cam: {z0: 1.0, z1: 1.05}, props: ['pavilion', 'royalThroneR'], actors: [{id: 'vasishtha', x: 540, y: 920, s: 0.96, dir: 1, pose: 'sitCross', mood: 'calm'}, {id: 'ramaKing', x: 1440, y: 920, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'sad'}]},
  '07.08': {theme: 'talk', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'vasishtha', x: 560, y: 920, s: 1.02, dir: 1, pose: 'point', mood: 'calm', talk: 1}, {id: 'ramaKing', x: 1320, y: 920, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'sad'}]},
  '07.09': {theme: 'grief', cam: {z0: 1.0, z1: 1.05}, props: ['pavilion'], actors: [{id: 'bharata', x: 520, y: 920, s: 0.96, dir: 1, pose: 'fold', mood: 'sad'}, {id: 'shatrughna', x: 1360, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'sad'}]},
  '07.10': {theme: 'grief', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 860, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'sad', tear: 1}, {id: 'lakshmana', x: 1080, y: 920, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'}]},
  '07.11': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'lakshmana', x: 760, y: 920, s: 1.0, dir: 1, pose: 'kneelHan', mood: 'calm'}, {id: 'ramaKing', x: 1220, y: 920, s: 1.04, dir: -1, pose: 'stand', mood: 'sad'}]},
  '07.12': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorOpen'], actors: [{id: 'lakshmana', x: 960, x1: 1240, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'}]},

  // CH 08
  '08.01': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, overlay: 'सरयू में प्रस्थान', props: ['hills', 'sarayuRiver'], actors: [{id: 'lakshmana', x: 540, x1: 820, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'}]},
  '08.02': {theme: 'divine', cam: {z0: 1.0, z1: 1.05}, props: ['sarayuRiver', 'banyanL'], actors: [{id: 'ascetic1', x: 480, y: 920, s: 0.92, dir: 1, pose: 'fold', mood: 'calm'}, {id: 'ascetic2', x: 1420, y: 920, s: 0.92, dir: -1, pose: 'fold', mood: 'calm'}]},
  '08.03': {theme: 'divine', cam: {z0: 1.02, z1: 1.08}, props: ['sarayuRiver'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.04, dir: 1, pose: 'sitCross', mood: 'calm'}]},
  '08.04': {theme: 'divine', cam: {z0: 1.08, z1: 1.16}, props: ['sarayuRiver'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.16, dir: 1, pose: 'sitCross', mood: 'calm', eyes: 0}]},
  '08.05': {theme: 'divine', cam: {z0: 1.04, z1: 1.1}, props: ['sarayuRiver'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.08, dir: 1, pose: 'sitCross', mood: 'calm', eyes: 0, halo: true}]},
  '08.06': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['sarayuRiver', 'petals'], actors: [{id: 'lakshmana', x: 960, y: 920, s: 1.04, dir: 1, pose: 'sitCross', mood: 'calm', halo: true}]},
  '08.07': {theme: 'divine', cam: {z0: 1.0, z1: 1.08}, props: ['sarayuRiver', 'sheshaRise', 'petals'], actors: [{id: 'indra', x: 1380, y: 660, s: 0.96, dir: -1, pose: 'bless', mood: 'calm', halo: true}]},
  '08.08': {theme: 'grief', cam: {z0: 1.02, z1: 1.08}, props: ['sarayuRiver', 'stars'], actors: []},
  '08.09': {theme: 'grief', cam: {z0: 1.06, z1: 1.12}, props: ['pavilion', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.1, dir: 1, pose: 'stand', mood: 'calm'}]},

  // CH 09
  '09.01': {theme: 'talk', cam: {z0: 1.0, z1: 1.05}, overlay: 'लव-कुश का अभिषेक', props: ['pavilion', 'royalThroneC'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.0, dir: 1, pose: 'sitThrone', mood: 'sad'}]},
  '09.02': {theme: 'talk', cam: {z0: 1.04, z1: 1.1}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.08, dir: 1, pose: 'stand', mood: 'calm', talk: 1}]},
  '09.03': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'deepas'], actors: [{id: 'ramaKing', x: 960, y: 920, s: 1.02, dir: 1, pose: 'bless', mood: 'calm'}, {id: 'lav', x: 640, y: 920, s: 0.96, dir: 1, pose: 'kneelHan', mood: 'calm'}, {id: 'kush', x: 1280, y: 920, s: 0.96, dir: -1, pose: 'kneelHan', mood: 'calm'}]},
  '09.04': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 560, y: 920, s: 1.02, dir: 1, pose: 'bless', mood: 'smile'}, {id: 'lav', x: 1120, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'calm'}, {id: 'kush', x: 1380, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'calm'}]},
  '09.05': {theme: 'talk', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'bharata', x: 580, y: 920, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'}, {id: 'shatrughna', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'}]},
  '09.06': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 540, y: 920, s: 1.02, dir: 1, pose: 'point', mood: 'calm'}, {id: 'vibhishana', x: 1160, y: 920, s: 0.98, dir: -1, pose: 'kneelHan', mood: 'sad'}, {id: 'hanuman', x: 1460, y: 920, s: 0.98, dir: -1, pose: 'kneelHan', mood: 'sad'}]},
  '09.07': {theme: 'divine', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 580, y: 920, s: 1.02, dir: 1, pose: 'bless', mood: 'calm'}, {id: 'vibhishana', x: 1300, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'}]},
  '09.08': {theme: 'divine', cam: {z0: 1.08, z1: 1.16}, props: ['pavilion'], actors: [{id: 'hanuman', x: 960, y: 920, s: 1.14, dir: 1, pose: 'kneelHan', mood: 'sad', tear: 1}]},
  '09.09': {theme: 'divine', cam: {z0: 1.02, z1: 1.08}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 640, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'calm'}, {id: 'hanuman', x: 1220, y: 920, s: 1.0, dir: -1, pose: 'kneelHan', mood: 'sad', tear: 1}]},
  '09.10': {theme: 'divine', cam: {z0: 1.04, z1: 1.1}, props: ['pavilion'], actors: [{id: 'ramaKing', x: 620, y: 920, s: 1.04, dir: 1, pose: 'bless', mood: 'calm', talk: 1}, {id: 'hanuman', x: 1260, y: 920, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'}]},
  '09.11': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorOpen'], actors: [{id: 'ramaWhite', x: 860, x1: 1060, y: 920, s: 1.04, dir: 1, pose: 'walk', mood: 'calm'}]},

  // CH 10
  '10.01': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, overlay: 'अंतिम यात्रा', props: ['pavilion', 'banyanL'], actors: [{id: 'ramaWhite', x: 1380, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'}], crowdCount: 4},
  '10.02': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['hills', 'fireL'], actors: [{id: 'vasishtha', x: 960, x1: 1120, y: 920, s: 1.02, dir: 1, pose: 'walk', mood: 'calm'}]},
  '10.03': {theme: 'grief', cam: {z0: 1.0, z1: 1.05, px0: -30, px1: 30}, props: ['hills', 'banyanR'], actors: [{id: 'ramaWhite', x: 1460, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'}, {id: 'bharata', x: 1180, y: 920, s: 0.96, dir: 1, pose: 'walk', mood: 'calm'}], crowdCount: 4},
  '10.04': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['hills'], actors: [], crowdCount: 5},
  '10.05': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'deepas'], actors: []},
  '10.06': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['hills', 'sarayuRiver'], actors: [{id: 'ramaWhite', x: 1180, y: 920, s: 1.0, dir: 1, pose: 'walk', mood: 'calm'}, {id: 'bharata', x: 840, y: 920, s: 0.96, dir: 1, pose: 'walk', mood: 'calm'}]},
  '10.07': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['sarayuRiver', 'banyanL'], actors: [{id: 'ramaWhite', x: 960, x1: 1120, y: 920, s: 1.02, dir: 1, pose: 'walk', mood: 'smile'}]},
  '10.08': {theme: 'divine', cam: {z0: 1.0, z1: 1.05}, props: ['sarayuRiver', 'stars'], actors: []},
  '10.09': {theme: 'divine', cam: {z0: 1.02, z1: 1.1}, props: ['sarayuRiver', 'petals'], actors: [{id: 'ramaWhite', x: 960, y: 920, s: 1.06, dir: 1, pose: 'bless', mood: 'calm', halo: true}]},

  // CH 11
  '11.01': {theme: 'divine', cam: {z0: 1.04, z1: 1.12}, props: ['sarayuRiver'], actors: [{id: 'ramaWhite', x: 960, y: 920, s: 1.1, dir: 1, pose: 'stand', mood: 'calm', halo: true}]},
  '11.02': {theme: 'divine', cam: {z0: 1.06, z1: 1.14}, props: ['sarayuRiver', 'petals'], actors: []},
  '11.03': {theme: 'divine', cam: {z0: 1.08, z1: 1.16}, props: ['sarayuRiver', 'stars'], actors: [{id: 'vishnu', x: 960, y: 860, s: 1.1, dir: 1, pose: 'bless', mood: 'calm', halo: true}]},
  '11.04': {theme: 'divine', cam: {z0: 1.0, z1: 1.03}, props: ['sarayuRiver'], spotlight: true, actors: []},
  '11.05': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['sarayuRiver', 'petals'], actors: [{id: 'brahma', x: 960, y: 700, s: 1.02, dir: 1, pose: 'bless', mood: 'smile', halo: true}]},
  '11.06': {theme: 'divine', cam: {z0: 1.02, z1: 1.1}, props: ['sarayuRiver', 'petals'], actors: [{id: 'vishnu', x: 960, y: 880, s: 1.12, dir: 1, pose: 'bless', mood: 'smile', halo: true}]},
  '11.07': {theme: 'divine', cam: {z0: 1.0, z1: 1.06}, props: ['sarayuRiver', 'petals'], actors: [{id: 'bharata', x: 640, y: 920, s: 0.96, dir: 1, pose: 'fold', mood: 'smile'}, {id: 'shatrughna', x: 1280, y: 920, s: 0.96, dir: -1, pose: 'fold', mood: 'smile'}]},
  '11.08': {theme: 'divine', cam: {z0: 1.04, z1: 1.1}, props: ['sarayuRiver'], actors: [{id: 'brahma', x: 960, y: 740, s: 1.1, dir: 1, pose: 'fold', mood: 'calm', talk: 1, halo: true}]},
  '11.09': {theme: 'grief', cam: {z0: 1.0, z1: 1.06}, props: ['sarayuRiver', 'doorClosed'], actors: [{id: 'ramaWhite', x: 1320, y: 920, s: 1.0, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75}]},
  '11.10': {theme: 'grief', cam: {z0: 1.0, z1: 1.05}, props: ['sarayuRiver', 'stars'], actors: []},
  '11.11': {theme: 'night', cam: {z0: 1.02, z1: 1.08}, props: ['sarayuRiver', 'stars'], actors: []},
  '11.12': {theme: 'night', cam: {z0: 1.0, z1: 1.06}, props: ['pavilion', 'doorClosed'], actors: []},

  // CH 12
  '12.01': {theme: 'night', cam: {z0: 1.0, z1: 1.06}, overlay: 'अगली कथा', props: ['pavilion', 'orbLamps'], actors: []},
  '12.02': {theme: 'night', cam: {z0: 1.02, z1: 1.08}, props: ['fireC', 'orbLamps'], actors: [{id: 'babyRama', x: 680, y: 920, s: 0.9, dir: 1, pose: 'stand', mood: 'smile'}, {id: 'babyLakshmana', x: 860, y: 920, s: 0.9, dir: 1, pose: 'stand', mood: 'smile'}, {id: 'babyBharata', x: 1060, y: 920, s: 0.9, dir: -1, pose: 'stand', mood: 'smile'}, {id: 'babyShatrughna', x: 1240, y: 920, s: 0.9, dir: -1, pose: 'stand', mood: 'smile'}]},
  '12.03': {theme: 'night', cam: {z0: 1.0, z1: 1.02}, props: ['sarayuRiver', 'curtainClose'], actors: []},
};

const ShotScene: React.FC<{line: Line; first?: boolean}> = ({line, first = false}) => {
  const f = useCurrentFrame();
  const dur = Math.max(0.2, (line.next ?? line.end) - line.start);
  const totalF = FR(dur) + OVER;
  const lt = f / FPS;
  const spec = SHOT_SPECS[line.id] ?? {actors: []};
  const theme = (spec.theme ?? line.theme ?? 'talk') as ThemeId;
  const props = new Set(spec.props ?? []);

  const fadeIn = first ? 1 : interpolate(f, [0, OVER], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(f, [Math.max(1, totalF - OVER), totalF], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const op = Math.min(fadeIn, fadeOut);

  const cam = spec.cam ?? {z0: 1.0, z1: 1.05};
  const p = clamp01(f / Math.max(1, totalF));
  const zoom = cam.z0 + (cam.z1 - cam.z0) * p;
  const panX = (cam.px0 ?? 0) + ((cam.px1 ?? 0) - (cam.px0 ?? 0)) * p;
  const panY = (cam.py0 ?? 0) + ((cam.py1 ?? 0) - (cam.py0 ?? 0)) * p;
  const curtainClose = props.has('curtainClose') ? clamp01(lt / Math.max(0.5, dur)) : 0;

  return (
    <AbsoluteFill style={{opacity: op}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme={theme} t={f} id={`sr-${line.id}`} />
        <g transform={`translate(960 540) scale(${zoom}) translate(${-960 + panX} ${-540 + panY})`}>
          {props.has('stars') && <HangingStars t={f} />}
          {props.has('hills') && <Hills y={660} c="#1a1f2e" seed="sarayu-hills" />}
          {props.has('pavilion') && <NaimishaPavilion t={f} w={1920} h={1080} />}
          {props.has('deepas') && <HangingDeepas t={f} />}
          {props.has('banyanL') && <BanyanTree x={180} y={920} s={0.95} />}
          {props.has('banyanR') && <BanyanTree x={1740} y={920} s={0.95} />}
          <Ground y={920} />
          {props.has('sarayuRiver') && <RiverBank y={660} t={f} />}
          {props.has('doorClosed') && <PalaceDoorProp x={960} y={920} open={0} />}
          {props.has('doorOpen') && <PalaceDoorProp x={960} y={920} open={1} />}
          {props.has('royalThroneR') && <RoyalThrone x={1500} y={920} s={0.92} />}
          {props.has('royalThroneC') && <RoyalThrone x={960} y={920} s={0.95} />}
          {props.has('fireL') && <Fire x={240} y={920} s={0.9} t={f} />}
          {props.has('fireC') && <Fire x={960} y={920} s={1.0} t={f} />}
          {props.has('royalScroll') && <RoyalScroll x={960} y={620} s={1.2} />}
          {props.has('sheshaRise') && <g transform="translate(960 760) scale(1.15)"><Shesha t={f} hoods={7} /></g>}

          {props.has('orbBrahma') && (
            <Orb x={1360} y={360} r={195} open={1} t={f} tint="vision" id={`orb-b-${line.id}`}>
              <g transform="translate(1360 440) scale(0.45)"><Actor c={CAST.brahma.c} f={f} pose="bless" mood="calm" /></g>
            </Orb>
          )}
          {props.has('orbForest') && (
            <Orb x={1360} y={360} r={195} open={1} t={f} tint="memory" id={`orb-f-${line.id}`}>
              <g transform="translate(1360 440) scale(0.45)"><Actor c={CAST.lakshmana.c} f={f} pose="hold" mood="calm" /></g>
            </Orb>
          )}
          {props.has('orbAyodhya') && (
            <Orb x={1360} y={360} r={195} open={1} t={f} tint="memory" id={`orb-a-${line.id}`}>
              <g transform="translate(1290 440) scale(0.4)"><Actor c={CAST.bharata.c} f={f} pose="fold" mood="calm" /></g>
              <g transform="translate(1430 440) scale(0.4) scale(-1 1)"><Actor c={CAST.shatrughna.c} f={f} pose="stand" mood="calm" /></g>
            </Orb>
          )}
          {props.has('orbLamps') && (
            <Orb x={960} y={360} r={210} open={1} t={f} tint="dream" id={`orb-l-${line.id}`}>
              <g transform="translate(960 440) scale(0.48)"><Actor c={CAST.dasharatha.c} f={f} pose="sitThrone" mood="smile" /></g>
            </Orb>
          )}

          {spec.crowdCount && Array.from({length: spec.crowdCount}).map((_, idx) => {
            const cit = crowdCitizen(idx);
            const cx = 240 + idx * 210;
            return (
              <g key={idx} transform={`translate(${cx} 920) scale(0.84) scale(${idx % 2 ? -1 : 1} 1)`} style={{filter: 'brightness(0.85) saturate(0.75)'}}>
                <Actor c={cit.c} f={f} pose="fold" mood="calm" />
              </g>
            );
          })}

          {spec.actors.map((a, idx) => {
            const ax = a.x1 !== undefined ? a.x + (a.x1 - a.x) * p : a.x;
            const ay = a.y1 !== undefined ? (a.y ?? 920) + (a.y1 - (a.y ?? 920)) * p : (a.y ?? 920);
            const base = CAST[a.id];
            const chData = a.itemR ? {...base.c, itemR: a.itemR} : base.c;
            return (
              <g key={idx} transform={`translate(${ax} ${ay}) scale(${a.s ?? 1}) scale(${a.dir ?? 1} 1)`}>
                {a.halo && <circle cx={0} cy={-260} r={180} fill="url(#lz-glow)" opacity={0.8} />}
                <g style={a.dim ? {filter: `brightness(${a.dim}) saturate(0.75)`} : undefined}>
                  <Actor
                    c={chData}
                    f={f}
                    pose={a.pose ?? base.p}
                    moves={a.moves}
                    mood={a.mood ?? base.mood ?? 'calm'}
                    talk={a.talk}
                    eyes={a.eyes}
                    tear={a.tear}
                  />
                </g>
              </g>
            );
          })}

          {props.has('petals') && <FallingPetals t={lt} />}
        </g>

        <Dust t={f} n={40} />
        {spec.spotlight && <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.55} />}
        {curtainClose > 0 && <Stage open={1 - curtainClose} t={f} />}
      </svg>
    </AbsoluteFill>
  );
};

function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Shri Ram', 'Ram', 'Rama', 'Sita', 'Kaal', 'Mahakaal', 'Durvasa',
    'Lakshmana', 'Bharata', 'Shatrughna', 'Vasishtha', 'Brahma', 'Vishnu',
    'Sarayu', 'Ayodhya', 'Hanuman', 'Vibhishana', 'Lava', 'Kusha', 'Indra', 'Adishesha',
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
  if (t > SARAYU_STORY_END) return null;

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
  const shlokaOn = shlokaVisible(LINES, t, SARAYU_STORY_END);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <ShlokaCard lines={LINES} t={t} gloss={SHLOKA_GLOSS} format="film" endCap={SARAYU_STORY_END} />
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

export const SarayuFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#08060e'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
    </svg>

    {LINES.map((l, i) => {
      const startSec = i === 0 ? 0 : (LINES[i - 1].next ?? LINES[i - 1].end);
      const endSec = l.next ?? l.end;
      const from = FR(startSec);
      const to = i === LINES.length - 1 ? SARAYU_STORY_END_FRAME : Math.min(SARAYU_STORY_END_FRAME, FR(endSec) + OVER);
      return (
        <Sequence key={l.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotScene line={l} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={SARAYU_STORY_END_FRAME} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="Where Ramayan Began" nextHi="रामायण की असली शुरुआत" theme="night" />
    </Sequence>

    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute', top: 24, right: 24, width: 72, height: 72,
        opacity: 0.85, pointerEvents: 'none', zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-ram-sarayu-jal-samadhi/voice.wav')} />
  </AbsoluteFill>
);
