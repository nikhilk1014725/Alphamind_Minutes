// Studio-only preview of the Epic Miniature cast (character sheet). Not part of any video.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Person} from './Person';
import {SkyBg, W, H} from './sky';
import {Border} from './frame';
import {TimeCtx, usePal} from './theme';

const Inner: React.FC<{mode: number}> = ({mode}) => {
  const p = usePal();
  const row2 = mode === 1;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <SkyBg to={1100} />
      <rect y={1100} width={W} height={H - 1100} fill={p.groundTop} />
      {!row2 ? (
        <>
          <Person who="ram" x={190} y={900} h={760} tier="vana" bow quiver mood="smile" pose="stand" />
          <Person who="lakshman" x={540} y={900} h={760} tier="vana" bow quiver mood="stern" pose="namaste" />
          <Person who="sita" x={880} y={900} h={760} mood="calm" pose="namaste" />
          <Person who="surp" x={190} y={1790} h={800} mood="plead" pose="palm" />
          <Person who="ravan" x={540} y={1790} h={760} mood="angry" pose="stand" />
          <Person who="minister" x={880} y={1790} h={720} mood="calm" pose="fold" />
        </>
      ) : (
        <>
          <Person who="ram" x={260} y={1150} h={800} tier="raja" mood="calm" pose="sitchest" />
          <Person who="surp" x={820} y={1150} h={800} mood="sad" pose="face" gait="run" />
          <Person who="lakshman" x={260} y={1850} h={800} tier="raja" bow mood="calm" pose="stop" />
          <Person who="sita" x={820} y={1850} h={800} mood="alarm" pose="plead" />
        </>
      )}
      <Border />
    </svg>
  );
};

export const Lineup: React.FC<{mode?: number}> = ({mode = 0}) => (
  <AbsoluteFill style={{background: '#FCEBC6'}}>
    <TimeCtx.Provider value="day"><Inner mode={mode} /></TimeCtx.Provider>
  </AbsoluteFill>
);
