// Bachat jar (video 42, money lane, normal Short): our own drawn cards, kinds bj_*, tag bachat-jar.
// A glass jar on a shelf fills with Rs 50 notes. Numbers on cards only from the script/facts: 50, 7, 350, 30, 1,500, 365, 18,250.
// Jar fill levels are a picture of "more", NOT to scale. No arrows, growth curves, interest or returns imagery (PRINCIPLES 4).
// dur = frames of the line; f = frame inside the line (0 at line start).
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Card, Show} from './visuals';
import {Txt, clamp} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const WHITE = '#ffffff';
const WALL = '#fff3e0';
const WALL_W = '#f6e2c2';
const WOOD = '#b8804a';
const WOOD_D = '#7d4f2a';
const GLASS = '#e4f3f4';
const COIN = '#f0b431';
const COIN_D = '#b97a12';
const NOTE = '#9fd8b4';
const NOTE_D = '#4f9a72';
const SKIN = '#f2c29b';
const SLEEVE = '#3a6ea5';
const TEAL = '#2a9d8f';
const RED = '#e5484d';
const GOLD = '#ffd34d';
const GOLD_D = '#e0a526';
const O = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Smooth 0 to 1 between frames a and b.
const ramp = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
// Spring 0 to 1 starting at frame `at`.
const sp = (f: number, at: number, fps: number, damping = 13, stiffness = 170) =>
  spring({frame: f - at, fps, config: {damping, stiffness}});
// Slow sine bob (never random).
const bob = (f: number, fps: number, amp: number) => Math.sin((f / fps) * Math.PI * 2 * 0.6) * amp;

// Shelf board along the bottom of the card. The jar stands on it.
const Shelf: React.FC<{y?: number}> = ({y = 560}) => (
  <g>
    <rect x={0} y={y} width={900} height={620 - y} fill={WOOD} />
    <rect x={0} y={y} width={900} height={12} fill={WOOD_D} />
  </g>
);

// Wall calendar: white sheet, red top, plain boxes (no day numbers). Ticked boxes are teal.
const Calendar: React.FC<{x: number; y: number; w: number; h: number; cols: number; rows: number; ticked: (i: number) => boolean}> = ({
  x, y, w, h, cols, rows, ticked,
}) => {
  const cw = (w - 36) / cols;
  const ch = (h - 84) / rows;
  const s = Math.min(cw, ch) - 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={WHITE} {...O} />
      <rect x={x} y={y} width={w} height={44} rx={18} fill={RED} {...O} />
      {Array.from({length: cols * rows}, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const cx = x + 18 + c * cw + (cw - s) / 2;
        const cy = y + 62 + r * ch + (ch - s) / 2;
        return (
          <rect key={i} x={cx} y={cy} width={s} height={s} rx={6}
            fill={ticked(i) ? TEAL : '#eef1f6'} stroke="#c9d2df" strokeWidth={3} />
        );
      })}
    </g>
  );
};

// A Rs 50 note hanging from (x, y) = its top centre.
const Note: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={0} width={160} height={78} rx={8} fill={NOTE} {...O} />
    <rect x={-64} y={10} width={128} height={58} rx={5} fill="none" stroke={NOTE_D} strokeWidth={3} />
    <Txt x={0} y={50} size={30}>Rs 50</Txt>
  </g>
);

const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 22}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={COIN} {...O} strokeWidth={4} />
    <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke={COIN_D} strokeWidth={4} />
  </g>
);

// Glass jar with a wooden lid. level 0 to 1 = how full (a picture of "more", not to scale).
const Jar: React.FC<{id: string; x: number; y: number; w: number; h: number; level: number}> = ({id, x, y, w, h, level}) => {
  const lv = Math.max(0, Math.min(1, level));
  const top = y + h - lv * h;
  const stripes: number[] = [];
  for (let yy = top + 26; yy < y + h - 6; yy += 26) stripes.push(yy);
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={y} width={w} height={h} rx={44} />
        </clipPath>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={44} fill={GLASS} />
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={top} width={w} height={lv * h + 1} fill={COIN} />
        {stripes.map((yy) => (
          <line key={yy} x1={x} x2={x + w} y1={yy} y2={yy} stroke={COIN_D} strokeWidth={4} />
        ))}
      </g>
      <rect x={x} y={y} width={w} height={h} rx={44} fill="none" {...O} />
      <rect x={x + w * 0.12} y={y + 34} width={w * 0.08} height={h * 0.4} rx={12} fill={WHITE} opacity={0.75} />
      <rect x={x - 14} y={y - 30} width={w + 28} height={36} rx={12} fill={WOOD_D} {...O} />
    </g>
  );
};

