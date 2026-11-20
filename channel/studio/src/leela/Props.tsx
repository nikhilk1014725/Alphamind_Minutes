// Leela props and insert pictures for the Vibhishana film (2026-11-18). Drawn from scratch.
// Every component is one full-frame 1920x1080 insert picture. `t` is in SECONDS. They must be drawn inside an <svg> that
// also contains <Defs /> from Set.tsx (glow, paper grain, vignette). `id` keeps clip/gradient ids unique when several
// props share one svg (contact sheet).
import React from 'react';
import {random} from 'remotion';
import {INK, GOLD, GOLD_D, RED} from './Figure';
import {Cloud, Dust} from './Set';

const W = 1920, H = 1080;
const SKIN = '#c98a58', SKIN_D = '#9c653a';
const BRASS = '#c27a2c', BRASS_L = '#e6b25a';
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (u: number) => u * u * (3 - 2 * u);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// ---------------------------------------------------------------- shared pieces
// Warm backdrop + dust + vignette + paper grain around every insert.
const Insert: React.FC<{id: string; t: number; c0?: string; c1?: string; glow?: [number, number, number, number]; dust?: number; vig?: number; children?: React.ReactNode}> = ({id, t, c0 = '#8a5a31', c1 = '#1d0f07', glow, dust = 36, vig = 1, children}) => (
  <g>
    <defs><radialGradient id={`${id}-bg`} cx="50%" cy="46%" r="75%"><stop offset="0%" stopColor={c0} /><stop offset="100%" stopColor={c1} /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id}-bg)`} />
    {glow && <circle cx={glow[0]} cy={glow[1]} r={glow[2]} fill="url(#lz-glow)" opacity={glow[3]} />}
    {children}
    {dust > 0 && <Dust t={t * 30} n={dust} />}
    <rect width={W} height={H} fill="url(#lz-vig)" opacity={vig} />
    <rect width={W} height={H} filter="url(#lz-paper)" />
  </g>
);

// Capsules: [x1, y1, x2, y2, width, fill?]. Ink pass first, then fill pass, so overlaps merge into one outlined shape.
type Cap = [number, number, number, number, number, string?];
const Caps: React.FC<{items: Cap[]; fill: string}> = ({items, fill}) => (
  <g strokeLinecap="round">
    {items.map((c, i) => <line key={'o' + i} x1={c[0]} y1={c[1]} x2={c[2]} y2={c[3]} stroke={INK} strokeWidth={c[4] + 8} />)}
    {items.map((c, i) => <line key={'f' + i} x1={c[0]} y1={c[1]} x2={c[2]} y2={c[3]} stroke={c[5] ?? fill} strokeWidth={c[4]} />)}
  </g>
);

// Raksha sutra (red and yellow sacred thread) wound round a wrist. Local +y runs along the forearm.
const Thread: React.FC<{x: number; y: number; rot?: number; rx?: number; n?: number}> = ({x, y, rot = 0, rx = 70, n = 3}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {Array.from({length: n}, (_, i) => {
      const d = `M ${-rx} ${i * 24} A ${rx} 15 0 0 0 ${rx} ${i * 24 + (i % 2 ? 4 : -2)}`;
      return (
        <g key={i} fill="none" strokeLinecap="round">
          <path d={d} stroke={INK} strokeWidth={21} />
          <path d={d} stroke={RED} strokeWidth={15} />
          <path d={d} stroke={GOLD} strokeWidth={15} strokeDasharray="9 16" />
        </g>
      );
    })}
    <circle cx={rx * 0.74} cy={(n - 1) * 12 + 16} r={13} fill={RED} stroke={INK} strokeWidth={3} />
    <path d={`M ${rx * 0.74} ${(n - 1) * 12 + 26} q 10 34 -2 62 M ${rx * 0.74 + 4} ${(n - 1) * 12 + 26} q 24 22 20 54`} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" />
    <circle cx={rx * 0.74 - 2} cy={(n - 1) * 12 + 90} r={6} fill={GOLD} stroke={INK} strokeWidth={2} />
    <circle cx={rx * 0.74 + 24} cy={(n - 1) * 12 + 82} r={6} fill={GOLD} stroke={INK} strokeWidth={2} />
  </g>
);

// Royal crown, base line at y = 0, centred on x = 0. rays 5 = Vibhishana / king, rays 10 = Ravana.
const Crown: React.FC<{x: number; y: number; s?: number; rot?: number; rays?: number; w?: number; gem?: string; dim?: number}> = ({x, y, s = 1, rot = 0, rays = 5, w = 110, gem = '#2f8a5a', dim = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({length: rays}, (_, i) => {
      const px = rays === 1 ? 0 : -w * 0.84 + (i * w * 1.68) / (rays - 1);
      const hh = 56 + 86 * (1 - Math.pow(Math.abs(px / w), 1.6));
      return (
        <g key={i}>
          <path d={`M ${px - 26} -44 L ${px} ${-44 - hh} L ${px + 26} -44 Z`} fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={px} cy={-44 - hh - 8} r={9} fill="#f6efe0" stroke={INK} strokeWidth={3} />
          <path d={`M ${px} ${-44 - hh * 0.78} L ${px} ${-52}`} stroke={GOLD_D} strokeWidth={4} />
        </g>
      );
    })}
    <path d={`M ${-w} 0 Q 0 26 ${w} 0 L ${w * 0.95} -58 Q 0 -34 ${-w * 0.95} -58 Z`} fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M ${-w * 0.9} -22 Q 0 4 ${w * 0.9} -22`} fill="none" stroke={GOLD_D} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
    {[-0.62, -0.31, 0.31, 0.62].map((k) => <circle key={k} cx={w * k} cy={-22 + Math.abs(k) * 8} r={8} fill={RED} stroke={INK} strokeWidth={2.5} />)}
    <ellipse cx={0} cy={-26} rx={19} ry={22} fill={gem} stroke={INK} strokeWidth={4} />
    <ellipse cx={-5} cy={-33} rx={5} ry={7} fill="#fff" opacity={0.6} />
    {dim > 0 && <path d={`M ${-w} 0 Q 0 26 ${w} 0 L ${w * 0.95} -58 Q 0 -34 ${-w * 0.95} -58 Z`} fill="#3a2a1a" opacity={dim} />}
  </g>
);

// ---------------------------------------------------------------- 1. handsThread
// Joined hands (anjali) with the sacred thread on the wrist. ONE fixed crop, reused at 01.04, 08.08, 14.04, 15.06.
// One half of the anjali, seen from the back of the hand; mirrored for the other side. Inner edge is at x = 0.
const HalfHand: React.FC<{fill: string; shade: string}> = ({fill, shade}) => (
  <g>
    <Caps fill={fill} items={[
      [-98, 200, -92, 420, 120], [-92, 420, -340, 820, 150],
      [-98, 70, -98, 190, 176],
      [-34, 0, -30, -300, 40], [-72, 0, -70, -332, 42], [-110, 4, -108, -304, 40], [-146, 20, -146, -246, 36],
      [-30, 170, -26, 40, 40],
    ]} />
    {[-52, -90, -128].map((x) => <line key={x} x1={x} y1={-250 + Math.abs(x + 90) * 1.2} x2={x} y2={-8} stroke={shade} strokeWidth={3.5} strokeLinecap="round" opacity={0.8} />)}
    <path d="M -30 40 Q -22 100 -30 168" fill="none" stroke={shade} strokeWidth={3.5} strokeLinecap="round" opacity={0.8} />
  </g>
);

