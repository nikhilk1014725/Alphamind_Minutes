// One outline weight everywhere = the hand-made look. Two ways to get it:
//  - <Ink>   wrap shapes you draw (new cards, new cast): children inherit the stroke.
//  - <InkAll> wrap a whole finished scene: every filled shape without its own stroke gets one.
import React from 'react';

export const INK = '#14182a';
export const INK_W = 8;

export const Ink: React.FC<{w?: number; color?: string; children: React.ReactNode}> = ({w = INK_W, color = INK, children}) => (
  <g stroke={color} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke">{children}</g>
);

// Retrofit for existing drawings (cards, scenes, cast). Shapes that already set
// their own stroke are left alone. Text is not outlined.
export const InkAll: React.FC<{w?: number; children: React.ReactNode}> = ({w = 5, children}) => (
  <>
    <style>{`.ink-all svg :is(rect,circle,ellipse,polygon,path):not([stroke]){stroke:${INK};stroke-width:${w}px;stroke-linejoin:round}`}</style>
    <div className="ink-all" style={{position: 'absolute', inset: 0}}>{children}</div>
  </>
);

// Soft contact shadow under a full-body character (feet at x, y).
export const Shadow: React.FC<{x: number; y: number; rx?: number; ry?: number; o?: number}> = ({x, y, rx = 90, ry = 16, o = 0.26}) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`rgba(72,54,42,${o})`} style={{filter: 'blur(3px)'}} />
);
