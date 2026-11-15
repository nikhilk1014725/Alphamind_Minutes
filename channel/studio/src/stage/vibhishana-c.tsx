import React from 'react';
import {ShotDef} from './shots';
import {V, P, SL, CU, cam, ramp, P09, P10, P11, P12a, P12b, P13, flat, still, macro, Fade, Flash, OverNext, SHL3, SHL4, VIB, RAM, LAK, RAV, IND, INDY, COMPS, MINISTER, reuse} from './vibhishana-util';
import {Gate, Arrow, LyingBow, GoldSeat, Particles, HangIcon, Pot} from './props';
import {Fallen, Chariot, Army, AltarClose} from './props2';
import {Torch, Door, Ladle} from '../soft/SoftProps';
import {Glow, SFlame, Banner, Doorstep, Hand, Diya, Pyre, Kalash, Thali, Stairs, TenHeads, LankaCut, Folio, Curl} from '../soft/VibProps';

const CROWN = (x: number, y: number, s: number, rot = 0) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-34 24 L-38 -18 L-18 0 L0 -30 L18 0 L38 -18 L34 24 Z" fill="#f2c23a" /><path d="M0 24 L34 24 L38 -18 L18 0 L0 -30 Z" fill="#d9a020" opacity={0.7} /><circle cx={0} cy={4} r={7} fill="#d8323a" /></g>;
const SKY = (y: number, s: number, dy = 0): ShotDef['puppets'] => [
  SL('c1', COMPS[0], 560, y + 30, {scale: s, pose: 'rest', walk: {dx: 0, dy, t0: 0.2, t1: 2.8}}), SL('c2', COMPS[1], 760, y - 30, {scale: s, pose: 'rest', walk: {dx: 0, dy, t0: 0.2, t1: 2.8}}),
  SL('c3', COMPS[2], 960, y + 20, {scale: s, pose: 'rest', walk: {dx: 0, dy, t0: 0.2, t1: 2.8}}), SL('c4', COMPS[3], 1160, y - 20, {scale: s, pose: 'rest', walk: {dx: 0, dy, t0: 0.2, t1: 2.8}}),
  SL('vb', VIB, 1370, y, {scale: s * 1.1, pose: 'up', walk: {dx: 0, dy, t0: 0.2, t1: 2.8}}),
];
const dark = <rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" />;
const field = (f: number) => <><Fallen x0={0} x1={1920} y={1015} n={16} seed={4} />{[[260, 640, true], [640, 760, false], [1280, 700, true], [1650, 600, false]].map(([x, h, tn], i) => <Banner key={i} x={x as number} y={1030 - (i % 2) * 14} h={h as number} torn={tn as boolean} f={f} sway={0.6} />)}</>;

