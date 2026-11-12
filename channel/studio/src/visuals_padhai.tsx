// Cards for video 20 (padhne ki habit), REBUILD with the v2 look. Plan: scripts/visuals/20-padhne-ki-habit/visual-plan.json.
// One warm orange book with a gold ribbon ("aapki kitaab") is carried through all 8 lines among cold grey-blue "chahiye" books.
// Layout: "hero" cards, 960 wide, 1000 to 1100 tall, drawn at x 60, y 190 (same pattern as visuals_interview.tsx).
// Lines where the narrator stands in front (Show.castFront) keep the card's bottom-left corner clear
// (card x < 260, y > 670: the narrator is drawn at abs x 140-320, head top at abs y 861, head centre card (170, 742)).
import React, {useId} from 'react';
import {Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Show, EndCard} from './visuals';
import {CAST, Person} from './cast';
import {Eyes, Poof, Sparkle, ImpactRing, projectile, shake, squashAbout, squashStretch, tremble} from './kit';
import {InstantCtx, Tick, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';
const GOLD = '#ffb703';
const GOLD_D = '#e09f00';
const RED = '#e5484d';
const GREEN = '#2fa36b';
const ORANGE = '#f28c28';
const ORANGE_D = '#c96d12';
const GREY = '#7f8aa3';
const GREY_D = '#5d6882';
const CREAM = '#f6ecd2';
const W = 960;

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
const easeIn = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// Big card: starts fully drawn on line 0 when frame0 is on (InstantCtx), springs in otherwise.
export const Hero: React.FC<{children: React.ReactNode; tint?: string; h?: number}> = ({children, tint = '#ffffff', h = 1000}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 17, stiffness: 170}});
  const rot = interpolate(s, [0, 1], [-3, 0]);
  return (
    <div style={{
      position: 'absolute', left: 60, top: 190, width: W, height: h,
      transform: `scale(${s}) rotate(${rot}deg)`, borderRadius: 44, background: tint,
      boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={h}>{children}</svg>
    </div>
  );
};

// Expanding ring that ends by itself.
const Ping: React.FC<{x: number; y: number; at: number; r?: number; color?: string}> = ({x, y, at, r = 90, color = RED}) => {
  const f = useCurrentFrame();
  const p = (f - at) / 16;
  if (p < 0 || p > 1) return null;
  const e = 1 - Math.pow(1 - p, 3);
  return <circle cx={x} cy={y} r={r * 0.3 + r * 0.7 * e} fill="none" stroke={color} strokeWidth={11 * (1 - p) + 2} opacity={1 - p * p} />;
};

// Pill with a short word on it (label chip).
const Pill: React.FC<{x: number; y: number; w: number; h?: number; size?: number; s?: number; fill?: string; color?: string; children: string}> = ({x, y, w, h = 98, size = 64, s = 1, fill = '#fff', color = INK, children}) => (
  <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${s}) translate(${-w / 2} ${-h / 2})`}>
    <rect width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth={7} />
    <Txt x={w / 2} y={h / 2 + size * 0.34} size={size} w={900} fill={color}>{children}</Txt>
  </g>
);

// Red rubber stamp, rotated, slams in from a big scale.
const Stamp: React.FC<{x: number; y: number; w: number; h: number; size: number; at: number; rot?: number; children: string}> = ({x, y, w, h, size, at, rot = -10, children}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = lerp(2.2, 1, easeOut(f, at, at + 5));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#1b2440" fillOpacity={0.78} stroke={RED} strokeWidth={14} />
      <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={14} fill="none" stroke={RED} strokeWidth={5} />
      <Txt x={0} y={size * 0.34} size={size} w={900} fill={RED}>{children}</Txt>
    </g>
  );
};

// --- shared pieces -----------------------------------------------------------------------------

// A closed book seen from the front. (x, y) = top-left. Cold grey-blue = "chahiye", orange with a gold ribbon = "pasand".
const Book: React.FC<{x: number; y: number; w: number; h: number; color?: string; dark?: string; ribbon?: boolean; tilt?: number; sw?: number; children?: React.ReactNode}> = ({
  x, y, w, h, color = GREY, dark = GREY_D, ribbon, tilt = 0, sw = 7, children,
}) => {
  const cx = x + w / 2, cy = y + h / 2;
  return (
    <g transform={`rotate(${tilt} ${cx} ${cy})`}>
      <rect x={x + w * 0.04} y={y + h * 0.03} width={w} height={h} rx={w * 0.05} fill={CREAM} stroke={INK} strokeWidth={sw} />
      <rect x={x} y={y} width={w} height={h} rx={w * 0.05} fill={color} stroke={INK} strokeWidth={sw} />
      <rect x={x} y={y} width={w * 0.13} height={h} rx={w * 0.05} fill={dark} stroke={INK} strokeWidth={sw} />
      {ribbon && (
        <g>
          <path d={`M${x + w * 0.66} ${y - 2} V ${y + h * 1.18} L ${x + w * 0.735} ${y + h * 1.1} L ${x + w * 0.81} ${y + h * 1.18} V ${y - 2} Z`} fill={GOLD} stroke={INK} strokeWidth={sw * 0.7} strokeLinejoin="round" />
        </g>
      )}
      {children}
    </g>
  );
};

// Deterministic spines for a shelf row: x, width, height, colour.
const GREYS = ['#7f8aa3', '#6b7691', '#93a0b8', '#5d6882', '#8793ad', '#707c98'];
const spines = (x0: number, x1: number, h: number) => {
  const out: {x: number; w: number; h: number; c: string}[] = [];
  let x = x0, i = 0;
  while (x < x1 - 30) {
    const w = 38 + ((i * 37) % 5) * 9;
    out.push({x, w, h: h * (0.8 + ((i * 53) % 4) * 0.065), c: GREYS[i % GREYS.length]});
    x += w + 3;
    i++;
  }
  return out;
};
const SpineRow: React.FC<{x0: number; x1: number; yBase: number; h: number; skip?: [number, number]}> = ({x0, x1, yBase, h, skip}) => (
  <g>
    {spines(x0, x1, h).filter((s) => !skip || s.x + s.w < skip[0] || s.x > skip[1]).map((s, i) => (
      <g key={i}>
        <rect x={s.x} y={yBase - s.h} width={s.w} height={s.h} rx={6} fill={s.c} stroke={INK} strokeWidth={5} />
        {i % 3 === 0 && <rect x={s.x + 4} y={yBase - s.h + 26} width={s.w - 8} height={10} fill="#c9d1e0" />}
        {i % 3 === 1 && <rect x={s.x + 4} y={yBase - 46} width={s.w - 8} height={8} fill={GOLD_D} />}
      </g>
    ))}
  </g>
);

// Narrator drawn inside a card: (x, y) = the point between the feet, scaled by s. Mouth stays still.
const Candidate: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sequence from={-8} layout="none"><Person look={CAST.narrator} /></Sequence>
  </g>
);

// A card-drawn forearm in a teal sleeve and a pinching hand. (x, y) = the pinch point; local +x points along the arm, away from the hand.
const Hand: React.FC<{x: number; y: number; ang: number; off?: number; pinch?: number}> = ({x, y, ang, off = 0, pinch = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) translate(${off} 0)`}>
    <rect x={34} y={-46} width={900} height={92} fill="#1f8a8a" stroke={INK} strokeWidth={7} />
    <rect x={34} y={-50} width={30} height={100} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
    <ellipse cx={4} cy={0} rx={62} ry={50} fill="#c68863" stroke={INK} strokeWidth={7} />
    <ellipse cx={-18} cy={-48 + 8 * pinch} rx={36} ry={17} fill="#c68863" stroke={INK} strokeWidth={6} transform="rotate(-18 -18 -40)" />
    <ellipse cx={-34} cy={-12 + 8 * (1 - pinch)} rx={32} ry={15} fill="#c68863" stroke={INK} strokeWidth={6} />
    <ellipse cx={-34} cy={16 - 8 * (1 - pinch)} rx={30} ry={14} fill="#c68863" stroke={INK} strokeWidth={6} />
  </g>
);

