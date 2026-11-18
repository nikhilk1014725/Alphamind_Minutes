import React from 'react';
import {ramp} from '../stage/props';
import {Door} from './SoftProps';

// Small props for the Vibhishana film (visual-plan section 13), soft style: flat shapes, no outlines, built from rects, circles and paths only.
// World = 1920 x 1080. Every prop takes world coordinates; `f` = local frame, `t` = local seconds where it animates.
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const polyAt = (pts: [number, number][], k: number): [number, number] => {
  const seg: number[] = [], tot = pts.reduce((a, p, i) => { if (!i) return 0; const d = Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); seg.push(d); return a + d; }, 0);
  let want = Math.max(0, Math.min(1, k)) * tot;
  for (let i = 0; i < seg.length; i++) { if (want <= seg[i]) { const u = seg[i] ? want / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } want -= seg[i]; }
  return pts[pts.length - 1];
};

// GLOW: a soft round light (radial gradient, no hard edge). Used instead of flat translucent circles.
export const Glow: React.FC<{x: number; y: number; r: number; color?: string; a?: number}> = ({x, y, r, color = '#ffcf70', a = 0.35}) => {
  const id = ('vg' + color + a).replace(/[^a-z0-9]/gi, '');
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={a} /><stop offset="0.55" stopColor={color} stopOpacity={a * 0.4} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};

