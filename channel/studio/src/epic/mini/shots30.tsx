// Video 30 (Sita, Agni Pariksha) in the Epic Miniature look: shots S0 to S9, one per script line.
// Plan: scripts/visuals/30-sita-agni-pariksha/concepts.md and visual-plan.json. Beats are FRACTIONS of each
// shot (`dur` is the shot's length in frames), so the timing holds if the voice is rebuilt.
// The fire is flames and a pit only. No figure of Agni or any god.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person} from './Person';
import {mix} from '../style';
import {ArchWindow, Courtyard} from './scenes';
import {Diya, FlameWall, Mat, Pyre, SpeechArcs, Soldier, Token} from './props';
import {MapTag} from './frame';
import type {PlaqueSpec} from './frame';
import {C, TimeCtx, usePal} from './theme';
import type {ShotProps} from './shots';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// The pyre stands on the same spot in every shot (centre of the pit, on the ground).
const PYRE = {x: 700, y: 1540};

// Sun (day) and moon (night) sit high at the top right, above every hero's head line (heads are at y 690 to 930),
// so their disc and glow never sit behind or beside a head.
const SUN = {x: 880, y: 250};
const MOON = {x: 870, y: 250};
// The courtyard for every shot of video 30 (with the high sun or moon).
// The fort's own light is off here: at its old spot it sat behind Lakshman's and Ram's heads (the fort is still drawn).
const Yard: React.FC<{art?: boolean; sunY?: number}> = (p) => (
  <Courtyard sunX={SUN.x} sunY={SUN.y} moonX={MOON.x} moonY={MOON.y} fortGlow={0} {...p} />
);

// Far lane: 14 faceless silhouettes (feet y 1260, h 440). `rise` stands a crouched one up (0 to 1).
const CROWD_X = Array.from({length: 14}, (_, i) => 80 + i * (920 / 13));
// Hazed toward the horizon (far layers are mixed toward the sky, W1), so the palace stays readable behind them.
const Crowd: React.FC<{rise?: {i: number; t: number}[]}> = ({rise = []}) => {
  const p = usePal();
  const fill = mix(p.people, p.skyHor, 0.4);
  const rim = mix(p.peopleRim, p.skyHor, 0.4);
  return (
    <g>
      {CROWD_X.map((x, i) => {
        const r = rise.find((q) => q.i === i);
        return r
          ? <Soldier key={i} x={x} y={1260} h={440} kind="crouch" rise={r.t} spear={false} fill={fill} rim={rim} o={0.9} />
          : <Soldier key={i} x={x} y={1260} h={440} kind="stand" spear={false} fill={fill} rim={rim} o={0.9} />;
      })}
    </g>
  );
};

// A stone pillar between two people (line 2).
const Pillar: React.FC<{x: number}> = ({x}) => (
  <g>
    <rect x={x - 32} y={560} width={64} height={1040} fill="#D9A94E" />
    <rect x={x + 6} y={560} width={26} height={1040} fill="#8E6A2A" opacity={0.5} />
    <path d={`M${x - 60},560 Q${x},505 ${x + 60},560 L${x + 40},586 L${x - 40},586 Z`} fill="#F1CF7A" stroke="#8E6A2A" strokeWidth={2} />
    <rect x={x - 46} y={1560} width={92} height={40} fill="#F1CF7A" />
  </g>
);

// ---- S0: Sita at the unlit pyre, the premise (frame 0 is a full cover picture) ----------------------
export const S0: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const light = ease(seg(f, 0.6 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <Yard sunY={SUN.y + 20 * clamp(f / Math.max(1, dur))} />
      <Crowd />
      <Pyre x={PYRE.x} y={PYRE.y} lit={0} light={0.15 + 0.5 * light} />
      <Person who="sita" x={330} y={1590} h={920} mood="calm" pose="namaste" look={0.5} seed={4} garland />
    </TimeCtx.Provider>
  );
};

