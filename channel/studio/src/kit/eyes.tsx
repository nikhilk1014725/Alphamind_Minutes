// Faces for objects (the fun part): eyes that pop open, blink, look at the action,
// squeeze shut as "> <", go smug with half lids. Plus the sweat drop.
// Draw around (0,0); position with x / y. Same ink weight as the rest of the kit.
import React, {useId} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {INK} from './ink';

export type EyeMood = 'open' | 'happy' | 'scared' | 'squint' | 'smug' | 'angry' | 'sleepy' | 'shut';

// lid = fraction of the eye covered from the top; tilt = lid angle (angry); brow = brow angle
// (+ = inner end lower = angry, - = inner end higher = scared/sad); lift = brow height; size = eye scale.
const MOOD: Record<EyeMood, {lid: number; tilt: number; brow: number; lift: number; size: number; pupil: number}> = {
  open: {lid: 0, tilt: 0, brow: -4, lift: 0, size: 1, pupil: 0.46},
  happy: {lid: 0, tilt: 0, brow: -8, lift: 6, size: 1, pupil: 0.46},
  scared: {lid: 0, tilt: 0, brow: -22, lift: 12, size: 1.2, pupil: 0.3},
  squint: {lid: 0, tilt: 0, brow: 12, lift: -4, size: 1, pupil: 0.46},
  smug: {lid: 0.45, tilt: 0, brow: -6, lift: 0, size: 1, pupil: 0.5},
  angry: {lid: 0.38, tilt: 16, brow: 24, lift: -6, size: 1, pupil: 0.5},
  sleepy: {lid: 0.6, tilt: 0, brow: -6, lift: 0, size: 1, pupil: 0.5},
  shut: {lid: 0, tilt: 0, brow: 0, lift: 0, size: 1, pupil: 0.46},
};

export const Eyes: React.FC<{
  x?: number; y?: number;
  gap?: number;               // distance between eye centres
  r?: number;                 // eye radius
  mood?: EyeMood;
  look?: [number, number];    // -1..1 each, where the pupils point
  at?: number;                // frame the eyes pop open (before that: nothing drawn)
  seed?: number;              // different blink timing per face
  brows?: boolean;
}> = ({x = 0, y = 0, gap = 70, r = 26, mood = 'open', look = [0, 0], at, seed = 0, brows = true}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const id = useId().replace(/:/g, '');
  if (at !== undefined && f < at) return null;
  const m = MOOD[mood];
  const open = at === undefined ? 1 : spring({frame: f - at, fps, config: {damping: 8, stiffness: 200}});
  const period = 84 + ((seed * 17) % 40);
  const blink = (f + seed * 13) % period < 4 ? 0.1 : 1;
  const trem = mood === 'scared' ? Math.sin(f * 1.9) * 1.5 : 0;
  const R = r * m.size * Math.max(0.01, open);
  const px = look[0] * R * 0.38, py = look[1] * R * 0.38 + (mood === 'sleepy' ? R * 0.2 : 0);
  const sw = Math.max(4, r * 0.24);

  const eye = (side: -1 | 1) => {
    const cx = side * (gap / 2);
    const clip = `${id}${side > 0 ? 'r' : 'l'}`;
    if (mood === 'happy') {
      return <path key={side} d={`M ${cx - R * 0.9} ${R * 0.15} Q ${cx} ${-R * 1.1} ${cx + R * 0.9} ${R * 0.15}`} fill="none" stroke={INK} strokeWidth={sw * 1.2} strokeLinecap="round" />;
    }
    if (mood === 'shut') {
      return <path key={side} d={`M ${cx - R * 0.9} ${-R * 0.1} Q ${cx} ${R * 0.55} ${cx + R * 0.9} ${-R * 0.1}`} fill="none" stroke={INK} strokeWidth={sw * 1.2} strokeLinecap="round" />;
    }
    if (mood === 'squint') {
      const s = side; // left eye ">", right eye "<" (tips point inward)
      return <path key={side} d={`M ${cx + s * R * 0.8} ${-R * 0.75} L ${cx - s * R * 0.7} 0 L ${cx + s * R * 0.8} ${R * 0.75}`} fill="none" stroke={INK} strokeWidth={sw * 1.2} strokeLinecap="round" strokeLinejoin="round" />;
    }
    const ry = R * 1.15 * blink;
    return (
      <g key={side} transform={`translate(${trem} 0)`}>
        <clipPath id={clip}><ellipse cx={cx} cy={0} rx={R} ry={ry} /></clipPath>
        <ellipse cx={cx} cy={0} rx={R} ry={ry} fill="#fff" stroke={INK} strokeWidth={sw} />
        <g clipPath={`url(#${clip})`}>
          <circle cx={cx + px} cy={py} r={R * m.pupil} fill={INK} />
          <circle cx={cx + px + R * 0.14} cy={py - R * 0.16} r={R * 0.14} fill="#fff" />
          {m.lid > 0 && (
            <g transform={`rotate(${side * m.tilt} ${cx} 0)`}>
              <rect x={cx - R * 1.4} y={-ry * 1.6} width={R * 2.8} height={ry * 1.6 + ry * 2 * m.lid - ry} fill="#d9dde8" />
              <line x1={cx - R * 1.4} x2={cx + R * 1.4} y1={-ry + ry * 2 * m.lid} y2={-ry + ry * 2 * m.lid} stroke={INK} strokeWidth={sw} />
            </g>
          )}
        </g>
      </g>
    );
  };

  const brow = (side: -1 | 1) => {
    const cx = side * (gap / 2);
    const by = -R * 1.75 - m.lift;
    return <line key={`b${side}`} x1={cx - R * 0.95} x2={cx + R * 0.95} y1={by} y2={by} stroke={INK} strokeWidth={sw * 1.15} strokeLinecap="round"
      transform={`rotate(${-side * m.brow} ${cx} ${by})`} />;
  };

  return (
    <g transform={`translate(${x} ${y})`}>
      {eye(-1)}{eye(1)}
      {brows && mood !== 'squint' && mood !== 'happy' && mood !== 'shut' && <>{brow(-1)}{brow(1)}</>}
    </g>
  );
};

// A light-blue teardrop: pops on, slides down, pops off. (x, y) = where it starts (e.g. the temple).
export const SweatDrop: React.FC<{x: number; y: number; at: number; dur?: number; size?: number}> = ({x, y, at, dur = 36, size = 26}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = (f - at) / dur;
  if (p < 0 || p > 1) return null;
  const on = spring({frame: f - at, fps, config: {damping: 10, stiffness: 220}});
  const off = p > 0.8 ? 1 - (p - 0.8) / 0.2 : 1;
  const s = size * on * off;
  return (
    <g transform={`translate(${x} ${y + p * size * 2.4})`}>
      <path d={`M0 ${-s} C ${s * 0.9} ${s * 0.2} ${s * 0.9} ${s * 1.1} 0 ${s * 1.1} C ${-s * 0.9} ${s * 1.1} ${-s * 0.9} ${s * 0.2} 0 ${-s} Z`} fill="#7cc6f0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={-s * 0.28} cy={s * 0.45} rx={s * 0.12} ry={s * 0.22} fill="#fff" />
    </g>
  );
};
