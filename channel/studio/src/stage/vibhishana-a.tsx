import React from 'react';
import {ShotDef} from './shots';
import {V2_SCALE} from './v2-adapter';
import {V, P, SL, CU, cam, ramp, P01, P02, P03, P04, P04h, still, flat, macro, OverQ, Fade, SHL1A, SHL1B, VIB, RAM, SUGV, INDY, COMPS, MINISTER, RAV, YOUTH, HAN, SIT, reuse} from './vibhishana-util';
import {LyingBow, Gate, HangIcon, GoldSeat, Pot, Particles} from './props';
import {Army, AltarClose} from './props2';
import {Torch, Ladle, Door} from '../soft/SoftProps';
import {Glow, SFlame, TenHeads, Diya, Mace, RaisedTrees, Spears, SandDraw, Pyre, Phone, Chappals, Doorstep, HandV2, Split, Gopuram, Birds, Eye, Folio, PoisonCup, Platter, Bag, Curl, Balcony, Stairs, Table} from '../soft/VibProps';

// Vibhishana film, chapters 1 to 4 (v01 to v34). Ids follow the plan (v03a, v03b = stages). `at` = line id, `dt` = seconds after the line start.
// The five who hang in the sky: Vibhishana (right, raised hand with the mace) and four companions, black cut-outs.
const SKY = (y: number, s: number, dx = 0): ShotDef['puppets'] => [
  SL('c1', COMPS[0], 560 + dx, y + 30, {scale: s, pose: 'rest'}), SL('c2', COMPS[1], 760 + dx, y - 30, {scale: s, pose: 'rest'}),
  SL('c3', COMPS[2], 960 + dx, y + 20, {scale: s, pose: 'rest'}), SL('c4', COMPS[3], 1160 + dx, y - 20, {scale: s, pose: 'rest'}),
  SL('vb', VIB, 1370 + dx, y, {scale: s * 1.1, pose: 'up'}),
];
// fix4 (2026-11-16): the mace grip sits in the v2 figure's fist. The v2 figure (stand-low, the pose the sky shots use) has its fist at (82, -238) in figure units, scaled by puppet scale x V2_SCALE.
const skyMace = (y: number, s: number, dx = 0) => { const k = s * 1.1 * V2_SCALE; return <Mace x={1370 + dx + 82 * k} y={y - 238 * k} s={s * 1.2 * V2_SCALE} rot={18} />; };

