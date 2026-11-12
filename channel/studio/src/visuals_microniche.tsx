// Example cards for the "micro niche" video (16): small problems big companies skip, one person plus AI can fill.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, Tick, clamp, pop, typed} from './vkit';
import {Robot} from './robot';

type P = {dur: number; show: Show};

// A giant walks past a row of tiny pebbles; one pebble glows once the giant has gone.
const GiantSkipsPebble: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const gx = interpolate(p, [0, 1], [60, 860], clamp);
  const step = Math.sin(f / 7);
  const glow = interpolate(p, [0.55, 0.85], [0, 1], clamp) * (0.6 + 0.4 * Math.sin(f / 6));
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <rect x={30} y={470} width={840} height={16} rx={8} fill="#9aa3b5" />
        <g transform={`translate(${gx} 470)`}>
          <rect x={-46} y={-170} width={34} height={170} rx={14} fill="#4b5873" transform={`rotate(${step * 14} -29 -170)`} />
          <rect x={12} y={-170} width={34} height={170} rx={14} fill="#4b5873" transform={`rotate(${-step * 14} 29 -170)`} />
          <rect x={-70} y={-310} width={140} height={150} rx={40} fill="#e5484d" />
          <circle cx={0} cy={-350} r={46} fill="#c68863" />
        </g>
        {[330, 420, 510, 600, 690].map((x, i) => <ellipse key={i} cx={x} cy={462} rx={12} ry={8} fill="#7d8a97" />)}
        <circle cx={600} cy={462} r={14 + 8 * glow} fill="none" stroke="#FFD400" strokeWidth={8} opacity={glow} />
        <Txt x={Math.max(160, Math.min(gx, 730))} y={70} size={38} w={900}>Badi company</Txt>
        <Txt x={600} y={550} size={36} w={900} o={interpolate(p, [0.6, 0.9], [0, 1], clamp)}>Chhoti problem</Txt>
      </svg>
    </Card>
  );
};

// A tall wall of bricks with one small gap; a person walks through the gap.
const GapInBigWall: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const px = interpolate(p, [0, 1], [110, 612], clamp);
  const gapX = 560;
  const bricks: {x: number; y: number}[] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
    const x = 20 + c * 100 + (r % 2) * 50;
    if (x + 92 > gapX && x < gapX + 104) continue;
    bricks.push({x, y: 90 + r * 66});
  }
  return (
    <Card tint="#fff7e8">
      <svg width={900} height={620}>
        {bricks.map((b, i) => <rect key={i} x={b.x} y={b.y} width={92} height={58} rx={8} fill="#c9b8a5" stroke="#a89682" strokeWidth={4} />)}
        <rect x={20} y={470} width={860} height={16} rx={8} fill="#9aa3b5" />
        <g transform={`translate(${px} 470)`}>
          <rect x={-26} y={-60} width={20} height={60} rx={9} fill="#4b5873" transform={`rotate(${Math.sin(f / 5) * 12} -16 -60)`} />
          <rect x={6} y={-60} width={20} height={60} rx={9} fill="#4b5873" transform={`rotate(${-Math.sin(f / 5) * 12} 16 -60)`} />
          <rect x={-34} y={-150} width={68} height={96} rx={26} fill="#4da8ff" />
          <circle cx={0} cy={-184} r={32} fill="#c68863" />
        </g>
        <Txt x={300} y={60} size={38} w={900}>Bahut badi deewar</Txt>
        <Txt x={640} y={545} size={36} w={900} o={interpolate(p, [0.55, 0.9], [0, 1], clamp)}>Chhota sa raasta</Txt>
      </svg>
    </Card>
  );
};

