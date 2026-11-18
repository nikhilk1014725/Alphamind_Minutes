// Leela places (2026-11-18): four reusable stage sets for the Vibhishana film. Drawn from scratch.
// Each place is one component. All draw in 1920x1080 coordinates inside an <svg> that already holds <Defs /> from Set.tsx
// (same rule as ThemeSheet). `theme` drives palette, flame strength and light (Theme.tsx THEMES).
// Parallax: layers shift by depth during a slow hold (`hold` frames, default 240 = 8 s). `pan` (-1..1) overrides it.
// `layer`: 'back' = everything behind the characters, 'front' = foreground props + dust, vignette, grain (draw after the
// characters), 'all' (default) = both. Characters are NOT part of the places.
import React from 'react';
import {random} from 'remotion';
import {INK, GOLD, GOLD_D} from './Puppet';
import {THEMES, ThemeId} from './Theme';
import {Lanka, Fire, Flag, Spear, Dust} from './Set';

const W = 1920, H = 1080;

export type PlaceProps = {theme: ThemeId; t: number; pan?: number; hold?: number; id?: string; layer?: 'all' | 'back' | 'front'};

// ---------- fixed spots the editor can use to stand characters ----------
export const SABHA_SEAT = {x: 960, y: 716};           // Ravana's throne: feet on the dais top
export const SABHA_FLOOR_Y = 800;                      // floor line; carpet runs from here to the bottom
export const CAMP_FIRE = {x: 1130, y: 990};            // main camp fire
export const CAMP_SAND_Y = 940;                        // sand edge at the middle of the frame
export const COUNCIL_FIRE = {x: 960, y: 800};
export const COUNCIL_SEATS = Array.from({length: 8}, (_, k) => {
  const a = Math.PI / 2 + Math.PI / 8 + k * (Math.PI / 4);
  return {x: Math.round(960 + 520 * Math.cos(a)), y: Math.round(800 + 150 * Math.sin(a)), s: +(0.75 + 0.35 * (Math.sin(a) + 1) / 2).toFixed(2)};
});
// theme pair rendered as stills: [home theme, second theme]
export const PLACE_THEMES: Record<string, [ThemeId, ThemeId]> = {sabha: ['talk', 'war'], camp: ['night', 'grief'], dusk: ['divine', 'love'], council: ['talk', 'night']};

// ---------- helpers ----------
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
// how bright the theme is (0 dark .. 1 bright): flames and glows matter more when it is dark
const LIGHT: Record<ThemeId, number> = {war: 0.3, love: 1, talk: 0.65, divine: 1, grief: 0.35, forest: 0.9, night: 0.3};
const FLAME: Record<ThemeId, string> = {war: '#ff6a2a', love: '#ffc060', talk: '#ffcf5a', divine: '#ffd870', grief: '#ffb35c', forest: '#ffcf5a', night: '#ffb04a'};
const STARS: Record<ThemeId, number> = {war: 0, love: 0, talk: 12, divine: 8, grief: 36, forest: 0, night: 70};

const ctx = (p: PlaceProps, name: string) => {
  const T = THEMES[p.theme];
  const hold = p.hold ?? 240;
  const pan = p.pan ?? Math.max(-1, Math.min(1, (p.t - hold / 2) / (hold / 2)));
  const dark = 1 - LIGHT[p.theme];
  return {T, theme: p.theme, t: p.t, pan, dark, id: `${p.id ?? name}-${p.theme}`, flame: FLAME[p.theme], back: p.layer !== 'front', front: p.layer !== 'back'};
};
type Ctx = ReturnType<typeof ctx>;

// depth layer: d = 0 (far) .. 1 (near) .. >1 (foreground, moves most)
const L: React.FC<{d: number; pan: number; amp?: number; children?: React.ReactNode}> = ({d, pan, amp = 70, children}) => (
  <g transform={`translate(${-pan * amp * d} 0)`}>{children}</g>
);

const PlaceDefs: React.FC<{c: Ctx}> = ({c}) => (
  <defs>
    <radialGradient id={`${c.id}-glow`}><stop offset="0%" stopColor={c.T.glow} stopOpacity={0.85} /><stop offset="100%" stopColor={c.T.glow} stopOpacity={0} /></radialGradient>
    <radialGradient id={`${c.id}-fg`}><stop offset="0%" stopColor={c.flame} stopOpacity={0.9} /><stop offset="55%" stopColor={c.flame} stopOpacity={0.25} /><stop offset="100%" stopColor={c.flame} stopOpacity={0} /></radialGradient>
    <linearGradient id={`${c.id}-ray`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c.T.ray} stopOpacity={0.9} /><stop offset="100%" stopColor={c.T.ray} stopOpacity={0} /></linearGradient>
    <radialGradient id={`${c.id}-vig`} cx="50%" cy="48%" r="72%"><stop offset="50%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#080402" stopOpacity={Math.min(0.95, c.T.vig)} /></radialGradient>
    <radialGradient id={`${c.id}-sky`} cx="50%" cy="40%" r="85%"><stop offset="0%" stopColor={c.T.sky[0]} /><stop offset="50%" stopColor={c.T.sky[1]} /><stop offset="100%" stopColor={c.T.sky[2]} /></radialGradient>
    <filter id={`${c.id}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12" /></filter>
  </defs>
);

// light rays from above (behind the characters)
const Rays: React.FC<{c: Ctx; xs?: number[]; spread?: number}> = ({c, xs = [0.25, 0.5, 0.78], spread = 220}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={c.T.rayO}>
    {xs.map((k, i) => {
      const sw = Math.sin(c.t / 70 + i * 2) * 25;
      return <path key={i} d={`M ${W * k - 40 + sw} 0 L ${W * k + 40 + sw} 0 L ${W * k + spread + sw * 2} ${H} L ${W * k - spread + sw * 2} ${H} Z`} fill={`url(#${c.id}-ray)`} />;
    })}
  </g>
);

// dust + vignette + paper grain (in front of the characters)
const Veil: React.FC<{c: Ctx; dust?: number}> = ({c, dust = 70}) => (
  <g>
    <Dust t={c.t} n={dust} />
    <rect width={W} height={H} fill={`url(#${c.id}-vig)`} />
    <rect width={W} height={H} filter="url(#lz-paper)" style={{mixBlendMode: 'multiply'}} opacity={0.8} />
  </g>
);

// warm flame glow pool (draw inside a screen-blend group)
const Pool: React.FC<{c: Ctx; x: number; y: number; r: number; ph?: number; ry?: number; k?: number}> = ({c, x, y, r, ph = 0, ry, k = 1}) => {
  const fl = 0.86 + 0.14 * Math.sin(c.t / 3 + ph) + 0.05 * Math.sin(c.t / 1.3 + ph * 2);
  return <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${c.id}-fg)`} opacity={Math.min(1, (0.35 + 0.65 * c.dark) * fl * k)} />;
};

const Smoke: React.FC<{c: Ctx; x: number; y: number; n?: number; h?: number; drift?: number; seed: string; col?: string; life?: number}> = ({c, x, y, n = 7, h = 240, drift = 30, seed, col = '#d8c8b0', life = 190}) => (
  <g filter={`url(#${c.id}-blur)`}>
    {Array.from({length: n}, (_, i) => {
      const a = ((c.t + random(`${seed}a${i}`) * life + i * (life / n)) % life) / life;
      const px = x + Math.sin(c.t / 34 + i * 1.9) * 14 * (0.4 + a) + drift * a;
      const op = 0.3 * (1 - a) * Math.min(1, a * 8);
      return <circle key={i} cx={px} cy={y - a * h} r={12 + a * 46 + random(`${seed}r${i}`) * 8} fill={col} opacity={op} />;
    })}
  </g>
);

const Sparks: React.FC<{c: Ctx; x: number; y: number; n?: number; h?: number; w?: number; seed: string}> = ({c, x, y, n = 18, h = 320, w = 70, seed}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const r1 = random(`${seed}s${i}`), r2 = random(`${seed}t${i}`);
      const a = ((c.t * (0.8 + r1 * 1.2) + r2 * 200) % 170) / 170;
      return <circle key={i} cx={x + (r1 - 0.5) * w + Math.sin(c.t / 9 + i) * 22 * a} cy={y - a * h} r={Math.max(0.3, 3.2 * (1 - a))} fill={r2 > 0.5 ? '#ffd27a' : '#ff7a3a'} opacity={1 - a} />;
    })}
  </g>
);