export const HandsThread: React.FC<{t: number; id?: string}> = ({t, id = 'ht'}) => {
  const br = 1 + Math.sin(t * 1.6) * 0.004;
  return (
    <Insert id={id} t={t} c0="#9a6638" c1="#1c0e06" glow={[960, 470, 780, 0.9]} dust={30}>
      <g transform={`translate(960 540) scale(${1.05 * br}) rotate(${Math.sin(t * 0.9) * 0.4})`}>
        <g transform="scale(-1 1)"><HalfHand fill={SKIN_D} shade="#6e4222" /></g>
        <HalfHand fill={SKIN} shade={SKIN_D} />
        <line x1={0} y1={-300} x2={0} y2={230} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M -128 -112 A 20 6 0 0 0 -90 -112" fill="none" stroke={GOLD} strokeWidth={7} />
        <Thread x={-92} y={290} rx={66} n={3} />
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 2. diyaMacro
export type DiyaState = 'out' | 'lit' | 'steady' | 'flicker';
const flameFx = (state: DiyaState, t: number) => {
  if (state === 'out') return {h: 0, sway: 0, glow: 0};
  if (state === 'steady') return {h: 1.08, sway: Math.sin(t * 1.3) * 0.8, glow: 1};
  if (state === 'flicker') {
    const n = Math.sin(t * 13) + Math.sin(t * 21 + 1) * 0.7 + Math.sin(t * 5.3);
    return {h: 0.7 + 0.12 * n, sway: n * 7, glow: 0.55 + 0.1 * n};
  }
  return {h: 1 + Math.sin(t * 6) * 0.04, sway: Math.sin(t * 4.1) * 3 + Math.sin(t * 9) * 1.5, glow: 1};
};

const Flame: React.FC<{x: number; y: number; s?: number; h: number; sway: number; glow: number}> = ({x, y, s = 1, h, sway, glow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-90 * h} r={250} fill="url(#lz-glow)" opacity={0.9 * glow} />
    <g transform={`skewX(${-sway}) scale(1 ${h})`}>
      <path d="M 0 0 Q -36 -40 -16 -100 Q -4 -134 2 -176 Q 12 -132 22 -98 Q 40 -40 0 0 Z" fill="#f08a24" stroke={INK} strokeWidth={4} />
      <g transform="scale(0.66 0.72)"><path d="M 0 0 Q -36 -40 -16 -100 Q -4 -134 2 -176 Q 12 -132 22 -98 Q 40 -40 0 0 Z" fill="#ffc23c" /></g>
      <g transform="scale(0.34 0.4)"><path d="M 0 0 Q -36 -40 -16 -100 Q -4 -134 2 -176 Q 12 -132 22 -98 Q 40 -40 0 0 Z" fill="#fff0b8" /></g>
    </g>
  </g>
);

// Bronze oil lamp, base centre at 0,0. centered = wick in the middle of the bowl (for the cupped-hands picture).
const Diya: React.FC<{x: number; y: number; s?: number; state: DiyaState; t: number; centered?: boolean}> = ({x, y, s = 1, state, t, centered}) => {
  const fx = flameFx(state, t);
  const wx = centered ? 0 : 246, wy = centered ? -30 : -98;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={118} rx={78} ry={13} fill="#4a2a10" stroke={INK} strokeWidth={4} />
      {!centered && <path d="M 150 -34 Q 215 -66 258 -96 Q 246 -50 190 -8 Z" fill={BRASS} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <path d="M -175 -20 Q -178 96 -62 112 L 62 112 Q 178 96 175 -20 Z" fill={BRASS} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -150 60 Q 0 96 150 60" fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="2 13" strokeLinecap="round" />
      <path d="M -120 26 Q 0 52 120 26" fill="none" stroke={BRASS_L} strokeWidth={5} />
      <ellipse cx={0} cy={-20} rx={176} ry={34} fill={BRASS_L} stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={-18} rx={150} ry={24} fill="#6a3c12" />
      <ellipse cx={-30} cy={-24} rx={70} ry={7} fill="#c98a3a" opacity={0.7} />
      <path d="M -168 40 Q -150 100 -62 112 L -90 112 Q -160 96 -176 30 Z" fill="#8a4a14" opacity={0.5} />
      {centered ? <path d="M -6 -14 L 0 -44 L 6 -14 Z" fill="#2a1408" stroke={INK} strokeWidth={2} /> : <path d={`M ${wx - 14} ${wy + 20} L ${wx} ${wy - 2} L ${wx + 8} ${wy + 12} Z`} fill="#2a1408" stroke={INK} strokeWidth={2} />}
      {state === 'out' ? (
        <g>
          <circle cx={wx} cy={wy - 2} r={4 + Math.sin(t * 3) * 1.2} fill="#e8562a" opacity={0.55} />
          <path d={`M ${wx} ${wy - 6} ` + Array.from({length: 28}, (_, k) => `L ${wx + Math.sin(k * 0.5 + t * 2) * (4 + k * 1.1)} ${wy - 6 - k * 11}`).join(' ')} fill="none" stroke="#c4b9a8" strokeWidth={7} strokeLinecap="round" opacity={0.5} />
        </g>
      ) : <Flame x={wx} y={wy} h={fx.h} sway={fx.sway} glow={fx.glow} />}
    </g>
  );
};

// Cupped hands round the lamp (both mirrored from one hand); thread on the right wrist.
const CupHand: React.FC<{thread?: boolean}> = ({thread}) => {
  const fingers: Cap[] = [0, 1, 2, 3].flatMap((i): Cap[] => [
    [-235 + i * 30, 120, -215 + i * 28, 40 - i * 6, 34 - i * 2],
    [-215 + i * 28, 40 - i * 6, -165 + i * 30, -30 - i * 14, 32 - i * 2],
  ]);
  return (
    <g>
      <Caps fill={SKIN} items={[[-270, 150, -200, 180, 110], [-300, 190, -430, 520, 120], ...fingers]} />
      {thread && <Thread x={-372} y={330} rot={-22} rx={64} n={3} />}
      <Caps fill={SKIN} items={[[-150, 150, -86, 84, 34]]} />
    </g>
  );
};

export const DiyaMacro: React.FC<{t: number; state?: DiyaState; setup?: 'single' | 'two' | 'cupped'; id?: string}> = ({t, state = 'lit', setup = 'single', id = 'dy'}) => {
  const lit = setup === 'two' ? 'lit' : state;
  const fx = flameFx(lit, t);
  return (
    <Insert id={id} t={t} c0={state === 'out' && setup === 'single' ? '#4a3420' : '#8a5a31'} c1="#150a05" glow={setup === 'two' ? [1220, 460, 640, 0.9] : setup === 'cupped' ? [960, 470, 560, 0.7 * fx.glow + 0.2] : [1190, 480, 620, state === 'out' ? 0.15 : 0.9 * fx.glow + 0.1]} dust={26}>
      {setup === 'single' && <Diya x={760} y={760} s={1.8} state={state} t={t} />}
      {setup === 'two' && (
        <g>
          <Diya x={470} y={800} s={1.15} state="out" t={t} />
          <Diya x={1230} y={800} s={1.15} state="lit" t={t} />
          <rect x={0} y={0} width={940} height={H} fill="#0b0604" opacity={0.5} />
        </g>
      )}
      {setup === 'cupped' && (
        <g transform="translate(960 680) scale(1.3)">
          <Diya x={0} y={0} s={1} state={state === 'out' ? 'lit' : state} t={t} centered />
          <CupHand />
          <g transform="scale(-1 1)"><CupHand thread /></g>
          <circle cx={0} cy={-40} r={330} fill="url(#lz-glow)" opacity={0.28} />
        </g>
      )}
    </Insert>
  );
};

// ---------------------------------------------------------------- 3. hawanKund
export const HawanKund: React.FC<{t: number; state?: 'smoke' | 'flame'; pour?: boolean; id?: string}> = ({t, state = 'smoke', pour = true, id = 'hk'}) => {
  const flame = state === 'flame';
  const sway = Math.sin(t * 3) * 3 + Math.sin(t * 7.3) * 1.2;
  return (
    <Insert id={id} t={t} c0={flame ? '#8a5a31' : '#4a3226'} c1="#120805" glow={[960, 560, flame ? 700 : 380, flame ? 0.95 : 0.35]} dust={28}>
      {/* smoke plumes (black) */}
      {!flame && Array.from({length: 18}, (_, i) => {
        const u = (t * 0.2 + i / 18) % 1;
        const x = 960 + Math.sin(u * 6 + i) * 80 * u + ((i % 3) - 1) * 16;
        const y = 640 - u * 680;
        const r = 30 + u * 120;
        const o = Math.pow(1 - u, 0.8) * 0.92 * Math.min(1, u * 8);
        return (
          <g key={i} opacity={o} filter="url(#lz-soft)">
            <circle cx={x} cy={y} r={r} fill="#16110f" />
            <circle cx={x - r * 0.18} cy={y - r * 0.15} r={r * 0.62} fill="#2d2420" />
          </g>
        );
      })}
      {/* fire */}
      {flame ? (
        <g transform={`translate(960 690)`}>
          <circle cy={-160} r={330} fill="url(#lz-glow)" opacity={0.7} />
          <g transform={`skewX(${-sway}) scale(1.25 1.6)`}>
            <path d="M 0 0 Q -70 -50 -34 -130 Q -12 -190 4 -250 Q 24 -186 44 -130 Q 80 -50 0 0 Z" fill="#f08a24" stroke={INK} strokeWidth={3.5} />
            <g transform="scale(0.68 0.74)"><path d="M 0 0 Q -70 -50 -34 -130 Q -12 -190 4 -250 Q 24 -186 44 -130 Q 80 -50 0 0 Z" fill="#ffc23c" /></g>
            <g transform="scale(0.36 0.42)"><path d="M 0 0 Q -70 -50 -34 -130 Q -12 -190 4 -250 Q 24 -186 44 -130 Q 80 -50 0 0 Z" fill="#fff0b8" /></g>
          </g>
          {Array.from({length: 10}, (_, i) => {
            const u = (t * 0.5 + i / 10) % 1;
            return <circle key={i} cx={Math.sin(i * 2.1 + u * 5) * 70} cy={-u * 520 - 40} r={3 + (i % 3)} fill={GOLD} opacity={(1 - u) * 0.9} />;
          })}
        </g>
      ) : (
        <g transform="translate(960 690)">
          <circle cy={-30} r={140} fill="url(#lz-glow)" opacity={0.45} />
          <path d="M -70 0 Q -50 -34 -20 -26 Q -10 -60 6 -70 Q 14 -40 40 -30 Q 66 -20 70 0 Z" fill="#b8341c" stroke={INK} strokeWidth={3.5} />
          <path d="M -30 0 Q -20 -20 0 -22 Q 20 -16 30 0 Z" fill="#e8762a" />
        </g>
      )}
      {/* kund: three brick tiers, red clay */}
      <g>
        <path d="M 580 700 L 1340 700 L 1380 880 L 540 880 Z" fill="#a8482a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[740, 780, 820, 860].map((y, r) => <line key={y} x1={580 - (y - 700) * 0.22} x2={1340 + (y - 700) * 0.22} y1={y} y2={y} stroke="#6a2a14" strokeWidth={3} />)}
        {Array.from({length: 40}, (_, i) => {
          const r = i % 4, k = Math.floor(i / 4), y0 = 700 + r * 40 + (r ? 0 : 0);
          const xx = 600 + k * 74 + (r % 2 ? 37 : 0) - r * 8;
          return <line key={i} x1={xx} x2={xx - 2} y1={y0} y2={y0 + 40} stroke="#6a2a14" strokeWidth={2.5} />;
        })}
        <path d="M 600 738 Q 960 770 1320 738" fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="2 14" strokeLinecap="round" />
        <ellipse cx={960} cy={700} rx={380} ry={66} fill="#c4643a" stroke={INK} strokeWidth={5} />
        <ellipse cx={960} cy={702} rx={320} ry={48} fill="#1a0e08" />
        {[[-120, 710, 24], [-30, 722, -12], [70, 712, 8], [160, 720, -20]].map(([x, y, a], i) => (
          <g key={i} transform={`translate(${960 + (x as number)} ${y}) rotate(${a})`}><rect x={-100} y={-12} width={200} height={24} rx={12} fill="#6a3a18" stroke={INK} strokeWidth={3} /><ellipse cx={100} cy={0} rx={7} ry={12} fill="#c9904a" stroke={INK} strokeWidth={2} /></g>
        ))}
        <path d="M 540 880 L 1380 880 L 1420 960 L 500 960 Z" fill="#d8b478" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 560 920 L 1360 920" stroke="#a8824a" strokeWidth={3} strokeDasharray="3 12" />
      </g>
      {/* ghee ladle (sruva) with a thin golden pour */}
      <g transform="translate(1040 540) rotate(-24)">
        <rect x={20} y={-10} width={680} height={20} rx={10} fill={BRASS} stroke={INK} strokeWidth={4} />
        {[120, 200, 360, 520].map((x) => <rect key={x} x={x} y={-12} width={16} height={24} rx={3} fill={BRASS_L} stroke={INK} strokeWidth={2.5} />)}
        <g transform="rotate(16)">
          <path d="M -70 -18 L 30 -18 Q 28 52 -20 56 Q -72 52 -70 -18 Z" fill={BRASS_L} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <ellipse cx={-20} cy={-18} rx={50} ry={13} fill="#d49a40" stroke={INK} strokeWidth={3.5} />
          <ellipse cx={-24} cy={-18} rx={38} ry={8} fill="#f0c860" />
        </g>
      </g>
      {pour && (
        <g>
          <path d="M 984 628 Q 980 650 976 686" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <path d="M 984 628 Q 980 650 976 686" fill="none" stroke="#f6c43a" strokeWidth={5} strokeLinecap="round" strokeDasharray="8 6" strokeDashoffset={-t * 40} />
          <ellipse cx={975} cy={696} rx={9} ry={5} fill="#f6c43a" opacity={0.8} />
        </g>
      )}
    </Insert>
  );
};

// ---------------------------------------------------------------- 4/5. map of Lanka (table) and the same map in sand
const GATE = {x: 1000, y: 650};
const bez = (a: number[], b: number[], c: number[], d: number[], u: number) => {
  const m = 1 - u;
  return [m * m * m * a[0] + 3 * m * m * u * b[0] + 3 * m * u * u * c[0] + u * u * u * d[0], m * m * m * a[1] + 3 * m * m * u * b[1] + 3 * m * u * u * c[1] + u * u * u * d[1]];
};
const routePt = (u: number) => (u < 0.7
  ? bez([380, 860], [560, 900], [700, 760], [820, 740], u / 0.7)
  : bez([820, 740], [940, 720], [985, 690], [GATE.x, GATE.y - 20], (u - 0.7) / 0.3));
const ISLAND = 'M 330 600 Q 300 420 520 330 Q 760 220 1020 250 Q 1330 250 1520 400 Q 1660 520 1540 700 Q 1380 860 1100 880 Q 760 900 520 840 Q 340 780 330 600 Z';

const MapArt: React.FC<{sand?: boolean; t: number}> = ({sand, t}) => {
  const line = sand ? '#6e4c22' : '#4a2c12';
  const E: React.FC<{d: string; w?: number; fill?: string; dash?: string}> = ({d, w = 5, fill = 'none', dash}) => (
    <g>
      {sand && <path d={d} fill="none" stroke="#f0dba8" strokeWidth={w + 2} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" transform="translate(-2.5 -2.5)" opacity={0.85} />}
      <path d={d} fill={fill} stroke={line} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  const waves = Array.from({length: 46}, (_, i) => {
    const x = 120 + random(`wx${i}`) * 1680, y = 130 + random(`wy${i}`) * 820;
    const inside = Math.pow((x - 940) / 660, 2) + Math.pow((y - 570) / 360, 2) < 1;
    return inside ? null : `M ${x} ${y} q 14 -12 28 0 q 14 12 28 0`;
  }).filter(Boolean) as string[];
  return (
    <g>
      {waves.map((d, i) => <E key={i} d={d} w={3.5} />)}
      <E d={ISLAND} w={7} fill={sand ? '#d7b676' : '#d9bd82'} />
      <path d={ISLAND} fill="none" stroke={line} strokeWidth={3} strokeDasharray="2 14" strokeLinecap="round" transform="translate(0 0) scale(0.97) translate(28 17)" opacity={0.7} />
      {[[640, 520], [720, 440], [780, 540], [650, 650], [1290, 430], [1330, 560]].map(([x, y], i) => <E key={i} d={`M ${x - 50} ${y + 30} L ${x} ${y - 46} L ${x + 50} ${y + 30} Z M ${x - 14} ${y - 8} L ${x + 4} ${y + 16}`} w={4.5} fill={sand ? '#c4a062' : '#cfae6e'} />)}
      <E d="M 520 700 Q 600 740 700 720 M 1150 780 Q 1250 800 1340 760" w={4} dash="2 10" />
      {/* fort: wall ring, towers, palace dome */}
      <circle cx={1000} cy={500} r={150} fill={sand ? '#c9a468' : '#cfae72'} stroke={line} strokeWidth={7} />
      <circle cx={1000} cy={500} r={124} fill="none" stroke={line} strokeWidth={3.5} strokeDasharray="4 8" />
      {Array.from({length: 14}, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <rect key={i} x={1000 + Math.cos(a) * 150 - 11} y={500 + Math.sin(a) * 150 - 17} width={22} height={34} rx={4} fill={sand ? '#bf9a5a' : '#c4a064'} stroke={line} strokeWidth={4} />;
      })}
      <E d="M 960 540 L 960 480 Q 1000 410 1040 480 L 1040 540 Z" w={5} fill={sand ? '#c8a560' : '#e0c27a'} />
      <circle cx={1000} cy={426} r={7} fill={GOLD} stroke={line} strokeWidth={3} />
      {/* gate marker: the same gold arch in both maps */}
      <g transform={`translate(${GATE.x} ${GATE.y}) scale(1.5) translate(${-GATE.x} ${-GATE.y})`}>
      <circle cx={GATE.x} cy={GATE.y} r={46 + pulse * 10} fill="url(#lz-glow)" opacity={0.55 + 0.4 * pulse} />
      <path d={`M ${GATE.x - 26} ${GATE.y + 22} L ${GATE.x - 26} ${GATE.y - 8} Q ${GATE.x} ${GATE.y - 44} ${GATE.x + 26} ${GATE.y - 8} L ${GATE.x + 26} ${GATE.y + 22} Z`} fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${GATE.x - 12} ${GATE.y + 22} L ${GATE.x - 12} ${GATE.y} Q ${GATE.x} ${GATE.y - 20} ${GATE.x + 12} ${GATE.y} L ${GATE.x + 12} ${GATE.y + 22} Z`} fill="#6a3a14" />
      </g>
    </g>
  );
};

const Route: React.FC<{p: number}> = ({p}) => {
  const n = Math.max(2, Math.round(60 * p));
  const pts = Array.from({length: n + 1}, (_, i) => routePt((i / n) * p));
  return <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke="#8a1f2a" strokeWidth={8} strokeDasharray="2 15" strokeLinecap="round" strokeLinejoin="round" />;
};

export const MapTable: React.FC<{t: number; progress?: number; id?: string}> = ({t, progress, id = 'mt'}) => {
  const p = clamp(progress ?? ease(clamp((t - 0.4) / 4)));
  const tip = routePt(p);
  return (
    <Insert id={id} t={t} c0="#6a4020" c1="#150a05" glow={[420, 220, 520, 0.8]} dust={26}>
      <rect width={W} height={H} fill="#4a2a14" />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={0} x2={W} y1={i * 140} y2={i * 140 + 4} stroke="#2a150a" strokeWidth={6} />)}
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${random(`gx${i}`) * W} ${random(`gy${i}`) * H} q 90 -8 190 4`} fill="none" stroke="#5e381c" strokeWidth={3} opacity={0.7} />)}
      <g transform="rotate(-1.4 960 540)">
        <rect x={236} y={162} width={1456} height={790} rx={14} fill="#120805" opacity={0.5} />
        <rect x={226} y={146} width={1456} height={790} rx={14} fill="#e9d6a6" stroke={INK} strokeWidth={6} />
        <rect x={262} y={182} width={1384} height={718} rx={8} fill="none" stroke={GOLD_D} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
        <MapArt t={t} />
        <path d="M 1682 936 L 1560 936 Q 1640 920 1682 820 Z" fill="#cdb27a" stroke={INK} strokeWidth={4} />
        {[[262, 182], [1646, 182], [262, 900], [1646, 900]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={14} fill={BRASS_L} stroke={INK} strokeWidth={4} /><circle cx={x - 4} cy={y - 4} r={4} fill="#fff" opacity={0.6} /></g>)}
        <Route p={p} />
      </g>
      {/* finger tracing the route; thread on the wrist */}
      <g transform={`translate(${tip[0]} ${tip[1]})`}>
        <ellipse cx={150} cy={140} rx={220} ry={90} fill="#000" opacity={0.2} transform="rotate(32 150 140)" />
        <Caps fill={SKIN} items={[[0, 0, 150, 100, 40], [175, 75, 200, 120, 44], [205, 70, 235, 120, 44], [180, 140, 150, 110, 36], [170, 100, 300, 200, 150], [300, 200, 520, 350, 124]]} />
        <ellipse cx={12} cy={4} rx={13} ry={9} fill="#f4d2b0" stroke={INK} strokeWidth={2.5} transform="rotate(34 12 4)" />
        <g fill="none" stroke="#6e4222" strokeWidth={3.5} strokeLinecap="round" opacity={0.85}>
          <path d="M 168 56 q 24 -14 38 4 M 198 62 q 26 -12 38 8 M 226 78 q 24 -8 34 12" />
          <path d="M 178 120 q 30 6 50 36 M 230 112 q 26 20 34 56" />
        </g>
        {[[196, 66], [226, 80], [252, 100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#e0a674" opacity={0.7} />)}
        <Thread x={392} y={258} rot={-56} rx={66} n={3} />
      </g>
    </Insert>
  );
};

export const MapSand: React.FC<{t: number; route?: number; id?: string}> = ({t, route = 0, id = 'ms'}) => (
  <Insert id={id} t={t} c0="#b88e52" c1="#2a1a0c" glow={[1000, 560, 760, 0.55]} dust={30}>
    <rect width={W} height={H} fill="#c8a468" />
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M -40 ${60 + i * 48} Q 480 ${40 + i * 48 + (i % 2 ? 14 : -14)} 960 ${60 + i * 48} T 1960 ${56 + i * 48}`} fill="none" stroke={i % 2 ? '#dcc088' : '#a88450'} strokeWidth={3} opacity={0.6} />)}
    {Array.from({length: 360}, (_, i) => <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * H} r={1 + random(`sr${i}`) * 2.2} fill={i % 2 ? '#e8d0a0' : '#8a6a3a'} opacity={0.55} />)}
    <MapArt sand t={t} />
    {route > 0 && <Route p={route} />}
    {[[820, 940, 18], [880, 960, 12], [1560, 900, 22]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#8a8078" stroke={INK} strokeWidth={3} />)}
    <g transform="translate(1180 930) rotate(-8)"><line x1={0} y1={0} x2={340} y2={0} stroke={INK} strokeWidth={22} strokeLinecap="round" /><line x1={0} y1={0} x2={340} y2={0} stroke="#7a4a20" strokeWidth={14} strokeLinecap="round" /></g>
  </Insert>
);

// ---------------------------------------------------------------- 6. lotusDrop (4.7 s loop)
export const LotusDrop: React.FC<{t: number; id?: string}> = ({t, id = 'ld'}) => {
  const u = (t % 4.7) / 4.7;
  let dx = 930, dy = 470, rx = 0, ry = 0, onLeaf = true;
  if (u < 0.12) { const k = ease(u / 0.12); rx = ry = 34 * k; }
  else if (u < 0.55) {
    const k = ease((u - 0.12) / 0.43);
    dx = lerp(930, 1400, k); dy = lerp(470, 590, k) - Math.sin(k * Math.PI) * 24;
    rx = 34 + Math.sin(k * 14) * 1.2; ry = 32 - k * 4;
  } else if (u < 0.7) {
    const k = ease((u - 0.55) / 0.15);
    dx = 1400 + k * 18; dy = 590 + k * 14; rx = 32 - k * 8; ry = 28 + k * 18;
  } else if (u < 0.82) {
    const k = ((u - 0.7) / 0.12) ** 2;
    dx = 1418; dy = 604 + k * 336; onLeaf = false; rx = 16; ry = 24;
  }
  const rp = u >= 0.82 ? (u - 0.82) / 0.18 : -1;
  return (
    <Insert id={id} t={t} c0="#8a7a4a" c1="#101a14" glow={[900, 420, 760, 0.55]} dust={24}>
      <defs>
        <radialGradient id={`${id}-leaf`} cx="45%" cy="40%" r="65%"><stop offset="0%" stopColor="#6fae5a" /><stop offset="70%" stopColor="#3d7a3c" /><stop offset="100%" stopColor="#24512a" /></radialGradient>
        <radialGradient id={`${id}-drop`} cx="35%" cy="30%" r="75%"><stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="40%" stopColor="#c6ecf2" stopOpacity={0.6} /><stop offset="100%" stopColor="#4f94a8" stopOpacity={0.9} /></radialGradient>
        <linearGradient id={`${id}-pond`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2f5a58" /><stop offset="100%" stopColor="#10241f" /></linearGradient>
      </defs>
      <rect x={0} y={880} width={W} height={200} fill={`url(#${id}-pond)`} />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${random(`px${i}`) * W} ${900 + random(`py${i}`) * 160} q 30 -6 60 0`} fill="none" stroke="#9ac8c0" strokeWidth={2.5} opacity={0.45} />)}
      {rp >= 0 && [0, 0.22, 0.44].map((o, i) => { const p = clamp(rp - o); return p > 0 ? <ellipse key={i} cx={1418} cy={950} rx={14 + p * 200} ry={4 + p * 56} fill="none" stroke="#d8f0ec" strokeWidth={4 * (1 - p) + 1} opacity={1 - p} /> : null; })}
      {/* leaf stem and pad */}
      <path d="M 900 520 Q 700 760 360 1100" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M 900 520 Q 700 760 360 1100" fill="none" stroke="#4a7a3a" strokeWidth={24} strokeLinecap="round" />
      <g transform="rotate(7 900 520)">
        <ellipse cx={900} cy={530} rx={580} ry={366} fill="#142a18" opacity={0.4} transform="translate(14 22)" />
        <ellipse cx={900} cy={520} rx={580} ry={366} fill={`url(#${id}-leaf)`} stroke={INK} strokeWidth={6} />
        {Array.from({length: 20}, (_, i) => { const a = (i / 20) * Math.PI * 2; return <line key={i} x1={900} y1={520} x2={900 + Math.cos(a) * 570} y2={520 + Math.sin(a) * 358} stroke="#265a2c" strokeWidth={3.4} opacity={0.75} />; })}
        <ellipse cx={900} cy={520} rx={90} ry={56} fill="#2a5a2e" stroke={INK} strokeWidth={3} opacity={0.8} />
        <ellipse cx={780} cy={380} rx={190} ry={80} fill="#a8dc90" opacity={0.2} transform="rotate(-18 780 380)" />
        <ellipse cx={900} cy={520} rx={560} ry={348} fill="none" stroke="#a8d890" strokeWidth={3} strokeDasharray="2 14" strokeLinecap="round" opacity={0.7} />
      </g>
      {/* pink lotus bud */}
      <g transform="translate(240 760)">
        <path d="M 0 0 Q -34 -70 0 -150 Q 34 -70 0 0 Z" fill="#f08aa6" stroke={INK} strokeWidth={4} />
        <path d="M -8 0 Q -80 -50 -52 -130 Q -14 -90 -8 0 Z M 8 0 Q 80 -50 52 -130 Q 14 -90 8 0 Z" fill="#e0627f" stroke={INK} strokeWidth={4} />
      </g>
      {rx > 0 && (
        <g>
          {onLeaf && <ellipse cx={dx + 8} cy={dy + ry + 6} rx={rx * 1.1} ry={ry * 0.5} fill="#0e2410" opacity={0.45} />}
          <ellipse cx={dx} cy={dy} rx={rx} ry={ry} fill={`url(#${id}-drop)`} stroke="#e8fbff" strokeWidth={2.5} />
          <ellipse cx={dx - rx * 0.32} cy={dy - ry * 0.38} rx={rx * 0.26} ry={ry * 0.18} fill="#fff" opacity={0.95} />
        </g>
      )}
    </Insert>
  );
};

// ---------------------------------------------------------------- 7. dryCloud
export const DryCloud: React.FC<{t: number; flash?: number; id?: string}> = ({t, flash, id = 'dc'}) => {
  const p = t % 3.4;
  const fl = clamp(flash ?? Math.max(1 - Math.abs(p - 1.0) / 0.09, 0.7 * (1 - Math.abs(p - 1.22) / 0.07), 0));
  const bolt = 'M 960 620 L 900 720 L 960 740 L 870 840 L 925 858 L 840 960';
  return (
    <Insert id={id} t={t} c0={fl > 0.3 ? '#b88a5a' : '#6a4a38'} c1="#140a08" glow={[900, 600, 700, 0.3 + fl * 0.7]} dust={30}>
      <rect x={0} y={900} width={W} height={180} fill="#5a3a20" />
      <line x1={0} x2={W} y1={900} y2={900} stroke="#b88a4a" strokeWidth={3} />
      {Array.from({length: 26}, (_, i) => {
        const x = random(`cx${i}`) * W, y = 910 + random(`cy${i}`) * 140;
        return <path key={i} d={`M ${x} ${y} l ${30 + random(`cl${i}`) * 50} ${10 + random(`cm${i}`) * 20} l ${-10 + random(`cn${i}`) * 30} ${20 + random(`co${i}`) * 20}`} fill="none" stroke="#2a150a" strokeWidth={3.5} strokeLinecap="round" />;
      })}
      <Cloud x={900} y={520} s={4.2} t={t * 30} />
      <ellipse cx={900} cy={470} rx={560} ry={200} fill="#ffe9b0" opacity={fl * 0.35} />
      {fl > 0.08 && (
        <g opacity={fl}>
          <path d={bolt} fill="none" stroke="#ffd98a" strokeWidth={34} strokeLinejoin="round" opacity={0.55} filter="url(#lz-soft)" />
          <path d={bolt} fill="none" stroke="#fffbe8" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M 900 720 L 810 770 L 840 810" fill="none" stroke="#fffbe8" strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
      <rect width={W} height={H} fill="#ffe9b0" opacity={fl * 0.1} />
    </Insert>
  );
};

// ---------------------------------------------------------------- 8. ladduThali
export const LadduThali: React.FC<{t: number; push?: number; id?: string}> = ({t, push, id = 'lt'}) => {
  const p = clamp(push ?? (t - 0.6) / 2.4);
  const cx = 1100 - ease(p) * 620;
  const rows = [[5, 20], [4, -50], [3, -118], [2, -184], [1, -250]];
  return (
    <Insert id={id} t={t} c0="#8a5a31" c1="#170b06" glow={[960, 520, 760, 0.7]} dust={28}>
      <defs><radialGradient id={`${id}-ld`} cx="38%" cy="32%" r="70%"><stop offset="0%" stopColor="#f8c448" /><stop offset="70%" stopColor="#e08a24" /><stop offset="100%" stopColor="#b8581a" /></radialGradient></defs>
      <rect x={0} y={720} width={W} height={360} fill="#7a1e24" />
      <line x1={0} x2={W} y1={720} y2={720} stroke={GOLD} strokeWidth={6} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${i * 240 + 40} 760 l 40 40 l -40 40 l -40 -40 Z`} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.6} />)}
      {p > 0.02 && p < 0.98 && [0, 1, 2].map((i) => <line key={i} x1={cx + 560 + i * 20} x2={cx + 680 + i * 40} y1={690 + i * 36} y2={690 + i * 36} stroke="#f6e3b8" strokeWidth={4} strokeLinecap="round" opacity={0.4} />)}
      <g transform={`translate(${cx} 660) rotate(${-p * 3})`}>
        <ellipse cx={0} cy={36} rx={540} ry={150} fill="#000" opacity={0.3} />
        <ellipse cx={0} cy={0} rx={520} ry={150} fill="#d09a3a" stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-6} rx={470} ry={124} fill="#e8b659" stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={-6} rx={430} ry={110} fill="none" stroke={GOLD_D} strokeWidth={5} strokeDasharray="2 14" strokeLinecap="round" />
        {Array.from({length: 22}, (_, i) => { const a = (i / 22) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 495} cy={Math.sin(a) * 137} r={5} fill={GOLD} stroke={INK} strokeWidth={1.5} />; })}
        {rows.map(([n, y], r) => Array.from({length: n}, (_, i) => {
          const x = (i - (n - 1) / 2) * 120;
          return (
            <g key={`${r}${i}`} transform={`translate(${x} ${y})`}>
              <circle r={70} fill={`url(#${id}-ld)`} stroke={INK} strokeWidth={4} />
              {Array.from({length: 9}, (_, k) => <circle key={k} cx={Math.cos(k * 2.3 + r) * 38} cy={Math.sin(k * 1.7 + i) * 34} r={3.2} fill="#a8581a" opacity={0.8} />)}
              <circle cx={-18} cy={-22} r={6} fill="#6a8a3a" opacity={0.9} />
              <ellipse cx={-24} cy={-30} rx={16} ry={9} fill="#fff1b0" opacity={0.5} />
            </g>
          );
        }))}
        {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-380 + i * 70 + (i % 2) * 20} cy={40 + (i % 3) * 18} rx={16} ry={9} fill={i % 2 ? '#f08a24' : '#f6c43a'} stroke={INK} strokeWidth={2} transform={`rotate(${i * 31} ${-380 + i * 70} ${40 + (i % 3) * 18})`} />)}
      </g>
      {/* hand pushing the plate away */}
      <g transform={`translate(${cx + 520} 700)`}>
        <Caps fill={SKIN} items={[[0, -30, 110, -34, 38], [0, 6, 120, 8, 40], [0, 44, 112, 46, 38], [-4, 80, 90, 82, 34], [110, 24, 280, 24, 150], [280, 24, 1000, 30, 120]]} />
        <Thread x={560} y={-20} rot={90} rx={62} n={2} />
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 9. shadowNoose
export const ShadowNoose: React.FC<{t: number; close?: number; id?: string}> = ({t, close, id = 'sn'}) => {
  const c = clamp(close ?? ease(clamp(t / 4)));
  const R = 580 - c * 410;
  const pts = Array.from({length: 90}, (_, i) => {
    const a = (i / 90) * Math.PI * 2;
    const r = R + 16 * Math.sin(6 * a + t * 1.5) + 10 * Math.sin(11 * a - t * 2.1);
    return [960 + Math.cos(a) * r * 1.25, 530 + Math.sin(a) * r * 0.82];
  });
  const d = pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ') + ' Z';
  return (
    <Insert id={id} t={t} c0="#9a6638" c1="#140806" glow={[960, 520, 560, 0.85]} dust={26}>
      <defs><radialGradient id={`${id}-dark`} cx="50%" cy="48%" r="70%"><stop offset="25%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#05020a" stopOpacity={0.55 + c * 0.35} /></radialGradient></defs>
      <ellipse cx={960} cy={760} rx={330} ry={64} fill="#7a1e24" stroke={INK} strokeWidth={5} />
      <ellipse cx={960} cy={746} rx={290} ry={46} fill="#9c2a30" />
      <Crown x={960} y={730} s={2.3} />
      <path d={d} fill="none" stroke="#000" strokeWidth={94} opacity={0.35} filter="url(#lz-soft)" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#120810" strokeWidth={46} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#4a2a3e" strokeWidth={4} strokeLinejoin="round" strokeDasharray="14 18" />
      {pts.filter((_, i) => i % 3 === 0).map((q, i) => {
        const a = Math.atan2(q[1] - 530, q[0] - 960), l = 36 + (i % 4) * 14, sw = Math.sin(t * 2 + i) * 10;
        return <path key={i} d={`M ${q[0]} ${q[1]} q ${-Math.cos(a) * l * 0.5 + sw} ${-Math.sin(a) * l * 0.5} ${-Math.cos(a) * l} ${-Math.sin(a) * l}`} fill="none" stroke="#120810" strokeWidth={9} strokeLinecap="round" opacity={0.8} />;
      })}
      <g transform={`translate(${pts[66][0]} ${pts[66][1]})`}>
        <circle r={36} fill="#0a050c" stroke="#4a2a3e" strokeWidth={4} />
        <path d="M -10 20 q -22 60 -4 100 M 8 22 q 24 50 12 90" fill="none" stroke="#120810" strokeWidth={18} strokeLinecap="round" />
      </g>
      <rect width={W} height={H} fill={`url(#${id}-dark)`} />
    </Insert>
  );
};

// ---------------------------------------------------------------- 10. eyeArrows
export const EyeArrows: React.FC<{t: number; id?: string}> = ({t, id = 'ea'}) => {
  const eye = 'M 280 560 Q 620 190 960 196 Q 1320 196 1660 560 Q 1320 860 960 880 Q 620 860 280 560 Z';
  const lid = 'M 280 560 Q 620 190 960 196 Q 1320 196 1660 560';
  const tt = (t % 5) / 5;
  const arrows: [number, number, number][] = [[820, 380, -34], [930, 470, -32], [1040, 560, -35], [1150, 650, -33], [880, 640, -30]];
  const sh = Math.sin(t * 1.1) * 6;
  return (
    <Insert id={id} t={t} c0="#a8703e" c1="#1a0d06" glow={[960, 540, 800, 0.5]} dust={16}>
      <defs>
        <clipPath id={`${id}-eye`}><path d={eye} /></clipPath>
        <clipPath id={`${id}-iris`}><circle cx={985} cy={546} r={262} /></clipPath>
        <radialGradient id={`${id}-ir`} cx="50%" cy="50%" r="50%"><stop offset="35%" stopColor="#8a5428" /><stop offset="75%" stopColor="#4a2a12" /><stop offset="100%" stopColor="#1e0e06" /></radialGradient>
        <linearGradient id={`${id}-lidsh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a0a05" stopOpacity={0.7} /><stop offset="35%" stopColor="#1a0a05" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={SKIN} opacity={0.35} />
      <path d="M 200 640 Q 600 940 960 960 Q 1320 940 1720 640" fill="none" stroke={SKIN_D} strokeWidth={6} opacity={0.6} />
      <path d="M 300 420 Q 620 150 960 150 Q 1320 150 1640 420" fill="none" stroke={SKIN_D} strokeWidth={5} opacity={0.5} />
      <path d="M 220 330 Q 620 70 1100 86 Q 1400 96 1720 300" fill="none" stroke="#120a06" strokeWidth={74} strokeLinecap="round" />
      {Array.from({length: 40}, (_, i) => { const x = 240 + i * 37; return <path key={i} d={`M ${x} ${300 - Math.sin(i / 39 * Math.PI) * 190 + 40} l 16 -26`} stroke="#3a2a20" strokeWidth={3.5} strokeLinecap="round" />; })}
      <path d={eye} fill="#f4e8d6" stroke="none" />
      <g clipPath={`url(#${id}-eye)`}>
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${i < 6 ? 300 + i * 16 : 1640 - (i - 6) * 16} ${560 + (i % 3) * 14} q ${i < 6 ? 40 : -40} ${i % 2 ? -18 : 14} ${i < 6 ? 90 : -90} ${(i % 3) * 8 - 6}`} fill="none" stroke="#d65a4a" strokeWidth={2.4} opacity={0.5} />)}
        <circle cx={985} cy={546} r={262} fill={`url(#${id}-ir)`} stroke="#120804" strokeWidth={8} />
        {Array.from({length: 36}, (_, i) => { const a = (i / 36) * Math.PI * 2; return <line key={i} x1={985 + Math.cos(a) * 120} y1={546 + Math.sin(a) * 120} x2={985 + Math.cos(a) * 250} y2={546 + Math.sin(a) * 250} stroke="#c28a4a" strokeWidth={2.4} opacity={0.4} />; })}
        <circle cx={985} cy={546} r={112} fill="#080404" />
        <g clipPath={`url(#${id}-iris)`} opacity={0.62}>
          {arrows.map(([x, y, a], i) => (
            <g key={i} transform={`translate(${x + sh} ${y}) rotate(${a})`} filter="url(#lz-soft)">
              <line x1={-190} y1={0} x2={160} y2={0} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
              <path d="M 160 -22 L 232 0 L 160 22 Z" fill="#ffe08a" />
              <path d="M -190 0 l -30 -26 M -190 0 l -30 26 M -160 0 l -30 -22 M -160 0 l -30 22" stroke="#fff0b8" strokeWidth={6} strokeLinecap="round" />
            </g>
          ))}
        </g>
        <ellipse cx={890} cy={430} rx={76} ry={48} fill="#fff" opacity={0.92} transform="rotate(-18 890 430)" />
        <ellipse cx={1130} cy={640} rx={26} ry={16} fill="#fff" opacity={0.8} />
        <path d={lid} fill="none" stroke="url(#none)" strokeWidth={0} />
        <rect x={260} y={190} width={1420} height={420} fill={`url(#${id}-lidsh)`} />
        <path d="M 290 640 Q 620 880 960 886 Q 1320 880 1650 640" fill="none" stroke="#d6f0f6" strokeWidth={34} opacity={0.5} filter="url(#lz-soft)" />
        <path d="M 330 650 Q 620 850 960 856 Q 1320 850 1610 650" fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="22 40" opacity={0.8} strokeLinecap="round" />
      </g>
      <path d={lid} fill="none" stroke="#0e0604" strokeWidth={20} strokeLinecap="round" />
      <path d="M 1660 560 q 60 -30 100 -90" fill="none" stroke="#0e0604" strokeWidth={14} strokeLinecap="round" />
      {Array.from({length: 34}, (_, i) => { const u = 0.04 + (i / 33) * 0.9, x = lerp(280, 1660, u), yy = 560 - Math.sin(u * Math.PI) * 360 + (u < 0.5 ? 0 : 0); return <path key={i} d={`M ${x} ${yy} l ${(u - 0.5) * 26} -34`} stroke="#0e0604" strokeWidth={4} strokeLinecap="round" />; })}
      <path d="M 280 560 Q 620 860 960 880 Q 1320 860 1660 560" fill="none" stroke={INK} strokeWidth={6} />
      {/* a tear gathers on the lower lid and runs */}
      <g opacity={clamp(tt * 5) * (1 - clamp((tt - 0.8) * 5))}>
        <path d={`M 1180 860 Q 1190 ${900 + tt * 120} 1176 ${940 + tt * 150}`} fill="none" stroke="#d6f0f6" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
        <ellipse cx={1176} cy={950 + tt * 150} rx={15} ry={22} fill="#e6f8ff" stroke="#8ab8c8" strokeWidth={2.5} />
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 11. crownRock (framing fixed: plant 06.09 / pay 10.02)
export const CrownRock: React.FC<{t: number; id?: string}> = ({t, id = 'cr'}) => (
  <Insert id={id} t={t} c0="#6a5a52" c1="#120b0a" glow={[1150, 600, 700, 0.6]} dust={34}>
    <rect x={0} y={860} width={W} height={220} fill="#4a3220" />
    <line x1={0} x2={W} y1={860} y2={860} stroke="#b88a4a" strokeWidth={3} />
    <ellipse cx={1180} cy={900} rx={420} ry={34} fill="#000" opacity={0.35} />
    <g transform="translate(1180 900) scale(1.2)">
      <path d="M -300 0 L -334 -90 L -254 -192 L -120 -254 L 40 -244 L 192 -192 L 304 -80 L 336 0 Z" fill="#8a8077" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -254 -192 L -120 -254 L 40 -244 L -20 -170 L -150 -150 Z" fill="#a89e92" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 40 -244 L 192 -192 L 304 -80 L 150 -90 L -20 -170 Z" fill="#76695e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -334 -90 L -150 -150 L -20 -170 L 150 -90 L 336 0 L 0 0 L -300 0 Z" fill="#6a5f55" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={0.85} />
      <path d="M -120 -30 L -90 -100 L -110 -140 M 90 -40 L 120 -100" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    </g>
    <ellipse cx={1138} cy={640} rx={160} ry={22} fill="#000" opacity={0.3} />
    <Crown x={1140} y={650} s={1.45} rot={-9} />
    {/* fallen bow, string slack */}
    <g transform="translate(300 860) rotate(-4)">
      <path d="M 0 0 Q 160 -150 470 -34" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d="M 0 0 Q 160 -150 470 -34" fill="none" stroke="#7a4420" strokeWidth={15} strokeLinecap="round" />
      <path d="M 0 0 Q 160 -150 470 -34" fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="2 14" strokeLinecap="round" />
      <circle cx={0} cy={0} r={11} fill={GOLD} stroke={INK} strokeWidth={3} />
      <circle cx={470} cy={-34} r={11} fill={GOLD} stroke={INK} strokeWidth={3} />
      <path d="M 0 0 Q 220 90 470 -34" fill="none" stroke="#e8dcc0" strokeWidth={3.5} />
    </g>
    {[[760, 930, 22], [830, 960, 14], [1650, 940, 26], [560, 990, 16]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.66} fill="#8a8078" stroke={INK} strokeWidth={3} />)}
  </Insert>
);

// ---------------------------------------------------------------- 12. crownDust
// Ravana's authentic tiered gold court crown (Principle 55, Figure.tsx)
export const RavanaCrownShape: React.FC<{s?: number; rot?: number; gem?: string; dim?: number}> = ({s = 1, rot = 0, gem = '#3fb37a', dim = 0}) => (
  <g transform={`rotate(${rot}) scale(${s * 1.0} ${s * 1.12})`}>
    <path d="M -46 -40 L -40 -80 L -26 -96 L -20 -132 L -8 -150 L 0 -186 L 10 -150 L 22 -132 L 28 -96 L 42 -80 L 48 -40 Q 0 -60 -46 -40 Z" fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-80, -110, -140].map((y, i) => <path key={i} d={`M ${-36 + i * 10} ${y} Q 4 ${y - 10} ${38 - i * 10} ${y}`} fill="none" stroke={GOLD_D} strokeWidth={4} />)}
    <circle cx={2} cy={-66} r={9} fill={gem} stroke={INK} strokeWidth={2.5} />
    {[-30, -16, 18, 32].map((x, i) => <circle key={i} cx={x} cy={-56 - (i === 1 || i === 2 ? 4 : 0)} r={3.2} fill={RED} stroke={INK} strokeWidth={1} />)}
    <path d="M 0 -186 Q 14 -200 4 -212" fill="none" stroke={GOLD} strokeWidth={4} />
    {dim > 0 && <path d="M -46 -40 L -40 -80 L -26 -96 L -20 -132 L -8 -150 L 0 -186 L 10 -150 L 22 -132 L 28 -96 L 42 -80 L 48 -40 Q 0 -60 -46 -40 Z" fill="#2a1a12" opacity={dim} />}
  </g>
);

export const CrownDust: React.FC<{t: number; id?: string; petal?: boolean; petalProgress?: number}> = ({t, id = 'cd', petal = false, petalProgress = 0}) => {
  const pProg = petal ? clamp(petalProgress, 0, 1) : 0;
  const px = lerp(1040, 895, ease(pProg)) + Math.sin(t * 3.5) * 8 * (1 - pProg);
  const py = lerp(320, 770, ease(pProg));
  const prot = lerp(-40, 18, ease(pProg)) + Math.sin(t * 4) * 12 * (1 - pProg);
  return (
    <Insert id={id} t={t} c0="#4a5068" c1="#0c0a14" glow={[900, 760, 560, 0.55]} dust={44}>
      <rect x={0} y={800} width={W} height={280} fill="#3a2e28" />
      <path d="M -100 880 Q 300 820 700 860 Q 1100 800 1500 850 Q 1800 820 2100 870 L 2100 1100 L -100 1100 Z" fill="#5a4636" stroke="#8a6a48" strokeWidth={3} />
      {Array.from({length: 200}, (_, i) => <circle key={i} cx={random(`dx${i}`) * W} cy={860 + random(`dy${i}`) * 220} r={1.5 + random(`dr${i}`) * 3} fill="#a88a68" opacity={0.5} />)}
      <ellipse cx={860} cy={910} rx={380} ry={50} fill="#000" opacity={0.35} />
      <path d="M 520 940 Q 700 850 880 870 Q 1080 850 1240 940 Z" fill="#6a5240" stroke="#8a6a48" strokeWidth={3} />
      <g transform="translate(860 920)">
        <RavanaCrownShape s={2.2} rot={32} gem="#3fb37a" dim={0.12} />
      </g>
      <path d="M 640 900 Q 780 870 940 900 Q 1080 880 1180 920 L 1180 950 L 640 950 Z" fill="#6a5240" opacity={0.92} />
      {/* one arrow standing in the dust */}
      <g transform="translate(1360 930)">
        <ellipse cx={0} cy={4} rx={50} ry={10} fill="#000" opacity={0.4} />
        <line x1={0} y1={0} x2={0} y2={-560} stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-560} stroke="#8a5a2a" strokeWidth={12} strokeLinecap="round" />
        {[0, 1, 2].map((i) => <path key={i} d={`M 0 ${-560 + i * 34} l ${-30} ${-44} l 12 56 Z M 0 ${-560 + i * 34} l 30 -44 l -12 56 Z`} fill={i % 2 ? GOLD : RED} stroke={INK} strokeWidth={3} strokeLinejoin="round" />)}
        <circle cy={-570} r={11} fill={GOLD} stroke={INK} strokeWidth={3} />
      </g>
      {pProg > 0 && (
        <g transform={`translate(${px} ${py}) rotate(${prot})`}>
          <ellipse cx={0} cy={0} rx={22} ry={11} fill="#e62e43" stroke={INK} strokeWidth={2.5} />
          <path d="M -22 0 Q 0 -14 22 0 Q 0 14 -22 0 Z" fill="#d91e36" />
          <path d="M -16 0 Q 0 -6 16 0" fill="none" stroke="#ff8594" strokeWidth={1.8} />
          <ellipse cx={-4} cy={-2} rx={6} ry={2} fill="#ffb3ba" opacity={0.7} />
        </g>
      )}
      {Array.from({length: 7}, (_, i) => { const u = (t * 0.1 + i / 7) % 1; return <ellipse key={i} cx={-200 + u * 2400} cy={880 + (i % 3) * 40} rx={260} ry={26} fill="#b89a78" opacity={0.18} filter="url(#lz-soft)" />; })}
    </Insert>
  );
};

// ---------------------------------------------------------------- 13. cageNet (dove from Creatures.tsx `dove` comes in via `dove`; placeholder until then)
const PlaceholderDove: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(0 ${Math.sin(t * 2.4) * 3})`}>
    <ellipse cx={0} cy={0} rx={74} ry={50} fill="#f4efe4" stroke={INK} strokeWidth={4} />
    <path d="M -80 6 L -150 26 L -84 -14 Z" fill="#e0d8c8" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -20 -10 Q 30 -50 66 0 Q 20 34 -30 20 Z" fill="#dcd4c2" stroke={INK} strokeWidth={3.5} />
    <circle cx={64} cy={-40} r={27} fill="#f4efe4" stroke={INK} strokeWidth={4} />
    <path d="M 88 -42 L 112 -36 L 88 -30 Z" fill="#e8892a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <circle cx={70} cy={-46} r={5} fill="#1a0f0a" />
    <circle cx={72} cy={-48} r={1.8} fill="#fff" />
    <path d="M -10 48 l 0 22 M 14 48 l 0 22" stroke="#c2562a" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const CageNet: React.FC<{t: number; dove?: React.ReactNode; id?: string}> = ({t, dove, id = 'cg'}) => {
  const sw = Math.sin(t * 1.2) * 1.6;
  return (
    <Insert id={id} t={t} c0="#a8683a" c1="#1a0e08" glow={[760, 560, 640, 0.65]} dust={30}>
      <defs>
        <pattern id={`${id}-mesh`} width={44} height={44} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M 0 0 L 44 0 M 0 0 L 0 44" stroke="#2a1a0c" strokeWidth={4} />
          <circle cx={0} cy={0} r={5} fill="#1a0e06" />
        </pattern>
      </defs>
      {[[90, 120, 1.2], [1840, 100, -1.1], [1700, 220, -0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s} 1)`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M 0 ${k * 36} q 90 -40 190 ${20 + k * 10} q -90 30 -190 ${k * 36 + 10} Z`} fill={k % 2 ? '#2f5a2c' : '#3d7236'} stroke={INK} strokeWidth={3} />)}</g>)}
      <rect x={0} y={900} width={W} height={180} fill="#4a2e18" />
      <line x1={0} x2={W} y1={900} y2={900} stroke="#b88a4a" strokeWidth={3} />
      {/* net spread on the ground, weighted edge, rope */}
      <path d="M 960 940 Q 1000 800 1300 790 Q 1700 800 1780 900 Q 1700 1000 1300 1010 Q 1000 1010 960 940 Z" fill={`url(#${id}-mesh)`} stroke="#3a2410" strokeWidth={7} strokeLinejoin="round" />
      <path d="M 960 940 Q 1000 800 1300 790 Q 1700 800 1780 900 Q 1700 1000 1300 1010 Q 1000 1010 960 940 Z" fill="#d8b070" opacity={0.4} />
      {Array.from({length: 11}, (_, i) => { const a = (i / 11) * Math.PI * 2; return <circle key={i} cx={1370 + Math.cos(a) * 410} cy={900 + Math.sin(a) * 108} r={9} fill="#8a8078" stroke={INK} strokeWidth={3} />; })}
      <path d="M 1780 900 Q 1850 880 1920 900" fill="none" stroke="#6a4a22" strokeWidth={9} />
      {/* cage hanging by a cord */}
      <g transform={`translate(700 0) rotate(${sw} 0 0)`}>
        <line x1={0} y1={0} x2={0} y2={150} stroke={INK} strokeWidth={9} />
        <line x1={0} y1={0} x2={0} y2={150} stroke="#c9a46a" strokeWidth={4} />
        <g transform="translate(0 540)">
          <ellipse cx={0} cy={300} rx={236} ry={38} fill="#000" opacity={0.28} transform="translate(10 40)" />
          <circle cx={0} cy={-398} r={30} fill="none" stroke={INK} strokeWidth={14} />
          <circle cx={0} cy={-398} r={30} fill="none" stroke={BRASS} strokeWidth={8} />
          <path d="M 0 -380 Q -150 -250 -226 290 L 226 290 Q 150 -250 0 -380 Z" fill="#f6dca0" opacity={0.12} />
          <g>
            <g fill="none" strokeLinecap="round">
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => <path key={'i' + i} d={`M 0 -372 Q ${i * 44} -120 ${i * 42} 296`} stroke={INK} strokeWidth={16} />)}
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => <path key={'f' + i} d={`M 0 -372 Q ${i * 44} -120 ${i * 42} 296`} stroke="#b8803a" strokeWidth={9} />)}
            </g>
            <path d="M -176 -90 Q 0 -38 176 -90" fill="none" stroke={INK} strokeWidth={13} />
            <path d="M -176 -90 Q 0 -38 176 -90" fill="none" stroke={BRASS_L} strokeWidth={7} />
            <path d="M -214 130 Q 0 190 214 130" fill="none" stroke={INK} strokeWidth={13} />
            <path d="M -214 130 Q 0 190 214 130" fill="none" stroke={BRASS_L} strokeWidth={7} />
          </g>
          <ellipse cx={0} cy={296} rx={236} ry={38} fill="#8a5a2a" stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={290} rx={208} ry={26} fill="#6a4018" />
          <g transform="translate(0 176) scale(1.2)">{dove ?? <PlaceholderDove t={t} />}</g>
          <path d="M -100 -200 Q -120 -40 -112 120 M 100 -200 Q 120 -40 112 120" fill="none" stroke="#fff1c0" strokeWidth={4} opacity={0.35} />
        </g>
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 14. kalash
export const Kalash: React.FC<{t: number; id?: string}> = ({t, id = 'kl'}) => {
  const wob = Math.sin(t * 2.2);
  const foam = (y: number, ph: number, c: string) => 'M -60 ' + y + ' ' + Array.from({length: 22}, (_, i) => `Q ${i * 100 + 30} ${y - 20 + Math.sin(t * 1.6 + i * 0.9 + ph) * 12} ${i * 100 + 90} ${y}`).join(' ') + ` L ${W + 60} ${H} L -60 ${H} Z`;
  return (
    <Insert id={id} t={t} c0="#9a6a3a" c1="#10181c" glow={[960, 520, 700, 0.7]} dust={22}>
      <defs><linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4a9ab4" /><stop offset="100%" stopColor="#1c4a60" /></linearGradient></defs>
      <rect x={0} y={760} width={W} height={320} fill="#b99a62" />
      <path d={foam(880, 0, '')} fill={`url(#${id}-sea)`} />
      <path d={foam(880, 0, '')} fill="none" stroke="#e8f4f0" strokeWidth={8} />
      <path d={foam(940, 2, '')} fill="#2f7a98" opacity={0.85} />
      <path d={foam(940, 2, '')} fill="none" stroke="#e8f4f0" strokeWidth={6} opacity={0.8} />
      {Array.from({length: 30}, (_, i) => <circle key={i} cx={random(`fx${i}`) * W} cy={870 + random(`fy${i}`) * 80 + Math.sin(t * 1.6 + i) * 6} r={3 + random(`fr${i}`) * 5} fill="#f4faf8" opacity={0.7} />)}
      <g transform={`translate(960 920) rotate(${wob * 0.6}) scale(1.08)`}>
        <ellipse cx={0} cy={20} rx={260} ry={30} fill="#000" opacity={0.3} />
        {/* mango leaves and coconut at the mouth, fanned behind */}
        {[-62, -32, 0, 32, 62].map((a, i) => (
          <g key={i} transform={`translate(0 -540) rotate(${a})`}>
            <path d="M 0 0 Q -34 -90 0 -190 Q 34 -90 0 0 Z" fill={i % 2 ? '#3d7236' : '#4f8a42'} stroke={INK} strokeWidth={4} />
            <path d="M 0 -6 L 0 -170" stroke="#2a5a28" strokeWidth={3} />
          </g>
        ))}
        <ellipse cx={0} cy={-612} rx={46} ry={54} fill="#7a4a22" stroke={INK} strokeWidth={5} />
        <circle cx={-10} cy={-624} r={5} fill={INK} /><circle cx={12} cy={-624} r={5} fill={INK} /><circle cx={1} cy={-604} r={5} fill={INK} />
        {/* pot body */}
        <path d="M -88 -540 Q -88 -470 -156 -410 Q -252 -300 -234 -170 Q -204 0 0 4 Q 204 0 234 -170 Q 252 -300 156 -410 Q 88 -470 88 -540 Z" fill={BRASS} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -150 -380 Q -222 -280 -208 -160 Q -190 -60 -110 -10 Q -190 -90 -176 -200 Q -168 -300 -120 -380 Z" fill="#8a4a14" opacity={0.5} />
        <path d="M 120 -410 Q 200 -310 190 -190 Q 176 -90 120 -40" fill="none" stroke="#f6d88a" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
        <path d="M -150 -470 L 150 -470" stroke={INK} strokeWidth={0} />
        <path d="M -96 -500 Q 0 -470 96 -500" fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="2 12" strokeLinecap="round" />
        <path d="M -226 -140 Q 0 -90 226 -140" fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="2 12" strokeLinecap="round" />
        <path d="M -200 -60 Q 0 -10 200 -60" fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="2 12" strokeLinecap="round" />
        {/* embossed conch */}
        <g transform="translate(0 -270) scale(1.15)">
          <path d="M -70 60 Q -90 -20 -10 -50 Q 70 -70 90 -10 Q 100 40 40 70 Q -10 90 -70 60 Z" fill={BRASS_L} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 80 -16 Q 30 -36 8 4 Q 0 38 34 46 M 50 -12 Q 20 -14 12 14" fill="none" stroke="#8a4a14" strokeWidth={4} strokeLinecap="round" />
          <path d="M -70 60 L -104 74 L -80 40 Z" fill={BRASS_L} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[-40, -12, 16].map((x, i) => <path key={i} d={`M ${x} 70 Q ${x - 10} 20 ${x + 20} -30`} fill="none" stroke="#8a4a14" strokeWidth={3} opacity={0.8} />)}
        </g>
        {/* rim and sea water at the mouth */}
        <ellipse cx={0} cy={-542} rx={112} ry={28} fill={BRASS_L} stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-540} rx={92} ry={19} fill="#2f78a8" />
        <path d={`M -80 -540 Q -40 ${-548 + wob * 3} 0 -540 T 80 -540`} fill="none" stroke="#bfe6f4" strokeWidth={4} />
        <ellipse cx={-30} cy={-545} rx={26} ry={5} fill="#fff" opacity={0.6} />
        {Array.from({length: 6}, (_, i) => { const u = (t * 0.6 + i / 6) % 1; return <circle key={i} cx={Math.sin(i * 2.4) * 60 + (u - 0.5) * 40} cy={-560 - Math.sin(u * Math.PI) * 70} r={5 - u * 2} fill="#bfe6f4" opacity={0.85 * (1 - u)} />; })}
        <path d="M -122 4 L -150 36 L 150 36 L 122 4 Z" fill="#a8641c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -140 22 L 140 22" stroke={GOLD} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 15. BrahmastraArrow (Topic R15)
