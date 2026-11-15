import React from 'react';
import {ShotDef} from './shots';
import {V, P, SL, CU, cam, ramp, P05, P06, P07, P08, flat, macro, still, SHL2A, SHL2B, VIB, HAN, RAM, SUGV, ANGV, SHARV, MAINV, JAM, LAK, IND, INDY, COMPS, reuse} from './vibhishana-util';
import {LyingBow, HangIcon, Particles, Pot} from './props';
import {Army} from './props2';
import {Door} from '../soft/SoftProps';
import {Glow, Mace, Pyre, HangLamps, LankaCut, Hand, Diya, Eye, Phone, Doorstep, SandDraw, RaisedTrees, Table} from '../soft/VibProps';

const SKY = (y: number, s: number): ShotDef['puppets'] => [
  SL('c1', COMPS[0], 560, y + 30, {scale: s, pose: 'rest'}), SL('c2', COMPS[1], 760, y - 30, {scale: s, pose: 'rest'}),
  SL('c3', COMPS[2], 960, y + 20, {scale: s, pose: 'rest'}), SL('c4', COMPS[3], 1160, y - 20, {scale: s, pose: 'rest'}),
  SL('vb', VIB, 1370, y, {scale: s * 1.1, pose: 'up'}),
];
const skyMace = (y: number, s: number) => <Mace x={1370 + 255 * s * 1.1 * 0.684} y={y - 835 * s * 1.1 * 0.684} s={s * 1.2} rot={18} />;
const dark = <rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" />;