export const SFlame: React.FC<{s?: number; f: number; seed?: number}> = ({s = 1, f, seed = 0}) => (
  <g transform={`scale(${s})`}>
    <path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3.1 + seed) * 0.1})`} />
    <path d="M0 -2 C-9 -10 -8 -28 0 -46 C8 -28 9 -10 0 -2 Z" fill="#fff2c4" />
  </g>
);

// N2 DIYA: a clay lamp. lit 0..1 (0 = unlit with a faint wick). s = scale (1 = 130 px wide).
export const Diya: React.FC<{x: number; y: number; s?: number; lit?: number; f: number; glow?: boolean}> = ({x, y, s = 1, lit = 1, f, glow = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={46} rx={86} ry={11} fill="#000" opacity={0.28} />
    {lit > 0 && glow && <Glow x={0} y={-46} r={230 * lit + Math.sin(f / 5) * 6} a={0.42 * lit} />}
    <path d="M-64 0 C-64 46 64 46 64 0 Z" fill="#c8602a" />
    <path d="M8 0 L64 0 C64 46 28 46 8 38 Z" fill="#8e3e1c" opacity={0.55} />
    <path d="M-64 0 C-72 -10 -80 -14 -92 -16 C-84 -4 -78 4 -64 8 Z" fill="#e8924a" />
    <ellipse cx={0} cy={0} rx={64} ry={12} fill="#e8924a" /><ellipse cx={0} cy={-1} rx={48} ry={7} fill="#3a1a10" />
    <rect x={-34} y={20} width={68} height={8} rx={4} fill="#f2c23a" opacity={0.85} />
    <rect x={-3} y={-14} width={6} height={14} rx={3} fill={lit > 0 ? '#5a2a10' : '#2a1a10'} />
    {lit > 0 && <g transform="translate(0 -12)"><SFlame s={lit * 1.15} f={f} /></g>}
  </g>
);

// N1 MACE: gold mace, held upright (rot 0). Same shape the hanu puppet carries.
export const Mace: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-7} y={-40} width={14} height={190} rx={7} fill="#d9a020" />
    <circle cx={0} cy={-64} r={44} fill="#f2c23a" /><circle cx={-12} cy={-76} r={12} fill="#fff" opacity={0.3} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.047) * 44} cy={-64 + Math.sin(i * 1.047) * 44} r={6} fill="#d9a020" />)}
  </g>
);

// N14 TREES: uprooted trees raised like spears (dark cut-outs with a root ball), `n` of them between x0 and x1; y = hand height.
export const RaisedTrees: React.FC<{x0: number; x1: number; y: number; n: number; seed?: number; f: number; scale?: number}> = ({x0, x1, y, n, seed = 3, f, scale = 1}) => (
  <g>{Array.from({length: n}).map((_, i) => {
    const r = rnd(seed + i * 5.1), x = x0 + ((x1 - x0) * (i + 0.5)) / n, rot = (r - 0.5) * 36 + Math.sin(f / 18 + i) * 2, s = scale * (0.8 + r * 0.5);
    return (
      <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        <rect x={-7} y={-430} width={14} height={470} rx={7} fill="#160e14" />
        <circle cx={0} cy={-470} r={52} fill="#160e14" /><circle cx={-34} cy={-436} r={34} fill="#160e14" /><circle cx={34} cy={-440} r={34} fill="#160e14" />
        <path d="M-30 40 Q-50 70 -62 96 M-10 44 Q-12 80 -20 110 M14 42 Q26 76 40 100" stroke="#160e14" strokeWidth={9} fill="none" strokeLinecap="round" />
        {i % 3 === 1 && <circle cx={0} cy={-30} r={34} fill="#160e14" />}
      </g>
    );
  })}</g>
);

// N14b SPEARS: a row of rakshasa spear tips; they drop one by one as k goes 0..1.
export const Spears: React.FC<{x0: number; x1: number; y: number; n: number; k: number; color?: string}> = ({x0, x1, y, n, k, color = '#14101c'}) => (
  <g>{Array.from({length: n}).map((_, i) => {
    const dk = ramp((i + 1) / (n + 1) - 0.12, (i + 1) / (n + 1) + 0.1, k), x = x0 + ((x1 - x0) * (i + 0.5)) / n;
    return (
      <g key={i} transform={`translate(${x} ${y + dk * 120}) rotate(${dk * (i % 2 ? 28 : -28)})`}>
        <rect x={-5} y={-380} width={10} height={460} rx={5} fill={color} />
        <path d="M0 -470 L-22 -380 H22 Z" fill="#8a96a8" /><path d="M0 -470 L22 -380 H4 Z" fill="#6a7688" opacity={0.7} />
      </g>
    );
  })}</g>
);

// N4 SANDDRAW: macro of wet sand; a fingertip draws a banyan (progress t from t0), then a small flame beside it.
const BAN_A: [number, number][] = [[0, 90], [0, -40], [-70, -80], [-130, -140], [-90, -200], [0, -225], [90, -200], [130, -140], [70, -80], [0, -40]];
const BAN_B: [number, number][] = [[-50, -100], [-64, -10], [-60, 90]];
const BAN_C: [number, number][] = [[50, -100], [66, -10], [62, 90]];
export const SandDraw: React.FC<{t: number; f: number; t0?: number; dur?: number; flame?: boolean}> = ({t, f, t0 = 0.4, dur = 2.4, flame = true}) => {
  const k = ramp(t0, t0 + dur, t), kA = ramp(0, 0.6, k), kB = ramp(0.6, 0.8, k), kC = ramp(0.8, 1, k);
  const cur = kC > 0 && kC < 1 ? polyAt(BAN_C, kC) : kB > 0 && kB < 1 ? polyAt(BAN_B, kB) : kA > 0 && kA < 1 ? polyAt(BAN_A, kA) : null;
  const dash = (kk: number) => ({pathLength: 100, strokeDasharray: `${kk * 100} 100`});
  const pts = (p: [number, number][]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1900} fill="#b8946a" />
      <ellipse cx={960} cy={620} rx={1100} ry={560} fill="#a07c54" opacity={0.55} />
      {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={rnd(i + 3) * 1920} cy={rnd(i + 8) * 1080} rx={5 + rnd(i) * 9} ry={3 + rnd(i) * 4} fill="#7a5a38" opacity={0.25} />)}
      <g transform="translate(900 620) scale(1.5)">
        {[BAN_A, BAN_B, BAN_C].map((p, i) => <path key={i} d={pts(p)} fill="none" stroke="#5a3e24" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" {...dash([kA, kB, kC][i])} />)}
        {flame && t > t0 + dur + 0.3 && <g transform="translate(250 90)"><Glow x={0} y={-40} r={180} a={0.4 * ramp(t0 + dur + 0.3, t0 + dur + 0.8, t)} /><g opacity={ramp(t0 + dur + 0.3, t0 + dur + 0.8, t)}><SFlame s={1.3} f={f} /></g></g>}
      </g>
      {cur && <g transform={`translate(${900 + cur[0] * 1.5} ${620 + cur[1] * 1.5}) rotate(-28)`}><ellipse cx={0} cy={70} rx={30} ry={110} fill="#d9a066" /><ellipse cx={-6} cy={60} rx={14} ry={90} fill="#bf8550" opacity={0.5} /></g>}
    </g>
  );
};

// N5 PYRE: a stack of sandalwood logs; lit 0..1 grows the fire. Logs are rounded rects with ring ends.
export const Pyre: React.FC<{x: number; y: number; s?: number; lit?: number; f: number; torch?: number}> = ({x, y, s = 1, lit = 0, f, torch = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={26} rx={330} ry={26} fill="#000" opacity={0.3} />
    {lit > 0 && <Glow x={0} y={-140} r={520 * lit} color="#ff9a3a" a={0.4} />}
    {[[-150, 0, 300], [150, 0, 300], [0, -50, 300], [-90, -100, 240], [90, -100, 240], [0, -150, 200]].map(([lx, ly, w], i) => (
      <g key={i} transform={`translate(${lx} ${ly}) rotate(${i % 2 ? 3 : -3})`}>
        <rect x={-w / 2} y={-26} width={w} height={52} rx={26} fill={i % 2 ? '#8a5430' : '#7a4a2a'} />
        <rect x={-w / 2} y={-26} width={w} height={20} rx={10} fill="#a8703e" opacity={0.5} />
        <circle cx={w / 2 - 20} cy={0} r={18} fill="#c89a62" /><circle cx={w / 2 - 20} cy={0} r={8} fill="#a8703e" />
      </g>
    ))}
    {lit > 0 && [-140, -60, 20, 100, 170].map((fx, i) => <g key={fx} transform={`translate(${fx} ${-130 - (i % 2) * 20})`} opacity={Math.min(1, lit * 1.4)}><SFlame s={lit * (1.5 + (i % 3) * 0.3)} f={f} seed={i} /></g>)}
    {torch > 0 && <g transform={`translate(${260 - torch * 160} ${-210 + torch * 60}) rotate(-35)`}><rect x={-7} y={0} width={14} height={190} rx={7} fill="#6a4a30" /><g transform="translate(0 -4)"><SFlame s={1.2} f={f} /></g></g>}
  </g>
);

// N6 PHONE: a smartphone. mode: lit (screen glow, one notification), chat (family group chat, optional typing dots), down (face down).
export const Phone: React.FC<{x: number; y: number; s?: number; rot?: number; mode?: 'lit' | 'chat' | 'down'; f: number; typing?: boolean}> = ({x, y, s = 1, rot = 0, mode = 'lit', f, typing = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {mode !== 'down' && <Glow x={0} y={0} r={460} color="#9ad0ff" a={0.32} />}
    <rect x={-112} y={-224} width={224} height={448} rx={36} fill="#14101e" />
    {mode === 'down' ? (
      <g><rect x={-104} y={-216} width={208} height={432} rx={30} fill="#2a2638" /><rect x={-104} y={-216} width={80} height={432} rx={30} fill="#3a3448" opacity={0.5} /><circle cx={-60} cy={-170} r={20} fill="#14101e" /><circle cx={-60} cy={-170} r={9} fill="#3a4a6a" /><circle cx={0} cy={0} r={26} fill="#4a4460" /></g>
    ) : mode === 'lit' ? (
      <g><rect x={-98} y={-210} width={196} height={420} rx={26} fill="#dbeaff" /><rect x={-98} y={-210} width={196} height={110} rx={26} fill="#a8c8f0" /><text x={0} y={-130} textAnchor="middle" fontSize={64} fontFamily="Georgia, serif" fontWeight={700} fill="#3a4a6a">11:48</text>
        <rect x={-80} y={-40} width={160} height={70} rx={16} fill="#fff" /><circle cx={-52} cy={-5} r={18} fill="#e8a060" /><rect x={-26} y={-24} width={84} height={10} rx={5} fill="#8a96b0" /><rect x={-26} y={-6} width={60} height={9} rx={4.5} fill="#bcc6d8" /></g>
    ) : (
      <g><rect x={-98} y={-210} width={196} height={420} rx={26} fill="#1e2a34" /><rect x={-98} y={-210} width={196} height={52} rx={26} fill="#2a6a5a" /><circle cx={-70} cy={-184} r={15} fill="#e8a060" /><rect x={-44} y={-192} width={90} height={12} rx={6} fill="#cfe8dc" />
        {[[-1, -120, 120], [1, -62, 90], [-1, -6, 140], [1, 52, 100]].map(([sd, yy, w], i) => <g key={i}><circle cx={sd < 0 ? -76 : 76} cy={yy + 14} r={13} fill={['#e8a060', '#8ab0e8', '#e88aa0', '#a0d890'][i]} /><rect x={sd < 0 ? -56 : 94 - w - 10} y={yy} width={w} height={36} rx={14} fill={sd < 0 ? '#34424e' : '#2f7a5a'} /></g>)}
        <rect x={-56} y={112} width={104} height={42} rx={16} fill="#34424e" />
        {typing ? [0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 28} cy={133} r={7} fill="#cfe8dc" opacity={0.35 + 0.65 * Math.max(0, Math.sin(f / 4 - i * 1.2))} />) : <rect x={-40} y={128} width={70} height={10} rx={5} fill="#8a96a0" />}
      </g>
    )}
  </g>
);

// N7 BAG: a packed travel bag with a strap and a handle.
export const Bag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={260} ry={26} fill="#000" opacity={0.3} />
    <path d="M-110 -250 C-110 -330 110 -330 110 -250" fill="none" stroke="#5a2a1e" strokeWidth={22} strokeLinecap="round" />
    <rect x={-230} y={-260} width={460} height={260} rx={64} fill="#8a4a3a" />
    <path d="M40 -260 L230 -260 L230 -200 C170 -170 100 -60 90 0 L40 0 Z" fill="#6a3428" opacity={0.6} />
    <rect x={-230} y={-160} width={460} height={20} rx={10} fill="#5a2a1e" /><rect x={-60} y={-176} width={26} height={52} rx={10} fill="#d9a020" />
    <path d="M-230 -140 C-300 -120 -300 -40 -240 -20" fill="none" stroke="#5a2a1e" strokeWidth={14} strokeLinecap="round" />
  </g>
);

// N8 TENHEADS: ten shadow heads with crowns in an arc on a wall. n = how many are shown (for the one-by-one reveal).
export const TenHeads: React.FC<{x?: number; y?: number; s?: number; n?: number; f: number; color?: string; alpha?: number; spread?: number}> = ({x = 960, y = 340, s = 1, n = 10, f, color = '#c8743c', alpha = 0.6, spread = 760}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={alpha}>{Array.from({length: Math.min(10, n)}).map((_, i) => {
    const u = (i - 4.5) / 4.5, px = u * spread, py = u * u * 160 + Math.sin(f / 40 + i) * 3;
    return (
      <g key={i} transform={`translate(${px} ${py}) rotate(${u * 8})`}>
        <rect x={-22} y={20} width={44} height={70} rx={16} fill={color} />
        <circle cx={0} cy={0} r={50} fill={color} />
        <path d="M-44 -30 L-30 -118 L-8 -50 L0 -128 L8 -50 L30 -118 L44 -30 Z" fill={color} />
        <path d="M-52 -10 L-72 -30 L-52 12 Z M52 -10 L72 -30 L52 12 Z" fill={color} />
      </g>
    );
  })}</g>
);

// N9 GOPURAM: a stacked temple tower (5 tiers) with lit windows, dark carved stone. s = scale (1 = 460 px wide at the base).
export const Gopuram: React.FC<{x: number; y: number; s?: number; c1?: string; c2?: string; windows?: boolean; f?: number}> = ({x, y, s = 1, c1 = '#3a2a4a', c2 = '#2a1c38', windows = true, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-230 0 L-210 -90 L210 -90 L230 0 Z" fill={c1} />
    {[0, 1, 2, 3, 4].map((i) => { const w = 400 - i * 66, top = -90 - i * 84; return (
      <g key={i}><path d={`M${-w / 2} ${top} L${-w / 2 + 12} ${top - 84} L${w / 2 - 12} ${top - 84} L${w / 2} ${top} Z`} fill={i % 2 ? c2 : c1} /><path d={`M0 ${top} L${w / 2} ${top} L${w / 2 - 12} ${top - 84} L0 ${top - 84} Z`} fill="#000" opacity={0.18} />
        <rect x={-w / 2 - 8} y={top - 12} width={w + 16} height={14} rx={6} fill={c1} />
        {windows && [-1, 0, 1].map((q) => i < 4 && Math.abs(q) * 60 < w / 2 - 20 ? <rect key={q} x={q * 66 - 12} y={top - 66} width={24} height={40} rx={12} fill="#ffcf70" opacity={0.55 + 0.25 * Math.sin(f / 6 + i + q)} /> : null)}</g>
    ); })}
    <path d="M-30 -516 L-18 -560 L18 -560 L30 -516 Z" fill={c1} /><ellipse cx={0} cy={-568} rx={16} ry={26} fill="#d9a020" />
    <path d="M-60 0 L-60 -60 Q-60 -110 0 -110 Q60 -110 60 -60 L60 0 Z" fill="#14101c" />
  </g>
);

// N9 BIRDS: kind 'circle' = wheeling vultures or crows (V-shaped wings); 'perch' = crows sitting on a tiled roof (roof drawn when roof=true).
export const Birds: React.FC<{kind: 'circle' | 'perch'; x: number; y: number; f: number; n?: number; r?: number; seed?: number; color?: string; s?: number; roof?: boolean}> = ({kind, x, y, f, n = 6, r = 300, seed = 2, color = '#0e0a14', s = 1, roof = true}) => (
  <g>
    {kind === 'perch' && roof && <g><path d={`M${x - 760} ${y + 16} L${x + 760} ${y + 16} L${x + 860} ${y + 120} L${x - 860} ${y + 120} Z`} fill="#7a3a2e" />{Array.from({length: 30}).map((_, i) => <rect key={i} x={x - 840 + i * 56} y={y + 26} width={46} height={86} rx={18} fill={i % 2 ? '#8a4636' : '#6a3026'} />)}<rect x={x - 780} y={y + 4} width={1560} height={20} rx={10} fill="#a8553c" /></g>}
    {Array.from({length: n}).map((_, i) => {
      if (kind === 'circle') {
        const a = f * 0.018 * (0.8 + rnd(seed + i) * 0.5) + (i / n) * 6.283, px = x + Math.cos(a) * r * (0.7 + rnd(seed + i * 3) * 0.5), py = y + Math.sin(a) * r * 0.26 + (rnd(seed + i * 7) - 0.5) * 120, flap = Math.sin(f / 6 + i * 2);
        const sc = s * (0.8 + rnd(seed + i * 11) * 0.6) * (Math.sin(a) > 0 ? 1.15 : 0.9);
        return <g key={i} transform={`translate(${px} ${py}) scale(${sc * (Math.cos(a) > 0 ? -1 : 1)} ${sc})`}><path d={`M-52 4 Q-26 ${-26 - flap * 14} 0 0 Q26 ${-26 - flap * 14} 52 4`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" /><ellipse cx={0} cy={4} rx={9} ry={6} fill={color} /></g>;
      }
      const px = x - 640 + i * (1280 / Math.max(1, n - 1)) + (rnd(seed + i) - 0.5) * 60, hop = Math.max(0, Math.sin(f / 9 + i * 3.1)) > 0.97 ? -8 : 0;
      return <g key={i} transform={`translate(${px} ${y + hop}) scale(${s * (i % 2 ? -1 : 1)} ${s})`}><ellipse cx={0} cy={-16} rx={30} ry={17} fill={color} /><circle cx={26} cy={-30} r={13} fill={color} /><path d="M36 -32 L56 -26 L36 -22 Z" fill="#2a2430" /><path d="M-26 -14 L-64 -6 L-24 -26 Z" fill={color} /><rect x={-8} y={-2} width={4} height={16} fill={color} /><rect x={8} y={-2} width={4} height={16} fill={color} /></g>;
    })}
  </g>
);

// N10 FOLIO: a palm-leaf manuscript on a dark table with a fingertip tracing the lines (progress from t0); optional printed book beside it.
export const Folio: React.FC<{t?: number; t0?: number; dur?: number; book?: boolean; lift?: number; f: number}> = ({t = 0, t0 = 0.4, dur = 2.5, book = false, lift = 0, f}) => {
  const k = ramp(t0, t0 + dur, t), row = Math.min(2, Math.floor(k * 3)), within = (k * 3) % 1;
  const fx = 560 + within * 560, fy = 480 + row * 52 - lift * 80;
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1900} fill="#2e1c14" />
      <ellipse cx={960} cy={560} rx={900} ry={420} fill="#4a3022" opacity={0.7} />
      <g transform={`rotate(-3 960 540)`}>
        <rect x={470} y={410} width={980} height={250} rx={40} fill="#d8c88a" /><rect x={470} y={410} width={980} height={70} rx={36} fill="#e6d89c" opacity={0.7} />
        <circle cx={560} cy={535} r={14} fill="#2e1c14" /><circle cx={1360} cy={535} r={14} fill="#2e1c14" /><path d="M560 535 H1360" stroke="#a8703e" strokeWidth={4} opacity={0.6} />
        {[0, 1, 2].map((r) => <g key={r}>{Array.from({length: 18}).map((_, i) => <rect key={i} x={600 + i * 40} y={462 + r * 52} width={14 + rnd(r * 20 + i) * 22} height={9} rx={4.5} fill="#5a3a20" opacity={0.85} />)}<path d={`M600 ${456 + r * 52} H1330`} stroke="#5a3a20" strokeWidth={3} opacity={0.7} /></g>)}
      </g>
      {book && <g transform="translate(260 760) rotate(-8)"><rect x={0} y={0} width={380} height={260} rx={14} fill="#f4ead2" /><rect x={0} y={0} width={190} height={260} rx={14} fill="#e8dcc0" opacity={0.6} /><rect x={186} y={0} width={8} height={260} fill="#a8956a" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={24} y={36 + i * 40} width={140 - (i % 2) * 30} height={8} rx={4} fill="#3a4a8a" opacity={0.7} />)}{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={216} y={36 + i * 40} width={130 - (i % 3) * 20} height={8} rx={4} fill="#3a4a8a" opacity={0.7} />)}</g>}
      {t > t0 && <g transform={`translate(${fx} ${fy}) rotate(-24)`}><ellipse cx={0} cy={120} rx={34} ry={140} fill="#d9a066" /><ellipse cx={-8} cy={110} rx={14} ry={110} fill="#bf8550" opacity={0.5} /><ellipse cx={0} cy={-8} rx={26} ry={34} fill="#d9a066" /></g>}
      <circle cx={1500} cy={300 + Math.sin(f / 22) * 8} r={26} fill="#ffcf70" opacity={0.4} />
    </g>
  );
};

// N11 POISONCUP: a brass cup tips (t from 0.4) and dark liquid spreads on a stone floor.
export const PoisonCup: React.FC<{t: number; f: number}> = ({t, f}) => {
  const tip = ramp(0.3, 1.2, t) * 78, spread = ramp(1, 3.2, t);
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1900} fill="#241a2c" />
      <path d="M-400 700 L2300 700 L2300 1300 L-400 1300 Z" fill="#3a2c40" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 560} 700 L${i * 560 + 40} 1300`} stroke="#241a2c" strokeWidth={8} />)}
      <ellipse cx={840 + spread * 40} cy={900} rx={40 + spread * 330} ry={10 + spread * 70} fill="#0c1814" />
      <ellipse cx={800 + spread * 20} cy={894} rx={30 + spread * 200} ry={6 + spread * 36} fill="#2a4a40" opacity={0.5} />
      <g transform={`translate(900 ${840 - ramp(0.3, 1.2, t) * 20}) rotate(${-tip})`}>
        <path d="M-70 -120 L70 -120 L50 20 C40 50 -40 50 -50 20 Z" fill="#c8982a" /><path d="M10 -120 L70 -120 L50 20 C46 34 30 44 18 46 Z" fill="#9a7418" opacity={0.6} />
        <ellipse cx={0} cy={-120} rx={70} ry={14} fill="#e8b84a" /><ellipse cx={0} cy={-120} rx={58} ry={9} fill="#0c1814" />
        <rect x={-30} y={48} width={60} height={14} rx={7} fill="#c8982a" />
      </g>
      {t > 0.9 && t < 2.6 && <path d={`M${770} ${790 + (f % 10) * 6} v28`} stroke="#0c1814" strokeWidth={8} strokeLinecap="round" />}
    </g>
  );
};

