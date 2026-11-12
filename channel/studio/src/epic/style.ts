// Five graphic styles for the same story (video 29). Data only: the drawing code reads these.
// Every style draws the same shots with the same characters; only palette, outline, shading,
// texture, light and caption change. Original looks, none copied from any other video.
import React from 'react';

export type StyleId = 'diya' | 'miniature' | 'noir' | 'papercut' | 'dusk';

export type Pal = {
  skyTop: string; skyBot: string;       // day sky
  duskTop: string; duskBot: string;     // dusk / night sky
  far: string; mid: string; near: string;
  ground: string; groundDark: string;
  leaf: string; leafDark: string; trunk: string;
  hut: string; hutRoof: string;
  stone: string; stoneDark: string; gold: string;
  ink: string;
  glow: string;                         // colour of the key light
  sea: string; paper: string;
};

export type CaptionStyle = {
  font: string; size: number; weight: number; italic?: boolean;
  color: string; hot: string;
  box?: string; boxText?: string; boxBorder?: string;   // a solid caption box (miniature, noir)
  shadow: string; tilt?: number;
};

export type StylePack = {
  id: StyleId;
  name: string;
  pal: Pal;
  outline: number;        // outline width in rig units, 0 = no outline
  outlineColor: string;
  shade: boolean;         // gradient shading on skin and clothes
  cap: CaptionStyle;
};

const SERIF = 'Palatino, "Palatino Linotype", Georgia, "Times New Roman", serif';
const SANS = 'Avenir Next, Helvetica Neue, Arial, sans-serif';

