// #73 Lav-Kush Short 4: Do Balakon Ne Ram Ka Sona Thukra Diya | Valmiki Ramayan
import React from 'react';
import tl from '../../../public/film-r-lav-kush-s4/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, LavKushShortPlayer, type ShotSpec, type ShortLine} from './LavKushShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const LK_S4_STORY_END = LAST.next ?? LAST.end;
export const LK_S4_STORY_END_FRAME = FR(LK_S4_STORY_END);
export const LK_S4_FRAMES = LK_S4_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.05': 'Kusha and Lava did not accept the gold that was offered to them.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas', 'goldTrayHand'],
    actors: [
      {id: 'lav', x: 310, y: 1480, s: 1.04, dir: 1, pose: 'stand', mood: 'calm', dim: 0.34, itemR: 'none'},
      {id: 'kush', x: 770, y: 1480, s: 1.04, dir: -1, pose: 'stand', mood: 'calm', dim: 0.34, itemR: 'none'},
    ],
  },
  '01.02': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 1.14},
    overlay: 'सोने की चमक',
    props: ['goldTrayC', 'fireC'],
    actors: [],
  },
  '01.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['daisR', 'goldTrayHand'],
    actors: [
      {id: 'servant1', x: 400, y: 1480, s: 0.98, dir: -1, pose: 'hold', mood: 'calm'},
      {id: 'ramaKing', x: 760, y: 1320, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'smile', dim: 0.34},
    ],
  },
  '01.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'गाने का इनाम',
    props: ['goldTrayC'],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', dim: 0.34, itemR: 'none'},
      {id: 'kush', x: 430, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', dim: 0.34, itemR: 'none'},
      {id: 'servant1', x: 760, y: 1480, s: 0.98, dir: -1, pose: 'kneelUp', mood: 'calm'},
    ],
  },
  '01.04a': {
    theme: 'talk',
    cam: {z0: 1.08, z1: 1.18},
    props: ['goldTrayC', 'fireC'],
    actors: [],
  },
  '01.05': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['goldTrayC'],
    actors: [
      {id: 'lav', x: 340, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 740, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.06': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    props: ['goldTrayC'],
    actors: [
      {id: 'lav', x: 330, y: 1480, s: 1.04, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 750, y: 1480, s: 1.04, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.1},
    props: [],
    actors: [
      {id: 'lav', x: 390, y: 1480, s: 1.1, dir: 1, pose: 'proud', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 690, y: 1480, s: 1.1, dir: -1, pose: 'proud', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.08': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.14},
    overlay: 'सोने का क्या करेंगे?',
    props: [],
    actors: [
      {id: 'lav', x: 390, y: 1480, s: 1.18, dir: 1, pose: 'stand', mood: 'wonder', talk: 1, itemR: 'none'},
      {id: 'kush', x: 690, y: 1480, s: 1.18, dir: -1, pose: 'stand', mood: 'wonder', itemR: 'none'},
    ],
  },
  '01.09': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas'],
    actors: [
      {id: 'lav', x: 300, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'vasishtha', x: 680, y: 1480, s: 0.94, dir: -1, pose: 'sitCross', mood: 'wonder'},
      {id: 'narada', x: 860, y: 1480, s: 0.94, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '01.10': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.96},
    overlay: 'ऋषि उठ खड़े हुए',
    props: ['deepas'],
    actors: [
      {id: 'vasishtha', x: 260, y: 1480, s: 0.98, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'vishvamitra', x: 540, y: 1480, s: 0.98, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'lomasha', x: 820, y: 1480, s: 0.98, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '01.10a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05, px0: -14, px1: 14},
    props: ['goldTrayC'],
    actors: [
      {id: 'narada', x: 280, y: 1480, s: 0.98, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'pandit1', x: 800, y: 1480, s: 0.98, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '01.11': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['taadpatra'],
    actors: [
      {id: 'lav', x: 400, y: 1480, s: 1.08, dir: 1, pose: 'hold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 620, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.11a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'दरबारी हैरान',
    props: ['goldTrayC'],
    actors: [
      {id: 'servant1', x: 340, y: 1480, s: 1.0, dir: 1, pose: 'think', mood: 'wonder'},
      {id: 'king1', x: 740, y: 1480, s: 1.0, dir: -1, pose: 'think', mood: 'wonder'},
    ],
  },
  '01.12': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'श्रीराम के बेटे',
    props: ['orbRama'],
    actors: [
      {id: 'lav', x: 290, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 460, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.13': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['goldTrayC'],
    actors: [
      {id: 'servant1', x: 720, y: 1480, s: 1.02, dir: -1, pose: 'kneelUp', mood: 'calm'},
    ],
  },
  '01.13a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.03},
    overlay: 'सब कुछ थम गया',
    props: ['goldTrayC', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 240, y: 1480, s: 0.9, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'narada', x: 840, y: 1480, s: 0.9, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.13b': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['fireC', 'deepas'],
    actors: [],
  },
  '01.14': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['goldTrayC'],
    actors: [
      {id: 'lav', x: 320, y: 1480, s: 1.02, dir: 1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 760, y: 1480, s: 1.02, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.14a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -12, px1: 12},
    props: ['deepas'],
    actors: [
      {id: 'vasishtha', x: 360, y: 1480, s: 1.06, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'narada', x: 720, y: 1480, s: 1.06, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.15': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['daisC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 1.12, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '01.15b': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'पहली बार देखा',
    props: [],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 430, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 760, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'sad', eyes: 1},
    ],
  },
  '01.15a': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 540, fy: 980},
    props: [],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 1.28, dir: -1, pose: 'stand', mood: 'sad', tear: 0.6, eyes: 1},
    ],
  },
  '01.16': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'सीता कहाँ है?',
    props: ['goldTrayC', 'deepas'],
    actors: [
      {id: 'lav', x: 260, y: 1480, s: 0.98, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 400, y: 1480, s: 0.98, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 780, y: 1480, s: 1.06, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
};

export const LavKushS4: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <LavKushShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'सोना ठुकराया'}}
    voiceFile="film-r-lav-kush-s4/voice.wav"
    platform={platform}
  />
);
