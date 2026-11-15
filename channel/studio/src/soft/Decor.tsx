import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {rand} from '../stage/theme';

// Traditional decor for the soft style (owner, 2026-11-15). Opt-in through `fx.decor` (see Fx.tsx and FX-README.md).
// Our own generic shapes: flat fills, rounded, no outlines, kept low in alpha so the puppets stay the focus.
// Everything is drawn in SCREEN pixels (width x height of the composition), `u` = 1 on both 1920x1080 and 1080x1920.
// Pieces sit at the frame edges and floor, never over the middle where faces are. Back pieces are drawn behind the puppets.

export type DecorName = 'arches' | 'pillars' | 'toran' | 'diyas' | 'rangoli' | 'bells' | 'smoke' | 'frame' | 'lotus' | 'feather';
export type DecorCfg = {items: DecorName[]; alpha?: number; tint?: string};
type P = {alpha?: number; tint?: string};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixc = (a: string, b: string, k: number) => { const x = hexRgb(a), y = hexRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const useU = () => { const {width: W, height: H} = useVideoConfig(); return {W, H, u: Math.min(W, H) / 1080, land: W > H}; };
const GOLD = '#e7b24c', PLUM = '#2a1640', MAROON = '#5a1a3a', STONE = '#5a2a3a', STONE_DK = '#3e1a2c';

// A small flickering flame with its origin at the base. s = size in px (height).
const Flame: React.FC<{x: number; y: number; s: number; f: number; ph: number}> = ({x, y, s, f, ph}) => {
  const fl = 1 + 0.13 * Math.sin(f / 3.1 + ph * 9) + 0.07 * Math.sin(f / 1.7 + ph * 5), sw = Math.sin(f / 7 + ph * 3) * s * 0.06;
  return (
    <g transform={`translate(${(x + sw).toFixed(1)} ${y.toFixed(1)}) scale(${s / 24} ${(s / 24) * fl})`}>
      <path d="M0 0 C-7 -5 -6 -15 0 -26 C6 -15 7 -5 0 0 Z" fill="#ffb84a" />
      <path d="M0 -1 C-3.4 -4 -3 -10 0 -16 C3 -10 3.4 -4 0 -1 Z" fill="#fff2c4" />
    </g>
  );
};
const Diya: React.FC<{x: number; y: number; r: number; f: number; ph: number}> = ({x, y, r, f, ph}) => (
  <g>
    <path d={`M${x - r} ${y - r * 0.15} Q${x - r * 0.8} ${y + r * 0.7} ${x} ${y + r * 0.72} Q${x + r * 0.8} ${y + r * 0.7} ${x + r} ${y - r * 0.15} Z`} fill="#c8602a" />
    <path d={`M${x} ${y - r * 0.15} L${x + r} ${y - r * 0.15} Q${x + r * 0.8} ${y + r * 0.7} ${x} ${y + r * 0.72} Z`} fill="#a84a1c" opacity={0.7} />
    <ellipse cx={x} cy={y - r * 0.15} rx={r} ry={r * 0.22} fill="#e07a34" />
    <Flame x={x} y={y - r * 0.22} s={r * 1.9} f={f} ph={ph} />
  </g>
);

// ---------------------------------------------------------------------------------------------------------------------
// TempleArches: three nested, layered arches (plum, gold, maroon bands) with dotted carving and a warm glow inside. Springs from the floor.
const archD = (cx: number, baseY: number, a: number, topY: number) => {
  const sy = topY + a * 0.95;
  return `M${cx - a} ${baseY} L${cx - a} ${sy} C${cx - a} ${sy - a * 0.75} ${cx - a * 0.3} ${topY + a * 0.3} ${cx} ${topY} C${cx + a * 0.3} ${topY + a * 0.3} ${cx + a} ${sy - a * 0.75} ${cx + a} ${sy} L${cx + a} ${baseY} Z`;
};
export const TempleArches: React.FC<P> = ({alpha = 1, tint = GOLD}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame();
  const cx = W / 2, baseY = H * 1.02, a0 = (land ? W * 0.34 : W * 0.5), top0 = H * 0.035, ds = 30 * u;
  const A = (i: number) => archD(cx, baseY, a0 - i * ds, top0 + i * ds * 1.1);
  const band = (i: number) => `${A(i)} ${A(i + 1)}`;
  // dots on the middle of the gold band
  const am = a0 - 1.5 * ds, tm = top0 + 1.5 * ds * 1.1, sy = tm + am * 0.95;
  const dots: [number, number][] = [];
  const cub = (t: number, p: number[][]) => { const m = 1 - t; return [0, 1].map((k) => m * m * m * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t * t * t * p[3][k]); };
  const curve = [[cx - am, sy], [cx - am, sy - am * 0.75], [cx - am * 0.3, tm + am * 0.3], [cx, tm]];
  for (let i = 0; i <= 16; i++) { const p = cub(i / 16, curve); dots.push([p[0], p[1]], [2 * cx - p[0], p[1]]); }
  for (let y = sy + 34 * u; y < H; y += 34 * u) dots.push([cx - am, y], [cx + am, y]);
  const breath = 0.85 + 0.15 * Math.sin(f / 38);
  return (
    <g opacity={alpha}>
      <defs><radialGradient id="fxd-arch" cx="0.5" cy="0.62" r="0.62"><stop offset="0" stopColor="#ffc878" stopOpacity={0.34} /><stop offset="0.6" stopColor="#ff9a4a" stopOpacity={0.12} /><stop offset="1" stopColor="#ff9a4a" stopOpacity={0} /></radialGradient></defs>
      <path d={A(3)} fill="url(#fxd-arch)" opacity={breath} />
      <path d={band(0)} fill={PLUM} fillRule="evenodd" opacity={0.5} />
      <path d={band(1)} fill={tint} fillRule="evenodd" opacity={0.42} />
      <path d={band(2)} fill={MAROON} fillRule="evenodd" opacity={0.48} />
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2 * u} fill="#fff1c4" opacity={0.5} />)}
      <circle cx={cx} cy={top0 + 1.5 * ds * 1.1} r={9 * u} fill="#fff1c4" opacity={0.55} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// CarvedPillars: a pillar at each side with diamond carving, bands, a tiered capital, and a small brass diya stand beside it.
