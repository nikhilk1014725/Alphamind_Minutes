import React from 'react';
import {C, W, H} from './theme';
import {Stars, HangingLamp, HangingCloud, Flame} from './fx';
import {Layer} from './Stage';
import {gradeAt} from './grade';

const arch = (cx: number, base: number, w: number, h: number) =>
  `M${cx - w / 2} ${base} L${cx - w / 2} ${base - h * 0.55} Q${cx - w / 2} ${base - h * 0.85} ${cx} ${base - h} Q${cx + w / 2} ${base - h * 0.85} ${cx + w / 2} ${base - h * 0.55} L${cx + w / 2} ${base} Z`;

const Pillar: React.FC<{x: number; w?: number; top: number; base: number; lit?: boolean}> = ({x, w = 90, top, base, lit}) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={base - top} fill={lit ? C.stoneLit : C.stone} stroke={C.ink} strokeWidth={3} />
    <rect x={x - w / 2} y={top} width={w} height={base - top} fill="url(#weave)" />
    <rect x={x - w / 2 - 14} y={top - 26} width={w + 28} height={30} fill={C.gold} stroke={C.ink} strokeWidth={3} />
    <rect x={x - w / 2 - 10} y={base - 22} width={w + 20} height={26} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} />
    {[0.25, 0.5, 0.75].map((k) => <rect key={k} x={x - w / 2} y={top + (base - top) * k} width={w} height={8} fill={C.gold} opacity={0.75} />)}
  </g>
);

// Sabha (royal court) at night. Three depth layers + floor. Characters are drawn by the caller on the stage plane.
export const SabhaBack: React.FC = () => (
  <g>
    <Layer depth={0.15}>
      <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="url(#sky)" />
      <Stars />
      <circle cx={1500} cy={150} r={62} fill={C.goldPale} opacity={0.95} /><circle cx={1530} cy={136} r={56} fill={C.night1} />
    </Layer>
    <Layer depth={0.35}>
      {/* far temple skyline */}
      {[120, 330, 560, 820, 1100, 1380, 1650].map((x, i) => (
        <g key={x} opacity={0.9}>
          <path d={`M${x - 60} 640 L${x - 60} ${470 - (i % 3) * 50} L${x - 30} ${430 - (i % 3) * 50} L${x} ${380 - (i % 3) * 60} L${x + 30} ${430 - (i % 3) * 50} L${x + 60} ${470 - (i % 3) * 50} L${x + 60} 640 Z`} fill="#24122a" stroke={C.ink} strokeWidth={4} />
          <path d={`M${x} ${380 - (i % 3) * 60} L${x} ${340 - (i % 3) * 60}`} stroke={C.goldDeep} strokeWidth={4} />
        </g>
      ))}
    </Layer>
    <Layer depth={0.6}>
      <rect x={-300} y={150} width={W + 600} height={520} fill={C.wall} stroke={C.ink} strokeWidth={3} />
      {[250, 610, 970, 1330, 1690].map((cx) => (
        <g key={cx}>
          <path d={arch(cx, 640, 250, 400)} fill="#26142a" stroke={C.gold} strokeWidth={4} />
          <path d={arch(cx, 640, 250, 400)} fill="url(#lampGlow)" opacity={0.3} />
          <path d={arch(cx, 640, 210, 350)} fill="none" stroke={C.goldDeep} strokeWidth={3} />
        </g>
      ))}
      {[430, 790, 1150, 1510].map((x) => <Pillar key={x} x={x} top={190} base={650} />)}
      <Pillar x={70} top={190} base={650} /><Pillar x={1850} top={190} base={650} />
      {[430, 790, 1150, 1510].map((x, i) => <HangingLamp key={x} x={x} top={150} drop={150 + (i % 2) * 40} seed={i + 1} />)}
      <HangingCloud x={640} y={330} s={0.8} seed={1} />
      <HangingCloud x={1290} y={300} s={0.7} seed={2} />
    </Layer>
    <Layer depth={1}>
      <rect x={-300} y={640} width={W + 600} height={H - 560} fill="url(#floor)" />
      <rect x={-300} y={636} width={W + 600} height={10} fill={C.gold} opacity={0.8} />
      {/* carpet */}
      <path d={`M560 1080 L760 700 L1160 700 L1360 1080 Z`} fill={C.velvet} stroke={C.gold} strokeWidth={6} />
      <path d={`M560 1080 L760 700 L1160 700 L1360 1080 Z`} fill="url(#weave)" />
      {/* throne platform */}
      <rect x={730} y={618} width={460} height={34} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} />
      <rect x={770} y={588} width={380} height={34} fill={C.gold} stroke={C.ink} strokeWidth={3} />
      <path d={arch(960, 596, 260, 390)} fill={C.velvetDeep} stroke={C.gold} strokeWidth={4} />
      <path d={arch(960, 596, 260, 390)} fill="url(#weave)" />
      <circle cx={960} cy={290} r={38} fill={C.gold} stroke={C.ink} strokeWidth={3} />
      <path d="M900 250 Q960 150 1020 250 Z" fill={C.velvetLit} stroke={C.ink} strokeWidth={3} />
    </Layer>
  </g>
);

