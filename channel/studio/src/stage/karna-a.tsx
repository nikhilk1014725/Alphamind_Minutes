import React from 'react';
import {C} from './theme';
import {ShotDef} from './shots';
import {ARJ, KAR, DRO, DUV, KUN, DHR, GAN, DUR} from './cast';
import {Gate, Rings, People, HangIcon, Particles, Glint, Tear, Rope, Altar, ramp} from './props';

// Chapters 1 to 3 (S01 to S13). Times = voice seconds from the visual plan.
const Title: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: k, transform: `scale(${1.08 - 0.08 * k})`}}>
    <div style={{font: '800 64px/1.1 Georgia, serif', color: C.goldPale, textShadow: `0 6px 0 ${C.ink}, 0 0 40px rgba(231,178,76,0.6)`}}>The Question That Made Karna a King</div>
    <div style={{font: '700 46px/1.3 sans-serif', color: C.gold, marginTop: 10, textShadow: `0 4px 0 ${C.ink}`}}>वह सवाल, जिसने कर्ण को अंगराज बना दिया</div>
  </div>
);

export const SHOTS_A: ShotDef[] = [
  // ---- chapter 1: The Roar at the Gate ----
  {
    id: 'S01', t0: 0, set: 'akh', g: 1, cheer: 0,
    puppets: [
      {id: 'arj', ...ARJ, x: 900, y: 945, scale: 0.95, pose: 'guard', poseTo: 'rest', poseWin: [3, 5.5], mood: 'smile'},
      {id: 'dro', ...DRO, x: 1480, y: 640, scale: 0.5, pose: 'rest', head: 6},
    ],
    cam: [{x: 960, y: 580, zoom: 0.98}, {x: 960, y: 570, zoom: 1.07}],
    extra: ({f}) => <g opacity={0.16}><path d="M1500 0 L700 1100 L1100 1100 L1800 0 Z" fill={C.goldPale} />{f >= 0 && null}</g>,
  },
  {
    id: 'S02', t0: 8.1, set: 'akh', g: 4,
    back: ({t}) => <Gate x={960} y={700} light={0.8 + 0.2 * Math.sin(t * 20)} />,
    puppets: [{id: 'k', ...KAR, x: 960, y: 700, scale: 0.78, sil: true, pose: 'stiff', poseTo: 'slap', poseWin: [3.3, 3.6], vis: [3.0, 99], glow: false}],
    cam: [{x: 960, y: 430, zoom: 1.25}, {x: 960, y: 540, zoom: 1.65}], shake: 5,
    extra: ({t}) => <><Rings x={960} y={540} t={t} t0={0} n={4} /><Rings x={960} y={540} t={t} t0={3.4} n={5} speed={420} /></>,
  },
  {
    id: 'S03', t0: 15.7, set: 'akh', g: 1, shake: 7,
    puppets: [
      {id: 'arj', ...ARJ, x: 1150, y: 945, scale: 0.95, pose: 'guard', watch: 40, mood: 'fear'},
      {id: 'dro', ...DRO, x: 1500, y: 640, scale: 0.5, watch: 40, mood: 'wonder'},
    ],
    cam: [{x: 960, y: 600, zoom: 1.25}, {x: 960, y: 560, zoom: 0.98}],
    extra: ({f, t}) => <><People x0={180} x1={1700} y={1010} n={13} seed={4} f={f} sil turn={80} scale={0.62} /><Rings x={40} y={720} t={t} n={4} speed={380} /></>,
  },
  {
    id: 'S04', t0: 19.3, set: 'void',
    back: ({t}) => t < 2.4 ? <Gate x={960} y={720} light={0.5} /> : null,
    puppets: [{id: 'k', ...KAR, x: 960, y: 720, scale: 0.42, sil: true, pose: 'stiff', vis: [0, 2.3], glow: false}],
    cam: [{x: 960, y: 540, zoom: 1.0}, {x: 960, y: 540, zoom: 1.05}],
    extra: ({f, t}) => (
      <g>
        <HangIcon x={600} y={640} icon="question" a={ramp(3.5, 4.4, t)} lit={ramp(5.2, 5.6, t)} f={f} s={1.25} />
        <HangIcon x={860} y={640} icon="whip" a={ramp(3.7, 4.6, t)} lit={ramp(6.5, 6.9, t)} f={f} s={1.25} />
        <HangIcon x={1120} y={640} icon="crown" a={ramp(3.9, 4.8, t)} lit={ramp(7.7, 8.1, t)} f={f} s={1.25} />
        <HangIcon x={1380} y={640} icon="hands" a={ramp(4.1, 5.0, t)} lit={ramp(8.8, 9.2, t)} f={f} s={1.25} />
      </g>
    ),
    screen: ({t}) => <Title k={ramp(2.6, 3.6, t)} />,
  },
  {
    id: 'S05', t0: 29.4, set: 'akh', g: 4.4,
    back: () => <Gate x={960} y={700} light={0.9} />,
    puppets: [{id: 'k', ...KAR, x: 960, y: 700, scale: 0.78, sil: true, flip: true, pose: 'rest', glow: false, walk: {dx: 0, t0: 0.5, t1: 2.2}}],
    cam: [{x: 960, y: 520, zoom: 1.0}, {x: 960, y: 480, zoom: 2.4}],
    screen: ({t, T}) => <div style={{position: 'absolute', inset: 0, background: '#000', opacity: ramp(T - 1.4, T - 0.1, t)}} />,
  },

  // ---- chapter 2: Born in Armour ----
  {
    id: 'S06', t0: 33.0, set: 'sab',
    puppets: [
      {id: 'kun', ...KUN, x: 600, y: 960, scale: 0.85, pose: 'namaste', mood: 'smile', watch: 'duv'},
      {id: 'duv', ...DUV, x: 1450, y: 930, scale: 0.9, flip: true, pose: 'rest', poseTo: 'point', poseWin: [3.5, 4.5], walk: {dx: -330, t0: 0, t1: 3}, watch: 'kun', mood: 'smile'},
    ],
    cam: [{x: 900, y: 580, zoom: 1.0}, {x: 1000, y: 560, zoom: 1.14}],
    extra: ({t}) => <Particles kind="sparks" x={1100} y={560} w={360} t={t} n={34} seed={3} drop={260} />,
  },
  {
    id: 'S07', t0: 45.4, set: 'sab',
    puppets: [{id: 'kun', ...KUN, x: 960, y: 1000, scale: 1.0, pose: 'namaste', mood: 'wonder', head: -4, look: -0.5}],
    cam: [{x: 960, y: 590, zoom: 3.3}, {x: 960, y: 460, zoom: 3.0}],
    back: ({t}) => { const k = ramp(1.2, 4.8, t); return <g><circle cx={960} cy={620 - k * 260} r={150} fill="url(#sunGlow)" /><circle cx={960} cy={620 - k * 260} r={50} fill="#fff3c4" /></g>; },
  },
  {
    id: 'S08', t0: 51.0, set: 'riv', dawn: 0,
    puppets: [{id: 'kun', ...KUN, x: 420, y: 960, scale: 0.9, pose: 'plead', poseTo: 'rest', poseWin: [5, 6.5], mood: 'sad', head: 8, lean: 4}],
    cam: [{x: 540, y: 860, zoom: 3.2}, {x: 960, y: 560, zoom: 1.0}],
    extra: ({t, f}) => {
      const k = ramp(3.2, 8.7, t);
      const bx = 520 + k * 1100, by = 860 + Math.sin(f / 14) * 7;
      return (
        <g>
          <g transform={`translate(${bx} ${by})`}>
            <ellipse cx={0} cy={10} rx={70} ry={12} fill="#000" opacity={0.3} />
            <path d="M-60 -10 C-60 30 60 30 60 -10 Z" fill="#a8803a" stroke={C.ink} strokeWidth={4} /><path d="M-52 4 H52 M-44 16 H44" stroke="#6a4a20" strokeWidth={3} />
            <ellipse cx={0} cy={-12} rx={54} ry={14} fill="#c9a050" stroke={C.ink} strokeWidth={3} /><ellipse cx={0} cy={-16} rx={38} ry={14} fill="#f0dcae" stroke={C.ink} strokeWidth={3} />
            <circle cx={0} cy={-28} r={16} fill={C.skinPale} stroke={C.ink} strokeWidth={3} /><path d="M-28 -24 q4 -6 8 0 M20 -24 q4 -6 8 0" stroke={C.gold} strokeWidth={5} fill="none" />
          </g>
          <Glint x={bx + 10} y={by - 30} k={ramp(0.8, 1.8, t)} s={1.2} />
          <Tear x={402} y={520} t={t} t0={5.2} />
        </g>
      );
    },
  },
  {
    id: 'S09', t0: 60.2, set: 'riv', dawn: 0.85,
    puppets: [
      {id: 'cha', ...DRO, x: 860, y: 970, scale: 0.9, sil: true, staff: false, pose: 'up', poseTo: 'up', glow: false},
      {id: 'rad', kind: 'queen', x: 1100, y: 970, scale: 0.85, sil: true, pose: {armL: [10, 10], armR: [150, 10]}, glow: false},
    ],
    cam: [{x: 980, y: 760, zoom: 1.0}, {x: 980, y: 700, zoom: 1.15}],
    extra: ({f}) => <g><circle cx={980} cy={470 + Math.sin(f / 20) * 3} r={34} fill={C.skinPale} stroke={C.ink} strokeWidth={4} /><circle cx={980} cy={470} r={80} fill="url(#sunGlow)" opacity={0.7} /></g>,
  },

  // ---- chapter 3: Building the Arena ----
  {
    id: 'S10', t0: 66.6, set: 'sab',
    puppets: [
      {id: 'dhr', ...DHR, x: 960, y: 600, scale: 0.74, shut: true, pose: 'rest', mood: 'smile'},
      {id: 'gan', ...GAN, x: 720, y: 660, scale: 0.6, pose: 'rest'},
      {id: 'dro', ...DRO, x: 1400, y: 930, scale: 0.86, flip: true, pose: 'plead', talk: [1.5, 8], watch: 'dhr'},
    ],
    cam: [{x: 960, y: 560, zoom: 0.98}, {x: 1080, y: 620, zoom: 1.14}],
    screen: ({t}) => <div style={{position: 'absolute', right: 70, top: 130, opacity: ramp(0.6, 1.4, t) * (1 - ramp(6, 7, t)), padding: '8px 22px', background: 'linear-gradient(#e7b24c,#a9761f)', border: `4px solid ${C.ink}`, borderRadius: 10, textAlign: 'center'}}><div style={{font: '700 38px/1.1 sans-serif', color: C.ink}}>हस्तिनापुर</div><div style={{font: '700 22px Georgia, serif', color: '#3a1f12'}}>Hastinapur</div></div>,
  },
  {
    id: 'S11', t0: 76.8, set: 'sab',
    puppets: [
      {id: 'dhr1', ...DHR, x: 960, y: 600, scale: 0.74, shut: true, pose: 'rest', mood: 'smile', vis: [0, 6.2]},
      {id: 'dhr2', ...DHR, x: 960, y: 600, scale: 0.74, shut: true, pose: 'rest', mood: 'sad', head: 4, vis: [6.2, 99]},
      {id: 'gan', ...GAN, x: 720, y: 660, scale: 0.6, pose: 'rest', mood: 'sad'},
    ],
    cam: [{x: 900, y: 450, zoom: 1.5}, {x: 960, y: 240, zoom: 3.9}],
  },
  {
    id: 'S12', t0: 89.4, set: 'akh', g: 0,
    noPole: true,
    puppets: [{id: 'dro', ...DRO, x: 340, y: 820, scale: 0.55, pose: 'rest', poseTo: 'namaste', poseWin: [5.6, 6.8], walk: {dx: 1150, t0: 0.4, t1: 5.2}, staff: false}],
    cam: [{x: 700, y: 640, zoom: 1.2}, {x: 1500, y: 660, zoom: 1.3}],
    extra: ({t, f}) => <g><Rope x0={340} x1={1500} y={835} k={ramp(0.4, 5.2, t)} /><Altar x={1560} y={850} f={f} s={0.9} /></g>,
  },
  {
    id: 'S13', t0: 98.8, set: 'akh', g: 1,
    puppets: [],
    cam: [{x: 960, y: 740, zoom: 1.3}, {x: 960, y: 540, zoom: 0.98}],
    extra: ({f, t}) => <People x0={120} x1={1800} y={1020} n={16} seed={7} f={f} t={t} sil rise={[0.5, 4.5]} scale={0.6} />,
  },
];
