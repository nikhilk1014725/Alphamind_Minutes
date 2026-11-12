// Example cards for the "one big business vs many small ones" video (13): a tower vs small stalls, copied models, cheap mistakes.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Robot} from './robot';
import {Bubble, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

// Left: one tall tower. Right: a row of small tea stalls.
const TowerVsStalls: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#eef6ff">
      <svg width={900} height={620}>
        <rect x={40} y={500} width={820} height={20} fill="#9aa3b5" />
        <rect x={90} y={500 - 380 * p} width={150} height={380 * p} fill="#4b6cb7" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={110 + (i % 2) * 60} y={470 - i * 44} width={32} height={26} fill="#dbe6ff" opacity={p > i / 9 ? 1 : 0} />)}
        <Txt x={165} y={570} size={38} w={900}>Ek bada</Txt>
        {Array.from({length: 5}).map((_, i) => {
          const on = interpolate(p, [i / 6 + 0.1, i / 6 + 0.4], [0, 1], clamp);
          return <g key={i} transform={`translate(${350 + (i % 3) * 170} ${i < 3 ? 330 : 140 + 20}) scale(${on})`} opacity={on}><rect x={0} y={60} width={120} height={90} fill="#ffe3b3" /><path d="M-10 60 L 60 10 L 130 60 Z" fill="#e8590c" /><rect x={46} y={100} width={28} height={50} fill="#8a5a2b" /></g>;
        })}
        <Txt x={610} y={570} size={38} w={900}>Kai chhote</Txt>
      </svg>
    </Card>
  );
};

