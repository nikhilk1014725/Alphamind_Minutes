// Example cards for "five levels from zero to AI-skilled" (video 15). Bolt appears on every card: the lines are about AI.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress, Icon} from './visuals';
import {Robot} from './robot';
import {Bubble, Tick, Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};

// Five stairs, Bolt on the first step.
const StairFive: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const cols = ['#9bd1ff', '#6fb8f5', '#4da8ff', '#2f8fe8', '#1b6fc4'];
  return (
    <Card tint="#eaf4ff">
      <svg width={900} height={620}>
        {cols.map((c, i) => {
          const on = interpolate(p, [i / 6, i / 6 + 0.3], [0, 1], clamp);
          return <g key={i} opacity={on}><rect x={330 + i * 110} y={510 - i * 80} width={110} height={80 + i * 80} fill={c} stroke="#14182a" strokeWidth={5} /></g>;
        })}
        <Robot x={190} y={560} s={0.75} mood="happy" />
        <Txt x={440} y={590} size={38} w={900}>Level 1</Txt>
        <Txt x={770} y={150} size={38} w={900}>Level 5</Txt>
      </svg>
    </Card>
  );
};

// Level one: play. Bolt and sparkles around a chat box.
const LvlPlay: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff6e5">
      <svg width={900} height={620}>
        <Robot x={200} y={560} s={0.9} mood="happy" talk />
        <rect x={400} y={120} width={400} height={300} rx={30} fill="#fff" stroke="#14182a" strokeWidth={8} />
        <rect x={430} y={160} width={230} height={50} rx={25} fill="#dbe6ff" /><rect x={540} y={230} width={230} height={50} rx={25} fill="#ffe6a7" /><rect x={430} y={300} width={180} height={50} rx={25} fill="#dbe6ff" />
        {[[760, 100], [430, 90], [820, 330], [380, 400]].map(([x, y], i) => <Txt key={i} x={x} y={y + 6 * Math.sin(f / 5 + i)} size={46 + (i % 2) * 14}>✨</Txt>)}
        <Txt x={600} y={520} size={46} w={900}>Level ek: khelo, dekho</Txt>
      </svg>
    </Card>
  );
};

// Level two: understand. Bolt with an open panel showing gears turning.
const LvlUnderstand: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const Gear: React.FC<{x: number; y: number; r: number; d: number; c: string}> = ({x, y, r, d, c}) => (
    <g transform={`translate(${x} ${y}) rotate(${f * 3 * d})`}>{Array.from({length: 8}).map((_, i) => <rect key={i} x={-r * 0.14} y={-r * 1.28} width={r * 0.28} height={r * 0.4} rx={4} fill={c} transform={`rotate(${i * 45})`} />)}<circle r={r} fill={c} /><circle r={r * 0.4} fill="#fff" /></g>
  );
  return (
    <Card tint="#eef0ff">
      <svg width={900} height={620}>
        <Robot x={200} y={560} s={0.9} mood="think" />
        <rect x={400} y={100} width={430} height={360} rx={28} fill="#fff" stroke="#14182a" strokeWidth={8} />
        <Gear x={540} y={250} r={70} d={1} c="#5b6ee1" /><Gear x={690} y={330} r={50} d={-1.4} c="#e8590c" /><Gear x={700} y={180} r={34} d={1.8} c="#2a9d8f" />
        <Txt x={610} y={530} size={44} w={900}>Level do: samjho</Txt>
      </svg>
    </Card>
  );
};

