import React from 'react';
import {C, rand, W} from './theme';
import {Flame, Stars} from './fx';

// Shared prop kit for the Karna film shots (CROWD, ICON, RING, PROPS, FX, WX, RIVER). All world-space SVG. `t` = local seconds, `f` = local frame.
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ramp = (a: number, b: number, t: number) => clamp01((t - a) / (b - a));
const DRESS = ['#a8344f', '#2b6f6c', '#d9772b', '#7d1418', '#e7b24c', '#4a3a7a', '#f0dcae', '#3f6a38'];
const TONES = ['#c98a4b', '#b87a3c', '#d9a068', '#8f5a2c', '#e0a868'];

// ---- CROWD: people standing on the arena floor. sil = faceless black cut-outs; rise = [t0,t1] seconds to spring up; turn = x to look toward; cheer = arms up.
export const People: React.FC<{x0: number; x1: number; y: number; n: number; seed?: number; f: number; t?: number; scale?: number; sil?: boolean; rise?: [number, number]; cheer?: boolean; turn?: number; tint?: string; sit?: boolean}> =
({x0, x1, y, n, seed = 1, f, t = 99, scale = 1, sil, rise, cheer, turn, tint, sit}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const r = rand(seed + i * 5.1);
      const x = x0 + (x1 - x0) * (i + 0.5) / n + (rand(seed + i) - 0.5) * 14;
      const k = rise ? ramp(rise[0] + r * 0.5, rise[1] + r * 0.5, t) : 1;
      const spring = k < 1 ? 1 + Math.sin(k * Math.PI) * 0.06 : 1;
      const h = (sit ? 0.62 : 0.62 + 0.38 * k) * spring;
      const up = cheer && ((f / 30 + r * 5) % 2.4) < 1.5;
      const bob = Math.sin((f + i * 11) / (12 + r * 5)) * (up ? 4 : 1.5);
      const dress = sil ? '#241420' : tint ?? DRESS[Math.floor(r * 8) % 8];
      const tone = sil ? '#241420' : TONES[Math.floor(rand(seed + i * 3) * 5)];
      const look = turn === undefined ? 0 : Math.max(-1, Math.min(1, (turn - x) / 400)) * 3;
      const rim = sil ? '#ffb060' : C.ink;
      return (
        <g key={i} transform={`translate(${x} ${y + bob}) scale(${scale * (0.9 + r * 0.2)} ${scale * h * (0.9 + r * 0.2)})`}>
          <path d="M-30 0 C-34 -60 -20 -110 0 -112 C20 -110 34 -60 30 0 Z" fill={dress} stroke={rim} strokeWidth={sil ? 1.5 : 3} strokeOpacity={sil ? 0.7 : 1} />
          {up && <><path d="M-24 -80 L-40 -138" stroke={tone} strokeWidth={10} strokeLinecap="round" /><path d="M24 -80 L40 -138" stroke={tone} strokeWidth={10} strokeLinecap="round" /></>}
          <circle cx={look} cy={-132} r={19} fill={tone} stroke={rim} strokeWidth={sil ? 1.5 : 3} strokeOpacity={sil ? 0.7 : 1} />
          {!sil && <path d="M-20 -138 C-20 -160 20 -160 20 -138 C10 -148 -10 -148 -20 -138 Z" fill={r > 0.5 ? '#1a0e0c' : r > 0.25 ? C.cream : C.saffron} stroke={C.ink} strokeWidth={2.5} />}
          {!sil && <><circle cx={look - 6} cy={-130} r={2.4} fill={C.ink} /><circle cx={look + 6} cy={-130} r={2.4} fill={C.ink} /></>}
        </g>
      );
    })}
  </g>
);

// ---- RING: concentric sound rings (roar, conch, the blind king's ear).
export const Rings: React.FC<{x: number; y: number; t: number; t0?: number; n?: number; speed?: number; color?: string; width?: number}> = ({x, y, t, t0 = 0, n = 4, speed = 320, color = C.goldPale, width = 6}) => (
  <g fill="none">
    {Array.from({length: n}).map((_, i) => {
      const a = t - t0 - i * 0.28;
      if (a <= 0) return null;
      const r = a * speed;
      return <circle key={i} cx={x} cy={y} r={r} stroke={color} strokeWidth={width} opacity={Math.max(0, 0.75 - r / 900)} />;
    })}
  </g>
);

