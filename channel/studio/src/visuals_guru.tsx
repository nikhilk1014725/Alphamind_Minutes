// Guru Nanak Dev Ji (video 43, "ghaal khaye"): one line from Guru Granth Sahib Ang 1245, shown as an everyday shop evening.
// Plan: scripts/visuals/43-guru-nanak-ghaal-khaye/visual-plan.json and concepts.md.
// Persistent object: one round golden roti (lines 0, 3, 5, 7).
// Guru Nanak Dev Ji is NEVER drawn: his name in text and warm light only. The Granth page is blank ruled lines.
// No Gurmukhi and no Devanagari on screen; Roman Hinglish text only.
// Frame 0 (line 0) is fully drawn: the main picture is static, only small extras animate.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Card, progress} from './visuals';
import type {Show} from './visuals';
import {DocLines, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const GOLD = '#FFD400';
const SKIN = '#c68863';
const SKIN2 = '#a86f4c';
const SKIN_KID = '#d19a73';
const ROTI = '#e8b35a';
const COUNTER = '#8a5a32';
const WOOD = '#6b4423';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Zero before the frame, then a spring pop.
const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, at));

const Shopkeeper: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <rect x={-60} y={60} width={120} height={160} rx={40} fill="#f4f1e6" />
    <circle cx={0} cy={0} r={54} fill={SKIN2} />
    <path d="M-54 -10 Q-50 -62 0 -60 Q50 -62 54 -10 Q30 -34 0 -34 Q-30 -34 -54 -10 Z" fill="#3b3b3b" />
    <circle cx={-18} cy={4} r={6} fill={INK} stroke="none" />
    <circle cx={18} cy={4} r={6} fill={INK} stroke="none" />
    <path d="M-18 26 Q0 36 18 26" fill="none" strokeLinecap="round" />
  </g>
);

const Child: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <rect x={-40} y={50} width={80} height={120} rx={28} fill="#e76f51" />
    <circle cx={0} cy={0} r={44} fill={SKIN_KID} />
    <path d="M-44 -6 Q-40 -46 0 -44 Q40 -46 44 -6 Q24 -22 0 -24 Q-24 -22 -44 -6 Z" fill="#1d1a1a" />
    <circle cx={-14} cy={4} r={5} fill={INK} stroke="none" />
    <circle cx={14} cy={4} r={5} fill={INK} stroke="none" />
  </g>
);

const Roti: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <circle r={r} fill={ROTI} />
    <circle r={r * 0.62} fill="none" stroke="#c98a3a" strokeWidth={3} />
  </g>
);

// Line 0: dusk shop, coins on the counter, the roti wrapped on a thali, a child at the door. Drawn fully at frame 0.
const ShopDusk: React.FC<P> = () => (
  <Card tint="#f7dcb0">
    <svg width={900} height={620}>
      <rect x={600} y={40} width={250} height={380} rx={20} fill="#f08c4b" stroke={INK} strokeWidth={5} />
      <circle cx={725} cy={170} r={70} fill="#ffe08a" />
      <Shopkeeper x={300} y={250} />
      <rect x={40} y={390} width={540} height={60} rx={12} fill={COUNTER} stroke={INK} strokeWidth={5} />
      <rect x={60} y={450} width={500} height={150} fill={WOOD} stroke={INK} strokeWidth={5} />
      {[170, 260, 350].map((x, k) => [0, 1, 2, 3].slice(0, 2 + (k % 2)).map((j) => (
        <ellipse key={`c${k}-${j}`} cx={x} cy={372 - j * 12} rx={34} ry={11} fill={GOLD} stroke={INK} strokeWidth={4} />
      )))}
      <ellipse cx={470} cy={380} rx={95} ry={24} fill="#c9d1e0" stroke={INK} strokeWidth={4} />
      <Roti x={470} y={350} r={48} />
      <Child x={720} y={390} />
      <Txt x={300} y={90} size={64} w={900}>Kuch diya?</Txt>
    </svg>
  </Card>
);

// Line 1: the name in warm lamplight, no figure. A small "?" pops on the question word.
const NameLight: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 4);
  const HIT = Math.round(dur * 0.45);
  return (
    <Card tint="#2a2018">
      <svg width={900} height={620}>
        <circle cx={450} cy={260} r={80 + 220 * p} fill="#ffb347" opacity={0.35} />
        <circle cx={450} cy={260} r={60 + 120 * p} fill="#ffd27a" opacity={0.45} />
        <Txt x={450} y={280} size={66} w={900} fill="#fff4e0">Guru Nanak Dev Ji</Txt>
        <path d="M410 470 Q450 500 490 470 Z" fill="#c9825a" stroke={INK} strokeWidth={4} />
        <path d="M450 430 Q466 452 458 466 Q450 474 442 466 Q434 452 450 430 Z" fill="#ff7a1a" />
        <g transform={`translate(640 170) scale(${popAt(f, HIT)})`}>
          <Txt x={0} y={40} size={130} w={900} fill={GOLD}>?</Txt>
        </g>
      </svg>
    </Card>
  );
};

