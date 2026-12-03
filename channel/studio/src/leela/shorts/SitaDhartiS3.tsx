// #77 Sita Dharti Mein Samaa Short 3: Sita Ne Dharti Maa Se Aakhiri Shapath Kya Kahi? | Ramayan
import React from 'react';
import tl from '../../../public/film-r-sita-dharti-mein-samaa-s3/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaDhartiShortPlayer, type ShotSpec, type ShortLine} from './SitaDhartiShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SD_S3_STORY_END = LAST.next ?? LAST.end;
export const SD_S3_STORY_END_FRAME = FR(SD_S3_STORY_END);
export const SD_S3_FRAMES = SD_S3_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.03': 'If in thought I have never turned to anyone other than Rama, let Goddess Earth grant me an opening.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'deepas', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', dim: 0.7},
    ],
  },
  '01.02': {
    theme: 'divine',
    shakeAt: 0.4,
    shakeAmp: 2.5,
    cam: {z0: 1.04, z1: 1.14, fy: 960},
    props: ['pavilion', 'earthCrackFaint'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.14, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.12, fy: 1120},
    props: ['pavilion', 'deepas', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.06, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '01.04': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 1.0},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'vasishtha', x: 200, y: 1480, s: 0.88, dir: 1, pose: 'sitCross', mood: 'calm', dim: 0.8},
      {id: 'sitaAshram', x: 520, y: 1480, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 840, y: 1480, s: 0.94, dir: -1, pose: 'sitThrone', mood: 'sad', dim: 0.8},
    ],
  },
  '01.05': {
    theme: 'grief',
    cam: {z0: 1.02, z1: 1.12, fy: 880},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.12, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.06': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.16, fy: 860},
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.14, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '01.07': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'sitaAshram', x: 300, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 800, y: 1480, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'sad', dim: 0.75},
    ],
  },
  '01.08': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, px0: 12, px1: -12},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 420, y: 1480, s: 1.06, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'king1', x: 780, y: 1480, s: 0.94, dir: -1, pose: 'sitCross', mood: 'wonder', dim: 0.75},
    ],
  },
  '01.09': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08, py0: 0, py1: 24},
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.08, dir: 1, pose: 'bless', mood: 'calm', halo: true},
    ],
  },
  '01.10': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.14, fy: 880},
    overlay: 'प्रथम शपथ',
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.12, dir: 1, pose: 'fold', mood: 'calm', talk: 1, halo: true},
    ],
  },
  '01.11': {
    theme: 'divine',
    shakeAt: 2.5,
    shakeAmp: 3,
    cam: {z0: 1.08, z1: 1.18, fy: 1320},
    props: ['pavilion', 'earthCrackMacro'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.12': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 1.14, fy: 880},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.12, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.13': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', talk: 1, halo: true},
    ],
  },
  '01.14': {
    theme: 'divine',
    shakeAt: 0.1,
    shakeAmp: 4,
    cam: {z0: 1.08, z1: 1.18, fy: 1200},
    props: ['pavilion', 'earthCrackMacro', 'flashEarly'],
    actors: [],
  },
  '01.15': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.15, fy: 860},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.16, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.16': {
    theme: 'divine',
    cam: {z0: 1.1, z1: 1.0},
    overlay: 'अंतिम शपथ',
    props: ['pavilion', 'earthCrackWide'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.06, dir: 1, pose: 'fold', mood: 'calm', talk: 1, halo: true},
    ],
  },
  '01.17': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'royalThroneR', 'crownPropR'],
    actors: [
      {id: 'sitaAshram', x: 340, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.18': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08, py0: 18, py1: -18},
    props: ['pavilion', 'earthCrackWide'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '01.19': {
    theme: 'divine',
    shakeAt: 0.15,
    shakeAmp: 6,
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'deepas', 'earthCrackWide', 'shockC'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.20': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07, px0: -18, px1: 18},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 240, y: 1480, s: 0.94, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'brahma', x: 540, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'indra', x: 840, y: 1480, s: 0.94, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '01.21': {
    theme: 'grief',
    cam: {z0: 1.06, z1: 1.15, fy: 920},
    props: ['pavilion', 'earthCrackWide'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.12, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '01.22': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.0},
    props: ['pavilion', 'deepas', 'earthCrackWide', 'shockC'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.08, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
};

export const SitaDhartiS3: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaDhartiShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'तीन वचन'}}
    voiceFile="film-r-sita-dharti-mein-samaa-s3/voice.wav"
    platform={platform}
  />
);
