// Example cards about building habits (video 01 and habit topics).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};

const TwoMinuteRing: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const a = p * (Math.PI / 3);
  return (
    <Card tint="#14182a">
      <svg width={900} height={620}>
        <g transform="translate(450 290)">
          <circle r={220} fill="none" stroke="#2c3354" strokeWidth={34} />
          <path d={`M0 -220 A220 220 0 0 1 ${220 * Math.sin(a)} ${-220 * Math.cos(a)}`} fill="none" stroke="#ffd400" strokeWidth={34} strokeLinecap="round" />
          <Txt x={0} y={50} size={190} fill="#fff" w={900}>2</Txt>
          <Txt x={0} y={120} size={50} fill="#ffd400" w={800}>minute</Txt>
        </g>
        <Txt x={450} y={600} size={40} fill="#c9d1e0" w={700}>Poore ghante ka sirf ek chhota hissa</Txt>
      </svg>
    </Card>
  );
};

const TinyStartBar: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#eef7ff">
      <svg width={900} height={620}>
        <Txt x={80} y={150} size={44} anchor="start" w={800}>Bada kaam</Txt>
        <rect x={80} y={180} width={740} height={70} rx={20} fill="#d3dcec" />
        <Txt x={80} y={380} size={44} anchor="start" w={800}>Shuruaat</Txt>
        <rect x={80} y={410} width={740} height={70} rx={20} fill="#d3dcec" />
        <rect x={80} y={410} width={740 * 0.12 * (0.4 + p * 0.6)} height={70} rx={20} fill="#2a9d8f" />
        <Txt x={450} y={560} size={52} fill="#2a9d8f" w={900}>Bas 2 minute</Txt>
      </svg>
    </Card>
  );
};

const Book: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => (
  <g><rect x={x} y={y} width={w} height={h} rx={6} fill={c} /><rect x={x + 14} y={y + h * 0.4} width={w - 28} height={8} rx={4} fill="#ffffff88" /></g>
);

const BookPage: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const s = pop(f, 8);
  return (
    <Card tint="#fff8e8">
      <svg width={900} height={620}>
        {[0, 1, 2, 3, 4].map((i) => <Book key={i} x={70 + (i % 2) * 14} y={470 - i * 66} w={250} h={58} c={['#e5484d', '#3b82f6', '#2a9d8f', '#f4a261', '#8b5cf6'][i]} />)}
        <path d="M360 330 L 470 330 l -24 -22 m 24 22 l -24 22" stroke="#14182a" strokeWidth={10} fill="none" strokeLinecap="round" />
        <g transform={`translate(640 330) scale(${s})`}>
          <rect x={-130} y={-190} width={260} height={340} rx={12} fill="#fff" stroke="#14182a" strokeWidth={8} />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-96} y={-150 + i * 40} width={i === 5 ? 120 : 192} height={11} rx={5} fill="#c9d1e0" />)}
        </g>
        <Txt x={450} y={590} size={48} w={900}>Bas ek page</Txt>
      </svg>
    </Card>
  );
};

