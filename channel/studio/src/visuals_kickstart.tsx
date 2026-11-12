// Example cards for the "kickstart problem" video (14): waiting for mood vs starting first.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress, Icon} from './visuals';
import {Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};

// Someone on a sofa watching an empty "Mood" meter.
const WaitingSofa: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#f3effa">
      <svg width={900} height={620}>
        <rect x={80} y={340} width={460} height={150} rx={40} fill="#7c6bd6" /><rect x={60} y={290} width={90} height={200} rx={36} fill="#6a59c4" /><rect x={470} y={290} width={90} height={200} rx={36} fill="#6a59c4" />
        <g transform="translate(300 320)"><circle cx={0} cy={-90} r={44} fill="#c68863" /><rect x={-40} y={-48} width={80} height={90} rx={30} fill="#4da8ff" /></g>
        <rect x={610} y={110} width={90} height={330} rx={26} fill="#fff" stroke="#14182a" strokeWidth={8} />
        <rect x={622} y={420 - 22 - 10 * Math.sin(f / 14)} width={66} height={22 + 10 * Math.sin(f / 14)} rx={12} fill="#e5484d" />
        <Txt x={655} y={80} size={40} w={900}>Mood</Txt>
        <g opacity={interpolate(p, [0.2, 0.6], [0, 1], clamp)}><circle cx={400} cy={150} r={14} fill="#c9c2e8" /><circle cx={440} cy={110} r={22} fill="#c9c2e8" /><rect x={350} y={30} width={200} height={70} rx={35} fill="#c9c2e8" /><Txt x={450} y={78} size={34} w={800}>Abhi nahi...</Txt></g>
        <Txt x={300} y={570} size={42} w={900}>Intezaar...</Txt>
      </svg>
    </Card>
  );
};

// A line chart: flat before the Start flag, then excitement rises after starting.
const ExciteAfterStart: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const pts: [number, number][] = [[110, 440], [260, 440], [400, 440], [500, 430], [620, 330], [740, 210], [830, 130]];
  const n = Math.max(2, Math.ceil(pts.length * p));
  const d = pts.slice(0, n).map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <Card tint="#fff9e6">
      <svg width={900} height={620}>
        <line x1={90} y1={480} x2={850} y2={480} stroke="#14182a" strokeWidth={6} /><line x1={90} y1={90} x2={90} y2={480} stroke="#14182a" strokeWidth={6} />
        <g transform="translate(470 480)"><rect x={-4} y={-250} width={8} height={250} fill="#14182a" /><path d="M4 -250 l 90 24 l -90 24 z" fill="#2a9d8f" /></g>
        <path d={d} stroke="#e8590c" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Txt x={470} y={540} size={36} w={900}>Start</Txt>
        <Txt x={250} y={400} size={34} fill="#5b6275" w={800}>Josh: kam</Txt><Txt x={700} y={110} size={38} w={900} o={interpolate(p, [0.7, 1], [0, 1], clamp)}>Josh: badhta hua</Txt>
      </svg>
    </Card>
  );
};

// A person pushing a car: heavy at first, easy once it rolls.
const PushCar: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const x = interpolate(p, [0, 1], [260, 520], clamp);
  const lean = interpolate(p, [0, 1], [26, 6], clamp);
  return (
    <Card tint="#eaf4ff">
      <svg width={900} height={620}>
        <rect x={40} y={470} width={820} height={18} fill="#9aa3b5" />
        <g transform={`translate(${x} 470)`}>
          <rect x={20} y={-110} width={280} height={70} rx={20} fill="#e5484d" /><path d="M70 -110 L 110 -170 L 230 -170 L 270 -110 Z" fill="#f08a8e" />
          <circle cx={80} cy={-30} r={38} fill="#14182a" transform={`rotate(${f * 8} 80 -30)`} /><circle cx={240} cy={-30} r={38} fill="#14182a" transform={`rotate(${f * 8} 240 -30)`} />
          <circle cx={80} cy={-30} r={14} fill="#c9d1e0" /><circle cx={240} cy={-30} r={14} fill="#c9d1e0" />
          <g transform={`translate(-20 0) rotate(${lean})`}><circle cx={0} cy={-190} r={36} fill="#c68863" /><rect x={-30} y={-154} width={60} height={110} rx={24} fill="#4da8ff" /><line x1={20} y1={-120} x2={56} y2={-100} stroke="#c68863" strokeWidth={16} strokeLinecap="round" /></g>
        </g>
        <Txt x={450} y={560} size={44} w={900}>Pehla dhakka sabse bhaari</Txt>
      </svg>
    </Card>
  );
};

