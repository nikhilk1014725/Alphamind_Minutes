// Backgrounds and props for the epic variants of video 29: sky, hills, trees, the Panchavati hut,
// Ravan's court and the route map. One generator, five looks (palette, outline and a few
// style switches come from the StylePack).
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {CamCtx, darken, lighten, mix, rnd, useStyle} from './style';

export const W = 1080;
export const H = 1920;
export const GROUND = 1400;

export type Mode = 'day' | 'dusk' | 'night';
const cleanId = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

// Moves its children sideways with the camera: far layers move less (parallax).
export const Par: React.FC<{depth: number; children: React.ReactNode}> = ({depth, children}) => {
  const {dx} = React.useContext(CamCtx);
  return <g transform={`translate(${dx * depth} 0)`}>{children}</g>;
};

// A soft pool of light. Drawn with screen blending so it adds light.
export const Glow: React.FC<{x: number; y: number; r: number; color?: string; o?: number}> = ({x, y, r, color, o = 0.6}) => {
  const st = useStyle();
  const c = color ?? st.pal.glow;
  const id = cleanId(useId());
  if (st.id === 'noir') return null;   // posterizing turns a soft glow into rings
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
};

export const Sky: React.FC<{mode?: Mode}> = ({mode = 'day'}) => {
  const st = useStyle();
  const p = st.pal;
  const f = useCurrentFrame();
  const id = cleanId(useId());
  const top = mode === 'day' ? p.skyTop : p.duskTop;
  const bot = mode === 'day' ? p.skyBot : p.duskBot;
  const night = mode !== 'day';
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bot} /></linearGradient></defs>
      {st.id === 'miniature'
        ? [0, 1, 2, 3, 4].map((i) => <rect key={i} x={0} y={i * 230} width={W} height={232} fill={mix(top, bot, i / 4)} />)
        : <rect x={0} y={0} width={W} height={1200} fill={`url(#${id})`} />}
      {(st.id === 'diya' || st.id === 'dusk') && night && Array.from({length: 46}, (_, i) => (
        <circle key={i} cx={rnd(i, 1) * W} cy={rnd(i, 2) * 620} r={1.2 + rnd(i, 3) * 2.2} fill="#fff3d6" opacity={0.35 + 0.4 * Math.abs(Math.sin(f / 20 + i))} />
      ))}
      {st.id === 'miniature' && [[210, 330], [760, 200], [930, 520], [90, 640]].map(([cx, cy], i) => (
        <g key={i} fill="#fff5dc" opacity={0.9}>
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={cx + k * 46 - 70} cy={cy + (k % 2 ? -14 : 0)} r={36 - (k === 3 ? 10 : 0)} />)}
          <rect x={cx - 108} y={cy} width={220} height={36} rx={18} />
        </g>
      ))}
      {st.id === 'noir' && (
        <g>
          <circle cx={780} cy={930} r={190} fill={p.glow} opacity={0.95} stroke={p.ink} strokeWidth={st.outline} />
          <circle cx={780} cy={930} r={120} fill={lighten(p.glow, 0.35)} opacity={0.7} />
        </g>
      )}
      {st.id === 'papercut' && [[250, 380, 1], [760, 270, 1.2], [880, 620, 0.8]].map(([cx, cy, sc], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`} style={{filter: 'drop-shadow(0 10px 8px #0003)'}}>
          <rect x={-120} y={0} width={240} height={50} rx={25} fill="#fffaf0" />
          <circle cx={-50} cy={6} r={44} fill="#fffaf0" /><circle cx={20} cy={-8} r={58} fill="#fffaf0" /><circle cx={80} cy={8} r={38} fill="#fffaf0" />
        </g>
      ))}
      {st.id === 'dusk' && (
        <g style={{filter: 'blur(3px)'}}>
          <circle cx={640} cy={960} r={150} fill="#ffe3a8" opacity={0.95} />
          <ellipse cx={260} cy={560} rx={280} ry={46} fill="#f6b787" opacity={0.28} />
          <ellipse cx={820} cy={420} rx={300} ry={40} fill="#f6b787" opacity={0.22} />
        </g>
      )}
    </g>
  );
};

export const Hills: React.FC<{y: number; color: string; amp?: number; seed?: number; freq?: number; shadow?: boolean}> = ({y, color, amp = 70, seed = 1, freq = 0.006, shadow}) => {
  const st = useStyle();
  const pts: string[] = [];
  for (let x = 0; x <= W + 30; x += 30) {
    const yy = y - amp * (0.5 + 0.5 * Math.sin(x * freq + seed * 3)) - amp * 0.45 * Math.sin(x * freq * 2.3 + seed);
    pts.push(`${x},${yy.toFixed(1)}`);
  }
  return (
    <path d={`M0,${H} L${pts.join(' L')} L${W},${H} Z`} fill={color}
      stroke={st.outline > 0 ? st.outlineColor : 'none'} strokeWidth={st.outline} strokeLinejoin="round"
      style={shadow || st.id === 'papercut' ? {filter: 'drop-shadow(0 -8px 10px #0003)'} : undefined} />
  );
};

export const Ground: React.FC<{y: number}> = ({y}) => {
  const st = useStyle();
  const p = st.pal;
  const id = cleanId(useId());
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.ground} /><stop offset="100%" stopColor={p.groundDark} /></linearGradient></defs>
      <rect x={-20} y={y} width={W + 40} height={H - y + 20} fill={st.id === 'miniature' || st.id === 'noir' ? p.ground : `url(#${id})`}
        stroke={st.outline > 0 ? st.outlineColor : 'none'} strokeWidth={st.outline} />
      {Array.from({length: 40}, (_, i) => (
        <ellipse key={i} cx={rnd(i, 7) * W} cy={y + 40 + rnd(i, 8) * (H - y - 80)} rx={10 + rnd(i, 9) * 26} ry={3 + rnd(i, 4) * 6}
          fill={p.groundDark} opacity={st.id === 'noir' ? 0.5 : 0.22} />
      ))}
      {st.id === 'miniature' && Array.from({length: 26}, (_, i) => (
        <path key={i} d={`M${rnd(i, 3) * W},${y + 30 + rnd(i, 5) * (H - y - 60)} l6,-18 l6,18 M${rnd(i, 3) * W + 12},${y + 30 + rnd(i, 5) * (H - y - 60)} l4,-14 l5,14`}
          stroke={p.leafDark} strokeWidth={3} fill="none" strokeLinecap="round" />
      ))}
      {st.id === 'noir' && Array.from({length: 18}, (_, i) => (
        <path key={i} d={`M${rnd(i, 2) * W},${y + 20 + i * 24} l${60 + rnd(i, 6) * 120},${-8}`} stroke={p.ink} strokeWidth={4} opacity={0.6} strokeLinecap="round" />
      ))}
    </g>
  );
};

export const Tree: React.FC<{x: number; y: number; s: number; seed?: number; sway?: number; dark?: number}> = ({x, y, s, seed = 0, sway = 0, dark = 0}) => {
  const st = useStyle();
  const p = st.pal;
  const leaf = mix(p.leaf, p.leafDark, dark);
  const leafLo = mix(p.leafDark, '#000000', 0.15 + dark * 0.2);
  const sp = st.outline > 0 ? {stroke: st.outlineColor, strokeWidth: st.outline / Math.max(0.6, s), strokeLinejoin: 'round' as const} : {};
  const blobs: [number, number, number][] = [[0, -330, 118], [-98, -285, 88], [98, -290, 92], [-48, -410, 80], [56, -415, 84], [0, -470, 62]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway} 0 0) scale(${s})`} style={st.id === 'papercut' ? {filter: 'drop-shadow(0 12px 8px #0003)'} : undefined}>
      <path d="M-16,0 L-11,-280 L11,-280 L16,0 Z" fill={p.trunk} {...sp} />
      {st.id === 'noir' ? (
        <path d="M-150,-250 L-70,-330 L-120,-330 L-40,-430 L-80,-430 L0,-540 L80,-430 L40,-430 L120,-330 L70,-330 L150,-250 Z" fill={p.near} {...sp} />
      ) : (
        <>
          {blobs.map(([cx, cy, r], i) => <circle key={`d${i}`} cx={cx + 14} cy={cy + 16} r={r} fill={leafLo} {...(st.id === 'miniature' ? sp : {})} />)}
          {blobs.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={leaf} {...sp} />)}
          {(st.id === 'miniature' || st.id === 'papercut') && blobs.map(([cx, cy, r], i) => (
            <path key={`m${i}`} d={`M${cx - r * 0.4},${cy} q${r * 0.2},${-r * 0.3} ${r * 0.4},0 M${cx + r * 0.1},${cy + r * 0.3} q${r * 0.2},${-r * 0.3} ${r * 0.4},0`}
              stroke={p.leafDark} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          ))}
        </>
      )}
    </g>
  );
};

export const Hut: React.FC<{x: number; y: number; s: number; lit?: number}> = ({x, y, s, lit = 1}) => {
  const st = useStyle();
  const p = st.pal;
  const f = useCurrentFrame();
  const sp = st.outline > 0 ? {stroke: st.outlineColor, strokeWidth: st.outline / Math.max(0.6, s), strokeLinejoin: 'round' as const} : {};
  const flick = 0.85 + 0.15 * Math.sin(f / 5) * Math.cos(f / 11);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={st.id === 'papercut' ? {filter: 'drop-shadow(0 12px 8px #0003)'} : undefined}>
      <rect x={-150} y={-170} width={300} height={170} fill={p.hut} {...sp} />
      <path d="M-215,-150 L0,-410 L215,-150 Z" fill={p.hutRoof} {...sp} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-165 + i * 55},-160 L${-120 + i * 40},-280`} stroke={darken(p.hutRoof, 0.3)} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
      <rect x={-48} y={-150} width={96} height={150} rx={6} fill={darken(p.hut, 0.62)} {...sp} />
      <rect x={-170} y={-175} width={22} height={175} fill={p.trunk} {...sp} />
      <rect x={148} y={-175} width={22} height={175} fill={p.trunk} {...sp} />
      <circle cx={-110} cy={-98} r={13} fill={p.gold} opacity={0.6 + 0.4 * lit} />
      <circle cx={-110} cy={-98} r={6} fill="#fff3c4" opacity={lit} />
      <Glow x={-110} y={-98} r={130 * lit + 10} color={p.glow} o={0.55 * flick * lit} />
      <ellipse cx={0} cy={6} rx={130} ry={10} fill="#000" opacity={0.22} />
    </g>
  );
};

