import React from 'react';

// Ornate skin for the soft puppets (opt-in, default OFF; 2026-11-16). Own generic traditional motifs only.
// Pieces follow the rig: each one is drawn inside the group of the body part it decorates (arm, torso, cloth, head), so it moves with the rig.
// Faces are never covered: head pieces stay above the brows (y < hy-46) and outside the face outline.
type P = [number, number];
export type OrnPreset = {
  gold: string; goldDk: string; pale: string; gem: string; gem2: string;
  glow: string | null; glowA: number; rim: string | null;
  border: 'lotus' | 'zigzag' | 'dots' | 'paisley' | null; borderBase: string; borderMotif: string;
  pattern: 'dots' | 'diamond' | 'floral' | 'stripe' | null; patCol: string; patA: number;
  neck: 0 | 1 | 2 | 3 | 4; pendant: boolean; beads: string | null;
  armlet: 0 | 1 | 2; bracelet: boolean; anklet: boolean; earring: boolean; pauldron: boolean;
  kavach: boolean; crown: 'none' | 'simple' | 'jewel' | 'tall' | 'ten'; halo: 'none' | 'disc' | 'lotus';
  shawl: string | null; shawlBorder: string; apron: boolean; quiver: boolean; bun: boolean;
  chestCol: string | null; collar: boolean; headband: string | null;
  perf: boolean; rivets: boolean; edge: boolean;
};
export type OrnSpec = boolean | string | (Partial<OrnPreset> & {preset?: string});

const DEF: OrnPreset = {
  gold: '#f4c542', goldDk: '#b8820f', pale: '#ffe9b0', gem: '#e0343c', gem2: '#1fae7a',
  glow: '#ffb84a', glowA: 0.5, rim: '#fff1d0',
  border: 'lotus', borderBase: '#c0272d', borderMotif: '#f4c542',
  pattern: 'diamond', patCol: '#b8820f', patA: 0.5,
  neck: 2, pendant: true, beads: null,
  armlet: 1, bracelet: true, anklet: true, earring: true, pauldron: false,
  kavach: false, crown: 'none', halo: 'none',
  shawl: null, shawlBorder: '#7a2a2a', apron: true, quiver: false, bun: false,
  chestCol: null, collar: false, headband: null,
  perf: true, rivets: true, edge: true,
};
const mk = (p: Partial<OrnPreset>): OrnPreset => ({...DEF, ...p});

export const ORN_PRESETS: Record<string, OrnPreset> = {
  vibhishana: mk({glow: '#ffd98a', glowA: 0.45, border: 'lotus', borderBase: '#e2b12c', borderMotif: '#a8321c', pattern: 'diamond', patCol: '#d2b878', patA: 0.7, neck: 1, pendant: false, beads: '#6a3a1e', armlet: 1, crown: 'simple', shawl: '#9a3040', shawlBorder: '#e8b838', apron: false, rim: '#fff4d8', bracelet: false}),
  rama: mk({glow: '#ffc65a', glowA: 0.6, rim: '#d4eaff', border: 'lotus', borderBase: '#c0272d', borderMotif: '#f6d25a', pattern: 'floral', patCol: '#d98a10', patA: 0.75, neck: 2, collar: true, pendant: true, armlet: 2, crown: 'tall', halo: 'disc', quiver: true, gem: '#e0343c', gem2: '#1fae7a'}),
  lakshmana: mk({glow: '#ffb050', glowA: 0.5, border: 'zigzag', borderBase: '#a8201e', borderMotif: '#f4c542', pattern: 'dots', patCol: '#a8480a', patA: 0.7, neck: 2, pendant: true, armlet: 1, bun: true, quiver: true, shawl: null, chestCol: '#f08a1e', gem: '#e0343c', gem2: '#3a7ae0'}),
  ravana: mk({glow: '#e0452a', glowA: 0.55, rim: '#ffb08a', border: 'zigzag', borderBase: '#2a0e22', borderMotif: '#d9a020', pattern: 'diamond', patCol: '#c89430', patA: 0.7, neck: 3, collar: true, pendant: true, armlet: 2, pauldron: true, crown: 'ten', gold: '#e8b030', goldDk: '#8a5a0a', gem: '#ff3a3a', gem2: '#30c0a0', shawl: '#5a1a40', shawlBorder: '#e8b030'}),
  indrajit: mk({glow: '#e8742a', glowA: 0.5, rim: '#ffcf9a', border: 'lotus', borderBase: '#1c1630', borderMotif: '#f4c542', pattern: 'diamond', patCol: '#d9a020', patA: 0.6, neck: 1, pendant: false, armlet: 2, pauldron: true, kavach: true, bun: true, gem: '#ff4a3a', gem2: '#30c0a0'}),
  hanuman: mk({glow: '#ff9a4a', glowA: 0.5, border: 'dots', borderBase: '#7a1810', borderMotif: '#f4c542', pattern: 'stripe', patCol: '#7a1810', patA: 0.5, neck: 2, pendant: true, armlet: 2, crown: 'jewel', apron: true, shawl: '#c8301a', shawlBorder: '#f4c542'}),
  sugriva: mk({glow: '#ffc24a', glowA: 0.5, border: 'paisley', borderBase: '#14305a', borderMotif: '#f4c542', pattern: 'floral', patCol: '#8ab4ee', patA: 0.7, neck: 2, collar: true, pendant: true, armlet: 2, crown: 'jewel', pauldron: true, shawl: '#2a5a9a', shawlBorder: '#f4c542'}),
  angada: mk({glow: '#c07aff', glowA: 0.45, border: 'zigzag', borderBase: '#3a1860', borderMotif: '#f4c542', pattern: 'diamond', patCol: '#d8a8f0', patA: 0.65, neck: 2, pendant: false, armlet: 2, pauldron: true, kavach: false, crown: 'none', shawl: '#7a3aa0', shawlBorder: '#f4c542', headband: '#7a3aa0'}),
  sharabha: mk({glow: '#7ae0a0', glowA: 0.4, border: 'dots', borderBase: '#1c4a2a', borderMotif: '#f4c542', pattern: 'dots', patCol: '#a8e0b0', patA: 0.7, neck: 1, pendant: false, armlet: 1, crown: 'none', apron: false, shawl: '#3a7a4a', shawlBorder: '#f4c542', headband: '#3a7a4a'}),
  mainda: mk({glow: '#ffc07a', glowA: 0.4, border: 'paisley', borderBase: '#4a3010', borderMotif: '#f4c542', pattern: 'stripe', patCol: '#d8b070', patA: 0.6, neck: 1, pendant: false, armlet: 1, crown: 'none', apron: false, shawl: '#5a2a14', shawlBorder: '#f0d890', headband: '#6a3a1a'}),
  jambavan: mk({glow: '#b8c0d8', glowA: 0.4, border: 'dots', borderBase: '#4a4a52', borderMotif: '#e8e0c8', pattern: 'diamond', patCol: '#d8d8e0', patA: 0.55, neck: 1, pendant: false, beads: '#6a4a2a', armlet: 1, bracelet: true, crown: 'none', apron: false, rim: '#eef0ff', shawl: '#5a6a8a', shawlBorder: '#e8e0c8'}),
  brahma: mk({glow: '#fff0b0', glowA: 0.65, rim: '#fffbe8', border: 'lotus', borderBase: '#e8c040', borderMotif: '#c0272d', pattern: 'floral', patCol: '#d8b45a', patA: 0.8, neck: 2, collar: true, pendant: true, beads: '#7a4a2a', armlet: 1, crown: 'tall', halo: 'lotus', shawl: '#f4e0a0', shawlBorder: '#b8820f', apron: false}),
  sita: mk({glow: '#ffa0b0', glowA: 0.5, border: 'paisley', borderBase: '#7a1820', borderMotif: '#f4c542', pattern: 'floral', patCol: '#f4c542', patA: 0.6, neck: 3, pendant: true, armlet: 1, bun: true, crown: 'none', apron: false}),
  comp1: mk({glow: '#e08a8a', glowA: 0.4, border: 'zigzag', borderBase: '#4a1018', borderMotif: '#f4c542', pattern: 'dots', patCol: '#e8a0a8', patA: 0.6, neck: 1, pendant: false, armlet: 1, bun: true, apron: false, shawl: '#8a2a3a', shawlBorder: '#f4c542'}),
  comp2: mk({glow: '#ffd070', glowA: 0.4, border: 'dots', borderBase: '#6a4a0a', borderMotif: '#fff0b0', pattern: 'stripe', patCol: '#8a5a0a', patA: 0.5, neck: 1, pendant: false, armlet: 1, bun: true, apron: false, shawl: '#c8982a', shawlBorder: '#6a1f1f'}),
  comp3: mk({glow: '#70d8d0', glowA: 0.4, border: 'lotus', borderBase: '#0e4a4a', borderMotif: '#f4c542', pattern: 'diamond', patCol: '#a0e0d8', patA: 0.6, neck: 2, pendant: false, armlet: 1, bun: true, apron: false, chestCol: '#2a8a8a'}),
  comp4: mk({glow: '#c0c0d0', glowA: 0.4, border: 'paisley', borderBase: '#3a3a44', borderMotif: '#e8e0c8', pattern: 'floral', patCol: '#d0d0dc', patA: 0.6, neck: 1, pendant: false, armlet: 1, bun: true, apron: false, chestCol: '#8a8a92'}),
  minister: mk({glow: '#b890e0', glowA: 0.4, border: 'dots', borderBase: '#2a1840', borderMotif: '#e8d090', pattern: 'diamond', patCol: '#c8a8e8', patA: 0.55, neck: 2, pendant: false, armlet: 1, bun: true, shawl: '#8a5aa8', shawlBorder: '#e8d090', apron: false}),
  diner: mk({glow: '#ffd8b0', glowA: 0.3, border: 'dots', borderBase: '#d8c8a0', borderMotif: '#b8820f', pattern: null, neck: 0, pendant: false, armlet: 0, bracelet: false, anklet: false, earring: false, bun: true, apron: false, perf: false, rivets: false}),
};
const KIND_PRESET: Record<string, string> = {laks: 'lakshmana', ram: 'rama', sita: 'sita', indra: 'indrajit', indy: 'comp1', hanu: 'hanuman', vib: 'vibhishana', ravan: 'ravana', brahma: 'brahma', jamb: 'jambavan'};

