// #66 Sita Agni Pariksha Short 2: Agni Se Pehle Sita Ne Ram Se Kya Pucha?
import React from 'react';
import tl from '../../../public/film-r-sita-agni-pariksha-s2/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaAgniShortPlayer, type ShotSpec, type ShortLine} from './SitaAgniShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SITA_S2_STORY_END = LAST.next ?? LAST.end;
export const SITA_S2_STORY_END_FRAME = FR(SITA_S2_STORY_END);
export const SITA_S2_FRAMES = SITA_S2_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['lanka', 'flags'],
    actors: [
      {id: 'sita', x: 280, y: 1480, s: 1.2, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 800, y: 1480, s: 1.2, dir: -1, pose: 'bless', mood: 'calm', dim: 0.75},
    ],
  },
  '01.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.1},
    props: ['lanka'],
    actors: [
      {id: 'sugriva', x: 200, y: 1480, s: 0.82, dir: 1, pose: 'proud', mood: 'wonder'},
      {id: 'hanuman', x: 540, y: 1480, s: 0.82, dir: -1, pose: 'hold', mood: 'wonder'},
      {id: 'vibhishana', x: 880, y: 1480, s: 0.82, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.03': {
    theme: 'talk',
    cam: {z0: 1.03, z1: 1.08},
    props: ['lanka'],
    actors: [
      {id: 'rama', x: 290, y: 1480, s: 1.22, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'lakshmana', x: 790, y: 1480, s: 1.22, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '02.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.03, px0: 0, px1: -18},
    props: ['lanka', 'flags'],
    overlay: 'लंका की सभा',
    actors: [
      {id: 'sugriva', x: 200, y: 1480, s: 0.78, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'hanuman', x: 540, y: 1480, s: 0.78, dir: -1, pose: 'hold', mood: 'calm'},
      {id: 'vibhishana', x: 880, y: 1480, s: 0.78, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '02.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05, px0: -12, px1: 12},
    props: ['lanka'],
    actors: [
      {
        id: 'sita',
        x: 220,
        y: 1480,
        s: 1.15,
        dir: 1,
        moves: [{at: 0, pose: 'stand'}, {at: 6, walk: 65}, {at: 55, pose: 'stand'}],
        mood: 'calm',
      },
      {id: 'rama', x: 800, y: 1480, s: 1.15, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '02.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    actors: [
      {id: 'sita', x: 320, y: 1480, s: 1.32, dir: 1, pose: 'point', mood: 'angry', talk: 1},
      {id: 'rama', x: 830, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
    ],
  },
  '02.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['orbAshoka'],
    actors: [{id: 'sita', x: 270, y: 1480, s: 1.15, dir: 1, pose: 'point', mood: 'sad', talk: 1}],
  },
  '02.05': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 1.0},
    actors: [
      {id: 'sita', x: 280, y: 1480, s: 1.18, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'rama', x: 800, y: 1480, s: 1.18, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '03.01': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.02},
    overlay: 'सन्नाटा।',
    actors: [
      {id: 'sugriva', x: 200, y: 1480, s: 0.8, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'rama', x: 540, y: 1480, s: 0.85, dir: -1, pose: 'stand', mood: 'sad'},
      {id: 'vibhishana', x: 880, y: 1480, s: 0.8, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '03.02': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    actors: [
      {id: 'rama', x: 200, y: 1480, s: 0.92, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'lakshmana', x: 540, y: 1480, s: 0.92, dir: -1, pose: 'fold', mood: 'sad'},
      {id: 'hanuman', x: 880, y: 1480, s: 0.92, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '03.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['fireRight'],
    actors: [
      {
        id: 'sita',
        x: 230,
        y: 1480,
        s: 1.12,
        dir: 1,
        moves: [{at: 0, pose: 'stand'}, {at: 6, walk: 60}, {at: 55, pose: 'fold'}],
        mood: 'calm',
      },
    ],
  },
  '03.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['fireRight'],
    actors: [{id: 'sita', x: 280, y: 1480, s: 1.12, dir: 1, pose: 'fold', mood: 'calm', talk: 1}],
  },
  '03.05': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.12},
    props: ['fireRight'],
    actors: [{id: 'sita', x: 300, y: 1480, s: 1.32, dir: 1, pose: 'fold', mood: 'calm'}],
  },
  '03.06': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.06},
    props: ['fireFlank'],
    actors: [
      {
        id: 'sita',
        x: 360,
        y: 1480,
        s: 1.12,
        dir: 1,
        moves: [{at: 0, pose: 'stand'}, {at: 8, walk: 140}, {at: 75, pose: 'fold'}],
        mood: 'calm',
      },
    ],
  },
  '04.01': {
    theme: 'night',
    cam: {z0: 1.06, z1: 1.0},
    props: ['fireFlank'],
    actors: [
      {id: 'sugriva', x: 160, y: 1480, s: 0.72, dir: 1, pose: 'fold', mood: 'wonder'},
      {id: 'sita', x: 540, y: 1480, s: 1.05, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 920, y: 1480, s: 0.72, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '04.02': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.1},
    props: ['fireFlank'],
    actors: [{id: 'sita', x: 540, y: 1480, s: 1.18, dir: 1, pose: 'fold', mood: 'calm', glow: true}],
  },
};

export const SitaAgniS2: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaAgniShortPlayer
    sid="film-r-sita-agni-pariksha-s2"
    lines={LINES}
    shots={SHOTS}
    cover={{hi: 'सब चुप हो गए', sub: 'SITA NE RAM SE KYA PUCHA?', fadeStart: 2.0, fadeEnd: 2.6, top: 220}}
    platform={platform}
  />
);
