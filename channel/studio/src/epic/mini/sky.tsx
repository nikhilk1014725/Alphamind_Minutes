// Epic Miniature kit, part 1: sky, sun, clouds, birds, haze, flags, domes, arches, trees, grass.
// Flat shapes, two tones, no outline on scenery (W1). Every piece moves a little (ambient movers).
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {CamCtx, darken, lighten, mix, rnd} from '../style';
import {C, usePal} from './theme';

export const W = 1080;
export const H = 1920;
const cid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

// Moves its children with the camera: far layers move less (W2 parallax depths).
export const Par: React.FC<{depth: number; children: React.ReactNode}> = ({depth, children}) => {
  const {dx} = React.useContext(CamCtx);
  return <g transform={`translate(${dx * depth} 0)`}>{children}</g>;
};

// A soft pool of light (lamp, sun, ember, flash).
export const Glow: React.FC<{x: number; y: number; r: number; color: string; o?: number}> = ({x, y, r, color, o = 0.6}) => {
  const id = cid(useId());
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs><radialGradient id={id}><stop offset="0%" stopColor={color} stopOpacity={o} /><stop offset="100%" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
};

// Three-stop sky from the top of the frame down to `to`.
export const SkyBg: React.FC<{to?: number}> = ({to = 1100}) => {
  const p = usePal();
  const id = cid(useId());
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} /><stop offset="55%" stopColor={p.skyMid} /><stop offset="100%" stopColor={p.skyHor} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={to} fill={`url(#${id})`} />
    </g>
  );
};

// Sun with a ring and slowly turning rays.
export const SunDisc: React.FC<{x: number; y: number; r: number; ring?: boolean}> = ({x, y, r, ring = true}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const rays = Array.from({length: 14}, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + f * 0.0011;
    const r0 = r * 1.2;
    const r1 = r * 3.3;
    const w = 0.07;
    return `M${x + Math.cos(a - w) * r0},${y + Math.sin(a - w) * r0} L${x + Math.cos(a) * r1},${y + Math.sin(a) * r1} L${x + Math.cos(a + w) * r0},${y + Math.sin(a + w) * r0} Z`;
  });
  return (
    <g>
      <g opacity={0.09}>{rays.map((d, i) => <path key={i} d={d} fill="#FFF0C0" />)}</g>
      {ring && <circle cx={x} cy={y} r={r * 2.1} fill={p.sunRing} opacity={0.28} />}
      <circle cx={x} cy={y} r={r * 1.35} fill={p.sunRing} opacity={0.5} />
      <circle cx={x} cy={y} r={r} fill={p.sun} />
    </g>
  );
};