// ---- ICON: hanging paper-cut devices on strings. a = 0..1 appear; lit 0..1 glow.
export type Icon = 'moon' | 'elephant' | 'banyan' | 'feather' | 'scroll' | 'swan' | 'chariot' | 'god' | 'flame' | 'arrow' | 'question' | 'whip' | 'crown' | 'hands' | 'fire' | 'water' | 'wind' | 'cloud' | 'mountain' | 'lotus' | 'sword' | 'flag' | 'pot' | 'reed' | 'river' | 'numeral';
const Glyph: React.FC<{icon: Icon; label?: string}> = ({icon, label}) => {
  const dark = '#3a1f12';
  switch (icon) {
    case 'moon': return <g><circle r={34} fill={C.goldPale} stroke={dark} strokeWidth={4} /><circle cx={16} cy={-8} r={30} fill={C.cream} /></g>;
    case 'elephant': return <g><ellipse cx={0} cy={6} rx={36} ry={24} fill="#f4f0e6" stroke={dark} strokeWidth={4} /><path d="M26 -6 Q50 -2 44 30 Q38 34 36 20 Q36 6 24 10" fill="#f4f0e6" stroke={dark} strokeWidth={4} /><circle cx={30} cy={-4} r={3.5} fill={dark} /><path d="M-30 -14 q-14 -14 -2 -24 q18 -4 22 14" fill="#e8e2d4" stroke={dark} strokeWidth={3} /></g>;
    case 'banyan': return <g><path d="M-6 36 L-4 -4 L6 -4 L8 36 Z" fill="#6a4630" stroke={dark} strokeWidth={3} /><circle cx={-18} cy={-16} r={20} fill="#3f6a38" stroke={dark} strokeWidth={3} /><circle cx={12} cy={-24} r={24} fill="#4a7a40" stroke={dark} strokeWidth={3} /><circle cx={30} cy={-8} r={16} fill="#3f6a38" stroke={dark} strokeWidth={3} />{[-26, -8, 14, 32].map((x) => <line key={x} x1={x} y1={-2} x2={x + 2} y2={30} stroke="#6a4630" strokeWidth={3} />)}</g>;
    case 'feather': return <g><path d="M-30 30 C-20 -10 10 -30 34 -36 C28 -4 8 22 -30 30 Z" fill="#d9b04e" stroke={dark} strokeWidth={4} /><path d="M-30 30 L28 -30" stroke={dark} strokeWidth={3} /></g>;
    case 'scroll': return <g><rect x={-28} y={-30} width={56} height={60} rx={8} fill="#f0e2c0" stroke={dark} strokeWidth={4} /><path d="M-16 -12 H16 M-16 0 H16 M-16 12 H8" stroke={dark} strokeWidth={4} /></g>;
    case 'swan': return <g><path d="M-30 12 C-20 24 20 24 30 8 C22 6 16 0 14 -12 C12 -26 24 -32 30 -26 L22 -22 C18 -18 20 -4 8 -2 C-4 0 -22 0 -30 12 Z" fill="#fdfaf0" stroke={dark} strokeWidth={4} /><path d="M30 -26 L40 -22 L30 -20 Z" fill={C.saffron} /></g>;
    case 'chariot': return <g><path d="M-34 6 H30 L22 -22 H-26 Z" fill={C.gold} stroke={dark} strokeWidth={4} /><circle cx={-14} cy={16} r={16} fill="none" stroke={dark} strokeWidth={5} /><circle cx={16} cy={16} r={16} fill="none" stroke={dark} strokeWidth={5} /></g>;
    case 'god': return <g><circle cy={-18} r={14} fill="#241420" /><path d="M-26 34 C-28 4 -14 -2 0 -2 C14 -2 28 4 26 34 Z" fill="#241420" /><circle cy={-18} r={22} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.7} /></g>;
    case 'flame': return <g><path d="M0 34 C-30 28 -30 -6 -4 -36 C-4 -16 14 -14 14 -2 C24 -12 30 8 22 24 C16 34 8 36 0 34 Z" fill={C.flame} stroke={dark} strokeWidth={4} /></g>;
    case 'arrow': return <g><line x1={-32} y1={30} x2={30} y2={-30} stroke="#5a3a24" strokeWidth={6} /><path d="M30 -30 L12 -26 L26 -12 Z" fill="#cfd6dc" stroke={dark} strokeWidth={3} /></g>;
    case 'question': return <g><path d="M-22 -20 C-22 -50 22 -50 22 -20 C22 -4 0 -6 0 14" fill="none" stroke={dark} strokeWidth={13} strokeLinecap="round" /><circle cx={0} cy={36} r={8} fill={dark} /></g>;
    case 'whip': return <g><path d="M-30 34 C-34 -10 20 -6 8 -34 C4 -44 20 -50 30 -38" fill="none" stroke={dark} strokeWidth={8} strokeLinecap="round" /><rect x={-40} y={30} width={22} height={14} rx={5} fill={C.velvetLit} stroke={dark} strokeWidth={3} /></g>;
    case 'crown': return <g><path d="M-34 24 L-38 -18 L-18 0 L0 -30 L18 0 L38 -18 L34 24 Z" fill={C.gold} stroke={dark} strokeWidth={5} /><circle cx={0} cy={4} r={6} fill={C.velvetLit} /></g>;
    case 'hands': return <g><circle cx={-12} cy={0} r={20} fill={C.skin} stroke={dark} strokeWidth={4} /><circle cx={12} cy={0} r={20} fill={C.skinDeep} stroke={dark} strokeWidth={4} /><path d="M-30 20 L30 -20" stroke={C.gold} strokeWidth={7} /></g>;
    case 'fire': return <g><path d="M0 34 C-30 28 -30 -6 -4 -36 C-4 -16 14 -14 14 -2 C24 -12 30 8 22 24 C16 34 8 36 0 34 Z" fill={C.saffron} stroke={dark} strokeWidth={4} /><path d="M0 28 C-12 22 -8 6 2 -8 C6 4 14 8 8 22 Z" fill={C.flame} /></g>;
    case 'water': return <g><path d="M0 -36 C22 -6 30 6 22 22 C14 36 -14 36 -22 22 C-30 6 -22 -6 0 -36 Z" fill="#6ab0d8" stroke={dark} strokeWidth={4} /><path d="M-10 14 Q0 22 10 12" fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} /></g>;
    case 'wind': return <g fill="none" stroke={dark} strokeWidth={6} strokeLinecap="round"><path d="M-34 -14 H14 C30 -14 30 -34 14 -30" /><path d="M-34 6 H26 C42 6 42 26 26 24" /><path d="M-24 24 H0" /></g>;
    case 'cloud': return <g><path d="M-30 18 C-44 18 -44 -6 -26 -6 C-26 -28 4 -32 8 -14 C18 -28 40 -14 34 4 C46 6 44 18 30 18 Z" fill="#9bb0c8" stroke={dark} strokeWidth={4} /></g>;
    case 'mountain': return <g><path d="M-40 26 L-12 -26 L4 -2 L16 -16 L40 26 Z" fill="#8a6a50" stroke={dark} strokeWidth={4} /><path d="M-12 -26 L-2 -8 L-18 -8 Z" fill="#fff" /></g>;
    case 'lotus': return <g>{[-50, -25, 0, 25, 50].map((a) => <path key={a} d="M0 24 C-16 4 -14 -20 0 -34 C14 -20 16 4 0 24 Z" fill="#e8a0b8" stroke={dark} strokeWidth={3} transform={`rotate(${a} 0 24)`} />)}</g>;
    case 'sword': return <g><path d="M0 -40 L8 20 L-8 20 Z" fill="#cfd6dc" stroke={dark} strokeWidth={4} /><rect x={-20} y={20} width={40} height={8} fill={C.gold} stroke={dark} strokeWidth={3} /><rect x={-4} y={28} width={8} height={16} fill={C.velvetLit} stroke={dark} strokeWidth={3} /></g>;
    case 'flag': return <g><line x1={-18} y1={-40} x2={-18} y2={42} stroke={dark} strokeWidth={5} /><path d="M-16 -38 Q10 -32 36 -22 Q10 -14 -16 -4 Z" fill={C.velvetLit} stroke={dark} strokeWidth={3} /></g>;
    case 'pot': return <g><path d="M-18 -26 H18 L26 4 C28 26 -28 26 -26 4 Z" fill={C.goldDeep} stroke={dark} strokeWidth={4} /><rect x={-14} y={-34} width={28} height={10} fill={C.gold} stroke={dark} strokeWidth={3} /></g>;
    case 'reed': return <g fill="none" stroke="#5a7a3a" strokeWidth={5} strokeLinecap="round">{[-24, -12, 0, 12, 24].map((x, i) => <path key={x} d={`M${x} 34 Q${x + (i - 2) * 6} -4 ${x + (i - 2) * 10} -${30 + i * 2}`} />)}</g>;
    case 'river': return <g fill="none" stroke="#3a7aa8" strokeWidth={6} strokeLinecap="round"><path d="M-36 -20 Q-18 -32 0 -20 T36 -20" /><path d="M-36 0 Q-18 -12 0 0 T36 0" /><path d="M-36 20 Q-18 8 0 20 T36 20" /></g>;
    case 'numeral': return <text x={0} y={22} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={800} fontSize={74} fill={dark}>{label}</text>;
  }
};
export const HangIcon: React.FC<{x: number; y: number; icon: Icon; a?: number; lit?: number; f: number; s?: number; label?: string; topY?: number}> = ({x, y, icon, a = 1, lit = 0, f, s = 1, label, topY = -300}) => {
  if (a <= 0) return null;
  const yy = y - (1 - a) * 260 + Math.sin(f / 30 + x) * 6;
  const rot = Math.sin(f / 38 + x * 0.01) * 2.5;
  return (
    <g opacity={Math.min(1, a * 1.6)}>
      <line x1={x} y1={topY} x2={x} y2={yy - 60 * s} stroke={C.goldDeep} strokeWidth={3} />
      <g transform={`translate(${x} ${yy}) rotate(${rot} 0 -60) scale(${s})`}>
        {lit > 0 && <circle r={90 + lit * 20} fill="url(#lampGlow)" opacity={lit} />}
        <circle r={56} fill={lit > 0.3 ? C.goldPale : C.cream} stroke={C.ink} strokeWidth={4} />
        <circle r={56} fill="none" stroke={C.gold} strokeWidth={3} transform="scale(0.88)" />
        <Glyph icon={icon} label={label} />
      </g>
    </g>
  );
};

