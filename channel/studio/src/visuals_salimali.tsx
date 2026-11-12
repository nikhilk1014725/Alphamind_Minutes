// Salim Ali (video 41, heroes lane): our own drawn cards, kinds sa_*, tags salimali and birds.
// Generic drawn man and birds, no likeness claim, no numbers except the date in the script (12 November 1896).
// dur = frames of the line; f = frame inside the line (0 at line start).
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Card, Show} from './visuals';
import {Txt, Tick, DocLines, clamp} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const SKY_TOP = '#fff3d6';
const SKY = '#ffe3a8';
const SUN = '#ffb703';
const MOON = '#e9eef6';
const GREEN = '#9bc77a';
const GREEN_D = '#7fae5f';
const PATH = '#eadbb4';
const STONE = '#cbb79b';
const STONE_LIT = '#ffd34d';
const SKIN = '#f2c29b';
const SHIRT = '#3a6ea5';
const PANT = '#4a4f63';
const HAT = '#8a5a33';
const SPARROW = '#8a6a4f';
const KING = '#e07a1f';
const BOOK = '#2f6b4f';
const RED = '#e5484d';
const TEAL = '#2a9d8f';
const O = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Smooth 0 to 1 between frames a and b.
const ramp = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
// Spring 0 to 1 starting at frame `at`.
const sp = (f: number, at: number, fps: number, damping = 13, stiffness = 170) =>
  spring({frame: f - at, fps, config: {damping, stiffness}});

type Key = {f: number; x: number; y: number};
// Feet walk between keys; each moving segment gets a small hop arc of `hop` px.
const walkTo = (f: number, keys: Key[], hop: number) => {
  let x = keys[0].x;
  let y = keys[0].y;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (f < a.f) break;
    const p = Math.min(1, (f - a.f) / Math.max(1, b.f - a.f));
    const e = p * p * (3 - 2 * p);
    const moved = a.x !== b.x || a.y !== b.y;
    x = lerp(a.x, b.x, e);
    y = lerp(a.y, b.y, e) - (moved ? hop * 4 * e * (1 - e) : 0);
  }
  return {x, y};
};

// ---------- drawn pieces ----------

const Limb: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SKIN} strokeWidth={16} strokeLinecap="round" />
  </g>
);

const Binoc: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-30} width={30} height={34} rx={9} fill={INK} />
    <rect x={4} y={-30} width={30} height={34} rx={9} fill={INK} />
    <circle cx={-19} cy={10} r={17} fill="#5b7fa3" {...O} />
    <circle cx={19} cy={10} r={17} fill="#5b7fa3" {...O} />
    <rect x={-6} y={-16} width={12} height={16} fill={INK} />
  </g>
);

const Bird: React.FC<{x: number; y: number; s?: number; fill?: string; flip?: boolean}> = ({x, y, s = 1, fill = SPARROW, flip = false}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-30 -4 L-66 -22 L-58 6 Z" fill={fill} {...O} />
    <ellipse cx={0} cy={0} rx={34} ry={22} fill={fill} {...O} />
    <circle cx={26} cy={-14} r={16} fill={fill} {...O} />
    <path d="M40 -17 L60 -10 L40 -4 Z" fill={INK} />
    <circle cx={31} cy={-19} r={4} fill={INK} />
  </g>
);