export const BrahmastraArrow: React.FC<{t: number; id?: string}> = ({t, id = 'ba'}) => {
  const pulse = 0.88 + 0.12 * Math.sin(t * 8);
  const rotSpin = (t * 45) % 360;
  return (
    <Insert id={id} t={t} c0="#2c1a4d" c1="#06020c" glow={[960, 540, 680, 0.8]} dust={60}>
      <defs>
        <radialGradient id={`${id}-flame`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#fff8cf" />
          <stop offset="60%" stopColor="#ffb300" stopOpacity={0.9} />
          <stop offset="85%" stopColor="#ff3d00" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#b71c1c" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-wind`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="50%" stopColor="#7ad9ff" stopOpacity={0.6} />
          <stop offset="100%" stopColor="#0055ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* Background celestial energy rays */}
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + t * 0.15;
        return (
          <line
            key={i}
            x1={960}
            y1={540}
            x2={960 + Math.cos(a) * 1180}
            y2={540 + Math.sin(a) * 760}
            stroke={GOLD}
            strokeWidth={i % 2 === 0 ? 3 : 1.5}
            opacity={0.3 + 0.2 * Math.sin(t * 4 + i)}
          />
        );
      })}
      {/* Concentric spinning celestial vortex rings */}
      <g transform="translate(1380 405)" opacity={0.85}>
        <circle r={210 * pulse} fill="none" stroke="#ffe082" strokeWidth={2.5} strokeDasharray="16 12" transform={`rotate(${rotSpin})`} />
        <circle r={150 * pulse} fill="none" stroke="#7ad9ff" strokeWidth={3} strokeDasharray="24 16" transform={`rotate(${-rotSpin * 1.4})`} />
        <circle r={90 * pulse} fill={`url(#${id}-wind)`} />
      </g>
      {/* Arrow shaft (angled across frame from bottom-left to top-right) */}
      <g transform="translate(960 540) rotate(-18)" style={{filter: 'drop-shadow(0 0 28px rgba(255, 213, 79, 0.85)) drop-shadow(0 0 60px rgba(255, 140, 0, 0.5))'}}>
        {/* Divine Swan Fletching with Authentic Golden Layered Feather Filigree & Sacred Notches */}
        <g transform="translate(-620 0)">
          {/* Top Layered Feather Blade with Stepped Sacred Geometric Notches */}
          <path
            d="M -110 -12 L -70 -48 L -60 -42 L -30 -66 L -20 -58 L 25 -76 Q 60 -50 95 -16 L 0 -16 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          {/* Bottom Layered Feather Blade with Stepped Sacred Geometric Notches */}
          <path
            d="M -110 12 L -70 48 L -60 42 L -30 66 L -20 58 L 25 76 Q 60 50 95 16 L 0 16 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          {/* Inner Feather Vane Fill (Warm Ivory Silk) */}
          <path d="M -95 -14 L -60 -42 L -25 -58 L 18 -68 Q 50 -44 80 -16 Z" fill="#faf6ea" />
          <path d="M -95 14 L -60 42 L -25 58 L 18 68 Q 50 44 80 16 Z" fill="#faf6ea" />

          {/* Central Golden Quill Rib */}
          <line x1={-105} y1={-14} x2={90} y2={-14} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
          <line x1={-105} y1={14} x2={90} y2={14} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />

          {/* Sacred Geometric Diamond Chevrons & Radiating Barb Filigree */}
          {[-70, -45, -20, 5, 30, 55].map((dx, i) => (
            <g key={`fil_${i}`}>
              <line x1={dx} y1={-16} x2={dx + 26} y2={-48 - (i % 3) * 6} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" />
              <line x1={dx} y1={16} x2={dx + 26} y2={48 + (i % 3) * 6} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" />
              <polygon
                points={`${dx + 12},-14 ${dx + 18},-22 ${dx + 24},-14 ${dx + 18},-6`}
                fill={GOLD_D}
                stroke={GOLD}
                strokeWidth={1}
              />
              <polygon
                points={`${dx + 12},14 ${dx + 18},22 ${dx + 24},14 ${dx + 18},6`}
                fill={GOLD_D}
                stroke={GOLD}
                strokeWidth={1}
              />
            </g>
          ))}

          {/* Golden Lotus Bud Finial at Tail Nock */}
          <g transform="translate(-112 0)">
            <path d="M 0 -16 Q -28 -12 -35 0 Q -28 12 0 16 Z" fill={GOLD} stroke={INK} strokeWidth={3.5} />
            <circle cx="-16" cy="0" r={8} fill={RED} stroke={INK} strokeWidth={2} />
            <circle cx="-16" cy="0" r={3.5} fill="#ffffff" />
          </g>
        </g>
        {/* Shaft of polished obsidian and gold */}
        <line x1={-600} y1={0} x2={460} y2={0} stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <line x1={-596} y1={0} x2={456} y2={0} stroke="#17121c" strokeWidth={18} strokeLinecap="round" />
        <line x1={-596} y1={-4} x2={456} y2={-4} stroke={GOLD} strokeWidth={4.5} strokeLinecap="round" opacity={0.95} />
        <line x1={-596} y1={4} x2={456} y2={4} stroke={GOLD_D} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        {/* Vedic runes etched along shaft */}
        {[-440, -320, -200, -80, 40, 160, 280, 400].map((x, i) => (
          <g key={i} transform={`translate(${x} 0)`}>
            <circle cx={0} cy={0} r={10} fill={GOLD_D} stroke={GOLD} strokeWidth={2.5} />
            <circle cx={0} cy={0} r={4} fill="#ffffff" />
            <text x={0} y={5} textAnchor="middle" fontSize={13} fill="#ffffff" fontWeight="bold" fontFamily="serif">ॐ</text>
          </g>
        ))}
        {/* Diamond point / incandescent arrowhead */}
        <g transform="translate(460 0)">
          {/* Blazing flame aura */}
          <polygon points="0,-50 180,0 0,50 -24,0" fill={`url(#${id}-flame)`} transform={`scale(${pulse * 1.6})`} />
          <polygon points="0,-32 130,0 0,32 -14,0" fill="#ffffff" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <polygon points="12,-20 100,0 12,20 0,0" fill="#d8f6ff" />
          <line x1={-12} y1={0} x2={120} y2={0} stroke="#ffffff" strokeWidth={5} />
          {/* Diamond sparkles and solar rays */}
          <circle cx={130} cy={0} r={10} fill="#ffffff" />
          <line x1={130} y1={-26} x2={130} y2={26} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
          <line x1={104} y1={0} x2={156} y2={0} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
          <line x1={112} y1={-18} x2={148} y2={18} stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" />
          <line x1={112} y1={18} x2={148} y2={-18} stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 16. ShaktiSpear (Topic R15)
