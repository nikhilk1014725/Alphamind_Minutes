// Example cards about degrees, proof of work and building things (video 08 and career topics).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Robot} from './robot';
import {Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const GradCap: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -50 L 130 0 L 0 50 L -130 0 z" fill="#1f2a44" /><path d="M-70 24 v 50 q 70 40 140 0 v -50 L 0 52 z" fill="#2f3e5c" />
    <line x1={120} y1={6} x2={120} y2={80} stroke="#ffd400" strokeWidth={8} /><circle cx={120} cy={88} r={10} fill="#ffd400" />
  </g>
);

const Laptop: React.FC<{x: number; y: number; s?: number; screen?: string}> = ({x, y, s = 1, screen = '#4de1ff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={150} rx={14} fill="#27324a" /><rect x={-104} y={-136} width={208} height={118} rx={6} fill={screen} opacity={0.9} />
    <path d="M-150 0 h 300 l -22 26 h -256 z" fill="#9fb0c8" />
  </g>
);

const CapVsToolbox: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const tilt = interpolate(progress(f, dur, 6), [0, 1], [-5, 7], clamp);
  return (
    <Card tint="#eef2ff">
      <svg width={900} height={620}>
        <rect x={430} y={300} width={40} height={230} fill="#6b7a99" /><rect x={330} y={520} width={240} height={30} rx={10} fill="#6b7a99" />
        <g transform={`rotate(${tilt} 450 300)`}>
          <rect x={90} y={292} width={720} height={16} rx={8} fill="#14182a" />
          <g transform="translate(190 190)"><GradCap x={0} y={0} s={0.8} /><Txt x={0} y={150} size={34} w={900}>Degree</Txt></g>
          <g transform="translate(710 190)"><Laptop x={0} y={80} s={0.62} /><Txt x={0} y={150} size={34} w={900}>Kaam ka saboot</Txt></g>
        </g>
      </svg>
    </Card>
  );
};

const GateCrowd: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#fff4e8">
      <svg width={900} height={620}>
        <rect x={380} y={90} width={140} height={380} fill="#e9c46a" /><rect x={420} y={250} width={60} height={220} fill="#6d4426" />
        <rect x={340} y={70} width={220} height={36} rx={10} fill="#1f2a44" />
        {Array.from({length: 14}).map((_, i) => {
          const col = i % 7; const row = Math.floor(i / 7);
          const x = 40 + col * 52 - (i === 3 ? -p * 330 : 0); const y = 470 + row * 60;
          return <g key={i} transform={`translate(${x} ${y})`}><circle cy={-28} r={16} fill="#94a3b8" /><path d="M-18 14 q0-34 18-34 q18 0 18 34 z" fill={i === 3 ? '#06d6a0' : '#94a3b8'} /></g>;
        })}
        <Txt x={640} y={300} size={44} w={900}>{show.label ?? 'Mushkil entry'}</Txt>
      </svg>
    </Card>
  );
};

const Certificate: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const s = pop(f, 3); const fade = interpolate(progress(f, dur, 6), [0.5, 1], [1, 0.45], clamp);
  return (
    <Card tint="#f6f1e7">
      <svg width={900} height={620}>
        <g transform={`translate(450 300) rotate(${-4 + f * 0.02}) scale(${s})`} opacity={fade}>
          <rect x={-300} y={-190} width={600} height={380} rx={14} fill="#fffdf6" stroke="#c9a227" strokeWidth={14} />
          <Txt x={0} y={-70} size={64} w={900}>{show.text ?? 'Degree'}</Txt>
          <rect x={-190} y={-20} width={380} height={12} rx={6} fill="#cbd5e1" /><rect x={-150} y={20} width={300} height={12} rx={6} fill="#cbd5e1" />
          <circle cx={190} cy={110} r={46} fill="#e5484d" /><path d="M170 150 l -18 60 l 38 -22 l 38 22 l -18 -60 z" fill="#c13c40" />
        </g>
        <Txt x={450} y={590} size={42} fill="#6b7280" w={800}>Sirf kaagaz</Txt>
      </svg>
    </Card>
  );
};

