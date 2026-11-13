import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, W, H, rand} from './theme';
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


// Akhada (the tournament arena) by day: sun, far hills, two tiered galleries full of people, striped canopies, bunting, waving pennants, sand floor.
const TONES = ['#c98a4b', '#b87a3c', '#d9a068', '#8f5a2c', '#e0a868'];
const DRESS = ['#a8344f', '#2b6f6c', '#d9772b', '#7d1418', '#e7b24c', '#4a3a7a', '#f0dcae', '#3f6a38'];
const Crowd: React.FC<{seed: number; cheer: number; empty?: boolean}> = ({seed, cheer, empty}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-i * 50} y={430 + i * 70} width={420 + i * 50} height={70} fill={i % 2 ? C.stone : C.wallLit} stroke={C.ink} strokeWidth={3} />
          {!empty && Array.from({length: 10 + i}).map((_, j) => {
            const r = rand(seed + i * 31 + j * 7);
            const x = -i * 50 + 26 + j * (400 / (9 + i)) + (rand(seed + j + i * 3) - 0.5) * 8;
            const by = 498 + i * 70;
            const up = cheer > 0 && ((f / 40 + r * 9) % 6) < 1.4 * cheer;
            const bob = Math.sin((f + j * 9 + i * 5) / (13 + r * 6)) * (up ? 4 : 1.6) - (up ? 7 : 0);
            const dress = DRESS[Math.floor(r * 8) % 8], tone = TONES[Math.floor(rand(seed + j * 13 + i) * 5)];
            return (
              <g key={j} transform={`translate(${x} ${by + bob})`}>
                <path d="M-17 0 C-18 -24 -10 -34 0 -34 C10 -34 18 -24 17 0 Z" fill={dress} stroke={C.ink} strokeWidth={2.5} />
                {up && <><path d="M-14 -26 L-24 -52" stroke={tone} strokeWidth={6} strokeLinecap="round" /><path d="M14 -26 L24 -52" stroke={tone} strokeWidth={6} strokeLinecap="round" /></>}
                <circle cx={0} cy={-44} r={12} fill={tone} stroke={C.ink} strokeWidth={2.5} />
                {r > 0.55 ? <path d="M-13 -48 C-12 -62 12 -62 13 -48 C6 -54 -6 -54 -13 -48 Z" fill={r > 0.8 ? C.saffron : C.cream} stroke={C.ink} strokeWidth={2} /> : <path d="M-12 -48 C-12 -60 12 -60 12 -48 C6 -53 -6 -53 -12 -48 Z" fill="#1a0e0c" />}
                <circle cx={-4} cy={-44} r={1.6} fill={C.ink} /><circle cx={4} cy={-44} r={1.6} fill={C.ink} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};

const Gallery: React.FC<{x: number; flip?: boolean; seed?: number; cheer?: number; empty?: boolean}> = ({x, flip, seed = 1, cheer = 0, empty}) => {
  const f = useCurrentFrame();
  const wave = (i: number) => Math.sin((f + i * 17) / 9) * 7;
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      <Crowd seed={seed} cheer={cheer} empty={empty} />
      {/* canopy */}
      <path d="M-80 400 L430 400 L470 330 L-40 330 Z" fill={C.saffron} stroke={C.ink} strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-40 + i * 85} 330 L${-80 + i * 85} 400 L${-40 + i * 85 + 40} 400 L${i * 85 - 0} 330 Z`} fill={i % 2 ? C.cream : C.teal} opacity={0.9} />)}
      {/* bunting along the canopy edge */}
      <path d="M-80 402 Q190 440 430 402" fill="none" stroke={C.goldDeep} strokeWidth={2.5} />
      {Array.from({length: 12}).map((_, i) => { const px = -70 + i * 30, py = 402 + Math.sin((i / 11) * Math.PI) * 24; return <path key={i} d={`M${px} ${py} L${px + 14} ${py} L${px + 7} ${py + 18 + Math.sin((f + i * 5) / 12) * 2} Z`} fill={[C.velvetLit, C.gold, C.teal, C.cream][i % 4]} stroke={C.ink} strokeWidth={1.5} />; })}
      {[0, 1].map((i) => {
        const px = 20 + i * 330, w = wave(i);
        return <g key={i}><line x1={px} y1={330} x2={px} y2={226} stroke={C.ink} strokeWidth={4} /><path d={`M${px} 230 Q${px + 36} ${232 + w} ${px + 74} ${252 + w * 0.6} Q${px + 36} ${262 - w * 0.5} ${px} 278 Z`} fill={C.velvetLit} stroke={C.ink} strokeWidth={2.5} /></g>;
      })}
    </g>
  );
};

export const ArenaBack: React.FC<{g?: number; pole?: boolean; cheer?: number; empty?: boolean}> = ({g = 1, pole = true, cheer = 0, empty}) => {
  const k = gradeAt(g);
  return (
  <g>
    <defs>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={k.top} /><stop offset="0.55" stopColor={k.mid} /><stop offset="1" stopColor={k.bot} /></linearGradient>
    </defs>
    <Layer depth={0.15}>
      <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="url(#skyG)" />
      <circle cx={960} cy={k.sunY} r={230} fill="url(#sunGlow)" /><circle cx={960} cy={k.sunY} r={64} fill={k.sun} />
      {g > 5 && <g opacity={Math.min(1, g - 5)}><Stars n={50} /></g>}
      <g opacity={0.16}>{[-34, -20, -8, 6, 20, 34].map((a, i) => <path key={a} d={`M960 ${k.sunY} L${960 + Math.tan((a - 2 + i) * Math.PI / 180) * 900 - 40} ${k.sunY + 900} L${960 + Math.tan((a + 4 + i) * Math.PI / 180) * 900 + 40} ${k.sunY + 900} Z`} fill={k.sun} />)}</g>
    </Layer>
    <Layer depth={0.35}>
      <path d="M-300 640 L100 450 L420 560 L760 400 L1100 560 L1440 430 L1800 560 L2200 640 Z" fill={k.hill} stroke={C.ink} strokeWidth={3} opacity={0.85} />
    </Layer>
    <Layer depth={0.7}>
      <Gallery x={-10} seed={3} cheer={cheer} empty={empty} /><Gallery x={1930} flip seed={11} cheer={cheer} empty={empty} />
      <rect x={-300} y={620} width={W + 600} height={30} fill={C.stone} stroke={C.ink} strokeWidth={3} />
    </Layer>
    <Layer depth={1}>
      <rect x={-300} y={640} width={W + 600} height={H - 560} fill="url(#sand)" />
      <path d="M-300 650 H2200" stroke={C.goldDeep} strokeWidth={4} opacity={0.6} />
      {Array.from({length: 46}).map((_, i) => { const x = -200 + rand(i + 50) * 2300, y = 700 + rand(i + 60) * 380, w = 60 + rand(i + 70) * 160; return <path key={i} d={`M${x} ${y} q${w / 2} ${-6 - rand(i) * 8} ${w} 0`} fill="none" stroke="#7a4a22" strokeWidth={2.5} opacity={0.16} strokeLinecap="round" />; })}
      {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-100 + rand(i + 90) * 2200} cy={720 + rand(i + 95) * 340} rx={6 + rand(i) * 9} ry={3 + rand(i) * 4} fill="#8a5a30" opacity={0.35} />)}
      {/* rope barrier along the stands */}
      {Array.from({length: 22}).map((_, i) => <g key={i}><line x1={-100 + i * 100} y1={640} x2={-100 + i * 100} y2={672} stroke={C.goldDeep} strokeWidth={5} /><path d={`M${-100 + i * 100} 650 Q${-50 + i * 100} 664 ${i * 100} 650`} fill="none" stroke={C.velvetLit} strokeWidth={3} /></g>)}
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

// Foreground of the akhada (drawn last, moves faster than the stage plane): tall pennant poles and grass at the edges.
export const ArenaFront: React.FC<{g?: number}> = ({g = 1}) => {
  const f = useCurrentFrame();
  const dark = g > 3 ? '#1d1320' : '#2a1a10';
  return (
    <Layer depth={1.25}>
      {gradeAt(g).lamps > 0 && [260, 1660].map((x) => <g key={x} opacity={gradeAt(g).lamps}><line x1={x} y1={1100} x2={x} y2={900} stroke={dark} strokeWidth={10} /><ellipse cx={x} cy={896} rx={48} ry={12} fill={C.goldDeep} stroke={C.ink} strokeWidth={3} /><Flame x={x} y={890} s={1.3} seed={x % 7} /></g>)}
      {[-60, 1980].map((x, k) => (
        <g key={x}>
          <line x1={x} y1={1100} x2={x} y2={120} stroke={dark} strokeWidth={14} />
          <path d={`M${x} 140 Q${x + (k ? -60 : 60)} ${150 + Math.sin(f / 9 + k) * 12} ${x + (k ? -130 : 130)} ${190 + Math.sin(f / 9 + k) * 10} Q${x + (k ? -60 : 60)} ${220 - Math.sin(f / 9 + k) * 8} ${x} 250 Z`} fill={C.velvetLit} stroke={dark} strokeWidth={4} />
        </g>
      ))}
      {Array.from({length: 26}).map((_, i) => { const x = -80 + i * 82 + rand(i) * 30; const h = 26 + rand(i + 3) * 30; const sw = Math.sin(f / 22 + i) * 5; return <path key={i} d={`M${x} 1110 Q${x + sw} ${1110 - h} ${x + sw * 2 + 8} ${1100 - h * 1.3} M${x + 10} 1110 Q${x + 14 + sw} ${1110 - h * 0.8} ${x + 24 + sw} ${1104 - h}`} fill="none" stroke={dark} strokeWidth={5} strokeLinecap="round" opacity={0.85} />; })}
    </Layer>
  );
};