// Level three: ask well. A vague prompt gets a better, clearer one.
const LvlPrompt: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const good = typed('Mera naam Riya. Mujhe paanch line mein samjhao, aasan bhasha mein.', f, dur, 14);
  return (
    <Card tint="#f0f6ff">
      <svg width={900} height={620}>
        <Robot x={150} y={590} s={0.6} mood="calm" />
        <rect x={290} y={80} width={560} height={110} rx={26} fill="#f1f3f8" stroke="#aab2c4" strokeWidth={6} /><Txt x={570} y={150} size={40} fill="#7a8396" w={800}>"Kuch batao"</Txt>
        <Cross2 x={830} y={80} on={interpolate(p, [0.2, 0.4], [0, 1], clamp)} />
        <rect x={290} y={250} width={560} height={230} rx={26} fill="#fff" stroke="#2a9d8f" strokeWidth={8} />
        <foreignObject x={312} y={268} width={516} height={200}><div style={{fontSize: 38, fontWeight: 800, color: '#14182a', fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif', lineHeight: 1.25}}>{good}</div></foreignObject>
        <Tick x={830} y={250} r={30} on={interpolate(p, [0.8, 1], [0, 1], clamp)} />
        <Txt x={570} y={565} size={38} w={900}>Level teen: sahi sawaal</Txt>
      </svg>
    </Card>
  );
};
const Cross2: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => (
  <g transform={`translate(${x} ${y}) scale(${on})`}><circle r={28} fill="#e5484d" /><path d="M-11 -11 L 11 11 M 11 -11 L -11 11" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>
);

// Level four: pictures, sound and video made with AI.
const LvlMedia: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const tiles = [{x: 90, c: '#ff7ac6', t: 'Tasveer'}, {x: 350, c: '#4da8ff', t: 'Awaaz'}, {x: 610, c: '#ffb703', t: 'Video'}];
  return (
    <Card tint="#fdf0fa">
      <svg width={900} height={620}>
        {tiles.map((t, i) => (
          <g key={i} transform={`translate(${t.x} ${130 + 40 * (1 - interpolate(p, [i / 4, i / 4 + 0.4], [0, 1], clamp))})`} opacity={interpolate(p, [i / 4, i / 4 + 0.3], [0, 1], clamp)}>
            <rect width={200} height={240} rx={24} fill={t.c} />
            {i === 0 && <><circle cx={100} cy={72} r={24} fill="#fff" /><path d="M24 190 L 80 132 L 126 168 L 156 146 L 188 190 Z" fill="#fff" /></>}
            {i === 1 && [0, 1, 2, 3, 4].map((k) => <rect key={k} x={30 + k * 32} y={120 - 40 * Math.abs(Math.sin(f / 5 + k))} width={18} height={20 + 80 * Math.abs(Math.sin(f / 5 + k))} rx={8} fill="#fff" />)}
            {i === 2 && <path d="M75 70 L 75 170 L 155 120 Z" fill="#fff" />}
            <Txt x={100} y={226} size={34} fill="#fff" w={900}>{t.t}</Txt>
          </g>
        ))}
        <Robot x={790} y={610} s={0.5} mood="happy" />
        <Txt x={90} y={470} size={42} anchor="start" w={900}>Level chaar: banaiye</Txt>
      </svg>
    </Card>
  );
};

// Level five: build your own small helper from blocks.
const LvlBuild: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const blocks = [['#4da8ff', 330, 440], ['#ffb703', 450, 440], ['#2a9d8f', 390, 340]] as const;
  return (
    <Card tint="#eefaf3">
      <svg width={900} height={620}>
        {blocks.map(([c, x, y], i) => {
          const on = interpolate(p, [i / 4, i / 4 + 0.35], [0, 1], clamp);
          return <rect key={i} x={x} y={y - 80 * (1 - on)} width={110} height={90} rx={14} fill={c} opacity={on} stroke="#14182a" strokeWidth={5} />;
        })}
        <g transform={`translate(${440} ${260 - 80 * (1 - interpolate(p, [0.6, 1], [0, 1], clamp))})`} opacity={interpolate(p, [0.6, 1], [0, 1], clamp)}><Robot x={0} y={80} s={0.3} mood="happy" /></g>
        <g transform={`translate(660 330) rotate(${-25 + 10 * Math.sin(f / 6)})`}><rect x={-8} y={-80} width={16} height={130} rx={6} fill="#8a5a2b" /><rect x={-40} y={-100} width={80} height={36} rx={8} fill="#6b7280" /></g>
        <Txt x={450} y={560} size={44} w={900}>Level paanch: banao</Txt>
      </svg>
    </Card>
  );
};

// "You are here": a pin on the stairs.
const YouAreHere: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#fff8e8">
      <svg width={900} height={620}>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={110 + i * 130} y={470 - i * 70} width={130} height={70 + i * 70} fill={i === 2 ? '#ffd400' : '#cfd8e6'} stroke="#14182a" strokeWidth={5} />)}
        <g transform={`translate(${110 + 2 * 130 + 65} ${470 - 2 * 70 - 20 - 14 * Math.abs(Math.sin(f / 6))}) scale(${pop(f, 6)})`}><path d="M0 0 C -50 -60, -44 -110, 0 -110 C 44 -110, 50 -60, 0 0 Z" fill="#e5484d" /><circle cx={0} cy={-72} r={16} fill="#fff" /></g>
        <Robot x={110} y={560} s={0.55} mood="calm" />
        <rect x={500} y={90} width={300} height={70} rx={35} fill="#14182a" opacity={p} /><Txt x={650} y={138} size={38} fill="#fff" w={900} o={p}>Aap yahan hain</Txt>
        <Txt x={450} y={590} size={40} w={900} o={p}>Bas agla level chuniye</Txt>
      </svg>
    </Card>
  );
};

export const LEVELS_CARDS: Record<string, React.FC<P>> = {
  stair_five: StairFive, lvl_play: LvlPlay, lvl_understand: LvlUnderstand, lvl_prompt: LvlPrompt,
  lvl_media: LvlMedia, lvl_build: LvlBuild, you_are_here: YouAreHere,
};
