// Our own recurring cast, drawn as flat-vector "cut-out" puppets.
// Every character is one <Person> with different clothes and props, so new
// characters are a few lines in CAST, and they all share the same motion:
// breathing, blinking, a talking mouth and a waving arm.
import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {InstantCtx} from './vkit';

export type Look = {
  skin: string;
  top: string;      // shirt / kurta / saree colour
  bottom: string;
  hair: string;
  style: 'short' | 'bun' | 'cap' | 'curly' | 'swept' | 'crown' | 'helmet';
  long?: boolean;   // kurta / saree length
  extra?: 'glasses' | 'moustache' | 'book' | 'dumbbell' | 'apron' | 'newspapers' | 'flute' | 'bow';
  height?: number;  // on-screen height in px (default 480)
  sash?: string;    // dupatta / angavastram across the chest
};

export const CAST: Record<string, Look> = {
  // Mitra - the channel's narrator and guide.
  narrator: {skin: '#c68863', top: '#1f8a8a', bottom: '#2f3e5c', hair: '#1d1a1a', style: 'short', long: true, extra: 'glasses'},
  shopkeeper: {skin: '#a86f4c', top: '#f4f1e6', bottom: '#7a5c3e', hair: '#3b3b3b', style: 'cap', long: true, extra: 'moustache'},
  teacher: {skin: '#d19a73', top: '#c2185b', bottom: '#c2185b', hair: '#231816', style: 'bun', long: true, extra: 'book'},
  trainer: {skin: '#9a603e', top: '#f77f00', bottom: '#1d3557', hair: '#141414', style: 'curly', extra: 'dumbbell'},
  // Heroes and epics: our own drawings, in the channel style.
  kalam_young: {skin: '#8a5a3c', top: '#f7f7f2', bottom: '#5b6b8c', hair: '#1a1a1a', style: 'short', extra: 'newspapers', height: 380},
  kalam: {skin: '#8a5a3c', top: '#1f2a44', bottom: '#1f2a44', hair: '#eeeeee', style: 'swept', long: true},
  krishna: {skin: '#3f6fd1', top: '#f2c14e', bottom: '#f2c14e', hair: '#141414', style: 'crown', long: true, extra: 'flute', sash: '#e85d75'},
  // Child (video 23): short hair, school-style kurta. Used in cards at a chosen scale.
  bachcha: {skin: '#d19a73', top: '#e76f51', bottom: '#2f3e5c', hair: '#1d1a1a', style: 'short', height: 330},
  arjuna: {skin: '#b07850', top: '#a4243b', bottom: '#f4e3b2', hair: '#141414', style: 'helmet', long: true, extra: 'bow', sash: '#d4a017'},
};