// Vibhishana film, chapters 9 to 13 (v73 to v107).
export const SHOTS_VC: ShotDef[] = [
  // ---- chapter 9: the uncle facing the fire ----
  reuse('S16', 'v73', '09.01.1', {set: 'grv', g: 5, nite: 2, fx: P09, extra: undefined, shake: 3, puppets: [P('i', IND, 960, 1040, {scale: 1.25, pose: 'rest', mood: 'angry', brow: 1.8, tear: true})]}),
  V('v74a', '09.02.1', {set: 'grv', g: 5, nite: 2, fx: P09, puppets: [P('i', IND, 960, 1040, {scale: 1.25, pose: 'rest', mood: 'angry', brow: 1.8, tear: true})], cam: cam(960, 520, 3.2, 960, 520, 3.5)}),
  V('v74b', '09.02.2', {set: 'grv', g: 5, nite: 2, fx: macro(P09, '#ff5a22', 1.0), cam: cam(960, 640, 1.0, 960, 640, 1.1),
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><rect x={820} y={60} width={280} height={1000} rx={40} fill="#5a3a4e" /><rect x={820} y={60} width={110} height={1000} rx={40} fill="#4a2e40" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M960 ${180 + i * 140} l60 60 l-60 60 l-60 -60 Z`} fill="#8a6a74" opacity={0.7} />)}<rect x={780} y={30} width={360} height={60} rx={26} fill="#d9a020" /></>}),
  V('v74c', '09.03.1', {set: 'grv', g: 5, nite: 2, fx: macro(P09, '#ff5a22', 0.8), cam: cam(960, 640, 1.0, 960, 640, 1.1),
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><path d="M560 120 C300 420 300 700 560 1000" fill="none" stroke="#c9a070" strokeWidth={24} strokeLinecap="round" /><line x1={560} y1={120} x2={900} y2={560} stroke="#f2e2c0" strokeWidth={6} /><line x1={560} y1={1000} x2={900} y2={560} stroke="#f2e2c0" strokeWidth={6} /><Hand x={940} y={620} s={1.3} rot={-60} kind="fist" /></>}),
  V('v75', '09.03.2', {set: 'grv', g: 5, nite: 2, fx: P09, cam: cam(1000, 720, 1.3, 940, 700, 1.45),
    puppets: [P('i', IND, 560, 1120, {scale: 1.7, pose: 'fists', mood: 'angry', brow: 1.8}), P('vb', VIB, 1250, 980, {scale: 1.05, mood: 'sad', pose: 'rest', poseTo: 'heart', poseWin: [2.0, 2.7]})]}),
  V('v76', '09.04.2', {set: 'grv', g: 5, nite: 2, fx: P09, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', look: -0.4})], cam: cam(960, 535, 3.6, 960, 530, 4.3)}),
  V('v77', '09.06.1', {set: 'grv', g: 5, nite: 2, fx: P09, cam: cam(960, 740, 1.4, 960, 760, 1.6), puppets: [P('vb', VIB, 960, 1000, {scale: 1.1, mood: 'sad', pose: 'draw', poseTo: 'rest', poseWin: [1.8, 2.8]})], extra: ({t}) => t > 2.6 ? <LyingBow x={1250} y={1030} r={-5} /> : null}),
  V('v78a', '09.07.1', {set: 'home', g: 6, nite: 2, fx: flat(P09), cam: cam(960, 640, 1.0, 960, 640, 1.06),
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#241a30" /><Glow x={960} y={560} r={520} color="#ffcf70" a={0.35} /><circle cx={960} cy={560} r={210} fill="#f2c23a" /><circle cx={960} cy={560} r={168} fill="#e8b020" /><circle cx={910} cy={510} r={40} fill="#fff" opacity={0.3} /><text x={960} y={610} textAnchor="middle" fontSize={190} fontFamily="Georgia, serif" fontWeight={800} fill="#a87810">₹</text></>}),
  V('v78b', '09.07.2', {set: 'home', g: 6, nite: 2, fx: flat(P09), cam: cam(960, 640, 1.0, 960, 640, 1.06),
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#241a30" /><Glow x={960} y={560} r={520} color="#ffcf70" a={0.3} /><circle cx={960} cy={560} r={230} fill="none" stroke="#f2c23a" strokeWidth={64} /><circle cx={960} cy={560} r={230} fill="none" stroke="#fff2c4" strokeWidth={12} opacity={0.5} strokeDasharray="120 900" /></>}),
  V('v78c', '09.07.2', {dt: 1.7, set: 'home', g: 6, nite: 2, fx: flat(P09), cam: cam(960, 640, 1.0, 960, 640, 1.06), extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><Door x={960} y={1000} s={1.8} f={f} /><g transform="translate(960 640)"><path d="M-70 0 L-70 -70 Q-70 -150 0 -150 Q70 -150 70 -70 L70 0" fill="none" stroke="#c8ccd4" strokeWidth={24} strokeLinecap="round" /><rect x={-100} y={0} width={200} height={150} rx={26} fill="#d9a020" /><circle cx={0} cy={60} r={20} fill="#3a2a10" /></g></>}),
  V('v79a', '09.08.1', {set: 'akh', g: 4.5, nite: 1, fx: {...still(P09), glow: {x: 0.5, y: 0.62, r: 0.7, color: '#ff4a1a', strength: 1.6}, embers: {n: 40, size: 1.1}}, cam: cam(960, 660, 1.0, 960, 640, 1.18), back: () => <LankaCut_ />}),
  V('v79b', '09.08.2', {set: 'akh', g: 4.5, nite: 1, fx: {...still(P09), glow: {x: 0.5, y: 0.55, r: 0.7, color: '#ff4a1a', strength: 1.5}}, cam: cam(960, 640, 1.4, 960, 600, 1.9), puppets: [SL('rv', RAV, 960, 700, {scale: 0.42})], back: () => <LankaCut_ />}),
  V('v80a', '09.09.1', {set: 'grv', g: 5, nite: 2, fx: P09, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', talk: [0, 1.8]})], cam: cam(965, 548, 4.8, 965, 545, 5.1)}),
  V('v80b', '09.09.2', {set: 'grv', g: 5, nite: 2, fx: P09, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'sad', pose: 'rest', talk: [0.2, 3.8]})], cam: cam(960, 520, 3.0, 960, 520, 3.4), back: () => <><GoldSeat x={1500} y={800} w={150} /></>}),
  V('v81a', '09.10.1', {set: 'grv', g: 5, nite: 2, fx: P09, ease: 'whip', cam: cam(960, 640, 1.0, 960, 640, 1.04), extra: ({t}) => <Arrow x0={-300} y0={620} x1={2200} y1={470} k={ramp(0.2, 1.6, t)} />}),
  V('v81b', '09.10.2', {set: 'grv', g: 5, nite: 2, fx: macro(P09, '#ff5a22', 0.6), cam: cam(960, 940, 2.6, 960, 960, 2.8), extra: () => <><g stroke="#2e6a3a" strokeWidth={9} strokeLinecap="round" fill="none">{Array.from({length: 26}).map((_, i) => <path key={i} d={`M${540 + i * 32} 1100 Q${540 + i * 32 + (i % 3 - 1) * 14} 1010 ${540 + i * 32 + (i % 5 - 2) * 12} ${950 + (i % 4) * 14}`} />)}</g><LyingBow x={960} y={1010} r={-5} /></>}),
  V('v81c', '09.11', {set: 'grv', g: 5, nite: 1, fx: {...still(P09), glow: {x: 0.5, y: 0.5, color: '#ffc84a', strength: 0.9}, tone: 'warm'}, cam: cam(960, 700, 1.0, 960, 690, 1.06)}),
  V('v82a', '09.12.1', {set: 'sab', g: 6, nite: 3, fx: still(P09), cam: cam(960, 700, 1.0, 960, 660, 1.2), extra: () => <>{[360, 560, 1360, 1560].map((x) => <GoldSeat key={x} x={x} y={1000} w={160} />)}</>}),
  V('v82b', '09.12.2', {set: 'sab', g: 6, nite: 3, fx: {...still(P09), glow: {color: '#c02a2a', strength: 0.8}, tone: {color: '#a01010', a: 0.28}}, cam: cam(960, 700, 1.0, 960, 660, 1.12), puppets: [SL('rv', RAV, 960, 1090, {scale: 1.45})], back: ({f}) => <TenHeads f={f} y={340} s={1.1} />}),

  // ---- chapter 10: the day he feared ----
  V('v85a', '10.01', {set: 'akh', g: 4, nite: 1, fx: P10, cam: cam(960, 640, 1.0, 960, 640, 1.06), ease: 'whip',
    extra: ({f, t}) => <><Chariot x={1500} y={930} s={0.9} f={f} yoked /><Arrow x0={-200} y0={380} x1={1500} y1={760} k={ramp(0.1, 1.3, t)} />{t < 0.15 && null}</>, screen: ({t}) => <Flash a={0.8 * (1 - ramp(1.1, 1.2, t)) * ramp(1.05, 1.06, t)} />}),
  V('v85b', '10.01', {dt: 3.4, set: 'akh', g: 4, nite: 1, fx: macro(P10, '#e0502a', 0.8), cam: cam(960, 660, 1.0, 960, 640, 1.06),
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#2a1a22" /><path d="M200 780 C500 700 700 700 920 780" stroke="#c9a070" strokeWidth={14} fill="none" /><path d="M200 880 C500 800 700 800 920 880" stroke="#c9a070" strokeWidth={14} fill="none" /><Hand x={980} y={720} s={1.4} rot={-70} kind="fist" /></>}),
  V('v86', '10.02', {set: 'akh', g: 4, nite: 2, fx: {...still(P10), glow: {x: 0.5, y: 0.7, color: '#e0502a', strength: 0.8}}, cam: cam(960, 700, 1.0, 960, 680, 1.12),
    extra: ({f, t}) => <><g style={{filter: 'brightness(0)'}}><g transform="rotate(-20 960 960)"><Chariot x={840} y={960} s={0.9} f={f} yoked={false} /></g></g><g transform={`translate(${1250 + ramp(0.8, 3.2, t) * 220} 980)`}>{CROWN(0, 0, 1.4 - ramp(2.8, 3.4, t) * 0.0, ramp(0.8, 3.2, t) * 700)}</g><Particles kind="grain" x={1400} y={1000} w={300} t={t} n={18} seed={4} drop={-120} /></>,
    screen: ({t}) => <Fade a={1 - ramp(0.45, 0.6, t)} />}),
  V('v87a', '10.03', {set: 'grv', altar: 0.3, g: 4, nite: 2, fx: macro(P10, '#e0502a', 0.5), cam: cam(960, 580, 1.0, 980, 560, 1.12), extra: ({f, t}) => <Folio3 f={f} t={t} off={0} />}),
  V('v87b', '10.03', {dt: 4.0, set: 'grv', altar: 0.3, g: 4, nite: 2, fx: macro(P10, '#e0502a', 0.5), cam: cam(900, 500, 1.7, 1000, 520, 1.9), extra: ({f, t}) => <Folio3 f={f} t={t} off={4.0} />}),
  V('v87c', '10.04', {set: 'grv', altar: 0.3, g: 4, nite: 2, fx: macro(P10, '#e0502a', 0.5), cam: cam(960, 580, 1.0, 980, 560, 1.1), extra: ({f, t}) => <Folio3 f={f} t={t} off={6.5} />}),
  V('v88', '10.05.1', {set: 'akh', g: 4, nite: 2, fx: still(P10), cam: cam(500, 700, 1.0, 1100, 680, 1.0), puppets: [SL('vb', VIB, -200, 960, {scale: 0.95, walk: {dx: 1500, dy: 0, t0: 0, t1: 4.2}})],
    extra: ({f, t}) => <><Fallen x0={0} x1={1920} y={1020} n={14} seed={5} /><Torch x={-120 + ramp(0, 4.2, t) * 1500} y={760} f={f} s={0.8} /></>}),

  // ---- chapter 11: why do you lie in the dust ----
  V('v89a', '11.01', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: macro(P11, '#c07a3a', 0.4), cam: cam(960, 640, 1.0, 960, 640, 1.06), extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#3a3040" /><Hand x={960} y={820} s={2.2} rot={90} kind="palm" skin="#7a4a32" /></>}),
  V('v89b', '11.02.1', {set: 'akh', g: 5, nite: 1, fx: macro(P11, '#c07a3a', 0.4), cam: cam(960, 700, 1.1, 960, 720, 1.3), extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#3a3040" /><ellipse cx={960} cy={900} rx={700} ry={120} fill="#5a4a50" />{CROWN(960, 800, 3.6, 12)}</>}),
  V('v89c', '11.02.2', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P11, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'sad', pose: 'rest', tear: true})], cam: cam(960, 540, 3.0, 960, 530, 3.6)}),
  V('v90', '11.04.1', {set: 'akh', g: 5, nite: 1, fx: still(P11), cam: cam(700, 700, 1.2, 1300, 690, 1.2),
    extra: ({f, t}) => <>{[0, 1, 2, 3, 4].map((i) => { const x = 280 + i * 340, on = 0.5 + i * 1.5, fire = ramp(on, on + 0.4, t) * (i === 4 ? 1 : 1 - ramp(on + 1.2, on + 2.0, t) * 0.8); return <g key={i}><g style={{filter: 'brightness(0)'}}><Chariot x={x} y={900} s={0.62} f={f} yoked={false} /></g>{fire > 0 && <g transform={`translate(${x} ${790})`}><Glow x={0} y={-40} r={200 * fire} color="#ff7a30" a={0.5} />{[-50, 0, 50].map((dx, j) => <g key={j} transform={`translate(${dx} 0)`}><SFlame s={1.6 * fire} f={f} seed={j} /></g>)}</g>}</g>; })}</>}),
  V('v91a', '11.04.2', {set: 'akh', g: 5, nite: 1, fx: still(P11), cam: cam(960, 760, 1.4, 960, 760, 1.5), extra: ({f, t}) => <><g style={{filter: 'brightness(0)'}}><Chariot x={960} y={900} s={0.9} f={f} yoked={false} /></g><g transform="translate(960 730)">{[-70, 0, 70].map((dx, j) => <g key={j} transform={`translate(${dx} 0)`}><SFlame s={2.2 * (1 - ramp(0, 1.9, t) * 0.8)} f={f} seed={j} /></g>)}</g></>}),
  V('v91b', '11.05.1', {set: 'void', g: 5, nite: 1, fx: macro(P11, '#c07a3a', 0.6), cam: cam(960, 700, 1.4, 960, 640, 1.6), extra: ({f, t}) => <><Diya x={960} y={880} s={2.2} lit={1 - ramp(1.5, 1.8, t)} f={f} /><g opacity={ramp(1.6, 2.0, t)}><Curl_ x={960} y={760} f={f} /></g></>}),
  V('v91c', '11.05.2', {set: 'void', g: 5, nite: 1, fx: macro(P11, '#8a96a8', 0.5), cam: cam(960, 600, 1.0, 960, 520, 1.05), extra: ({t}) => <><circle cx={1000} cy={300} r={96} fill="#f4efc8" /><g transform={`translate(${520 + ramp(0, 2.6, t) * 400} 300)`}><ellipse cx={0} cy={0} rx={380} ry={90} fill="#2a2038" /><circle cx={-120} cy={-50} r={90} fill="#2a2038" /><circle cx={60} cy={-70} r={110} fill="#2a2038" /></g></>}),
  V('v91d', '11.06', {set: 'sab', g: 5, nite: 2, fx: macro(P11, '#c07a3a', 0.6), cam: cam(960, 700, 1.1, 960, 680, 1.2), extra: ({f, t}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><AltarClose f={f} size={0.55} /><Ladle t={t} f={f} freeze={2.4} drop={99} gone={99} /></>}),
  V('v91e', '11.06', {dt: 3.2, set: 'grv', altar: 0.3, g: 5, nite: 2, fx: macro(P11, '#c07a3a', 0.5), cam: cam(960, 640, 1.0, 960, 640, 1.08), extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><HangIcon x={760} y={560} icon="scroll" a={1} f={f} s={2.4} topY={-300} /><HangIcon x={1160} y={560} icon="flame" a={1} f={f} s={2.4} topY={-300} lit={0.4} /></>}),
  V('v92a', '11.07.1', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P11, cam: cam(960, 760, 1.4, 960, 740, 1.55), puppets: [P('r', RAM, 960, 1040, {scale: 1.1, mood: 'sad', pose: 'rest', lean: 14, head: 14})], extra: () => <LyingBow x={1250} y={1040} r={-4} />}),
  V('v92b', '11.07.2', {set: 'akh', g: 4, nite: 2, fx: still(P11), cam: cam(960, 700, 1.0, 960, 690, 1.06), extra: ({f}) => <g transform="rotate(14 960 1000)"><Banner x={900} y={1030} h={680} torn f={f} sway={0.3} /></g>}),
  V('v92c', '11.08.1', {set: 'sab', g: 5, nite: 1, fx: P11, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'namaste', mood: 'sad'})], cam: cam(960, 660, 3.4, 960, 650, 3.8)}),
  V('v92d', '11.08.2', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P11, cam: cam(960, 780, 1.6, 960, 680, 1.0), extra: ({f}) => <Pyre x={960} y={900} s={0.7} lit={0} f={f} />}),

  // ---- chapter 12: the killer who called him his own ----
  V('v93', '12.01.1', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P12a, puppets: [P('p', RAM, 800, 1040, {scale: 1.2, mood: 'calm', pose: 'rest'})], cam: cam(1000, 580, 1.9, 1000, 570, 2.1), extra: ({f}) => <><rect x={1230} y={870} width={90} height={300} rx={20} fill="#5a3a28" /><Diya x={1275} y={840} s={1.2} f={f} /></>}),
  V('v94', '12.02', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P12a, shloka: SHL3, cam: cam(960, 700, 1.0, 960, 690, 1.05), extra: ({f}) => <><Pyre x={1400} y={800} s={0.3} lit={0} f={f} /><Diya x={520} y={980} s={2.0} f={f} /></>}),
  V('v95', '12.03', {dt: -2.2, set: 'void', g: 5, nite: 1, fx: macro(P12a, '#ff9a3a', 0.9), cam: cam(700, 800, 2.0, 700, 800, 2.05), extra: ({f}) => <Diya x={520} y={960} s={2.3} f={f} />}),
  V('v96a', '12.04.1', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P12a, puppets: [P('r', RAM, 860, 1040, {scale: 1.15, mood: 'calm', pose: 'point'})], cam: cam(1000, 740, 1.6, 1040, 740, 1.7)}),
  V('v96b', '12.04.2', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P12a, cam: cam(960, 700, 1.0, 960, 700, 1.08), extra: ({f}) => <Pyre x={960} y={950} s={0.7} lit={0} f={f} />}),
  V('v96c', '12.05', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P12a, puppets: [P('p', RAM, 960, 1040, {scale: 1.2, mood: 'sad', pose: 'rest', head: 14})], cam: cam(960, 540, 2.8, 960, 530, 3.3)}),
  V('v97a', '12.06.1', {set: 'riv', dawn: 0, g: 5, nite: 1, fx: P12a, cam: cam(960, 760, 1.2, 1000, 740, 1.35), puppets: [P('r', RAM, 660, 1030, {scale: 0.95, mood: 'calm', pose: 'namaste'}), P('vb', VIB, 1000, 1040, {scale: 0.95, mood: 'sad', pose: 'rest'})], extra: ({f}) => <Pyre x={1560} y={1010} s={0.5} lit={0} f={f} />}),
  V('v97b', '12.07', {set: 'akh', g: 5, nite: 2, fx: still(P12a), puppets: [SL('vb', VIB, 930, 990, {scale: 0.95, pose: 'point'})], cam: cam(1100, 700, 1.3, 1100, 690, 1.45),
    extra: ({f, t}) => <><Pyre x={1380} y={970} s={0.62} lit={ramp(1.0, 3.0, t)} f={f} /><g transform="translate(1240 640) rotate(-62)"><rect x={-7} y={0} width={14} height={170} rx={7} fill="#6a4a30" /><g transform="translate(0 -4)"><SFlame s={1.1} f={f} /></g></g></>}),
  V('v98a', '12.08.1', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(960, 780, 1.2, 960, 640, 1.0), back: ({f}) => <><Gate x={960} y={880} light={0.9} /></>,
    extra: ({f}) => <><Kalash x={400} y={1020} s={0.8} />{[640, 760, 880, 1040, 1160, 1280].map((x) => <Diya key={x} x={x} y={1040} s={0.4} f={f} />)}</>}),
  V('v98b', '12.08.2', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(1000, 700, 1.3, 1000, 680, 1.4), puppets: [P('l', LAK, 1050, 1030, {scale: 1.0, mood: 'smile', pose: 'rest'})], back: () => <Gate x={800} y={900} light={0.9} />}),
  V('v99a', '12.09.1', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(1000, 600, 1.4, 1000, 560, 1.5), extra: () => <Kalash x={1000} y={1030} s={1.4} />}),
  V('v99b', '12.09.2', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(900, 900, 1.2, 1300, 520, 1.2), extra: ({f}) => <Stairs x={300} y={1040} f={f} steps={10} />}),
  V('v99c', '12.10.1', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(960, 700, 1.2, 960, 680, 1.35), puppets: [P('vb', VIB, 960, 1040, {scale: 1.1, mood: 'smile', pose: 'rest'})], extra: ({t}) => <><Pot x={1010} y={300} s={3.4} tilt={ramp(0, 1.5, t) * 38} pour={ramp(0.4, 1.4, t)} /><Particles kind="rain" x={900} y={300} w={140} t={t} n={24} seed={6} drop={420} /></>}),
  V('v99d', '12.10.2', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(960, 700, 1.0, 960, 680, 1.06), extra: ({f}) => <><Army x0={80} x1={900} y={1030} n={5} seed={21} f={f} kind="rak" scale={1.1} /><Army x0={1020} x1={1840} y={1030} n={5} seed={25} f={f} kind="vanar" scale={1.1} /></>}),
  V('v100a', '12.11', {set: 'akh', g: 2, nite: 0, fx: P12b, cam: cam(960, 760, 1.5, 960, 740, 1.6), puppets: COMPS.map((c, i) => P('c' + i, c, 640 + i * 210, 1010, {scale: 0.95, mood: 'smile', pose: 'rest', flip: i > 1})), extra: ({t}) => <Particles kind="petals" x={960} y={80} w={1200} t={t} n={40} seed={3} drop={1000} />}),
  V('v100b', '12.12', {set: 'akh', g: 2, nite: 0, fx: macro(P12b, '#ffc84a', 0.9), cam: cam(960, 700, 1.0, 960, 700, 1.1), extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#3a2a30" /><Thali x={960} y={760} s={1.5} f={f} /><Hand x={380} y={780} s={1.2} rot={80} /><Hand x={1540} y={780} s={1.2} rot={-80} /></>}),
  V('v100c', '12.13', {g: 4.5, nite: 2, fx: still(P13), cam: cam(960, 540, 1.3, 960, 560, 1.0)}),

  // ---- chapter 13: who is the traitor ----
  V('v101a', '13.01', {g: 4.5, nite: 2, fx: still(P13), cam: cam(960, 540, 1.3, 960, 560, 1.0), puppets: SKY(420, 0.55, 240)}),
  V('v101b', '13.02.1', {set: 'void', g: 5, nite: 0, fx: macro(P13, '#ff8a2e', 0.7), cam: cam(960, 640, 1.0, 960, 630, 1.06),
    extra: ({f, t}) => <><rect x={-200} y={800} width={2320} height={500} fill="#2a2038" /><rect x={-200} y={792} width={2320} height={20} fill="#4a3a58" />
      {[0, 1, 2, 3, 4].map((i) => <Diya key={i} x={500 + i * 230} y={770} s={1.1} lit={1 - 0.6 * Math.exp(-Math.pow((t - (2.04 + i * 0.6)) / 0.1, 2))} f={f} />)}
      <g opacity={ramp(5.3, 5.7, t)}><Diya x={1700} y={770} s={1.4} f={f} /></g></>}),
  V('v101c', '13.02.3', {set: 'void', g: 5, nite: 0, fx: macro(P13, '#ff8a2e', 1.0), cam: cam(700, 800, 2.0, 700, 820, 2.6), extra: ({f}) => <Diya x={520} y={960} s={2.3} f={f} />}),
  V('v102a', '13.03.1', {set: 'sab', g: 6, nite: 2, fx: P13, cam: cam(900, 700, 1.2, 1200, 700, 1.2), puppets: [SL('vb', VIB, 700, 1000, {scale: 1.0, pose: 'plead', walk: {dx: 520, dy: 0, t0: 0.1, t1: 2.5}})],
    extra: ({f, t}) => { const k = ramp(0.1, 2.5, t), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; return <Diya x={700 + 520 * e + 150} y={760} s={0.5} f={f} />; }}),
  V('v102b', '13.03.2', {set: 'sab', g: 6, nite: 3, fx: still(P13), cam: cam(960, 780, 1.1, 960, 760, 1.2), puppets: [-2, -1, 1, 2].map((i) => SL('m' + i, MINISTER, 960 + i * 230, 990, {scale: 0.9, head: 18})).concat(SL('vb', VIB, 1650, 960, {scale: 0.6}))}),
  V('v102c', '13.04', {set: 'riv', dawn: 0, g: 6, nite: 1, fx: P13, puppets: [P('p', VIB, 860, 1040, {scale: 1.2, pose: 'namaste', mood: 'sad'})], cam: cam(960, 560, 2.4, 960, 550, 2.8), extra: ({f}) => <Pyre x={1500} y={1020} s={0.6} lit={1} f={f} />}),
  V('v103a', '13.05', {set: 'sab', g: 6, nite: 2, fx: still(P13), cam: cam(960, 700, 1.0, 960, 700, 1.04), back: () => <rect x={200} y={140} width={1520} height={900} fill="#e8c8a8" opacity={0.55} />, puppets: [SL('a', VIB, 560, 1010, {scale: 1.5, walk: {dx: -160, dy: 0, t0: 0.1, t1: 1.6}}), SL('b', INDY, 1300, 1010, {scale: 1.5})]}),
  V('v103b', '13.06.1', {set: 'sab', g: 6, nite: 2, fx: still(P13), cam: cam(960, 700, 1.0, 960, 700, 1.04), back: () => <rect x={200} y={140} width={1520} height={900} fill="#e8c8a8" opacity={0.55} />, extra: ({t}) => <g transform={`translate(960 800) rotate(${ramp(0, 1.2, t) * 7} 0 200)`} fill="#241420"><rect x={-260} y={-160} width={520} height={360} rx={12} /><path d="M-310 -160 L0 -400 L310 -160 Z" /></g>}),
  V('v103c', '13.06.2', {set: 'sab', g: 6, nite: 2, fx: still(P13), cam: cam(960, 700, 1.0, 960, 700, 1.04), back: () => <rect x={200} y={140} width={1520} height={900} fill="#e8c8a8" opacity={0.55} />, puppets: [SL('m', MINISTER, 960, 1000, {scale: 0.55})], extra: () => <g transform={`translate(960 800) rotate(7 0 200)`} fill="#241420" opacity={0.85}><path d="M-260 -160 H-60 V-40 H60 V-160 H260 V200 H-260 Z" /><path d="M-310 -160 L0 -400 L310 -160 Z" /></g>}),

  // ---- chapter 10 (first shots) ----
  V('v83', '09.13.1', {set: 'akh', g: 4.8, nite: 2.6, fx: P10, cam: cam(960, 640, 1.0, 960, 630, 1.1), extra: ({f}) => field(f)}),
  V('v84', '09.13.2', {set: 'akh', g: 4.8, nite: 2.6, fx: P10, cam: cam(960, 630, 1.1, 960, 620, 1.2), extra: ({f}) => field(f)}),

  // ---- chapter 13: the doorstep again, the echo, the end rhyme ----
  V('v104a', '13.07.1', {set: 'home', g: 5, nite: 1, fx: flat(P13), cam: cam(960, 640, 1.0, 960, 650, 1.06), extra: ({f}) => <Doorstep f={f} lit={1} />}),
  V('v104b', '13.07.2', {set: 'home', g: 5, nite: 1, fx: flat(P13), cam: cam(780, 760, 1.5, 770, 790, 1.8),
    extra: ({f, t}) => <><Doorstep f={f} lit={1} /><Hand x={765} y={500 + ramp(0.3, 3, t) * 70} s={1.2} rot={186} /></>}),
  V('v105', '13.09', {set: 'home', g: 5, nite: 1, fx: P13, shloka: SHL4, cam: cam(900, 850, 2.4, 960, 640, 1.0),
    extra: ({f}) => <Doorstep f={f} lit={1} />}),
  V('v106', '13.10.1', {set: 'akh', g: 4.4, nite: 1.5, fx: still(P13), cam: cam(960, 640, 1.0, 960, 600, 1.02),
    puppets: [P('c1', COMPS[0], 560, 1000, {scale: 0.8, mood: 'smile'}), P('c2', COMPS[1], 760, 970, {scale: 0.8, mood: 'smile'}), P('c3', COMPS[2], 1160, 970, {scale: 0.8, mood: 'smile'}), P('c4', COMPS[3], 1360, 1000, {scale: 0.8, mood: 'smile'}), P('vb', VIB, 960, 1010, {scale: 0.9, mood: 'smile', pose: 'namaste'})],
    back: () => <Gate x={960} y={760} light={0.8} />, extra: ({f}) => <Diya x={440} y={1030} s={1.2} f={f} />}),
  // ---- the tease and the last image ----
  V('v107a', '13.11.1', {set: 'void', g: 5, nite: 2, fx: macro(P13, '#ffc84a', 0.5), cam: cam(960, 640, 1.0, 960, 640, 1.04), extra: ({t}) => <><Glow x={1100} y={500} r={420} color="#ffd98a" a={0.5} /><g transform="translate(1100 500) rotate(-12) scale(2.6)"><line x1={-120} y1={0} x2={60} y2={0} stroke="#f2e2c0" strokeWidth={7} /><path d="M70 0 L40 -14 L40 14 Z" fill="#fff2c4" /><path d="M-120 0 L-150 -16 M-120 0 L-150 16 M-100 0 L-126 -14 M-100 0 L-126 14" stroke="#d8323a" strokeWidth={6} /></g>{t < 0 && null}</>}),
  V('v107b', '13.11.2', {set: 'void', g: 5, nite: 2, fx: macro(P13, '#c02a2a', 0.5), cam: cam(960, 640, 1.0, 960, 640, 1.04), extra: ({f, t}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#241a34" opacity={0.7} /><TenHeads f={f} y={560} s={1.0} n={Math.floor(ramp(0.1, 1.3, t) * 10)} /></>}),
  V('v107c', '13.11.2', {dt: 1.4, g: 4.5, nite: 2, fx: still(P13), cam: cam(700, 800, 2.0, 700, 800, 2.05), extra: ({f}) => <Diya x={520} y={960} s={2.3} f={f} />,
    screen: ({t, T}) => <><OverNext k={ramp(T - 1.0, T - 0.6, t)} /><Fade a={ramp(T - 0.5, T, t)} /></>}),
];
function LankaCut_() { return <LankaCut y={720} alpha={1} color="#0a0610" s={1.15} />; }
function Folio3({f, t, off}: {f: number; t: number; off: number}) { const tt = t + off; return <Folio t={tt} t0={0.4} dur={5.8} lift={ramp(6.6, 7.0, tt)} f={f} />; }
function Curl_({x, y, f}: {x: number; y: number; f: number}) { return <Curl x={x} y={y} h={420} f={f} color="#8a8296" w={10} a={0.7} />; }

