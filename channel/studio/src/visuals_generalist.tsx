// Example cards for the "AI generalist" video (11): one narrow skill vs many small skills, with AI as the helper.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress, Icon} from './visuals';
import {Robot} from './robot';
import {Bubble, Tick, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

// A lone person on a narrow road with one tool, walls on both sides.
const OneToolLane: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#fdf2e9">
      <svg width={900} height={620}>
        <rect x={40} y={70} width={230} height={420} rx={18} fill="#c9b8a6" />
        <rect x={630} y={70} width={230} height={420} rx={18} fill="#c9b8a6" />
        <path d="M300 500 L 420 90 L 480 90 L 600 500 Z" fill="#8b8f99" />
        <path d="M450 480 L 450 110" stroke="#fff" strokeWidth={8} strokeDasharray="26 22" />
        <g transform={`translate(450 ${470 - 240 * p})`}>
          <Icon x={0} y={0} s={3.2 - p * 1.2} c="#14182a" />
          <g transform="translate(46 -26) rotate(30)"><rect x={-5} y={-50} width={10} height={70} rx={4} fill="#8a5a2b" /><rect x={-28} y={-62} width={56} height={26} rx={6} fill="#6b7280" /></g>
        </g>
        <rect x={330} y={530} width={240} height={56} rx={28} fill="#14182a" />
        <Txt x={450} y={569} size={34} fill="#fff" w={800}>Ek hi skill</Txt>
      </svg>
    </Card>
  );
};

// A person at the centre, four small jobs around (design, write, numbers, talk), Bolt helping.
const FourHats: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const hats = [
    {x: 160, y: 130, c: '#ff7ac6', t: 'Design'}, {x: 740, y: 130, c: '#4da8ff', t: 'Likhna'},
    {x: 160, y: 420, c: '#2a9d8f', t: 'Hisaab'}, {x: 740, y: 420, c: '#ffb703', t: 'Bolna'},
  ];
  return (
    <Card tint="#eef6ff">
      <svg width={900} height={620}>
        {hats.map((h, i) => {
          const on = interpolate(p, [i / 5, (i + 1.5) / 5], [0, 1], clamp);
          return (
            <g key={i} opacity={on}>
              <line x1={450} y1={300} x2={h.x} y2={h.y + 30} stroke={h.c} strokeWidth={6} strokeDasharray="10 10" />
              <rect x={h.x - 90} y={h.y - 30} width={180} height={80} rx={40} fill={h.c} />
              <Txt x={h.x} y={h.y + 24} size={36} fill="#fff" w={900}>{h.t}</Txt>
            </g>
          );
        })}
        <Icon x={450} y={330} s={5} c="#14182a" />
        <Robot x={450} y={600} s={0.5} mood="happy" />
      </svg>
    </Card>
  );
};

// A wide bar made of many small skills, with a short deep stem under it (wide plus a little depth).
const WideSkillBar: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const segs = [['Design', '#ff7ac6'], ['Likhna', '#4da8ff'], ['Hisaab', '#2a9d8f'], ['Bolna', '#ffb703']];
  const w = interpolate(p, [0, 0.7], [0, 700], clamp);
  return (
    <Card tint="#f6f3ff">
      <svg width={900} height={620}>
        <g transform="translate(100 120)">
          <clipPath id="wbar"><rect x={0} y={0} width={w} height={130} rx={30} /></clipPath>
          <g clipPath="url(#wbar)">{segs.map(([t, c], i) => (<g key={t}><rect x={i * 175} y={0} width={175} height={130} fill={c} /><Txt x={i * 175 + 87} y={82} size={36} fill="#fff" w={900}>{t}</Txt></g>))}</g>
        </g>
        <rect x={405} y={250} width={90} height={interpolate(p, [0.5, 1], [0, 250], clamp)} rx={14} fill="#14182a" />
        <Txt x={450} y={560} size={44} w={900} o={interpolate(p, [0.8, 1], [0, 1], clamp)}>Phailav + thodi gehraai</Txt>
      </svg>
    </Card>
  );
};

// A basket collecting four small skill tokens one by one.
const SkillBasket: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const toks = [['✏️', 180], ['📝', 330], ['📊', 480], ['🎤', 630]] as const;
  return (
    <Card tint="#fff8e6">
      <svg width={900} height={620}>
        {toks.map(([e, x], i) => {
          const t = interpolate(p, [i / 5, (i + 2) / 5], [0, 1], clamp);
          const y = interpolate(t, [0, 1], [60, 340]);
          return <g key={i} opacity={t > 0 ? 1 : 0}><circle cx={(x + 450) / 2 + (x - 450) * (1 - t) * 0.5} cy={y} r={52} fill="#fff" stroke="#e0b25a" strokeWidth={6} /><Txt x={(x + 450) / 2 + (x - 450) * (1 - t) * 0.5} y={y + 18} size={50}>{e}</Txt></g>;
        })}
        <path d="M200 380 L 700 380 L 640 560 L 260 560 Z" fill="#c98a3b" stroke="#8a5a2b" strokeWidth={8} />
        {[260, 340, 420, 500, 580].map((x) => <line key={x} x1={x} y1={380} x2={x - 20 + 40 * ((x % 80) / 80)} y2={560} stroke="#8a5a2b" strokeWidth={5} />)}
        <Txt x={450} y={605} size={40} w={900}>Thoda-thoda sab</Txt>
      </svg>
    </Card>
  );
};