export const SabhaFront: React.FC = () => (
  <Layer depth={1.25}>
    {/* foreground lamp trays at the edges, drawn dark so the stage plane stays the hero */}
    <g opacity={0.95}>
      <ellipse cx={330} cy={1010} rx={70} ry={16} fill={C.goldDeep} stroke={C.ink} strokeWidth={4} />
      <Flame x={330} y={998} s={1.1} seed={3} />
      <ellipse cx={1590} cy={1010} rx={70} ry={16} fill={C.goldDeep} stroke={C.ink} strokeWidth={4} />
      <Flame x={1590} y={998} s={1.1} seed={5} />
    </g>
  </Layer>
);


// Akhada (the tournament arena) by day: sun, far hills, two tiered galleries with striped canopies, pennants, sand floor.
const Gallery: React.FC<{x: number; flip?: boolean}> = ({x, flip}) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
    {[0, 1, 2].map((i) => <rect key={i} x={-i * 50} y={430 + i * 70} width={420 + i * 50} height={70} fill={i % 2 ? C.stone : C.wallLit} stroke={C.ink} strokeWidth={3} />)}
    {/* canopy */}
    <path d="M-80 400 L430 400 L470 330 L-40 330 Z" fill={C.saffron} stroke={C.ink} strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-40 + i * 85} 330 L${-80 + i * 85} 400 L${-40 + i * 85 + 40} 400 L${i * 85 - 0} 330 Z`} fill={i % 2 ? C.cream : C.teal} opacity={0.9} />)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={-20 + i * 55} cy={470 + (i % 3) * 8} r={20} fill={['#2b1a30', '#4a2b3c', '#5a3a2a'][i % 3]} stroke={C.ink} strokeWidth={3} />)}
    {[0, 1].map((i) => <g key={i}><line x1={20 + i * 330} y1={330} x2={20 + i * 330} y2={230} stroke={C.ink} strokeWidth={3} /><path d={`M${20 + i * 330} 232 L${20 + i * 330 + 70} 252 L${20 + i * 330} 276 Z`} fill={C.velvetLit} stroke={C.ink} strokeWidth={3} /></g>)}
  </g>
);

export const ArenaBack: React.FC<{g?: number; pole?: boolean}> = ({g = 1, pole = true}) => {
  const k = gradeAt(g);
  return (
  <g>
    <defs>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={k.top} /><stop offset="0.55" stopColor={k.mid} /><stop offset="1" stopColor={k.bot} /></linearGradient>
    </defs>
    <Layer depth={0.15}>
      <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="url(#skyG)" />
      <circle cx={960} cy={k.sunY} r={230} fill="url(#sunGlow)" /><circle cx={960} cy={k.sunY} r={64} fill={k.sun} />
      <g opacity={0.16}>{[-34, -20, -8, 6, 20, 34].map((a, i) => <path key={a} d={`M960 ${k.sunY} L${960 + Math.tan((a - 2 + i) * Math.PI / 180) * 900 - 40} ${k.sunY + 900} L${960 + Math.tan((a + 4 + i) * Math.PI / 180) * 900 + 40} ${k.sunY + 900} Z`} fill={k.sun} />)}</g>
    </Layer>
    <Layer depth={0.35}>
      <path d="M-300 640 L100 450 L420 560 L760 400 L1100 560 L1440 430 L1800 560 L2200 640 Z" fill={k.hill} stroke={C.ink} strokeWidth={3} opacity={0.85} />
    </Layer>
    <Layer depth={0.7}>
      <Gallery x={-10} /><Gallery x={1930} flip />
      <rect x={-300} y={620} width={W + 600} height={30} fill={C.stone} stroke={C.ink} strokeWidth={3} />
    </Layer>
    <Layer depth={1}>
      <rect x={-300} y={640} width={W + 600} height={H - 560} fill="url(#sand)" />
      <path d="M-300 650 H2200" stroke={C.goldDeep} strokeWidth={4} opacity={0.6} />
      {pole && <g>
      <rect x={1590} y={420} width={14} height={260} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} />
      <circle cx={1597} cy={410} r={34} fill={C.cream} stroke={C.ink} strokeWidth={3} /><circle cx={1597} cy={410} r={20} fill={C.velvetLit} /><circle cx={1597} cy={410} r={8} fill={C.ink} />
      </g>}
      {/* viewing dais */}
      <rect x={700} y={604} width={520} height={30} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} />
      <rect x={740} y={574} width={440} height={34} fill={C.gold} stroke={C.ink} strokeWidth={3} />
    </Layer>
  </g>
  );
};
