// #76 Sita Dharti Mein Samaa Short 2: Pavitra Jaan Kar Bhi Ram Ne Shapath Kyun Maangi? | Ramayan
import React from 'react';
import tl from '../../../public/film-r-sita-dharti-mein-samaa-s2/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaDhartiShortPlayer, type ShotSpec, type ShortLine} from './SitaDhartiShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SD_S2_STORY_END = LAST.next ?? LAST.end;
export const SD_S2_STORY_END_FRAME = FR(SD_S2_STORY_END);
export const SD_S2_FRAMES = SD_S2_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.03': 'I know her pure by that earlier ordeal, yet for the sake of the people I seek her oath.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'deepas', 'royalThroneR', 'crownPropC'],
    actors: [
      {id: 'ramaKing', x: 740, y: 1480, s: 1.06, dir: -1, pose: 'fold', mood: 'sad', dim: 0.7},
    ],
  },
  '01.02': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.15, fy: 880},
    props: ['pavilion', 'crownPropR'],
    actors: [
      {id: 'ramaKing', x: 520, y: 1480, s: 1.14, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'deepas', 'royalThroneC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 1.05, dir: -1, pose: 'sitThrone', mood: 'calm', halo: true},
    ],
  },
  '01.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 260, y: 1480, s: 1.0, dir: 1, pose: 'point', mood: 'calm'},
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'king1', x: 820, y: 1480, s: 0.94, dir: -1, pose: 'sitCross', mood: 'calm', dim: 0.78},
    ],
  },
  '01.05': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 230, y: 1480, s: 0.96, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'lav', x: 480, x1: 520, y: 1480, s: 1.02, dir: 1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 740, x1: 700, y: 1480, s: 1.02, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.06': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -18, px1: 18},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'vasishtha', x: 240, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'agastya', x: 480, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'king1', x: 740, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.07': {
    theme: 'grief',
    cam: {z0: 1.02, z1: 1.12, fy: 880},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'ramaKing', x: 640, y: 1480, s: 1.08, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '01.08': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 300, y: 1480, s: 1.02, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'ramaKing', x: 760, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.09': {
    theme: 'talk',
    cam: {z0: 1.04, z1: 1.12},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 260, y: 1480, s: 0.98, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'vishvamitra', x: 540, y: 1480, s: 0.98, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'king1', x: 820, y: 1480, s: 0.98, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '01.10': {
    theme: 'grief',
    cam: {z0: 1.08, z1: 1.0},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 300, y: 1480, s: 1.0, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 760, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'sad', talk: 1},
    ],
  },
  '01.11': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'orbLankaFire'],
    actors: [
      {id: 'ramaKing', x: 770, y: 1480, s: 1.05, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '01.12': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.15, fy: 880},
    props: ['pavilion'],
    actors: [
      {id: 'servant1', x: 240, y: 1480, s: 0.9, dir: 1, pose: 'think', mood: 'calm', dim: 0.65},
      {id: 'king2', x: 840, y: 1480, s: 0.9, dir: -1, pose: 'think', mood: 'calm', dim: 0.65},
      {id: 'ramaKing', x: 540, y: 1480, s: 1.12, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '01.13': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.0, z1: 1.12, fy: 1080},
    overlay: 'राजधर्म',
    props: ['pavilion', 'crownPropMacro'],
    actors: [],
  },
  '01.14': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'splitDivider'],
    actors: [
      {id: 'ramaKing', x: 270, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'sad'},
      {id: 'servant1', x: 720, y: 1480, s: 0.92, dir: -1, pose: 'think', mood: 'calm', dim: 0.72},
      {id: 'king2', x: 900, y: 1480, s: 0.92, dir: -1, pose: 'fold', mood: 'calm', dim: 0.72},
    ],
  },
  '01.15': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'lav', x: 260, y: 1480, s: 0.98, dir: 1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 460, y: 1480, s: 0.98, dir: 1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 800, y: 1480, s: 1.04, dir: -1, pose: 'bless', mood: 'calm'},
    ],
  },
  '01.16': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -18, px1: 18},
    props: ['pavilion'],
    actors: [
      {id: 'servant1', x: 240, y: 1480, s: 0.92, dir: 1, pose: 'think', mood: 'calm', dim: 0.72},
      {id: 'king1', x: 470, y: 1480, s: 0.92, dir: 1, pose: 'fold', mood: 'calm', dim: 0.72},
      {id: 'ramaKing', x: 810, y: 1480, s: 1.04, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '01.17': {
    theme: 'talk',
    cam: {z0: 1.08, z1: 1.0},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'ramaKing', x: 760, y: 1480, s: 1.04, dir: -1, pose: 'point', mood: 'sad'},
    ],
  },
  '01.18': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'sitaAshram', x: 290, y: 1480, s: 1.02, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 800, y: 1480, s: 1.04, dir: -1, pose: 'point', mood: 'sad', talk: 1},
    ],
  },
  '01.19': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'shockC'],
    actors: [
      {id: 'brahma', x: 280, y: 920, s: 0.88, dir: 1, pose: 'bless', mood: 'wonder', dim: 0.75},
      {id: 'indra', x: 800, y: 920, s: 0.88, dir: -1, pose: 'hold', mood: 'wonder', dim: 0.75},
      {id: 'vasishtha', x: 340, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'king1', x: 740, y: 1480, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '01.20': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06, px0: -16, px1: 16},
    props: ['pavilion', 'flags', 'petals'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', halo: true},
      {id: 'vasishtha', x: 240, y: 1480, s: 0.92, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'ramaKing', x: 840, y: 1480, s: 0.96, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
  '01.21': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.1},
    props: ['pavilion', 'orbFireFade'],
    actors: [
      {id: 'sitaAshram', x: 700, y: 1480, s: 1.08, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.22': {
    theme: 'grief',
    cam: {z0: 1.02, z1: 1.12},
    props: ['pavilion', 'crownPropR'],
    actors: [
      {id: 'ramaKing', x: 460, y: 1480, s: 1.08, dir: 1, pose: 'fold', mood: 'sad', dim: 0.8},
    ],
  },
  '01.23': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 1.0},
    props: ['pavilion', 'deepas', 'royalThroneR', 'crownPropR'],
    actors: [
      {id: 'sitaAshram', x: 300, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
};

export const SitaDhartiS2: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaDhartiShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'एक और परीक्षा'}}
    voiceFile="film-r-sita-dharti-mein-samaa-s2/voice.wav"
    platform={platform}
  />
);