// A notebook page; three small annoyances are written, one gets circled.
const AnnoyanceNotebook: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const lines = ['Fees ka hisaab', 'Order yaad rakhna', 'Ghar ka saman'];
  const q = interpolate(p, [0.6, 0.95], [0, 1], clamp);
  return (
    <Card tint="#f4f7fb">
      <svg width={900} height={620}>
        <rect x={130} y={50} width={640} height={520} rx={22} fill="#fff" stroke="#14182a" strokeWidth={8} />
        <Txt x={450} y={120} size={36} fill="#5b6275" w={800}>Roz ki chhoti pareshaniyaan</Txt>
        {lines.map((t, i) => (
          <g key={i}>
            <line x1={180} y1={250 + i * 100} x2={720} y2={250 + i * 100} stroke="#e3e8f2" strokeWidth={5} />
            <text x={190} y={236 + i * 100} fontSize={46} fontWeight={800} fill="#14182a" fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">{typed(t, f, dur, 8 + i * 12)}</text>
          </g>
        ))}
        <ellipse cx={350} cy={222} rx={190} ry={44} fill="none" stroke="#e5484d" strokeWidth={8} strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - q)} />
      </svg>
    </Card>
  );
};

// Bolt hands over a tiny finished tool that fits the circled annoyance.
const BoltBuildsFix: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const tx = interpolate(p, [0.35, 1], [400, 640], clamp);
  const s = pop(f, 12);
  return (
    <Card tint="#eaf6f1">
      <svg width={900} height={620}>
        <rect x={40} y={470} width={820} height={18} rx={9} fill="#9aa3b5" />
        <rect x={330} y={360} width={240} height={20} rx={8} fill="#8a6a4a" /><rect x={350} y={380} width={16} height={90} fill="#8a6a4a" /><rect x={534} y={380} width={16} height={90} fill="#8a6a4a" />
        <Robot x={200} y={470} s={0.8} mood="happy" talk />
        <g transform={`translate(${tx} ${315 - 12 * Math.sin(f / 8)}) scale(${s})`}>
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={-9} y={-44} width={18} height={20} rx={4} fill="#e8590c" transform={`rotate(${i * 45 + f * 2})`} />)}
          <circle r={34} fill="#e8590c" /><circle r={14} fill="#eaf6f1" />
        </g>
        <g transform="translate(780 470)">
          <rect x={-22} y={-60} width={18} height={60} rx={8} fill="#4b5873" /><rect x={6} y={-60} width={18} height={60} rx={8} fill="#4b5873" />
          <rect x={-32} y={-150} width={64} height={96} rx={24} fill="#a78bfa" />
          <circle cx={0} cy={-182} r={30} fill="#c68863" />
          <line x1={-30} y1={-120} x2={-62} y2={-100} stroke="#c68863" strokeWidth={14} strokeLinecap="round" />
        </g>
        <Txt x={450} y={90} size={40} w={900}>AI ne banaya chhota hal</Txt>
      </svg>
    </Card>
  );
};

// Three people each try the tiny tool; a tick lands above each head.
const FewPeopleTryTool: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const cols = ['#4da8ff', '#2a9d8f', '#e8590c'];
  return (
    <Card tint="#f3effa">
      <svg width={900} height={620}>
        <rect x={40} y={470} width={820} height={18} rx={9} fill="#b9b2dc" />
        {[220, 450, 680].map((x, i) => {
          const t = Math.min(1, Math.max(0, pop(f, 14 + i * 12)));
          return (
            <g key={i} transform={`translate(${x} 470)`}>
              <rect x={-24} y={-70} width={20} height={70} rx={9} fill="#4b5873" /><rect x={6} y={-70} width={20} height={70} rx={9} fill="#4b5873" />
              <rect x={-40} y={-190} width={80} height={126} rx={28} fill={cols[i]} />
              <circle cx={0} cy={-228} r={36} fill="#c68863" />
              <rect x={14} y={-158} width={30} height={50} rx={8} fill="#14182a" /><rect x={19} y={-153} width={20} height={40} rx={5} fill="#7ee0c3" opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />
              <Tick x={0} y={-310} r={32} on={t} />
            </g>
          );
        })}
        <Txt x={450} y={90} size={40} w={900} o={interpolate(p, [0, 0.3], [0, 1], clamp)}>Wahi pareshani, kuch log</Txt>
      </svg>
    </Card>
  );
};

