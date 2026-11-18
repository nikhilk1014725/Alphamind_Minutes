// Regression sheet: draws the cast presets that existed BEFORE the Vibhishana additions (2026-11-18).
// The id list is fixed on purpose (not Object.keys), so before/after renders can be compared byte for byte.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Figure} from './Figure';
import {CAST} from './Cast';
import {Defs} from './Set';

const OLD_IDS = ['rama', 'lakshmana', 'sita', 'bharata', 'shatrughna', 'ramaKing', 'dasharatha', 'kausalya', 'kaikeyi', 'babyRama', 'babyLakshmana', 'babyBharata', 'babyShatrughna', 'ravana', 'mandodari', 'vibhishana', 'indrajit', 'kumbhakarna', 'surpanakha', 'hanuman', 'sugriva', 'angada', 'nala', 'nila', 'vanara', 'jambavan', 'brahma', 'vishnu', 'lakshmi', 'shiva', 'indra', 'narasimha', 'durga', 'vasishtha', 'vishvamitra', 'narada', 'lomasha', 'drona', 'hiranyakashipu', 'krishna', 'arjuna', 'karna', 'bhishma', 'draupadi', 'duryodhana', 'yudhishthira', 'prahasta', 'mainda', 'anala', 'sharabha', 'panasa', 'sampati', 'pramati'];

export const LeelaCastRegress: React.FC = () => {
  const f = useCurrentFrame();
  const cols = 9, cw = 1920 / cols, ch = 1080 / 6;
  return (
    <AbsoluteFill style={{background: '#6a4426'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        {OLD_IDS.map((id, i) => {
          const e = CAST[id];
          const x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * ch + ch - 14;
          return <g key={id} filter="url(#lz-back)" transform={`translate(${x} ${y}) scale(0.26)`}><Figure c={e.c} p={e.p} t={f} mood={e.mood} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