export const SHOTS_VA: ShotDef[] = [
  // ---- chapter 1: the chant, five shadows, three promises, the question ----
  V('v01', '01.00a', {g: 4.5, nite: 2, cam: cam(700, 800, 2.0, 960, 580, 1.0), fx: {...P01, glow: {color: '#ff8a2e', strength: 1.1, x: 0.32, y: 0.64}}, shloka: SHL1A,
    extra: ({f}) => <Diya x={520} y={960} s={2.3} f={f} />, screen: ({t}) => <OverQ k={ramp(0.3, 0.9, t)} />}),
  V('v02', '01.00a', {dt: 9.65, g: 4.5, nite: 2, cam: cam(960, 320, 2.3, 960, 330, 2.7), fx: P01, shloka: SHL1B,
    puppets: [SL('b1', INDY, 640, 640, {scale: 0.42}), SL('b2', INDY, 800, 610, {scale: 0.4}), SL('b3', INDY, 1120, 610, {scale: 0.4}), SL('b4', INDY, 1280, 640, {scale: 0.42}),
      P('vb', VIB, 960, 850, {scale: 1.15, pose: 'namaste', mood: 'calm', gaze: true})],
    extra: ({f}) => <><Glow x={960} y={560} r={560} color="#ffb860" a={0.3} /><Diya x={620} y={560} s={0.9} f={f} /></>, screen: ({t}) => <OverQ k={1 - ramp(5.35, 5.9, t)} />}),
  V('v03a', '01.00b', {g: 4.5, nite: 2, puppets: SKY(500, 0.55), cam: cam(960, 540, 1.3, 960, 560, 1.0), fx: still(P01), extra: () => skyMace(500, 0.55)}),
  V('v03b', '01.00c.1', {g: 4.5, nite: 2, puppets: SKY(300, 0.45), cam: cam(960, 900, 1.25, 960, 560, 1.0), fx: still(P01),
    extra: ({f}) => <><Army x0={-60} x1={1980} y={1010} n={9} seed={3} f={f} kind="vanar" scale={0.95} /><RaisedTrees x0={140} x1={1780} y={1000} n={6} f={f} seed={5} scale={0.8} /><Torch x={300} y={800} f={f} s={0.9} />{skyMace(300, 0.45)}</>}),
  V('v04a', '01.00c.2', {g: 4.5, nite: 2, fx: P01, puppets: [P('p', SUGV, 960, 1040, {scale: 1.2, pose: 'rest', mood: 'angry', head: -10})], cam: cam(960, 520, 3.0, 960, 520, 3.4), shake: 3}),
  V('v04b', '01.00d.1', {g: 4.5, nite: 2, fx: P01, puppets: [P('p', VIB, 960, 850, {scale: 1.15, mood: 'calm', pose: 'rest'})], cam: cam(960, 330, 2.5, 960, 335, 2.8)}),
  V('v04c', '01.00d.2', {g: 4.5, nite: 2, fx: still(P01), puppets: [P('p', VIB, 960, 850, {scale: 1.15, mood: 'calm', pose: 'namaste'})], cam: cam(960, 440, 2.6, 960, 450, 3.0)}),
  V('v05', '01.00e', {set: 'void', g: 4, nite: 0, fx: macro(P01, '#ff8a2e', 0.7), cam: cam(960, 600, 1.0, 960, 590, 1.08),
    extra: ({f, t}) => <><rect x={-200} y={800} width={2320} height={500} fill="#2a2038" /><rect x={-200} y={792} width={2320} height={20} fill="#4a3a58" />
      {[600, 960, 1320].map((x, i) => <Diya key={x} x={x} y={770} s={1.6} lit={ramp(0.25 + i * 1.1, 0.5 + i * 1.1, t)} f={f} />)}</>}),
  V('v06', '01.00f', {set: 'riv', dawn: 1, g: 3, nite: 0, fx: {...P01, glow: {color: '#ffc84a', strength: 1.1}}, cam: cam(960, 620, 2.0, 960, 590, 2.3),
    puppets: [P('r', RAM, 960, 1040, {scale: 1.15, pose: 'open', mood: 'calm'})], extra: () => <LyingBow x={620} y={1050} r={-4} />}),
  V('v07', '01.00g', {set: 'grv', g: 5, nite: 2, fx: macro(P01, '#ff8a2e', 0.6), extra: ({t, f}) => <SandDraw t={t} f={f} />}),
  V('v08', '01.00h', {g: 5, nite: 2, fx: still(P01), puppets: [SL('vb', VIB, 930, 990, {scale: 0.95, pose: 'point'})], cam: cam(1100, 700, 1.3, 1100, 690, 1.45),
    extra: ({f, t}) => <><Pyre x={1380} y={970} s={0.62} lit={ramp(2.4, 4.4, t)} f={f} />
      <g transform="translate(1240 640) rotate(-62)"><rect x={-7} y={0} width={14} height={170} rx={7} fill="#6a4a30" /><g transform="translate(0 -4)"><SFlame s={1.1} f={f} /></g></g></>}),
  V('v09', '01.00i.1', {set: 'home', g: 6, nite: 2, fx: flat(P01), cam: cam(960, 620, 1.05, 960, 640, 1.2),
    extra: ({f, t}) => <><Doorstep f={f} lit={0} diya={false} /><Phone x={640} y={1000} s={0.4} rot={74} mode="lit" f={f} /><Chappals x={1250} y={1010} s={0.9} />{t > 2.1 && <HandV2 x={1165 + (1 - ramp(2.1, 2.6, t)) * 60} y={640} s={0.9} rot={-8} />}</>}),
  V('v10', '01.00j.1', {set: 'void', g: 5, nite: 2, fx: macro(P01, '#ff8a2e', 0.5), cam: cam(960, 600, 1.0, 960, 600, 1.05), extra: ({f}) => <Split f={f} />}),
  V('v11a', '01.00k', {g: 4.5, nite: 2, puppets: SKY(480, 0.5), cam: cam(960, 580, 1.0, 960, 500, 0.82), fx: still(P01),
    extra: ({f}) => <><Army x0={-200} x1={2100} y={1010} n={11} seed={7} f={f} kind="vanar" scale={0.9} />{skyMace(480, 0.5)}</>}),
  V('v11b', '01.00l', {set: 'sab', g: 6, nite: 3, fx: {...P02, embers: {n: 10}}, cam: cam(960, 700, 1.0, 960, 640, 1.15),
    back: ({f}) => <><Gate x={960} y={860} light={0.5} /><Torch x={380} y={640} f={f} /><Torch x={1540} y={640} f={f} /></>}),

  // ---- chapter 2: the court, one sentence five times, the dinner table ----
  V('v12a', '02.01.1', {set: 'sab', g: 5, nite: 1, fx: P02, cam: cam(960, 470, 1.0, 960, 460, 1.1),
    puppets: [SL('rv', RAV, 960, 730, {scale: 0.75}), SL('m1', MINISTER, 300, 960, {scale: 0.8, pose: 'up'}), SL('m2', MINISTER, 540, 990, {scale: 0.85, pose: 'cheer'}), SL('m3', MINISTER, 1380, 990, {scale: 0.85, pose: 'up'}), SL('m4', MINISTER, 1620, 960, {scale: 0.8, pose: 'cheer'})]}),
  V('v12b', '02.02.1', {set: 'sab', g: 5, nite: 1, fx: P02, cam: cam(960, 720, 1.5, 960, 650, 1.9),
    puppets: [SL('m1', MINISTER, 560, 1010, {scale: 1.0}), SL('m2', MINISTER, 1360, 1010, {scale: 1.0}), P('vb', VIB, 960, 1020, {scale: 1.0, mood: 'calm', pose: 'rest', walk: {dx: 0, dy: -30, t0: 0.2, t1: 1.6}})]}),
  CU('v13a', '02.02.2', VIB, {set: 'sab', g: 5, nite: 1, fx: P02, p: {mood: 'calm', pose: 'rest'}, extra: () => <Glow x={1100} y={560} r={360} color="#ffb860" a={0.3} />}),
  V('v13b', '02.03', {set: 'sab', g: 5, nite: 1, fx: macro(P02, '#ff7a30', 0.6), cam: cam(960, 600, 1.0, 960, 620, 1.1),
    extra: ({t}) => <><rect x={-200} y={-100} width={2320} height={1400} fill="#1c1428" opacity={0.3} /><Spears x0={300} x1={1620} y={900} n={7} k={ramp(0.4, 3.0, t)} /><HandV2 x={960} y={110 + ramp(0.2, 2.6, t) * 60} s={1.6} rot={180} /></>}),

  V('v14a', '02.04.1', {set: 'sab', g: 5, nite: 1, fx: P02, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'namaste', mood: 'calm'})], cam: cam(960, 660, 3.4, 960, 650, 3.8)}),
  V('v14b', '02.04.2', {set: 'sab', g: 5, nite: 1, fx: still(P02), puppets: [SL('rv', RAV, 960, 790, {scale: 0.95})], cam: cam(960, 700, 1.1, 960, 660, 1.3)}),
  V('v15a', '02.05.1', {set: 'riv', dawn: 0, g: 6, nite: 1, fx: still(P02), cam: cam(960, 620, 1.0, 960, 520, 1.05),
    puppets: [SL('hn', HAN, 160, 640, {scale: 0.28, pose: 'up', walk: {dx: 1500, dy: -140, t0: 0.1, t1: 2.0}})]}),
  V('v15b', '02.05.2', {set: 'sab', g: 5, nite: 1, fx: P02, cam: cam(1000, 700, 1.4, 980, 690, 1.55), puppets: [SL('mn', MINISTER, 760, 1010, {scale: 1.0, head: 20, pose: 'rest'})],
    extra: ({f}) => <><Torch x={1280} y={720} f={f} s={1.5} /><Glow x={1280} y={700} r={420} color="#ffb860" a={0.4} /></>}),
  V('v15c', '02.06', {set: 'riv', dawn: 0, g: 6, nite: 1, fx: macro(P02, '#ff7a30', 0.4), cam: cam(960, 940, 2.6, 960, 960, 2.8),
    extra: () => <><g stroke="#3a7a4a" strokeWidth={9} strokeLinecap="round" fill="none">{Array.from({length: 26}).map((_, i) => <path key={i} d={`M${560 + i * 30} 1100 Q${560 + i * 30 + (i % 3 - 1) * 14} 1010 ${560 + i * 30 + (i % 5 - 2) * 12} ${950 + (i % 4) * 14}`} />)}</g><LyingBow x={960} y={1010} r={-3} /></>}),
  V('v16a', '02.07.1', {set: 'void', g: 5, nite: 1, fx: macro(P02, '#ff7a30', 0.9), cam: cam(960, 640, 1.5, 960, 600, 1.9),
    extra: ({f, t}) => <Diya x={960} y={820} s={2.6} lit={1 - 0.55 * [2.9, 4.37, 4.77, 5.18, 5.9].reduce((a, ti) => a + Math.exp(-Math.pow((t - ti) / 0.1, 2)), 0)} f={f} />}),
  V('v16b', '02.08.2', {dt: 0.85, set: 'grv', altar: 0, g: 5, nite: 2, fx: macro(P02, '#ff7a30', 0.3), cam: cam(1000, 700, 1.3, 960, 690, 1.45),
    puppets: [SL('st', SIT, 800, 960, {scale: 0.7, pose: 'rest'})]}),
  reuse('S73', 'v17a', '02.09.1', {fx: flat(P02)}),
  V('v17b', '02.09.2', {set: 'home', g: 6, nite: 2, fx: flat(P02), cam: cam(960, 560, 2.2, 960, 500, 2.8), puppets: [P('y', YOUTH, 960, 1040, {scale: 1.2, gaze: true, mood: 'sad', pose: 'rest'})]}),
  V('v17c', '02.10.1', {set: 'home', g: 6, nite: 2, fx: flat(P02), cam: cam(960, 700, 1.4, 960, 760, 1.8), extra: ({f, t}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#241a30" /><Diya x={960} y={900 + ramp(0, 1.1, t) * 60} s={1.6 - ramp(0, 1.1, t) * 0.6} lit={1 - ramp(0.3, 1.1, t) * 0.8} f={f} /></>}),
  V('v17d', '02.10.2', {set: 'akh', g: 1.5, nite: 0, fx: {...P02, glow: {color: '#ffc84a', strength: 0.8}}, cam: cam(960, 700, 1.0, 960, 460, 1.1), puppets: [SL('cl', VIB, 700, 1010, {scale: 0.3, walk: {dx: 360, dy: -300, t0: 0.2, t1: 2.6}})],
    extra: () => <Gopuram x={1240} y={820} s={1.1} c1="#8a6a7a" c2="#7a5a6a" windows={false} />}),
  V('v18a', '02.11.1', {set: 'sab', g: 5, nite: 1, fx: P02, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'open', mood: 'calm'})], cam: cam(960, 880, 2.4, 960, 860, 2.7)}),
  V('v18b', '02.11.2', {set: 'void', g: 5, nite: 1, fx: macro(P02, '#ff7a30', 0.7), cam: cam(960, 700, 1.4, 960, 600, 1.7),
    extra: ({f}) => <><Diya x={960} y={880} s={2.2} f={f} /><Curl x={960} y={720} h={520} f={f} /><Curl x={980} y={720} h={400} f={f + 30} w={12} /></>}),

  // ---- chapter 3: signs only he dared to name ----
  V('v19a', '03.01.1', {set: 'sab', g: 3, nite: 2, fx: P03, cam: cam(960, 640, 1.0, 960, 640, 1.08),
    extra: () => <g opacity={0.5} fill="#ffd98a">{[420, 760, 1100, 1440].map((x) => <path key={x} d={`M${x} 200 L${x + 90} 200 L${x + 330} 1000 L${x + 160} 1000 Z`} />)}</g>}),
  V('v19b', '03.01.2', {set: 'sab', g: 3, nite: 2, fx: P03, cam: cam(960, 780, 1.2, 960, 740, 1.4), puppets: [SL('p1', INDY, 620, 980, {scale: 0.9, pose: 'namaste'}), SL('p2', INDY, 1300, 980, {scale: 0.9, pose: 'namaste', flip: true}), SL('p3', INDY, 960, 880, {scale: 0.8, pose: 'up'})],
    extra: ({f}) => <><AltarClose f={f} size={0.5} /><Curl x={900} y={650} h={400} f={f} color="#c8b8c8" w={10} a={0.5} /><Curl x={1020} y={650} h={340} f={f + 20} color="#c8b8c8" w={10} a={0.5} /></>}),
  V('v20', '03.02', {set: 'sab', g: 5, nite: 2, fx: P03, cam: cam(1100, 700, 1.1, 900, 650, 1.28),
    puppets: [P('vb', VIB, 560, 980, {scale: 1.0, pose: 'namaste', lean: 28, mood: 'calm', walk: {dx: 260, dy: 0, t0: 0.4, t1: 2.4}}), SL('rv', RAV, 1450, 1080, {scale: 1.5, flip: true})]}),
  V('v21a', '03.03.1', {set: 'grv', altar: 0, g: 5, nite: 2, fx: still(P03), puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'namaste', mood: 'sad'})], cam: cam(960, 700, 1.0, 960, 640, 1.2)}),
  V('v21b', '03.03.2', {set: 'grv', altar: 0, g: 5, nite: 2, fx: still(P03), puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'namaste', mood: 'sad'})], cam: cam(960, 560, 1.1, 960, 380, 1.1), extra: ({f, t}) => <g opacity={ramp(0, 0.3, t)}><Birds kind="circle" x={960 + t * 60} y={560 - t * 140} r={160} n={2} f={f} seed={4} s={1.4} /></g>}),
  V('v22a', '03.04.1', {set: 'sab', g: 5, nite: 3, fx: macro(P03, '#e0402a', 0.5), cam: cam(960, 700, 1.2, 960, 690, 1.3),
    extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1a1222" opacity={0.3} /><AltarClose f={f} size={0.3} /><Curl x={900} y={640} h={520} f={f} w={34} color="#9a8ea0" a={0.4} /><Curl x={1000} y={640} h={460} f={f + 20} w={28} color="#9a8ea0" a={0.4} /><Curl x={960} y={640} h={600} f={f + 40} w={40} color="#9a8ea0" a={0.4} /></>}),
  V('v22b', '03.04.2', {set: 'sab', g: 5, nite: 3, fx: macro(P03, '#e0402a', 0.5), cam: cam(960, 700, 1.0, 960, 700, 1.06),
    extra: ({f, t}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1a1222" opacity={0.3} /><AltarClose f={f} size={0.6} /><Ladle t={t} f={f} freeze={0.8} drop={0.9} gone={1.9} /><Particles kind="sparks" x={960} y={640} w={300} t={t} n={20} seed={3} drop={160} /></>}),
  V('v23a', '03.05.1', {set: 'void', g: 6, nite: 3, fx: macro(P03, '#e0402a', 0.4), cam: cam(960, 640, 1.0, 960, 640, 1.06),
    extra: () => <><Pot x={900} y={780} s={5} tilt={18} />{[[1040, 880, 34], [1110, 930, 26], [1000, 950, 30], [1170, 880, 22], [1090, 990, 28]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f4eee0" />)}<ellipse cx={1080} cy={1000} rx={170} ry={30} fill="#f4eee0" opacity={0.7} /></>}),
  V('v23b', '03.05.2', {set: 'void', g: 6, nite: 3, fx: macro(P03, '#e0402a', 0.4), cam: cam(960, 640, 1.0, 960, 640, 1.04), extra: ({f}) => <HangIcon x={960} y={560} icon="elephant" a={1} f={f} s={3.2} topY={-300} />}),
  V('v23c', '03.05.3', {set: 'void', g: 6, nite: 3, fx: macro(P03, '#e0402a', 0.4), cam: cam(960, 640, 1.0, 960, 640, 1.04), extra: ({f}) => <Eye horse f={f} skin="#4a3a30" wet={1} />}),
  V('v24a', '03.06.1', {set: 'akh', g: 6, nite: 3, fx: still(P03), cam: cam(960, 700, 1.0, 960, 640, 1.1), extra: ({f}) => <Birds kind="perch" x={960} y={850} f={f} n={7} s={1.5} />}),
  V('v24b', '03.06.2', {set: 'akh', g: 5.6, nite: 3, fx: still(P03), cam: cam(960, 640, 1.0, 960, 540, 1.0), extra: ({f}) => <><Gopuram x={960} y={960} s={1.5} f={f} /><Birds kind="circle" x={960} y={330} r={560} n={7} f={f} seed={6} s={1.6} /></>}),
  V('v24c', '03.07.1', {set: 'sab', g: 6, nite: 3, fx: P03, cam: cam(960, 760, 1.2, 960, 740, 1.3), puppets: [-2, -1, 0, 1, 2].map((i) => SL('m' + i, MINISTER, 960 + i * 260, 980 + (i % 2) * 20, {scale: 0.9, head: 18}))}),
  V('v24d', '03.07.2', {set: 'sab', g: 6, nite: 3, fx: still(P03), cam: cam(960, 700, 1.1, 960, 700, 1.25), extra: () => <><Glow x={960} y={860} r={520} color="#ffd98a" a={0.5} /><GoldSeat x={960} y={900} w={260} /></>}),
  V('v25', '03.07.2', {dt: 3.04, set: 'sab', g: 6, nite: 3, fx: {...still(P03), glow: {color: '#c02a2a', strength: 0.8}, tone: {color: '#a01010', a: 0.28}}, cam: cam(960, 700, 1.0, 960, 660, 1.12),
    puppets: [SL('rv', RAV, 960, 1090, {scale: 1.45})], back: ({f}) => <TenHeads_ f={f} />}),
  V('v26a', '03.08.2', {set: 'sab', g: 6, nite: 2, fx: P03, cam: cam(800, 720, 1.2, 1200, 720, 1.2), puppets: [P('vb', VIB, 700, 1000, {scale: 1.0, mood: 'sad', pose: 'rest', look: -1, walk: {dx: 560, dy: 0, t0: 0.2, t1: 2.7}})]}),
  V('v26b', '03.09.1', {set: 'sab', g: 6, nite: 2, fx: macro(P03, '#e0402a', 0.3), cam: cam(700, 800, 1.1, 1000, 500, 1.2), puppets: [SL('vb', VIB, 560, 960, {scale: 0.35, walk: {dx: 600, dy: -420, t0: 0.1, t1: 1.4}})],
    back: () => <rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" opacity={0.8} />, extra: ({f}) => <Stairs x={400} y={1000} f={f} />}),
  V('v26c', '03.09.2', {set: 'sab', g: 6, nite: 2, fx: macro(P03, '#e0402a', 0.3), cam: cam(960, 640, 1.0, 960, 640, 1.05), extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><Door x={960} y={1000} s={1.8} f={f} /><HandV2 x={1180} y={640} s={1.1} rot={-12} /></>}),
  V('v27', '03.10', {set: 'sab', g: 6, nite: 3, fx: macro(P03, '#e0402a', 0.4), cam: cam(960, 640, 1.0, 960, 660, 1.1), extra: ({t, f}) => <PoisonCup t={t} f={f} />, screen: ({t, T}) => <Fade a={ramp(T - 0.45, T - 0.1, t)} />}),

  // ---- chapter 4: the answer that broke the house ----
  V('v28a', '04.01.1', {set: 'sab', g: 5, nite: 2, fx: P04h, cam: cam(960, 660, 1.0, 960, 640, 1.08), puppets: [SL('sh', RAV, 1330, 1380, {scale: 2.6, pose: 'point', flip: true})]}),
  V('v28b', '04.01.2', {set: 'sab', g: 5, nite: 2, fx: P04h, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, mood: 'calm', pose: 'rest'})], cam: cam(960, 560, 2.2, 960, 520, 3.0)}),
  V('v29', '04.02', {set: 'grv', altar: 0.3, g: 5, nite: 2, fx: macro(P04h, '#ff9a7a', 0.5), cam: cam(960, 580, 1.0, 980, 560, 1.12), extra: ({f, t}) => <Folio t={t} t0={3.4} dur={2.7} book lift={ramp(6.2, 6.6, t)} f={f} />}),
  V('v30', '04.04', {set: 'sab', g: 5, nite: 2, fx: P04h, puppets: [P('p', VIB, 900, 1040, {scale: 1.2, mood: 'calm', pose: 'rest', talk: [0.2, 3.4]})], cam: cam(960, 540, 2.4, 940, 520, 2.8),
    extra: ({t}) => <Platter x={1380} y={1000} s={1.2} out={ramp(3.7, 4.8, t)} />}),
  V('v31a', '04.05.2', {set: 'home', g: 6, nite: 2, fx: macro(P04h, '#ff9a7a', 0.5), cam: cam(960, 700, 1.6, 960, 680, 1.9), extra: ({f}) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#1c1428" /><HandV2 x={960} y={640} s={2.0} rot={0} /><Diya x={960} y={620} s={1.1} lit={0} f={f} /></>}),
  V('v31b', '04.06', {set: 'sab', g: 5, nite: 2, fx: P04h, puppets: [P('p', VIB, 960, 1040, {scale: 1.2, pose: 'namaste', mood: 'sad'})], cam: cam(960, 660, 3.4, 960, 650, 3.8)}),
  V('v32a', '04.07', {set: 'void', g: 5, nite: 2, fx: macro(P04h, '#ff9a7a', 0.4), cam: cam(960, 620, 1.0, 960, 600, 1.12), extra: ({f}) => <Eye arrows tear={0.7} f={f} />}),
  V('v32b', '04.07', {dt: 4.59, set: 'sab', g: 5, nite: 1, fx: macro(P04h, '#ffd98a', 1.0), cam: cam(960, 680, 1.0, 960, 660, 1.1), shake: 2,
    extra: () => <><rect x={-300} y={-300} width={2520} height={1700} fill="#241a30" /><Mace x={960} y={760} s={2.6} /><HandV2 x={960} y={930} s={1.5} rot={0} /></>}),
  V('v33', '04.08.2', {set: 'akh', g: 4.5, nite: 1.5, fx: still(P04), cam: cam(960, 830, 1.15, 960, 420, 1.0),
    puppets: [SL('b1', COMPS[0], 660, 960, {scale: 0.7, pose: 'rest', walk: {dx: 0, dy: -640, t0: 0.5, t1: 3.6}}), SL('b2', COMPS[1], 820, 940, {scale: 0.7, pose: 'rest', walk: {dx: 0, dy: -660, t0: 0.6, t1: 3.7}}),
      SL('b3', COMPS[2], 1100, 940, {scale: 0.7, pose: 'rest', walk: {dx: 0, dy: -650, t0: 0.6, t1: 3.7}}), SL('b4', COMPS[3], 1260, 960, {scale: 0.7, pose: 'rest', walk: {dx: 0, dy: -640, t0: 0.7, t1: 3.8}}),
      SL('vb', VIB, 960, 980, {scale: 0.78, pose: 'up', walk: {dx: 0, dy: -700, t0: 0.4, t1: 3.5}})],
    back: () => <Balcony y={980} />, extra: ({t}) => { const k = ramp(0.4, 3.5, t), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; return <Mace x={960 + 82 * 0.78 * V2_SCALE} y={980 - 238 * 0.78 * V2_SCALE - 700 * e} s={0.78 * (1.2 / 1.1) * V2_SCALE} rot={18} />; }}),
  V('v34a', '04.09', {set: 'home', g: 6, nite: 2, fx: flat(P04h), cam: cam(960, 640, 1.0, 860, 800, 1.45), extra: ({f}) => <Doorstep f={f} lit={0} />}),
  V('v34b', '04.10.1', {set: 'home', g: 6, nite: 2, fx: flat(P04h), cam: cam(960, 640, 1.0, 960, 660, 1.1), extra: ({f}) => <><Doorstep f={f} lit={0} diya={false} /><Bag x={760} y={1010} s={1.1} /></>}),
  V('v34c', '04.10.2', {dt: 0.4, set: 'home', g: 6, nite: 2, fx: flat(P04h), cam: cam(960, 700, 1.5, 960, 700, 1.7), extra: ({f}) => <><Table y={800} /><Phone x={960} y={780} s={0.62} rot={86} mode="down" f={f} /></>}),
  V('v35a', '04.11.1', {g: 4.5, nite: 2, puppets: SKY(500, 0.55), cam: cam(960, 540, 1.3, 960, 560, 1.0), fx: still(P04), extra: () => skyMace(500, 0.55)}),
  V('v35b', '04.11.2', {g: 4.5, nite: 2, fx: P04, puppets: [P('p', SUGV, 960, 1040, {scale: 1.2, pose: 'rest', mood: 'angry', head: -10})], cam: cam(960, 520, 3.0, 960, 520, 3.4), shake: 3}),
];


// ---- local helpers ----
function TenHeads_({f}: {f: number}) { return <TenHeads f={f} y={340} s={1.1} />; }
