// Cards for video 22 (C. V. Raman, why the sea is blue), REBUILD with the v2 look.
// Plan: scripts/visuals/22-cv-raman/visual-plan.json and concepts.md. Kinds ram_* (8), tags raman-sea + hero.
// The 7 old v1 kinds stay in visuals_raman.tsx (still registered).
// Each line is a hero card: Hero from visuals_padhai.tsx, 960x1120 at (60,190). Card space (0,0) = card top-left.
// The narrator stands in front, bottom-left (abs x 140-320): card x < 290 and y > 650 stay clear of key content.
// Times in comments are seconds from the start of the line's card. The `dur` prop is in frames (Example passes frames).
import React from 'react';
import {Easing, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Show, EndCard} from './visuals';
import {Hero} from './visuals_padhai';
import {ImpactRing, Sparkle, breathe, projectile, squashAbout, squashStretch} from './kit';
import {FONT, clamp} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const GOLD = '#FFD400';
const GOLD_PALE = '#fff3c9';
const DEEP = '#0d4f8b';
const DEEPER = '#0a3d6e';
const MID = '#1a86c9';
const PALE = '#d6f3ff';
const SKY = '#9fd8f5';
const RED = '#e63946';
const NAVY = '#1b1340';
const W = 960;
const H = 1120;
const NARR = {x: 275, y: 700};   // spot beside the narrator's head (card space): sparkles on his beats

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

const useClock = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {f, fps, S: (s: number) => Math.round(s * fps)};   // S: seconds -> frames
};

// ---------- shared pieces (every card of this video uses these) ----------

// The one gold sunbeam of this video: same colour and width on every card. (x1,y1) -> (x2,y2), card space.
export const SunBeam: React.FC<{x1: number; y1: number; x2: number; y2: number; f: number; w?: number}> = ({x1, y1, x2, y2, f, w = 1}) => {
  const k = w * (1 + 0.03 * Math.sin(f * 0.1));   // slow shimmer, no randomness
  return (
    <g strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={GOLD} strokeOpacity={0.25} strokeWidth={140 * w} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={60 * k} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={GOLD} strokeWidth={48 * k} />
    </g>
  );
};

// Gold sun disc with turning rays (the source of the beam).
export const SunDisc: React.FC<{x: number; y: number; r: number; f: number; turn?: number}> = ({x, y, r, f, turn = 0.6}) => {
  const rays = Array.from({length: 12}, (_, i) => (i / 12) * 360 + f * turn);
  return (
    <g>
      {rays.map((a, i) => {
        const c = Math.cos((a * Math.PI) / 180);
        const s = Math.sin((a * Math.PI) / 180);
        return <line key={i} x1={x + c * (r + 14)} y1={y + s * (r + 14)} x2={x + c * (r + 42)} y2={y + s * (r + 42)} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />;
      })}
      <circle cx={x} cy={y} r={r} fill={GOLD} stroke={INK} strokeWidth={8} />
    </g>
  );
};

// Pale cloud (flat, no outline).
const Cloud: React.FC<{x: number; y: number; s?: number; fill?: string}> = ({x, y, s = 1, fill = '#ffffff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx={-74} cy={0} r={46} />
    <circle cx={-8} cy={-34} r={64} />
    <circle cx={66} cy={-4} r={52} />
    <rect x={-120} y={-6} width={240} height={56} rx={28} />
  </g>
);

// Wave crests rolling along rows of the water (no randomness: one period every 160 px).
const Crests: React.FC<{rows: number[]; f: number; speed?: number; color?: string}> = ({rows, f, speed = 1, color = '#ffffffcc'}) => (
  <g fill="none" stroke={color} strokeWidth={9} strokeLinecap="round">
    {rows.map((y, r) => {
      const off = ((f * speed * (1 + 0.15 * r)) % 160) - 160;
      let d = `M${off} ${y}`;
      for (let x = 0; x < W + 320; x += 160) d += ' q40 -22 80 0 t80 0';
      return <path key={r} d={d} />;
    })}
  </g>
);

// Chip (white pill with a short word). Pops in at `at` seconds; the caller swaps chips with a hard cut, never two at once.
const Chip: React.FC<{x: number; y: number; w: number; h?: number; size?: number; at: number; fill?: string; color?: string; children: string}> = ({
  x, y, w, h = 100, size = 56, at, fill = '#ffffff', color = INK, children,
}) => {
  const {f, fps, S} = useClock();
  const a = S(at);
  if (f < a) return null;
  const s = spring({frame: f - a, fps, config: {damping: 11, stiffness: 150}});
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth={7} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight={900} fill={color} fontFamily={FONT}>{children}</text>
    </g>
  );
};