const Disc: React.FC<{c: Ctx; x: number; y: number; r: number}> = ({c, x, y, r}) => {
  const k = c.T.disc;
  if (k === 'none') return null;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 3.2} fill={`url(#${c.id}-glow)`} />
      {k === 'halo' && <g transform={`rotate(${c.t * 0.3})`}>{Array.from({length: 24}, (_, i) => <line key={i} transform={`rotate(${i * 15})`} x1={0} y1={-r * 1.3} x2={0} y2={-r * 2.1} stroke="#fff6d8" strokeWidth={3} opacity={0.7} />)}</g>}
      <circle r={r} fill={k === 'blood' ? '#e8562a' : k === 'moon' ? '#eef0f8' : '#fff2c4'} stroke={INK} strokeWidth={3} />
      {k === 'moon' && <circle cx={r * 0.35} cy={-r * 0.18} r={r * 0.86} fill={c.T.sky[1]} opacity={0.3} />}
      <circle r={r * 0.72} fill="none" stroke={k === 'blood' ? '#7a1a0a' : GOLD_D} strokeWidth={2} strokeDasharray="2 7" />
    </g>
  );
};

const Stars: React.FC<{c: Ctx; y1: number}> = ({c, y1}) => (
  <g>
    {Array.from({length: STARS[c.theme]}, (_, i) => {
      const x = random(`st${i}`) * (W + 140) - 70, y = random(`sy${i}`) * y1, r = 1.2 + random(`sr${i}`) * 2.6;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(c.t / 15 + i));
      return r > 3 ? <path key={i} d={`M ${x} ${y - r * 2.4} L ${x + r * 0.5} ${y - r * 0.5} L ${x + r * 2.4} ${y} L ${x + r * 0.5} ${y + r * 0.5} L ${x} ${y + r * 2.4} L ${x - r * 0.5} ${y + r * 0.5} L ${x - r * 2.4} ${y} L ${x - r * 0.5} ${y - r * 0.5} Z`} fill="#fff" opacity={tw} /> : <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={tw} />;
    })}
  </g>
);

