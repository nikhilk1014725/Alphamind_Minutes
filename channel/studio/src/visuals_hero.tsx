// Example cards about heroes (video 03, A. P. J. Abdul Kalam) and wisdom (video 04, Bhagavad Gita 2.47).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Bubble, Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};

// ---- Kalam ----
const KalamPurse: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff1de">
      <svg width={900} height={620}>
        <g transform={`translate(450 330) scale(${pop(f, 4)})`}>
          <rect x={-190} y={-110} width={380} height={230} rx={34} fill="#8b5e3c" stroke="#5a3b22" strokeWidth={10} />
          <path d="M-190 -60 h 380" stroke="#5a3b22" strokeWidth={8} />
          <circle cx={130} cy={0} r={32} fill="#ffd400" stroke="#5a3b22" strokeWidth={6} />
          <Txt x={0} y={60} size={110} fill="#fff1de" w={900}>?</Txt>
        </g>
        {[0, 1].map((i) => <circle key={i} cx={620 + i * 70} cy={200 + ((f * 3 + i * 40) % 260)} r={18} fill="#ffd400" opacity={0.7} />)}
        <Txt x={450} y={580} size={46} w={900}>Ghar mein paison ki tangi</Txt>
      </svg>
    </Card>
  );
};

const PilotDream: React.FC<P> = () => {
  const f = useCurrentFrame();
  const y = Math.sin(f / 12) * 12;
  return (
    <Card tint="#d9eeff">
      <svg width={900} height={620}>
        <ellipse cx={200} cy={150} rx={120} ry={44} fill="#fff" opacity={0.9} /><ellipse cx={700} cy={110} rx={110} ry={40} fill="#fff" opacity={0.9} />
        <g transform={`translate(450 ${300 + y}) rotate(-8)`}>
          <ellipse rx={190} ry={44} fill="#e8eef7" stroke="#475569" strokeWidth={8} />
          <path d="M-20 -10 L -120 -140 L -70 -140 L 40 -10 z" fill="#94a3b8" /><path d="M-20 10 L -120 140 L -70 140 L 40 10 z" fill="#94a3b8" />
          <path d="M-190 0 L -250 -50 L -230 0 L -250 50 z" fill="#ef476f" />
          <ellipse cx={90} cy={-12} rx={46} ry={22} fill="#4de1ff" opacity={0.8} />
        </g>
        <Txt x={450} y={580} size={46} w={900}>Sapna: fighter pilot</Txt>
      </svg>
    </Card>
  );
};

const IndiaMissile: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#ffffff">
      <svg width={900} height={620}>
        <rect y={90} width={900} height={110} fill="#ff9933" /><rect y={200} width={900} height={110} fill="#f7f7f7" /><rect y={310} width={900} height={110} fill="#138808" />
        <circle cx={450} cy={255} r={42} fill="none" stroke="#1f3c88" strokeWidth={6} />
        {Array.from({length: 12}).map((_, i) => <line key={i} x1={450} y1={255} x2={450 + 40 * Math.cos((i * Math.PI) / 6)} y2={255 + 40 * Math.sin((i * Math.PI) / 6)} stroke="#1f3c88" strokeWidth={2} />)}
        <g transform={`translate(${120 + p * 560} 255) rotate(-6)`}>
          <path d="M-120 -22 h 150 l 60 22 l -60 22 h -150 z" fill="#e8eef7" stroke="#475569" strokeWidth={6} />
          <path d="M-120 -22 l -30 -30 h 24 l 26 30 z M-120 22 l -30 30 h 24 l 26 -30 z" fill="#ef476f" />
          <circle cx={-150} cy={0} r={18 + 8 * Math.sin(f / 3)} fill="#ffd400" />
        </g>
        <rect x={110} y={470} width={680} height={90} rx={26} fill="#1f2a44" /><Txt x={450} y={530} size={50} fill="#ffd400" w={900}>{show.label ?? 'Missile Man of India'}</Txt>
      </svg>
    </Card>
  );
};

