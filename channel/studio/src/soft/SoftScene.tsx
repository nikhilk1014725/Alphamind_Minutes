import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

// "Soft" flat look sample (owner request 2026-11-13, from a reference screenshot): rounded shapes, pastel van, closed-eye faces, no outlines.
// Own drawing code; characters are the usual Ramayana trio in our own geometry.
const W = 1080, H = 1920;
const P = {
  skyTop: '#7aa6e8', skyMid: '#c9b0e0', skyLow: '#f6c9b8', sun: '#fff0b8',
  hill: '#2a8a86', hill2: '#3a9a8c', tree1: '#3fae52', tree2: '#58c060', tree3: '#2f9a48', trunk: '#8a5a38',
  grass: '#4fb858', grass2: '#3fa24a', path: '#e8cf9a', hair: '#1a1624', saffron: '#f08a1e', saffronDk: '#d4700e',
  red: '#d8323a', redDk: '#a82028', gold: '#f2c23a', yellow: '#f6c81c', blue: '#3a72e8', blueDk: '#2c5cc8',
  tan: '#d9a066', tanDk: '#bf8550', fair: '#e8b080', fairDk: '#cf9468', white: '#ffffff', ink: '#2a1a24',
};

const Cloud: React.FC<{x: number; y: number; s: number; f: number; sp: number}> = ({x, y, s, f, sp}) => {
  const dx = ((x + f * sp + 400) % (W + 800)) - 400;
  return (
    <g transform={`translate(${dx} ${y}) scale(${s})`} fill="#fff" opacity={0.95}>
      <ellipse cx={0} cy={0} rx={150} ry={46} /><circle cx={-40} cy={-30} r={52} /><circle cx={30} cy={-46} r={66} /><circle cx={92} cy={-18} r={44} />
    </g>
  );
};

const Tree: React.FC<{x: number; y: number; s: number; f: number; seed: number; tone?: number}> = ({x, y, s, f, seed, tone = 0}) => {
  const sw = Math.sin(f / 46 + seed) * 1.4;
  const c = [P.tree1, P.tree2, P.tree3][tone % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw} 0 0)`}>
      <path d="M-16 0 L-10 -300 L10 -300 L16 0 Z" fill={P.trunk} />
      <path d="M0 -180 L90 -250 L96 -238 L6 -160 Z" fill={P.trunk} />
      <path d="M0 -210 L-80 -280 L-86 -268 L-4 -196 Z" fill={P.trunk} />
      <circle cx={-110} cy={-330} r={110} fill={c} /><circle cx={30} cy={-420} r={140} fill={c} /><circle cx={150} cy={-320} r={110} fill={c} />
      <circle cx={30} cy={-300} r={120} fill={P.tree3} opacity={0.55} />
      <circle cx={-60} cy={-380} r={60} fill="#fff" opacity={0.08} />
    </g>
  );
};

const Flower: React.FC<{x: number; y: number; s: number; f: number; c: string; seed: number}> = ({x, y, s, f, c, seed}) => {
  const sw = Math.sin(f / 30 + seed) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw} 0 0)`}>
      <path d="M0 0 C-40 -50 -34 -130 0 -150 C34 -130 40 -50 0 0 Z" fill="#2f9a48" /><path d="M0 0 C-80 -30 -96 -90 -60 -120 C-30 -90 -10 -50 0 0 Z" fill="#3fae52" />
      <g transform="translate(20 -120)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-16} rx={9} ry={14} fill={c} transform={`rotate(${a})`} />)}<circle r={7} fill="#fff4a8" /></g>
    </g>
  );
};

