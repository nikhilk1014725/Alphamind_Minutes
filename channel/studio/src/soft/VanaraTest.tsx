import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Vanara} from './Vanara';
import {TempleArches, DiyaRow, RangoliBorder} from './Decor';

// Stills only (no render). The frame picks the sheet. Use:
// npx remotion still VanaraTest ../characters/drafts/vanara/<name>.png --frame=N
// 0 stand (leader) · 1 run (leader) · 2 leap (leader) · 3 hold trunk (leader) · 4 throw boulder (soldier)
// 5 sit (leader) · 6 spear soldier · 7 crowd, 5 shapes · 8 run loop, 4 keys · 9 small proof (about 250 px) · 10 crowd of 30 at 60 px · 11 head close-up

const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#2a1a24'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="vtDusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1b33" />
          <stop offset="0.55" stopColor="#7a3a2a" />
          <stop offset="1" stopColor="#3a2216" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#vtDusk)" />
      <TempleArches alpha={0.6} />
      <DiyaRow alpha={0.8} />
      <RangoliBorder alpha={0.5} />
      <rect x={0} y={1000} width={1920} height={80} fill="#3a2216" />
      {children}
    </svg>
  </AbsoluteFill>
);

const LABEL: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} fontSize={26} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{t}</text>
);

const CROWD_POSES = ['stand', 'run', 'leap', 'hold', 'throw', 'sit'] as const;

export const VanaraTest: React.FC = () => {
  const page = useCurrentFrame();
  if (page === 0) return <Stage><Vanara x={960} y={1000} s={1.25} pose="stand" variant="leader" /></Stage>;
  if (page === 1) return <Stage><Vanara x={960} y={1000} s={1.25} pose="run" variant="leader" f={1} /></Stage>;
  if (page === 2) return <Stage><Vanara x={960} y={860} s={1.25} pose="leap" variant="leader" /></Stage>;
  if (page === 3) return <Stage><Vanara x={960} y={1000} s={1.25} pose="hold" variant="leader" /></Stage>;
  if (page === 4) return <Stage><Vanara x={960} y={1000} s={1.25} pose="throw" variant="soldier" /></Stage>;
  if (page === 5) return <Stage><Vanara x={960} y={1000} s={1.25} pose="sit" variant="leader" /></Stage>;
  if (page === 6) return <Stage><Vanara x={960} y={1000} s={1.25} pose="stand" variant="soldier" spear /></Stage>;
  if (page === 7) {
    const poses = ['stand', 'run', 'leap', 'hold', 'sit'] as const;
    return (
      <Stage>
        {poses.map((p, i) => <Vanara key={p} x={300 + i * 330} y={1000} s={0.95} pose={p} variant="crowd" flip={i % 2 === 1} f={2} />)}
      </Stage>
    );
  }
  if (page === 8) {
    return (
      <Stage>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <Vanara x={300 + k * 440} y={1000} s={0.95} pose="run" variant="leader" f={k} />
            <LABEL x={300 + k * 440} y={1060} t={`run key ${k}`} />
          </g>
        ))}
      </Stage>
    );
  }
  if (page === 9) {
    return (
      <Stage>
        <Vanara x={420} y={1000} s={1} pose="stand" variant="leader" />
        <Vanara x={960} y={1000} s={1} pose="stand" variant="soldier" spear />
        <Vanara x={1500} y={1000} s={1} pose="run" variant="crowd" f={1} />
      </Stage>
    );
  }
  if (page === 10) {
    return (
      <Stage>
        {Array.from({length: 30}).map((_, i) => (
          <Vanara key={i} x={34 + i * 63} y={1000} s={0.167} pose={CROWD_POSES[i % CROWD_POSES.length]} variant="crowd" flip={i % 3 === 0} f={i} />
        ))}
      </Stage>
    );
  }
  if (page === 12) {
    const cols = ['#b8302a', '#3f7a4a', '#b8862a', '#7a2a3a', '#2a3a6a'];
    return (
      <Stage>
        {cols.map((c, i) => <Vanara key={c} x={260 + i * 380} y={1000} s={1} pose="stand" variant="soldier" cloth={c} spear={i === 2} />)}
      </Stage>
    );
  }
  return (
    <Stage>
      <Vanara x={960 - 3.4 * 34} y={540 + 3.4 * 312} s={3.4} pose="stand" variant="leader" mood="calm" />
    </Stage>
  );
};
