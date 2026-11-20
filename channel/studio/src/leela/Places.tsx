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
import {Lanka, Fire, Flag, Spear, Dust, Hills} from './Set';

const W = 1920, H = 1080;

export type PlaceProps = {theme: ThemeId; t: number; pan?: number; hold?: number; id?: string; layer?: 'all' | 'back' | 'front'; fire?: boolean};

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
export const PLACE_THEMES: Record<string, [ThemeId, ThemeId]> = {sabha: ['talk', 'war'], camp: ['night', 'grief'], dusk: ['divine', 'love'], council: ['talk', 'night'], yajna: ['night', 'talk'], dovetree: ['divine', 'night'], nikumbhila: ['war', 'night'], ranbhoomi: ['war', 'grief'], chita: ['grief', 'night']};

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

// ====================================================================================================
// NEW PLACES for the Vibhishana film (2026-11-18, second batch): Yajnashala, DoveTree, Nikumbhila, Ranbhoomi, Chita.
// Same rules as the four above: one component each, 1920x1080, parallax layers, characters are NOT part of the place.
// Anchors (exported below) say where the editor stands characters, creatures and props.
// ====================================================================================================

// brass temple bell on a chain (sways)
const Bell: React.FC<{c: Ctx; x: number; y?: number; len: number; ph: number; brass: string; s?: number}> = ({c, x, y = -10, len, ph, brass, s = 1}) => {
  const sway = Math.sin(c.t / 46 + ph) * 3.2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway})`}>
      <line x1={0} y1={0} x2={0} y2={len} stroke={INK} strokeWidth={6} />
      <line x1={0} y1={0} x2={0} y2={len} stroke={GOLD} strokeWidth={3} strokeDasharray="8 5" />
      <g transform={`translate(0 ${len}) scale(${s})`}>
        <circle cy={-2} r={9} fill={brass} stroke={INK} strokeWidth={3} />
        <path d="M -34 56 Q -38 6 0 -2 Q 38 6 34 56 Z" fill={brass} stroke={INK} strokeWidth={4} />
        <rect x={-38} y={50} width={76} height={12} rx={4} fill={mix(brass, '#000000', 0.2)} stroke={INK} strokeWidth={3} />
        <path d="M -22 26 L 22 26 M -26 40 L 26 40" stroke={GOLD} strokeWidth={2.4} strokeDasharray="2 6" strokeLinecap="round" />
        <circle cy={70} r={7} fill={GOLD_D} stroke={INK} strokeWidth={2.5} />
      </g>
    </g>
  );
};

// weeping banyan: flared trunk, round canopy clusters, hanging aerial roots (sway)
const Banyan: React.FC<{c: Ctx; x: number; y: number; s: number; bark: string; leaf: string; leafL: string; seed: string; roots?: number; canopy?: number; hollow?: boolean}> = ({c, x, y, s, bark, leaf, leafL, seed, roots = 11, canopy = -520, hollow = false}) => {
  const cl = Array.from({length: 15}, (_, i) => {
    const u = i / 14, cx = -400 + u * 800 + (random(`${seed}cx${i}`) - 0.5) * 50;
    const cy = canopy - Math.sin(u * Math.PI) * 120 + (random(`${seed}cy${i}`) - 0.5) * 50;
    return {cx, cy, r: 96 + random(`${seed}cr${i}`) * 60 + Math.sin(u * Math.PI) * 40};
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({length: roots}, (_, k) => {
        const rx = -380 + k * (760 / (roots - 1)) + (random(`${seed}rx${k}`) - 0.5) * 40, len = 200 + random(`${seed}rl${k}`) * 340, sw = Math.sin(c.t / 50 + k * 1.3) * 7;
        const d = `M ${rx} ${canopy + 90} q ${sw} ${len * 0.3} 0 ${len * 0.5} t ${-sw * 0.6} ${len * 0.5}`;
        return <g key={k}><path d={d} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={d} fill="none" stroke={bark} strokeWidth={6} strokeLinecap="round" /></g>;
      })}
      <path d="M -100 0 C -80 -110 -64 -250 -58 -540 L 58 -540 C 64 -250 80 -110 100 0 Z" fill={bark} stroke={INK} strokeWidth={5} />
      <path d="M -100 0 Q -150 4 -204 30 L -90 30 Z M 100 0 Q 150 4 204 30 L 90 30 Z" fill={bark} stroke={INK} strokeWidth={4} />
      <path d="M -40 -20 C -34 -160 -30 -300 -26 -500" stroke={mix(bark, '#fff3d0', 0.22)} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
      {Array.from({length: 6}, (_, k) => <path key={k} d={`M ${-50 + k * 20} ${-30 - k * 50} q 12 -18 22 0`} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />)}
      {hollow && <path d="M -34 0 L -34 -150 Q 0 -214 34 -150 L 34 0 Z" fill="#050303" stroke={INK} strokeWidth={4} />}
      {cl.map((k, i) => <circle key={i} cx={k.cx} cy={k.cy} r={k.r + 5} fill={INK} />)}
      {cl.map((k, i) => <circle key={i} cx={k.cx} cy={k.cy} r={k.r} fill={leaf} />)}
      {cl.map((k, i) => <circle key={i} cx={k.cx - k.r * 0.3} cy={k.cy - k.r * 0.34} r={k.r * 0.5} fill={leafL} opacity={0.5} />)}
      {cl.map((k, i) => <path key={i} d={`M ${k.cx - k.r * 0.7} ${k.cy + k.r * 0.5} q ${k.r * 0.7} ${k.r * 0.45} ${k.r * 1.4} 0`} fill="none" stroke={INK} strokeWidth={3} opacity={0.3} />)}
    </g>
  );
};

// falling rain (cheap, loops)
const Rain: React.FC<{t: number; n: number; col: string; o: number; slant?: number; len?: number}> = ({t, n, col, o, slant = 22, len = 70}) => (
  <g stroke={col} strokeLinecap="round" opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const r1 = random(`rx${i}`), r2 = random(`ry${i}`), r3 = random(`rz${i}`);
      const x = r1 * (W + 200) - 100 + ((t * 2) % 40), y = ((t * (16 + r3 * 10) + r2 * (H + 300)) % (H + 300)) - 150;
      return <line key={i} x1={x} y1={y} x2={x - slant} y2={y + len * (0.6 + r3 * 0.6)} strokeWidth={1.6 + r3 * 1.6} />;
    })}
  </g>
);

// ---------- 5. YAJNASHALA: carved jali windows, hawan vedi, bells, brass vessels, dawn light shafts ----------
export const YAJNA_FLOOR_Y = 800;
export const YAJNA_KUND = {x: 960, y: 842};          // centre of the hawan vedi (feet level in front of it)
export const YAJNA_SEATS = [{x: 700, y: 818, s: 0.8}, {x: 1220, y: 818, s: 0.8}, {x: 520, y: 884, s: 0.95}, {x: 1400, y: 884, s: 0.95}, {x: 760, y: 988, s: 1.15}, {x: 1160, y: 988, s: 1.15}];

export const Yajnashala: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'yajna');
  const {T, id, t, pan, dark} = c;
  const wall = mix('#2a1c14', T.sky[1], 0.2), wallD = mix('#140c08', T.sky[2], 0.3), stone = mix('#2a1e18', T.hill[0], 0.2);
  const gold = mix(GOLD, T.glow, 0.15), goldD = mix(GOLD_D, '#000000', 0.15), brass = mix('#c9953a', T.glow, 0.1);
  const floorT = mix(T.ground[0], '#000000', 0.4), floorB = mix(T.ground[1], '#000000', 0.5);
  const smokeC = dark > 0.5 ? '#16110e' : '#7a6c5c';
  const wins = [400, 960, 1520];
  const arch = (x: number) => `M ${x - 120} 650 L ${x - 120} 380 A 120 130 0 0 1 ${x + 120} 380 L ${x + 120} 650 Z`;
  const kx = YAJNA_KUND.x, ky = YAJNA_KUND.y;
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={floorT} /><stop offset="100%" stopColor={floorB} /></linearGradient>
        <linearGradient id={`${id}-dawn`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={mix(T.sky[1], '#ffd890', 0.4)} /><stop offset="100%" stopColor="#ffc060" /></linearGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffd890" stopOpacity={0.75} /><stop offset="100%" stopColor="#ffc060" stopOpacity={0.12} /></linearGradient>
        {wins.map((x, i) => <clipPath key={x} id={`${id}-w${i}`}><path d={arch(x)} /></clipPath>)}
      </defs>
      {c.back && (
        <g>
          <L d={0.1} pan={pan}>
            <rect x={-150} y={-20} width={W + 300} height={YAJNA_FLOOR_Y + 20} fill={wall} />
            <rect x={-150} y={0} width={W + 300} height={120} fill={wallD} />
            <line x1={-150} x2={W + 150} y1={120} y2={120} stroke={goldD} strokeWidth={5} />
            {/* lotus-petal frieze */}
            {Array.from({length: 30}, (_, i) => (
              <g key={i} transform={`translate(${-80 + i * 70} 0)`}>
                <path d="M 0 100 Q -26 66 0 26 Q 26 66 0 100 Z" fill="none" stroke={gold} strokeWidth={3} />
                <path d="M 0 96 Q -10 68 0 44 Q 10 68 0 96" fill={goldD} opacity={0.8} />
                <circle cx={35} cy={96} r={4} fill={gold} />
              </g>
            ))}
            {/* carved dado panels */}
            {Array.from({length: 11}, (_, i) => (
              <g key={i}>
                <rect x={-60 + i * 190} y={690} width={150} height={104} fill={wallD} stroke={goldD} strokeWidth={3.5} />
                <path d={`M ${-60 + i * 190 + 75} 700 L ${-60 + i * 190 + 128} 742 L ${-60 + i * 190 + 75} 784 L ${-60 + i * 190 + 22} 742 Z`} fill="none" stroke={gold} strokeWidth={2.4} strokeDasharray="2 7" strokeLinecap="round" />
              </g>
            ))}
            {/* three carved jali windows with a sunrise behind them */}
            {wins.map((x, i) => (
              <g key={x}>
                <path d={arch(x)} fill="#000" stroke={INK} strokeWidth={30} />
                <g clipPath={`url(#${id}-w${i})`}>
                  <rect x={x - 130} y={230} width={260} height={430} fill={`url(#${id}-dawn)`} />
                  <circle cx={x + (i - 1) * 20} cy={610} r={62} fill="#fff0c0" opacity={0.9} />
                  <circle cx={x + (i - 1) * 20} cy={610} r={130} fill={`url(#${id}-glow)`} />
                  {Array.from({length: 21}, (_, k) => {
                    const x1 = x - 130 + (k - 12) * 34;
                    return <g key={k}><line x1={x1} y1={230} x2={x1 + 430} y2={660} stroke={INK} strokeWidth={7} /><line x1={x1 + 430} y1={230} x2={x1} y2={660} stroke={INK} strokeWidth={7} /></g>;
                  })}
                  {Array.from({length: 21}, (_, k) => {
                    const x1 = x - 130 + (k - 12) * 34;
                    return <g key={k}><line x1={x1} y1={230} x2={x1 + 430} y2={660} stroke={gold} strokeWidth={2} opacity={0.85} /><line x1={x1 + 430} y1={230} x2={x1} y2={660} stroke={gold} strokeWidth={2} opacity={0.85} /></g>;
                  })}
                  <circle cx={x} cy={440} r={44} fill={wall} stroke={INK} strokeWidth={6} />
                  {Array.from({length: 8}, (_, k) => <path key={k} transform={`rotate(${k * 45} ${x} 440)`} d={`M ${x} 440 Q ${x - 9} 420 ${x} 400 Q ${x + 9} 420 ${x} 440`} fill={goldD} stroke={gold} strokeWidth={2} />)}
                </g>
                <path d={arch(x)} fill="none" stroke={goldD} strokeWidth={14} />
                <path d={arch(x)} fill="none" stroke={gold} strokeWidth={4} strokeDasharray="2 11" strokeLinecap="round" />
              </g>
            ))}
          </L>
          {/* light shafts through the jali, slow sway */}
          <L d={0.3} pan={pan}>
            <g style={{mixBlendMode: 'screen'}} opacity={0.5 + 0.3 * c.dark}>
              {wins.map((x, i) => {
                const sw = Math.sin(t / 80 + i * 1.5) * 18;
                return <path key={x} d={`M ${x - 112} 400 L ${x + 112} 400 L ${x + 112 + 420 + sw} 950 L ${x - 112 + 420 + sw} 950 Z`} fill={`url(#${id}-beam)`} />;
              })}
            </g>
          </L>
          {/* floor, rangoli */}
          <L d={0.5} pan={pan}>
            <rect x={-200} y={YAJNA_FLOOR_Y} width={W + 400} height={H - YAJNA_FLOOR_Y + 40} fill={`url(#${id}-fl)`} />
            <line x1={-200} x2={W + 200} y1={YAJNA_FLOOR_Y} y2={YAJNA_FLOOR_Y} stroke={goldD} strokeWidth={4} />
            {Array.from({length: 7}, (_, k) => <line key={k} x1={-200} x2={W + 200} y1={YAJNA_FLOOR_Y + Math.pow(k / 6, 1.6) * 280 + 18} y2={YAJNA_FLOOR_Y + Math.pow(k / 6, 1.6) * 280 + 18} stroke={goldD} strokeWidth={1.5} opacity={0.35} />)}
            {Array.from({length: 17}, (_, k) => <line key={k} x1={kx + (k - 8) * 55} y1={YAJNA_FLOOR_Y} x2={kx + (k - 8) * 190} y2={H + 20} stroke={goldD} strokeWidth={1.4} opacity={0.3} />)}
            {[{rx: 520, ry: 150}, {rx: 440, ry: 126}].map((e, i) => <path key={i} d={`M ${kx} ${ky + 20 - e.ry} L ${kx + e.rx} ${ky + 20} L ${kx} ${ky + 20 + e.ry} L ${kx - e.rx} ${ky + 20} Z`} fill="none" stroke={gold} strokeWidth={i ? 2.5 : 4} strokeDasharray={i ? '2 9' : undefined} strokeLinecap="round" opacity={0.75} />)}
            {Array.from({length: 12}, (_, k) => { const a = k / 12 * Math.PI * 2; return <circle key={k} cx={kx + Math.cos(a) * 340} cy={ky + 20 + Math.sin(a) * 96} r={5} fill={gold} opacity={0.8} />; })}
            {YAJNA_SEATS.map((sd, i) => (
              <g key={i} transform={`translate(${sd.x} ${sd.y + 4}) scale(${sd.s})`}>
                <ellipse rx={84} ry={22} fill="#7a5a2a" stroke={INK} strokeWidth={3.5} />
                <ellipse rx={74} ry={18} fill="#d8b868" />
                {Array.from({length: 9}, (_, k) => <line key={k} x1={-66 + k * 16.5} y1={-15} x2={-66 + k * 16.5} y2={15} stroke="#8a6a30" strokeWidth={2} opacity={0.7} />)}
                <ellipse rx={74} ry={18} fill="none" stroke="#c2372b" strokeWidth={3} strokeDasharray="10 7" />
              </g>
            ))}
          </L>
          {/* the hawan vedi: three brick tiers, kalash at the corners, garland, ladle and ghee pot */}
          <L d={0.55} pan={pan}>
            {[{x1: 790, x2: 1130, y: 828, h: 50}, {x1: 836, x2: 1084, y: 794, h: 38}, {x1: 884, x2: 1036, y: 764, h: 34}].map((tr, i) => (
              <g key={i}>
                <rect x={tr.x1} y={tr.y} width={tr.x2 - tr.x1} height={tr.h} fill={mix('#7a3a22', T.sky[2], 0.2)} stroke={INK} strokeWidth={4} />
                <line x1={tr.x1} x2={tr.x2} y1={tr.y + 2} y2={tr.y + 2} stroke={gold} strokeWidth={5} />
                {Array.from({length: Math.floor((tr.x2 - tr.x1) / 26)}, (_, k) => <path key={k} d={`M ${tr.x1 + 8 + k * 26} ${tr.y + tr.h - 8} q 8 -16 16 0`} fill="none" stroke={gold} strokeWidth={2.4} />)}
                {Array.from({length: Math.floor((tr.x2 - tr.x1) / 34)}, (_, k) => <circle key={k} cx={tr.x1 + 17 + k * 34} cy={tr.y + 12} r={4.5} fill="#e8861a" />)}
              </g>
            ))}
            <ellipse cx={kx} cy={766} rx={64} ry={14} fill="#120806" stroke={INK} strokeWidth={4} />
            <line x1={kx - 40} y1={768} x2={kx + 36} y2={760} stroke="#6a4020" strokeWidth={9} strokeLinecap="round" />
            <line x1={kx + 40} y1={768} x2={kx - 34} y2={760} stroke="#5a3418" strokeWidth={9} strokeLinecap="round" />
            {[{x: 780}, {x: 1140}].map((k) => (
              <g key={k.x} transform={`translate(${k.x} 876)`}>
                <path d="M -22 0 Q -30 -34 -14 -52 L 14 -52 Q 30 -34 22 0 Z" fill={brass} stroke={INK} strokeWidth={3.5} />
                <path d="M -18 -52 L 0 -92 L 18 -52 Z" fill="#3f8a3a" stroke={INK} strokeWidth={3} />
                <circle cy={-100} r={13} fill="#e8a02a" stroke={INK} strokeWidth={3} />
              </g>
            ))}
            <path d="M 800 836 Q 960 900 1120 836" fill="none" stroke="#e8861a" strokeWidth={14} strokeDasharray="1 12" strokeLinecap="round" />
            <path d="M 800 838 Q 960 904 1120 838" fill="none" stroke="#ffd04a" strokeWidth={8} strokeDasharray="1 15" strokeLinecap="round" />
            <g transform="translate(1196 872)"><path d="M -20 0 Q -26 -28 -10 -40 L 10 -40 Q 26 -28 20 0 Z" fill={brass} stroke={INK} strokeWidth={3.5} /><line x1={24} y1={-24} x2={74} y2={-52} stroke={brass} strokeWidth={7} strokeLinecap="round" /><ellipse cx={80} cy={-56} rx={14} ry={8} fill={brass} stroke={INK} strokeWidth={3} /></g>
            <Fire x={kx} y={ky - 78} s={2.3} t={t} ph={0} />
            <Fire x={kx - 40} y={ky - 76} s={1.5} t={t} ph={2} />
            <Fire x={kx + 42} y={ky - 76} s={1.7} t={t} ph={4} />
          </L>
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.55} pan={pan}>
              <Pool c={c} x={kx} y={ky - 70} r={420} ry={260} ph={0} k={1.1} />
              <Pool c={c} x={kx} y={ky - 150} r={190} ph={1} />
            </L>
          </g>
          {/* pillars, torana, bells on the beam */}
          <L d={0.75} pan={pan}>
            <Pillar x={250} w={120} top={30} bot={YAJNA_FLOOR_Y + 10} col={stone} gold={gold} goldD={goldD} />
            <Pillar x={1670} w={120} top={30} bot={YAJNA_FLOOR_Y + 10} col={stone} gold={gold} goldD={goldD} />
          </L>
          <L d={0.8} pan={pan}>
            <path d="M 250 120 Q 960 300 1670 120" fill="none" stroke="#2f7a30" strokeWidth={26} strokeDasharray="14 4" strokeLinecap="round" />
            {Array.from({length: 22}, (_, k) => { const u = (k + 0.5) / 22, x = 250 + 1420 * u, y = 120 + 2 * 90 * u * (1 - u) * 2; return <path key={k} d={`M ${x - 11} ${y + 6} Q ${x} ${y + 62} ${x + 11} ${y + 6} Z`} fill={k % 2 ? '#3f8a3a' : '#2f7a30'} stroke={INK} strokeWidth={2.5} />; })}
            <path d="M 250 128 Q 960 312 1670 128" fill="none" stroke="#e8861a" strokeWidth={13} strokeDasharray="1 13" strokeLinecap="round" />
          </L>
          <L d={0.9} pan={pan}>
            {[560, 760, 1160, 1360].map((x, i) => <Bell key={x} c={c} x={x} y={240 - i % 2 * 20} len={70 + (i % 2) * 40} ph={i * 1.7} brass={brass} />)}
          </L>
          <Rays c={c} xs={[0.22, 0.5, 0.78]} spread={170} />
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.55} pan={pan}>
            <Smoke c={c} x={kx + 10} y={ky - 150} seed="yk1" n={9} h={560} drift={70} col={smokeC} life={170} />
          </L>
          {/* brass thalis, bowls of curd and flowers, kusha on the floor */}
          <L d={1.0} pan={pan}>
            {[{x: 620, y: 960, s: 1.0}, {x: 1310, y: 950, s: 0.95}, {x: 430, y: 1026, s: 1.2}, {x: 1500, y: 1030, s: 1.2}].map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
                <ellipse rx={74} ry={20} fill={mix(brass, '#000000', 0.25)} stroke={INK} strokeWidth={3.5} />
                <ellipse cy={-3} rx={66} ry={16} fill={brass} stroke={INK} strokeWidth={3} />
                {Array.from({length: 11}, (_, k) => <circle key={k} cx={-46 + k * 9.2} cy={-6 + Math.sin(k * 1.7) * 4} r={6} fill={k % 3 ? '#ff9a1a' : '#ffd04a'} stroke={INK} strokeWidth={1.2} />)}
                <path d="M 40 -4 Q 52 -26 66 -4 Z" fill="#b5652a" stroke={INK} strokeWidth={2.5} />
                <Fire x={53} y={-5} s={0.34} t={t} ph={i * 2} />
              </g>
            ))}
            {[{x: 880, y: 1010}, {x: 1040, y: 1016}].map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y})`}>
                <path d="M -26 0 Q -28 24 0 26 Q 28 24 26 0 Z" fill={brass} stroke={INK} strokeWidth={3.5} />
                <ellipse rx={26} ry={7} fill={i ? '#f4ecd8' : '#d8b868'} stroke={INK} strokeWidth={2.5} />
              </g>
            ))}
          </L>
          <L d={1.2} pan={pan}>
            <Pillar x={20} w={200} top={-40} bot={H + 60} col={mix(stone, '#000000', 0.35)} gold={gold} goldD={goldD} />
            <Pillar x={1900} w={200} top={-40} bot={H + 60} col={mix(stone, '#000000', 0.35)} gold={gold} goldD={goldD} />
          </L>
          <Veil c={c} dust={80} />
        </g>
      )}
    </g>
  );
};

// ---------- 6. DOVE TREE: a banyan in the rain at dusk with a small shrine platform; sepia edge because it is shown inside an orb ----------
export const DOVE_BRANCH = {x: 1040, y: 404};        // where the dove perches
export const DOVE_HUNTER = {x: 690, y: 936};         // hunter shivers here, left of the platform
export const DOVE_FIRE = {x: 960, y: 940};           // small fire the dove's friends light for him
export const DOVE_CAGE = {x: 560, y: 960};           // cage and net at his feet

export const DoveTree: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'dovetree');
  const {T, id, t, pan, dark} = c;
  const sep = (col: string, k = 0.38) => mix(col, '#8a6a3a', k);
  const bark = sep('#5a3a22', 0.2), leaf = sep(mix('#2f5a2a', T.hill[0], 0.12), 0.25), leafL = sep(mix('#6a9a3a', T.glow, 0.15), 0.25);
  const gold = mix(GOLD, T.glow, 0.15);
  const hy = 700;
  const grassG = sep(mix('#6a8a3a', T.hill[0], 0.5), 0.3);
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sep(mix('#4a5a2a', T.ground[0], 0.5), 0.3)} /><stop offset="100%" stopColor={mix(T.ground[1], '#000000', 0.25)} /></linearGradient>
        <linearGradient id={`${id}-dusk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sep(T.sky[1], 0.4)} /><stop offset="70%" stopColor={sep(mix(T.sky[0], '#e08a4a', 0.4), 0.3)} /><stop offset="100%" stopColor={sep('#c0662c', 0.2)} /></linearGradient>
        <radialGradient id={`${id}-sep`} cx="50%" cy="50%" r="70%"><stop offset="45%" stopColor="#6a4a22" stopOpacity={0} /><stop offset="100%" stopColor="#4a2a0a" stopOpacity={0.85} /></radialGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.04} pan={pan}><rect x={-150} y={-20} width={W + 300} height={hy + 80} fill={`url(#${id}-dusk)`} /></L>
          <L d={0.12} pan={pan}>
            {[{x: 260, y: 150, s: 1.3}, {x: 880, y: 90, s: 1.0}, {x: 1500, y: 200, s: 1.4}, {x: 1800, y: 80, s: 0.9}].map((k, i) => <PaperCloud key={i} x={k.x + t * 0.14} y={k.y} s={k.s} col={sep(mix(T.sky[1], '#c0705a', 0.3), 0.3)} edge={sep(T.sky[2], 0.2)} seed={`dc${i}`} />)}
          </L>
          <L d={0.2} pan={pan}><Hills y={hy - 30} c={sep(mix(T.hill[0], T.sky[1], 0.4), 0.3)} seed="dh" amp={60} line={sep('#8a6232', 0.3)} /></L>
          <L d={0.3} pan={pan}>
            <Banyan c={c} x={1560} y={hy + 90} s={0.55} bark={bark} leaf={mix(leaf, T.sky[1], 0.35)} leafL={mix(leafL, T.sky[1], 0.35)} seed="db2" roots={7} />
            <Banyan c={c} x={180} y={hy + 100} s={0.45} bark={bark} leaf={mix(leaf, T.sky[1], 0.35)} leafL={mix(leafL, T.sky[1], 0.35)} seed="db3" roots={6} />
          </L>
          <L d={0.5} pan={pan}>
            <rect x={-200} y={hy + 70} width={W + 400} height={H - hy} fill={`url(#${id}-gr)`} />
            <line x1={-200} x2={W + 200} y1={hy + 70} y2={hy + 70} stroke={gold} strokeWidth={2} opacity={0.4} />
            {Array.from({length: 70}, (_, i) => { const y = hy + 100 + Math.pow(random(`dy${i}`), 1.3) * (H - hy - 100); return <Tuft key={i} x={random(`dx${i}`) * W} y={y} s={0.25 + (y - hy) / (H - hy) * 0.45} col={grassG} seed={`dt${i}`} blades={3} />; })}
            {[{x: 520, y: 1010, rx: 180}, {x: 1380, y: 990, rx: 240}, {x: 1000, y: 1040, rx: 140}].map((p, i) => (
              <g key={i}><ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.rx * 0.14} fill={sep('#8aa0b8', 0.3)} opacity={0.55} stroke={INK} strokeWidth={2} />
                {[0, 1].map((k) => <ellipse key={k} cx={p.x + Math.sin(i * 9 + k * 4) * 40} cy={p.y} rx={((t * 0.5 + k * 20 + i * 11) % 40) * 1.2} ry={((t * 0.5 + k * 20 + i * 11) % 40) * 0.2} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.4 * (1 - ((t * 0.5 + k * 20 + i * 11) % 40) / 40)} />)}</g>
            ))}
          </L>
          {/* the banyan, its shrine platform and the dove's branch */}
          <L d={0.62} pan={pan}>
            <Banyan c={c} x={790} y={hy + 215} s={1.28} bark={bark} leaf={leaf} leafL={leafL} seed="db1" roots={13} />
            <path d="M 840 480 C 930 470 990 440 1100 410" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <path d="M 840 480 C 930 470 990 440 1100 410" fill="none" stroke={bark} strokeWidth={24} strokeLinecap="round" />
            {[{x: 1090, y: 400, a: -20}, {x: 1060, y: 396, a: 30}, {x: 1000, y: 416, a: 60}].map((l, i) => <path key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`} d="M 0 0 Q 12 -20 30 -4 Q 12 8 0 0 Z" fill={leafL} stroke={INK} strokeWidth={2.5} />)}
            {/* chabutra (platform) round the trunk: sindoor stones, red thread, bell, marigold garland */}
            <ellipse cx={790} cy={hy + 236} rx={300} ry={46} fill={sep('#8a7a68', 0.2)} stroke={INK} strokeWidth={4} />
            <ellipse cx={790} cy={hy + 224} rx={276} ry={36} fill={sep('#b8a88a', 0.2)} stroke={INK} strokeWidth={3} />
            <ellipse cx={790} cy={hy + 224} rx={248} ry={30} fill="none" stroke={gold} strokeWidth={2.6} strokeDasharray="2 9" strokeLinecap="round" />
            {[{x: 668, y: hy + 218, r: 22}, {x: 740, y: hy + 238, r: 16}, {x: 868, y: hy + 232, r: 20}].map((s, i) => <g key={i}><ellipse cx={s.x} cy={s.y} rx={s.r} ry={s.r * 1.2} fill={sep('#6a5a4a', 0.2)} stroke={INK} strokeWidth={3} /><path d={`M ${s.x - s.r * 0.5} ${s.y - s.r * 0.6} Q ${s.x} ${s.y - s.r * 1.4} ${s.x + s.r * 0.5} ${s.y - s.r * 0.6} Z`} fill="#c2372b" /></g>)}
            {Array.from({length: 6}, (_, k) => <path key={k} d={`M ${730 + k * 0} ${hy + 120 - k * 14} Q 790 ${hy + 150 - k * 14} 850 ${hy + 120 - k * 14}`} fill="none" stroke="#c2372b" strokeWidth={4} opacity={0.9} />)}
            <Bell c={c} x={940} y={500} len={60} ph={1} brass={sep('#c9953a', 0.2)} s={0.7} />
            <path d="M 700 700 Q 790 780 880 700" fill="none" stroke="#e8861a" strokeWidth={10} strokeDasharray="1 11" strokeLinecap="round" />
          </L>
          {props.fire !== false && (
            <>
              <L d={0.6} pan={pan}>
                {/* the little fire (embers, low) and a diya on the platform */}
                <ellipse cx={DOVE_FIRE.x} cy={DOVE_FIRE.y + 6} rx={70} ry={18} fill="#3a2a1a" stroke={INK} strokeWidth={3} />
                {Array.from({length: 9}, (_, k) => { const a = k / 9 * Math.PI * 2; return <ellipse key={k} cx={DOVE_FIRE.x + Math.cos(a) * 64} cy={DOVE_FIRE.y + 6 + Math.sin(a) * 16} rx={10} ry={6} fill="#8a7a66" stroke={INK} strokeWidth={2} />; })}
                <Fire x={DOVE_FIRE.x} y={DOVE_FIRE.y + 4} s={0.9} t={t} ph={1} />
                <g transform="translate(1010 900)"><path d="M -16 0 Q 0 14 16 0 Z" fill="#b5652a" stroke={INK} strokeWidth={2.5} /><Fire x={0} y={-2} s={0.38} t={t} ph={3} /></g>
              </L>
              <g style={{mixBlendMode: 'screen'}}>
                <L d={0.6} pan={pan}>
                  <Pool c={c} x={DOVE_FIRE.x} y={DOVE_FIRE.y} r={380} ry={150} ph={1} k={1.1} />
                  <Pool c={c} x={1010} y={890} r={90} ph={3} />
                </L>
              </g>
            </>
          )}
          <Rain t={t} n={70} col="#e8e0d0" o={0.28} />
        </g>
      )}
      {c.front && (
        <g>
          <g filter={`url(#${id}-blur)`}>
            {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={((random(`dz${i}`) * W + t * (0.3 + i * 0.1)) % (W + 600)) - 300} cy={880 + i * 36} rx={380} ry={30} fill="#d8c8a8" opacity={0.1} />)}
          </g>
          <L d={1.2} pan={pan}>
            {[110, 1810].map((x, i) => {
              const len = 760 + i * 120;
              const d = `M ${x} -20 q ${Math.sin(t / 50 + i) * 8} ${len * 0.3} 0 ${len * 0.5} t -4 ${len * 0.5}`;
              return <g key={x}><path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={d} fill="none" stroke={bark} strokeWidth={13} strokeLinecap="round" /></g>;
            })}
            {Array.from({length: 12}, (_, i) => <Tuft key={i} x={i * 170 + random(`df${i}`) * 60} y={1094} s={0.9 + random(`ds${i}`) * 0.6} col={grassG} seed={`dg${i}`} blades={8} />)}
          </L>
          <Rain t={t + 40} n={60} col="#fff3e0" o={0.4} slant={30} len={90} />
          <Veil c={c} dust={30} />
          <rect width={W} height={H} fill={`url(#${id}-sep)`} />
        </g>
      )}
    </g>
  );
};

