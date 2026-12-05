// Contact sheet of every movement pose on the ORIGINAL rig, grounded by the motion engine (2026-11-21).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, type Char} from '../Figure';
import {CAST} from '../Cast';
import {MOVES} from './poses';
import {groundPose} from './engine';
import {OLD_MALE} from '../anatomy/common';

export const demoRama = (): Char => ({...CAST.rama.c, itemL: 'none', itemR: 'none'});

export const MotionSheet: React.FC<{names?: string[]; cols?: number}> = ({names, cols = 5}) => {
  const keys = names ?? Object.keys(MOVES);
  const c = demoRama();
  const rows = Math.ceil(keys.length / cols);
  const cw = 1920 / cols, rh = 1080 / rows;
  const s = Math.min(cw / 760, rh / 760);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #6b3315 0%, #2a1208 100%)'}}>
      <svg width={1920} height={1080}>
        {keys.map((k, i) => {
          const m = MOVES[k];
          const p = groundPose(m.p, OLD_MALE, m.ground);
          const x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * rh + rh - 46;
          return (
            <g key={k}>
              <line x1={x - cw / 2 + 20} x2={x + cw / 2 - 20} y1={y} y2={y} stroke="#f6e3b8" strokeOpacity={0.35} strokeWidth={2} />
              {m.ground?.seatY !== undefined && <rect x={x - 80 * s} y={y + m.ground.seatY * s} width={110 * s} height={-m.ground.seatY * s} fill="#7a4a1c" opacity={0.8} />}
              <g transform={`translate(${x} ${y}) scale(${s})`}><Figure c={c} p={p} t={0} rods={false} glow={false} /></g>
              <text x={x} y={y + 32} textAnchor="middle" fill="#f6e3b8" fontFamily="Georgia" fontSize={20}>{k}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
