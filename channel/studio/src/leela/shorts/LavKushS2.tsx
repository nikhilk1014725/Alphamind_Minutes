// #71 Lav-Kush Short 2: Ram Ki Sena Do Balakon Ke Saamne Peeche Hat Gayi | Ramayan
import React from 'react';
import tl from '../../../public/film-r-lav-kush-s2/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, LavKushShortPlayer, type ShotSpec, type ShortLine} from './LavKushShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const LK_S2_STORY_END = LAST.next ?? LAST.end;
export const LK_S2_STORY_END_FRAME = FR(LK_S2_STORY_END);
export const LK_S2_FRAMES = LK_S2_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.04': 'Protected by Lakshmana, the Ashwamedha horse wandered across the realms.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.06},
    props: ['banyanL', 'flags'],
    actors: [
      {id: 'lav', x: 260, y: 1480, s: 1.04, dir: 1, pose: 'hold', mood: 'calm', dim: 0.34, itemR: 'none'},
      {id: 'kush', x: 420, y: 1480, s: 1.04, dir: 1, pose: 'bow', mood: 'calm', dim: 0.34},
      {id: 'ayodhyaSoldier1', x: 720, y: 1480, s: 0.9, dir: -1, pose: 'hold', mood: 'angry', dim: 0.72},
      {id: 'ayodhyaSoldier2', x: 870, y: 1480, s: 0.9, dir: -1, pose: 'hold', mood: 'angry', dim: 0.72},
    ],
  },
  '01.02': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.1},
    overlay: 'सीधा युद्ध',
    props: ['orbBorders'],
    actors: [],
  },
  '01.03': {
    theme: 'war',
    cam: {z0: 1.04, z1: 1.12},
    props: ['flags', 'ashvaL'],
    actors: [
      {id: 'shatrughna', x: 680, y: 1480, s: 1.15, dir: -1, pose: 'hold', mood: 'angry', itemR: 'sword'},
    ],
  },
  '01.04': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['deepas', 'ashvaWalk'],
    ashvaCoat: 'krishnasara',
    actors: [
      {id: 'lakshmana', x: 300, y: 1480, s: 1.0, dir: 1, pose: 'bow', mood: 'calm'},
    ],
  },
  '01.05': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.06},
    props: ['banyanL'],
    actors: [
      {id: 'shatrughna', x: 760, x1: 580, y: 1480, s: 1.04, dir: -1, pose: 'walk', mood: 'angry', itemR: 'sword'},
      {id: 'ayodhyaSoldier1', x: 900, x1: 760, y: 1480, s: 0.94, dir: -1, pose: 'walk', mood: 'angry', dim: 0.75},
    ],
  },
  '01.05a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'रणभेरी बजी',
    props: ['wheel'],
    actors: [
      {id: 'ayodhyaCaptain', x: 720, y: 1480, s: 1.04, dir: -1, pose: 'hold', mood: 'angry', itemR: 'conch'},
    ],
  },
  '01.06': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.12},
    props: ['flags'],
    actors: [
      {id: 'shatrughna', x: 680, y: 1480, s: 1.16, dir: -1, pose: 'point', mood: 'angry', talk: 1, itemR: 'sword'},
    ],
  },
  '01.06a': {
    theme: 'war',
    cam: {z0: 1.08, z1: 0.98},
    overlay: 'ज़रा भी न हिले',
    props: ['banyanL'],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'kush', x: 430, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ayodhyaSoldier1', x: 820, y: 1480, s: 0.94, dir: -1, pose: 'hold', mood: 'angry', dim: 0.75},
    ],
  },
  '01.07': {
    theme: 'war',
    spotlight: true,
    cam: {z0: 1.06, z1: 1.14},
    props: ['banyanL'],
    actors: [
      {id: 'lav', x: 540, y: 1480, s: 1.24, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.07a': {
    theme: 'war',
    cam: {z0: 1.02, z1: 1.1},
    props: ['banyanL'],
    actors: [
      {id: 'kush', x: 540, y: 1480, s: 1.22, dir: 1, pose: 'bow', mood: 'angry'},
    ],
  },
  '01.08': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.06},
    overlay: 'कोई नहीं ले जाएगा!',
    props: ['ashvaR'],
    actors: [
      {id: 'lav', x: 420, y: 1480, s: 1.06, dir: 1, pose: 'hold', mood: 'angry', itemR: 'none'},
    ],
  },
  '01.08a': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.1},
    overlay: 'धनुष तन गए',
    props: ['banyanL'],
    actors: [
      {id: 'lav', x: 300, y: 1480, s: 1.05, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'kush', x: 470, y: 1480, s: 1.05, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'ayodhyaSoldier1', x: 830, y: 1480, s: 0.94, dir: -1, pose: 'hold', mood: 'angry', dim: 0.75},
    ],
  },
  '01.09': {
    theme: 'war',
    shakeAt: 0.1,
    cam: {z0: 1.0, z1: 1.08},
    props: ['shockC', 'arrowVolley'],
    actors: [
      {id: 'lav', x: 340, y: 1480, s: 1.04, dir: 1, pose: 'bow', mood: 'angry'},
    ],
  },
  '01.09a': {
    theme: 'war',
    cam: {z0: 0.98, z1: 1.08},
    overlay: 'तीरों की बौछार',
    props: ['arrowVolley'],
    actors: [
      {id: 'lav', x: 250, y: 1480, s: 1.0, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'kush', x: 400, y: 1480, s: 1.0, dir: 1, pose: 'bow', mood: 'angry'},
      {id: 'ayodhyaSoldier1', x: 780, y: 1480, s: 0.94, dir: -1, pose: 'kneelUp', mood: 'wonder'},
    ],
  },
  '01.10': {
    theme: 'war',
    shakeAt: 0.1,
    cam: {z0: 1.0, z1: 1.05},
    props: ['spears'],
    actors: [
      {id: 'ayodhyaSoldier1', x: 560, x1: 680, y: 1480, s: 0.96, dir: -1, pose: 'kneelUp', mood: 'wonder'},
      {id: 'ayodhyaSoldier2', x: 760, x1: 880, y: 1480, s: 0.96, dir: -1, pose: 'kneelUp', mood: 'wonder'},
    ],
  },
  '01.10a': {
    theme: 'war',
    cam: {z0: 1.04, z1: 1.1},
    props: ['wheel', 'brokenBows'],
    actors: [],
  },
  '01.10b': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.05, px0: -14, px1: 14},
    overlay: 'एक कदम भी नहीं',
    props: ['spears'],
    actors: [
      {id: 'ayodhyaSoldier1', x: 560, y: 1480, s: 0.96, dir: -1, pose: 'hold', mood: 'sad'},
      {id: 'ayodhyaSoldier2', x: 780, y: 1480, s: 0.96, dir: -1, pose: 'hold', mood: 'sad'},
    ],
  },
  '01.10c': {
    theme: 'war',
    shakeAt: 0.15,
    cam: {z0: 1.0, z1: 1.08},
    props: ['wheel', 'ashvaBrown', 'shockC'],
    actors: [
      {id: 'ayodhyaCaptain', x: 380, y: 1480, s: 1.0, dir: -1, pose: 'kneelUp', mood: 'wonder'},
    ],
  },
  '01.12': {
    theme: 'war',
    cam: {z0: 1.06, z1: 0.98},
    props: ['banyanL', 'ashvaL'],
    actors: [],
  },
  '01.13': {
    theme: 'war',
    cam: {z0: 1.0, z1: 1.08},
    props: ['flags'],
    actors: [
      {id: 'shatrughna', x: 640, y: 1480, s: 1.14, dir: -1, pose: 'stand', mood: 'wonder', itemR: 'sword'},
    ],
  },
  '01.13a': {
    theme: 'war',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.12},
    props: [],
    actors: [
      {id: 'lav', x: 320, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'shatrughna', x: 740, y: 1480, s: 1.1, dir: -1, pose: 'stand', mood: 'wonder', itemR: 'sword'},
    ],
  },
  '01.14': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'श्रीराम के बेटे',
    props: ['orbBabyRama'],
    actors: [
      {id: 'lav', x: 300, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'kush', x: 460, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
    ],
  },
  '01.15': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.04, py0: -12, py1: 12},
    props: ['banyanL'],
    actors: [],
  },
  '01.15a': {
    theme: 'war',
    cam: {z0: 1.04, z1: 1.1, px0: -18, px1: 18},
    overlay: 'टूटे धनुष',
    props: ['brokenBows', 'wheel'],
    actors: [],
  },
  '01.17': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    props: ['flags'],
    actors: [
      {id: 'shatrughna', x: 460, y: 1480, s: 1.08, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'ayodhyaSoldier1', x: 780, y: 1480, s: 0.94, dir: -1, pose: 'stand', mood: 'calm', dim: 0.75},
    ],
  },
  '01.18': {
    theme: 'war',
    cam: {z0: 1.04, z1: 0.98},
    overlay: 'अब कौन आएगा?',
    props: ['banyanL', 'flags', 'ashvaWalk'],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'kush', x: 430, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm'},
      {id: 'ayodhyaSoldier1', x: 820, y: 1480, s: 0.9, dir: -1, pose: 'stand', mood: 'sad', dim: 0.75},
    ],
  },
};

export const LavKushS2: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <LavKushShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'सेना पीछे हटी'}}
    voiceFile="film-r-lav-kush-s2/voice.wav"
    platform={platform}
  />
);