// The glowing pebble turns into a gold bar: a small problem that pays.
const PebbleTurnsGold: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const pebbleO = interpolate(p, [0.3, 0.55], [1, 0], clamp);
  const bar = interpolate(p, [0.4, 0.8], [0.2, 1], clamp);
  const sp = interpolate(p, [0.7, 1], [0, 1], clamp);
  return (
    <Card tint="#fff9e6">
      <svg width={900} height={620}>
        <rect x={60} y={440} width={780} height={16} rx={8} fill="#c9b99a" />
        <ellipse cx={450} cy={420} rx={90} ry={44} fill="#7d8a97" opacity={pebbleO} />
        <circle cx={450} cy={420} r={110} fill="none" stroke="#FFD400" strokeWidth={8} opacity={pebbleO * (0.6 + 0.4 * Math.sin(f / 6))} />
        <g transform={`translate(450 430) scale(${bar})`} opacity={interpolate(p, [0.4, 0.55], [0, 1], clamp)}>
          <path d="M-190 0 L -130 -150 L 130 -150 L 190 0 Z" fill="#FFD400" stroke="#d9a400" strokeWidth={8} strokeLinejoin="round" />
          <path d="M-100 -120 L -60 -120 L -120 -20 L -150 -20 Z" fill="#fff6bf" opacity={0.8} />
        </g>
        {[[250, 200], [680, 170], [600, 300], [330, 310]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${45 + f * 3}) scale(${sp * (0.7 + 0.3 * Math.sin(f / 4 + i))})`}><rect x={-6} y={-30} width={12} height={60} rx={6} fill="#FFD400" /><rect x={-30} y={-6} width={60} height={12} rx={6} fill="#FFD400" /></g>
        ))}
        <Txt x={450} y={530} size={42} w={900} o={pebbleO}>Chhoti samasya</Txt>
        <Txt x={450} y={530} size={42} w={900} o={interpolate(p, [0.6, 0.9], [0, 1], clamp)}>Pakke grahak</Txt>
      </svg>
    </Card>
  );
};

// One single line written in a notebook at sunrise, with a pen at the end of it.
const OneLinePen: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const t = typed('Aaj ki ek pareshani...', f, dur, 10);
  const px = 212 + t.length * 20.5 + 8;
  return (
    <Card tint="#fff3df">
      <svg width={900} height={620}>
        <rect x={170} y={70} width={560} height={480} rx={20} fill="#fff" stroke="#14182a" strokeWidth={8} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={210} y1={210 + i * 62} x2={690} y2={210 + i * 62} stroke="#f0e2c8" strokeWidth={5} />)}
        <text x={212} y={190} fontSize={40} fontWeight={800} fill="#14182a" fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">{t}</text>
        <g transform={`translate(${px} ${196 + Math.sin(f / 3) * 2}) rotate(-35)`}>
          <ellipse cx={20} cy={-70} rx={34} ry={22} fill="#c68863" />
          <rect x={-8} y={-62} width={16} height={70} rx={6} fill="#4da8ff" /><path d="M-8 8 L 8 8 L 0 30 Z" fill="#14182a" />
        </g>
        <Txt x={450} y={600} size={38} w={900}>Bas ek line likhiye</Txt>
      </svg>
    </Card>
  );
};

export const MICRONICHE_CARDS: Record<string, React.FC<P>> = {
  giant_skips_pebble: GiantSkipsPebble, gap_in_big_wall: GapInBigWall, annoyance_notebook: AnnoyanceNotebook,
  bolt_builds_fix: BoltBuildsFix, few_people_try_tool: FewPeopleTryTool, pebble_turns_gold: PebbleTurnsGold, one_line_pen: OneLinePen,
};
