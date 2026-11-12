// Example cards for the "peer group" video (17): a small group on the same road makes learning easier.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, Tick, clamp, pop, typed, FONT} from './vkit';

type P = {dur: number; show: Show};

const DOT = ['#4da8ff', '#2a9d8f', '#e8590c', '#a78bfa'];

// One dot alone on a dark page; three footprints appear leading away from it.
const LoneDotThreeSteps: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const prints = [0, 1, 2].map((i) => interpolate(p, [0.25 + i * 0.2, 0.4 + i * 0.2], [0, 1], clamp));
  return (
    <Card tint="#1b2236">
      <svg width={900} height={620}>
        <circle cx={170} cy={330} r={44 + 3 * Math.sin(f / 9)} fill="#4da8ff" />
        <circle cx={158} cy={318} r={9} fill="#fff" /><circle cx={186} cy={318} r={9} fill="#fff" />
        <path d="M150 352 Q 170 370 190 352" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        {prints.map((o, i) => (
          <g key={i} transform={`translate(${330 + i * 160} ${360 - i * 40}) rotate(-12)`} opacity={o}>
            <ellipse cx={0} cy={0} rx={26} ry={42} fill="#FFD400" /><ellipse cx={-4} cy={-52} rx={9} ry={12} fill="#FFD400" /><ellipse cx={12} cy={-50} rx={8} ry={11} fill="#FFD400" />
          </g>
        ))}
        <Txt x={450} y={560} size={42} fill="#fff" w={900}>Akela dot, teen kadam</Txt>
      </svg>
    </Card>
  );
};

// Three dots drift towards the first one and join with thin lines.
const PeersConnectDots: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const home = [450, 330];
  const start: [number, number][] = [[110, 120], [800, 140], [780, 520]];
  const end: [number, number][] = [[250, 190], [650, 200], [620, 460]];
  const pos = start.map(([sx, sy], i) => [interpolate(p, [0.1 + i * 0.12, 0.7 + i * 0.1], [sx, end[i][0]], clamp), interpolate(p, [0.1 + i * 0.12, 0.7 + i * 0.1], [sy, end[i][1]], clamp)]);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        {pos.map(([x, y], i) => <line key={i} x1={home[0]} y1={home[1]} x2={x} y2={y} stroke="#9aa3b5" strokeWidth={6} strokeDasharray="14 10" opacity={interpolate(p, [0.5, 0.9], [0, 1], clamp)} />)}
        <circle cx={home[0]} cy={home[1]} r={52} fill={DOT[0]} /><circle cx={home[0] - 14} cy={home[1] - 10} r={8} fill="#fff" /><circle cx={home[0] + 14} cy={home[1] - 10} r={8} fill="#fff" />
        {pos.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r={40} fill={DOT[i + 1]} /><circle cx={-11} cy={-8} r={7} fill="#fff" /><circle cx={11} cy={-8} r={7} fill="#fff" />
            <rect x={14} y={14} width={30} height={46} rx={8} fill="#14182a" /><rect x={19} y={19} width={20} height={36} rx={5} fill="#7ee0c3" />
          </g>
        ))}
        <Txt x={450} y={580} size={40} w={900}>Usi raaste ke saathi</Txt>
      </svg>
    </Card>
  );
};

// A chat bubble with this week's one note; a small lightbulb pops out and lands in every chat.
const WeeklyNoteBubble: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const s = pop(f, 8);
  const fly = interpolate(p, [0.4, 0.9], [0, 1], clamp);
  const targets = [[200, 470], [450, 500], [700, 470]];
  return (
    <Card tint="#f3effa">
      <svg width={900} height={620}>
        <g transform={`translate(450 190) scale(${s})`}>
          <rect x={-300} y={-80} width={600} height={160} rx={44} fill="#fff" stroke="#b9b2dc" strokeWidth={6} />
          <path d="M-40 78 l 20 44 l 56 -44 z" fill="#fff" stroke="#b9b2dc" strokeWidth={6} />
          <rect x={-60} y={72} width={120} height={14} fill="#fff" />
          <Txt x={0} y={-8} size={40} fill="#5b6275" w={800}>Is hafte ki ek baat</Txt>
          <Txt x={0} y={44} size={34} fill="#8a91a6" w={700}>{typed('Chhota sa naya seekha...', f, dur, 10)}</Txt>
        </g>
        {targets.map(([tx, ty], i) => {
          const x = interpolate(fly, [0, 1], [450, tx]); const y = interpolate(fly, [0, 1], [230, ty]) - Math.sin(fly * Math.PI) * 60;
          return (
            <g key={i}>
              <rect x={tx - 110} y={ty - 10} width={220} height={90} rx={30} fill="#fff" stroke="#b9b2dc" strokeWidth={5} />
              <g transform={`translate(${x} ${y}) scale(${0.9 * interpolate(fly, [0, 0.15], [0, 1], clamp)})`}>
                <circle r={26} fill="#FFD400" /><rect x={-12} y={22} width={24} height={16} rx={5} fill="#9aa3b5" />
              </g>
            </g>
          );
        })}
      </svg>
    </Card>
  );
};

