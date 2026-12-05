// #78 Sita Dharti Mein Samaa Short 4: Dharti Se Sone Ka Singhasan Kyun Nikla? | Ramayan
import React from 'react';
import tl from '../../../public/film-r-sita-dharti-mein-samaa-s4/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaDhartiShortPlayer, type ShotSpec, type ShortLine} from './SitaDhartiShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SD_S4_STORY_END = LAST.next ?? LAST.end;
export const SD_S4_STORY_END_FRAME = FR(SD_S4_STORY_END);
export const SD_S4_FRAMES = SD_S4_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.03': 'Then a wondrous divine throne rose from the earth, borne upon the hoods of mighty serpents.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthCrackWide', 'earthThroneC'],
    actors: [
      {id: 'bhumiDevi', x: 290, y: 1480, s: 1.02, dir: 1, pose: 'bless', mood: 'smile', dim: 0.7},
      {id: 'sitaAshram', x: 790, y: 1480, s: 1.02, dir: -1, pose: 'fold', mood: 'calm', dim: 0.7},
    ],
  },
  '01.02': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.0},
    props: ['pavilion', 'earthCrackWide'],
    actors: [
      {id: 'ramaKing', x: 640, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'sad', dim: 0.75},
    ],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthCrackWide', 'earthThroneRise'],
    actors: [
      {id: 'bhumiDevi', x: 340, y: 1480, s: 1.0, dir: 1, pose: 'bless', mood: 'smile', halo: true},
      {id: 'sitaAshram', x: 740, y: 1480, s: 1.0, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'earthCrackGlow'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', halo: true},
    ],
  },
  '01.05': {
    theme: 'divine',
    shakeAt: 0.2,
    shakeAmp: 3.5,
    cam: {z0: 1.0, z1: 1.1, fy: 1280},
    props: ['pavilion', 'earthCrackWide', 'shockC'],
    actors: [],
  },
  '01.06': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, py0: 25, py1: -20},
    overlay: 'दिव्य सिंहासन',
    props: ['pavilion', 'earthCrackWide', 'earthThroneRise'],
    actors: [],
  },
  '01.07': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.12, px0: -18, px1: 18},
    props: ['pavilion', 'nagaMacro'],
    actors: [],
  },
  '01.08': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.16, fy: 880},
    overlay: 'धरती माँ',
    props: ['pavilion', 'earthThroneC'],
    actors: [
      {id: 'bhumiDevi', x: 540, y: 1380, s: 1.1, dir: 1, pose: 'sitThrone', mood: 'smile', halo: true},
    ],
  },
  '01.09': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'earthThroneC', 'petals'],
    actors: [
      {id: 'bhumiDevi', x: 420, y: 1480, s: 1.04, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'sitaAshram', x: 660, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.10': {
    theme: 'love',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'earthThroneC', 'petals'],
    actors: [
      {id: 'bhumiDevi', x: 450, y: 1380, s: 0.96, dir: 1, pose: 'sitThrone', mood: 'smile'},
      {id: 'sitaAshram', x: 630, y: 1380, s: 0.96, dir: -1, pose: 'sitThrone', mood: 'calm'},
    ],
  },
  '01.11': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, py0: 16, py1: -16},
    props: ['pavilion', 'petals'],
    actors: [
      {id: 'brahma', x: 260, y: 920, s: 0.88, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'indra', x: 540, y: 900, s: 0.88, dir: 1, pose: 'bless', mood: 'smile'},
      {id: 'shiva', x: 820, y: 920, s: 0.88, dir: -1, pose: 'bless', mood: 'calm'},
      {id: 'vasishtha', x: 540, y: 1480, s: 0.94, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.12': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.04, px0: -14, px1: 14},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 200, y: 1480, s: 0.9, dir: 1, pose: 'stand', mood: 'wonder', dim: 0.75},
      {id: 'lav', x: 440, y: 1480, s: 0.92, dir: 1, pose: 'fold', mood: 'sad', dim: 0.75, itemR: 'none'},
      {id: 'kush', x: 640, y: 1480, s: 0.92, dir: -1, pose: 'fold', mood: 'sad', dim: 0.75, itemR: 'none'},
      {id: 'king1', x: 880, y: 1480, s: 0.9, dir: -1, pose: 'stand', mood: 'wonder', dim: 0.75},
    ],
  },
  '01.13': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, py0: -16, py1: 24},
    props: ['pavilion', 'earthCrackWide', 'earthThroneSink'],
    actors: [
      {id: 'bhumiDevi', x: 460, y: 1380, y1: 1580, s: 0.94, dir: 1, pose: 'sitThrone', mood: 'smile'},
      {id: 'sitaAshram', x: 620, y: 1380, y1: 1580, s: 0.94, dir: -1, pose: 'sitThrone', mood: 'calm'},
    ],
  },
  '01.14': {
    theme: 'grief',
    cam: {z0: 1.08, z1: 1.0},
    props: ['pavilion', 'earthCrackSealed', 'petals'],
    actors: [],
  },
  '01.15': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.16, fy: 860},
    props: ['pavilion'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 1.14, dir: -1, pose: 'hold', mood: 'sad', tear: 1, itemR: 'staff'},
    ],
  },
  '01.16': {
    theme: 'grief',
    cam: {z0: 1.1, z1: 1.0},
    props: ['pavilion', 'earthCrackSealed', 'petals'],
    actors: [
      {id: 'ramaKing', x: 760, y: 1480, s: 1.04, dir: -1, pose: 'stand', mood: 'sad', itemR: 'staff'},
    ],
  },
  '01.17': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 0.94},
    props: ['pavilion'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 0.92, dir: 1, pose: 'stand', mood: 'sad', dim: 0.75, itemR: 'staff'},
    ],
  },
  '01.18': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.0, z1: 1.1, fy: 1120},
    props: ['pavilion', 'royalThroneR', 'crownPropMacro'],
    actors: [],
  },
  '01.19': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.14, fy: 880},
    props: ['pavilion'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 1.12, dir: -1, pose: 'stand', mood: 'sad', dim: 0.75, itemR: 'staff'},
    ],
  },
  '01.20': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -16, px1: 16},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 220, y: 1480, s: 0.94, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'lav', x: 440, y: 1480, s: 0.96, dir: 1, pose: 'fold', mood: 'sad', itemR: 'none'},
      {id: 'kush', x: 640, y: 1480, s: 0.96, dir: -1, pose: 'fold', mood: 'sad', itemR: 'none'},
      {id: 'king1', x: 860, y: 1480, s: 0.94, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.21': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'earthCrackSealed', 'petals'],
    actors: [],
  },
  '01.22': {
    theme: 'grief',
    cam: {z0: 1.06, z1: 1.0},
    props: ['pavilion', 'earthCrackSealed'],
    actors: [
      {id: 'ramaKing', x: 760, y: 1480, s: 1.04, dir: -1, pose: 'stand', mood: 'sad', itemR: 'staff'},
    ],
  },
};

export const SitaDhartiS4: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaDhartiShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'राम अकेले'}}
    voiceFile="film-r-sita-dharti-mein-samaa-s4/voice.wav"
    platform={platform}
  />
);
