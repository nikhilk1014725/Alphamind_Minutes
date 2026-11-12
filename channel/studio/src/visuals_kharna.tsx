// Chhath day 2, Kharna (video 36): the kheer in three small steps, then the fasting woman eats first in quiet.
// Plan: scripts/visuals/36-chhath-kharna/visual-plan.json and concepts.md.
// Persistent object: THE STEEL KHEER POT (KheerPot, drawn new). One pot in the lines that show the kheer; its state
// tells the story (full on the stove, sun-lifted plate, one scoop gone, bowls, Din 2 icon).
// Look: warm dusk palette (clay orange, steel grey, jaggery brown). Video 35 is a cool dawn; 34, 37, 38 are other pictures.
// Frame 0 (line 0) is fully drawn: Stage reads InstantCtx (features.frame0).
// Date: one constant, CK36_DATE (calendar-site date, PRINCIPLES rule 6). A date change = edit this constant AND the script's say/cap.
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Person} from './cast';
import {ImpactRing} from './kit';
import {Cross, InstantCtx, Tick, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

// The one date of this video. Read only by the calendar page on line 6.
export const CK36_DATE = '14 November';

const INK = '#14182a';
const W = 960;
const H = 1140;
const CREAM = '#fff4e0';
const GOLD = '#FFD400';
const DUSK = '#f2a866';
const WALL = '#c96a45';
const FLOOR = '#e0bc8a';
const CLAY = '#c9825a';
const CLAY_DARK = '#7a4a2e';
const STEEL = '#c7d0d8';
const STEEL_LIGHT = '#e3e9ef';
const KHEER = '#f7e6b8';
const KHEER_TOP = '#fbf0cc';
const WOOD = '#8a5a2b';
const FLAME = '#ff7a1a';
const FLAME_IN = '#ffd23f';
const LEAF = '#5f8f3a';
const SKIN = '#b8794f';
const HAIR = '#1d1a1a';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Zero before the frame, then a spring pop (no spring before its start).
const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, at));
// Mouth opening (sines) between frames a and b; closed outside.
const talkWave = (f: number, a: number, b: number) => (f >= a && f <= b ? 0.5 + 0.5 * Math.sin(f / 2.5) : 0);
// Small nod: two quick dips between a and b (px down).
const nod = (f: number, a: number, b: number) => (f >= a && f <= b ? 8 * Math.abs(Math.sin((Math.PI * (f - a)) / 12)) : 0);
// Colour between two hex colours (one shape changes colour; no cross-fade of two shapes).
const rgbOf = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => {
  const A = rgbOf(a);
  const B = rgbOf(b);
  const t = clamp01(u);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

// The big stage that holds each picture. `len` = line length in frames; `cam` = slow zoom over the line.
const Stage: React.FC<{tint: string; len: number; cam?: [number, number]; children: React.ReactNode}> = ({
  tint, len, cam = [1, 1], children,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 16, stiffness: 170}});
  const z = lerp(cam[0], cam[1], eOut(seg(f, 0, len)));
  return (
    <div style={{
      position: 'absolute', left: 60, top: 240, width: W, height: H, transform: `scale(${s})`,
      borderRadius: 44, background: tint, boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={H}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-W / 2} ${-H / 2})`}>{children}</g>
      </svg>
    </div>
  );
};

// Mitra, the narrator, drawn inside the stage. (x, y) = the point between the feet; s = scale.
const Mitra: React.FC<{x: number; y: number; s: number; talk?: number; bob?: number; wave?: boolean}> = ({
  x, y, s, talk = 0, bob = 0, wave = false,
}) => (
  <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
    <Person look={CAST.narrator} talk={talk} wave={wave} enterDelay={-60} />
  </g>
);

// A cream tile with a line of text (the band at the top, or a label).
const Tile: React.FC<{x: number; y: number; w: number; h: number; size: number; fill?: string; children: React.ReactNode}> = ({
  x, y, w, h, size, fill = CREAM, children,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={28} fill={fill} stroke={INK} strokeWidth={6} />
    <Txt x={x + w / 2} y={y + h / 2 + size * 0.34} size={size}>{children}</Txt>
  </g>
);

// The top band of the stage, full width.
const Band: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => (
  <Tile x={40} y={110} w={W - 80} h={120} size={size}>{children}</Tile>
);

// The three numbered step tiles along the bottom. on[k] = 0..1 light of tile k+1 (gold when lit).
const STEP_X = [50, 265, 480];
const StepTiles: React.FC<{on: [number, number, number]}> = ({on}) => (
  <g>
    {STEP_X.map((x, k) => (
      <g key={x}>
        <rect x={x} y={930} width={200} height={110} rx={28} fill={mix(CREAM, GOLD, on[k])} stroke={INK} strokeWidth={6} />
        <Txt x={x + 100} y={930 + 55 + 80 * 0.34} size={80}>{`${k + 1}`}</Txt>
      </g>
    ))}
  </g>
);

// The steel KheerPot, side view. (x, y) = centre of the rim; s = scale; fill 0 (empty) .. 1 (full);
// steam 0..1 draws the steam wisps. `id` must be unique on the page (clip path).
const KheerPot: React.FC<{x: number; y: number; s?: number; fill?: number; steam?: number; id: string}> = ({
  x, y, s = 1, fill = 0, steam = 0, id,
}) => {
  const surf = 118 - 104 * clamp01(fill); // kheer surface y in pot units: 118 (empty) .. 14 (full)
  const body = 'M-125 0 L-125 92 Q-125 132 -85 132 L85 132 Q125 132 125 92 L125 0 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-156} y={-8} width={34} height={22} rx={9} fill={STEEL} stroke={INK} strokeWidth={6} />
      <rect x={122} y={-8} width={34} height={22} rx={9} fill={STEEL} stroke={INK} strokeWidth={6} />
      <clipPath id={id}><path d={body} /></clipPath>
      <path d={body} fill={STEEL} />
      <g clipPath={`url(#${id})`}>
        <rect x={-130} y={surf} width={260} height={150} fill={KHEER} />
        <ellipse cx={0} cy={surf} rx={124} ry={15} fill={KHEER_TOP} />
      </g>
      <path d={body} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={125} ry={20} fill={STEEL_LIGHT} stroke={INK} strokeWidth={7} />
      <path d="M-40 -34 q 16 -18 0 -36 t 0 -36" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - steam} stroke="#ffffffcc" strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d="M32 -34 q 16 -18 0 -36 t 0 -36" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - steam} stroke="#ffffffcc" strokeWidth={7} strokeLinecap="round" fill="none" />
    </g>
  );
};

