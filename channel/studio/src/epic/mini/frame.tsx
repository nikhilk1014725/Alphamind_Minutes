// Epic Miniature kit, part 2: the frame layer that never changes (border, mark, caption tablet,
// place plaque, tags) and the ember. W4 and W7 of the plan.
import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {chunkWords, Timeline} from '../../Short';
import {Glow, W, H} from './sky';
import {C, SERIF} from './theme';

// ---- Border: madder band, gold hairline, lotus-bud band, gold hairline, four rosettes -------------
const lotus = (cx: number, cy: number, r: number, key: string) => (
  <g key={key} transform={`translate(${cx} ${cy})`}>
    {Array.from({length: 8}, (_, i) => (
      <path key={i} d={`M0,0 C${-r * 0.32},${-r * 0.4} ${-r * 0.2},${-r * 0.9} 0,${-r} C${r * 0.2},${-r * 0.9} ${r * 0.32},${-r * 0.4} 0,0 Z`} transform={`rotate(${i * 45})`} fill={C.goldL} stroke={C.goldS} strokeWidth={1.2} />
    ))}
    <circle r={r * 0.22} fill={C.cream} />
  </g>
);

export const Border: React.FC = () => {
  const buds: React.ReactNode[] = [];
  for (let x = 80; x < W - 60; x += 40) {
    buds.push(<path key={`t${x}`} d={`M${x},19 C${x - 5},23 ${x - 4},28 ${x},30 C${x + 4},28 ${x + 5},23 ${x},19 Z`} fill="#F6E3B0" />);
    buds.push(<path key={`b${x}`} d={`M${x},${H - 19} C${x - 5},${H - 23} ${x - 4},${H - 28} ${x},${H - 30} C${x + 4},${H - 28} ${x + 5},${H - 23} ${x},${H - 19} Z`} fill="#F6E3B0" />);
  }
  for (let y = 80; y < H - 60; y += 40) {
    buds.push(<path key={`l${y}`} d={`M19,${y} C23,${y - 5} 28,${y - 4} 30,${y} C28,${y + 4} 23,${y + 5} 19,${y} Z`} fill="#F6E3B0" />);
    buds.push(<path key={`r${y}`} d={`M${W - 19},${y} C${W - 23},${y - 5} ${W - 28},${y - 4} ${W - 30},${y} C${W - 28},${y + 4} ${W - 23},${y + 5} ${W - 19},${y} Z`} fill="#F6E3B0" />);
  }
  const ring = (inset: number, w: number, col: string) => (
    <rect x={inset + w / 2} y={inset + w / 2} width={W - inset * 2 - w} height={H - inset * 2 - w} fill="none" stroke={col} strokeWidth={w} />
  );
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {ring(0, 12, C.madder)}
      {ring(12, 3, C.gold)}
      {ring(15, 16, C.madderD)}
      {ring(31, 3, C.gold)}
      {buds}
      {[[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={44} fill={C.madder} stroke={C.gold} strokeWidth={3} />
          {lotus(cx, cy, 34, `l${i}`)}
        </g>
      ))}
    </svg>
  );
};

export const Mark: React.FC = () => (
  <div style={{position: 'absolute', top: 66, left: 0, right: 0, textAlign: 'center', fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif',
    fontSize: 30, fontWeight: 900, letterSpacing: 8, color: '#FFF1C9', textShadow: '0 2px 8px #3A1D10aa'}}>ALPHAMIND</div>
);

// Very light paper grain over the whole picture (12%).
export const Paper: React.FC = () => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'multiply', opacity: 0.12}}>
    <filter id="mini-paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={4} />
      <feColorMatrix type="matrix" values="0 0 0 0 0.36  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 1.6 -0.35" />
    </filter>
    <rect width={W} height={H} filter="url(#mini-paper)" />
  </svg>
);