// A character. kind: 'laks' | 'sita' | 'ram'. dir: 1 faces right, -1 faces left. (0,0) = centre of the feet, up is negative.
const Person: React.FC<{kind: 'laks' | 'sita' | 'ram'; x: number; y: number; s: number; dir: 1 | -1; f: number; seed: number}> = ({kind, x, y, s, dir, f, seed}) => {
  const bob = Math.sin(f / 24 + seed) * 4, sway = Math.sin(f / 38 + seed) * 1.2;
  const skin = kind === 'ram' ? P.blue : kind === 'sita' ? P.fair : P.tan;
  const skinDk = kind === 'ram' ? P.blueDk : kind === 'sita' ? P.fairDk : P.tanDk;
  const hy = kind === 'sita' ? -628 : -650;                 // head centre
  const fx = dir * 12;                                      // features shifted toward the facing side
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="#1f6a34" opacity={0.28} />
      <g transform={`rotate(${sway} 0 0) translate(0 ${-bob * 0.5})`}>
        {/* legs / lower cloth */}
        {kind === 'sita' ? (
          <g>
            <path d="M-72 -330 C-100 -200 -150 -90 -156 -8 L156 -8 C150 -90 100 -200 72 -330 Z" fill={P.red} />
            <path d="M40 -330 C60 -200 110 -90 156 -8 L90 -8 C70 -100 40 -200 20 -330 Z" fill={P.redDk} opacity={0.55} />
            {Array.from({length: 22}).map((_, i) => <circle key={i} cx={-110 + (i % 6) * 44 + (Math.floor(i / 6) % 2) * 20} cy={-60 - Math.floor(i / 6) * 70} r={4.5} fill={P.gold} />)}
            <rect x={-157} y={-26} width={314} height={22} rx={8} fill={P.gold} opacity={0.9} />
          </g>
        ) : (
          <g>
            <path d={`M-80 -330 C-110 -230 -118 -120 -92 -46 L-8 -46 L0 -150 L8 -46 L92 -46 C118 -120 110 -230 80 -330 Z`} fill={kind === 'ram' ? P.yellow : P.saffron} />
            <path d="M30 -330 C70 -250 80 -140 92 -46 L40 -46 C30 -140 20 -240 10 -330 Z" fill={kind === 'ram' ? '#e2ac10' : P.saffronDk} opacity={0.7} />
            <rect x={-96} y={-70} width={192} height={18} rx={9} fill={P.gold} opacity={0.85} />
            <ellipse cx={-48} cy={-20} rx={40} ry={18} fill={skin} /><ellipse cx={50} cy={-20} rx={40} ry={18} fill={skin} />
            {kind === 'ram' && <><ellipse cx={-52} cy={-20} rx={40} ry={14} fill="#3a8ae8" /><ellipse cx={46} cy={-20} rx={40} ry={14} fill="#3a8ae8" /></>}
          </g>
        )}
        {/* torso */}
        <g transform={`translate(0 ${-bob})`}>
          <path d={kind === 'sita' ? 'M-62 -330 L-70 -520 C-40 -548 40 -548 70 -520 L62 -330 Z' : 'M-70 -330 L-86 -540 C-50 -574 50 -574 86 -540 L70 -330 Z'} fill={skin} />
          <path d={kind === 'sita' ? 'M20 -330 L30 -540 C50 -536 62 -526 70 -520 L62 -330 Z' : 'M26 -330 L40 -570 C64 -566 78 -556 86 -540 L70 -330 Z'} fill={skinDk} opacity={0.5} />
          {kind === 'laks' && <><path d="M-84 -535 L-30 -560 L96 -330 L40 -330 Z" fill={P.saffron} /><path d="M-84 -535 L-70 -548 L-14 -552 L-40 -540 Z" fill="#f4b04a" /></>}
          {kind === 'sita' && <><path d="M-70 -520 C-30 -540 40 -540 70 -520 L70 -420 C20 -440 -30 -440 -70 -420 Z" fill={P.red} /><path d="M-66 -522 L40 -330 L100 -330 L8 -540 Z" fill={P.redDk} /><rect x={-64} y={-345} width={128} height={20} rx={8} fill={P.gold} /></>}
          {kind === 'ram' && <path d="M-60 -540 C-30 -420 30 -420 60 -540" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />}
          {(kind === 'laks' || kind === 'ram') && <g><rect x={-86} y={-346} width={172} height={32} rx={14} fill={kind === 'ram' ? '#c0272d' : P.redDk} /><circle cx={0} cy={-330} r={16} fill={P.gold} /></g>}
          {kind === 'laks' && <>{[-52, -34, -16, 2, 20].map((dx, i) => <circle key={dx} cx={dx - 20 + i * 2} cy={-520 + i * 12} r={4} fill={P.gold} />)}</>}
          {/* arms */}
          <path d="M-84 -540 C-120 -470 -126 -400 -110 -330 C-96 -326 -84 -330 -82 -338 C-86 -400 -80 -470 -64 -520 Z" fill={skin} />
          <circle cx={-98} cy={-326} r={24} fill={skin} />
          <path d="M84 -540 C118 -480 126 -420 124 -370 C110 -362 98 -366 94 -376 C96 -420 90 -480 70 -520 Z" fill={skin} />
          <circle cx={108} cy={-366} r={22} fill={skin} />
          {kind !== 'sita' && <g><path d="M-120 -330 C-190 -460 -190 -690 -120 -800" fill="none" stroke="#c9a070" strokeWidth={9} strokeLinecap="round" /><line x1={-120} y1={-800} x2={-120} y2={-330} stroke="#f2e2c0" strokeWidth={3} opacity={0.8} /></g>}
          {[-100, 118].map((ax, i) => <rect key={ax} x={ax - 16} y={i ? -470 : -480} width={32} height={14} rx={7} fill={P.gold} />)}
        </g>
        {/* neck + head */}
        <g transform={`translate(0 ${-bob * 1.3})`}>
          <rect x={-20} y={hy + 40} width={40} height={kind === 'sita' ? 84 : 64} rx={14} fill={skinDk} />
          {/* hair behind */}
          {kind !== 'ram' ? <path d={`M${-70} ${hy - 20} C-90 ${hy + 90} -70 ${hy + 160} -30 ${hy + 150} L40 ${hy + 90} Z`} fill={P.hair} /> : <path d={`M${-66} ${hy - 10} C-96 ${hy + 100} -70 ${hy + 180} -20 ${hy + 150} Z`} fill={P.hair} />}
          <ellipse cx={0} cy={hy} rx={60} ry={72} fill={skin} />
          <ellipse cx={34} cy={hy + 8} rx={26} ry={58} fill={skinDk} opacity={0.35} />
          {/* ear + jewel */}
          <ellipse cx={-56} cy={hy + 6} rx={11} ry={17} fill={skin} /><circle cx={-58} cy={hy + 30} r={7} fill={P.gold} />
          {/* face: closed eyes as arcs, tiny nose, small smile */}
          <path d={`M${fx - 38} ${hy - 4} q16 12 32 0`} fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
          <path d={`M${fx + 12} ${hy - 4} q16 12 32 0`} fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
          <path d={`M${fx - 40} ${hy - 24} q18 -10 34 0 M${fx + 10} ${hy - 24} q18 -10 34 0`} fill="none" stroke={P.hair} strokeWidth={5} strokeLinecap="round" />
          <path d={`M${fx + 24} ${hy + 6} q8 18 -6 24`} fill="none" stroke={skinDk} strokeWidth={5} strokeLinecap="round" />
          <path d={`M${fx - 12} ${hy + 44} q14 10 28 0`} fill="none" stroke={kind === 'sita' ? '#c8504a' : '#9a3a30'} strokeWidth={5} strokeLinecap="round" />
          <circle cx={fx + 6} cy={hy - 38} r={6} fill={P.red} />
          {/* hair top + bun / crown */}
          {kind === 'ram' ? (
            <g><path d={`M-62 ${hy - 20} C-60 ${hy - 90} 60 ${hy - 90} 62 ${hy - 20} C30 ${hy - 50} -30 ${hy - 50} -62 ${hy - 20} Z`} fill={P.hair} />
              <path d={`M-50 ${hy - 50} L-30 ${hy - 150} L0 ${hy - 210} L30 ${hy - 150} L50 ${hy - 50} Z`} fill={P.gold} /><path d={`M-50 ${hy - 50} L-30 ${hy - 150} L-20 ${hy - 150} L-34 ${hy - 50} Z`} fill="#fff" opacity={0.25} /><circle cx={0} cy={hy - 100} r={10} fill={P.red} /></g>
          ) : (
            <g><path d={`M-62 ${hy - 14} C-60 ${hy - 86} 62 ${hy - 86} 62 ${hy - 14} C30 ${hy - 44} -30 ${hy - 44} -62 ${hy - 14} Z`} fill={P.hair} />
              <circle cx={kind === 'sita' ? -10 : 0} cy={hy - 100} r={38} fill={P.hair} />
              <path d={`M-62 ${hy - 40} L-10 ${hy - 56} L40 ${hy - 40}`} fill="none" stroke={P.gold} strokeWidth={6} strokeLinecap="round" />
              {[-40, -18, 6, 28].map((dx) => <circle key={dx} cx={dx} cy={hy - 50 - Math.abs(dx) * 0.05} r={5} fill="#fff" />)}</g>
          )}
        </g>
      </g>
    </g>
  );
};