// ---------- 7. NIKUMBHILA: black banyan grove, cold altar, torn banners, cold mist ----------
export const NIKU_ALTAR = {x: 960, y: 868};           // centre of the bujhi vedi (feet level in front of it)
export const NIKU_SEAT = {x: 960, y: 860};            // Indrajit sits here, facing the dead fire
export const NIKU_BANYAN = {x: 1500, y: 905};         // the great banyan Vibhishana points to (hollow in its trunk)
export const NIKU_GROUND_Y = 830;

const TornBanner: React.FC<{c: Ctx; x: number; y: number; h: number; lean: number; col: string; seed: string; s?: number}> = ({c, x, y, h, lean, col, seed, s = 1}) => {
  const w = 120, sw = Math.sin(c.t / 55 + x) * 3;
  const strips = Array.from({length: 5}, (_, i) => ({x: i * (w / 5), len: 70 + random(`${seed}t${i}`) * 110, o: (random(`${seed}o${i}`) - 0.5) * 14}));
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-h} stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-h} stroke="#5a3a1c" strokeWidth={8} strokeLinecap="round" />
      <circle cy={-h - 4} r={11} fill={GOLD_D} stroke={INK} strokeWidth={3} />
      <g transform={`translate(4 ${-h + 8})`}>
        {strips.map((st, i) => <path key={i} d={`M ${st.x} 0 L ${st.x + w / 5} 0 L ${st.x + w / 5 + st.o + sw} ${st.len} L ${st.x + w / 10 + st.o} ${st.len - 22} L ${st.x + st.o * 0.4 + sw} ${st.len * 0.82} Z`} fill={i % 2 ? col : mix(col, '#000000', 0.25)} stroke={INK} strokeWidth={3} />)}
        <line x1={0} y1={2} x2={w} y2={2} stroke={GOLD} strokeWidth={5} />
      </g>
    </g>
  );
};

