import React from 'react';
import {C, STK} from './theme';
import {ShotDef} from './shots';
import {IND, LAK, RAM, VIB, HAN, RAV} from './ramcast';
import {Rings, HangIcon, Particles, Glint, Arrow, LyingBow, Burst, ramp} from './props';
import {AltarClose, Chariot, Army, Fallen, ArrowRain, Helmet, Swans} from './props2';
import {Flame} from './fx';

// Indrajit film, chapters 11 (second half) to 14 (S47 to S70).
const Black: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#000', opacity: a}} />;
const Flash: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: a}} />;
const CLOSECAM: [{x: number; y: number; zoom: number}, {x: number; y: number; zoom: number}] = [{x: 960, y: 520, zoom: 3.3}, {x: 960, y: 520, zoom: 3.8}];

export const SHOTS_IC: ShotDef[] = [
  {
    id: 'S47', at: '11.04', t0: 0, set: 'akh', g: 6, nite: 1.1, shake: 4,
    puppets: [{id: 'lak', ...LAK, x: 960, y: 1030, scale: 1.2, pose: 'fists', mood: 'angry', brow: 1.8}],
    cam: [{x: 960, y: 520, zoom: 2.6}, {x: 960, y: 520, zoom: 3.0}],
    extra: ({f, t}) => <><HangIcon x={520} y={330} icon="lotus" a={1} f={f} s={1.5} topY={-300} /><Swans t={t} x0={200} x1={1800} y={300} f={f} /><Rings x={960} y={560} t={t} n={4} speed={400} /></>,
    screen: ({t}) => <Flash a={0.7 * (1 - ramp(0, 0.2, t))} />,
  },
  {
    id: 'S48', at: '11.05', t0: 0, set: 'akh', g: 6, nite: 1.2,
    puppets: [
      {id: 'han', ...HAN, x: 660, y: 960, scale: 1.0, pose: 'rest', mood: 'angry'},
      {id: 'lak', ...LAK, x: 720, y: 880, scale: 0.8, pose: 'rest', lean: 20, glow: false},
      {id: 'vib', ...VIB, x: 1060, y: 950, scale: 0.85, pose: 'point', walk: {dx: 80, t0: 0, t1: 5}},
    ],
    cam: [{x: 700, y: 640, zoom: 1.0}, {x: 1000, y: 640, zoom: 1.0}],
    extra: ({f, t}) => t > 3 ? <Army x0={1180} x1={1980} y={1010} n={9} seed={16} f={f} kind="rak" scale={0.85 * ramp(3, 3.3, t)} /> : null,
  },
  {
    id: 'S49', at: '11.07', t0: 0, set: 'akh', g: 6, nite: 1.2, shake: 3,
    puppets: [{id: 'vib', ...VIB, x: 1500, y: 950, scale: 0.9, pose: 'point', mood: 'angry', talk: [4, 8]}],
    cam: [{x: 960, y: 700, zoom: 1.0}, {x: 960, y: 560, zoom: 1.1}],
    extra: ({f, t}) => <><Army x0={60} x1={1100} y={1010} n={10} seed={21} f={f} kind="vanar" scale={0.7} shake={2} /><Army x0={1100} x1={1900} y={1000} n={7} seed={25} f={f} kind="rak" scale={0.6} /><Particles kind="sparks" x={700} y={600} w={900} t={t} n={50} seed={3} drop={300} /></>,
  },

  // ---- chapter 12: The Unfinished Fire ----
  {
    id: 'S50', at: '12.01', t0: 0, set: 'grv', altar: 1, nite: 1,
    puppets: [{id: 'ind', ...IND, x: 700, y: 960, scale: 0.95, pose: 'namaste', lean: 25, mood: 'neutral', kavach: false}],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 700, zoom: 1.25}],
    extra: ({f}) => <Fallen x0={1250} x1={1900} y={1010} n={6} seed={31} k={1} />,
  },
  {
    id: 'S51', at: '12.05', t0: 0, set: 'grv', altar: 0.4, nite: 1,
    puppets: [{id: 'ind', ...IND, x: 760, y: 960, scale: 1.0, pose: 'fists', mood: 'angry', kavach: true}],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.04}],
    extra: ({f}) => <g transform="rotate(26 960 780)"><Flame x={960} y={770} s={1.5} seed={f % 9} /></g>,
    screen: ({t}) => <Flash a={0.5 * (1 - ramp(0, 0.15, t))} />,
  },
  {
    id: 'S52', at: '12.06', t0: 0, set: 'void', nite: 1, puppets: [], cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.0}],
    extra: ({f}) => <AltarClose f={f} size={0.9} lean={26} />,
  },
  {
    id: 'S53', at: '12.07', t0: 0, set: 'grv', altar: 0.2, nite: 1,
    puppets: [{id: 'ind', ...IND, x: 760, y: 960, scale: 1.0, pose: 'rest', mood: 'angry', beats: [4]}],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 900, y: 620, zoom: 1.2}],
    extra: ({f}) => <Chariot x={1450} y={940} s={0.75} f={f} fire={0} />,
  },
  {
    id: 'S54', at: '12.09', t0: 0, set: 'grv', altar: 0.2, nite: 1.1,
    puppets: [
      {id: 'ind', ...IND, x: 620, y: 960, scale: 1.0, pose: 'fists', mood: 'angry', brow: 1.8, watch: 'vib'},
      {id: 'vib', ...VIB, x: 1260, y: 950, scale: 0.95, pose: 'point', mood: 'sad', tear: true, talk: [6, 15], watch: 'ind'},
    ],
    cam: [{x: 700, y: 640, zoom: 1.2}, {x: 1200, y: 640, zoom: 1.2}],
    extra: ({f}) => <Army x0={300} x1={1700} y={820} n={12} seed={41} f={f} kind="rak" scale={0.32} />,
  },
  {
    id: 'S55', at: '12.13', t0: 0, set: 'grv', altar: 0.1, nite: 1.4,
    puppets: [{id: 'ind', ...IND, x: 960, y: 960, scale: 0.95, pose: 'rest', mood: 'neutral', glow: false}],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 660, zoom: 1.06}],
    extra: ({f, t}) => <><ellipse cx={960} cy={900} rx={200 + ramp(0, 5, t) * 800} ry={60 + ramp(0, 5, t) * 160} fill="#020404" opacity={0.5 * ramp(0, 3, t)} /><HangIcon x={960} y={260} icon="banyan" a={ramp(1, 3, t)} lit={0.2} f={f} s={1.6} topY={-300} /></>,
  },

  // ---- chapter 13: The Last Arrow ----
  {
    id: 'S56', at: '13.01', t0: 0, set: 'grv', altar: 0.3, nite: 1, shake: 6,
    puppets: [{id: 'ind', ...IND, x: 960, y: 900, scale: 1.0, pose: 'open', mood: 'angry', brow: 1.9}],
    cam: [{x: 960, y: 640, zoom: 1.15}, {x: 960, y: 640, zoom: 1.2}],
    extra: ({f, t}) => <><Chariot x={960} y={1010} s={0.85} f={f} yoked={false} /><Rings x={960} y={560} t={t} n={5} speed={480} /></>,
    screen: ({t}) => <Flash a={0.8 * (1 - ramp(0, 0.2, t))} />,
  },
  {
    id: 'S57', at: '13.02', t0: 0, set: 'grv', altar: 0.2, nite: 1,
    puppets: [
      {id: 'ind', ...IND, x: 700, y: 960, scale: 1.0, pose: 'rest', mood: 'smirk', watch: 'lak'},
      {id: 'han', ...HAN, x: 1500, y: 950, scale: 0.95, pose: 'rest', glow: false},
      {id: 'lak', ...LAK, x: 1450, y: 840, scale: 0.75, pose: 'rest', mood: 'neutral', glow: false, watch: 'ind'},
    ],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 1000, y: 640, zoom: 1.14}],
    extra: ({t}) => t < 1.2 ? <Fallen x0={100} x1={1800} y={1010} n={16} seed={6} k={1} /> : null,
  },
  {
    id: 'S58', at: '13.04', t0: 0, set: 'grv', altar: 0.2, nite: 1,
    puppets: [
      {id: 'lak', ...LAK, x: 620, y: 960, scale: 1.0, pose: 'rest', mood: 'neutral', brow: 1.2, watch: 'ind', talk: [0.5, 4]},
      {id: 'ind', ...IND, x: 1300, y: 960, scale: 1.0, pose: 'fists', mood: 'angry', watch: 'lak'},
    ],
    cam: [{x: 800, y: 640, zoom: 1.15}, {x: 1150, y: 640, zoom: 1.15}],
    extra: ({f, t}) => <><HangIcon x={1300} y={270} icon="elephant" a={ramp(5, 6, t)} f={f} s={1.0} topY={-300} /><HangIcon x={1520} y={290} icon="god" a={ramp(5.5, 6.5, t) * (1 - ramp(8, 9, t))} f={f} s={1.0} topY={-300} /></>,
  },
  {
    id: 'S59', at: '13.07', t0: 0, set: 'grv', altar: 0.2, nite: 1, shake: 4,
    puppets: [
      {id: 'lak', ...LAK, x: 900, y: 960, scale: 1.0, pose: 'guard', mood: 'angry'},
      {id: 'vib', ...VIB, x: 1300, y: 950, scale: 0.9, pose: 'rest', mood: 'fear'},
      {id: 'han', ...HAN, x: 1560, y: 950, scale: 0.95, pose: 'rest', mood: 'fear'},
    ],
    cam: [{x: 960, y: 620, zoom: 1.1}, {x: 960, y: 640, zoom: 1.2}],
    extra: ({f, t}) => <><ArrowRain k={ramp(0, 3, t)} f={f} n={40} seed={5} x0={400} x1={1500} /><Glint x={900} y={660} k={ramp(6, 7, t)} s={1.3} /></>,
  },
  {
    id: 'S60', at: '13.10', t0: 0, set: 'grv', altar: 0.5, nite: 1.5,
    puppets: [{id: 'lak', ...LAK, x: 960, y: 1070, scale: 1.4, pose: 'rest', mood: 'neutral', brow: 1.5, look: 0.6}],
    cam: [{x: 960, y: 480, zoom: 2.0}, {x: 940, y: 390, zoom: 4.6}],
  },
  {
    id: 'S61', at: '13.11', t0: 0, set: 'grv', altar: 0.4, nite: 1.1, shake: 4,
    puppets: [],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.1}],
    extra: ({f, t}) => <><Chariot x={900} y={980} s={0.9} f={f} yoked fire={0} /><Army x0={1100} x1={1900} y={1010} n={6} seed={51} f={f} kind="vanar" scale={0.75} shake={3} /><Burst x={800} y={800} k={ramp(3.5, 4.5, t)} r={220} /></>,
  },
  {
    id: 'S62', at: '13.13', t0: 0, set: 'void', nite: 1.5,
    puppets: [], cam: [{x: 960, y: 560, zoom: 1.0}, {x: 960, y: 560, zoom: 1.0}],
    extra: ({f, t}) => <><Glint x={980} y={560} k={(t * 0.5) % 1} s={0.9} /><line x1={700} y1={580} x2={1000} y2={560} stroke="#fff" strokeWidth={2} opacity={0.35} /></>,
    screen: ({t, T}) => <Black a={0.6 + 0.4 * ramp(T - 0.6, T, t)} />,
  },
  {
    id: 'S63', at: '13.14', t0: 0, set: 'grv', altar: 0.3, nite: 1.2,
    puppets: [
      {id: 'l1', ...LAK, x: 960, y: 1040, scale: 1.2, pose: 'fists', mood: 'sad', brow: 1.4, vis: [0, 4.5]},
      {id: 'l2', ...LAK, x: 960, y: 1040, scale: 1.2, pose: 'fists', mood: 'neutral', brow: 1.6, look: 0.2, vis: [4.5, 99]},
    ],
    cam: CLOSECAM,
    extra: () => <circle cx={960} cy={420} r={180} fill="url(#lampGlow)" opacity={0.35} />,
  },
  {
    id: 'S64', at: '13.16', t0: 0, set: 'grv', altar: 0.3, nite: 1.3,
    puppets: [{id: 'lak', ...LAK, x: 960, y: 1000, scale: 1.0, pose: 'draw', mood: 'neutral', bowPos: 'hand'}],
    cam: [{x: 900, y: 640, zoom: 2.2}, {x: 900, y: 650, zoom: 2.5}],
    extra: () => <circle cx={1500} cy={500} r={220} fill="url(#lampGlow)" opacity={0.3} />,
  },
  {
    id: 'S65', at: '13.19', t0: 0, set: 'grv', altar: 0.3, nite: 1.2,
    puppets: [{id: 'lak', ...LAK, x: 560, y: 960, scale: 1.0, pose: 'draw', mood: 'angry', bowPos: 'hand', vis: [0, 3.6]}],
    cam: [{x: 900, y: 620, zoom: 1.1}, {x: 900, y: 620, zoom: 1.1}],
    extra: ({f, t}) => <>{t < 3.6 ? <><Arrow x0={620} y0={640} x1={1700} y1={560} k={ramp(1.5, 3.2, t)} /><Swans t={t - 1.4} x0={600} x1={1700} y={600} f={f} /></> : <><Helmet x={910} y={900} glint={0.8 + 0.2 * Math.sin(f / 9)} /><ellipse cx={960} cy={820} rx={400} ry={40} fill="#000" opacity={0.0} /></>}</>,
    screen: ({t}) => <Black a={ramp(3.2, 3.6, t) * (1 - ramp(5.2, 5.6, t))} />,
  },

  // ---- chapter 14: A Son, a Brother, a Father ----
  {
    id: 'S66', at: '14.01', t0: 0, set: 'grv', altar: 0, nite: 0.9,
    puppets: [
      {id: 'han', ...HAN, x: 760, y: 960, scale: 1.0, pose: 'rest', mood: 'neutral', walk: {dx: 160, t0: 3, t1: 9}},
      {id: 'lak', ...LAK, x: 800, y: 880, scale: 0.8, pose: 'rest', lean: -18, mood: 'sad', glow: false, walk: {dx: 160, t0: 3, t1: 9}},
      {id: 'ram', ...RAM, x: 1450, y: 940, scale: 0.9, pose: 'hug', mood: 'smile', tear: true, watch: 'han'},
    ],
    cam: [{x: 900, y: 640, zoom: 1.0}, {x: 1100, y: 640, zoom: 1.15}],
  },
  {
    id: 'S67', at: '14.05', t0: 0, set: 'sab', g: 6, nite: 1.2,
    puppets: [{id: 'rav', ...RAV, x: 960, y: 940, scale: 0.95, pose: 'stiff', rot: [3, 5, -84], mood: 'sad', glow: false}],
    cam: [{x: 960, y: 620, zoom: 1.0}, {x: 960, y: 700, zoom: 1.15}],
    extra: () => <><LyingBow x={620} y={1010} r={-8} /><LyingBow x={660} y={1016} r={10} /><g transform="translate(1250 1010) scale(0.5)"><LyingBow x={0} y={0} r={-4} /></g></>,
  },
  {
    id: 'S68', at: '14.08', t0: 0, set: 'sab', g: 6, nite: 1.3,
    puppets: [{id: 'rav', ...RAV, x: 760, y: 960, scale: 0.95, pose: 'plead', lean: 30, head: 18, mood: 'sad', tear: true}],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 900, y: 700, zoom: 1.35}],
    extra: () => <path d="M1000 1010 C1040 940 1200 930 1320 1000 L1330 1030 H980 Z" fill="#2a2236" stroke={STK} strokeWidth={5} />,
  },
  {
    id: 'S69a', at: '14.11', t0: 0, set: 'grv', altar: 0, nite: 1,
    puppets: [], cam: [{x: 920, y: 760, zoom: 1.0}, {x: 1030, y: 880, zoom: 1.5}],
    extra: ({f}) => <><LyingBow x={780} y={940} r={-8} /><LyingBow x={1000} y={956} r={14} /><Helmet x={1130} y={920} glint={0.7 + 0.3 * Math.sin(f / 10)} /></>,
  },
  {
    id: 'S69b', at: '14.12', t0: 0, set: 'void', nite: 1, puppets: [], cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.0}],
    extra: ({f}) => <AltarClose f={f} size={0.8} lean={20} />,
  },
  {
    id: 'S70', at: '14.13', t0: 0, set: 'void', nite: 1, puppets: [], cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.0}],
    extra: ({f, t}) => <AltarClose f={f} size={Math.max(0, 0.8 - ramp(0.5, 4.2, t) * 0.8)} lean={20 - ramp(0.5, 4, t) * 20} petal={t > 4.4} />,
  },
];
