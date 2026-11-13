import React from 'react';
import {C, STK} from './theme';
import {ShotDef} from './shots';
import {IND, LAK, RAM, VIB, HAN, JAM, RAV, SIT} from './ramcast';
import {Rings, HangIcon, Particles, Glint, Arrow, Altar, LyingBow, ramp} from './props';
import {AltarClose, Chariot, Army, Fallen, ArrowRain, Smoke} from './props2';
import {Flame} from './fx';

// Indrajit film, chapters 6 to 11 (S23 to S46).
const Black: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#000', opacity: a}} />;
const Flash: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: a}} />;
const LAKCLOSE = {x: 960, y: 1040, scale: 1.2};     // the S39 / S63 framing (seed S7: the doubt returns on the same picture)
const CLOSECAM: [{x: number; y: number; zoom: number}, {x: number; y: number; zoom: number}] = [{x: 960, y: 520, zoom: 3.3}, {x: 960, y: 520, zoom: 3.8}];

export const SHOTS_IB: ShotDef[] = [
  // ---- chapter 6: A Son's Promise ----
  {
    id: 'S23', at: '06.01', t0: 0, set: 'sab', nite: 1.1,
    puppets: [
      {id: 'rav', ...RAV, x: 960, y: 700, scale: 0.9, pose: 'rest', mood: 'sad', tear: true, head: 6},
      {id: 'ind', ...IND, x: 480, y: 960, scale: 0.95, pose: 'namaste', walk: {dx: 300, t0: 4, t1: 8}, mood: 'sad', watch: 960, kavach: false},
    ],
    cam: [{x: 960, y: 560, zoom: 1.0}, {x: 960, y: 470, zoom: 1.5}],
    extra: () => <>{[620, 780, 1140].map((x) => <g key={x}><path d={`M${x - 60} 960 L${x - 50} 850 H${x + 50} L${x + 60} 960 Z`} fill="#150e1a" stroke={STK} strokeWidth={4} /></g>)}</>,
  },
  {
    id: 'S24', at: '06.05', t0: 0, set: 'sab', nite: 1.2, shake: 5,
    puppets: [{id: 'ind', ...IND, x: 960, y: 1040, scale: 1.2, pose: 'fists', mood: 'angry', brow: 1.9, kavach: false}],
    cam: [{x: 960, y: 560, zoom: 3.2}, {x: 960, y: 540, zoom: 3.5}],
    extra: ({t}) => <Rings x={960} y={520} t={t} n={4} speed={300} />,
    screen: ({t}) => <Flash a={0.7 * (1 - ramp(0, 0.2, t))} />,
  },
  {
    id: 'S25', at: '06.06', t0: 0, set: 'akh', g: 5, nite: 0.9,
    puppets: [{id: 'ind', ...IND, x: 760, y: 960, scale: 1.0, pose: 'up', mood: 'angry', kavach: false}],
    cam: [{x: 960, y: 620, zoom: 1.0}, {x: 1100, y: 660, zoom: 1.2}],
    extra: ({f, t}) => <><Altar x={1260} y={900} f={f} s={1.7} /><LyingBow x={1000} y={980} r={-6} /><LyingBow x={1500} y={990} r={8} /><Arrow x0={900} y0={980} x1={1700} y1={990} k={1} trail={false} /><Flame x={1260} y={800} s={ramp(5, 7, t) * 2.2} seed={f % 9} /></>,
  },
  {
    id: 'S26', at: '06.08', t0: 0, set: 'void', nite: 1, puppets: [], cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.0}],
    extra: ({f}) => <AltarClose f={f} size={1.05} steady />,
  },
  {
    id: 'S27', at: '06.09', t0: 0, set: 'akh', g: 6, nite: 1, shake: 3,
    puppets: [{id: 'ind', ...IND, x: 960, y: 960, scale: 1.0, pose: 'up', mood: 'angry', vis: [0, 6.3], kavach: false}],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 600, zoom: 1.2}],
    extra: ({f, t}) => <><HangIcon x={560} y={300} icon="moon" a={ramp(0.3, 1, t)} f={f} s={1.2} topY={-300} /><HangIcon x={960} y={240} icon="flame" a={ramp(0.6, 1.3, t)} f={f} s={1.2} topY={-300} /><HangIcon x={1360} y={300} icon="arrow" a={ramp(0.9, 1.6, t)} lit={0.6} f={f} s={1.2} topY={-300} /><Rings x={960} y={520} t={t} t0={1.5} n={4} speed={260} /></>,
  },

  // ---- chapter 7: The Night of the Brahma Weapon ----
  {
    id: 'S28', at: '07.01', t0: 0, set: 'akh', g: 6, nite: 1.1, shake: 2,
    puppets: [],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.08}],
    extra: ({f, t}) => <><Army x0={100} x1={1800} y={1000} n={12} seed={6} f={f} kind="vanar" scale={0.65} fall={ramp(1.5, 5.5, t)} /><ArrowRain k={ramp(0, 1, t)} f={f} n={60} seed={3} /></>,
  },
  {
    id: 'S29', at: '07.05', t0: 0, set: 'akh', g: 6, nite: 1.1,
    puppets: [
      {id: 'jam', ...JAM, x: 500, y: 960, scale: 0.9, pose: 'stiff', mood: 'fear'},
      {id: 'ram', ...RAM, x: 960, y: 950, scale: 0.85, pose: 'stiff', rot: [8, 9.5, -84], glow: false},
      {id: 'lak', ...LAK, x: 1260, y: 950, scale: 0.9, pose: 'stiff', rot: [9, 10.5, 84], glow: false},
    ],
    cam: [{x: 960, y: 620, zoom: 1.0}, {x: 960, y: 640, zoom: 1.1}],
    extra: ({f, t}) => <><ArrowRain k={1} f={f} n={50} seed={8} x0={300} x1={1500} /><g opacity={ramp(10, 12, t)}><Chariot x={1750 + ramp(10, 14, t) * 200} y={700} s={0.35} f={f} yoked /></g></>,
  },
  {
    id: 'S30', at: '07.08', t0: 0, set: 'akh', g: 6, nite: 1.4,
    puppets: [], cam: [{x: 960, y: 700, zoom: 1.2}, {x: 960, y: 660, zoom: 1.05}],
    extra: ({t, f}) => <><Fallen x0={60} x1={1860} y={920} n={22} seed={2} k={ramp(0, 3, t)} /><Fallen x0={100} x1={1820} y={1010} n={20} seed={7} k={ramp(0.5, 3.4, t)} />{f < 0 && null}</>,
  },
  {
    id: 'S31', at: '07.10', t0: 0, set: 'akh', g: 6, nite: 1.1,
    puppets: [
      {id: 'han', ...HAN, x: -100, y: 940, scale: 0.95, sil: true, glow: false, pose: 'rest', walk: {dx: 1500, t0: 0, t1: 6}, vis: [0, 6.5]},
      {id: 'vib', ...VIB, x: -320, y: 940, scale: 0.9, sil: true, glow: false, pose: 'rest', walk: {dx: 1500, t0: 0, t1: 6}, vis: [0, 6.5]},
      {id: 'jam1', ...JAM, x: 960, y: 1020, scale: 1.2, pose: 'rest', mood: 'sad', vis: [6.5, 9.5]},
      {id: 'jam2', ...JAM, x: 960, y: 1020, scale: 1.2, pose: 'rest', mood: 'wonder', vis: [9.5, 99]},
    ],
    cam: [{x: 700, y: 640, zoom: 1.0}, {x: 960, y: 560, zoom: 1.4}],
    extra: ({f, t}) => <><Flame x={-100 + ramp(0, 6, t) * 1500 + 60} y={780} s={1.4} seed={f % 5} /><Flame x={-320 + ramp(0, 6, t) * 1500 + 60} y={780} s={1.4} seed={f % 3} /></>,
  },
  {
    id: 'S32', at: '07.13', t0: 0, set: 'void', nite: 0.6,
    puppets: [
      {id: 'han', ...HAN, x: 520, y: 960, scale: 1.0, sil: true, glow: false, pose: 'cheer', head: -6},
      {id: 'ram0', ...RAM, x: 1260, y: 990, scale: 0.8, pose: 'stiff', rot: [0, 0.1, -86], glow: false, vis: [0, 5]},
      {id: 'ram1', ...RAM, x: 1260, y: 960, scale: 0.85, pose: 'rest', lean: -20, mood: 'sad', vis: [5, 99]},
      {id: 'lak0', ...LAK, x: 1500, y: 990, scale: 0.85, pose: 'stiff', rot: [0, 0.1, 86], glow: false, vis: [0, 6]},
      {id: 'lak1', ...LAK, x: 1520, y: 960, scale: 0.9, pose: 'rest', lean: -20, mood: 'sad', vis: [6, 99]},
    ],
    cam: [{x: 960, y: 700, zoom: 1.0}, {x: 960, y: 480, zoom: 1.0}],
    extra: ({f, t}) => <><HangIcon x={820} y={240} icon="mountain" a={ramp(1, 2.5, t)} lit={ramp(2.5, 4, t)} f={f} s={2.3} topY={-300} /><Particles kind="sparks" x={820} y={420} w={500} t={t} n={40} seed={4} drop={200} /></>,
  },

  // ---- chapter 8: The Killing That Never Happened ----
  {
    id: 'S33', at: '08.01', t0: 0, set: 'akh', g: 5, nite: 0.7,
    puppets: [
      {id: 'han', ...HAN, x: 520, y: 960, scale: 1.0, pose: 'rest', mood: 'wonder', poseTo: 'rest', tear: true},
      {id: 'sit', ...SIT, x: 1300, y: 900, scale: 0.78, pose: 'plead', mood: 'sad', tear: true},
    ],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 1050, y: 600, zoom: 1.3}],
    extra: ({f, t}) => <><Chariot x={1560} y={1000} s={0.75} f={f} yoked={false} /><Army x0={60} x1={400} y={1040} n={4} seed={5} f={f} kind="vanar" scale={0.55} /><ellipse cx={1300} cy={720} rx={70} ry={150} fill="none" stroke="#2b9a96" strokeWidth={3} opacity={0.3 + 0.2 * Math.sin(f / 5)} />{t < 0 && null}</>,
  },
  {
    id: 'S34', at: '08.05', t0: 0, set: 'akh', g: 5, nite: 0.8,
    puppets: [{id: 'sit', ...SIT, x: 960, y: 940, scale: 0.95, pose: 'plead', rot: [5.5, 7.2, 84], mood: 'fear'}],
    cam: [{x: 960, y: 620, zoom: 1.1}, {x: 960, y: 700, zoom: 1.25}],
    extra: ({t}) => <Rings x={960} y={560} t={t} t0={0.4} n={4} speed={300} />,
    screen: ({t}) => <><Black a={ramp(3.4, 3.5, t) * (1 - ramp(3.8, 3.9, t))} /><Flash a={0.5 * (ramp(3.4, 3.45, t) * (1 - ramp(3.5, 3.6, t)))} /></>,
  },
  {
    id: 'S35', at: '08.09', t0: 0, set: 'akh', g: 5.5, nite: 0.9,
    puppets: [
      {id: 'han', ...HAN, x: 760, y: 1040, scale: 1.25, pose: 'rest', mood: 'angry', brow: 1.9, head: -4},
      {id: 'ind', ...IND, x: 1560, y: 760, scale: 0.55, sil: true, glow: false, pose: 'rest', talk: [2, 5]},
    ],
    cam: [{x: 760, y: 560, zoom: 2.0}, {x: 900, y: 600, zoom: 1.5}],
    extra: ({f, t}) => <Army x0={1000 + ramp(3, 7, t) * 900} x1={1500 + ramp(3, 7, t) * 900} y={1030} n={5} seed={11} f={f} kind="vanar" scale={0.5} />,
  },
  {
    id: 'S36', at: '08.11', t0: 0, set: 'akh', g: 6, nite: 1.1,
    puppets: [
      {id: 'han', ...HAN, x: 960, y: 940, scale: 0.8, pose: 'rest', mood: 'sad', head: 8},
      {id: 'sit', ...SIT, x: 1400, y: 980, scale: 0.8, pose: 'stiff', rot: [0, 0.1, 86], vis: [0, 3.5], glow: false},
    ],
    cam: [{x: 1100, y: 620, zoom: 1.5}, {x: 960, y: 560, zoom: 0.98}],
    extra: ({f, t}) => <><Particles kind="sparks" x={1400} y={900} w={200} t={t} n={20} seed={13} drop={300} />{t > 4 && t < 6.5 && <g opacity={0.9}><path d="M960 180 l-30 40 h60 z" fill="#8a1c14" /><ellipse cx={960} cy={230} rx={30} ry={24} fill="#8a1c14" opacity={0.6} /></g>}</>,
  },

  // ---- chapter 9: Rama Falls ----
  {
    id: 'S37', at: '09.01', t0: 0, set: 'sab', g: 6, nite: 1.2,
    puppets: [
      {id: 'ram', ...RAM, x: 1040, y: 940, scale: 0.9, pose: 'stiff', rot: [8.5, 10.2, -84], mood: 'sad'},
      {id: 'han', ...HAN, x: 560, y: 950, scale: 0.9, pose: 'plead', mood: 'sad', tear: true, talk: [1, 6], watch: 'ram'},
    ],
    cam: [{x: 960, y: 600, zoom: 1.0}, {x: 1000, y: 660, zoom: 1.2}],
    extra: ({t}) => <Particles kind="rain" x={1040} y={380} w={60} t={t * 0.7} n={6} seed={21} drop={380} />,
    screen: ({t, T}) => <Black a={0.5 * ramp(T - 1.2, T - 0.1, t)} />,
  },
  {
    id: 'S38', at: '09.04', t0: 0, set: 'sab', g: 6, nite: 1.2,
    puppets: [
      {id: 'ram', ...RAM, x: 960, y: 990, scale: 0.8, pose: 'stiff', rot: [0, 0.1, -86], glow: false},
      {id: 'lak1', ...LAK, x: 1200, y: 950, scale: 0.95, pose: 'hug', mood: 'fear', tear: true, vis: [0, 2.6]},
      {id: 'lak2', ...LAK, x: 1200, y: 950, scale: 0.95, pose: 'hug', mood: 'angry', brow: 1.8, vis: [2.6, 99]},
    ],
    cam: [{x: 960, y: 640, zoom: 1.1}, {x: 1060, y: 660, zoom: 1.3}],
  },
  {
    id: 'S39', at: '09.06', t0: 0, set: 'sab', g: 6, nite: 1.2,
    puppets: [{id: 'lak', ...LAK, ...LAKCLOSE, pose: 'fists', mood: 'angry', brow: 1.9}],
    cam: CLOSECAM,
  },
  {
    id: 'S40', at: '09.07', t0: 0, set: 'sab', g: 6, nite: 1.1,
    puppets: [
      {id: 'lak', ...LAK, x: 1100, y: 960, scale: 1.0, pose: 'up', mood: 'angry', beats: [2]},
      {id: 'vib', ...VIB, x: -100, y: 950, scale: 0.9, pose: 'rest', walk: {dx: 600, t0: 3, t1: 6}, mood: 'sad', watch: 'lak'},
    ],
    cam: [{x: 1000, y: 620, zoom: 1.1}, {x: 800, y: 620, zoom: 1.15}],
    extra: ({f}) => <Flame x={1180} y={700} s={1.2} seed={f % 5} />,
  },

  // ---- chapter 10: Vibhishana's Secret ----
  {
    id: 'S41', at: '10.01', t0: 0, set: 'sab', g: 6, nite: 1.3,
    puppets: [
      {id: 'vib', ...VIB, x: 640, y: 950, scale: 0.95, pose: 'point', mood: 'sad', lean: 6, talk: [0.5, 12]},
      {id: 'lak', ...LAK, x: 1240, y: 960, scale: 1.0, pose: 'rest', mood: 'neutral', watch: 'vib'},
    ],
    cam: [{x: 960, y: 620, zoom: 1.2}, {x: 960, y: 600, zoom: 1.3}],
    extra: ({f}) => <><HangIcon x={960} y={300} icon="chariot" a={1} f={f} s={1.2} topY={-300} /><HangIcon x={1560} y={330} icon="flame" a={1} lit={0.5} f={f} s={1.0} topY={-300} /></>,
  },
  {
    id: 'S42', at: '10.04', t0: 0, set: 'void', nite: 1.2,
    puppets: [{id: 'ind', ...IND, x: 960, y: 980, scale: 0.3, sil: true, glow: false, pose: 'rest', kavach: false}],
    cam: [{x: 960, y: 560, zoom: 1.0}, {x: 960, y: 640, zoom: 1.3}],
    extra: ({f}) => <HangIcon x={960} y={480} icon="banyan" a={1} lit={0.2} f={f} s={3.4} topY={-300} />,
  },
  {
    id: 'S43', at: '10.06', t0: 0, set: 'void', nite: 1, puppets: [], cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.0}],
    extra: ({f, t}) => <><AltarClose f={f} size={0.32} /><rect x={760} y={930} width={400 * (1 - ramp(0, 3, t))} height={8} fill={C.flame} opacity={0.8} /></>,
  },
  {
    id: 'S44', at: '10.07', t0: 0, set: 'sab', g: 6, nite: 1.2,
    puppets: [
      {id: 'lak', ...LAK, x: 700, y: 960, scale: 1.0, pose: 'rest', lean: 22, head: 10, mood: 'neutral'},
      {id: 'vib', ...VIB, x: 1250, y: 950, scale: 0.95, pose: 'point', mood: 'neutral', watch: 'lak'},
    ],
    cam: [{x: 960, y: 620, zoom: 1.1}, {x: 960, y: 600, zoom: 1.25}],
    extra: ({f}) => <HangIcon x={960} y={320} icon="flame" a={1} lit={0.4} f={f} s={0.9} topY={-300} />,
  },
  {
    id: 'S45', at: '10.09', t0: 0, set: 'sab', g: 6, nite: 1.0,
    puppets: [{id: 'q', kind: 'queen', cloth: '#6a3a8a', x: 1500, y: 990, scale: 0.6, sil: true, glow: false, pose: 'rest', rot: [0, 0.1, 86]}],
    cam: [{x: 960, y: 520, zoom: 1.0}, {x: 1100, y: 680, zoom: 1.2}],
    extra: ({f, t}) => <><HangIcon x={640} y={360} icon="moon" a={ramp(0.5, 2, t)} lit={0.4} f={f} s={1.4} topY={-300} /><HangIcon x={960} y={340} icon="lotus" a={ramp(1.5, 3, t)} lit={0.3} f={f} s={1.4} topY={-300} /><circle cx={1500} cy={900} r={160} fill="url(#lampGlow)" opacity={0.4} /></>,
  },

  // ---- chapter 11: Lakshman's Promise ----
  {
    id: 'S46', at: '11.01', t0: 0, set: 'akh', g: 5.2, nite: 0.7,
    puppets: [
      {id: 'ram', ...RAM, x: 280, y: 900, scale: 0.65, pose: 'namaste', mood: 'sad'},
      {id: 'lak', ...LAK, x: 640, y: 940, scale: 0.9, pose: 'namaste', mood: 'neutral', watch: 280},
      {id: 'han', ...HAN, x: 960, y: 950, scale: 0.95, pose: 'rest', mood: 'neutral'},
      {id: 'vib', ...VIB, x: 1260, y: 940, scale: 0.9, pose: 'rest', mood: 'neutral'},
    ],
    cam: [{x: 500, y: 640, zoom: 1.1}, {x: 1300, y: 640, zoom: 1.1}],
    extra: ({f}) => <Army x0={0} x1={1980} y={1045} n={14} seed={14} f={f} kind="vanar" scale={0.58} />,
  },
];