// N12 EYE: a macro eye filling the frame. tear 0..1, arrows = gold arrow tips reflected in the iris, horse = darker round eye, look = -1..1.
export const Eye: React.FC<{tear?: number; arrows?: boolean; horse?: boolean; look?: number; skin?: string; f: number; wet?: number}> = ({tear = 0, arrows = false, horse = false, look = 0, skin = '#d9a066', f, wet = 0.5}) => {
  const lid = horse ? 150 : 130, iris = horse ? 96 : 80, blink = Math.max(0, Math.sin(f / 26) - 0.96) * 18;
  return (
    <g transform="translate(960 560)">
      <rect x={-1500} y={-900} width={3000} height={1800} fill={skin} />
      <ellipse cx={0} cy={0} rx={700} ry={420} fill="#000" opacity={0.08} />
      <path d={`M-260 0 C-130 ${-lid * 1.5 + blink * 6} 130 ${-lid * 1.5 + blink * 6} 260 0 C130 ${lid * 1.1 - blink * 4} -130 ${lid * 1.1 - blink * 4} -260 0 Z`} fill={horse ? '#2a1c18' : '#f6efe6'} />
      <circle cx={look * 40} cy={-6} r={iris + 18} fill={horse ? '#1a100c' : '#3a2214'} opacity={0.5} />
      <circle cx={look * 40} cy={-6} r={iris} fill={horse ? '#2a1a12' : '#6a3c1e'} /><circle cx={look * 40} cy={-6} r={iris * 0.5} fill="#100808" />
      {arrows && [[-26, -40, 30, 38], [10, -50, 54, 6]].map(([a, b, c, d], i) => <g key={i} opacity={0.75}><line x1={look * 40 + a} y1={b} x2={look * 40 + c} y2={d} stroke="#f2c23a" strokeWidth={6} strokeLinecap="round" /><path d={`M${look * 40 + c} ${d} l-14 -4 l6 -12 Z`} fill="#fff2c4" /></g>)}
      <circle cx={look * 40 - 28} cy={-34} r={16} fill="#fff" opacity={0.9} /><circle cx={look * 40 + 26} cy={16} r={7} fill="#fff" opacity={0.6} />
      <path d={`M-262 0 C-130 ${-lid * 1.5 + blink * 6} 130 ${-lid * 1.5 + blink * 6} 262 0`} fill="none" stroke="#2a1a24" strokeWidth={22} strokeLinecap="round" />
      {Array.from({length: 14}).map((_, i) => { const u = (i - 6.5) / 7, px = u * 250, py = -lid * 1.1 * (1 - u * u) + 6; return <path key={i} d={`M${px} ${py} l${u * 20} -22`} stroke="#2a1a24" strokeWidth={5} strokeLinecap="round" />; })}
      <path d={`M-250 20 C-130 ${lid * 1.1} 130 ${lid * 1.1} 250 20`} fill="none" stroke={skin === '#d9a066' ? '#c08a58' : '#8a6a50'} strokeWidth={8} opacity={0.7} />
      <path d="M-300 -230 C-130 -330 150 -330 330 -210" fill="none" stroke="#2a1a24" strokeWidth={30} strokeLinecap="round" />
      {wet > 0 && <ellipse cx={0} cy={lid * 0.9} rx={210} ry={10} fill="#bfe4ff" opacity={0.35 * wet} />}
      {tear > 0 && <path d={`M-40 ${lid * 0.9} q-34 ${60 + tear * 140} 0 ${100 + tear * 140} q34 -${50} 0 -${100 + tear * 140} Z`} fill="#bfe4ff" opacity={0.9} transform={`translate(0 ${tear * 40})`} />}
    </g>
  );
};