// Trees in a row along a line. Used for the far tree line and the near edges.
export const TreeRow: React.FC<{y: number; n: number; s: number; seed?: number; dark?: number; sway?: number}> = ({y, n, s, seed = 0, dark = 0, sway = 0}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <Tree key={i} x={(i + 0.5) * (W / n) + (rnd(i + seed, 1) - 0.5) * 50} y={y + (rnd(i + seed, 2) - 0.5) * 30} s={s * (0.85 + rnd(i + seed, 3) * 0.3)} dark={dark} sway={sway * (i % 2 ? 1 : -1) * (0.6 + rnd(i, 4) * 0.8)} />
    ))}
  </g>
);

// The Panchavati clearing: sky, hills, a far tree line, ground and the hut. Foreground trees come from <ClearingFront>.
export const Clearing: React.FC<{mode?: Mode; sway?: number; hutX?: number; lit?: number; showHut?: boolean}> = ({mode = 'day', sway = 0, hutX = 800, lit = 1, showHut = true}) => {
  const st = useStyle();
  const p = st.pal;
  return (
    <g>
      <Sky mode={mode} />
      <Par depth={0.15}><Hills y={1040} color={p.far} amp={80} seed={2} /></Par>
      <Par depth={0.3}><TreeRow y={1110} n={9} s={0.5} seed={3} dark={0.25} sway={sway} /></Par>
      <Ground y={1090} />
      {showHut && <Par depth={0.55}><Hut x={hutX} y={1330} s={1.35} lit={lit} /></Par>}
    </g>
  );
};
export const ClearingFront: React.FC<{sway?: number; right?: boolean}> = ({sway = 0, right = true}) => (
  <g>
    <Par depth={1.1}><Tree x={-10} y={1560} s={1.7} seed={1} sway={sway} /></Par>
    {right && <Par depth={1.1}><Tree x={1090} y={1600} s={1.9} seed={2} sway={-sway} dark={0.1} /></Par>}
  </g>
);

