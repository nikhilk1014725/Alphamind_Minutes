// Example cards about money and niche businesses (video 06) and the week recap posters (video 07).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const Dot: React.FC<{x: number; y: number; c: string; r?: number}> = ({x, y, c, r = 9}) => <circle cx={x} cy={y} r={r} fill={c} />;

const EightHundredGrid: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const n = Math.round(160 * p);
  return (
    <Card tint="#eef9f1">
      <svg width={900} height={620}>
        {Array.from({length: 160}).map((_, i) => <Dot key={i} x={78 + (i % 20) * 38} y={90 + Math.floor(i / 20) * 46} c={i < n ? '#2a9d8f' : '#d3dcec'} />)}
        <Txt x={450} y={560} size={60} fill="#14182a" w={900}>Sirf 800 sahi log</Txt>
      </svg>
    </Card>
  );
};

const RupeeStream: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff8e1">
      <svg width={900} height={620}>
        <path d="M250 330 h 400 l -40 220 h -320 z" fill="#a7d8f5" opacity={0.7} stroke="#475569" strokeWidth={8} />
        {Array.from({length: 7}).map((_, i) => <circle key={i} cx={330 + (i % 4) * 80} cy={510 - Math.floor(i / 4) * 40} r={30} fill="#ffd400" stroke="#e09f00" strokeWidth={6} />)}
        {Array.from({length: 5}).map((_, i) => { const y = ((f * 5 + i * 80) % 300); return <circle key={i} cx={300 + i * 75} cy={20 + y} r={26} fill="#ffd400" stroke="#e09f00" strokeWidth={6} opacity={y > 250 ? 0 : 1} />; })}
        <Txt x={450} y={600} size={54} fill="#14182a" w={900}>{show.label ?? '₹1,000 / mahina'}</Txt>
      </svg>
    </Card>
  );
};

const LakhStack: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const v = interpolate(p, [0, 1], [show.from ?? 0, show.to ?? 800000], clamp);
  return (
    <Card tint="#e9f7ef">
      <svg width={900} height={620}>
        {Array.from({length: 8}).map((_, i) => {
          const on = interpolate(p, [i / 9, (i + 1) / 9], [0, 1], clamp);
          return <g key={i} transform={`translate(${170 + (i % 4) * 150} ${420 - Math.floor(i / 4) * 90 - (1 - on) * 80})`} opacity={on}><rect width={130} height={72} rx={10} fill="#52b788" stroke="#1b4332" strokeWidth={5} /><circle cx={65} cy={36} r={20} fill="#d8f3dc" /></g>;
        })}
        <Txt x={450} y={170} size={120} w={900}>{inr(v)}</Txt>
        <Txt x={450} y={250} size={46} fill="#1b4332" w={800}>{show.suffix ?? '/ mahina'}</Txt>
      </svg>
    </Card>
  );
};

const YearCrore: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const v = interpolate(p, [0, 1], [0, show.to ?? 9600000], clamp);
  return (
    <Card tint="#f0f6ff">
      <svg width={900} height={620}>
        {Array.from({length: 12}).map((_, i) => {
          const on = interpolate(p, [i / 13, (i + 1) / 13], [0, 1], clamp);
          return <g key={i} transform={`translate(${80 + (i % 6) * 130} ${90 + Math.floor(i / 6) * 100})`}><rect width={110} height={80} rx={12} fill={on > 0.5 ? '#3b82f6' : '#d3dcec'} /><Txt x={55} y={52} size={30} fill="#fff" w={800}>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</Txt></g>;
        })}
        <Txt x={450} y={440} size={110} w={900}>{inr(v)}</Txt>
        <Txt x={450} y={520} size={46} fill="#1e3a8a" w={800}>saal bhar mein</Txt>
      </svg>
    </Card>
  );
};