// Pahari-style cloud: a swirling ribbon with a shade line under it (not a puff).
export const SwirlCloud: React.FC<{x: number; y: number; s?: number; flip?: boolean; drift?: number}> = ({x, y, s = 1, flip = false, drift = 6}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const dx = Math.sin(f / 120 + x) * drift;
  return (
    <g transform={`translate(${x + dx} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <path d="M-120,10 C-110,-26 -70,-38 -40,-20 C-30,-60 30,-70 56,-36 C84,-52 126,-30 120,6 C110,22 60,18 30,24 C-10,30 -70,28 -120,10 Z" fill={p.cloud} />
      <path d="M-100,20 C-60,34 0,34 40,30 C80,26 104,24 114,14" fill="none" stroke={p.cloudShade} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      <path d="M-58,-6 C-50,-22 -30,-18 -34,-4 C-38,6 -52,2 -50,-6" fill="none" stroke={p.cloudShade} strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />
      <path d="M40,-18 C48,-32 68,-26 62,-12 C58,-2 44,-6 46,-14" fill="none" stroke={p.cloudShade} strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

// A small flock of chevrons that flap and drift.
export const Birds: React.FC<{x: number; y: number; n?: number; s?: number; seed?: number; color?: string; speed?: number}> = ({x, y, n = 4, s = 1, seed = 0, color = C.ink, speed = 0.7}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const bx = x + i * 52 * s + ((f * speed + i * 40) % 260) - 130 + rnd(i, seed) * 20;
        const by = y + Math.sin(i * 2.1 + seed) * 26 * s + Math.sin(f / 40 + i) * 6;
        const flap = Math.sin(f * 0.9 + i * 1.7) * 7 * s;
        return <path key={i} d={`M${bx - 16 * s},${by - flap} Q${bx - 6 * s},${by - 12 * s - flap * 0.4} ${bx},${by} Q${bx + 6 * s},${by - 12 * s - flap * 0.4} ${bx + 16 * s},${by - flap}`} fill="none" stroke={color} strokeWidth={2.6 * s} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </g>
  );
};

// A soft horizontal band of haze that drifts.
export const HazeBand: React.FC<{y: number; h?: number; o?: number; seed?: number}> = ({y, h = 90, o = 0.2, seed = 0}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const dx = Math.sin(f / 150 + seed * 3) * 36;
  return <ellipse cx={540 + dx} cy={y} rx={760} ry={h / 2} fill={p.haze} opacity={o} />;
};

// Swallow-tail pennant on a pole.
export const Flag: React.FC<{x: number; y: number; h?: number; color?: string; seed?: number}> = ({x, y, h = 120, color = C.saffron, seed = 0}) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 5 + seed) * 5;
  const fh = h * 0.34;
  const fw = h * 0.55;
  return (
    <g>
      <path d={`M${x},${y} L${x},${y - h}`} stroke={C.goldS} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x} cy={y - h - 2} r={5} fill={C.gold} />
      <path d={`M${x},${y - h + 6} Q${x + fw * 0.5},${y - h + 6 + w} ${x + fw},${y - h + 8 + w} L${x + fw * 0.76},${y - h + 6 + fh * 0.5 + w} L${x + fw},${y - h + fh + w * 0.6} Q${x + fw * 0.5},${y - h + fh - w} ${x},${y - h + fh} Z`} fill={color} />
    </g>
  );
};

// Dome with a kalash and an optional flag.
export const Dome: React.FC<{x: number; y: number; w: number; h: number; color: string; shade?: string; flag?: boolean; seed?: number; base?: boolean}> = ({x, y, w, h, color, shade, flag = true, seed = 0, base = true}) => {
  const sh = shade ?? darken(color, 0.1);
  return (
    <g>
      {base && <rect x={x - w * 0.5} y={y - h * 0.08} width={w} height={h * 0.2} fill={color} />}
      <path d={`M${x - w * 0.5},${y} C${x - w * 0.5},${y - h * 1.15} ${x + w * 0.5},${y - h * 1.15} ${x + w * 0.5},${y} Z`} fill={color} />
      <path d={`M${x + w * 0.05},${y - h * 0.95} C${x + w * 0.52},${y - h * 0.8} ${x + w * 0.5},${y - h * 0.2} ${x + w * 0.5},${y} L${x + w * 0.05},${y} Z`} fill={sh} opacity={0.55} />
      <path d={`M${x - 8},${y - h * 0.86} L${x},${y - h * 1.0} L${x + 8},${y - h * 0.86} Z`} fill={C.gold} />
      <circle cx={x} cy={y - h * 0.9} r={Math.max(5, w * 0.03)} fill={C.gold} />
      {flag && <Flag x={x} y={y - h * 0.92} h={Math.max(70, h * 0.5)} seed={seed} />}
    </g>
  );
};

// Small pavilion (chhatri): four posts and a small dome.
export const Chhatri: React.FC<{x: number; y: number; w?: number; color: string; shade?: string}> = ({x, y, w = 120, color, shade}) => {
  const sh = shade ?? darken(color, 0.12);
  return (
    <g>
      <rect x={x - w * 0.5} y={y - w * 0.5} width={w * 0.1} height={w * 0.5} fill={sh} />
      <rect x={x + w * 0.4} y={y - w * 0.5} width={w * 0.1} height={w * 0.5} fill={sh} />
      <rect x={x - w * 0.05} y={y - w * 0.5} width={w * 0.1} height={w * 0.5} fill={sh} />
      <rect x={x - w * 0.55} y={y - w * 0.56} width={w * 1.1} height={w * 0.08} fill={color} />
      <path d={`M${x - w * 0.42},${y - w * 0.56} C${x - w * 0.42},${y - w * 1.1} ${x + w * 0.42},${y - w * 1.1} ${x + w * 0.42},${y - w * 0.56} Z`} fill={color} />
      <circle cx={x} cy={y - w * 0.95} r={w * 0.04} fill={C.gold} />
    </g>
  );
};

// An ogee (onion-shaped) arch outline, for windows, doorways and portrait frames.
export const archPath = (x: number, y: number, w: number, h: number) => {
  const cx = x + w / 2;
  return `M${x},${y + h} L${x},${y + h * 0.42} C${x},${y + h * 0.24} ${cx - w * 0.28},${y + h * 0.2} ${cx - w * 0.08},${y + h * 0.1} C${cx - w * 0.02},${y + h * 0.06} ${cx},${y + h * 0.03} ${cx},${y} C${cx},${y + h * 0.03} ${cx + w * 0.02},${y + h * 0.06} ${cx + w * 0.08},${y + h * 0.1} C${cx + w * 0.28},${y + h * 0.2} ${x + w},${y + h * 0.24} ${x + w},${y + h * 0.42} L${x + w},${y + h} Z`;
};

// Row of vase-shaped balusters with a top rail.
export const Balustrade: React.FC<{y: number; x0?: number; x1?: number; color: string; shade: string; h?: number}> = ({y, x0 = 0, x1 = W, color, shade, h = 90}) => {
  const n = Math.floor((x1 - x0) / 56);
  return (
    <g>
      {Array.from({length: n + 1}, (_, i) => {
        const x = x0 + i * 56 + 20;
        return <path key={i} d={`M${x - 8},${y} C${x - 22},${y - h * 0.3} ${x - 20},${y - h * 0.6} ${x - 8},${y - h} L${x + 8},${y - h} C${x + 20},${y - h * 0.6} ${x + 22},${y - h * 0.3} ${x + 8},${y} Z`} fill={color} />;
      })}
      <rect x={x0} y={y - h - 14} width={x1 - x0} height={16} fill={shade} />
      <rect x={x0} y={y - 2} width={x1 - x0} height={14} fill={shade} />
    </g>
  );
};

// A tree of scalloped leaf layers with comma-shaped leaf dabs. tone 1 far, 2 mid, 3 near.
export const LeafTree: React.FC<{x: number; y: number; s?: number; seed?: number; sway?: number; tone?: 1 | 2 | 3; roots?: boolean}> = ({x, y, s = 1, seed = 0, sway = 1, tone = 2, roots = false}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const base = tone === 1 ? p.tree1 : tone === 2 ? p.tree2 : p.tree3;
  const lo = mix(base, p.leafShade, 0.55);
  const hi = mix(base, p.leafLight, 0.55);
  const sw = Math.sin(f / 38 + seed * 2) * 1.2 * sway;
  const blobs = Array.from({length: 9}, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    const rr = 120 + rnd(i, seed) * 36;
    return {cx: Math.cos(a) * (96 + rnd(i, seed + 3) * 40), cy: -440 + Math.sin(a) * 72 + rnd(i, seed + 5) * 24, r: rr * 0.6};
  });
  const dabs = Array.from({length: 16}, (_, i) => ({cx: (rnd(i, seed + 7) - 0.5) * 300, cy: -470 + (rnd(i, seed + 9) - 0.5) * 190, a: rnd(i, seed + 11) * 360}));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26,0 C-20,-120 -14,-220 -10,-330 L10,-330 C16,-220 22,-120 28,0 Z" fill={p.trunk} />
      <path d="M2,0 C6,-120 8,-220 6,-330 L10,-330 C16,-220 22,-120 28,0 Z" fill={p.trunkShade} opacity={0.6} />
      {roots && [-70, -42, 40, 72].map((rx, i) => <path key={i} d={`M${rx * 0.3},-230 C${rx * 0.6},-120 ${rx},-40 ${rx * 1.05},0`} stroke={p.trunkShade} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      <g transform={`rotate(${sw} 0 -330)`}>
        {blobs.map((b, i) => <circle key={i} cx={b.cx} cy={b.cy + 12} r={b.r} fill={lo} />)}
        {blobs.map((b, i) => <circle key={`b${i}`} cx={b.cx} cy={b.cy} r={b.r * 0.93} fill={base} />)}
        <circle cx={0} cy={-470} r={110} fill={base} />
        {dabs.map((d, i) => (
          <path key={i} d="M-9,0 C-5,-12 5,-12 9,0 C4,4 -4,4 -9,0 Z" transform={`translate(${d.cx} ${d.cy}) rotate(${d.a})`} fill={hi} opacity={0.85} />
        ))}
      </g>
    </g>
  );
};

// Tufts of grass over a band of ground.
export const GrassTufts: React.FC<{y0: number; y1: number; n?: number; seed?: number; color?: string; s?: number; sway?: number}> = ({y0, y1, n = 26, seed = 0, color, s = 1, sway = 1}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const col = color ?? p.tree3;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const x = rnd(i, seed) * (W + 80) - 40;
        const y = y0 + rnd(i, seed + 1) * (y1 - y0);
        const k = (0.7 + rnd(i, seed + 2) * 0.7) * s;
        const w = Math.sin(f / 30 + i) * 3 * sway;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d={`M-12,0 Q-10,-18 ${-8 + w},-34`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d={`M0,0 Q0,-22 ${w},-44`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d={`M12,0 Q10,-18 ${8 + w},-32`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// A scalloped hill or far silhouette band.
export const Mounds: React.FC<{y: number; color: string; amp?: number; seed?: number; n?: number; to?: number}> = ({y, color, amp = 60, seed = 0, n = 6, to = 1920}) => {
  let d = `M-40,${to} L-40,${y}`;
  const step = (W + 80) / n;
  for (let i = 0; i < n; i++) {
    const x0 = -40 + i * step;
    const hh = amp * (0.6 + rnd(i, seed) * 0.8);
    d += ` C${x0 + step * 0.15},${y - hh} ${x0 + step * 0.85},${y - hh} ${x0 + step},${y}`;
  }
  return <path d={d + ` L${W + 40},${to} Z`} fill={color} />;
};

export {lighten, darken, mix, rnd};
