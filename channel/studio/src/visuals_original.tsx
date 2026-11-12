// Example cards for the "copy vs original thinking" video (12): templated work, an odd-one-out idea, and AI as helper.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress, Icon} from './visuals';
import {Robot} from './robot';
import {Bubble, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

// Left desk: identical papers being copied. Right desk: a fresh sketch with a bulb.
const CopyVsNew: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#fff4ea">
      <svg width={900} height={620}>
        <line x1={450} y1={60} x2={450} y2={560} stroke="#d5c3ad" strokeWidth={6} strokeDasharray="14 12" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={90 + i * 22} y={170 + i * 26} width={200} height={260} rx={12} fill="#fff" stroke="#8a8f9c" strokeWidth={5} opacity={interpolate(p, [i / 6, i / 6 + 0.3], [0, 1], clamp)} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={116 + i * 22} y={220 + i * 26} width={148} height={14} rx={7} fill="#c0c6d4" />)}
        <Txt x={230} y={510} size={44} w={900}>Copy</Txt>
        <g transform={`translate(${620} ${300}) scale(${pop(f, 6)})`}>
          <rect x={-110} y={-130} width={220} height={260} rx={14} fill="#fff" stroke="#e8590c" strokeWidth={6} />
          <path d="M-70 40 Q -30 -70 10 0 T 70 -40" stroke="#e8590c" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={0} cy={-190} r={46} fill="#ffd400" /><rect x={-16} y={-146} width={32} height={22} fill="#8a5a2b" />
        </g>
        <Txt x={620} y={510} size={44} w={900}>Naya</Txt>
      </svg>
    </Card>
  );
};

// A stamp pressing identical posters again and again, Bolt watching and learning it.
const TemplateStamp: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const press = Math.abs(Math.sin(f / 7)) * 70;
  const n = Math.min(6, 1 + Math.floor(f / 10));
  return (
    <Card tint="#eef0ff">
      <svg width={900} height={620}>
        <rect x={60} y={430} width={780} height={26} rx={10} fill="#5b6ee1" />
        {Array.from({length: 6}).map((_, i) => <g key={i} opacity={i < n ? 1 : 0}><rect x={90 + i * 110} y={350} width={90} height={80} rx={8} fill="#fff" stroke="#5b6ee1" strokeWidth={5} /><rect x={104 + i * 110} y={366} width={62} height={10} rx={5} fill="#aab4f2" /><rect x={104 + i * 110} y={388} width={40} height={10} rx={5} fill="#aab4f2" /></g>)}
        <g transform={`translate(${160 + Math.min(n - 1, 5) * 110} ${120 + press})`}><rect x={-36} y={0} width={72} height={90} rx={10} fill="#e5484d" /><rect x={-14} y={-90} width={28} height={92} rx={10} fill="#8a5a2b" /></g>
        <Robot x={760} y={330} s={0.5} mood="think" />
        <Txt x={450} y={560} size={44} w={900}>Wahi template, baar-baar</Txt>
      </svg>
    </Card>
  );
};

// A row of identical grey blocks with one bright, different idea standing out. Bolt looks puzzled at the grey ones.
const OddOneOut: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#f4f0fa">
      <svg width={900} height={620}>
        {Array.from({length: 7}).map((_, i) => {
          const odd = i === 4;
          return <rect key={i} x={50 + i * 116} y={odd ? 190 - 30 * p : 230} width={96} height={odd ? 200 : 140} rx={18} fill={odd ? '#ff7a00' : '#c8ccd8'} />;
        })}
        <g transform={`translate(${50 + 4 * 116 + 48} ${130 - 30 * p}) scale(${pop(f, 6)})`}><circle r={40} fill="#ffd400" /><Txt x={0} y={14} size={44}>★</Txt></g>
        <Robot x={150} y={560} s={0.55} mood="confused" />
        <Txt x={560} y={560} size={42} w={900}>Naya idea alag dikhta hai</Txt>
      </svg>
    </Card>
  );
};