// ---- S1: after the war, Sita bows her head (bust, chin level); Ram at the left, body cut by the edge, face whole
// The bow is a head drop (Person.tsx is not changed, so it is done here with a transform): the figure is squashed
// from the feet by 12 percent and the head tips 14 degrees. It goes down in beat 0.45 to 0.52, is held at full
// for about 1.3 s (beat 0.52 to 0.74, on "sir jhukaye"), and rises slowly in beat 0.74 to 0.92.
export const S1: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const down = ease(seg(f, 0.45 * dur, 0.52 * dur));
  const up = ease(seg(f, 0.74 * dur, 0.92 * dur));
  const bow = down * (1 - up);
  const tag = ease(seg(f, 0.9 * dur, 0.95 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <Yard art />
      <Person who="ram" x={200} y={1560} h={900} tier="vana" mood="calm" pose="rest" seed={1} shadow={false} />
      <Mat x={540} y={1600} w={380} />
      <g transform={`translate(540 1583) scale(1 ${1 - 0.12 * bow}) translate(-540 -1583)`}>
        <Person who="sita" x={540} y={1583} h={1000} mood="quiet" pose="foldlow" tilt={14 * bow} look={0} seed={4} />
      </g>
      <g opacity={tag}>
        <MapTag x={540} y={432} text="Yuddh ke baad" size={40} />
      </g>
    </TimeCtx.Provider>
  );
};

// ---- S2: two sides of a pillar. Sita steady, calm. Ram turns his face away with doubt -------------------
export const S2: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = ease(seg(f, 0.2 * dur, 0.45 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <Yard art />
      <Pillar x={540} />
      <Person who="sita" x={260} y={1590} h={920} mood="calm" pose="foldlow" look={0.8} seed={4} />
      <Person who="ram" x={820} y={1590} h={900} flip mood="quiet" mood2="sad" moodT={0.4 * turn} pose="rest" look={lerp(0, -0.9, turn)} seed={1} />
    </TimeCtx.Provider>
  );
};

// ---- S3: Sita in one arch, a tear on her cheek, chin level, hand on her chest -------------------------
export const S3: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = ease(seg(f, 0, 0.07 * dur));
  const tear = ease(seg(f, 0.2 * dur, 0.45 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <Yard art />
      <ArchWindow x={300} y={420} w={480} h={980} bg="dusk" o={rise}>
        <Person who="sita" x={540} y={1583} h={1000} mood="quiet" mood2="sad" moodT={0.5} pose="chest" look={0.3} tear={tear} seed={4} shadow={false} />
      </ArchWindow>
    </TimeCtx.Provider>
  );
};