// N13 PLATTER: a brass plate of laddus. out 0..1 slides it off to the right.
export const Platter: React.FC<{x: number; y: number; s?: number; out?: number}> = ({x, y, s = 1, out = 0}) => (
  <g transform={`translate(${x + out * 700 * s} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={26} rx={240} ry={26} fill="#000" opacity={0.3} />
    <ellipse cx={0} cy={0} rx={230} ry={56} fill="#c8982a" /><ellipse cx={0} cy={-6} rx={200} ry={42} fill="#e8b84a" />
    {[[-110, -24], [-40, -34], [30, -26], [100, -30], [-70, -4], [0, -8], [70, -2], [-30, -52], [40, -50]].map(([lx, ly], i) => <g key={i}><circle cx={lx} cy={ly} r={32} fill="#e89a30" /><circle cx={lx - 8} cy={ly - 9} r={10} fill="#f6c870" opacity={0.7} /></g>)}
  </g>
);

// N15 CHAPPALS: one pair of sandals on the floor.
export const Chappals: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -6], [60, 6]].map(([cx, r], i) => <g key={i} transform={`translate(${cx} 0) rotate(${r})`}><ellipse cx={0} cy={0} rx={34} ry={90} fill="#8a5a3a" /><ellipse cx={0} cy={-4} rx={28} ry={82} fill="#a8703e" /><path d="M-26 -30 Q0 -62 26 -30" fill="none" stroke="#5a3820" strokeWidth={10} strokeLinecap="round" /></g>)}
  </g>
);

// N16 THALI: a steel plate with four bowls (curd, rice, sweets, flowers) and a lit diya at the edge.
export const Thali: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={36} rx={380} ry={40} fill="#000" opacity={0.28} />
    <ellipse cx={0} cy={0} rx={360} ry={150} fill="#c8ccd4" /><ellipse cx={0} cy={-8} rx={320} ry={126} fill="#e6e9ee" /><ellipse cx={0} cy={-8} rx={200} ry={78} fill="#d4d8e0" />
    {([[-190, -14, '#f8f4ea', 'curd'], [-60, -48, '#fff6d8', 'rice'], [90, -30, '#f29a1a', 'flowers'], [210, 0, '#e89a30', 'sweets']] as [number, number, string, string][]).map(([bx, by, c, k], i) => (
      <g key={i} transform={`translate(${bx} ${by})`}><ellipse cx={0} cy={6} rx={72} ry={30} fill="#9a7418" /><ellipse cx={0} cy={0} rx={64} ry={26} fill="#c8982a" />
        {k === 'sweets' ? [[-22, -8], [18, -10], [0, -22]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={18} fill={c} />) : k === 'flowers' ? Array.from({length: 7}).map((_, j) => <circle key={j} cx={-36 + j * 12} cy={-10 - (j % 2) * 8} r={13} fill={j % 2 ? '#f29a1a' : '#e8601a'} />) : <ellipse cx={0} cy={-8} rx={46} ry={18} fill={c} />}
      </g>
    ))}
    <g transform="translate(-20 40)"><Diya x={0} y={0} s={0.5} f={f} glow={false} /></g>
  </g>
);

// N17 LANKACUT: Lanka's towers as one black cut-out along a horizon (low alpha = distant). y = baseline.
export const LankaCut: React.FC<{y?: number; alpha?: number; color?: string; s?: number; x0?: number; x1?: number}> = ({y = 640, alpha = 0.3, color = '#10081c', s = 0.9, x0 = 80, x1 = 1840}) => (
  <g opacity={alpha}>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const gx = x0 + ((x1 - x0) * i) / 6, h = [1.0, 0.65, 0.85, 1.15, 0.7, 0.95, 0.6][i]; return <Gopuram key={i} x={gx} y={y} s={s * h * 0.62} c1={color} c2={color} windows={false} />; })}
    <rect x={-200} y={y - 10} width={2400} height={90} fill={color} /></g>
);

// N18 SPLIT: left = a black sword shadow on stone, right = a single unlit diya, a thin gold line between.
export const Split: React.FC<{f: number; lit?: number}> = ({f, lit = 0}) => (
  <g>
    <rect x={-1000} y={-400} width={1958} height={1900} fill="#12101a" /><rect x={962} y={-400} width={2400} height={1900} fill="#241a34" />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M-400 ${i * 200 - 100} H958`} stroke="#1c1a28" strokeWidth={6} />)}
    <g transform="translate(560 560) rotate(18)"><path d="M0 -460 L26 120 L-26 120 Z" fill="#05030a" /><rect x={-92} y={118} width={184} height={30} rx={14} fill="#05030a" /><rect x={-13} y={146} width={26} height={110} rx={10} fill="#05030a" /><circle cx={0} cy={270} r={22} fill="#05030a" /></g>
    <Diya x={1440} y={760} s={2.4} lit={lit} f={f} />
    <rect x={956} y={-400} width={8} height={1900} fill="#f2c23a" opacity={0.85} />
  </g>
);