// Bolt answers "what is my first step?" with the first stair lit.
const BotFirstStep: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#e9f4ff">
      <svg width={900} height={620}>
        <Robot x={170} y={560} s={0.95} mood="calm" talk />
        <Bubble x={60} y={40} w={430} h={130} s={pop(f, 3)}><Txt x={215} y={80} size={38} w={800}>Mujhe ye seekhna hai,</Txt><Txt x={215} y={126} size={38} w={800}>pehla kadam kya?</Txt></Bubble>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={430 + i * 110} y={500 - i * 90} width={110} height={90 + i * 90} fill={i === 0 ? '#ffd400' : '#cfd8e6'} stroke="#14182a" strokeWidth={5} />
        ))}
        <g transform={`translate(${485} ${470 - 20 * Math.abs(Math.sin(f / 6))})`} opacity={p}><Icon x={0} y={0} s={2.4} c="#14182a" /></g>
        <Txt x={485} y={580} size={34} w={900} o={p}>Pehla kadam</Txt>
      </svg>
    </Card>
  );
};

// One problem in the middle, tools from different areas pointing at it.
const ProblemToolkit: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const tools = [{x: 140, y: 140, c: '#ff7ac6', t: 'Design'}, {x: 760, y: 140, c: '#4da8ff', t: 'Likhna'}, {x: 450, y: 520, c: '#2a9d8f', t: 'Hisaab'}];
  return (
    <Card tint="#f0fbf4">
      <svg width={900} height={620}>
        {tools.map((t, i) => {
          const k = interpolate(p, [i / 4, (i + 1.5) / 4], [0, 1], clamp);
          const x = interpolate(k, [0, 1], [t.x, t.x + (450 - t.x) * 0.45]); const y = interpolate(k, [0, 1], [t.y, t.y + (300 - t.y) * 0.45]);
          return <g key={i}><circle cx={x} cy={y} r={70} fill={t.c} /><Txt x={x} y={y + 12} size={32} fill="#fff" w={900}>{t.t}</Txt></g>;
        })}
        <g transform={`translate(450 300) scale(${1 - 0.1 * p})`}><rect x={-100} y={-70} width={200} height={140} rx={24} fill="#fff" stroke="#e5484d" strokeWidth={8} /><Txt x={0} y={22} size={90} fill="#e5484d" w={900}>?</Txt></g>
      </svg>
    </Card>
  );
};

// A path from Start to Finish for one real problem, checkpoints ticking on.
const ProblemStartEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const pts = [[120, 460], [300, 330], [500, 400], [680, 250]];
  return (
    <Card tint="#fef6ec">
      <svg width={900} height={620}>
        <path d="M120 460 C 200 300, 380 450, 500 400 S 640 260, 760 190" stroke="#b9c2d3" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="1 0" />
        {pts.map(([x, y], i) => <Tick key={i} x={x} y={y} r={30} on={interpolate(p, [i / 5 + 0.1, i / 5 + 0.35], [0, 1], clamp)} />)}
        <g transform="translate(120 460)"><rect x={-4} y={-110} width={8} height={110} fill="#14182a" /><path d="M4 -110 l 70 20 l -70 20 z" fill="#2a9d8f" /></g>
        <g transform="translate(760 190)"><rect x={-4} y={-110} width={8} height={110} fill="#14182a" /><path d="M4 -110 l 70 20 l -70 20 z" fill="#ffd400" /></g>
        <Txt x={120} y={530} size={34} w={900}>Shuru</Txt><Txt x={760} y={260} size={34} w={900}>Poora</Txt>
        <Txt x={450} y={590} size={42} w={900}>Ek asli problem, shuru se aakhir</Txt>
      </svg>
    </Card>
  );
};

export const GENERALIST_CARDS: Record<string, React.FC<P>> = {
  one_tool_lane: OneToolLane, four_hats: FourHats, wide_skill_bar: WideSkillBar, skill_basket: SkillBasket,
  bot_first_step: BotFirstStep, problem_toolkit: ProblemToolkit, problem_start_end: ProblemStartEnd,
};
