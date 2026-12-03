// #67 Sita Agni Pariksha Short 3: Agni Dev Sita Ko Jala Kyun Nahi Paye?
import React from 'react';
import tl from '../../../public/film-r-sita-agni-pariksha-s3/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaAgniShortPlayer, type ShotSpec, type ShortLine} from './SitaAgniShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SITA_S3_STORY_END = LAST.next ?? LAST.end;
export const SITA_S3_STORY_END_FRAME = FR(SITA_S3_STORY_END);
export const SITA_S3_FRAMES = SITA_S3_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'night',
    cam: {z0: 1.0, z1: 1.08},
    props: ['lanka', 'fireRight'],
    actors: [
      {id: 'sita', x: 270, y: 1480, s: 1.15, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.02': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.06},
    props: ['fireCenter'],
    actors: [{id: 'sita', x: 260, y: 1480, s: 0.95, dir: 1, pose: 'fold', mood: 'calm', talk: 1}],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.05, z1: 1.12},
    props: ['fireRight'],
    actors: [{id: 'sita', x: 290, y: 1480, s: 1.18, dir: 1, pose: 'fold', mood: 'calm'}],
  },
  '01.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.02},
    props: ['clouds'],
    overlay: 'सब थम गए',
    actors: [
      {id: 'sugriva', x: 200, y: 1440, s: 0.66, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'hanuman', x: 540, y: 1440, s: 0.66, dir: 1, pose: 'fold', mood: 'wonder'},
      {id: 'jambavan', x: 880, y: 1440, s: 0.66, dir: -1, pose: 'think', mood: 'wonder'},
    ],
  },
  '01.05': {
    theme: 'night',
    cam: {z0: 1.04, z1: 1.12},
    props: ['fireRight'],
    actors: [
      {
        id: 'sita',
        x: 270,
        y: 1480,
        s: 1.15,
        dir: 1,
        moves: [{at: 0, pose: 'stand'}, {at: 3, walk: 70}, {at: 20, pose: 'fold'}],
        mood: 'calm',
      },
    ],
  },
  '02.01': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.04, px0: -16, px1: 16},
    props: ['lanka'],
    actors: [
      {id: 'mandodari', x: 200, y: 1450, s: 0.64, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'lankaCitizenF', x: 540, y: 1450, s: 0.64, dir: 1, pose: 'think', mood: 'sad'},
      {id: 'nala', x: 880, y: 1450, s: 0.64, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '02.02': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08},
    actors: [
      {id: 'hanuman', x: 240, y: 1480, s: 0.85, dir: 1, pose: 'fold', mood: 'sad'},
      {id: 'lakshmana', x: 780, y: 1520, s: 1.4, dir: -1, pose: 'think', mood: 'sad', tear: 0.5},
    ],
  },
  '02.03': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'शांत राम',
    actors: [{id: 'rama', x: 740, y: 1520, s: 1.42, dir: -1, pose: 'stand', mood: 'calm', dim: 0.7}],
  },
  '02.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.12},
    props: ['fireCenter', 'shockGold'],
    overlay: 'सुनहरी आग',
    actors: [],
  },
  '03.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.1},
    props: ['fireSplit', 'shockGold'],
    overlay: 'चिता फट गई',
    shakeAt: 0.15,
    actors: [],
  },
  '03.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['fireSplit'],
    overlay: 'अग्नि देव',
    actors: [
      {id: 'agni', x: 280, y: 1480, y1: 1420, s: 1.1, dir: 1, pose: 'bless', mood: 'calm', glow: true},
      {id: 'sita', x: 790, y: 1440, s: 1.08, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '03.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.07},
    actors: [{id: 'sita', x: 540, y: 1540, s: 1.55, dir: 1, pose: 'fold', mood: 'smile', glow: true}],
  },
  '03.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'एक फूल न मुरझाया',
    actors: [{id: 'sita', x: 540, y: 1620, s: 1.75, dir: 1, pose: 'fold', mood: 'smile'}],
  },
  '03.05': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.04},
    actors: [
      {id: 'sugriva', x: 540, y: 1320, s: 0.55, dir: -1, pose: 'fold', mood: 'wonder', dim: 0.72},
      {id: 'agni', x: 220, y: 1480, s: 1.02, dir: 1, pose: 'kneelUp', mood: 'calm'},
      {id: 'rama', x: 860, y: 1480, s: 1.05, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '04.01': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.0},
    actors: [
      {id: 'agni', x: 200, y: 1480, s: 0.88, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'sita', x: 540, y: 1480, s: 0.86, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'rama', x: 880, y: 1480, s: 0.88, dir: -1, pose: 'bless', mood: 'calm'},
    ],
  },
  '04.02': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.05},
    overlay: 'अग्नि की गवाही',
    actors: [
      {id: 'agni', x: 280, y: 1500, s: 1.25, dir: 1, pose: 'bless', mood: 'calm', talk: 1},
      {id: 'rama', x: 800, y: 1500, s: 1.25, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
  '05.01': {
    theme: 'love',
    cam: {z0: 1.05, z1: 0.98},
    props: ['fireEmbers'],
    actors: [
      {id: 'sita', x: 280, y: 1480, s: 1.05, dir: 1, pose: 'fold', mood: 'smile'},
      {id: 'rama', x: 800, y: 1480, s: 1.05, dir: -1, pose: 'bless', mood: 'smile'},
    ],
  },
  '05.02': {
    theme: 'night',
    cam: {z0: 1.02, z1: 1.0},
    props: ['fireEmbers', 'curtainsClose'],
    actors: [],
  },
};

export const SitaAgniS3: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaAgniShortPlayer
    sid="film-r-sita-agni-pariksha-s3"
    lines={LINES}
    shots={SHOTS}
    cover={{hi: 'जलती चिता', sub: 'AGNI NE SITA KO KYUN NAHI JALAYA?', fadeStart: 2.0, fadeEnd: 2.6, top: 220}}
    platform={platform}
  />
);
