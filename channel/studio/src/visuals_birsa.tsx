// Example cards for video 19 (15 Nov: Janjatiya Gaurav Divas): one calendar page, shown before and after the 2021 Cabinet decision.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const RED = '#d62828';
const GREEN = '#2a9d8f';
const SAFFRON = '#f77f00';

// A wall-calendar page: red header with the month, big day number. `o` fades the page, `s` scales it.
const Page: React.FC<{x: number; y: number; s?: number; o?: number; label?: string}> = ({x, y, s = 1, o = 1, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-6} y={-6} width={292} height={332} rx={26} fill="#0002" transform="translate(8 10)" />
    <rect x={0} y={0} width={280} height={320} rx={24} fill="#fff" stroke={INK} strokeWidth={6} />
    <path d="M0 24a24 24 0 0 1 24-24h232a24 24 0 0 1 24 24v62H0z" fill={RED} stroke={INK} strokeWidth={6} />
    <circle cx={64} cy={0} r={11} fill="#eee" stroke={INK} strokeWidth={5} />
    <circle cx={216} cy={0} r={11} fill="#eee" stroke={INK} strokeWidth={5} />
    <Txt x={140} y={66} size={44} fill="#fff">November</Txt>
    <Txt x={140} y={236} size={150} fill={INK}>15</Txt>
    {label && <Txt x={140} y={292} size={26} fill="#6b7288">{label}</Txt>}
  </g>
);

// Line 1: the calendar page is the premise (drawn from frame 0); a red ring draws round the 15.
const CalendarNov15: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const ring = progress(f, dur, 10);
  return (
    <Card tint="#fff4e0">
      <svg width={900} height={620}>
        <Page x={310} y={90} />
        <ellipse cx={450} cy={272} rx={120} ry={80} fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" strokeDasharray={760} strokeDashoffset={760 * (1 - ring)} transform="rotate(-6 450 272)" />
        <Txt x={450} y={560} size={40}>Ek tareekh, poora desh</Txt>
      </svg>
    </Card>
  );
};

// Line 2: before 2021. Plain page, a small cake-and-candle "janmdin" tag (a birthday, nothing more).
const CalendarBefore: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const t = pop(f, 12);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Txt x={450} y={60} size={46} fill="#6b7288">2021 se pehle</Txt>
        <Page x={150} y={100} />
        <Txt x={290} y={500} size={38} fill="#2a2f45">Birsa Munda ka janmdin</Txt>
        <g transform={`translate(640 330) scale(${t})`}>
          <rect x={-70} y={0} width={140} height={80} rx={14} fill="#f2b45a" stroke={INK} strokeWidth={6} />
          <path d="M-70 26 q 17 20 35 0 q 18 20 35 0 q 18 20 35 0 q 17 20 35 0" fill="none" stroke="#fff" strokeWidth={8} />
          <rect x={-6} y={-40} width={12} height={40} fill="#4ea8de" stroke={INK} strokeWidth={4} />
          <path d="M0 -76 q 14 18 0 34 q -14 -16 0 -34z" fill="#ffd400" stroke={INK} strokeWidth={4} />
        </g>
        <Txt x={640} y={470} size={36} fill="#6b7288">sirf ek jayanti</Txt>
      </svg>
    </Card>
  );
};

// Line 3: a timeline arrow with one mark on the year 1875, hedged as "maana jaata hai".
const Timeline1875: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 6);
  const m = pop(f, Math.round(dur * 0.35));
  return (
    <Card tint="#fff9ec">
      <svg width={900} height={620}>
        <line x1={70} y1={330} x2={70 + 740 * g} y2={330} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <path d="M800 306 L840 330 L800 354" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={g > 0.95 ? 1 : 0} />
        <g transform={`translate(230 330) scale(${m})`}>
          <circle r={26} fill={SAFFRON} stroke={INK} strokeWidth={6} />
          <line x1={0} y1={-26} x2={0} y2={-120} stroke={INK} strokeWidth={6} />
          <rect x={-110} y={-210} width={220} height={92} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-140} size={64}>1875</Txt>
        </g>
        <Txt x={230} y={440} size={36} fill="#6b7288">maana jaata hai</Txt>
        <Txt x={450} y={560} size={40}>Janm ka saal</Txt>
      </svg>
    </Card>
  );
};