export const Nikumbhila: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'niku');
  const {T, id, t, pan, dark} = c;
  const dk = (col: string, k: number) => mix(col, '#000000', k);
  const bark = mix('#2a1a12', T.hill[0], 0.3), barkL = mix('#3a2a1e', T.hill[0], 0.3);
  const leaf0 = dk(mix('#1a2a1a', T.hill[0], 0.5), 0.15), leaf1 = dk(mix('#1f3a22', T.hill[0], 0.5), 0.1), leaf2 = mix('#2a4a2a', T.hill[1], 0.5);
  const gold = mix(GOLD, T.glow, 0.15), goldD = mix(GOLD_D, '#000000', 0.25);
  const stone = mix('#3a302a', T.hill[0], 0.4), stoneL = mix('#5a4c42', T.glow, 0.12);
  const mistC = mix('#9fb0cc', T.glow, 0.25);
  const ax = NIKU_ALTAR.x, ay = NIKU_ALTAR.y;
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dk(mix(T.ground[0], '#2a2018', 0.4), 0.3)} /><stop offset="100%" stopColor={dk(T.ground[1], 0.4)} /></linearGradient>
        <linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dk(T.sky[1], 0.45)} /><stop offset="100%" stopColor={dk(T.sky[0], 0.5)} /></linearGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.04} pan={pan}>
            <rect x={-150} y={-20} width={W + 300} height={NIKU_GROUND_Y + 60} fill={`url(#${id}-sk)`} />
            <Stars c={c} y1={400} />
          </L>
          <L d={0.1} pan={pan}><Disc c={c} x={1560} y={190} r={40} /></L>
          {/* far trunks and canopy dark wall */}
          <L d={0.22} pan={pan}>
            {Array.from({length: 18}, (_, i) => {
              const x = -60 + i * 118 + random(`nf${i}`) * 50, w = 24 + random(`nw${i}`) * 26;
              return <g key={i}><rect x={x} y={90} width={w} height={NIKU_GROUND_Y - 60} fill={dk(bark, 0.4)} /><circle cx={x + w / 2} cy={110 + random(`nc${i}`) * 90} r={90 + random(`nr${i}`) * 50} fill={dk(leaf0, 0.15)} /></g>;
            })}
          </L>
          <L d={0.38} pan={pan}>
            <Banyan c={c} x={240} y={NIKU_GROUND_Y + 30} s={0.8} bark={dk(bark, 0.15)} leaf={leaf0} leafL={leaf1} seed="nb1" roots={9} />
            <Banyan c={c} x={1180} y={NIKU_GROUND_Y + 20} s={0.62} bark={dk(bark, 0.2)} leaf={leaf0} leafL={leaf1} seed="nb2" roots={8} />
          </L>
          {/* ground and roots */}
          <L d={0.5} pan={pan}>
            <rect x={-200} y={NIKU_GROUND_Y} width={W + 400} height={H - NIKU_GROUND_Y + 40} fill={`url(#${id}-gr)`} />
            <line x1={-200} x2={W + 200} y1={NIKU_GROUND_Y} y2={NIKU_GROUND_Y} stroke={goldD} strokeWidth={3} opacity={0.5} />
            {Array.from({length: 14}, (_, i) => { const x = random(`gr${i}`) * W, y = NIKU_GROUND_Y + 30 + random(`gq${i}`) * 200; return <path key={i} d={`M ${x} ${y} q 60 -30 130 -8 q 50 14 90 -6`} fill="none" stroke={INK} strokeWidth={10 + random(`gw${i}`) * 8} strokeLinecap="round" opacity={0.7} />; })}
            {Array.from({length: 18}, (_, i) => { const x = random(`wm${i}`) * W, y = NIKU_GROUND_Y + 20 + random(`wn${i}`) * 230; return <circle key={i} cx={x} cy={y} r={5 + random(`wo${i}`) * 4} fill={i % 2 ? '#6a4a1a' : '#8a5a2a'} opacity={0.7} />; })}
          </L>
          {/* the great banyan with a hollow, and the shrine things round the altar */}
          <L d={0.58} pan={pan}>
            <Banyan c={c} x={NIKU_BANYAN.x} y={NIKU_BANYAN.y + 90} s={1.45} bark={bark} leaf={leaf1} leafL={leaf2} seed="nb3" roots={14} hollow canopy={-470} />
            <path d="M 1450 840 q 20 -40 60 -10" fill="none" stroke={gold} strokeWidth={3} opacity={0.4} />
          </L>
          <L d={0.62} pan={pan}>
            <TornBanner c={c} x={330} y={NIKU_GROUND_Y + 130} h={430} lean={-8} col="#9a2a22" seed="nt1" />
            <TornBanner c={c} x={1650} y={NIKU_GROUND_Y + 140} h={380} lean={10} col="#b5652a" seed="nt2" s={0.9} />
            <TornBanner c={c} x={640} y={NIKU_GROUND_Y + 40} h={300} lean={4} col="#7a2a3a" seed="nt3" s={0.7} />
            {/* trishul planted at the left of the altar */}
            <g transform={`translate(${ax - 300} ${ay + 40})`}>
              <line y1={0} y2={-380} stroke={INK} strokeWidth={12} strokeLinecap="round" /><line y1={0} y2={-380} stroke="#4a3a2a" strokeWidth={7} strokeLinecap="round" />
              <path d="M -34 -388 Q -34 -440 -30 -470 Q -16 -440 -12 -400 M 34 -388 Q 34 -440 30 -470 Q 16 -440 12 -400 M 0 -388 L 0 -490" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
              <path d="M -34 -388 Q -34 -440 -30 -470 Q -16 -440 -12 -400 M 34 -388 Q 34 -440 30 -470 Q 16 -440 12 -400 M 0 -388 L 0 -490 M -36 -388 L 36 -388" fill="none" stroke={mix('#b8b0a0', T.glow, 0.2)} strokeWidth={5} strokeLinecap="round" />
              <path d="M -10 -330 q 20 10 24 40 q -18 -8 -24 -10 Z" fill="#9a2a22" stroke={INK} strokeWidth={2.5} />
            </g>
            {/* stepped altar (vedi), lotus border, dead fire pit, one ember */}
            {[{x1: ax - 220, x2: ax + 220, y: ay - 24, h: 58}, {x1: ax - 176, x2: ax + 176, y: ay - 62, h: 40}, {x1: ax - 132, x2: ax + 132, y: ay - 94, h: 34}].map((tr, i) => (
              <g key={i}>
                <rect x={tr.x1} y={tr.y} width={tr.x2 - tr.x1} height={tr.h} fill={stone} stroke={INK} strokeWidth={4} />
                <line x1={tr.x1} x2={tr.x2} y1={tr.y + 2} y2={tr.y + 2} stroke={stoneL} strokeWidth={5} />
                {Array.from({length: Math.floor((tr.x2 - tr.x1) / 30)}, (_, k) => <path key={k} d={`M ${tr.x1 + 6 + k * 30} ${tr.y + tr.h - 6} q 9 -22 18 0`} fill="none" stroke={goldD} strokeWidth={2.4} />)}
              </g>
            ))}
            <ellipse cx={ax} cy={ay - 95} rx={88} ry={18} fill="#0a0604" stroke={INK} strokeWidth={4} />
            <path d={`M ${ax - 60} ${ay - 94} q 20 -10 40 0 q 20 -8 50 2`} fill="none" stroke="#3a3a3a" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
            <circle cx={ax + 12} cy={ay - 96} r={6 + Math.sin(t / 7) * 1.2} fill="#ff5a2a" opacity={0.85} />
            <circle cx={ax + 12} cy={ay - 96} r={26} fill={`url(#${id}-fg)`} opacity={0.55 + 0.2 * Math.sin(t / 7)} />
            {[ax - 280, ax + 280].map((x, i) => (
              <g key={x} transform={`translate(${x} ${ay + 36})`}>
                <path d="M -40 0 L 40 0 L 28 -16 L 14 -30 L -14 -30 L -28 -16 Z" fill={mix('#7a5a2a', T.hill[0], 0.3)} stroke={INK} strokeWidth={4} />
                <rect x={-6} y={-250} width={12} height={222} fill={mix('#7a5a2a', T.hill[0], 0.3)} stroke={INK} strokeWidth={3} />
                <path d="M -52 -250 Q 0 -222 52 -250 L 40 -266 Q 0 -244 -40 -266 Z" fill={mix('#7a5a2a', T.hill[0], 0.3)} stroke={INK} strokeWidth={3.5} />
              </g>
            ))}
            {/* spilled kalash, withered marigolds */}
            <g transform={`translate(${ax + 340} ${ay + 70}) rotate(78)`}><path d="M -22 0 Q -30 -34 -14 -52 L 14 -52 Q 30 -34 22 0 Z" fill={mix('#a8742a', T.hill[0], 0.4)} stroke={INK} strokeWidth={3.5} /></g>
            {Array.from({length: 10}, (_, k) => <circle key={k} cx={ax - 120 + k * 36 + (random(`mg${k}`) - 0.5) * 30} cy={ay + 38 + (random(`mh${k}`) - 0.5) * 22} r={5 + random(`mi${k}`) * 3} fill={k % 2 ? '#7a4a14' : '#9a6a1a'} stroke={INK} strokeWidth={1.2} />)}
          </L>
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.6} pan={pan}><Pool c={c} x={ax + 12} y={ay - 96} r={260} ry={110} ph={0} k={0.55} /></L>
          </g>
          {/* bats */}
          <L d={0.3} pan={pan}>
            {Array.from({length: 5}, (_, i) => { const x = ((random(`bx${i}`) * W + t * (1.2 + i * 0.3)) % (W + 200)) - 100, y = 120 + random(`by${i}`) * 220 + Math.sin(t / 12 + i) * 22, f = Math.sin(t / 3 + i) * 7; return <path key={i} transform={`translate(${x} ${y})`} d={`M 0 0 q -12 ${-14 + f} -30 ${-6 + f} q 10 4 14 10 q 4 -6 16 -4 q 12 -2 16 4 q 4 -6 14 -10 q -18 ${-8 - f} -30 ${6 - f} Z`} fill="#050308" opacity={0.85} />; })}
          </L>
          <Rays c={c} xs={[0.22, 0.7]} spread={150} />
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.6} pan={pan}>
            <Smoke c={c} x={ax + 12} y={ay - 110} seed="nk1" n={3} h={120} drift={20} col="#4a4a50" life={220} />
          </L>
          {/* cold mist rolling over the ground */}
          <g filter={`url(#${id}-blur)`}>
            {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={((random(`nz${i}`) * W + t * (0.35 + i * 0.12)) % (W + 700)) - 350} cy={NIKU_GROUND_Y + 70 + i * 38} rx={420} ry={34} fill={mistC} opacity={0.16 + 0.04 * i / 6} />)}
          </g>
          <L d={1.2} pan={pan}>
            <Banyan c={c} x={-30} y={1200} s={1.1} bark={dk(bark, 0.4)} leaf={dk(leaf0, 0.3)} leafL={dk(leaf1, 0.3)} seed="nb4" roots={6} canopy={-640} />
            <Banyan c={c} x={1960} y={1220} s={1.2} bark={dk(bark, 0.4)} leaf={dk(leaf0, 0.3)} leafL={dk(leaf1, 0.3)} seed="nb5" roots={6} canopy={-650} />
          </L>
          <Veil c={c} dust={36} />
        </g>
      )}
    </g>
  );
};

