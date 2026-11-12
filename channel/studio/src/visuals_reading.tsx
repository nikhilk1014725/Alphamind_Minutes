// Example cards for video 20 (padhne ki habit: read the book you like): shelves, a stamp, a magnet, a comic, flipping pages.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop, Tick} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const COLS = ['#e76f51', '#2a9d8f', '#e9c46a', '#457b9d', '#9b5de5', '#f4a261'];

// A book standing on a shelf: coloured spine with two title lines.
const Spine: React.FC<{x: number; y: number; w: number; h: number; c: string; tilt?: number}> = ({x, y, w, h, c, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt} ${w / 2} ${h})`}>
    <rect x={0} y={-h} width={w} height={h} rx={5} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={8} y={-h + 18} width={w - 16} height={8} rx={4} fill="#fff" opacity={0.8} />
    <rect x={8} y={-h + 36} width={(w - 16) * 0.6} height={8} rx={4} fill="#fff" opacity={0.8} />
  </g>
);

// A seated-less reader: head and shoulders, used small.
const Reader: React.FC<{x: number; y: number; s?: number; face?: 'unsure' | 'happy'}> = ({x, y, s = 1, face = 'happy'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 120 v-50 a70 70 0 0 1 140 0 v50z" fill="#355070" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-30} r={52} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
    <path d="M-52 -40 a52 52 0 0 1 104 0 q-52 -26 -104 0z" fill={INK} />
    <circle cx={-18} cy={-26} r={6} fill={INK} /><circle cx={18} cy={-26} r={6} fill={INK} />
    {face === 'unsure'
      ? <path d="M-18 6 q 18 -10 36 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      : <path d="M-20 0 q 20 22 40 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
  </g>
);

// Line 1: a tall shelf of thick books, one reader frowning in front of it. Premise is on screen from frame 0.
const ShelfUnsure: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const q = pop(f, 14);
  return (
    <Card tint="#fff4e6">
      <svg width={900} height={620}>
        <rect x={40} y={80} width={420} height={420} rx={14} fill="#c98a4b" stroke={INK} strokeWidth={6} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={56} y={170 + r * 135} width={388} height={10} fill="#a8672f" />
            {[0, 1, 2, 3, 4, 5].map((i) => <Spine key={i} x={64 + i * 62} y={170 + r * 135} w={54} h={90 + ((i * 7 + r * 5) % 4) * 10} c={COLS[(i + r * 2) % 6]} />)}
          </g>
        ))}
        <Reader x={680} y={330} s={1.25} face="unsure" />
        <g transform={`translate(760 150) scale(${q})`}>
          <circle r={44} fill="#FFD400" stroke={INK} strokeWidth={6} /><Txt x={0} y={22} size={62}>?</Txt>
        </g>
        <Txt x={450} y={570} size={40}>Har kitaab sabke liye nahi</Txt>
      </svg>
    </Card>
  );
};

// Line 2: a red MYTH-style stamp ("Galat dhaarna") slams across a list of heavy serious titles (blank spines, no real names).
const MythStamp: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.4);
  const s = f < HIT ? interpolate(f, [4, HIT], [2.6, 1], clamp) : interpolate(f, [HIT, HIT + 5, HIT + 12], [0.92, 1.05, 1], clamp);
  const o = interpolate(f, [4, HIT], [0, 1], clamp);
  return (
    <Card tint="#f3f1ee">
      <svg width={900} height={620}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(110 ${70 + i * 118})`}>
            <rect x={0} y={0} width={680} height={92} rx={16} fill="#fff" stroke={INK} strokeWidth={5} />
            <rect x={20} y={14} width={44} height={64} rx={6} fill="#6c757d" />
            <rect x={90} y={26} width={420 - i * 40} height={14} rx={7} fill="#adb5bd" />
            <rect x={90} y={52} width={260 - i * 20} height={14} rx={7} fill="#ced4da" />
          </g>
        ))}
        <g opacity={o} transform={`translate(450 300) rotate(-10) scale(${s})`}>
          <rect x={-250} y={-70} width={500} height={140} rx={20} fill="none" stroke="#d62828" strokeWidth={12} />
          <Txt x={0} y={30} size={96} fill="#d62828">GALAT</Txt>
        </g>
        <Txt x={450} y={590} size={36} fill="#6b7288">"Bade log jo padhte hain, wahi padho"</Txt>
      </svg>
    </Card>
  );
};