export const SoftScene: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.07], {easing: Easing.bezier(0.4, 0, 0.3, 1)});
  return (
    <AbsoluteFill style={{background: P.skyLow}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.skyTop} /><stop offset="0.5" stopColor={P.skyMid} /><stop offset="1" stopColor={P.skyLow} /></linearGradient>
          <radialGradient id="sunS"><stop offset="0" stopColor={P.sun} stopOpacity="0.95" /><stop offset="1" stopColor={P.sun} stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#skyS)" />
        <g transform={`translate(${W / 2} ${H / 2 + 200}) scale(${push}) translate(${-W / 2} ${-H / 2 - 200})`}>
          <circle cx={560} cy={880} r={460 + Math.sin(f / 30) * 10} fill="url(#sunS)" />
          <Cloud x={120} y={260} s={1.0} f={f} sp={0.3} /><Cloud x={-80} y={460} s={0.7} f={f} sp={0.18} /><Cloud x={640} y={180} s={0.8} f={f} sp={0.22} />
          {/* far bushes */}
          <path d="M-40 1180 C60 1010 200 1000 300 1090 C400 980 560 1000 640 1080 C760 990 900 1010 1120 1180 Z" fill={P.hill} />
          <path d="M-40 1220 C120 1090 260 1110 380 1170 C520 1070 700 1090 800 1170 C920 1100 1040 1120 1120 1220 Z" fill={P.hill2} />
          <Tree x={190} y={1190} s={1.2} f={f} seed={1} tone={0} /><Tree x={880} y={1180} s={1.25} f={f} seed={2} tone={1} />
          <Tree x={560} y={1170} s={0.8} f={f} seed={3} tone={2} /><Tree x={20} y={1200} s={0.9} f={f} seed={4} tone={1} /><Tree x={1060} y={1210} s={0.95} f={f} seed={5} tone={0} />
          {/* sparkles in the trees */}
          {Array.from({length: 16}).map((_, i) => { const x = 60 + ((i * 197) % 960), y = 520 + ((i * 131) % 460); const o = 0.2 + 0.8 * Math.abs(Math.sin(f / 18 + i * 1.7)); return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#fff" opacity={o} />; })}
          {/* ground */}
          <rect x={-40} y={1180} width={W + 80} height={H} fill={P.grass} />
          <path d="M-40 1330 C200 1290 500 1320 760 1300 C900 1290 1000 1310 1120 1330 L1120 1640 C800 1600 300 1620 -40 1650 Z" fill={P.path} />
          <path d="M-40 1330 C200 1290 500 1320 760 1300 C900 1290 1000 1310 1120 1330 L1120 1360 C800 1340 300 1340 -40 1370 Z" fill="#f4e0b0" opacity={0.7} />
          <path d="M-40 1640 C300 1610 800 1590 1120 1630 L1120 H-40 Z" fill={P.grass2} />
          <Person kind="laks" x={270} y={1610} s={0.8} dir={1} f={f} seed={1} />
          <Person kind="sita" x={575} y={1590} s={0.7} dir={-1} f={f} seed={2} />
          <Person kind="ram" x={850} y={1610} s={0.8} dir={-1} f={f} seed={3} />
          {/* foreground flowers */}
          <Flower x={80} y={1900} s={1.3} f={f} c="#f4c0d8" seed={1} /><Flower x={300} y={1930} s={1.1} f={f} c="#fff" seed={2} /><Flower x={540} y={1910} s={1.4} f={f} c="#f8d048" seed={3} />
          <Flower x={780} y={1930} s={1.15} f={f} c="#f4a0b8" seed={4} /><Flower x={990} y={1900} s={1.3} f={f} c="#fff" seed={5} /><Flower x={140} y={1790} s={0.8} f={f} c="#f8d048" seed={6} /><Flower x={940} y={1800} s={0.8} f={f} c="#f4c0d8" seed={7} />
          {/* drifting petals */}
          {Array.from({length: 12}).map((_, i) => { const a = ((f * (0.4 + (i % 4) * 0.12) + i * 170) % 1500); const x = (i * 163 + a * 0.45) % (W + 100) - 30, y = -40 + a * 1.3; return <ellipse key={i} cx={x} cy={y % 1700} rx={9} ry={5} fill={['#f8c0d8', '#fff', '#f8e080'][i % 3]} opacity={0.85} transform={`rotate(${a * 0.8} ${x} ${y % 1700})`} />; })}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, right: 60, bottom: 80, textAlign: 'center'}}>
        <span style={{font: '700 40px/1.3 Georgia, serif', color: '#fff', textShadow: '0 3px 0 rgba(40,20,50,0.6)', background: 'rgba(40,20,60,0.35)', padding: '8px 22px', borderRadius: 18}}>{f < 140 ? 'Deep in the forest, the three walked on.' : 'Rama ahead, Sita between, Lakshman behind.'}</span>
      </div>
    </AbsoluteFill>
  );
};