// ---- FX: seeded particles. kind = petals | grain | coins | sparks | rain | feathers | dust. (x, y) = emitter centre; p = progress seconds.
export const Particles: React.FC<{kind: 'petals' | 'grain' | 'coins' | 'sparks' | 'rain'; x: number; y: number; w?: number; t: number; n?: number; seed?: number; drop?: number}> = ({kind, x, y, w = 500, t, n = 40, seed = 1, drop = 600}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const r = rand(seed + i * 3.7), q = rand(seed + i * 9.1);
      const life = 2.6 + r * 2;
      const a = ((t + q * life) % life) / life;
      const px = x + (r - 0.5) * w + Math.sin(a * 6 + i) * (kind === 'petals' ? 40 : 6);
      const py = y + a * drop * (kind === 'rain' ? 1.4 : 1);
      const o = Math.min(1, a * 6) * Math.min(1, (1 - a) * 4);
      if (kind === 'petals') return <ellipse key={i} cx={px} cy={py} rx={9} ry={5} fill={['#e8a0b8', '#f4d06a', '#e87848'][i % 3]} opacity={o} transform={`rotate(${a * 360 + i * 40} ${px} ${py})`} />;
      if (kind === 'grain') return <circle key={i} cx={px} cy={py} r={3.5} fill="#f0dcae" opacity={o} />;
      if (kind === 'coins') return <ellipse key={i} cx={px} cy={py} rx={Math.abs(Math.cos(a * 14 + i)) * 9 + 2} ry={9} fill={C.gold} stroke={C.ink} strokeWidth={1.5} opacity={o} />;
      if (kind === 'rain') return <line key={i} x1={px} y1={py} x2={px - 6} y2={py + 24} stroke="#bcd8ee" strokeWidth={2.5} opacity={o * 0.8} />;
      return <circle key={i} cx={px + Math.sin(i) * a * 80} cy={py * 0.25 + y * 0.75 - a * 60} r={3 + r * 3} fill={C.flame} opacity={o} />;
    })}
  </g>
);
export const Burst: React.FC<{x: number; y: number; k: number; color?: string; n?: number; r?: number}> = ({x, y, k, color = C.flame, n = 12, r = 120}) => (k <= 0 || k >= 1) ? null : (
  <g opacity={1 - k}>{Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 + 0.3; return <circle key={i} cx={x + Math.cos(a) * r * k} cy={y + Math.sin(a) * r * k} r={7 * (1 - k) + 2} fill={color} />; })}</g>
);
export const Glint: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (k <= 0 || k >= 1) ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * Math.sin(k * Math.PI)}) rotate(${k * 60})`}><path d="M0 -40 L6 -6 L40 0 L6 6 L0 40 L-6 6 L-40 0 L-6 -6 Z" fill="#fff" opacity={0.95} /></g>
);
export const Tear: React.FC<{x: number; y: number; t: number; t0: number; len?: number}> = ({x, y, t, t0, len = 70}) => {
  const k = ramp(t0, t0 + 1.4, t);
  if (k <= 0 || k >= 1) return null;
  return <path d={`M${x} ${y + k * len} q-5 10 0 14 q5 -4 0 -14 Z`} fill="#cfe8ff" stroke={C.ink} strokeWidth={1.5} opacity={1 - k * 0.5} />;
};

// ---- PROPS
export const Umbrella: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (
  <g transform={`translate(${x} ${y - (1 - k) * 80}) scale(${s})`} opacity={Math.min(1, k * 2)}>
    <line x1={0} y1={0} x2={0} y2={-120} stroke={C.goldDeep} strokeWidth={8} />
    <path d="M-150 -120 Q0 -260 150 -120 Q100 -140 50 -120 Q0 -140 -50 -120 Q-100 -140 -150 -120 Z" fill={C.velvetLit} stroke={C.ink} strokeWidth={4} />
    <path d="M-150 -120 Q0 -260 150 -120" fill="none" stroke={C.gold} strokeWidth={6} />
    {[-100, -50, 0, 50, 100].map((dx) => <path key={dx} d={`M${dx} -118 L${dx * 0.3} -228`} stroke={C.gold} strokeWidth={3} opacity={0.8} />)}
    <circle cx={0} cy={-246} r={12} fill={C.gold} stroke={C.ink} strokeWidth={3} />
  </g>
);
export const Fan: React.FC<{x: number; y: number; f: number; flip?: boolean}> = ({x, y, f, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 6) * 14 * (flip ? -1 : 1)}) scale(${flip ? -1 : 1} 1)`}>
    <line x1={0} y1={0} x2={0} y2={-110} stroke={C.goldDeep} strokeWidth={6} />
    <path d="M0 -100 C-50 -120 -60 -200 0 -230 C60 -200 50 -120 0 -100 Z" fill={C.cream} stroke={C.ink} strokeWidth={3} />
    {[-30, -12, 6, 24].map((dx) => <path key={dx} d={`M0 -104 L${dx} -218`} stroke={C.goldDeep} strokeWidth={2} />)}
  </g>
);
export const GoldSeat: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 200}) => (
  <g>
    <rect x={x - w / 2} y={y - 56} width={w} height={56} rx={6} fill={C.gold} stroke={C.ink} strokeWidth={4} />
    <rect x={x - w / 2 - 8} y={y - 64} width={w + 16} height={14} rx={5} fill={C.goldPale} stroke={C.ink} strokeWidth={3} />
    {[-0.3, 0, 0.3].map((k) => <circle key={k} cx={x + k * w} cy={y - 28} r={9} fill={C.velvetLit} stroke={C.ink} strokeWidth={2.5} />)}
  </g>
);
export const Pot: React.FC<{x: number; y: number; tilt?: number; pour?: number; s?: number}> = ({x, y, tilt = 0, pour = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-22 -40 H22 L34 6 C36 40 -36 40 -34 6 Z" fill={C.goldDeep} stroke={C.ink} strokeWidth={4} />
    <rect x={-18} y={-50} width={36} height={12} fill={C.gold} stroke={C.ink} strokeWidth={3} />
    {pour > 0 && <path d={`M-22 -40 q-26 ${20 + pour * 30} -22 ${120}`} fill="none" stroke="#9bd0ee" strokeWidth={6} strokeLinecap="round" opacity={Math.min(1, pour * 3)} />}
  </g>
);
export const GoldPalm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-12 0 C-8 -200 -8 -380 -4 -520 L10 -520 C12 -380 14 -200 18 0 Z" fill={C.gold} stroke={C.ink} strokeWidth={4} />
    {[-70, -30, 0, 30, 70].map((a) => <path key={a} d="M3 -520 C30 -560 60 -540 90 -500 C50 -520 30 -520 3 -510 Z" fill="#c9a24a" stroke={C.ink} strokeWidth={3} transform={`rotate(${a} 3 -520)`} />)}
  </g>
);
export const Altar: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={80} ry={14} fill="#000" opacity={0.3} />
    <path d="M-60 0 L-48 -50 H48 L60 0 Z" fill={C.stone} stroke={C.ink} strokeWidth={4} />
    <path d="M-40 -50 Q0 -30 40 -50 Z" fill={C.goldDeep} stroke={C.ink} strokeWidth={4} />
    <Flame x={0} y={-48} s={1.4} seed={f % 7} />
  </g>
);
export const Rope: React.FC<{x0: number; x1: number; y: number; k: number}> = ({x0, x1, y, k}) => (
  <g>
    <line x1={x0} y1={y} x2={x0 + (x1 - x0) * k} y2={y} stroke="#c9a24a" strokeWidth={4} strokeDasharray="14 6" />
    {Array.from({length: 6}).map((_, i) => (i / 5 <= k) ? <g key={i}><line x1={x0 + (x1 - x0) * (i / 5)} y1={y - 6} x2={x0 + (x1 - x0) * (i / 5)} y2={y + 26} stroke={C.goldDeep} strokeWidth={6} /><circle cx={x0 + (x1 - x0) * (i / 5)} cy={y - 8} r={6} fill={C.velvetLit} /></g> : null)}
  </g>
);
export const Dog: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x + (1 - k) * 160} ${y})`} fill="#0d0710">
    <ellipse cx={0} cy={-26} rx={44} ry={20} /><circle cx={-48} cy={-40} r={16} /><path d="M-58 -52 L-52 -70 L-44 -52 Z" /><path d="M-66 -38 L-82 -34 L-66 -30 Z" />
    {[-26, -10, 22, 36].map((dx) => <rect key={dx} x={dx} y={-14} width={7} height={20} />)}<path d="M44 -30 Q70 -46 64 -16" fill="none" stroke="#0d0710" strokeWidth={6} />
  </g>
);
export const Arrow: React.FC<{x0: number; y0: number; x1: number; y1: number; k: number; trail?: boolean}> = ({x0, y0, x1, y1, k, trail = true}) => {
  const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
  const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  return (
    <g>
      {trail && k > 0 && k < 1 && <line x1={x0 + (x1 - x0) * Math.max(0, k - 0.3)} y1={y0 + (y1 - y0) * Math.max(0, k - 0.3)} x2={x} y2={y} stroke="#fff" strokeWidth={5} opacity={0.5} />}
      {k > 0 && <g transform={`translate(${x} ${y}) rotate(${a})`}><line x1={-70} y1={0} x2={0} y2={0} stroke="#5a3a24" strokeWidth={5} /><path d="M0 0 L-14 -7 L-14 7 Z" fill="#cfd6dc" stroke={C.ink} strokeWidth={2} /><path d="M-70 0 L-84 -9 M-70 0 L-84 9 M-60 0 L-72 -8 M-60 0 L-72 8" stroke={C.velvetLit} strokeWidth={4} /></g>}
    </g>
  );
};
export const Boar: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-60 0 C-80 -30 -50 -60 -10 -62 C30 -64 70 -52 78 -20 C82 -4 76 0 70 0 Z" fill="#6a7078" stroke={C.ink} strokeWidth={4} />
    <path d="M70 -34 L104 -24 L100 -8 L72 -10 Z" fill="#7a8088" stroke={C.ink} strokeWidth={4} /><path d="M92 -8 L98 -22" stroke="#f0e8d0" strokeWidth={5} />
    <circle cx={64} cy={-40} r={4} fill={C.velvetLit} />{[-40, 40].map((dx) => <rect key={dx} x={dx} y={-2} width={12} height={24} fill="#5a6068" stroke={C.ink} strokeWidth={3} />)}
    <rect x={-120} y={24} width={260} height={8} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} />
  </g>
);
export const Horn: React.FC<{x: number; y: number; ang: number}> = ({x, y, ang}) => (
  <g>
    <line x1={x} y1={y - 500} x2={x + Math.sin(ang * Math.PI / 180) * 120} y2={y} stroke="#8a6a40" strokeWidth={5} />
    <g transform={`translate(${x + Math.sin(ang * Math.PI / 180) * 120} ${y}) rotate(${-ang})`}><path d="M-6 -10 C30 -40 60 -10 70 40 C40 10 10 20 -6 30 Z" fill="#f0e8d0" stroke={C.ink} strokeWidth={4} /></g>
  </g>
);
export const LyingBow: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-110 0 C-60 -50 60 -50 110 0" fill="none" stroke={C.goldDeep} strokeWidth={10} strokeLinecap="round" /><path d="M-110 0 C-60 -50 60 -50 110 0" fill="none" stroke={C.ink} strokeWidth={1.5} /><line x1={-110} y1={0} x2={110} y2={0} stroke={C.cream} strokeWidth={1.5} /></g>
);

// ---- GATE: the dark arch of the akhada seen from inside; light = backlight 0..1.
export const Gate: React.FC<{x: number; y: number; light?: number; open?: number}> = ({x, y, light = 0.6, open = 1}) => (
  <g>
    <rect x={x - 340} y={y - 460} width={680} height={460} fill="#2a1a14" stroke={C.ink} strokeWidth={5} />
    <path d={`M${x - 220} ${y} L${x - 220} ${y - 280} Q${x - 220} ${y - 420} ${x} ${y - 430} Q${x + 220} ${y - 420} ${x + 220} ${y - 280} L${x + 220} ${y} Z`} fill="#0d0710" stroke={C.gold} strokeWidth={6} />
    <path d={`M${x - 220} ${y} L${x - 220} ${y - 280} Q${x - 220} ${y - 420} ${x} ${y - 430} Q${x + 220} ${y - 420} ${x + 220} ${y - 280} L${x + 220} ${y} Z`} fill="url(#lampGlow)" opacity={light * open} />
    <circle cx={x} cy={y - 190} r={240} fill="url(#lampGlow)" opacity={light * open * 0.8} />
    <rect x={x - 360} y={y - 480} width={720} height={36} fill={C.goldDeep} stroke={C.ink} strokeWidth={5} />
  </g>
);

// ---- WX: lightning flash + rainbow + storm tint.
export const Lightning: React.FC<{x: number; k: number}> = ({x, k}) => (k <= 0 || k >= 1) ? null : (
  <g opacity={1 - k}><path d={`M${x} 0 L${x - 50} 260 L${x + 10} 250 L${x - 60} 560 L${x + 70} 220 L${x + 10} 230 Z`} fill="#fff6c8" stroke="#fff" strokeWidth={4} /></g>
);
export const Rainbow: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 ? null : (
  <g fill="none" opacity={Math.min(0.85, k)} strokeWidth={16} strokeDasharray={`${1400 * k} 1500`}>
    {['#d84a4a', '#e8903a', '#f0d04a', '#5aa850', '#4a8ad8', '#7a4ab8'].map((c, i) => <path key={c} d={`M${x - 420 + i * 14} ${y} A${420 - i * 14} ${380 - i * 14} 0 0 1 ${x + 420 - i * 14} ${y}`} stroke={c} />)}
  </g>
);

// ---- RIVER: river bank at night or dawn (RIVER asset). dawn 0 = night, 1 = dawn.
export const RiverBack: React.FC<{dawn?: number; f: number}> = ({dawn = 0, f}) => {
  const sky0 = dawn > 0.5 ? '#e8a068' : '#10162e', sky1 = dawn > 0.5 ? '#f6d2a0' : '#2a2448';
  return (
    <g>
      <defs><linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="1" stopColor={sky1} /></linearGradient><linearGradient id="waterR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn > 0.5 ? '#d89a70' : '#1a2a48'} /><stop offset="1" stopColor={dawn > 0.5 ? '#9a6a58' : '#0d1424'} /></linearGradient></defs>
      <rect x={-900} y={-400} width={W + 1800} height={1700} fill="url(#skyR)" />
      {dawn < 0.5 && <><Stars n={70} /><circle cx={1500} cy={170} r={50} fill={C.goldPale} /><circle cx={1522} cy={156} r={46} fill="#10162e" /></>}
      {dawn >= 0.5 && <><circle cx={960} cy={470 - (dawn - 0.5) * 120} r={90} fill="url(#sunGlow)" /><circle cx={960} cy={470 - (dawn - 0.5) * 120} r={48} fill="#fff3c4" /></>}
      <path d="M-300 560 C0 520 300 560 600 540 C900 520 1200 560 1500 530 C1800 520 2100 560 2300 560 V640 H-300 Z" fill={dawn > 0.5 ? '#6a5040' : '#101a28'} stroke={C.ink} strokeWidth={3} />
      <rect x={-300} y={620} width={W + 600} height={600} fill="url(#waterR)" />
      {Array.from({length: 26}).map((_, i) => { const y = 650 + rand(i) * 380, x = -200 + rand(i + 9) * 2300, w = 80 + rand(i + 3) * 200; return <path key={i} d={`M${x} ${y} q${w / 4} -8 ${w / 2} 0 t${w / 2} 0`} fill="none" stroke={dawn > 0.5 ? '#ffe2b0' : '#8ab0d8'} strokeWidth={3} opacity={0.25 + 0.2 * Math.sin((f + i * 13) / 18)} />; })}
      {[80, 190, 330, 1540, 1680, 1820].map((x, i) => <g key={x} fill="none" stroke={dawn > 0.5 ? '#4a5a30' : '#1a2a1a'} strokeWidth={8} strokeLinecap="round">{[-24, -8, 10, 26].map((d, j) => <path key={d} d={`M${x + d} 1060 Q${x + d + Math.sin(f / 24 + i + j) * 8} ${940 - j * 20} ${x + d * 2} ${860 - j * 26}`} />)}</g>)}
    </g>
  );
};
export const Basket: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse cx={0} cy={10} rx={70} ry={12} fill="#000" opacity={0.3} />
    <path d="M-60 -10 C-60 30 60 30 60 -10 Z" fill="#a8803a" stroke={C.ink} strokeWidth={4} /><path d="M-52 4 H52 M-44 16 H44" stroke="#6a4a20" strokeWidth={3} />
    <ellipse cx={0} cy={-12} rx={54} ry={14} fill="#c9a050" stroke={C.ink} strokeWidth={3} /><ellipse cx={0} cy={-16} rx={38} ry={14} fill="#f0dcae" stroke={C.ink} strokeWidth={3} />
    <circle cx={0} cy={-28} r={16} fill={C.skinPale} stroke={C.ink} strokeWidth={3} /><path d="M-28 -24 q4 -6 8 0 M20 -24 q4 -6 8 0" stroke={C.gold} strokeWidth={5} fill="none" />
  </g>
);
export const Void: React.FC<{f: number}> = ({f}) => (
  <g><defs><radialGradient id="voidG" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#2f1a24" /><stop offset="1" stopColor="#0d0710" /></radialGradient></defs><rect x={-900} y={-400} width={W + 1800} height={1900} fill="url(#voidG)" /><Stars n={40} /></g>
);
