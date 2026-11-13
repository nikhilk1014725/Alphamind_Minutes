import React from 'react';
import {Stars} from '../stage/fx';
import {gradeAt} from '../stage/grade';

// Soft-style sets (final look): pastel skies, round hills and trees, rounded shapes, no outlines. World = 1920 x 1080.
const W = 1920;
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const SKY: [string, string, string][] = [
  ['#a8c4ee', '#e0d4e8', '#f8dcc8'], ['#7aa6e8', '#c9b0e0', '#f6c9b8'], ['#f0a860', '#f6c890', '#f8e0b8'], ['#e88a50', '#f0a878', '#f8cfa0'],
  ['#c8604a', '#e88a6a', '#f4b888'], ['#6a4a8a', '#c0607a', '#f09a78'], ['#232a58', '#4a3a78', '#a85a7a'],
];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c: number[]) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export const mixc = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * k)); };
const skyAt = (g: number): [string, string, string] => { const c = Math.max(0, Math.min(6, g)), i = Math.min(5, Math.floor(c)), k = c - i; return [mixc(SKY[i][0], SKY[i + 1][0], k), mixc(SKY[i][1], SKY[i + 1][1], k), mixc(SKY[i][2], SKY[i + 1][2], k)]; };

export const SoftTree: React.FC<{x: number; y: number; s: number; f: number; seed: number; c1: string; c2: string; trunk?: string}> = ({x, y, s, f, seed, c1, c2, trunk = '#8a5a38'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 46 + seed) * 1.3})`}>
    <path d="M-16 0 L-10 -300 L10 -300 L16 0 Z" fill={trunk} />
    <path d="M0 -180 L90 -250 L96 -238 L6 -160 Z" fill={trunk} /><path d="M0 -210 L-80 -280 L-86 -268 L-4 -196 Z" fill={trunk} />
    <circle cx={-110} cy={-330} r={110} fill={c1} /><circle cx={30} cy={-420} r={140} fill={c1} /><circle cx={150} cy={-320} r={110} fill={c1} />
    <circle cx={30} cy={-300} r={120} fill={c2} opacity={0.6} />
  </g>
);
const Cloud: React.FC<{x: number; y: number; s: number; f: number; sp: number; c?: string}> = ({x, y, s, f, sp, c = '#fff'}) => {
  const dx = ((x + f * sp + 400) % (W + 800)) - 400;
  return <g transform={`translate(${dx} ${y}) scale(${s})`} fill={c} opacity={0.92}><ellipse cx={0} cy={0} rx={150} ry={46} /><circle cx={-40} cy={-30} r={52} /><circle cx={30} cy={-46} r={66} /><circle cx={92} cy={-18} r={44} /></g>;
};
const Lamp: React.FC<{x: number; y: number; f: number; a: number; s?: number}> = ({x, y, f, a, s = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-30} r={64 + Math.sin(f / 5 + x) * 4} fill="#ffcf70" opacity={0.2} />
    <path d="M0 0 C-16 -10 -14 -34 0 -54 C14 -34 16 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3.1 + x) * 0.08})`} /><path d="M0 -2 C-7 -8 -6 -22 0 -34 C6 -22 7 -8 0 -2 Z" fill="#fff2c4" />
  </g>
);