const DeskBuild: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#eaf7f0">
      <svg width={900} height={620}>
        <rect x={40} y={470} width={820} height={30} rx={10} fill="#8b5e3c" />
        <g transform="translate(160 470)"><rect x={-90} y={-110} width={180} height={110} rx={8} fill="#fffdf6" stroke="#c9a227" strokeWidth={8} /><Txt x={0} y={-42} size={40} w={900}>Degree</Txt></g>
        <Laptop x={560} y={470} s={1.15} />
        {[0, 1, 2].map((i) => <rect key={i} x={470 + i * 78} y={190 - interpolate(p, [i * 0.25, i * 0.25 + 0.5], [0, 1], clamp) * 90 + 90} width={64} height={64} rx={14} fill={['#ef476f', '#ffd166', '#06d6a0'][i]} opacity={interpolate(p, [i * 0.25, i * 0.25 + 0.3], [0, 1], clamp)} />)}
        <Txt x={450} y={580} size={46} w={900}>Padhna + banana</Txt>
      </svg>
    </Card>
  );
};

const ToolCards: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const items = show.items ?? ['Caption tool', 'Script idea tool', 'Apna idea'];
  return (
    <Card tint="#f3f0ff">
      <svg width={900} height={620}>
        {items.map((it, i) => (
          <g key={i} transform={`translate(${70 + i * 270} ${120 + (i % 2) * 70}) scale(${pop(f, 4 + i * 8)})`}>
            <rect width={240} height={300} rx={26} fill="#fff" stroke="#b8a9f0" strokeWidth={6} />
            <rect x={30} y={30} width={80} height={80} rx={20} fill={['#ef476f', '#118ab2', '#06d6a0'][i % 3]} />
            <Txt x={120} y={200} size={34} w={800}>{it}</Txt>
            <rect x={40} y={238} width={160} height={30} rx={15} fill="#e9e4fb" />
          </g>
        ))}
        <Txt x={450} y={580} size={44} w={900}>Chhote tool, apne haath se</Txt>
      </svg>
    </Card>
  );
};

const BotHelperBuild: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#eaf4ff">
      <svg width={900} height={620}>
        <Robot x={230} y={560} s={0.9} mood="happy" talk />
        <Laptop x={640} y={500} s={1.2} />
        {[0, 1, 2].map((i) => <rect key={i} x={460 + i * 90} y={80 + (1 - interpolate(p, [i * 0.25, i * 0.25 + 0.5], [0, 1], clamp)) * -60} width={76} height={76} rx={16} fill={['#ef476f', '#ffd166', '#06d6a0'][i]} opacity={interpolate(p, [i * 0.25, i * 0.25 + 0.3], [0, 1], clamp)} />)}
        <Txt x={640} y={590} size={40} w={900}>AI se seekho, banao</Txt>
      </svg>
    </Card>
  );
};

const PortfolioDoor: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const open = interpolate(progress(f, dur, 6), [0.2, 0.9], [0, 1], clamp);
  return (
    <Card tint="#e9f1ff">
      <svg width={900} height={620}>
        <rect x={190} y={60} width={520} height={480} rx={10} fill="#9db4dc" />
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={225 + (i % 3) * 160} y={90 + Math.floor(i / 3) * 70} width={100} height={44} rx={6} fill="#dbe6fa" />)}
        <rect x={360} y={280} width={180} height={260} fill="#14182a" />
        <g transform={`translate(360 280) scale(${1 - open * 0.8} 1)`}><rect width={180} height={260} fill="#6d4426" /><circle cx={150} cy={140} r={10} fill="#ffd400" /></g>
        <g transform={`translate(${130 - open * 0} ${420 - open * 40})`}><rect width={130} height={100} rx={10} fill="#ffd166" stroke="#e09f00" strokeWidth={6} /><Txt x={65} y={62} size={30} w={900}>Kaam</Txt></g>
        <Txt x={450} y={590} size={44} w={900}>Company ko dikhega</Txt>
      </svg>
    </Card>
  );
};

export const CAREER_CARDS: Record<string, React.FC<P>> = {
  cap_vs_toolbox: CapVsToolbox, gate_crowd: GateCrowd, certificate: Certificate, desk_build: DeskBuild,
  tool_cards: ToolCards, bot_helper_build: BotHelperBuild, portfolio_door: PortfolioDoor,
};
