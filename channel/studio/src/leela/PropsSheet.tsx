import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Defs} from './Set';
import {PROP_VARIANTS, PROP_SHEET} from './Props';

const FPS = 30;

// One prop/insert picture, full frame. `name` is a key of PROP_VARIANTS; frame 0 = the variant's own time.
export const LeelaProp: React.FC<{name: string}> = ({name}) => {
  const f = useCurrentFrame();
  const v = PROP_VARIANTS[name] ?? PROP_VARIANTS.handsThread;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        {v.r(v.t + f / FPS, 'p')}
      </svg>
    </AbsoluteFill>
  );
};

// Contact sheet: 4 columns x 5 rows of 480 x 270 cells.
export const LeelaPropsSheet: React.FC = () => {
  const f = useCurrentFrame();
  const CW = 480, CH = 270;
  return (
    <AbsoluteFill style={{background: '#120a05'}}>
      <svg viewBox={`0 0 ${CW * 4} ${CH * 5}`} width={CW * 4} height={CH * 5}>
        <Defs />
        {PROP_SHEET.map((name, i) => {
          const v = PROP_VARIANTS[name];
          return (
            <svg key={name} x={(i % 4) * CW} y={Math.floor(i / 4) * CH} width={CW} height={CH} viewBox="0 0 1920 1080">
              {v.r(v.t + f / FPS, `c${i}`)}
              <rect x={0} y={0} width={1920} height={110} fill="#000" opacity={0.55} />
              <text x={40} y={80} fontFamily="Baskerville, Georgia, serif" fontSize={68} fill="#f6d68a">{name}</text>
              <rect x={3} y={3} width={1914} height={1074} fill="none" stroke="#120a05" strokeWidth={8} />
            </svg>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