// Arena / battlefield / open ground. g = time of day (0..6), nite darkens the trees and hills.
export const SoftArena: React.FC<{g: number; f: number; empty?: boolean; nite?: number}> = ({g, f, nite = 0}) => {
  const [t, m, b] = skyAt(g), k = gradeAt(g);
  const dark = Math.min(1, Math.max(0, (g - 4.5) / 2) + nite * 0.35);
  const hill = mixc('#2a8a86', '#232a58', dark), hill2 = mixc('#3a9a8c', '#2c3a68', dark);
  const t1 = mixc('#3fae52', '#1e5a52', dark), t2 = mixc('#58c060', '#2e6a5a', dark);
  const sand = mixc('#e8cf9a', '#6a4a6a', dark), sand2 = mixc('#f4e0b0', '#8a5a7a', dark), grass = mixc('#4fb858', '#24523e', dark);
  return (
    <g>
      <defs><linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t} /><stop offset="0.55" stopColor={m} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect x={-900} y={-400} width={W + 1800} height={1900} fill="url(#aSky)" />
      {g > 4.6 && <g opacity={Math.min(1, g - 4.6)}><Stars n={60} /></g>}
      <circle cx={960} cy={k.sunY} r={330} fill={k.sun} opacity={0.35} /><circle cx={960} cy={k.sunY} r={80} fill={k.sun} />
      {g < 5 && <><Cloud x={160} y={200} s={1.1} f={f} sp={0.25} /><Cloud x={900} y={140} s={0.8} f={f} sp={0.18} /><Cloud x={1500} y={260} s={1.0} f={f} sp={0.3} /></>}
      <path d="M-100 700 C100 520 300 520 480 640 C620 500 840 520 980 640 C1120 520 1380 520 1500 640 C1640 540 1800 540 2020 700 Z" fill={hill} />
      <path d="M-100 740 C160 620 360 640 560 710 C760 610 1000 640 1200 710 C1400 620 1700 640 2020 740 Z" fill={hill2} />
      {[100, 420, 760, 1160, 1500, 1820].map((x, i) => <SoftTree key={x} x={x} y={720} s={0.55 + (i % 3) * 0.08} f={f} seed={i} c1={i % 2 ? t1 : t2} c2={t1} />)}
      {/* stands: rounded striped canopies on posts */}
      {[{x: 40, fl: 1}, {x: 1500, fl: -1}].map(({x, fl}) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x={30} y={470} width={14} height={250} rx={7} fill="#8a5a38" /><rect x={340} y={470} width={14} height={250} rx={7} fill="#8a5a38" />
          <path d="M0 480 Q192 360 384 480 Z" fill={mixc('#f08a1e', '#6a4a6a', dark)} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 96} 480 Q${i * 96 + 48} 400 ${i * 96 + 96} 480 Z`} fill={i % 2 ? mixc('#fdf0d8', '#8a7a9a', dark) : mixc('#2b9a96', '#2a4a68', dark)} opacity={0.9} />)}
          <line x1={192 + (fl > 0 ? 0 : 0)} y1={398} x2={192} y2={330} stroke="#8a5a38" strokeWidth={6} />
          <path d={`M192 332 Q${192 + 40 * fl} ${340 + Math.sin(f / 9) * 8} ${192 + 80 * fl} ${356 + Math.sin(f / 9) * 5} Q${192 + 40 * fl} ${366} 192 ${382} Z`} fill="#d8323a" />
        </g>
      ))}
      <rect x={-300} y={700} width={W + 600} height={500} fill={grass} />
      <path d="M-300 800 C200 760 700 790 1100 770 C1500 750 1800 780 2200 800 L2200 1100 C1700 1060 700 1080 -300 1110 Z" fill={sand} />
      <path d="M-300 800 C200 760 700 790 1100 770 C1500 750 1800 780 2200 800 L2200 830 C1700 810 700 820 -300 850 Z" fill={sand2} opacity={0.7} />
      {Array.from({length: 18}).map((_, i) => <ellipse key={i} cx={-100 + rnd(i + 2) * 2200} cy={850 + rnd(i + 7) * 220} rx={6 + rnd(i) * 10} ry={3 + rnd(i) * 4} fill="#8a5a30" opacity={0.18} />)}
      {[260, 1660].map((x) => <g key={x}><rect x={x - 6} y={640} width={12} height={170} rx={6} fill="#6a4a30" /><Lamp x={x} y={640} f={f} a={k.lamps} s={1.4} /></g>)}
    </g>
  );
};

export const SoftHall: React.FC<{f: number; dim?: number}> = ({f, dim = 0.5}) => {
  const wall = mixc('#f4dcc0', '#3a2a4a', dim), wall2 = mixc('#e8c8a8', '#2e2240', dim), floor = mixc('#c8885a', '#2a1c34', dim), carpet = mixc('#d8323a', '#6a1a3a', dim), edge = mixc('#f2c23a', '#a88a3a', dim);
  const sky = mixc('#9cc0f0', '#14183a', dim);
  return (
    <g>
      <rect x={-300} y={-300} width={W + 600} height={1600} fill={wall} />
      <rect x={-300} y={690} width={W + 600} height={500} fill={floor} />
      {[250, 610, 970, 1330, 1690].map((x) => <g key={x}><path d={`M${x - 120} 690 L${x - 120} 330 Q${x - 120} 200 ${x} 200 Q${x + 120} 200 ${x + 120} 330 L${x + 120} 690 Z`} fill={wall2} /><path d={`M${x - 96} 690 L${x - 96} 340 Q${x - 96} 232 ${x} 232 Q${x + 96} 232 ${x + 96} 340 L${x + 96} 690 Z`} fill={sky} />{dim > 0.35 && <circle cx={x + 30} cy={330} r={5} fill="#fff" opacity={0.7} />}</g>)}
      {[430, 790, 1150, 1510].map((x) => <g key={x}><rect x={x - 36} y={170} width={72} height={540} rx={30} fill={wall} /><rect x={x - 36} y={170} width={30} height={540} rx={15} fill={wall2} opacity={0.6} /><rect x={x - 46} y={150} width={92} height={36} rx={16} fill={edge} /><rect x={x - 46} y={690} width={92} height={36} rx={16} fill={edge} /></g>)}
      <path d="M560 1100 L740 740 L1180 740 L1360 1100 Z" fill={carpet} /><path d="M560 1100 L740 740 L760 740 L590 1100 Z" fill={edge} opacity={0.8} /><path d="M1360 1100 L1180 740 L1160 740 L1330 1100 Z" fill={edge} opacity={0.8} />
      <path d="M760 690 L760 410 Q760 280 960 280 Q1160 280 1160 410 L1160 690 Z" fill={mixc('#a82028', '#4a1030', dim)} /><circle cx={960} cy={380} r={42} fill={edge} />
      <rect x={720} y={680} width={480} height={40} rx={16} fill={edge} /><rect x={760} y={650} width={400} height={36} rx={16} fill={mixc('#f6d56a', '#b8993a', dim)} />
      {[430, 790, 1150, 1510].map((x, i) => <g key={x}><line x1={x} y1={180} x2={x} y2={300 + (i % 2) * 40} stroke="#d9a020" strokeWidth={3} /><ellipse cx={x} cy={308 + (i % 2) * 40} rx={26} ry={10} fill="#d9a020" /><Lamp x={x} y={302 + (i % 2) * 40} f={f} a={0.4 + dim * 0.6} s={0.8} /></g>)}
      {[330, 1590].map((x) => <g key={x}><ellipse cx={x} cy={1010} rx={70} ry={16} fill="#d9a020" /><Lamp x={x} y={1004} f={f} a={0.5 + dim * 0.5} s={1.1} /></g>)}
    </g>
  );
};

export const SoftGrove: React.FC<{f: number; light?: number}> = ({f, light = 0.5}) => (
  <g>
    <defs><linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1a3a" /><stop offset="0.6" stopColor="#1f3a52" /><stop offset="1" stopColor="#2f5a5a" /></linearGradient></defs>
    <rect x={-900} y={-400} width={W + 1800} height={1900} fill="url(#gSky)" />
    <Stars n={40} />
    <circle cx={1560} cy={170} r={70} fill="#f4efc8" opacity={0.25} /><circle cx={1560} cy={170} r={46} fill="#f4efc8" />
    <path d="M-100 700 C200 560 500 560 800 660 C1100 540 1500 560 2020 700 Z" fill="#1a3a48" />
    {[60, 260, 560, 1360, 1640, 1860].map((x, i) => <SoftTree key={x} x={x} y={760} s={0.9 + (i % 3) * 0.15} f={f} seed={i} c1="#1e4a48" c2="#183a3c" trunk="#3a2a30" />)}
    {/* the banyan: a wide round crown with hanging roots */}
    <g transform="translate(960 780)">
      <path d="M-60 0 C-46 -160 -36 -300 -24 -400 L34 -400 C46 -300 56 -160 74 0 Z" fill="#3a2a30" />
      {[[-250, -460, 190], [-70, -560, 230], [150, -520, 200], [320, -430, 160], [-360, -380, 140], [10, -430, 190]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={i % 2 ? '#1c5a4a' : '#154a3e'} />)}
      {[-300, -210, -120, 150, 240, 330].map((x2, i) => <path key={i} d={`M${x2} -330 C${x2 + 8} -200 ${x2 - 8} -100 ${x2 + Math.sin(f / 30 + i) * 6} -6`} fill="none" stroke="#3a2a30" strokeWidth={10} strokeLinecap="round" />)}
    </g>
    <rect x={-300} y={780} width={W + 600} height={500} fill="#1a4238" />
    <ellipse cx={960} cy={900} rx={700} ry={90} fill="#235a48" opacity={0.7} />
    <g transform="translate(960 840)"><ellipse cx={0} cy={4} rx={190} ry={30} fill="#10281e" opacity={0.6} /><path d="M-100 0 L-80 -50 H80 L100 0 Z" fill="#7a5a4a" /><ellipse cx={0} cy={-52} rx={78} ry={14} fill="#5a3a30" />
      {light > 0 && <><circle cx={0} cy={-90} r={230 * light} fill="#ffcf70" opacity={0.28} /><g transform={`scale(${0.5 + light}) translate(0 ${-52})`}><path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3.1) * 0.08})`} /><path d="M0 -2 C-9 -10 -8 -28 0 -46 C8 -28 9 -10 0 -2 Z" fill="#fff2c4" /></g></>}
    </g>
    {Array.from({length: 14}).map((_, i) => <circle key={i} cx={100 + rnd(i + 1) * 1720 + Math.sin(f / 40 + i) * 20} cy={560 + rnd(i + 5) * 400 + Math.cos(f / 33 + i) * 14} r={3.5} fill="#e8f08a" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 16 + i * 1.9))} />)}
  </g>
);