// Centred bold text (card space).
const T: React.FC<{x: number; y: number; size: number; color?: string; children: string}> = ({x, y, size, color = INK, children}) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={900} fill={color} fontFamily={FONT}>{children}</text>
);

// Ring that grows and thins to nothing (ends by itself, no fade).
const Ring: React.FC<{x: number; y: number; at: number; life: number; r1: number; color?: string; width?: number}> = ({x, y, at, life, r1, color = MID, width = 12}) => {
  const f = useCurrentFrame();
  const u = (f - at) / life;
  if (u < 0 || u > 1) return null;
  const e = 1 - Math.pow(1 - u, 3);
  return <circle cx={x} cy={y} r={40 + (r1 - 40) * e} fill="none" stroke={color} strokeWidth={width * (1 - u) + 1} />;
};

// ---------- line 0: premise. Sea close-up, sun beam; the sticker flips on "nahi" ----------
const SeaPremise: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(4.40);
  const sq = squashStretch(f, HIT, fps);
  const shrink = 1 - ease(f, HIT, HIT + S(0.5));    // reflection shrinks away on "nahi" (no fade)
  const glow = ease(f, HIT, HIT + S(0.5));          // deep water rises from below on the beat
  const bub = 1 - ease(f, HIT, HIT + S(0.25));      // '?' bubble shrinks away on "nahi"
  const cx = 470;
  const cy = 330;
  return (
    <Hero tint={DEEP} h={H}>
      <defs>
        <linearGradient id="r0-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MID} />
          <stop offset="1" stopColor={DEEP} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill="url(#r0-sea)" />
      <Crests rows={[520, 660, 800, 940, 1080]} f={f} color="#ffffffd0" />
      <rect x={0} y={H - 560 * glow} width={W} height={560 * glow} fill={DEEPER} />
      {/* sky reflection floating on the water, drifting, then shrinking away */}
      <g transform={`translate(${cx} ${cy}) scale(${shrink}) translate(${-cx} ${-cy})`}>
        <g transform={`translate(${10 * Math.sin(f * 0.05)} 0)`}>
          <Cloud x={300} y={310} s={1.5} fill="#bfe9ff" />
          <Cloud x={650} y={400} s={1.2} fill="#bfe9ff" />
        </g>
      </g>
      <SunBeam x1={860} y1={150} x2={560} y2={770} f={f} />
      <SunDisc x={860} y={150} r={62} f={f} />
      {/* sticker: flips on "nahi" (hard swap, squash) */}
      <g transform={squashAbout(sq.sx, sq.sy, 410, 211)}>
        <rect x={60} y={96} width={700} height={230} rx={40} fill={GOLD} stroke={INK} strokeWidth={9} />
        {f < HIT ? (
          <>
            <T x={410} y={190} size={80}>Samundar neela</T>
            <T x={410} y={292} size={80}>kyun?</T>
          </>
        ) : (
          <>
            <T x={410} y={190} size={80}>Sirf aasman</T>
            <T x={410} y={292} size={80}>nahi</T>
          </>
        )}
      </g>
      {f >= HIT && <ImpactRing x={410} y={211} at={HIT} r={260} />}
      {/* puzzled '?' bubble above the narrator's head */}
      <g transform={`translate(250 560) scale(${bub}) translate(-250 -560)`}>
        <path d="M230 600 L250 640 L268 600 Z" fill="#ffffff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={250} cy={560} r={52} fill="#ffffff" stroke={INK} strokeWidth={7} />
        <T x={250} y={586} size={72}>?</T>
      </g>
    </Hero>
  );
};

