// Example cards for video 22 (C. V. Raman, why the sea looks blue): sea and sky bands, the 1921 ship,
// the mirror idea he did not accept, the note to Nature, water molecules scattering sunlight, the Nobel.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const SKY = '#8ecae6';
const SEA = '#1d4e89';
const SEA_LIT = '#2a7fd4';
const SUN = '#ffd166';
const RED = '#d62828';
const GOLD = '#f2c14e';

// Gentle sine waves along a sea surface (no randomness).
const Waves: React.FC<{y: number; f: number; c?: string; w?: number}> = ({y, f, c = '#ffffff88', w = 900}) => {
  const d = Array.from({length: 10}, (_, i) => {
    const x = i * 100 - 40 + ((f * 1.2) % 100);
    return `M${x} ${y} q 25 -10 50 0 q 25 10 50 0`;
  }).join(' ');
  return <path d={d} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" opacity={w ? 1 : 0} />;
};

// A 1920s steamship seen side-on, bow to the right; one small figure at the rail, seen from behind (no face).
const Ship: React.FC<{x: number; y: number; s?: number; figure?: boolean}> = ({x, y, s = 1, figure = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-220 0 L220 0 L180 70 L-190 70 Z" fill="#2b2d42" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-220} y={-8} width={440} height={16} fill="#d62828" stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-70} width={260} height={62} rx={8} fill="#f1f1f1" stroke={INK} strokeWidth={6} />
    {[-120, -80, -40, 0, 40, 80].map((cx) => <circle key={cx} cx={cx} cy={-40} r={9} fill={SKY} stroke={INK} strokeWidth={4} />)}
    <rect x={-60} y={-150} width={46} height={82} fill="#e9a23b" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-150} width={46} height={16} fill={INK} />
    <rect x={10} y={-140} width={46} height={72} fill="#e9a23b" stroke={INK} strokeWidth={6} />
    <rect x={10} y={-140} width={46} height={16} fill={INK} />
    <line x1={-220} y1={-30} x2={150} y2={-30} stroke={INK} strokeWidth={4} opacity={0} />
    {figure && (
      <g transform="translate(160 -8)">
        <path d="M-16 0 v-40 a16 16 0 0 1 32 0 v40z" fill="#f4f1de" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-56} r={14} fill="#3d405b" stroke={INK} strokeWidth={4} />
        <path d="M-16 -64 q16 -18 32 0" fill="#f4f1de" stroke={INK} strokeWidth={4} />
      </g>
    )}
  </g>
);

// Line 1: sky band above, sea band below; the sea glows from inside on the beat word.
const SeaSkyBands: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.6);
  const glow = interpolate(f, [HIT - 6, HIT + 6], [0, 1], clamp);
  const t = pop(f, HIT);
  return (
    <Card tint="#eaf4fb">
      <svg width={900} height={620}>
        <rect x={60} y={40} width={780} height={230} rx={26} fill={SKY} stroke={INK} strokeWidth={6} />
        <circle cx={700} cy={120} r={44} fill={SUN} stroke={INK} strokeWidth={6} />
        <rect x={60} y={290} width={780} height={230} rx={26} fill={SEA} stroke={INK} strokeWidth={6} />
        <defs><clipPath id="seaBand"><rect x={66} y={296} width={768} height={218} rx={22} /></clipPath></defs>
        <g clipPath="url(#seaBand)">
          <ellipse cx={450} cy={420} rx={300 * glow} ry={70 * glow} fill={SEA_LIT} opacity={0.9} />
          <Waves y={330} f={f} />
        </g>
        <Txt x={180} y={110} size={38} fill={INK} anchor="start">Aasman</Txt>
        <Txt x={180} y={480} size={38} fill="#fff" anchor="start">Samundar</Txt>
        <g transform={`translate(640 420) scale(${t})`}>
          <rect x={-150} y={-36} width={300} height={72} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={12} size={30} fill={SEA}>sirf aasman ka nahi</Txt>
        </g>
        <Txt x={450} y={585} size={36}>Dono neele, par ek jaise nahi</Txt>
      </svg>
    </Card>
  );
};

