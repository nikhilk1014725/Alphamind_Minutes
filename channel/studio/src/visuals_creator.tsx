// Example cards about making videos: hooks, test accounts, first seconds, results (video 05 and creator topics).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Phone, Tick, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};
const HOOK_COLORS = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5'];

const Strip: React.FC<{x: number; y: number; frames: {c: string; label?: string}[]; w?: number}> = ({x, y, frames, w = 120}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-14} width={frames.length * (w + 10) + 10} height={w * 0.8 + 28} rx={10} fill="#1b2336" />
    {frames.map((fr, i) => (
      <g key={i} transform={`translate(${i * (w + 10)} 0)`}>
        <rect width={w} height={w * 0.8} rx={8} fill={fr.c} />
        {fr.label && <Txt x={w / 2} y={w * 0.5} size={34} fill="#14182a" w={900}>{fr.label}</Txt>}
        <rect x={6} y={-12} width={14} height={8} rx={2} fill="#4b5873" /><rect x={w - 20} y={-12} width={14} height={8} rx={2} fill="#4b5873" />
      </g>
    ))}
  </g>
);

const FilmStripHooks: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const body = (n: number) => Array.from({length: n}).map(() => ({c: '#c9d1e0'}));
  return (
    <Card tint="#fff7ec">
      <svg width={900} height={620}>
        <g transform={`translate(0 ${(1 - pop(f, 3)) * -60})`}>
          <Strip x={60} y={110} frames={[{c: '#ef476f', label: 'Hook A'}, ...body(4)]} w={130} />
        </g>
        <g transform={`translate(0 ${(1 - pop(f, dur * 0.4)) * 60})`}>
          <Strip x={60} y={360} frames={[{c: '#118ab2', label: 'Hook B'}, ...body(4)]} w={130} />
        </g>
        <Txt x={450} y={590} size={46} w={900}>Video wahi, shuruaat alag</Txt>
      </svg>
    </Card>
  );
};

const HookFive: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#f6f0ff">
      <svg width={900} height={620}>
        {HOOK_COLORS.map((c, i) => (
          <g key={i} transform={`translate(${60 + i * 162} ${70 + (1 - pop(f, 4 + i * 5)) * -120})`}>
            <rect width={140} height={190} rx={16} fill={c} /><Txt x={70} y={112} size={44} fill="#fff" w={900}>{'ABCDE'[i]}</Txt>
          </g>
        ))}
        {HOOK_COLORS.map((_, i) => <path key={i} d={`M${130 + i * 162} 270 L ${450} 380`} stroke="#b8a9f0" strokeWidth={6} strokeDasharray="10 10" fill="none" />)}
        <Strip x={110} y={400} frames={Array.from({length: 5}).map(() => ({c: '#c9d1e0'}))} w={130} />
        <Txt x={450} y={590} size={46} w={900}>Ek video, paanch shuruaat</Txt>
      </svg>
    </Card>
  );
};

const PhonesTest: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#eaf4ff">
      <svg width={900} height={620}>
        {Array.from({length: 5}).map((_, i) => (
          <g key={i} transform={`translate(${i * 172 + 20} ${130 + (i % 2) * 40}) scale(${pop(f, 4 + i * 5)})`}>
            <Phone x={0} y={0} s={0.5} tint={HOOK_COLORS[i] + '55'}>
              <circle cx={150} cy={180} r={70} fill="#fff" /><path d="M130 140 L 130 220 L 195 180 z" fill={HOOK_COLORS[i]} />
              <circle cx={50} cy={480} r={26} fill="#fff" /><rect x={90} y={466} width={150} height={16} rx={8} fill="#fff" />
            </Phone>
          </g>
        ))}
        <Txt x={450} y={560} size={46} w={900}>Chhote test account</Txt>
      </svg>
    </Card>
  );
};

const Stopwatch3s: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const stay = Math.round(interpolate(p, [0, 1], [10, 6], clamp));
  return (
    <Card tint="#14182a">
      <svg width={900} height={620}>
        <g transform="translate(450 270)">
          <rect x={-22} y={-262} width={44} height={36} rx={8} fill="#ffd400" />
          <circle r={200} fill="#fff" stroke="#ffd400" strokeWidth={16} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-176} x2={0} y2={-158} stroke="#14182a" strokeWidth={6} transform={`rotate(${i * 30})`} />)}
          <path d={`M0 0 L0 -200 A200 200 0 0 1 ${200 * Math.sin(p * 1.2)} ${-200 * Math.cos(p * 1.2)} z`} fill="#ef476f" opacity={0.35} />
          <line x1={0} y1={0} x2={0} y2={-165} stroke="#ef476f" strokeWidth={10} strokeLinecap="round" transform={`rotate(${p * 69})`} />
          <circle r={14} fill="#14182a" />
        </g>
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={225 + i * 50} cy={560} r={17} fill={i < stay ? '#06d6a0' : '#4b5873'} />)}
      </svg>
    </Card>
  );
};

