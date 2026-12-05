// #70 Lav-Kush Short 1: Do Balakon Ne Ram Ka Ashwamedha Ghoda Baandh Liya | Ramayan
import React from 'react';
import tl from '../../../public/film-r-lav-kush-s1/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, LavKushShortPlayer, type ShotSpec, type ShortLine} from './LavKushShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const LK_S1_STORY_END = LAST.next ?? LAST.end;
export const LK_S1_STORY_END_FRAME = FR(LK_S1_STORY_END);
export const LK_S1_FRAMES = LK_S1_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.03': 'He loosed the black-spotted sacrificial steed guarded well by Lakshmana.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.06},
    props: ['banyanL', 'ashvaL'],
    actors: [
      {id: 'lav', x: 680, y: 1480, s: 1.04, dir: -1, pose: 'hold', mood: 'calm', dim: 0.34, itemR: 'none'},
      {id: 'kush', x: 840, y: 1480, s: 1.04, dir: -1, pose: 'bow', mood: 'calm', dim: 0.34},
    ],
  },
  '01.02': {
    theme: 'war',
    cam: {z0: 1.06, z1: 0.96},
    overlay: 'पूरी सेना से युद्ध',
    props: ['flags', 'spears', 'ashvaL'],
    actors: [
      {id: 'lakshmana', x: 540, y: 1480, s: 1.0, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'ayodhyaSoldier1', x: 760, y: 1480, s: 0.92, dir: -1, pose: 'hold', mood: 'angry', dim: 0.72},
      {id: 'ayodhyaSoldier2', x: 900, y: 1480, s: 0.92, dir: -1, pose: 'hold', mood: 'angry', dim: 0.72},
    ],
  },
  '01.03': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas', 'ashvaWalk'],
    ashvaCoat: 'krishnasara',
    actors: [
      {id: 'lakshmana', x: 240, x1: 340, y: 1480, s: 0.98, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '01.04': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.07},
    overlay: 'देश-देश की यात्रा',
    props: ['map', 'ashvaWalk'],
    actors: [
      {id: 'lakshmana', x: 220, x1: 360, y: 1480, s: 0.85, dir: 1, pose: 'walk', mood: 'calm'},
    ],
  },
  '01.06': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.1},
    overlay: 'झुका या लड़ा',
    props: ['orbBorders'],
    actors: [],
  },
  '01.07': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.06, px0: -18, px1: 18},
    overlay: 'वाल्मीकि आश्रम',
    props: ['banyanR', 'ashvaWalk'],
    actors: [],
  },
  '01.08': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.05},
    props: ['banyanC'],
    actors: [
      {id: 'lav', x: 400, y: 1480, s: 1.0, dir: 1, pose: 'sitCross', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 680, y: 1480, s: 1.0, dir: -1, pose: 'sitCross', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.09': {
    theme: 'forest',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.14},
    overlay: 'बिना किसी डर के',
    props: ['banyanC'],
    actors: [
      {id: 'lav', x: 380, y: 1480, s: 1.12, dir: 1, pose: 'sitCross', mood: 'smile', itemR: 'none'},
      {id: 'kush', x: 700, y: 1480, s: 1.12, dir: -1, pose: 'sitCross', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.09a': {
    theme: 'forest',
    cam: {z0: 1.06, z1: 1.15},
    overlay: 'सोने का पत्र',
    props: ['ashvaPlateMacro'],
    actors: [],
  },
  '01.10': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.08},
    props: ['banyanL', 'ashvaR'],
    actors: [
      {id: 'lav', x: 360, x1: 480, y: 1480, s: 1.02, dir: 1, pose: 'hold', mood: 'smile', itemR: 'none'},
    ],
  },
  '01.11': {
    theme: 'forest',
    cam: {z0: 1.04, z1: 1.1},
    props: ['knotMacro'],
    actors: [],
  },
  '01.11a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.06},
    props: ['flags', 'ashvaBrown'],
    actors: [
      {id: 'ayodhyaCaptain', x: 540, x1: 420, y: 1480, s: 1.02, dir: -1, pose: 'hold', mood: 'angry'},
      {id: 'ayodhyaSoldier1', x: 820, x1: 700, y: 1480, s: 0.94, dir: -1, pose: 'hold', mood: 'angry', dim: 0.75},
    ],
  },
  '01.11b': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.1},
    props: ['banyanL'],
    actors: [
      {id: 'lav', x: 420, y: 1480, s: 1.15, dir: 1, pose: 'bow', mood: 'angry'},
    ],
  },
  '01.11c': {
    theme: 'war',
    spotlight: true,
    cam: {z0: 1.12, z1: 1.2, fx: 540, fy: 1020},
    overlay: 'यहीं रुकेगा!',
    props: ['banyanL'],
    actors: [
      {id: 'lav', x: 540, y: 1480, s: 1.32, dir: 1, pose: 'bow', mood: 'angry', eyes: 1},
    ],
  },
  '01.12': {
    theme: 'war',
    shakeAt: 0.15,
    cam: {z0: 1.0, z1: 1.08},
    props: ['shockC', 'arrowVolley'],
    actors: [
      {id: 'lav', x: 260, y: 1480, s: 1.0, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'kush', x: 420, y: 1480, s: 1.0, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'ayodhyaSoldier1', x: 800, x1: 880, y: 1480, s: 0.96, dir: -1, pose: 'kneelUp', mood: 'wonder'},
    ],
  },
  '01.12a': {
    theme: 'war',
    cam: {z0: 1.02, z1: 1.08},
    overlay: 'धनुष की टंकार',
    props: ['shockC', 'banyanL'],
    actors: [
      {id: 'lav', x: 360, y: 1480, s: 1.08, dir: 1, pose: 'bow', mood: 'calm'},
    ],
  },
  '01.13': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'श्रीराम के बेटे',
    props: ['orbRama'],
    actors: [
      {id: 'lav', x: 320, y: 1480, s: 1.02, dir: 1, pose: 'proud', mood: 'calm'},
      {id: 'kush', x: 760, y: 1480, s: 1.02, dir: -1, pose: 'proud', mood: 'calm'},
    ],
  },
  '01.14': {
    theme: 'war',
    cam: {z0: 1.06, z1: 0.98},
    props: ['flags'],
    actors: [
      {id: 'ayodhyaSoldier1', x: 640, x1: 820, y: 1480, s: 0.96, dir: -1, pose: 'walk', mood: 'sad', dim: 0.75},
      {id: 'ayodhyaSoldier2', x: 780, x1: 940, y: 1480, s: 0.96, dir: -1, pose: 'walk', mood: 'sad', dim: 0.75},
    ],
  },
  '01.15': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['flags'],
    actors: [
      {id: 'shatrughna', x: 640, y: 1480, s: 1.1, dir: -1, pose: 'stand', mood: 'wonder', itemR: 'sword'},
      {id: 'ayodhyaSoldier1', x: 860, y: 1480, s: 0.92, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
    ],
  },
  '01.17': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'भाई की झलक',
    props: [],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'kush', x: 430, y: 1480, s: 0.96, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'shatrughna', x: 760, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'wonder', itemR: 'sword'},
    ],
  },
  '01.17a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'श्रीराम का चेहरा',
    props: ['orbRama'],
    actors: [
      {id: 'shatrughna', x: 760, y: 1480, s: 1.06, dir: -1, pose: 'stand', mood: 'wonder', itemR: 'sword'},
    ],
  },
  '01.18': {
    theme: 'forest',
    cam: {z0: 1.0, z1: 1.05, px0: -12, px1: 16},
    overlay: 'अब कौन आएगा?',
    props: ['banyanL', 'ashvaL'],
    actors: [
      {id: 'lav', x: 620, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'},
      {id: 'kush', x: 790, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'calm'},
    ],
  },
};

export const LavKushS1: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <LavKushShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'राम का घोड़ा बाँधा'}}
    voiceFile="film-r-lav-kush-s1/voice.wav"
    platform={platform}
  />
);