export const resolveOrn = (orn: OrnSpec | undefined, kind: string): OrnPreset | null => {
  if (!orn) return null;
  const kd = ORN_PRESETS[KIND_PRESET[kind]] ?? DEF;
  if (orn === true) return kd;
  if (typeof orn === 'string') return ORN_PRESETS[orn] ?? kd;
  const {preset, ...rest} = orn;
  return {...(preset ? ORN_PRESETS[preset] ?? kd : kd), ...rest};
};

// ---------- helpers ----------
const hx = (s: string) => s.replace('#', '');
const cub = (a: P, b: P, c: P, d: P, t: number): P => {const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];};
const BeadString: React.FC<{a: P; b: P; c: P; d: P; n: number; r: number; fills: string[]; chain: string; w?: number}> = ({a, b, c, d, n, r, fills, chain, w = 3}) => (
  <g>
    <path d={`M${a[0]} ${a[1]} C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`} fill="none" stroke={chain} strokeWidth={w} strokeLinecap="round" />
    {Array.from({length: n}).map((_, i) => { const [x, y] = cub(a, b, c, d, (i + 0.5) / n); return <circle key={i} cx={x} cy={y} r={r} fill={fills[i % fills.length]} />; })}
  </g>
);
const DotsAlong: React.FC<{pts: P[]; gap: number; r: number; fill: string; a: number}> = ({pts, gap, r, fill, a}) => {
  const out: P[] = [];
  for (let s = 0; s < pts.length - 1; s++) {
    const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(L / gap));
    for (let i = 0; i <= n; i++) out.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]);
  }
  return <g fill={fill} opacity={a}>{out.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={r} />)}</g>;
};
// overlapping scale / petal plates, clipped by the caller
const Scales: React.FC<{x0: number; x1: number; y0: number; y1: number; w: number; h: number; fill: string; stroke: string; a: number}> = ({x0, x1, y0, y1, w, h, fill, stroke, a}) => {
  const rows: React.ReactNode[] = [];
  let j = 0;
  for (let y = y0; y < y1; y += h * 0.6, j++) for (let x = x0 + (j % 2 ? w / 2 : 0); x < x1 + w; x += w)
    rows.push(<path key={`${j}-${x}`} d={`M${x - w / 2} ${y} C${x - w / 2} ${y + h} ${x + w / 2} ${y + h} ${x + w / 2} ${y} Z`} fill={fill} stroke={stroke} strokeWidth={2.2} opacity={a} />);
  return <g>{rows}</g>;
};
const Gem: React.FC<{x: number; y: number; r: number; o: OrnPreset; c?: string}> = ({x, y, r, o, c}) => (
  <g><circle cx={x} cy={y} r={r + 3} fill={o.goldDk} /><circle cx={x} cy={y} r={r + 1} fill={o.gold} /><circle cx={x} cy={y} r={r * 0.78} fill={c ?? o.gem} /><circle cx={x - r * 0.28} cy={y - r * 0.3} r={r * 0.26} fill="#fff" opacity={0.75} /></g>
);
const Rivet: React.FC<{x: number; y: number; r: number; o: OrnPreset}> = ({x, y, r, o}) => (
  <g><circle cx={x} cy={y} r={r} fill={o.gold} /><circle cx={x} cy={y} r={r} fill="none" stroke={o.goldDk} strokeWidth={2.4} /><circle cx={x} cy={y} r={r * 0.4} fill={o.goldDk} /><circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.2} fill="#fff" opacity={0.7} /></g>
);

