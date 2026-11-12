import React from 'react';
import {C} from './theme';
import {Flame} from './fx';
import {ShotDef} from './shots';
import {ARJ, KAR, KARC, DRO, DUR, BHI, KRI, KUN, YUD, ADH, PRI} from './cast';
import {Gate, People, HangIcon, Particles, Glint, Tear, Umbrella, Fan, GoldSeat, Pot, Altar, Dog, LyingBow, ramp} from './props';

// Chapters 10 to 14 (S45 to S70). Times = voice seconds from the visual plan.
const ARJG = {...ARJ, kavach: true};
const Dim: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: `rgba(20,10,40,${a})`}} />;

export const SHOTS_C: ShotDef[] = [
  // ---- chapter 10: The Question ----
  {
    id: 'S45', t0: 361.5, set: 'akh', g: 4,
    puppets: [
      {id: 'k', ...KAR, x: 520, y: 950, scale: 1.1, pose: 'rest', watch: 'kri'},
      {id: 'arj', ...ARJG, x: 1400, y: 950, scale: 0.95, pose: 'guard', watch: 'kri', mood: 'angry'},
      {id: 'kri', ...KRI, x: 1250, y: 780, scale: 0.8, pose: 'namaste', walk: {dx: -290, t0: 0.5, t1: 4}},
    ],
    cam: [{x: 960, y: 600, zoom: 1.0}, {x: 960, y: 570, zoom: 1.28}],
  },
  {
    id: 'S46', t0: 369.2, set: 'akh', g: 4.1,
    puppets: [
      {id: 'k', ...KAR, x: 1100, y: 960, scale: 1.05, pose: 'rest', mood: 'sad', watch: 300, look: 0.4},
      {id: 'arj', ...ARJG, x: 1560, y: 820, scale: 0.6, pose: 'folded', mood: 'smirk', vis: [6.3, 99], watch: 'k'},
      {id: 'kri', ...KRI, x: 280, y: 1100, scale: 1.3, pose: 'rest', poseTo: 'point', poseWin: [0.5, 1.5], talk: [1, 12], mood: 'neutral', watch: 'k'},
    ],
    cam: [{x: 900, y: 620, zoom: 1.1}, {x: 1000, y: 600, zoom: 1.3}],
    extra: ({f, t}) => <HangIcon x={1100} y={300} icon="question" a={ramp(2, 4, t)} lit={0.3} f={f} s={1.4} topY={-500} />,
  },
  {
    id: 'S47', t0: 384.0, set: 'akh', g: 4.3,
    puppets: [{id: 'k', ...KAR, x: 960, y: 1010, scale: 1.1, pose: 'rest', poseTo: {armL: [8, 6], armR: [8, 6], head: 16, lean: 6}, poseWin: [0.5, 4], mood: 'sad'}],
    cam: [{x: 960, y: 520, zoom: 3.4}, {x: 960, y: 540, zoom: 3.7}],
    extra: ({f, t}) => <><HangIcon x={680} y={560} icon="lotus" a={ramp(0.5, 2.5, t)} lit={0.3} f={f} s={1.5} topY={-500} /><Particles kind="rain" x={960} y={200} w={1200} t={t} n={70} seed={8} drop={700} /></>,
    screen: () => <Dim a={0.25} />,
  },
  {
    id: 'S48', t0: 389.8, set: 'akh', g: 4.3,
    puppets: [{id: 'k', ...KAR, x: 960, y: 960, scale: 1.1, pose: 'rest', head: 12, lean: 4, mood: 'sad'}],
    cam: [{x: 960, y: 580, zoom: 0.98}, {x: 960, y: 570, zoom: 1.01}],
    extra: ({f}) => <People x0={100} x1={1850} y={1040} n={17} seed={81} f={f} sil scale={0.6} />,
  },

  // ---- chapter 11: Duryodhan's Decision ----
  {
    id: 'S49', t0: 401.2, set: 'akh', g: 4.6,
    puppets: [{id: 'dur', ...DUR, x: 1700, y: 1000, scale: 1.0, pose: 'rest', poseTo: 'up', poseWin: [3.4, 4.2], walk: {dx: -740, t0: 0, t1: 3.4}, mood: 'angry', talk: [4, 11]}],
    cam: [{x: 1200, y: 760, zoom: 1.1}, {x: 960, y: 420, zoom: 1.25}],
    extra: ({f, t}) => <><HangIcon x={700} y={240} icon="crown" a={ramp(4.2, 5.2, t)} f={f} s={1.1} topY={-500} /><HangIcon x={960} y={240} icon="sword" a={ramp(5.6, 6.6, t)} f={f} s={1.1} topY={-500} /><HangIcon x={1220} y={240} icon="flag" a={ramp(7, 8, t)} f={f} s={1.1} topY={-500} /></>,
  },
  {
    id: 'S50', t0: 414.1, set: 'akh', g: 4.7,
    puppets: [
      {id: 'dur', ...DUR, x: 620, y: 950, scale: 0.95, pose: 'point', talk: [0.2, 4], mood: 'angry', watch: 'k'},
      {id: 'k', ...KAR, x: 1250, y: 960, scale: 1.1, pose: 'rest', head: 6, bowPos: 'none', mood: 'sad'},
      {id: 'dro', ...DRO, x: 1560, y: 720, scale: 0.42, pose: 'rest', glow: false},
      {id: 'kri', ...KRI, x: 1680, y: 724, scale: 0.42, pose: 'rest', glow: false},
    ],
    cam: [{x: 900, y: 620, zoom: 1.0}, {x: 1250, y: 640, zoom: 1.2}],
    extra: ({f, t}) => <><HangIcon x={1250 + ramp(2, 4, t) * 900} y={300} icon="question" a={1} lit={0.2} f={f} s={1.3} topY={-500} /><GoldSeat x={1700} y={940} w={190} /></>,
  },
  {
    id: 'S51', t0: 420.2, set: 'akh', g: 4.8,
    puppets: [
      {id: 'k', ...KARC, x: 960, y: 900, scale: 1.0, pose: 'rest', mood: 'smile', bowPos: 'none', head: -2},
      {id: 'p1', ...PRI, x: 560, y: 930, scale: 0.9, pose: 'up', watch: 'k'},
      {id: 'p2', ...PRI, x: 1360, y: 930, scale: 0.9, flip: true, pose: 'up', watch: 'k'},
    ],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 520, zoom: 1.25}],
    extra: ({f, t}) => (
      <g>
        <GoldSeat x={960} y={955} w={230} />
        <Pot x={640} y={560} tilt={50} pour={ramp(1, 3, t)} s={0.9} /><Pot x={1280} y={560} tilt={-50} pour={ramp(1, 3, t)} s={0.9} />
        <Particles kind="petals" x={960} y={80} w={900} t={t} n={46} seed={2} drop={900} />
        <Particles kind="grain" x={960} y={60} w={700} t={t} n={30} seed={6} drop={900} />
        <Particles kind="coins" x={960} y={40} w={500} t={t} n={14} seed={9} drop={950} />{f < 0 && null}
      </g>
    ),
  },
  {
    id: 'S52', t0: 433.1, set: 'akh', g: 5,
    puppets: [{id: 'k', ...KARC, x: 960, y: 900, scale: 1.0, pose: 'rest', mood: 'smile', bowPos: 'none'}],
    cam: [{x: 960, y: 780, zoom: 1.0}, {x: 960, y: 470, zoom: 1.25}],
    extra: ({f, t}) => (
      <g>
        <GoldSeat x={960} y={955} w={230} />
        <Umbrella x={960} y={480} k={ramp(0.5, 3, t)} s={1.3} />
        <Fan x={700} y={960} f={f} /><Fan x={1220} y={960} f={f + 5} flip />
        <HangIcon x={1500} y={320} icon={t < 7.6 ? 'question' : 'crown'} a={1} lit={t < 7.6 ? 0.2 : 1} f={f} s={1.3} topY={-500} />
        <People x0={100} x1={1850} y={1045} n={17} seed={91} f={f} t={t} sil cheer scale={0.6} />
      </g>
    ),
  },

  // ---- chapter 12: A Promise of Friendship ----
  {
    id: 'S53', t0: 444.6, set: 'akh', g: 5.1,
    puppets: [
      {id: 'dur', ...DUR, x: 620, y: 950, scale: 0.95, pose: 'heart', mood: 'smile', watch: 'k', talk: [5.5, 8]},
      {id: 'k', ...KARC, x: 1250, y: 965, scale: 1.1, flip: true, pose: 'plead', poseTo: 'namaste', poseWin: [7, 8.4], mood: 'sad', watch: 'dur', talk: [0.5, 3]},
    ],
    cam: [{x: 940, y: 620, zoom: 1.15}, {x: 960, y: 580, zoom: 1.3}],
  },
  {
    id: 'S54', t0: 457.2, set: 'akh', g: 5.3,
    puppets: [
      {id: 'dur', ...DUR, x: 850, y: 950, scale: 0.95, pose: 'hug', sil: true, glow: false},
      {id: 'k', ...KARC, x: 1030, y: 970, scale: 1.1, pose: 'hug', sil: true, glow: false},
    ],
    cam: [{x: 960, y: 650, zoom: 1.0}, {x: 960, y: 640, zoom: 1.06}],
    extra: ({f}) => <HangIcon x={940} y={300} icon="hands" a={1} lit={1} f={f} s={1.2} topY={-500} />,
  },
  {
    id: 'S55', t0: 461.4, set: 'akh', g: 5.3,
    puppets: [
      {id: 'adh', ...ADH, x: -100, y: 960, scale: 0.9, pose: 'rest', lean: 14, tremor: 2.4, walk: {dx: 700, t0: 0.3, t1: 6}, mood: 'fear', sweat: true},
      {id: 'k', ...KARC, x: 1500, y: 770, scale: 0.7, pose: 'rest', watch: 'adh', mood: 'neutral'},
    ],
    cam: [{x: 600, y: 660, zoom: 1.1}, {x: 1000, y: 640, zoom: 1.22}],
  },
  {
    id: 'S56', t0: 471.0, set: 'akh', g: 5.4,
    puppets: [
      {id: 'k1', ...KARC, x: 760, y: 965, scale: 1.1, pose: 'rest', vis: [0, 2], bowPos: 'shoulder'},
      {id: 'k2', ...KARC, x: 760, y: 965, scale: 1.1, pose: 'rest', lean: 35, head: 26, vis: [2, 99], bowPos: 'none', mood: 'sad'},
      {id: 'adh', ...ADH, x: 1300, y: 965, scale: 0.9, pose: {armL: [20, 40], armR: [20, 40]}, lean: 16, tremor: 2, mood: 'fear', sweat: true},
    ],
    cam: [{x: 960, y: 640, zoom: 1.15}, {x: 900, y: 720, zoom: 1.5}],
  },
  {
    id: 'S57', t0: 482.0, set: 'akh', g: 5.5,
    puppets: [
      {id: 'k', ...KARC, x: 900, y: 1050, scale: 1.2, pose: 'hug', lean: 6, head: 8, mood: 'sad', bowPos: 'none'},
      {id: 'adh', ...ADH, x: 1060, y: 1060, scale: 1.2, pose: 'hug', lean: 8, mood: 'sad', tremor: 1.5},
    ],
    cam: [{x: 980, y: 560, zoom: 2.3}, {x: 980, y: 540, zoom: 2.6}],
    extra: ({t}) => <><Tear x={1040} y={478} t={t} t0={0.5} len={90} /><Tear x={1082} y={478} t={t} t0={1.4} len={90} /><Tear x={1046} y={478} t={t} t0={3} len={110} /></>,
  },

  // ---- chapter 13: The Taunt and the Answer ----
  {
    id: 'S58', t0: 488.1, set: 'akh', g: 5.2,
    puppets: [
      {id: 'bhi', ...BHI, x: 400, y: 940, scale: 1.0, pose: 'rest', poseTo: 'point', poseWin: [4, 5], walk: {dx: 500, t0: 0.5, t1: 4}, mood: 'smirk', talk: [4.5, 13], watch: 'k'},
      {id: 'k', ...KARC, x: 1450, y: 960, scale: 1.1, flip: true, pose: 'rest', head: 6, mood: 'sad', bowPos: 'none'},
    ],
    cam: [{x: 960, y: 620, zoom: 1.0}, {x: 900, y: 500, zoom: 2.2}],
    extra: ({f, t}) => <HangIcon x={1450} y={300} icon="whip" a={ramp(11.2, 12.6, t)} lit={0.4} f={f} s={1.3} topY={-500} />,
  },
  {
    id: 'S59', t0: 502.4, set: 'void',
    puppets: [],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 620, zoom: 1.06}],
    extra: ({f, t}) => (
      <g>
        <Altar x={960} y={900} f={f} s={2.3} />
        {[0, 1, 2].map((i) => { const k = ((t * 0.8 + i * 0.33) % 1); return <ellipse key={i} cx={980 + i * 6} cy={640 + k * 200} rx={7} ry={11} fill={C.gold} opacity={1 - k} />; })}
        <Dog x={1400} y={940} k={ramp(0.6, 3.2, t)} />
      </g>
    ),
  },
  {
    id: 'S60', t0: 508.1, set: 'akh', g: 5.3,
    puppets: [{id: 'k1', ...KARC, x: 960, y: 1010, scale: 1.1, pose: 'rest', mood: 'sad', head: 6, vis: [0, 2.4], bowPos: 'none'}, {id: 'k2', ...KARC, x: 960, y: 1010, scale: 1.1, pose: 'rest', mood: 'neutral', head: -6, look: -0.8, vis: [2.4, 99], bowPos: 'none'}],
    cam: [{x: 960, y: 520, zoom: 3.4}, {x: 960, y: 250, zoom: 1.5}],
  },
  {
    id: 'S61', t0: 514.6, set: 'akh', g: 5.3, shake: 3,
    puppets: [{id: 'dur', ...DUR, x: 960, y: 1000, scale: 1.0, pose: 'point', lean: 12, mood: 'angry', talk: [0.2, 6], brow: 1.8}],
    cam: [{x: 960, y: 720, zoom: 1.2}, {x: 960, y: 640, zoom: 1.55}],
  },
  {
    id: 'S62', t0: 522.7, set: 'void',
    puppets: [],
    cam: [{x: 960, y: 540, zoom: 1.0}, {x: 960, y: 540, zoom: 1.04}],
    extra: ({f, t}) => {
      const out = 1 - ramp(8.4, 9.3, t);
      return (
        <g>
          <HangIcon x={560} y={560} icon="river" a={ramp(0.4, 1.4, t) * out} lit={0.4} f={f} s={1.7} topY={-500} />
          <HangIcon x={960} y={560} icon="pot" a={ramp(1.2, 2.2, t) * out} lit={0.4} f={f} s={1.7} topY={-500} />
          <HangIcon x={1360} y={560} icon="reed" a={ramp(2.0, 3.0, t) * out} lit={0.4} f={f} s={1.7} topY={-500} />
        </g>
      );
    },
  },
  {
    id: 'S63', t0: 532.2, set: 'akh', g: [5.4, 5.7],
    puppets: [
      {id: 'dur', ...DUR, x: 720, y: 950, scale: 0.95, pose: 'open', mood: 'smile', talk: [0.5, 8], watch: 'k'},
      {id: 'k', ...KARC, x: 1200, y: 965, scale: 1.1, pose: 'rest', mood: 'neutral', bowPos: 'none'},
    ],
    cam: [{x: 960, y: 650, zoom: 1.4}, {x: 960, y: 540, zoom: 0.98}],
    extra: ({t}) => <><Glint x={1170} y={580} k={ramp(1, 2.2, t)} s={1.3} /><Glint x={1240} y={560} k={ramp(5, 6.2, t)} s={1.1} /></>,
  },

  // ---- chapter 14: The Sun Sets, the Question Stays ----
  {
    id: 'S64', t0: 544.0, set: 'akh', g: [5.4, 5.9],
    puppets: [
      {id: 'dur', ...DUR, x: 1050, y: 950, scale: 0.95, pose: {armL: [10, 10], armR: [30, 20]}, walk: {dx: -700, t0: 2, t1: 7.6}},
      {id: 'k', ...KARC, x: 1230, y: 960, scale: 1.1, pose: {armL: [26, 20], armR: [10, 10]}, bowPos: 'none', mood: 'neutral', walk: {dx: -700, t0: 2, t1: 7.6}},
    ],
    cam: [{x: 960, y: 380, zoom: 1.0}, {x: 800, y: 640, zoom: 1.12}],
    extra: ({f, t}) => <People x0={200} x1={900 + 800 * ramp(0, 7, t)} y={1040} n={Math.max(4, Math.round(12 - t))} seed={101} f={f} sil scale={0.6} />,
  },
  {
    id: 'S65', t0: 552.3, set: 'akh', g: 6,
    back: () => <Gate x={960} y={700} light={0.35} />,
    puppets: [
      {id: 'b1', kind: 'sage', cloth: '#ece6d6', x: 1100, y: 930, scale: 0.55, sil: true, glow: false, pose: 'point', vis: [6, 99], flip: true},
      {id: 'b2', ...YUD, x: 800, y: 930, scale: 0.55, sil: true, glow: false, pose: 'point', vis: [6, 99]},
      {id: 'b3', ...DRO, x: 960, y: 930, scale: 0.55, sil: true, glow: false, pose: 'up', vis: [6, 99]},
    ],
    cam: [{x: 800, y: 620, zoom: 1.0}, {x: 1000, y: 640, zoom: 1.2}],
    extra: ({f, t}) => <><People x0={100 + 600 * ramp(0, 12, t)} x1={900 + 800 * ramp(0, 12, t)} y={930} n={9} seed={111} f={f} sil scale={0.55} turn={t > 6 ? 1200 : undefined} /><People x0={1000 + 600 * ramp(0, 12, t)} x1={1700 + 500 * ramp(0, 12, t)} y={940} n={6} seed={121} f={f} sil scale={0.55} /></>,
  },
  {
    id: 'S66', t0: 564.7, set: 'akh', g: 6,
    puppets: [{id: 'kun', ...KUN, x: 960, y: 1000, scale: 1.0, pose: 'rest', mood: 'smile', look: 0.9, head: 4}],
    cam: [{x: 1000, y: 540, zoom: 3.2}, {x: 1020, y: 560, zoom: 3.6}],
    extra: ({t}) => <><Glint x={1250} y={640} k={ramp(1.5, 3, t)} s={0.7} /><Tear x={946} y={530} t={t} t0={3.4} len={80} /></>,
  },
  {
    id: 'S67', t0: 571.4, set: 'akh', g: 6,
    puppets: [
      {id: 'dur', ...DUR, x: 520, y: 950, scale: 0.95, pose: 'rest', lean: -3, mood: 'smile', walk: {dx: 300, t0: 0, t1: 5}, head: 5},
      {id: 'k', ...KARC, x: 720, y: 960, scale: 1.1, pose: 'rest', bowPos: 'none', walk: {dx: 300, t0: 0, t1: 5}},
      {id: 'yud', ...YUD, x: 1500, y: 900, scale: 0.82, pose: 'rest', head: 9, mood: 'wonder', look: -0.4, vis: [0, 99]},
    ],
    cam: [{x: 640, y: 620, zoom: 1.1}, {x: 1420, y: 620, zoom: 1.15}],
    extra: () => <Flame x={1700} y={880} s={1.6} seed={3} />,
  },
  {
    id: 'S68', t0: 581.6, set: 'akh', g: 6, noPole: true,
    puppets: [],
    cam: [{x: 960, y: 880, zoom: 1.9}, {x: 960, y: 820, zoom: 1.4}],
    extra: ({f}) => <g><GoldSeat x={1250} y={720} w={150} /><LyingBow x={930} y={930} r={-22} /><LyingBow x={950} y={935} r={24} /><Flame x={1100} y={900} s={1.5} seed={5} />{f < 0 && null}</g>,
  },
  {
    id: 'S69', t0: 588.5, set: 'akh', g: 6,
    puppets: [{id: 'k', ...KARC, x: 960, y: 1010, scale: 1.1, pose: 'rest', mood: 'sad', look: -0.7, head: -8, bowPos: 'none'}],
    cam: [{x: 960, y: 520, zoom: 3.4}, {x: 960, y: 500, zoom: 3.8}],
    extra: ({f}) => <HangIcon x={960} y={250} icon="question" a={0.55} lit={0.15} f={f} s={1.4} topY={-500} />,
  },
  {
    id: 'S70', t0: 593.6, set: 'akh', g: 6, noPole: true,
    puppets: [],
    cam: [{x: 960, y: 580, zoom: 0.98}, {x: 960, y: 580, zoom: 1.0}],
  },
];