const PleaseAll: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const cols = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5', '#f77f00'];
  return (
    <Card tint="#f8f0ff">
      <svg width={900} height={620}>
        {Array.from({length: 18}).map((_, i) => {
          const x = 90 + (i % 6) * 144; const y = 190 + Math.floor(i / 6) * 120 + Math.sin(f / 8 + i) * 6;
          return <g key={i} transform={`translate(${x} ${y}) scale(${pop(f, i * 2)})`}><circle r={30} fill={cols[i % 6]} /><circle cx={-9} cy={-6} r={4} fill="#14182a" /><circle cx={9} cy={-6} r={4} fill="#14182a" /><path d="M-12 10 q12 -8 24 0" stroke="#14182a" strokeWidth={4} fill="none" transform={`rotate(${(i % 3) * 180})`} />{i % 4 === 0 && <text y={-44} textAnchor="middle" fontSize={34} fill="#14182a">❓</text>}</g>;
        })}
        <Txt x={450} y={590} size={50} w={900}>Sabko khush karna?</Txt>
      </svg>
    </Card>
  );
};

const SmallGroupRing: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#fffbea">
      <svg width={900} height={620}>
        {Array.from({length: 54}).map((_, i) => <Dot key={i} x={70 + (i % 9) * 95} y={80 + Math.floor(i / 9) * 70} c={[3, 4, 12, 13, 21, 22].includes(i) ? '#2a9d8f' : '#cbd5e1'} r={[3, 4, 12, 13, 21, 22].includes(i) ? 18 : 14} />)}
        <ellipse cx={400} cy={220} rx={120 * p + 20} ry={120 * p + 10} fill="none" stroke="#ffd400" strokeWidth={10} strokeDasharray="22 12" />
        <Txt x={450} y={560} size={52} w={900}>Mauka: chhote group mein</Txt>
      </svg>
    </Card>
  );
};

const FindProblem: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const x = interpolate(progress(f, dur, 2), [0, 1], [180, 620]);
  const tags = ['Dukaan', 'Padhai', 'Fitness'];
  return (
    <Card tint="#f0fff8">
      <svg width={900} height={620}>
        {tags.map((t, i) => <g key={t} transform={`translate(${130 + i * 270} 300)`}><circle cy={-60} r={42} fill="#c68863" /><path d="M-60 90 q 0 -110 60 -110 q 60 0 60 110 z" fill="#475569" /><rect x={-70} y={-160} width={140} height={52} rx={26} fill="#ef476f" /><Txt x={0} y={-124} size={28} fill="#fff" w={800}>{t}</Txt></g>)}
        <g transform={`translate(${x} 250)`}><circle r={86} fill="#ffffff66" stroke="#14182a" strokeWidth={12} /><line x1={62} y1={62} x2={140} y2={140} stroke="#14182a" strokeWidth={16} strokeLinecap="round" /></g>
        <Txt x={450} y={580} size={50} w={900}>Unki problem dhoondho</Txt>
      </svg>
    </Card>
  );
};

const HappyCustomer: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#e8f8ee">
      <svg width={900} height={620}>
        <g transform={`translate(230 400) scale(${pop(f, 4)})`}><circle cy={-120} r={70} fill="#c68863" /><path d="M-30 -100 q 30 40 60 0" stroke="#14182a" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-22} cy={-134} r={6} fill="#14182a" /><circle cx={22} cy={-134} r={6} fill="#14182a" /><path d="M-130 150 q 0 -170 130 -170 q 130 0 130 170 z" fill="#2a9d8f" /></g>
        {Array.from({length: 4}).map((_, i) => { const t = ((f * 4 + i * 60) % 300) / 300; return <circle key={i} cx={360 + t * 330} cy={330 - Math.sin(t * Math.PI) * 120} r={24} fill="#ffd400" stroke="#e09f00" strokeWidth={5} />; })}
        <path d="M640 330 h 190 l -24 190 h -142 z" fill="#a7d8f5" opacity={0.7} stroke="#475569" strokeWidth={8} />
        <Txt x={450} y={590} size={46} w={900}>Khushi se, har mahine</Txt>
      </svg>
    </Card>
  );
};