// A tangled knot of string; two hands from opposite sides loosen it together.
const TwoHandsUntieKnot: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const loose = interpolate(p, [0.3, 1], [0, 1], clamp);
  const hx = interpolate(p, [0, 0.4], [150, 0], clamp);
  const r = interpolate(loose, [0, 1], [34, 110]);
  return (
    <Card tint="#fff7e8">
      <svg width={900} height={620}>
        <g transform="translate(450 320)">
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={0} cy={0} rx={r + i * 6} ry={r * 0.55 + i * 10} fill="none" stroke="#e8590c" strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 45 + loose * 40})`} opacity={0.95} />
          ))}
          <path d={`M${-r - 40} 150 Q ${-r} ${150 - 100 * loose} ${-r + 30} 160`} fill="none" stroke="#e8590c" strokeWidth={10} strokeLinecap="round" opacity={loose} />
        </g>
        <g transform={`translate(${-hx} 0)`}>
          <rect x={30} y={300} width={190} height={46} rx={22} fill="#c68863" /><rect x={0} y={290} width={80} height={66} rx={22} fill="#4da8ff" />
        </g>
        <g transform={`translate(${hx} 0)`}>
          <rect x={680} y={300} width={190} height={46} rx={22} fill="#c68863" /><rect x={820} y={290} width={80} height={66} rx={22} fill="#2a9d8f" />
        </g>
        <Txt x={450} y={560} size={42} w={900} o={interpolate(p, [0.5, 0.9], [0, 1], clamp)}>Mil kar suljha diya</Txt>
      </svg>
    </Card>
  );
};

// One dot slips down a slope; the other three reach out and lift it back up.
const GroupLiftsFallenDot: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const fall = interpolate(p, [0.05, 0.35], [0, 1], clamp);
  const lift = interpolate(p, [0.5, 0.9], [0, 1], clamp);
  const x = interpolate(fall, [0, 1], [330, 470]) + interpolate(lift, [0, 1], [0, -40]);
  const y = interpolate(fall, [0, 1], [250, 400]) + interpolate(lift, [0, 1], [0, -190]);
  return (
    <Card tint="#fff3df">
      <svg width={900} height={620}>
        <path d="M0 220 L 330 280 L 560 470 L 900 470 L 900 620 L 0 620 Z" fill="#e9b982" />
        <path d="M0 220 L 330 280 L 560 470 L 900 470" fill="none" stroke="#c9975e" strokeWidth={8} />
        {[[250, 160], [380, 110], [150, 180]].map(([bx, by], i) => (
          <g key={i} transform={`translate(${bx + 20 * lift} ${by + 30 * lift})`}>
            <circle r={36} fill={DOT[i + 1]} /><circle cx={-10} cy={-8} r={6} fill="#fff" /><circle cx={10} cy={-8} r={6} fill="#fff" />
            <line x1={26} y1={20} x2={26 + 70 * lift} y2={20 + 70 * lift} stroke={DOT[i + 1]} strokeWidth={14} strokeLinecap="round" opacity={lift} />
          </g>
        ))}
        <g transform={`translate(${x} ${y})`}>
          <circle r={42} fill={DOT[0]} /><circle cx={-12} cy={-8} r={7} fill="#fff" /><circle cx={12} cy={-8} r={7} fill="#fff" />
          <path d={lift > 0.4 ? 'M-14 14 Q 0 28 14 14' : 'M-14 24 Q 0 10 14 24'} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        </g>
        <Txt x={450} y={565} size={38} w={900} o={interpolate(p, [0.55, 0.9], [0, 1], clamp)}>Saathi uthne mein madad karte hain</Txt>
      </svg>
    </Card>
  );
};

// A phone with a short message typed and sent; a single tick appears.
const MessageSentTick: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const t = typed('Chal, saath seekhte hain?', f, dur, 8);
  const sent = pop(f, Math.round(dur * 0.55));
  return (
    <Card tint="#eaf6f1">
      <svg width={900} height={620}>
        <g transform="translate(300 30) scale(1)">
          <rect x={-16} y={-16} width={332} height={592} rx={46} fill="#1b2336" />
          <rect x={0} y={0} width={300} height={560} rx={32} fill="#efeae2" />
          <rect x={110} y={8} width={80} height={12} rx={6} fill="#1b2336" />
          <rect x={0} y={44} width={300} height={70} fill="#2a9d8f" />
          <circle cx={44} cy={80} r={22} fill="#fff" /><Txt x={150} y={92} size={30} fill="#fff" w={800}>Dost</Txt>
          <g opacity={interpolate(sent, [0, 1], [0, 1], clamp)} transform={`translate(0 ${interpolate(sent, [0, 1], [30, 0], clamp)})`}>
            <rect x={40} y={170} width={240} height={90} rx={26} fill="#d9fdd3" /><text x={56} y={222} fontSize={28} fontWeight={700} fill="#14182a" fontFamily={FONT}>Chal, saath seekhte hain?</text>
            <Tick x={250} y={286} r={14} on={sent} />
          </g>
          <rect x={16} y={480} width={220} height={54} rx={27} fill="#fff" />
          <text x={32} y={516} fontSize={26} fontWeight={600} fill="#5b6275" fontFamily={FONT} opacity={sent > 0.3 ? 0 : 1}>{t}</text>
          <circle cx={262} cy={507} r={26} fill="#2a9d8f" /><path d="M252 497 L 276 507 L 252 517 L 256 507 Z" fill="#fff" />
        </g>
      </svg>
    </Card>
  );
};

export const PEERGROUP_CARDS: Record<string, React.FC<P>> = {
  lone_dot_three_steps: LoneDotThreeSteps, peers_connect_dots: PeersConnectDots, weekly_note_bubble: WeeklyNoteBubble,
  two_hands_untie_knot: TwoHandsUntieKnot, group_lifts_fallen_dot: GroupLiftsFallenDot, message_sent_tick: MessageSentTick,
};