// flat paper-cut cloud
const PaperCloud: React.FC<{x: number; y: number; s: number; col: string; edge: string; seed: string}> = ({x, y, s, col, edge, seed}) => {
  const n = 5, w = 170, h = 70;
  let d = `M ${-w} 0`;
  for (let i = 0; i < n; i++) {
    const xm = -w + (i + 0.5) * (2 * w / n), xe = -w + (i + 1) * (2 * w / n);
    const ht = h * (0.6 + random(`${seed}${i}`) * 0.7) * (1 - Math.abs(i - (n - 1) / 2) / n * 0.7);
    d += ` C ${xm - (xe - xm) * 0.9} ${-ht * 1.45} ${xm + (xe - xm) * 0.9} ${-ht * 1.45} ${xe} ${i === n - 1 ? 0 : -ht * 0.25}`;
  }
  d += ` Q ${w * 0.5} ${h * 0.3} 0 ${h * 0.16} Q ${-w * 0.5} ${h * 0.3} ${-w} 0 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill={edge} transform="translate(5 8)" opacity={0.55} />
      <path d={d} fill={col} stroke={INK} strokeWidth={3 / s} strokeOpacity={0.7} />
      <path d={d} fill="none" stroke="#fff3d0" strokeWidth={2 / s} opacity={0.35} transform="translate(0 -6)" />
    </g>
  );
};

// rows of scalloped waves, spacing and size grow towards the viewer
const Waves: React.FC<{y0: number; y1: number; rows: number; t: number; col: string}> = ({y0, y1, rows, t, col}) => (
  <g fill="none" strokeLinecap="round">
    {Array.from({length: rows}, (_, r) => {
      const u = r / (rows - 1), y = y0 + Math.pow(u, 1.7) * (y1 - y0), aw = 36 + u * 90, h = 6 + u * 22;
      const off = (t * (0.25 + u * 0.7) + r * 37) % (aw * 2);
      let d = '';
      for (let x = -aw * 4 + off; x < W + aw * 2; x += aw * 2) d += `M ${x.toFixed(1)} ${y.toFixed(1)} q ${aw / 2} ${-h} ${aw} 0 `;
      return <path key={r} d={d} stroke={col} strokeWidth={1.5 + u * 3} opacity={0.15 + u * 0.3} />;
    })}
  </g>
);

const Palm: React.FC<{x: number; y: number; s: number; t: number; col: string; lean?: number}> = ({x, y, s, t, col, lean = 1}) => {
  const P = (u: number) => [2 * (1 - u) * u * 30 * lean + u * u * -10 * lean, -(2 * (1 - u) * u * 150 + u * u * 330)];
  const top = P(1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 Q 30 -150 -10 -330" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" transform={lean < 0 ? 'scale(-1 1)' : undefined} />
      <g transform={lean < 0 ? 'scale(-1 1)' : undefined}>
        <path d="M 0 0 Q 30 -150 -10 -330" fill="none" stroke="#6a4424" strokeWidth={24} strokeLinecap="round" />
        {Array.from({length: 14}, (_, i) => { const [px, py] = P(0.08 + i * 0.065); return <line key={i} x1={px - 12} x2={px + 12} y1={py} y2={py} stroke="#3a2412" strokeWidth={3} />; })}
      </g>
      <g transform={`translate(${top[0] * (lean < 0 ? -1 : 1)} ${top[1]})`}>
        {Array.from({length: 8}, (_, i) => {
          const a = (-175 + i * 24) * Math.PI / 180, sw = Math.sin(t / 30 + i) * 0.06, aa = a + sw;
          const ex = Math.cos(aa) * 190, ey = Math.sin(aa) * 190 + 70 * Math.abs(Math.cos(aa)), cx = Math.cos(aa) * 100, cy = Math.sin(aa) * 100 - 30;
          return <path key={i} d={`M 0 0 Q ${cx} ${cy - 18} ${ex} ${ey} Q ${cx} ${cy + 16} 0 0 Z`} fill={col} stroke={INK} strokeWidth={3} />;
        })}
        <circle r={14} fill="#5a3a1c" stroke={INK} strokeWidth={3} />
      </g>
    </g>
  );
};

const Hut: React.FC<{x: number; y: number; s: number; thatch: string; wall: string}> = ({x, y, s, thatch, wall}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-72} y={-62} width={144} height={62} fill={wall} stroke={INK} strokeWidth={4} />
    <path d="M -34 0 L -34 -34 Q 0 -66 34 -34 L 34 0 Z" fill="#1a0e08" stroke={INK} strokeWidth={3} />
    <path d="M -112 -52 L 0 -196 L 112 -52 Q 0 -28 -112 -52 Z" fill={thatch} stroke={INK} strokeWidth={4} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={0} y1={-196} x2={-100 + i * 25} y2={-44 - Math.abs(i - 4) * 1.5} stroke={INK} strokeWidth={1.8} opacity={0.5} />)}
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={-60 + i * 20} cy={-10} r={2.6} fill="#e8c88a" />)}
    <circle cy={-203} r={9} fill={GOLD} stroke={INK} strokeWidth={3} />
  </g>
);

const Rock: React.FC<{x: number; y: number; s: number; col: string}> = ({x, y, s, col}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 Q -120 -50 -70 -76 Q -30 -110 20 -84 Q 78 -80 104 -30 Q 120 -6 104 0 Z" fill={col} stroke={INK} strokeWidth={4} />
    <path d="M -60 -50 Q -30 -76 4 -60 M 20 -46 Q 48 -60 70 -36" fill="none" stroke="#fff3d0" strokeWidth={2.5} opacity={0.3} />
  </g>
);

// ====================================================================================================
// 1. LANKA SABHA: black carved pillars, lamp stands, hanging lamps, smoke, Ravana's throne
// ====================================================================================================
const Pillar: React.FC<{x: number; w: number; top: number; bot: number; col: string; gold: string; goldD: string}> = ({x, w, top, bot, col, gold, goldD}) => {
  const len = bot - top, lat1 = top + len * 0.2, lat2 = top + len * 0.5;
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-w / 2} y={top} width={w} height={len} fill={col} stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + w * 0.12} y={top} width={w * 0.07} height={len} fill="#fff" opacity={0.09} />
      <rect x={w / 2 - w * 0.2} y={top} width={w * 0.05} height={len} fill="#000" opacity={0.25} />
      {[lat1 - 30, lat2 + 24, bot - 150].map((y, i) => (
        <g key={i}><rect x={-w / 2 - 4} y={y} width={w + 8} height={16} fill={goldD} stroke={INK} strokeWidth={3} />
          {Array.from({length: Math.floor(w / 22)}, (_, k) => <circle key={k} cx={-w / 2 + 14 + k * 22} cy={y + 8} r={3} fill={gold} />)}</g>
      ))}
      {Array.from({length: Math.round((lat2 - lat1) / (w * 0.32))}, (_, k) => {
        const y = lat1 + k * w * 0.32;
        return <path key={k} d={`M ${-w / 2 + 6} ${y} L 0 ${y + w * 0.16} L ${w / 2 - 6} ${y} M ${-w / 2 + 6} ${y + w * 0.16} L 0 ${y + w * 0.32} L ${w / 2 - 6} ${y + w * 0.16}`} fill="none" stroke={gold} strokeWidth={2.4} opacity={0.85} />;
      })}
      {Array.from({length: Math.floor((bot - 170 - lat2 - 50) / 30)}, (_, k) => <circle key={k} cx={0} cy={lat2 + 56 + k * 30} r={4.5} fill={gold} opacity={0.8} />)}
      <path d={`M ${-w / 2 - 16} ${bot - 66} L ${w / 2 + 16} ${bot - 66} L ${w / 2 + 34} ${bot} L ${-w / 2 - 34} ${bot} Z`} fill={goldD} stroke={INK} strokeWidth={4} />
      {Array.from({length: 7}, (_, k) => <path key={k} d={`M ${-w / 2 - 8 + k * (w + 16) / 7} ${bot - 62} q ${(w + 16) / 14} 26 ${(w + 16) / 7} 0`} fill="none" stroke={gold} strokeWidth={3} />)}
      <path d={`M ${-w / 2 - 6} ${top + 70} L ${-w / 2 - 40} ${top + 24} L ${w / 2 + 40} ${top + 24} L ${w / 2 + 6} ${top + 70} Z`} fill={goldD} stroke={INK} strokeWidth={4} />
      <path d={`M ${-w / 2 - 40} ${top + 24} q -32 -2 -34 -36 M ${w / 2 + 40} ${top + 24} q 32 -2 34 -36`} fill="none" stroke={gold} strokeWidth={6} strokeLinecap="round" />
      {Array.from({length: 6}, (_, k) => <circle key={k} cx={-w / 2 + 6 + k * (w - 12) / 5} cy={top + 48} r={3.4} fill={gold} />)}
    </g>
  );
};

const HangLamp: React.FC<{c: Ctx; x: number; len: number; ph: number; brass: string}> = ({c, x, len, ph, brass}) => {
  const sway = Math.sin(c.t / 38 + ph) * 2.4;
  return (
    <g transform={`translate(${x} -10) rotate(${sway})`}>
      <line x1={0} y1={0} x2={0} y2={len - 34} stroke={INK} strokeWidth={7} />
      <line x1={0} y1={0} x2={0} y2={len - 34} stroke={GOLD} strokeWidth={4} strokeDasharray="9 5" />
      <g transform={`translate(0 ${len})`}>
        <path d="M -12 -34 L 12 -34 L 24 0 L -24 0 Z" fill={brass} stroke={INK} strokeWidth={3} />
        <path d="M -54 0 Q -50 58 0 70 Q 50 58 54 0 Z" fill={brass} stroke={INK} strokeWidth={4} />
        <ellipse rx={54} ry={11} fill="#2a1408" stroke={INK} strokeWidth={3} />
        {Array.from({length: 7}, (_, k) => <circle key={k} cx={-36 + k * 12} cy={26 + Math.abs(k - 3) * -2} r={2.8} fill={GOLD} />)}
        <Fire x={0} y={4} s={0.62} t={c.t} ph={ph} />
        <line x1={0} y1={70} x2={0} y2={92} stroke={GOLD} strokeWidth={3} />
        <path d="M -7 92 L 7 92 L 3 116 L -3 116 Z" fill={GOLD} stroke={INK} strokeWidth={2} />
      </g>
    </g>
  );
};

const LampStand: React.FC<{c: Ctx; x: number; y: number; brass: string; ph: number}> = ({c, x, y, brass, ph}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -56 0 L 56 0 L 40 -22 L 22 -38 L -22 -38 L -40 -22 Z" fill={brass} stroke={INK} strokeWidth={4} />
    <rect x={-8} y={-390} width={16} height={354} fill={brass} stroke={INK} strokeWidth={3} />
    {[-110, -210, -300].map((yy) => <ellipse key={yy} cy={yy} rx={20} ry={11} fill={brass} stroke={INK} strokeWidth={3} />)}
    <path d="M -92 -388 Q 0 -340 92 -388 L 76 -404 Q 0 -376 -76 -404 Z" fill={brass} stroke={INK} strokeWidth={4} />
    {Array.from({length: 9}, (_, k) => <circle key={k} cx={-64 + k * 16} cy={-376 - Math.sin(k / 8 * Math.PI) * -5} r={2.6} fill={GOLD} />)}
    {[-64, -32, 32, 64].map((fx, i) => <Fire key={fx} x={fx} y={-402} s={0.46} t={c.t} ph={ph + i} />)}
    <Fire x={0} y={-404} s={0.62} t={c.t} ph={ph + 5} />
  </g>
);

export const LankaSabha: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'sabha');
  const {T, id, t, pan, dark} = c;
  const wall = mix('#1d1411', T.sky[1], 0.22), wallD = mix('#0d0806', T.sky[2], 0.3);
  const gold = mix(GOLD, T.glow, 0.15), goldD = mix(GOLD_D, '#000000', 0.15), brass = mix('#c9953a', T.glow, 0.1);
  const stone = mix('#16100e', T.hill[0], 0.18), maroon = mix('#4a0f16', T.sky[2], 0.2), maroonL = mix('#8a1c24', T.sky[2], 0.15);
  const floorT = mix(T.ground[0], '#000000', 0.45), floorB = mix(T.ground[1], '#000000', 0.5);
  const lamps = [{x: 470, len: 210}, {x: 770, len: 270}, {x: 1150, len: 280}, {x: 1450, len: 220}];
  const stands = [500, 1420];
  const archD = 'M 600 800 L 600 380 A 360 300 0 0 1 1320 380 L 1320 800 Z';
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <clipPath id={`${id}-arch`}><path d={archD} /></clipPath>
        <linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={floorT} /><stop offset="100%" stopColor={floorB} /></linearGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.1} pan={pan}>
            <rect x={-150} y={-20} width={W + 300} height={SABHA_FLOOR_Y + 20} fill={wall} />
            {/* frieze */}
            <rect x={-150} y={0} width={W + 300} height={110} fill={wallD} />
            <line x1={-150} x2={W + 150} y1={110} y2={110} stroke={goldD} strokeWidth={5} />
            {Array.from({length: 27}, (_, i) => (
              <g key={i} transform={`translate(${-100 + i * 80} 0)`}>
                <path d="M 0 22 L 24 52 L 0 82 L -24 52 Z" fill="none" stroke={gold} strokeWidth={3} />
                <circle cy={52} r={5} fill={gold} />
                <path d="M 40 52 q 10 -16 0 -30 M 40 52 q 10 16 0 30" fill="none" stroke={goldD} strokeWidth={2.5} />
              </g>
            ))}
            {/* carved niches with small lamps */}
            {[130, 330, 1590, 1790].map((x, i) => (
              <g key={x}>
                <path d={`M ${x - 62} 770 L ${x - 62} 380 Q ${x} 250 ${x + 62} 380 L ${x + 62} 770 Z`} fill={wallD} stroke={goldD} strokeWidth={4} />
                <path d={`M ${x - 46} 760 L ${x - 46} 392 Q ${x} 288 ${x + 46} 392 L ${x + 46} 760 Z`} fill="none" stroke={gold} strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" />
                <circle cx={x} cy={430} r={18} fill="none" stroke={gold} strokeWidth={2.5} /><circle cx={x} cy={430} r={7} fill={gold} />
                <path d={`M ${x - 40} 770 Q ${x} 740 ${x + 40} 770 Z`} fill={brass} stroke={INK} strokeWidth={3} />
                <Fire x={x} y={754} s={0.5} t={t} ph={i * 2} />
              </g>
            ))}
            {/* jali strip between the niches */}
            {[230, 1690].map((x) => <g key={x}>{Array.from({length: 8}, (_, k) => <path key={k} d={`M ${x - 30} ${300 + k * 52} L ${x} ${326 + k * 52} L ${x + 30} ${300 + k * 52} L ${x} ${274 + k * 52} Z`} fill="none" stroke={goldD} strokeWidth={2.4} opacity={0.8} />)}</g>)}
            {/* great arch showing Lanka at night */}
            <path d={archD} fill="#000" stroke={INK} strokeWidth={26} />
            <g clipPath={`url(#${id}-arch)`}>
              <rect x={560} y={0} width={800} height={820} fill={`url(#${id}-sky)`} />
              <g transform="translate(560 0)"><Stars c={c} y1={420} /></g>
              <Disc c={c} x={1180} y={300} r={46} />
              <g opacity={0.8}><Lanka t={t} x={960} y={790} s={0.62} /></g>
            </g>
            <path d={archD} fill="none" stroke={goldD} strokeWidth={16} />
            <path d={archD} fill="none" stroke={gold} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
            <path d="M 600 380 A 360 300 0 0 1 1320 380" fill="none" stroke={INK} strokeWidth={3} transform="translate(0 -24)" opacity={0.6} />
          </L>
          {/* floor + carpet */}
          <L d={0.5} pan={pan}>
            <rect x={-200} y={SABHA_FLOOR_Y} width={W + 400} height={H - SABHA_FLOOR_Y + 40} fill={`url(#${id}-fl)`} />
            <line x1={-200} x2={W + 200} y1={SABHA_FLOOR_Y} y2={SABHA_FLOOR_Y} stroke={goldD} strokeWidth={4} />
            {Array.from({length: 7}, (_, k) => <line key={k} x1={-200} x2={W + 200} y1={SABHA_FLOOR_Y + Math.pow(k / 6, 1.6) * 280 + 20} y2={SABHA_FLOOR_Y + Math.pow(k / 6, 1.6) * 280 + 20} stroke={goldD} strokeWidth={1.5} opacity={0.35} />)}
            <path d={`M 700 ${SABHA_FLOOR_Y} L 1220 ${SABHA_FLOOR_Y} L 1620 ${H + 20} L 300 ${H + 20} Z`} fill="#6a1219" stroke={INK} strokeWidth={4} />
            <path d={`M 726 ${SABHA_FLOOR_Y + 6} L 1194 ${SABHA_FLOOR_Y + 6} L 1560 ${H + 20} L 360 ${H + 20} Z`} fill="none" stroke={gold} strokeWidth={5} />
            <path d={`M 748 ${SABHA_FLOOR_Y + 12} L 1172 ${SABHA_FLOOR_Y + 12} L 1508 ${H + 20} L 412 ${H + 20} Z`} fill="none" stroke={gold} strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" />
            {Array.from({length: 6}, (_, k) => {
              const yy = SABHA_FLOOR_Y + 36 + Math.pow(k / 5, 1.5) * 220, s = 0.55 + k * 0.17;
              return <g key={k} transform={`translate(960 ${yy}) scale(${s})`}><path d="M 0 -26 L 54 0 L 0 26 L -54 0 Z" fill="none" stroke={gold} strokeWidth={3} /><circle r={9} fill={gold} /><circle cx={-92} r={5} fill={gold} /><circle cx={92} r={5} fill={gold} /></g>;
            })}
            <g style={{mixBlendMode: 'screen'}}>
              {[...lamps.map((l) => l.x), ...stands].map((x, i) => <ellipse key={i} cx={x} cy={SABHA_FLOOR_Y + 130 + (i % 2) * 40} rx={90} ry={230} fill={`url(#${id}-fg)`} opacity={0.35 * (0.4 + dark)} />)}
            </g>
          </L>
          {/* dais and Ravana's throne */}
          <L d={0.35} pan={pan}>
            <g transform="translate(960 450)">
              {Array.from({length: 10}, (_, i) => (
                <g key={i} transform={`rotate(${-72 + i * 16})`}>
                  <path d="M -24 -190 Q -38 -260 0 -340 Q 38 -260 24 -190 Z" fill={goldD} stroke={INK} strokeWidth={3} />
                  <path d="M 0 -200 L 0 -318" stroke={gold} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" />
                </g>
              ))}
              <circle r={196} fill={maroon} stroke={INK} strokeWidth={4} opacity={0.0} />
            </g>
            <path d="M 780 650 L 780 410 Q 960 220 1140 410 L 1140 650 Z" fill={maroon} stroke={INK} strokeWidth={5} />
            <path d="M 806 640 L 806 424 Q 960 268 1114 424 L 1114 640 Z" fill="none" stroke={gold} strokeWidth={5} />
            <path d="M 830 640 L 830 436 Q 960 308 1090 436 L 1090 640" fill="none" stroke={gold} strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" />
            <circle cx={960} cy={400} r={34} fill={goldD} stroke={INK} strokeWidth={4} /><circle cx={960} cy={400} r={18} fill={gold} />
            {[766, 1154].map((x) => (
              <g key={x}>
                <rect x={x - 20} y={540} width={40} height={140} rx={10} fill={goldD} stroke={INK} strokeWidth={4} />
                <circle cx={x} cy={530} r={30} fill={gold} stroke={INK} strokeWidth={4} /><circle cx={x} cy={530} r={13} fill={maroonL} />
              </g>
            ))}
            <rect x={796} y={626} width={328} height={56} rx={8} fill={maroonL} stroke={INK} strokeWidth={4} />
            <line x1={812} x2={1108} y1={654} y2={654} stroke={gold} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
            <rect x={786} y={680} width={348} height={36} fill={goldD} stroke={INK} strokeWidth={4} />
            {Array.from({length: 14}, (_, k) => <circle key={k} cx={804 + k * 24.5} cy={698} r={4} fill={gold} />)}
            {[{x1: 580, x2: 1340, y: 772}, {x1: 640, x2: 1280, y: 744}, {x1: 700, x2: 1220, y: 716}].map((s, i) => (
              <g key={i}>
                <rect x={s.x1} y={s.y} width={s.x2 - s.x1} height={28} fill="#5a1018" stroke={INK} strokeWidth={4} />
                <line x1={s.x1} x2={s.x2} y1={s.y + 1} y2={s.y + 1} stroke={gold} strokeWidth={5} />
                {Array.from({length: Math.floor((s.x2 - s.x1) / 30)}, (_, k) => <circle key={k} cx={s.x1 + 15 + k * 30} cy={s.y + 16} r={3.4} fill={gold} />)}
              </g>
            ))}
          </L>
          {/* lamp stands and mid pillars */}
          <L d={0.6} pan={pan}>
            {stands.map((x, i) => <LampStand key={x} c={c} x={x} y={SABHA_FLOOR_Y + 14} brass={brass} ph={i * 3} />)}
          </L>
          <L d={0.75} pan={pan}>
            <Pillar x={300} w={120} top={30} bot={SABHA_FLOOR_Y + 10} col={stone} gold={gold} goldD={goldD} />
            <Pillar x={1620} w={120} top={30} bot={SABHA_FLOOR_Y + 10} col={stone} gold={gold} goldD={goldD} />
          </L>
          {/* marigold swags */}
          <L d={0.65} pan={pan}>
            {[[300, 960], [960, 1620]].map(([a, b], i) => (
              <g key={i}>
                <path d={`M ${a} 120 Q ${(a + b) / 2} 290 ${b} 120`} fill="none" stroke="#e8861a" strokeWidth={16} strokeDasharray="1 13" strokeLinecap="round" />
                <path d={`M ${a} 120 Q ${(a + b) / 2} 296 ${b} 120`} fill="none" stroke="#ffd04a" strokeWidth={10} strokeDasharray="1 15" strokeLinecap="round" />
                {[0.25, 0.5, 0.75].map((u) => { const x = a + (b - a) * u, y = 120 + 2 * 170 * u * (1 - u) * 1.1; return <g key={u} transform={`translate(${x} ${y})`}><line y2={26} stroke={GOLD} strokeWidth={3} /><circle cy={34} r={9} fill={gold} stroke={INK} strokeWidth={2.5} /></g>; })}
              </g>
            ))}
          </L>
          {/* hanging lamps */}
          <L d={0.9} pan={pan}>
            {lamps.map((l, i) => <HangLamp key={i} c={c} x={l.x} len={l.len} ph={i * 1.7} brass={brass} />)}
          </L>
          {/* firelight glows */}
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.9} pan={pan}>{lamps.map((l, i) => <Pool key={i} c={c} x={l.x} y={l.len + 10} r={170} ph={i * 1.7} />)}</L>
            <L d={0.6} pan={pan}>{stands.map((x, i) => <Pool key={i} c={c} x={x} y={SABHA_FLOOR_Y - 380} r={190} ph={i * 3} />)}</L>
            <L d={0.35} pan={pan}><ellipse cx={960} cy={470} rx={430} ry={380} fill={`url(#${id}-glow)`} opacity={0.22 + 0.1 * dark} /></L>
          </g>
          <Rays c={c} xs={[0.3, 0.5, 0.7]} spread={260} />
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.6} pan={pan}>
            {stands.map((x, i) => <Smoke key={i} c={c} x={x} y={SABHA_FLOOR_Y - 420} seed={`ss${i}`} h={330} drift={20 + i * 10} />)}
          </L>
          <L d={0.9} pan={pan}>
            {lamps.map((l, i) => <Smoke key={i} c={c} x={l.x} y={l.len - 10} seed={`sl${i}`} n={4} h={200} drift={14} col="#bdb09c" />)}
          </L>
          {/* haze drifting through the hall */}
          <g filter={`url(#${id}-blur)`}>
            {Array.from({length: 5}, (_, i) => <ellipse key={i} cx={((random(`hz${i}`) * W + t * (0.35 + i * 0.1)) % (W + 600)) - 300} cy={260 + i * 110} rx={380} ry={36} fill="#d8c8b0" opacity={0.06 + 0.02 * dark} />)}
          </g>
          <L d={1.2} pan={pan}>
            <Pillar x={20} w={200} top={-40} bot={H + 60} col={mix(stone, '#000000', 0.35)} gold={gold} goldD={goldD} />
            <Pillar x={1900} w={200} top={-40} bot={H + 60} col={mix(stone, '#000000', 0.35)} gold={gold} goldD={goldD} />
          </L>
          <Veil c={c} dust={60} />
        </g>
      )}
    </g>
  );
};

