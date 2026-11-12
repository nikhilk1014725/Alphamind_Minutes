// Example cards for the "clear brief" video (18): the same gift task asked two ways, plain versus with who and shape.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop, typed} from './vkit';

type P = {dur: number; show: Show};

const GREY = '#c4c9d6';
const INK = '#14182a';

// A prompt box with a tag above it; `text` is already typed by the caller.
const Box: React.FC<{x: number; w?: number; tag: string; text: string; s?: number; o?: number; on?: boolean; f: number}> = ({x, w = 400, tag, text, s = 1, o = 1, on = false, f}) => (
  <g transform={`translate(${x} 70) scale(${s})`} opacity={o} style={{transformOrigin: `${w / 2}px 70px`}}>
    <Txt x={w / 2} y={-10} size={34} fill={on ? '#2a9d8f' : '#8a91a6'}>{tag}</Txt>
    <rect x={0} y={0} width={w} height={150} rx={26} fill="#fff" stroke={on ? '#2a9d8f' : GREY} strokeWidth={6} />
    {text.split(', ').map((ln, i, a) => <Txt key={i} x={w / 2} y={(a.length > 2 ? 52 : a.length > 1 ? 64 : 84) + i * 38} size={a.length > 2 ? 30 : 34} fill={INK}>{ln + (i < a.length - 1 ? ',' : '')}</Txt>)}
    {!text && Math.floor(f / 12) % 2 === 0 && <rect x={w / 2 - 2} y={50} width={4} height={50} fill={INK} />}
  </g>
);

const GiftIcon: React.FC<{x: number; y: number; s?: number; c?: string; ribbon?: string}> = ({x, y, s = 1, c = '#f2b45a', ribbon = '#e8590c'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-6} width={52} height={40} rx={6} fill={c} />
    <rect x={-30} y={-22} width={60} height={20} rx={6} fill={c} />
    <rect x={-5} y={-22} width={10} height={56} fill={ribbon} />
    <path d="M0 -22 q -22 -26 -26 -6 q 4 10 26 6 q 22 4 26 -6 q -4 -20 -26 6z" fill="none" stroke={ribbon} strokeWidth={5} />
  </g>
);

// Grey answer: long block of lines with the same plain gift repeated.
const GreyAnswer: React.FC<{x: number; y: number; w?: number; grow: number; o?: number}> = ({x, y, w = 400, grow, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={0} y={0} width={w} height={interpolate(grow, [0, 1], [30, 360], clamp)} rx={22} fill="#eceef4" stroke={GREY} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => {
      const a = interpolate(grow, [0.15 + i * 0.18, 0.3 + i * 0.18], [0, 1], clamp);
      return (
        <g key={i} opacity={a}>
          <GiftIcon x={54} y={56 + i * 80} s={0.8} c={GREY} ribbon="#a3a9ba" />
          <rect x={106} y={40 + i * 80} width={w - 150} height={14} rx={7} fill={GREY} />
          <rect x={106} y={66 + i * 80} width={(w - 150) * 0.7} height={14} rx={7} fill={GREY} />
        </g>
      );
    })}
  </g>
);

// Line 1: two empty prompt boxes, labelled Pehle and Baad mein; a question mark between them.
const TwoBoxesEmpty: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  // Owner 2026-11-02: frame 0 is the Instagram cover, so both prompts and their answers are drawn from frame 0 (no empty boxes).
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Box x={20} w={400} tag="Pehle" text="Ek gift idea batao" f={f} />
        <Box x={480} w={400} tag="Baad mein" text="Dadi ke liye, chhote budget mein, teen idea" f={f} />
        <GiftIcon x={220} y={400} s={1.8} c={GREY} ribbon="#a3a9ba" />
        {[560, 680, 800].map((gx) => <GiftIcon key={gx} x={gx} y={400} s={1.1} c="#f2b45a" />)}
        <g transform="translate(450 330)">
          <circle r={50} fill="#FFD400" /><Txt x={0} y={20} size={70} fill={INK}>?</Txt>
        </g>
        <Txt x={450} y={560} size={52}>Ek kaam, do sawaal</Txt>
      </svg>
    </Card>
  );
};