export const ShaktiSpear: React.FC<{t: number; id?: string}> = ({t, id = 'ss'}) => {
  const arc = Math.sin(t * 14);
  return (
    <Insert id={id} t={t} c0="#38133b" c1="#0c0412" glow={[960, 540, 620, 0.7]} dust={40}>
      <defs>
        <filter id={`${id}-lightning`}>
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      {/* Crackling purple/gold lightning bolts around spear */}
      {Array.from({length: 6}, (_, i) => {
        const y = 380 + i * 60 + Math.sin(t * 10 + i) * 20;
        const x1 = 400 + (i % 2) * 100, x2 = 1450 - (i % 3) * 80;
        return (
          <path key={i} d={`M ${x1} ${y} Q ${(x1 + x2) / 2 + arc * 40} ${y + (i % 2 ? -50 : 50)} ${x2} ${y + 20}`} fill="none" stroke={i % 2 ? '#d045ff' : '#ffd043'} strokeWidth={3.5} filter={`url(#${id}-lightning)`} opacity={0.8} />
        );
      })}
      {/* Spear assembly */}
      <g transform="translate(960 540) rotate(-14)">
        {/* Shaft */}
        <line x1={-680} y1={0} x2={420} y2={0} stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <line x1={-676} y1={0} x2={416} y2={0} stroke="#4a2512" strokeWidth={16} strokeLinecap="round" />
        {/* Gold collars and grips */}
        {[-500, -280, -60, 160, 380].map((x, i) => (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={-20} y={-14} width={40} height={28} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} />
            <line x1={-12} y1={-14} x2={-12} y2={14} stroke={RED} strokeWidth={3} />
            <line x1={12} y1={-14} x2={12} y2={14} stroke={RED} strokeWidth={3} />
          </g>
        ))}
        {/* 8 brass bells at the spear collar */}
        <g transform="translate(400 0)">
          {[-38, -26, -14, -4, 4, 14, 26, 38].map((offset, i) => (
            <g key={i} transform={`translate(0 ${offset}) rotate(${Math.sin(t * 12 + i) * 15})`}>
              <circle cx={-8} cy={0} r={7} fill={GOLD} stroke={INK} strokeWidth={2} />
              <circle cx={-8} cy={5} r={2.5} fill={INK} />
            </g>
          ))}
        </g>
        {/* Barbed lethal head of Mayasura's Shakti */}
        <g transform="translate(440 0)">
          <path d="M 0 -34 L 140 -20 L 260 0 L 140 20 L 0 34 L 30 14 L 30 -14 Z" fill={GOLD_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 10 -24 L 130 -12 L 240 0 L 130 12 L 10 24 L 34 10 L 34 -10 Z" fill="#e8b948" />
          <line x1={20} y1={0} x2={240} y2={0} stroke="#990000" strokeWidth={4} />
          {/* Barbed side hooks */}
          <path d="M 60 -18 L 40 -46 L 90 -24 Z" fill={GOLD} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 60 18 L 40 46 L 90 24 Z" fill={GOLD} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {/* Energy core */}
          <ellipse cx={120} cy={0} rx={40} ry={10} fill="#ff44aa" filter={`url(#${id}-lightning)`} opacity={0.8} />
        </g>
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 17. IndraChariot & RavanaChariot (Topic R15)
export const IndraChariot: React.FC<{t: number; id?: string; s?: number; x?: number; y?: number}> = ({t, id = 'ic', s = 1, x = 0, y = 0}) => {
  const wheelRot = (t * 180) % 360;
  const gallop = Math.sin(t * 12);
  const maneWave = Math.sin(t * 8) * 8;
  return (
    <g id={id} transform={`translate(${x} ${y}) scale(${s})`} style={{filter: 'drop-shadow(0 0 24px rgba(255, 215, 100, 0.75)) drop-shadow(0 0 8px rgba(242, 193, 78, 0.45))'}}>
      {/* 2 Divine Green-Gold Galloping Horses (Foreground & Background) */}
      <g transform="translate(320 170)">
        {[-38, 24].map((dx, hIdx) => {
          const dy = hIdx * 20 + (hIdx === 1 ? gallop * 6 : -gallop * 6);
          const colBody = hIdx === 0 ? '#275239' : '#377350';
          const colDk = hIdx === 0 ? '#1b3b28' : '#275239';
          const colLt = hIdx === 0 ? '#377350' : '#4d996d';
          return (
            <g key={hIdx} transform={`translate(${dx} ${dy})`}>
              {/* Flowing Tail */}
              <path
                d="M -90 -10 C -150 -10 -190 20 -210 70 C -180 50 -140 20 -80 15 Z"
                fill={GOLD_D}
                stroke={INK}
                strokeWidth={3}
              />
              <path
                d="M -85 -4 C -140 -4 -175 22 -195 62"
                fill="none"
                stroke={GOLD}
                strokeWidth={4}
                strokeLinecap="round"
              />
              {/* Hindquarters & Coiled Leg (contoured anatomy) */}
              <path
                d="M -20 -10 Q -95 -20 -95 40 Q -90 90 -60 130 L -46 126 Q -72 85 -70 50 Q -65 20 -20 18 Z"
                fill={colBody}
                stroke={INK}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
              {/* Back Leg Pastern & Golden Hoof */}
              <path d="M -60 130 L -50 175 L -34 175 L -46 126 Z" fill={colDk} stroke={INK} strokeWidth={3.5} />
              <path d="M -54 175 L -30 175 L -36 195 L -62 195 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
              {/* Main Muscular Torso / Barrel */}
              <ellipse cx="10" cy="15" rx="100" ry="54" fill={colBody} stroke={INK} strokeWidth={5} />
              <path d="M -60 -10 Q 10 -24 70 -6 Q 40 46 -30 50 Z" fill={colLt} opacity={0.65} />
              {/* Forequarter Chest & Shoulder */}
              <path
                d="M 60 -10 Q 110 -10 120 40 Q 110 90 70 120 L 58 114 Q 90 80 85 45 Q 80 15 45 10 Z"
                fill={colBody}
                stroke={INK}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
              {/* Galloping Foreleg (Reaching Forward) */}
              <path d="M 100 40 L 150 110 L 138 116 L 90 55 Z" fill={colDk} stroke={INK} strokeWidth={3.5} />
              <path d="M 150 110 L 195 160 L 180 166 L 138 116 Z" fill={colBody} stroke={INK} strokeWidth={3.5} />
              <path d="M 195 160 L 215 160 L 208 178 L 182 178 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
              {/* Golden Hoof Spark Trail */}
              <circle cx={202} cy={188} r={5} fill={GOLD} opacity={0.8} />
              <circle cx={-44} cy={204} r={4} fill={GOLD} opacity={0.7} />
              {/* Arched Neck & Sculpted Head */}
              <path
                d="M 60 -10 Q 90 -80 130 -140 Q 155 -165 185 -145 Q 185 -125 165 -105 L 185 -95 Q 180 -70 145 -65 L 125 15 Z"
                fill={colBody}
                stroke={INK}
                strokeWidth={5}
                strokeLinejoin="round"
              />
              {/* Jaw & Muzzle Highlights */}
              <ellipse cx="160" cy="-115" rx="22" ry="16" fill={colLt} opacity={0.7} />
              {/* Alert Ears */}
              <path d="M 135 -145 L 145 -180 L 158 -150 Z" fill={colBody} stroke={INK} strokeWidth={3} />
              <path d="M 148 -142 L 158 -176 L 168 -148 Z" fill={colDk} stroke={INK} strokeWidth={3} />
              {/* Golden Royal Chamara / Feather Plume */}
              <path
                d="M 150 -155 Q 165 -215 200 -220 Q 175 -190 162 -155 Z"
                fill={GOLD}
                stroke={INK}
                strokeWidth={2.5}
              />
              <circle cx="152" cy="-155" r={5} fill={RED} />
              {/* Flowing Layered Golden Mane */}
              <path
                d={`M 75 -35 Q 110 -90 135 -135 Q ${120 + maneWave} -100 85 -55 Z`}
                fill={GOLD}
                stroke={INK}
                strokeWidth={3}
              />
              <path
                d={`M 90 -55 Q 125 -110 145 -145 Q ${135 + maneWave} -115 100 -75 Z`}
                fill={GOLD_D}
                stroke={INK}
                strokeWidth={2.5}
              />
              {/* Ornate Golden Harness & Ruby Medallions */}
              <path d="M 175 -100 L 135 -135 L 75 10" fill="none" stroke={GOLD} strokeWidth={4} />
              <circle cx="135" cy="-135" r={7} fill={RED} stroke={GOLD} strokeWidth={2} />
              <circle cx="105" cy="-70" r={6} fill={GOLD} />
              <circle cx="80" cy="-15" r={7} fill={RED} stroke={GOLD} strokeWidth={2} />
              {/* Harness Reins Running to Chariot */}
              <path d="M 165 -100 Q 60 -70 -140 -20" fill="none" stroke={GOLD_D} strokeWidth={3.5} />
            </g>
          );
        })}
      </g>

      {/* Multi-Tiered Golden Temple Ratha Chassis (देव-रथ) */}
      <g transform="translate(-130 110)">
        {/* Carved Lotus Base Plinth (Padma-Peetha) */}
        <polygon points="-190,95 210,95 240,40 160,40 140,55 -170,55" fill={GOLD_D} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <polygon points="-180,88 200,88 226,48 152,48 135,62 -162,62" fill={GOLD} />
        {/* Lotus Petal Relief Carvings along base */}
        {[-140, -90, -40, 10, 60, 110, 160].map((bx, i) => (
          <path key={i} d={`M ${bx} 88 Q ${bx + 18} 65 ${bx + 36} 88 Z`} fill="#d83a2a" stroke={INK} strokeWidth={2} />
        ))}

        {/* Front Makara / Golden Prow with Roaring Sun Emblem */}
        <g transform="translate(225 35)">
          <path d="M 0 15 Q 35 15 50 -10 Q 40 -35 10 -30 Q 30 -5 0 0 Z" fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="28" cy="-16" r={5} fill={RED} />
          {/* Radiant Sun Disk */}
          <circle cx="-15" cy="-5" r={34} fill={GOLD} stroke={INK} strokeWidth={4} />
          <circle cx="-15" cy="-5" r={22} fill="#ff7a00" stroke={INK} strokeWidth={2} />
          <circle cx="-15" cy="-5" r={10} fill="#ffffff" />
          {Array.from({length: 12}, (_, k) => {
            const ra = (k / 12) * Math.PI * 2;
            return <line key={k} x1={-15 + Math.cos(ra) * 24} y1={-5 + Math.sin(ra) * 24} x2={-15 + Math.cos(ra) * 44} y2={-5 + Math.sin(ra) * 44} stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" />;
          })}
        </g>

        {/* Matali's Front Driver Bench */}
        <rect x="40" y="5" width="95" height="38" rx="6" fill="#8b1c14" stroke={INK} strokeWidth={3.5} />
        <rect x="45" y="10" width="85" height="12" rx="4" fill={GOLD} />

        {/* Rama's Raised Rear Warrior Dais */}
        <rect x="-170" y="-15" width="180" height="70" rx="8" fill={GOLD_D} stroke={INK} strokeWidth={5} />
        <rect x="-162" y="-8" width="164" height="60" rx="6" fill={GOLD} />
        {/* Carved Diamond Filigree along Warrior Platform */}
        {[-140, -100, -60, -20].map((dx, i) => (
          <polygon key={i} points={`${dx},-2 ${dx + 15},-12 ${dx + 30},-2 ${dx + 15},8`} fill="#b71c1c" stroke={INK} strokeWidth={2} />
        ))}

        {/* Four Golden Stambha Columns supporting Celestial Canopy */}
        <rect x="-160" y="-190" width="14" height="180" rx="3" fill={GOLD_D} stroke={INK} strokeWidth={3.5} />
        <rect x="-157" y="-185" width="8" height="170" fill={GOLD} />
        <rect x="-20" y="-190" width="14" height="180" rx="3" fill={GOLD_D} stroke={INK} strokeWidth={3.5} />
        <rect x="-17" y="-185" width="8" height="170" fill={GOLD} />

        {/* Majestic Arched Temple Canopy (Ratha-Chhatra) */}
        <path
          d="M -180 -185 Q -90 -260 0 -185 L 20 -185 Q -90 -285 -200 -185 Z"
          fill={GOLD_D}
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M -175 -190 Q -90 -255 -5 -190 L 10 -190 Q -90 -275 -190 -190 Z"
          fill={GOLD}
        />
        {/* Ornate Golden Kalasha / Spire Finial */}
        <g transform="translate(-90 -260)">
          <path d="M -14 0 Q -24 -20 0 -45 Q 24 -20 14 0 Z" fill={GOLD} stroke={INK} strokeWidth={3.5} />
          <circle cx="0" cy="-48" r={7} fill={RED} stroke={INK} strokeWidth={2} />
          <line x1="0" y1="-55" x2="0" y2="-75" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
          <circle cx="0" cy="-77" r={5} fill="#ffffff" />
        </g>
        {/* Fluttering Celestial Deva Banners */}
        <g transform="translate(-175 -200)">
          <path d="M 0 0 Q -50 -30 -100 0 Q -50 15 0 8 Z" fill="#b71c1c" stroke={INK} strokeWidth={3} />
          <circle cx="-45" cy="-6" r={8} fill={GOLD} />
        </g>
      </g>

      {/* Ornate 16-Spoke Lotus Wheels (Far & Near Wheels for 3D Depth) */}
      {/* Background wheel */}
      <g transform={`translate(-60 215) rotate(${wheelRot}) scale(0.85)`} opacity={0.75}>
        <circle cx={0} cy={0} r={95} fill="#1a1208" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={0} r={80} fill="none" stroke={GOLD} strokeWidth={10} />
        {Array.from({length: 12}, (_, k) => {
          const a = (k / 12) * Math.PI * 2;
          return <line key={k} x1={0} y1={0} x2={Math.cos(a) * 75} y2={Math.sin(a) * 75} stroke={GOLD_D} strokeWidth={5} />;
        })}
        <circle cx={0} cy={0} r={22} fill={RED} stroke={INK} strokeWidth={3} />
      </g>

      {/* Foreground Grand Lotus Wheel with Rotating Sun/Lightning Spokes */}
      <g transform={`translate(-130 235) rotate(${wheelRot})`}>
        {/* Heavy Tyre with Ruby Studs */}
        <circle cx={0} cy={0} r={118} fill="#2a1408" opacity={0.3} />
        <circle cx={0} cy={0} r={108} fill="none" stroke={RED} strokeWidth={20} />
        <circle cx={0} cy={0} r={108} fill="none" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={0} r={98} fill="none" stroke={GOLD} strokeWidth={6} />
        {/* Ruby Studs around tyre perimeter */}
        {Array.from({length: 16}, (_, k) => {
          const a = (k / 16) * Math.PI * 2;
          return (
            <circle key={`st_${k}`} cx={Math.cos(a) * 108} cy={Math.sin(a) * 108} r={4.5} fill={GOLD} stroke={INK} strokeWidth={1.5} />
          );
        })}
        {/* 12 Sculpted Lotus Petal Spokes */}
        {Array.from({length: 12}, (_, k) => {
          const a = (k / 12) * Math.PI * 2;
          const deg = (k / 12) * 360;
          return (
            <g key={`sp_${k}`} transform={`rotate(${deg})`}>
              <path d="M -8 24 Q 0 55 0 95 Q 0 55 8 24 Z" fill={GOLD} stroke={INK} strokeWidth={2.5} />
              <line x1={0} y1={24} x2={0} y2={95} stroke={GOLD_D} strokeWidth={2.5} />
            </g>
          );
        })}
        {/* Grand Hub Boss */}
        <circle cx={0} cy={0} r={32} fill={GOLD_D} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={0} r={22} fill={RED} stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={0} r={10} fill="#ffffff" />
      </g>
    </g>
  );
};

export const RavanaChariot: React.FC<{t: number; id?: string; s?: number; x?: number; y?: number}> = ({t, id = 'rc', s = 1, x = 0, y = 0}) => {
  const wheelRot = -(t * 160) % 360;
  const flagWave = Math.sin(t * 7) * 12;
  return (
    <g id={id} transform={`translate(${x} ${y}) scale(${s})`} style={{filter: 'drop-shadow(0 0 24px rgba(220, 30, 20, 0.65)) drop-shadow(0 0 6px rgba(120, 20, 10, 0.4))'}}>
      {/* Colossal 8-Wheeled Dark Iron & Bronze Fortress War Chariot */}
      <g transform="translate(0 50)">
        {/* Towering Iron Battle Standard with Golden Veena & Skulls */}
        <line x1={-190} y1={90} x2={-190} y2={-320} stroke="#100d14" strokeWidth={14} strokeLinecap="round" />
        <line x1={-190} y1={90} x2={-190} y2={-320} stroke="#3b3548" strokeWidth={7} strokeLinecap="round" />
        {/* Ragged Demonic Pennant Banner */}
        <path
          d={`M -190 -310 L -30 ${-265 + flagWave} L -110 ${-230 + flagWave * 0.5} L -190 -210 Z`}
          fill="#131018"
          stroke={INK}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Crimson Trim & Golden Veena + Twin Skulls on Banner */}
        <path
          d={`M -186 -300 L -45 ${-265 + flagWave} L -115 ${-235 + flagWave * 0.5} L -186 -218 Z`}
          fill="#2b1016"
        />
        {/* Golden Veena Symbol */}
        <ellipse cx="-135" cy="-255" rx="14" ry="18" fill={GOLD} stroke={INK} strokeWidth={2} />
        <line x1="-155" y1="-275" x2="-105" y2="-235" stroke={GOLD} strokeWidth={3} />
        {/* Two Demon Skulls flanking Veena */}
        <circle cx="-152" cy="-248" r={7} fill="#e5ded6" stroke={INK} strokeWidth={1.5} />
        <circle cx="-118" cy="-248" r={7} fill="#e5ded6" stroke={INK} strokeWidth={1.5} />

        {/* High Jagged Fortress Hull (Dark Iron & Blackened Bronze) */}
        <polygon
          points="-260,70 230,70 170,-115 -220,-115"
          fill="#18151f"
          stroke={INK}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <polygon
          points="-245,60 215,60 160,-105 -205,-105"
          fill="#2b2636"
        />
        {/* Battlements & Arrow Slits */}
        {[-180, -110, -40, 30, 100].map((cx, i) => (
          <rect key={`sl_${i}`} x={cx} y={-95} width={18} height={40} rx={3} fill="#0d0b12" stroke={INK} strokeWidth={2.5} />
        ))}

        {/* Bronze Gargoyle Demon Visages along rail */}
        {[-140, -40, 60, 160].map((gx, i) => (
          <g key={i} transform={`translate(${gx} -75)`}>
            <polygon points="-20,-20 20,-20 24,18 -24,18" fill="#6e3d22" stroke={INK} strokeWidth={3.5} />
            {/* Horns */}
            <path d="M -16 -20 Q -28 -38 -20 -44 Q -12 -38 -10 -20" fill="#2b2636" stroke={INK} strokeWidth={2} />
            <path d="M 16 -20 Q 28 -38 20 -44 Q 12 -38 10 -20" fill="#2b2636" stroke={INK} strokeWidth={2} />
            {/* Glowing Red Eyes */}
            <circle cx={-8} cy={-4} r={4.5} fill="#ff1744" />
            <circle cx={8} cy={-4} r={4.5} fill="#ff1744" />
            <polygon points="-12,8 0,18 12,8" fill="#ffffff" stroke={INK} strokeWidth={1.5} />
          </g>
        ))}

        {/* Menacing Horned Demon Ram Prow with Razor Tusks */}
        <g transform="translate(225 30)">
          {/* Iron Ram Beak */}
          <path d="M 0 35 L 125 -10 L 0 -55 Z" fill="#14111a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <polygon points="20,-10 135,-10 35,-35" fill="#a82424" stroke={INK} strokeWidth={3.5} />
          {/* Curled Demonic Horn */}
          <path d="M -20 -50 Q 30 -90 70 -60 Q 50 -35 0 -35 Z" fill="#3b3548" stroke={INK} strokeWidth={4} />
          {/* Glowing Demon Eye */}
          <circle cx="35" cy="-28" r={7} fill="#ff1744" stroke={INK} strokeWidth={2} />
          <circle cx="37" cy="-29" r={2.5} fill="#ffffff" />
          {/* Razor Tusks */}
          <polygon points="60,-5 85,25 70,-5" fill="#ffffff" stroke={INK} strokeWidth={2} />
        </g>

        {/* Sarathi's Low Driver Station with Iron Reins */}
        <rect x="80" y="-30" width="85" height="40" rx="5" fill="#1c1924" stroke={INK} strokeWidth={4} />
        <line x1="120" y1="-10" x2="260" y2="40" stroke="#333" strokeWidth={5} strokeLinecap="round" />

        {/* Elevated Command Dais for Ravana */}
        <rect x="-190" y="-140" width="160" height="40" rx="6" fill="#3d2116" stroke={INK} strokeWidth={4} />
        {/* Burning Fire Brazier emitting Dark Smoke */}
        <g transform="translate(-170 -140)">
          <path d="M -16 0 L 16 0 L 10 18 L -10 18 Z" fill="#1a1820" stroke={INK} strokeWidth={3} />
          <circle cx="0" cy="-6" r={10} fill="#ff3d00" />
          <circle cx="0" cy="-10" r={6} fill="#ffea00" />
        </g>
      </g>

      {/* 4 Visible Massive Spiked Dark Iron Wheels (Overlapping with Depth) */}
      {[-165, -50, 70, 185].map((wx, i) => (
        <g key={i} transform={`translate(${wx} 190) rotate(${wheelRot + i * 25})`}>
          {/* Shadow & Heavy Iron Rim */}
          <circle cx={0} cy={0} r={68} fill="#09080d" opacity={0.4} />
          <circle cx={0} cy={0} r={60} fill="#18151f" stroke={INK} strokeWidth={6.5} />
          <circle cx={0} cy={0} r={52} fill="#272330" stroke="#7a4d28" strokeWidth={3.5} />

          {/* 10 Heavy Iron Wedge Spikes on Rim */}
          {Array.from({length: 10}, (_, k) => {
            const sa = (k / 10) * Math.PI * 2;
            const x1 = Math.cos(sa) * 58, y1 = Math.sin(sa) * 58;
            const x2 = Math.cos(sa + 0.12) * 78, y2 = Math.sin(sa + 0.12) * 78;
            const x3 = Math.cos(sa + 0.24) * 58, y3 = Math.sin(sa + 0.24) * 58;
            return (
              <polygon key={k} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill="#3d3748" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            );
          })}

          {/* Heavy Bronze-Banded Iron Spokes */}
          {Array.from({length: 6}, (_, k) => {
            const a = (k / 6) * Math.PI * 2;
            return (
              <line
                key={k}
                x1={0}
                y1={0}
                x2={Math.cos(a) * 50}
                y2={Math.sin(a) * 50}
                stroke="#6e3d22"
                strokeWidth={7}
                strokeLinecap="round"
              />
            );
          })}
          {/* Horned Demonic Hub Boss */}
          <circle cx={0} cy={0} r={22} fill="#0d0b12" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={12} fill="#c62828" stroke={INK} strokeWidth={2} />
          <circle cx={0} cy={0} r={4} fill="#ffffff" />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- 18. FloatingStone (Topic R15)
export const FloatingStone: React.FC<{t: number; id?: string}> = ({t, id = 'fs'}) => {
  const bob = Math.sin(t * 1.8) * 12;
  const rot = Math.sin(t * 1.2) * 2;
  return (
    <Insert id={id} t={t} c0="#102542" c1="#040b17" glow={[960, 420, 600, 0.4]} dust={30}>
      {/* Night ocean horizon and waves */}
      <rect x={0} y={640} width={W} height={440} fill="#09182b" />
      {/* Ocean waves rolling */}
      {Array.from({length: 8}, (_, i) => {
        const wy = 680 + i * 48;
        const waveShift = Math.sin(t * 1.5 + i) * 60;
        return (
          <path key={i} d={`M -100 ${wy} Q ${400 + waveShift} ${wy - 24} ${960 + waveShift} ${wy} Q ${1500 + waveShift} ${wy + 24} 2020 ${wy}`} fill="none" stroke="#1d426d" strokeWidth={14} opacity={0.7} />
        );
      })}
      {/* Floating Sandstone Boulder */}
      <g transform={`translate(960 ${720 + bob}) rotate(${rot})`}>
        {/* Water shadow */}
        <ellipse cx={0} cy={60} rx={280} ry={40} fill="#020813" opacity={0.6} />
        {/* Sandstone Rock Body */}
        <path d="M -240 20 Q -260 -90 -160 -150 Q -30 -190 120 -160 Q 250 -120 240 20 Q 210 110 50 120 Q -150 120 -240 20 Z" fill="#c49a6c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -220 10 Q -240 -80 -150 -130 Q -30 -170 110 -140 Q 220 -110 210 10 Q 180 90 40 100 Q -140 100 -220 10 Z" fill="#d8b284" />
        {/* Weathered rock cracks */}
        <path d="M -160 -40 Q -100 -10 -80 60 M 30 -90 Q 70 -30 110 40 M -40 -120 Q -20 -70 -10 10" fill="none" stroke="#8a633c" strokeWidth={4} strokeLinecap="round" />
        {/* Sacred carved Devanagari 'राम' in glowing gold */}
        <g transform="translate(0 -15) scale(2.2)">
          <text x={0} y={15} textAnchor="middle" fill="#ffe066" stroke={INK} strokeWidth={3} fontFamily="'Shobhika', 'Devanagari MT', serif" fontWeight="bold" fontSize={64} style={{filter: 'drop-shadow(0 0 16px #ffb703)'}}>
            राम
          </text>
        </g>
        {/* Sea foam spray around boulder */}
        <path d="M -260 50 Q -180 30 -120 60 Q 0 40 120 65 Q 200 45 260 55" fill="none" stroke="#e0f7fa" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
        <path d="M -240 64 Q -160 48 -100 72 Q 20 54 140 76 Q 220 58 250 68" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- 19. SanjeevaniPaste (Topic R15)
export const SanjeevaniPaste: React.FC<{t: number; id?: string}> = ({t, id = 'sp'}) => {
  const glow = 0.8 + 0.2 * Math.sin(t * 3);
  return (
    <Insert id={id} t={t} c0="#1b382b" c1="#05120b" glow={[960, 560, 560, 0.6]} dust={36}>
      <defs>
        <radialGradient id={`${id}-paste`} cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#70ff8b" />
          <stop offset="60%" stopColor="#2db854" />
          <stop offset="100%" stopColor="#106328" />
        </radialGradient>
      </defs>
      {/* Wooden surface */}
      <rect x={0} y={760} width={W} height={320} fill="#3e2723" />
      <line x1={0} y1={760} x2={W} y2={760} stroke="#5d4037" strokeWidth={6} />
      {/* Terracotta Earthen Bowl */}
      <g transform="translate(960 720)">
        <ellipse cx={0} cy={120} rx={260} ry={40} fill="#000" opacity={0.4} />
        {/* Bowl outer shell */}
        <path d="M -220 0 Q -240 140 0 150 Q 240 140 220 0 Z" fill="#b25d38" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={0} cy={0} rx={220} ry={60} fill="#8d4220" stroke={INK} strokeWidth={5} />
        {/* Glowing emerald green herbal paste */}
        <ellipse cx={0} cy={10} rx={190} ry={48} fill={`url(#${id}-paste)`} stroke="#1b5e20" strokeWidth={3} />
        {/* Luminescence ripples */}
        <ellipse cx={0} cy={10} rx={140} ry={32} fill="#99ffaa" opacity={glow * 0.5} />
        {/* Rising healing sparks */}
        {Array.from({length: 8}, (_, i) => {
          const sy = -30 - ((t * 60 + i * 40) % 240);
          const sx = Math.sin(i * 1.7) * 120;
          return <circle key={i} cx={sx} cy={sy} r={4} fill="#a7ffeb" opacity={0.8} />;
        })}
      </g>
      {/* Fresh Sanjeevani leaves scattered */}
      {[-240, 260].map((lx, i) => (
        <g key={i} transform={`translate(${960 + lx} 780) rotate(${i ? 25 : -30})`}>
          <path d="M 0 0 Q 30 -30 60 0 Q 30 30 0 0 Z" fill="#2e7d32" stroke={INK} strokeWidth={3} />
          <line x1={0} y1={0} x2={55} y2={0} stroke="#a5d6a7" strokeWidth={2} />
        </g>
      ))}
    </Insert>
  );
};

// ---------------------------------------------------------------- 20. SeveredHeadsPile (Topic R15)
export const SeveredHeadsPile: React.FC<{t: number; id?: string}> = ({t, id = 'shp'}) => (
  <Insert id={id} t={t} c0="#422129" c1="#120609" glow={[960, 680, 640, 0.5]} dust={50}>
    {/* Ground with gravel */}
    <rect x={0} y={720} width={W} height={360} fill="#2c211e" />
    {/* Pile of crowned heads in sand */}
    <g transform="translate(960 780)">
      {/* Puffs of black sorcery smoke */}
      {Array.from({length: 5}, (_, i) => {
        const smY = -80 - ((t * 40 + i * 50) % 200);
        const smX = -180 + i * 90;
        return <circle key={i} cx={smX} cy={smY} r={32 + (i % 3) * 12} fill="#1f1024" opacity={0.65} filter="url(#lz-soft)" />;
      })}
      {/* Severed crowned heads piled up */}
      {[-280, -140, 0, 140, 260, -70, 80].map((hx, i) => {
        const hy = i < 5 ? 40 : -40;
        const hrot = -30 + i * 15;
        return (
          <g key={i} transform={`translate(${hx} ${hy}) rotate(${hrot}) scale(0.9)`}>
            {/* Crowned head silhouette / detail */}
            <ellipse cx={0} cy={0} rx={42} ry={52} fill="#b8452f" stroke={INK} strokeWidth={4} />
            {/* Crown */}
            <g transform="translate(0 -36) scale(0.65)">
              <RavanaCrownShape s={1} rot={0} gem="#3fb37a" />
            </g>
            {/* Closed eyes and fangs */}
            <path d="M -24 4 Q -14 12 -4 4" fill="none" stroke={INK} strokeWidth={3} />
            <path d="M 4 4 Q 14 12 24 4" fill="none" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  </Insert>
);

// ---------------------------------------------------------------- 21. GemNecklace (Topic R15)
export const GemNecklace: React.FC<{t: number; id?: string}> = ({t, id = 'gn'}) => (
  <Insert id={id} t={t} c0="#4a2e18" c1="#0f0703" glow={[960, 540, 500, 0.6]} dust={32}>
    <g transform="translate(960 540) rotate(-10)">
      {/* Sparkling ruby and gold necklace */}
      <path d="M -260 -120 Q 0 200 260 -120" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M -260 -120 Q 0 200 260 -120" fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
      {/* Ruby and pearl beads */}
      {Array.from({length: 19}, (_, i) => {
        const u = i / 18;
        const bx = -260 + u * 520;
        const by = -120 + Math.sin(u * Math.PI) * 260;
        const isRuby = i % 2 === 0;
        return (
          <g key={i} transform={`translate(${bx} ${by})`}>
            <circle cx={0} cy={0} r={isRuby ? 16 : 10} fill={isRuby ? '#d91e36' : '#fff9db'} stroke={INK} strokeWidth={3} />
            {isRuby && <circle cx={-3} cy={-4} r={4} fill="#ffffff" opacity={0.7} />}
          </g>
        );
      })}
    </g>
  </Insert>
);

// ---------------------------------------------------------------- 22. LotusPetal (Topic R15)
export const LotusPetal: React.FC<{t: number; id?: string; progress?: number}> = ({t, id = 'lp', progress = 0}) => {
  const pProg = clamp(progress, 0, 1);
  const px = 960 + Math.sin(t * 2.5) * 40 * (1 - pProg);
  const py = lerp(200, 540, ease(pProg));
  const prot = lerp(-30, 15, ease(pProg)) + Math.sin(t * 3) * 10 * (1 - pProg);
  return (
    <Insert id={id} t={t} c0="#381c28" c1="#0f060a" glow={[960, 540, 500, 0.5]} dust={30}>
      <g transform={`translate(${px} ${py}) rotate(${prot}) scale(2.8)`}>
        <ellipse cx={0} cy={0} rx={22} ry={11} fill="#e62e43" stroke={INK} strokeWidth={2.5} />
        <path d="M -22 0 Q 0 -14 22 0 Q 0 14 -22 0 Z" fill="#d91e36" />
        <path d="M -16 0 Q 0 -6 16 0" fill="none" stroke="#ff8594" strokeWidth={1.8} />
        <ellipse cx={-4} cy={-2} rx={6} ry={2} fill="#ffb3ba" opacity={0.7} />
      </g>
    </Insert>
  );
};

// ---------------------------------------------------------------- registry for stills and the contact sheet
export type PropVariant = {t: number; r: (t: number, id: string) => React.ReactNode};
export const PROP_VARIANTS: Record<string, PropVariant> = {
  handsThread: {t: 1.0, r: (t, id) => <HandsThread t={t} id={id} />},
  diyaMacro: {t: 1.0, r: (t, id) => <DiyaMacro t={t} state="lit" id={id} />},
  'diyaMacro-two': {t: 1.0, r: (t, id) => <DiyaMacro t={t} setup="two" id={id} />},
  'diyaMacro-cupped': {t: 1.0, r: (t, id) => <DiyaMacro t={t} setup="cupped" state="steady" id={id} />},
  'diyaMacro-out': {t: 1.0, r: (t, id) => <DiyaMacro t={t} state="out" id={id} />},
  hawanKund: {t: 2.0, r: (t, id) => <HawanKund t={t} state="smoke" id={id} />},
  'hawanKund-flame': {t: 2.0, r: (t, id) => <HawanKund t={t} state="flame" id={id} />},
  mapTable: {t: 5.0, r: (t, id) => <MapTable t={t} progress={1} id={id} />},
  'mapTable-trace': {t: 2.0, r: (t, id) => <MapTable t={t} progress={0.55} id={id} />},
  mapSand: {t: 1.0, r: (t, id) => <MapSand t={t} id={id} />},
  lotusDrop: {t: 1.6, r: (t, id) => <LotusDrop t={t} id={id} />},
  'lotusDrop-fall': {t: 3.5, r: (t, id) => <LotusDrop t={t} id={id} />},
  dryCloud: {t: 1.0, r: (t, id) => <DryCloud t={t} id={id} />},
  ladduThali: {t: 2.0, r: (t, id) => <LadduThali t={t} id={id} />},
  shadowNoose: {t: 2.0, r: (t, id) => <ShadowNoose t={t} id={id} />},
  eyeArrows: {t: 1.0, r: (t, id) => <EyeArrows t={t} id={id} />},
  crownRock: {t: 1.0, r: (t, id) => <CrownRock t={t} id={id} />},
  crownDust: {t: 1.0, r: (t, id) => <CrownDust t={t} id={id} />},
  cageNet: {t: 1.0, r: (t, id) => <CageNet t={t} id={id} />},
  kalash: {t: 1.0, r: (t, id) => <Kalash t={t} id={id} />},
  brahmastraArrow: {t: 1.0, r: (t, id) => <BrahmastraArrow t={t} id={id} />},
  shaktiSpear: {t: 1.0, r: (t, id) => <ShaktiSpear t={t} id={id} />},
  floatingStone: {t: 1.0, r: (t, id) => <FloatingStone t={t} id={id} />},
  sanjeevaniPaste: {t: 1.0, r: (t, id) => <SanjeevaniPaste t={t} id={id} />},
  severedHeadsPile: {t: 1.0, r: (t, id) => <SeveredHeadsPile t={t} id={id} />},
  gemNecklace: {t: 1.0, r: (t, id) => <GemNecklace t={t} id={id} />},
  lotusPetal: {t: 1.0, r: (t, id) => <LotusPetal t={t} id={id} />},
};
// Order and labels of the contact sheet (4 x 5).
export const PROP_SHEET: string[] = [
  'handsThread', 'diyaMacro', 'diyaMacro-two', 'diyaMacro-cupped',
  'diyaMacro-out', 'hawanKund', 'hawanKund-flame', 'mapTable',
  'mapTable-trace', 'mapSand', 'lotusDrop', 'lotusDrop-fall',
  'dryCloud', 'ladduThali', 'shadowNoose', 'eyeArrows',
  'crownRock', 'crownDust', 'cageNet', 'kalash',
  'brahmastraArrow', 'shaktiSpear', 'floatingStone', 'sanjeevaniPaste',
];
