// #65 Sita Agni Pariksha Short 1: Lakshman Ne Sita Ki Chita Kyun Sajayi?
import React from 'react';
import tl from '../../../public/film-r-sita-agni-pariksha-s1/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaAgniShortPlayer, type ShotSpec, type ShortLine} from './SitaAgniShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SITA_S1_STORY_END = LAST.next ?? LAST.end;
export const SITA_S1_STORY_END_FRAME = FR(SITA_S1_STORY_END);
export const SITA_S1_FRAMES = SITA_S1_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.05},
    props: ['lanka', 'pyreLogsEmbers'],
    actors: [
      {id: 'sita', x: 220, y: 1480, s: 1.05, dir: 1, pose: 'stand', mood: 'angry'},
      {id: 'lakshmana', x: 650, y: 1480, s: 1.02, dir: -1, pose: 'hold', mood: 'sad'},
      {id: 'rama', x: 910, y: 1340, s: 0.72, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7},
    ],
  },
  '01.02': {
    theme: 'night',
    cam: {z0: 1.04, z1: 1.12},
    props: ['pyreLogs'],
    actors: [{id: 'lakshmana', x: 780, y: 1480, s: 1.12, dir: -1, pose: 'kneelUp', mood: 'sad'}],
  },
  '01.03': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pyreLogs'],
    actors: [{id: 'lakshmana', x: 540, y: 1420, s: 1.5, dir: -1, pose: 'hold', mood: 'sad'}],
  },
  '02.01': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.04, px0: -18, px1: 18},
    props: ['lanka'],
    actors: [
      {id: 'hanuman', x: 140, y: 1420, s: 0.56, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'sugriva', x: 390, y: 1420, s: 0.56, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'angada', x: 660, y: 1420, s: 0.56, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'jambavan', x: 930, y: 1420, s: 0.56, dir: -1, pose: 'bless', mood: 'calm'},
    ],
  },
  '02.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['lanka'],
    actors: [
      {id: 'sugriva', x: 420, y: 1320, s: 0.46, dir: 1, pose: 'stand', mood: 'sad', dim: 0.72},
      {id: 'hanuman', x: 660, y: 1320, s: 0.46, dir: -1, pose: 'fold', mood: 'sad', dim: 0.72},
      {id: 'sita', x: 250, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'rama', x: 830, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '02.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.12},
    props: ['shockRed'],
    actors: [{id: 'lakshmana', x: 540, y: 1480, s: 1.45, dir: -1, pose: 'angry', mood: 'angry'}],
  },
  '02.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05, px0: -10, px1: 14},
    props: ['lanka'],
    actors: [
      {
        id: 'sita',
        x: 220,
        y: 1480,
        s: 1.02,
        dir: 1,
        moves: [{at: 0, pose: 'stand'}, {at: 6, walk: 70}, {at: 65, pose: 'stand'}],
        mood: 'angry',
      },
      {id: 'lakshmana', x: 810, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '02.05': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.06},
    actors: [
      {id: 'sita', x: 260, y: 1480, s: 0.92, dir: 1, pose: 'point', mood: 'angry', talk: 1},
      {id: 'lakshmana', x: 820, y: 1480, s: 0.92, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '02.06': {
    theme: 'night',
    cam: {z0: 1.06, z1: 1.0},
    actors: [
      {id: 'sita', x: 250, y: 1480, s: 1.02, dir: 1, pose: 'point', mood: 'angry', talk: 1},
      {id: 'lakshmana', x: 830, x1: 860, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '03.01': {
    theme: 'grief',
    cam: {z0: 1.04, z1: 1.1},
    actors: [{id: 'lakshmana', x: 540, y: 1420, s: 1.55, dir: -1, pose: 'hold', mood: 'sad'}],
  },
  '03.02': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    actors: [
      {id: 'lakshmana', x: 270, y: 1480, s: 1.05, dir: 1, pose: 'hold', mood: 'sad'},
      {id: 'rama', x: 810, y: 1480, s: 1.05, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7},
    ],
  },
  '03.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08},
    actors: [{id: 'lakshmana', x: 540, y: 1480, s: 1.45, dir: 1, pose: 'fold', mood: 'sad', tear: 0.4}],
  },
  '03.04': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.03},
    actors: [{id: 'rama', x: 540, y: 1480, s: 1.45, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7}],
  },
  '03.05': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.04},
    actors: [{id: 'rama', x: 540, y: 1480, s: 1.45, dir: -1, pose: 'bow', mood: 'calm', dim: 0.7, eyes: 0}],
  },
  '03.06': {
    theme: 'night',
    cam: {z0: 1.05, z1: 1.0},
    props: ['pyreLogs'],
    actors: [{id: 'lakshmana', x: 260, y: 1480, s: 1.05, dir: 1, pose: 'kneelUp', mood: 'sad'}],
  },
  '03.07': {
    theme: 'night',
    cam: {z0: 1.08, z1: 1.0},
    props: ['pyreLogsEmbers', 'fireCenter', 'torch'],
    flashAt: 1.3,
    shakeAt: 1.3,
    actors: [{id: 'lakshmana', x: 240, y: 1480, s: 1.0, dir: 1, pose: 'point', mood: 'sad'}],
  },
  '04.01': {
    theme: 'night',
    cam: {z0: 1.04, z1: 1.0},
    props: ['fireCenter'],
    actors: [
      {id: 'lakshmana', x: 240, x1: 200, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'rama', x: 880, y: 1380, s: 0.82, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7},
    ],
  },
  '04.02': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.1},
    props: ['fireEmbers'],
    actors: [{id: 'rama', x: 540, y: 1480, s: 1.45, dir: -1, pose: 'stand', mood: 'calm', dim: 0.72}],
  },
};

export const SitaAgniS1: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaAgniShortPlayer
    sid="film-r-sita-agni-pariksha-s1"
    lines={LINES}
    shots={SHOTS}
    cover={{hi: 'चिता सजाओ लक्ष्मण', sub: 'LAKSHMAN NE CHITA KYUN SAJAYI?', fadeStart: 1.8, fadeEnd: 2.4, top: 220}}
    platform={platform}
  />
);
