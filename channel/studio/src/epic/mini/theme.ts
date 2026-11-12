// Epic Miniature: the standard look for every epic-story video (PRINCIPLES rule 19).
// Palettes, lanes and constants come from scripts/visuals/29-surpanakha-panchavati/epic-v3/concepts.md (W2, W3).
import React from 'react';

export type Time = 'day' | 'dusk' | 'night' | 'map';

export type Pal = {
  skyTop: string; skyMid: string; skyHor: string;
  sun: string; sunRing: string; cloud: string; cloudShade: string;
  sil1: string; sil2: string; sil3: string;           // far to near hazy silhouettes
  groundTop: string; groundBot: string; path: string;
  tree1: string; tree2: string; tree3: string; leafShade: string; leafLight: string; trunk: string; trunkShade: string;
  haze: string; people: string; peopleRim: string;
  stone: string; stoneShade: string; stoneDark: string;
};

export const PAL: Record<Time, Pal> = {
  // Haze Gold: Ram's world, morning and noon
  day: {
    skyTop: '#F3D08F', skyMid: '#F8DDA6', skyHor: '#FCEBC6', sun: '#FFF3CE', sunRing: '#FFE3A0', cloud: '#FFF5DD', cloudShade: '#EBC27C',
    sil1: '#EBC58E', sil2: '#E2B070', sil3: '#D79B58', groundTop: '#E9C27A', groundBot: '#D49B4F', path: '#F3D9A0',
    tree1: '#A5AB70', tree2: '#7F9558', tree3: '#4E7A4A', leafShade: '#35603C', leafLight: '#8DB064', trunk: '#7A4A2A', trunkShade: '#5A3320',
    haze: '#FFF1C9', people: '#4A2B3C', peopleRim: '#7A4A52', stone: '#F2E1B6', stoneShade: '#D2AD6E', stoneDark: '#A97F3C',
  },
  // Copper Rose: dusk, Janasthan, the hut at dusk
  dusk: {
    skyTop: '#7C557A', skyMid: '#D2706A', skyHor: '#F6B26B', sun: '#FFD789', sunRing: '#FFB864', cloud: '#F8B88A', cloudShade: '#B7586A',
    sil1: '#C47E70', sil2: '#A5605F', sil3: '#7A4357', groundTop: '#D9965A', groundBot: '#A96640', path: '#E8B374',
    tree1: '#B08A6A', tree2: '#8A7050', tree3: '#5E5A44', leafShade: '#4A4A3A', leafLight: '#A89A64', trunk: '#6A3F2A', trunkShade: '#4A2A20',
    haze: '#FFD9A8', people: '#4A2B3C', peopleRim: '#7A4A52', stone: '#E8C99A', stoneShade: '#C49866', stoneDark: '#8E5C3A',
  },
  // Indigo Lamp: Lanka, night, courts
  night: {
    skyTop: '#1E2250', skyMid: '#4B3C7C', skyHor: '#8E5C8A', sun: '#FFF1CC', sunRing: '#FFE8AE', cloud: '#6A5A9A', cloudShade: '#3A3270',
    sil1: '#5A4A7A', sil2: '#4A3A68', sil3: '#3A2C58', groundTop: '#6A3B55', groundBot: '#4A2B4E', path: '#8A506B',
    tree1: '#4A5A6A', tree2: '#3A4A5A', tree3: '#2A3A4A', leafShade: '#24303E', leafLight: '#5A6A7A', trunk: '#3A2A3A', trunkShade: '#2A1A2A',
    haze: '#8E5C8A', people: '#2B1A30', peopleRim: '#5A3A5A', stone: '#7D4660', stoneShade: '#4A2B4E', stoneDark: '#2B2E63',
  },
  // Parchment Wash: maps
  map: {
    skyTop: '#F3D08F', skyMid: '#F8DDA6', skyHor: '#FCEBC6', sun: '#FFF3CE', sunRing: '#FFE3A0', cloud: '#FFF5DD', cloudShade: '#EBC27C',
    sil1: '#EBC58E', sil2: '#E2B070', sil3: '#D9AE67', groundTop: '#E9CB85', groundBot: '#D9AE67', path: '#F4E2B4',
    tree1: '#A5AB70', tree2: '#7F9558', tree3: '#4E7A4A', leafShade: '#35603C', leafLight: '#8DB064', trunk: '#7A4A2A', trunkShade: '#5A3320',
    haze: '#FFF1C9', people: '#4A2B3C', peopleRim: '#7A4A52', stone: '#F4E2B4', stoneShade: '#E8CC8E', stoneDark: '#A97F3C',
  },
};

export const C = {
  ink: '#3A1D10', gold: '#E2A63A', goldL: '#F7D77E', goldS: '#B7802A',
  madder: '#8C2D19', madderD: '#6E1F12', cream: '#FFF3D2', creamD: '#F4E2B4', hot: '#A8261B',
  saffron: '#E8742B', terracotta: '#C4552A', plum: '#6A3F7A', teal: '#1F6F78', garnet: '#B5394A', dip: '#2A0F08',
};

// Lanes (W2): where a figure's feet stand and how tall it is drawn.
export const LANE = {
  front: {y: 1590, h: 860},
  mid: {y: 1470, h: 700},
  back: {y: 1350, h: 560},
  far: {y: 1260, h: 440},
};

export const TimeCtx = React.createContext<Time>('day');
export const useTime = () => React.useContext(TimeCtx);
export const usePal = () => PAL[React.useContext(TimeCtx)];

export const SERIF = 'Palatino, "Palatino Linotype", Georgia, serif';
