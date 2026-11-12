// "Bolt", the channel's miniature robot: the picture for AI, bots and thinking machines.
// One flat-vector robot with moods; used inside example cards and as a cast member.
import React from 'react';
import {useCurrentFrame} from 'remotion';

export type RobotMood = 'calm' | 'think' | 'stern' | 'happy' | 'confused';

// Drawn around (0,0) = centre of the body bottom; height about 330 units.
export const Robot: React.FC<{mood?: RobotMood; x?: number; y?: number; s?: number; talk?: boolean; flip?: boolean}> = ({
  mood = 'calm', x = 0, y = 0, s = 1, talk = false, flip = false,
}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 12) * 4;
  const blink = f % 90 < 4 ? 0.1 : 1;
  const ant = 0.5 + 0.5 * Math.sin(f / 6);
  const eye = mood === 'think' ? 0.55 : mood === 'stern' ? 0.7 : 1;
  const mouth = talk ? 4 + Math.abs(Math.sin(f / 3)) * 9 : 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      {/* wheels + body */}
      <ellipse cx={0} cy={6} rx={78} ry={12} fill="#00000022" />
      <rect x={-52} y={-52} width={104} height={44} rx={18} fill="#4b5873" />
      <circle cx={-34} cy={-8} r={16} fill="#2b3348" /><circle cx={34} cy={-8} r={16} fill="#2b3348" />
      <rect x={-62} y={-190} width={124} height={140} rx={26} fill="#cfd8e6" stroke="#9fb0c8" strokeWidth={5} />
      <rect x={-34} y={-150} width={68} height={46} rx={10} fill="#27324a" />
      <circle cx={-14} cy={-127} r={7} fill="#4de1ff" opacity={0.5 + ant * 0.5} />
      <circle cx={10} cy={-127} r={7} fill="#ffd400" opacity={0.9 - ant * 0.4} />
      <rect x={-22} y={-92} width={44} height={10} rx={5} fill="#9fb0c8" />
      {/* arms */}
      <rect x={-92} y={-170} width={30} height={92} rx={15} fill="#b9c6da" transform={`rotate(${mood === 'happy' ? -35 : 8} -77 -170)`} />
      <rect x={62} y={-170} width={30} height={92} rx={15} fill="#b9c6da" transform={`rotate(${mood === 'stern' ? 55 : -8} 77 -170)`} />
      {/* head */}
      <line x1={0} y1={-300} x2={0} y2={-262} stroke="#7d8da8" strokeWidth={8} />
      <circle cx={0} cy={-306} r={12} fill="#ff5d73" opacity={0.55 + ant * 0.45} />
      <rect x={-78} y={-268} width={156} height={102} rx={34} fill="#e8eef7" stroke="#9fb0c8" strokeWidth={5} />
      <rect x={-58} y={-246} width={116} height={58} rx={22} fill="#1b2336" />
      <ellipse cx={-26} cy={-217} rx={13} ry={15 * eye * blink} fill="#4de1ff" />
      <ellipse cx={26} cy={-217} rx={13} ry={15 * eye * blink} fill="#4de1ff" />
      {mood === 'stern' && (<><line x1={-42} y1={-244} x2={-12} y2={-232} stroke="#4de1ff" strokeWidth={6} strokeLinecap="round" /><line x1={42} y1={-244} x2={12} y2={-232} stroke="#4de1ff" strokeWidth={6} strokeLinecap="round" /></>)}
      {mood === 'happy' && <path d="M-22 -196 Q 0 -178 22 -196" fill="none" stroke="#4de1ff" strokeWidth={6} strokeLinecap="round" />}
      {(mood === 'calm' || mood === 'think') && <rect x={-14} y={-196} width={28} height={mouth} rx={3} fill="#4de1ff" opacity={0.85} />}
      {mood === 'think' && [0, 1, 2].map((i) => <circle key={i} cx={96 + i * 26} cy={-300 - i * 22} r={6 + i * 4} fill="#fff" stroke="#9fb0c8" strokeWidth={3} opacity={0.4 + 0.6 * Math.max(0, Math.sin(f / 8 - i))} />)}
      {mood === 'confused' && <text x={92} y={-286} fontSize={72} fontWeight={900} fill="#ff5d73" fontFamily="Avenir Next, Helvetica Neue, Arial">?</text>}
    </g>
  );
};

// The robot as a standing cast member (same ground-line frame as Person).
export const RobotActor: React.FC<{mood?: RobotMood; talk?: boolean}> = ({mood = 'calm', talk}) => (
  <g transform="translate(0 0) scale(1.9)"><Robot mood={mood} talk={talk} /></g>
);
