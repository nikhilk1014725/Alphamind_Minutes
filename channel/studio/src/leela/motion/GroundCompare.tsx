// Before / after for the owner (2026-11-21): a pose as the film draws it now (raw <Figure>) vs grounded by the motion tool.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, pose as rigPose, type PoseName} from '../Figure';
import {CAST} from '../Cast';
import {grounded} from './Actor';

const ROWS: {who: string; pose: PoseName; label: string}[] = [
  {who: 'ravana', pose: 'lie', label: 'Ravana — lie (shots 01.03, 01.05, 12.13, 13.05, 13.07, 15.02, 15.03)'},
  {who: 'lakshmana', pose: 'lie', label: 'Lakshmana — lie (shots 03.13, 04.04, 05.01, 05.02, 05.04)'},
  {who: 'vibhishana', pose: 'pranam', label: 'Vibhishana — pranam (shot 13.09)'},
];

export const GroundCompare: React.FC = () => {
  const rh = 1080 / ROWS.length, s = 1.05;
  return (
    <AbsoluteFill style={{background: '#2a1208'}}>
      <svg width={1920} height={1080}>
        {ROWS.map((r, i) => {
          const c = CAST[r.who].c;
          const y = i * rh + rh - 70;
          return (
            <g key={i}>
              <rect x={0} y={i * rh} width={1920} height={rh} fill={i % 2 ? '#3a1a0b' : '#33170a'} />
              {[0, 1].map((k) => {
                const x = k ? 1440 : 480;
                const p = k ? grounded(r.pose, c) : rigPose(r.pose);
                return (
                  <g key={k}>
                    <rect x={x - 470} y={y} width={940} height={70} fill="#000" opacity={0.25} />
                    <line x1={x - 470} x2={x + 470} y1={y} y2={y} stroke={k ? '#7fe08a' : '#ff7a6a'} strokeWidth={3} />
                    <g transform={`translate(${x} ${y}) scale(${s})`}><Figure c={c} p={p} t={0} rods={false} glow={false} /></g>
                    <text x={x} y={i * rh + 34} textAnchor="middle" fill={k ? '#bff5c4' : '#ffc2b8'} fontFamily="Georgia" fontSize={26}>{k ? 'BAAD: motion tool (zameen pe)' : 'ABHI: film mein jaisa hai'}</text>
                  </g>
                );
              })}
              <text x={960} y={i * rh + rh - 18} textAnchor="middle" fill="#fbe9c0" fontFamily="Georgia" fontSize={22}>{r.label}</text>
            </g>
          );
        })}
        <line x1={960} x2={960} y1={0} y2={1080} stroke="#f6e3b8" strokeOpacity={0.3} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