export const Person: React.FC<{
  look: Look;
  talk?: number;      // 0..1 mouth opening
  wave?: boolean;     // raise the right arm
  enterDelay?: number;
  flip?: boolean;
}> = ({look, talk = 0, wave = false, enterDelay = 0, flip = false}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const pop = instant ? 1 : spring({frame: f - enterDelay, fps, config: {damping: 12, stiffness: 140}});
  const breathe = Math.sin(f / 14) * 4;
  const blink = f % 97 < 4 ? 0.12 : 1;
  const armR = wave ? -120 + Math.sin(f / 5) * 18 : -12 + Math.sin(f / 20) * 4;
  const armL = 10 + Math.sin(f / 22) * 3;
  const headTilt = Math.sin(f / 30) * 3 + talk * 2;
  const mouth = 3 + talk * 17;
  const kurtaY = look.long ? -150 : -230;

  return (
    <g transform={`scale(${(flip ? -1 : 1) * pop} ${pop})`}>
      {/* legs */}
      <rect x={-48} y={-235} width={40} height={235} rx={14} fill={look.bottom} />
      <rect x={8} y={-235} width={40} height={235} rx={14} fill={look.bottom} />
      <ellipse cx={-30} cy={-6} rx={36} ry={14} fill="#2b2b2b" />
      <ellipse cx={30} cy={-6} rx={36} ry={14} fill="#2b2b2b" />
      <g transform={`translate(0 ${breathe})`}>
        {/* left arm */}
        <g transform={`rotate(${armL} -82 -395)`}>
          <rect x={-104} y={-405} width={40} height={200} rx={20} fill={look.top} />
          <circle cx={-84} cy={-200} r={22} fill={look.skin} />
          {look.extra === 'book' && <rect x={-130} y={-250} width={90} height={110} rx={6} fill="#264653" />}
          {look.extra === 'newspapers' && (
            <g>
              <rect x={-140} y={-270} width={110} height={80} rx={4} fill="#f1efe6" stroke="#b8b4a4" strokeWidth={4} />
              <line x1={-128} y1={-250} x2={-44} y2={-250} stroke="#888" strokeWidth={5} />
              <line x1={-128} y1={-232} x2={-60} y2={-232} stroke="#aaa" strokeWidth={4} />
            </g>
          )}
          {look.extra === 'bow' && <path d="M-84 -420 Q -170 -230 -84 -40" fill="none" stroke="#6d4c1d" strokeWidth={12} />}
        </g>
        {/* torso */}
        <path d={`M-90 -410 Q 0 -440 90 -410 L 100 ${kurtaY} Q 0 ${kurtaY + 20} -100 ${kurtaY} Z`} fill={look.top} />
        {look.extra === 'apron' && <rect x={-60} y={-360} width={120} height={180} rx={12} fill="#fefae0" />}
        {look.sash && <path d="M-80 -405 L 95 -250 L 95 -215 L -80 -370 Z" fill={look.sash} />}
        {(look.style === 'crown' || look.style === 'helmet') && (
          <g fill="#d4a017">
            <rect x={-60} y={-418} width={120} height={14} rx={7} />
            <circle cx={0} cy={-404} r={10} fill="#e63946" />
          </g>
        )}
        <path d="M-22 -415 L 0 -380 L 22 -415" fill="none" stroke="#00000033" strokeWidth={5} />
        {/* right arm */}
        <g transform={`rotate(${armR} 82 -395)`}>
          <rect x={64} y={-405} width={40} height={200} rx={20} fill={look.top} />
          <circle cx={84} cy={-200} r={22} fill={look.skin} />
          {look.extra === 'flute' && <rect x={60} y={-232} width={150} height={12} rx={6} fill="#8b5a2b" transform="rotate(-25 84 -226)" />}
          {look.extra === 'dumbbell' && (
            <g>
              <rect x={54} y={-206} width={60} height={12} fill="#555" />
              <rect x={44} y={-220} width={14} height={40} rx={4} fill="#222" />
              <rect x={110} y={-220} width={14} height={40} rx={4} fill="#222" />
            </g>
          )}
        </g>
        {/* neck + head */}
        <rect x={-18} y={-450} width={36} height={50} fill={look.skin} />
        <g transform={`rotate(${headTilt} 0 -500)`}>
          {look.style === 'bun' && <circle cx={0} cy={-596} r={36} fill={look.hair} />}
          <ellipse cx={0} cy={-510} rx={72} ry={80} fill={look.skin} />
          <ellipse cx={-72} cy={-505} rx={12} ry={18} fill={look.skin} />
          <ellipse cx={72} cy={-505} rx={12} ry={18} fill={look.skin} />
          {look.style === 'short' && <path d="M-76 -520 Q -80 -610 0 -600 Q 80 -610 76 -520 Q 60 -565 0 -566 Q -50 -568 -76 -520 Z" fill={look.hair} />}
          {look.style === 'curly' && [-56, -28, 0, 28, 56].map((x) => <circle key={x} cx={x} cy={-580} r={30} fill={look.hair} />)}
          {look.style === 'bun' && <path d="M-74 -515 Q -70 -600 0 -598 Q 70 -600 74 -515 Q 40 -560 0 -562 Q -40 -560 -74 -515 Z" fill={look.hair} />}
          {look.style === 'cap' && <path d="M-74 -540 Q 0 -640 74 -540 Z" fill="#f4f1e6" stroke="#d6d0bd" strokeWidth={4} />}
          {look.style === 'swept' && (
            <path d="M-86 -470 Q -100 -600 0 -604 Q 100 -600 86 -470 Q 80 -540 40 -570 Q 0 -548 -40 -570 Q -80 -540 -86 -470 Z" fill={look.hair} />
          )}
          {look.style === 'crown' && (
            <g>
              <path d="M-74 -520 Q -78 -590 0 -590 Q 78 -590 74 -520 Q 40 -556 0 -558 Q -40 -556 -74 -520 Z" fill={look.hair} />
              <path d="M-62 -570 L -62 -640 L -30 -610 L 0 -660 L 30 -610 L 62 -640 L 62 -570 Z" fill="#d4a017" />
              <circle cx={0} cy={-600} r={9} fill="#e63946" />
              <g transform="translate(40 -650) rotate(25)">
                <ellipse rx={16} ry={44} fill="#2a9d8f" />
                <ellipse rx={9} ry={14} cy={-14} fill="#264653" />
                <circle cy={-14} r={5} fill="#f2c14e" />
              </g>
            </g>
          )}
          {look.style === 'helmet' && (
            <g>
              <path d="M-76 -520 Q -80 -620 0 -624 Q 80 -620 76 -520 Q 40 -560 0 -562 Q -40 -560 -76 -520 Z" fill="#d4a017" />
              <path d="M0 -624 L 0 -680" stroke="#a4243b" strokeWidth={14} strokeLinecap="round" />
            </g>
          )}
          {/* eyes */}
          <g transform={`translate(0 -515) scale(1 ${blink}) translate(0 515)`}>
            <ellipse cx={-26} cy={-515} rx={9} ry={11} fill="#1b1b1b" />
            <ellipse cx={26} cy={-515} rx={9} ry={11} fill="#1b1b1b" />
          </g>
          <path d="M-40 -538 q 14 -8 28 0 M12 -538 q 14 -8 28 0" stroke="#1b1b1b" strokeWidth={5} fill="none" strokeLinecap="round" />
          {look.extra === 'glasses' && (
            <g fill="none" stroke="#1b1b1b" strokeWidth={5}>
              <circle cx={-26} cy={-514} r={22} />
              <circle cx={26} cy={-514} r={22} />
              <line x1={-4} y1={-516} x2={4} y2={-516} />
            </g>
          )}
          {look.extra === 'moustache' && <path d="M-34 -478 Q 0 -500 34 -478 Q 0 -486 -34 -478 Z" fill="#2b2b2b" />}
          {/* mouth */}
          <ellipse cx={0} cy={-466} rx={18} ry={mouth} fill="#7a2e2e" />
          {talk < 0.15 && <path d="M-18 -468 Q 0 -454 18 -468" stroke="#7a2e2e" strokeWidth={5} fill="none" strokeLinecap="round" />}
          <ellipse cx={-44} cy={-484} rx={13} ry={8} fill="#ff8a80" opacity={0.35} />
          <ellipse cx={44} cy={-484} rx={13} ry={8} fill="#ff8a80" opacity={0.35} />
        </g>
      </g>
    </g>
  );
};

// Place a person on the ground line at x (scene pixels) with a given height.
export const Standing: React.FC<{
  x: number; groundY: number; height?: number; children: React.ReactNode;
}> = ({x, groundY, height = 520, children}) => {
  const s = height / 640;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <ellipse cx={x} cy={groundY - 6} rx={90 * s * 1.4} ry={16} fill="#00000030" />
      <g transform={`translate(${x} ${groundY}) scale(${s})`}>{children}</g>
    </svg>
  );
};

export const mouthFrom = (level: number) => interpolate(level, [0.02, 0.18], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});
