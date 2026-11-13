import React from 'react';
import {C} from './theme';
import {ShotDef} from './shots';
import {IND, INDY, LAK, RAM, VIB, HAN, ANG, RAV, MAN, BRA, INDRA} from './ramcast';
import {Rings, HangIcon, Particles, Glint, Lightning, Rope, LyingBow, Burst, ramp} from './props';
import {AltarClose, Chariot, Garuda, SnakeNet, Army, Helmet, Plate} from './props2';
import {Flame} from './fx';

// Indrajit film, chapters 1 to 5 (S01 to S22). t0 comes from the line id `at` (voice timeline); times inside a shot are local seconds.
const Black: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#000', opacity: a}} />;
const Flash: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: a}} />;
const REF = (id: string, at: string, size: number, lean = 0, extra: Partial<ShotDef> = {}): ShotDef => ({
  id, at, t0: 0, set: 'void', nite: 1,
  puppets: [], cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 640, zoom: 1.0}],
  extra: ({f}) => <AltarClose f={f} size={size} lean={lean} steady={size >= 1 && lean === 0} />, ...extra,
});

export const SHOTS_IA: ShotDef[] = [
  // ---- chapter 1: The Silence at Nikumbhila ----
  {
    id: 'S01', at: '01.01', t0: 0, set: 'grv', altar: 0, nite: 1,
    puppets: [], cam: [{x: 920, y: 760, zoom: 1.0}, {x: 1030, y: 880, zoom: 1.7}],
    extra: ({f}) => <><Helmet x={910} y={900} glint={0.7 + 0.3 * Math.sin(f / 10)} /><HangIcon x={960} y={330} icon="question" a={1} lit={0.5} f={f} s={1.4} topY={-300} /></>,
    screen: ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', opacity: ramp(0.3, 1.4, t)}}><div style={{font: '800 120px/1 sans-serif', color: C.goldPale, textShadow: `0 6px 0 ${C.ink}`}}>कैसे?</div><div style={{font: '700 44px Georgia, serif', color: C.gold, letterSpacing: 8}}>HOW?</div></div>,
  },
  {
    id: 'S02', at: '01.03', t0: 0, set: 'grv', altar: 0, nite: 1,
    puppets: [], cam: [{x: 860, y: 900, zoom: 1.9}, {x: 1080, y: 890, zoom: 1.7}],
    extra: ({f}) => <><LyingBow x={780} y={940} r={-8} /><LyingBow x={1000} y={956} r={14} /><Helmet x={1130} y={920} glint={0.8 + 0.2 * Math.sin(f / 7)} /></>,
  },
  {
    id: 'S03', at: '01.05', t0: 0, set: 'void', nite: 0.6,
    puppets: [], cam: [{x: 960, y: 540, zoom: 1.2}, {x: 960, y: 540, zoom: 0.98}],
    extra: ({f, t}) => <>{[0, 1, 2, 3, 4].map((i) => <HangIcon key={i} x={360 + i * 300} y={520} icon="god" a={ramp(0.1 + i * 0.2, 0.8 + i * 0.2, t) * (1 - ramp(3 + i * 0.4, 3.5 + i * 0.4, t))} f={f} s={1.2} topY={-300} />)}<HangIcon x={960} y={250} icon="elephant" a={ramp(0.5, 1.4, t)} lit={0.3} f={f} s={1.1} topY={-300} /></>,
  },
  {
    id: 'S04', at: '01.07', t0: 0, set: 'grv', altar: 0, nite: 1,
    puppets: [{id: 'lak', ...LAK, x: 280, y: 800, scale: 0.42, sil: true, glow: false, pose: 'rest'}],
    cam: [{x: 960, y: 620, zoom: 0.98}, {x: 880, y: 640, zoom: 1.08}],
    extra: ({f}) => <><Helmet x={1180} y={900} glint={0.8} /><HangIcon x={1180} y={420} icon="question" a={1} f={f} s={1.2} topY={-300} /></>,
  },
  REF('S05', '01.08', 0.16, 0, {screen: ({t, T}) => <Black a={ramp(T - 1.6, T - 0.2, t)} />}),

  // ---- chapter 2: The Cry Like Thunder ----
  {
    id: 'S06', at: '02.01', t0: 0, set: 'sab', nite: 0.6,
    puppets: [
      {id: 'man', ...MAN, x: 640, y: 960, scale: 0.88, pose: 'heart', mood: 'sad', watch: 1100},
      {id: 'rav', ...RAV, x: 1300, y: 900, scale: 0.95, pose: 'open', mood: 'smirk', watch: 'man', beats: [4.5]},
    ],
    cam: [{x: 960, y: 480, zoom: 1.25}, {x: 960, y: 580, zoom: 1.0}],
    extra: ({t}) => <Rings x={640} y={620} t={t} t0={4.2} n={5} speed={360} />,
    screen: ({t}) => <Plate hi="मेघनाद" en="MEGHANADA" k={ramp(9, 9.6, t) * (1 - ramp(10.6, 11.2, t))} />,
  },
  {
    id: 'S07', at: '02.06', t0: 0, set: 'void', nite: 0.8,
    puppets: [
      {id: 'indy', ...INDY, x: 600, y: 940, scale: 0.8, pose: 'open', vis: [0, 3.2]},
      {id: 'indra', ...INDRA, x: 1350, y: 940, scale: 0.85, pose: 'plead', mood: 'fear', vis: [3.2, 99]},
    ],
    cam: [{x: 960, y: 600, zoom: 1.0}, {x: 1200, y: 620, zoom: 1.3}],
    extra: ({f, t}) => <><HangIcon x={960} y={300} icon="elephant" a={ramp(1, 2, t)} f={f} s={1.2} topY={-300} />{t > 3.2 && <Rope x0={1180} x1={1520} y={760} k={1} />}</>,
  },
  {
    id: 'S08', at: '02.09', t0: 0, set: 'sab', nite: 0.4, g: 5,
    puppets: [
      {id: 'bra', ...BRA, x: 1300, y: 920, scale: 0.95, pose: 'up', glow: true, mood: 'smile'},
      {id: 'indy', ...INDY, x: 640, y: 960, scale: 0.9, pose: 'rest', lean: 28, head: 12, mood: 'smile'},
    ],
    cam: [{x: 960, y: 580, zoom: 1.1}, {x: 1060, y: 580, zoom: 1.25}],
    extra: ({f}) => <HangIcon x={1300} y={240} icon="moon" a={1} lit={0.5} f={f} s={1.0} topY={-300} />,
    screen: ({t}) => <Plate hi="इंद्रजीत" en="INDRAJIT" k={ramp(3.4, 3.8, t)} />,
  },
  {
    id: 'S09', at: '03.01', t0: 0, set: 'sab', nite: 0.5, g: 5,
    puppets: [
      {id: 'bra', ...BRA, x: 1350, y: 850, scale: 0.85, pose: 'open', mood: 'neutral', watch: 'ind'},
      {id: 'ind', ...INDY, x: 700, y: 960, scale: 0.92, pose: 'namaste', poseTo: 'open', poseWin: [3, 4.5], mood: 'neutral', watch: 'bra', skin: '#7a4a2a'},
      {id: 'rav', ...RAV, x: 1000, y: 690, scale: 0.6, pose: 'rest', glow: false},
      {id: 'indra', ...INDRA, x: 250, y: 800, scale: 0.7, pose: 'plead', mood: 'fear'},
    ],
    cam: [{x: 1250, y: 600, zoom: 1.1}, {x: 800, y: 620, zoom: 1.15}],
  },
  {
    id: 'S10', at: '03.03', t0: 0, set: 'void', nite: 0.9,
    puppets: [{id: 'ind', ...INDY, x: 380, y: 960, scale: 0.95, pose: 'rest', mood: 'smirk', watch: 960}],
    cam: [{x: 960, y: 780, zoom: 1.2}, {x: 960, y: 480, zoom: 1.0}],
    extra: ({f, t}) => <><AltarClose f={f} size={0.7} /><g opacity={ramp(1, 3, t)}><Chariot x={1280} y={820 - ramp(1, 8, t) * 300} s={0.9} fire={ramp(2, 5, t)} f={f} yoked={false} /></g></>,
  },
  {
    id: 'S11', at: '03.06', t0: 0, set: 'sab', nite: 1, g: 6,
    puppets: [
      {id: 'bra', ...BRA, x: 1250, y: 880, scale: 0.9, pose: 'open', mood: 'neutral'},
      {id: 'ind', ...INDY, x: 700, y: 960, scale: 0.95, pose: 'rest', mood: 'neutral', watch: 'bra'},
    ],
    cam: [{x: 960, y: 600, zoom: 1.0}, {x: 1000, y: 680, zoom: 1.18}],
    extra: ({f, t}) => <><Flame x={1560} y={920} s={1.5 - ramp(0, 10, t) * 0.8} seed={f % 7} /><HangIcon x={560} y={250} icon="scroll" a={ramp(5, 6, t)} f={f} s={1.0} topY={-300} /></>,
  },
  REF('S12', '03.10', 0.5, 0, {screen: ({t, T}) => <Flash a={t > T - 0.5 ? 0.0 : 0} />}),

  // ---- chapter 4: The Serpent Net ----
  {
    id: 'S13', at: '04.01', t0: 0, set: 'akh', g: 6, nite: 1,
    puppets: [
      {id: 'ram', ...RAM, x: 860, y: 930, scale: 0.8, pose: 'rest', mood: 'sad', watch: 400},
      {id: 'lak', ...LAK, x: 1060, y: 940, scale: 0.85, pose: 'rest', mood: 'angry', watch: 1500},
    ],
    cam: [{x: 960, y: 600, zoom: 0.98}, {x: 960, y: 640, zoom: 1.14}],
    extra: ({f, t}) => { const m = ramp(3, 9, t) * 280; return <><Army x0={-60} x1={700 + m} y={1010} n={9} seed={3} f={f} kind="vanar" scale={0.6} /><Army x0={1220 - m} x1={1980} y={1010} n={9} seed={9} f={f} kind="rak" scale={0.6} />{[300, 1620].map((x) => <Flame key={x} x={x} y={830} s={1.4} seed={x % 7} />)}</>; },
  },
  {
    id: 'S14', at: '04.04', t0: 0, set: 'akh', g: 6, nite: 1,
    puppets: [
      {id: 'ang', ...ANG, x: 560, y: 940, scale: 0.95, pose: 'slap', poseTo: 'open', poseWin: [0.8, 1.2], mood: 'angry', walk: {dx: 380, t0: 0, t1: 0.9}},
      {id: 'ind', ...IND, x: 1700, y: 900, scale: 0.9, sil: true, glow: false, pose: 'rest', walk: {dx: 600, t0: 1.6, t1: 4.8}},
    ],
    ease: 'whip', cam: [{x: 700, y: 640, zoom: 1.1}, {x: 1250, y: 640, zoom: 1.1}],
    extra: ({f, t}) => <><Chariot x={1250} y={950} s={0.8} f={f} fire={t > 1.1 ? 0 : 0.8} /><Burst x={1180} y={760} k={ramp(1.0, 1.7, t)} r={160} /></>,
  },
  {
    id: 'S15', at: '04.06', t0: 0, set: 'akh', g: 6, nite: 1,
    puppets: [{id: 'ind', ...IND, x: 960, y: 940, scale: 1.0, sil: true, glow: false, pose: 'rest', vis: [0.7, 99]}],
    cam: [{x: 960, y: 620, zoom: 1.0}, {x: 960, y: 620, zoom: 1.03}],
    screen: ({t}) => <Black a={1 - ramp(0, 0.6, t)} />,
  },
  {
    id: 'S16', at: '04.08', t0: 0, set: 'akh', g: 6, nite: 1, shake: 6,
    puppets: [{id: 'ind', ...IND, x: 1000, y: 920, scale: 1.0, sil: true, glow: false, pose: 'open'}],
    cam: [{x: 960, y: 640, zoom: 1.15}, {x: 960, y: 640, zoom: 1.2}],
    extra: ({f, t}) => <><Chariot x={1000} y={1010} s={0.85} f={f} yoked={false} /><Rings x={1000} y={600} t={t} n={5} speed={480} /></>,
    screen: ({t}) => <Flash a={0.8 * (1 - ramp(0, 0.2, t))} />,
  },
  {
    id: 'S17', at: '04.09', t0: 0, set: 'akh', g: 6, nite: 1.2,
    puppets: [
      {id: 'ram', ...RAM, x: 800, y: 940, scale: 0.9, pose: 'rest', mood: 'fear', glow: false},
      {id: 'lak', ...LAK, x: 1100, y: 950, scale: 0.95, pose: 'guard', mood: 'fear', glow: false},
    ],
    cam: [{x: 960, y: 560, zoom: 1.0}, {x: 960, y: 620, zoom: 1.1}],
    extra: ({f, t}) => <SnakeNet k={ramp(0.5, 5.5, t)} f={f} />,
  },
  {
    id: 'S18', at: '04.11', t0: 0, set: 'akh', g: 6, nite: 1.1,
    puppets: [
      {id: 'ram', ...RAM, x: 760, y: 950, scale: 0.9, pose: 'stiff', rot: [2.5, 4.5, -82], mood: 'fear', glow: false},
      {id: 'lak', ...LAK, x: 1160, y: 950, scale: 0.95, pose: 'rest', mood: 'fear', tear: true, vis: [0, 5.6]},
      {id: 'lak2', ...LAK, x: 960, y: 1020, scale: 1.1, pose: 'rest', mood: 'sad', tear: true, vis: [5.6, 99]},
    ],
    cam: [{x: 960, y: 600, zoom: 1.0}, {x: 960, y: 520, zoom: 3.0}],
    ease: 'slow' as const,
  },

  // ---- chapter 5: Garuda's Warning ----
  {
    id: 'S19', at: '05.01', t0: 0, set: 'riv', dawn: 0,
    puppets: [
      {id: 'vib', ...VIB, x: 940, y: 930, scale: 0.9, pose: 'plead', mood: 'sad', tear: true},
      {id: 'ram', ...RAM, x: 560, y: 990, scale: 0.8, pose: 'stiff', rot: [0, 0.1, 86], glow: false},
      {id: 'lak', ...LAK, x: 1320, y: 990, scale: 0.85, pose: 'stiff', rot: [0, 0.1, -86], glow: false},
    ],
    cam: [{x: 960, y: 700, zoom: 1.0}, {x: 960, y: 520, zoom: 1.0}],
    extra: ({f, t}) => <><Army x0={80} x1={560} y={1060} n={5} seed={4} f={f} kind="vanar" scale={0.55} /><Particles kind="rain" x={960} y={-100} w={2200} t={t} n={90} seed={5} drop={1200} /><Lightning x={1300} k={ramp(3, 3.3, t)} /><ellipse cx={1500 - ramp(0, 8, t) * 900} cy={170} rx={260} ry={60} fill="#0a0710" opacity={0.6} /></>,
  },
  {
    id: 'S20', at: '05.03', t0: 0, set: 'void', nite: 0.6,
    puppets: [], cam: [{x: 960, y: 520, zoom: 1.0}, {x: 960, y: 480, zoom: 1.15}],
    ease: 'whip',
    extra: ({f, t}) => <><Garuda x={960} y={560} s={1.5 - ramp(0, 3, t) * 0.2} f={f} /><g opacity={1 - ramp(0.5, 3.2, t)}><SnakeNet k={0.95} f={f} y0={80 + ramp(0.3, 3, t) * -300} y1={860 - ramp(0.3, 3, t) * 900} /></g></>,
    screen: ({t}) => <Flash a={0.7 * (1 - ramp(0, 0.35, t))} />,
  },
  {
    id: 'S21', at: '05.05', t0: 0, set: 'void', nite: 0.3,
    puppets: [
      {id: 'ram', ...RAM, x: 720, y: 960, scale: 0.9, pose: 'rest', lean: -30, rot: [2, 5, -38], mood: 'sad'},
      {id: 'lak', ...LAK, x: 1200, y: 960, scale: 0.95, pose: 'rest', lean: -30, rot: [3, 6, 38], mood: 'sad'},
    ],
    cam: [{x: 960, y: 580, zoom: 1.0}, {x: 960, y: 560, zoom: 1.15}],
    extra: ({f, t}) => <><Garuda x={960} y={260} s={0.55} f={f} /><Glint x={720} y={640} k={ramp(1.5, 3, t)} s={1.2} /><Glint x={1200} y={640} k={ramp(3, 4.5, t)} s={1.2} /></>,
  },
  {
    id: 'S22', at: '05.07', t0: 0, set: 'void', nite: 0.5,
    puppets: [
      {id: 'ram', ...RAM, x: 680, y: 960, scale: 0.9, pose: 'rest', mood: 'neutral', watch: 1500},
      {id: 'lak', ...LAK, x: 1240, y: 960, scale: 0.95, pose: 'rest', mood: 'neutral', watch: 1500},
    ],
    cam: [{x: 960, y: 600, zoom: 1.0}, {x: 960, y: 590, zoom: 1.05}],
    extra: ({f}) => <><Garuda x={1650} y={260} s={0.35} f={f} /><HangIcon x={960} y={430} icon="feather" a={1} lit={0.4} f={f} s={1.3} topY={-300} /></>,
  },
];