// A tower being built brick by brick with a long clock, and a risk flag.
const TowerBuilding: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#fff7ea">
      <svg width={900} height={620}>
        <rect x={60} y={520} width={780} height={20} fill="#9aa3b5" />
        <rect x={250} y={520 - 400 * p} width={170} height={400 * p} fill="#c6894a" />
        <g transform={`translate(${250} ${110 + (1 - p) * 400})`}><rect x={0} y={-60} width={14} height={60} fill="#14182a" /><rect x={0} y={-60} width={230} height={12} fill="#e5484d" /><line x1={210} y1={-48} x2={210} y2={0} stroke="#14182a" strokeWidth={4} /><rect x={190} y={0} width={40} height={30} fill="#8a5a2b" /></g>
        <g transform="translate(640 200)"><circle r={110} fill="#fff" stroke="#14182a" strokeWidth={12} /><line x1={0} y1={0} x2={0} y2={-80} stroke="#14182a" strokeWidth={9} strokeLinecap="round" transform={`rotate(${f * 6})`} /><line x1={0} y1={0} x2={0} y2={-52} stroke="#e5484d" strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 0.5})`} /></g>
        <Txt x={640} y={380} size={40} w={900}>Saalon ka kaam</Txt>
        <g transform={`translate(640 460) scale(${pop(f, 14)})`}><rect x={-4} y={-50} width={8} height={90} fill="#14182a" /><path d="M4 -50 l 90 22 l -90 22 z" fill="#e5484d" /></g>
      </svg>
    </Card>
  );
};

// A tea stall in one lane, the same stall appearing in a second lane (copy what already works).
const ThelaCopy: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const Stall: React.FC<{x: number; o?: number}> = ({x, o = 1}) => (
    <g transform={`translate(${x} 260)`} opacity={o}>
      <rect x={0} y={80} width={190} height={110} fill="#ffe3b3" stroke="#8a5a2b" strokeWidth={5} />
      <path d="M-14 80 L 95 10 L 204 80 Z" fill="#e8590c" />
      <rect x={72} y={130} width={46} height={60} fill="#8a5a2b" />
      <rect x={20} y={100} width={34} height={26} rx={6} fill="#fff" /><rect x={138} y={100} width={34} height={26} rx={6} fill="#fff" />
    </g>
  );
  return (
    <Card tint="#fdf3e3">
      <svg width={900} height={620}>
        <rect x={40} y={450} width={340} height={50} rx={14} fill="#9aa3b5" /><rect x={520} y={450} width={340} height={50} rx={14} fill="#9aa3b5" />
        <Txt x={210} y={555} size={34} w={900}>Mohalla A</Txt><Txt x={690} y={555} size={34} w={900}>Mohalla B</Txt>
        <Stall x={115} /><Stall x={595} o={interpolate(p, [0.4, 0.8], [0, 1], clamp)} />
        <path d="M330 300 L 540 300" stroke="#14182a" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 16" opacity={interpolate(p, [0.2, 0.5], [0, 1], clamp)} />
        <Txt x={450} y={110} size={44} w={900}>Jo chal raha hai, dohraiye</Txt>
      </svg>
    </Card>
  );
};

// A small wobble is cheap to fix; a big crash is not.
const CheapMistake: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#f2f8f0">
      <svg width={900} height={620}>
        <rect x={40} y={500} width={820} height={20} fill="#9aa3b5" />
        <g transform={`translate(210 500) rotate(${6 * Math.sin(f / 4)})`}><rect x={-60} y={-110} width={120} height={110} fill="#ffe3b3" stroke="#8a5a2b" strokeWidth={5} /><path d="M-74 -110 L 0 -170 L 74 -110 Z" fill="#e8590c" /></g>
        <g transform={`translate(620 500) rotate(${interpolate(p, [0.3, 1], [0, 44], clamp)})`}><rect x={-55} y={-270} width={110} height={270} fill="#4b6cb7" /></g>
        <g opacity={interpolate(p, [0.6, 1], [0, 1], clamp)}><circle cx={690} cy={470} r={22} fill="#9aa3b5" /><circle cx={760} cy={480} r={30} fill="#9aa3b5" /></g>
        <Txt x={210} y={575} size={38} w={900}>Chhoti galti: sasti</Txt><Txt x={680} y={575} size={38} w={900}>Badi galti: mehengi</Txt>
      </svg>
    </Card>
  );
};

// A row of lit windows; one goes dark but the rest keep glowing.
const OneGoesDark: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#111a33">
      <svg width={900} height={620}>
        {Array.from({length: 10}).map((_, i) => {
          const dark = i === 3 && p > 0.5;
          const glow = 0.8 + 0.2 * Math.sin(f / 6 + i);
          return <g key={i}><rect x={50 + (i % 5) * 160} y={110 + Math.floor(i / 5) * 190} width={130} height={150} rx={14} fill={dark ? '#2a3350' : '#ffd400'} opacity={dark ? 1 : glow} /><rect x={110 + (i % 5) * 160} y={110 + Math.floor(i / 5) * 190} width={10} height={150} fill="#111a33" /></g>;
        })}
        <Txt x={450} y={560} size={44} fill="#fff" w={900}>Ek band ho, baaki chalte rahein</Txt>
      </svg>
    </Card>
  );
};

// Bolt quickly drafts the first version: a menu board and a poster.
const BotFirstDraft: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#e9f5ff">
      <svg width={900} height={620}>
        <Robot x={170} y={560} s={0.95} mood="happy" talk />
        <g transform={`translate(470 90) scale(${pop(f, 4)})`}><rect width={190} height={250} rx={14} fill="#fff" stroke="#14182a" strokeWidth={6} /><rect x={20} y={24} width={150} height={16} rx={8} fill="#e8590c" />{[0, 1, 2, 3].map((i) => <rect key={i} x={20} y={70 + i * 40} width={110 + (i % 2) * 30} height={12} rx={6} fill="#c0c6d4" />)}</g>
        <g transform={`translate(700 130) scale(${pop(f, 12)})`}><rect width={150} height={210} rx={14} fill="#ffd400" stroke="#14182a" strokeWidth={6} /><circle cx={75} cy={80} r={40} fill="#e8590c" /><rect x={25} y={150} width={100} height={14} rx={7} fill="#14182a" /></g>
        <Txt x={560} y={440} size={44} w={900} o={p}>Pehla version: jaldi</Txt>
        <Txt x={560} y={500} size={34} fill="#5b6275" w={800} o={p}>Menu, poster, sandesh</Txt>
      </svg>
    </Card>
  );
};

// A map with a pin: take the idea and change it for your own neighbourhood.
const LocalTwistMap: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#eaf6ee">
      <svg width={900} height={620}>
        <rect x={60} y={80} width={780} height={440} rx={24} fill="#d9eed6" />
        <path d="M60 300 L 840 260" stroke="#fff" strokeWidth={34} /><path d="M420 80 L 470 520" stroke="#fff" strokeWidth={34} />
        <rect x={150} y={140} width={110} height={90} rx={10} fill="#bfe0bb" /><rect x={560} y={330} width={150} height={100} rx={10} fill="#bfe0bb" />
        <g transform={`translate(${470} ${250 - 40 * Math.abs(Math.sin(f / 7))}) scale(${pop(f, 6)})`}><path d="M0 0 C -60 -70, -50 -130, 0 -130 C 50 -130, 60 -70, 0 0 Z" fill="#e5484d" /><circle cx={0} cy={-88} r={20} fill="#fff" /></g>
        <rect x={110} y={540} width={680} height={56} rx={28} fill="#14182a" opacity={p} /><Txt x={450} y={578} size={30} fill="#fff" w={800} o={p}>Apne mohalle ke hisaab se badlo</Txt>
      </svg>
    </Card>
  );
};

export const TENBIZ_CARDS: Record<string, React.FC<P>> = {
  tower_vs_stalls: TowerVsStalls, tower_building: TowerBuilding, thela_copy: ThelaCopy, cheap_mistake: CheapMistake,
  one_goes_dark: OneGoesDark, bot_first_draft: BotFirstDraft, local_twist_map: LocalTwistMap,
};
