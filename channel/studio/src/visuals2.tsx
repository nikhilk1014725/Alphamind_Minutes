// More example cards (habits, heroes, wisdom, recap). Same rules as visuals.tsx:
// pop in, then animate the idea across the line's duration `dur` (frames).
import React from 'react';
import {interpolate, spring, useCurrentFrame, Easing} from 'remotion';
import {Card, GOLD, INK, Icon, Show, progress} from './visuals';
import {TopicExample} from './visuals_topic';

const FONT = 'Avenir Next, Helvetica Neue, Arial, sans-serif';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pop = (f: number, at: number) => spring({frame: f - at, fps: 30, config: {damping: 11, stiffness: 150}});

const Timer: React.FC<{dur: number; label?: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 4);
  const secs = Math.round(120 - p * 20);
  const a = p * 2 * Math.PI * (20 / 120);
  return (
    <Card tint={INK}>
      <svg width={900} height={620}>
        <circle cx={450} cy={300} r={220} fill="none" stroke="#2c3354" strokeWidth={34} />
        <path d={`M450 80 A220 220 0 ${a > Math.PI ? 1 : 0} 1 ${450 + 220 * Math.sin(a)} ${300 - 220 * Math.cos(a)}`} fill="none" stroke={GOLD} strokeWidth={34} strokeLinecap="round" />
        <text x={450} y={330} textAnchor="middle" fontSize={130} fontWeight={900} fill="#fff" fontFamily={FONT}>
          {label ?? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`}
        </text>
        {label === undefined && <text x={450} y={590} textAnchor="middle" fontSize={44} fontWeight={800} fill={GOLD} fontFamily={FONT}>sirf 2 minute</text>}
      </svg>
    </Card>
  );
};

// Big habit (struck out) -> its 2-minute version.
const Swap: React.FC<{dur: number; from: string; to: string}> = ({dur, from, to}) => {
  const f = useCurrentFrame();
  // Strike the big habit early so the small one is on screen for most of the line.
  const cut = interpolate(f, [dur * 0.08, dur * 0.25], [0, 1], clamp);
  const s = pop(f, Math.round(dur * 0.25));
  return (
    <Card tint="#fff7e6">
      <div style={{fontFamily: FONT, textAlign: 'center', width: 800}}>
        <div style={{position: 'relative', display: 'inline-block', fontSize: 64, fontWeight: 800, color: '#8a8f9c'}}>
          {from}
          <div style={{position: 'absolute', left: 0, top: '52%', height: 10, width: `${cut * 100}%`, background: '#e63946', borderRadius: 5}} />
        </div>
        <div style={{fontSize: 90, margin: '18px 0', color: INK}}>↓</div>
        <div style={{display: 'inline-block', transform: `scale(${s})`, padding: '22px 46px', borderRadius: 30, background: '#2a9d8f', color: '#fff', fontSize: 78, fontWeight: 900}}>
          {to}
        </div>
      </div>
    </Card>
  );
};

const Seed: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 4);
  return (
    <Card tint="#eef8e8">
      <svg width={900} height={620}>
        <rect x={0} y={520} width={900} height={100} fill="#8d6e4c" />
        <ellipse cx={450} cy={522} rx={40 + 20 * (1 - g)} ry={18} fill="#5c4033" />
        <rect x={438} y={520 - 380 * g} width={24} height={380 * g} rx={10} fill="#6d4c1d" />
        <circle cx={450} cy={520 - 380 * g} r={20 + 170 * g} fill="#52b788" />
        <circle cx={380} cy={560 - 380 * g} r={10 + 100 * g} fill="#40916c" />
        <circle cx={525} cy={555 - 380 * g} r={10 + 110 * g} fill="#2d6a4f" />
      </svg>
    </Card>
  );
};

const StartButton: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const press = interpolate(f, [dur * 0.4, dur * 0.5, dur * 0.6], [0, 1, 0], clamp);
  const glow = interpolate(f, [dur * 0.5, dur * 0.7], [0, 1], clamp);
  return (
    <Card tint="#1b1340">
      <svg width={900} height={620}>
        <circle cx={450} cy={300} r={210 + glow * 40} fill={GOLD} opacity={0.15 * glow} />
        <circle cx={450} cy={318} r={190} fill="#a4161a" />
        <circle cx={450} cy={300 + press * 16} r={190} fill="#e63946" />
        <text x={450} y={330 + press * 16} textAnchor="middle" fontSize={92} fontWeight={900} fill="#fff" fontFamily={FONT}>START</text>
      </svg>
    </Card>
  );
};

const Steps: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 2);
  const n = 6;
  const step = Math.min(n - 1, Math.floor(p * n));
  return (
    <Card tint="#e8f4fd">
      <svg width={900} height={620}>
        {Array.from({length: n}).map((_, i) => (
          <rect key={i} x={90 + i * 120} y={540 - (i + 1) * 75} width={120} height={(i + 1) * 75} fill={i <= step ? '#2a9d8f' : '#c9dbe6'} />
        ))}
        <Icon x={150 + step * 120} y={500 - (step + 1) * 75} s={3.2} c={INK} />
      </svg>
    </Card>
  );
};

// A week of habit days: ticks fill in; `fail` breaks the streak on day 3.
const Streak: React.FC<{dur: number; fail?: boolean}> = ({dur, fail}) => {
  const f = useCurrentFrame();
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const shown = Math.round(progress(f, dur, 3) * 7);
  return (
    <Card tint="#fffaf0">
      <svg width={900} height={620}>
        {days.map((d, i) => {
          const broken = fail && i >= 2;
          const on = i < shown;
          return (
            <g key={i} transform={`translate(${75 + i * 110} 200)`}>
              <rect width={95} height={130} rx={18} fill={!on ? '#eee6d8' : broken ? '#fde2e4' : '#d8f3dc'} />
              <text x={47} y={45} textAnchor="middle" fontSize={34} fontWeight={800} fill="#6b705c" fontFamily={FONT}>{d}</text>
              {on && <text x={47} y={110} textAnchor="middle" fontSize={56} fontWeight={900} fill={broken ? '#e63946' : '#2a9d8f'} fontFamily={FONT}>{broken ? '✗' : '✓'}</text>}
            </g>
          );
        })}
        <text x={450} y={470} textAnchor="middle" fontSize={60} fontWeight={900} fill={fail ? '#e63946' : '#2a9d8f'} fontFamily={FONT}>
          {fail ? 'Day 3: chhod diya' : 'Roz shuru kiya ✓'}
        </text>
      </svg>
    </Card>
  );
};

const Newspaper: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#f3efe0">
      <svg width={900} height={620}>
        {[0, 1, 2].map((k) => {
          const x = interpolate(f - k * 6, [0, 18], [-300, 160 + k * 200], clamp);
          return (
            <g key={k} transform={`translate(${x} ${180 + k * 30}) rotate(${-6 + k * 5})`}>
              <rect width={260} height={320} fill="#fbfaf5" stroke="#c9c3b0" strokeWidth={4} />
              <rect x={20} y={20} width={220} height={40} fill="#3d405b" />
              {Array.from({length: 7}).map((_, r) => <rect key={r} x={20} y={80 + r * 30} width={r % 3 === 2 ? 140 : 220} height={12} fill="#c4c0b2" />)}
            </g>
          );
        })}
        <text x={450} y={100} textAnchor="middle" fontSize={56} fontWeight={900} fill={INK} fontFamily={FONT}>Subah-subah akhbaar</text>
      </svg>
    </Card>
  );
};

// No invented numbers: the source says "hours", so the card says "ghanton".
const Report: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const s = pop(f, Math.round(dur * 0.45));
  return (
    <Card tint="#fdfcf7">
      <div style={{fontFamily: FONT, width: 760, fontSize: 60, color: INK}}>
        <div style={{fontWeight: 900, fontSize: 70, borderBottom: '6px solid ' + INK, paddingBottom: 10, marginBottom: 30}}>Report card</div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 24}}><span>Marks</span><b style={{color: '#8a8f9c'}}>Average</b></div>
        <div style={{display: 'flex', justifyContent: 'space-between'}}><span>Maths practice</span><b style={{color: '#2a9d8f', display: 'inline-block', transform: `scale(${s})`}}>Ghanton ✓</b></div>
      </div>
    </Card>
  );
};

// Ranked list; the `highlight` row (1-based) misses the cut-off line.
const Rank: React.FC<{dur: number; count: number; highlight: number}> = ({dur, count, highlight}) => {
  const f = useCurrentFrame();
  const rows = Math.round(progress(f, dur * 0.7, 2) * count);
  return (
    <Card tint="#f1f5f9">
      <svg width={900} height={620}>
        {Array.from({length: count}).map((_, i) => {
          const hit = i + 1 === highlight;
          const y = 30 + i * 60;
          return i < rows ? (
            <g key={i}>
              <rect x={170} y={y} width={560} height={50} rx={12} fill={hit ? '#e63946' : '#2a9d8f'} />
              <text x={200} y={y + 37} fontSize={34} fontWeight={900} fill="#fff" fontFamily={FONT}>#{i + 1}</text>
              <text x={700} y={y + 37} textAnchor="end" fontSize={30} fontWeight={800} fill="#fff" fontFamily={FONT}>{hit ? 'Seat nahi ✗' : 'Selected ✓'}</text>
            </g>
          ) : null;
        })}
        <line x1={130} y1={30 + (highlight - 1) * 60 - 6} x2={770} y2={30 + (highlight - 1) * 60 - 6} stroke={INK} strokeWidth={6} strokeDasharray="18 10" />
      </svg>
    </Card>
  );
};

const Broken: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = interpolate(f, [dur * 0.35, dur * 0.55], [0, 1], clamp);
  return (
    <Card tint="#fff1f2">
      <svg width={900} height={620}>
        <g opacity={1 - turn} transform="translate(450 300)">
          <circle r={190} fill="#e63946" />
          <path d="M-90 -90 L 90 90 M90 -90 L -90 90" stroke="#fff" strokeWidth={40} strokeLinecap="round" />
        </g>
        <g opacity={turn} transform={`translate(450 ${330 - turn * 30})`}>
          <path d="M0 -200 L 150 0 L 60 0 L 60 190 L -60 190 L -60 0 L -150 0 Z" fill={GOLD} stroke="#e0a800" strokeWidth={8} />
        </g>
      </svg>
    </Card>
  );
};

const Rocket: React.FC<{dur: number; launch?: boolean; label?: string}> = ({dur, launch, label}) => {
  const f = useCurrentFrame();
  const lift = launch ? interpolate(f, [dur * 0.3, dur], [0, 520], {...clamp, easing: Easing.in(Easing.quad)}) : 0;
  const shake = launch && f > dur * 0.2 ? Math.sin(f * 3) * 3 : 0;
  return (
    <Card tint="#0b132b">
      <svg width={900} height={620}>
        {Array.from({length: 30}).map((_, i) => <circle key={i} cx={(i * 137) % 900} cy={(i * 71) % 400} r={2.5} fill="#fff" opacity={0.6} />)}
        <g transform={`translate(${450 + shake} ${560 - lift})`}>
          {launch && f > dur * 0.25 && <path d={`M-30 0 Q 0 ${120 + Math.sin(f) * 20} 30 0 Z`} fill="#f77f00" />}
          <rect x={-38} y={-300} width={76} height={300} rx={18} fill="#f4f4f4" />
          <path d="M-38 -300 Q 0 -390 38 -300 Z" fill="#e63946" />
          <path d="M-38 -60 L -76 0 L -38 0 Z M38 -60 L 76 0 L 38 0 Z" fill="#e63946" />
          <circle cx={0} cy={-210} r={16} fill="#90e0ef" />
        </g>
        {label && <text x={450} y={70} textAnchor="middle" fontSize={54} fontWeight={900} fill={GOLD} fontFamily={FONT}>{label}</text>}
      </svg>
    </Card>
  );
};

const Orbit: React.FC<{dur: number; label?: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  const a = (f / 30) * 1.6;
  return (
    <Card tint="#03045e">
      <svg width={900} height={620}>
        <ellipse cx={450} cy={320} rx={330} ry={150} fill="none" stroke="#ffffff55" strokeWidth={4} strokeDasharray="14 10" />
        <circle cx={450} cy={320} r={110} fill="#0077b6" />
        <path d="M390 260 q 40 -20 60 10 q 20 40 -20 60 q -50 10 -40 -70" fill="#52b788" />
        <g transform={`translate(${450 + 330 * Math.cos(a)} ${320 + 150 * Math.sin(a)})`}>
          <rect x={-18} y={-18} width={36} height={36} fill="#adb5bd" />
          <rect x={-70} y={-10} width={46} height={20} fill="#4895ef" />
          <rect x={24} y={-10} width={46} height={20} fill="#4895ef" />
        </g>
        {label && <text x={450} y={80} textAnchor="middle" fontSize={56} fontWeight={900} fill={GOLD} fontFamily={FONT}>{label}</text>}
      </svg>
    </Card>
  );
};

const Badge: React.FC<{dur: number; title: string; sub?: string}> = ({title, sub}) => {
  const f = useCurrentFrame();
  const s = pop(f, 4);
  return (
    <Card tint={INK}>
      <div style={{textAlign: 'center', fontFamily: FONT, transform: `scale(${s})`}}>
        <div style={{fontSize: 120, marginBottom: 10}}>🏅</div>
        <div style={{fontSize: 80, fontWeight: 900, color: GOLD, lineHeight: 1.05}}>{title}</div>
        {sub && <div style={{fontSize: 48, fontWeight: 700, color: '#fff', marginTop: 18}}>{sub}</div>}
      </div>
    </Card>
  );
};

const Doors: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [dur * 0.45, dur * 0.75], [0, 1], clamp);
  return (
    <Card tint="#fdf0d5">
      <svg width={900} height={620}>
        <g transform="translate(140 120)">
          <rect width={240} height={400} rx={10} fill="#6d4c41" />
          <text x={120} y={230} textAnchor="middle" fontSize={140} fontWeight={900} fill="#e63946" fontFamily={FONT}>✗</text>
        </g>
        <g transform="translate(520 120)">
          <rect width={240} height={400} rx={10} fill={GOLD} />
          <rect width={240 * (1 - open * 0.75)} height={400} rx={10} fill="#2a9d8f" />
          <circle cx={210 * (1 - open * 0.75)} cy={210} r={10} fill="#fff" />
        </g>
        <text x={450} y={80} textAnchor="middle" fontSize={50} fontWeight={900} fill={INK} fontFamily={FONT}>Band? Agla darwaaza!</text>
      </svg>
    </Card>
  );
};

const Worry: React.FC<{dur: number; label?: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#f8f9fa">
      <svg width={900} height={620}>
        <rect x={250} y={60} width={400} height={500} rx={16} fill="#fff" stroke="#ced4da" strokeWidth={6} />
        {(label ?? 'RESULT') !== '' && <text x={450} y={150} textAnchor="middle" fontSize={50} fontWeight={900} fill={INK} fontFamily={FONT}>{label ?? 'RESULT'}</text>}
        {[0, 1, 2].map((k) => (
          <text key={k} x={320 + k * 130} y={360 + Math.sin(f / 5 + k) * 18} textAnchor="middle" fontSize={150} fontWeight={900} fill="#e63946" fontFamily={FONT}>?</text>
        ))}
      </svg>
    </Card>
  );
};

// Sanskrit verse; `highlight` (0/1) brightens one line.
const Verse: React.FC<{dur: number; items: string[]; highlight?: number; sub?: string}> = ({dur, items, highlight, sub}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#3b1f0f">
      <div style={{textAlign: 'center', fontFamily: FONT, width: 740}}>
        <div style={{fontSize: 46, color: '#f4d35e', marginBottom: 24, fontFamily: FONT, fontWeight: 800, letterSpacing: 4}}>{sub ?? 'BHAGAVAD GITA 2.47'}</div>
        {items.map((l, i) => (
          <div key={i} style={{fontSize: 44, fontWeight: 700, lineHeight: 1.35, marginBottom: 22,
            color: highlight === undefined || highlight === i ? '#fff8e7' : '#fff8e755',
            opacity: interpolate(f, [6 + i * 10, 16 + i * 10], [0, 1], clamp)}}>{l}</div>
        ))}
      </div>
    </Card>
  );
};

// Two columns: what's in your control vs not.
const Control: React.FC<{dur: number; items: string[]; highlight?: number}> = ({dur, items, highlight}) => {
  const f = useCurrentFrame();
  const s = pop(f, 4);
  const box = (label: string, ok: boolean, lit: boolean) => (
    <div style={{width: 360, height: 400, borderRadius: 30, background: ok ? '#2a9d8f' : '#adb5bd', opacity: lit ? 1 : 0.45,
      color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${lit ? 1.04 : 0.96})`}}>
      <div style={{fontSize: 110}}>{ok ? '✋' : '🔒'}</div>
      <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', padding: '0 20px'}}>{label}</div>
      <div style={{fontSize: 36, fontWeight: 700, marginTop: 10}}>{ok ? 'aapke haath mein' : 'haath mein nahi'}</div>
    </div>
  );
  return (
    <Card tint="#f1faee">
      <div style={{display: 'flex', gap: 40, fontFamily: FONT, transform: `scale(${s})`}}>
        {box(items[0] ?? 'Result', false, highlight !== 1)}
        {box(items[1] ?? 'Mehnat', true, highlight !== 0)}
      </div>
    </Card>
  );
};