const Star: React.FC<{r: number}> = ({r}) => {
  const pts = Array.from({length: 10}).map((_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
  }).join(' ');
  return <polygon points={pts} fill="#fff6c9" stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
};

// --- line 0: giant bestseller pulled from a dimmed shelf, medal falls off on "nahi" ----------------------

const ThickBook: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const FALL = 65;
  const T = 0.6;
  const mp = projectile({x0: 620, y0: 540, x1: 868, y1: 880, T, h: 70, spin: 1});
  const tau = Math.max(0, (f - FALL) / fps);
  const m = f < FALL ? {x: 620 + Math.sin(f / 4) * 0, y: 540, rot: 0} : mp(tau);
  const landF = FALL + Math.round(T * fps);
  const sq = squashStretch(f, landF, fps, 1.6);
  const wob = f < FALL ? 2.5 * Math.sin(f / 5) : 0;
  const dent = f >= FALL ? 1 : 0.0;
  // sweat drop cycles beside the head, "?" bobs above it (both outside the head: the cast is drawn in front)
  const dp = ((f + 10) % 46) / 46;
  const dsz = 22 * Math.min(1, dp / 0.15) * (dp > 0.8 ? 1 - (dp - 0.8) / 0.2 : 1);
  const qs = 1 + 0.14 * Math.max(0, Math.sin((Math.min(f, 40) - 16) / 6)) * (f >= 16 && f < 34 ? 1 : 0);
  return (
    <Hero tint="#d7dfec" h={1000}>
      {/* dimmed shelf wall of grey spines */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <SpineRow x0={-10} x1={W} yBase={300 + r * 250} h={190} />
          <rect x={0} y={300 + r * 250} width={W} height={20} fill="#8d6b4a" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <rect width={W} height={1000} fill="#1a2238" opacity={0.34} />
      <rect x={110} y={40} width={740} height={236} rx={40} fill="#f4f6fb" stroke={INK} strokeWidth={8} />
      <Txt x={480} y={132} size={96} w={900}>Achhi,</Txt>
      <Txt x={480} y={236} size={96} w={900}>par aapki?</Txt>
      {/* the thick book, pulled half out */}
      <rect x={398} y={310} width={470} height={650} rx={22} fill="#1a2238" opacity={0.35} />
      <Book x={390} y={300} w={460} h={650} color="#8895b0" dark="#5d6882" sw={9}>
        <rect x={430} y={350} width={390} height={26} rx={12} fill="#d6deef" opacity={0.7} />
        <rect x={430} y={800} width={300} height={20} rx={10} fill="#d6deef" opacity={0.6} />
        <rect x={430} y={840} width={220} height={20} rx={10} fill="#d6deef" opacity={0.6} />
        <circle cx={620} cy={540} r={92} fill="#6e7a96" opacity={dent} stroke={INK} strokeWidth={4} />
      </Book>
      {/* the gold medal */}
      <g transform={`translate(${m.x} ${m.y}) ${squashAbout(f >= landF - 5 ? sq.sx : 1, f >= landF - 5 ? sq.sy : 1, 0, 80)} rotate(${m.rot + wob})`}>
        <path d="M-40 60 L -58 168 L -28 148 L -6 176 L 10 66 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M40 60 L 58 168 L 28 148 L 6 176 L -10 66 Z" fill="#2f6fd0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle r={86} fill={GOLD} stroke={INK} strokeWidth={9} />
        <circle r={64} fill="none" stroke={GOLD_D} strokeWidth={8} />
        <Star r={42} />
      </g>
      {f < FALL && <>
        <Sparkle x={548} y={478} at={-8} s={62} />
        <Sparkle x={548} y={478} at={16} s={66} />
        <Sparkle x={680} y={600} at={55} s={80} />
        <Ping x={620} y={540} at={16} r={140} color={GOLD} />
        <Ping x={620} y={540} at={55} r={140} color={GOLD} />
      </>}
      <ImpactRing x={868} y={960} at={landF} r={150} />
      {/* the persistent object: the tiny orange book at his feet, glints once */}
      <Book x={270} y={856} w={88} h={124} color={ORANGE} dark={ORANGE_D} ribbon tilt={-9} sw={6} />
      <Sparkle x={376} y={870} at={70} s={52} />
      {/* narrator marks: "?" bubble above the head, sweat drop beside it */}
      <g transform={`translate(176 578) scale(${qs})`}>
        <path d="M-12 50 l -14 36 l 44 -26 z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle r={60} fill="#fff" stroke={INK} strokeWidth={7} />
        <Txt x={0} y={30} size={88} w={900} fill={RED}>?</Txt>
      </g>
      {dsz > 1 && (
        <g transform={`translate(262 ${700 + dp * 64})`}>
          <path d={`M0 ${-dsz} C ${dsz * 0.9} ${dsz * 0.2} ${dsz * 0.9} ${dsz * 1.1} 0 ${dsz * 1.1} C ${-dsz * 0.9} ${dsz * 1.1} ${-dsz * 0.9} ${dsz * 0.2} 0 ${-dsz} Z`} fill="#7cc6f0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
    </Hero>
  );
};

// --- line 1: leader on a podium, three readers copy him, the stamp slams on "chahiye" ----------------------

const MythQueue: React.FC<P> = () => {
  const f = useCurrentFrame();
  const HIT = 78;
  const tag = pop(f, 21);
  const lift = ease(f, 42, 54);
  const env = f >= HIT && f < 95 ? 1 - (f - HIT) / 17 : 0;
  const sk = shake(f / 30, 7 * env);
  const copies = [57, 66, 76];
  const sway = Math.sin(f / 18) * 3;
  const hop = f >= 80 && f < 96 ? Math.sin((Math.PI * (f - 80)) / 16) * 46 : 0;
  const q = f >= 57 && f < HIT;
  return (
    <Hero tint="#1b2440" h={1000}>
      <g transform={`translate(${sk.x} ${sk.y})`}>
        <polygon points="480,-20 250,760 710,760" fill="#fff3a8" opacity={0.16} transform={`rotate(${sway} 480 -20)`} />
        <rect y={900} width={W} height={100} fill="#2a3560" />
        <rect y={896} width={W} height={10} fill="#3d4a7e" />
        {/* leader on a podium, silhouette in cold blue */}
        <g>
          <rect x={300} y={400} width={360} height={240} rx={22} fill="#33417a" stroke={INK} strokeWidth={8} />
          <rect x={300} y={400} width={360} height={26} rx={10} fill="#4a5a9e" stroke={INK} strokeWidth={6} />
          <path d="M370 400 Q 372 270 480 262 Q 588 270 590 400 Z" fill="#5a6ab0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M470 270 L 480 400 L 490 270 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
          <circle cx={480} cy={186} r={62} fill="#8c98c8" stroke={INK} strokeWidth={8} />
          {/* the heavy grey book in his hands, lifts on "padhte" */}
          <g transform={`translate(0 ${-52 * lift})`}>
            <Book x={522} y={296} w={112} h={142} color={GREY} dark={GREY_D} sw={6} tilt={8} />
          </g>
        </g>
        <g transform={`translate(480 500) scale(${tag})`}>
          <rect x={-170} y={-50} width={340} height={100} rx={50} fill={GOLD} stroke={INK} strokeWidth={7} />
          <Txt x={0} y={26} size={68} w={900}>Bade log</Txt>
        </g>
        {/* three readers copy the same book, one by one */}
        {[430, 600, 770].map((x, i) => {
          const s = pop(f, copies[i]);
          return (
            <g key={x}>
              <rect x={x - 54} y={788} width={108} height={112} rx={36} fill="#3a4a8a" stroke={INK} strokeWidth={7} />
              <circle cx={x} cy={752} r={42} fill="#8c98c8" stroke={INK} strokeWidth={7} />
              <g transform={`translate(${x} 830) scale(${s}) translate(${-x} -830)`}>
                <Book x={x - 34} y={794} w={68} h={86} color={GREY} dark={GREY_D} sw={5} />
              </g>
            </g>
          );
        })}
        {/* the persistent orange book hops when the stamp lands */}
        <g transform={`translate(0 ${-hop})`}>
          <Book x={850} y={880} w={74} h={104} color={ORANGE} dark={ORANGE_D} ribbon tilt={6} sw={6} />
        </g>
        <Stamp x={540} y={650} w={720} h={170} size={104} at={HIT} rot={-8}>Galat soch</Stamp>
        <ImpactRing x={540} y={650} at={HIT} r={420} color={RED} />
        {/* narrator marks: "?" while he doubts, a gold sparkle at the stamp hit (aha) */}
        {q && (
          <g transform={`translate(176 586) scale(${pop(f, 57)})`}>
            <path d="M-12 50 l -14 36 l 44 -26 z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <circle r={58} fill="#fff" stroke={INK} strokeWidth={7} />
            <Txt x={0} y={28} size={84} w={900} fill={RED}>?</Txt>
          </g>
        )}
        <Sparkle x={176} y={570} at={HIT} s={76} />
      </g>
    </Hero>
  );
};

// --- line 2: the orange book leaps to a wall magnet, "Khatam" seal on the cover -----------------------------

const MagnetPick: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const LEAP = 53;
  const T = 0.55;
  const LAND = LEAP + Math.round(T * fps);
  const start = {x: 125, y: 640};
  const end = {x: 475, y: 400};
  const lp = projectile({x0: start.x, y0: start.y, x1: end.x, y1: end.y, T, h: 300, spin: 1});
  const a = f < LEAP ? {x: start.x, y: start.y, rot: 0} : lp(Math.max(0, (f - LEAP) / fps));
  const sq = squashStretch(f, LAND, fps, 1.8);
  const sweep = easeOut(f, 20, 50);
  const glow = f < LEAP ? 0.2 + 0.8 * easeOut(f, 18, 50) : 0.9;
  const hum = (i: number) => 0.45 + 0.4 * Math.sin(f / 5 - i * 1.2);
  const tr = tremble(f, 4);
  const shiver = f >= LEAP && f < LEAP + 22 ? 1 : 0;
  const BX = 85, BH = 240;                                   // the orange book: 170 wide, 240 tall, centred on (a.x, a.y)
  const grey: [number, number, number][] = [[300, 210, 0], [470, 250, 1], [640, 170, 2]];
  const seal = pop(f, 98);
  return (
    <Hero tint="#fbf0dc" h={1000}>
      <rect x={700} y={0} width={260} height={1000} fill="#e6d3ad" stroke={INK} strokeWidth={6} />
      <rect y={800} width={W} height={200} fill="#d9b382" stroke={INK} strokeWidth={7} />
      {/* field arcs hum from the magnet and sweep over the table */}
      <g fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" strokeDasharray="26 22">
        {[0, 1, 2, 3].map((i) => {
          const r = 130 + i * 85;
          const reach = sweep * 1.0 + 0.0;
          return <path key={i} d={`M ${600 - r * Math.cos(1.0)} ${400 - r * Math.sin(1.0)} A ${r} ${r} 0 0 0 ${600 - r * Math.cos(1.0)} ${400 + r * Math.sin(1.0)}`} opacity={Math.max(0.08, hum(i)) * (0.35 + 0.65 * reach)} />;
        })}
      </g>
      {/* the horseshoe magnet fixed on the wall, opening to the left */}
      <path d="M600 230 H 710 A 170 170 0 0 1 710 570 H 600" fill="none" stroke={INK} strokeWidth={112} strokeLinecap="butt" />
      <path d="M600 230 H 710 A 170 170 0 0 1 710 570 H 600" fill="none" stroke={RED} strokeWidth={92} strokeLinecap="butt" />
      <rect x={550} y={184} width={90} height={92} rx={8} fill="#cfd6e3" stroke={INK} strokeWidth={8} />
      <rect x={550} y={524} width={90} height={92} rx={8} fill="#cfd6e3" stroke={INK} strokeWidth={8} />
      <Pill x={110} y={60} w={430} size={76} s={pop(f, LEAP)}>Kheenche</Pill>
      {/* three grey books on the table: they only shiver */}
      {grey.map(([x, h, k]) => {
        const sh = shiver ? {x: tr.x * (k % 2 ? -1 : 1), y: 0} : {x: 0, y: 0};
        return <g key={x} transform={`translate(${sh.x} ${sh.y})`}><Book x={x - 75} y={800 - h} w={150} h={h} color={k === 1 ? '#6b7691' : GREY} dark={GREY_D} sw={7} /></g>;
      })}
      {/* glow behind the orange book, then it leaps */}
      <circle cx={a.x} cy={a.y} r={170} fill={GOLD} opacity={0.38 * glow} />
      <circle cx={a.x} cy={a.y} r={120} fill="#fff3a8" opacity={0.4 * glow} />
      <g transform={`translate(${a.x} ${a.y}) ${f >= LAND - 5 ? squashAbout(sq.sx, sq.sy, 85, 0) : ''} rotate(${a.rot})`}>
        <Book x={-BX} y={-BH / 2} w={170} h={BH} color={ORANGE} dark={ORANGE_D} ribbon sw={8}>
          <g transform={`translate(${5} ${40}) scale(${seal})`}>
            <circle r={54} fill={GREEN} stroke={INK} strokeWidth={7} />
            <path d="M-24 2 l 16 18 l 34 -40" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Book>
      </g>
      <ImpactRing x={555} y={400} at={LAND} r={200} />
      <Pill x={380} y={650} w={360} size={76} s={seal} fill={GREEN} color="#fff">Khatam</Pill>
      {f > 98 && <><Sparkle x={380} y={280} at={100} s={56} /><Sparkle x={760} y={760} at={110} s={50} /><Sparkle x={330} y={560} at={120} s={48} /></>}
      <Sparkle x={288} y={650} at={98} s={70} />
    </Hero>
  );
};

// --- line 3: a hand sets the dull, sleepy grey book down; the "Sharm" tag is struck out --------------------

const DullDown: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const TOUCH = 34;
  const down = easeIn(f, 0, TOUCH);
  const sq = squashStretch(f, TOUCH, fps, 2.2);
  const bookY = lerp(-330, 0, down);
  const handOff = easeOut(f, TOUCH + 6, TOUCH + 24);
  const BY = 215, BX = 90, BW = 480, BH = 560;
  const tagShake = f >= 45 && f < 51 ? tremble(f, 5) : {x: 0, y: 0};
  const strike = easeOut(f, 51, 57);
  const fl = easeOut(f, 57, 72);
  const tagOn = f < 72;
  const mood = f < 38 ? 'sleepy' : 'shut';
  const zz = (i: number) => {
    const p = ((f - TOUCH - i * 14) % 42) / 42;
    return f < TOUCH + i * 14 ? null : (
      <g key={i} transform={`translate(${BX + BW - 40 + p * 70} ${BY - 10 - p * 120}) scale(${0.7 + i * 0.25})`} opacity={1 - p * p}>
        <Txt x={0} y={0} size={86} w={900} fill="#7c6bd6">Z</Txt>
      </g>
    );
  };
  return (
    <Hero tint="#e3eee8" h={1000}>
      <rect y={840} width={W} height={160} fill="#c4d6cb" stroke={INK} strokeWidth={6} />
      {/* cushion */}
      <rect x={40} y={770} width={560} height={96} rx={44} fill="#b79ad8" stroke={INK} strokeWidth={8} />
      <path d="M90 800 q 40 -14 80 0 M250 800 q 40 -14 80 0 M410 800 q 40 -14 80 0" fill="none" stroke={INK} strokeWidth={5} opacity={0.4} strokeLinecap="round" />
      {/* the dull grey book, the one face of the video */}
      <g transform={`translate(0 ${bookY}) ${squashAbout(f >= TOUCH - 5 ? sq.sx : 1, f >= TOUCH - 5 ? sq.sy : 1, BX + BW / 2, BY + BH)}`}>
        <Book x={BX} y={BY} w={BW} h={BH} color={GREY} dark={GREY_D} sw={9}>
          <Eyes x={BX + BW / 2 + 20} y={BY + 170} gap={170} r={52} mood={mood} look={[0, 0.4]} seed={2} />
          <rect x={BX + 90} y={BY + 280} width={300} height={18} rx={9} fill="#d6deef" opacity={0.6} />
          <g transform={`translate(${tagShake.x} ${tagShake.y})`}>
            {tagOn && (
              <g transform={`translate(${BX + 240 + fl * 380} ${BY + 420 - fl * 260}) rotate(${-8 + fl * 52}) scale(${1 - fl * 0.4})`}>
                <rect x={-150} y={-50} width={300} height={100} rx={20} fill={RED} stroke={INK} strokeWidth={7} />
                <Txt x={0} y={26} size={68} w={900} fill="#fff">Sharm</Txt>
                <line x1={-150 + 150 * (1 - strike)} y1={0} x2={-150 + 300 * strike - 150 * (1 - strike)} y2={0} stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={strike > 0 ? 1 : 0} />
              </g>
            )}
          </g>
        </Book>
        {zz(0)}{zz(1)}
      </g>
      {/* the hand and teal forearm: lowers the book, then lets go and leaves */}
      <Hand x={BX + BW - 70} y={BY + bookY + 8 + 0} ang={-90} off={handOff * 420} />
      {/* "nahi" in green with a tick, on the strike */}
      <g transform={`translate(0 0)`}>
        <Txt x={300} y={150} size={118} w={900} fill={GREEN} o={f >= 51 ? 1 : 0}>nahi</Txt>
        <Tick x={140} y={118} r={50} on={pop(f, 51)} color={GREEN} />
      </g>
      {/* the persistent object stands glowing on the floor */}
      <circle cx={662} cy={780} r={100} fill={GOLD} opacity={0.35 + 0.1 * Math.sin(f / 6)} />
      <Book x={614} y={708} w={96} h={136} color={ORANGE} dark={ORANGE_D} ribbon sw={7} />
      {/* narrator inside the card, right side (mouth still); a small puff on "nahi" */}
      <Candidate x={846} y={960} s={0.84} />
      <Poof x={925} y={500} at={51} r={34} />
    </Hero>
  );
};