// Line 2: the left box fills with the plain ask.
const LeftPromptPlain: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Box x={20} w={400} tag="Pehle" text={typed('Ek gift idea batao', f, dur, 6)} on f={f} />
        <Box x={480} w={400} tag="Baad mein" text="" o={0.4} f={f} />
        <GiftIcon x={220} y={400} s={1.6} c="#f2b45a" />
        <Txt x={220} y={520} size={38}>Bas ek gift</Txt>
      </svg>
    </Card>
  );
};

// Line 3: the left answer is a long grey block with the same plain gift repeated.
const GreyAnswerBlock: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Box x={20} w={400} tag="Pehle" text="Ek gift idea batao" f={f} s={0.8} />
        <GreyAnswer x={20} y={225} grow={interpolate(p, [0.05, 0.8], [0, 1], clamp)} />
        <Box x={480} w={400} tag="Baad mein" text="" o={0.4} s={0.8} f={f} />
        <Txt x={680} y={330} size={36} fill="#8a91a6">Sabke liye ek jaisa</Txt>
      </svg>
    </Card>
  );
};

// Line 4: the right box fills with the richer ask.
const RightPromptRich: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#eefaf5">
      <svg width={900} height={620}>
        <Box x={20} w={400} tag="Pehle" text="Ek gift idea batao" o={0.35} s={0.8} f={f} />
        <Box x={440} w={440} tag="Baad mein" text={typed('Dadi ke liye, chhote budget mein, teen idea', f, dur, 6)} on f={f} />
        <g transform="translate(660 300)">
          {['Kiske liye', 'Kitna budget', 'Kitne idea'].map((t, i) => {
            const s = pop(f, 20 + i * 12);
            return <g key={t} transform={`translate(0 ${i * 60}) scale(${s})`}><rect x={-150} y={-24} width={300} height={50} rx={25} fill="#2a9d8f" /><Txt x={0} y={9} size={30} fill="#fff">{t}</Txt></g>;
          })}
        </g>
      </svg>
    </Card>
  );
};

// Line 5: a small grandmother avatar with a warm glow appears beside the right box.
const DadiAvatarGlow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const s = pop(f, 6);
  const glow = 150 + 14 * Math.sin(f / 8);
  return (
    <Card tint="#fff6e6">
      <svg width={900} height={620}>
        <Box x={440} w={440} tag="Baad mein" text="Dadi ke liye, chhote budget mein, teen idea" on f={f} s={0.9} />
        <g transform={`translate(230 340) scale(${s})`}>
          <circle r={glow} fill="#ffd98a" opacity={0.45} />
          <circle cx={0} cy={-90} r={36} fill="#e9e9ee" />
          <circle cx={0} cy={0} r={96} fill="#f3c9a5" />
          <path d="M-96 8 Q -96 -96 0 -98 Q 96 -96 96 8 Q 70 -50 0 -52 Q -70 -50 -96 8z" fill="#e9e9ee" />
          <circle cx={-34} cy={-4} r={20} fill="none" stroke={INK} strokeWidth={5} /><circle cx={34} cy={-4} r={20} fill="none" stroke={INK} strokeWidth={5} /><line x1={-14} y1={-4} x2={14} y2={-4} stroke={INK} strokeWidth={5} />
          <circle cx={-34} cy={-4} r={6} fill={INK} /><circle cx={34} cy={-4} r={6} fill={INK} />
          <path d="M-30 44 Q 0 74 30 44" fill="none" stroke="#b5533c" strokeWidth={7} strokeLinecap="round" />
          <circle cx={-60} cy={34} r={14} fill="#f08a7a" opacity={0.5} /><circle cx={60} cy={34} r={14} fill="#f08a7a" opacity={0.5} />
        </g>
        <Txt x={230} y={560} size={40}>Dadi</Txt>
      </svg>
    </Card>
  );
};