// Generic drawn hand. (x, y) = the fingertips that hold the note or coin. The arm comes in from the top edge.
const Hand: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x - 46} y={-30} width={92} height={70} rx={16} fill={SLEEVE} {...O} />
    <rect x={x - 34} y={36} width={68} height={Math.max(4, y - 62 - 36)} rx={28} fill={SKIN} {...O} />
    <ellipse cx={x} cy={y - 62} rx={46} ry={32} fill={SKIN} {...O} />
    <rect x={x - 27} y={y - 44} width={20} height={50} rx={10} fill={SKIN} {...O} />
    <rect x={x - 7} y={y - 46} width={20} height={54} rx={10} fill={SKIN} {...O} />
    <rect x={x + 13} y={y - 44} width={20} height={50} rx={10} fill={SKIN} {...O} />
    <ellipse cx={x + 44} cy={y - 44} rx={14} ry={26} fill={SKIN} {...O} />
  </g>
);

// ---------- line 0: frame 0 premise (the cover): jar, hand with Rs 50 note, calendar, gold text ----------
export const BjShelfHand: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55); // 'hoga': the question mark pops over the jar
  const q = sp(f, HIT, fps, 9, 200);
  const dy = bob(f, fps, 4);
  const sway = Math.sin((f / fps) * Math.PI * 2 * 0.5) * 3;
  return (
    <Card tint={WALL}>
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={WALL} />
        <Calendar x={660} y={96} w={190} h={230} cols={3} rows={4} ticked={() => false} />
        <Shelf />
        <Jar id="bj-jar-0" x={330} y={250} w={240} h={310} level={0.12} />
        <g transform={`translate(0 ${dy})`}>
          <Note x={450} y={140} rot={sway} />
          <Hand x={450} y={140} />
        </g>
        <g transform={`translate(230 300) scale(${q})`}>
          <Txt x={0} y={50} size={140} fill={INK}>?</Txt>
        </g>
        <rect x={210} y={8} width={480} height={46} rx={23} fill={INK} />
        <Txt x={450} y={42} size={32} fill={GOLD}>Roz Rs 50</Txt>
        <rect x={290} y={572} width={320} height={40} rx={20} fill={INK} />
        <Txt x={450} y={602} size={26} fill={WHITE}>Saal bhar mein?</Txt>
      </svg>
    </Card>
  );
};

// ---------- line 1: macro, evening window light, the note drops into the jar ----------
export const BjDrop: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.3); // the hand lets go of the note
  const LAND = HIT + 26; // the note is in the jar about 0.9 s later
  const e = ramp(f, HIT, LAND);
  const nx = lerp(200, 450, e) + Math.sin(f * 0.5) * 12 * (1 - e);
  const ny = lerp(60, 226, e * e); // falls faster and faster (gravity-like ease)
  const rot = Math.sin(f * 0.45) * 14 * (1 - e);
  const lv = 0.12 + 0.08 * ramp(f, LAND, LAND + 8);
  return (
    <Card tint={WALL_W}>
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={WALL_W} />
        <rect x={560} y={30} width={300} height={150} rx={16} fill="#ffe9a8" {...O} />
        <path d="M560 180 L860 180 L700 250 L300 250 Z" fill="#fff6c9" opacity={0.6} />
        <rect x={700} y={30} width={6} height={150} fill={INK} />
        <rect x={560} y={100} width={300} height={6} fill={INK} />
        <Shelf y={580} />
        <Jar id="bj-jar-1" x={240} y={210} w={420} h={370} level={lv} />
        <Hand x={200} y={60} />
        {f < LAND ? <Note x={nx} y={ny} rot={rot} /> : null}
        <rect x={20} y={520} width={210} height={46} rx={23} fill={INK} />
        <Txt x={125} y={552} size={28} fill={WHITE}>Roz shaam</Txt>
      </svg>
    </Card>
  );
};