// --- line 4: overhead flat lay: storybook, comic, magazine drop on the table, each ticked --------------------

const FlatThree: React.FC<P> = () => {
  const f = useCurrentFrame();
  const items = [
    {at: 14, x: 305, y: 470, rot: -8, k: 0},
    {at: 28, x: 650, y: 490, rot: 5, k: 1},
    {at: 46, x: 560, y: 800, rot: -3, k: 2},
  ];
  const IW = 290, IH = 390;
  const draw = (k: number) => {
    if (k === 0) {
      return (
        <Book x={-IW / 2} y={-IH / 2} w={IW} h={IH} color={ORANGE} dark={ORANGE_D} ribbon sw={8}>
          <circle cx={30} cy={-60} r={62} fill={GOLD} stroke={INK} strokeWidth={6} />
          <path d="M-80 70 q 50 -40 100 0 t 100 0" fill="none" stroke="#fff3d6" strokeWidth={14} strokeLinecap="round" />
          <rect x={-70} y={110} width={160} height={16} rx={8} fill="#fff3d6" />
        </Book>
      );
    }
    if (k === 1) {
      return (
        <g>
          <rect x={-IW / 2} y={-IH / 2} width={IW} height={IH} rx={14} fill="#ffd84a" stroke={INK} strokeWidth={8} />
          <rect x={-IW / 2 + 22} y={-IH / 2 + 22} width={118} height={150} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
          <rect x={4} y={-IH / 2 + 22} width={118} height={150} rx={8} fill="#7dd3fc" stroke={INK} strokeWidth={5} />
          <rect x={-IW / 2 + 22} y={-IH / 2 + 188} width={248} height={150} rx={8} fill="#fca5a5" stroke={INK} strokeWidth={5} />
          <g transform="translate(-10 -40)">
            <ellipse rx={92} ry={52} fill="#fff" stroke={INK} strokeWidth={6} />
            <path d="M-30 44 l -12 36 l 44 -26 z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <Txt x={0} y={14} size={44} w={900}>Arre</Txt>
          </g>
        </g>
      );
    }
    return (
      <g>
        <rect x={-IW / 2} y={-IH / 2} width={IW} height={IH} rx={10} fill="#f7a8c8" stroke={INK} strokeWidth={8} />
        <rect x={-IW / 2 + 18} y={-IH / 2 + 18} width={IW - 36} height={78} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={20} r={80} fill="#c9a0e8" stroke={INK} strokeWidth={6} />
        <rect x={-100} y={140} width={200} height={14} rx={7} fill="#fff" />
        <rect x={-100} y={168} width={140} height={14} rx={7} fill="#fff" />
      </g>
    );
  };
  return (
    <Hero tint="#e8c79a" h={1000}>
      <g stroke="#c49a63" strokeWidth={5} opacity={0.6}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={0} y1={170 + i * 120} x2={W} y2={170 + i * 120} />)}</g>
      {items.map((it) => {
        const fall = easeIn(f, it.at - 9, it.at);
        const y = lerp(-420, it.y, fall);
        const land = f >= it.at;
        const s = land ? 1 + 0.05 * Math.exp(-(f - it.at) / 3) * Math.cos((f - it.at) / 1.6) : 1;
        return (
          <g key={it.k}>
            <rect x={it.x - (IW / 2) * (0.8 + 0.2 * fall) + 14} y={it.y - (IH / 2) * (0.8 + 0.2 * fall) + 18} width={IW * (0.8 + 0.2 * fall)} height={IH * (0.8 + 0.2 * fall)} rx={14} fill={INK} opacity={0.08 + 0.2 * fall} transform={`rotate(${it.rot} ${it.x} ${it.y})`} />
            <g transform={`translate(${it.x} ${y}) rotate(${it.rot}) scale(${s})`}>{draw(it.k)}</g>
          </g>
        );
      })}
      {items.map((it) => <Tick key={it.k} x={it.x + 118} y={it.y - 150} r={76} on={pop(f, it.at + 5)} color="#d99100" />)}
      {/* banner: Padhna = Padhna, builds word by word */}
      <g>
        <rect x={20} y={34} width={920} height={124} rx={34} fill="#fff" stroke={INK} strokeWidth={8} opacity={f >= 58 ? 1 : 0} />
        <Txt x={225} y={114} size={80} w={900} o={f >= 58 ? 1 : 0}>Padhna</Txt>
        <Txt x={480} y={114} size={90} w={900} o={f >= 72 ? 1 : 0} fill={GREEN}>=</Txt>
        <Txt x={735} y={114} size={80} w={900} o={f >= 80 ? 1 : 0}>Padhna</Txt>
      </g>
    </Hero>
  );
};