// Line 6: the right answer is a neat list of three small, different gift pictures.
const ThreeGiftList: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const items: {t: string; c: string; r: string}[] = [{t: 'Shawl', c: '#c77dff', r: '#7b2cbf'}, {t: 'Chai ka set', c: '#6bd6c6', r: '#1f8a7a'}, {t: 'Kitaab', c: '#ff9f6b', r: '#c2410c'}];
  return (
    <Card tint="#eefaf5">
      <svg width={900} height={620}>
        <Box x={20} w={300} tag="Pehle" text="" o={0.3} s={0.7} f={f} />
        <g transform="translate(300 40)">
          <rect x={0} y={0} width={580} height={470} rx={28} fill="#fff" stroke="#2a9d8f" strokeWidth={6} />
          {items.map((it, i) => {
            const s = pop(f, 8 + i * 12);
            return (
              <g key={it.t} transform={`translate(0 ${24 + i * 144}) scale(${s})`} style={{transformOrigin: '290px 60px'}}>
                <GiftIcon x={96} y={60} s={1.3} c={it.c} ribbon={it.r} />
                <Txt x={340} y={74} size={44} fill={INK}>{it.t}</Txt>
                <circle cx={520} cy={60} r={24} fill="#2a9d8f" /><path d="M508 60 l 9 10 l 17 -22" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
        </g>
        <Txt x={590} y={580} size={38}>Tarteeb se, teen idea</Txt>
      </svg>
    </Card>
  );
};

// Line 7: both answers side by side, the right one sharp; the word Sawaal is circled.
const RobotHead: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={0} y1={-44} x2={0} y2={-62} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-66} r={8} fill="#FFD400" />
    <rect x={-48} y={-44} width={96} height={72} rx={20} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-18} cy={-10} r={10} fill="#fff" /><circle cx={18} cy={-10} r={10} fill="#fff" />
    <circle cx={-18} cy={-10} r={4} fill={INK} /><circle cx={18} cy={-10} r={4} fill={INK} />
  </g>
);

// Line 7: both answers side by side, each from a small robot (AI), the right one sharp; the word Sawaal is circled.
const SideBySideBrief: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame(); const p = progress(f, dur, 4);
  const circ = interpolate(p, [0.35, 0.8], [0, 1], clamp);
  return (
    <Card tint="#f4f6fb">
      <svg width={900} height={620}>
        <RobotHead x={220} y={90} c={GREY} />
        <RobotHead x={680} y={90} c="#6bd6c6" />
        <g opacity={0.75} style={{filter: 'blur(3px)'}}><GreyAnswer x={20} y={140} w={400} grow={1} /></g>
        <g transform="translate(480 140)">
          <rect x={0} y={0} width={400} height={360} rx={22} fill="#fff" stroke="#2a9d8f" strokeWidth={6} />
          {[['#c77dff', '#7b2cbf'], ['#6bd6c6', '#1f8a7a'], ['#ff9f6b', '#c2410c']].map(([c, r], i) => (
            <g key={i}><GiftIcon x={90} y={76 + i * 104} s={1.1} c={c} ribbon={r} /><rect x={160} y={60 + i * 104} width={200} height={16} rx={8} fill="#2a9d8f" opacity={0.55} /><rect x={160} y={90 + i * 104} width={140} height={14} rx={7} fill={GREY} /></g>
          ))}
        </g>
        <g transform="translate(450 560)">
          <Txt x={0} y={14} size={64} fill={INK}>Sawaal</Txt>
          <ellipse cx={0} cy={-6} rx={150} ry={50} fill="none" stroke="#e8590c" strokeWidth={7} strokeLinecap="round" strokeDasharray={800} strokeDashoffset={800 * (1 - circ)} />
        </g>
      </svg>
    </Card>
  );
};

export const BRIEF_CARDS: Record<string, React.FC<P>> = {
  two_boxes_empty: TwoBoxesEmpty, left_prompt_plain: LeftPromptPlain, grey_answer_block: GreyAnswerBlock, right_prompt_rich: RightPromptRich,
  dadi_avatar_glow: DadiAvatarGlow, three_gift_list: ThreeGiftList, side_by_side_brief: SideBySideBrief,
};