export const CarvedPillars: React.FC<P> = ({alpha = 1, tint = GOLD}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame();
  const pw = (land ? 118 : 96) * u, xs = [(land ? 0.065 : 0.055) * W, W - (land ? 0.065 : 0.055) * W];
  const top = H * 0.17, bot = H * 0.9;
  return (
    <g opacity={alpha}>
      <defs><radialGradient id="fxd-pool"><stop offset="0" stopColor="#ffc46a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffc46a" stopOpacity={0} /></radialGradient></defs>
      {xs.map((x, k) => {
        const inner = k === 0 ? 1 : -1;     // direction towards the middle of the frame
        const sx = x + inner * (pw * 0.5 + 66 * u), sTop = H * 0.76;
        const diamonds: React.ReactNode[] = [];
        for (let y = top + 50 * u, i = 0; y < bot - 60 * u; y += 62 * u, i++) {
          const w = pw * 0.3;
          diamonds.push(<path key={i} d={`M${x} ${y - 24 * u} L${x + w} ${y} L${x} ${y + 24 * u} L${x - w} ${y} Z`} fill={tint} opacity={0.42} />, <circle key={'c' + i} cx={x} cy={y} r={4.5 * u} fill="#fff1c4" opacity={0.5} />);
        }
        return (
          <g key={k}>
            <rect x={x - pw * 0.42} y={top} width={pw * 0.84} height={bot - top} rx={pw * 0.14} fill={STONE} opacity={0.72} />
            <rect x={x + pw * 0.1} y={top} width={pw * 0.32} height={bot - top} rx={pw * 0.14} fill={STONE_DK} opacity={0.5} />
            {diamonds}
            {[0.34, 0.7].map((q, i) => <rect key={i} x={x - pw * 0.5} y={top + (bot - top) * q} width={pw} height={16 * u} rx={8 * u} fill={tint} opacity={0.5} />)}
            {[[1.5, 14], [1.22, 16], [0.96, 14]].map(([w, h], i) => <rect key={i} x={x - (pw * w) / 2} y={top - 30 * u - i * 24 * u + 0} width={pw * w} height={h * u + 8 * u} rx={10 * u} fill={i === 1 ? tint : STONE} opacity={i === 1 ? 0.5 : 0.74} />)}
            <circle cx={x - pw * 0.8} cy={top - 22 * u} r={14 * u} fill={tint} opacity={0.5} /><circle cx={x + pw * 0.8} cy={top - 22 * u} r={14 * u} fill={tint} opacity={0.5} />
            <rect x={x - pw * 0.62} y={bot} width={pw * 1.24} height={32 * u} rx={12 * u} fill={STONE} opacity={0.78} />
            <rect x={x - pw * 0.72} y={bot + 24 * u} width={pw * 1.44} height={26 * u} rx={12 * u} fill={STONE_DK} opacity={0.7} />
            {/* brass diya stand */}
            <ellipse cx={sx} cy={sTop + 40 * u} rx={90 * u} ry={26 * u} fill="url(#fxd-pool)" style={{mixBlendMode: 'screen'}} opacity={0.8} />
            <rect x={sx - 5 * u} y={sTop + 18 * u} width={10 * u} height={H * 0.9 - sTop - 12 * u} rx={5 * u} fill="#c99432" opacity={0.85} />
            <ellipse cx={sx} cy={H * 0.9 + 10 * u} rx={26 * u} ry={8 * u} fill="#c99432" opacity={0.85} />
            <Diya x={sx} y={sTop + 12 * u} r={17 * u} f={f} ph={k + 1} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// MarigoldToran: swags of marigold circles hung across the top, swaying a little, with a hanging strand at each join.
export const MarigoldToran: React.FC<P> = ({alpha = 1}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame();
  const n = land ? 3 : 2, r = (land ? 11 : 10.5) * u, sag = (land ? 0.085 : 0.05) * H;
  const COL = ['#f59a1e', '#fbbf24', '#f07a1a', '#fbbf24'];
  const out: React.ReactNode[] = [];
  for (let s = 0; s < n; s++) {
    const x0 = (s / n) * W - 6 * u, x1 = ((s + 1) / n) * W + 6 * u, sway = Math.sin(f / 54 + s * 1.7) * 0.012 * H;
    const py = 2 * (sag + sway) + 10 * u;
    const bz = (t: number): [number, number] => { const m = 1 - t; return [m * m * x0 + 2 * m * t * ((x0 + x1) / 2 + Math.sin(f / 70 + s) * 8 * u) + t * t * x1, m * m * -10 * u + 2 * m * t * py + t * t * -10 * u]; };
    const chord = x1 - x0, m = Math.round((chord * 1.12) / (r * 1.75));
    const d = Array.from({length: 21}).map((_, i) => bz(i / 20)).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
    out.push(<path key={'s' + s} d={d} fill="none" stroke="#3a8a50" strokeWidth={3 * u} strokeLinecap="round" opacity={0.8} />);
    for (let i = 0; i <= m; i++) {
      const [x, y] = bz(i / m), c = COL[(i + s) % 4], rr = r * (0.9 + rand(s * 40 + i) * 0.2);
      if (i % 4 === 2) out.push(<ellipse key={`l${s}-${i}`} cx={x} cy={y + rr * 0.9} rx={rr * 0.5} ry={rr * 1.1} fill="#4aa860" transform={`rotate(${20 - rand(i + s) * 40} ${x.toFixed(1)} ${y.toFixed(1)})`} opacity={0.9} />);
      out.push(<g key={`m${s}-${i}`}><circle cx={x} cy={y} r={rr} fill={c} /><circle cx={x - rr * 0.1} cy={y - rr * 0.1} r={rr * 0.58} fill="#ffd870" opacity={0.85} /><circle cx={x} cy={y} r={rr * 0.2} fill="#c8601a" opacity={0.7} /></g>);
    }
    if (s < n - 1) {   // hanging strand at the join
      const jx = x1 - 6 * u, sw2 = Math.sin(f / 40 + s) * 4 * u;
      out.push(<g key={'j' + s}><line x1={jx} y1={0} x2={jx + sw2} y2={sag * 0.7} stroke="#3a8a50" strokeWidth={2.4 * u} opacity={0.8} />
        {[0, 1, 2].map((i) => <circle key={i} cx={jx + sw2 * (i + 1) / 3} cy={sag * 0.2 + i * r * 1.8} r={r * (1 - i * 0.12)} fill={COL[i]} />)}
        <path d={`M${jx + sw2} ${sag * 0.2 + 3 * r * 1.8} q${r * 0.9} ${r * 1.4} 0 ${r * 2.4} q${-r * 0.9} ${-r * 1.0} 0 ${-r * 2.4} Z`} fill="#e7b24c" /></g>);
    }
  }
  return <g opacity={alpha}>{out}</g>;
};

// ---------------------------------------------------------------------------------------------------------------------
// DiyaRow: small lamps along the floor, flames flickering, a soft light pool under each.
export const DiyaRow: React.FC<P & {n?: number; y?: number}> = ({alpha = 1, n, y}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame();
  const count = n ?? (land ? 8 : 5), yy = (y ?? (land ? 0.835 : 0.8)) * H;
  return (
    <g opacity={alpha}>
      <defs><radialGradient id="fxd-dpool"><stop offset="0" stopColor="#ffc46a" stopOpacity={0.5} /><stop offset="1" stopColor="#ffc46a" stopOpacity={0} /></radialGradient></defs>
      {Array.from({length: count}).map((_, i) => {
        const x = W * (0.07 + (0.86 * i) / (count - 1)), yo = yy + Math.sin(i * 1.9) * 14 * u, fl = 0.8 + 0.2 * Math.sin(f / 3.4 + i * 2.1);
        return (
          <g key={i}>
            <ellipse cx={x} cy={yo + 12 * u} rx={86 * u} ry={22 * u} fill="url(#fxd-dpool)" opacity={fl} style={{mixBlendMode: 'screen'}} />
            <Diya x={x} y={yo} r={15 * u} f={f} ph={i + 1} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// RangoliBorder: a strip along the bottom edge of lotus, paisley and diamond motifs on a dark band, with a dotted top line.
export const RangoliBorder: React.FC<P> = ({alpha = 1, tint = GOLD}) => {
  const {W, H, u, land} = useU();
  const h = (land ? 60 : 84) * u, y0 = H - h, tw = h * 1.9, cnt = Math.ceil(W / tw) + 1, cy = y0 + h * 0.55;
  const petals = Array.from({length: 8});
  return (
    <g opacity={alpha}>
      <defs>
        <g id="fxd-lotus">
          {petals.map((_, i) => <ellipse key={'o' + i} cx={h * 0.2} cy={0} rx={h * 0.2} ry={h * 0.07} fill="#e0607a" transform={`rotate(${i * 45})`} />)}
          {petals.map((_, i) => <ellipse key={'i' + i} cx={h * 0.1} cy={0} rx={h * 0.1} ry={h * 0.045} fill={tint} transform={`rotate(${i * 45 + 22.5})`} />)}
          <circle r={h * 0.07} fill="#fff1c4" />
        </g>
        <g id="fxd-paisley">
          <path d={`M${-h * 0.14} ${h * 0.2} C${-h * 0.3} ${-h * 0.02} ${-h * 0.04} ${-h * 0.28} ${h * 0.1} ${-h * 0.22} C${h * 0.2} ${-h * 0.14} ${h * 0.12} ${-h * 0.02} ${h * 0.04} ${-h * 0.04} C${h * 0.2} ${h * 0.1} ${h * 0.1} ${h * 0.22} ${-h * 0.14} ${h * 0.2} Z`} fill="#2fb0a0" />
          <circle cx={-h * 0.02} cy={h * 0.06} r={h * 0.05} fill={tint} />
        </g>
      </defs>
      <rect x={0} y={y0} width={W} height={h + 4} fill={PLUM} opacity={0.5} />
      <rect x={0} y={y0} width={W} height={5 * u} fill={tint} opacity={0.55} />
      <line x1={0} y1={y0 + 14 * u} x2={W} y2={y0 + 14 * u} stroke="#fff1c4" strokeOpacity={0.5} strokeWidth={3.5 * u} strokeDasharray={`0 ${11 * u}`} strokeLinecap="round" />
      {Array.from({length: cnt}).map((_, i) => {
        const x = i * tw + tw * 0.25;
        return (
          <g key={i}>
            <use href="#fxd-lotus" transform={`translate(${x.toFixed(1)} ${cy.toFixed(1)})`} opacity={0.9} />
            <use href="#fxd-paisley" transform={`translate(${(x + tw * 0.5).toFixed(1)} ${cy.toFixed(1)})`} opacity={0.9} />
            <path d={`M${x + tw * 0.25} ${cy - h * 0.1} l${h * 0.1} ${h * 0.1} l${-h * 0.1} ${h * 0.1} l${-h * 0.1} ${-h * 0.1} Z`} fill={tint} opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// HangingBells: a few gold bells on strings, swinging a little more than the stars.
const Bell: React.FC<{r: number; f: number; ph: number}> = ({r, f, ph}) => {
  const clap = Math.sin(f / 8 + ph * 5) * r * 0.16;
  return (
    <g>
      <circle cx={0} cy={r * 0.1} r={r * 0.28} fill="none" stroke="#c99432" strokeWidth={r * 0.14} />
      <path d={`M${-r * 0.5} ${r * 0.9} C${-r * 0.5} ${r * 0.2} ${-r * 0.3} ${-r * 0.15} 0 ${-r * 0.15} C${r * 0.3} ${-r * 0.15} ${r * 0.5} ${r * 0.2} ${r * 0.5} ${r * 0.9} Q${r * 0.78} ${r * 1.0} ${r * 0.82} ${r * 1.18} L${-r * 0.82} ${r * 1.18} Q${-r * 0.78} ${r * 1.0} ${-r * 0.5} ${r * 0.9} Z`} fill="#e0a82e" />
      <path d={`M${r * 0.08} ${-r * 0.15} C${r * 0.3} ${-r * 0.15} ${r * 0.5} ${r * 0.2} ${r * 0.5} ${r * 0.9} Q${r * 0.78} ${r * 1.0} ${r * 0.82} ${r * 1.18} L${r * 0.1} ${r * 1.18} Z`} fill="#b8801a" opacity={0.6} />
      <rect x={-r * 0.82} y={r * 1.0} width={r * 1.64} height={r * 0.1} rx={r * 0.05} fill="#fff1c4" opacity={0.35} />
      <circle cx={clap} cy={r * 1.28} r={r * 0.13} fill="#b8801a" />
    </g>
  );
};
export const HangingBells: React.FC<P & {n?: number; avoid?: number}> = ({alpha = 1, n, avoid}) => {
  const f = useCurrentFrame();
  const {W, H, u, land} = useU(), count = n ?? (land ? 4 : 3);
  return (
    <g opacity={alpha}>
      {Array.from({length: count}).map((_, i) => {
        let x = ((i + 0.22 + rand(i + 61) * 0.2) / count) * W;
        if (avoid !== undefined && Math.abs(x - avoid) < W * 0.16) x = avoid + (x < avoid ? -1 : 1) * W * 0.16;   // keep strings off the main puppet's head
        const len = H * (0.06 + 0.2 * rand(i + 17)), r = (17 + rand(i + 3) * 8) * u;
        const ang = 3.6 * Math.sin(f / 31 + i * 2.3) + 1.2 * Math.sin(f / 13 + i);
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} -4) rotate(${ang.toFixed(2)})`}>
            <line x1={0} y1={0} x2={0} y2={len} stroke="#ffe2a0" strokeOpacity={0.45} strokeWidth={2 * u} />
            <g transform={`translate(0 ${len + r * 0.1})`}><Bell r={r} f={f} ph={i} /></g>
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// IncenseSmoke: slow rising curls from the side edges, drawn as a few soft wide strokes that fade towards the top.
export const IncenseSmoke: React.FC<P & {xs?: number[]}> = ({alpha = 1, xs}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame(), s = f / 30;
  const sx = (land ? 0.065 : 0.055) * W + ((land ? 118 : 96) * u) / 2 + 66 * u;   // the diya stands beside the pillars
  const X = xs ?? [sx, W - sx];
  const y0 = H * (land ? 0.74 : 0.71), y1 = H * 0.3, N = 18;
  return (
    <g opacity={alpha}>
      <defs><linearGradient id="fxd-smoke" gradientUnits="userSpaceOnUse" x1="0" y1={y0} x2="0" y2={y1}><stop offset="0" stopColor="#e8dcf0" stopOpacity={0.2} /><stop offset="0.7" stopColor="#e8dcf0" stopOpacity={0.08} /><stop offset="1" stopColor="#e8dcf0" stopOpacity={0} /></linearGradient></defs>
      {X.map((x, k) => [0, 1, 2].map((j) => {
        const pts = Array.from({length: N + 1}).map((_, i) => {
          const q = i / N, y = y0 + (y1 - y0) * q;
          const x2 = x + (j - 1) * 9 * u + Math.sin(q * 7 + s * 0.9 + k * 2 + j) * (14 + 52 * q) * u + Math.sin(q * 3 - s * 0.5 + j) * 18 * q * u;
          return `${i ? 'L' : 'M'}${x2.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ');
        return <path key={`${k}${j}`} d={pts} fill="none" stroke="url(#fxd-smoke)" strokeWidth={(5 + j * 4) * u} strokeLinecap="round" strokeLinejoin="round" />;
      }))}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Corner ornament: a fan of lotus petals with a dotted arc, drawn in a 100 x 100 box with the corner at (0,0). Used by OrnamentFrame and the shloka card.
export const CornerFan: React.FC<{color?: string; alpha?: number}> = ({color = GOLD, alpha = 0.6}) => (
  <g opacity={alpha}>
    {[8, 26, 45, 64, 82].map((a, i) => <ellipse key={i} cx={34} cy={0} rx={i === 2 ? 36 : 28} ry={i === 2 ? 6.5 : 5.5} fill={color} transform={`rotate(${a})`} />)}
    <circle r={13} fill={color} />
    {Array.from({length: 9}).map((_, i) => { const a = ((6 + i * 10) * Math.PI) / 180; return <circle key={i} cx={Math.cos(a) * 82} cy={Math.sin(a) * 82} r={2.6} fill="#fff1c4" />; })}
  </g>
);
export const CornerOrnament: React.FC<{size: number; color?: string; alpha?: number; style?: React.CSSProperties}> = ({size, color, alpha, style}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible', ...style}}><CornerFan color={color} alpha={alpha} /></svg>
);

// OrnamentFrame: dotted rail along the frame edge with a lotus fan in each corner.
export const OrnamentFrame: React.FC<P> = ({alpha = 1, tint = GOLD}) => {
  const {W, H, u} = useU(), m = 26 * u, L = 0.95 * u;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, opacity: alpha}}>
      <rect x={m} y={m} width={W - 2 * m} height={H - 2 * m} rx={18 * u} fill="none" stroke={tint} strokeOpacity={0.4} strokeWidth={4 * u} strokeDasharray={`0 ${13 * u}`} strokeLinecap="round" />
      <rect x={m + 12 * u} y={m + 12 * u} width={W - 2 * m - 24 * u} height={H - 2 * m - 24 * u} rx={10 * u} fill="none" stroke={tint} strokeOpacity={0.2} strokeWidth={2 * u} />
      {[[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].map(([x, y, sx, sy], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sx * L} ${sy * L})`}><CornerFan color={tint} alpha={0.55} /></g>
      ))}
    </svg>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// LotusPond accent: a small water patch low in the left corner with two lotuses, lily pads and spreading ripples.
const Lotus: React.FC<{x: number; y: number; s: number; f: number; ph: number}> = ({x, y, s, f, ph}) => {
  const bob = Math.sin(f / 40 + ph) * 3 * s, petal = (a: number, k: number, c: string) => <path key={`${a}${k}`} d={`M0 0 C${-22} ${-14} ${-14} ${-52} 0 ${-62} C14 ${-52} 22 ${-14} 0 0 Z`} fill={c} transform={`rotate(${a})`} />;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <rect x={-3} y={0} width={6} height={40} rx={3} fill="#3a8a50" />
      {[-62, -34, 34, 62].map((a) => petal(a, 0, '#d8587a'))}
      {[-18, 18].map((a) => petal(a, 1, '#ef8aa8'))}
      {petal(0, 2, '#f8b8c8')}
      <ellipse cx={0} cy={-6} rx={11} ry={7} fill="#f6c81c" />
    </g>
  );
};
export const LotusPond: React.FC<P> = ({alpha = 1}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame();
  const x = W * (land ? 0.12 : 0.21), y = H * (land ? 0.87 : 0.775), s = u * (land ? 1 : 0.9);
  return (
    <g opacity={alpha} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={190} ry={44} fill="#2e6aa8" opacity={0.5} />
      <ellipse cx={-10} cy={-6} rx={160} ry={30} fill="#4a8ad0" opacity={0.35} />
      {[0, 1, 2].map((i) => { const q = ((f / 90 + i / 3) % 1); return <ellipse key={i} cx={30} cy={4} rx={30 + q * 140} ry={6 + q * 28} fill="none" stroke="#bfe0ff" strokeOpacity={0.4 * (1 - q)} strokeWidth={3} />; })}
      <ellipse cx={-92} cy={14} rx={60} ry={16} fill="#2f8a5a" /><ellipse cx={-96} cy={11} rx={46} ry={11} fill="#3fa86e" />
      <ellipse cx={104} cy={10} rx={50} ry={14} fill="#2f8a5a" /><ellipse cx={100} cy={7} rx={38} ry={9} fill="#3fa86e" />
      <Lotus x={-14} y={6} s={1} f={f} ph={0} /><Lotus x={52} y={12} s={0.7} f={f} ph={2} />
    </g>
  );
};

// PeacockFeather accent: two feathers rising from the lower right, teal-green body, layered eye, swaying slowly.
const Feather: React.FC<{ang: number; h: number; f: number; ph: number}> = ({ang, h, f, ph}) => {
  const a = ang + Math.sin(f / 70 + ph) * 2.2, ey = -h * 0.92;
  return (
    <g transform={`rotate(${a})`}>
      <path d={`M0 0 Q${h * 0.06} ${-h * 0.5} 0 ${-h * 0.88}`} fill="none" stroke="#b8924a" strokeWidth={h * 0.012} strokeLinecap="round" />
      <path d={`M0 ${-h * 0.3} C${-h * 0.17} ${-h * 0.55} ${-h * 0.15} ${-h * 0.82} 0 ${-h * 1.02} C${h * 0.15} ${-h * 0.82} ${h * 0.17} ${-h * 0.55} 0 ${-h * 0.3} Z`} fill="#2fa38a" opacity={0.85} />
      <path d={`M0 ${-h * 0.42} C${-h * 0.1} ${-h * 0.6} ${-h * 0.09} ${-h * 0.82} 0 ${-h * 0.98} C${h * 0.09} ${-h * 0.82} ${h * 0.1} ${-h * 0.6} 0 ${-h * 0.42} Z`} fill="#58c9a8" opacity={0.8} />
      <ellipse cx={0} cy={ey} rx={h * 0.075} ry={h * 0.1} fill="#e7b24c" />
      <ellipse cx={0} cy={ey} rx={h * 0.06} ry={h * 0.08} fill="#1fa39a" />
      <ellipse cx={0} cy={ey} rx={h * 0.044} ry={h * 0.06} fill="#1f4ea0" />
      <ellipse cx={0} cy={ey} rx={h * 0.022} ry={h * 0.032} fill="#14306a" />
      <circle cx={-h * 0.01} cy={ey - h * 0.01} r={h * 0.008} fill="#dff4ff" opacity={0.8} />
    </g>
  );
};
export const PeacockFeather: React.FC<P> = ({alpha = 1}) => {
  const {W, H, u, land} = useU(), f = useCurrentFrame();
  const x = W * (land ? 0.93 : 0.9), y = H * (land ? 0.9 : 0.84), h = (land ? 360 : 330) * u;
  return (
    <g opacity={alpha} transform={`translate(${x} ${y})`}>
      <Feather ang={-9} h={h} f={f} ph={0} />
      <g transform="translate(-26 4)"><Feather ang={-24} h={h * 0.78} f={f} ph={2} /></g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// DecorStack: part 'a' = far pieces (behind the glow), part 'b' = nearer pieces (behind the puppets), part 'front' = frame (over the picture).
export const DecorStack: React.FC<{items: DecorName[]; alpha?: number; tint?: string; part: 'a' | 'b' | 'front'; avoid?: number}> = ({items, alpha = 1, tint, part, avoid}) => {
  const has = (n: DecorName) => items.includes(n);
  const p = {alpha: clamp(alpha, 0, 1.5), tint};
  if (part === 'front') return has('frame') ? <OrnamentFrame {...p} /> : null;
  if (part === 'a') return <>{has('arches') && <TempleArches {...p} />}{has('pillars') && <CarvedPillars {...p} />}</>;
  return <>{has('toran') && <MarigoldToran alpha={p.alpha} />}{has('bells') && <HangingBells alpha={p.alpha} avoid={avoid} />}{has('lotus') && <LotusPond alpha={p.alpha} />}{has('feather') && <PeacockFeather alpha={p.alpha} />}{has('rangoli') && <RangoliBorder {...p} />}{has('smoke') && <IncenseSmoke alpha={p.alpha} />}{has('diyas') && <DiyaRow alpha={p.alpha} />}</>;
};
void mixc;
