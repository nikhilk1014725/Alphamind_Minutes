// "Leela" puppet-theatre creatures (2026-11-18). Drawn from scratch in the Leela style:
// flat colour, dark-brown outline, brass pins at joints, gold dotted bands, paisley cloths.
// Profile view facing right. Origin = ground between the feet.
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {INK, GOLD, GOLD_D, Pin, Dots} from './Puppet';
import {Defs} from './Set';

const RED = '#c2372b', RED_D = '#8f2420', GREEN = '#2f8a5a', BLUE = '#3f8fbf', CREAM = '#f6ecd8';
const WHITE = '#f8f3ea', WHITE_D = '#ddd3c4', PINK = '#f2a99b', SAFF = '#e0762a', TEAL = '#2a8c8c', MAROON = '#7a1f2b';
const SW = 4;

// ---------- small helpers ----------
type P3 = {x: number; y: number; w: number};
const pt = (x: number, y: number, w: number): P3 => ({x, y, w});

const cr = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
const sample = (pts: P3[], n = 8): P3[] => {
  const out: P3[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push({x: cr(p0.x, p1.x, p2.x, p3.x, t), y: cr(p0.y, p1.y, p2.y, p3.y, t), w: cr(p0.w, p1.w, p2.w, p3.w, t)});
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const norm = (s: P3[], i: number) => {
  const a = s[Math.max(i - 1, 0)], b = s[Math.min(i + 1, s.length - 1)];
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
  return {nx: -dy / l, ny: dx / l};
};
const tubeD = (s: P3[]) => {
  const L: string[] = [], R: string[] = [];
  s.forEach((p, i) => {
    const {nx, ny} = norm(s, i);
    L.push(`${(p.x + nx * p.w / 2).toFixed(1)} ${(p.y + ny * p.w / 2).toFixed(1)}`);
    R.push(`${(p.x - nx * p.w / 2).toFixed(1)} ${(p.y - ny * p.w / 2).toFixed(1)}`);
  });
  const e = s[s.length - 1], f = s[0];
  return `M ${L[0]} L ${L.join(' L ')} A ${e.w / 2} ${e.w / 2} 0 0 0 ${R[R.length - 1]} L ${R.slice().reverse().join(' L ')} A ${f.w / 2} ${f.w / 2} 0 0 0 ${L[0]} Z`;
};

const Tube: React.FC<{pts: P3[]; fill: string; dots?: {c: string; every: number; r?: number}; ridges?: {c: string; every: number}; sw?: number}> = ({pts, fill, dots, ridges, sw = SW}) => {
  const s = sample(pts, 8);
  return (
    <g>
      <path d={tubeD(s)} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      {ridges && s.map((p, i) => {
        if (i % ridges.every !== 0 || i === 0 || i === s.length - 1) return null;
        const {nx, ny} = norm(s, i);
        const k = p.w * 0.38;
        return <line key={i} x1={p.x + nx * k} y1={p.y + ny * k} x2={p.x - nx * k} y2={p.y - ny * k} stroke={ridges.c} strokeWidth={2.5} strokeLinecap="round" />;
      })}
      {dots && s.map((p, i) => (i % dots.every === 0 && i > 0 && i < s.length - 1) ? <circle key={i} cx={p.x} cy={p.y} r={dots.r ?? Math.max(2, p.w * 0.09)} fill={dots.c} /> : null)}
    </g>
  );
};

// Union of shapes with one clean outline (outline pass, then fill pass).
const Blob: React.FC<{ds: string[]; fill: string; sw?: number}> = ({ds, fill, sw = SW}) => (
  <g>
    <g fill={INK} stroke={INK} strokeWidth={sw * 2} strokeLinejoin="round">{ds.map((d, i) => <path key={i} d={d} />)}</g>
    <g fill={fill} stroke={fill} strokeWidth={0.5}>{ds.map((d, i) => <path key={i} d={d} />)}</g>
  </g>
);

const P: React.FC<{d: string; fill: string; sw?: number; op?: number}> = ({d, fill, sw = SW, op}) => (
  <path d={d} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" opacity={op} />
);

const Limb: React.FC<{L: number; w0: number; w1: number; fill: string}> = ({L, w0, w1, fill}) => (
  <path d={`M ${-w0 / 2} 0 Q ${-w0 / 2 - 3} ${L / 2} ${-w1 / 2} ${L} Q 0 ${L + w1 * 0.5} ${w1 / 2} ${L} Q ${w0 / 2 + 3} ${L / 2} ${w0 / 2} 0 Q 0 ${-w0 * 0.5} ${-w0 / 2} 0 Z`}
    fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
);

const Band: React.FC<{y: number; w: number; c?: string; dot?: string}> = ({y, w, c = GOLD, dot = RED}) => (
  <g>
    <rect x={-w / 2 - 2} y={y - 6} width={w + 4} height={12} rx={5} fill={c} stroke={INK} strokeWidth={2.5} />
    <Dots pts={[-0.3, 0, 0.3].map((k) => [k * w, y] as [number, number])} r={2} c={dot} />
  </g>
);

const bl = (t: number, ph = 0) => {
  const k = (t + ph) % 130;
  return k < 5 ? 0.12 + Math.abs(k - 2.5) / 2.5 * 0.88 : 1;
};

const Eye: React.FC<{x: number; y: number; s?: number; open?: number; flick?: boolean; lash?: boolean; iris?: string; droop?: boolean}> = ({x, y, s = 1, open = 1, flick = true, lash = false, iris = '#2a1710', droop = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * Math.max(0.1, open)})`}>
    <path d="M -15 0 Q 0 -15 16 -1 Q 2 13 -15 0 Z" fill="#fff7e8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={2} cy={-0.5} r={8.2} fill={iris} />
    <circle cx={5.2} cy={-4} r={3.1} fill="#fff" />
    <circle cx={-1.5} cy={3.2} r={1.5} fill="#fff" opacity={0.7} />
    {droop && <path d="M -16 -2 Q 0 -10 17 0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />}
    {flick && <path d="M -15 0 L -24 -7" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
    {lash && <path d="M -10 -8 L -14 -15 M -3 -11 L -4 -19 M 5 -11 L 8 -18" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />}
  </g>
);

const Blush: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 14}) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.75} fill="#ff7f70" opacity={0.38} />;

const Paisley: React.FC<{x: number; y: number; s?: number; c?: string; d?: string}> = ({x, y, s = 1, c = GOLD, d = RED}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -16 Q 14 -2 7 10 Q -1 18 -10 9 Q -2 8 0 -16 Z" fill={c} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    <circle cx={1} cy={4} r={3} fill={d} />
  </g>
);

const Bell: React.FC<{x: number; y: number; s?: number; sw?: number}> = ({x, y, s = 1, sw = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`}>
    <line x1={0} y1={-4} x2={0} y2={-18} stroke={INK} strokeWidth={2.5} />
    <path d="M -11 12 Q -13 -6 0 -9 Q 13 -6 11 12 Z" fill={GOLD} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M -11 12 L 11 12" stroke={INK} strokeWidth={2.5} />
    <circle cx={0} cy={14} r={3.4} fill={GOLD_D} stroke={INK} strokeWidth={1.5} />
    <circle cx={-3} cy={0} r={2} fill="#fff6c8" />
  </g>
);

// Marigold garland along a path.
const Garland: React.FC<{d: string; w?: number}> = ({d, w = 13}) => (
  <g strokeLinecap="round" fill="none">
    <path d={d} stroke={INK} strokeWidth={w + 5} strokeDasharray={`0 ${w + 3}`} />
    <path d={d} stroke="#f08a1e" strokeWidth={w} strokeDasharray={`0 ${w + 3}`} />
    <path d={d} stroke="#ffd34d" strokeWidth={w * 0.4} strokeDasharray={`0 ${w + 3}`} />
  </g>
);

// Saddle cloth (jhool) with gold border, scalloped hem, paisleys.
const Cloth: React.FC<{x: number; y: number; w: number; h: number; fill?: string; n?: number; rot?: number; sway?: number}> = ({x, y, w, h, fill = RED, n = 5, rot = 0, sway = 0}) => {
  const sw = w / n;
  let d = `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h * 0.8}`;
  for (let i = 0; i < n; i++) d += ` Q ${x + w - (i + 0.5) * sw} ${y + h * 1.18} ${x + w - (i + 1) * sw} ${y + h * 0.8}`;
  d += ' Z';
  return (
    <g transform={`rotate(${rot + sway} ${x + w / 2} ${y})`}>
      <path d={d} fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h * 0.16} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      <Dots pts={Array.from({length: n * 2}, (_, i) => [x + (i + 0.5) * (w / (n * 2)), y + h * 0.08] as [number, number])} r={2.4} c={RED_D} />
      {Array.from({length: n}, (_, i) => <Paisley key={i} x={x + (i + 0.5) * sw} y={y + h * 0.48} s={Math.min(1.2, w / 150)} />)}
      {Array.from({length: n}, (_, i) => <circle key={i} cx={x + (i + 0.5) * sw} cy={y + h * 0.9} r={3.4} fill={GOLD} stroke={INK} strokeWidth={1.5} />)}
      <path d={`M ${x + 6} ${y + h * 0.26} L ${x + w - 6} ${y + h * 0.26}`} stroke={GOLD} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" />
    </g>
  );
};

const Sparkle: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#fff3b8'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill={c} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
);

// Feather fan (wings): rows from back to front.
const Feather: React.FC<{len: number; w: number; fill: string; a: number; tip?: string; quill?: string}> = ({len, w, fill, a, tip = GOLD, quill = 'rgba(58,29,14,0.35)'}) => (
  <g transform={`rotate(${a})`}>
    <path d={`M 0 0 C ${-w * 0.45} ${-len * 0.2} ${-w} ${-len * 0.5} ${-w * 0.85} ${-len * 0.8} Q ${-w * 0.5} ${-len * 1.0} 0 ${-len * 1.04} Q ${w * 0.5} ${-len * 1.0} ${w * 0.85} ${-len * 0.8} C ${w} ${-len * 0.5} ${w * 0.45} ${-len * 0.2} 0 0 Z`}
      fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d={`M 0 ${-len * 0.12} L 0 ${-len * 0.9}`} stroke={quill} strokeWidth={3} strokeLinecap="round" />
    <circle cx={0} cy={-len * 0.86} r={Math.max(3, w * 0.13)} fill={tip} stroke={INK} strokeWidth={1.8} />
    <circle cx={0} cy={-len * 0.7} r={Math.max(2, w * 0.08)} fill={tip} opacity={0.9} />
  </g>
);
type Row = {n: number; len: number; w: number; a0: number; a1: number; fill: string; tip?: string};
const WingFan: React.FC<{rows: Row[]; rot?: number}> = ({rows, rot = 0}) => (
  <g transform={`rotate(${rot})`}>
    {rows.map((r, ri) => (
      <g key={ri}>
        {Array.from({length: r.n}, (_, i) => {
          const a = r.a0 + (r.a1 - r.a0) * (r.n === 1 ? 0 : i / (r.n - 1));
          return <Feather key={i} len={r.len} w={r.w} fill={r.fill} a={a} tip={r.tip} />;
        })}
      </g>
    ))}
  </g>
);