const PresidentChair: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const s = pop(f, 6);
  return (
    <Card tint="#fdf3e0">
      <svg width={900} height={620}>
        <g transform={`translate(450 60) scale(${s})`} style={{transformOrigin: '450px 60px'}}>
          <path d="M-180 220 q 0 -150 180 -150 q 180 0 180 150 z" fill="#d9a066" /><rect x={-210} y={220} width={420} height={50} fill="#c58a4a" />
          {[-150, -75, 0, 75, 150].map((x) => <rect key={x} x={x - 14} y={160} width={28} height={60} fill="#f6dcb0" />)}
          <line x1={0} y1={-20} x2={0} y2={70} stroke="#475569" strokeWidth={8} /><path d="M0 -20 h 70 v 40 h -70 z" fill="#ff9933" />
        </g>
        <g transform="translate(450 440)">
          <rect x={-90} y={-70} width={180} height={150} rx={16} fill="#8b1d2c" /><rect x={-110} y={-100} width={220} height={50} rx={22} fill="#a3283a" />
          <rect x={-70} y={80} width={20} height={50} fill="#5a1220" /><rect x={50} y={80} width={20} height={50} fill="#5a1220" />
        </g>
        <Txt x={450} y={590} size={44} w={900}>{show.sub ? `${show.label ?? 'Rashtrapati'}: ${show.sub}` : show.label ?? 'Rashtrapati'}</Txt>
      </svg>
    </Card>
  );
};