// ---------- line 2: 7-box week strip, each tick drops a note into the jar, jar rises to a low line ----------
export const BjWeek: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const first = Math.round(dur * 0.1);
  const step = Math.round(dur * 0.11);
  const tickAt = (k: number) => first + k * step;
  const JX = 370;
  const JY = 300;
  const JW = 160;
  const JH = 260;
  let level = 0;
  for (let k = 0; k < 7; k++) {
    level += (0.25 / 7) * ramp(f, tickAt(k) + 12, tickAt(k) + 18);
  }
  // "Rs 350" lands on the spoken 350: about 1.3 s into this line (line starts at 7.3 s, 350 at about 8.6 s).
  const tag = sp(f, Math.round(1.3 * fps), fps, 12, 180);
  return (
    <Card tint={WALL}>
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={WALL} />
        <Shelf />
        {Array.from({length: 7}, (_, k) => {
          const x0 = 72 + k * 110;
          const cx = x0 + 48;
          const cy = 168;
          const s = sp(f, tickAt(k), fps, 12, 220);
          return (
            <g key={k}>
              <rect x={x0} y={120} width={96} height={96} rx={14} fill={WHITE} {...O} />
              <g transform={`translate(${cx} ${cy}) scale(${Math.max(0, s)}) translate(${-cx} ${-cy})`}>
                <path d={`M${cx - 28} ${cy + 2} L${cx - 6} ${cy + 26} L${cx + 30} ${cy - 24}`}
                  stroke={TEAL} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>
            </g>
          );
        })}
        {Array.from({length: 7}, (_, k) => {
          const t = ramp(f, tickAt(k), tickAt(k) + 12);
          if (f < tickAt(k) || f >= tickAt(k) + 12) return null;
          return <Note key={k} x={450} y={lerp(228, 262, t)} s={0.7} />;
        })}
        <Jar id="bj-jar-2" x={JX} y={JY} w={JW} h={JH} level={level} />
        <rect x={72} y={52} width={180} height={50} rx={25} fill={INK} />
        <Txt x={162} y={86} size={30} fill={WHITE}>7 din</Txt>
        <g transform={`translate(700 430) scale(${Math.max(0, tag)}) translate(-700 -430)`}>
          <rect x={570} y={400} width={260} height={60} rx={30} fill={GOLD} {...O} />
          <Txt x={700} y={442} size={40} fill={INK}>Rs 350</Txt>
        </g>
      </svg>
    </Card>
  );
};

// ---------- line 3: split: 30 boxes crossed off fast (left), jar one third full (right), slow push ----------
export const BjMonth: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Times are seconds from this card's start (the line starts at 12.77 s). Boxes all crossed by 13.3 s.
  const X0 = Math.round(0.1 * fps); // first box starts
  const X1 = Math.round(0.53 * fps); // last box finishes (13.3 s in the video)
  const XR = 4; // frames for one cross
  const xstep = (X1 - XR - X0) / 29;
  // "Rs 1,500" lands on the spoken 1,500 (about 13.4 s = 0.63 s into this line); the finished card holds after it.
  const TAG = Math.round(0.63 * fps);
  const first = Math.round(dur * 0.12); // jar fill timing, unchanged
  const push = 1 + 0.05 * (f / Math.max(1, dur - 1));
  const lv = lerp(0.2, 0.33, ramp(f, first, Math.round(dur * 0.8)));
  const tag = sp(f, TAG, fps, 12, 180);
  return (
    <Card tint={WALL}>
      <svg width={900} height={620}>
        <g transform={`translate(450 310) scale(${push}) translate(-450 -310)`}>
          <rect x={0} y={0} width={900} height={620} fill={WALL} />
          {Array.from({length: 30}, (_, k) => {
            const x0 = 40 + (k % 6) * 66;
            const y0 = 150 + Math.floor(k / 6) * 66;
            const a = X0 + k * xstep;
            const e = ramp(f, a, a + XR);
            return (
              <g key={k}>
                <rect x={x0} y={y0} width={56} height={56} rx={10} fill={WHITE} {...O} strokeWidth={4} />
                <line x1={x0 + 12} y1={y0 + 12} x2={lerp(x0 + 12, x0 + 44, e)} y2={lerp(y0 + 12, y0 + 44, e)}
                  stroke={RED} strokeWidth={7} strokeLinecap="round" />
                <line x1={x0 + 44} y1={y0 + 12} x2={lerp(x0 + 44, x0 + 12, e)} y2={lerp(y0 + 12, y0 + 44, e)}
                  stroke={RED} strokeWidth={7} strokeLinecap="round" />
              </g>
            );
          })}
          <Shelf />
          <Jar id="bj-jar-3" x={600} y={300} w={200} h={260} level={lv} />
          <rect x={40} y={70} width={170} height={50} rx={25} fill={INK} />
          <Txt x={125} y={104} size={30} fill={WHITE}>30 din</Txt>
          <g transform={`translate(700 110) scale(${Math.max(0, tag)}) translate(-700 -110)`}>
            <rect x={570} y={80} width={260} height={60} rx={30} fill={GOLD} {...O} />
            <Txt x={700} y={122} size={40} fill={INK}>Rs 1,500</Txt>
          </g>
        </g>
      </svg>
    </Card>
  );
};

