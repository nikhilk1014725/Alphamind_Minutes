// Test clip for <Actor> (2026-11-21): the API a film or Short uses. Not a channel video.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Figure} from '../Figure';
import {CAST} from '../Cast';
import {ThemeBackdrop} from '../Theme';
import {Actor, grounded, actorPoint, type Move} from './Actor';

const RAMA_MOVES: Move[] = [
  {at: 0, pose: 'stand'},
  {at: 10, walk: 260},
  {at: 90, pose: 'sitChair'},
  {at: 150, turn: true},
  {at: 190, turn: false},
  {at: 230, pose: 'stand'},
  {at: 280, pose: 'sitCross'},
  {at: 330, pose: 'lieBack'},
  {at: 400, pose: 'dandasana'},
  {at: 450, pose: 'kneelUp'},
  {at: 500, pose: 'stand'},
];
export const ACTOR_TEST_FRAMES = 560;

export const ActorTest: React.FC = () => {
  const f = useCurrentFrame();
  const rama = {...CAST.rama.c, itemL: 'none' as const};
  return (
    <AbsoluteFill style={{background: '#2a1208'}}>
      <svg width={1920} height={1080}>
        <ThemeBackdrop theme="talk" t={f} groundY={900} />
        {/* stool under the chair moves (drawn by the shot, like any prop) */}
        {f >= 70 && f < 250 && <rect x={560 + actorPoint(rama, RAMA_MOVES, ACTOR_TEST_FRAMES, 140, 'seat')[0] * 0.8 - 60} y={900 - 123 * 0.8} width={120} height={123 * 0.8} fill="#7a4a1c" stroke="#3a1d0e" strokeWidth={4} />}
        <g transform="translate(560 900) scale(0.8)">
          <Actor c={rama} f={f} moves={RAMA_MOVES} total={ACTOR_TEST_FRAMES} />
        </g>
        {/* static shot: an old pose drawn with a raw Figure, made safe with grounded() */}
        <g transform="translate(1600 900) scale(0.8)">
          <Figure c={CAST.vibhishana?.c ?? CAST.lakshmana.c} p={grounded('sitFloor')} t={f} />
        </g>
        <line x1={0} x2={1920} y1={900} y2={900} stroke="#f6e3b8" strokeOpacity={0.5} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