// N3 DOORSTEP: a house doorstep at night: wall, door, step, gate posts, rangoli, and the diya. lit 0 = unlit and rangoli half smudged; 1 = lit and fresh.
// cracked 0..1 shows a clay pot with a light line through a crack instead of the diya.
export const Doorstep: React.FC<{f: number; lit?: number; cracked?: number; open?: boolean; diya?: boolean}> = ({f, lit = 0, cracked = 0, open = true, diya = true}) => (
  <g>
    <rect x={-600} y={-400} width={3200} height={1250} fill="#2a2038" />
    <rect x={-600} y={850} width={3200} height={700} fill="#3a2c40" />
    <Glow x={960} y={560} r={760} a={0.2 + lit * 0.18} />
    <Door x={960} y={860} s={1.55} f={f} />
    <path d="M520 860 L1400 860 L1460 930 L460 930 Z" fill="#74607a" /><path d="M460 930 L1460 930 L1470 972 L450 972 Z" fill="#54445a" />
    {[300, 1620].map((gx) => <g key={gx}><rect x={gx - 36} y={330} width={72} height={600} rx={34} fill="#4a3a56" /><rect x={gx - 36} y={330} width={30} height={600} rx={15} fill="#3a2c46" opacity={0.7} /><rect x={gx - 52} y={310} width={104} height={36} rx={16} fill="#d9a020" /><circle cx={gx} cy={280} r={30} fill="#d9a020" /></g>)}
    {open && <><path d="M336 930 Q260 860 250 780 L250 930 Z" fill="#3a2c46" /><path d="M1584 930 Q1660 860 1670 780 L1670 930 Z" fill="#3a2c46" /></>}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI * (i / 6), px = 960 + Math.cos(a) * 330 * -1, py = 1020 - Math.sin(a) * 34, miss = lit < 0.5 && i > 3; return miss ? null : <g key={i}><circle cx={px} cy={py} r={20} fill={['#e8607a', '#f2a31a', '#7ac0e8', '#f6e6c8'][i % 4]} opacity={lit < 0.5 ? 0.55 : 0.95} /><circle cx={px} cy={py} r={8} fill="#fff" opacity={0.5} /></g>; })}
    {lit < 0.5 && <path d="M1020 1010 q60 -10 110 6 q50 10 40 24 q-60 12 -150 -6 Z" fill="#3a2c40" />}
    {cracked > 0 ? (
      <g transform="translate(760 910)"><ellipse cx={0} cy={44} rx={110} ry={14} fill="#000" opacity={0.3} />
        <path d="M-56 -90 H56 L96 -10 C108 50 -108 50 -96 -10 Z" fill="#a8502a" /><path d="M10 -90 H56 L96 -10 C108 50 40 50 10 40 Z" fill="#7a3a1e" opacity={0.55} /><rect x={-60} y={-104} width={120} height={20} rx={10} fill="#c8662e" />
        <path d={`M-4 -88 L10 -50 L-12 -20 L8 14 L-4 44`} fill="none" stroke="#ffcf70" strokeWidth={4 + cracked * 6} strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + cracked * 0.5} />
        <Glow x={0} y={-20} r={150 * cracked} a={0.4} /></g>
    ) : diya ? <Diya x={760} y={900} s={1.7} lit={lit} f={f} /> : null}
  </g>
);