// ---------- line 4: "50 x 365" over a 365-box year grid, one sweep fills it teal, fully ticked at the end ----------
export const BjYear: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const first = Math.round(dur * 0.12);
  const end = Math.round(dur * 0.8);
  const done = Math.round(365 * ramp(f, first, end)); // boxes ticked so far (0 to 365)
  const title = sp(f, 0, fps, 12, 170);
  const tag = sp(f, 0, fps, 12, 170);
  return (
    <Card tint={WALL}>
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={WALL} />
        <g transform={`translate(450 92) scale(${Math.max(0, title)}) translate(-450 -92)`}>
          <Txt x={450} y={92} size={84} fill={INK}>50 x 365</Txt>
        </g>
        <g transform={`translate(450 136) scale(${Math.max(0, tag)}) translate(-450 -136)`}>
          <rect x={350} y={112} width={200} height={46} rx={23} fill={INK} />
          <Txt x={450} y={144} size={28} fill={WHITE}>365 din</Txt>
        </g>
        {Array.from({length: 365}, (_, i) => {
          const col = i % 20;
          const row = Math.floor(i / 20);
          const isHead = done < 365 && i === done - 1; // gold head only while the sweep runs; fully ticked at the end
          return (
            <rect key={i} x={52 + col * 40} y={180 + row * 23} width={36} height={20} rx={4}
              fill={i < done ? (isHead ? GOLD_D : TEAL) : WHITE} stroke="#c9d2df" strokeWidth={2} />
          );
        })}
      </svg>
    </Card>
  );
};

// ---------- line 5: jar fills to the brim, 18,250 pops in (no count-up digits), equation chip ----------
export const BjFull: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.5);
  const lv = lerp(0.33, 1, ramp(f, Math.round(dur * 0.12), HIT));
  const pulse = f >= HIT ? 1 + 0.05 * Math.exp(-(f - HIT) / 7) : 1;
  const num = sp(f, HIT, fps, 11, 180);
  const eq = sp(f, HIT + 10, fps, 12, 180);
  return (
    <Card tint={WALL}>
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={WALL} />
        <Shelf />
        <g transform={`translate(450 380) scale(${pulse}) translate(-450 -380)`}>
          <Jar id="bj-jar-5" x={300} y={215} w={300} h={345} level={lv} />
        </g>
        <g transform={`translate(450 118) scale(${Math.max(0, num)}) translate(-450 -118)`}>
          <Txt x={450} y={118} size={100} fill={INK}>Rs 18,250</Txt>
        </g>
        <g transform={`translate(450 590) scale(${Math.max(0, eq)}) translate(-450 -590)`}>
          <rect x={200} y={568} width={500} height={44} rx={22} fill={INK} />
          <Txt x={450} y={600} size={30} fill={WHITE}>50 x 365 = 18,250</Txt>
        </g>
      </svg>
    </Card>
  );
};

// ---------- line 6: full jar on the shelf, lamp glow, calendar fully ticked, one last coin drops in ----------
export const BjShelfEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const DROP = Math.round(dur * 0.35);
  const LAND = DROP + 22;
  const e = ramp(f, DROP, LAND);
  const coinX = lerp(640, 450, e);
  const coinY = lerp(140, 236, e) - 60 * 4 * e * (1 - e); // small lift, then falls into the jar
  const drift = -6 * (f / Math.max(1, dur - 1));
  return (
    <Card tint={WALL}>
      <svg width={900} height={620}>
        <rect x={0} y={0} width={900} height={620} fill={WALL} />
        <g transform={`translate(${drift} 0)`}>
          <circle cx={450} cy={380} r={300} fill="#ffe08a" opacity={0.35} />
          <Calendar x={60} y={70} w={240} h={260} cols={7} rows={4} ticked={() => true} />
          <Shelf />
          {f < LAND ? <Coin x={coinX} y={coinY} /> : null}
          <Jar id="bj-jar-6" x={330} y={250} w={240} h={310} level={1} />
          <Hand x={640} y={118} />
        </g>
        <rect x={250} y={572} width={400} height={40} rx={20} fill={INK} />
        <Txt x={450} y={602} size={28} fill={WHITE}>Roz ki aadat</Txt>
      </svg>
    </Card>
  );
};

export const BACHAT_CARDS: Record<string, React.FC<P>> = {
  bj_shelf_hand: BjShelfHand,
  bj_drop: BjDrop,
  bj_week: BjWeek,
  bj_month: BjMonth,
  bj_year: BjYear,
  bj_full: BjFull,
  bj_shelf_end: BjShelfEnd,
};
