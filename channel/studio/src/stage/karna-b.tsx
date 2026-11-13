import React from 'react';
import {C, STK} from './theme';
import {ShotDef} from './shots';
import {HangingCloud} from './fx';
import {ARJ, KAR, DRO, DUR, BHI, KRI, VID, BHS, DHR, GAN, KUN, YUD, ASH} from './cast';
import {Gate, Rings, People, HangIcon, Particles, Glint, Tear, Arrow, Boar, Horn, GoldPalm, Burst, Lightning, Rainbow, Pot, ramp} from './props';

// Chapters 5 to 9 (S20 to S44). Times = voice seconds from the visual plan.
const ARJG = {...ARJ, kavach: true};   // Arjuna in gold mail (chapter 6 on)
const Pool: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => <ellipse cx={x} cy={y} rx={260 * k} ry={46 * k} fill="#fff6d8" opacity={0.45 * k} />;
const Dim: React.FC<{side: 'l' | 'r'; a: number}> = ({side, a}) => <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${side === 'l' ? '90deg' : '270deg'}, rgba(20,14,40,${a}) 0%, rgba(20,14,40,0) 60%)`}} />;

export const SHOTS_B: ShotDef[] = [
  // ---- chapter 5: The Princes Take the Field ----
  {
    id: 'S20', t0: 148.0, set: 'akh', g: 1.1, cheer: 0.5,
    puppets: [
      {id: 'vid', ...VID, x: -520, y: 905, scale: 0.8, pose: 'point', walk: {dx: 1500, t0: 0, t1: 7}},
      {id: 'dhr', ...DHR, x: -330, y: 905, scale: 0.78, shut: true, walk: {dx: 1500, t0: 0, t1: 7}},
      {id: 'kri', ...KRI, x: -120, y: 915, scale: 0.84, pose: 'namaste', walk: {dx: 1500, t0: 0, t1: 7}},
      {id: 'bhs', ...BHS, x: 80, y: 925, scale: 0.9, pose: 'namaste', walk: {dx: 1500, t0: 0, t1: 7}},
    ],
    cam: [{x: 520, y: 600, zoom: 1.02}, {x: 1150, y: 600, zoom: 1.04}],
    extra: ({f, t}) => <People x0={160} x1={1800} y={1030} n={15} seed={9} f={f} t={t} sil rise={[1, 4]} scale={0.6} />,
  },
  {
    id: 'S21', t0: 154.9, set: 'akh', g: 1.2,
    puppets: [
      {id: 'gan', ...GAN, x: 1230, y: 760, scale: 0.55, pose: 'rest'},
      {id: 'kun', ...KUN, x: 1390, y: 764, scale: 0.55, pose: 'namaste', mood: 'smile'},
      {id: 'q1', kind: 'queen', cloth: C.saffron, cloth2: C.velvetLit, x: 1550, y: 760, scale: 0.55, pose: 'rest'},
      {id: 'q2', kind: 'queen', cloth: '#6a4ab8', cloth2: C.gold, x: 1700, y: 764, scale: 0.55, pose: 'namaste'},
    ],
    cam: [{x: 1350, y: 720, zoom: 1.5}, {x: 1350, y: 470, zoom: 1.35}],
    extra: ({f}) => <g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${1150 + i * 150} 440 Q${1225 + i * 150} ${500 + Math.sin(f / 12 + i) * 12} ${1300 + i * 150} 440`} fill="none" stroke="#f0e8d8" strokeWidth={5} strokeDasharray="1 10" strokeLinecap="round" />)}</g>,
  },
  {
    id: 'S22', t0: 164.4, set: 'akh', g: 1.3,
    puppets: [
      {id: 'dro', kind: 'sage', cloth: '#f0ead8', cloth2: C.saffron, x: -120, y: 930, scale: 0.9, pose: 'rest', walk: {dx: 540, t0: 0, t1: 3.5}},
      {id: 'ash', ...ASH, x: -330, y: 930, scale: 0.8, pose: 'rest', walk: {dx: 600, t0: 0, t1: 3.5}},
      {id: 'yud', ...YUD, x: 700, y: 930, scale: 0.92, pose: 'rest', vis: [3.5, 99], mood: 'smile'},
      {id: 'p2', kind: 'warrior', cloth: C.teal, x: 860, y: 930, scale: 0.86, pose: 'rest', vis: [4, 99], hair: 'bun'},
      {id: 'p3', kind: 'warrior', cloth: '#6a8ac8', x: 1010, y: 930, scale: 0.8, pose: 'rest', vis: [4.6, 99], hair: 'bun'},
      {id: 'p4', kind: 'warrior', cloth: C.rose, x: 1150, y: 930, scale: 0.74, pose: 'rest', vis: [5.2, 99], hair: 'bun'},
      {id: 'p5', kind: 'warrior', cloth: '#7a7a3a', x: 1280, y: 930, scale: 0.68, pose: 'rest', vis: [5.8, 99], hair: 'bun'},
    ],
    cam: [{x: 640, y: 640, zoom: 1.3}, {x: 960, y: 580, zoom: 1.0}],
  },
  {
    id: 'S23', t0: 174.2, set: 'akh', g: 1.3, ease: 'whip', noPole: true, cheer: 1,
    puppets: [],
    cam: [{x: 500, y: 640, zoom: 1.15}, {x: 1450, y: 640, zoom: 1.15}],
    extra: ({t, f}) => (
      <g>
        {[0, 1, 2].map((i) => {
          const x = 560 + i * 430, k = ramp(0.4 + i * 1.0, 0.9 + i * 1.0, t);
          return <g key={i}><rect x={x} y={560} width={12} height={300} fill={C.goldDeep} stroke={STK} strokeWidth={3} /><circle cx={x + 6} cy={560} r={46} fill={C.cream} stroke={STK} strokeWidth={4} /><circle cx={x + 6} cy={560} r={26} fill={C.velvetLit} /><Arrow x0={x - 600} y0={620} x1={x - 30} y1={562} k={k} /></g>;
        })}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((f * 40 + i * 600) % 2200) - 150} y={900 + (i % 3) * 40} width={220} height={5} fill="#7a4a22" opacity={0.3} />)}
      </g>
    ),
  },
  {
    id: 'S24', t0: 180.2, set: 'akh', g: 1.4,
    puppets: [
      {id: 'dhr', ...DHR, x: 800, y: 760, scale: 0.85, shut: true, pose: 'rest', head: 6},
      {id: 'vid', ...VID, x: 1120, y: 790, scale: 0.9, flip: true, pose: 'point', talk: [0.3, 4.5], watch: 'dhr'},
    ],
    cam: [{x: 960, y: 540, zoom: 1.3}, {x: 820, y: 360, zoom: 2.3}],
    extra: ({t}) => <Rings x={790} y={350} t={t} t0={1.2} n={4} speed={220} width={5} />,
  },
  {
    id: 'S25', t0: 185.8, set: 'akh', g: 1.4, noPole: true,
    puppets: [
      {id: 'bhi', ...BHI, x: 150, y: 930, scale: 1.0, pose: 'guard', walk: {dx: 520, t0: 0, t1: 4.5}, mood: 'angry', watch: 'dur'},
      {id: 'dur', ...DUR, mace: true, x: 1800, y: 920, scale: 0.9, flip: true, pose: 'guard', walk: {dx: -520, t0: 0, t1: 4.5}, mood: 'angry', watch: 'bhi'},
      {id: 'ash', ...ASH, x: 960, y: 940, scale: 0.85, pose: 'rest', poseTo: 'plead', poseWin: [5, 6], vis: [5, 99], mood: 'fear'},
      {id: 'dro', ...DRO, x: 960, y: 620, scale: 0.5, pose: 'point', vis: [5.4, 99]},
    ],
    cam: [{x: 960, y: 620, zoom: 0.98}, {x: 960, y: 640, zoom: 1.35}],
    extra: ({f, t}) => <><People x0={60} x1={900} y={1030} n={8} seed={12} f={f} tint="#a8344f" scale={0.55} /><People x0={1020} x1={1860} y={1030} n={8} seed={21} f={f} tint="#2b6f6c" scale={0.55} />{t < 0 && null}</>,
  },

  // ---- chapter 6: Arjuna's Turn ----
  {
    id: 'S26', t0: 196.9, set: 'akh', g: 2,
    puppets: [
      {id: 'dro', ...DRO, x: 960, y: 700, scale: 0.8, pose: 'point', poseTo: 'heart', poseWin: [3, 4.5], watch: 960, mood: 'smile'},
      {id: 'ash', ...ASH, x: 1210, y: 690, scale: 0.55, pose: 'rest', head: 14, mood: 'sad'},
    ],
    cam: [{x: 960, y: 640, zoom: 1.0}, {x: 960, y: 330, zoom: 2.6}],
  },
  {
    id: 'S27', t0: 205.7, set: 'akh', g: 2.1, cheer: 1,
    puppets: [{id: 'arj', ...ARJG, x: 300, y: 940, scale: 0.95, pose: 'guard', walk: {dx: 620, t0: 0.5, t1: 6}, mood: 'smile'}],
    cam: [{x: 520, y: 640, zoom: 1.05}, {x: 1050, y: 640, zoom: 1.05}],
    back: ({t}) => <Pool x={620 + 620 * ramp(0.5, 6, t)} y={950} k={ramp(0, 1, t)} />,
    extra: ({f, t}) => <><Rings x={160} y={540} t={t} t0={1} n={3} speed={420} /><Rings x={1700} y={540} t={t} t0={2.4} n={3} speed={420} /><People x0={100} x1={1850} y={1035} n={16} seed={31} f={f} t={t} sil rise={[1, 3]} cheer scale={0.6} /></>,
  },
  {
    id: 'S28', t0: 214.8, set: 'akh', g: 2.2,
    puppets: [
      {id: 'kun', ...KUN, x: 1500, y: 1000, scale: 1.0, pose: 'rest', mood: 'sad', head: 3},
      {id: 'dhr', ...DHR, x: 480, y: 860, scale: 0.85, shut: true, pose: 'rest', head: 0, watch: 40},
      {id: 'vid', ...VID, x: 760, y: 870, scale: 0.88, flip: true, pose: 'point', lean: 8, watch: 'dhr'},
    ],
    cam: [{x: 1500, y: 530, zoom: 3.4}, {x: 640, y: 620, zoom: 1.2}],
    extra: ({t}) => <><Tear x={1486} y={520} t={t} t0={0.6} len={90} /><Rings x={480} y={450} t={t} t0={4.5} n={4} speed={300} /></>,
  },
  {
    id: 'S29', t0: 225.2, set: 'akh', g: 2.3,
    puppets: [{id: 'arj', ...ARJG, x: 960, y: 1030, scale: 0.9, pose: 'guard', head: -6, mood: 'angry'}],
    cam: [{x: 960, y: 700, zoom: 1.0}, {x: 960, y: 380, zoom: 1.0}],
    extra: ({f, t}) => (
      <g>
        {(['fire', 'water', 'wind', 'cloud', 'mountain'] as const).map((ic, i) => {
          const t0 = 0.4 + i * 1.15, a = ramp(t0, t0 + 0.5, t) * (1 - ramp(t0 + 1.0, t0 + 1.2, t));
          return <g key={ic}><HangIcon x={460 + i * 250} y={300} icon={ic} a={a} lit={a > 0.9 ? 1 : 0} f={f} s={1.15} topY={-500} /><Burst x={460 + i * 250} y={300} k={ramp(t0 + 1.0, t0 + 1.6, t)} r={110} /></g>;
        })}
      </g>
    ),
  },
  {
    id: 'S30', t0: 232.2, set: 'akh', g: 2.4, noPole: true,
    puppets: [{id: 'arj', ...ARJG, x: 260, y: 960, scale: 0.9, pose: 'draw', mood: 'angry'}],
    cam: [{x: 800, y: 640, zoom: 1.1}, {x: 1000, y: 600, zoom: 1.25}],
    extra: ({t}) => {
      const bx = -100 + 2000 * ramp(0.2, 4.4, t);
      return (
        <g>
          {t < 4.5 && <Boar x={bx} y={760} />}
          {[0, 1, 2, 3, 4].map((i) => <Arrow key={i} x0={380} y0={800 - i * 8} x1={bx + 96} y1={745} k={ramp(1.6 + i * 0.15, 2.2 + i * 0.15, t)} />)}
          {t >= 4.5 && <Horn x={1100} y={690} ang={Math.sin(t * 2.2) * 14} />}
          {t >= 5 && [0, 1, 2, 3, 4, 5, 6].map((i) => <Arrow key={`h${i}`} x0={380} y0={700 + i * 6} x1={1130} y1={690} k={ramp(5.0 + i * 0.28, 5.6 + i * 0.28, t)} />)}
          <HangIcon x={1500} y={420} icon="numeral" label="21" a={ramp(7.6, 8.4, t)} lit={ramp(8, 8.6, t)} f={0} s={1.3} topY={-300} />
        </g>
      );
    },
  },

  // ---- chapter 7: A Mountain Walks In ----
  {
    id: 'S31', t0: 242.5, set: 'akh', g: 3,
    back: () => <Gate x={960} y={720} light={0.55} />,
    puppets: [
      {id: 'ks', ...KAR, x: 960, y: 700, scale: 0.78, sil: true, pose: 'rest', vis: [0, 3.3], glow: false},
      {id: 'k', ...KAR, x: 960, y: 700, scale: 0.78, pose: 'rest', vis: [3.3, 99], walk: {dx: 0, dy: 200, t0: 3.3, t1: 6}},
    ],
    cam: [{x: 960, y: 560, zoom: 1.0}, {x: 960, y: 620, zoom: 1.15}],
    extra: ({f, t}) => { const k = ramp(1.5, 4, t) * 520; return <><People x0={120 - k * 0.3} x1={760 - k} y={1030} n={7} seed={5} f={f} sil scale={0.62} /><People x0={1160 + k} x1={1800 + k * 0.3} y={1030} n={7} seed={15} f={f} sil scale={0.62} /></>; },
  },
  {
    id: 'S32', t0: 249.1, set: 'akh', g: 3.1,
    puppets: [{id: 'k', ...KAR, x: 900, y: 975, scale: 1.12, pose: 'rest', mood: 'neutral', look: 0.3}],
    cam: [{x: 900, y: 860, zoom: 1.0}, {x: 900, y: 470, zoom: 1.5}],
    back: () => <GoldPalm x={1500} y={900} s={1.0} />,
    extra: ({t}) => <><Glint x={870} y={600} k={ramp(3.2, 4.4, t)} s={1.4} /><Glint x={960} y={560} k={ramp(5.6, 6.6, t)} s={1.2} /></>,
  },
  {
    id: 'S33', t0: 261.4, set: 'akh', g: 3.2,
    puppets: [
      {id: 'k', ...KAR, x: 960, y: 950, scale: 1.1, pose: 'namaste', lean: 8, head: 4, mood: 'neutral'},
      {id: 'dro', ...DRO, x: 480, y: 700, scale: 0.6, pose: 'stiff', mood: 'wonder', watch: 'k'},
      {id: 'kri', ...KRI, x: 660, y: 720, scale: 0.6, pose: 'stiff', mood: 'wonder', watch: 'k'},
    ],
    cam: [{x: 900, y: 700, zoom: 1.2}, {x: 960, y: 560, zoom: 0.98}],
    extra: ({f, t}) => <><People x0={100} x1={1850} y={1035} n={16} seed={41} f={f} sil turn={960} scale={0.6} /><HangIcon x={960} y={250} icon="question" a={ramp(4.5, 6.5, t)} lit={0.4} f={f} s={1.6} topY={-500} /></>,
  },

  // ---- chapter 8: Matching Arjuna ----
  {
    id: 'S34', t0: 271.7, set: 'akh', g: 3.2,
    puppets: [
      {id: 'k', ...KAR, x: 1340, y: 960, scale: 1.1, flip: true, pose: 'point', talk: [0.5, 7], watch: 'arj', mood: 'neutral'},
      {id: 'arj', ...ARJG, x: 640, y: 950, scale: 0.95, pose: 'guard', head: 10, watch: 'k', mood: 'angry', poseTo: 'guard', beats: [4.5]},
    ],
    cam: [{x: 960, y: 620, zoom: 1.05}, {x: 960, y: 570, zoom: 1.22}],
  },
  {
    id: 'S35', t0: 281.0, set: 'akh', g: 3.3, cheer: 1,
    puppets: [
      {id: 'dur', ...DUR, x: 700, y: 950, scale: 0.92, pose: 'open', mood: 'smile', beats: [4.5, 6.5]},
      {id: 'arj', ...ARJG, x: 1250, y: 950, scale: 0.95, pose: 'fists', head: 12, mood: 'angry'},
    ],
    cam: [{x: 960, y: 560, zoom: 0.98}, {x: 960, y: 700, zoom: 1.4}],
    extra: ({f, t}) => <People x0={60} x1={1860} y={1040} n={17} seed={51} f={f} t={t} sil rise={[0.2, 2.5]} cheer scale={0.6} />,
  },
  {
    id: 'S36', t0: 291.0, set: 'akh', g: 3.4, noPole: true,
    puppets: [{id: 'k', ...KAR, x: 360, y: 960, scale: 1.1, pose: 'draw', bowPos: 'hand', mood: 'angry'}, {id: 'dro', ...DRO, x: 1600, y: 700, scale: 0.6, pose: 'rest', beats: [3.5, 4.5]}],
    cam: [{x: 900, y: 620, zoom: 1.1}, {x: 1000, y: 600, zoom: 1.2}],
    extra: ({f, t}) => {
      const bx = -100 + 2000 * ramp(1.6, 3.4, t);
      return (
        <g>
          {t < 1.6 && (['fire', 'water', 'wind', 'cloud', 'mountain'] as const).map((ic, i) => <HangIcon key={ic} x={560 + i * 190} y={300} icon={ic} a={ramp(0.1 + i * 0.2, 0.5 + i * 0.2, t)} lit={1} f={f} s={0.9} topY={-500} />)}
          {t >= 1.6 && t < 3.6 && <><Boar x={bx} y={780} />{[0, 1, 2].map((i) => <Arrow key={i} x0={500} y0={800} x1={bx + 96} y1={765} k={ramp(2.0 + i * 0.2, 2.6 + i * 0.2, t)} />)}</>}
          {t >= 3.6 && <Horn x={1100} y={700} ang={Math.sin(t * 2.6) * 14} />}
        </g>
      );
    },
  },
  {
    id: 'S37', t0: 296.7, set: 'akh', g: [3.4, 4],
    puppets: [
      {id: 'dur', ...DUR, x: 840, y: 945, scale: 0.95, pose: 'hug', poseTo: 'open', poseWin: [4.2, 5.2], mood: 'smile'},
      {id: 'k', ...KAR, x: 1030, y: 965, scale: 1.1, pose: 'hug', mood: 'neutral', watch: 'dur'},
    ],
    cam: [{x: 940, y: 640, zoom: 1.3}, {x: 960, y: 580, zoom: 1.0}],
  },
  {
    id: 'S38', t0: 304.9, set: 'akh', g: 4,
    puppets: [
      {id: 'k1', ...KAR, x: 960, y: 1010, scale: 1.1, pose: 'rest', look: 1, vis: [0, 2.6]},
      {id: 'k2', ...KAR, x: 960, y: 1010, scale: 1.1, pose: 'rest', look: -1, vis: [2.6, 3.6], mood: 'angry'},
      {id: 'arj', ...ARJG, x: 960, y: 1010, scale: 1.0, pose: 'rest', mood: 'angry', brow: 1.4, vis: [3.6, 99], look: 1},
    ],
    cam: [{x: 960, y: 520, zoom: 3.4}, {x: 960, y: 520, zoom: 3.9}],
  },

  // ---- chapter 9: Two Brothers Face to Face ----
  {
    id: 'S39', t0: 311.4, set: 'akh', g: 3.2,
    puppets: [{id: 'arj', ...ARJG, x: 960, y: 1060, scale: 1.05, pose: 'point', talk: [0.3, 4.5], mood: 'angry'}],
    cam: [{x: 960, y: 640, zoom: 1.5}, {x: 960, y: 600, zoom: 1.8}],
    screen: ({t}) => <Dim side="l" a={0.3 * ramp(0, 3, t)} />,
  },
  {
    id: 'S40', t0: 316.9, set: 'akh', g: 3.2,
    puppets: [{id: 'k', ...KAR, x: 960, y: 1070, scale: 1.12, pose: 'rest', poseTo: 'up', poseWin: [8, 9], mood: 'neutral', talk: [0.5, 5]}],
    cam: [{x: 960, y: 700, zoom: 1.5}, {x: 960, y: 560, zoom: 3.0}],
  },
  {
    id: 'S41', t0: 329.2, set: 'akh', g: 3.4, noPole: true, shake: 3,
    puppets: [],
    cam: [{x: 960, y: 700, zoom: 1.0}, {x: 960, y: 380, zoom: 1.0}],
    extra: ({f, t}) => (
      <g>
        <rect x={-200} y={-300} width={2400} height={1600} fill="#1a1230" opacity={0.45} />
        {[0, 1, 2, 3].map((i) => <HangingCloud key={i} x={300 + i * 440 - 200 * (1 - ramp(0, 1.5, t))} y={330 + (i % 2) * 60} s={1.1} seed={i} />)}
        <Lightning x={960} k={ramp(1.4, 1.7, t)} />{ramp(1.4, 1.7, t) > 0 && ramp(1.4, 1.7, t) < 0.5 && <rect x={-200} y={-300} width={2400} height={1600} fill="#fff" opacity={0.5} />}
        <Rainbow x={960} y={620} k={ramp(2.4, 4, t)} />{f < 0 && null}
      </g>
    ),
  },
  {
    id: 'S42', t0: 334.0, set: 'akh', g: [3, 3.6],
    puppets: [
      {id: 'arj', ...ARJG, x: 520, y: 950, scale: 0.95, pose: 'rest', head: 8, mood: 'sad', cloth: '#a8662b'},
      {id: 'k', ...KAR, x: 1400, y: 960, scale: 1.1, pose: 'rest', mood: 'neutral', look: -0.3},
    ],
    cam: [{x: 600, y: 600, zoom: 1.05}, {x: 1300, y: 600, zoom: 1.1}],
    extra: ({t}) => <g><path d="M1280 -100 L1520 -100 L1620 1000 L1180 1000 Z" fill="#fff6d8" opacity={0.28 * ramp(3, 6, t)} /></g>,
    screen: ({t}) => <Dim side="l" a={0.5 * (1 - 0.4 * ramp(3, 8, t))} />,
  },
  {
    id: 'S43', t0: 344.9, set: 'akh', g: 3.4, cheer: 0.6,
    puppets: [
      {id: 'kun', ...KUN, x: 860, y: 950, scale: 0.92, pose: 'plead', rot: [2.2, 4.2, -32], mood: 'fear'},
      {id: 'vid', ...VID, x: 1350, y: 950, scale: 0.9, flip: true, pose: 'rest', poseTo: 'point', poseWin: [5, 6], walk: {dx: -270, t0: 4, t1: 6}},
    ],
    cam: [{x: 1000, y: 620, zoom: 1.0}, {x: 1000, y: 600, zoom: 1.25}],
    extra: ({f, t}) => <><People x0={60} x1={760} y={1040} n={7} seed={61} f={f} tint="#a8344f" scale={0.55} /><People x0={1100} x1={1860} y={1040} n={7} seed={71} f={f} tint="#2b6f6c" scale={0.55} /><Pot x={1130} y={780} tilt={-35} pour={ramp(6.4, 8, t)} s={0.9} /></>,
  },
  {
    id: 'S44', t0: 354.2, set: 'akh', g: 3.2,
    puppets: [
      {id: 'kun', ...KUN, x: 960, y: 1000, scale: 1.0, pose: 'plead', poseTo: 'rest', poseWin: [3, 4.5], mood: 'sad', head: 2},
      {id: 'k', ...KAR, x: 640, y: 700, scale: 0.42, sil: true, glow: false, flip: true},
      {id: 'arj', ...ARJG, x: 1280, y: 700, scale: 0.38, sil: true, glow: false},
    ],
    cam: [{x: 960, y: 560, zoom: 3.3}, {x: 960, y: 540, zoom: 3.7}],
    extra: ({t}) => <Tear x={946} y={528} t={t} t0={2} len={90} />,
  },
];
