// Example cards for video 25 (Gita 6.5: khud ko khud hi uthana, as our reading). A morning alarm, two inner voices,
// the verse page, a scale (mind as friend and enemy), one tiny task, feet leaving bed beside a glass of water.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';
const GOLD = '#ffb703';
const SKY = '#eaf1fb';

const Alarm: React.FC<{x: number; y: number; s?: number; ring?: number}> = ({x, y, s = 1, ring = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(ring * 1.6) * 5 * (ring ? 1 : 0)})`}>
    <circle r={50} fill="#fff" stroke={INK} strokeWidth={6} />
    <path d="M0 -28 V0 L18 12" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle cx={-36} cy={-48} r={16} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={36} cy={-48} r={16} fill={GOLD} stroke={INK} strokeWidth={5} />
  </g>
);

const Thought: React.FC<{x: number; y: number; w?: number; fill?: string; s?: number; children: React.ReactNode}> = ({x, y, w = 190, fill = '#fff', s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2} y={-34} width={w} height={68} rx={34} fill={fill} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);

const Sleeper: React.FC<{x: number; y: number; awake?: boolean}> = ({x, y, awake}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-190} y={30} width={380} height={80} rx={20} fill="#8ecae6" stroke={INK} strokeWidth={6} />
    <circle cx={-110} cy={10} r={46} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
    <path d="M-150 0 a46 46 0 0 1 80 -22 q-40 -2 -80 22z" fill={INK} />
    <path d={awake ? 'M-130 24 q20 -12 40 0' : 'M-130 20 h40'} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <rect x={-70} y={-6} width={260} height={64} rx={22} fill="#e76f51" stroke={INK} strokeWidth={6} />
  </g>
);

// Line 1: someone in bed at dawn, a ringing alarm, two small thought bubbles: "so ja" and "utho".
const AlarmBed: React.FC<P> = () => {
  const f = useCurrentFrame();
  const a = pop(f, 10), b = pop(f, 20);
  return (
    <Card tint="#fff1dc">
      <svg width={900} height={620}>
        <Sleeper x={450} y={380} />
        <Alarm x={760} y={400} s={1.1} ring={f} />
        <Thought x={250} y={150} s={a}><Txt x={0} y={13} size={36}>so ja</Txt></Thought>
        <Thought x={560} y={110} s={b} fill="#d9f7e7"><Txt x={0} y={13} size={36}>utho</Txt></Thought>
        <Txt x={450} y={578} size={40}>Alarm baja, ab kaun bolta hai?</Txt>
      </svg>
    </Card>
  );
};

// Line 2: the same person, two bubbles on one thread, both labelled "aapki awaaz".
const TwoVoices: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 8);
  return (
    <Card tint={SKY}>
      <svg width={900} height={620}>
        <circle cx={450} cy={420} r={70} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
        <path d="M380 410 a70 70 0 0 1 140 0 q-70 -34 -140 0z" fill={INK} />
        <path d={`M300 160 Q450 ${260 + Math.sin(f / 6) * 10} 600 160`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="12 10" opacity={g} />
        <Thought x={250} y={140} w={260} s={pop(f, 8)}><Txt x={0} y={12} size={32}>aapki awaaz</Txt></Thought>
        <Thought x={650} y={140} w={260} s={pop(f, 16)} fill="#d9f7e7"><Txt x={0} y={12} size={32}>aapki awaaz</Txt></Thought>
        <Txt x={450} y={578} size={40}>Dono awaazein aapki hi hain</Txt>
      </svg>
    </Card>
  );
};

// Line 3: a glowing page with "6.5" and a hand lifting the reader up by a thread of light.
const GitaLift: React.FC<P> = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [10, 40], [0, 60], clamp);
  return (
    <Card tint="#fff6d6">
      <svg width={900} height={620}>
        <circle cx={450} cy={300} r={230 + Math.sin(f / 8) * 8} fill={GOLD} opacity={0.22} />
        <rect x={250} y={90} width={400} height={280} rx={18} fill="#fffdf5" stroke={INK} strokeWidth={6} />
        <Txt x={450} y={210} size={110}>6.5</Txt>
        <Txt x={450} y={300} size={34} fill="#6b7288">Gita ka ek shlok</Txt>
        <g transform={`translate(450 ${540 - up})`}>
          <circle cy={-40} r={36} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
          <rect x={-46} y={0} width={92} height={70} rx={22} fill="#e76f51" stroke={INK} strokeWidth={6} />
          <path d="M0 -76 V-130" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
        </g>
        <Txt x={450} y={590} size={38}>Khud ko khud hi uthana hai</Txt>
      </svg>
    </Card>
  );
};

// Line 4: a "so ja" bubble gently outlined and looked at by an eye, not fought.
const LookAtBubble: React.FC<P> = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [8, 30], [0, 1], clamp);
  const look = Math.sin(f / 9) * 6;
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Thought x={450} y={280} w={360} s={pop(f, 6)}><Txt x={0} y={16} size={54}>so ja</Txt></Thought>
        <rect x={250} y={236} width={400} height={88} rx={44} fill="none" stroke={TEAL} strokeWidth={7} strokeDasharray="14 10" opacity={o} />
        <g transform="translate(450 480)">
          <ellipse rx={90} ry={50} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={look} r={26} fill={TEAL} stroke={INK} strokeWidth={5} /><circle cx={look} r={10} fill={INK} />
        </g>
        <Txt x={450} y={590} size={38}>Pehchaan lena hi pehla kadam</Txt>
      </svg>
    </Card>
  );
};

// Line 5: a scale, a friend figure on one side, an enemy figure on the other, one mind (a head) in the middle.
const FriendFoeScale: React.FC<P> = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 14) * 5;
  return (
    <Card tint="#f3ecfa">
      <svg width={900} height={620}>
        <path d="M450 200 V470 M370 470 H530" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <g transform={`rotate(${tilt} 450 200)`}>
          <path d="M170 200 H730" stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <g transform="translate(210 290)">
            <path d="M0 -90 L-60 0 H60 Z" fill="none" stroke={INK} strokeWidth={4} />
            <circle r={52} fill="#9be7a8" stroke={INK} strokeWidth={6} /><circle cx={-16} cy={-8} r={6} fill={INK} /><circle cx={16} cy={-8} r={6} fill={INK} />
            <path d="M-20 16 q20 18 40 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </g>
          <g transform="translate(690 290)">
            <path d="M0 -90 L-60 0 H60 Z" fill="none" stroke={INK} strokeWidth={4} />
            <circle r={52} fill="#f4978e" stroke={INK} strokeWidth={6} /><circle cx={-16} cy={-8} r={6} fill={INK} /><circle cx={16} cy={-8} r={6} fill={INK} />
            <path d="M-20 26 q20 -18 40 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </g>
        </g>
        <circle cx={450} cy={150} r={44} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
        <Txt x={210} y={560} size={36}>Dost</Txt><Txt x={690} y={560} size={36}>Dushman</Txt><Txt x={450} y={62} size={32} fill="#6b7288">Ek hi mann</Txt>
      </svg>
    </Card>
  );
};

// Line 6: a small bright bubble is handed a tiny task card, "ek chhota kaam".
const TaskCard: React.FC<P> = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [10, 34], [0, 1], clamp);
  return (
    <Card tint="#e8f4ee">
      <svg width={900} height={620}>
        <Thought x={190} y={260} w={300} fill="#d9f7e7" s={pop(f, 4)}><Txt x={0} y={12} size={32}>dost wali awaaz</Txt></Thought>
        <g transform={`translate(${700 - c * 170} ${340 - c * 60}) rotate(${(1 - c) * 12})`}>
          <rect x={-120} y={-80} width={240} height={160} rx={16} fill="#fffdf5" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-10} size={34}>ek chhota</Txt><Txt x={0} y={36} size={34}>kaam</Txt>
        </g>
        <Txt x={450} y={590} size={38}>Bas ek chhota kaam de do</Txt>
      </svg>
    </Card>
  );
};

// Line 7: two feet step out of bed onto the floor; a glass of water stands beside the bed.
const FeetWater: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 8);
  const step = interpolate(g, [0.1, 0.6], [0, 1], clamp);
  return (
    <Card tint="#fff1dc">
      <svg width={900} height={620}>
        <rect x={60} y={170} width={420} height={200} rx={24} fill="#8ecae6" stroke={INK} strokeWidth={6} />
        <rect x={60} y={440} width={780} height={26} rx={10} fill="#c98a4b" stroke={INK} strokeWidth={6} />
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${460 + i * 90 + step * 90} ${360 + step * 50})`}>
            <path d="M0 0 v50 q0 20 24 20 h40 q16 0 16 -16 q0 -10 -14 -12 h-30 v-42z" fill="#f1c9a5" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
        ))}
        <g transform="translate(700 380)">
          <path d="M-34 -70 h68 l-8 130 h-52z" fill="#bfe6ff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-30 -30 h60" stroke="#5aa9e6" strokeWidth={6} />
        </g>
        <Txt x={450} y={560} size={40}>Bistar chhodo, paani piyo</Txt>
      </svg>
    </Card>
  );
};

export const UTHAO_CARDS: Record<string, React.FC<P>> = {
  uthao_alarm_bed: AlarmBed, uthao_two_voices: TwoVoices, uthao_gita_lift: GitaLift, uthao_look_bubble: LookAtBubble,
  uthao_friend_foe_scale: FriendFoeScale, uthao_task_card: TaskCard, uthao_feet_water: FeetWater,
};
