// Small drawing kit shared by the topic-specific example cards (visuals_*.tsx).
import React from 'react';
import {interpolate, spring, useCurrentFrame} from 'remotion';

export const FONT = 'Avenir Next, Helvetica Neue, Arial, sans-serif';
// frame0 flag: true inside line 0 so cast and cards are fully drawn at frame 0 (no spring from scale 0).
export const InstantCtx = React.createContext(false);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const pop = (f: number, at: number) => spring({frame: f - at, fps: 30, config: {damping: 11, stiffness: 150}});
export const INK2 = '#14182a';

export const Txt: React.FC<{x: number; y: number; size?: number; fill?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({
  x, y, size = 46, fill = INK2, w = 800, anchor = 'middle', o = 1, children,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={w} fill={fill} opacity={o} fontFamily={FONT}>{children}</text>
);

// Speech bubble with the tail at the bottom left (or right when `right`).
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; fill?: string; stroke?: string; right?: boolean; s?: number; children?: React.ReactNode}> = ({
  x, y, w, h, fill = '#fff', stroke = '#d5dbe8', right = false, s = 1, children,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={{transformOrigin: `${x}px ${y}px`}}>
    <rect x={0} y={0} width={w} height={h} rx={26} fill={fill} stroke={stroke} strokeWidth={4} />
    <path d={right ? `M${w - 50} ${h - 2} l 18 34 l -48 -34 z` : `M30 ${h - 2} l -10 34 l 44 -34 z`} fill={fill} stroke={stroke} strokeWidth={4} />
    <rect x={right ? w - 52 : 22} y={h - 6} width={30} height={10} fill={fill} />
    {children}
  </g>
);

export const Tick: React.FC<{x: number; y: number; r?: number; on: number; color?: string}> = ({x, y, r = 30, on, color = '#2a9d8f'}) => (
  <g transform={`translate(${x} ${y}) scale(${on})`}>
    <circle r={r} fill={color} />
    <path d={`M${-r * 0.45} ${r * 0.02} l ${r * 0.28} ${r * 0.32} l ${r * 0.62} ${-r * 0.7}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Cross: React.FC<{x: number; y: number; r?: number; on: number}> = ({x, y, r = 30, on}) => (
  <g transform={`translate(${x} ${y}) scale(${on})`}>
    <circle r={r} fill="#e5484d" />
    <path d={`M${-r * 0.4} ${-r * 0.4} L ${r * 0.4} ${r * 0.4} M ${r * 0.4} ${-r * 0.4} L ${-r * 0.4} ${r * 0.4}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />
  </g>
);

export const Waveform: React.FC<{x: number; y: number; w: number; h: number; color?: string; bars?: number; live?: number}> = ({
  x, y, w, h, color = '#2a9d8f', bars = 21, live = 1,
}) => {
  const f = useCurrentFrame();
  const bw = w / bars;
  return (
    <g>
      {Array.from({length: bars}).map((_, i) => {
        const a = (0.25 + 0.75 * Math.abs(Math.sin(f / 5 + i * 0.7) * Math.cos(f / 9 + i))) * live;
        return <rect key={i} x={x + i * bw + 3} y={y - (h * a) / 2} width={bw - 6} height={Math.max(6, h * a)} rx={5} fill={color} />;
      })}
    </g>
  );
};

// A phone frame; children are drawn inside a 300x560 screen (origin top-left of the screen).
export const Phone: React.FC<{x: number; y: number; s?: number; tint?: string; children?: React.ReactNode}> = ({x, y, s = 1, tint = '#fff', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-16} width={332} height={592} rx={46} fill="#1b2336" />
    <rect x={0} y={0} width={300} height={560} rx={32} fill={tint} />
    <rect x={110} y={8} width={80} height={12} rx={6} fill="#1b2336" />
    {children}
  </g>
);

// Lines of a document; `n` lines, the first `lit` highlighted.
export const DocLines: React.FC<{x: number; y: number; w: number; n: number; gap?: number; lit?: number; litColor?: string; dim?: number}> = ({
  x, y, w, n, gap = 26, lit = 0, litColor = '#2a9d8f', dim = 1,
}) => (
  <g>
    {Array.from({length: n}).map((_, i) => (
      <rect key={i} x={x} y={y + i * gap} width={w * (i % 3 === 2 ? 0.7 : 1)} height={11} rx={5} fill={i < lit ? litColor : '#c9d1e0'} opacity={dim} />
    ))}
  </g>
);

export const typed = (text: string, f: number, dur: number, start = 6) =>
  text.slice(0, Math.round(interpolate(f, [start, Math.max(start + 2, dur * 0.7)], [0, text.length], clamp)));