// ====================================================================================================
// 2. SHORE CAMP: sea shore and vanara camp at night; fire glow, stars, paper clouds, waves
// ====================================================================================================
const SHORE = 'M -100 1080 L -100 935 C 500 880 1000 960 1500 915 S 1900 900 2020 910 L 2020 1080 Z';
const SHORE_LINE = 'M -100 935 C 500 880 1000 960 1500 915 S 1900 900 2020 910';

export const ShoreCamp: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'camp');
  const {T, id, t, pan, dark, flame} = c;
  const hy = 540;
  const seaT = mix(T.sky[1], T.hill[0], 0.5), seaB = mix(T.ground[1], '#000000', 0.15), waveC = mix(T.glow, T.sky[0], 0.3);
  const sand = mix('#b08a58', T.ground[0], 0.6), sandD = mix(sand, '#000000', 0.3);
  const cloudC = mix(T.sky[1], T.glow, 0.22), cloudE = mix(T.sky[2], '#000000', 0.3);
  const thatch = mix('#b08a3a', T.hill[0], 0.45), mud = mix('#7a5a38', T.hill[0], 0.5), green = mix('#2f5a2a', T.hill[0], 0.35);
  const clouds = [{x: 260, y: 150, s: 1.1}, {x: 760, y: 260, s: 0.8}, {x: 1380, y: 120, s: 1.3}, {x: 1700, y: 300, s: 0.9}, {x: 1000, y: 70, s: 0.7}];
  const moonX = 1380, moonY = 200;
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={seaT} /><stop offset="100%" stopColor={seaB} /></linearGradient>
        <linearGradient id={`${id}-sand`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sand} /><stop offset="100%" stopColor={sandD} /></linearGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.05} pan={pan}>
            <rect x={-150} y={-20} width={W + 300} height={hy + 40} fill={`url(#${id}-sky)`} />
            <Stars c={c} y1={hy - 60} />
          </L>
          <L d={0.1} pan={pan}><Disc c={c} x={moonX} y={moonY} r={58} /></L>
          <L d={0.2} pan={pan}>
            {clouds.slice(0, 3).map((k, i) => <PaperCloud key={i} x={k.x + t * 0.12} y={k.y} s={k.s} col={cloudC} edge={cloudE} seed={`pc${i}`} />)}
          </L>
          <L d={0.3} pan={pan}>
            <g opacity={0.6}><Lanka t={t} x={520} y={hy + 8} s={0.38} /></g>
            {clouds.slice(3).map((k, i) => <PaperCloud key={i} x={k.x - t * 0.18} y={k.y} s={k.s} col={cloudC} edge={cloudE} seed={`pd${i}`} />)}
          </L>
          {/* sea */}
          <L d={0.35} pan={pan}>
            <rect x={-150} y={hy} width={W + 300} height={H - hy} fill={`url(#${id}-sea)`} />
            <line x1={-150} x2={W + 150} y1={hy} y2={hy} stroke={T.glow} strokeWidth={2.5} opacity={0.5} />
            <Waves y0={hy + 14} y1={930} rows={14} t={t} col={waveC} />
            {T.disc !== 'none' && Array.from({length: 18}, (_, i) => {
              const u = i / 17, y = hy + 16 + Math.pow(u, 1.6) * 330, w = 24 + u * 90 + random(`mr${i}`) * 30;
              return <rect key={i} x={moonX - w / 2 + Math.sin(t / 14 + i) * 8} y={y} width={w} height={3 + u * 4} rx={2} fill={T.disc === 'blood' ? '#ff7a3a' : '#f4f0e0'} opacity={(0.65 - u * 0.25) * (0.6 + 0.4 * Math.sin(t / 9 + i * 2))} />;
            })}
          </L>
          {/* sand and foam */}
          <L d={0.6} pan={pan}>
            <path d={SHORE} fill={`url(#${id}-sand)`} stroke={INK} strokeWidth={3} />
            <path d={SHORE_LINE} fill="none" stroke={mix(sandD, '#000000', 0.2)} strokeWidth={26} opacity={0.35} transform="translate(0 22)" />
            <path d={SHORE_LINE} fill="none" stroke="#fff4dc" strokeWidth={5} strokeDasharray="16 10" strokeDashoffset={-t * 0.4} opacity={0.65} transform={`translate(0 ${-6 + Math.sin(t / 25) * 5})`} />
            <path d={SHORE_LINE} fill="none" stroke="#fff4dc" strokeWidth={3} strokeDasharray="4 16" strokeDashoffset={t * 0.3} opacity={0.4} transform={`translate(0 ${-24 + Math.sin(t / 25 + 1) * 6})`} />
            {Array.from({length: 60}, (_, i) => <circle key={i} cx={random(`sp${i}`) * W} cy={960 + random(`sq${i}`) * 110} r={1.6 + random(`sr${i}`) * 2} fill={mix(sandD, '#000000', 0.25)} opacity={0.55} />)}
          </L>
          {/* camp */}
          <L d={0.8} pan={pan}>
            <Hut x={1330} y={928} s={0.78} thatch={thatch} wall={mud} />
            <Hut x={1640} y={946} s={1.0} thatch={thatch} wall={mud} />
            <Hut x={1860} y={930} s={0.7} thatch={thatch} wall={mud} />
            <Flag x={1480} y={940} t={t} s={0.9} ph={0.6} />
            <Flag x={1790} y={950} t={t} s={1.1} ph={2} />
            <Spear x={1040} y={1000} a={-10} s={1.1} /><Spear x={1062} y={1002} a={4} s={1.1} /><Spear x={1084} y={1000} a={16} s={1.1} />
            {/* fire pit with logs */}
            {[CAMP_FIRE, {x: 330, y: 1012}].map((f, i) => (
              <g key={i} transform={`translate(${f.x} ${f.y}) scale(${i ? 0.7 : 1})`}>
                <ellipse rx={92} ry={20} fill="#2a1408" stroke={INK} strokeWidth={3} />
                {Array.from({length: 9}, (_, k) => <ellipse key={k} cx={-84 + k * 21} cy={Math.sin(k / 8 * Math.PI) * 4 + 4} rx={12} ry={8} fill="#8a7a66" stroke={INK} strokeWidth={2.5} />)}
                <line x1={-52} y1={4} x2={50} y2={-8} stroke="#5a3418" strokeWidth={13} strokeLinecap="round" />
                <line x1={52} y1={6} x2={-46} y2={-8} stroke="#6a4020" strokeWidth={12} strokeLinecap="round" />
                <Fire x={0} y={-2} s={i ? 1.7 : 2.4} t={t} ph={i * 4} />
                <Fire x={-34} y={0} s={i ? 1.1 : 1.6} t={t} ph={i * 4 + 2} />
                <Fire x={32} y={0} s={i ? 1.2 : 1.8} t={t} ph={i * 4 + 5} />
              </g>
            ))}
          </L>
          {/* firelight on sand, huts and sea */}
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.8} pan={pan}>
              <Pool c={c} x={CAMP_FIRE.x} y={CAMP_FIRE.y - 40} r={560} ry={300} ph={0} k={1.1} />
              <Pool c={c} x={330} y={970} r={330} ry={190} ph={4} k={0.9} />
              <Pool c={c} x={CAMP_FIRE.x} y={CAMP_FIRE.y - 80} r={150} ph={1} k={0.8} />
            </L>
          </g>
          <Rays c={c} xs={[0.4, 0.62]} spread={160} />
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.8} pan={pan}>
            <Sparks c={c} x={CAMP_FIRE.x} y={CAMP_FIRE.y - 110} seed="cs1" h={380} />
            <Sparks c={c} x={330} y={960} seed="cs2" n={9} h={240} w={50} />
            <Smoke c={c} x={CAMP_FIRE.x + 10} y={CAMP_FIRE.y - 160} seed="cm1" h={380} drift={90} col="#cbbba4" n={8} />
          </L>
          <L d={1.15} pan={pan}>
            <Palm x={1850} y={1090} s={1.25} t={t} col={green} lean={-1} />
            <Palm x={90} y={1100} s={1.05} t={t + 30} col={green} lean={1} />
            <Rock x={560} y={1090} s={0.85} col={mix('#6a5a4a', T.ground[0], 0.5)} />
            <Rock x={1700} y={1100} s={0.7} col={mix('#5a4a3a', T.ground[0], 0.5)} />
          </L>
          <Veil c={c} dust={50} />
        </g>
      )}
    </g>
  );
};

