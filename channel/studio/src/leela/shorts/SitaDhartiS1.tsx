// #75 Sita Dharti Mein Samaa Short 1: Valmiki Ne Tapasya Daav Par Kyun Lagayi? | Ramayan
import React from 'react';
import tl from '../../../public/film-r-sita-dharti-mein-samaa-s1/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, SitaDhartiShortPlayer, type ShotSpec, type ShortLine} from './SitaDhartiShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const SD_S1_STORY_END = LAST.next ?? LAST.end;
export const SD_S1_STORY_END_FRAME = FR(SD_S1_STORY_END);
export const SD_S1_FRAMES = SD_S1_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.03': 'I have never spoken a lie, O Rama; these two are your own sons, and Maithili is pure.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['pavilion', 'deepas', 'royalThroneR', 'yajnaAltarC'],
    actors: [
      {id: 'valmiki', x: 260, y: 1480, s: 1.05, dir: 1, pose: 'point', mood: 'calm', dim: 0.7},
      {id: 'ramaKing', x: 820, y: 1480, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'calm', dim: 0.7},
    ],
  },
  '01.02': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08, px0: -18, px1: 18},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 250, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'vishvamitra', x: 520, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'king1', x: 810, y: 1480, s: 0.96, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.02, z1: 1.12},
    props: ['pavilion', 'deepas', 'yajnaAltarC'],
    actors: [
      {id: 'valmiki', x: 300, y: 1480, s: 1.08, dir: 1, pose: 'point', mood: 'calm', halo: true},
    ],
  },
  '01.04': {
    theme: 'forest',
    cam: {z0: 1.1, z1: 1.0},
    overlay: 'नैमिषारण्य',
    props: ['banyanL', 'yupaL', 'yajnaAltarC'],
    actors: [
      {id: 'ascetic1', x: 280, y: 1480, s: 0.88, dir: 1, pose: 'sitCross', mood: 'calm', dim: 0.8},
      {id: 'ascetic2', x: 810, y: 1480, s: 0.88, dir: -1, pose: 'sitCross', mood: 'calm', dim: 0.8},
    ],
  },
  '01.05': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05, px0: -20, px1: 20},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'vasishtha', x: 200, y: 1480, s: 0.9, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'agastya', x: 420, y: 1480, s: 0.9, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'indra', x: 660, y: 1480, s: 0.9, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'king1', x: 880, y: 1480, s: 0.9, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.06': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 260, x1: 520, y: 1480, s: 1.06, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '01.07': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.16, fy: 900},
    props: ['pavilion'],
    actors: [
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.12, dir: 1, pose: 'fold', mood: 'sad'},
    ],
  },
  '01.08': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.06},
    props: ['pavilion', 'orbSitaForest'],
    actors: [
      {id: 'sitaAshram', x: 740, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'sad'},
    ],
  },
  '01.09': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08, px0: -16, px1: 16},
    props: ['pavilion'],
    actors: [
      {id: 'servant1', x: 240, y: 1480, s: 0.92, dir: 1, pose: 'think', mood: 'calm', dim: 0.68},
      {id: 'king2', x: 460, y: 1480, s: 0.92, dir: -1, pose: 'fold', mood: 'calm', dim: 0.68},
      {id: 'sitaAshram', x: 780, x1: 860, y: 1480, s: 0.95, dir: 1, pose: 'walk', mood: 'sad', dim: 0.72},
    ],
  },
  '01.10': {
    theme: 'talk',
    cam: {z0: 1.08, z1: 1.0},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'lav', x: 290, y: 1480, s: 0.98, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'sitaAshram', x: 540, y: 1480, s: 1.06, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'kush', x: 790, y: 1480, s: 0.98, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.11': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'royalThroneR'],
    actors: [
      {id: 'ramaKing', x: 740, y: 1480, s: 1.06, dir: -1, pose: 'fold', mood: 'calm'},
      {id: 'valmiki', x: 300, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', dim: 0.78},
    ],
  },
  '01.12': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.16, fy: 880},
    props: ['pavilion'],
    actors: [
      {id: 'valmiki', x: 540, y: 1480, s: 1.16, dir: 1, pose: 'stand', mood: 'angry'},
    ],
  },
  '01.13': {
    theme: 'talk',
    cam: {z0: 1.1, z1: 1.0},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 300, y: 1480, s: 1.06, dir: 1, pose: 'point', mood: 'angry'},
      {id: 'vasishtha', x: 650, y: 1480, s: 0.92, dir: -1, pose: 'sitCross', mood: 'wonder', dim: 0.78},
      {id: 'king1', x: 860, y: 1480, s: 0.94, dir: -1, pose: 'sitCross', mood: 'wonder', dim: 0.78},
    ],
  },
  '01.14': {
    theme: 'talk',
    cam: {z0: 1.04, z1: 1.14, fy: 880},
    overlay: 'प्रचेता पुत्र',
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 540, y: 1480, s: 1.14, dir: 1, pose: 'bless', mood: 'calm', talk: 1},
    ],
  },
  '01.15': {
    theme: 'divine',
    cam: {z0: 1.04, z1: 1.14},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 540, y: 1480, s: 1.12, dir: 1, pose: 'point', mood: 'calm', halo: true},
    ],
  },
  '01.16': {
    theme: 'divine',
    shakeAt: 0.2,
    shakeAmp: 4,
    cam: {z0: 1.02, z1: 1.1},
    props: ['pavilion', 'yajnaAltarC', 'shockC'],
    actors: [
      {id: 'valmiki', x: 260, y: 1480, s: 1.05, dir: 1, pose: 'point', mood: 'angry', halo: true},
      {id: 'sitaAshram', x: 810, y: 1480, s: 1.02, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.17': {
    theme: 'grief',
    cam: {z0: 1.0, z1: 1.08, px0: -18, px1: 18},
    props: ['pavilion'],
    actors: [
      {id: 'vasishtha', x: 250, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'indra', x: 540, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'wonder'},
      {id: 'brahma', x: 830, y: 1480, s: 0.96, dir: -1, pose: 'stand', mood: 'wonder'},
    ],
  },
  '01.18': {
    theme: 'talk',
    cam: {z0: 1.04, z1: 1.12},
    props: ['pavilion', 'malaMacro'],
    actors: [
      {id: 'valmiki', x: 540, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.19': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.07},
    props: ['pavilion', 'deepas'],
    actors: [
      {id: 'valmiki', x: 340, y: 1480, s: 1.04, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'sitaAshram', x: 740, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'calm'},
    ],
  },
  '01.20': {
    theme: 'grief',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.16, fy: 880},
    props: ['pavilion', 'royalThroneC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1480, s: 1.12, dir: -1, pose: 'fold', mood: 'sad', dim: 0.75},
    ],
  },
  '01.21': {
    theme: 'grief',
    cam: {z0: 1.08, z1: 1.0},
    props: ['pavilion'],
    actors: [
      {id: 'valmiki', x: 240, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'sitaAshram', x: 460, y: 1480, s: 0.96, dir: 1, pose: 'fold', mood: 'calm'},
      {id: 'ramaKing', x: 830, y: 1480, s: 1.0, dir: -1, pose: 'stand', mood: 'sad', dim: 0.7},
    ],
  },
  '01.22': {
    theme: 'divine',
    cam: {z0: 1.06, z1: 1.0},
    props: ['pavilion', 'deepas', 'royalThroneR', 'yajnaAltarC'],
    actors: [
      {id: 'valmiki', x: 260, y: 1480, s: 1.05, dir: 1, pose: 'point', mood: 'calm'},
      {id: 'ramaKing', x: 820, y: 1480, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'sad'},
    ],
  },
};

export const SitaDhartiS1: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <SitaDhartiShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'तपस्या की शपथ'}}
    voiceFile="film-r-sita-dharti-mein-samaa-s1/voice.wav"
    platform={platform}
  />
);