// Line 3: one warm book, and a horseshoe magnet pulling the reader toward it (a reader leans in, the book glows).
const BookMagnet: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 6);
  const rx = interpolate(g, [0, 1], [130, 300]);
  return (
    <Card tint="#fff1f0">
      <svg width={900} height={620}>
        <g transform="translate(640 330)">
          <circle r={150} fill="#ffd400" opacity={0.25 + 0.2 * g} />
          <rect x={-90} y={-120} width={180} height={240} rx={12} fill="#e76f51" stroke={INK} strokeWidth={7} />
          <rect x={-70} y={-90} width={140} height={14} rx={7} fill="#fff" />
          <rect x={-70} y={-60} width={90} height={14} rx={7} fill="#fff" />
        </g>
        <g transform="translate(450 150)">
          <path d="M-60 0 v70 a60 60 0 0 0 120 0 v-70 h-46 v70 a14 14 0 0 1 -28 0 v-70z" fill="#d62828" stroke={INK} strokeWidth={6} />
          <rect x={-60} y={-6} width={46} height={26} fill="#e9ecef" stroke={INK} strokeWidth={5} />
          <rect x={14} y={-6} width={46} height={26} fill="#e9ecef" stroke={INK} strokeWidth={5} />
        </g>
        <Reader x={rx} y={440} s={0.9} face="happy" />
        <Txt x={450} y={590} size={40}>Jo kheenche, wahi khatam hoti hai</Txt>
      </svg>
    </Card>
  );
};

// Line 4: a hand sets a dull grey book down on a table and the reader smiles; the book dims.
const DullBookDown: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.45);
  const y = interpolate(f, [4, HIT], [90, 330], clamp);
  const bounce = f >= HIT ? interpolate(f, [HIT, HIT + 5, HIT + 11], [0, -10, 0], clamp) : 0;
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <rect x={60} y={430} width={780} height={34} rx={12} fill="#c98a4b" stroke={INK} strokeWidth={6} />
        <g transform={`translate(330 ${y + bounce})`}>
          <rect x={0} y={0} width={200} height={110} rx={10} fill="#adb5bd" stroke={INK} strokeWidth={7} />
          <rect x={14} y={14} width={130} height={12} rx={6} fill="#dee2e6" />
          <rect x={14} y={38} width={90} height={12} rx={6} fill="#dee2e6" />
          <path d="M210 40 q 70 -10 120 -70 v-30 h-40 v28 q-30 30 -80 40z" fill="#f1c9a5" stroke={INK} strokeWidth={6} />
        </g>
        <Reader x={650} y={330} s={1} face="happy" />
        <Txt x={450} y={570} size={40}>Boring kitaab? Rakh dijiye</Txt>
      </svg>
    </Card>
  );
};

// Line 5: a storybook, a comic and a magazine stacked, each with a green tick landing one after another.
const StoryComicMag: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const items = [
    {y: 330, c: '#2a9d8f', t: 'Kahani'},
    {y: 215, c: '#f4a261', t: 'Comic'},
    {y: 100, c: '#9b5de5', t: 'Magazine'},
  ];
  return (
    <Card tint="#eefaf5">
      <svg width={900} height={620}>
        {items.map((it, i) => {
          const s = pop(f, 6 + i * 8);
          return (
            <g key={i} transform={`translate(180 ${it.y + 40}) scale(${s})`} style={{transformOrigin: '270px 50px'}}>
              <rect x={0} y={0} width={540} height={100} rx={14} fill={it.c} stroke={INK} strokeWidth={7} />
              <rect x={0} y={74} width={540} height={26} rx={0} fill="#fff" opacity={0.85} />
              <Txt x={270} y={64} size={46} fill="#fff">{it.t}</Txt>
              <Tick x={640} y={50} r={32} on={s} />
            </g>
          );
        })}
        <Txt x={450} y={590} size={38}>Padhna toh padhna hai</Txt>
      </svg>
    </Card>
  );
};

