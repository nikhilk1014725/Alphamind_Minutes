import React from 'react';
import {Flame} from '../stage/fx';
import {Stars} from '../stage/fx';
import {ramp} from '../stage/props';

// Soft-style props for the Indrajit film (v3): ladle hand, torch, lone flame on a palm, doorway, paper-cut figure, broken bow, home dining room.
const SK = '#d9a066', SKD = '#bf8550';
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// LADLE: a hand with a ghee ladle over the refrain altar flame (AltarClose flame sits near (960, 540)). t = local seconds; pour until `freeze`, hold, then drop at `drop`.
export const Ladle: React.FC<{t: number; f: number; freeze?: number; drop?: number; gone?: number}> = ({t, f, freeze = 2.5, drop = 2.6, gone = 3.4}) => {
  if (t > gone) return null;
  const dropping = t > drop, dk = dropping ? ramp(drop, drop + 0.5, t) : 0;
  const tilt = dropping ? 60 : 36 + Math.sin(f / 8) * 2;
  const pull = ramp(drop + 0.1, gone, t);
  return (
    <g transform={`translate(${1330 + pull * 380} ${230 - pull * 40})`} opacity={1 - pull * 0.6}>
      <path d="M0 0 C-80 20 -160 80 -240 150 L-250 210 L-200 210 C-150 150 -80 100 40 80 Z" fill={SK} />
      <path d="M-20 10 C-90 30 -150 80 -210 140" stroke={SKD} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.5} />
      <g transform={`translate(-300 ${200 + dk * 360}) rotate(${-tilt})`}>
        <circle cx={0} cy={0} r={34} fill={SK} /><rect x={-70} y={-9} width={80} height={18} rx={9} fill="#b8895a" />
        <path d="M-140 -26 C-150 10 -90 30 -70 -2 L-70 -26 Z" fill="#f2c23a" /><path d="M-140 -26 L-70 -26 L-72 -16 L-138 -16 Z" fill="#d9a020" />
      </g>
      {!dropping && t < freeze && <path d={`M-390 ${210 + (f % 6)} C-392 270 -392 330 -388 ${330 + Math.sin(f / 3) * 6}`} stroke="#f2c23a" strokeWidth={7} fill="none" strokeLinecap="round" />}
    </g>
  );
};

export const Torch: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-7} y={0} width={14} height={190} rx={7} fill="#6a4a30" />
    <circle cx={0} cy={-40} r={96 + Math.sin(f / 4 + x) * 6} fill="#ffcf70" opacity={0.2} />
    <g transform={`scale(1.4 ${1.4 + Math.sin(f / 3.1 + x) * 0.1})`}><path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" /><path d="M0 -2 C-9 -10 -8 -28 0 -46 C8 -28 9 -10 0 -2 Z" fill="#fff2c4" /></g>
  </g>
);