// Poison-free helper pieces reused by several shots.
// KALASH: a golden water pot on a carved stand with mango leaves and a coconut (coronation).
export const Kalash: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={210} ry={22} fill="#000" opacity={0.28} />
    <path d="M-120 20 L-90 -90 H90 L120 20 Z" fill="#a8753a" /><path d="M20 -90 H90 L120 20 H40 Z" fill="#7a5226" opacity={0.6} /><rect x={-140} y={4} width={280} height={26} rx={12} fill="#d9a020" />
    <g transform={`translate(0 -90) rotate(${tilt} 0 0)`}>
      <path d="M-70 -20 C-110 -80 -100 -150 -60 -170 L60 -170 C100 -150 110 -80 70 -20 Z" fill="#e8b84a" /><path d="M20 -170 L60 -170 C100 -150 110 -80 70 -20 L30 -20 C50 -80 40 -140 20 -170 Z" fill="#c8982a" opacity={0.7} />
      <rect x={-72} y={-190} width={144} height={26} rx={12} fill="#f2c23a" />
      {[-60, -20, 20, 60].map((lx, i) => <path key={i} d={`M${lx} -190 q${(i - 1.5) * 30} -80 ${(i - 1.5) * 60} -130 q-26 50 -${(i - 1.5) * 20 + 14} 130 Z`} fill="#4aa850" />)}
      <circle cx={0} cy={-206} r={44} fill="#8a5a30" /><circle cx={-12} cy={-218} r={12} fill="#a8703e" opacity={0.7} />
    </g>
  </g>
);