// Line 4: a round "Cabinet" stamp comes down on the calendar page with a small squash; the date sits under it.
const CabinetStamp: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.45);
  const fall = interpolate(f, [4, HIT], [-260, 0], clamp);
  const sq = f >= HIT ? interpolate(f, [HIT, HIT + 5, HIT + 12], [0.82, 1.06, 1], clamp) : 1;
  const ink = interpolate(f, [HIT, HIT + 4], [0, 1], clamp);
  return (
    <Card tint="#fff4e0">
      <svg width={900} height={620}>
        <Page x={310} y={90} />
        <g opacity={ink} transform="translate(450 250) rotate(-12)">
          <circle r={124} fill="none" stroke={RED} strokeWidth={10} />
          <circle r={104} fill="none" stroke={RED} strokeWidth={4} />
          <Txt x={0} y={14} size={50} fill={RED}>CABINET</Txt>
        </g>
        <g transform={`translate(450 ${250 + fall}) scale(1 ${sq})`} opacity={f >= HIT + 3 ? 0 : 1}>
          <rect x={-34} y={-190} width={68} height={120} rx={14} fill="#c98a4b" stroke={INK} strokeWidth={6} />
          <rect x={-90} y={-70} width={180} height={44} rx={14} fill="#a8672f" stroke={INK} strokeWidth={6} />
        </g>
        <Txt x={450} y={560} size={40}>10 November 2021</Txt>
      </svg>
    </Card>
  );
};

// Line 5: the same page, now with a saffron-white-green banner reading Janjatiya Gaurav Divas.
const BannerGaurav: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const b = pop(f, 8);
  return (
    <Card tint="#eefaf5">
      <svg width={900} height={620}>
        <Page x={310} y={175} />
        <g transform={`translate(450 90) scale(${b})`}>
          <rect x={-380} y={-44} width={760} height={88} rx={18} fill="#fff" stroke={INK} strokeWidth={6} />
          <rect x={-380} y={-44} width={760} height={24} fill={SAFFRON} />
          <rect x={-380} y={20} width={760} height={24} fill={GREEN} />
          <rect x={-380} y={-44} width={760} height={88} rx={18} fill="none" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={12} size={46} fill={INK}>Janjatiya Gaurav Divas</Txt>
        </g>
        <Txt x={450} y={590} size={38} fill={GREEN}>Ab yeh iska naam hai</Txt>
      </svg>
    </Card>
  );
};

// Line 6: a row of simple figure silhouettes holding small flags under the banner (swatantrata senani).
const Figure: React.FC<{x: number; y: number; s: number; c: string; flag: string; o: number}> = ({x, y, s, c, flag, o}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <line x1={34} y1={-150} x2={34} y2={-20} stroke={INK} strokeWidth={5} />
    <path d="M34 -150 h58 l-14 20 l14 20 h-58z" fill={flag} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-120} r={26} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-34 0 v-50 a34 34 0 0 1 68 0 v50z" fill={c} stroke={INK} strokeWidth={5} />
  </g>
);

const TribalFigures: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const cols = ['#3d405b', '#6d597a', '#355070', '#6d597a', '#3d405b'];
  const flags = [SAFFRON, '#fff', GREEN, '#fff', SAFFRON];
  return (
    <Card tint="#fff4e0">
      <svg width={900} height={620}>
        <g>
          <rect x={90} y={40} width={720} height={64} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
          <rect x={90} y={40} width={720} height={18} fill={SAFFRON} />
          <rect x={90} y={86} width={720} height={18} fill={GREEN} />
          <rect x={90} y={40} width={720} height={64} rx={16} fill="none" stroke={INK} strokeWidth={6} />
          <Txt x={450} y={86} size={38} fill={INK}>Janjatiya Gaurav Divas</Txt>
        </g>
        {cols.map((c, i) => {
          const o = interpolate(pop(f, 6 + i * 4), [0, 1], [0, 1], clamp);
          return <Figure key={i} x={130 + i * 160} y={430 - (i % 2) * 14} s={1.25 - (i % 2) * 0.1} c={c} flag={flags[i]} o={o} />;
        })}
        <Txt x={450} y={560} size={38}>Swatantrata senaniyon ki yaad</Txt>
      </svg>
    </Card>
  );
};

export const BIRSA_CARDS: Record<string, React.FC<P>> = {
  calendar_nov15: CalendarNov15, calendar_before: CalendarBefore, timeline_1875: Timeline1875,
  cabinet_stamp: CabinetStamp, banner_gaurav: BannerGaurav, tribal_figures: TribalFigures,
};
