// Small flat effects drawn in code, in the same ink style: puffs, sparkles,
// speed lines, impact rings. Each one starts at frame `at` and ends by itself.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK} from './ink';
import {clamp01} from './motion';

// Smoke / steam puff cluster with ONE merged outline (all ink circles first, then all fills).
// Grows, drifts up, then SHRINKS away (outlined puffs never fade).
export const Poof: React.FC<{x: number; y: number; at: number; dur?: number; r?: number; n?: number; fill?: string}> = ({x, y, at, dur = 28, r = 46, n = 5, fill = '#e9edf5'}) => {
  const f = useCurrentFrame();
  const p = (f - at) / dur;
  if (p < 0 || p > 1) return null;
  const grow = clamp01(p / 0.3);
  const shrink = p < 0.55 ? 1 : 1 - (p - 0.55) / 0.45;
  const puffs = Array.from({length: n}).map((_, i) => {
    const a = (i / n) * Math.PI * 2 + 0.6;
    const d = r * 0.9 * grow;
    return {cx: x + Math.cos(a) * d, cy: y + Math.sin(a) * d * 0.7 - p * r * 1.2, rr: r * (0.55 + 0.25 * ((i * 37) % 3) / 2) * grow * shrink};
  });
  return (
    <g>
      {puffs.map((q, i) => <circle key={`i${i}`} cx={q.cx} cy={q.cy} r={q.rr + 5} fill={INK} />)}
      {puffs.map((q, i) => <circle key={`f${i}`} cx={q.cx} cy={q.cy} r={q.rr} fill={fill} />)}
    </g>
  );
};

// Four-point twinkle. Pops big, shrinks away.
export const Sparkle: React.FC<{x: number; y: number; at: number; dur?: number; s?: number; fill?: string}> = ({x, y, at, dur = 18, s = 40, fill = '#FFD400'}) => {
  const f = useCurrentFrame();
  const p = (f - at) / dur;
  if (p < 0 || p > 1) return null;
  const k = s * Math.sin(Math.PI * p);
  return (
    <path d={`M${x} ${y - k} Q ${x + k * 0.15} ${y - k * 0.15} ${x + k} ${y} Q ${x + k * 0.15} ${y + k * 0.15} ${x} ${y + k} Q ${x - k * 0.15} ${y + k * 0.15} ${x - k} ${y} Q ${x - k * 0.15} ${y - k * 0.15} ${x} ${y - k} Z`}
      fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  );
};

// Radial speed lines around a point (a burst of effort / a hit). Lines stretch out then vanish.
export const SpeedLines: React.FC<{x: number; y: number; at: number; dur?: number; n?: number; r0?: number; r1?: number; color?: string}> = ({x, y, at, dur = 12, n = 14, r0 = 120, r1 = 380, color = INK}) => {
  const f = useCurrentFrame();
  const p = (f - at) / dur;
  if (p < 0 || p > 1) return null;
  return (
    <g stroke={color} strokeWidth={8} strokeLinecap="round">
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + ((i * 53) % 7) * 0.05;
        const a0 = r0 + (r1 - r0) * clamp01(p * 1.3) * 0.5, a1 = r0 + (r1 - r0) * clamp01(p * 1.3 + 0.35 - p * 0.2);
        return <line key={i} x1={x + Math.cos(a) * a0} y1={y + Math.sin(a) * a0} x2={x + Math.cos(a) * a1} y2={y + Math.sin(a) * a1} opacity={1 - p * p} />;
      })}
    </g>
  );
};

// An expanding ring (landing, ding, "something just happened").
export const ImpactRing: React.FC<{x: number; y: number; at: number; dur?: number; r?: number; color?: string}> = ({x, y, at, dur = 14, r = 160, color = INK}) => {
  const f = useCurrentFrame();
  const p = (f - at) / dur;
  if (p < 0 || p > 1) return null;
  return <ellipse cx={x} cy={y} rx={r * p} ry={r * p * 0.35} fill="none" stroke={color} strokeWidth={10 * (1 - p) + 2} opacity={1 - p} />;
};