// HAND: a loose hand in macro shots (door frame, open palm, fist, a finger). rot = degrees, s = scale (1 = about 260 px tall with forearm).
export const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; kind?: 'palm' | 'fist' | 'point'; skin?: string}> = ({x, y, s = 1, rot = 0, kind = 'palm', skin = '#d9a066'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-44 300 C-50 200 -44 120 -34 70 L34 70 C44 120 50 200 44 300 Z" fill={skin} />
    <path d="M8 300 C16 200 14 120 34 70 L34 70 C44 120 50 200 44 300 Z" fill="#bf8550" opacity={0.45} />
    <rect x={-48} y={140} width={96} height={16} rx={8} fill="#f2c23a" opacity={0.9} />
    {kind === 'fist' ? <g><ellipse cx={0} cy={36} rx={62} ry={58} fill={skin} />{[-36, -12, 12, 36].map((fx) => <ellipse key={fx} cx={fx} cy={6} rx={14} ry={22} fill="#bf8550" opacity={0.5} />)}<ellipse cx={-56} cy={52} rx={16} ry={34} fill={skin} transform="rotate(30 -56 52)" /></g>
      : <g><ellipse cx={0} cy={30} rx={58} ry={58} fill={skin} />{[-42, -14, 14, 42].map((fx, i) => <rect key={fx} x={fx - 12} y={kind === 'point' && i !== 1 ? -10 : -64 - (i === 1 || i === 2 ? 14 : 0)} width={24} height={kind === 'point' && i !== 1 ? 60 : 100} rx={12} fill={skin} />)}<ellipse cx={-64} cy={40} rx={16} ry={44} fill={skin} transform="rotate(34 -64 40)" /></g>}
  </g>
);

// fix4 (2026-11-16): the hand of the v2 look. Same place and size rules as Hand, but the v2 cast skin (#C89A6B, shade #A87B50), tapered arm and fingers, no outline.
export const HandV2: React.FC<{x: number; y: number; s?: number; rot?: number; skin?: string; shade?: string}> = ({x, y, s = 1, rot = 0, skin = '#C89A6B', shade = '#A87B50'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-40 300 C-42 210 -36 130 -28 66 L28 66 C36 130 42 210 40 300 Z" fill={skin} />
    <path d="M14 300 C18 210 16 130 28 66 L28 66 C36 130 42 210 40 300 Z" fill={shade} opacity={0.5} />
    <rect x={-34} y={140} width={68} height={14} rx={7} fill="#f2c23a" opacity={0.9} />
    <ellipse cx={0} cy={28} rx={50} ry={52} fill={skin} />
    {[-38, -13, 12, 37].map((fx, i) => { const top = -62 - (i === 1 || i === 2 ? 14 : 0); return <path key={fx} d={`M${fx - 14} 14 C${fx - 15} ${top + 40} ${fx - 10} ${top + 14} ${fx - 8} ${top + 8} Q${fx} ${top - 6} ${fx + 8} ${top + 8} C${fx + 10} ${top + 14} ${fx + 15} ${top + 40} ${fx + 14} 14 Z`} fill={skin} />; })}
    <path d="M-30 6 C-58 -2 -72 22 -66 40 C-62 56 -48 62 -36 56 Z" fill={skin} />
  </g>
);

// BANNER: a tall pole with a hanging cloth banner (torn when torn=true); hangs still, a little sway if sway > 0.
export const Banner: React.FC<{x: number; y: number; h?: number; s?: number; torn?: boolean; sway?: number; f?: number; color?: string}> = ({x, y, h = 520, s = 1, torn = false, sway = 0, f = 0, color = '#a82028'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-h} width={12} height={h} rx={6} fill="#2a1a1e" />
    <circle cx={0} cy={-h - 8} r={14} fill="#d9a020" />
    <g transform={`rotate(${Math.sin(f / 20 + x) * sway} 0 ${-h + 20})`}>
      <path d={torn ? `M6 ${-h + 24} L150 ${-h + 40} L128 ${-h + 100} L158 ${-h + 150} L120 ${-h + 200} L150 ${-h + 250} L6 ${-h + 260} Z` : `M6 ${-h + 24} L150 ${-h + 40} L146 ${-h + 250} L6 ${-h + 260} Z`} fill={color} />
      <path d={`M6 ${-h + 24} L24 ${-h + 26} L24 ${-h + 258} L6 ${-h + 260} Z`} fill="#d9a020" opacity={0.9} />
      <circle cx={80} cy={-h + 140} r={22} fill="#d9a020" opacity={0.85} />
    </g>
  </g>
);

// HANGLAMPS: red hanging lamps from the top; lamp i goes out at off[i] seconds (fade over 0.5 s).
export const HangLamps: React.FC<{xs: number[]; len?: number; t: number; f: number; off?: number[]}> = ({xs, len = 300, t, f, off = []}) => (
  <g>{xs.map((x, i) => { const lit = 1 - ramp(off[i] ?? 999, (off[i] ?? 999) + 0.5, t); return (
    <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(f / 40 + i) * 1.6})`}>
      <line x1={0} y1={-200} x2={0} y2={len} stroke="#ffe2a0" strokeOpacity={0.5} strokeWidth={3} />
      <g transform={`translate(0 ${len})`}>
        <Glow x={0} y={50} r={190 * lit} a={0.4 * lit} />
        <rect x={-12} y={-18} width={24} height={20} rx={6} fill="#d9a020" />
        <rect x={-34} y={0} width={68} height={92} rx={34} fill={lit > 0.3 ? '#d8323a' : '#5a2a30'} />
        <rect x={6} y={0} width={28} height={92} rx={14} fill="#a82028" opacity={0.7} />
        {lit > 0 && <ellipse cy={44} rx={13} ry={26 * lit} fill="#fff2c4" opacity={lit} />}
      </g>
    </g>
  ); })}</g>
);

// CURL: a smoke curl rising from (x, y), h px tall, swaying. color dark for the wrong (black) smoke of the omens, pale for incense.
export const Curl: React.FC<{x: number; y: number; h?: number; f: number; color?: string; w?: number; a?: number}> = ({x, y, h = 360, f, color = '#15111c', w = 18, a = 0.85}) => {
  const sw = (k: number) => Math.sin(f / 18 + k) * 26;
  return <path d={`M${x} ${y} C${x + sw(0)} ${y - h * 0.3} ${x - sw(1)} ${y - h * 0.6} ${x + sw(2)} ${y - h} `} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" opacity={a} />;
};

// BALCONY: a carved stone balcony ledge with a balustrade along the bottom of the frame (y = floor line).
export const Balcony: React.FC<{y?: number; c?: string}> = ({y = 960, c = '#5a3a4e'}) => (
  <g>
    <rect x={-300} y={y} width={2520} height={400} fill={c} /><rect x={-300} y={y - 22} width={2520} height={36} rx={14} fill="#8a6a74" />
    {Array.from({length: 17}).map((_, i) => <g key={i}><rect x={-120 + i * 150} y={y - 140} width={44} height={130} rx={18} fill="#7a5a66" /><circle cx={-98 + i * 150} cy={y - 150} r={26} fill="#8a6a74" /></g>)}
    <rect x={-300} y={y - 176} width={2520} height={32} rx={14} fill="#9a7a84" />
  </g>
);

// STAIRS: a stone staircase climbing to the right with a small lamp on each landing.
export const Stairs: React.FC<{x?: number; y?: number; f: number; steps?: number}> = ({x = 400, y = 1000, f, steps = 7}) => (
  <g>{Array.from({length: steps}).map((_, i) => (
    <g key={i}>
      <rect x={x + i * 150} y={y - i * 80} width={160} height={900} fill={i % 2 ? '#3a2c46' : '#44345a'} /><rect x={x + i * 150} y={y - i * 80 - 14} width={160} height={22} rx={8} fill="#7a6486" />
      {i % 2 === 1 && <Diya x={x + i * 150 + 90} y={y - i * 80 - 40} s={0.45} f={f} />}
    </g>
  ))}</g>
);

// TABLE: a dark wooden table top seen from the front (for the phone shot).
export const Table: React.FC<{y?: number}> = ({y = 760}) => (
  <g><rect x={-300} y={-400} width={2520} height={y + 400} fill="#2a2038" /><rect x={-300} y={y} width={2520} height={500} fill="#5a3a28" /><rect x={-300} y={y} width={2520} height={26} fill="#7a5238" /><rect x={-300} y={y + 80} width={2520} height={420} fill="#4a2e20" opacity={0.7} /></g>
);

// ---- FIX5 (2026-11-16): lit props for the Vibhishana film. No black fills, no brightness(0), no dark horses.

// One wheel: rim, spokes, hub. Soft colours, no outline.
const VibWheel: React.FC<{x: number; y: number; r: number; f: number}> = ({x, y, r, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${f * 3})`}>
    <circle cx={0} cy={0} r={r} fill="#8a5a30" />
    <circle cx={0} cy={0} r={r * 0.82} fill="#c8862e" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-4} y={-r * 0.8} width={8} height={r * 1.6} rx={4} fill="#e8b860" transform={`rotate(${i * 22.5})`} />)}
    <circle cx={0} cy={0} r={r * 0.2} fill="#f2c23a" />
  </g>
);