const StickyBoard: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const text = typed(show.text ?? 'Main kin 800 logon ki madad kar sakta hoon?', f, dur, 6);
  const lines: string[] = [];
  let cur = '';
  for (const w of text.split(' ')) { if (cur && (cur + ' ' + w).length > 17) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) lines.push(cur);
  return (
    <Card tint="#e9eef5">
      <svg width={900} height={620}>
        <rect x={60} y={60} width={780} height={420} rx={20} fill="#c8a373" stroke="#8b5e3c" strokeWidth={12} />
        <g transform={`translate(450 260) rotate(3) scale(${pop(f, 4)})`}>
          <rect x={-230} y={-150} width={460} height={290} rx={8} fill="#ffe66d" /><circle cx={0} cy={-140} r={16} fill="#e5484d" />
          {lines.map((l, i) => <Txt key={i} x={0} y={-60 + i * 62} size={44} w={800}>{l}</Txt>)}
        </g>
        {Array.from({length: 12}).map((_, i) => <circle key={i} cx={150 + i * 56} cy={540} r={15} fill={i === 4 ? '#2a9d8f' : '#cbd5e1'} />)}
        <Txt x={450} y={598} size={34} fill="#14182a" w={700}>Mere apne log</Txt>
      </svg>
    </Card>
  );
};

// ---- Week recap (video 07): four mini posters, one per video of the week ----
const WeekPosters: React.FC<P> = ({show}) => {
  const f = useCurrentFrame();
  const hi = show.highlight ?? -1;
  const names = show.items ?? ['2 minute rule', 'Agla darwaaza', 'Karm, phal nahi', 'Sirf 800 log'];
  const poster = (i: number) => {
    if (i === 0) return <g><circle cx={120} cy={110} r={60} fill="none" stroke="#2c3354" strokeWidth={16} /><path d="M120 50 A60 60 0 0 1 150 58" fill="none" stroke="#ffd400" strokeWidth={16} strokeLinecap="round" /><Txt x={120} y={132} size={60} fill="#14182a" w={900}>2</Txt></g>;
    if (i === 1) return <g><rect x={50} y={40} width={70} height={150} fill="#6d4426" /><rect x={125} y={40} width={70} height={150} fill="#e9c46a" /><circle cx={105} cy={120} r={6} fill="#ffd400" /></g>;
    if (i === 2) return <g><circle cx={80} cy={90} r={30} fill="#ef476f" /><rect x={150} y={80} width={20} height={90} rx={8} fill="#8b5e3c" /><path d="M130 175 h 60" stroke="#8b5e3c" strokeWidth={8} /></g>;
    return <g>{Array.from({length: 12}).map((_, k) => <circle key={k} cx={60 + (k % 4) * 42} cy={70 + Math.floor(k / 4) * 44} r={13} fill={k === 5 ? '#2a9d8f' : '#cbd5e1'} />)}</g>;
  };
  return (
    <Card tint="#14182a">
      <svg width={900} height={620}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${50 + (i % 2) * 420} ${40 + Math.floor(i / 2) * 290}) scale(${pop(f, 3 + i * 4)})`} opacity={hi < 0 || hi === i ? 1 : 0.35}>
            <rect width={380} height={260} rx={24} fill="#fff" stroke={hi === i ? '#ffd400' : '#ffffff00'} strokeWidth={10} />
            <g transform="translate(60 0)">{poster(i)}</g>
            <Txt x={190} y={238} size={34} w={800}>{names[i]}</Txt>
          </g>
        ))}
      </svg>
    </Card>
  );
};

export const MONEY_CARDS: Record<string, React.FC<P>> = {
  eight_hundred_grid: EightHundredGrid, rupee_stream: RupeeStream, lakh_stack: LakhStack, year_crore: YearCrore,
  please_all: PleaseAll, small_group_ring: SmallGroupRing, find_problem: FindProblem, happy_customer: HappyCustomer,
  sticky_board: StickyBoard, week_posters: WeekPosters,
};
