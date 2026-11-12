// Which Epic Miniature shots belong to which video. One entry per epic-story video id.
// To add a video: write its shots in a new file (see shots.tsx), then register them here.
import React from 'react';
import type {PlaqueSpec} from './frame';
import {CAMS as CAMS29, PLAQUES as PLAQUES29, SHOTS as SHOTS29} from './shots';
import type {ShotProps} from './shots';
import {CAMS30, PLAQUES30, SHOTS30} from './shots30';
import {CAMS31, PLAQUES31, SHOTS31} from './shots31';
import {CAMS32, PLAQUES32, SHOTS32} from './shots32';
import {CAMS33, PLAQUES33, SHOTS33} from './shots33';

export type EpicVideoDef = {
  shots: React.FC<ShotProps>[];
  cams: ('push' | 'drift' | 'punch' | 'none')[];
  plaques: Record<number, {spec: PlaqueSpec; track: boolean; f0?: number}>;
  endNameColor?: string; // colour of the "AlphaMind" word on the shared EndCard (default navy); set only where the backdrop is dark
};

// v3 (2026-11-06, audit 33 blocker): no plaque on line 10 ("Lalach" covered Draupadi's face). The plaque sits at a fixed spot, so it is dropped for this line only. Other 33 plaques unchanged.
const PLAQUES33_V3: typeof PLAQUES33 = Object.fromEntries(
  Object.entries(PLAQUES33).filter(([line]) => line !== '10'),
) as typeof PLAQUES33;

export const EPIC_VIDEOS: Record<string, EpicVideoDef> = {
  '29-surpanakha-panchavati': {shots: SHOTS29, cams: CAMS29, plaques: PLAQUES29},
  '30-sita-agni-pariksha': {shots: SHOTS30, cams: CAMS30, plaques: PLAQUES30},
  '31-sita-dharti-mein-samaa': {shots: SHOTS31, cams: CAMS31, plaques: PLAQUES31},
  '32-ekalavya-guru-dakshina': {shots: SHOTS32, cams: CAMS32, plaques: PLAQUES32},
  '33-sabha-dice-game': {shots: SHOTS33, cams: CAMS33, plaques: PLAQUES33_V3, endNameColor: '#FFD400'},
};

export const epicVideo = (id: string): EpicVideoDef => {
  const v = EPIC_VIDEOS[id];
  if (!v) throw new Error(`EpicMini: no shots registered for "${id}". Add them in studio/src/epic/mini/registry.ts (see README.md).`);
  return v;
};
