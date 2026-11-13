import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, W, H, rand} from './theme';

// Shared gradients and the leather perforation pattern. Put <Defs/> once inside the svg.
export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="lampGlow"><stop offset="0" stopColor={C.flame} stopOpacity="0.85" /><stop offset="0.35" stopColor={C.saffron} stopOpacity="0.28" /><stop offset="1" stopColor={C.saffron} stopOpacity="0" /></radialGradient>
    <radialGradient id="backGlow"><stop offset="0" stopColor={C.gold} stopOpacity="0.5" /><stop offset="1" stopColor={C.gold} stopOpacity="0" /></radialGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.72" /></radialGradient>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.night0} /><stop offset="0.6" stopColor={C.night2} /><stop offset="1" stopColor={C.night3} /></linearGradient>
    <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2b560" /><stop offset="0.55" stopColor="#f7d79a" /><stop offset="1" stopColor="#fbe9c0" /></linearGradient>
    <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a867" /><stop offset="1" stopColor="#a8723b" /></linearGradient>
    <radialGradient id="sunGlow"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2218" /><stop offset="1" stopColor="#1b0e0a" /></linearGradient>
    <linearGradient id="velvet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={C.velvetDeep} /><stop offset="0.5" stopColor={C.velvetLit} /><stop offset="1" stopColor={C.velvetDeep} /></linearGradient>
    <pattern id="perf" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="2" fill="#000" opacity="0.1" /></pattern>
    <pattern id="weave" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11 L11 0 L22 11 L11 22 Z" fill="none" stroke="#000" strokeOpacity="0.06" strokeWidth="1.5" /></pattern>
    <linearGradient id="clothShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.66" stopColor="#000" stopOpacity="0" /><stop offset="0.66" stopColor="#1a0a20" stopOpacity="0.17" /><stop offset="1" stopColor="#1a0a20" stopOpacity="0.17" /></linearGradient>
    <linearGradient id="limbShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.62" stopColor="#000" stopOpacity="0" /><stop offset="0.62" stopColor="#1a0a20" stopOpacity="0.16" /><stop offset="1" stopColor="#1a0a20" stopOpacity="0.16" /></linearGradient>
    <radialGradient id="faceShade" cx="0.42" cy="0.4" r="0.78"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.8" stopColor="#000" stopOpacity="0" /><stop offset="0.8" stopColor="#1a0a20" stopOpacity="0.14" /><stop offset="1" stopColor="#1a0a20" stopOpacity="0.14" /></radialGradient>
  </defs>
);

export const Stars: React.FC<{n?: number}> = ({n = 90}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = -300 + rand(i + 1) * (W + 600);
        const y = rand(i + 7) * 520;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin((f + i * 11) / (22 + (i % 9))));
        return <circle key={i} cx={x} cy={y} r={1.2 + rand(i + 3) * 2.2} fill={C.goldPale} opacity={tw * 0.9} />;
      })}
    </g>
  );
};

// A flame with a glow, flickers with the frame. (x,y) = the flame base.
export const Flame: React.FC<{x: number; y: number; s?: number; seed?: number}> = ({x, y, s = 1, seed = 0}) => {
  const f = useCurrentFrame();
  const fl = 1 + 0.12 * Math.sin((f + seed * 9) / 3.1) + 0.07 * Math.sin((f + seed * 5) / 1.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-14} r={90 * fl} fill="url(#lampGlow)" />
      <path d={`M0 0 C-11 -8 -9 -26 0 -40 C9 -26 11 -8 0 0 Z`} fill={C.flame} transform={`scale(${1} ${fl})`} />
      <path d={`M0 -2 C-5 -8 -4 -18 0 -26 C4 -18 5 -8 0 -2 Z`} fill={C.flameCore} transform={`scale(${1} ${fl})`} />
    </g>
  );
};

// Hanging oil lamp on a chain from (x, top).
export const HangingLamp: React.FC<{x: number; top: number; drop: number; seed?: number}> = ({x, top, drop, seed = 0}) => {
  const f = useCurrentFrame();
  const sway = Math.sin((f + seed * 17) / 38) * 1.6;
  return (
    <g transform={`rotate(${sway} ${x} ${top})`}>
      <line x1={x} y1={top} x2={x} y2={top + drop} stroke={C.goldDeep} strokeWidth={3} />
      <path d={`M${x - 26} ${top + drop} Q${x} ${top + drop + 30} ${x + 26} ${top + drop} Z`} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} />
      <rect x={x - 6} y={top + drop - 10} width={12} height={10} fill={C.gold} stroke={C.ink} strokeWidth={2} />
      <Flame x={x} y={top + drop - 8} s={0.8} seed={seed} />
    </g>
  );
};