// Quadruped leg: two jointed segments, pins, anklet, hoof.
type Hoof = 'horse' | 'cloven' | 'paw' | 'elephant';
const QLeg: React.FC<{x: number; y: number; L1: number; L2: number; w0: number; w1: number; w2: number; a1?: number; a2?: number; fill: string; hoof: Hoof; hoofC?: string; anklet?: boolean}> = ({x, y, L1, L2, w0, w1, w2, a1 = 0, a2 = 0, fill, hoof, hoofC = '#5a3a22', anklet = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a1})`}>
    <Limb L={L1} w0={w0} w1={w1} fill={fill} />
    <g transform={`translate(0 ${L1}) rotate(${a2})`}>
      <Limb L={L2 - 8} w0={w1} w1={w2} fill={fill} />
      {anklet && <g transform={`translate(0 ${L2 - 34})`}><Band y={0} w={w2 + 8} /></g>}
      <g transform={`translate(0 ${L2})`}>
        {hoof === 'horse' && <path d={`M ${-w2 / 2 - 2} -16 L ${w2 / 2 + 2} -16 L ${w2 / 2 + 9} 0 L ${-w2 / 2 - 5} 0 Z`} fill={hoofC} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
        {hoof === 'cloven' && <g><path d={`M ${-w2 / 2 - 2} -16 L ${w2 / 2 + 2} -16 L ${w2 / 2 + 10} 0 L ${-w2 / 2 - 6} 0 Z`} fill={hoofC} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M 2 -14 L 4 0" stroke={INK} strokeWidth={2.5} /></g>}
        {hoof === 'elephant' && <g><path d={`M ${-w2 / 2 - 3} -18 L ${w2 / 2 + 3} -18 Q ${w2 / 2 + 12} -6 ${w2 / 2 + 8} 0 L ${-w2 / 2 - 8} 0 Q ${-w2 / 2 - 12} -6 ${-w2 / 2 - 3} -18 Z`} fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {[0.2, 0.55].map((k, i) => <ellipse key={i} cx={w2 / 2 + 6 - i * 16} cy={-6} rx={6} ry={6.5} fill={CREAM} stroke={INK} strokeWidth={2} />)}</g>}
        {hoof === 'paw' && <g><path d={`M ${-w2 / 2} -16 Q ${-w2 / 2 - 6} 0 0 0 L 30 0 Q 44 -2 40 -12 Q 28 -22 ${w2 / 2} -16 Z`} fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 18 -4 L 20 -14 M 29 -4 L 31 -13" stroke={INK} strokeWidth={2.5} strokeLinecap="round" /></g>}
      </g>
      <Pin x={0} y={0} r={6} />
    </g>
    <Pin x={0} y={0} r={7} />
  </g>
);

// =====================================================================================
// 1. GARUDA
// =====================================================================================
const AMRIT = (
  <g>
    <path d="M -20 0 Q -26 -22 -10 -32 L 10 -32 Q 26 -22 20 0 Q 0 10 -20 0 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <rect x={-14} y={-38} width={28} height={8} rx={4} fill={GOLD_D} stroke={INK} strokeWidth={2.5} />
    <circle cx={0} cy={-46} r={8} fill={RED} stroke={INK} strokeWidth={2.5} />
    <Dots pts={[[-9, -12], [0, -14], [9, -12]]} r={2.6} c={RED} />
  </g>
);

export const Garuda: React.FC<{t?: number; wings?: 'spread' | 'folded'; amrit?: boolean}> = ({t = 0, wings = 'spread', amrit = false}) => {
  const sp = wings === 'spread';
  const fl = Math.sin(t * 0.12) * (sp ? 3.5 : 1);
  const br = Math.sin(t * 0.09) * 2;
  const GB = '#f0b24a', GBD = '#c98626', TH = '#e8a33a', CH = '#fcebbd';
  const wc = [RED, GOLD, GREEN, GOLD];
  const wcD = [RED_D, '#c9922a', '#1f6a44', '#d9a23a'];
  const wing = (dark: boolean, rot: number) => (
    sp
      ? <g transform={`translate(-32 -450) rotate(${rot}) scale(${dark ? 0.86 : 0.98})`}><VWing fl={fl} c={dark ? wcD : wc} tips={dark ? [GOLD, RED_D, GOLD] : [GOLD, RED, GOLD]} /></g>
      : <g transform={`translate(-32 -450) rotate(${rot - 132}) scale(0.72)`}><VWing fl={fl} c={dark ? wcD : wc} sp={0.35} fold tips={[GOLD, RED, GOLD]} /></g>
  );
  const talon = (col: string) => (
    <g transform="scale(1.45)">
      <path d="M -12 -8 Q -16 10 -6 14 L 24 14 Q 32 10 26 2 Q 12 -2 10 -8 Z" fill={col} stroke={INK} strokeWidth={SW * 0.7} strokeLinejoin="round" />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${12 + k * 9} 10 Q ${34 + k * 8} 8 ${36 + k * 8} 24`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M ${12 + k * 9} 10 Q ${34 + k * 8} 8 ${36 + k * 8} 24`} fill="none" stroke="#7a5a2a" strokeWidth={3} strokeLinecap="round" />)}
      <path d="M -10 6 Q -24 6 -24 22" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M -10 6 Q -24 6 -24 22" fill="none" stroke="#7a5a2a" strokeWidth={3} strokeLinecap="round" />
      <rect x={-12} y={-12} width={26} height={9} rx={3} fill={GOLD} stroke={INK} strokeWidth={2} />
    </g>
  );
  const leg = (x: number, col: string, hip: number, kn: number, near: boolean) => (
    <g transform={`translate(${x} -252) rotate(${hip})`}>
      <Limb L={100} w0={90} w1={56} fill={near ? TH : GBD} />
      <path d="M -26 24 Q -14 38 -2 26 Q 10 40 22 24 M -22 52 Q -10 66 2 54 Q 12 66 22 52" fill="none" stroke={GBD} strokeWidth={3.5} strokeLinecap="round" opacity={0.8} />
      <g transform={`translate(0 100) rotate(${kn})`}>
        <Limb L={148} w0={38} w1={28} fill={col} />
        <path d="M -10 28 L 10 28 M -10 46 L 10 46 M -10 64 L 10 64 M -10 82 L 10 82" stroke={GOLD_D} strokeWidth={2.5} />
        <Band y={120} w={36} />
        <g transform="translate(0 148)">
          {amrit && near ? <g transform={`rotate(${-(hip + kn) + 90})`}>{talon(col)}<g transform="translate(40 -30) scale(1.6)">{AMRIT}</g></g> : <g transform={`rotate(${-(hip + kn) * 0.3})`}>{talon(col)}</g>}
        </g>
        <Pin x={0} y={0} r={7} />
      </g>
      <Pin x={0} y={0} r={9} />
    </g>
  );
  return (
    <g>
      {/* golden back-glow */}
      <circle cx={-30} cy={-400} r={310} fill="url(#lz-glow)" />
      <circle cx={-30} cy={-400} r={250} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="1 16" strokeLinecap="round" opacity={0.7} />
      {wing(true, -30)}
      {/* long fanned tail */}
      <g transform="translate(-60 -250)">
        {[0, 1, 2, 3, 4].map((i) => <Feather key={i} len={270 - Math.abs(i - 2) * 22} w={34} fill={i % 2 ? GOLD : i === 2 ? GREEN : RED} a={198 + (i - 2) * 13} tip={i % 2 ? RED : GOLD} />)}
      </g>
      {leg(-26, '#e8b94c', 5, -4, false)}
      {wing(false, -20)}
      {/* body */}
      <g transform={`translate(10 ${-215 + br * 0.3}) scale(1.3) translate(-10 215)`}>
        <Blob fill={GB} ds={['M -92 -214 Q -140 -340 -60 -430 Q 20 -486 92 -422 Q 138 -340 96 -240 Q 40 -176 -92 -214 Z']} />
        <path d="M 22 -430 Q 112 -400 98 -300 Q 82 -214 -4 -198 Q 44 -300 22 -430 Z" fill={CH} />
        {[0, 1, 2, 3, 4, 5].flatMap((r) => [0, 1, 2, 3].map((c) => <path key={r + '-' + c} d={`M ${6 + c * 24 + (r % 2) * 12} ${-408 + r * 36} q 12 16 24 0`} fill="none" stroke={GBD} strokeWidth={3} strokeLinecap="round" />))}
        {[0, 1, 2, 3, 4].flatMap((r) => [0, 1].map((c) => <path key={'b' + r + c} d={`M ${-100 + c * 26 + (r % 2) * 13} ${-380 + r * 34} q 13 16 26 0`} fill="none" stroke={GBD} strokeWidth={3} strokeLinecap="round" opacity={0.7} />))}
        <path d="M -92 -214 Q -20 -170 80 -214" fill="none" stroke={GBD} strokeWidth={3} opacity={0.6} />
        {/* jewelled neck ornament */}
        <path d="M 0 -442 Q 62 -380 120 -436" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <path d="M 0 -442 Q 62 -380 120 -436" fill="none" stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
        <path d="M 0 -442 Q 62 -380 120 -436" fill="none" stroke={RED} strokeWidth={3.5} strokeDasharray="1 10" strokeLinecap="round" />
        {[[22, -418, RED], [62, -397, TEAL], [102, -416, RED]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={i === 1 ? 14 : 10} fill={c as string} stroke={INK} strokeWidth={3} />)}
        <circle cx={58} cy={-401} r={4} fill="#d6fbf6" />
        {/* head */}
        <g transform={`translate(104 -508) rotate(${Math.sin(t * 0.07) * 2}) scale(1.18)`}>
          {[-30, -16, -2].map((a, i) => <g key={i} transform={`translate(-30 -22) rotate(${a - 42})`}><Feather len={66 - i * 6} w={14} fill={i % 2 ? RED : WHITE} a={0} tip={GOLD} /></g>)}
          <P d="M -42 -8 Q -48 -58 0 -62 Q 42 -60 50 -22 L 52 -2 Q 48 22 32 38 Q 12 54 -14 48 Q -44 38 -42 -8 Z" fill={WHITE} />
          <path d="M -34 36 Q -24 56 -12 44 Q 0 60 12 46 Q 26 56 34 40" fill={WHITE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <P d="M 40 -28 Q 82 -34 102 -4 Q 110 22 92 40 Q 98 12 72 4 L 42 8 Z" fill="#f0902a" />
          <P d="M 42 8 Q 68 14 84 14 Q 78 30 44 28 Z" fill="#d87420" sw={3} />
          <circle cx={62} cy={-12} r={3.5} fill={INK} />
          <path d="M 44 4 Q 62 8 80 6" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <Blush x={20} y={22} r={12} />
          <Eye x={20} y={-10} s={1.15} open={bl(t)} />
          <path d="M -4 -34 Q 22 -38 44 -20" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <g transform="translate(4 -42) scale(0.74) translate(-4 42)"><path d="M -42 -42 L -38 -84 L -24 -98 L -16 -134 L -4 -150 L 4 -182 L 14 -150 L 26 -132 L 32 -96 L 44 -82 L 50 -42 Q 4 -60 -42 -42 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {[-84, -112, -138].map((y, i) => <path key={i} d={`M ${-32 + i * 10} ${y} Q 6 ${y - 10} ${40 - i * 10} ${y}`} fill="none" stroke={GOLD_D} strokeWidth={4} />)}
          <circle cx={4} cy={-66} r={9} fill={RED} stroke={INK} strokeWidth={2.5} />
          <Dots pts={[[-28, -56], [-14, -60], [20, -60], [34, -56]]} r={3} c={RED} /></g>
        </g>
        <Pin x={-22} y={-398} r={9} />
      </g>
      {leg(30, '#f2c14e', amrit ? -62 : -4, amrit ? -28 : 3, true)}
    </g>
  );
};

// =====================================================================================
// 2. SHESHA
// =====================================================================================
const Cobra: React.FC<{s: number; hood: string; hoodD: string; crown?: boolean; t: number; ph: number; face?: string; eyeOpen?: number; iris?: string; tong?: boolean; smile?: boolean}> = ({s, hood, hoodD, crown, t, ph, face = CREAM, eyeOpen, iris, tong = false, smile = false}) => (
  <g transform={`scale(${s})`}>
    <P d="M -8 6 Q -62 -14 -62 -70 Q -52 -138 0 -150 Q 56 -138 62 -70 Q 62 -14 8 6 Z" fill={hood} />
    <path d="M -6 -6 Q -46 -22 -46 -70 Q -38 -122 0 -132 Q 40 -122 46 -70 Q 46 -22 6 -6" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <path d="M -6 -6 Q -46 -22 -46 -70 Q -38 -122 0 -132 Q 40 -122 46 -70 Q 46 -22 6 -6" fill="none" stroke={INK} strokeWidth={2} strokeDasharray="1 11" strokeLinecap="round" />
    <path d="M -22 -84 Q -22 -108 0 -108 Q 22 -108 22 -84 Q 14 -60 0 -52 Q -14 -60 -22 -84 Z" fill={hoodD} stroke={INK} strokeWidth={2.5} />
    <circle cx={-10} cy={-86} r={6} fill={GOLD} stroke={INK} strokeWidth={2} />
    <circle cx={10} cy={-86} r={6} fill={GOLD} stroke={INK} strokeWidth={2} />
    <Dots pts={[[0, -70], [0, -60], [-30, -40], [30, -40], [-36, -66], [36, -66]]} r={3} c={GOLD} />
    {/* face looking right */}
    <P d="M 4 -112 Q 30 -126 62 -108 Q 94 -92 96 -72 Q 94 -50 62 -48 Q 26 -46 6 -62 Z" fill={face} />
    <path d={smile ? "M 62 -60 Q 78 -50 94 -64" : "M 70 -62 Q 82 -60 92 -66"} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    {tong && (() => { const L = 14 + 20 * Math.abs(Math.sin(t * 0.3)); return <path d={`M 95 -62 L ${95 + L} -62 M ${95 + L} -62 L ${95 + L + 9} -69 M ${95 + L} -62 L ${95 + L + 9} -55`} stroke={RED} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })()}
    <circle cx={86} cy={-82} r={2.4} fill={INK} />
    <Blush x={44} y={-66} r={10} />
    <Eye x={50} y={-90} s={0.95} open={eyeOpen ?? bl(t, ph * 20)} iris={iris} />
    <path d="M 34 -104 Q 52 -114 68 -104" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    {crown && (
      <g>
        <path d="M -18 -146 L -14 -176 L -4 -186 L 0 -212 L 6 -186 L 16 -176 L 20 -146 Q 0 -138 -18 -146 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <circle cx={1} cy={-160} r={5} fill={RED} stroke={INK} strokeWidth={2} />
      </g>
    )}
  </g>
);

const HOOD_D = 'M -38 0 Q -80 -24 -86 -92 Q -88 -152 -44 -180 Q 0 -198 44 -180 Q 88 -152 86 -92 Q 80 -24 38 0 Z';
const HoodFront: React.FC<{s: number; rot: number; crown?: boolean; tongue?: boolean; t: number; ph: number}> = ({s, rot, crown, tongue, t, ph}) => {
  const HEAD = '#8fd0c0';
  const lid = 0.35;
  const eye = (x: number) => (
    <g transform={`translate(${x} -196)`}>
      <path d="M -9 0 Q 0 -6 9 0 Q 0 6 -9 0 Z" fill="#fff7e8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={0} cy={1} r={3} fill="#1a0f0a" />
      <path d="M -10 0 Q 0 -4 10 0 L 10 -6 Q 0 -10 -10 -6 Z" fill={HEAD} stroke="none" opacity={1 - lid * 0} />
      <path d="M -10 -0.5 Q 0 -5 10 -0.5" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <P d={HOOD_D} fill="#f0d98e" sw={5} />
      <g transform="translate(0 -95) scale(0.92) translate(0 95)"><path d={HOOD_D} fill="none" stroke={GOLD_D} strokeWidth={4} strokeDasharray="1 10" strokeLinecap="round" /></g>
      <g transform="translate(0 -92) scale(0.82) translate(0 92)"><path d={HOOD_D} fill="#5db8aa" stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>
      {/* spectacle mark in gold dots */}
      {[-28, 28].map((x) => <g key={x}><circle cx={x} cy={-120} r={21} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="1 9" strokeLinecap="round" /><circle cx={x} cy={-120} r={5} fill={GOLD} stroke={INK} strokeWidth={1.5} /></g>)}
      <path d="M -10 -128 Q 0 -138 10 -128" fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="1 8" strokeLinecap="round" />
      <path d="M -36 -100 Q -48 -56 -10 -16 M 36 -100 Q 48 -56 10 -16" fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="1 9" strokeLinecap="round" />
      <Dots pts={[[0, -84], [0, -66], [0, -48], [-56, -60], [56, -60], [-60, -96], [60, -96]]} r={3.4} c={GOLD} />
      {/* cobra head on top: flat wedge */}
      <P d="M -38 -170 Q -42 -210 0 -222 Q 42 -210 38 -170 Q 0 -156 -38 -170 Z" fill={HEAD} />
      <path d="M 0 -218 L 0 -200" stroke="#5aa898" strokeWidth={3} strokeLinecap="round" />
      {eye(-17)}{eye(17)}
      <circle cx={-6} cy={-180} r={2} fill={INK} /><circle cx={6} cy={-180} r={2} fill={INK} />
      <path d="M -18 -172 Q 0 -163 18 -172" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      {tongue && (() => { const L = 12 + 12 * Math.abs(Math.sin(t * 0.12 + ph)); return <path d={`M 0 -165 L 0 ${-165 + L} M 0 ${-165 + L} L -6 ${-165 + L + 8} M 0 ${-165 + L} L 6 ${-165 + L + 8}`} stroke={RED} strokeWidth={3} fill="none" strokeLinecap="round" />; })()}
      {crown && (
        <g>
          <path d="M -24 -214 L -18 -248 L -7 -260 L 0 -290 L 7 -260 L 18 -248 L 24 -214 Q 0 -204 -24 -214 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <circle cx={0} cy={-238} r={7} fill={RED} stroke={INK} strokeWidth={2.5} />
          <Dots pts={[[-14, -224], [14, -224]]} r={2.6} c={RED} />
        </g>
      )}
    </g>
  );
};

export const Shesha: React.FC<{t?: number; hoods?: 5 | 7}> = ({t = 0, hoods = 7}) => {
  const RC = ['#f6ecd0', '#ecd49a'];
  const rings = [0, 1, 2];
  const arc = (k: number, front: boolean) => {
    const cy = -48 - k * 78, rx = 222 - k * 24, ry = 52;
    return `M ${-rx} ${cy} A ${rx} ${ry} 0 0 ${front ? 0 : 1} ${rx} ${cy}`;
  };
  const sw = Math.sin(t * 0.05);
  // fan: [angle, scale] outer first
  const fan7: [number, number][] = [[-56, 0.7], [56, 0.7], [-38, 0.8], [38, 0.8], [-19, 0.9], [19, 0.9], [0, 1.08]];
  const fan5: [number, number][] = [[-44, 0.8], [44, 0.8], [-22, 0.92], [22, 0.92], [0, 1.08]];
  const fan = hoods === 5 ? fan5 : fan7;
  const HB = -392;
  const place = (a: number) => ({dx: a * 4.4, dy: Math.abs(a) * 0.55});
  return (
    <g>
      <Tube pts={[pt(-200, -50, 54), pt(-285, -34, 40), pt(-350, -70, 28), pt(-358, -135, 18), pt(-330, -170, 10)]} fill={RC[0]} dots={{c: GOLD, every: 5}} />
      {rings.map((k) => (
        <g key={'b' + k} fill="none">
          <path d={arc(k, false)} stroke={INK} strokeWidth={82} />
          <path d={arc(k, false)} stroke={RC[k % 2]} strokeWidth={74} />
          <path d={arc(k, false)} stroke="#c9a85a" strokeWidth={4} strokeDasharray="0 18" strokeLinecap="round" transform="translate(0 -4)" />
        </g>
      ))}
      {/* hoods: one fan / canopy on one thick column */}
      {fan.filter(([a]) => a !== 0).map(([a, sc], i) => { const {dx, dy} = place(a); return <Tube key={'n' + i} pts={[pt(0, -290, 80), pt(dx * 0.5, HB + dy * 0.6 + 50, 64), pt(dx + sw * 6, HB + dy + 6, 44)]} fill="#ecd49a" sw={4} />; })}
      {fan.map(([a, sc], i) => { const {dx, dy} = place(a); return (
        <g key={i} transform={`translate(${dx + sw * 6} ${HB + dy}) rotate(${sw * 2.5 * (i % 2 ? 1 : -1)})`}>
          <HoodFront s={sc} rot={a * 0.55} crown={a === 0} tongue={a === 0} t={t} ph={i} />
        </g>
      ); })}
      <g transform={`translate(${sw * 3} 0)`}>
        <Tube pts={[pt(0, -200, 124), pt(0, -280, 106), pt(sw * 4, -350, 104), pt(sw * 6, -398, 100)]} fill="#ecd49a" sw={4} />
        <Tube pts={[pt(34, -200, 56), pt(32, -280, 48), pt(sw * 4 + 30, -350, 48), pt(sw * 6 + 30, -394, 46)]} fill="#fbf1d6" ridges={{c: '#cfae6a', every: 2}} sw={2.5} />
        <Dots pts={[[-34, -240], [-40, -280], [-30, -320], [-44, -214], [-18, -366]]} r={3.4} c={GOLD} />
      </g>
      {rings.map((k) => (
        <g key={'f' + k} fill="none">
          <path d={arc(k, true)} stroke={INK} strokeWidth={82} />
          <path d={arc(k, true)} stroke={RC[k % 2]} strokeWidth={74} />
          <path d={arc(k, true)} stroke="#c9a85a" strokeWidth={5} strokeDasharray="0 20" strokeLinecap="round" transform="translate(0 -18)" />
          <path d={arc(k, true)} stroke="#c9a85a" strokeWidth={5} strokeDasharray="0 20" strokeDashoffset={10} strokeLinecap="round" transform="translate(0 -4)" />
          <path d={arc(k, true)} stroke={GOLD} strokeWidth={4} strokeDasharray="0 20" strokeDashoffset={5} strokeLinecap="round" transform="translate(0 10)" />
          <path d={arc(k, true)} stroke="#fbf1d6" strokeWidth={16} strokeDasharray="24 5" transform="translate(0 28)" />
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * (222 - k * 24)} cy={-48 - k * 78} r={37.5} fill={RC[k % 2]} stroke="none" />)}
        </g>
      ))}
    </g>
  );
};

// =====================================================================================
// VASUKI
// =====================================================================================
export const Vasuki: React.FC<{t?: number; pose?: 'rise' | 'rope'}> = ({t = 0, pose = 'rise'}) => {
  const TEAL = '#1f7a72', TEAL_D = '#14574f', CRM = '#f1e2b8';
  const sw = Math.sin(t * 0.06);
  const body = (pts: P3[]) => <Tube pts={pts} fill={TEAL} ridges={{c: CRM, every: 2}} dots={{c: GOLD, every: 3, r: 2.8}} />;
  const head = (x: number, y: number, rot: number, sc: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Cobra s={sc} hood={TEAL} hoodD="#2fa090" face="#46b09f" crown t={t} ph={0} eyeOpen={1} iris="#f0a818" tong />
    </g>
  );
  if (pose === 'rope') {
    const pts: P3[] = [];
    for (let i = 0; i <= 13; i++) pts.push(pt(-470 + i * 62, -110 + Math.sin(i * 0.85 + t * 0.09) * 48, 28 + i * 2.3));
    pts.push(pt(350, -150, 58), pt(388, -210, 56), pt(396, -262, 56));
    return (
      <g>
        {body(pts)}
        {[3, 7, 11].map((i) => <g key={i} transform={`translate(${pts[i].x} ${pts[i].y})`}><circle r={pts[i].w * 0.62} fill="none" stroke={GOLD} strokeWidth={7} /></g>)}
        {head(396, -262, 0, 1.6)}
      </g>
    );
  }
  const arc = (cx: number, cy: number, rx: number, front: boolean) => `M ${cx - rx} ${cy} A ${rx} 46 0 0 ${front ? 0 : 1} ${cx + rx} ${cy}`;
  const rings = [{cx: -20, cy: -46, rx: 210, w: 62}, {cx: 20, cy: -112, rx: 150, w: 56}];
  return (
    <g>
      {rings.map((r, i) => <g key={'b' + i} fill="none"><path d={arc(r.cx, r.cy, r.rx, false)} stroke={INK} strokeWidth={r.w + 8} /><path d={arc(r.cx, r.cy, r.rx, false)} stroke={TEAL_D} strokeWidth={r.w} /></g>)}
      <Tube pts={[pt(-300, -30, 14), pt(-260, -60, 24), pt(-200, -50, 38)]} fill={TEAL} dots={{c: GOLD, every: 3, r: 2.5}} />
      {rings.map((r, i) => (
        <g key={'f' + i} fill="none">
          <path d={arc(r.cx, r.cy, r.rx, true)} stroke={INK} strokeWidth={r.w + 8} />
          <path d={arc(r.cx, r.cy, r.rx, true)} stroke={TEAL} strokeWidth={r.w} />
          <path d={arc(r.cx, r.cy, r.rx, true)} stroke={CRM} strokeWidth={14} transform="translate(0 16)" strokeDasharray="22 8" strokeLinecap="round" />
          <path d={arc(r.cx, r.cy, r.rx, true)} stroke={GOLD} strokeWidth={5} strokeDasharray="0 22" strokeLinecap="round" transform="translate(0 -8)" />
          {[-1, 1].map((sd) => <circle key={sd} cx={r.cx + sd * r.rx} cy={r.cy} r={r.w / 2 - 0.5} fill={TEAL} stroke="none" />)}
        </g>
      ))}
      {body([pt(10, -140, 56), pt(110 + sw * 14, -240, 52), pt(-20 - sw * 12, -340, 50), pt(80 + sw * 14, -440, 48), pt(24 + sw * 6, -520, 50)])}
      {head(24 + sw * 6, -520, sw * 4, 1.7)}
    </g>
  );
};

// =====================================================================================
// 3. AIRAVATA
// =====================================================================================
export const Airavata: React.FC<{t?: number; tusks?: 2 | 6}> = ({t = 0, tusks = 2}) => {
  const sw = Math.sin(t * 0.07);
  const tr = (k: number) => sw * k;
  const trunk = [pt(280, -330, 76), pt(305, -255, 64), pt(322, -175, 50), pt(338 + tr(4), -112, 38), pt(378 + tr(10), -78, 30), pt(422 + tr(14), -92 + tr(4), 24), pt(436 + tr(14), -134 + tr(6), 19), pt(414 + tr(12), -158 + tr(6), 15)];
  const tuskSets = tusks === 6
    ? [[pt(282, -318, 26), pt(330, -262, 23), pt(396, -262, 15), pt(440, -312, 6)], [pt(272, -332, 24), pt(318, -282, 20), pt(372, -298, 13), pt(404, -346, 6)], [pt(284, -304, 24), pt(342, -246, 20), pt(420, -232, 13), pt(462, -270, 6)]]
    : [[pt(282, -318, 30), pt(334, -258, 26), pt(402, -256, 17), pt(448, -308, 7)]];
  return (
    <g>
      {/* tail */}
      <Tube pts={[pt(-232, -330, 18), pt(-268, -298, 16), pt(-282, -230, 14), pt(-268 + tr(-5), -158, 12)]} fill={WHITE_D} />
      <path d={`M ${-268 + tr(-5)} -168 Q ${-290 + tr(-5)} -132 ${-270 + tr(-5)} -112 Q ${-248 + tr(-5)} -130 ${-268 + tr(-5)} -168 Z`} fill={WHITE_D} stroke={INK} strokeWidth={SW} />
      {/* far legs */}
      <QLeg x={-96} y={-200} L1={100} L2={102} w0={84} w1={62} w2={54} a1={-3} a2={5} fill={WHITE_D} hoof="elephant" />
      <QLeg x={72} y={-200} L1={100} L2={102} w0={84} w1={62} w2={54} a1={5} a2={-4} fill={WHITE_D} hoof="elephant" />
      {/* body + head blob */}
      <Blob fill={WHITE} ds={[
        'M -240 -300 Q -252 -434 -120 -442 L 60 -432 Q 134 -420 142 -330 Q 150 -232 100 -190 L -200 -180 Q -252 -200 -240 -300 Z',
      ]} />
      {/* near legs */}
      <QLeg x={-204} y={-200} L1={100} L2={102} w0={88} w1={64} w2={56} a1={6} a2={-11} fill={WHITE} hoof="elephant" />
      <QLeg x={92} y={-200} L1={100} L2={102} w0={88} w1={64} w2={56} a1={-4} a2={6} fill={WHITE} hoof="elephant" />
      <g transform="translate(150 -300) scale(1.36) translate(-150 300)">
      <Blob fill={WHITE} ds={['M 106 -420 Q 150 -482 222 -472 Q 292 -452 302 -382 Q 306 -330 282 -290 Q 242 -240 190 -250 Q 118 -270 104 -330 Z']} />
      {/* tusks */}
      {tuskSets.map((s, i) => <g key={i}><Tube pts={s} fill="#fffbee" />
        <g><circle cx={s[0].x + 6} cy={s[0].y + 6} r={s[0].w * 0.52} fill={GOLD} stroke={INK} strokeWidth={2.5} /></g></g>)}
      {/* trunk */}
      <Tube pts={trunk} fill={WHITE} ridges={{c: WHITE_D, every: 3}} />
      <g>{[0.28, 0.6].map((k, i) => { const s = sample(trunk, 8); const p = s[Math.floor(k * (s.length - 1))]; const {nx, ny} = norm(s, Math.floor(k * (s.length - 1))); return <g key={i}><line x1={p.x + nx * p.w * 0.5} y1={p.y + ny * p.w * 0.5} x2={p.x - nx * p.w * 0.5} y2={p.y - ny * p.w * 0.5} stroke={GOLD} strokeWidth={9} strokeLinecap="round" /><circle cx={p.x} cy={p.y} r={3} fill={RED} /></g>; })}</g>
      {/* face paint + head cloth */}
      <path d="M 212 -472 Q 266 -410 290 -330" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d="M 212 -472 Q 266 -410 290 -330" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" />
      <path d="M 212 -472 Q 266 -410 290 -330" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M 134 -452 Q 180 -500 244 -476 L 262 -432 Q 214 -450 168 -420 Z" fill={RED} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M 148 -446 Q 190 -482 240 -466" fill="none" stroke={GOLD} strokeWidth={5} />
      <Dots pts={[[162, -438], [182, -444], [202, -454], [222, -462]]} r={3.2} c={GOLD} />
      <circle cx={204} cy={-452} r={11} fill={TEAL} stroke={INK} strokeWidth={3} />
      <circle cx={201} cy={-455} r={3.5} fill="#bff3ee" />
      {/* ear */}
      <g transform={`rotate(${Math.sin(t * 0.09) * 3} 150 -400)`}>
        <P d="M 156 -420 Q 70 -470 40 -380 Q 28 -290 96 -246 Q 152 -256 160 -330 Z" fill={WHITE_D} />
        <path d="M 142 -398 Q 84 -434 62 -370 Q 54 -300 100 -272 Q 138 -284 142 -334 Z" fill={PINK} opacity={0.75} />
        <path d="M 138 -392 Q 82 -422 64 -366 Q 58 -304 100 -278" fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="1 9" strokeLinecap="round" />
      </g>
      <Blush x={248} y={-345} r={16} />
      <Eye x={238} y={-386} s={1.25} open={bl(t)} lash />
      <path d="M 218 -412 Q 240 -424 262 -410" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M 288 -296 Q 300 -286 316 -290" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      </g>
      <Pin x={150} y={-300} r={8} />
      {/* jhool: saddle cloth with border */}
      <path d="M -170 -440 Q -60 -470 50 -434 L 50 -420 L -170 -420 Z" fill={MAROON} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <Cloth x={-182} y={-428} w={238} h={196} n={6} fill={RED} sway={Math.sin(t * 0.05) * 1.2} />
      {/* bell chain */}
      <path d="M 118 -318 Q 172 -228 262 -268" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M 118 -318 Q 172 -228 262 -268" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <path d="M 118 -318 Q 172 -228 262 -268" fill="none" stroke={RED} strokeWidth={2} strokeDasharray="1 8" strokeLinecap="round" />
      <Bell x={190} y={-224} s={1.2} sw={sw * 6} />
      {/* hem bells */}
      {[-150, -100, -50, 0, 40].map((x, i) => <Bell key={i} x={x} y={-216} s={0.55} sw={Math.sin(t * 0.1 + i) * 8} />)}
    </g>
  );
};

// =====================================================================================
// 4. ASHVA
// =====================================================================================
export type AshvaCoat = 'white' | 'krishnasara' | 'brown' | 'black';

export const Ashva: React.FC<{t?: number; gallop?: number; coat?: AshvaCoat; plate?: boolean; goldPlate?: boolean}> = ({
  t = 0, gallop = 0, coat = 'white', plate = false, goldPlate = false,
}) => {
  const g = gallop;
  const ph = t * 0.32;
  const leg = (off: number, front: boolean, rest: [number, number]) => {
    const sn = Math.sin(ph + off);
    return {a1: sn * 28 * g + rest[0] * (1 - g), a2: (front ? 1 : -1) * (0.5 + 0.5 * Math.sin(ph + off + 1.4)) * 45 * g + rest[1] * (1 - g)};
  };
  const FN = leg(0, true, [-3, 6]), FF = leg(2.4, true, [6, -4]), HN = leg(3.3, false, [8, -16]), HF = leg(0.9, false, [-6, 8]);
  const bob = -Math.abs(Math.sin(ph)) * 10 * g;
  const tail = Math.sin(t * 0.09) * 10 + (g ? Math.sin(ph) * 14 : 0);
  const mane = (i: number) => Math.sin(t * 0.1 + i * 0.8) * 4 + (g ? 6 : 0);
  const hip = -244;
  const legProps = {L1: 122, L2: 124, w0: 50, w1: 30, w2: 21, hoof: 'horse' as Hoof};
  const crest = (k: number) => ({x: 152 - k * 84, y: -604 + k * 180});
  const bodyFill = coat === 'brown' ? '#8c4b27' : coat === 'black' ? '#2c272e' : WHITE;
  const farFill = coat === 'brown' ? '#68351a' : coat === 'black' ? '#1c181e' : WHITE_D;
  const showPlate = plate || goldPlate;
  return (
    <g transform={`translate(0 ${bob})`}>
      {/* tail */}
      <g transform={`rotate(${tail * 0.6} -190 -400)`}>
        {[3, 2, 1, 0].map((i) => (
          <P key={i} sw={3.5} fill={i % 2 ? '#e3a640' : '#efc470'} d={`M ${-182 - i * 6} ${-404 + i * 12} Q ${-250 - i * 18} ${-410 + i * 10} ${-288 - i * 14} ${-330 + i * 14} Q ${-318 - i * 12 + Math.sin(t * 0.08 + i) * 6} ${-240 + i * 16} ${-290 - i * 10 + (i % 2) * 22} ${-150 + i * 8} Q ${-276 - i * 8} ${-110 + i * 4} ${-262 + i * 4} -92 Q -258 -150 ${-244 + i * 4} ${-200 + i * 10} Q -238 -270 ${-220 + i * 6} ${-312 + i * 10} Q ${-200 + i * 4} ${-362 + i * 8} -176 ${-380 + i * 10} Z`} />
        ))}
        <Dots pts={[[-262, -352], [-288, -300], [-296, -250], [-290, -200]]} r={3.4} c={RED} />
      </g>
      {/* far legs */}
      <g transform={`translate(0 ${-bob})`}>
        <QLeg x={-100} y={hip + bob} {...legProps} a1={HF.a1} a2={HF.a2} fill={farFill} />
        <QLeg x={108} y={hip + bob} {...legProps} a1={FF.a1} a2={FF.a2} fill={farFill} />
      </g>
      {/* mane behind neck */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const c = crest(i / 6);
        return <g key={i} transform={`translate(${c.x - 12} ${c.y + 6}) rotate(${mane(i) - 8}) scale(1.5)`}><P d="M 8 -12 Q -44 -8 -44 32 Q -40 52 -26 60 Q -26 34 -4 24 Q 18 14 22 -4 Z" fill="#e6a53a" sw={3.5} /><circle cx={-24} cy={32} r={3.5} fill={RED} /></g>;
      })}
      {/* body, neck, head union */}
      <Blob fill={bodyFill} ds={[
        'M -190 -340 Q -208 -440 -110 -448 L 60 -436 Q 122 -424 130 -352 Q 134 -284 96 -258 L -136 -255 Q -204 -262 -190 -340 Z',
        'M 60 -430 Q 96 -540 148 -590 L 224 -566 Q 176 -470 142 -330 Z',
        'M 152 -602 Q 198 -628 236 -596 Q 282 -548 314 -514 Q 330 -490 310 -472 Q 290 -464 272 -480 Q 238 -496 206 -516 Q 168 -538 148 -568 Q 142 -590 152 -602 Z',
      ]} />
      {coat === 'krishnasara' && (
        <g fill="#2e272b" opacity={0.84}>
          <ellipse cx={-130} cy={-385} rx={36} ry={22} transform="rotate(-14 -130 -385)" />
          <ellipse cx={-154} cy={-330} rx={24} ry={16} transform="rotate(10 -154 -330)" />
          <ellipse cx={72} cy={-392} rx={26} ry={18} transform="rotate(-22 72 -392)" />
          <ellipse cx={116} cy={-495} rx={20} ry={12} transform="rotate(-50 116 -495)" />
          <ellipse cx={148} cy={-542} rx={16} ry={10} transform="rotate(-38 148 -542)" />
          <circle cx={-95} cy={-290} r={11} />
          <circle cx={-142} cy={-278} r={8} />
          <circle cx={96} cy={-328} r={12} />
          <circle cx={192} cy={-556} r={9} />
        </g>
      )}
      {/* ears */}
      <P d="M 194 -612 L 196 -672 Q 228 -652 226 -602 Z" fill={farFill} sw={3.5} />
      <P d="M 164 -606 L 150 -668 Q 190 -656 200 -604 Z" fill={bodyFill} />
      <path d="M 166 -620 L 160 -652 Q 180 -644 186 -616 Z" fill={PINK} />
      {/* body ornament + saddle */}
      <Blush x={212} y={-536} r={15} />
      <Cloth x={-122} y={-444} w={188} h={156} n={5} fill={RED} sway={Math.sin(t * 0.06) * 1.5} />
      <path d="M -92 -448 Q -30 -496 40 -444 Z" fill={MAROON} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -78 -450 Q -30 -484 28 -450" fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="1 8" strokeLinecap="round" />
      {/* chest strap */}
      <path d="M 84 -422 Q 128 -360 112 -292" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M 84 -422 Q 128 -360 112 -292" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <path d="M 84 -422 Q 128 -360 112 -292" fill="none" stroke={GOLD} strokeWidth={2.5} strokeDasharray="1 7" strokeLinecap="round" />
      <circle cx={124} cy={-352} r={11} fill={GOLD} stroke={INK} strokeWidth={3} /><circle cx={124} cy={-352} r={5} fill={TEAL} />
      {/* near legs */}
      <QLeg x={-150} y={hip + 0} {...legProps} a1={HN.a1} a2={HN.a2} fill={bodyFill} />
      <QLeg x={64} y={hip + 0} {...legProps} a1={FN.a1} a2={FN.a2} fill={bodyFill} />
      {/* bridle */}
      <path d="M 198 -614 Q 216 -552 268 -490" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M 198 -614 Q 216 -552 268 -490" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
      <path d="M 154 -590 Q 196 -604 238 -592" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M 154 -590 Q 196 -604 238 -592" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
      <path d="M 252 -516 Q 284 -498 312 -498" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M 252 -516 Q 284 -498 312 -498" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
      <Dots pts={[[208, -596], [226, -594], [220, -566], [238, -540], [262, -510], [278, -506], [296, -502]]} r={2.6} c={GOLD} />
      <circle cx={272} cy={-484} r={7} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      <path d="M 272 -484 Q 214 -436 120 -400" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M 272 -484 Q 214 -436 120 -400" fill="none" stroke={RED_D} strokeWidth={3} strokeLinecap="round" />
      <circle cx={196} cy={-598} r={8} fill={GOLD} stroke={INK} strokeWidth={2.5} /><circle cx={196} cy={-598} r={3} fill={RED} />
      {/* face */}
      <Eye x={218} y={-566} s={1.3} open={bl(t, 30)} lash />
      <path d="M 196 -592 Q 220 -604 244 -590" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <circle cx={300} cy={-498} r={3.4} fill={INK} />
      <path d="M 286 -478 Q 298 -470 308 -476" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {/* forehead gold swarna-patra plate */}
      {showPlate && (
        <g transform="translate(242 -560) rotate(32)">
          <rect x={-16} y={-11} width={32} height={22} rx={4} fill={GOLD} stroke={INK} strokeWidth={2.5} />
          <line x1={-10} y1={-3} x2={10} y2={-3} stroke={INK} strokeWidth={1.6} />
          <line x1={-8} y1={3} x2={8} y2={3} stroke={INK} strokeWidth={1.6} />
        </g>
      )}
      {/* forehead plume */}
      <g transform={`translate(190 -622) rotate(${mane(2) * 1.5})`}>
        <path d="M 0 0 Q 10 -34 30 -52" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M 0 0 Q 10 -34 30 -52" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        {[-34, -8, 22].map((a, i) => <g key={i} transform={`translate(${24 + i * 2} ${-44 - i * 2}) rotate(${a})`}><Feather len={62 - i * 6} w={15} fill={i === 1 ? GOLD : RED} a={0} tip={i === 1 ? RED : GOLD} /></g>)}
        <circle cx={0} cy={0} r={9} fill={GOLD} stroke={INK} strokeWidth={3} /><circle cx={0} cy={0} r={4} fill={TEAL} />
      </g>
      <Pin x={150} y={-566} r={6} /><Pin x={90} y={-430} r={6} />
    </g>
  );
};

// =====================================================================================
// 5. KAMADHENU  /  7. NANDI  (shared bovine)
// =====================================================================================
const Bovine: React.FC<{t: number; bull?: boolean; sit?: boolean; wings?: boolean}> = ({t, bull = false, sit = false, wings = false}) => {
  const dy = sit ? -2 : 0;
  const hump = bull ? 1.25 : 1;
  const sw = Math.sin(t * 0.08);
  const bodyBottom = sit ? -38 : -158;
  const hipY = -158;
  const leg = {L1: 82, L2: 84, w0: 54, w1: 36, w2: 28, hoof: 'cloven' as Hoof, hoofC: '#7a5a4a'};
  const hornP = bull
    ? [pt(176, -378, 30), pt(206, -430, 24), pt(256, -462, 17), pt(316, -452, 9)]
    : [pt(180, -376, 24), pt(200, -418, 19), pt(232, -448, 13), pt(268, -450, 8)];
  const bodyD = sit
    ? 'M -215 -170 Q -222 -312 -120 -322 L 60 -318 Q 134 -312 142 -236 Q 146 -100 110 -44 L -150 -40 Q -232 -50 -215 -170 Z'
    : 'M -202 -250 Q -214 -344 -120 -350 L 60 -344 Q 134 -338 138 -266 Q 142 -190 100 -158 L -150 -156 Q -212 -164 -202 -250 Z';
  const hbase = sit ? -322 : -340, htop = hbase - (bull ? 78 : 92);
  const humpD = `M 20 ${hbase + 8} Q 40 ${htop - 10} 84 ${htop + 6} Q 130 ${htop + 30} 130 ${hbase + 24} Z`;
  const headDy = sit ? -8 : 0;
  return (
    <g transform={`translate(0 ${dy})`}>
      {/* wings (Kamadhenu) */}
      {wings && <g transform="translate(10 -338)"><WingFan rows={[
        {n: 7, len: 250, w: 34, a0: -112, a1: -8, fill: RED, tip: GOLD},
        {n: 6, len: 175, w: 32, a0: -104, a1: -14, fill: GOLD, tip: RED},
        {n: 5, len: 110, w: 28, a0: -94, a1: -20, fill: GREEN, tip: GOLD},
      ]} rot={Math.sin(t * 0.12) * 4} /></g>}
      {/* tail */}
      <Tube pts={[pt(-204, -310, 16), pt(-240, -274, 14), pt(-250 + sw * 5, -200, 12), pt(-240 + sw * 8, -140, 11)]} fill={WHITE_D} />
      <path d={`M ${-240 + sw * 8} -150 Q ${-264 + sw * 8} -108 ${-242 + sw * 8} -84 Q ${-216 + sw * 8} -108 ${-240 + sw * 8} -150 Z`} fill={bull ? MAROON : '#d9b98a'} stroke={INK} strokeWidth={SW} />
      {/* far legs */}
      {sit ? null : (
        <g>
          <QLeg x={-124} y={hipY} {...leg} a1={-3} a2={5} fill={WHITE_D} />
          <QLeg x={100} y={hipY} {...leg} a1={5} a2={-4} fill={WHITE_D} />
        </g>
      )}
      {/* dewlap */}
      <P d={`M 130 -270 Q 110 -190 70 -${sit ? 150 : 176} Q 56 -230 90 -290 Z`} fill={WHITE_D} />
      {/* body union: body + hump + neck + head */}
      <Blob fill={WHITE} ds={[
        bodyD,
        humpD,
        'M 80 -352 Q 140 -382 190 -372 L 196 -250 Q 130 -200 60 -230 Z',
        `M 142 ${-368 + headDy} Q 196 ${-392 + headDy} 244 ${-360 + headDy} Q 290 ${-320 + headDy} 296 ${-272 + headDy} Q 296 ${-240 + headDy} 264 ${-238 + headDy} Q 232 ${-238 + headDy} 212 ${-256 + headDy} Q 154 ${-278 + headDy} 138 ${-326 + headDy} Z`,
      ]} />
      {/* near legs / folded legs */}
      {sit ? (
        <g>
          <P d="M -196 -170 Q -206 -250 -120 -254 Q -30 -250 -22 -150 Q -22 -56 -100 -42 Q -196 -42 -196 -170 Z" fill={WHITE} />
          <path d="M -176 -84 Q -150 -160 -90 -176" fill="none" stroke={WHITE_D} strokeWidth={4} strokeLinecap="round" />
          <g transform="translate(-74 -26) rotate(-90)"><Limb L={104} w0={46} w1={32} fill={WHITE} /><g transform="translate(0 104)"><path d="M -20 -26 L 20 -26 Q 38 -14 32 0 L -32 0 Q -38 -14 -20 -26 Z" fill="#6a4a3a" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><path d="M 0 -24 L 2 -2" stroke={INK} strokeWidth={2.5} /></g><g transform="translate(0 84)"><Band y={0} w={34} /></g></g>
          <Pin x={-74} y={-26} r={8} />
          <g transform="translate(92 -34) rotate(-90)"><Limb L={128} w0={64} w1={46} fill={WHITE} /><g transform="translate(0 128)"><path d="M -20 -26 L 20 -26 Q 38 -14 32 0 L -32 0 Q -38 -14 -20 -26 Z" fill="#6a4a3a" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><path d="M 0 -24 L 2 -2" stroke={INK} strokeWidth={2.5} /></g><g transform="translate(0 106)"><Band y={0} w={50} /></g></g>
          <Pin x={92} y={-34} r={9} />
        </g>
      ) : (
        <g>
          <QLeg x={-136} y={hipY} {...leg} a1={7} a2={-14} fill={WHITE} />
          <QLeg x={96} y={hipY} {...leg} a1={-4} a2={7} fill={WHITE} />
        </g>
      )}
      {/* ears */}
      <g transform={`rotate(${sw * 4} 150 ${-336 + headDy})`}>
        <P d={`M 160 ${-336 + headDy} Q 108 ${-368 + headDy} 84 ${-326 + headDy} Q 120 ${-300 + headDy} 164 ${-318 + headDy} Z`} fill={WHITE_D} />
        <path d={`M 150 ${-332 + headDy} Q 114 ${-350 + headDy} 98 ${-326 + headDy} Q 124 ${-314 + headDy} 152 ${-322 + headDy} Z`} fill={PINK} />
      </g>
      {/* horns with gold caps */}
      <Tube pts={hornP} fill={bull ? '#f5ecd2' : '#f1e6c8'} />
      <Tube pts={[hornP[2], hornP[3]]} fill={GOLD} sw={3.5} dots={{c: RED, every: 4, r: 2}} />
      <circle cx={hornP[0].x} cy={hornP[0].y} r={hornP[0].w * 0.75} fill={GOLD} stroke={INK} strokeWidth={3} />
      <circle cx={hornP[0].x} cy={hornP[0].y} r={3} fill={RED} />
      {/* forehead decor */}
      {bull && <g><path d={`M 160 ${-346 + headDy} Q 212 ${-360 + headDy} 246 ${-330 + headDy}`} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={`M 160 ${-346 + headDy} Q 212 ${-360 + headDy} 246 ${-330 + headDy}`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" /><Dots pts={[[178, -348 + headDy], [200, -352 + headDy], [222, -346 + headDy], [240, -334 + headDy]]} r={2.8} c={GOLD} /></g>}
      <path d={`M 205 ${-364 + headDy} L 212 ${-342 + headDy}`} stroke={RED} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={272} cy={-262 + headDy} rx={26} ry={23} fill={PINK} stroke={INK} strokeWidth={SW} />
      <ellipse cx={282} cy={-266 + headDy} rx={3.4} ry={5} fill={INK} /><ellipse cx={266} cy={-268 + headDy} rx={3} ry={4.4} fill={INK} />
      <path d={`M 252 ${-241 + headDy} Q 270 ${-236 + headDy} 290 ${-244 + headDy}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Blush x={232} y={-292 + headDy} r={16} />
      <Eye x={226} y={-322 + headDy} s={1.25} open={bl(t, 17)} lash />
      <path d={`M 204 ${-346 + headDy} Q 228 ${-358 + headDy} 250 ${-344 + headDy}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {/* garland + bell */}
      <Garland d={`M 96 ${-348 + headDy} Q 108 ${-232 + headDy} 196 ${-262 + headDy}`} />
      <path d={`M 132 ${-250 + headDy} L 132 ${-232 + headDy}`} stroke={INK} strokeWidth={3} />
      <Bell x={132} y={-218 + headDy} s={1.15} sw={sw * 8} />
      {/* saddle cloth for the bull */}
      {bull && <Cloth x={-150} y={sit ? -312 : -340} w={210} h={sit ? 150 : 166} n={5} fill={RED} sway={sw * 1.2} />}
      {!bull && <Cloth x={-96} y={-344} w={120} h={98} n={3} fill="#cf5a3a" sway={sw * 1.2} />}
      <Pin x={140} y={-352 + headDy} r={6} />
    </g>
  );
};

export const Kamadhenu: React.FC<{t?: number; wings?: boolean}> = ({t = 0, wings = false}) => <Bovine t={t} wings={wings} />;
export const Nandi: React.FC<{t?: number; pose?: 'sit' | 'stand'}> = ({t = 0, pose = 'sit'}) => <Bovine t={t} bull sit={pose === 'sit'} />;

// =====================================================================================
// 6. GOLDEN DEER
// =====================================================================================
export const GoldenDeer: React.FC<{t?: number; leap?: number; coat?: 'gold' | 'spotted'}> = ({t = 0, leap = 0, coat = 'gold'}) => {
  const L = leap;
  const GD = coat === 'spotted' ? '#a66832' : '#f3b63f';
  const GBELLY = coat === 'spotted' ? '#f2dec0' : '#fde7ac';
  const GFAR = coat === 'spotted' ? '#7d4a20' : '#d89a2a';
  const SIL = '#f6f8fc';
  const lg = {L1: 112, L2: 112, w0: 34, w1: 20, w2: 13, hoof: 'cloven' as Hoof, hoofC: '#5a3a22'};
  const hip = -218;
  const hd = Math.sin(t * 0.06) * 2;
  const spots: [number, number, number][] = [[-110, -270, 1], [-60, -290, 0.9], [-10, -280, 1.1], [40, -285, 0.9], [-90, -228, 0.8], [-30, -230, 0.9], [20, -226, 0.8], [90, -300, 0.8], [112, -350, 0.7], [128, -392, 0.65]];
  return (
    <g>
      {/* sparkles (gold variant only) */}
      {coat === 'gold' && Array.from({length: 7}, (_, i) => {
        const a = (t * 0.03 + i * 0.9);
        const s = 0.55 + 0.45 * Math.sin(t * 0.15 + i * 2);
        return <Sparkle key={i} x={-190 + i * 80 + Math.sin(a * 2) * 10} y={-560 + ((i * 97) % 5) * 90 - Math.cos(a) * 12} s={s * (i % 2 ? 1.1 : 0.8)} c={i % 2 ? '#fff3b8' : '#ffffff'} />;
      })}
      <g transform={`translate(0 ${-L * 70}) rotate(${-L * 8} -20 -240)`}>
        {/* tail */}
        <path d="M -148 -270 Q -190 -300 -186 -330 Q -160 -318 -140 -290 Z" fill={SIL} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {/* far legs */}
        <QLeg x={-98} y={hip} {...lg} a1={L * 62 - 4 * (1 - L)} a2={-L * 30 + 8 * (1 - L)} fill={GFAR} />
        <QLeg x={96} y={hip} {...lg} a1={-L * 58 + 6 * (1 - L)} a2={L * 66 - 5 * (1 - L)} fill={GFAR} />
        {/* antlers (behind head) */}
        <g transform={`rotate(${hd} 170 -480)`}>
          <Tube pts={[pt(166, -498, 14), pt(172, -540, 12), pt(160, -592, 10), pt(186, -646, 7)]} fill="#c98424" dots={{c: GOLD, every: 4, r: 2}} />
          <Tube pts={[pt(166, -556, 9), pt(196, -566, 8), pt(222, -598, 6)]} fill="#c98424" />
          <Tube pts={[pt(170, -526, 9), pt(132, -544, 8), pt(116, -586, 6)]} fill="#c98424" />
          <Tube pts={[pt(172, -610, 8), pt(208, -616, 7), pt(228, -648, 5)]} fill="#c98424" />
          {[[186, -652, TEAL], [222, -604, RED], [116, -592, '#7a5ad0'], [228, -654, TEAL], [160, -596, GOLD]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={5.5} fill={c as string} stroke={INK} strokeWidth={2} />)}
        </g>
        {/* body + neck + head */}
        <Blob fill={GD} ds={[
          'M -152 -250 Q -166 -318 -90 -322 L 50 -314 Q 112 -306 108 -250 Q 102 -204 52 -196 L -90 -196 Q -152 -200 -152 -250 Z',
          'M 24 -300 Q 90 -364 110 -436 L 178 -450 Q 170 -350 132 -258 Z',
          `M 130 ${-476 + hd} Q 138 -508 178 ${-506 + hd} Q 214 ${-492 + hd} 246 ${-452 + hd} Q 258 ${-434 + hd} 242 ${-424 + hd} Q 216 ${-416 + hd} 190 ${-428 + hd} Q 140 ${-440 + hd} 130 ${-476 + hd} Z`,
        ]} />
        <path d="M -150 -240 Q -100 -212 -20 -214 Q 60 -214 104 -246 Q 100 -204 52 -196 L -90 -196 Q -150 -200 -150 -240 Z" fill={GBELLY} stroke="none" />
        <path d="M 60 -300 Q 100 -350 120 -410" fill="none" stroke="#d89a2a" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        {spots.map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <circle r={12} fill={SIL} stroke={INK} strokeWidth={2.2} />
            <circle r={5} fill={i % 3 === 0 ? '#9ad2ff' : i % 3 === 1 ? '#ffd0ea' : '#c8f0d8'} stroke={INK} strokeWidth={1.2} />
            <circle cx={-2} cy={-2} r={1.6} fill="#fff" />
          </g>
        ))}
        {/* ears */}
        <g transform={`rotate(${hd * 2} 150 -500)`}>
          <P d="M 134 -498 Q 92 -520 84 -566 Q 130 -556 166 -504 Z" fill="#d89a2a" />
          <P d="M 160 -502 Q 140 -548 168 -580 Q 196 -540 186 -500 Z" fill={GD} />
          <path d="M 162 -516 Q 154 -544 168 -562 Q 180 -540 176 -516 Z" fill={PINK} />
        </g>
        <Blush x={190} y={-448 + hd} r={12} />
        <Eye x={184} y={-470 + hd} s={1.2} open={bl(t, 50)} lash />
        <circle cx={244} cy={-440 + hd} r={5} fill={INK} />
        <path d="M 222 -424 Q 234 -420 244 -426" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        {/* jewel collar */}
        <path d="M 66 -318 Q 108 -306 146 -352" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
        <path d="M 66 -318 Q 108 -306 146 -352" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" />
        <path d="M 66 -318 Q 108 -306 146 -352" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="1 8" strokeLinecap="round" />
        <circle cx={108} cy={-318} r={9} fill={GOLD} stroke={INK} strokeWidth={2.5} /><circle cx={108} cy={-318} r={4} fill={TEAL} />
        {/* near legs */}
        <QLeg x={-136} y={hip} {...lg} a1={L * 52 + 9 * (1 - L)} a2={-L * 22 - 18 * (1 - L)} fill={GD} />
        <QLeg x={66} y={hip} {...lg} a1={-L * 48 - 4 * (1 - L)} a2={L * 74 + 8 * (1 - L)} fill={GD} />
        <Pin x={150} y={-430} r={5} />
      </g>
    </g>
  );
};

// =====================================================================================
// 8. LION
// =====================================================================================
export const Lion: React.FC<{t?: number}> = ({t = 0}) => {
  const GL = '#f2b13c', GLD = '#d98f2a', MANE = [SAFF, '#d9522a', '#e88a2a'];
  const sw = Math.sin(t * 0.07);
  const lg = {L1: 98, L2: 92, w0: 56, w1: 38, w2: 28, hoof: 'paw' as Hoof, anklet: true};
  const petals = (n: number, r: number, cx: number, cy: number, len: number, off: number) => Array.from({length: n}, (_, i) => {
    const a = (i / n) * 360 + off;
    return (
      <g key={i} transform={`translate(${cx} ${cy}) rotate(${a + Math.sin(t * 0.08 + i) * 3})`}>
        <path d={`M -22 ${-r + 8} Q -30 ${-r - len * 0.6} 0 ${-r - len} Q 32 ${-r - len * 0.55} 22 ${-r + 8} Z`} fill={MANE[i % 3]} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d={`M -8 ${-r + 4} Q -12 ${-r - len * 0.5} 4 ${-r - len * 0.8}`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  });
  const hx = 190, hy = -352;
  return (
    <g>
      {/* tail */}
      <Tube pts={[pt(-186, -300, 18), pt(-246, -318, 16), pt(-298, -282 + sw * 6, 14), pt(-314, -222 + sw * 10, 12), pt(-300 + sw * 8, -172, 11)]} fill={GL} />
      <g transform={`translate(${-300 + sw * 8} -172)`}>
        <path d="M 0 0 Q -34 -8 -34 30 Q -28 60 0 66 Q 28 60 30 28 Q 28 -8 0 0 Z" fill={SAFF} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -4 6 Q -16 30 -2 54 M 10 8 Q 18 30 8 52" fill="none" stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" />
      </g>
      {/* far legs */}
      <QLeg x={-104} y={-188} {...lg} a1={-4} a2={6} fill={GLD} />
      <QLeg x={104} y={-188} {...lg} a1={6} a2={-5} fill={GLD} />
      {/* body */}
      <Blob fill={GL} ds={['M -190 -250 Q -204 -336 -110 -342 L 70 -334 Q 140 -326 140 -256 Q 140 -200 96 -176 L -142 -176 Q -204 -182 -190 -250 Z']} />
      <path d="M -170 -214 Q -90 -190 20 -194 Q 100 -198 126 -236 Q 128 -190 96 -176 L -142 -176 Q -190 -180 -184 -226 Z" fill="#fbdc8e" />
      {/* near legs */}
      <QLeg x={-172} y={-188} {...lg} a1={8} a2={-16} fill={GL} />
      <QLeg x={56} y={-188} {...lg} a1={-5} a2={8} fill={GL} />
      {/* back cloth */}
      <Cloth x={-120} y={-340} w={140} h={96} n={4} fill={RED} sway={sw * 1.2} />
      {/* chest mane tufts */}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${112 - i * 4} ${-290 + i * 30} Q ${70 - i * 10} ${-250 + i * 34} ${86 - i * 10} ${-214 + i * 30} Q ${120} ${-232 + i * 30} ${136 - i * 4} ${-262 + i * 30} Z`} fill={MANE[i]} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />)}
      {/* mane + head */}
      <g transform={`translate(${hx - 70} ${hy + 90 + Math.sin(t * 0.06) * 2}) scale(1.38) translate(${-(hx - 70)} ${-(hy + 90)})`}>
        {petals(14, 94, hx - 10, hy, 74, 0)}
        <circle cx={hx - 10} cy={hy} r={96} fill={SAFF} stroke={INK} strokeWidth={SW} />
        <circle cx={hx - 10} cy={hy} r={80} fill="#f0902e" />
        {petals(12, 70, hx - 10, hy, 0, 0).length ? null : null}
        <circle cx={hx} cy={hy + 4} r={72} fill={GL} stroke={INK} strokeWidth={SW} />
        {/* ears */}
        <P d={`M ${hx - 40} ${hy - 56} Q ${hx - 56} ${hy - 98} ${hx - 14} ${hy - 90} Q ${hx + 2} ${hy - 80} ${hx - 2} ${hy - 62} Z`} fill={GL} />
        <path d={`M ${hx - 34} ${hy - 62} Q ${hx - 42} ${hy - 86} ${hx - 18} ${hy - 82} Q ${hx - 8} ${hy - 74} ${hx - 10} ${hy - 64} Z`} fill={PINK} />
        {/* muzzle */}
        <P d={`M ${hx + 24} ${hy + 6} Q ${hx + 48} ${hy - 12} ${hx + 84} ${hy + 6} Q ${hx + 102} ${hy + 34} ${hx + 78} ${hy + 52} Q ${hx + 40} ${hy + 66} ${hx + 18} ${hy + 40} Z`} fill="#fdeab4" />
        <path d={`M ${hx + 66} ${hy + 4} Q ${hx + 86} ${hy + 4} ${hx + 90} ${hy + 20} Q ${hx + 78} ${hy + 30} ${hx + 62} ${hy + 22} Z`} fill="#c2503a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M ${hx + 76} ${hy + 28} Q ${hx + 76} ${hy + 48} ${hx + 50} ${hy + 52}`} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
        <path d={`M ${hx + 76} ${hy + 40} Q ${hx + 64} ${hy + 54} ${hx + 44} ${hy + 46}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0} />
        <Dots pts={[[hx + 52, hy + 22], [hx + 62, hy + 34], [hx + 46, hy + 34]]} r={2.2} c={GLD} />
        <Blush x={hx + 20} y={hy + 36} r={14} />
        <Eye x={hx + 24} y={hy - 18} s={1.35} open={bl(t, 70)} lash />
        <path d={`M ${hx} ${hy - 40} Q ${hx + 24} ${hy - 54} ${hx + 50} ${hy - 38}`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <path d={`M ${hx + 18} ${hy - 64} L ${hx + 22} ${hy - 44}`} stroke={RED} strokeWidth={6} strokeLinecap="round" />
        {/* gold collar */}
        <path d={`M ${hx - 56} ${hy + 62} Q ${hx} ${hy + 104} ${hx + 60} ${hy + 70}`} fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" />
        <path d={`M ${hx - 56} ${hy + 62} Q ${hx} ${hy + 104} ${hx + 60} ${hy + 70}`} fill="none" stroke={GOLD} strokeWidth={13} strokeLinecap="round" />
        <path d={`M ${hx - 56} ${hy + 62} Q ${hx} ${hy + 104} ${hx + 60} ${hy + 70}`} fill="none" stroke={RED} strokeWidth={3.5} strokeDasharray="1 11" strokeLinecap="round" />
        <circle cx={hx + 2} cy={hy + 92} r={10} fill={RED} stroke={INK} strokeWidth={3} /><circle cx={hx + 2} cy={hy + 92} r={4} fill={GOLD} />
      </g>
      <Pin x={hx - 40} y={hy + 70} r={6} />
    </g>
  );
};

// =====================================================================================
// 9. CROW (Kakbhushundi)
// =====================================================================================
export const Crow: React.FC<{t?: number}> = ({t = 0}) => {
  const BC = '#2f2c44', BCL = '#4c4868', BEAK = '#4a4258';
  const nod = Math.sin(t * 0.06) * 2.5;
  const hd = (x: number, y: number) => ({x: 74 + x, y: -318 + y});
  return (
    <g>
      {/* branch with leaves */}
      <Tube pts={[pt(-250, 34, 44), pt(-130, 26, 40), pt(0, 18, 36), pt(130, 10, 32), pt(250, -8, 22), pt(310, -30, 14)]} fill="#8a5a2c" ridges={{c: '#6a4220', every: 5}} />
      <Tube pts={[pt(120, 12, 18), pt(170, 52, 14), pt(200, 96, 9)]} fill="#8a5a2c" />
      {[[-200, 12, -20], [-90, 0, -50], [200, 0, 25], [280, -18, 55], [214, 80, 130], [-240, 60, 200]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(r as number) + Math.sin(t * 0.05 + i) * 4})`}>
          <path d="M 0 0 Q 22 -34 0 -82 Q -22 -34 0 0 Z" fill={i % 2 ? GREEN : '#58a85c'} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 0 -6 L 0 -64" stroke={INK} strokeWidth={2.5} opacity={0.5} />
        </g>
      ))}
      {[[-150, -14], [235, -20]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-11} rx={7} ry={11} fill={i ? '#f2a99b' : '#fff0c8'} stroke={INK} strokeWidth={2.5} transform={`rotate(${a})`} />)}<circle r={5} fill={GOLD} stroke={INK} strokeWidth={2} /></g>)}
      {/* tail feathers (behind) */}
      <g transform="translate(-52 -100) rotate(-6)">
        {[-12, 2, 16].map((a, i) => <Feather key={i} len={150 - i * 10} w={22} fill={i === 1 ? BCL : BC} a={196 + a * 0.9} tip={GOLD} quill="rgba(255,255,255,0.18)" />)}
      </g>
      {/* legs */}
      {[-4, 34].map((x, i) => (
        <g key={i}>
          <Tube pts={[pt(x, -86, 15), pt(x + 3, -42, 11), pt(x + 4, -4, 9)]} fill={i ? '#6a5a6e' : '#554858'} sw={3.5} />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${x + 4} -2 Q ${x + 24 + k * 8} ${-10 + k * 2} ${x + 30 + k * 9} ${6 + k * 4}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
          {[0, 1, 2].map((k) => <path key={k} d={`M ${x + 4} -2 Q ${x + 24 + k * 8} ${-10 + k * 2} ${x + 30 + k * 9} ${6 + k * 4}`} fill="none" stroke={i ? '#6a5a6e' : '#554858'} strokeWidth={4} strokeLinecap="round" />)}
          <g transform={`translate(${x + 2} -62)`}><Band y={0} w={14} /></g>
        </g>
      ))}
      {/* body (leaning forward) */}
      <Blob fill={BC} ds={['M -78 -156 Q -96 -262 -6 -290 Q 82 -298 104 -214 Q 112 -132 56 -86 L -42 -76 Q -88 -96 -78 -156 Z']} />
      <path d="M 24 -190 Q 90 -180 96 -132 Q 86 -96 50 -90 Q 76 -140 24 -190 Z" fill="#6a6488" opacity={0.55} />
      {/* wing (folded) */}
      <g transform={`rotate(${Math.sin(t * 0.1) * 1.2} 14 -250)`}>
        <P d="M 8 -262 Q 70 -246 66 -176 Q 52 -100 -96 -52 Q -78 -146 -66 -204 Q -44 -256 8 -262 Z" fill="#3a3756" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${50 - i * 30} ${-196 + i * 34} Q ${12 - i * 28} ${-156 + i * 26} ${-34 - i * 14} ${-100 + i * 14}`} fill="none" stroke={BCL} strokeWidth={5} strokeLinecap="round" />)}
        <Dots pts={[[32, -222], [8, -196], [-16, -170], [-40, -140], [-60, -110]]} r={3.4} c={GOLD} />
        <path d="M 8 -262 Q 70 -246 66 -176" fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      </g>
      <Pin x={12} y={-246} r={7} />
      {/* belly stripe */}
      <path d="M -40 -84 Q 14 -70 54 -92" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <Pin x={-52} y={-110} r={6} />
      {/* head */}
      <g transform={`translate(${hd(0, 0).x} ${hd(0, 0).y}) rotate(${nod})`}>
        <P d="M -58 6 Q -66 -60 0 -66 Q 62 -66 68 -6 Q 70 40 20 58 Q -46 60 -58 6 Z" fill={BC} />
        <path d="M -44 -30 Q -20 -52 14 -50" fill="none" stroke={BCL} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        {/* beak: strong, slightly curved, two-tone */}
        <P d="M 52 -26 Q 108 -44 142 0 Q 148 12 134 12 Q 112 4 90 8 L 52 12 Z" fill="#46424f" />
        <P d="M 52 12 Q 96 6 130 16 Q 118 38 54 36 Z" fill="#7d7889" sw={3.5} />
        <path d="M 52 10 Q 92 6 134 12" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <circle cx={82} cy={-8} r={3.4} fill={GOLD_D} />
        {/* soft white wisp under the beak */}
        <path d="M 30 50 Q 36 74 22 84 Q 18 68 10 58 Z" fill="#efe9f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* eye: kind, a little droopy, wise brow */}
        <Eye x={28} y={-6} s={1.7} open={bl(t, 90)} flick={false} droop iris="#5a2d12" />
        <path d="M 8 -12 Q 30 -36 54 -12 Q 30 -22 8 -12 Z" fill="#9a8a86" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M 52 -6 Q 58 -2 56 6" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
        <path d="M -2 18 Q 10 24 24 18 M 0 26 Q 10 32 20 28" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
        <path d="M 2 -30 Q 18 -50 30 -42 Q 36 -46 48 -36 Q 62 -34 66 -22 Q 52 -26 44 -26 Q 34 -32 24 -30 Q 12 -32 2 -30 Z" fill="#f3eff6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <Blush x={30} y={26} r={11} />
        {/* tilak */}
        <path d="M 14 -62 L 22 -46" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <path d="M 6 -54 L 8 -44" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
        {/* head feathers */}
        {[-24, -6].map((a, i) => <g key={i} transform={`translate(${-34 + i * 10} -54) rotate(${a - 36})`}><Feather len={44 - i * 6} w={10} fill={BC} a={0} tip={GOLD} quill="rgba(255,255,255,0.15)" /></g>)}
      </g>
      <Pin x={50} y={-290} r={6} />
    </g>
  );
};

// =====================================================================================
// 10. JATAYU
// =====================================================================================
const VWing: React.FC<{fl: number; c: string[]; sp?: number; fold?: boolean; tips?: [string, string, string]}> = ({fl, c, sp = 1, fold = false, tips = [GOLD, GOLD, RED]}) => {
  const W = {x: -150, y: -330};
  const pr = [0, 1, 2, 3, 4, 5, 6, 7];
  const sec = [0, 1, 2, 3, 4, 5, 6];
  return (
    <g transform={`rotate(${fl})`}>
      {pr.map((i) => <g key={'p' + i} transform={`translate(${W.x} ${W.y})`}><Feather len={400 - Math.abs(i - 3) * 26} w={20} fill={c[0]} a={(fold ? -30 : -78.5) + (i - 3.5) * 17 * sp} tip={tips[0]} /></g>)}
      {sec.map((i) => { const k = 0.1 + i * 0.13; return <g key={'a' + i} transform={`translate(${W.x * k} ${W.y * k})`}><Feather len={250 - i * 10} w={30} fill={c[1]} a={fold ? -34 + (i - 3) * 4 : -132 + i * 5} tip={tips[1]} /></g>; })}
      {sec.map((i) => { const k = 0.12 + i * 0.13; return <g key={'b' + i} transform={`translate(${W.x * k} ${W.y * k})`}><Feather len={160 - i * 6} w={28} fill={c[2]} a={fold ? -30 + (i - 3) * 4 : -124 + i * 4} tip={tips[2]} /></g>; })}
      <Tube pts={[pt(0, 0, 110), pt(-80, -150, 100), pt(W.x, W.y, 66)]} fill={c[2]} />
      {[0, 1, 2, 3, 4].map((i) => <path key={'c' + i} d={`M ${-14 - i * 26} ${-20 - i * 62} Q ${-52 - i * 26} ${-4 - i * 62} ${-76 - i * 26} ${-28 - i * 62}`} fill="none" stroke={c[3]} strokeWidth={9} strokeLinecap="round" />)}
      <path d="M -20 -10 Q -70 -150 -140 -310" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="1 10" strokeLinecap="round" />
      <path d="M -40 -40 Q -90 -60 -120 -20 M -80 -130 Q -126 -150 -150 -108" fill="none" stroke={INK} strokeWidth={2.5} opacity={0.35} />
      <Pin x={W.x} y={W.y} r={7} />
    </g>
  );
};

export const Jatayu: React.FC<{t?: number}> = ({t = 0}) => {
  const BR = '#7a5c44', BR2 = '#9a7a5e', BR3 = '#b8997a', BRD = '#5e4532';
  const fl = Math.sin(t * 0.1) * 3;
  return (
    <g>
      <g transform="translate(-24 -338) rotate(-10)"><VWing fl={fl} c={[BRD, '#4a3626', BR, BR2]} /></g>
      <g transform="translate(-36 -330)"><VWing fl={fl * 0.8} c={[BR, BRD, BR2, BR3]} /></g>
      {/* tail feathers */}
      <g transform="translate(-70 -214)">
        {[-18, -4, 10, 24].map((a, i) => <Feather key={i} len={150 - i * 10} w={28} fill={i % 2 ? BR2 : BR} a={188 + a} tip={GOLD} />)}
      </g>
      {/* legs */}
      {[{x: -10, f: BR3, th: BRD}, {x: 38, f: '#efdfb4', th: BR}].map((l, i) => (
        <g key={i} transform={`translate(${l.x} -214) rotate(${i ? -3 : 4})`}>
          <Limb L={96} w0={74} w1={46} fill={l.th} />
          <path d="M -22 30 Q -10 44 2 32 Q 14 46 24 30 M -16 58 Q -4 72 8 60" fill="none" stroke={BR2} strokeWidth={3.5} strokeLinecap="round" />
          <g transform="translate(0 96)">
            <Limb L={104} w0={26} w1={20} fill={l.f} />
            <path d="M -9 30 L 9 30 M -9 48 L 9 48 M -9 66 L 9 66" stroke={GOLD_D} strokeWidth={2.5} />
            <Band y={90} w={26} />
            <g transform="translate(0 108)">
              <path d="M -10 -8 Q -14 8 -6 12 L 24 12 Q 30 8 24 2 Q 12 -2 10 -8 Z" fill={l.f} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
              {[0, 1, 2].map((k) => <path key={k} d={`M ${12 + k * 10} 8 Q ${34 + k * 9} 6 ${36 + k * 9} 22`} fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />)}
              {[0, 1, 2].map((k) => <path key={k} d={`M ${12 + k * 10} 8 Q ${34 + k * 9} 6 ${36 + k * 9} 22`} fill="none" stroke="#c8b890" strokeWidth={2.5} strokeLinecap="round" />)}
            </g>
            <Pin x={0} y={0} r={6} />
          </g>
          <Pin x={0} y={0} r={8} />
        </g>
      ))}
      {/* body */}
      <Blob fill={BR} ds={['M -96 -216 Q -128 -330 -30 -388 Q 44 -420 94 -358 Q 118 -290 74 -214 Q 20 -168 -96 -216 Z']} />
      <path d="M -70 -330 Q -50 -300 -60 -270 M -34 -350 Q -14 -316 -22 -280 M 6 -352 Q 24 -320 16 -282" fill="none" stroke={BR2} strokeWidth={4} strokeLinecap="round" />
      <path d="M 40 -330 Q 100 -300 70 -222 Q 20 -190 -10 -214 Q 50 -250 40 -330 Z" fill="#efe3c6" stroke="none" />
      <path d="M 28 -300 Q 36 -286 30 -270 M 50 -296 Q 58 -280 50 -262 M 8 -290 Q 16 -274 10 -258" fill="none" stroke={BR3} strokeWidth={3.5} strokeLinecap="round" />
      {/* belt of gold */}
      <path d="M -84 -246 Q 0 -222 82 -250" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
      <path d="M -84 -246 Q 0 -222 82 -250" fill="none" stroke={GOLD} strokeWidth={11} strokeLinecap="round" />
      <path d="M -84 -246 Q 0 -222 82 -250" fill="none" stroke={RED} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" />
      {/* neck + ruff + head */}
      <Tube pts={[pt(40, -372, 56), pt(72, -426, 42), pt(98, -480, 34), pt(114, -528, 40)]} fill="#e3b2a2" />
      <path d="M 44 -430 Q 54 -440 62 -428 M 52 -460 Q 64 -468 72 -454" fill="none" stroke="#c98878" strokeWidth={3} strokeLinecap="round" />
      <path d="M -16 -366 Q -4 -410 24 -388 Q 20 -440 56 -412 Q 70 -454 94 -414 Q 126 -430 118 -384 Q 140 -368 112 -344 Q 90 -330 40 -336 Q -4 -330 -16 -366 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M 10 -372 Q 20 -390 34 -376 M 52 -384 Q 62 -404 76 -388 M 88 -380 Q 98 -394 108 -378" fill="none" stroke={WHITE_D} strokeWidth={3.5} strokeLinecap="round" />
      <g transform={`translate(122 -548) rotate(${Math.sin(t * 0.05) * 2}) scale(1.3)`}>
        <P d="M -40 6 Q -44 -48 4 -52 Q 50 -52 56 -8 Q 58 30 24 44 Q -34 46 -40 6 Z" fill="#e3b2a2" />
        <path d="M -30 -24 Q -40 -10 -34 4 M -26 -34 Q -40 -34 -42 -20" fill="none" stroke="#c98878" strokeWidth={3} strokeLinecap="round" />
        <P d="M 44 -22 Q 88 -26 106 4 Q 110 28 92 44 Q 94 14 72 6 L 46 10 Z" fill="#f2e6c8" />
        <P d="M 46 8 Q 72 14 84 16 Q 78 32 48 30 Z" fill="#cdbf9e" sw={3} />
        <circle cx={66} cy={-8} r={3.4} fill={INK} />
        <path d="M 46 6 Q 64 10 80 8" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
        <Blush x={22} y={24} r={11} />
        <Eye x={22} y={-8} s={1.3} open={bl(t, 40)} droop />
        <path d="M -2 -30 Q 22 -44 44 -30 Q 52 -34 58 -24 Q 40 -26 30 -24 Q 14 -30 -2 -30 Z" fill={WHITE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* fluffy back-of-head down */}
        <path d="M -40 -20 Q -58 -28 -50 -6 Q -62 4 -44 14 Q -50 26 -34 28" fill={WHITE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* gold crown band */}
        <path d="M -38 -34 Q 6 -66 54 -34 L 50 -20 Q 6 -48 -34 -20 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -20 -54 L -14 -78 L -6 -58 L 6 -88 L 16 -60 L 26 -80 L 32 -54" fill={GOLD} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={8} cy={-46} r={7} fill={RED} stroke={INK} strokeWidth={2.5} />
        <Dots pts={[[-24, -34], [-12, -42], [24, -42], [38, -34]]} r={2.4} c={RED} />
      </g>
      <Pin x={104} y={-496} r={6} />
      <Pin x={-36} y={-330} r={8} />
    </g>
  );
};

// =====================================================================================
// Sheet
// =====================================================================================
// =====================================================================================
// 12. DOVE (Vibhishana film, 2026-11-18): white dove. mode 'perch' (folded wings, head bob), 'flap' (wings close and open), 'bow' (bows low, pranam). caged = pinjra variant.
// =====================================================================================
const DV = '#f8f3ea', DV2 = '#e3dccd', DV3 = '#c8bfae', DBEAK = '#e8924a', DLEG = '#d9688a';

const DoveCage: React.FC<{t: number}> = ({t}) => {
  const bars = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const sway = Math.sin(t * 0.04) * 1.5;
  const d = (x: number) => `M ${x * 36} -36 C ${x * 41} -190 ${x * 33} -300 ${x * 5} -436`;
  return (
    <g transform={`rotate(${sway} 0 -520)`}>
      <path d="M 0 -520 L 0 -450" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M 0 -520 L 0 -450" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      <circle cx={0} cy={-528} r={14} fill="none" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-528} r={14} fill="none" stroke={GOLD} strokeWidth={4} />
      {bars.map((x) => <path key={x} d={d(x)} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
      {bars.map((x) => <path key={'g' + x} d={d(x)} fill="none" stroke={GOLD_D} strokeWidth={5.5} strokeLinecap="round" />)}
      {bars.map((x) => <path key={'h' + x} d={d(x)} fill="none" stroke="#ffe9a8" strokeWidth={1.6} strokeLinecap="round" transform="translate(-1.6 0)" opacity={0.7} />)}
      <ellipse cx={0} cy={-232} rx={170} ry={20} fill="none" stroke={INK} strokeWidth={10} /><ellipse cx={0} cy={-232} rx={170} ry={20} fill="none" stroke={GOLD} strokeWidth={5} />
      <ellipse cx={0} cy={-392} rx={62} ry={9} fill="none" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={-392} rx={62} ry={9} fill="none" stroke={GOLD} strokeWidth={4} />
      <ellipse cx={0} cy={-440} rx={22} ry={7} fill={GOLD_D} stroke={INK} strokeWidth={3} />
      <path d="M -190 -30 Q 0 -4 190 -30 L 172 4 Q 0 26 -172 4 Z" fill="#8a5a28" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <Dots pts={Array.from({length: 11}, (_, i) => [-150 + i * 30, -8 + Math.sin(i / 10 * Math.PI) * 4] as [number, number])} r={3.2} c={GOLD} />
      <rect x={-34} y={-260} width={68} height={190} rx={6} fill="none" stroke={INK} strokeWidth={9} /><rect x={-34} y={-260} width={68} height={190} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
      <circle cx={26} cy={-165} r={7} fill={RED} stroke={INK} strokeWidth={2.5} />
      <circle cx={-34} cy={-228} r={5} fill={GOLD} stroke={INK} strokeWidth={2.5} /><circle cx={-34} cy={-100} r={5} fill={GOLD} stroke={INK} strokeWidth={2.5} />
    </g>
  );
};

export const Dove: React.FC<{t?: number; mode?: 'perch' | 'flap' | 'bow'; caged?: boolean}> = ({t = 0, mode = 'perch', caged = false}) => {
  const o = mode === 'flap' ? 0.5 + 0.5 * Math.sin(t * 0.14) : 0;
  const bw = mode === 'bow' ? 0.5 - 0.5 * Math.cos(t * 0.05) : 0;
  const bob = mode === 'perch' ? Math.sin(t * 0.07) * 3 : 0;
  const lerp = (a: number, b: number) => a + (b - a) * o;
  const row = (n: number, len: number, w: number, fill: string, closedA: number, openA: number, spC: number, spO: number, tip: string) => (
    Array.from({length: n}, (_, i) => {
      const k = n === 1 ? 0 : i / (n - 1) - 0.5;
      return <Feather key={i} len={len * lerp(0.74, 1)} w={w} fill={fill} a={lerp(closedA + k * spC, openA + k * spO)} tip={tip} quill="rgba(120,100,70,0.35)" />;
    })
  );
  const wing = (dim: boolean) => (
    <g transform={`translate(6 -190)`}>
      {row(6, 150, 22, dim ? DV3 : DV2, -104, -62, 12, 96, GOLD)}
      {row(5, 108, 26, dim ? DV2 : DV, -98, -66, 10, 80, GOLD)}
      {row(4, 66, 28, DV, -92, -70, 8, 56, GOLD)}
      <Pin x={0} y={0} r={6} />
    </g>
  );
  const bird = (
    <g transform={`translate(0 ${bob})`}>
      <g transform={`rotate(${bw * 68} 10 -100) translate(${bw * 8} ${bw * 30})`}>
        {/* tail */}
        <g transform="translate(-80 -128)">
          {[-124, -114, -104].map((a, i) => <Feather key={i} len={118 - i * 6} w={22} fill={i === 1 ? DV : DV2} a={a} tip={GOLD} quill="rgba(120,100,70,0.35)" />)}
        </g>
        {o > 0.02 && <g transform="translate(-6 -6)">{wing(true)}</g>}
        <Blob fill={DV} ds={['M -92 -140 Q -82 -218 0 -226 Q 74 -226 94 -172 Q 106 -118 50 -90 Q -10 -74 -62 -94 Q -98 -106 -92 -140 Z']} />
        <path d="M -40 -96 Q 10 -80 54 -100 Q 26 -112 -10 -108 Z" fill={DV2} />
        <path d="M 30 -118 Q 82 -130 96 -168" fill="none" stroke={DV3} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        {/* near wing */}
        {wing(false)}
        {o <= 0.02 && <Dots pts={[[-30, -176], [-60, -160], [-86, -146]]} r={3.2} c={GOLD} />}
        {/* neck joins head and body */}
        <P d="M 34 -214 Q 64 -252 98 -246 L 112 -208 Q 108 -156 66 -132 Z" fill={DV} />
        <path d="M 60 -198 Q 84 -190 92 -168" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M 60 -198 Q 84 -190 92 -168" fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        <path d="M 60 -198 Q 84 -190 92 -168" fill="none" stroke={RED} strokeWidth={2} strokeDasharray="1 9" strokeLinecap="round" />
        {/* head */}
        <g transform={`translate(86 -252) rotate(${Math.sin(t * 0.06) * 2.5})`}>
          <P d="M -44 6 Q -50 -44 0 -48 Q 50 -46 54 -2 Q 52 36 6 42 Q -40 42 -44 6 Z" fill={DV} />
          <path d="M -34 -22 Q -14 -42 14 -40" fill="none" stroke={DV3} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
          <P d="M 46 -12 L 96 6 L 48 22 Z" fill={DBEAK} sw={3.5} />
          <path d="M 48 4 L 90 6" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
          <ellipse cx={52} cy={-8} rx={8} ry={5} fill="#fff3e0" stroke={INK} strokeWidth={2} />
          <Eye x={20} y={-8} s={0.95} open={bl(t, 40)} flick={false} />
          <Blush x={22} y={20} r={10} />
          <circle cx={6} cy={-36} r={4.6} fill={RED} stroke={INK} strokeWidth={1.5} />
        </g>
        <Pin x={10} y={-100} r={6} />
      </g>
      {/* legs */}
      {[-14, 22].map((x, i) => (
        <g key={i}>
          <Tube pts={[pt(x, -92, 13), pt(x + 2, -48, 10), pt(x + 3, -6, 8)]} fill={i ? '#e68aa2' : DLEG} sw={3.5} />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${x + 3} -4 Q ${x + 20 + k * 6} ${-8 + k * 2} ${x + 28 + k * 7} ${4 + k * 3}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
          {[0, 1, 2].map((k) => <path key={'f' + k} d={`M ${x + 3} -4 Q ${x + 20 + k * 6} ${-8 + k * 2} ${x + 28 + k * 7} ${4 + k * 3}`} fill="none" stroke={i ? '#e68aa2' : DLEG} strokeWidth={3.4} strokeLinecap="round" />)}
          <g transform={`translate(${x + 2} -56)`}><Band y={0} w={12} /></g>
        </g>
      ))}
    </g>
  );
  if (!caged) return bird;
  return (
    <g>
      <DoveCage t={t} />
      <g transform="translate(-6 -22) scale(0.84)">{bird}</g>
      <g opacity={0.9}><DoveCageFront /></g>
    </g>
  );
};
// front bars drawn again over the bird so it sits INSIDE the cage
const DoveCageFront: React.FC = () => {
  const bars = [-3, -1, 1, 3];
  const d = (x: number) => `M ${x * 36} -36 C ${x * 41} -190 ${x * 33} -300 ${x * 5} -436`;
  return (
    <g>
      {bars.map((x) => <path key={x} d={d(x)} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
      {bars.map((x) => <path key={'g' + x} d={d(x)} fill="none" stroke={GOLD_D} strokeWidth={5.5} strokeLinecap="round" />)}
    </g>
  );
};

// =====================================================================================
// 13. JACKAL (siyar): sits on a stone wall and howls (hua-hua). Reads well as a silhouette too.
// =====================================================================================
export const Jackal: React.FC<{t?: number; wall?: boolean}> = ({t = 0, wall = true}) => {
  const FUR = '#a8885a', FURD = '#6e5a3a', FURL = '#e6d4a8', SADDLE = '#5a4630';
  const h = 0.5 + 0.5 * Math.sin(t * 0.09);     // howl cycle
  const jaw = 4 + h * 22;                          // jaw opening, degrees
  const lift = Math.sin(t * 0.045) * 2;
  const WY = -176;                                 // top of the wall
  return (
    <g>
      {wall && (
        <g>
          <rect x={-320} y={WY} width={640} height={-WY} fill="#8f7e66" stroke={INK} strokeWidth={SW} />
          {[0, 1, 2, 3].map((r) => <line key={r} x1={-320} x2={320} y1={WY + 34 + r * 36} y2={WY + 34 + r * 36} stroke={INK} strokeWidth={2.5} opacity={0.55} />)}
          {[0, 1, 2, 3, 4].map((r) => Array.from({length: 7}, (_, k) => <line key={r + '-' + k} x1={-320 + k * 92 + (r % 2) * 46} x2={-320 + k * 92 + (r % 2) * 46} y1={WY + r * 36 - (r === 0 ? 0 : 2)} y2={WY + r * 36 + 34} stroke={INK} strokeWidth={2.5} opacity={0.5} />))}
          <rect x={-336} y={WY - 24} width={672} height={26} rx={4} fill="#6a5a46" stroke={INK} strokeWidth={SW} />
          <Dots pts={Array.from({length: 22}, (_, i) => [-320 + i * 30.5, WY - 11] as [number, number])} r={3.2} c={GOLD} />
          {[-300, 300].map((x) => <path key={x} d={`M ${x - 34} ${WY - 24} L ${x - 34} ${WY - 62} L ${x + 34} ${WY - 62} L ${x + 34} ${WY - 24} Z`} fill="#8f7e66" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />)}
        </g>
      )}
      <g transform={`translate(0 ${WY - 24 + lift})`}>
        {/* tail draped over the wall front */}
        <Tube pts={[pt(-118, -20, 40), pt(-188, 0, 46), pt(-232, 52, 42), pt(-236, 118, 30)]} fill={FUR} />
        <path d="M -236 108 Q -252 140 -234 160 Q -214 140 -222 108 Z" fill={SADDLE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* far foreleg */}
        <Tube pts={[pt(40, -62, 30), pt(46, -22, 24), pt(48, 0, 20)]} fill={FURD} />
        {/* haunch + body */}
        <Blob fill={FUR} ds={['M -128 0 Q -158 -86 -86 -138 Q -26 -166 22 -140 L 62 -88 Q 90 -46 68 0 Z']} />
        <path d="M -118 -40 Q -76 -146 20 -138 Q -40 -96 -50 -20 Z" fill={SADDLE} opacity={0.75} />
        <path d="M 6 -98 Q 62 -90 70 -28" fill="none" stroke={FURL} strokeWidth={14} strokeLinecap="round" opacity={0.9} />
        <ellipse cx={-70} cy={-14} rx={52} ry={26} fill="#8a6e46" stroke={INK} strokeWidth={SW} />
        <path d="M -100 -14 Q -70 -34 -40 -14" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="1 8" strokeLinecap="round" />
        {/* neck + head raised, howling */}
        <Tube pts={[pt(14, -128, 76), pt(52, -184, 62), pt(92, -240, 48)]} fill={FUR} />
        <path d="M 40 -150 Q 78 -190 104 -226" fill="none" stroke={FURL} strokeWidth={16} strokeLinecap="round" opacity={0.85} />
        <g transform={`translate(112 -262) rotate(-26)`}>
          {/* ear */}
          <P d="M -30 -22 L -52 -92 L 4 -50 Z" fill={FURD} />
          <path d="M -30 -30 L -42 -68 L -8 -46 Z" fill="#e8a99a" opacity={0.85} />
          {/* skull + upper muzzle */}
          <P d="M -34 4 Q -40 -42 0 -44 Q 34 -44 44 -22 L 110 -22 Q 124 -14 116 -2 L 40 14 Q 30 40 0 40 Q -30 40 -34 4 Z" fill={FUR} />
          <ellipse cx={116} cy={-16} rx={10} ry={8} fill="#2a1a12" stroke={INK} strokeWidth={2.5} />
          {/* lower jaw, opens as it howls */}
          <g transform={`translate(30 16) rotate(${jaw})`}>
            <P d="M 0 0 L 84 -4 Q 94 4 84 10 L 6 22 Q -10 16 0 0 Z" fill={FURL} />
            <path d="M 14 -2 L 18 -12 L 24 -2 M 40 -2 L 44 -12 L 50 -2" fill="#fff" stroke={INK} strokeWidth={1.8} />
          </g>
          <path d="M 40 12 Q 80 10 106 -2" fill="#6a1a14" stroke={INK} strokeWidth={2} opacity={h > 0.15 ? 0.85 : 0} />
          <Eye x={20} y={-14} s={0.8} open={0.45} flick={false} droop />
          <path d="M 4 -34 Q 22 -40 40 -28" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        </g>
        {/* near foreleg */}
        <Tube pts={[pt(62, -66, 32), pt(70, -24, 26), pt(72, -2, 22)]} fill={FUR} />
        <path d="M 58 2 Q 74 -4 94 2 Q 90 10 58 10 Z" fill={FURD} stroke={INK} strokeWidth={3} />
        <Pin x={66} y={-70} r={6} />
        {/* sound arcs */}
        {[0, 1, 2].map((i) => {
          const a = ((t * 0.9 + i * 22) % 66) / 66;
          return <path key={i} d={`M ${176 + a * 70} ${-346 - a * 40} q ${14 + a * 8} ${-18 - a * 6} ${4} ${-40 - a * 12}`} fill="none" stroke="#fff3d0" strokeWidth={5 - a * 3} strokeLinecap="round" opacity={(1 - a) * 0.8} />;
        })}
      </g>
    </g>
  );
};

// =====================================================================================
// 14. ELEPHANT OF LANKA: grey war elephant (not Airavata). Iron head plate, ragged ears, capped tusks, crimson battle cloth, banner.
//     turn 0..1: the head swings away from the keeper standing in front of it.
// =====================================================================================
const EG = '#8c8996', EGD = '#625f6c', EGL = '#a9a6b3', IRON = '#4a4a56', IRON_L = '#80808e', IVORY = '#efe4c8', CRIM = '#6a1a22';
export const ElephantLanka: React.FC<{t?: number; turn?: number}> = ({t = 0, turn = 0}) => {
  const sw = Math.sin(t * 0.07);
  const tr = (k: number) => sw * k;
  const trunk = [pt(280, -330, 76), pt(305, -255, 64), pt(322, -175, 50), pt(338 + tr(4), -112, 38), pt(378 + tr(10), -78, 30), pt(422 + tr(14), -92 + tr(4), 24), pt(436 + tr(14), -134 + tr(6), 19), pt(414 + tr(12), -158 + tr(6), 15)];
  const tusk = [pt(282, -318, 30), pt(334, -258, 26), pt(402, -256, 17), pt(448, -308, 7)];
  return (
    <g>
      {/* banner pole + flag on the back */}
      <g transform={`rotate(${sw * 1.2} -70 -440)`}>
        <rect x={-76} y={-720} width={10} height={300} rx={4} fill="#5a3a1c" stroke={INK} strokeWidth={3} />
        <path d={`M -66 -716 Q -10 ${-730 + sw * 4} 48 ${-704} L 30 ${-672 + sw * 4} Q -16 ${-690} -66 ${-676} Z`} fill="#b8302a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <circle cx={-22} cy={-696} r={11} fill={GOLD} stroke={INK} strokeWidth={2.5} />
        <path d="M -76 -720 L -71 -744 L -66 -720 Z" fill={IRON_L} stroke={INK} strokeWidth={2.5} />
      </g>
      {/* tail */}
      <Tube pts={[pt(-232, -330, 18), pt(-268, -298, 16), pt(-282, -230, 14), pt(-268 + tr(-5), -158, 12)]} fill={EGD} />
      <path d={`M ${-268 + tr(-5)} -168 Q ${-290 + tr(-5)} -132 ${-270 + tr(-5)} -112 Q ${-248 + tr(-5)} -130 ${-268 + tr(-5)} -168 Z`} fill={IRON} stroke={INK} strokeWidth={SW} />
      {/* far legs */}
      <QLeg x={-96} y={-200} L1={100} L2={102} w0={84} w1={62} w2={54} a1={-3} a2={5} fill={EGD} hoof="elephant" anklet={false} />
      <QLeg x={72} y={-200} L1={100} L2={102} w0={84} w1={62} w2={54} a1={5} a2={-4} fill={EGD} hoof="elephant" anklet={false} />
      {/* body */}
      <Blob fill={EG} ds={['M -240 -300 Q -252 -434 -120 -442 L 60 -432 Q 134 -420 142 -330 Q 150 -232 100 -190 L -200 -180 Q -252 -200 -240 -300 Z']} />
      {/* skin wrinkles + old scars */}
      <path d="M -200 -250 Q -170 -230 -150 -262 M -120 -214 Q -90 -194 -64 -222 M -210 -360 Q -184 -344 -164 -370 M 60 -240 Q 90 -222 112 -250" fill="none" stroke={EGD} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      <path d="M -60 -400 L -30 -360 M -50 -410 L -10 -372" stroke="#c9c3d0" strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
      {/* near legs */}
      <QLeg x={-204} y={-200} L1={100} L2={102} w0={88} w1={64} w2={56} a1={6} a2={-11} fill={EG} hoof="elephant" anklet={false} />
      <QLeg x={92} y={-200} L1={100} L2={102} w0={88} w1={64} w2={56} a1={-4} a2={6} fill={EG} hoof="elephant" anklet={false} />
      {[-204, 92].map((x) => <g key={x} transform={`translate(${x + (x < 0 ? 4 : -2)} -78)`}><Band y={0} w={58} c={IRON_L} dot="#2a2a34" /></g>)}
      {/* head (turns away from the keeper) */}
      <g transform={`translate(150 -300) rotate(${-turn * 30}) scale(1.36) translate(-150 300)`}>
        <Blob fill={EG} ds={['M 106 -420 Q 150 -482 222 -472 Q 292 -452 302 -382 Q 306 -330 282 -290 Q 242 -240 190 -250 Q 118 -270 104 -330 Z']} />
        {/* capped tusk */}
        <Tube pts={tusk} fill={IVORY} />
        <path d="M 440 -296 Q 452 -306 456 -318 L 444 -322 Q 436 -310 430 -298 Z" fill={IRON_L} stroke={INK} strokeWidth={2.5} />
        <circle cx={tusk[0].x + 6} cy={tusk[0].y + 6} r={tusk[0].w * 0.52} fill={IRON_L} stroke={INK} strokeWidth={2.5} />
        {/* trunk */}
        <Tube pts={trunk} fill={EG} ridges={{c: EGD, every: 3}} />
        <g>{[0.3, 0.62].map((k, i) => { const s = sample(trunk, 8); const p = s[Math.floor(k * (s.length - 1))]; const {nx, ny} = norm(s, Math.floor(k * (s.length - 1))); return <g key={i}><line x1={p.x + nx * p.w * 0.5} y1={p.y + ny * p.w * 0.5} x2={p.x - nx * p.w * 0.5} y2={p.y - ny * p.w * 0.5} stroke={IRON_L} strokeWidth={8} strokeLinecap="round" /><circle cx={p.x} cy={p.y} r={2.6} fill="#2a2a34" /></g>; })}</g>
        {/* iron face plate with spikes and rivets, red tassels */}
        <path d="M 140 -452 Q 190 -498 258 -474 L 276 -430 Q 290 -392 284 -336 Q 262 -348 244 -392 Q 200 -430 150 -420 Z" fill={IRON} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 156 -444 Q 196 -480 252 -462 L 266 -428 Q 238 -440 196 -424 Q 170 -420 156 -428 Z" fill={IRON_L} opacity={0.55} />
        {[[196, -480], [226, -482], [256, -462]].map(([x, y], i) => <path key={i} d={`M ${x - 9} ${y + 8} L ${x} ${y - 30} L ${x + 9} ${y + 8} Z`} fill={IRON_L} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />)}
        <Dots pts={[[166, -436], [190, -444], [214, -450], [238, -444], [258, -420], [266, -392]]} r={3.4} c="#c9c9d6" />
        <path d="M 272 -418 L 282 -384 M 282 -418 L 296 -388" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        {/* ragged ear */}
        <g transform={`rotate(${Math.sin(t * 0.09) * 3} 150 -400)`}>
          <P d="M 156 -420 Q 80 -462 52 -396 L 36 -366 L 56 -350 L 40 -318 L 66 -298 L 84 -262 Q 140 -270 160 -330 Z" fill={EGD} />
          <path d="M 142 -398 Q 92 -426 72 -378 L 66 -330 Q 92 -300 128 -322 Z" fill="#b8a0a8" opacity={0.6} />
        </g>
        <circle cx={204} cy={-452} r={8} fill={IRON_L} stroke={INK} strokeWidth={2.5} />
        <Eye x={238} y={-386} s={1.15} open={bl(t)} flick={false} droop iris="#4a2a14" />
        <path d="M 288 -296 Q 300 -286 316 -290" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      </g>
      <Pin x={150} y={-300} r={8} />
      {/* battle cloth (crimson, iron studs) */}
      <path d="M -170 -440 Q -60 -470 50 -434 L 50 -420 L -170 -420 Z" fill={IRON} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <Cloth x={-182} y={-428} w={238} h={196} n={6} fill={CRIM} sway={Math.sin(t * 0.05) * 1.2} />
      <Dots pts={Array.from({length: 11}, (_, i) => [-168 + i * 21, -366] as [number, number])} r={4} c="#b8b8c8" />
      {/* iron chain */}
      <path d="M 118 -318 Q 172 -228 262 -268" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M 118 -318 Q 172 -228 262 -268" fill="none" stroke={IRON_L} strokeWidth={6} strokeDasharray="10 5" strokeLinecap="round" />
      {[-150, -100, -50, 0, 40].map((x, i) => <g key={i} transform={`translate(${x} -216)`}><path d="M -8 0 L 0 18 L 8 0 Z" fill={IRON_L} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" /></g>)}
    </g>
  );
};

type Slot = {C: React.ComponentType<any>; props?: any; w: number; h: number; ox: number; oy?: number; label: string; boost?: number};
const SHEETS: Slot[][] = [
  [
    {C: Garuda, props: {wings: 'spread'}, w: 600, h: 780, ox: -95, label: 'Garuda'},
    {C: Shesha, w: 640, h: 800, ox: -45, label: 'Shesha', boost: 1.08},
    {C: Airavata, props: {tusks: 6}, w: 740, h: 560, ox: 80, label: 'Airavata', boost: 1.12},
    {C: Ashva, w: 640, h: 760, ox: 10, label: 'Ashva', boost: 1.05},
    {C: Kamadhenu, props: {wings: false}, w: 580, h: 520, ox: 33, label: 'Kamadhenu', boost: 1.1},
  ],
  [
    {C: GoldenDeer, props: {leap: 0}, w: 560, h: 720, ox: 40, label: 'Golden Deer'},
    {C: Nandi, props: {pose: 'sit'}, w: 640, h: 500, ox: 30, label: 'Nandi'},
    {C: Lion, w: 720, h: 520, ox: -30, label: 'Lion'},
    {C: Crow, w: 640, h: 440, ox: 20, label: 'Kakbhushundi', boost: 1.1},
    {C: Jatayu, w: 760, h: 700, ox: -48, label: 'Jatayu', boost: 1.05},
  ],
  [
    {C: Garuda, props: {wings: 'folded'}, w: 0, h: 0, ox: 0, label: 'Garuda (folded)'},
    {C: Vasuki, props: {pose: 'rope'}, w: 0, h: 0, ox: 0, label: 'Vasuki (rope)'},
    {C: Ashva, props: {gallop: 1}, w: 0, h: 0, ox: 0, label: 'Ashva (gallop)'},
    {C: Garuda, props: {amrit: true}, w: 0, h: 0, ox: 0, label: 'Garuda (amrit)'},
    {C: GoldenDeer, props: {leap: 1}, w: 0, h: 0, ox: 0, label: 'Golden Deer (leap)'},
  ],
  [
    {C: Garuda, props: {wings: 'spread'}, w: 0, h: 0, ox: 0, label: 'Garuda'},
    {C: Shesha, props: {hoods: 7}, w: 0, h: 0, ox: 0, label: 'Shesha'},
    {C: Vasuki, props: {pose: 'rise'}, w: 0, h: 0, ox: 0, label: 'Vasuki'},
  ],
  // sheet 5: Vibhishana film (2026-11-18)
  [
    {C: Dove, props: {mode: 'flap'}, w: 0, h: 0, ox: 0, label: 'Dove (wings)'},
    {C: Dove, props: {mode: 'bow'}, w: 0, h: 0, ox: 0, label: 'Dove (bows)'},
    {C: Dove, props: {caged: true}, w: 0, h: 0, ox: 0, label: 'Dove (caged)'},
    {C: Jackal, w: 0, h: 0, ox: 0, label: 'Jackal (howls on wall)'},
    {C: ElephantLanka, props: {turn: 0.7}, w: 0, h: 0, ox: 0, label: 'Elephant of Lanka'},
  ],
];

const SlotView: React.FC<{s: Slot; cx: number; gy: number; slotW: number; frame: number; maxH?: number}> = ({s, cx, gy, slotW, frame, maxH = 720}) => {
  const ref = useRef<SVGGElement>(null);
  const [bb, setBb] = useState<{x: number; y: number; w: number; h: number} | null>(null);
  const [handle] = useState(() => delayRender('creature bbox'));
  useLayoutEffect(() => {
    if (ref.current) {
      const b = ref.current.getBBox();
      setBb({x: b.x, y: b.y, w: b.width, h: b.height});
    }
  }, []);
  useEffect(() => { if (bb) continueRender(handle); }, [bb, handle]);
  const sc = bb ? Math.min(slotW / bb.w, maxH / bb.h) : 1;
  const tx = bb ? cx - (bb.x + bb.w / 2) * sc : cx;
  const ty = bb ? gy - (bb.y + bb.h) * sc : gy;
  return (
    <g>
      <g transform={`translate(${tx} ${ty}) scale(${sc})`} filter="url(#lz-back)" opacity={bb ? 1 : 0}>
        <g ref={ref}><s.C t={frame} {...(s.props || {})} /></g>
      </g>
      <text x={cx} y={gy + 80} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={30} fill="#f6d68a">{s.label}</text>
    </g>
  );
};

export const LeelaCreatureSheet: React.FC<{sheet?: number}> = ({sheet = 1}) => {
  const frame = useCurrentFrame();
  const slots = SHEETS[(sheet || 1) - 1] ?? SHEETS[0];
  const SLOT = sheet === 4 ? 640 : 384, GY = sheet === 4 ? 880 : 850;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #9a6a3c 0%, #5a3a20 55%, #24140a 100%)'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Defs />
        {slots.map((s, i) => <SlotView key={i} s={s} cx={SLOT / 2 + i * SLOT} gy={GY} slotW={SLOT * 0.96} frame={frame} maxH={sheet === 4 ? 790 : 720} />)}
      </svg>
    </AbsoluteFill>
  );
};