const Focus: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const hit = pop(f, Math.round(dur * 0.5));
  const x = interpolate(f, [0, dur * 0.5], [-200, 450], clamp);
  return (
    <Card tint="#fff">
      <svg width={900} height={620}>
        {[220, 160, 100, 40].map((r, i) => <circle key={r} cx={450} cy={320} r={r} fill={i % 2 ? '#fff' : '#e63946'} />)}
        <g transform={`translate(${x} 320)`}>
          <line x1={-260} y1={0} x2={0} y2={0} stroke={INK} strokeWidth={12} />
          <path d="M0 0 L -40 -22 L -40 22 Z" fill={INK} />
        </g>
        <text x={450} y={600} textAnchor="middle" fontSize={56} fontWeight={900} fill={INK} opacity={hit} fontFamily={FONT}>Poora dhyaan: kaam</text>
      </svg>
    </Card>
  );
};

// Week recap: numbered list; `highlight` (0-based) lights one row, -1 lights all.
const Recap: React.FC<{dur: number; items: string[]; highlight?: number}> = ({dur, items, highlight = -1}) => {
  const f = useCurrentFrame();
  return (
    <Card tint={INK}>
      <div style={{fontFamily: FONT, width: 800}}>
        {items.map((it, i) => {
          const lit = highlight === -1 || highlight === i;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, margin: '16px 0',
              opacity: interpolate(f, [i * 5, i * 5 + 8], [0, lit ? 1 : 0.35], clamp)}}>
              <div style={{width: 92, height: 92, borderRadius: 46, background: lit ? GOLD : '#3a4060', color: INK,
                fontSize: 56, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={{fontSize: 54, fontWeight: 800, color: '#fff'}}>{it}</div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export const MoreExample: React.FC<{show: Show; dur: number}> = ({show, dur}) => {
  switch (show.kind) {
    case 'timer': return <Timer dur={dur} label={show.label} />;
    case 'swap': return <Swap dur={dur} from={show.items?.[0] ?? ''} to={show.items?.[1] ?? ''} />;
    case 'seed': return <Seed dur={dur} />;
    case 'start': return <StartButton dur={dur} />;
    case 'steps': return <Steps dur={dur} />;
    case 'streak': return <Streak dur={dur} fail={show.fail} />;
    case 'newspaper': return <Newspaper dur={dur} />;
    case 'report': return <Report dur={dur} />;
    case 'rank': return <Rank dur={dur} count={show.count ?? 9} highlight={show.highlight ?? 9} />;
    case 'broken': return <Broken dur={dur} />;
    case 'rocket': return <Rocket dur={dur} launch={show.launch} label={show.label} />;
    case 'orbit': return <Orbit dur={dur} label={show.label} />;
    case 'badge': return <Badge dur={dur} title={show.label ?? ''} sub={show.sub} />;
    case 'doors': return <Doors dur={dur} />;
    case 'worry': return <Worry dur={dur} label={show.label} />;
    case 'verse': return <Verse dur={dur} items={show.items ?? []} highlight={show.highlight} sub={show.sub} />;
    case 'control': return <Control dur={dur} items={show.items ?? []} highlight={show.highlight} />;
    case 'focus': return <Focus dur={dur} />;
    case 'recap': return <Recap dur={dur} items={show.items ?? []} highlight={show.highlight} />;
    default: return <TopicExample show={show} dur={dur} />;
  }
};