// --- line 5: the orange book open face-on, pages flip fast in a warm glow ------------------------------------

const PagesGlow: React.FC<P> = () => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, '');
  const FAST = 35, BURST = 44;
  const fl = f < FAST ? f / 8 : FAST / 8 + (f - FAST) / 3;
  const ph = fl - Math.floor(fl);
  const flare = easeOut(f, FAST, FAST + 10) * (f > BURST + 10 ? 0.75 : 1);
  const cx = 480, cy = 600;
  const PW = 400, PH = 620;
  const a = Math.cos(Math.PI * ph);                              // 1 -> -1 across the flip
  const wind = f >= FAST;
  const chip = pop(f, FAST);
  const flutter = (t: number) => Math.sin(f / 4 + t * 3) * 10;
  return (
    <Hero tint="#3b2417" h={1100}>
      <defs>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#ffd36a" stopOpacity={0.95} />
          <stop offset="1" stopColor="#ffd36a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={520} fill={`url(#${id}g)`} opacity={0.35 + 0.65 * flare} />
      {/* wind lines streak in from the left on the fast flips */}
      {wind && [0, 1, 2, 3, 4].map((i) => {
        const p = ((f * 14 + i * 90) % 420) / 420;
        return <line key={i} x1={20 + p * 120} y1={300 + i * 120} x2={150 + p * 160} y2={300 + i * 120} stroke="#ffe7b0" strokeWidth={8} strokeLinecap="round" opacity={0.7 * (1 - p)} />;
      })}
      {/* the open orange book */}
      <rect x={cx - PW - 28} y={cy - PH / 2 - 26} width={PW * 2 + 56} height={PH + 52} rx={30} fill={ORANGE} stroke={INK} strokeWidth={10} />
      <rect x={cx - PW} y={cy - PH / 2} width={PW} height={PH} rx={14} fill={CREAM} stroke={INK} strokeWidth={7} />
      <rect x={cx} y={cy - PH / 2} width={PW} height={PH} rx={14} fill={CREAM} stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <React.Fragment key={i}>
        <rect x={cx - PW + 50} y={cy - PH / 2 + 70 + i * 74} width={PW - 100 - (i % 3) * 40} height={14} rx={7} fill="#c9b78f" />
        <rect x={cx + 50} y={cy - PH / 2 + 70 + i * 74} width={PW - 100 - ((i + 1) % 3) * 40} height={14} rx={7} fill="#c9b78f" />
      </React.Fragment>)}
      {/* the flipping leaf: turns about the spine, shaded and with a sheen */}
      {(() => {
        const x1 = cx + PW * a;
        const sk = Math.sin(Math.PI * ph) * 40;
        return (
          <g>
            <polygon points={`${cx},${cy - PH / 2} ${x1},${cy - PH / 2 - sk} ${x1},${cy + PH / 2 - sk} ${cx},${cy + PH / 2}`} fill={a > 0 ? CREAM : '#efe3c4'} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <polygon points={`${lerp(cx, x1, 0.45)},${cy - PH / 2 - sk * 0.4} ${lerp(cx, x1, 0.6)},${cy - PH / 2 - sk * 0.4} ${lerp(cx, x1, 0.6)},${cy + PH / 2 - sk * 0.4} ${lerp(cx, x1, 0.45)},${cy + PH / 2 - sk * 0.4}`} fill="#fff" opacity={0.5 * Math.sin(Math.PI * ph)} />
          </g>
        );
      })()}
      <rect x={cx - 8} y={cy - PH / 2} width={16} height={PH} fill="#c96d12" opacity={0.5} />
      {/* gold ribbon fluttering below the spine */}
      <path d={`M${cx - 16} ${cy + PH / 2 - 10} q ${flutter(0)} 70 ${6 + flutter(1)} 140 l 28 -22 l 24 30 q ${flutter(2)} -80 ${-flutter(1)} -150 Z`} fill={GOLD} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* the burst of pages fanning out on "palatte" */}
      {f >= BURST && f < BURST + 26 && [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const p = (f - BURST) / 26;
        const ang = -150 + i * 50;
        const r = 120 + 420 * (1 - Math.pow(1 - p, 3));
        const sc = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
        return (
          <g key={i} transform={`translate(${cx + Math.cos((ang * Math.PI) / 180) * r} ${cy + Math.sin((ang * Math.PI) / 180) * r * 0.8}) rotate(${ang + 90 + p * 200}) scale(${sc})`}>
            <rect x={-46} y={-62} width={92} height={124} rx={8} fill={CREAM} stroke={INK} strokeWidth={6} />
            <rect x={-28} y={-30} width={56} height={9} rx={4} fill="#c9b78f" /><rect x={-28} y={-6} width={40} height={9} rx={4} fill="#c9b78f" />
          </g>
        );
      })}
      <Sparkle x={cx - 340} y={cy - 360} at={BURST} s={70} />
      <Sparkle x={cx + 340} y={cy - 380} at={BURST + 3} s={64} />
      <Sparkle x={cx} y={cy - 410} at={BURST + 6} s={78} />
      <Sparkle x={cx + 420} y={cy + 300} at={BURST + 9} s={60} />
      <Pill x={110} y={64} w={740} h={118} size={84} s={chip} fill={GOLD}>Jaldi palatte</Pill>
    </Hero>
  );
};