// A risk meter: the "only copying" zone is red, the "own idea" zone is green.
const RiskMeter: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const a = interpolate(p, [0, 1], [-70, -52], clamp);
  return (
    <Card tint="#fff1f1">
      <svg width={900} height={620}>
        <path d="M130 420 A 320 320 0 0 1 450 100" stroke="#e5484d" strokeWidth={70} fill="none" strokeLinecap="butt" />
        <path d="M450 100 A 320 320 0 0 1 770 420" stroke="#2a9d8f" strokeWidth={70} fill="none" />
        <g transform={`translate(450 420) rotate(${a})`}><rect x={-8} y={-290} width={16} height={290} rx={8} fill="#14182a" /></g>
        <circle cx={450} cy={420} r={30} fill="#14182a" />
        <Txt x={190} y={520} size={38} w={900}>Sirf copy</Txt><Txt x={710} y={520} size={38} w={900}>Apna idea</Txt>
        <Txt x={450} y={590} size={36} fill="#5b6275" w={800}>Kuch log aisa maante hain</Txt>
      </svg>
    </Card>
  );
};

// Think first (a head with a bulb), then ask Bolt for help.
const ThinkThenAsk: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#eaf7ff">
      <svg width={900} height={620}>
        <Icon x={170} y={330} s={5.5} c="#14182a" />
        <g opacity={interpolate(p, [0, 0.35], [0, 1], clamp)}><circle cx={240} cy={110} r={56} fill="#ffd400" /><rect x={222} y={162} width={36} height={24} rx={6} fill="#8a5a2b" /></g>
        <Txt x={170} y={470} size={40} w={900}>Pehle khud</Txt>
        <path d="M330 300 L 520 300" stroke="#14182a" strokeWidth={10} strokeLinecap="round" opacity={interpolate(p, [0.4, 0.6], [0, 1], clamp)} />
        <path d="M500 270 L 540 300 L 500 330" stroke="#14182a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(p, [0.4, 0.6], [0, 1], clamp)} />
        <g opacity={interpolate(p, [0.55, 0.85], [0, 1], clamp)}><Robot x={710} y={500} s={0.75} mood="happy" talk /><Txt x={710} y={560} size={40} w={900}>Phir AI se</Txt></g>
      </svg>
    </Card>
  );
};

// A fingerprint-like signature stamp: "this one is mine".
const OwnFingerprint: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#fdf0f6">
      <svg width={900} height={620}>
        <g transform="translate(450 290)">
          {[40, 80, 120, 160, 200].map((r, i) => <path key={r} d={`M${-r} 40 A ${r} ${r} 0 0 1 ${r} 40`} stroke="#d6336c" strokeWidth={14} fill="none" strokeLinecap="round" opacity={interpolate(p, [i / 6, i / 6 + 0.25], [0, 1], clamp)} />)}
          <path d="M0 40 L 0 190" stroke="#d6336c" strokeWidth={14} strokeLinecap="round" opacity={p} />
        </g>
        <g transform={`translate(450 560) scale(${pop(f, 14)})`}><rect x={-190} y={-44} width={380} height={72} rx={36} fill="#14182a" /><Txt x={0} y={8} size={40} fill="#fff" w={900}>Ye mera hai</Txt></g>
      </svg>
    </Card>
  );
};

// A template where only one tile has been changed by hand (highlighted).
const TemplateTwist: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#effaf3">
      <svg width={900} height={620}>
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => {
          const twist = r === 1 && c === 2;
          return <rect key={`${r}${c}`} x={170 + c * 190} y={90 + r * 140} width={170} height={120} rx={18} fill={twist ? '#ff7a00' : '#cfd6e4'} stroke={twist ? '#14182a' : 'none'} strokeWidth={6} />;
        }))}
        <g transform={`translate(${170 + 2 * 190 + 150} ${90 + 140 + 10}) rotate(${-20 + 4 * Math.sin(f / 5)}) scale(${pop(f, 8)})`}><rect x={-6} y={-60} width={12} height={80} rx={5} fill="#8a5a2b" /><path d="M-6 20 L 6 20 L 0 44 Z" fill="#14182a" /></g>
        <Bubble x={170} y={520} w={560} h={70} s={p}><Txt x={280} y={46} size={34} w={800}>Template + ek badlaav apna</Txt></Bubble>
      </svg>
    </Card>
  );
};

export const ORIGINAL_CARDS: Record<string, React.FC<P>> = {
  copy_vs_new: CopyVsNew, template_stamp: TemplateStamp, odd_one_out: OddOneOut, risk_meter: RiskMeter,
  think_then_ask: ThinkThenAsk, own_fingerprint: OwnFingerprint, template_twist: TemplateTwist,
};