const MetricsBars: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const items = show.items ?? ['Pehli jhalak', 'Retention', 'Share'];
  const vals = [0.8, 0.55, 0.35];
  return (
    <Card tint="#fffbea">
      <svg width={900} height={620}>
        {items.map((it, i) => {
          const h = 360 * vals[i] * interpolate(p, [i * 0.2, i * 0.2 + 0.6], [0, 1], clamp);
          return <g key={i} transform={`translate(${120 + i * 250} 0)`}><rect x={0} y={470 - h} width={160} height={h} rx={14} fill={HOOK_COLORS[(i * 2) % 5]} /><Txt x={80} y={535} size={36} w={800}>{it}</Txt></g>;
        })}
        <line x1={70} y1={470} x2={840} y2={470} stroke="#14182a" strokeWidth={6} />
      </svg>
    </Card>
  );
};

const TrophyHook: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff3d6">
      <svg width={900} height={620}>
        <rect x={150} y={400} width={170} height={130} fill="#cbd5e1" /><rect x={580} y={430} width={170} height={100} fill="#d8a47f" />
        <rect x={320} y={340} width={260} height={190} fill="#ffd400" />
        <g transform={`translate(450 ${200 + (1 - pop(f, 6)) * -90}) scale(${pop(f, 6)})`}>
          <path d="M-60 -70 h120 v60 a60 60 0 0 1 -120 0 z" fill="#ffb703" stroke="#e09f00" strokeWidth={8} />
          <path d="M-60 -50 a34 34 0 0 0 0 56 M60 -50 a34 34 0 0 1 0 56" fill="none" stroke="#e09f00" strokeWidth={10} />
          <rect x={-14} y={44} width={28} height={40} fill="#e09f00" /><rect x={-48} y={80} width={96} height={20} rx={8} fill="#e09f00" />
        </g>
        <Txt x={450} y={462} size={64} fill="#14182a" w={900}>Hook C</Txt>
        {Array.from({length: 9}).map((_, i) => <circle key={i} cx={120 + i * 82} cy={585} r={16} fill={i % 3 === 0 ? '#06d6a0' : '#94a3b8'} />)}
      </svg>
    </Card>
  );
};

const AbPhones: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#eef7ff">
      <svg width={900} height={620}>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${140 + i * 400} 50) scale(${pop(f, 4 + i * 8)})`}>
            <Phone x={0} y={0} s={0.8} tint={i ? '#118ab255' : '#ef476f55'}>
              <Txt x={150} y={290} size={150} fill="#14182a" w={900}>{i ? 'B' : 'A'}</Txt>
            </Phone>
          </g>
        ))}
        <Tick x={760} y={90} r={44} on={pop(f, dur * 0.6)} />
      </svg>
    </Card>
  );
};

const ChartLens: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const pts = [[80, 460], [220, 400], [360, 420], [500, 300], [640, 250], [790, 130]];
  const upto = Math.max(1, Math.round(p * (pts.length - 1)) + 1);
  const d = pts.slice(0, upto).map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const [lx, ly] = pts[upto - 1];
  return (
    <Card tint="#f0fff8">
      <svg width={900} height={620}>
        <line x1={60} y1={500} x2={850} y2={500} stroke="#14182a" strokeWidth={6} /><line x1={60} y1={60} x2={60} y2={500} stroke="#14182a" strokeWidth={6} />
        <path d={d} fill="none" stroke="#06a87a" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
        <g transform={`translate(${lx} ${ly})`}><circle r={64} fill="#ffffff66" stroke="#14182a" strokeWidth={12} /><line x1={46} y1={46} x2={110} y2={110} stroke="#14182a" strokeWidth={16} strokeLinecap="round" /></g>
        <Txt x={450} y={580} size={46} w={900}>Andaza nahi, data</Txt>
      </svg>
    </Card>
  );
};

export const CREATOR_CARDS: Record<string, React.FC<P>> = {
  film_strip_hooks: FilmStripHooks, hook_five: HookFive, phones_test: PhonesTest, stopwatch_3s: Stopwatch3s,
  metrics_bars: MetricsBars, trophy_hook: TrophyHook, ab_phones: AbPhones, chart_lens: ChartLens,
};
