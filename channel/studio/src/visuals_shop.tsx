// Example cards about a shop and its customers on a phone group (video 09 and small-business topics).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Robot} from './robot';
import {Bubble, Phone, Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};
const GREEN = '#1fa855';

const ShopFront: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label = 'DUKAAN'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-40} width={340} height={230} fill="#f4d8a8" /><rect x={-60} y={50} width={120} height={140} fill="#6d4426" />
    <rect x={-150} y={60} width={70} height={60} fill="#9ad1f5" /><rect x={80} y={60} width={70} height={60} fill="#9ad1f5" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${-180 + i * 45} -40 h45 v 46 q -22 22 -45 0 z`} fill={i % 2 ? '#fff' : '#e5484d'} />)}
    <rect x={-100} y={-96} width={200} height={50} rx={10} fill="#1f2a44" /><Txt x={0} y={-60} size={34} fill="#ffd400" w={900}>{label}</Txt>
  </g>
);

const ShopSign: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff1dd">
      <svg width={900} height={620}>
        <ShopFront x={300} y={260} s={1.5} />
        <g transform={`translate(700 140) scale(${pop(f, 8)})`}>
          <rect width={200} height={170} rx={24} fill={GREEN} /><path d="M40 170 l -14 40 l 50 -40 z" fill={GREEN} />
          <Txt x={100} y={108} size={100} w={900}>💬</Txt>
        </g>
        <Txt x={450} y={590} size={44} w={900}>Aaj ka ek kaam</Txt>
      </svg>
    </Card>
  );
};

const WaChannel: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#e6f6ec">
      <svg width={900} height={620}>
        <Phone x={300} y={30} s={1} tint="#ece5dd">
          <rect width={300} height={70} rx={32} fill={GREEN} /><circle cx={44} cy={36} r={22} fill="#fff" /><Txt x={80} y={46} size={30} fill="#fff" anchor="start" w={800}>Dukaan ke offers</Txt>
          <g transform={`translate(24 ${120 + (1 - pop(f, 8)) * 40})`} opacity={pop(f, 8)}><rect width={252} height={120} rx={18} fill="#fff" /><Txt x={20} y={52} size={26} anchor="start" w={700}>{typed(show.text ?? 'Naye offers yahan', f, dur, 10)}</Txt></g>
        </Phone>
        <ShopFront x={130} y={380} s={0.55} />
      </svg>
    </Card>
  );
};

const WaJoin: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#e6f6ec">
      <svg width={900} height={620}>
        <circle cx={450} cy={290} r={130} fill={GREEN} /><Txt x={450} y={320} size={110} w={900}>💬</Txt>
        {Array.from({length: 8}).map((_, i) => {
          const a = (i / 8) * Math.PI * 2; const r = 300 - 170 * interpolate(p, [i * 0.08, i * 0.08 + 0.5], [0, 1], clamp);
          return <g key={i} transform={`translate(${450 + Math.cos(a) * r * 1.35} ${290 + Math.sin(a) * r * 0.85})`}><circle cy={-22} r={20} fill="#475569" /><path d="M-24 22 q0-44 24-44 q24 0 24 44 z" fill="#475569" /></g>;
        })}
        <Txt x={450} y={590} size={44} w={900}>Customer judte jaayein</Txt>
      </svg>
    </Card>
  );
};

const WaBroadcast: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const msgs = show.items ?? ['Naya maal aaya!', 'Aaj special discount'];
  return (
    <Card tint="#e6f6ec">
      <svg width={900} height={620}>
        <Phone x={300} y={30} s={1} tint="#ece5dd">
          <rect width={300} height={70} rx={32} fill={GREEN} /><Txt x={150} y={46} size={30} fill="#fff" w={800}>Dukaan ke offers</Txt>
          {msgs.map((m, i) => <g key={i} transform={`translate(24 ${120 + i * 150}) scale(${pop(f, 6 + i * Math.max(8, dur * 0.3))})`}><rect width={252} height={110} rx={18} fill="#dcf8c6" /><Txt x={126} y={64} size={28} w={800}>{m}</Txt></g>)}
        </Phone>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${130 + i * 0} ${200 + i * 110})`}><circle r={26} fill="#475569" opacity={pop(f, 12 + i * 8)} /><path d="M34 0 l 40 0" stroke={GREEN} strokeWidth={8} strokeLinecap="round" opacity={pop(f, 14 + i * 8)} /></g>)}
      </svg>
    </Card>
  );
};