// ---------- line 1: 1921 ship sails out of the card's centre, figure at the rail, "Raman" ----------
// Ship drawn in its own space: origin at the waterline centre, scale 0.9, deck at y -122.
const ShipVoyage: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(4.56);                                  // "Raman"
  const sail = ease(f, S(0.3), S(4.4));
  const X0 = lerp(560, 360, sail);                      // sails about 200 px to the left
  const figX = X0 + 0.9 * 200;
  const figTop = 500 - 0.9 * 178;
  const breath = breathe(f, fps);
  const wake = 60 + 30 * Math.sin(f * 0.08);
  return (
    <Hero tint={SKY} h={H}>
      <defs>
        <linearGradient id="r1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdeeff" />
          <stop offset="1" stopColor={SKY} />
        </linearGradient>
        <linearGradient id="r1-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MID} />
          <stop offset="1" stopColor={DEEP} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={500} fill="url(#r1-sky)" />
      <rect x={0} y={500} width={W} height={H - 500} fill="url(#r1-sea)" />
      <Crests rows={[570, 690, 810, 930, 1050]} f={f} speed={1} color="#ffffffb0" />
      <SunBeam x1={860} y1={390} x2={X0 + 110} y2={400} f={f} w={0.8} />
      <SunDisc x={860} y={390} r={60} f={f} />
      <g transform={`translate(${X0} 500) scale(0.9)`}>
        {/* wake behind the stern, on the water */}
        <ellipse cx={-400} cy={4} rx={wake} ry={12} fill="#ffffff" />
        <ellipse cx={-440} cy={16} rx={wake * 0.6} ry={8} fill="#ffffff" />
        {/* hull, funnels, superstructure, deck, rail */}
        <path d="M-380 -70 L370 -70 L300 0 L-300 0 Z" fill="#2b2d42" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {[-290, -200, -110, -20, 70, 160, 240].map((x) => (
          <circle key={x} cx={x} cy={-38} r={12} fill={SKY} stroke={INK} strokeWidth={4} />
        ))}
        <rect x={-200} y={-210} width={280} height={90} fill="#ffffff" stroke={INK} strokeWidth={7} />
        <rect x={-220} y={-330} width={64} height={120} fill={RED} stroke={INK} strokeWidth={7} />
        <rect x={-130} y={-300} width={64} height={90} fill={RED} stroke={INK} strokeWidth={7} />
        <line x1={-300} y1={-122} x2={-300} y2={-300} stroke={INK} strokeWidth={6} />
        <rect x={-370} y={-122} width={740} height={52} fill="#f4f1e8" stroke={INK} strokeWidth={7} />
        {/* one figure seen from behind at the rail: no face */}
        <g transform={`translate(200 -122) scale(1 ${breath}) translate(-200 122)`}>
          <path d="M170 -122 Q170 -176 200 -178 Q230 -176 230 -122 Z" fill={NAVY} />
          <circle cx={200} cy={-200} r={26} fill={NAVY} />
        </g>
      </g>
      <Sparkle x={figX} y={figTop} at={HIT} s={56} />
      <Sparkle x={NARR.x} y={NARR.y} at={HIT} s={60} />
      <Chip x={460} y={100} w={760} h={100} size={54} at={0.3}>London se Bombay, 1921</Chip>
      <Chip x={720} y={592} w={360} h={84} size={46} at={4.56} fill="#fff7d6">C. V. Raman</Chip>
    </Hero>
  );
};