// One chestnut horse, facing left, lit with a gold harness. Origin = belly centre at ground level.
const VibHorse: React.FC<{x: number; y: number; f: number; i: number}> = ({x, y, f, i}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 4 + i) * 3})`}>
    <ellipse cx={0} cy={0} rx={78} ry={40} fill="#c8703a" />
    <ellipse cx={-8} cy={-16} rx={60} ry={16} fill="#f2a060" opacity={0.5} />
    <path d="M-40 -18 C-70 -60 -80 -90 -110 -100 L-96 -70 C-70 -40 -60 -10 -40 10 Z" fill="#c8703a" />
    <ellipse cx={-120} cy={-96} rx={34} ry={22} fill="#d98048" transform="rotate(-20 -120 -96)" />
    <path d="M-100 -116 C-80 -122 -60 -100 -44 -74 L-62 -70 C-72 -90 -86 -104 -100 -106 Z" fill="#f2c23a" />
    <circle cx={-132} cy={-102} r={5} fill="#3a2214" />
    {[-50, -20, 20, 50].map((lx, k) => <rect key={k} x={lx - 7} y={24} width={14} height={62 + (k % 2) * 4} rx={7} fill="#a8703e" />)}
    <path d="M-30 -40 H40" stroke="#f2c23a" strokeWidth={8} strokeLinecap="round" />
  </g>
);

// Chariot (side view, faces left when yoked). Warm wood, gold trim, red banner. Replaces props2 Chariot in this film.
export const VibChariot: React.FC<{x: number; y: number; s?: number; f: number; yoked?: boolean}> = ({x, y, s = 1, f, yoked = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={94} rx={210} ry={22} fill="#000" opacity={0.28} />
    <Glow x={0} y={-60} r={300} color="#ffcf70" a={0.22} />
    <VibWheel x={-40} y={22} r={72} f={f} />
    <VibWheel x={70} y={24} r={68} f={f + 5} />
    <path d="M-120 -30 L130 -30 L100 -120 L-100 -120 Z" fill="#a8703e" />
    <path d="M40 -30 L130 -30 L100 -120 L40 -120 Z" fill="#8a5a30" opacity={0.6} />
    <rect x={-60} y={-104} width={120} height={46} rx={10} fill="#d9a020" />
    <circle cx={0} cy={-81} r={14} fill="#d8323a" />
    <rect x={-130} y={-44} width={266} height={20} rx={10} fill="#f2c23a" />
    <rect x={92} y={-300} width={12} height={230} rx={6} fill="#8a5a30" />
    <circle cx={98} cy={-308} r={12} fill="#f2c23a" />
    <path d="M104 -292 C140 -300 170 -284 214 -262 C180 -246 140 -238 104 -244 Z" fill="#d8323a" />
    <path d="M104 -292 C140 -300 170 -284 214 -262 L200 -258 C160 -276 136 -282 104 -274 Z" fill="#f2c23a" />
    {yoked && <rect x={-330} y={-10} width={230} height={16} rx={8} fill="#c8862e" />}
    {yoked && [0, 1].map((i) => <VibHorse key={i} x={-270 - i * 110} y={0} f={f} i={i} />)}
  </g>
);

// Ceremonial arch (toran), solid and lit. The opening is a warm lit wall, never a black hole.
export const Toran: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const leaves = Array.from({length: 9}, (_, i) => { const a = Math.PI * (0.08 + i * 0.105); return [-240 * Math.cos(a), -380 - 110 * Math.sin(a)]; });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={320} ry={24} fill="#000" opacity={0.25} />
      <path d="M-220 0 L-220 -380 Q0 -560 220 -380 L220 0 Z" fill="#ffd98a" />
      <Glow x={0} y={-200} r={300} color="#ffe6a0" a={0.45} />
      <path d="M-170 0 L-170 -300 Q0 -430 170 -300 L170 0 Z" fill="#f6c46a" opacity={0.7} />
      <path d="M-236 -360 Q0 -600 236 -360 L200 -344 Q0 -560 -200 -344 Z" fill="#d9a020" />
      {leaves.map(([lx, ly], i) => <ellipse key={i} cx={lx} cy={ly} rx={26} ry={12} fill={i % 2 ? '#5aa85a' : '#3a8a4a'} transform={`rotate(${(Math.atan2(ly + 380, lx) * 180) / Math.PI + 90} ${lx} ${ly})`} />)}
      {leaves.map(([lx, ly], i) => <circle key={'m' + i} cx={lx * 0.97} cy={ly - 14} r={9} fill="#f2a020" />)}
      <rect x={-260} y={-420} width={60} height={420} rx={10} fill="#c8862e" />
      <rect x={200} y={-420} width={60} height={420} rx={10} fill="#c8862e" />
      <rect x={-280} y={-20} width={100} height={36} rx={8} fill="#a8703e" />
      <rect x={180} y={-20} width={100} height={36} rx={8} fill="#a8703e" />
      <rect x={-300} y={-470} width={600} height={40} rx={18} fill="#d9a020" />
      <circle cx={0} cy={-500} r={34} fill="#f2c23a" />
      <circle cx={0} cy={-500} r={16} fill="#d8323a" />
    </g>
  );
};

// Old-style coin mark (replaces the rupee sign): lotus petals, a centre boss and a ring of punch marks.
export const OldCoinMark: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <ellipse key={i} cx={0} cy={-52} rx={20} ry={40} fill="#f4d27a" transform={`rotate(${i * 45})`} />)}
    <circle cx={0} cy={0} r={34} fill="#c8862e" />
    <circle cx={0} cy={0} r={16} fill="#f4d27a" />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 124} cy={Math.sin(a) * 124} r={i % 3 === 0 ? 9 : 6} fill="#a87810" />; })}
  </g>
);