// Line 2: an open Granth page on a cloth stand. Blank ruled lines only (no Gurmukhi); one Roman line lights up.
const GranthPage: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 6);
  const lit = Math.round(p * 7);
  return (
    <Card tint="#f5ecd9">
      <svg width={900} height={620}>
        <path d="M90 500 L810 500 L850 590 L50 590 Z" fill="#8a2d2d" stroke={INK} strokeWidth={5} />
        <rect x={130} y={170} width={320} height={330} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={5} />
        <rect x={450} y={170} width={320} height={330} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={5} />
        <rect x={444} y={170} width={12} height={330} fill="#d9c8a0" />
        <DocLines x={165} y={215} w={250} n={9} gap={32} />
        <DocLines x={485} y={215} w={250} n={9} gap={32} lit={lit} litColor="#d4880f" />
        <rect x={330} y={80} width={240} height={60} rx={30} fill={INK} />
        <Txt x={450} y={122} size={40} fill="#ffffff">Ang 1245</Txt>
      </svg>
    </Card>
  );
};

// Line 3: one roti breaks; the smaller part slides from the first hand to the other.
const RotiSplit: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.4);
  const u = eOut(seg(f, HIT, HIT + 22));
  const sx = lerp(500, 650, u);
  const sy = lerp(330, 350, u) - 70 * Math.sin(Math.PI * u);
  return (
    <Card tint="#fff1dd">
      <svg width={900} height={620}>
        <ellipse cx={200} cy={360} rx={130} ry={85} fill={SKIN} stroke={INK} strokeWidth={6} />
        <ellipse cx={700} cy={360} rx={130} ry={85} fill={SKIN2} stroke={INK} strokeWidth={6} />
        <Roti x={sx} y={sy} r={40} />
        <Roti x={410} y={320} r={100} />
        <Txt x={450} y={560} size={80} w={900}>Kuch</Txt>
      </svg>
    </Card>
  );
};

// Line 4: overhead view of the counter; hands at work, the roti pile grows one by one.
const CounterPlan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const START = Math.round(dur * 0.2);
  const slots: [number, number][] = [[560, 250], [650, 250], [740, 250], [560, 350], [650, 350], [740, 350]];
  return (
    <Card tint="#eef6e8">
      <svg width={900} height={620}>
        <rect x={40} y={60} width={820} height={440} rx={34} fill="#c99a64" stroke={INK} strokeWidth={6} />
        <rect x={150} y={300} width={170} height={120} rx={20} fill="#fff8e7" stroke={INK} strokeWidth={5} />
        <ellipse cx={230} cy={215} rx={62} ry={40} fill={SKIN} stroke={INK} strokeWidth={5} />
        <ellipse cx={340} cy={255} rx={55} ry={36} fill={SKIN2} stroke={INK} strokeWidth={5} />
        {slots.map(([x, y], i) => (
          <g key={`r${i}`} transform={`translate(${x} ${y}) scale(${popAt(f, START + i * 7)})`}>
            <Roti x={0} y={0} r={42} />
          </g>
        ))}
        <Txt x={450} y={570} size={58} w={900}>Pehle mehnat</Txt>
      </svg>
    </Card>
  );
};