// ---------- line 2: the mirror idea he did not accept; a red X on the copy at "parchhai" ----------
const MirrorTest: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(2.37);                                  // "parchhai"
  const BUB = S(1.2);
  const SEA_Y = 620;
  const copyK = easeOut(f, S(0.4), S(0.7));             // mirror copy unfolds from the sea line
  const xDraw = ease(f, HIT, HIT + S(0.3));
  const cl1 = 14 * Math.sin(f * 0.05);
  const cl2 = 12 * Math.sin(f * 0.04 + 1);
  const bubPop = f < BUB ? 0 : f < HIT ? spring({frame: f - BUB, fps, config: {damping: 11, stiffness: 150}}) : 1 - ease(f, HIT, HIT + S(0.25));
  return (
    <Hero tint="#f6ecd2" h={H}>
      <defs>
        <linearGradient id="r2-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MID} />
          <stop offset="1" stopColor={DEEP} />
        </linearGradient>
        <clipPath id="r2-clip">
          <rect x={80} y={SEA_Y} width={800} height={440} rx={36} />
        </clipPath>
      </defs>
      {/* sky panel and sea panel */}
      <rect x={80} y={150} width={800} height={450} rx={36} fill="#bfe9ff" stroke={INK} strokeWidth={8} />
      <rect x={80} y={SEA_Y} width={800} height={440} rx={36} fill="url(#r2-sea)" stroke={INK} strokeWidth={8} />
      {/* faint mirror copy of the sky under the sea line, unfolding */}
      <g transform={`translate(0 ${SEA_Y}) scale(1 ${copyK}) translate(0 ${-SEA_Y})`}>
        <g transform={`translate(0 ${2 * SEA_Y}) scale(1 -1)`} opacity={0.35}>
          <Cloud x={330 + cl1} y={300} s={1.3} />
          <Cloud x={640 + cl2} y={390} s={1.0} />
        </g>
      </g>
      <g clipPath="url(#r2-clip)">
        <Crests rows={[700, 790, 880, 970]} f={f} speed={0.6} color="#ffffff55" />
      </g>
      {/* sky: clouds drifting, sun top-right */}
      <Cloud x={330 + cl1} y={300} s={1.3} />
      <Cloud x={640 + cl2} y={390} s={1.0} />
      <SunBeam x1={860} y1={230} x2={640} y2={SEA_Y} f={f} />
      <line x1={640} y1={SEA_Y} x2={900} y2={690} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
      <SunDisc x={860} y={230} r={56} f={f} />
      {/* red X draws across the copy on "parchhai" */}
      <g>
        <line x1={330} y1={760} x2={630} y2={1040} stroke={INK} strokeWidth={38} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - xDraw} />
        <line x1={630} y1={760} x2={330} y2={1040} stroke={INK} strokeWidth={38} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - xDraw} />
        <line x1={330} y1={760} x2={630} y2={1040} stroke={RED} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - xDraw} />
        <line x1={630} y1={760} x2={330} y2={1040} stroke={RED} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - xDraw} />
      </g>
      {f >= HIT && <ImpactRing x={480} y={900} at={HIT} r={230} color={RED} />}
      {f >= HIT && <Sparkle x={640} y={SEA_Y} at={HIT} s={50} />}
      {/* '?' bubble above the narrator turns into a gold sparkle on "parchhai" */}
      <g transform={`translate(240 560) scale(${bubPop}) translate(-240 -560)`}>
        <path d="M220 600 L240 640 L258 600 Z" fill="#ffffff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={240} cy={560} r={52} fill="#ffffff" stroke={INK} strokeWidth={7} />
        <T x={240} y={586} size={72}>?</T>
      </g>
      {f >= HIT && <Sparkle x={240} y={560} at={HIT} s={70} />}
      {/* chip: "Aasman ki parchhai?" then red "Nahi" (hard swap) */}
      {f < HIT && <Chip x={440} y={215} w={620} h={100} size={54} at={0.2}>Aasman ki parchhai?</Chip>}
      {f >= HIT && <Chip x={480} y={215} w={320} h={100} size={64} at={2.37} fill={RED} color="#ffffff">Nahi</Chip>}
    </Hero>
  );
};