// A mountain-sized task shrinking into a pebble you cannot say no to.
const TinyTaskGate: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const s = interpolate(p, [0, 1], [1, 0.14], clamp);
  return (
    <Card tint="#f0f8f1">
      <svg width={900} height={620}>
        <rect x={40} y={470} width={820} height={18} fill="#b8c4b6" />
        <g transform={`translate(450 470) scale(${s})`}><path d="M-340 0 L -40 -330 L 40 -330 L 340 0 Z" fill="#7d8a97" /><path d="M-70 -280 L -40 -330 L 40 -330 L 70 -280 L 20 -300 L -10 -270 Z" fill="#fff" /></g>
        <Icon x={170} y={470} s={4} c="#14182a" />
        <Txt x={450} y={560} size={44} w={900}>Itna chhota ki mana na ho sake</Txt>
        <Txt x={450} y={110} size={44} w={900} o={interpolate(p, [0, 0.4, 1], [1, 1, 0], clamp)}>Bada kaam</Txt>
        <Txt x={450} y={110} size={44} w={900} o={interpolate(p, [0.6, 1], [0, 1], clamp)}>Bas ek kankad</Txt>
      </svg>
    </Card>
  );
};

// A head with a gear that clicks into place once the work begins.
const BrainClick: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const spin = interpolate(p, [0.2, 0.6], [0, 360], clamp);
  return (
    <Card tint="#fff0f4">
      <svg width={900} height={620}>
        <path d="M250 500 L 250 330 C 130 300, 140 120, 290 100 C 440 80, 560 120, 580 250 C 600 330, 540 380, 540 500 Z" fill="#ffd9c0" stroke="#14182a" strokeWidth={8} />
        <g transform={`translate(400 260) rotate(${spin})`}>{Array.from({length: 8}).map((_, i) => <rect key={i} x={-14} y={-96} width={28} height={36} rx={6} fill="#e8590c" transform={`rotate(${i * 45})`} />)}<circle r={72} fill="#e8590c" /><circle r={30} fill="#ffd9c0" /></g>
        <g transform={`translate(700 200) scale(${pop(f, 22)})`}><rect x={-110} y={-50} width={220} height={100} rx={50} fill="#14182a" /><Txt x={0} y={14} size={40} fill="#fff" w={900}>Click!</Txt></g>
        <Txt x={420} y={570} size={38} w={900}>Shuru karo, mann lagega</Txt>
      </svg>
    </Card>
  );
};

// A blank page; only the first line is typed in.
const FirstLinePage: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const t = typed('Aaj ka pehla vaakya...', f, dur, 10);
  return (
    <Card tint="#f4f7fb">
      <svg width={900} height={620}>
        <rect x={170} y={70} width={560} height={480} rx={20} fill="#fff" stroke="#14182a" strokeWidth={8} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={210} y1={210 + i * 62} x2={690} y2={210 + i * 62} stroke="#e3e8f2" strokeWidth={5} />)}
        <text x={212} y={190} fontSize={40} fontWeight={800} fill="#14182a" fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">{t}</text>
        <rect x={212 + t.length * 20.5} y={150} width={4} height={50} fill="#e8590c" opacity={f % 20 < 12 ? 1 : 0} />
        <Txt x={450} y={600} size={38} w={900}>Bas pehli line</Txt>
      </svg>
    </Card>
  );
};

// A timer starts first; the mood arrives later on a little train.
const TimerThenMood: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const x = interpolate(p, [0.3, 1], [-260, 620], clamp);
  return (
    <Card tint="#eef7ff">
      <svg width={900} height={620}>
        <g transform="translate(220 250)"><circle r={130} fill="#fff" stroke="#14182a" strokeWidth={12} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-112} x2={0} y2={-98} stroke="#14182a" strokeWidth={6} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-90} stroke="#e5484d" strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 6})`} /></g>
        <Txt x={220} y={450} size={42} w={900}>Timer chalu</Txt>
        <rect x={40} y={540} width={820} height={12} fill="#9aa3b5" />
        <g transform={`translate(${x} 470)`}><rect x={0} y={0} width={190} height={60} rx={14} fill="#2a9d8f" /><rect x={20} y={-34} width={70} height={36} rx={8} fill="#2a9d8f" /><circle cx={40} cy={64} r={18} fill="#14182a" /><circle cx={150} cy={64} r={18} fill="#14182a" /><Txt x={96} y={42} size={30} fill="#fff" w={900}>Mood</Txt></g>
        <Txt x={640} y={150} size={40} w={900}>Mood baad mein aayega</Txt>
      </svg>
    </Card>
  );
};

export const KICKSTART_CARDS: Record<string, React.FC<P>> = {
  waiting_sofa: WaitingSofa, excite_after_start: ExciteAfterStart, push_car: PushCar, tiny_task_gate: TinyTaskGate,
  brain_click: BrainClick, first_line_page: FirstLinePage, timer_then_mood: TimerThenMood,
};
