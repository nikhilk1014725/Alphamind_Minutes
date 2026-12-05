// #72 Lav-Kush Short 3: Do Balakon Ne Raja Se Apne Pita Ka Naam Chhupaya | Ramayan
import React from 'react';
import tl from '../../../public/film-r-lav-kush-s3/timeline.json';
import {SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {FPS, FR, LavKushShortPlayer, type ShotSpec, type ShortLine} from './LavKushShortBase';

const LINES = tl.lines as unknown as ShortLine[];
const LAST = LINES[LINES.length - 1];
export const LK_S3_STORY_END = LAST.next ?? LAST.end;
export const LK_S3_STORY_END_FRAME = FR(LK_S3_STORY_END);
export const LK_S3_FRAMES = LK_S3_STORY_END_FRAME + Math.round(SHORT_OUTRO_SEC * FPS);

const GLOSS: Record<string, string> = {
  '01.05': 'The two disciples of Valmiki spoke thus before the king.',
};

const SHOTS: Record<string, ShotSpec> = {
  '01.01': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas', 'daisR', 'taadpatra'],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.04, dir: 1, pose: 'hold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 440, y: 1480, s: 1.04, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 760, y: 1320, s: 1.0, dir: -1, pose: 'sitThrone', mood: 'calm', dim: 0.34},
    ],
  },
  '01.02': {
    theme: 'talk',
    cam: {z0: 1.04, z1: 0.98},
    overlay: 'नैमिष यज्ञ सभा',
    props: ['deepas', 'fireC'],
    actors: [
      {id: 'vasishtha', x: 240, y: 1480, s: 0.9, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 460, y: 1480, s: 0.9, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'narada', x: 680, y: 1480, s: 0.9, dir: -1, pose: 'sitCross', mood: 'calm'},
      {id: 'pandit1', x: 880, y: 1480, s: 0.9, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.03': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas', 'daisC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1320, s: 1.06, dir: -1, pose: 'sitThrone', mood: 'calm', dim: 0.34},
      {id: 'vasishtha', x: 240, y: 1480, s: 0.85, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'narada', x: 840, y: 1480, s: 0.85, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.04': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'गुरु की सीख',
    props: ['deepas'],
    actors: [
      {id: 'valmiki', x: 320, y: 1480, s: 1.0, dir: 1, pose: 'bless', mood: 'calm'},
      {id: 'lav', x: 620, y: 1480, s: 0.98, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 800, y: 1480, s: 0.98, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.05': {
    theme: 'divine',
    cam: {z0: 1.0, z1: 1.08},
    props: ['deepas'],
    actors: [
      {id: 'lav', x: 380, y: 1480, s: 1.04, dir: 1, pose: 'fold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 700, y: 1480, s: 1.04, dir: -1, pose: 'fold', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.05a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['daisR'],
    actors: [
      {id: 'lav', x: 220, x1: 340, y: 1480, s: 1.0, dir: 1, pose: 'walk', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 380, x1: 480, y: 1480, s: 1.0, dir: 1, pose: 'walk', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 760, y: 1320, s: 0.96, dir: -1, pose: 'sitThrone', mood: 'calm', dim: 0.34},
    ],
  },
  '01.06': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06, px0: -14, px1: 14},
    overlay: 'सभा में सन्नाटा',
    props: ['deepas'],
    actors: [
      {id: 'vasishtha', x: 280, y: 1480, s: 0.98, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 540, y: 1480, s: 0.98, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'lomasha', x: 800, y: 1480, s: 0.98, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.07': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16},
    props: ['taadpatra'],
    actors: [
      {id: 'lav', x: 540, y: 1480, s: 1.24, dir: 1, pose: 'hold', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.07a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: ['fireC'],
    actors: [
      {id: 'lav', x: 360, y: 1480, s: 1.1, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 720, y: 1480, s: 1.1, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.08': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'किसके बेटे हो?',
    props: ['daisC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1320, s: 1.12, dir: -1, pose: 'sitThrone', mood: 'wonder', dim: 0.34, talk: 1},
    ],
  },
  '01.09': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.04, z1: 1.12},
    overlay: 'वाल्मीकि के शिष्य',
    props: [],
    actors: [
      {id: 'lav', x: 400, y: 1480, s: 1.14, dir: 1, pose: 'stand', mood: 'calm', talk: 1, itemR: 'none'},
      {id: 'kush', x: 680, y: 1480, s: 1.1, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.10': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: [],
    actors: [
      {id: 'lav', x: 420, y: 1480, s: 1.1, dir: 1, pose: 'bless', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 640, y: 1480, s: 1.1, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.10a': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.14},
    overlay: 'नाम नहीं लिया',
    props: [],
    actors: [
      {id: 'lav', x: 380, y: 1480, s: 1.18, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 700, y: 1480, s: 1.18, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.11': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'उनके अपने पिता',
    props: ['daisR', 'orbBabyRama'],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 430, y: 1480, s: 1.0, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 760, y: 1320, s: 1.02, dir: -1, pose: 'sitThrone', mood: 'wonder'},
    ],
  },
  '01.12': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.08, z1: 1.16},
    props: ['daisC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1320, s: 1.2, dir: -1, pose: 'sitThrone', mood: 'wonder', eyes: 1},
    ],
  },
  '01.12a': {
    theme: 'talk',
    cam: {z0: 1.04, z1: 1.12},
    shakeAt: 0.2,
    props: ['armrestMacro'],
    actors: [],
  },
  '01.13': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    overlay: 'बेटों की झलक',
    props: ['orbSita'],
    actors: [
      {id: 'lav', x: 640, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 810, y: 1480, s: 1.02, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.14': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas'],
    actors: [
      {id: 'vasishtha', x: 260, y: 1480, s: 0.96, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'narada', x: 540, y: 1480, s: 0.96, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'pandit1', x: 820, y: 1480, s: 0.96, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '01.14a': {
    theme: 'talk',
    spotlight: true,
    cam: {z0: 1.1, z1: 1.18, fx: 540, fy: 980},
    overlay: 'आँखों में नमी',
    props: ['daisC'],
    actors: [
      {id: 'ramaKing', x: 540, y: 1320, s: 1.24, dir: -1, pose: 'sitThrone', mood: 'sad', tear: 0.6},
    ],
  },
  '01.15': {
    theme: 'talk',
    cam: {z0: 1.04, z1: 0.98},
    props: ['daisR'],
    actors: [
      {id: 'ramaKing', x: 740, x1: 580, y: 1480, s: 1.05, dir: -1, pose: 'walk', mood: 'sad'},
    ],
  },
  '01.15a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.05, px0: -14, px1: 14},
    overlay: 'साँसें थम गईं',
    props: ['deepas'],
    actors: [
      {id: 'vasishtha', x: 260, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'vishvamitra', x: 540, y: 1480, s: 0.94, dir: 1, pose: 'sitCross', mood: 'calm'},
      {id: 'lomasha', x: 820, y: 1480, s: 0.94, dir: -1, pose: 'sitCross', mood: 'calm'},
    ],
  },
  '01.16': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.06},
    props: ['deepas'],
    actors: [
      {id: 'pandit1', x: 280, y: 1480, s: 0.96, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'pandit2', x: 540, y: 1480, s: 0.96, dir: 1, pose: 'sitCross', mood: 'wonder'},
      {id: 'narada', x: 800, y: 1480, s: 0.96, dir: -1, pose: 'sitCross', mood: 'wonder'},
    ],
  },
  '01.16a': {
    theme: 'talk',
    cam: {z0: 1.0, z1: 1.08},
    props: [],
    actors: [
      {id: 'lav', x: 390, y: 1480, s: 1.08, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 640, y: 1480, s: 1.08, dir: -1, pose: 'stand', mood: 'calm', itemR: 'none'},
    ],
  },
  '01.17': {
    theme: 'talk',
    cam: {z0: 1.06, z1: 0.98},
    overlay: 'श्रीराम क्या कहेंगे?',
    props: ['deepas', 'daisR', 'taadpatra'],
    actors: [
      {id: 'lav', x: 280, y: 1480, s: 1.02, dir: 1, pose: 'hold', mood: 'calm', itemR: 'none'},
      {id: 'kush', x: 440, y: 1480, s: 1.02, dir: 1, pose: 'stand', mood: 'calm', itemR: 'none'},
      {id: 'ramaKing', x: 740, y: 1480, s: 1.06, dir: -1, pose: 'stand', mood: 'sad'},
    ],
  },
};

export const LavKushS3: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <LavKushShortPlayer
    lines={LINES}
    shots={SHOTS}
    gloss={GLOSS}
    cover={{hi: 'पिता का नाम'}}
    voiceFile="film-r-lav-kush-s3/voice.wav"
    platform={platform}
  />
);