type Arm = 'down' | 'binoc' | 'hips' | 'point';
// Generic drawn man, feet at (x, y), about 340 px tall at s = 1.
const Man: React.FC<{x: number; y: number; s?: number; arm?: Arm; stride?: number}> = ({x, y, s = 1, arm = 'down', stride = 0}) => {
  const hipY = -135;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${stride} 0 ${hipY})`}>
        <rect x={-24} y={hipY} width={22} height={135} rx={9} fill={PANT} {...O} />
      </g>
      <g transform={`rotate(${-stride} 0 ${hipY})`}>
        <rect x={2} y={hipY} width={22} height={135} rx={9} fill={PANT} {...O} />
      </g>
      <rect x={-36} y={-268} width={72} height={140} rx={26} fill={SHIRT} {...O} />
      <circle cx={0} cy={-306} r={36} fill={SKIN} {...O} />
      <rect x={-28} y={-352} width={56} height={30} rx={8} fill={HAT} {...O} />
      <ellipse cx={0} cy={-322} rx={54} ry={11} fill={HAT} {...O} />
      <circle cx={-13} cy={-302} r={4.5} fill={INK} />
      <circle cx={13} cy={-302} r={4.5} fill={INK} />
      <path d="M-12 -286 Q0 -278 12 -286" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {arm === 'down' && (
        <>
          <Limb x1={-36} y1={-256} x2={-46} y2={-176} />
          <Limb x1={36} y1={-256} x2={46} y2={-176} />
        </>
      )}
      {arm === 'hips' && (
        <>
          <Limb x1={-36} y1={-256} x2={-68} y2={-206} />
          <Limb x1={-68} y1={-206} x2={-36} y2={-160} />
          <Limb x1={36} y1={-256} x2={68} y2={-206} />
          <Limb x1={68} y1={-206} x2={36} y2={-160} />
        </>
      )}
      {arm === 'binoc' && (
        <>
          <Limb x1={-36} y1={-256} x2={-14} y2={-300} />
          <Limb x1={36} y1={-256} x2={14} y2={-300} />
          <Binoc x={0} y={-300} />
        </>
      )}
      {arm === 'point' && (
        <>
          <Limb x1={-36} y1={-256} x2={-46} y2={-176} />
          <Limb x1={36} y1={-256} x2={100} y2={-236} />
          <rect x={96} y={-246} width={58} height={16} rx={4} fill={STONE_LIT} {...O} />
        </>
      )}
    </g>
  );
};

const Stone: React.FC<{x: number; y: number; w: number; h: number; label: string; lit?: boolean; fs?: number}> = ({
  x, y, w, h, label, lit = false, fs = 30,
}) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill={lit ? STONE_LIT : STONE} {...O} />
    <Txt x={x} y={y + fs * 0.35} size={fs} w={800}>{label}</Txt>
  </g>
);

// Golden-hour field with the three stepping stones (the persistent object of the video).
const Field: React.FC = () => (
  <g>
    <rect x={0} y={0} width={900} height={330} fill={SKY_TOP} />
    <rect x={0} y={330} width={900} height={290} fill={GREEN} />
    <rect x={0} y={330} width={900} height={6} fill={GREEN_D} />
    <path d="M390 330 L510 330 L800 620 L100 620 Z" fill={PATH} />
    <circle cx={790} cy={200} r={50} fill={SUN} {...O} />
  </g>
);

// Stones 1, 2 and 3 (Dekho, Likho, Batao), same place in every shot of the video.
const STONES = [
  {x: 290, y: 505, w: 190, h: 62, label: 'Dekho', fs: 30},
  {x: 440, y: 425, w: 160, h: 52, label: 'Likho', fs: 26},
  {x: 530, y: 360, w: 126, h: 42, label: 'Batao', fs: 22},
];
const TOP_OF = (i: number) => STONES[i].y - STONES[i].h / 2;

// ---------- line 0: frame 0 premise ----------
export const SaStonesIntro: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.5); // 'kadam': man hops onto stone 1, sparrow flies off
  const out = sp(f, Math.round(1.5 * fps), fps, 16, 150); // date card slides off after about 1.5 s
  const hopS = ramp(f, HIT, HIT + 36);
  const man = walkTo(f, [
    {f: 0, x: 120, y: 600},
    {f: HIT, x: 120, y: 600},
    {f: HIT + 20, x: STONES[0].x, y: TOP_OF(0)},
  ], 90);
  const bob = Math.sin((f / fps) * Math.PI * 2 * 0.8) * 2;
  return (
    <Card tint="#fff7e6">
      <svg width={900} height={620}>
        <Field />
        {STONES.map((s, i) => (
          <Stone key={s.label} x={s.x} y={s.y} w={s.w} h={s.h} label={s.label} fs={s.fs} />
        ))}
        <Bird x={lerp(250, 640, hopS)} y={lerp(452, 220, hopS) - 90 * 4 * hopS * (1 - hopS)} s={0.8} />
        <Man x={man.x} y={man.y + bob} s={0.9} arm="down" />
        <g transform={`translate(0 ${-out * 260})`}>
          <rect x={150} y={40} width={360} height={150} rx={16} fill="#ffffff" {...O} />
          <rect x={150} y={40} width={360} height={58} rx={16} fill={RED} {...O} />
          <rect x={228} y={26} width={14} height={30} rx={7} fill={INK} />
          <rect x={418} y={26} width={14} height={30} rx={7} fill={INK} />
          <Txt x={330} y={82} size={30} fill="#ffffff">12 November 1896</Txt>
          <rect x={210} y={130} width={240} height={44} rx={22} fill={INK} />
          <Txt x={330} y={160} size={26} fill="#ffffff">Salim Ali</Txt>
        </g>
        <rect x={540} y={44} width={320} height={60} rx={30} fill={INK} />
        <Txt x={700} y={86} size={34} fill="#ffffff">Teen kadam</Txt>
      </svg>
    </Card>
  );
};

// ---------- line 1: calendar flips, binoculars rise, kingfisher ----------
export const SaCalendarBino: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const flip = ramp(f, Math.round(dur * 0.35), Math.round(dur * 0.6)); // sheet flips up
  const rise = sp(f, Math.round(dur * 0.55), fps, 14, 120); // binoculars rise into view
  const kf = sp(f, Math.round(dur * 0.7), fps, 12, 170); // kingfisher pops in
  const word = sp(f, Math.round(dur * 0.62), fps, 12, 170); // 'Dekho'
  return (
    <Card tint="#fff1d6">
      <svg width={900} height={620}>
        <g transform={`translate(450 60) scale(1 ${Math.max(0.001, 1 - flip)}) translate(-450 -60)`}>
          <rect x={170} y={60} width={560} height={360} rx={22} fill="#ffffff" {...O} />
          <path d="M282 170 V420 M394 170 V420 M506 170 V420 M618 170 V420 M170 230 H730 M170 290 H730 M170 350 H730" stroke="#d5dbe8" strokeWidth={4} fill="none" />
          <rect x={170} y={60} width={560} height={110} rx={22} fill={RED} {...O} />
          <Txt x={450} y={134} size={54} fill="#ffffff">12 November 1896</Txt>
        </g>
        <path d="M560 330 Q700 318 890 250" stroke="#8a5a33" strokeWidth={16} strokeLinecap="round" fill="none" />
        <Bird x={760} y={262} s={1.6 * kf} fill={KING} />
        <Binoc x={450} y={lerp(600, 300, rise)} s={2.2} />
        <g transform={`translate(450 580) scale(${word}) translate(-450 -580)`}>
          <Txt x={450} y={580} size={64}>Dekho</Txt>
        </g>
      </svg>
    </Card>
  );
};

// ---------- line 2: 3-layer landscape scroll, sun-moon swing, walker ----------
const hills = (off: number) =>
  [-1, 0, 1, 2].map((k) => {
    const x0 = k * 520 - off;
    return `M${x0} 380 Q${x0 + 110} 262 ${x0 + 250} 330 T${x0 + 520} 380 Z`;
  }).join(' ');
const river = (off: number) =>
  [-1, 0, 1, 2].map((k) => {
    const x0 = k * 600 - off;
    return `M${x0} 440 Q${x0 + 150} 412 ${x0 + 300} 440 T${x0 + 600} 440 L${x0 + 600} 466 Q${x0 + 450} 438 ${x0 + 300} 466 T${x0} 466 Z`;
  }).join(' ');
const tent = (x: number) => (
  <g key={x}>
    <path d={`M${x} 548 L${x + 70} 458 L${x + 140} 548 Z`} fill="#fbf7ee" {...O} />
    <path d={`M${x + 58} 548 L${x + 70} 512 L${x + 82} 548 Z`} fill={INK} />
  </g>
);

export const SaLandscapeWalk: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = Math.min(1, f / Math.max(1, dur - 1)); // linear over the line
  const scroll = p * 320; // near layer travels this far
  const sunA = Math.PI * p;
  const bx = 450 - 370 * Math.cos(sunA);
  const by = 230 - 120 * Math.sin(sunA);
  const t = f / fps;
  const stride = Math.sin(t * Math.PI * 2 * 1.6) * 22;
  return (
    <Card tint="#ffeccc">
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={SKY} />
        <rect x={0} y={0} width={900} height={300} fill={SKY_TOP} />
        <circle cx={bx} cy={by} r={46} fill={p < 0.5 ? SUN : MOON} {...O} />
        {/* layer 1, far: hills (slow) */}
        <path d={hills(scroll * 0.3 % 520)} fill="#d9a977" {...O} />
        {/* layer 2, middle: river and dunes */}
        <path d={river(scroll * 0.6 % 600)} fill="#8cc3d9" {...O} />
        {[-1, 0, 1, 2].map((k) => {
          const x = k * 600 + 120 - (scroll * 0.6 % 600);
          return <ellipse key={k} cx={x} cy={520} rx={140} ry={44} fill="#f2d59b" {...O} />;
        })}
        {/* layer 3, near: ground, tents and the Doosra stone (fastest) */}
        <rect x={0} y={520} width={900} height={100} fill={GREEN_D} />
        {[-1, 0, 1, 2].map((k) => tent(k * 900 + 300 - (scroll % 900)))}
        <Stone x={160 - scroll} y={585} w={150} h={50} label="Doosra" fs={24} />
        <Man x={450} y={600} s={0.82} arm="down" stride={stride} />
        <rect x={40} y={36} width={300} height={56} rx={28} fill={INK} />
        <Txt x={190} y={74} size={30} fill="#ffffff">Doosra kadam</Txt>
      </svg>
    </Card>
  );
};

// ---------- line 3: plain India outline, dots, pencil tick ----------
const proj = (lon: number, lat: number): [number, number] => [450 + (lon - 82.5) * 20, 310 - (lat - 21.8) * 20];
// Stylized outline only: no state borders, no labels, no numbers.
const INDIA: [number, number][] = [
  [68.2, 23.6], [70.5, 27.9], [71.5, 29.5], [74.0, 31.5], [74.5, 34.0], [77.0, 35.5], [79.0, 33.5], [79.5, 31.0],
  [80.5, 30.0], [81.5, 29.5], [84.0, 27.5], [88.1, 26.4], [88.8, 27.0], [92.0, 27.5], [96.0, 28.3], [97.3, 27.5],
  [96.0, 26.0], [94.0, 24.5], [93.0, 23.0], [92.3, 22.0], [90.5, 22.5], [89.0, 21.7], [87.0, 21.5], [85.0, 19.8],
  [82.5, 17.0], [80.3, 15.5], [80.0, 13.0], [79.8, 11.5], [79.0, 9.3], [77.5, 8.1], [76.5, 9.5], [75.7, 11.8],
  [74.8, 14.0], [73.5, 16.5], [72.8, 19.0], [72.5, 21.0], [70.5, 20.8], [69.0, 22.3], [68.6, 23.0],
];
const INDIA_D = INDIA.map(([lo, la], i) => {
  const [x, y] = proj(lo, la);
  return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(' ') + ' Z';
// Plain spots that light up one after another (the 'kam' beat).
const DOTS: [number, number][] = [
  [71.5, 25.0], [73.5, 27.5], [77.5, 27.0], [80.0, 23.5], [85.0, 23.0], [93.0, 25.0], [79.0, 17.0], [77.0, 13.0], [81.0, 21.5],
];

export const SaIndiaDots: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const K = Math.round(dur * 0.4);
  const gap = Math.max(1, Math.round(dur * 0.05));
  const tick = sp(f, Math.round(dur * 0.8), fps, 12, 170);
  const pen = sp(f, Math.round(dur * 0.6), fps, 13, 150);
  return (
    <Card tint="#eef6e8">
      <svg width={900} height={620}>
        <path d={INDIA_D} fill="#d8ebc2" {...O} />
        {DOTS.map(([lo, la], i) => {
          const [x, y] = proj(lo, la);
          const d = sp(f, K + i * gap, fps, 12, 220);
          return <circle key={i} cx={x} cy={y} r={14 * d} fill={TEAL} stroke={INK} strokeWidth={4} />;
        })}
        <g transform={`translate(800 470) rotate(-40) scale(${pen})`}>
          <rect x={-80} y={-14} width={160} height={28} rx={6} fill={STONE_LIT} {...O} />
          <path d="M80 -14 L110 0 L80 14 Z" fill="#f4c7a1" {...O} />
        </g>
        <Tick x={830} y={300} r={40} on={tick} />
        <rect x={520} y={36} width={340} height={56} rx={28} fill={INK} />
        <Txt x={690} y={74} size={30} fill="#ffffff">Kam kaam hua</Txt>
      </svg>
    </Card>
  );
};

// ---------- line 4: book cover flips, sparrow hops onto the page ----------
export const SaBookSparrow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const OPEN = Math.round(dur * 0.45);
  const open = ramp(f, OPEN, OPEN + 14); // cover swings open about the left spine
  const e = ramp(f, Math.round(dur * 0.6), Math.round(dur * 0.6) + 36);
  return (
    <Card tint="#e9f3e0">
      <svg width={900} height={620}>
        <rect x={170} y={70} width={560} height={470} rx={18} fill="#fffaf0" {...O} />
        <DocLines x={230} y={150} w={440} n={9} gap={34} />
        <Bird x={lerp(940, 470, e)} y={lerp(160, 340, e) - 110 * 4 * e * (1 - e)} s={1.5} />
        <g transform={`translate(170 0) scale(${Math.max(0.001, 1 - open)} 1) translate(-170 0)`}>
          <rect x={170} y={70} width={560} height={470} rx={18} fill={BOOK} {...O} />
          <Txt x={450} y={150} size={40} fill="#ffffff">Book of Indian Birds</Txt>
          <Bird x={450} y={330} s={2.6} fill="#f4c542" />
        </g>
      </svg>
    </Card>
  );
};

// ---------- line 5: stones glow in order, man hops and stands, name band ----------
export const SaStonesGlow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const T1 = Math.round(dur * 0.12);
  const T2 = Math.round(dur * 0.42);
  const T3 = Math.round(dur * 0.74);
  const man = walkTo(f, [
    {f: 0, x: STONES[0].x, y: TOP_OF(0)},
    {f: T2, x: STONES[0].x, y: TOP_OF(0)},
    {f: T2 + 20, x: STONES[1].x, y: TOP_OF(1)},
    {f: T3, x: STONES[1].x, y: TOP_OF(1)},
    {f: T3 + 20, x: STONES[2].x, y: TOP_OF(2)},
  ], 90);
  const lit = [f >= T1, f >= T2, f >= T3];
  const arm: Arm = f >= T3 + 20 ? 'hips' : 'down';
  const band = sp(f, Math.round(dur * 0.6), fps, 14, 140);
  const bob = Math.sin((f / fps) * Math.PI * 2 * 0.8) * 2;
  return (
    <Card tint="#fff1d6">
      <svg width={900} height={620}>
        <Field />
        {STONES.map((s, i) => (
          <Stone key={s.label} x={s.x} y={s.y} w={s.w} h={s.h} label={s.label} fs={s.fs} lit={lit[i]} />
        ))}
        <Man x={man.x} y={man.y + bob} s={0.85} arm={arm} />
        <g transform={`translate(0 ${(1 - band) * 140})`}>
          <rect x={170} y={560} width={560} height={52} rx={26} fill={INK} />
          <Txt x={450} y={596} size={34} fill="#ffffff">Birdman of India</Txt>
        </g>
      </svg>
    </Card>
  );
};

export const SALIMALI_CARDS: Record<string, React.FC<P>> = {
  sa_stones_intro: SaStonesIntro,
  sa_calendar_bino: SaCalendarBino,
  sa_landscape_walk: SaLandscapeWalk,
  sa_india_dots: SaIndiaDots,
  sa_book_sparrow: SaBookSparrow,
  sa_stones_glow: SaStonesGlow,
};