const Pat: React.FC<{o: OrnPreset}> = ({o}) => {
  if (!o.pattern) return null;
  const id = `op-${o.pattern}-${hx(o.patCol)}`, c = o.patCol;
  return (
    <pattern id={id} width={34} height={34} patternUnits="userSpaceOnUse">
      {o.pattern === 'dots' && <><circle cx={8.5} cy={8.5} r={3.4} fill={c} /><circle cx={25.5} cy={25.5} r={3.4} fill={c} /></>}
      {o.pattern === 'diamond' && <><path d="M17 5 L29 17 L17 29 L5 17 Z" fill="none" stroke={c} strokeWidth={2.6} /><circle cx={17} cy={17} r={2.2} fill={c} /><circle cx={0} cy={0} r={2} fill={c} /><circle cx={34} cy={34} r={2} fill={c} /><circle cx={34} cy={0} r={2} fill={c} /><circle cx={0} cy={34} r={2} fill={c} /></>}
      {o.pattern === 'floral' && <>{[[0, -5.5], [0, 5.5], [-5.5, 0], [5.5, 0]].map((q, i) => <circle key={i} cx={17 + q[0]} cy={17 + q[1]} r={4} fill={c} />)}<circle cx={17} cy={17} r={2.4} fill="#fff" opacity={0.6} /><circle cx={0} cy={0} r={2} fill={c} /><circle cx={34} cy={34} r={2} fill={c} /></>}
      {o.pattern === 'stripe' && <><rect x={5} y={0} width={5} height={34} fill={c} /><rect x={22} y={0} width={2.4} height={34} fill={c} /><circle cx={16} cy={17} r={2} fill={c} /></>}
    </pattern>
  );
};
const patUrl = (o: OrnPreset) => (o.pattern ? `url(#op-${o.pattern}-${hx(o.patCol)})` : 'none');

const Motif: React.FC<{kind: NonNullable<OrnPreset['border']>; x: number; y: number; c: string; c2: string}> = ({kind, x, y, c, c2}) => {
  if (kind === 'lotus') return <g><path d={`M${x - 15} ${y + 12} Q${x - 15} ${y - 6} ${x} ${y - 13} Q${x + 15} ${y - 6} ${x + 15} ${y + 12} Z`} fill={c} /><path d={`M${x - 7} ${y + 12} Q${x - 7} ${y - 1} ${x} ${y - 6} Q${x + 7} ${y - 1} ${x + 7} ${y + 12} Z`} fill={c2} opacity={0.55} /><circle cx={x} cy={y + 4} r={2.4} fill={c} /></g>;
  if (kind === 'paisley') return <g><path d={`M${x} ${y - 12} C${x + 13} ${y - 12} ${x + 15} ${y + 5} ${x - 1} ${y + 13} C${x - 8} ${y + 5} ${x - 11} ${y - 8} ${x} ${y - 12} Z`} fill={c} /><circle cx={x + 1} cy={y - 2} r={3.4} fill={c2} opacity={0.6} /></g>;
  if (kind === 'dots') return <g fill={c}><circle cx={x} cy={y - 7} r={4.2} /><circle cx={x} cy={y + 7} r={4.2} /><circle cx={x + 14} cy={y} r={3} opacity={0.8} /></g>;
  return <g><path d={`M${x - 16} ${y + 9} L${x - 8} ${y - 9} L${x} ${y + 9} L${x + 8} ${y - 9} L${x + 16} ${y + 9}`} fill="none" stroke={c} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round" /><circle cx={x} cy={y - 9} r={2.6} fill={c2} /></g>;
};
const BorderBand: React.FC<{o: OrnPreset; x0: number; x1: number; y0: number; y1: number}> = ({o, x0, x1, y0, y1}) => {
  if (!o.border) return null;
  const ym = (y0 + y1) / 2, n = Math.ceil((x1 - x0) / 32);
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={o.borderBase} />
      <rect x={x0} y={y0} width={x1 - x0} height={5} fill={o.borderMotif} opacity={0.9} /><rect x={x0} y={y1 - 5} width={x1 - x0} height={5} fill={o.borderMotif} opacity={0.9} />
      <rect x={x0} y={y0 + 8} width={x1 - x0} height={2} fill={o.borderMotif} opacity={0.5} /><rect x={x0} y={y1 - 10} width={x1 - x0} height={2} fill={o.borderMotif} opacity={0.5} />
      {Array.from({length: n}).map((_, i) => <Motif key={i} kind={o.border!} x={x0 + 16 + i * 32} y={ym} c={o.borderMotif} c2={o.borderBase === o.borderMotif ? '#fff' : '#fff'} />)}
      <g fill={o.borderMotif} opacity={0.75}>{Array.from({length: Math.ceil((x1 - x0) / 26)}).map((_, i) => <circle key={i} cx={x0 + 13 + i * 26} cy={y0 - 12} r={3.4} />)}</g>
    </g>
  );
};

// ---------- clip shapes (user space of the puppet) ----------
const D_CLOTH_M = 'M-80 -330 C-110 -230 -118 -120 -92 -46 L-8 -46 L0 -150 L8 -46 L92 -46 C118 -120 110 -230 80 -330 Z';
const D_CLOTH_W = 'M-72 -330 C-100 -200 -150 -90 -156 -8 L156 -8 C150 -90 100 -200 72 -330 Z';
const D_TORSO_M = 'M-62 -330 C-72 -420 -92 -500 -86 -540 C-50 -574 50 -574 86 -540 C92 -500 72 -420 62 -330 Z';
const D_TORSO_W = 'M-56 -330 C-62 -420 -74 -490 -70 -520 C-40 -548 40 -548 70 -520 C74 -490 62 -420 56 -330 Z';
const D_KAV = 'M-76 -548 C-40 -572 40 -572 76 -548 L64 -380 C20 -360 -20 -360 -64 -380 Z';
const D_CHEST = 'M-84 -535 L-30 -560 L96 -330 L40 -330 Z';
const D_UARM = 'M-27 0 C-32 56 -27 106 -22 138 L22 138 C27 106 32 56 27 0 Z';
const D_FARM = 'M-23 0 C-25 50 -21 96 -17 120 L17 120 C21 96 25 50 23 0 Z';
const hd = (y: number) => `M-58 ${y - 6} C-62 ${y - 76} 62 ${y - 76} 58 ${y - 6} C58 ${y + 40} 30 ${y + 76} 0 ${y + 76} C-30 ${y + 76} -58 ${y + 40} -58 ${y - 6} Z`;