export const SoftRiver: React.FC<{f: number; dawn?: number}> = ({f, dawn = 0}) => {
  const a = dawn > 0.5;
  return (
    <g>
      <defs><linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a ? '#e8a068' : '#10183a'} /><stop offset="1" stopColor={a ? '#f8d8b0' : '#3a3a78'} /></linearGradient><linearGradient id="rWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a ? '#e0a078' : '#2a3a78'} /><stop offset="1" stopColor={a ? '#a86a5a' : '#10183a'} /></linearGradient></defs>
      <rect x={-900} y={-400} width={W + 1800} height={1700} fill="url(#rSky)" />
      {!a && <><Stars n={60} /><circle cx={1500} cy={170} r={52} fill="#f4efc8" /></>}
      {a && <><circle cx={960} cy={470 - (dawn - 0.5) * 100} r={200} fill="#fff3c4" opacity={0.35} /><circle cx={960} cy={470 - (dawn - 0.5) * 100} r={56} fill="#fff3c4" /></>}
      <path d="M-100 620 C200 520 500 520 800 600 C1100 520 1500 540 2020 620 L2020 680 L-100 680 Z" fill={a ? '#6a5a5a' : '#1a2848'} />
      <rect x={-300} y={640} width={W + 600} height={600} fill="url(#rWater)" />
      {Array.from({length: 24}).map((_, i) => { const y = 690 + rnd(i) * 360, x = -200 + rnd(i + 9) * 2300, w = 90 + rnd(i + 3) * 200; return <path key={i} d={`M${x} ${y} q${w / 4} -10 ${w / 2} 0 t${w / 2} 0`} fill="none" stroke={a ? '#ffe2b0' : '#9ab4e8'} strokeWidth={4} strokeLinecap="round" opacity={0.3 + 0.2 * Math.sin((f + i * 13) / 18)} />; })}
      {[80, 190, 330, 1540, 1680, 1820].map((x, i) => <g key={x} fill="none" stroke={a ? '#5a7a40' : '#1e4a3a'} strokeWidth={10} strokeLinecap="round">{[-24, -8, 10, 26].map((d, j) => <path key={d} d={`M${x + d} 1070 Q${x + d + Math.sin(f / 24 + i + j) * 8} ${940 - j * 20} ${x + d * 2} ${860 - j * 26}`} />)}</g>)}
    </g>
  );
};

export const SoftVoid: React.FC<{f: number}> = ({f}) => (
  <g><defs><radialGradient id="vSoft" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#4a3a78" /><stop offset="1" stopColor="#14102a" /></radialGradient></defs><rect x={-900} y={-400} width={W + 1800} height={1900} fill="url(#vSoft)" /><Stars n={50} />
    <Cloud x={200} y={820} s={1.4} f={f} sp={0.15} c="#6a5a9a" /><Cloud x={1100} y={900} s={1.1} f={f} sp={0.2} c="#5a4a8a" /></g>
);