// ---------- line 3: overhead deck, figure at the rail, folded letter flies to the "Nature" tile on "Nature" ----------
const DeckPlan: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(1.89);                                  // "Nature"
  const tau = Math.max(0, f / fps - 1.40);              // the letter lifts on "note" (1.40 s)
  const fly = projectile({x0: 340, y0: 650, x1: 800, y1: 400, T: 0.49, h: 260, spin: 1})(tau);
  const breath = breathe(f, fps);
  const flicker = 0.35 + 0.15 * Math.sin(f * 0.3);
  const planks = Array.from({length: 11}, (_, i) => 120 + i * 90);
  return (
    <Hero tint="#c49a6c" h={H}>
      {planks.map((y) => (
        <line key={y} x1={34} y1={y} x2={926} y2={y} stroke="#a57b4f" strokeWidth={4} />
      ))}
      {/* bow at the top */}
      <path d="M180 0 H780 L880 120 H80 Z" fill="#2b2d42" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* dark rails along both sides */}
      <rect x={0} y={0} width={34} height={H} fill="#2b2d42" stroke={INK} strokeWidth={6} />
      <rect x={926} y={0} width={34} height={H} fill="#2b2d42" stroke={INK} strokeWidth={6} />
      {/* sunspot on the deck, flickers */}
      <ellipse cx={430} cy={300} rx={110} ry={56} fill={GOLD} opacity={flicker} />
      {/* pale background behind the journal tile, tile glows gold after the landing */}
      <rect x={660} y={150} width={280} height={380} rx={30} fill="#eef8ff" stroke={INK} strokeWidth={8} />
      {f >= HIT && <rect x={676} y={166} width={248} height={348} rx={18} fill={GOLD} />}
      <rect x={690} y={180} width={220} height={300} rx={14} fill="#ffffff" stroke={INK} strokeWidth={8} />
      <T x={800} y={262} size={52}>Nature</T>
      <text x={800} y={310} textAnchor="middle" fontSize={30} fontWeight={800} fill="#5d6882" fontFamily={FONT}>journal</text>
      {/* quay strip with bollards (arrival at Bombay) */}
      <rect x={0} y={1000} width={W} height={120} fill="#9aa3ad" stroke={INK} strokeWidth={8} />
      {[150, 400, 650, 880].map((x) => (
        <rect key={x} x={x - 28} y={1030} width={56} height={50} rx={12} fill="#5a6270" stroke={INK} strokeWidth={6} />
      ))}
      {/* one figure from behind at the right rail: head and shoulders, no face */}
      <g transform={`translate(760 900) scale(1 ${breath}) translate(-760 -900)`}>
        <path d="M660 900 Q660 820 760 820 Q860 820 860 900 Z" fill="#3a4a6b" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={760} cy={770} r={44} fill={NAVY} stroke={INK} strokeWidth={7} />
      </g>
      {/* folded letter: lifts, arcs with one full spin, lands on the tile */}
      <g transform={`translate(${fly.x} ${fly.y}) rotate(${fly.rot})`}>
        <rect x={-44} y={-30} width={88} height={60} rx={6} fill="#ffffff" stroke={INK} strokeWidth={6} />
        <path d="M-44 -30 L0 6 L44 -30" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {f >= HIT && <ImpactRing x={800} y={400} at={HIT} r={170} />}
      {f >= HIT && <Sparkle x={900} y={190} at={HIT} s={56} />}
      <Chip x={615} y={1040} w={560} h={100} size={46} at={1.89}>Note: Nature journal</Chip>
    </Hero>
  );
};

// ---------- line 4: "Dhoop andar" -> "Anu bikherte": the split card. Dots on the right fire blue rays on "bikherte" ----------
const SplitScatter: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(2.60);                                  // "bikherte"
  const deep = interpolateColors(f, [0, HIT, HIT + S(0.5)], [MID, DEEPER, DEEPER]);
  const MOL_L: [number, number][] = [[130, 430], [230, 410], [330, 450], [420, 420], [300, 480], [110, 540], [210, 520], [320, 560], [415, 540], [150, 620], [260, 640], [370, 650]];
  const MOL_R: [number, number][] = [[560, 460], [660, 420], [770, 470], [870, 430], [600, 600], [700, 570], [810, 640], [890, 600], [560, 760], [680, 740], [790, 820], [880, 790]];
  const jit = (i: number) => ({dx: 5 * Math.sin(f * 0.12 + i), dy: 5 * Math.cos(f * 0.1 + i * 1.3)});
  return (
    <Hero tint="#ffffff" h={H}>
      <defs>
        <clipPath id="r4-clip">
          <rect x={490} y={160} width={430} height={930} rx={44} />
        </clipPath>
      </defs>
      {/* left: pale clear water; right: deep water (deepens on the key word) */}
      <rect x={40} y={160} width={430} height={930} rx={44} fill={PALE} stroke={INK} strokeWidth={8} />
      <rect x={490} y={160} width={430} height={930} rx={44} fill={deep} stroke={INK} strokeWidth={8} />
      {/* left: thick gold sunbeam from the top-left */}
      <SunBeam x1={105} y1={245} x2={300} y2={560} f={f} />
      <SunDisc x={105} y={245} r={48} f={f} turn={0.3} />
      {MOL_L.map(([x, y], i) => {
        const j = jit(i);
        return <circle key={`l${i}`} cx={x + j.dx} cy={y + j.dy} r={16} fill="#ffffff" stroke={INK} strokeWidth={5} />;
      })}
      {/* right: dim dots light up one by one; the first eight fire a blue ray outward */}
      <g clipPath="url(#r4-clip)">
        {MOL_R.slice(0, 8).map(([x, y], i) => {
          const start = HIT + Math.round(i * 0.04 * fps);
          const L = 170 * easeOut(f, start, start + S(0.5));
          const a = (i / 8) * Math.PI * 2;
          return (
            <line key={`ray${i}`} x1={x + Math.cos(a) * 24} y1={y + Math.sin(a) * 24} x2={x + Math.cos(a) * (24 + L)} y2={y + Math.sin(a) * (24 + L)} stroke={SKY} strokeWidth={12} strokeLinecap="round" />
          );
        })}
      </g>
      {MOL_R.map(([x, y], i) => {
        const j = jit(i + 20);
        const on = f >= HIT + Math.round(i * 0.04 * fps);
        return <circle key={`r${i}`} cx={x + j.dx} cy={y + j.dy} r={16} fill={on ? '#ffffff' : '#7fb8e6'} stroke={INK} strokeWidth={5} />;
      })}
      {f >= HIT && <Sparkle x={NARR.x} y={NARR.y} at={HIT} s={60} />}
      {f < HIT && <Chip x={480} y={80} w={600} h={96} size={52} at={0.2}>Dhoop andar</Chip>}
      {f >= HIT && <Chip x={480} y={80} w={600} h={96} size={52} at={2.60} fill={GOLD}>Anu bikherte</Chip>}
    </Hero>
  );
};