// Ravan's court: pillars, arches onto a night sky, lamps, a patterned floor and the throne back.
export const Court: React.FC = () => {
  const st = useStyle();
  const p = st.pal;
  const sp = st.outline > 0 ? {stroke: st.outlineColor, strokeWidth: st.outline, strokeLinejoin: 'round' as const} : {};
  const f = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(f / 6);
  const arch = (x0: number, x1: number) => `M${x0},1090 L${x0},620 Q${(x0 + x1) / 2},${620 - (x1 - x0) * 0.62} ${x1},620 L${x1},1090 Z`;
  return (
    <g>
      <Sky mode="night" />
      <rect x={0} y={330} width={W} height={1010} fill={p.stone} {...sp} />
      {[[90, 360], [380, 700], [720, 990]].map(([a, b], i) => (
        <g key={i}>
          <path d={arch(a, b)} fill={mix(p.duskTop, p.duskBot, 0.55)} {...sp} />
          <path d={arch(a - 18, b + 18)} fill="none" stroke={p.gold} strokeWidth={9} opacity={0.85} />
        </g>
      ))}
      {[40, 370, 710, 1040].map((x, i) => (
        <g key={i}>
          <rect x={x - 34} y={330} width={68} height={1020} fill={p.stoneDark} {...sp} />
          <rect x={x - 46} y={330} width={92} height={36} fill={p.gold} {...sp} />
          <rect x={x - 46} y={1300} width={92} height={50} fill={p.gold} {...sp} />
        </g>
      ))}
      {[[230, 520], [540, 470], [850, 520]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x},${y - 140} L${x},${y}`} stroke={p.ink} strokeWidth={4} />
          <path d={`M${x - 24},${y} L${x + 24},${y} L${x + 16},${y + 54} L${x - 16},${y + 54} Z`} fill={p.gold} {...sp} />
          <Glow x={x} y={y + 30} r={150} color={p.glow} o={0.5 * flick} />
        </g>
      ))}
      <rect x={0} y={1330} width={W} height={H - 1330} fill={darken(p.stone, 0.35)} />
      {Array.from({length: 7}, (_, r) => Array.from({length: 8}, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 150 - (r % 2) * 75} y={1340 + r * r * 8 + r * 34} width={146} height={30 + r * 8} fill={(r + c) % 2 ? lighten(p.stone, 0.05) : darken(p.stone, 0.4)} opacity={0.55} />
      )))}
      <path d="M470,1330 L610,1330 L860,1920 L220,1920 Z" fill={p.hutRoof === p.leaf ? '#9a1f2b' : '#8f1d2c'} opacity={0.9} />
    </g>
  );
};

export const Throne: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const st = useStyle();
  const p = st.pal;
  const sp = st.outline > 0 ? {stroke: st.outlineColor, strokeWidth: st.outline / s, strokeLinejoin: 'round' as const} : {};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-190,0 L-190,-640 Q0,-860 190,-640 L190,0 Z" fill={p.gold} {...sp} />
      <path d="M-150,0 L-150,-620 Q0,-800 150,-620 L150,0 Z" fill={darken(p.hutRoof, 0.2)} {...sp} />
      <rect x={-220} y={-60} width={440} height={60} fill={p.gold} {...sp} />
      <rect x={-250} y={0} width={500} height={34} fill={darken(p.gold, 0.2)} {...sp} />
      <rect x={-280} y={34} width={560} height={34} fill={darken(p.gold, 0.35)} {...sp} />
    </g>
  );
};

// ---- Route map (persistent object of the video) -----------------------------------------------
const P = [
  [[240, 800], [330, 900], [385, 1010], [520, 1095]],
  [[520, 1095], [650, 1170], [760, 1300], [860, 1440]],
] as const;
const bez = (seg: number, t: number): [number, number] => {
  const [a, b, c, d] = P[seg];
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
};
export const routePoint = (u: number): [number, number] => (u < 0.5 ? bez(0, u * 2) : bez(1, (u - 0.5) * 2));
export const PLACES: {name: string; u: number; at: [number, number]}[] = [
  {name: 'Panchavati', u: 0, at: [240, 800]},
  {name: 'Janasthan', u: 0.5, at: [520, 1095]},
  {name: 'Lanka', u: 1, at: [860, 1440]},
];

export const RouteMap: React.FC<{p: number; hutDim?: number; angry?: boolean}> = ({p, hutDim = 0, angry = true}) => {
  const st = useStyle();
  const pal = st.pal;
  const f = useCurrentFrame();
  const sp = st.outline > 0 ? {stroke: st.outlineColor, strokeWidth: st.outline, strokeLinejoin: 'round' as const} : {};
  const dots = Array.from({length: 46}, (_, i) => i / 45);
  const here = routePoint(Math.min(1, Math.max(0, p)));
  const pulse = 1 + 0.08 * Math.sin(f / 5);
  const inkLabel = st.id === 'noir' || st.id === 'diya' ? '#fff3dc' : pal.ink;
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={st.id === 'diya' || st.id === 'noir' ? darken(pal.paper, st.id === 'noir' ? 0.78 : 0.2) : pal.paper} />
      {st.id !== 'papercut' && Array.from({length: 60}, (_, i) => (
        <circle key={i} cx={rnd(i, 1) * W} cy={rnd(i, 2) * H} r={20 + rnd(i, 3) * 60} fill={pal.groundDark} opacity={0.07} />
      ))}
      {/* sea, lower right */}
      <g style={st.id === 'papercut' ? {filter: 'drop-shadow(0 10px 10px #0004)'} : undefined}>
        <path d={`M${W},960 C930,1080 740,1200 690,1470 C650,1700 820,1820 ${W},1880 Z`} fill={pal.sea} {...sp} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${790 + i * 40},${1160 + i * 90} q30,-22 60,0 t60,0`} fill="none" stroke={lighten(pal.sea, 0.35)} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
      </g>
      {/* forest, upper left, and a forest patch by Janasthan */}
      {[[130, 420, 1], [330, 390, 0.8], [170, 640, 0.9], [420, 600, 0.7], [700, 760, 0.7], [820, 860, 0.8], [90, 930, 0.8], [330, 1330, 0.9], [160, 1560, 1], [470, 1590, 0.8]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} style={st.id === 'papercut' ? {filter: 'drop-shadow(0 6px 5px #0003)'} : undefined}>
          <circle cx={0} cy={0} r={60} fill={pal.leaf} {...sp} /><circle cx={-48} cy={26} r={44} fill={pal.leafDark} {...sp} /><circle cx={50} cy={22} r={46} fill={pal.leaf} {...sp} />
        </g>
      ))}
      {/* Lanka: an island with a gold fort */}
      <g>
        <ellipse cx={860} cy={1470} rx={200} ry={92} fill={pal.ground} {...sp} />
        {[[-100, 0.9], [-30, 1.3], [50, 1.1], [120, 0.8]].map(([dx, sc], i) => (
          <g key={i} transform={`translate(${860 + dx} 1450) scale(${sc})`}>
            <rect x={-26} y={-120} width={52} height={120} fill={pal.stone} {...sp} />
            <path d="M-32,-120 Q0,-190 32,-120 Z" fill={pal.gold} {...sp} />
            <rect x={-8} y={-86} width={16} height={26} rx={8} fill={pal.ink} opacity={0.7} />
          </g>
        ))}
      </g>
      {/* Janasthan: camp tents */}
      {[[-60, 0], [10, -14], [70, 6]].map(([dx, dy], i) => (
        <path key={i} d={`M${520 + dx - 44},${1060 + dy} L${520 + dx},${995 + dy} L${520 + dx + 44},${1060 + dy} Z`} fill={i === 1 ? pal.hutRoof : pal.hut} {...sp} />
      ))}
      {/* Panchavati: the hut, dims at the end */}
      <g opacity={1 - 0.45 * hutDim}><Hut x={240} y={850} s={0.42} lit={1 - hutDim} /></g>
      {/* dotted gold route */}
      {dots.filter((u) => u <= p).map((u, i) => {
        const [x, y] = routePoint(u);
        return <circle key={i} cx={x} cy={y} r={7.5} fill={pal.gold} stroke={st.outline > 0 ? st.outlineColor : 'none'} strokeWidth={st.outline * 0.5} />;
      })}
      {dots.filter((u) => u > p).map((u, i) => {
        const [x, y] = routePoint(u);
        return <circle key={i} cx={x} cy={y} r={5} fill={pal.gold} opacity={0.28} />;
      })}
      {p > 0.88 && <Glow x={860} y={1440} r={220} color={pal.glow} o={0.45} />}
      {/* the anger: a gold dot with a cross face */}
      <g transform={`translate(${here[0]} ${here[1]}) scale(${pulse})`}>
        <Glow x={0} y={0} r={90} color={pal.glow} o={0.55} />
        <circle r={26} fill={pal.gold} stroke={st.outline > 0 ? st.outlineColor : pal.ink} strokeWidth={Math.max(3, st.outline)} />
        {angry && (
          <g stroke={pal.ink} strokeLinecap="round" fill="none">
            <path d="M-14,-9 L-4,-4 M14,-9 L4,-4" strokeWidth={4} />
            <circle cx={-8} cy={2} r={2.4} fill={pal.ink} stroke="none" /><circle cx={8} cy={2} r={2.4} fill={pal.ink} stroke="none" />
            <path d="M-7,13 Q0,8 7,13" strokeWidth={3.2} />
          </g>
        )}
      </g>
      {/* names */}
      {PLACES.map((pl) => (
        <text key={pl.name} x={pl.at[0]} y={pl.at[1] + (pl.name === 'Panchavati' ? 78 : pl.name === 'Lanka' ? 150 : 82)} textAnchor="middle" fontSize={50} fontWeight={900}
          fill={inkLabel} stroke={st.id === 'noir' || st.id === 'diya' ? '#000' : '#fff8'} strokeWidth={st.id === 'miniature' ? 0 : 6} paintOrder="stroke" fontFamily={st.cap.font}>{pl.name}</text>
      ))}
      {/* a border on every map (a plain one; the miniature style draws a richer one in the frame layer) */}
      <rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={pal.gold} strokeWidth={st.id === 'miniature' ? 0 : 5} opacity={0.5} rx={18} />
    </g>
  );
};

// A slim route strip for the story lines: three places, the current one lit.
export const RouteStrip: React.FC<{at: 0 | 1 | 2; y?: number}> = ({at, y = 500}) => {
  const st = useStyle();
  const pal = st.pal;
  const xs = [210, 540, 870];
  return (
    <g>
      <path d={`M${xs[0]},${y} L${xs[2]},${y}`} stroke={pal.gold} strokeWidth={7} strokeDasharray="2 18" strokeLinecap="round" opacity={0.85} />
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === at ? 19 : 12} fill={i === at ? pal.gold : 'none'} stroke={pal.gold} strokeWidth={5} />
          {i === at && <Glow x={x} y={y} r={70} color={pal.glow} o={0.6} />}
          <text x={x} y={y + 54} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" stroke="#000a" strokeWidth={6} paintOrder="stroke" opacity={i === at ? 1 : 0.7} fontFamily={st.cap.font}>{PLACES[i].name}</text>
        </g>
      ))}
    </g>
  );
};