// Paper-cut cloud hanging on two strings (the shadow-theatre habit), bobs gently.
export const HangingCloud: React.FC<{x: number; y: number; s?: number; seed?: number}> = ({x, y, s = 1, seed = 0}) => {
  const f = useCurrentFrame();
  const bob = Math.sin((f + seed * 23) / 46) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <line x1={-50} y1={-400} x2={-40} y2={0} stroke={C.goldDeep} strokeWidth={2} opacity={0.7} />
      <line x1={50} y1={-400} x2={40} y2={0} stroke={C.goldDeep} strokeWidth={2} opacity={0.7} />
      <path d="M-110 40 C-150 40 -150 -20 -105 -20 C-100 -70 -30 -80 -10 -40 C20 -80 90 -60 90 -10 C140 -10 150 40 100 40 Z" fill={C.tealDeep} stroke={C.ink} strokeWidth={4} />
      <path d="M-110 40 C-150 40 -150 -20 -105 -20 C-100 -70 -30 -80 -10 -40 C20 -80 90 -60 90 -10 C140 -10 150 40 100 40 Z" fill="url(#weave)" />
      {[-70, -30, 10, 50].map((cx) => <circle key={cx} cx={cx} cy={22} r={3} fill={C.goldPale} opacity={0.8} />)}
    </g>
  );
};

// Floating gold dust in world coordinates.
export const Dust: React.FC<{n?: number}> = ({n = 60}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const sp = 0.25 + rand(i + 40) * 0.6;
        const x = ((rand(i + 2) * (W + 400) + f * sp * 0.9 + Math.sin((f + i * 13) / 50) * 20) % (W + 400)) - 200;
        const y = (H - ((rand(i + 9) * (H + 200) + f * sp) % (H + 200))) - 100;
        const o = 0.25 + 0.5 * Math.abs(Math.sin((f + i * 7) / 30));
        return <circle key={i} cx={x} cy={y} r={1.5 + rand(i + 5) * 2.5} fill={C.goldPale} opacity={o * 0.8} />;
      })}
    </g>
  );
};

// Screen-space overlay: vignette (always) and the theatre curtains + valance (film only). open: 0 closed .. 1 open.
// Closed = the two drapes meet in the middle and cover the whole picture (they widen as they close).
export const ScreenOverlay: React.FC<{width: number; height: number; curtains: boolean; open: number}> = ({width, height, curtains, open}) => {
  const f = useCurrentFrame();
  const e = open * open * (3 - 2 * open);                       // smooth open/close
  const cw = width * 0.1;
  const p = cw + (1 - e) * (width / 2 + 30 - cw);               // drape width: narrow when open, half the screen when closed
  const bend = e;                                               // inner edge is curved only when open
  const sway = (1 - e) * 0 + Math.sin(f / 40) * 3 * e;
  const h = height;
  const left = `M0 0 H${p} C${p - cw * 0.3 * bend} ${h * 0.35} ${p + cw * 0.1 * bend} ${h * 0.7} ${p - cw * 0.2 * bend + sway} ${h} H0 Z`;
  const right = `M${width} 0 H${width - p} C${width - p + cw * 0.3 * bend} ${h * 0.35} ${width - p - cw * 0.1 * bend} ${h * 0.7} ${width - p + cw * 0.2 * bend - sway} ${h} H${width} Z`;
  const folds = (x0: number, dir: 1 | -1) => Array.from({length: Math.max(3, Math.round(p / 60))}).map((_, i, a) => {
    const k = (i + 0.6) / (a.length + 0.2);
    const x = x0 + dir * p * k;
    return <path key={i} d={`M${x} 0 C${x - dir * 14} ${h * 0.4} ${x + dir * 22} ${h * 0.7} ${x - dir * 6} ${h}`} stroke={C.velvetDeep} strokeWidth={7} fill="none" opacity={0.55} />;
  });
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', left: 0, top: 0}}>
      <Defs />
      <rect width={width} height={height} fill="url(#vignette)" />
      {curtains && (
        <g>
          <path d={left} fill="url(#velvet)" stroke={C.ink} strokeWidth={4} />
          {folds(0, 1)}
          <path d={right} fill="url(#velvet)" stroke={C.ink} strokeWidth={4} />
          {folds(width, -1)}
          {e < 0.02 && <rect x={width / 2 - 3} y={0} width={6} height={height} fill={C.velvetDeep} />}
          {/* valance */}
          <path d={`M0 0 H${width} V${height * 0.07} ${Array.from({length: 14}).map((_, i) => `Q${width * (14 - i - 0.5) / 14} ${height * 0.13} ${width * (14 - i - 1) / 14} ${height * 0.07}`).join(' ')} Z`} fill="url(#velvet)" stroke={C.ink} strokeWidth={4} />
          <rect x={0} y={height * 0.075} width={width} height={6} fill={C.gold} opacity={0.9} />
        </g>
      )}
    </svg>
  );
};