// ---------- 8. RANBHOOMI: flat battlefield after many days, broken wheels, still banners, ash, Lanka's towers, red sun ----------
export const RANA_HORIZON_Y = 620;
export const RANA_FALLEN = {x: 880, y: 940};          // Ravana lies here (head to the left)
export const RANA_VIBHISHANA = {x: 1160, y: 950};     // Vibhishana kneels beside him
export const RANA_RAMA = {x: 1400, y: 930};           // Rama stands for 13.10 and later

const BrokenWheel: React.FC<{x: number; y: number; s: number; a: number; col: string}> = ({x, y, s, a, col}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M -70 0 A 70 70 0 1 1 40 -58" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
    <path d="M -70 0 A 70 70 0 1 1 40 -58" fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" />
    {[0, 40, 80, 120, 200, 250, 300].map((d) => <line key={d} x1={0} y1={0} x2={Math.cos(d * Math.PI / 180) * 66} y2={Math.sin(d * Math.PI / 180) * 66} stroke={col} strokeWidth={7} strokeLinecap="round" />)}
    <circle r={15} fill={GOLD_D} stroke={INK} strokeWidth={4} />
    <circle cx={-84} cy={14} r={5} fill={col} />
  </g>
);

// Traditional Indian shadow-puppet tree (Tholu Bommalata / Maya Effects Kalpavriksha motif)
const ShadowTree: React.FC<{x: number; y: number; s?: number; col?: string; gold?: string}> = ({x, y, s = 1, col = '#22150e', gold = GOLD}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} pointerEvents="none">
    {/* Stylized Curving Leather-Puppet Trunk */}
    <path
      d="M -18 0 Q -32 -120 -14 -240 Q 6 -340 -8 -430 Q 14 -340 28 -240 Q 14 -120 18 0 Z"
      fill={col}
      stroke={INK}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    {/* Decorative Perforated Gold Rivet / Dot Spine along Trunk */}
    {Array.from({length: 10}, (_, i) => {
      const u = (i + 1) / 11;
      const ty = -u * 410;
      const tx = Math.sin(u * Math.PI * 2) * 10;
      return <circle key={i} cx={tx} cy={ty} r={3.4} fill={gold} stroke={INK} strokeWidth={1} />;
    })}
    {/* Gracefully Branching Arms */}
    <path d="M -16 -250 Q -65 -280 -115 -320 Q -60 -295 -8 -270" fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" />
    <path d="M 20 -280 Q 75 -310 130 -350 Q 70 -325 12 -300" fill="none" stroke={col} strokeWidth={8} strokeLinecap="round" />
    <path d="M -8 -360 Q -42 -400 -75 -450 Q -32 -415 2 -380" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" />
    <path d="M 6 -370 Q 45 -410 85 -460 Q 36 -425 0 -390" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" />

    {/* Clusters of Scalloped Circular Leaf Medallions (Tholu Bommalata Motif) */}
    {[
      {cx: -8, cy: -450, r: 58, col: '#1e3826'},
      {cx: -85, cy: -430, r: 48, col: '#2d4f37'},
      {cx: 70, cy: -440, r: 50, col: '#2d4f37'},
      {cx: -125, cy: -330, r: 44, col: '#1e3826'},
      {cx: 135, cy: -360, r: 46, col: '#1e3826'},
      {cx: -50, cy: -360, r: 40, col: '#3a6346'},
      {cx: 50, cy: -370, r: 40, col: '#3a6346'},
      {cx: 0, cy: -370, r: 36, col: '#4d805c'},
    ].map((m, i) => (
      <g key={i} transform={`translate(${m.cx} ${m.cy})`}>
        {/* Scalloped outer medallion */}
        <circle r={m.r} fill={m.col} stroke={INK} strokeWidth={3.5} />
        <circle r={m.r * 0.82} fill="none" stroke={gold} strokeWidth={2} strokeDasharray="3 6" />
        {/* Central flower rosette */}
        <circle r={m.r * 0.28} fill={gold} stroke={INK} strokeWidth={1.5} />
        {Array.from({length: 8}, (_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return (
            <line
              key={k}
              x1={Math.cos(a) * (m.r * 0.3)}
              y1={Math.sin(a) * (m.r * 0.3)}
              x2={Math.cos(a) * (m.r * 0.72)}
              y2={Math.sin(a) * (m.r * 0.72)}
              stroke={gold}
              strokeWidth={1.8}
            />
          );
        })}
        <circle r={3} fill="#ffffff" />
      </g>
    ))}
  </g>
);