const DreamShatter: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 8);
  const shards = [[-110, -40, -20], [20, -70, 25], [110, 10, -35], [-40, 60, 15], [70, 70, 40]];
  return (
    <Card tint="#e9eefc">
      <svg width={900} height={620}>
        <ellipse cx={450} cy={300} rx={330} ry={200} fill="#fff" stroke="#c9d1e0" strokeWidth={8} />
        {[0, 1, 2].map((i) => <circle key={i} cx={170 + i * 14} cy={470 + i * 26} r={10 + i * 6} fill="#fff" stroke="#c9d1e0" strokeWidth={4} />)}
        <g transform="translate(450 300)">
          {shards.map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x * p * 1.3} ${y * p * 1.3 + p * p * 90}) rotate(${r * p * 3})`} opacity={1 - p * 0.35}>
              <path d={['M-70 -30 l 70 -10 l -20 50 z', 'M0 -40 l 70 20 l -50 30 z', 'M30 -10 l 70 30 l -60 10 z', 'M-60 10 l 40 -20 l 20 50 z', 'M-20 30 l 60 0 l -30 40 z'][i]} fill="#94a3b8" stroke="#475569" strokeWidth={5} />
            </g>
          ))}
          {p < 0.15 && <path d="M-110 -30 l 220 0" stroke="#e5484d" strokeWidth={8} />}
        </g>
        <path d={`M120 140 l ${60 * p} ${40 * p} l -30 ${20 * p}`} stroke="#e5484d" strokeWidth={6} fill="none" strokeLinecap="round" />
        <Txt x={450} y={580} size={46} w={900}>Sapna toot gaya</Txt>
      </svg>
    </Card>
  );
};

// ---- Gita ----
const WorryMind: React.FC<P> = () => {
  const f = useCurrentFrame();
  const words = [['Result?', 150, 150], ['Kya hoga?', 640, 130], ['Marks?', 100, 400], ['Dar...', 700, 380]] as const;
  return (
    <Card tint="#f0eef7">
      <svg width={900} height={620}>
        <g transform="translate(450 350)">
          <circle cy={-90} r={110} fill="#c68863" /><path d="M-190 280 q 0 -190 190 -190 q 190 0 190 190 z" fill="#475569" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-70 + i * 70} -150 q 30 -40 0 -80`} stroke="#7c3aed" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 9 + i))} />)}
        </g>
        {words.map(([w, x, y], i) => <g key={w} transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 8}) scale(${pop(f, 4 + i * 5)})`}><Bubble x={-90} y={-40} w={180} h={64} fill="#fff" stroke="#c9b8f0"><Txt x={90} y={42} size={34} w={800}>{w}</Txt></Bubble></g>)}
      </svg>
    </Card>
  );
};

const KarmPhal: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  const [a, b] = show.items ?? ['Phal', 'Karm'];
  const lit = show.highlight;
  return (
    <Card tint="#f4f9ec">
      <svg width={900} height={620}>
        <g opacity={lit === 1 ? 0.45 : 1} transform={`translate(0 ${-p * 40})`}>
          <path d="M240 140 q 0 -50 50 -50 q 50 0 50 50 q 0 50 -50 70 q -50 -20 -50 -70 z" fill="#ef476f" /><rect x={285} y={60} width={10} height={36} fill="#40916c" /><path d="M290 70 q 40 -40 70 0 q -40 20 -70 0z" fill="#52b788" />
          <path d="M140 300 q 60 20 120 0 M320 300 q 60 20 120 0" stroke="#94a3b8" strokeWidth={6} fill="none" strokeDasharray="12 10" />
          <Txt x={290} y={350} size={46} w={900}>{a}</Txt>
        </g>
        <g opacity={lit === 0 ? 0.45 : 1}>
          <rect x={590} y={300} width={40} height={180} rx={14} fill="#8b5e3c" transform="rotate(20 610 390)" />
          <path d="M560 470 q 50 -30 130 0 l -20 40 h -90 z" fill="#475569" />
          <path d="M520 560 h 260" stroke="#8b5e3c" strokeWidth={14} strokeLinecap="round" />
          <Txt x={660} y={350} size={46} w={900}>{b}</Txt>
          <circle cx={680 + 12 * Math.sin(f / 4)} cy={430} r={8} fill="#fff" opacity={0.7} />
        </g>
      </svg>
    </Card>
  );
};

const ResultSheet: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#eef0f8">
      <svg width={900} height={620}>
        <g transform={`translate(450 280) rotate(${Math.sin(f / 20) * 2})`}>
          <rect x={-170} y={-190} width={340} height={380} rx={12} fill="#fff" stroke="#c9d1e0" strokeWidth={6} />
          <Txt x={0} y={-110} size={52} w={900}>{(show.items?.[0] ?? 'Exam result')}</Txt>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-120} y={-60 + i * 46} width={i === 3 ? 140 : 240} height={11} rx={5} fill="#d3dcec" />)}
        </g>
        <rect x={250} y={80} width={400} height={410} rx={20} fill="#9ad1f5" opacity={0.35} stroke="#7aa7f5" strokeWidth={8} />
        <g transform="translate(450 330)"><rect x={-46} y={-10} width={92} height={74} rx={14} fill="#ffd400" /><path d="M-26 -10 v -28 a 26 26 0 0 1 52 0 v 28" fill="none" stroke="#e09f00" strokeWidth={12} /></g>
        <Txt x={450} y={580} size={44} w={900}>Haath se bahar</Txt>
      </svg>
    </Card>
  );
};

const StudyDesk: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#fff6e0">
      <svg width={900} height={620}>
        <rect x={60} y={430} width={780} height={40} rx={10} fill="#8b5e3c" />
        <g transform="translate(300 430)"><path d="M-150 0 l 150 -60 l 150 60 z" fill="#fff" stroke="#14182a" strokeWidth={6} /><path d="M0 -60 v 60" stroke="#14182a" strokeWidth={6} /></g>
        <g transform="translate(660 430)"><rect x={-8} y={-190} width={16} height={190} fill="#475569" /><path d="M-70 -190 h 140 l -30 -60 h -80 z" fill="#ffd400" /><path d={`M-70 -190 h 140 l 60 ${150 * p} h -260 z`} fill="#ffd40033" /></g>
        <g transform="translate(120 130)"><circle r={70} fill="#fff" stroke="#14182a" strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-46} stroke="#14182a" strokeWidth={7} /><line x1={0} y1={0} x2={32} y2={14} stroke="#e5484d" strokeWidth={7} transform={`rotate(${f * 2})`} /></g>
        <Txt x={450} y={560} size={46} w={900}>{show.items?.[1] ?? 'Aaj ki padhai'}</Txt>
      </svg>
    </Card>
  );
};

const ArrowTarget: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#fff1e6">
      <svg width={900} height={620}>
        <g transform="translate(640 290)">{[170, 125, 80, 38].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#fff' : '#e5484d'} stroke="#14182a" strokeWidth={4} />)}</g>
        <path d="M60 290 Q 120 220 120 290 Q 120 360 60 290" fill="none" stroke="#8b5e3c" strokeWidth={14} strokeLinecap="round" />
        <line x1={110} y1={290} x2={110 + 480 * p} y2={290} stroke="#14182a" strokeWidth={10} strokeLinecap="round" />
        <path d={`M${110 + 480 * p} 290 l -26 -14 v 28 z`} fill="#14182a" />
        <line x1={110} y1={290} x2={800} y2={290} stroke="#ffd400" strokeWidth={4} strokeDasharray="14 12" opacity={0.7} />
        <Txt x={450} y={580} size={46} w={900}>Nishana: sirf kaam</Txt>
      </svg>
    </Card>
  );
};

const WeightOff: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 6);
  return (
    <Card tint="#eaf4ff">
      <svg width={900} height={620}>
        <g transform={`translate(450 ${300 - p * 40})`}>
          <rect x={-300} y={-10} width={600} height={16} rx={8} fill="#14182a" />
          <g transform={`translate(-260 ${-40 + p * 140}) rotate(${p * 20})`} opacity={1 - p * 0.7}><rect x={-60} y={-80} width={120} height={90} rx={16} fill="#475569" /><Txt x={0} y={-22} size={34} fill="#fff" w={900}>Chinta</Txt></g>
          <g transform="translate(260 -30)"><rect x={-34} y={-60} width={68} height={50} rx={12} fill="#2a9d8f" /><Txt x={0} y={-24} size={22} fill="#fff" w={900}>Kaam</Txt></g>
        </g>
        <g transform="translate(450 470)"><circle cy={-120} r={46} fill="#c68863" /><rect x={-40} y={-76} width={80} height={110} rx={20} fill="#1f8a8a" /></g>
        <Txt x={450} y={590} size={44} w={900}>Chinta kam, kaam behtar</Txt>
      </svg>
    </Card>
  );
};

const OpenHands: React.FC<P> = ({dur, show}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff8e8">
      <svg width={900} height={620}>
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${450 + d * 175} 500) scale(${d} 1)`}>
            {/* palm facing up, fingers fanned up and inward, thumb out */}
            <path d="M-20 0 q -70 -10 -80 -70 l 6 -60 q 30 10 40 50 l 14 -150 q 34 -6 38 24 l 4 140 l 16 -170 q 34 -6 36 26 l -8 180 l 36 -120 q 26 -2 24 26 q -6 90 -40 150 q -30 40 -80 24 z" fill="#c68863" stroke="#9a603e" strokeWidth={6} strokeLinejoin="round" />
            <path d="M-100 -70 q -34 -30 -60 -76 q 24 -16 44 10 q 18 26 36 46 z" fill="#c68863" stroke="#9a603e" strokeWidth={6} strokeLinejoin="round" />
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${340 + i * 70} ${300 - (f * 2 + i * 30) % 120} l 0 -26`} stroke="#ffd400" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
        <Txt x={450} y={120} size={64} w={900}>{typed(show.text ?? 'Mere haath mein abhi kya hai?', f, dur, 6)}</Txt>
      </svg>
    </Card>
  );
};

export const HERO_CARDS: Record<string, React.FC<P>> = {
  kalam_purse: KalamPurse, dream_shatter: DreamShatter, pilot_dream: PilotDream, india_missile: IndiaMissile, president_chair: PresidentChair,
  worry_mind: WorryMind, karm_phal: KarmPhal, result_sheet: ResultSheet, study_desk: StudyDesk,
  arrow_target: ArrowTarget, weight_off: WeightOff, open_hands: OpenHands,
};
