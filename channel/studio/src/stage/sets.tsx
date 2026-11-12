import React from 'react';
import {C, W, H} from './theme';
import {Stars, HangingLamp, HangingCloud, Flame} from './fx';
import {Layer} from './Stage';

const arch = (cx: number, base: number, w: number, h: number) =>
  `M${cx - w / 2} ${base} L${cx - w / 2} ${base - h * 0.55} Q${cx - w / 2} ${base - h * 0.85} ${cx} ${base - h} Q${cx + w / 2} ${base - h * 0.85} ${cx + w / 2} ${base - h * 0.55} L${cx + w / 2} ${base} Z`;

const Pillar: React.FC<{x: number; w?: number; top: number; base: number; lit?: boolean}> = ({x, w = 90, top, base, lit}) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={base - top} fill={lit ? C.stoneLit : C.stone} stroke={C.ink} strokeWidth={5} />
    <rect x={x - w / 2} y={top} width={w} height={base - top} fill="url(#weave)" />
    <rect x={x - w / 2 - 14} y={top - 26} width={w + 28} height={30} fill={C.gold} stroke={C.ink} strokeWidth={5} />
    <rect x={x - w / 2 - 10} y={base - 22} width={w + 20} height={26} fill={C.goldDeep} stroke={C.ink} strokeWidth={5} />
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
      <rect x={-300} y={150} width={W + 600} height={520} fill={C.wall} stroke={C.ink} strokeWidth={5} />
      {[250, 610, 970, 1330, 1690].map((cx) => (
        <g key={cx}>
          <path d={arch(cx, 640, 250, 400)} fill="#26142a" stroke={C.gold} strokeWidth={7} />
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
      <rect x={730} y={618} width={460} height={34} fill={C.goldDeep} stroke={C.ink} strokeWidth={5} />
      <rect x={770} y={588} width={380} height={34} fill={C.gold} stroke={C.ink} strokeWidth={5} />
      <path d={arch(960, 596, 260, 390)} fill={C.velvetDeep} stroke={C.gold} strokeWidth={8} />
      <path d={arch(960, 596, 260, 390)} fill="url(#weave)" />
      <circle cx={960} cy={290} r={38} fill={C.gold} stroke={C.ink} strokeWidth={5} />
      <path d="M900 250 Q960 150 1020 250 Z" fill={C.velvetLit} stroke={C.ink} strokeWidth={5} />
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