// ---------- line 5: "Bikhri roshni" -> "Samundar neela": the water floods blue from the beam point ----------
const SeaFillsBlue: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(1.60);                                  // "neela"
  const BX = 600;
  const BY = 600;
  const flood = easeOut(f, HIT, HIT + S(0.5));
  return (
    <Hero tint={PALE} h={H}>
      <Crests rows={[300, 420, 540, 660, 780, 900, 1020]} f={f} speed={0.8} color="#ffffffaa" />
      {/* ripple rings from the beam point, every 0.4 s, before the flood (drawn under the flood) */}
      {[0, 1, 2, 3].map((k) => (
        <Ring key={k} x={BX} y={BY} at={S(0.2 + 0.4 * k)} life={S(0.9)} r1={260} color={MID} width={12} />
      ))}
      {/* radial flood from the beam point (a growing disc, not a wipe) */}
      <circle cx={BX} cy={BY} r={1400 * flood} fill={DEEP} />
      {f >= HIT && <Crests rows={[560, 760, 960]} f={f} speed={0.8} color="#9fd8f5aa" />}
      <SunBeam x1={860} y1={150} x2={BX} y2={BY} f={f} />
      <SunDisc x={860} y={150} r={60} f={f} />
      {f >= HIT && <ImpactRing x={BX} y={BY} at={HIT} r={200} />}
      {f >= HIT && <Sparkle x={NARR.x} y={NARR.y} at={HIT} s={60} />}
      {f < S(1.70) && <Chip x={290} y={110} w={440} h={96} size={52} at={0.2}>Bikhri roshni</Chip>}
      <Chip x={480} y={430} w={860} h={150} size={96} at={1.70} fill="#ffffff">Samundar neela</Chip>
    </Hero>
  );
};