// ====================================================================================================
// 3. SEA DUSK: copper clouds over the sea, a far shore below. Open air in the middle for hovering figures.
// ====================================================================================================
const CopperCloud: React.FC<{x: number; y: number; s: number; seed: string; grad: string; gold: string; dark: string}> = ({x, y, s, seed, grad, gold, dark}) => {
  const n = 5, w = 170, h = 64;
  let d = `M ${-w} 0`;
  for (let i = 0; i < n; i++) {
    const xm = -w + (i + 0.5) * (2 * w / n), xe = -w + (i + 1) * (2 * w / n);
    const ht = h * (0.55 + random(`${seed}${i}`) * 0.7) * (1 - Math.abs(i - (n - 1) / 2) / n * 0.8);
    d += ` C ${xm - (xe - xm) * 0.9} ${-ht * 1.45} ${xm + (xe - xm) * 0.9} ${-ht * 1.45} ${xe} ${i === n - 1 ? 0 : -ht * 0.3}`;
  }
  d += ` Q ${w * 0.5} ${h * 0.4} 0 ${h * 0.2} Q ${-w * 0.5} ${h * 0.4} ${-w} 0 Z`;
  const sw = 3 / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill={dark} transform="translate(6 10)" opacity={0.5} />
      <path d={d} fill={`url(#${grad})`} stroke={INK} strokeWidth={sw} />
      <path d={d} fill="none" stroke="#ffe2b0" strokeWidth={2 / s} opacity={0.55} transform="translate(0 -6)" />
      <path d={`M ${-w * 0.7} ${h * 0.08} L ${w * 0.7} ${h * 0.08}`} stroke={gold} strokeWidth={2.5 / s} strokeDasharray="2 10" strokeLinecap="round" opacity={0.85} />
      <path d="M -60 -22 q 14 -26 32 -8 q 8 14 -8 16 M 30 -30 q 14 -24 30 -6 q 6 12 -8 14" fill="none" stroke={gold} strokeWidth={2.6 / s} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

export const SeaDusk: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'dusk');
  const {T, id, t, pan, dark} = c;
  const hy = 770;
  const tintK: Record<ThemeId, number> = {divine: 0.1, love: 0.35, talk: 0.1, war: 0.45, grief: 0.65, night: 0.65, forest: 0.3};
  const k = tintK[c.theme];
  const cuL = mix('#f0b068', T.sky[0], k), cuM = mix('#c0662c', T.sky[1], k), cuD = mix('#7a3a1c', T.sky[2], k);
  const gold = mix(GOLD, T.glow, 0.2);
  const seaT = mix(T.sky[1], T.hill[0], 0.45), seaB = mix(T.ground[1], '#000000', 0.1), waveC = mix(T.glow, T.sky[0], 0.35);
  const sunX = 1300;
  const far = [{x: 150, y: 690, s: 0.55}, {x: 520, y: 720, s: 0.7}, {x: 880, y: 680, s: 0.5}, {x: 1240, y: 716, s: 0.75}, {x: 1600, y: 690, s: 0.6}, {x: 1900, y: 724, s: 0.7}];
  const mid = [{x: 330, y: 400, s: 1.1}, {x: 1020, y: 330, s: 0.95}, {x: 1560, y: 470, s: 1.3}, {x: 760, y: 560, s: 1.0}];
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-cu`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0%" stopColor={cuL} /><stop offset="55%" stopColor={cuM} /><stop offset="100%" stopColor={cuD} /></linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={seaT} /><stop offset="100%" stopColor={seaB} /></linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.glow} stopOpacity={0} /><stop offset="55%" stopColor={T.glow} stopOpacity={0.55} /><stop offset="100%" stopColor={T.glow} stopOpacity={0} /></linearGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.03} pan={pan}>
            <rect x={-150} y={-20} width={W + 300} height={hy + 40} fill={`url(#${id}-sky)`} />
            <Stars c={c} y1={hy - 200} />
          </L>
          <L d={0.08} pan={pan}><Disc c={c} x={sunX} y={hy - 34} r={78} /></L>
          {/* far shores on the horizon: Rama's coast (left), Lanka (right) */}
          <L d={0.15} pan={pan}>
            <path d={`M -150 ${hy + 4} L -150 ${hy - 36} Q 120 ${hy - 62} 300 ${hy - 44} Q 470 ${hy - 56} 650 ${hy - 20} L 720 ${hy + 4} Z`} fill={mix(T.hill[0], T.sky[1], 0.55)} stroke={mix(T.hill[1], T.sky[1], 0.4)} strokeWidth={2} />
            <Palm x={190} y={hy - 46} s={0.1} t={t} col={mix('#2f5a2a', T.sky[1], 0.5)} />
            <Palm x={250} y={hy - 52} s={0.13} t={t + 20} col={mix('#2f5a2a', T.sky[1], 0.5)} lean={-1} />
            <Palm x={560} y={hy - 34} s={0.09} t={t + 40} col={mix('#2f5a2a', T.sky[1], 0.5)} />
            {[330, 392, 462].map((x, i) => <circle key={x} cx={x} cy={hy - 38 + i * 4} r={3.4} fill={FLAME[c.theme]} opacity={0.6 + 0.4 * Math.sin(t / 5 + i * 2)} />)}
            <g opacity={0.5}><Lanka t={t} x={1740} y={hy + 6} s={0.3} /></g>
          </L>
          <L d={0.12} pan={pan}>
            {far.map((f, i) => <CopperCloud key={i} x={f.x + t * 0.06} y={f.y} s={f.s} seed={`cf${i}`} grad={`${id}-cu`} gold={gold} dark={cuD} />)}
          </L>
          {/* sea */}
          <L d={0.2} pan={pan}>
            <rect x={-150} y={hy} width={W + 300} height={H - hy + 30} fill={`url(#${id}-sea)`} />
            <Waves y0={hy + 8} y1={1050} rows={9} t={t} col={waveC} />
            {T.disc !== 'none' && Array.from({length: 16}, (_, i) => {
              const u = i / 15, y = hy + 10 + Math.pow(u, 1.5) * 260, w = 26 + u * 120 + random(`gr${i}`) * 30;
              return <rect key={i} x={sunX - w / 2 + Math.sin(t / 13 + i) * 10} y={y} width={w} height={3 + u * 4} rx={2} fill={T.disc === 'blood' ? '#ff7a3a' : '#fff0c0'} opacity={(0.8 - u * 0.35) * (0.55 + 0.45 * Math.sin(t / 8 + i * 2))} />;
            })}
          </L>
          <L d={0.3} pan={pan}>
            {Array.from({length: 7}, (_, i) => {
              const bx = ((random(`bx${i}`) * (W + 300) + t * (1.2 + random(`bs${i}`) * 1.2)) % (W + 300)) - 150, by = 150 + random(`by${i}`) * 420, fl = Math.sin(t / 4 + i * 2) * 6;
              return <path key={i} d={`M ${bx - 16} ${by} Q ${bx - 8} ${by - 10 - fl} ${bx} ${by} Q ${bx + 8} ${by - 10 - fl} ${bx + 16} ${by}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.7} />;
            })}
          </L>
          <L d={0.4} pan={pan}>
            {mid.map((m, i) => <CopperCloud key={i} x={m.x - t * 0.14 * (i % 2 ? -1 : 1)} y={m.y} s={m.s} seed={`cm${i}`} grad={`${id}-cu`} gold={gold} dark={cuD} />)}
          </L>
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.1} pan={pan}>
              <rect x={-150} y={hy - 130} width={W + 300} height={260} fill={`url(#${id}-haze)`} opacity={0.5} />
              <ellipse cx={sunX} cy={hy - 20} rx={560} ry={260} fill={`url(#${id}-glow)`} opacity={0.5} />
            </L>
          </g>
          {/* rays fan from the low sun */}
          <g style={{mixBlendMode: 'screen'}} opacity={c.T.rayO * 0.6}>
            {Array.from({length: 7}, (_, i) => {
              const a = (-72 + i * 20 + Math.sin(t / 80 + i) * 3) * Math.PI / 180;
              return <path key={i} d={`M ${sunX - 24} ${hy - 30} L ${sunX + 24} ${hy - 30} L ${sunX + Math.sin(a) * 1500 + 140} ${hy - 30 - Math.cos(a) * 1500} L ${sunX + Math.sin(a) * 1500 - 140} ${hy - 30 - Math.cos(a) * 1500} Z`} fill={`url(#${id}-ray)`} />;
            })}
          </g>
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.95} pan={pan}>
            <CopperCloud x={120 + t * 0.1} y={1020} s={2.7} seed="cn1" grad={`${id}-cu`} gold={gold} dark={cuD} />
            <CopperCloud x={1810 - t * 0.12} y={980} s={2.5} seed="cn2" grad={`${id}-cu`} gold={gold} dark={cuD} />
            <CopperCloud x={140 - t * 0.08} y={50} s={2.1} seed="cn3" grad={`${id}-cu`} gold={gold} dark={cuD} />
            <CopperCloud x={1780 + t * 0.09} y={30} s={2.3} seed="cn4" grad={`${id}-cu`} gold={gold} dark={cuD} />
          </L>
          <Veil c={c} dust={55} />
        </g>
      )}
    </g>
  );
};

// ====================================================================================================
// 4. RAMA'S COUNCIL: a ring of kusha-grass seats around a sacred fire, bow and quiver, torches, trees
// ====================================================================================================
const Tuft: React.FC<{x: number; y: number; s: number; col: string; seed: string; blades?: number}> = ({x, y, s, col, seed, blades = 7}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: blades}, (_, i) => {
      const dx = (i - (blades - 1) / 2) * 9 + (random(`${seed}d${i}`) - 0.5) * 8, h = 60 + random(`${seed}h${i}`) * 60, bend = (random(`${seed}b${i}`) - 0.5) * 50;
      return <path key={i} d={`M ${dx * 0.3} 0 Q ${dx + bend * 0.4} ${-h * 0.6} ${dx + bend} ${-h}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />;
    })}
    {Array.from({length: blades}, (_, i) => {
      const dx = (i - (blades - 1) / 2) * 9 + (random(`${seed}d${i}`) - 0.5) * 8, h = 60 + random(`${seed}h${i}`) * 60, bend = (random(`${seed}b${i}`) - 0.5) * 50;
      return <path key={i} d={`M ${dx * 0.3} 0 Q ${dx + bend * 0.4} ${-h * 0.6} ${dx + bend} ${-h}`} fill="none" stroke={i % 2 ? col : mix(col, '#fff3a0', 0.3)} strokeWidth={4} strokeLinecap="round" />;
    })}
  </g>
);

const Torch: React.FC<{c: Ctx; x: number; y: number; h: number; s: number; ph: number}> = ({c, x, y, h, s, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-h} width={12} height={h} fill="#5a3418" stroke={INK} strokeWidth={3} />
    {[0.25, 0.5, 0.75].map((u) => <rect key={u} x={-9} y={-h * u - 4} width={18} height={8} fill={GOLD_D} stroke={INK} strokeWidth={2} />)}
    <path d={`M -28 ${-h - 30} L 28 ${-h - 30} L 16 ${-h + 8} L -16 ${-h + 8} Z`} fill="#b5652a" stroke={INK} strokeWidth={3} />
    <Fire x={0} y={-h - 28} s={1.1} t={c.t} ph={ph} />
  </g>
);

export const RamaCouncil: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'council');
  const {T, id, t, pan, dark} = c;
  const hy = 600;
  const cx = COUNCIL_FIRE.x, cy = COUNCIL_FIRE.y;
  const grassG = mix('#8a9a3a', T.hill[0], 0.5), mat = mix('#d8b868', T.ground[0], 0.5), matD = mix('#8a6a30', T.ground[0], 0.5);
  const gr0 = mix('#6a5a32', T.ground[0], 0.6), clear = mix('#b89a62', T.ground[0], 0.55);
  const treeFar = mix('#2a4a2a', T.hill[0], 0.55), treeNear = mix('#1f3a22', T.hill[0], 0.4);
  const gold = mix(GOLD, T.glow, 0.15);
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={gr0} /><stop offset="100%" stopColor={mix(T.ground[1], '#000000', 0.2)} /></linearGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.05} pan={pan}>
            <rect x={-150} y={-20} width={W + 300} height={hy + 60} fill={`url(#${id}-sky)`} />
            <Stars c={c} y1={hy - 160} />
          </L>
          <L d={0.1} pan={pan}><Disc c={c} x={1480} y={220} r={56} /></L>
          <L d={0.18} pan={pan}>
            {[{x: 300, y: 150, s: 1.0}, {x: 1000, y: 90, s: 0.8}, {x: 1700, y: 330, s: 1.0}].map((k, i) => <PaperCloud key={i} x={k.x + t * 0.1} y={k.y} s={k.s} col={mix(T.sky[1], T.glow, 0.2)} edge={mix(T.sky[2], '#000000', 0.3)} seed={`rc${i}`} />)}
          </L>
          {/* tree lines */}
          {[{d: 0.22, y: hy + 6, col: treeFar, n: 24, sc: 0.9, sd: 'ta'}, {d: 0.38, y: hy + 40, col: treeNear, n: 20, sc: 1.2, sd: 'tb'}].map((r) => (
            <L key={r.sd} d={r.d} pan={pan}>
              {Array.from({length: r.n}, (_, i) => {
                const x = -100 + i * ((W + 200) / r.n) + random(`${r.sd}x${i}`) * 40, h = (50 + random(`${r.sd}h${i}`) * 50) * r.sc;
                return (
                  <g key={i} transform={`translate(${x} ${r.y})`}>
                    <rect x={-6} y={-h} width={12} height={h} fill="#3a2412" stroke={INK} strokeWidth={2.5} />
                    <circle cx={0} cy={-h - 32 * r.sc} r={46 * r.sc} fill={r.col} stroke={INK} strokeWidth={3} />
                    <circle cx={-34 * r.sc} cy={-h - 8 * r.sc} r={32 * r.sc} fill={r.col} stroke={INK} strokeWidth={3} />
                    <circle cx={34 * r.sc} cy={-h - 8 * r.sc} r={34 * r.sc} fill={r.col} stroke={INK} strokeWidth={3} />
                    <circle cx={-10 * r.sc} cy={-h - 44 * r.sc} r={14 * r.sc} fill={mix(r.col, '#fff3a0', 0.18)} />
                  </g>
                );
              })}
            </L>
          ))}
          <L d={0.45} pan={pan}>
            <Flag x={210} y={hy + 70} t={t} s={0.9} ph={1} />
            <Flag x={1730} y={hy + 70} t={t} s={0.9} ph={3} />
            <Torch c={c} x={520} y={hy + 130} h={170} s={0.9} ph={1} />
            <Torch c={c} x={1400} y={hy + 130} h={170} s={0.9} ph={4} />
          </L>
          {/* ground, clearing, rangoli ring */}
          <L d={0.6} pan={pan}>
            <rect x={-200} y={hy} width={W + 400} height={H - hy + 40} fill={`url(#${id}-gr)`} />
            <line x1={-200} x2={W + 200} y1={hy} y2={hy} stroke={GOLD_D} strokeWidth={3} opacity={0.6} />
            {Array.from({length: 90}, (_, i) => {
              const y = hy + 20 + Math.pow(random(`gy${i}`), 1.3) * (H - hy - 20), s = 0.3 + (y - hy) / (H - hy) * 0.7;
              return <Tuft key={i} x={random(`gx${i}`) * W} y={y} s={s * 0.45} col={grassG} seed={`gt${i}`} blades={3} />;
            })}
            <ellipse cx={cx} cy={cy + 8} rx={800} ry={250} fill={clear} opacity={0.6} stroke={INK} strokeWidth={3} />
            <ellipse cx={cx} cy={cy + 8} rx={760} ry={232} fill="none" stroke={gold} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
            <ellipse cx={cx} cy={cy + 8} rx={440} ry={128} fill="none" stroke={gold} strokeWidth={2.5} opacity={0.7} />
            <ellipse cx={cx} cy={cy + 8} rx={420} ry={118} fill="none" stroke={gold} strokeWidth={2} strokeDasharray="1 9" strokeLinecap="round" opacity={0.8} />
            {Array.from({length: 24}, (_, i) => { const a = i / 24 * Math.PI * 2; return <path key={i} d={`M ${cx + Math.cos(a) * 600} ${cy + 8 + Math.sin(a) * 172} L ${cx + Math.cos(a) * 640} ${cy + 8 + Math.sin(a) * 186}`} stroke={gold} strokeWidth={4} opacity={0.5} />; })}
            {/* kusha seats */}
            {[...COUNCIL_SEATS].sort((a, b) => a.y - b.y).map((sd, i) => (
              <g key={i} transform={`translate(${sd.x} ${sd.y + 4}) scale(${sd.s})`}>
                <ellipse rx={84} ry={22} fill={matD} stroke={INK} strokeWidth={3.5} />
                <ellipse rx={74} ry={18} fill={mat} />
                {Array.from({length: 9}, (_, k) => <line key={k} x1={-66 + k * 16.5} y1={-15} x2={-66 + k * 16.5} y2={15} stroke={matD} strokeWidth={2} opacity={0.7} />)}
                <ellipse rx={74} ry={18} fill="none" stroke="#c2372b" strokeWidth={3} strokeDasharray="10 7" />
              </g>
            ))}
            {/* diya ring */}
            {Array.from({length: 22}, (_, i) => {
              const a = i / 22 * Math.PI * 2 + 0.1, x = cx + Math.cos(a) * 690, y = cy + 8 + Math.sin(a) * 208, s = 0.55 + 0.45 * (Math.sin(a) + 1) / 2;
              return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M -16 0 Q 0 14 16 0 Z" fill="#b5652a" stroke={INK} strokeWidth={2.5} /><Fire x={0} y={-2} s={0.34} t={t} ph={i * 1.3} /></g>;
            })}
            {Array.from({length: 46}, (_, i) => { const a = i / 46 * Math.PI * 2 + 0.05, y = cy + 14 + Math.sin(a) * 224; return <Tuft key={i} x={cx + Math.cos(a) * 730} y={y} s={0.34 + 0.3 * (Math.sin(a) + 1) / 2} col={grassG} seed={`kr${i}`} blades={6} />; })}
            {/* sacred fire */}
            <ellipse cx={cx} cy={cy + 6} rx={136} ry={40} fill="#6a5a4a" stroke={INK} strokeWidth={4} />
            {Array.from({length: 14}, (_, k) => { const a = k / 14 * Math.PI * 2; return <ellipse key={k} cx={cx + Math.cos(a) * 122} cy={cy + 6 + Math.sin(a) * 34} rx={15} ry={9} fill="#8a7a66" stroke={INK} strokeWidth={2.5} />; })}
            <ellipse cx={cx} cy={cy + 4} rx={104} ry={28} fill="#2a1408" stroke={INK} strokeWidth={3} />
            <line x1={cx - 70} y1={cy + 6} x2={cx + 62} y2={cy - 6} stroke="#5a3418" strokeWidth={14} strokeLinecap="round" />
            <line x1={cx + 68} y1={cy + 8} x2={cx - 60} y2={cy - 6} stroke="#6a4020" strokeWidth={13} strokeLinecap="round" />
            <Fire x={cx} y={cy} s={2.9} t={t} ph={0} />
            <Fire x={cx - 52} y={cy + 4} s={2.0} t={t} ph={2} />
            <Fire x={cx + 54} y={cy + 4} s={2.3} t={t} ph={5} />
          </L>
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.6} pan={pan}>
              <Pool c={c} x={cx} y={cy + 8} r={620} ry={190} ph={0} k={1.1} />
              <Pool c={c} x={cx} y={cy - 100} r={230} ph={1} k={0.9} />
              <Pool c={c} x={520} y={hy - 60} r={150} ph={1} />
              <Pool c={c} x={1400} y={hy - 60} r={150} ph={4} />
            </L>
          </g>
          <Rays c={c} xs={[0.3, 0.55, 0.8]} spread={200} />
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.6} pan={pan}>
            <Sparks c={c} x={cx} y={cy - 150} seed="rs1" n={24} h={420} w={120} />
            <Smoke c={c} x={cx + 20} y={cy - 220} seed="rm1" h={420} drift={110} col="#cbbba4" n={9} />
          </L>
          <L d={1.1} pan={pan}>
            <Torch c={c} x={150} y={1010} h={380} s={1.0} ph={2} />
            <Torch c={c} x={1790} y={1010} h={380} s={1.0} ph={5} />
            {/* dhanush: bow planted in the ground, with quiver and arrows */}
            <g transform="translate(300 1060) rotate(-7)">
              <path d="M 0 -430 C 150 -330 150 -100 0 0" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
              <path d="M 0 -430 C 150 -330 150 -100 0 0" fill="none" stroke="#6a3418" strokeWidth={17} strokeLinecap="round" />
              <path d="M 0 -430 C 150 -330 150 -100 0 0" fill="none" stroke="#9a5a2a" strokeWidth={4} strokeLinecap="round" transform="translate(-4 0)" opacity={0.7} />
              <line x1={0} y1={-428} x2={0} y2={-2} stroke="#f3e6c4" strokeWidth={2.6} />
              <rect x={100} y={-248} width={26} height={82} rx={6} fill={gold} stroke={INK} strokeWidth={3.5} />
              {[-236, -218, -200, -182].map((y) => <line key={y} x1={100} x2={126} y1={y} y2={y} stroke={INK} strokeWidth={2} />)}
              {[-430, 0].map((y) => <circle key={y} cy={y} r={11} fill={gold} stroke={INK} strokeWidth={3} />)}
              <path d="M 98 -300 Q 134 -300 132 -262 M 98 -134 Q 134 -134 132 -172" fill="none" stroke="#c2372b" strokeWidth={5} opacity={0.9} />
            </g>
            <g transform="translate(400 1066) rotate(12)">
              <rect x={-28} y={-190} width={56} height={190} rx={16} fill="#7a2a1a" stroke={INK} strokeWidth={4} />
              {[-160, -30].map((y) => <rect key={y} x={-30} y={y} width={60} height={14} fill={GOLD_D} stroke={INK} strokeWidth={3} />)}
              {Array.from({length: 7}, (_, i) => <circle key={i} cx={-20 + i * 6.6} cy={-98} r={2.4} fill={gold} />)}
              {[-16, -2, 12].map((dx, i) => (
                <g key={i} transform={`rotate(${(i - 1) * 7} ${dx} -190)`}>
                  <line x1={dx} y1={-190} x2={dx} y2={-268 - i * 8} stroke="#8a6a3a" strokeWidth={4} />
                  <path d={`M ${dx - 7} ${-268 - i * 8} L ${dx} ${-246 - i * 8} L ${dx + 7} ${-268 - i * 8} L ${dx} ${-258 - i * 8} Z`} fill={i % 2 ? '#c2372b' : '#f4ecd8'} stroke={INK} strokeWidth={1.5} />
                </g>
              ))}
            </g>
            {Array.from({length: 22}, (_, i) => <Tuft key={i} x={i * 92 + random(`fk${i}`) * 40 - 20} y={1092} s={0.9 + random(`fs${i}`) * 0.7} col={grassG} seed={`fg${i}`} blades={8} />)}
          </L>
          <Veil c={c} dust={60} />
        </g>
      )}
    </g>
  );
};

export const PLACES = {sabha: LankaSabha, camp: ShoreCamp, dusk: SeaDusk, council: RamaCouncil};
export type PlaceId = keyof typeof PLACES;
