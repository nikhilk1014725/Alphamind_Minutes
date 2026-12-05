// #68 Sita Agni Pariksha Short 4: Sab Jaan Kar Bhi Shri Ram Ne Pariksha Kyun Li?
import React from 'react';
import tl from '../../../public/film-r-sita-agni-pariksha-s4/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaAgniShortPlayer, type ShotSpec, type ShortLine} from './SitaAgniShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SITA_S4_STORY_END = LAST.next ?? LAST.end;
export const SITA_S4_STORY_END_FRAME = FR(SITA_S4_STORY_END);
export const SITA_S4_FRAMES = SITA_S4_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.05},
    props: ['lanka', 'fireCenter'],
    actors: [
      {id: 'sita', x: 250, y: 1420, s: 0.88, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 830, y: 1420, s: 0.88, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '01.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.04, py0: -25, py1: 0},
    props: ['clouds', 'fireEmbers'],
    actors: [{id: 'brahma', x: 540, y: 780, y1: 960, s: 0.88, dir: 1, pose: 'bless', mood: 'calm'}],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.04},
    props: ['clouds', 'mandala'],
    actors: [
      {id: 'brahma', x: 270, y: 1380, s: 0.85, dir: 1, pose: 'point', mood: 'calm', talk: 1},
      {id: 'rama', x: 810, y: 1410, s: 0.85, dir: -1, pose: 'fold', mood: 'wonder'},
    ],
  },
  '01.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['lanka', 'flags'],
    actors: [
      {id: 'hanuman', x: 230, y: 1420, s: 0.78, dir: 1, pose: 'hold', mood: 'calm'},
      {id: 'sugriva', x: 540, y: 1400, s: 0.78, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'angada', x: 850, y: 1420, s: 0.78, dir: -1, pose: 'hold', mood: 'calm'},
    ],
  },
  '01.05': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.01},
    overlay: 'सब शांत थे',
    actors: [
      {id: 'sita', x: 230, y: 1420, s: 0.76, dir: 1, pose: 'fold', mood: 'sad', dim: 0.7},
      {id: 'lakshmana', x: 540, y: 1420, s: 0.76, dir: -1, pose: 'stand', mood: 'sad', dim: 0.7},
      {id: 'vibhishana', x: 850, y: 1420, s: 0.76, dir: -1, pose: 'fold', mood: 'sad', dim: 0.7},
    ],
  },
  '02.00': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.04, px0: -12, px1: 16},
    props: ['lanka'],
    actors: [
      {id: 'hanuman', x: 210, y: 1420, s: 0.74, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'lakshmana', x: 490, y: 1420, s: 0.74, dir: 1, pose: 'hold', mood: 'calm'},
      {id: 'rama', x: 840, y: 1410, s: 0.84, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '02.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'मौन टूटा',
    actors: [{id: 'rama', x: 540, y: 1500, s: 1.35, dir: -1, pose: 'stand', mood: 'calm', talk: 1}],
  },
  '02.02': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'sita', x: 270, y: 1420, s: 0.86, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 830, x1: 760, y: 1420, s: 0.86, dir: -1, pose: 'bless', mood: 'calm', talk: 1},
    ],
  },
  '02.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['orbCrowd'],
    actors: [{id: 'rama', x: 800, y: 1420, s: 0.84, dir: -1, pose: 'think', mood: 'sad'}],
  },
  '02.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['lanka'],
    actors: [
      {id: 'brahma', x: 220, y: 1390, s: 0.74, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'hanuman', x: 500, y: 1420, s: 0.74, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 840, y: 1410, s: 0.84, dir: -1, pose: 'proud', mood: 'calm'},
    ],
  },
  '03.01': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05},
    actors: [
      {id: 'hanuman', x: 220, y: 1420, s: 0.78, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'lakshmana', x: 540, y: 1420, s: 0.78, dir: 1, pose: 'kneelUp', mood: 'sad'},
      {id: 'vibhishana', x: 860, y: 1420, s: 0.78, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '03.02': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.08},
    actors: [
      {id: 'sita', x: 270, y: 1440, s: 0.82, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 810, y: 1440, s: 0.82, dir: -1, pose: 'bless', mood: 'calm'},
    ],
  },
  '03.03': {
    theme: 'love',
    cam: {z0: 1.04, z1: 1.0},
    props: ['fireCenter'],
    actors: [
      {id: 'sita', x: 250, y: 1420, s: 0.88, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 830, y: 1420, s: 0.88, dir: -1, pose: 'bless', mood: 'smile'},
    ],
  },
  '04.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.04, py0: -25, py1: 0},
    props: ['clouds'],
    actors: [{id: 'dasharatha', x: 540, y: 760, y1: 960, s: 0.9, dir: 1, pose: 'bless', mood: 'smile'}],
  },
  '04.02': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.0},
    props: ['clouds'],
    actors: [
      {id: 'dasharatha', x: 540, y: 760, s: 0.74, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'sita', x: 220, y: 1440, s: 0.72, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 540, y: 1440, s: 0.74, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'lakshmana', x: 860, y: 1440, s: 0.72, dir: -1, pose: 'kneelUp', mood: 'calm'},
    ],
  },
  '05.01': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.05},
    props: ['fireEmbers'],
    overlay: 'संदेह जलाया',
    actors: [
      {id: 'hanuman', x: 220, y: 1430, s: 0.76, dir: 1, pose: 'kneelUp', mood: 'calm'},
      {id: 'vibhishana', x: 860, y: 1430, s: 0.76, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '05.02': {
    theme: 'night',
    cam: {z0: 1.02, z1: 1.0},
    props: ['fireEmbers', 'curtainsClose'],
    actors: [],
  },
};

export const SitaAgniS4: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaAgniShortPlayer
    sid="film-r-sita-agni-pariksha-s4"
    lines={LINES}
    shots={SHOTS}
    cover={{hi: 'लंका का सच', sub: 'AGNI PARIKSHA KE BAAD', fadeStart: 2.0, fadeEnd: 2.6, top: 240}}
    platform={platform}
  />
);