// Line 5: at the door, the shopkeeper's hand passes a wrapped packet; the child's face lights up on the beat.
const DoorHands: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.4);
  const u = eOut(seg(f, HIT, HIT + 24));
  const smile = seg(f, HIT, HIT + 24);
  const handX = lerp(260, 600, u);
  return (
    <Card tint="#fdeedb">
      <svg width={900} height={620}>
        <rect x={560} y={70} width={280} height={500} rx={14} fill="#7a4a2e" stroke={INK} strokeWidth={6} />
        <rect x={40} y={300} width={handX - 40} height={70} rx={35} fill="#f4f1e6" stroke={INK} strokeWidth={5} />
        <ellipse cx={handX} cy={335} rx={38} ry={30} fill={SKIN2} stroke={INK} strokeWidth={5} />
        <rect x={650} y={290} width={100} height={180} rx={30} fill="#e76f51" stroke={INK} strokeWidth={5} />
        <circle cx={700} cy={220} r={62} fill={SKIN_KID} stroke={INK} strokeWidth={6} />
        <path d="M640 200 Q660 150 700 160 Q742 150 762 200 Q740 180 700 184 Q660 180 640 200 Z" fill="#1d1a1a" />
        <circle cx={680} cy={215} r={7} fill={INK} />
        <circle cx={720} cy={215} r={7} fill={INK} />
        <path d={`M680 248 Q700 ${248 + 22 * smile} 720 248`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={635} cy={340} rx={34} ry={28} fill={SKIN_KID} stroke={INK} strokeWidth={5} />
        <g transform={`translate(${handX + 10} 275)`}>
          <rect x={-10} y={0} width={90} height={70} rx={12} fill={GOLD} stroke={INK} strokeWidth={4} />
          <rect x={30} y={0} width={10} height={70} fill="#d1462f" />
        </g>
      </svg>
    </Card>
  );
};

// Line 6: a dusk road with lamps lighting one by one; two figures walk away from the camera.
const LitRoad: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 6);
  const u = seg(f, 0, dur);
  const N = 5;
  const lamps = Array.from({length: N}, (_, i) => 556 - i * 64);
  const xLeft = (y: number) => 330 + (620 - y) * 0.212;
  const xRight = (y: number) => 570 - (620 - y) * 0.212;
  return (
    <Card tint="#f08c4b">
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={250} fill="#f7b267" />
        <path d="M330 620 L570 620 L500 290 L400 290 Z" fill="#8a6a52" stroke={INK} strokeWidth={5} />
        {lamps.map((y, i) => {
          const on = p * N > i;
          return (
            <g key={`l${i}`}>
              <circle cx={xLeft(y) - 30} cy={y} r={on ? 16 : 11} fill={on ? '#ffe08a' : '#c9b58f'} stroke={INK} strokeWidth={4} />
              <circle cx={xRight(y) + 30} cy={y} r={on ? 16 : 11} fill={on ? '#ffe08a' : '#c9b58f'} stroke={INK} strokeWidth={4} />
            </g>
          );
        })}
        <g transform={`translate(440 ${lerp(560, 440, u)}) scale(${lerp(1, 0.75, u)})`} stroke={INK} strokeWidth={5}>
          <rect x={-45} y={-110} width={90} height={140} rx={36} fill="#2f3e5c" />
          <circle cx={0} cy={-150} r={36} fill="#3a2a1c" />
        </g>
        <g transform={`translate(500 ${lerp(580, 460, u)}) scale(${lerp(0.6, 0.45, u)})`} stroke={INK} strokeWidth={5}>
          <rect x={-45} y={-110} width={90} height={140} rx={36} fill="#e76f51" />
          <circle cx={0} cy={-150} r={36} fill="#1d1a1a" />
        </g>
        <Txt x={450} y={90} size={62} w={900}>Wahi raah</Txt>
      </svg>
    </Card>
  );
};

// Line 7: sunrise glow; one palm gives a small roti piece to the other palm.
const GiftSunrise: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 4);
  const HIT = Math.round(dur * 0.3);
  const u = eOut(seg(f, HIT, HIT + 26));
  const px = lerp(300, 600, u);
  const py = lerp(330, 340, u) - 60 * Math.sin(Math.PI * u);
  return (
    <Card tint="#ffe9b8">
      <svg width={900} height={620}>
        <circle cx={450} cy={210} r={150 + 40 * p} fill="#ffd23f" opacity={0.55} />
        <circle cx={450} cy={210} r={90 + 20 * p} fill="#ffe98a" opacity={0.7} />
        <ellipse cx={300} cy={400} rx={120} ry={52} fill={SKIN} stroke={INK} strokeWidth={6} />
        <ellipse cx={600} cy={400} rx={120} ry={52} fill={SKIN_KID} stroke={INK} strokeWidth={6} />
        <Roti x={px} y={py} r={38} />
        <Txt x={450} y={560} size={56} w={900}>Aaj kuch baanto</Txt>
      </svg>
    </Card>
  );
};

export const GURU_CARDS: Record<string, React.FC<P>> = {
  gn_shop_dusk: ShopDusk,
  gn_name_light: NameLight,
  gn_page: GranthPage,
  gn_roti_split: RotiSplit,
  gn_counter_plan: CounterPlan,
  gn_door_hands: DoorHands,
  gn_lit_road: LitRoad,
  gn_gift_sunrise: GiftSunrise,
};
