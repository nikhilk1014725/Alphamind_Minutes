import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Defs} from './Set';
import {THEMES, ThemeId} from './Theme';
import {PLACES, PlaceId, PLACE_THEMES} from './Places';

// One place in one theme, full frame. Still frame 120 = middle of the 8 s hold (parallax centred).
export const LeelaPlace: React.FC<{place: PlaceId; theme: ThemeId}> = ({place, theme}) => {
  const f = useCurrentFrame();
  const Comp = PLACES[place];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        <Comp theme={theme} t={f} id="s" />
      </svg>
    </AbsoluteFill>
  );
};

// Contact sheet: places (rows) x 2 themes (columns). Sheet 1 = the first four places, sheet 2 = the five Vibhishana-film places.
const SHEET1: PlaceId[] = ['sabha', 'camp', 'dusk', 'council'];
const SHEET2: PlaceId[] = ['yajna', 'dovetree', 'nikumbhila', 'ranbhoomi', 'chita'];
export const LeelaPlacesSheet: React.FC<{second?: boolean}> = ({second = false}) => {
  const f = useCurrentFrame();
  const ids = second ? SHEET2 : SHEET1;
  const CW = 640, CH = 360;
  return (
    <AbsoluteFill style={{background: '#120a05'}}>
      <svg viewBox={`0 0 ${CW * 2} ${CH * ids.length}`} width={CW * 2} height={CH * ids.length}>
        <Defs />
        {ids.map((pid, r) => PLACE_THEMES[pid].map((th, k) => {
          const Comp = PLACES[pid];
          return (
            <svg key={`${pid}${k}`} x={k * CW} y={r * CH} width={CW} height={CH} viewBox="0 0 1920 1080">
              <Comp theme={th} t={f} id={`c${r}${k}`} />
              <rect x={0} y={0} width={1920} height={110} fill="#000" opacity={0.5} />
              <text x={40} y={78} fontFamily="Baskerville, Georgia, serif" fontSize={64} fill="#f6d68a">{pid} · {THEMES[th].label.split(' ')[0]} ({th})</text>
              <rect x={3} y={3} width={1914} height={1074} fill="none" stroke="#120a05" strokeWidth={8} />
            </svg>
          );
        }))}
      </svg>
    </AbsoluteFill>
  );
};