export const Ranbhoomi: React.FC<PlaceProps> = (props) => {
  const c = ctx(props, 'rana');
  const {T, id, t, pan, dark} = c;
  const hy = RANA_HORIZON_Y;
  const grief = props.theme === 'grief' || props.theme === 'night';
  const ground0 = mix('#6a5a4a', T.ground[0], 0.5), ground1 = mix('#2a2018', T.ground[1], 0.5);
  const ash = mix('#8a8a90', T.glow, 0.1);
  const wood = mix('#6a4420', T.hill[0], 0.4), woodD = mix('#3a2412', T.hill[1], 0.4);
  const gold = mix(GOLD, T.glow, 0.15), goldD = mix(GOLD_D, '#000000', 0.2);
  const sunC = mix('#d8402a', T.sky[1], grief ? 0.35 : 0.1), sunX = 1270, sunY = hy - 8, sunR = 188;
  const smokeCol = dark > 0.5 ? '#1c1410' : '#6a5a50';
  const cloudCol = mix(T.sky[1], '#c0503a', 0.25);
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ground0} /><stop offset="100%" stopColor={ground1} /></linearGradient>
        <radialGradient id={`${id}-sun`}><stop offset="0%" stopColor="#ff8a4a" stopOpacity={0.9} /><stop offset="100%" stopColor="#ff5a2a" stopOpacity={0} /></radialGradient>
        <clipPath id={`${id}-above`}><rect x={0} y={0} width={W} height={hy + 2} /></clipPath>
      </defs>
      {c.back && (
        <g>
          <L d={0.04} pan={pan}><rect x={-150} y={-20} width={W + 300} height={hy + 60} fill={`url(#${id}-sky)`} /></L>
          <L d={0.06} pan={pan}>
            <circle cx={sunX} cy={sunY} r={sunR * 3.2} fill={`url(#${id}-sun)`} opacity={0.85} />
            <g clipPath={`url(#${id}-above)`}>
              <circle cx={sunX} cy={sunY} r={sunR} fill={sunC} stroke={INK} strokeWidth={4} />
              <circle cx={sunX} cy={sunY} r={sunR * 0.78} fill="none" stroke="#7a1a0a" strokeWidth={2.4} strokeDasharray="2 9" />
              {[0.2, 0.4, 0.58].map((k, i) => <rect key={i} x={sunX - sunR} y={sunY - sunR * k} width={sunR * 2} height={7 + i * 3} fill={mix(sunC, '#3a0a04', 0.55)} opacity={0.5} />)}
            </g>
          </L>
          <L d={0.15} pan={pan}>
            {[{x: 300, y: 190, s: 1.5}, {x: 860, y: 120, s: 1.1}, {x: 1600, y: 300, s: 1.4}, {x: 1000, y: 380, s: 1.2}].map((k, i) => <PaperCloud key={i} x={k.x + t * 0.1} y={k.y} s={k.s} col={cloudCol} edge={mix(T.sky[2], '#000000', 0.3)} seed={`rk${i}`} />)}
            {Array.from({length: 6}, (_, i) => { const x = ((random(`vx${i}`) * W + t * (0.8 + i * 0.2)) % (W + 160)) - 80, y = 170 + random(`vy${i}`) * 230 + Math.sin(t / 14 + i) * 14, f = Math.sin(t / 6 + i) * 4; return <path key={i} transform={`translate(${x} ${y})`} d={`M -22 ${-8 + f} Q -8 ${-2 + f} 0 6 Q 8 ${-2 - f} 22 ${-8 - f} Q 8 ${-8 - f} 0 0 Q -8 ${-8 + f} -22 ${-8 + f} Z`} fill="#0a0504" opacity={0.8} />; })}
          </L>
          {/* Lanka's towers on the horizon, glowing, with smoke columns leaning in the wind */}
          <L d={0.2} pan={pan}>
            <g opacity={0.9}><Lanka t={t} x={sunX - 80} y={hy + 6} s={0.78} /></g>
            <g style={{mixBlendMode: 'screen'}}><ellipse cx={sunX - 80} cy={hy - 40} rx={420} ry={90} fill={`url(#${id}-sun)`} opacity={0.5} /></g>
            {[{x: 880, s: 'rs1'}, {x: 1130, s: 'rs2'}, {x: 1470, s: 'rs3'}, {x: 1700, s: 'rs4'}].map((k) => <Smoke key={k.s} c={c} x={k.x} y={hy - 20} seed={k.s} n={6} h={340} drift={110} col={smokeCol} life={230} />)}
          </L>
          <L d={0.3} pan={pan}><Hills y={hy + 4} c={mix(T.hill[0], '#3a2418', 0.4)} seed="rh" amp={26} line={mix('#8a6232', '#000000', 0.3)} /></L>
          {/* ground and cracks */}
          <L d={0.5} pan={pan}>
            <rect x={-200} y={hy + 6} width={W + 400} height={H - hy + 40} fill={`url(#${id}-gr)`} />
            <line x1={-200} x2={W + 200} y1={hy + 6} y2={hy + 6} stroke={gold} strokeWidth={2.5} opacity={0.35} />
            {Array.from({length: 16}, (_, i) => { const x0 = random(`ck${i}`) * W, y0 = hy + 30 + random(`cl${i}`) * 80; return <path key={i} d={`M ${x0} ${y0} l ${(x0 - sunX) * 0.18} 90 l ${(random(`cm${i}`) - 0.5) * 80} 110 l ${(x0 - sunX) * 0.2} 160`} fill="none" stroke={INK} strokeWidth={2.4 + i % 3} opacity={0.5} strokeLinecap="round" />; })}
            {Array.from({length: 8}, (_, i) => { const x = random(`am${i}`) * W, y = hy + 80 + random(`an${i}`) * 300; return <ellipse key={i} cx={x} cy={y} rx={160 + random(`ao${i}`) * 140} ry={14 + random(`ap${i}`) * 10} fill={ash} opacity={0.32} />; })}
          </L>
          {/* Authentic traditional Indian shadow-puppet trees framing the wings */}
          <L d={0.55} pan={pan}>
            <ShadowTree x={220} y={hy + 180} s={0.92} col={mix('#24150e', T.hill[0], 0.35)} gold={gold} />
            <ShadowTree x={1740} y={hy + 170} s={0.76} col={mix('#24150e', T.hill[0], 0.35)} gold={gold} />
          </L>
          {/* debris: wheels, spears, shields, fallen banners, arrows */}
          <L d={0.7} pan={pan}>
            <BrokenWheel x={640} y={hy + 250} s={1.0} a={-12} col={wood} />
            <BrokenWheel x={1560} y={hy + 230} s={0.9} a={18} col={wood} />
            {[{x: 300, y: hy + 300, a: -64}, {x: 1280, y: hy + 340, a: 70}, {x: 1750, y: hy + 300, a: -30}].map((k, i) => <Spear key={i} x={k.x} y={k.y} a={k.a} s={0.9} />)}
            {[{x: 760, y: hy + 330}, {x: 1420, y: hy + 300}].map((k, i) => <g key={i} transform={`translate(${k.x} ${k.y}) scale(1 0.34)`}><circle r={54} fill={mix('#6a2a1a', T.hill[0], 0.3)} stroke={INK} strokeWidth={5} /><circle r={16} fill={GOLD_D} stroke={INK} strokeWidth={3.5} /><circle r={40} fill="none" stroke={gold} strokeWidth={2.4} strokeDasharray="2 7" /></g>)}
            {/* fallen banners on the ground */}
            {[{x: 140, y: hy + 330, a: -6, col: '#9a2a22'}, {x: 1540, y: hy + 390, a: 4, col: '#b5652a'}].map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`}>
                <line x1={0} y1={0} x2={260} y2={8} stroke={INK} strokeWidth={11} strokeLinecap="round" /><line x1={0} y1={0} x2={260} y2={8} stroke="#5a3a1c" strokeWidth={6} strokeLinecap="round" />
                <path d="M 20 -2 L 110 -22 L 96 14 L 26 12 Z" fill={b.col} stroke={INK} strokeWidth={3.5} />
                <circle cx={60} cy={-2} r={9} fill={gold} stroke={INK} strokeWidth={2.5} />
              </g>
            ))}
            {Array.from({length: 9}, (_, i) => { const x = random(`ar${i}`) * W, y = hy + 260 + random(`as${i}`) * 200, a = (random(`at${i}`) - 0.5) * 110; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><line y2={-90} stroke="#8a6a3a" strokeWidth={4} /><path d="M -7 -90 L 0 -70 L 7 -90 L 0 -82 Z" fill={i % 2 ? '#c2372b' : '#f4ecd8'} stroke={INK} strokeWidth={1.5} /></g>; })}
          </L>
          {/* standing banners hanging still (dhvaja): no wind, t is frozen */}
          <L d={0.45} pan={pan}>
            <Flag x={760} y={hy + 150} t={0} s={1.1} ph={0} />
            <Flag x={1180} y={hy + 160} t={0} s={1.0} ph={2} />
            <Flag x={1700} y={hy + 150} t={0} s={1.2} ph={4} />
          </L>
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.4} pan={pan}><ellipse cx={sunX} cy={hy + 220} rx={760} ry={120} fill={`url(#${id}-sun)`} opacity={0.3 + 0.1 * dark} /></L>
          </g>
          <Rays c={c} xs={[0.55, 0.66, 0.78]} spread={240} />
        </g>
      )}
      {c.front && (
        <g>
          {/* low mist/ash over the field (grief = more) */}
          <g filter={`url(#${id}-blur)`}>
            {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={((random(`rz${i}`) * W + t * (0.3 + i * 0.1)) % (W + 700)) - 350} cy={hy + 220 + i * 50} rx={420} ry={34} fill={grief ? '#9aa8c8' : '#8a7a6a'} opacity={grief ? 0.16 : 0.1} />)}
          </g>
          {/* ash and cinders drifting */}
          <g>
            {Array.from({length: 46}, (_, i) => {
              const r1 = random(`fa${i}`), r2 = random(`fb${i}`), r3 = random(`fc${i}`);
              const x = ((r1 * W + t * (0.5 + r3) + Math.sin(t / 30 + i) * 20) % (W + 100)) - 50, y = ((r2 * H + t * (0.35 + r3 * 0.5)) % (H + 80)) - 40;
              return <circle key={i} cx={x} cy={y} r={1.6 + r3 * 3} fill={r3 > 0.8 ? '#ff7a3a' : '#bcb6ae'} opacity={r3 > 0.8 ? 0.7 : 0.45} />;
            })}
          </g>
          <L d={1.2} pan={pan}>
            <BrokenWheel x={190} y={1040} s={1.7} a={-20} col={wood} />
            <g transform="translate(1810 1076)"><line y1={0} y2={-600} stroke={INK} strokeWidth={18} /><line y1={0} y2={-600} stroke="#5a3a1c" strokeWidth={11} /><path d="M 6 -590 L 150 -574 Q 124 -520 150 -460 L 6 -440 Z" fill="#9a2a22" stroke={INK} strokeWidth={4} /><circle cx={70} cy={-516} r={22} fill={gold} stroke={INK} strokeWidth={3} /><circle cy={-606} r={14} fill={GOLD_D} stroke={INK} strokeWidth={3} /></g>
          </L>
          <Veil c={c} dust={30} />
        </g>
      )}
    </g>
  );
};