// ---------- line 6: navy card, turning gold rays, medal with "1930" on "1930" and the Nobel chip ----------
const Medal1930: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const H1 = S(1.80);                                   // "1930" stamped on the face
  const H3 = S(3.50);                                   // "Nobel"
  const CX = 480;
  const CY = 560;
  const turn = f * 0.5;                                 // about 15 degrees a second
  const rock = 3 * Math.sin(f * 0.08);
  const stamp = squashStretch(f, H1, fps, 1.4);
  const wedges = Array.from({length: 12}, (_, i) => i * 30 + turn);
  return (
    <Hero tint={NAVY} h={H}>
      {/* gold sunburst turning about the medal */}
      {wedges.map((a0, i) => {
        const a1 = a0 + 15;
        const r = 1500;
        const p = (a: number) => `${CX + r * Math.cos((a * Math.PI) / 180)},${CY + r * Math.sin((a * Math.PI) / 180)}`;
        return <polygon key={i} points={`${CX},${CY} ${p(a0)} ${p(a1)}`} fill={GOLD} fillOpacity={i % 2 ? 0.08 : 0.2} />;
      })}
      <SunBeam x1={860} y1={140} x2={700} y2={420} f={f} />
      <SunDisc x={860} y={140} r={56} f={f} />
      <g transform={`rotate(${rock} ${CX} ${CY})`}>
        {/* ribbon above the medal */}
        <polygon points="402,150 462,150 480,330 430,300" fill={RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <polygon points="498,150 558,150 530,300 480,330" fill="#b5172a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* medal: gold ring, pale rim, plain face */}
        <circle cx={CX} cy={CY} r={300} fill={GOLD} stroke={INK} strokeWidth={10} />
        <circle cx={CX} cy={CY} r={262} fill="none" stroke={GOLD_PALE} strokeWidth={14} />
        <circle cx={CX} cy={CY} r={214} fill="#ffe066" stroke={INK} strokeWidth={8} />
        {f >= H1 && (
          <g transform={squashAbout(stamp.sx, stamp.sy, CX, CY + 42)}>
            <T x={CX} y={CY + 42} size={120}>1930</T>
          </g>
        )}
      </g>
      {f >= H1 && <ImpactRing x={CX} y={CY} at={H1} r={300} />}
      {f >= H3 && <ImpactRing x={CX} y={CY} at={H3} r={330} color={GOLD_PALE} />}
      {f >= H3 && <Sparkle x={210} y={380} at={H3} s={64} />}
      {f >= H3 && <Sparkle x={770} y={420} at={H3} s={72} />}
      {f >= H3 && <Sparkle x={480} y={210} at={H3} s={56} />}
      {f >= H3 && <Sparkle x={NARR.x} y={NARR.y} at={H3} s={60} />}
      {f < H3 && <Chip x={440} y={85} w={640} h={100} size={52} at={0.3}>1928 Raman Effect</Chip>}
      {f >= H3 && <Chip x={630} y={1000} w={600} h={110} size={54} at={3.50} fill={GOLD}>Physics ka Nobel</Chip>}
    </Hero>
  );
};

// ---------- line 7: shared sunrise scene, big sun on the horizon, shared EndCard on top (no arm wave) ----------
// The scene already has a gold sun at about (540, 905). Our sun sits on it (one sun, not two), is drawn
// UNDER the shared EndCard so the Subscribe pill stays clean, and its rays only point down (no ray touches the pill).
export const SunriseEnd: React.FC<P> = () => {
  const {f, fps, S} = useClock();
  const HIT = S(1.62);                                  // "behtar"
  const SX = 540;
  const SY = 935;
  const R = 158;
  const grow = easeOut(f, HIT, HIT + S(0.3));           // rays reach out 1.0 -> 1.2 length on the beat
  const wob = 6 * Math.sin(f * 0.05);                   // rays turn a little, never all the way round
  const rays = [0, 30, 60, 90, 120, 150, 180].map((a) => a + wob);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {rays.map((a, i) => {
          const c = Math.cos((a * Math.PI) / 180);
          const s = Math.sin((a * Math.PI) / 180);
          const L = 22 + 12 * grow;
          return <line key={i} x1={SX + c * (R + 14)} y1={SY + s * (R + 14)} x2={SX + c * (R + 14 + L)} y2={SY + s * (R + 14 + L)} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />;
        })}
        <circle cx={SX} cy={SY} r={R} fill={GOLD} stroke={INK} strokeWidth={8} />
        {f >= HIT && <Ring x={SX} y={SY} at={HIT} life={S(0.6)} r1={230} color={GOLD} width={16} />}
        {f >= HIT && <Sparkle x={850} y={1000} at={HIT} s={70} />}
      </svg>
      <EndCard />
    </>
  );
};

export const RAMAN_V2_CARDS: Record<string, React.FC<P>> = {
  ram_sea_premise: SeaPremise,
  ram_ship_voyage: ShipVoyage,
  ram_mirror_test: MirrorTest,
  ram_deck_plan: DeckPlan,
  ram_split_scatter: SplitScatter,
  ram_sea_fills_blue: SeaFillsBlue,
  ram_medal_1930: Medal1930,
  ram_sunrise_end: SunriseEnd,
};