// ---- Caption tablet: cream tablet with a madder outer line and a gold inner line -----------------
export const CaptionTablet: React.FC<{timeline: Timeline}> = ({timeline}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const lines = timeline.lines;
  for (const line of lines) {
    const first = line === lines[0];
    if ((t < line.start - 0.05 && !first) || t > line.next) continue;
    const chunks = chunkWords(line.cap, line.start, line.end);
    const chunk = chunks.find((c) => t <= c[c.length - 1].e + 0.15) ?? chunks[chunks.length - 1];
    const startF = Math.round(chunk[0].s * fps);
    const pop = first && chunk === chunks[0] ? 1 : spring({frame: f - startF, fps, config: {damping: 14, stiffness: 240}});
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: 124, height: 112, display: 'flex', justifyContent: 'center', alignItems: 'center',
        transform: `scale(${0.9 + 0.1 * pop})`, fontFamily: SERIF}}>
        <div style={{position: 'relative', maxWidth: 960, padding: '8px 40px', background: '#FFF3D2f5', border: `4px solid ${C.madder}`, borderRadius: 26,
          boxShadow: '0 8px 18px #3A1D1033'}}>
          <div style={{position: 'absolute', inset: 4, border: `2px solid ${C.gold}`, borderRadius: 20, pointerEvents: 'none'}} />
          <svg width={26} height={26} style={{position: 'absolute', left: -18, top: 40}}>{lotus(13, 13, 11, 'cl')}</svg>
          <svg width={26} height={26} style={{position: 'absolute', right: -18, top: 40}}>{lotus(13, 13, 11, 'cr')}</svg>
          <div style={{position: 'relative', whiteSpace: 'nowrap', textAlign: 'center'}}>
            {chunk.map((x) => {
              const hot = t >= x.s && t < x.e;
              return (
                <span key={x.s} style={{display: 'inline-block', fontSize: 72, fontWeight: 700, margin: '0 9px', letterSpacing: -0.5, lineHeight: 1.12,
                  color: hot ? C.hot : C.ink, borderBottom: hot ? `5px solid ${C.gold}` : '5px solid transparent'}}>{x.w}</span>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// ---- The ember: a small flame, saffron outside and gold inside, no face ---------------------------
export const Ember: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 1}) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f * 0.55) * 0.07 + Math.sin(f * 0.9) * 0.04;
  const lean = Math.sin(f * 0.31) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <Glow x={0} y={-30} r={90} color="#FFC46B" o={0.55 * glow} />}
      <g transform={`rotate(${lean}) scale(${fl * 0.96} ${fl})`}>
        <path d="M0,-86 C14,-60 34,-42 30,-16 C27,6 12,14 0,14 C-12,14 -27,6 -30,-16 C-34,-42 -12,-58 0,-86 Z" fill="#E8742B" stroke="#8C2D19" strokeWidth={2.5} />
        <path d="M0,-52 C8,-36 20,-26 17,-10 C15,2 6,6 0,6 C-6,6 -15,2 -17,-10 C-20,-26 -8,-36 0,-52 Z" fill="#F7D77E" />
        <path d="M0,-24 C4,-16 9,-12 8,-5 C7,0 3,2 0,2 C-3,2 -7,0 -8,-5 C-9,-12 -4,-16 0,-24 Z" fill="#FFF3CE" />
      </g>
    </g>
  );
};

// ---- Place plaque: arched cream tablet, the place name and a track of three lamp nodes ------------
export type PlaqueSpec = {name: string; node: 0 | 1 | 2; from?: 0 | 1 | 2};
const NODE_X = [-170, 0, 170];

export const Plaque: React.FC<{spec: PlaqueSpec; f0?: number; showTrack?: boolean; instant?: boolean}> = ({spec, f0 = 0, showTrack = true, instant = false}) => {
  const f = useCurrentFrame() - f0;
  const drop = instant ? 1 : interpolate(f, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hopT = interpolate(f, [6, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const from = spec.from ?? spec.node;
  const ex = NODE_X[from] + (NODE_X[spec.node] - NODE_X[from]) * hopT;
  const ey = 100 - Math.sin(hopT * Math.PI) * 26 * (from === spec.node ? 0 : 1);
  return (
    <g transform={`translate(${W / 2} ${256 + (1 - drop) * -30})`} opacity={drop}>
      <path d="M-310,130 L-310,50 Q-310,28 -288,28 L-58,28 Q-30,28 -20,12 Q-10,0 0,0 Q10,0 20,12 Q30,28 58,28 L288,28 Q310,28 310,50 L310,130 Z" fill="#FFF3D2" stroke={C.madder} strokeWidth={5} />
      <path d="M-298,122 L-298,52 Q-298,40 -286,40 L-60,40 Q-26,40 -14,22 Q-8,12 0,12 Q8,12 14,22 Q26,40 60,40 L286,40 Q298,40 298,52 L298,122 Z" fill="none" stroke={C.gold} strokeWidth={2} />
      <text x={0} y={showTrack ? 68 : 100} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={showTrack ? 46 : 56} fill={C.ink}>{spec.name}</text>
      {showTrack && (
        <g>
          <path d={`M${NODE_X[0]},108 L${NODE_X[2]},108`} stroke={C.gold} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
          {NODE_X.map((nx, i) => (
            <circle key={i} cx={nx} cy={108} r={i === spec.node ? 0 : 9} fill={i < spec.node ? C.goldS : '#fff3d2'} stroke={C.goldS} strokeWidth={3} />
          ))}
          <Ember x={ex} y={ey + 20} s={0.4} glow={0.6} />
        </g>
      )}
    </g>
  );
};

// Hanging name tag (Khara, Dushan).
export const NameTag: React.FC<{x: number; y: number; name: string}> = ({x, y, name}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-48,0 L-30,-40 M48,0 L30,-40" stroke={C.goldS} strokeWidth={3} />
    <rect x={-84} y={0} width={168} height={58} rx={12} fill="#FFF3D2" stroke={C.madder} strokeWidth={4} />
    <text x={0} y={42} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={40} fill={C.ink}>{name}</text>
  </g>
);

// Cream tag with a madder border for map labels.
export const MapTag: React.FC<{x: number; y: number; text: string; size?: number}> = ({x, y, text, size = 54}) => {
  const w = text.length * size * 0.52 + 44;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 0.86} width={w} height={size * 1.28} rx={14} fill="#FFF3D2" stroke={C.madder} strokeWidth={4} />
      <rect x={-w / 2 + 5} y={-size * 0.86 + 5} width={w - 10} height={size * 1.28 - 10} rx={10} fill="none" stroke={C.gold} strokeWidth={1.6} />
      <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={size} fill={C.ink}>{text}</text>
    </g>
  );
};