// Line 6: an open book lit from inside; pages flip over by themselves, one after another.
const PagesFlip: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const cycle = Math.max(8, Math.round(dur / 4));
  const k = f % cycle;
  const flip = interpolate(k, [0, cycle * 0.7], [0, 1], clamp);
  const w = Math.abs(Math.cos(flip * Math.PI)) * 190;
  return (
    <Card tint="#fff9e0">
      <svg width={900} height={620}>
        <circle cx={450} cy={300} r={250} fill="#ffd400" opacity={0.28} />
        <g transform="translate(450 330)">
          <path d="M0 -150 q -110 -40 -200 0 v250 q 90 -40 200 0z" fill="#fff" stroke={INK} strokeWidth={7} />
          <path d="M0 -150 q 110 -40 200 0 v250 q -90 -40 -200 0z" fill="#fffdf4" stroke={INK} strokeWidth={7} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={30} y={-100 + i * 40} width={130} height={9} rx={4} fill="#ced4da" />)}
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-160} y={-100 + i * 40} width={130} height={9} rx={4} fill="#ced4da" />)}
          <path d={`M0 -150 q ${flip < 0.5 ? 100 * (1 - flip * 2) : -100 * (flip * 2 - 1)} -30 ${flip < 0.5 ? w : -w} 0 v250 q ${flip < 0.5 ? -60 : 60} -20 ${flip < 0.5 ? -w : w} 0z`} fill="#fff" stroke={INK} strokeWidth={5} opacity={flip > 0 && flip < 1 ? 1 : 0} />
          <line x1={0} y1={-150} x2={0} y2={100} stroke={INK} strokeWidth={6} />
        </g>
        <Txt x={450} y={590} size={40}>Pasand ki kitaab, panne palatte</Txt>
      </svg>
    </Card>
  );
};

// Line 7: a hand picks one colourful book off a library shelf; the book slides out and rises.
const LibraryPick: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 10);
  const lift = interpolate(g, [0, 1], [0, 110]);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <rect x={50} y={90} width={800} height={420} rx={14} fill="#c98a4b" stroke={INK} strokeWidth={6} />
        {[0, 1].map((r) => (
          <g key={r}>
            <rect x={66} y={290 + r * 190} width={768} height={10} fill="#a8672f" />
            {Array.from({length: 11}).map((_, i) => {
              const picked = r === 0 && i === 5;
              return <Spine key={i} x={76 + i * 68} y={290 + r * 190 - (picked ? lift : 0)} w={58} h={100 + ((i * 5 + r * 3) % 4) * 14} c={COLS[(i + r * 3) % 6]} />;
            })}
          </g>
        ))}
        <g transform={`translate(${416 + 29} ${190 - lift})`} opacity={g > 0.05 ? 1 : 0}>
          <path d="M-30 90 q -6 -50 20 -70 q 20 -14 40 0 q 14 40 0 70z" fill="#f1c9a5" stroke={INK} strokeWidth={6} />
        </g>
        <Txt x={450} y={578} size={38}>Jo pasand aaye, utha lijiye</Txt>
      </svg>
    </Card>
  );
};

export const READING_CARDS: Record<string, React.FC<P>> = {
  shelf_unsure: ShelfUnsure, myth_galat_stamp: MythStamp, book_magnet: BookMagnet, dull_book_down: DullBookDown,
  story_comic_mag: StoryComicMag, pages_flip_glow: PagesFlip, library_pick: LibraryPick,
};