// Vibhishana film, chapters 5 to 8 (v36 to v72).
export const SHOTS_VB: ShotDef[] = [
  // ---- chapter 5: spy or brother? ----
  V('v36a', '05.01.1', {set: 'akh', g: 5, nite: 1, fx: P05, cam: cam(780, 720, 1.25, 780, 700, 1.15), puppets: [P('sg', SUGV, 700, 1010, {scale: 1.3, pose: 'point', mood: 'angry', head: -8})],
    back: () => <path d="M900 700 L1250 220 L1600 700 Z" fill="#3a2a52" />}),
  V('v36b', '05.01.2', {set: 'akh', g: 5, nite: 1, fx: still(P05), cam: cam(960, 700, 1.0, 960, 680, 1.06), shake: 2,
    extra: ({f}) => <><Army x0={60} x1={1860} y={1020} n={7} seed={8} f={f} kind="vanar" scale={1.15} /><RaisedTrees x0={200} x1={1700} y={1010} n={5} f={f} seed={9} scale={0.9} /><circle cx={560} cy={500} r={52} fill="#160e14" /><circle cx={1320} cy={460} r={64} fill="#160e14" /></>}),
  V('v37a', '05.02.1', {g: 5, nite: 1, fx: still(P05), puppets: SKY(500, 0.55), cam: cam(960, 540, 1.3, 960, 560, 1.0), extra: () => skyMace(500, 0.55)}),
  V('v37b', '05.02.2', {set: 'akh', g: 5, nite: 1, fx: P05, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'wonder', pose: 'rest'})], cam: cam(965, 548, 5.0, 965, 545, 5.4)}),
  V('v38a', '05.03.1', {set: 'akh', g: 5, nite: 1, fx: {...P05, glow: {x: 0.5, y: 0.9, r: 0.5, color: '#ff9a3a', strength: 1.0}}, puppets: [P('vb', VIB, 960, 1000, {scale: 1.1, pose: 'open', mood: 'sad'})], cam: cam(960, 600, 1.6, 960, 560, 2.0)}),
  V('v38b', '05.03.2', {set: 'riv', dawn: 0, g: 6, nite: 1, fx: still(P05), cam: cam(960, 640, 2.0, 960, 620, 1.0), back: () => <LankaCut y={650} alpha={0.7} s={0.5} x0={1100} x1={1700} />, extra: ({f}) => <Diya x={1480} y={620} s={0.22} f={f} />}),
  V('v39a', '05.04.1', {set: 'sab', g: 5, nite: 1, fx: flat(P05), puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'open', mood: 'sad'})], cam: cam(960, 880, 2.4, 960, 860, 2.7)}),
  V('v39b', '05.04.2', {set: 'home', g: 6, nite: 2, fx: flat(P05), cam: cam(960, 640, 1.0, 860, 800, 1.45), extra: ({f}) => <Doorstep f={f} lit={0} />}),
  V('v40a', '05.05', {set: 'akh', g: 5, nite: 1, fx: P05, cam: cam(1150, 780, 1.6, 1000, 700, 1.0), puppets: [P('r', RAM, 1180, 880, {scale: 0.42, pose: 'rest'})], extra: ({f}) => <Pyre x={1330} y={900} s={0.28} lit={1} f={f} />}),
  V('v40b', '05.06.1', {set: 'akh', g: 5, nite: 1, fx: P05, cam: cam(1000, 700, 1.5, 920, 700, 1.7), puppets: [P('sg', SUGV, 740, 1000, {scale: 1.1, mood: 'angry', pose: 'point'}), P('r', RAM, 1180, 1000, {scale: 1.05, flip: true, mood: 'calm'})], extra: ({f}) => <Pyre x={960} y={1040} s={0.26} lit={1} f={f} />}),
  V('v40c', '05.06.2', {set: 'akh', g: 5, nite: 1, fx: P05, cam: cam(960, 700, 1.2, 960, 660, 1.3), puppets: [{...SL('vb', VIB, 960, 1000, {scale: 0.9, vis: [0, 0.8]})}],
    extra: ({f, t}) => <g opacity={ramp(0.5, 1.0, t)}><Particles kind="sparks" x={960} y={900} w={140} t={t} n={20} seed={5} drop={300} /><Glow x={960} y={780} r={260} color="#6a5a8a" a={0.5} /></g>}),
  V('v41a', '05.07.1', {set: 'akh', g: 5, nite: 1, fx: P05, puppets: [P('p', SUGV, 960, 1040, {scale: 1.2, pose: 'rest', mood: 'angry', head: -10})], cam: cam(960, 520, 3.0, 960, 520, 3.4), shake: 3}),
  V('v41b', '05.07.2', {set: 'akh', g: 5, nite: 1, fx: macro(P05, '#ff9a3a', 0.4), cam: cam(960, 700, 1.6, 960, 700, 1.8),
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#2a2038" /><rect x={880} y={560} width={160} height={560} rx={24} fill="#7a5238" /><rect x={880} y={560} width={60} height={560} rx={24} fill="#5a3a28" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={960} cy={660 + i * 50} rx={130} ry={30} fill="#c8a870" />)}{[0, 1, 2].map((i) => <path key={i} d={`M${830} ${660 + i * 50} q130 30 260 0`} stroke="#8a7040" strokeWidth={6} fill="none" />)}</>}),
  V('v42', '05.08.1', {set: 'akh', g: 6, nite: 1, fx: {...P05, glow: {x: 0.5, y: 0.72, r: 0.5, color: '#ff9a3a', strength: 1.1}}, cam: cam(960, 800, 1.08, 960, 740, 1.3),
    puppets: [P('r', RAM, 960, 840, {scale: 0.8, pose: 'rest', mood: 'calm'}), P('jm', JAM, 470, 900, {scale: 0.9, mood: 'sad'}), P('mn', MAINV, 1470, 900, {scale: 0.9, flip: true, mood: 'calm'}),
      P('an', ANGV, 640, 960, {scale: 0.95, mood: 'sad'}), P('sh', SHARV, 1290, 960, {scale: 0.95, flip: true, mood: 'sad'}), P('hn', HAN, 800, 1040, {scale: 1.0, mood: 'calm'}), P('sg', SUGV, 1130, 1040, {scale: 1.0, flip: true, mood: 'wonder'})],
    extra: ({f}) => <Pyre x={960} y={970} s={0.34} lit={1} f={f} />}),


  // ---- chapter 6: four doubted, one did not ----
  V('v43a', '06.01', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', ANGV, 960, 1040, {scale: 1.2, pose: 'rest', mood: 'angry'})], cam: cam(960, 520, 3.0, 960, 520, 3.4)}),
  V('v43b', '06.02', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', SHARV, 960, 1040, {scale: 1.2, pose: 'rest', mood: 'sad'})], cam: cam(960, 520, 3.0, 960, 520, 3.4)}),
  V('v44a', '06.03', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', JAM, 960, 1020, {scale: 1.2, mood: 'sad', pose: 'rest'})], cam: cam(960, 720, 1.5, 960, 700, 1.75)}),
  V('v44b', '06.04', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', MAINV, 960, 1020, {scale: 1.15, mood: 'sad', pose: 'rest', lean: 7, head: 8})], cam: cam(1000, 720, 1.5, 960, 700, 1.75)}),
  V('v45a', '06.05.1', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 780, 1.6, 960, 760, 1.7),
    puppets: [P('a', ANGV, 700, 1000, {scale: 0.85, mood: 'angry'}), P('b', SHARV, 880, 1000, {scale: 0.85, mood: 'sad'}), P('c', JAM, 1050, 1000, {scale: 0.85, mood: 'sad', flip: true}), P('d', MAINV, 1220, 1000, {scale: 0.85, mood: 'angry', flip: true})]}),
  V('v45b', '06.05.2', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 560, 2.7, 960, 560, 3.0),
    puppets: [P('a', ANGV, 760, 1000, {scale: 0.85, mood: 'angry'}), P('b', SHARV, 900, 1000, {scale: 0.85, mood: 'sad'}), P('c', JAM, 1030, 1000, {scale: 0.85, mood: 'sad', flip: true}), P('d', MAINV, 1170, 1000, {scale: 0.85, mood: 'angry', flip: true})],
    extra: ({f}) => <><Glow x={960} y={760} r={420} color="#ff9a3a" a={0.5} /><Pyre x={960} y={1060} s={0.2} lit={1} f={f} /></>}),
  V('v45c', '06.06.1', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 780, 1.5, 960, 720, 1.7), puppets: [P('h', HAN, 960, 1060, {scale: 1.15, mood: 'calm', pose: 'heart', walk: {dx: 0, dy: -50, t0: 0.2, t1: 1.6}})]}),
  V('v45d', '06.06.2', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 790, 3.0, 960, 780, 3.3), puppets: [P('h', HAN, 960, 1060, {scale: 1.15, mood: 'calm', pose: 'heart'})]}),
  V('v46a', '06.07.1', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', look: -0.7})], cam: cam(960, 540, 3.0, 960, 530, 3.5)}),
  V('v46b', '06.07.2', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', VIB, 840, 1040, {scale: 1.2, mood: 'calm', pose: 'rest'})], cam: cam(1000, 580, 2.4, 1040, 640, 2.4), extra: ({f}) => <Diya x={1240} y={930} s={1.2} f={f} />}),
  V('v47a', '06.08', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 700, 1.4, 960, 680, 1.6), puppets: [P('h', HAN, 960, 1040, {scale: 1.15, mood: 'calm', pose: 'rest', lean: 8})]}),
  V('v47b', '06.09', {set: 'sab', g: 6, nite: 2, fx: macro(P06, '#ffb04a', 0.5), cam: cam(960, 640, 1.0, 960, 620, 1.06),
    extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><path d="M620 1000 L620 400 Q620 150 960 150 Q1300 150 1300 400 L1300 1000 Z" fill="#2e2040" /><HangIcon x={960} y={560} icon="crown" a={1} f={f} s={3.0} topY={150} lit={0.4} /><Diya x={1420} y={900} s={0.9} lit={0.8 + 0.2 * Math.sin(f / 3)} f={f} /></>}),
  V('v48a', '06.10.1', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 760, 1.3, 960, 760, 1.0),
    extra: () => <><ellipse cx={760} cy={1010} rx={150} ry={60} fill="#3a3248" /><path d="M690 990 L680 920 L720 950 L760 900 L800 950 L840 920 L830 990 Z" fill="#f2c23a" /><LyingBow x={1100} y={1030} r={-6} /></>}),
  V('v48b', '06.10.2', {set: 'akh', g: 6, nite: 1, fx: P06, puppets: [P('p', SUGV, 960, 1040, {scale: 1.2, mood: 'sad', pose: 'rest', head: 12, look: -1})], cam: cam(960, 520, 3.0, 960, 520, 3.4)}),
  V('v49a', '06.11.1', {set: 'riv', dawn: 0, g: 6, nite: 1, fx: {...still(P06), stars: {kind: 'star', n: 6}}, cam: cam(960, 700, 1.1, 960, 680, 1.25), puppets: COMPS.map((c, i) => SL('c' + i, c, 640 + i * 210, 1010, {scale: 0.85}))}),
  V('v49b', '06.11.2', {set: 'riv', dawn: 0, g: 6, nite: 1, fx: still(P06), cam: cam(1350, 700, 2.4, 960, 640, 1.0),
    extra: ({f}) => <><path d="M1310 760 L1310 700 L1380 650 L1450 700 L1450 760 Z" fill="#14101c" /><rect x={1350} y={700} width={28} height={30} rx={6} fill="#ffcf70" /><Glow x={1364} y={715} r={80} a={0.5} /></>}),
  V('v50', '06.12', {set: 'akh', g: 6, nite: 1, fx: P06, cam: cam(960, 780, 1.3, 960, 730, 1.55),
    puppets: [P('r', RAM, 960, 1040, {scale: 1.0, mood: 'calm', watch: 330}), P('sg', SUGV, 420, 1000, {scale: 0.95, watch: 'r', mood: 'sad'}), P('hn', HAN, 640, 1030, {scale: 0.95, watch: 'r'}), P('an', ANGV, 1420, 1000, {scale: 0.95, flip: true, watch: 'r', mood: 'sad'})]}),

  // ---- chapter 7: the sag, the crown and the empty doorway ----
  // ---- chapter 7: even if Ravana came ----
  V('v51a', '07.01.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('p', RAM, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', look: -0.7})], cam: cam(960, 520, 3.0, 960, 520, 3.3)}),
  V('v51b', '07.01.2', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('p', SUGV, 960, 1040, {scale: 1.2, mood: 'sad', pose: 'rest', head: 14})], cam: cam(960, 520, 3.0, 960, 520, 3.3)}),
  V('v52a', '07.02.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('r', RAM, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'open'})], cam: cam(960, 760, 2.2, 960, 740, 2.5)}),
  V('v52b', '07.02.2', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(960, 700, 1.2, 760, 860, 1.8), extra: ({f}) => <Diya x={760} y={960} s={1.4} f={f} />}),
  V('v52c', '07.03.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(700, 800, 2.0, 700, 800, 2.05), extra: ({f}) => <Diya x={520} y={960} s={2.3} f={f} />}),
  V('v53', '07.03.2', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, shloka: SHL2A, cam: cam(700, 800, 2.0, 960, 560, 1.0), puppets: [P('r', RAM, 1050, 1040, {scale: 1.0, mood: 'calm', pose: 'rest'})], extra: ({f}) => <Diya x={520} y={960} s={2.3} f={f} />}),
  V('v54', '07.04', {dt: 8.51, set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, shloka: SHL2B, cam: cam(960, 700, 1.45, 960, 640, 1.0),
    puppets: [P('r', RAM, 960, 1010, {scale: 0.9, mood: 'calm'}), P('l', LAK, 740, 1020, {scale: 0.85, mood: 'calm'}), P('sg', SUGV, 1190, 1020, {scale: 0.85, flip: true, mood: 'calm'})]}),
  V('v55', '07.05.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('r', RAM, 800, 1040, {scale: 1.15, pose: 'up', mood: 'calm'})], cam: cam(900, 740, 1.6, 900, 700, 1.9), extra: ({f}) => <Diya x={1260} y={990} s={1.6} f={f} />}),
  V('v56a', '07.06', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: macro(P07, '#ffc84a', 0.8), cam: cam(960, 900, 1.8, 960, 900, 1.9), extra: ({f}) => <><LyingBow x={880} y={1000} r={-3} /><Diya x={1180} y={990} s={1.0} f={f} /></>}),
  V('v56b', '07.07', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('p', SUGV, 960, 1040, {scale: 1.2, mood: 'wonder', pose: 'rest'})], cam: cam(960, 530, 3.0, 960, 530, 3.9)}),
  V('v57a', '07.08.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('p', RAM, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest'})], cam: cam(960, 540, 3.0, 960, 530, 3.4)}),
  V('v57b', '07.08.2', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(1050, 700, 1.5, 1150, 720, 1.5), puppets: [P('r', RAM, 780, 1040, {scale: 1.2, mood: 'calm'}), P('sg', SUGV, 1380, 920, {scale: 0.85, flip: true, mood: 'wonder', walk: {dx: 50, dy: 0, t0: 0.4, t1: 1.2}})]}),
  V('v58a', '07.09.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: macro(P07, '#ffc84a', 0.9), cam: cam(960, 780, 1.8, 960, 760, 2.0), extra: ({f}) => <Diya x={960} y={900} s={2.4} f={f} />}),
  V('v58b', '07.10.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(960, 780, 1.3, 960, 740, 1.4),
    puppets: [P('vb', VIB, 800, 1030, {scale: 1.0, pose: 'namaste', lean: 40, mood: 'sad'}), SL('c1', COMPS[0], 420, 980, {scale: 0.8, pose: 'namaste', lean: 20}), SL('c2', COMPS[1], 560, 1000, {scale: 0.8, pose: 'namaste', lean: 20}), SL('c3', COMPS[2], 1480, 980, {scale: 0.8, pose: 'namaste', lean: 20}), SL('c4', COMPS[3], 1620, 1000, {scale: 0.8, pose: 'namaste', lean: 20}),
      P('r', RAM, 1150, 1020, {scale: 1.05, flip: true, mood: 'calm'})]}),
  V('v59a', '07.11', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'sad', pose: 'open', tear: true})], cam: cam(960, 700, 2.0, 960, 660, 2.3)}),
  V('v59b', '07.12.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(1000, 600, 1.4, 1000, 560, 1.5), puppets: [P('l', LAK, 900, 1040, {scale: 1.15, pose: 'up', mood: 'calm'})], extra: () => <Pot x={1130} y={400} s={3.4} tilt={14} pour={0.6} />}),
  V('v59c', '07.12.2', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(960, 760, 1.2, 960, 720, 1.35), puppets: [P('vb', VIB, 960, 1040, {scale: 1.1, mood: 'sad', pose: 'rest', tear: true})],
    extra: ({f, t}) => <><Army x0={60} x1={560} y={1030} n={4} seed={11} f={f} kind="vanar" scale={1.0} /><Army x0={1360} x1={1860} y={1030} n={4} seed={13} f={f} kind="vanar" scale={1.0} /><Particles kind="rain" x={960} y={300} w={200} t={t} n={30} seed={6} drop={420} /></>}),
  V('v60', '07.13.1', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: P07, cam: cam(960, 560, 1.1, 960, 520, 1.6),
    puppets: [P('vb', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', tear: true})], back: () => <LankaCut y={660} alpha={0.28} />,
    filter: ({t, T}) => `saturate(${1 - ramp(T - 1.6, T, t) * 0.45}) brightness(${1 - ramp(T - 1.6, T, t) * 0.12})`}),
  V('v61a', '07.14', {set: 'riv', dawn: 0, g: 4, nite: 1, fx: {...P07, glow: {color: '#d89a50', strength: 0.8}, stars: false}, cam: cam(960, 640, 1.2, 1000, 640, 1.32),
    puppets: [P('vb', VIB, 720, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', watch: 1900}), SL('sh', VIB, 1180, 1000, {scale: 0.55, pose: 'rest', walk: {dx: 380, dy: 0, t0: 0.2, t1: 2.0}})],
    extra: () => <Door x={1780} y={990} s={0.9} f={0} />}),
  V('v61b', '07.15', {set: 'riv', dawn: 0, g: 4, nite: 1, fx: {...P07, stars: false, embers: false, glow: {x: 0.7, y: 0.6, color: '#ffc84a', strength: 0.8}}, cam: cam(960, 640, 1.0, 960, 640, 1.06),
    extra: ({t, f}) => <><HangLamps xs={[380, 700, 1040, 1380, 1700]} t={t} f={f} off={[0.9, 1.7, 2.5, 3.2, 3.9]} /><Door x={1300} y={990} s={1.3} f={f} />
      <g fill="#0a0610"><rect x={520} y={620} width={36} height={370} rx={16} /><path d="M500 640 C500 560 640 560 640 640 L640 760 H500 Z" /><rect x={470} y={760} width={290} height={70} rx={24} /><rect x={470} y={820} width={30} height={170} rx={12} /><rect x={730} y={820} width={30} height={170} rx={12} /><rect x={440} y={700} width={44} height={150} rx={20} /><rect x={746} y={700} width={44} height={150} rx={20} /></g>
      <path d="M500 640 C500 560 640 560 640 640" fill="none" stroke="#f2c23a" strokeWidth={5} opacity={0.8} /></>}),

  // ---- chapter 8: the cold grove ----
  V('v62a', '08.01.1', {set: 'grv', altar: 0, g: 6, nite: 3, fx: P08, cam: cam(960, 700, 1.0, 960, 690, 1.2)}),
  V('v62b', '08.01.1', {dt: 2.7, set: 'grv', altar: 0, g: 6, nite: 3, fx: macro(P08, '#ff7a30', 0.5), cam: cam(960, 830, 2.4, 960, 820, 2.8)}),

  reuse('S39', 'v63a', '08.02.1', {set: 'akh', g: 6, nite: 2, fx: P08}),
  V('v63b', '08.02.2', {set: 'void', g: 6, nite: 2, fx: macro(P08, '#ff7a30', 0.3), extra: ({f}) => <Eye f={f} skin="#c8864a" tear={0.4} wet={1} />}),
  V('v64', '08.03.1', {set: 'akh', g: 6, nite: 2, fx: P08, cam: cam(960, 760, 1.3, 960, 720, 1.45),
    puppets: [P('vb', VIB, 960, 1000, {scale: 1.0, mood: 'calm', pose: 'rest', walk: {dx: -50, dy: 0, t0: 0.3, t1: 1.8}}), SL('c1', COMPS[0], 560, 990, {scale: 0.85, pose: 'guard'}), SL('c2', COMPS[1], 740, 1010, {scale: 0.85, pose: 'guard'}), SL('c3', COMPS[2], 1180, 1010, {scale: 0.85, pose: 'guard'}), SL('c4', COMPS[3], 1360, 990, {scale: 0.85, pose: 'guard'})],
    extra: ({f}) => <Pyre x={1650} y={1040} s={0.35} lit={1} f={f} />}),
  V('v65', '08.04.1', {set: 'akh', g: 6, nite: 2, fx: P08, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'heart', look: -0.6})], cam: cam(960, 700, 2.0, 960, 640, 2.4)}),
  V('v66a', '08.05.1', {set: 'akh', g: 6, nite: 2, fx: P08, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest'})], cam: cam(965, 548, 5.0, 965, 545, 5.3)}),
  V('v66b', '08.05.2', {set: 'grv', g: 6, nite: 3, fx: macro(P08, '#ff7a30', 0.4), extra: ({t, f}) => <SandDraw t={t - 99} f={f} flame={false} />}),
  V('v66c', '08.06.1', {set: 'grv', g: 6, nite: 3, fx: macro(P08, '#ff7a30', 0.4), extra: ({t, f}) => <SandDraw t={t} f={f} t0={0.3} dur={2.0} />}),
  V('v67', '08.07.1', {set: 'grv', altar: 0, g: 6, nite: 3, fx: {...P08, glow: {x: 0.75, y: 0.7, r: 0.4, color: '#ff7a30', strength: 1.1}}, cam: cam(1100, 700, 1.2, 1060, 660, 1.4), puppets: [SL('i', IND, 1000, 960, {scale: 1.2, pose: 'point'})], extra: ({f}) => <Pyre x={1560} y={1010} s={0.8} lit={1} f={f} />}),
  V('v68a', '08.08.1', {set: 'akh', g: 6, nite: 2, fx: P08, puppets: [P('p', LAK, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'guard'})], cam: cam(960, 780, 2.4, 960, 760, 2.6)}),
  V('v68b', '08.08.2', {set: 'akh', g: 6, nite: 2, fx: P08, puppets: [P('p', LAK, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', look: -1})], cam: cam(960, 520, 3.0, 960, 520, 3.4)}),
  V('v69a', '08.09.1', {set: 'home', g: 6, nite: 2, fx: flat(P08), cam: cam(960, 700, 1.1, 800, 860, 1.6), extra: ({f, t}) => <Doorstep f={f} cracked={ramp(1.2, 3.0, t)} />}),
  V('v69b', '08.09.2', {set: 'home', g: 6, nite: 2, fx: flat(P08), cam: cam(960, 640, 1.0, 1040, 640, 1.1), puppets: [SL('vb', VIB, 1000, 1000, {scale: 0.95, walk: {dx: 520, dy: 0, t0: 0.2, t1: 2.6}})], extra: ({f}) => <Doorstep f={f} lit={0} diya={false} />}),
  V('v70a', '08.10', {set: 'void', g: 6, nite: 2, fx: macro(P08, '#ff7a30', 0.3), cam: cam(960, 640, 1.0, 960, 640, 1.06),
    extra: ({f}) => <><rect x={-200} y={800} width={2320} height={500} fill="#2a2038" /><rect x={-200} y={792} width={2320} height={20} fill="#4a3a58" />{[440, 700, 960, 1220, 1480].map((x) => <Diya key={x} x={x} y={770} s={1.4} lit={0} f={f} />)}</>}),
  V('v70b', '08.11.1', {set: 'sab', g: 6, nite: 2, fx: macro(P08, '#ff7a30', 0.3), cam: cam(960, 640, 1.0, 960, 660, 1.2),
    extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><Door x={960} y={1000} s={1.8} f={f} /><g transform="translate(960 1000) scale(1.8)"><path d="M-150 0 L-150 -320 Q-150 -440 0 -440 Q150 -440 150 -320 L150 0 Z" fill="#3a2a40" /><path d="M0 0 L0 -440" stroke="#d9a020" strokeWidth={6} />{[-90, 90].map((x) => [-90, -200, -310].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#d9a020" />))}</g></>}),
  V('v70c', '08.11.2', {set: 'sab', g: 6, nite: 2, fx: macro(P08, '#ff7a30', 0.3), cam: cam(960, 660, 1.2, 960, 700, 1.3),
    extra: ({f, t}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><g transform="translate(960 1000) scale(1.8)"><path d="M-150 0 L-150 -320 Q-150 -440 0 -440 Q150 -440 150 -320 L150 0 Z" fill="#3a2a40" /><path d="M0 0 L0 -440" stroke="#d9a020" strokeWidth={6} />{[-90, 90].map((x) => [-90, -200, -310].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#d9a020" />))}</g><Hand x={1040} y={380 + ramp(0, 2.4, t) * 420} s={1.1} rot={188 + 8} /></>}),
  V('v71a', '08.12.1', {set: 'home', g: 6, nite: 2, fx: flat(P08), cam: cam(960, 640, 1.0, 960, 640, 1.08), extra: ({f}) => <><Table y={820} /><Phone x={960} y={600} s={1.5} mode="chat" f={f} /></>}),
  V('v71b', '08.12.2', {set: 'home', g: 6, nite: 2, fx: flat(P08), cam: cam(960, 700, 1.4, 960, 740, 2.2), extra: ({f}) => <><Table y={820} /><Phone x={960} y={600} s={1.5} mode="chat" typing f={f} /></>}),
  V('v72a', '08.13.1', {set: 'grv', g: 6, nite: 3, fx: still(P08), cam: cam(960, 700, 1.0, 960, 700, 1.05), puppets: [SL('vb', VIB, 640, 980, {scale: 0.85}), SL('l', LAK, 800, 990, {scale: 0.85, pose: 'guard'})]}),
  V('v72b', '08.13.2', {set: 'grv', g: 6, nite: 3, fx: {...P08, glow: {x: 0.7, y: 0.65, r: 0.4, color: '#ff7a30', strength: 1.1}}, cam: cam(960, 700, 1.1, 1040, 680, 1.35),
    puppets: [SL('vb', VIB, 560, 980, {scale: 0.85}), SL('l', LAK, 720, 990, {scale: 0.85, pose: 'guard'}), SL('i', IND, 1500, 970, {scale: 1.05, flip: true, pose: 'rest', walk: {dx: -240, dy: 0, t0: 0.4, t1: 3.2}})], extra: ({f}) => <Pyre x={1700} y={1010} s={0.7} lit={1} f={f} />}),
];
void flat; void still; void CU; void LAK; void INDY; void Hand; void Diya; void HAN;