// --- line 6: shop front flips into a library; a hand picks the orange book -----------------------------------

const ShopPick: React.FC<P> = () => {
  const f = useCurrentFrame();
  const flipDn = ease(f, 23, 29), flipUp = ease(f, 29, 35);
  const sx = f < 29 ? 1 - 0.96 * flipDn : 0.04 + 0.96 * flipUp;
  const lib = f >= 29;
  const bounce = f >= 11 && f < 20 ? -26 * Math.sin((Math.PI * (f - 11)) / 9) : 0;
  const dim = easeOut(f, 63, 72);
  const lean = easeOut(f, 63, 78) * 12;
  const u1 = easeOut(f, 86, 98);                               // lift out
  const u2 = ease(f, 98, 112);                                 // swing toward us
  const sc = lerp(1, 1.6, u2);
  const bw = lerp(64, 220, u2), bh = lerp(180, 300, u2);
  const cx = lerp(402, 430, u2), cy = lerp(700 - 170 * u1, 470, u2);
  const grab = f >= 86;
  const handOff = f < 86 ? (1 - ease(f, 70, 86)) * 420 : easeOut(f, 106, 124) * 520;
  const tx = cx, ty = cy - (bh * sc) / 2 + 22;
  const showHand = f >= 70 && f < 128;
  const sway = Math.sin(f / 9) * 5;
  const wall = lib ? '#e9dfc7' : '#9a6b43';
  const rows = [{yb: 520, h: 170}, {yb: 790, h: 170}];
  return (
    <Hero tint="#bfe3f7" h={1000}>
      <rect y={880} width={W} height={120} fill="#8fb8a0" stroke={INK} strokeWidth={6} />
      {/* shop body with a two-row shelf */}
      <g transform={`translate(380 0) scale(${sx} 1) translate(-380 0)`}>
        <rect x={60} y={300} width={640} height={590} fill={wall} stroke={INK} strokeWidth={8} />
        {/* signboard and canopy (the "front": flips to the library) */}
        <g transform={`translate(0 ${bounce})`}>
          <rect x={150} y={54} width={460} height={118} rx={22} fill={lib ? '#2f6f4f' : '#fff'} stroke={INK} strokeWidth={8} />
          <Txt x={380} y={140} size={92} w={900} fill={lib ? '#fff' : INK}>{lib ? 'Library' : 'Dukaan'}</Txt>
        </g>
        {!lib ? (
          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${40 + i * 84} 190 H ${124 + i * 84} V 270 a 42 42 0 0 1 -84 0 Z`} fill={i % 2 ? '#fff' : RED} stroke={INK} strokeWidth={6} />)}
          </g>
        ) : (
          <g>
            <path d="M60 300 V 230 Q 60 170 140 170 H 620 Q 700 170 700 230 V 300 Z" fill="#cdb98f" stroke={INK} strokeWidth={8} />
            <path d="M150 300 V 250 Q 150 200 210 200 Q 270 200 270 250 V 300 Z" fill="#cfeaff" stroke={INK} strokeWidth={6} />
            <path d="M490 300 V 250 Q 490 200 550 200 Q 610 200 610 250 V 300 Z" fill="#cfeaff" stroke={INK} strokeWidth={6} />
            <g transform={`rotate(${sway} 380 176)`}>
              <line x1={380} y1={176} x2={380} y2={226} stroke={INK} strokeWidth={6} />
              <path d="M350 270 L 410 270 L 396 228 L 364 228 Z" fill="#ffe36e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            </g>
          </g>
        )}
        {rows.map((r, i) => (
          <g key={i}>
            <SpineRow x0={72} x1={690} yBase={r.yb + (i ? 0 : 0)} h={r.h} skip={i === 1 ? [352, 450] : undefined} />
            <rect x={60} y={r.yb} width={640} height={20} fill="#6b4a2c" stroke={INK} strokeWidth={6} />
          </g>
        ))}
        <rect x={60} y={300} width={640} height={590} fill="#1a2238" opacity={0.36 * dim} />
      </g>
      {/* the orange spine in the middle row: dims the rest, glows, leans, gets picked */}
      <g>
        <circle cx={cx} cy={cy} r={(bh * sc) * 0.75} fill={GOLD} opacity={0.3 * dim * (1 - 0.65 * u2)} />
        <g transform={`translate(${cx} ${cy}) rotate(${lean * (1 - u1)}) scale(${sc}) translate(${-cx} ${-cy})`}>
          <rect x={cx - bw / 2} y={cy - bh / 2} width={bw} height={bh} rx={8} fill={ORANGE} stroke={INK} strokeWidth={7} />
          <rect x={cx - bw / 2} y={cy - bh / 2} width={Math.max(10, bw * 0.13)} height={bh} rx={6} fill={ORANGE_D} stroke={INK} strokeWidth={6} />
          {u2 > 0.4 && <path d={`M${cx + bw * 0.16} ${cy - bh / 2 - 2} V ${cy + bh / 2 + 36} L ${cx + bw * 0.23} ${cy + bh / 2 + 22} L ${cx + bw * 0.30} ${cy + bh / 2 + 36} V ${cy - bh / 2 - 2} Z`} fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
          {u2 <= 0.4 && <rect x={cx - 6} y={cy - bh / 2 + 22} width={20} height={10} fill={GOLD} />}
        </g>
      </g>
      {showHand && <Hand x={tx} y={ty} ang={-35} off={handOff} pinch={grab ? 0 : 1} />}
      {f >= 98 && <><Sparkle x={cx + 200} y={cy - 180} at={100} s={64} /><Sparkle x={cx - 220} y={cy - 40} at={106} s={56} /><Sparkle x={cx + 150} y={cy + 190} at={112} s={52} /></>}
      <Pill x={40} y={894} w={560} h={102} size={80} s={pop(f, 98)} fill={GOLD}>Utha lijiye</Pill>
      {/* narrator as the customer, bottom right, in front of the shop (mouth still) */}
      <Candidate x={850} y={980} s={0.66} />
    </Hero>
  );
};

// --- line 7: the open orange book on a sunrise horizon; the shared end card sits on top --------------------------

const SunriseBook: React.FC<P> = () => {
  const f = useCurrentFrame();
  const RING0 = 14, RING1 = 36, UP = 50;
  const turn = ease(f, RING0, RING1);
  const rise = easeOut(f, UP, UP + 26);
  const lift = easeOut(f, UP, UP + 10);
  const R = 232;
  const circ = 2 * Math.PI * R;
  const bx = 620, by = 1130;
  const rays = Array.from({length: 14}).map((_, i) => (i / 14) * 360 + f * 1.6);
  const sunY = lerp(by + 40, by - 150, rise);
  const sunR = 128 * Math.min(1, rise * 1.4);
  return (
    <>
      <EndCard />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {/* horizon mound */}
        <ellipse cx={bx} cy={by + 210} rx={440} ry={90} fill="#6fb39a" stroke={INK} strokeWidth={8} />
        {/* sun disc rising from behind the book, rays keep turning */}
        {rise > 0 && (
          <g>
            <g transform={`translate(${bx} ${sunY})`}>
              {rays.map((a, i) => <line key={i} x1={Math.cos((a * Math.PI) / 180) * (sunR + 22)} y1={Math.sin((a * Math.PI) / 180) * (sunR + 22)} x2={Math.cos((a * Math.PI) / 180) * (sunR + 58)} y2={Math.sin((a * Math.PI) / 180) * (sunR + 58)} stroke={GOLD} strokeWidth={14} strokeLinecap="round" opacity={rise} />)}
              <circle r={sunR} fill="#ffd54a" stroke={INK} strokeWidth={9} />
            </g>
          </g>
        )}
        {/* the gold ring: one full turn on "1 minute" (no digits) */}
        <g transform={`translate(${bx} ${by - 40})`}>
          <circle r={R} fill="none" stroke="#fff3c9" strokeWidth={26} opacity={0.8} />
          <circle r={R} fill="none" stroke={INK} strokeWidth={42} opacity={turn > 0 ? 1 : 0} strokeDasharray={`${circ * turn} ${circ}`} transform="rotate(-90)" strokeLinecap="round" />
          <circle r={R} fill="none" stroke={GOLD} strokeWidth={26} strokeDasharray={`${circ * turn} ${circ}`} transform="rotate(-90)" strokeLinecap="round" />
        </g>
        {/* the open orange book on the horizon, lifts on "behtar" */}
        <g transform={`translate(0 ${-52 * lift})`}>
          <path d={`M${bx - 250} ${by + 110} L ${bx - 250} ${by - 60} Q ${bx - 130} ${by - 90} ${bx} ${by - 40} Q ${bx + 130} ${by - 90} ${bx + 250} ${by - 60} L ${bx + 250} ${by + 110} Q ${bx + 130} ${by + 70} ${bx} ${by + 120} Q ${bx - 130} ${by + 70} ${bx - 250} ${by + 110} Z`} fill={ORANGE} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d={`M${bx - 226} ${by + 86} L ${bx - 226} ${by - 40} Q ${bx - 120} ${by - 60} ${bx - 10} ${by - 20} L ${bx - 10} ${by + 96} Q ${bx - 120} ${by + 56} ${bx - 226} ${by + 86} Z`} fill={CREAM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${bx + 226} ${by + 86} L ${bx + 226} ${by - 40} Q ${bx + 120} ${by - 60} ${bx + 10} ${by - 20} L ${bx + 10} ${by + 96} Q ${bx + 120} ${by + 56} ${bx + 226} ${by + 86} Z`} fill={CREAM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${bx + 150} ${by + 56} V ${by + 190} L ${bx + 176} ${by + 168} L ${bx + 202} ${by + 190} V ${by + 46} Z`} fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
        {f >= UP && <>
          <Sparkle x={bx - 330} y={by - 220} at={UP + 2} s={70} />
          <Sparkle x={bx + 340} y={by - 260} at={UP + 8} s={64} />
          <Sparkle x={bx - 120} y={by - 360} at={UP + 14} s={58} />
          <Sparkle x={bx + 180} y={by - 380} at={UP + 20} s={66} />
          <Sparkle x={bx - 360} y={by + 40} at={UP + 26} s={56} />
          <Sparkle x={bx + 380} y={by + 20} at={UP + 32} s={60} />
          <Sparkle x={bx} y={by - 430} at={UP + 40} s={54} />
        </>}
        {/* narrator: a gold sparkle at his head on "behtar" */}
        <Sparkle x={350} y={880} at={UP} s={74} />
      </svg>
    </>
  );
};

export const PADHAI_CARDS: Record<string, React.FC<P>> = {
  pd_thick_book: ThickBook,
  pd_myth_queue: MythQueue,
  pd_magnet_pick: MagnetPick,
  pd_dull_down: DullDown,
  pd_flat_three: FlatThree,
  pd_pages_glow: PagesGlow,
  pd_shop_pick: ShopPick,
  pd_sunrise_book: SunriseBook,
};
