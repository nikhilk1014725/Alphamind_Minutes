// Video 29 (Surpanakha) in the Epic Miniature look: shots S0 to S9, built from
// scripts/visuals/29-surpanakha-panchavati/epic-v3/concepts.md. One shot per script line.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Person} from './Person';
import {Birds, Glow, Par, SkyBg, SunDisc, W, H} from './sky';
import {ArchWindow, Camp, Clearing, ClearingFront, Court, MapScene, routePoint} from './scenes';
import {Boulder, Mat, Soldier, Tent} from './props';
import {NameTag} from './frame';
import type {PlaqueSpec} from './frame';
import {C, LANE, TimeCtx, usePal} from './theme';

export type ShotProps = {dur: number; talk: number};

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// A bow and quiver leaning on the hut wall (Ram's, never drawn).
const LeanBow: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(-8) scale(${s})`}>
    <path d="M0,-260 Q-70,-130 0,0" fill="none" stroke="#4A2A18" strokeWidth={13} strokeLinecap="round" />
    <path d="M0,-260 Q-70,-130 0,0" fill="none" stroke="#7A4A2A" strokeWidth={8} strokeLinecap="round" />
    <path d="M0,-260 L0,0" stroke="#FFF4D8" strokeWidth={2.4} />
    <circle cx={0} cy={-260} r={7} fill={C.gold} />
    <g transform="translate(40,-100) rotate(6)">
      {[-8, 0, 8].map((ax, i) => <path key={i} d={`M${ax},-110 L${ax},-40`} stroke="#E9DCC0" strokeWidth={3} />)}
      {[-8, 0, 8].map((ax, i) => <path key={`f${i}`} d={`M${ax},-110 L${ax - 5},-128 L${ax},-120 L${ax + 5},-128 Z`} fill={i === 1 ? '#C8372D' : '#FFF4D8'} />)}
      <rect x={-17} y={-50} width={34} height={120} rx={13} fill="#7A4A2A" stroke="#4A2A18" strokeWidth={2} />
      <rect x={-17} y={-30} width={34} height={11} fill={C.gold} />
    </g>
  </g>
);

// ---- S0: the painted map, the ember leaves the hut on "door" ----------------------------------------
export const S0: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const u = ease(seg(f, 48, dur - 3));
  return (
    <TimeCtx.Provider value="map">
      <MapScene u={u} mood="calm" mood2="stern" moodT={ease(seg(f, 50, 80))} />
    </TimeCtx.Provider>
  );
};

// ---- S1: Panchavati, Surpanakha walks in from the right and opens her palm ---------------------------
export const S1: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const walk = seg(f, 10, 112);
  const x = lerp(1320, 935, ease(walk));
  const arrived = walk >= 1;
  const palm = ease(seg(f, 138, 168));
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={250} />
      <Par depth={0.7}><LeanBow x={430} y={1360} s={1.1} /></Par>
      <Mat x={590} y={1500} w={400} />
      <Person who="ram" x={590} y={1500} h={720} tier="vana" mood="calm" pose="sit" look={walk > 0.1 ? 1 : 0} talk={0} seed={1} />
      <Person who="surp" x={x} y={LANE.front.y} h={860} flip mood={arrived ? 'smile' : 'calm'} mood2={arrived ? 'plead' : 'smile'} moodT={arrived ? palm : ease(seg(f, 60, 112))}
        gait={arrived ? undefined : 'walk'} gaitSpeed={0.34} pose={arrived ? 'stand' : 'stand'} pose2={arrived ? 'palm' : undefined} poseT={arrived ? palm : 0}
        talk={arrived && f > 150 ? talk : 0} look={-1} flow={arrived ? Math.max(0, 0.35 - (f - 112) * 0.02) : 0.4} seed={3} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S2: two arched windows, Ram smiles and Lakshman folds his hands ---------------------------------
export const S2: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const rise = ease(seg(f, 0, 10));
  const shakeEnv = seg(f, 100, 108) * (1 - seg(f, 128, 140));
  const shake = Math.sin((f - 100) * 0.55) * 7 * shakeEnv;
  const smile = ease(seg(f, 6, 30));
  return (
    <TimeCtx.Provider value="day">
      <SkyBg to={H} />
      <rect x={0} y={0} width={W} height={H} fill="#F8DDA6" />
      <defs>
        <pattern id="lotpat" width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M45,18 C37,30 37,42 45,50 C53,42 53,30 45,18 Z" fill="#8C2D19" opacity={0.09} />
          <circle cx={0} cy={0} r={4} fill="#E2A63A" opacity={0.18} /><circle cx={90} cy={90} r={4} fill="#E2A63A" opacity={0.18} />
        </pattern>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill="url(#lotpat)" />
      <Glow x={540} y={1000} r={900} color="#FFF1C9" o={0.6} />
      <ArchWindow x={50} y={420} w={470} h={1300} o={rise}>
        <Person who="ram" x={285} y={2111 + (1 - rise) * 40} h={1380} tier="vana" quiver mood="calm" mood2="smile" moodT={smile} pose="chest" talk={f > 8 && f < 70 ? talk : 0} look={0.4} seed={1} shadow={false} />
      </ArchWindow>
      <ArchWindow x={560} y={420} w={470} h={1300} o={rise}>
        <Person who="lakshman" x={795} y={2076 + (1 - rise) * 40} h={1380} tier="vana" quiver mood="calm" mood2="stern" moodT={ease(seg(f, 80, 104)) * 0.6} pose="namaste" tilt={shake} talk={f > 84 ? talk : 0} look={-0.4} seed={2} shadow={false} />
      </ArchWindow>
      {[[285, 1530], [795, 1530]].map(([bx, by], i) => <path key={i} d={`M${bx - 60},${by} Q${bx},${by + 30} ${bx + 60},${by}`} stroke={C.gold} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="2 10" opacity={0.0} />)}
    </TimeCtx.Provider>
  );
};

// ---- S3: she rushes in, Lakshman steps between, Ram turns an open palm; Sita steps back -------------
export const S3: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const windup = seg(f, 0, 44);
  const rush = ease(seg(f, 44, 78));
  const sx = f < 44 ? lerp(1300, 1090, ease(windup)) : lerp(1090, 930, rush);
  const lakx = lerp(500, 640, ease(seg(f, 40, 76)));
  const stepBack = ease(seg(f, 30, 70));
  const ramPalm = ease(seg(f, 100, 126));
  const nod = Math.sin(seg(f, 128, 144) * Math.PI * 2) * 4;
  return (
    <TimeCtx.Provider value="day">
      <Clearing />
      <Person who="sita" x={lerp(280, 190, stepBack)} y={1500} h={640} mood="calm" mood2="alarm" moodT={0.3 * stepBack} pose="namaste" look={0.6} seed={4} />
      <Person who="ram" x={420} y={1500} h={710} tier="vana" mood="calm" pose="stand" pose2="palm" poseT={ramPalm} look={0.8} talk={f > 96 ? talk : 0} seed={1} />
      <Person who="surp" x={sx} y={LANE.front.y} h={820} flip mood="stern" mood2="angry" moodT={ease(seg(f, 20, 60))}
        pose={f < 44 ? 'stand' : 'recoil'} pose2={f < 44 ? 'recoil' : 'lungeS'} poseT={f < 44 ? ease(windup) : rush} flow={f < 44 ? 0.2 : 0.8 * rush} look={-1} seed={3} />
      <Person who="lakshman" x={lakx} y={1610} h={800} tier="vana" bow={false} quiver mood="stern" pose="stand" pose2="stop" poseT={ease(seg(f, 56, 84))} tilt={nod} look={1} seed={2} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S4: a flash at the left edge, leaves shake, she runs right into the trees -----------------------
export const S4: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flash = f >= 26 && f < 40 ? Math.sin(((f - 26) / 14) * Math.PI) : 0;
  const shakeEnv = seg(f, 26, 30) * (1 - seg(f, 44, 56));
  const shx = Math.sin(f * 1.9) * 8 * shakeEnv;
  const run = seg(f, 50, 136);
  const turn = ease(seg(f, 40, 52));
  const x = 480 + run * 800;
  const y = lerp(1590, 1480, run);
  const h = lerp(860, 640, run);
  return (
    <TimeCtx.Provider value="day">
      <g transform={`translate(${shx} 0)`}>
        <Clearing hutX={20} hutS={1} />
        <Person who="surp" x={x} y={y} h={h} flip={run > 0.01} mood={f < 40 ? 'alarm' : 'hurt'} mood2="hurt" moodT={ease(seg(f, 10, 60))}
          pose={f < 48 ? 'face' : 'face'} gait={f >= 50 ? 'run' : undefined} gaitSpeed={0.5} flow={f >= 48 ? 1 : 0} look={0.4 * (1 - turn)} seed={3} />
        <ClearingFront />
      </g>
      {flash > 0 && (
        <g>
          <Glow x={-40} y={1040} r={820} color="#FFF3CE" o={flash * 0.95} />
          <rect x={0} y={0} width={W} height={H} fill="#FFF3CE" opacity={flash * 0.18} />
          <path d="M-30,720 Q170,1000 -30,1360" fill="none" stroke="#FFF9E0" strokeWidth={30 * flash} strokeLinecap="round" opacity={flash} />
          <path d="M-30,720 Q200,1000 -30,1360" fill="none" stroke="#F7D77E" strokeWidth={8} strokeLinecap="round" opacity={flash} />
        </g>
      )}
    </TimeCtx.Provider>
  );
};

// ---- S5: Janasthan camp at dusk, the fourteen rise and march ----------------------------------------
const FOURTEEN = Array.from({length: 14}, (_, i) => ({x: 70 + i * 72, i}));
export const S5: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <TimeCtx.Provider value="dusk">
      <Camp hy={980} back={(
        <g>
          {Array.from({length: 20}, (_, i) => <Soldier key={i} x={40 + i * 54} y={1048 + (i % 2) * 10} h={70} kind="stand" pennant={i % 5 === 2} fill="#A5605F" rim="#C47E70" o={0.9} />)}
        </g>
      )}>
        <Boulder x={770} y={1380} s={1.15} />
        <Soldier x={770} y={1300} h={260} kind="sit" helm />
        <NameTag x={770} y={962} name="Khara" />
        {[0, 1, 2].map((i) => <Soldier key={i} x={500 + i * 70} y={1420 + i * 14} h={170} kind="stand" pennant={i === 1} />)}
        {FOURTEEN.map(({x, i}) => {
          const rise = ease(seg(f, 60 + i * 4, 76 + i * 4));
          const march = Math.max(0, f - 150 - i * 2);
          return <Soldier key={i} x={x - march * 2.6} y={1700} h={210} kind={march > 0 ? 'march' : 'crouch'} rise={rise} ph={f * 0.5 + i} flip={march > 0} />;
        })}
      </Camp>
    </TimeCtx.Provider>
  );
};

// ---- S6: the arrows cross from the left, the fourteen fall, the army rises, Khara and Dushan fall ----
const ROWS = [1030, 1090, 1150, 1210, 1270];
export const S6: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const army = ease(seg(f, 100, 150));
  const arrows = [0, 1, 2, 3, 4, 5, 6];
  return (
    <TimeCtx.Provider value="dusk">
      <Camp hy={900} sunX={240} sunY={900} back={(
        <g opacity={army}>
          {ROWS.map((ry, r) => Array.from({length: 13 + r}, (_, i) => (
            <Soldier key={`${r}-${i}`} x={30 + i * (1030 / (12 + r)) + (r % 2) * 20} y={ry + (1 - army) * 30} h={64 + r * 16} kind="stand" pennant={i % 6 === r % 6}
              fill={r < 2 ? '#A5605F' : r < 4 ? '#7A4357' : '#4A2B3C'} rim="#C47E70" spear />
          )))}
        </g>
      )}>
        <Boulder x={770} y={1420} s={1.1} />
        <Soldier x={770} y={1340} h={250} kind="sit" helm fall={ease(seg(f, 190, 214))} />
        <Soldier x={420} y={1440} h={250} kind="stand" fall={ease(seg(f, 200, 226))} spear />
        {FOURTEEN.map(({x, i}) => {
          const hit = 40 + (x / 1100) * 40;
          const fall = ease(seg(f, hit, hit + 14));
          return <Soldier key={i} x={x} y={1700} h={210} kind="stand" fall={fall} />;
        })}
        {arrows.map((i) => {
          const t = seg(f, 30 + i * 3, 62 + i * 3);
          const ay = 1620 + i * 14 - Math.sin(t * Math.PI) * 120;
          return t > 0 && t < 1 ? (
            <g key={i} transform={`translate(${lerp(-120, 1180, t)} ${ay}) rotate(${Math.cos(t * Math.PI) * 14})`}>
              <path d="M-60,0 L40,0" stroke="#7A4A2A" strokeWidth={5} strokeLinecap="round" />
              <path d="M40,-8 L60,0 L40,8 Z" fill="#E9DCC0" />
              <path d="M-60,0 L-74,-9 L-66,0 L-74,9 Z" fill="#C8372D" />
            </g>
          ) : null;
        })}
        {FOURTEEN.filter((_, i) => i % 2 === 0).map(({x, i}) => (
          <g key={`p${i}`} opacity={seg(f, 70, 82)} transform={`translate(${x + 8} 1730) rotate(-6)`}>
            <path d="M0,0 L0,-96" stroke="#7A4A2A" strokeWidth={4} />
            <path d="M0,-96 L-5,-84 L0,-88 L5,-84 Z" fill="#C8372D" />
          </g>
        ))}
      </Camp>
    </TimeCtx.Provider>
  );
};

// ---- S7: Lanka's court, Ravan listens, the ministers turn --------------------------------------------
export const S7: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const turn1 = ease(seg(f, 50, 64));
  const turn2 = ease(seg(f, 66, 80));
  return (
    <TimeCtx.Provider value="night">
      <Court>
        <Person who="minister" x={430} y={1500} h={640} mood="calm" pose="fold" look={lerp(0.2, -1, turn1)} tilt={lerp(0, -4, turn1)} seed={5} />
        <Person who="minister" x={985} y={1500} h={620} mood="stern" pose="fold" look={lerp(-0.2, -1, turn2)} tilt={lerp(0, 4, turn2)} flip seed={6} />
        <Person who="ravan" x={700} y={1380} h={760} tier="raja" mood="stern" mood2="angry" moodT={ease(seg(f, 20, 120)) * 0.7} pose="sit" look={-1} seed={7} />
        <Person who="surp" x={200} y={LANE.front.y} h={860} mood="plead" mood2="hurt" moodT={ease(seg(f, 20, 100))} pose="palmS" talk={talk} look={0.7} seed={3} />
      </Court>
    </TimeCtx.Provider>
  );
};

// ---- S8: the road glows hut to Lanka, then a portrait window rises --------------------------------
export const S8: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const glow = ease(seg(f, 6, 72));
  const sad = ease(seg(f, 60, 88));
  const win = ease(seg(f, 88, 102));
  const wy = lerp(1960, 470, win);
  const blink = 0;
  return (
    <TimeCtx.Provider value="map">
      <MapScene u={1} glow={glow} mood="stern" mood2="quiet" moodT={sad} hutDim={0.4 * sad} />
      {win > 0 && (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#2A0F08" opacity={0.35 * win} />
          <TimeCtx.Provider value="day">
            <ArchWindow x={240} y={wy} w={600} h={1300} bg="dusk">
              <Person who="surp" x={540} y={wy + 1440} h={1130} mood="quiet" pose="foldlow" look={0.8} tilt={-2} flow={0.1} talk={talk * 0.4} seed={3} shadow={false} />
            </ArchWindow>
          </TimeCtx.Provider>
        </g>
      )}
    </TimeCtx.Provider>
  );
};

// ---- S9: the hut at dusk; the shared EndCard sits on top (drawn by the video) -----------------------
export const S9: React.FC<ShotProps> = () => {
  return (
    <TimeCtx.Provider value="dusk">
      <Clearing hutX={310} hutY={1500} hutS={0.95} sunX={760} sunY={1020} sunR={120} low />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

export const SHOTS: React.FC<ShotProps>[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9];
export const CAMS: ('push' | 'drift' | 'punch' | 'none')[] = ['push', 'push', 'none', 'drift', 'none', 'push', 'drift', 'push', 'none', 'push'];
// Place plaques per line index (the ember hops from node `from` to node `node`).
export const PLAQUES: Record<number, {spec: PlaqueSpec; track: boolean; f0?: number}> = {
  0: {spec: {name: 'Gussa kitni door?', node: 0}, track: false},
  1: {spec: {name: 'Panchavati', node: 0}, track: true},
  5: {spec: {name: 'Janasthan', node: 1, from: 0}, track: true},
  7: {spec: {name: 'Lanka', node: 2, from: 1}, track: true},
  8: {spec: {name: 'Mere hisaab se', node: 2}, track: false, f0: 88},
};

export {routePoint, usePal, SunDisc, Birds, Tent, Boulder, Mat};