export const LoneFlame: React.FC<{x: number; y: number; f: number; close?: number}> = ({x, y, f, close = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-80} r={150} fill="#ffcf70" opacity={0.2} />
    <path d="M-90 40 C-100 -10 -60 -26 -20 -20 L40 -30 C80 -30 100 0 90 40 C70 70 -60 70 -90 40 Z" fill={SK} />
    {[-60, -26, 8, 42].map((fx, i) => <ellipse key={fx} cx={fx} cy={-18 - (i % 2) * 6} rx={17 * (1 - close * 0.4)} ry={40 * (1 - close * 0.5)} fill={SK} transform={`rotate(${(i - 1.5) * 8 * (1 - close)} ${fx} 20)`} />)}
    <g transform={`translate(0 -34) scale(${1.1 - close * 0.7})`}><path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3.1) * 0.1})`} /><path d="M0 -2 C-9 -10 -8 -28 0 -46 C8 -28 9 -10 0 -2 Z" fill="#fff2c4" /></g>
  </g>
);

// DOOR: a doorway frame, warm lamp on one side, dark on the other.
export const Door: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 L-170 -330 Q-170 -460 0 -460 Q170 -460 170 -330 L170 0 Z" fill="#2a1c34" />
    <path d="M-140 0 L-140 -320 Q-140 -430 0 -430 Q140 -430 140 -320 L140 0 Z" fill="#fbd38a" opacity={0.55 + Math.sin(f / 5) * 0.04} />
    <path d="M0 0 L0 -430 Q140 -430 140 -320 L140 0 Z" fill="#1a1230" opacity={0.7} />
    <rect x={-190} y={-8} width={380} height={18} rx={9} fill="#d9a020" />
  </g>
);

export const BrokenBow: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-140 10 C-110 -50 -50 -70 -10 -50" fill="none" stroke="#c9a070" strokeWidth={11} strokeLinecap="round" />
    <path d="M30 -48 C70 -66 120 -40 150 10" fill="none" stroke="#c9a070" strokeWidth={11} strokeLinecap="round" transform="rotate(8 30 -48)" />
    <path d="M-10 -50 l8 10 l-8 6 M30 -48 l-6 12 l8 4" stroke="#f2e2c0" strokeWidth={3} fill="none" />
  </g>
);

// PAPERCUT: a cream paper-cut woman (the maya). k 0..1: 0 whole, then it shimmers teal, tears into strips and blows away.
export const PaperCut: React.FC<{x: number; y: number; k: number; f: number; s?: number}> = ({x, y, k, f, s = 1}) => {
  const N = 9, tear = ramp(0.25, 1, k), shimmer = ramp(0, 0.3, k) * (1 - ramp(0.9, 1, k));
  const Figure = (
    <g>
      <path d="M-70 0 C-100 -150 -90 -300 -50 -380 L50 -380 C90 -300 100 -150 70 0 Z" fill="#f4ead2" />
      <path d="M20 -380 C70 -300 100 -150 70 0 L30 0 C50 -140 40 -300 20 -380 Z" fill="#e0d2b2" />
      <circle cx={0} cy={-430} r={52} fill="#f4ead2" /><path d="M-48 -440 C-60 -380 -50 -300 -60 -250" stroke="#cdbd98" strokeWidth={16} fill="none" strokeLinecap="round" />
      {[-60, -120, -200, -280].map((yy) => <path key={yy} d={`M-60 ${yy} L60 ${yy + 14}`} stroke="#cdbd98" strokeWidth={3} opacity={0.7} />)}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>{Array.from({length: N}).map((_, i) => <clipPath key={i} id={`pc${i}`}><rect x={-110 + i * (220 / N)} y={-520} width={220 / N + 1} height={540} /></clipPath>)}</defs>
      {Array.from({length: N}).map((_, i) => {
        const r = rnd(i + 3), dx = tear * (40 + r * 520) * (i % 2 ? 1 : -0.6), dy = -tear * (60 + r * 260) + tear * tear * 120, rot = tear * (r - 0.4) * 220;
        return <g key={i} clipPath={`url(#pc${i})`}><g transform={`translate(${dx} ${dy}) rotate(${rot} 0 -200)`} opacity={1 - ramp(0.8, 1, k)}>{Figure}</g></g>;
      })}
      {shimmer > 0 && <path d="M-72 0 C-102 -150 -92 -300 -52 -382 L52 -382 C92 -300 102 -150 72 0 Z" fill="none" stroke="#2bd6d0" strokeWidth={8} opacity={shimmer * (0.5 + 0.5 * Math.sin(f / 2))} />}
    </g>
  );
};

// HOME: the family dining room at night (the last mirror). The lamp flame sits at the same screen position as the refrain altar flame (960, 540).
export const SoftHome: React.FC<{f: number}> = ({f}) => (
  <g>
    <defs><linearGradient id="homeWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a4a" /><stop offset="1" stopColor="#5a3a4a" /></linearGradient></defs>
    <rect x={-400} y={-300} width={2800} height={1800} fill="url(#homeWall)" />
    <rect x={620} y={140} width={680} height={380} rx={40} fill="#14183a" /><Stars n={14} />
    <rect x={-400} y={800} width={2800} height={500} fill="#4a2c34" />
    <ellipse cx={960} cy={880} rx={700} ry={120} fill="#e8b878" opacity={0.18} />
    <path d="M330 760 L1590 760 L1630 800 L290 800 Z" fill="#8a5a3a" /><rect x={330} y={800} width={1260} height={50} fill="#6a4228" /><rect x={400} y={850} width={50} height={190} fill="#5a3820" /><rect x={1470} y={850} width={50} height={190} fill="#5a3820" />
    {[520, 780, 1140, 1400].map((x) => <ellipse key={x} cx={x} cy={772} rx={72} ry={14} fill="#f4ead2" />)}
    <circle cx={960} cy={540} r={260} fill="#ffcf70" opacity={0.22 + Math.sin(f / 5) * 0.02} />
    <rect x={946} y={640} width={28} height={130} rx={8} fill="#d9a020" />
    <g transform="translate(960 640) scale(1.5)"><path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3.1) * 0.08})`} /><path d="M0 -2 C-9 -10 -8 -28 0 -46 C8 -28 9 -10 0 -2 Z" fill="#fff2c4" /></g>
    {[620, 1260].map((x) => <g key={x}><rect x={x - 70} y={840} width={140} height={20} rx={10} fill="#6a4228" /><rect x={x - 66} y={640} width={20} height={210} rx={10} fill="#6a4228" /></g>)}
  </g>
);