// ---------- 9. CHITA: sandalwood pyre at dawn, mist, torches, mourners' terrace ----------
export const CHITA_PYRE = {x: 960, y: 820};            // foot of the pyre
export const CHITA_BODY = {x: 960, y: 618};            // top bed where the body lies (lay a prone figure here)
export const CHITA_VIBHISHANA = {x: 1230, y: 975, s: 1.15};   // stands in front, hands joined, facing the pyre
export const CHITA_MOURNERS = [
  {x: 200, y: 880, s: 0.85}, {x: 330, y: 900, s: 0.9}, {x: 470, y: 880, s: 0.85}, {x: 590, y: 905, s: 0.9},
  {x: 1330, y: 905, s: 0.9}, {x: 1450, y: 880, s: 0.85}, {x: 1590, y: 900, s: 0.9}, {x: 1720, y: 880, s: 0.85},
  {x: 270, y: 800, s: 0.68}, {x: 420, y: 805, s: 0.66}, {x: 1500, y: 805, s: 0.66}, {x: 1650, y: 800, s: 0.68},
];

export const Chita: React.FC<PlaceProps & {lit?: number}> = (props) => {
  const c = ctx(props, 'chita');
  const lit = props.lit ?? 0.2;                         // 0 = unlit, ~0.2 = first small flames (default), 1 = tall straight gold flame (14.03)
  const {T, id, t, pan, dark} = c;
  const px = CHITA_PYRE.x, py = CHITA_PYRE.y;
  const gold = mix(GOLD, T.glow, 0.15), goldD = mix(GOLD_D, '#000000', 0.2);
  const logC = mix('#a86a3a', T.sky[1], 0.2), logD = mix('#5a3418', T.sky[2], 0.3), ringC = mix('#d8a468', T.glow, 0.15);
  const floorT = mix(T.ground[0], '#000000', 0.2), floorB = mix(T.ground[1], '#000000', 0.35);
  const white = mix('#f4ecd8', T.glow, 0.2);
  const stone = mix('#8a7a68', T.hill[0], 0.45);
  const rows = [{n: 11, y: 0, w: 52}, {n: 10, y: -50, w: 52}, {n: 9, y: -98, w: 52}, {n: 8, y: -144, w: 52}, {n: 7, y: -188, w: 52}];
  return (
    <g>
      <PlaceDefs c={c} />
      <defs>
        <linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={floorT} /><stop offset="100%" stopColor={floorB} /></linearGradient>
      </defs>
      {c.back && (
        <g>
          <L d={0.04} pan={pan}><rect x={-150} y={-20} width={W + 300} height={720} fill={`url(#${id}-sky)`} /><Stars c={c} y1={340} /></L>
          <L d={0.08} pan={pan}><Disc c={c} x={1480} y={250} r={58} /></L>
          <L d={0.14} pan={pan}>
            {[{x: 300, y: 170, s: 1.3}, {x: 960, y: 110, s: 1.0}, {x: 1700, y: 330, s: 1.2}].map((k, i) => <PaperCloud key={i} x={k.x + t * 0.1} y={k.y} s={k.s} col={mix(T.sky[1], T.glow, 0.2)} edge={mix(T.sky[2], '#000000', 0.3)} seed={`cc${i}`} />)}
          </L>
          <L d={0.22} pan={pan}>
            <g opacity={0.55}><Lanka t={t} x={620} y={640} s={0.6} /></g>
            <Hills y={650} c={mix(T.hill[0], T.sky[1], 0.35)} seed="ch" amp={34} line={mix('#8a6232', '#000000', 0.3)} />
          </L>
          {/* terrace floor, steps, mourners' marks */}
          <L d={0.5} pan={pan}>
            <rect x={-200} y={690} width={W + 400} height={H - 690 + 40} fill={`url(#${id}-fl)`} />
            <line x1={-200} x2={W + 200} y1={690} y2={690} stroke={goldD} strokeWidth={3} opacity={0.6} />
            {Array.from({length: 8}, (_, k) => <line key={k} x1={-200} x2={W + 200} y1={706 + Math.pow(k / 7, 1.6) * 360} y2={706 + Math.pow(k / 7, 1.6) * 360} stroke={goldD} strokeWidth={1.5} opacity={0.35} />)}
            {Array.from({length: 21}, (_, k) => <line key={k} x1={px + (k - 10) * 70} y1={690} x2={px + (k - 10) * 230} y2={H + 20} stroke={goldD} strokeWidth={1.4} opacity={0.28} />)}
            {[{x1: 60, x2: 700}, {x1: 1220, x2: 1860}].map((t0, i) => <g key={i}><path d={`M ${t0.x1} 780 L ${t0.x2} 780 L ${t0.x2 + 60} 950 L ${t0.x1 - 60} 950 Z`} fill={white} opacity={0.14} stroke={gold} strokeWidth={2.4} strokeDasharray="2 10" strokeLinecap="round" /></g>)}
            {/* rangoli square round the pyre, ghee lines */}
            {[{rx: 500, ry: 130}, {rx: 430, ry: 108}].map((e, i) => <path key={i} d={`M ${px} ${py + 40 - e.ry} L ${px + e.rx} ${py + 40} L ${px} ${py + 40 + e.ry} L ${px - e.rx} ${py + 40} Z`} fill="none" stroke={gold} strokeWidth={i ? 2.5 : 4} strokeDasharray={i ? '2 9' : undefined} strokeLinecap="round" opacity={0.7} />)}
          </L>
          {/* white banners and marigold garland between poles */}
          <L d={0.55} pan={pan}>
            {[330, 1590].map((x, i) => <g key={x} transform={`translate(${x} 760)`}><line y1={0} y2={-420} stroke={INK} strokeWidth={13} strokeLinecap="round" /><line y1={0} y2={-420} stroke="#6a4a2a" strokeWidth={8} strokeLinecap="round" /><circle cy={-426} r={11} fill={goldD} stroke={INK} strokeWidth={3} /><path d={`M 6 -410 L ${i ? -110 : 110} -392 Q ${i ? -90 : 90} -340 ${i ? -110 : 110} -290 L 6 -280 Z`} fill={white} stroke={INK} strokeWidth={3.5} /><line x1={i ? -10 : 10} y1={-380} x2={i ? -96 : 96} y2={-372} stroke={gold} strokeWidth={3} strokeDasharray="2 7" /></g>)}
            <path d="M 330 360 Q 960 560 1590 360" fill="none" stroke="#e8861a" strokeWidth={14} strokeDasharray="1 12" strokeLinecap="round" />
            <path d="M 330 366 Q 960 566 1590 366" fill="none" stroke="#ffd04a" strokeWidth={8} strokeDasharray="1 15" strokeLinecap="round" />
          </L>
          {/* the pyre: stacked sandalwood log ends, white-cloth bed on top, garlands, incense, ghee pots, kalash */}
          <L d={0.62} pan={pan}>
            <ellipse cx={px} cy={py + 20} rx={330} ry={36} fill={mix('#000000', T.ground[1], 0.5)} opacity={0.5} />
            <rect x={px - 300} y={py - 4} width={600} height={24} fill={stone} stroke={INK} strokeWidth={4} />
            {rows.map((r, ri) => Array.from({length: r.n}, (_, k) => {
              const x = px - (r.n - 1) * r.w / 2 + k * r.w, y = py - 22 + r.y;
              return <g key={`${ri}-${k}`}><circle cx={x} cy={y} r={27} fill={ri % 2 ? logC : mix(logC, '#000000', 0.12)} stroke={INK} strokeWidth={3.5} /><circle cx={x} cy={y} r={19} fill="none" stroke={ringC} strokeWidth={2} opacity={0.8} /><circle cx={x} cy={y} r={10} fill="none" stroke={logD} strokeWidth={2} /><circle cx={x} cy={y} r={3.4} fill={logD} /></g>;
            }))}
            <path d={`M ${px - 270} ${py - 214} L ${px + 270} ${py - 214} L ${px + 250} ${py - 196} L ${px - 250} ${py - 196} Z`} fill={white} stroke={INK} strokeWidth={4} />
            <path d={`M ${px - 262} ${py - 206} L ${px + 262} ${py - 206}`} stroke={gold} strokeWidth={3} strokeDasharray="2 8" />
            {Array.from({length: 18}, (_, k) => <circle key={k} cx={px - 255 + k * 30} cy={py - 215 + Math.sin(k * 1.9) * 2} r={6.5} fill={k % 3 ? '#ff9a1a' : '#ffd04a'} stroke={INK} strokeWidth={1.4} />)}
            <path d={`M ${px - 300} ${py - 70} Q ${px} ${py - 18} ${px + 300} ${py - 70}`} fill="none" stroke="#e8861a" strokeWidth={13} strokeDasharray="1 12" strokeLinecap="round" />
            {/* flames: lit 0..1 */}
            {lit > 0.05 && [{x: -200, s: 0.7}, {x: -100, s: 1.0}, {x: 0, s: 1.1}, {x: 110, s: 0.9}, {x: 210, s: 0.7}].map((f, i) => <Fire key={i} x={px + f.x} y={py - 30 - (lit > 0.7 ? 60 : 0)} s={f.s * (0.6 + lit * 1.5)} t={t} ph={i * 2} />)}
            {lit > 0.55 && <Fire x={px} y={py - 224} s={lit * 4.6} t={t} ph={5} />}
            {[px - 400, px + 400].map((x, i) => <g key={x} transform={`translate(${x} ${py + 14})`}><path d="M -30 0 Q -40 -44 -18 -70 L 18 -70 Q 40 -44 30 0 Z" fill={mix('#c9953a', T.glow, 0.1)} stroke={INK} strokeWidth={4} /><path d="M -22 -70 L 0 -118 L 22 -70 Z" fill="#3f8a3a" stroke={INK} strokeWidth={3} /><circle cy={-126} r={15} fill="#e8a02a" stroke={INK} strokeWidth={3} /></g>)}
            {/* incense sticks planted in a banana stem */}
            <g transform={`translate(${px - 520} ${py + 30})`}><rect x={-20} y={-34} width={40} height={36} rx={8} fill="#8aa05a" stroke={INK} strokeWidth={3.5} />{[-12, 0, 12].map((x) => <line key={x} x1={x} y1={-34} x2={x * 1.4} y2={-110} stroke="#6a3a1a" strokeWidth={3} />)}{[-12, 0, 12].map((x) => <circle key={x} cx={x * 1.4} cy={-110} r={3} fill="#ff6a2a" />)}</g>
          </L>
          <g style={{mixBlendMode: 'screen'}}>
            <L d={0.62} pan={pan}>
              <Pool c={c} x={px} y={py - 80} r={360 + lit * 260} ry={220 + lit * 140} ph={1} k={0.5 + lit * 0.6} />
              <Pool c={c} x={560} y={760} r={170} ph={2} />
              <Pool c={c} x={1360} y={760} r={170} ph={4} />
            </L>
          </g>
          {/* torches on the terrace */}
          <L d={0.75} pan={pan}>
            <Torch c={c} x={620} y={800} h={240} s={0.9} ph={1} />
            <Torch c={c} x={1300} y={800} h={240} s={0.9} ph={3} />
          </L>
          <Rays c={c} xs={[0.3, 0.55, 0.8]} spread={220} />
        </g>
      )}
      {c.front && (
        <g>
          <L d={0.62} pan={pan}>
            <Smoke c={c} x={px} y={py - 230} seed="ck1" n={8} h={420} drift={60} col={dark > 0.4 ? '#4a4a50' : '#c8c0b4'} life={200} />
            <Sparks c={c} x={px} y={py - 230} seed="ck2" n={14 + Math.round(lit * 14)} h={300 + lit * 200} w={150} />
            <Smoke c={c} x={px - 520} y={py - 140} seed="ck3" n={3} h={160} drift={20} col="#d8d0c0" life={220} />
          </L>
          {/* mist over the ghat */}
          <g filter={`url(#${id}-blur)`}>
            {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={((random(`cz${i}`) * W + t * (0.3 + i * 0.1)) % (W + 700)) - 350} cy={760 + i * 46} rx={420} ry={34} fill="#b8c4dc" opacity={0.15} />)}
          </g>
          <L d={1.1} pan={pan}>
            <Torch c={c} x={140} y={1012} h={390} s={1.0} ph={2} />
            <Torch c={c} x={1790} y={1012} h={390} s={1.0} ph={5} />
            {[{x: 520, y: 1034}, {x: 1420, y: 1030}].map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y})`}><path d="M -26 0 Q -28 24 0 26 Q 28 24 26 0 Z" fill={mix('#c9953a', T.glow, 0.1)} stroke={INK} strokeWidth={3.5} /><ellipse rx={26} ry={7} fill={i ? '#f4ecd8' : '#ffd04a'} stroke={INK} strokeWidth={2.5} /></g>)}
          </L>
          <Veil c={c} dust={50} />
        </g>
      )}
    </g>
  );
};

export const PLACES = {sabha: LankaSabha, camp: ShoreCamp, dusk: SeaDusk, council: RamaCouncil, yajna: Yajnashala, dovetree: DoveTree, nikumbhila: Nikumbhila, ranbhoomi: Ranbhoomi, chita: Chita};
export type PlaceId = keyof typeof PLACES;
