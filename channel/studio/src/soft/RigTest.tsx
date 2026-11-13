import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SoftPuppet, Kind, PoseName, Mood} from './SoftPuppet';

// Expression test sheet for the soft rig.
const A: [Kind, Mood][] = [['laks', 'calm'], ['laks', 'smile'], ['laks', 'joy'], ['laks', 'smirk'], ['laks', 'angry'], ['laks', 'shout'], ['laks', 'grit']];
const B: [Kind, Mood][] = [['sita', 'sad'], ['sita', 'fear'], ['ram', 'wonder'], ['indra', 'angry'], ['hanu', 'shout'], ['vib', 'worry'], ['ravan', 'sad']];
export const RigTest: React.FC = () => {
  const f = useCurrentFrame();
  const pose: PoseName[] = ['rest', 'plead', 'namaste', 'guard', 'fists', 'point', 'heart'];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#7aa6e8,#f6c9b8)'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {[A, B].map((row, r) => row.map(([k, m], i) => <SoftPuppet key={`${r}${i}`} kind={k} x={140 + i * 265} y={r ? 1050 : 520} s={0.34} pose={pose[i]} mood={m} talk={m === 'shout' ? 1 : 0} tear={m === 'sad'} sweat={m === 'fear'} f={f + 20} seed={i + 1} dir={i % 2 ? -1 : 1} />)) }
      </svg>
    </AbsoluteFill>
  );
};
