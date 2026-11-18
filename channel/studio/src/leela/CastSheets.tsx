import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Figure} from './Figure';
import {CAST, SHEETS} from './Cast';
import {Defs} from './Set';

// One sheet of the Leela cast v2. sheet = 1..SHEETS.length; one = a single character id (big portrait).
const Throne: React.FC = () => (
  <g stroke="#3a1d0e" strokeWidth={4} strokeLinejoin="round">
    <path d="M -110 -150 L -110 -470 Q -110 -540 -40 -560 L 0 -600 L 40 -560 Q 110 -540 110 -470 L 110 -150 Z" fill="#8a1f2a" />
    <path d="M -84 -170 L -84 -460 Q -84 -510 -30 -526 L 0 -556 L 30 -526 Q 84 -510 84 -460 L 84 -170 Z" fill="none" stroke="#f2c14e" strokeWidth={5} />
    <rect x={-130} y={-170} width={300} height={40} rx={8} fill="#f2c14e" />
    <path d="M -120 -130 L -100 0 M 150 -130 L 130 0" stroke="#b9832a" strokeWidth={16} />
    <circle cx={0} cy={-560} r={14} fill="#2f8a5a" />
    {[-60, -20, 20, 60].map((x) => <circle key={x} cx={x + 20} cy={-150} r={5} fill="#c2372b" stroke="none" />)}
  </g>
);

export const LeelaCastSheets: React.FC<{sheet?: number; one?: string; sil?: boolean}> = ({sheet = 1, one, sil}) => {
  const f = useCurrentFrame();
  const ids = one ? [one] : SHEETS[sheet - 1] ?? [];
  const n = ids.length;
  const slot = 1920 / n;
  const sc = one ? 1.15 : Math.min(0.78, slot / 340);
  return (
    <AbsoluteFill style={{background: sil ? '#fff' : 'radial-gradient(ellipse at 50% 42%, #b07a44 0%, #6a4426 50%, #24140a 100%)'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        <filter id="lz-sil"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        {!sil && <rect x={0} y={960} width={1920} height={120} fill="#2a170b" />}
        {!sil && <line x1={0} x2={1920} y1={960} y2={960} stroke="#b88a4a" strokeWidth={3} />}
        {ids.map((id, i) => {
          const e = CAST[id];
          if (!e) return null;
          const x = slot * (i + 0.5);
          return (
            <g key={id}>
              {e.p === 'sit' && <g transform={`translate(${x} 960) scale(${sc})`}><Throne /></g>}
              <g filter={sil ? 'url(#lz-sil)' : 'url(#lz-back)'} transform={`translate(${x} 960) scale(${sc})`}>
                <Figure c={e.c} p={e.p} t={f} mood={e.mood} />
              </g>
              {!sil && <text x={x} y={1030} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={one ? 44 : 30} fill="#f6d68a">{e.c.name}</text>}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