const MindBubble: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff1dd">
      <svg width={900} height={620}>
        <g transform="translate(260 330)"><circle cy={-120} r={90} fill="#c68863" /><path d="M-140 250 q0 -260 140 -260 q140 0 140 260 z" fill="#475569" /></g>
        {[0, 1, 2].map((i) => <circle key={i} cx={380 + i * 40} cy={190 - i * 40} r={10 + i * 6} fill="#fff" stroke="#e0c9a6" strokeWidth={4} opacity={pop(f, 4 + i * 4)} />)}
        <g transform={`translate(520 40) scale(${pop(f, 14)})`} style={{transformOrigin: '520px 40px'}}>
          <ellipse cx={170} cy={120} rx={190} ry={120} fill="#fff" stroke="#e0c9a6" strokeWidth={6} />
          <ShopFront x={170} y={110} s={0.5} />
        </g>
        <Txt x={450} y={590} size={44} w={900}>Dimaag mein aap</Txt>
      </svg>
    </Card>
  );
};

const BotWritesMenu: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  const lines = (show.items ?? ['Menu', 'Naya maal', 'Offer']);
  return (
    <Card tint="#f1f5ff">
      <svg width={900} height={620}>
        <Robot x={200} y={560} s={0.95} mood="calm" talk />
        <g transform={`translate(430 60) rotate(${-2}) scale(${pop(f, 6)})`}>
          <rect width={400} height={500} rx={18} fill="#fffdf6" stroke="#e0c9a6" strokeWidth={6} />
          <Txt x={200} y={80} size={52} w={900}>{typed(lines[0], f, dur * 0.5, 6)}</Txt>
          {[1, 2].map((i) => <g key={i} transform={`translate(40 ${150 + i * 120})`}><rect width={320 * interpolate(f, [10 + i * 10, 28 + i * 10], [0, 1], clamp)} height={18} rx={9} fill="#e5484d" /><rect y={34} width={220 * interpolate(f, [14 + i * 10, 32 + i * 10], [0, 1], clamp)} height={14} rx={7} fill="#cbd5e1" /></g>)}
        </g>
      </svg>
    </Card>
  );
};

const VoiceToText: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#f1f5ff">
      <svg width={900} height={620}>
        <g transform={`translate(70 120) scale(${pop(f, 4)})`}>
          <Bubble x={0} y={0} w={250} h={150} fill="#fff5db" stroke="#ffd400"><Txt x={125} y={92} size={40} w={900}>Bol do...</Txt></Bubble>
        </g>
        <Robot x={440} y={560} s={0.8} mood="think" talk />
        <path d="M600 330 l 70 0" stroke="#1fa855" strokeWidth={10} strokeLinecap="round" markerEnd="" />
        <g transform={`translate(660 90) scale(${pop(f, dur * 0.4)})`} style={{transformOrigin: '660px 90px'}}>
          <rect width={210} height={380} rx={26} fill="#ece5dd" stroke="#1b2336" strokeWidth={8} />
          {[0, 1].map((i) => <g key={i} transform={`translate(18 ${50 + i * 140})`}><rect width={174 * interpolate(p, [i * 0.4, i * 0.4 + 0.4], [0, 1], clamp)} height={110} rx={16} fill="#dcf8c6" /></g>)}
        </g>
      </svg>
    </Card>
  );
};

const SeedToGroup: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#edf8e9">
      <svg width={900} height={620}>
        <rect x={0} y={470} width={900} height={150} fill="#8b5e3c" />
        <path d={`M450 470 q 0 ${-150 * p} 0 ${-150 * p}`} stroke="#52b788" strokeWidth={14} fill="none" strokeLinecap="round" />
        <g transform={`translate(450 ${470 - 160 * p}) scale(${0.3 + p * 0.9})`}><circle r={130} fill={GREEN} /><Txt x={0} y={34} size={110} w={900}>💬</Txt></g>
        <Txt x={450} y={560} size={44} fill="#fff" w={900}>Pehle ek group</Txt>
      </svg>
    </Card>
  );
};

export const SHOP_CARDS: Record<string, React.FC<P>> = {
  shop_sign: ShopSign, wa_channel: WaChannel, wa_join: WaJoin, wa_broadcast: WaBroadcast,
  mind_bubble: MindBubble, bot_writes_menu: BotWritesMenu, voice_to_text: VoiceToText, seed_to_group: SeedToGroup,
};