// Line 2: the ship crosses a calm sea; Raman stands at the rail, seen from behind.
const ShipDeck1921: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 0);
  const t = pop(f, 10);
  return (
    <Card tint="#eaf4fb">
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={330} fill={SKY} />
        <rect x={0} y={330} width={900} height={290} fill={SEA} />
        <Waves y={360} f={f} />
        <Waves y={430} f={f + 40} c="#ffffff55" />
        <Ship x={360 + 80 * g} y={330} s={1} />
        <path d={`M${180 + 80 * g} 345 q -60 8 -120 0`} fill="none" stroke="#ffffffaa" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(450 70) scale(${t})`}>
          <rect x={-270} y={-38} width={540} height={76} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={13} size={36}>London se Bombay, 1921</Txt>
        </g>
        <Txt x={450} y={560} size={38} fill="#fff">Deck par C. V. Raman</Txt>
      </svg>
    </Card>
  );
};

// Line 3: the sky above and a mirror copy of it on the sea; a red cross draws over the mirror copy.
const MirrorCross: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const cross = interpolate(f, [HIT, HIT + 10], [0, 1], clamp);
  const cloud = (x: number, y: number, s: number, o = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={0} rx={70} ry={32} fill="#fff" stroke={INK} strokeWidth={5} />
      <ellipse cx={-40} cy={-16} rx={36} ry={28} fill="#fff" stroke={INK} strokeWidth={5} />
      <ellipse cx={30} cy={-24} rx={42} ry={32} fill="#fff" stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={4} rx={66} ry={24} fill="#fff" />
    </g>
  );
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <rect x={60} y={30} width={780} height={250} rx={24} fill={SKY} stroke={INK} strokeWidth={6} />
        {cloud(260, 130, 1)}
        {cloud(600, 170, 0.8)}
        <rect x={60} y={300} width={780} height={250} rx={24} fill={SEA} stroke={INK} strokeWidth={6} />
        <g transform="translate(0 580) scale(1 -1)" opacity={0.45}>
          {cloud(260, 130, 1)}
          {cloud(600, 170, 0.8)}
        </g>
        <Txt x={760} y={350} size={30} fill="#ffffffcc" anchor="end">parchhai?</Txt>
        <g opacity={cross} stroke={RED} strokeWidth={16} strokeLinecap="round">
          <line x1={330} y1={350} x2={330 + 240 * cross} y2={350 + 160 * cross} />
          <line x1={570} y1={350} x2={570 - 240 * cross} y2={350 + 160 * cross} />
        </g>
        <Txt x={450} y={600} size={36}>Sirf parchhai? Unhone nahi maana</Txt>
      </svg>
    </Card>
  );
};

// Line 4: the ship at Bombay harbour; a folded letter marked Nature flies off the deck on an arc.
const LetterNature: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const T0 = 8;
  const T = Math.max(12, Math.round(dur * 0.55));
  const tau = interpolate(f, [T0, T0 + T], [0, 1], clamp);
  const lx = 330 + 380 * tau;
  const ly = 250 - 200 * Math.sin(Math.PI * tau * 0.9) - 40 * tau;
  const rot = -20 + 40 * tau;
  return (
    <Card tint="#fff6e8">
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={300} fill="#ffe8c2" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={560 + i * 80} y={170 - (i % 2) * 40} width={64} height={130 + (i % 2) * 40} fill="#c9ada7" stroke={INK} strokeWidth={5} />
        ))}
        <rect x={0} y={300} width={900} height={320} fill={SEA} />
        <rect x={500} y={290} width={400} height={40} fill="#8d6e63" stroke={INK} strokeWidth={6} />
        <Ship x={260} y={330} s={0.8} figure={true} />
        <g transform={`translate(${lx} ${ly}) rotate(${rot})`}>
          <rect x={-70} y={-44} width={140} height={88} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
          <path d="M-70 -44 L0 8 L70 -44" fill="none" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={34} size={26} fill={INK}>Nature</Txt>
        </g>
        <Txt x={700} y={322} size={30} fill="#fff">Bombay</Txt>
        <Txt x={450} y={570} size={38} fill="#fff">Note gaya Nature journal ko</Txt>
      </svg>
    </Card>
  );
};

// Line 5: a sunbeam enters the water; small round "anu" dots send light out in many directions.
const AnuScatter: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const beam = progress(f, dur, 2);
  const HIT = Math.round(dur * 0.55);
  const spread = interpolate(f, [HIT - 4, HIT + 14], [0, 1], clamp);
  const dots = [[330, 360], [470, 330], [600, 400], [400, 470], [540, 500], [690, 300]];
  return (
    <Card tint="#eaf4fb">
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={230} fill={SKY} />
        <circle cx={120} cy={90} r={50} fill={SUN} stroke={INK} strokeWidth={6} />
        <rect x={0} y={230} width={900} height={390} fill={SEA} />
        <Waves y={250} f={f} />
        <line x1={160} y1={130} x2={160 + 310 * beam} y2={130 + 230 * beam} stroke={SUN} strokeWidth={22} strokeLinecap="round" opacity={0.9} />
        {dots.map(([x, y], i) => (
          <g key={i}>
            {[0, 60, 120, 180, 240, 300].map((a) => {
              const r = 70 * spread;
              const rad = ((a + i * 20) * Math.PI) / 180;
              return <line key={a} x1={x} y1={y} x2={x + r * Math.cos(rad)} y2={y + r * Math.sin(rad)} stroke="#9fd3ff" strokeWidth={6} strokeLinecap="round" opacity={spread} />;
            })}
            <circle cx={x} cy={y} r={20} fill="#cfe8ff" stroke={INK} strokeWidth={5} />
          </g>
        ))}
        <Txt x={330} y={330} size={24} fill={INK}>anu</Txt>
        <Txt x={450} y={590} size={38} fill="#fff">Paani ke anu dhoop bikherte hain</Txt>
      </svg>
    </Card>
  );
};

// Line 6: the scattered light fills the water and the whole sea turns blue from inside, bottom to top.
const SeaTurnsBlue: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const fill = progress(f, dur, 4);
  const top = 560 - 330 * fill;
  return (
    <Card tint="#eaf4fb">
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={230} fill={SKY} />
        <rect x={0} y={230} width={900} height={390} fill="#5b7e99" />
        <rect x={0} y={top} width={900} height={620 - top} fill={SEA_LIT} />
        <Waves y={250} f={f} />
        {[[200, 420], [420, 360], [650, 450], [330, 520], [560, 520]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={10} fill="#e0f2ff" opacity={y > top ? 0.9 : 0.3} />
        ))}
        <Txt x={450} y={120} size={40} fill={INK}>Bikhri roshni</Txt>
        <Txt x={450} y={590} size={40} fill="#fff">Samundar neela andar se</Txt>
      </svg>
    </Card>
  );
};

// Line 7: two date tags, then a plain gold medal reading Nobel, Physics (no portrait).
const NobelMedal1930: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const a = pop(f, 4);
  const b = pop(f, Math.round(dur * 0.3));
  const m = pop(f, Math.round(dur * 0.55));
  return (
    <Card tint="#fff8e6">
      <svg width={900} height={620}>
        <g transform={`translate(220 150) scale(${a})`}>
          <rect x={-170} y={-50} width={340} height={100} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-4} size={44}>1928</Txt>
          <Txt x={0} y={34} size={26} fill="#6b7288">Raman Effect</Txt>
        </g>
        <g transform={`translate(220 330) scale(${b})`}>
          <rect x={-170} y={-50} width={340} height={100} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={16} size={50}>1930</Txt>
        </g>
        <g transform={`translate(620 260) scale(${m})`}>
          <path d="M-60 -200 L-20 -90 L20 -90 L60 -200" fill="#457b9d" stroke={INK} strokeWidth={6} />
          <circle r={130} fill={GOLD} stroke={INK} strokeWidth={8} />
          <circle r={104} fill="none" stroke="#c9952e" strokeWidth={6} />
          <Txt x={0} y={-6} size={46} fill={INK}>Nobel</Txt>
          <Txt x={0} y={40} size={32} fill={INK}>Physics</Txt>
        </g>
        <Txt x={450} y={570} size={38}>Raman Effect se Nobel tak</Txt>
      </svg>
    </Card>
  );
};

export const RAMAN_CARDS: Record<string, React.FC<P>> = {
  sea_sky_bands: SeaSkyBands, ship_deck_1921: ShipDeck1921, mirror_cross: MirrorCross,
  letter_nature: LetterNature, anu_scatter: AnuScatter, sea_turns_blue: SeaTurnsBlue, nobel_medal_1930: NobelMedal1930,
};