// ---- S4: Sita walks round Ram, Lakshman stacks the logs, three witness tokens, palms raised -------------
export const S4: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const w = seg(f, 0.3 * dur, 0.55 * dur);
  const arc = Math.sin(Math.PI * w);
  const walking = w > 0 && w < 1;
  const build = ease(seg(f, 0.3 * dur, 0.8 * dur));
  const raise = ease(seg(f, 0.85 * dur, 0.92 * dur));
  const t1 = ease(seg(f, 0.6 * dur, 0.65 * dur));
  const t2 = ease(seg(f, 0.7 * dur, 0.75 * dur));
  const t3 = ease(seg(f, 0.8 * dur, 0.85 * dur));
  const nod = Math.sin(seg(f, 0.8 * dur, 0.95 * dur) * Math.PI) * 4;
  const lakLook = 0.2 + 0.6 * ease(seg(f, 0.85 * dur, 0.95 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <Yard />
      <Crowd />
      <Token kind="flame" x={260} y={560} s={0.6 + 0.4 * t1} o={t1} />
      <Token kind="sun" x={540} y={560} s={0.6 + 0.4 * t2} o={t2} />
      <Token kind="wind" x={820} y={560} s={0.6 + 0.4 * t3} o={t3} />
      <Pyre x={PYRE.x} y={PYRE.y} build={build} lit={0} />
      <Person who="ram" x={160} y={1350} h={560} tier="vana" mood="calm" pose="rest" look={0.5} tilt={nod} seed={1} />
      <Person who="lakshman" x={860} y={1560} h={860} tier="vana" flip mood="calm" pose="carry" look={lakLook} seed={2} />
      <Person who="sita" x={320 + 120 * arc} y={1590 - 70 * arc} h={920} mood="calm" mood2="stern" moodT={0.2} pose="namaste" pose2="arms-up" poseT={raise}
        gait={walking ? 'walk' : undefined} gaitSpeed={0.4} flip={w > 0.5 && w < 1} look={0.2} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S5: Sita walks to the side of the unlit pyre (she stops at x 440, left of the pit, so no flame is in front
// of her); the flame rises beside her and closes.
export const S5: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const walk = ease(seg(f, 0.1 * dur, 0.55 * dur));
  const walking = f > 0.1 * dur && f < 0.55 * dur;
  const light = ease(seg(f, 0.55 * dur, 0.7 * dur));
  const crowdRise = ease(seg(f, 0.7 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="night">
      <Yard />
      <Crowd rise={[{i: 4, t: crowdRise}, {i: 9, t: crowdRise}]} />
      <Person who="ram" x={200} y={1350} h={600} tier="vana" mood="calm" pose="namaste" look={0.4} seed={1} />
      <Person who="lakshman" x={900} y={1560} h={860} tier="vana" flip mood="calm" pose="foldlow" look={0.3} seed={2} />
      <Person who="sita" x={lerp(300, 440, walk)} y={1590} h={920} mood="calm" pose="stand" gait={walking ? 'walk' : undefined} gaitSpeed={0.34} look={0.4} seed={4} />
      <Pyre x={PYRE.x} y={PYRE.y} lit={light} size={1} light={light} energy={0.5} />
    </TimeCtx.Provider>
  );
};

// ---- S6: Sita in the fire, calm, garland and bangles whole. Two low flame walls at her sides part to let her
// through, and she is lifted 40 px. No halo, no glow, no ring: the flames stay below her shoulders (tips at
// chest height at most), at her sides and in front of her feet. Her head is against the plain night sky.
export const S6: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const part = ease(seg(f, 0.1 * dur, 0.5 * dur));
  const off = lerp(240, 300, part);
  const lift = 40 * part;
  return (
    <TimeCtx.Provider value="night">
      <Yard art />
      <FlameWall x0={540 - off - 50} x1={540 - off + 50} baseY={1600} tip={520} n={5} />
      <FlameWall x0={540 + off - 50} x1={540 + off + 50} baseY={1600} tip={520} n={5} />
      <Person who="sita" x={540} y={1583 - lift} h={1000} mood="calm" mood2="quiet" moodT={0.15} pose="namaste" garland seed={4} />
      <FlameWall x0={330} x1={750} baseY={1665} tip={80} n={9} wd={18} energy={0.4} />
    </TimeCtx.Provider>
  );
};

// ---- S7: the fire speaks; gold arcs travel low from the flame to Ram's chest, who steps forward and opens a palm
// to Sita. The arcs stay under the chin line and never go over a head (Ram's head is at y 830 to 1030 here).
export const S7: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const step = ease(seg(f, 0.6 * dur, 0.85 * dur));
  const arcs = [0, 1, 2].map((i) => seg(f, (0.35 + 0.08 * i) * dur, (0.6 + 0.08 * i) * dur));
  const ramX = 330 + 40 * step;
  // The pit sits 40 px further left in this shot only, so the flame stays clear of Sita's hip and arm.
  const pit = {x: 660, y: PYRE.y};
  return (
    <TimeCtx.Provider value="night">
      <Yard />
      <Person who="sita" x={870} y={1480} h={780} flip mood="calm" pose="foldlow" look={0.4} seed={3} />
      <Pyre x={pit.x} y={pit.y} lit={1} size={1} light={0.9} energy={0.3 + 0.7 * talk} />
      <SpeechArcs from={[660, 1200]} to={[ramX + 210, 1160]} p={arcs} lift={40} />
      <Person who="ram" x={ramX} y={1590} h={900} mood="calm" mood2="smile" moodT={0.2} pose="palm" look={0.6} seed={1} />
    </TimeCtx.Provider>
  );
};

// ---- S8: Ram knows; three world tokens (heaven, earth, under) appear in the sky; Sita at the right, whole ----
export const S8: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t1 = ease(seg(f, 0.6 * dur, 0.65 * dur));
  const t2 = ease(seg(f, 0.7 * dur, 0.75 * dur));
  const t3 = ease(seg(f, 0.8 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="night">
      <Yard />
      <Person who="ram" x={380} y={1642} h={1000} tier="vana" mood="calm" mood2="smile" moodT={0.25} pose="chest" seed={1} />
      <Person who="sita" x={860} y={1560} h={900} flip mood="calm" pose="namaste" seed={4} />
      <Token kind="sun" x={200} y={452} s={0.6 + 0.4 * t1} o={t1} />
      <Token kind="hill" x={540} y={560} s={0.6 + 0.4 * t2} o={t2} />
      <Token kind="wave" x={850} y={560} s={0.6 + 0.4 * t3} o={t3} />
    </TimeCtx.Provider>
  );
};

// A cream parchment panel under the shared EndCard block (EndCard top 330, about 870 tall). Its dark navy
// text then reads on cream, not on the night sky. It also covers the moon, so nothing bright sits behind it.
const EndPanel: React.FC = () => (
  <g>
    <defs>
      <filter id="end30-shadow" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2A0F08" floodOpacity="0.45" />
      </filter>
    </defs>
    <rect x={80} y={320} width={920} height={580} rx={36} fill="#FFF3D2" stroke={C.madder} strokeWidth={6} filter="url(#end30-shadow)" />
    <rect x={98} y={338} width={884} height={544} rx={26} fill="none" stroke={C.gold} strokeWidth={3} />
  </g>
);

// ---- S9: the tall flame sinks into one small diya on a stone ledge; the EndCard sits on top (MiniVideo) --
export const S9: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sink = ease(seg(f, 0.5 * dur, 0.85 * dur));
  const diya = ease(seg(f, 0.6 * dur, 0.9 * dur));
  const size = 0.5 * (1 - sink) + 0.05 * sink;
  return (
    <TimeCtx.Provider value="night">
      <Yard art />
      <Pyre x={PYRE.x} y={PYRE.y} lit={1} size={size} light={0.8} energy={0.2} />
      <rect x={470} y={1380} width={140} height={60} fill="#C9A06A" />
      <rect x={462} y={1372} width={156} height={12} rx={4} fill="#F6E3B8" />
      <Diya x={540} y={1372} s={1.3} lit={diya} />
      <EndPanel />
    </TimeCtx.Provider>
  );
};

export const SHOTS30: React.FC<ShotProps>[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9];
export const CAMS30: ('push' | 'drift' | 'punch' | 'none')[] = ['push', 'none', 'drift', 'push', 'drift', 'punch', 'none', 'push', 'drift', 'none'];
// Place plaques per line index. Kept (4 of 10): 0 the title, 1 the place, 2 the source, 4 the three witnesses
// (a summary the caption spreads over the line). Dropped: 3, 5, 6, 7, 8 each repeat the caption's words.
// Line 9 has none.
export const PLAQUES30: Record<number, {spec: PlaqueSpec; track: boolean; f0?: number}> = {
  0: {spec: {name: 'Aag ka imtihan', node: 0}, track: false},
  1: {spec: {name: 'Lanka', node: 0}, track: false},
  2: {spec: {name: 'Valmiki ke anusaar', node: 0}, track: false},
  4: {spec: {name: 'Teen saakshi', node: 0}, track: false},
};