// The clay stove: a front block with a dark mouth on top. (x, y) = top-centre.
const ClayStove: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={h} rx={26} fill={CLAY} stroke={INK} strokeWidth={7} />
    <ellipse cx={x} cy={y} rx={w / 2 - 6} ry={20} fill={CLAY_DARK} stroke={INK} strokeWidth={6} />
  </g>
);

// A flame that flickers with sines. (x, y) = the base; s = scale.
const Flame: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.12 * Math.sin(f / 3))} ${s * (1 + 0.1 * Math.sin(f / 2))})`}>
    <path d="M0 -70 Q 34 -20 20 14 Q 0 34 -20 14 Q -34 -20 0 -70 Z" fill={FLAME} stroke={INK} strokeWidth={5} />
    <path d="M0 -30 Q 14 -8 8 10 Q 0 18 -8 10 Q -14 -8 0 -30 Z" fill={FLAME_IN} />
  </g>
);

// A stack of four rotis (flat ellipses). (x, y) = the bottom roti's centre.
const RotiStack: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    {[0, 1, 2, 3].map((k) => (
      <ellipse key={k} cx={x} cy={y - k * 16} rx={78} ry={20} fill="#e9b872" stroke={INK} strokeWidth={6} />
    ))}
  </g>
);

// The sky of the dusk stage: a sun half behind the courtyard wall, then the floor.
const DuskSun: React.FC<{cx: number; cy: number; r: number}> = ({cx, cy, r}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={GOLD} stroke={INK} strokeWidth={7} />
  </g>
);

// Line 0: frame 0 premise. The finished kheer on the clay stove, the rotis beside it, the low sun behind the wall,
// three step tiles unlit and the band 'Teen kadam'. Everything drawn at t = 0.
const Premise: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#f6c58f" len={dur} cam={[1, 1.05]}>
      <rect x={0} y={0} width={W} height={H} fill={DUSK} />
      <DuskSun cx={700} cy={520} r={110} />
      <rect x={0} y={600} width={W} height={200} fill={WALL} />
      <rect x={0} y={800} width={W} height={H - 800} fill={FLOOR} />
      <KheerPot x={400} y={600} s={1.9} fill={0.8} steam={0.7} id="kh36-p0" />
      <ClayStove x={400} y={770} w={380} h={140} />
      <RotiStack x={720} y={850} />
      <Band size={96}>Teen kadam</Band>
      <StepTiles on={[0, 0, 0]} />
      <Mitra x={820} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f < HIT} />
    </Stage>
  );
};

// Line 1: transform. Milk and rice fall, then the gur lump drops on the beat; the pot fills to the rim and tile 1 lights.
const PotFill: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const fill = eOut(seg(f, 22, HIT));
  const milk = seg(f, 6, 22);
  const lit = eOut(seg(f, HIT - 6, HIT + 12));
  const gurU = seg(f, HIT - 26, HIT);
  return (
    <Stage tint="#f6c58f" len={dur} cam={[1, 1.04]}>
      <rect x={0} y={0} width={W} height={H} fill={DUSK} />
      <DuskSun cx={700} cy={520} r={110} />
      <rect x={0} y={600} width={W} height={200} fill={WALL} />
      <rect x={0} y={800} width={W} height={H - 800} fill={FLOOR} />
      <KheerPot x={400} y={600} s={1.9} fill={fill} steam={0.7} id="kh36-p1" />
      <path d="M330 300 L330 596" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - milk} stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d="M330 300 L330 596" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - milk} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" fill="none" />
      {[0, 1, 2].map((k) => {
        const u = seg(f, 14 + k * 4, 30 + k * 4);
        if (u <= 0) return null;
        return <circle key={k} cx={380 + k * 20} cy={lerp(300, 596, u * u)} r={10} fill="#f8f3e3" stroke={INK} strokeWidth={4} />;
      })}
      {f <= HIT && gurU > 0 && (
        <rect x={452} y={lerp(300, 596, gurU * gurU) - 13} width={36} height={26} rx={8} fill="#9a5a22" stroke={INK} strokeWidth={5} />
      )}
      <ImpactRing x={400} y={600} at={HIT} r={170} />
      <ClayStove x={400} y={770} w={380} h={140} />
      <Band size={96}>Kadam 1</Band>
      <StepTiles on={[lit, 0, 0]} />
      <Mitra x={860} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 2: macro side view. Flame and mango-wood sticks under the pot, a roti puffing on the griddle, a salt pinch crossed out on 'namak'.
const FlameMacro: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const salt = popAt(f, HIT);
  const puff = 1 + 0.06 * Math.sin(f / 5) + 0.12 * eOut(seg(f, 4, 26));
  return (
    <Stage tint="#e8a06a" len={dur} cam={[1.1, 1]}>
      <rect x={0} y={0} width={W} height={H} fill={WALL} />
      <KheerPot x={470} y={330} s={2.5} fill={0.85} steam={0.5 + 0.5 * Math.sin(f / 9)} id="kh36-p2" />
      <ClayStove x={470} y={660} w={520} h={300} />
      <rect x={380} y={720} width={180} height={150} rx={20} fill="#2b1a10" />
      <Flame x={470} y={870} s={1.4} f={f} />
      <rect x={400} y={860} width={150} height={24} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} transform="rotate(-10 475 872)" />
      <rect x={420} y={866} width={150} height={24} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} transform="rotate(8 495 878)" />
      <ellipse cx={800} cy={720} rx={110} ry={26} fill="#4a4a52" stroke={INK} strokeWidth={6} />
      <g transform={`translate(800 700) scale(${puff})`}>
        <ellipse cx={0} cy={0} rx={80} ry={22} fill="#e9b872" stroke={INK} strokeWidth={6} />
      </g>
      <circle cx={246} cy={744} r={14} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <circle cx={268} cy={732} r={12} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <circle cx={256} cy={760} r={11} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <Cross x={256} y={746} r={44} on={salt} />
      <Band size={96}>Bina namak</Band>
      <Mitra x={130} y={1120} s={0.45} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 3: wide, low angle. The plate of kheer is lifted by two hands toward the low sun; the rays pulse; tile 2 lights.
const SunLift: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const up = eOut(seg(f, 6, HIT));
  const lift = lerp(120, 0, up);
  const pulse = 1 + 0.1 * Math.sin(f / 4);
  const lit = eOut(seg(f, HIT - 6, HIT + 12));
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  const lh = {x: 330, y: 650 + lift};
  const rh = {x: 630, y: 650 + lift};
  return (
    <Stage tint="#f6c58f" len={dur} cam={[1, 1.04]}>
      <rect x={0} y={0} width={W} height={H} fill={DUSK} />
      {rays.map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line key={deg} x1={480 + Math.cos(a) * (150 + 18 * pulse)} y1={380 + Math.sin(a) * (150 + 18 * pulse)}
            x2={480 + Math.cos(a) * (150 + 54 * pulse)} y2={380 + Math.sin(a) * (150 + 54 * pulse)} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        );
      })}
      <circle cx={480} cy={380} r={150} fill={GOLD} stroke={INK} strokeWidth={7} />
      <rect x={0} y={780} width={W} height={H - 780} fill={FLOOR} />
      <path d={`M150 900 Q 200 ${lh.y + 60} ${lh.x} ${lh.y}`} fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" />
      <path d={`M150 900 Q 200 ${lh.y + 60} ${lh.x} ${lh.y}`} fill="none" stroke={SKIN} strokeWidth={30} strokeLinecap="round" />
      <path d={`M810 900 Q 760 ${rh.y + 60} ${rh.x} ${rh.y}`} fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" />
      <path d={`M810 900 Q 760 ${rh.y + 60} ${rh.x} ${rh.y}`} fill="none" stroke={SKIN} strokeWidth={30} strokeLinecap="round" />
      <g transform={`translate(0 ${lift})`}>
        <ellipse cx={480} cy={640} rx={170} ry={40} fill="#e9eef2" stroke={INK} strokeWidth={7} />
        <ellipse cx={480} cy={626} rx={120} ry={26} fill={KHEER_TOP} stroke={INK} strokeWidth={5} />
      </g>
      <circle cx={lh.x} cy={lh.y} r={34} fill="#c68863" stroke={INK} strokeWidth={6} />
      <circle cx={rh.x} cy={rh.y} r={34} fill="#c68863" stroke={INK} strokeWidth={6} />
      <Band size={96}>Kadam 2</Band>
      <StepTiles on={[1, lit, 0]} />
      <Mitra x={860} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 4} />
    </Stage>
  );
};

// Line 4: macro close-up. A woman's face and hand at a dim quiet corner; the spoon comes to her lips; eyes closed;
// the pot sits small beside her with one scoop gone. The narrator is not on screen for this line.
const FirstBite: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const go = eOut(seg(f, 4, HIT));
  const sx = lerp(790, 500, go);
  const sy = lerp(1000, 690, go);
  const breath = 1 + 0.01 * Math.sin(f / 14);
  return (
    <Stage tint="#4b3553" len={dur} cam={[1, 1.06]}>
      <rect x={0} y={0} width={W} height={H} fill="#4b3553" />
      <circle cx={480} cy={520} r={300} fill="#e9a86a" />
      <g transform={`translate(480 1140) scale(${breath}) translate(-480 -1140)`}>
        <path d="M290 1140 Q 300 800 480 760 Q 660 800 670 1140 Z" fill="#d9482b" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </g>
      <circle cx={480} cy={560} r={190} fill={SKIN} stroke={INK} strokeWidth={7} />
      <circle cx={480} cy={372} r={68} fill={HAIR} stroke={INK} strokeWidth={6} />
      <path d="M290 540 Q 296 390 480 372 Q 664 390 670 540 Q 610 438 480 436 Q 350 438 290 540 Z" fill={HAIR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M402 560 q 30 18 60 0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M498 560 q 30 18 60 0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M455 652 q 25 14 50 0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <g transform={`translate(${sx} ${sy}) rotate(-40)`}>
        <rect x={-7} y={30} width={14} height={170} rx={7} fill={STEEL} stroke={INK} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={30} ry={40} fill={STEEL_LIGHT} stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-8} rx={20} ry={12} fill={KHEER} />
      </g>
      <KheerPot x={800} y={1000} s={0.7} fill={0.6} steam={0} id="kh36-p4" />
      <Band size={80}>Pehla niwala</Band>
    </Stage>
  );
};

// Line 5: plan view from above. The courtyard below, the lane above, the gate line between. Leaf bowls travel in arcs
// from the pot across the gate to the neighbours' hands. Tile 3 lights on the beat.
const GatePlan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const lit = eOut(seg(f, HIT - 6, HIT + 12));
  const POT = {x: 250, y: 780};
  const targets = [{x: 620, y: 290}, {x: 830, y: 320}, {x: 720, y: 220}];
  const bowls = targets.map((t, k) => {
    const u = eOut(seg(f, HIT - 26 + k * 5, HIT + 10 + k * 5));
    const x = lerp(POT.x, t.x, u);
    const y = lerp(POT.y, t.y, u) - 220 * Math.sin(Math.PI * u);
    return {x, y, shown: f >= HIT - 26 + k * 5};
  });
  return (
    <Stage tint="#f3e3bf" len={dur} cam={[1, 1.03]}>
      <rect x={0} y={0} width={W} height={H} fill="#d9b98a" />
      <rect x={0} y={430} width={W} height={H - 430} fill={FLOOR} stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={0} y={500 + k * 120} width={W} height={6} fill={INK} opacity={0.18} />
      ))}
      <rect x={0} y={412} width={W} height={36} fill={WOOD} stroke={INK} strokeWidth={6} />
      <rect x={30} y={380} width={40} height={100} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
      <rect x={890} y={380} width={40} height={100} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
      {targets.map((t, k) => (
        <g key={k}>
          <rect x={t.x - 46} y={t.y + 10} width={92} height={44} rx={14} fill="#2a9d8f" stroke={INK} strokeWidth={5} />
          <circle cx={t.x} cy={t.y - 4} r={32} fill="#c68863" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <circle cx={POT.x} cy={POT.y} r={120} fill={STEEL} stroke={INK} strokeWidth={7} />
      <circle cx={POT.x} cy={POT.y} r={lerp(70, 96, eOut(seg(f, 4, HIT)))} fill={KHEER} stroke={INK} strokeWidth={5} />
      <rect x={POT.x - 150} y={POT.y - 14} width={34} height={28} rx={9} fill={STEEL} stroke={INK} strokeWidth={6} />
      <rect x={POT.x + 116} y={POT.y - 14} width={34} height={28} rx={9} fill={STEEL} stroke={INK} strokeWidth={6} />
      {bowls.map((b, k) => (b.shown ? (
        <g key={k} transform={`translate(${b.x} ${b.y})`}>
          <path d="M-30 0 Q 0 28 30 0 Z" fill={LEAF} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ) : null))}
      <Band size={96}>Kadam 3</Band>
      <StepTiles on={[1, 1, lit]} />
      <Mitra x={860} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 6: the calendar page. The date comes from CK36_DATE. The top sheet shows the date too (front page), and it
// flies off on the beat to show the same date on the page behind. The small steaming pot sits on the courtyard strip.
const DateCalendar: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const peel = eOut(seg(f, HIT + 8, HIT + 30));
  const [day, month] = CK36_DATE.split(' ');
  const face = (
    <>
      <Txt x={W / 2} y={530} size={260} w={900}>{day}</Txt>
      <Txt x={W / 2} y={606} size={72}>{month}</Txt>
      <Txt x={W / 2} y={678} size={72}>Saturday</Txt>
    </>
  );
  return (
    <Stage tint="#f6c58f" len={dur} cam={[1, 1.03]}>
      <rect x={0} y={0} width={W} height={H} fill={DUSK} />
      <rect x={0} y={840} width={W} height={H - 840} fill={FLOOR} />
      <rect x={160} y={300} width={640} height={420} rx={24} fill="#fff8ea" stroke={INK} strokeWidth={7} />
      {face}
      <g transform={`translate(${-1100 * peel} ${260 * peel}) rotate(${-30 * peel} 480 300)`}>
        <rect x={160} y={300} width={640} height={420} rx={24} fill="#f3e2c6" stroke={INK} strokeWidth={7} />
        {face}
      </g>
      {[260, 480, 700].map((x) => (
        <circle key={x} cx={x} cy={300} r={16} fill={STEEL_LIGHT} stroke={INK} strokeWidth={5} />
      ))}
      <KheerPot x={480} y={900} s={0.7} fill={0.9} steam={0.6} id="kh36-p6" />
      <Band size={72}>Din 2: Kharna</Band>
      <Mitra x={820} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 6} />
    </Stage>
  );
};

// Line 7: the four day tiles in a row. Din 2 is lit gold with a small KheerPot and a tick; a clay-stove glow behind;
// then the shared EndCard on top, unchanged.
const DayTilesEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const lit = eOut(seg(f, HIT - 6, HIT + 12));
  const xs = [60, 280, 500, 720];
  return (
    <>
      <Stage tint="#f6c58f" len={dur}>
        <rect x={0} y={0} width={W} height={H} fill={DUSK} />
        <ellipse cx={480} cy={820} rx={360} ry={230} fill="#ffd08a" />
        <rect x={0} y={800} width={W} height={H - 800} fill={FLOOR} />
        {xs.map((x, k) => (
          <rect key={x} x={x} y={380} width={180} height={240} rx={28} fill={k === 1 ? mix(CREAM, GOLD, lit) : '#eadfc8'} stroke={INK} strokeWidth={6} />
        ))}
        <KheerPot x={370} y={540} s={0.4} fill={0.9} steam={0.6} id="kh36-p7" />
        <Tick x={430} y={420} r={34} on={lit} />
        <Txt x={370} y={680} size={60}>Din 2</Txt>
        <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
      </Stage>
      <EndCard />
    </>
  );
};

export const KHARNA_CARDS: Record<string, React.FC<P>> = {
  ck_premise_pot: Premise,
  ck_pot_fill: PotFill,
  ck_flame_macro: FlameMacro,
  ck_sun_lift: SunLift,
  ck_first_bite: FirstBite,
  ck_gate_plan: GatePlan,
  ck_date_calendar: DateCalendar,
  ck_day_tiles_end: DayTilesEnd,
};
