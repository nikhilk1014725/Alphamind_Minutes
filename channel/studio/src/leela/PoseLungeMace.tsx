import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Defs} from './Set';
import {Figure} from './Figure';
import {CAST} from './Cast';

// Still-only check of pose 'lungeMace' (body-physics sample). Vibhishana preset + gada passed as an override; Cast.tsx untouched.
const GROUND = 900; // svg y of the ground line; rig sole sits at +3 below the figure origin
const OX = 14;      // pose ox
const COM_X = 21.1; // audited CoM x (hip frame)
const BOS = [-162.1, 134.5];

export const PoseLungeMace: React.FC<{debug?: boolean}> = ({debug = false}) => {
  const e = CAST.vibhishana;
  const c = {...e.c, itemR: 'gada' as const};
  const X0 = 900; // hip origin x on screen
  return (
    <AbsoluteFill style={{background: '#2a160a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        <defs>
          <radialGradient id="plmBg" cx="50%" cy="45%" r="75%">
            <stop offset="0" stopColor="#e9b872" /><stop offset="0.6" stopColor="#a8622e" /><stop offset="1" stopColor="#3a1c0c" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#plmBg)" />
        <rect x={0} y={GROUND + 3} width={1920} height={1080 - GROUND - 3} fill="#3a1c0c" opacity={0.55} />
        <line x1={200} y1={GROUND + 3} x2={1720} y2={GROUND + 3} stroke="#1b0d05" strokeWidth={4} />
        <g transform={`translate(${X0} ${GROUND})`}>
          <Figure c={c} p="lungeMace" mood={e.mood ?? 'calm'} strings={false} />
          {debug && (
            <g fontFamily="Helvetica, Arial, sans-serif" fontSize={26} fill="#fff" opacity={0.85}>
              <line x1={COM_X + OX} y1={-700} x2={COM_X + OX} y2={3} stroke="#fff" strokeWidth={2} strokeDasharray="8 8" opacity={0.5} />
              <circle cx={COM_X + OX} cy={3} r={11} fill="#ff3b30" stroke="#fff" strokeWidth={3} />
              <text x={COM_X + OX} y={-14} textAnchor="middle" fill="#fff" stroke="#000" strokeWidth={4} paintOrder="stroke">CoM</text>
              <path d={`M ${BOS[0] + OX} 28 L ${BOS[0] + OX} 46 L ${BOS[1] + OX} 46 L ${BOS[1] + OX} 28`} fill="none" stroke="#35d07f" strokeWidth={5} />
              <text x={(BOS[0] + BOS[1]) / 2 + OX} y={82} textAnchor="middle" fill="#35d07f" stroke="#000" strokeWidth={4} paintOrder="stroke">BoS</text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