// ---------- back layer: glow disc, halo, quiver (drawn before the figure) ----------
export const OrnBack: React.FC<{o: OrnPreset; hy: number; lean: number; head: number; bob: number}> = ({o, hy, lean, head, bob}) => {
  const gid = `og-${hx(o.glow ?? '000')}`;
  return (
    <g>
      {o.glow && (
        <g>
          <defs><radialGradient id={gid}><stop offset="0" stopColor={o.glow} stopOpacity={o.glowA} /><stop offset="0.5" stopColor={o.glow} stopOpacity={o.glowA * 0.42} /><stop offset="1" stopColor={o.glow} stopOpacity={0} /></radialGradient></defs>
          <ellipse cx={0} cy={-540} rx={310} ry={330} fill={`url(#${gid})`} />
        </g>
      )}
      <g transform={`translate(0 ${-bob}) rotate(${lean} 0 -300)`}>
        {o.quiver && (
          <g transform="translate(74 -575) rotate(22)">
            {[-9, 3, 14].map((q, i) => <g key={q}><line x1={q} y1={-112} x2={q + (i - 1) * 3} y2={-176 - i * 9} stroke="#b88a52" strokeWidth={4.5} strokeLinecap="round" /><path d={`M${q + (i - 1) * 3} ${-176 - i * 9} l-7 -4 l7 -22 l7 22 Z`} fill={i === 1 ? o.gem : '#fff4d8'} stroke={o.goldDk} strokeWidth={1.5} /></g>)}
            <rect x={-24} y={-120} width={48} height={300} rx={20} fill="#7a2428" />
            <rect x={6} y={-120} width={18} height={300} rx={9} fill="#5a1a1e" opacity={0.6} />
            {[-96, 58, 150].map((q) => <rect key={q} x={-26} y={q} width={52} height={11} rx={5} fill={o.gold} />)}
            <DotsAlong pts={[[-14, -80], [-14, 40]]} gap={14} r={2.6} fill={o.pale} a={0.7} />
            <circle cx={0} cy={-20} r={13} fill={o.gold} /><circle cx={0} cy={-20} r={6} fill={o.gem} />
          </g>
        )}
        <g transform={`translate(0 ${-bob * 0.3}) rotate(${head} 0 ${hy + 70})`}>
          {o.halo === 'disc' && (
            <g>
              <circle cx={0} cy={hy - 22} r={150} fill={o.pale} opacity={0.3} /><circle cx={0} cy={hy - 22} r={150} fill="none" stroke={o.gold} strokeWidth={7} opacity={0.95} />
              <circle cx={0} cy={hy - 22} r={128} fill="none" stroke={o.pale} strokeWidth={5} strokeDasharray="1 14" strokeLinecap="round" />
              <circle cx={0} cy={hy - 22} r={106} fill={o.pale} opacity={0.25} />
              {Array.from({length: 20}).map((_, i) => <circle key={i} cx={Math.cos((i / 20) * 6.2832) * 168} cy={hy - 22 + Math.sin((i / 20) * 6.2832) * 168} r={7} fill={o.gold} />)}
            </g>
          )}
          {o.halo === 'lotus' && (
            <g>
              <circle cx={0} cy={hy - 22} r={120} fill={o.pale} opacity={0.35} />
              {Array.from({length: 18}).map((_, i) => <ellipse key={i} cx={0} cy={hy - 22 - 150} rx={20} ry={42} fill={i % 2 ? o.pale : o.gold} opacity={0.75} stroke={o.goldDk} strokeWidth={2.5} transform={`rotate(${(i / 18) * 360} 0 ${hy - 22})`} />)}
              <circle cx={0} cy={hy - 22} r={118} fill="none" stroke={o.gold} strokeWidth={6} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

export const OrnTail: React.FC<{o: OrnPreset}> = ({o}) => (
  <g>
    <path d="M30 -300 C150 -280 200 -400 150 -520 C140 -548 168 -556 186 -532" fill="none" stroke={o.pale} strokeWidth={6} strokeLinecap="round" strokeDasharray="1 17" opacity={0.85} />
    <circle cx={186} cy={-532} r={9} fill={o.gold} stroke={o.goldDk} strokeWidth={3} />
  </g>
);

// ---------- lower cloth: fabric pattern, hem border, front apron, anklets (inside the sway group, after the feet) ----------
export const OrnLower: React.FC<{o: OrnPreset; woman?: boolean; skinDk: string}> = ({o, woman, skinDk}) => {
  const cid = woman ? 'oc-cw' : 'oc-cm', d = woman ? D_CLOTH_W : D_CLOTH_M;
  const [bx, by0, by1] = woman ? [160, -84, -12] : [125, -98, -46];
  return (
    <g>
      <defs><clipPath id={cid}><path d={d} /></clipPath><Pat o={o} /></defs>
      <g clipPath={`url(#${cid})`}>
        {o.pattern && <rect x={-170} y={-340} width={340} height={340} fill={patUrl(o)} opacity={o.patA} />}
        {o.edge && <path d={d} fill="none" stroke="#000" strokeWidth={9} opacity={0.14} />}
        {o.rim && <path d={woman ? 'M-72 -330 C-100 -200 -150 -90 -156 -8' : 'M-80 -330 C-110 -230 -118 -120 -92 -46'} fill="none" stroke={o.rim} strokeWidth={6} opacity={0.5} strokeLinecap="round" />}
        {/* pleat folds */}
        {!woman && <g fill="none" stroke="#000" strokeWidth={3} opacity={0.1} strokeLinecap="round"><path d="M-30 -300 C-40 -220 -44 -140 -40 -100" /><path d="M30 -300 C42 -220 46 -140 44 -100" /></g>}
        <BorderBand o={o} x0={-bx} x1={bx} y0={by0} y1={by1} />
      </g>
      {!woman && o.apron && o.border && (
        <g>
          <path d="M-26 -330 L26 -330 L30 -214 L0 -148 L-30 -214 Z" fill={o.borderBase} />
          <path d="M-26 -330 L-30 -214 L0 -148 L30 -214 L26 -330" fill="none" stroke={o.borderMotif} strokeWidth={5} strokeLinejoin="round" />
          <path d="M0 -300 L14 -250 L0 -204 L-14 -250 Z" fill="none" stroke={o.borderMotif} strokeWidth={3.5} /><circle cx={0} cy={-252} r={5.5} fill={o.gem} />
          <DotsAlong pts={[[-20, -318], [-23, -228], [0, -170]]} gap={14} r={2.6} fill={o.pale} a={0.8} />
          <DotsAlong pts={[[20, -318], [23, -228], [0, -170]]} gap={14} r={2.6} fill={o.pale} a={0.8} />
          {[-14, 0, 14].map((q) => <path key={q} d={`M${q} -150 q-5 10 0 18 q5 -8 0 -18`} fill={o.gold} />)}
        </g>
      )}
      {!woman && o.anklet && [-48, 50].map((q) => (
        <g key={q}>
          <rect x={q - 36} y={-36} width={72} height={11} rx={5.5} fill={o.gold} /><rect x={q - 36} y={-36} width={72} height={11} rx={5.5} fill="none" stroke={o.goldDk} strokeWidth={2} />
          {[-27, -14, -1, 12, 25].map((t) => <circle key={t} cx={q + t} cy={-19} r={4.4} fill={o.gold} stroke={o.goldDk} strokeWidth={1.6} />)}
          <DotsAlong pts={[[q - 30, -30.5], [q + 30, -30.5]]} gap={10} r={1.7} fill={o.goldDk} a={0.9} />
        </g>
      ))}
      {!woman && o.rivets && [-52, 54].map((q) => <Rivet key={q} x={q} y={-190} r={8} o={o} />)}
      {!woman && o.rivets && [-50, 52].map((q) => <Rivet key={q} x={q} y={-56} r={7} o={o} />)}
      {woman && o.anklet && [-50, 50].map((q) => <g key={q}>{[-18, -6, 6, 18].map((t) => <circle key={t} cx={q + t} cy={-14} r={4.2} fill={o.gold} />)}</g>)}
    </g>
  );
};

// ---------- torso (inside the lean group, after the sash, before the arms) ----------
export const OrnTorso: React.FC<{o: OrnPreset; woman?: boolean; kavach?: boolean; chest?: boolean; skinDk: string}> = ({o, woman, kavach, chest, skinDk}) => {
  const tid = woman ? 'oc-tw' : 'oc-tm', td = woman ? D_TORSO_W : D_TORSO_M;
  const fills = [o.gold, o.gem, o.pale, o.gem2];
  return (
    <g>
      <defs><clipPath id={tid}><path d={td} /></clipPath><clipPath id="oc-kv"><path d={D_KAV} /></clipPath><clipPath id="oc-ch"><path d={D_CHEST} /></clipPath><Pat o={o} /></defs>
      {/* inner edge, rim light, perforation dots along the torso edges */}
      <g clipPath={`url(#${tid})`}>
        {o.edge && <path d={td} fill="none" stroke="#000" strokeWidth={9} opacity={0.15} />}
        {o.rim && <path d="M-62 -330 C-72 -420 -92 -500 -86 -540" fill="none" stroke={o.rim} strokeWidth={7} opacity={0.55} strokeLinecap="round" />}
      </g>
      {o.perf && !kavach && <>
        <DotsAlong pts={[[-53, -338], [-69, -440], [-77, -516]]} gap={13} r={2.4} fill={o.pale} a={0.55} />
        <DotsAlong pts={[[53, -338], [69, -440], [77, -516]]} gap={13} r={2.4} fill={o.pale} a={0.4} />
      </>}
      {/* chest sash (Lakshmana): pattern + border stripes */}
      {chest && !woman && (
        <g clipPath="url(#oc-ch)">
          {o.chestCol && <rect x={-100} y={-570} width={210} height={250} fill={o.chestCol} />}
          {o.pattern && <rect x={-100} y={-570} width={210} height={250} fill={patUrl(o)} opacity={o.patA} />}
          <path d="M-84 -535 L40 -330" stroke={o.borderBase} strokeWidth={13} /><path d="M-30 -560 L96 -330" stroke={o.borderBase} strokeWidth={13} />
          <path d="M-84 -535 L40 -330" stroke={o.borderMotif} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" /><path d="M-30 -560 L96 -330" stroke={o.borderMotif} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" />
        </g>
      )}
      {/* kavach: lotus scale plates, rim, medallion */}
      {kavach && o.kavach && (
        <g>
          <g clipPath="url(#oc-kv)">
            <Scales x0={-80} x1={80} y0={-560} y1={-370} w={26} h={30} fill={o.pale} stroke={o.goldDk} a={0.5} />
            <path d={D_KAV} fill="none" stroke={o.goldDk} strokeWidth={14} opacity={0.85} />
            <path d={D_KAV} fill="none" stroke={o.pale} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" transform="translate(0 0)" opacity={0.9} />
            <path d="M-76 -548 C-40 -572 40 -572 76 -548" fill="none" stroke={o.gold} strokeWidth={9} />
          </g>
          <g transform="translate(0 -470)">
            {Array.from({length: 12}).map((_, i) => <ellipse key={i} cx={0} cy={-40} rx={9} ry={15} fill={i % 2 ? o.pale : o.gold} stroke={o.goldDk} strokeWidth={2} transform={`rotate(${i * 30})`} />)}
            <circle r={34} fill={o.goldDk} /><circle r={29} fill={o.pale} /><circle r={20} fill={o.gold} stroke={o.goldDk} strokeWidth={2.5} /><circle r={11} fill={o.gem} /><circle cx={-3} cy={-3.5} r={3.4} fill="#fff" opacity={0.7} />
          </g>
          {[-50, 50].map((q) => <Gem key={q} x={q} y={-545} r={6} o={o} c={o.gem2} />)}
        </g>
      )}
      {/* shawl panels over the shoulders */}
      {o.shawl && (
        <g>
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`scale(${sd} 1)`}>
              <path d="M-90 -548 C-70 -566 -40 -566 -26 -556 L-34 -350 L-70 -350 C-86 -420 -92 -490 -90 -548 Z" fill={o.shawl!} />
              <path d="M-90 -548 C-70 -566 -40 -566 -26 -556 L-34 -350 L-70 -350 C-86 -420 -92 -490 -90 -548 Z" fill="#000" opacity={0.1} transform="translate(5 0)" />
              <clipPath id="oc-sw"><path d="M-90 -548 C-70 -566 -40 -566 -26 -556 L-34 -350 L-70 -350 C-86 -420 -92 -490 -90 -548 Z" /></clipPath>
              <g clipPath="url(#oc-sw)"><rect x={-95} y={-570} width={70} height={220} fill={patUrl(o)} opacity={0.35} />
                <path d="M-30 -556 L-37 -350" stroke={o.shawlBorder} strokeWidth={11} /><path d="M-70 -350 L-34 -350" stroke={o.shawlBorder} strokeWidth={12} />
                <path d="M-30 -556 L-37 -350" stroke={o.gold} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" /></g>
              {[-68, -60, -52, -44, -36].map((q) => <line key={q} x1={q} y1={-350} x2={q - 1} y2={-336} stroke={o.shawlBorder} strokeWidth={3.5} strokeLinecap="round" />)}
            </g>
          ))}
        </g>
      )}
      {/* necklaces */}
      {o.collar && (
        <g>
          <path d="M-48 -552 C-46 -500 46 -500 48 -552 L36 -554 C34 -528 -34 -528 -36 -554 Z" fill={o.gold} stroke={o.goldDk} strokeWidth={2.6} strokeLinejoin="round" />
          <DotsAlong pts={[[-38, -548], [-26, -526], [0, -520], [26, -526], [38, -548]]} gap={11} r={2.4} fill={o.goldDk} a={0.9} />
          {Array.from({length: 7}).map((_, i) => { const [x, y] = cub([-48, -552], [-46, -500], [46, -500], [48, -552], 0.1 + i * 0.133); return <path key={i} d={`M${x} ${y} q-4.5 9 0 17 q4.5 -8 0 -17 Z`} fill={i % 2 ? o.pale : o.gem} stroke={o.goldDk} strokeWidth={1.6} />; })}
        </g>
      )}
      {o.neck >= 1 && !o.collar && <BeadString a={[-34, -552]} b={[-30, -503]} c={[30, -503]} d={[34, -552]} n={9} r={3.6} fills={fills} chain={o.goldDk} />}
      {o.neck >= 2 && <BeadString a={[-52, -548]} b={[-48, -470]} c={[48, -470]} d={[52, -548]} n={13} r={4.2} fills={[o.gold, o.pale, o.gold, o.gem]} chain={o.goldDk} />}
      {o.neck >= 3 && <BeadString a={[-66, -540]} b={[-62, -428]} c={[62, -428]} d={[66, -540]} n={17} r={4.8} fills={[o.gold, o.gem2, o.gold, o.gem, o.pale]} chain={o.goldDk} w={3.5} />}
      {o.neck >= 4 && <BeadString a={[-74, -532]} b={[-70, -392]} c={[70, -392]} d={[74, -532]} n={21} r={5.2} fills={[o.gold, o.gem, o.gold, o.gem2]} chain={o.goldDk} w={3.5} />}
      {o.pendant && !kavach && (() => { const py = o.neck >= 4 ? -418 : o.neck >= 3 ? -447 : -480; return <g><path d={`M0 ${py} q-17 14 0 36 q17 -22 0 -36 Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={2.5} /><circle cx={0} cy={py + 15} r={7} fill={o.gem} /><circle cx={-2} cy={py + 13} r={2.2} fill="#fff" opacity={0.8} /></g>; })()}
      {/* prayer beads */}
      {o.beads && (
        <g>
          <path d="M-46 -552 C-52 -430 -40 -380 -10 -366" fill="none" stroke="#3a2412" strokeWidth={2.4} />
          {Array.from({length: 18}).map((_, i) => { const [x, y] = cub([-46, -552], [-52, -430], [-40, -380], [-10, -366], (i + 0.5) / 18); return <circle key={i} cx={x} cy={y} r={6} fill={o.beads!} stroke="#3a2412" strokeWidth={1.4} />; })}
          <circle cx={-10} cy={-362} r={7} fill={o.gold} />
        </g>
      )}
      {/* waist: sash jewels and hip rivets */}
      {!woman && (
        <g>
          <rect x={-86} y={-346} width={172} height={34} rx={15} fill="none" stroke={o.gold} strokeWidth={3} opacity={0.9} />
          <DotsAlong pts={[[-72, -329], [-24, -329]]} gap={12} r={3.3} fill={o.pale} a={0.95} /><DotsAlong pts={[[24, -329], [72, -329]]} gap={12} r={3.3} fill={o.pale} a={0.95} />
          <circle cx={0} cy={-329} r={21} fill={o.goldDk} /><circle cx={0} cy={-329} r={17} fill={o.gold} /><circle cx={0} cy={-329} r={9} fill={o.gem} /><circle cx={-2.5} cy={-332} r={2.6} fill="#fff" opacity={0.75} />
          {o.rivets && [-70, 70].map((q) => <Rivet key={q} x={q} y={-329} r={9} o={o} />)}
        </g>
      )}
      {/* shoulder plates */}
      {o.pauldron && [-84, 84].map((q) => (
        <g key={q}><path d={`M${q - 34} -538 C${q - 30} -584 ${q + 30} -584 ${q + 34} -538 C${q + 20} -552 ${q - 20} -552 ${q - 34} -538 Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={2.5} />
          <path d={`M${q - 24} -548 C${q - 20} -572 ${q + 20} -572 ${q + 24} -548`} fill="none" stroke={o.goldDk} strokeWidth={2.4} /><circle cx={q} cy={-562} r={5} fill={o.gem} /></g>
      ))}
    </g>
  );
};

// ---------- arms ----------
export const OrnUpperArm: React.FC<{o: OrnPreset}> = ({o}) => (
  <g>
    <defs><clipPath id="oc-ua"><path d={D_UARM} /></clipPath></defs>
    <g clipPath="url(#oc-ua)">
      {o.edge && <path d={D_UARM} fill="none" stroke="#000" strokeWidth={8} opacity={0.16} />}
      {o.rim && <path d="M-27 0 C-32 56 -27 106 -22 138" fill="none" stroke={o.rim} strokeWidth={6} opacity={0.55} strokeLinecap="round" />}
    </g>
    {o.perf && <><DotsAlong pts={[[-20, 36], [-20, 100], [-15, 130]]} gap={11} r={2.2} fill={o.pale} a={0.6} /><DotsAlong pts={[[20, 36], [20, 100], [15, 130]]} gap={11} r={2.2} fill={o.pale} a={0.45} /></>}
    {o.armlet >= 1 && (
      <g>
        <rect x={-33} y={46} width={66} height={30} rx={11} fill={o.gold} /><rect x={-33} y={46} width={66} height={30} rx={11} fill="none" stroke={o.goldDk} strokeWidth={2.6} />
        <rect x={-33} y={46} width={66} height={7} rx={3} fill={o.pale} opacity={0.5} />
        {[-20, -7, 7, 20].map((q) => <circle key={q} cx={q} cy={63} r={4.4} fill={q % 2 ? o.gem : o.pale} stroke={o.goldDk} strokeWidth={1.6} />)}
        <path d="M-33 63 q-9 6 -2 14 M33 63 q9 6 2 14" fill="none" stroke={o.goldDk} strokeWidth={2} />
      </g>
    )}
    {o.armlet >= 2 && <g><rect x={-31} y={20} width={62} height={17} rx={7} fill={o.gold} stroke={o.goldDk} strokeWidth={2.2} /><DotsAlong pts={[[-22, 28.5], [22, 28.5]]} gap={9} r={2.3} fill={o.goldDk} a={0.9} /></g>}
    {o.rivets && <Rivet x={0} y={6} r={9} o={o} />}
  </g>
);
export const OrnForeArm: React.FC<{o: OrnPreset}> = ({o}) => (
  <g>
    <defs><clipPath id="oc-fa"><path d={D_FARM} /></clipPath></defs>
    <g clipPath="url(#oc-fa)">
      {o.edge && <path d={D_FARM} fill="none" stroke="#000" strokeWidth={8} opacity={0.16} />}
      {o.rim && <path d="M-23 0 C-25 50 -21 96 -17 120" fill="none" stroke={o.rim} strokeWidth={6} opacity={0.55} strokeLinecap="round" />}
    </g>
    {o.perf && <><DotsAlong pts={[[-16, 20], [-12, 78]]} gap={11} r={2.1} fill={o.pale} a={0.6} /><DotsAlong pts={[[16, 20], [12, 78]]} gap={11} r={2.1} fill={o.pale} a={0.45} /></>}
    {o.bracelet && (
      <g>
        <rect x={-27} y={82} width={54} height={11} rx={5} fill={o.gold} stroke={o.goldDk} strokeWidth={2} /><rect x={-27} y={96} width={54} height={11} rx={5} fill={o.gold} stroke={o.goldDk} strokeWidth={2} />
        {[-16, -5, 6, 17].map((q) => <circle key={q} cx={q} cy={101.5} r={3.4} fill={o.gem} />)}<DotsAlong pts={[[-19, 87.5], [19, 87.5]]} gap={9} r={1.7} fill={o.goldDk} a={0.9} />
      </g>
    )}
    {o.rivets && <><Rivet x={0} y={2} r={8} o={o} /><Rivet x={0} y={112} r={6} o={o} /></>}
  </g>
);

// weapon decoration (drawn inside the weapon group)
export const OrnMace: React.FC<{o: OrnPreset}> = ({o}) => (
  <g>
    {Array.from({length: 10}).map((_, i) => <path key={i} d="M-9 -42 L0 -62 L9 -42 Z" fill={o.goldDk} transform={`translate(0 -64) rotate(${i * 36} 0 0) translate(0 -22) `} />)}
    <circle cx={0} cy={-64} r={44} fill="none" stroke={o.goldDk} strokeWidth={5} />
    {Array.from({length: 8}).map((_, i) => { const a = (i / 8) * 6.2832; return <circle key={i} cx={Math.cos(a) * 30} cy={-64 + Math.sin(a) * 30} r={4.6} fill={i % 2 ? o.gem : o.pale} stroke={o.goldDk} strokeWidth={1.5} />; })}
    <circle cx={0} cy={-64} r={13} fill={o.gem} stroke={o.goldDk} strokeWidth={3} />
    {[10, 60, 112, 140].map((q) => <rect key={q} x={-10} y={q} width={20} height={9} rx={4} fill={o.gold} stroke={o.goldDk} strokeWidth={1.8} />)}
  </g>
);
export const OrnBow: React.FC<{o: OrnPreset}> = ({o}) => (
  <g>
    <line x1={-64} y1={-26} x2={-64} y2={26} stroke="#7a2428" strokeWidth={16} strokeLinecap="round" />
    {[-18, 0, 18].map((q) => <rect key={q} x={-73} y={q - 3} width={18} height={6} rx={3} fill={o.gold} />)}
    {[-190, 190].map((q) => <g key={q}><circle cx={0} cy={q} r={10} fill={o.gold} stroke={o.goldDk} strokeWidth={2.5} /><circle cx={0} cy={q} r={4} fill={o.gem} /></g>)}
    {[-110, 110].map((q) => <circle key={q} cx={q < 0 ? -57 : -57} cy={q * 0.62} r={5} fill={o.gold} />)}
  </g>
);

// ---------- head (inside the head group, after hair / crown, so it sits on top) ----------
export const OrnHead: React.FC<{o: OrnPreset; hy: number; crown?: boolean; crest?: boolean; vanar?: boolean; plainBun?: boolean; woman?: boolean; kundal?: boolean; skin: string}> = ({o, hy, crown, crest, vanar, plainBun, woman, kundal}) => {
  const jewelRow = (y: number, x0: number, x1: number, n: number, r: number) => Array.from({length: n}).map((_, i) => {
    const x = x0 + ((x1 - x0) * (n === 1 ? 0.5 : i / (n - 1)));
    return <circle key={i} cx={x} cy={y} r={r} fill={[o.gem, o.pale, o.gem2][i % 3]} stroke={o.goldDk} strokeWidth={1.8} />;
  });
  const style = o.crown;
  return (
    <g>
      <defs><clipPath id="oc-cr"><path d={`M-52 ${hy - 50} L-32 ${hy - 148} L0 ${hy - 208} L32 ${hy - 148} L52 ${hy - 50} Z`} /></clipPath><clipPath id="oc-hd"><path d={hd(hy)} /></clipPath></defs>
      {o.edge && <g clipPath="url(#oc-hd)"><path d={hd(hy)} fill="none" stroke="#000" strokeWidth={7} opacity={0.14} /></g>}
      {o.rim && <path d={`M-58 ${hy - 6} C-60 ${hy - 50} -40 ${hy - 70} -10 ${hy - 70}`} fill="none" stroke={o.rim} strokeWidth={5} opacity={0.5} strokeLinecap="round" />}
      {/* earring */}
      {o.earring && !vanar && !kundal && <g><circle cx={-58} cy={hy + 26} r={11} fill="none" stroke={o.gold} strokeWidth={5} /><path d={`M-58 ${hy + 38} q-9 12 0 24 q9 -12 0 -24 Z`} fill={o.gem} stroke={o.goldDk} strokeWidth={2.4} /></g>}
      {o.earring && kundal && <g><circle cx={-60} cy={hy + 34} r={17} fill="none" stroke={o.goldDk} strokeWidth={3} /><circle cx={-60} cy={hy + 34} r={8} fill={o.gem} stroke={o.goldDk} strokeWidth={2} /><path d={`M-60 ${hy + 52} q-8 10 0 20 q8 -10 0 -20 Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={2} /></g>}
      {o.earring && vanar && <g><circle cx={-60} cy={hy + 22} r={7} fill={o.gold} stroke={o.goldDk} strokeWidth={2.4} /><circle cx={-60} cy={hy + 38} r={5.5} fill={o.gem} /></g>}
      {/* cone crown */}
      {crown && style !== 'none' && (
        <g>
          <g clipPath="url(#oc-cr)">
            {style !== 'simple' && <Scales x0={-56} x1={56} y0={hy - 200} y1={hy - 60} w={24} h={26} fill={o.pale} stroke={o.goldDk} a={0.4} />}
            {style === 'simple' && <path d={`M-40 ${hy - 90} q40 24 80 0 M-30 ${hy - 120} q30 18 60 0`} fill="none" stroke={o.goldDk} strokeWidth={4} />}
            <path d={`M-52 ${hy - 50} L-32 ${hy - 148} L0 ${hy - 208} L32 ${hy - 148} L52 ${hy - 50}`} fill="none" stroke={o.goldDk} strokeWidth={8} opacity={0.9} />
            <path d={`M-52 ${hy - 50} L-32 ${hy - 148} L0 ${hy - 208}`} fill="none" stroke={o.pale} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" />
          </g>
          <path d={`M-58 ${hy - 76} L58 ${hy - 76} L55 ${hy - 54} L-55 ${hy - 54} Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={3} strokeLinejoin="round" />
          {jewelRow(hy - 65, -42, 42, style === 'simple' ? 5 : 7, style === 'simple' ? 4.2 : 5.2)}
          {style !== 'simple' && <><Gem x={0} y={hy - 104} r={11} o={o} />{[-28, 28].map((q) => <Gem key={q} x={q} y={hy - 98 + Math.abs(q) * 0.2} r={5.5} o={o} c={o.gem2} />)}</>}
          {style === 'simple' && <Gem x={0} y={hy - 100} r={8} o={o} />}
          {style !== 'simple' && <>
            <path d={`M-10 ${hy - 190} q10 -8 20 0`} fill="none" stroke={o.goldDk} strokeWidth={3} />
            <circle cx={0} cy={hy - 214} r={11} fill={o.gold} stroke={o.goldDk} strokeWidth={3} /><circle cx={0} cy={hy - 214} r={4.5} fill={o.gem} />
            {Array.from({length: 5}).map((_, i) => <circle key={i} cx={-24 + i * 12} cy={hy - 178 + Math.abs(i - 2) * 8} r={3} fill={o.pale} />)}
          </>}
        </g>
      )}
      {/* ten crests (Ravana) */}
      {crown && style === 'ten' && crest && (
        <g>
          {[[-1, -50, -62, -76, -90, -82, -148], [-1, -56, -66, -90, -80, -112, -124], [1, 50, -62, 76, -90, 82, -148], [1, 56, -66, 90, -80, 112, -124]].map(([sg, x0, y0, x1, y1, ax, ay], i) => (
            <g key={i}><path d={`M${x0} ${hy + y0} L${x1} ${hy + y1} L${ax} ${hy + ay} Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={3} strokeLinejoin="round" /><circle cx={x1 - sg * 2} cy={hy + y1 + 4} r={5} fill={o.gem} /></g>
          ))}
          {[-14, 14].map((q) => <path key={q} d={`M${q - 7} ${hy - 150} L${q * 1.6} ${hy - 196} L${q + 7} ${hy - 150} Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={2.5} strokeLinejoin="round" />)}
        </g>
      )}
      {/* vanara crown (Hanuman, Sugriva) */}
      {vanar && !crown && style !== 'none' && (
        <g>
          <path d={`M-54 ${hy - 58} L-50 ${hy - 112} L-26 ${hy - 82} L0 ${hy - 128} L26 ${hy - 82} L50 ${hy - 112} L54 ${hy - 58} Z`} fill={o.gold} stroke={o.goldDk} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M-58 ${hy - 70} L58 ${hy - 70} L56 ${hy - 52} L-56 ${hy - 52} Z`} fill={o.goldDk} />
          {jewelRow(hy - 61, -42, 42, 7, 4.4)}
          <Gem x={0} y={hy - 98} r={8} o={o} />
          {[-50, 50].map((q) => <circle key={q} cx={q} cy={hy - 116} r={4.4} fill={o.gem2} stroke={o.goldDk} strokeWidth={1.6} />)}
        </g>
      )}
      {vanar && !crown && o.headband && style === 'none' && (
        <g>
          <path d={`M-60 ${hy - 30} Q0 ${hy - 74} 60 ${hy - 30}`} fill="none" stroke={o.headband} strokeWidth={11} strokeLinecap="round" />
          <path d={`M-60 ${hy - 30} Q0 ${hy - 74} 60 ${hy - 30}`} fill="none" stroke={o.gold} strokeWidth={3} strokeLinecap="round" strokeDasharray="1 9" />
          <Gem x={0} y={hy - 55} r={6} o={o} />
          <path d={`M-62 ${hy - 28} l-14 14 l4 -22 Z M-62 ${hy - 28} l-6 20 l-8 -6 Z`} fill={o.headband} />
        </g>
      )}
      {/* bun, hair cord and circlet */}
      {plainBun && o.bun && (
        <g>
          <path d={`M-62 ${hy - 42} L-10 ${hy - 58} L40 ${hy - 42}`} fill="none" stroke={o.gold} strokeWidth={9} strokeLinecap="round" />
          <path d={`M-62 ${hy - 42} L-10 ${hy - 58} L40 ${hy - 42}`} fill="none" stroke={o.goldDk} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="1 10" />
          {[-44, -26, 6, 26].map((q) => <circle key={q} cx={q} cy={hy - 50 - (q === 6 ? 7 : Math.abs(q + 10) * 0.1)} r={4.6} fill={o.pale} stroke={o.goldDk} strokeWidth={1.4} />)}
          <Gem x={-10} y={hy - 66} r={7.5} o={o} c={woman ? o.gem : o.gem} />
          <path d={`M-30 ${hy - 82} C-14 ${hy - 70} 14 ${hy - 70} 30 ${hy - 82}`} fill="none" stroke={o.gold} strokeWidth={6} strokeLinecap="round" />
          <path d={`M-30 ${hy - 104} C-8 ${hy - 90} 14 ${hy - 90} 32 ${hy - 104} M-34 ${hy - 120} C-10 ${hy - 108} 12 ${hy - 108} 30 ${hy - 122}`} fill="none" stroke="#3a3250" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          <circle cx={0} cy={hy - 138} r={8} fill={o.gem2} stroke={o.goldDk} strokeWidth={2.4} />
        </g>
      )}
    </g>
  );
};