const GymShoes: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const s = pop(f, 8);
  return (
    <Card tint="#fff1e6">
      <svg width={900} height={620}>
        <g transform="translate(240 350)">
          <rect x={-130} y={-14} width={260} height={28} rx={10} fill="#14182a" /><rect x={-170} y={-70} width={50} height={140} rx={12} fill="#475569" /><rect x={120} y={-70} width={50} height={140} rx={12} fill="#475569" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-110 + i * 110} -110 q 10 -26 0 -40`} stroke="#3b82f6" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        </g>
        <path d="M410 330 L 500 330 l -22 -22 m 22 22 l -22 22" stroke="#14182a" strokeWidth={10} fill="none" strokeLinecap="round" />
        <g transform={`translate(680 360) scale(${s})`}>
          <path d="M-110 40 v -80 q 0 -30 30 -30 h 40 q 20 0 40 30 q 30 30 110 36 q 20 2 20 20 v 24 z" fill="#f77f00" />
          <rect x={-120} y={34} width={250} height={26} rx={12} fill="#14182a" />
          <path d="M-60 -10 l 40 14 M-30 -30 l 40 14" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </g>
        <Txt x={450} y={590} size={48} w={900}>Bas joote pehno</Txt>
      </svg>
    </Card>
  );
};

const NotesOpen: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const open = interpolate(progress(f, dur, 6), [0, 1], [0, 1], clamp);
  return (
    <Card tint="#eef7f0">
      <svg width={900} height={620}>
        {[0, 1, 2, 3].map((i) => <Book key={i} x={50} y={480 - i * 70} w={260} h={62} c={['#64748b', '#94a3b8', '#7c8aa0', '#a8b3c4'][i]} />)}
        <path d="M340 330 L 430 330 l -22 -22 m 22 22 l -22 22" stroke="#14182a" strokeWidth={10} fill="none" strokeLinecap="round" />
        <g transform="translate(640 340)">
          <rect x={-200 * (0.4 + open * 0.6)} y={-160} width={200 * (0.4 + open * 0.6)} height={300} rx={10} fill="#fff" stroke="#2a9d8f" strokeWidth={8} />
          <rect x={0} y={-160} width={200 * (0.4 + open * 0.6)} height={300} rx={10} fill="#fff" stroke="#2a9d8f" strokeWidth={8} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={24} y={-110 + i * 46} width={150 * open} height={10} rx={5} fill="#2a9d8f" opacity={0.7} />)}
        </g>
        <Txt x={450} y={590} size={48} w={900}>Bas notes kholo</Txt>
      </svg>
    </Card>
  );
};

const SeedToTree: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#eaf7ee">
      <svg width={900} height={620}>
        <rect x={0} y={470} width={900} height={150} fill="#8b5e3c" />
        <rect x={436} y={470 - 240 * p} width={28} height={240 * p} rx={10} fill="#8b5e3c" />
        <g transform={`translate(450 ${470 - 240 * p}) scale(${0.2 + p * 0.9})`}>
          <circle cx={-70} cy={0} r={90} fill="#52b788" /><circle cx={70} cy={0} r={90} fill="#40916c" /><circle cx={0} cy={-70} r={100} fill="#74c69d" />
        </g>
        <ellipse cx={450} cy={478} rx={18} ry={10} fill="#5a3b22" />
        <Txt x={450} y={560} size={46} fill="#fff" w={900}>Chhota dikhta hai, par badhta hai</Txt>
      </svg>
    </Card>
  );
};

const StartLine: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const go = interpolate(progress(f, dur, 10), [0.5, 1], [0, 1], clamp);
  return (
    <Card tint="#fff6e0">
      <svg width={900} height={620}>
        <rect x={0} y={430} width={900} height={190} fill="#e9c46a" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={96} y={430 + i * 24} width={24} height={24} fill={i % 2 ? '#14182a' : '#fff'} />)}
        <g transform={`translate(${150 + go * 440} 420)`}>
          <circle cy={-150} r={30} fill="#c68863" /><rect x={-22} y={-120} width={44} height={80} rx={14} fill="#1f8a8a" /><path d={`M-14 -40 l ${-20 - go * 10} 40 M14 -40 l ${20 + go * 12} 40`} stroke="#2f3e5c" strokeWidth={16} strokeLinecap="round" />
        </g>
        <g transform={`translate(720 150) scale(${1 + 0.06 * Math.sin(f / 4)})`}><circle r={86} fill="#2a9d8f" /><Txt x={0} y={26} size={72} fill="#fff" w={900}>GO</Txt></g>
        <Txt x={450} y={590} size={46} w={900}>Asli ladaai: shuruaat</Txt>
      </svg>
    </Card>
  );
};

const MomentumBall: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const t = p * p;
  const x = 90 + t * 620; const y = 190 + t * 250;
  return (
    <Card tint="#eef4ff">
      <svg width={900} height={620}>
        <path d="M60 220 L 820 520" stroke="#14182a" strokeWidth={14} strokeLinecap="round" />
        {[1, 2, 3].map((k) => <circle key={k} cx={x - k * 40 * t} cy={y - 24 - k * 11 * t} r={26 - k * 5} fill="#3b82f6" opacity={0.25 / k * 2} />)}
        <circle cx={x} cy={y - 24} r={34} fill="#3b82f6" />
        <Txt x={450} y={590} size={46} w={900}>Ek baar chala, to chalta gaya</Txt>
      </svg>
    </Card>
  );
};

const NoteCard: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff8e1">
      <svg width={900} height={620}>
        <g transform={`translate(450 300) rotate(-2) scale(${pop(f, 4)})`}>
          <rect x={-340} y={-230} width={680} height={460} rx={22} fill="#fffdf6" stroke="#e0c14a" strokeWidth={8} />
          <rect x={-340} y={-230} width={90} height={460} rx={22} fill="#fbe38e" />
          <Txt x={-210} y={-120} size={42} anchor="start" w={800}>{typed(show.text ?? 'Meri 2 minute wali aadat:', f, dur, 6)}</Txt>
          {[0, 1, 2].map((i) => <rect key={i} x={-210} y={-50 + i * 70} width={480} height={6} rx={3} fill="#e8dfb4" />)}
          <rect x={-210} y={150} width={44} height={44} rx={8} fill="none" stroke="#2a9d8f" strokeWidth={6} />
        </g>
      </svg>
    </Card>
  );
};

export const HABIT_CARDS: Record<string, React.FC<P>> = {
  two_minute_ring: TwoMinuteRing, tiny_start_bar: TinyStartBar, book_page: BookPage, gym_shoes: GymShoes, notes_open: NotesOpen,
  seed_to_tree: SeedToTree, start_line: StartLine, momentum_ball: MomentumBall, note_card: NoteCard,
};