export const STYLES: Record<StyleId, StylePack> = {
  // 1. Warm dark stage: lamps, light beams, dust, deep shadows. Closest to a cinematic temple scene.
  diya: {
    id: 'diya', name: 'Diya Raat (lamp-lit night)',
    pal: {
      skyTop: '#1a0c10', skyBot: '#5a2314', duskTop: '#0e0a14', duskBot: '#40190f',
      far: '#2a1612', mid: '#1f1411', near: '#120c0a', ground: '#3d2616', groundDark: '#1c120c',
      leaf: '#1f5a46', leafDark: '#103a30', trunk: '#3b2416', hut: '#8a5a34', hutRoof: '#2f6b3d',
      stone: '#7a5442', stoneDark: '#3a251c', gold: '#ffb703', ink: '#0c0608', glow: '#ffb347',
      sea: '#12303f', paper: '#4a2e1c',
    },
    outline: 2.4, outlineColor: '#120808', shade: true,
    cap: {font: SERIF, size: 80, weight: 700, color: '#fff3dc', hot: '#ffd166', shadow: '0 4px 22px #000d, 0 0 40px #0008'},
  },
  // 2. Flat bright painting with a decorated border, in the spirit of Indian miniature paintings.
  miniature: {
    id: 'miniature', name: 'Chitra (miniature painting)',
    pal: {
      skyTop: '#3b5ca8', skyBot: '#f0cf86', duskTop: '#27235c', duskBot: '#e3782f',
      far: '#7d9a5e', mid: '#4a8650', near: '#2f6a42', ground: '#e6bd70', groundDark: '#c7973f',
      leaf: '#2f8454', leafDark: '#206140', trunk: '#6b3f22', hut: '#dba05a', hutRoof: '#b04a22',
      stone: '#ecd6a4', stoneDark: '#bd9650', gold: '#e8a317', ink: '#3a1d10', glow: '#ffd27a',
      sea: '#2b6fae', paper: '#f4e2b4',
    },
    outline: 2.2, outlineColor: '#3a1d10', shade: false,
    cap: {font: SERIF, size: 70, weight: 700, color: '#3a1d10', hot: '#b3261e', box: '#fff1c9f2', boxText: '#3a1d10', boxBorder: '#b8862b', shadow: 'none'},
  },
  // 3. Graphic novel: thick black ink, few colours, halftone dots, hard light.
  noir: {
    id: 'noir', name: 'Kaala Roop (graphic-novel ink)',
    pal: {
      skyTop: '#0e1822', skyBot: '#ec7a2c', duskTop: '#0a0f16', duskBot: '#e2561d',
      far: '#142431', mid: '#0b1119', near: '#05080c', ground: '#1f3140', groundDark: '#0c141b',
      leaf: '#17444a', leafDark: '#0b2227', trunk: '#0a0e12', hut: '#3d4f58', hutRoof: '#0c1a1f',
      stone: '#2f4250', stoneDark: '#121c23', gold: '#ffb000', ink: '#05080c', glow: '#ff8a3d',
      sea: '#0f2a3a', paper: '#e9dfc8',
    },
    outline: 5.5, outlineColor: '#05080c', shade: false,
    cap: {font: '"Arial Black", Impact, ' + SANS, size: 66, weight: 900, color: '#05080c', hot: '#c1121f', box: '#ffd60a', boxText: '#05080c', boxBorder: '#05080c', shadow: 'none', tilt: -1.5},
  },
  // 4. Layered paper cut-outs with soft shadows between the layers.
  papercut: {
    id: 'papercut', name: 'Kagaz Katran (paper cut-out)',
    pal: {
      skyTop: '#6aa6c9', skyBot: '#f8e6b8', duskTop: '#2f2a5a', duskBot: '#f2a65a',
      far: '#9a8fc2', mid: '#5aa388', near: '#2f7a62', ground: '#ebc890', groundDark: '#caa066',
      leaf: '#55a680', leafDark: '#34805f', trunk: '#8a5a3c', hut: '#f2b47e', hutRoof: '#dc6a4a',
      stone: '#f6dcb6', stoneDark: '#cfa97e', gold: '#f6b93b', ink: '#4a2f3a', glow: '#ffd9a0',
      sea: '#5b9ac0', paper: '#fbefd2',
    },
    outline: 0, outlineColor: '#4a2f3a', shade: false,
    cap: {font: SANS, size: 82, weight: 900, color: '#ffffff', hot: '#ffd23f', shadow: '0 6px 0 #4a2f3a99, 0 10px 24px #0006'},
  },
  // 5. Soft painted storybook dusk: no outlines, haze, a big low sun.
  dusk: {
    id: 'dusk', name: 'Sanjh Kahani (painted dusk)',
    pal: {
      skyTop: '#1e2f5a', skyBot: '#f4a26b', duskTop: '#161f45', duskBot: '#e98b5c',
      far: '#5f6e9c', mid: '#3d5b78', near: '#243b52', ground: '#74604d', groundDark: '#3d3232',
      leaf: '#3e6e5c', leafDark: '#264b43', trunk: '#4a3328', hut: '#bd8a5c', hutRoof: '#6d7c4c',
      stone: '#8d7d8d', stoneDark: '#4c4459', gold: '#ffcc66', ink: '#2a2030', glow: '#ffd9a0',
      sea: '#2e4f7a', paper: '#e8d6b8',
    },
    outline: 0, outlineColor: '#2a2030', shade: true,
    cap: {font: SERIF, size: 78, weight: 600, italic: true, color: '#fff6e6', hot: '#ffd98a', shadow: '0 3px 18px #000b'},
  },
};

export const STYLE_IDS: StyleId[] = ['diya', 'miniature', 'noir', 'papercut', 'dusk'];

export const StyleCtx = React.createContext<StylePack>(STYLES.diya);
export const useStyle = () => React.useContext(StyleCtx);

// Camera context: horizontal drift in px; layers move by drift * their depth (parallax).
export const CamCtx = React.createContext<{dx: number}>({dx: 0});

// Hex colour helpers.
const hex = (c: string): [number, number, number] => {
  const h = c.replace('#', '');
  const f = h.length === 3 ? h.split('').map((x) => x + x).join('') : h.slice(0, 6);
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
};
export const mix = (a: string, b: string, t: number) => {
  const [r1, g1, b1] = hex(a);
  const [r2, g2, b2] = hex(b);
  const m = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
  return `#${m(r1, r2)}${m(g1, g2)}${m(b1, b2)}`;
};
export const lighten = (c: string, t: number) => mix(c, '#ffffff', t);
export const darken = (c: string, t: number) => mix(c, '#000000', t);

// Seeded pseudo-random 0..1 (same every render).
export const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
