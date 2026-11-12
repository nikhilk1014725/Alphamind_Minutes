// Example cards for video 24 (AI se khud ko quiz karwao: ask AI for questions, not answers).
// A self-test sheet, question cards and Bolt as the examiner. No money anywhere.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop, Phone, Tick} from './vkit';
import {Robot} from './robot';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';
const RED = '#e63946';

const Student: React.FC<{x: number; y: number; s?: number; look?: number; smile?: boolean}> = ({x, y, s = 1, look = 0, smile}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 120 v-50 a70 70 0 0 1 140 0 v50z" fill="#e76f51" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-30} r={52} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
    <path d="M-52 -40 a52 52 0 0 1 104 0 q-52 -26 -104 0z" fill={INK} />
    <circle cx={-18 + look * 5} cy={-26} r={6} fill={INK} /><circle cx={18 + look * 5} cy={-26} r={6} fill={INK} />
    <path d={smile ? 'M-22 2 q 22 26 44 0' : 'M-18 6 q 18 8 36 0'} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

const Desk: React.FC = () => <rect x={40} y={470} width={820} height={34} rx={12} fill="#c98a4b" stroke={INK} strokeWidth={6} />;

// Line 1: a student sits down with notes; the phone shows a long AI answer; Bolt peeks over the shoulder.
const AnswerPhone: React.FC<P> = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [6, 40], [0, 1], clamp);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Desk />
        <rect x={110} y={420} width={200} height={50} rx={6} fill="#fff" stroke={INK} strokeWidth={5} />
        <Student x={300} y={310} s={1.2} look={1} />
        <Robot mood="calm" x={120} y={250} s={0.55} />
        <Phone x={560} y={50} s={0.7} tint="#fff">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={30} y={90 + i * 40} width={interpolate(g, [i * 0.15, i * 0.15 + 0.3], [0, 190 - (i % 2) * 40], clamp)} height={10} rx={5} fill="#adb5bd" />
          ))}
        </Phone>
        <Txt x={450} y={578} size={40}>Seedha jawab maang liya</Txt>
      </svg>
    </Card>
  );
};

// Line 2: the student nods at the phone and a green tick floats over the notes (it only feels like learning).
const NodTick: React.FC<P> = () => {
  const f = useCurrentFrame();
  const nod = Math.sin(f / 5) * 4;
  const t = pop(f, 14);
  return (
    <Card tint="#e8f4ee">
      <svg width={900} height={620}>
        <Desk />
        <rect x={500} y={380} width={260} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
        <Student x={250} y={310 + nod} s={1.25} look={1} smile />
        <Tick x={630} y={310} r={52} on={t} />
        <Txt x={450} y={578} size={40}>"Sab samajh aa gaya!"</Txt>
      </svg>
    </Card>
  );
};

// Line 3: the answer card flips over and turns into a question card with a big question mark.
const FlipCard: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 6);
  const sx = Math.abs(Math.cos(g * Math.PI));
  const q = g > 0.5;
  return (
    <Card tint="#fff4e0">
      <svg width={900} height={620}>
        <g transform={`translate(450 280) scale(${Math.max(sx, 0.04)} 1)`}>
          <rect x={-190} y={-170} width={380} height={340} rx={30} fill={q ? '#ffe9a8' : '#e8f0ff'} stroke={INK} strokeWidth={7} />
          {q ? (
            <text x={0} y={70} textAnchor="middle" fontSize={230} fontWeight={800} fill={INK} fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">?</text>
          ) : (
            [0, 1, 2, 3].map((i) => <rect key={i} x={-130} y={-110 + i * 56} width={260 - (i % 2) * 60} height={14} rx={7} fill="#adb5bd" />)
          )}
        </g>
        <Txt x={250} y={560} size={36} fill="#6b7288">Jawab</Txt>
        <Txt x={650} y={560} size={36} fill={INK}>Sawaal</Txt>
      </svg>
    </Card>
  );
};

// Line 4: a three-line prompt on a small board; Bolt holds five question cards fanned out.
const PromptBoard: React.FC<P> = () => {
  const f = useCurrentFrame();
  const b = pop(f, 8);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <g transform={`translate(60 60) scale(${b})`}>
          <rect x={0} y={0} width={400} height={330} rx={24} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={200} y={80} size={34}>Is chapter par</Txt>
          <Txt x={200} y={140} size={34}>paanch sawaal</Txt>
          <Txt x={200} y={200} size={34}>poochho.</Txt>
          <Txt x={200} y={290} size={26} fill={TEAL}>Jawab mat dena</Txt>
        </g>
        <Robot mood="happy" x={640} y={330} s={0.8} />
        {[0, 1, 2, 3, 4].map((i) => {
          const s = pop(f, 16 + i * 3);
          return (
            <g key={i} transform={`translate(${520 + i * 56} ${470}) rotate(${(i - 2) * 12}) scale(${s})`}>
              <rect x={-34} y={-70} width={68} height={100} rx={10} fill="#ffe9a8" stroke={INK} strokeWidth={5} />
              <text x={0} y={-10} textAnchor="middle" fontSize={56} fontWeight={800} fill={INK} fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">?</text>
            </g>
          );
        })}
        <Txt x={450} y={590} size={38}>Pehle sawaal, phir jawab</Txt>
      </svg>
    </Card>
  );
};

// Line 5: the student writes an answer in a notebook first; Bolt holds a red pen ready to check.
const WriteThenCheck: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 8);
  return (
    <Card tint="#e8f4ee">
      <svg width={900} height={620}>
        <rect x={60} y={90} width={430} height={400} rx={14} fill="#fffdf5" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={100} y={150 + i * 70} width={interpolate(g, [i * 0.2, i * 0.2 + 0.25], [0, 340 - (i % 2) * 70], clamp)} height={10} rx={5} fill={INK} opacity={0.7} />
        ))}
        <Txt x={275} y={60} size={30} fill="#6b7288">Pehle aap likhiye</Txt>
        <Robot mood="think" x={700} y={300} s={0.85} />
        <g transform={`translate(590 ${420 - g * 20}) rotate(-30)`}>
          <rect x={-8} y={-70} width={16} height={110} rx={8} fill={RED} stroke={INK} strokeWidth={4} />
        </g>
        <Txt x={450} y={590} size={38}>Phir AI se check karwaiye</Txt>
      </svg>
    </Card>
  );
};

// Line 6: a self-test sheet with one circled wrong answer and an arrow to the next notebook page.
const WrongCircle: React.FC<P> = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [8, 28], [0, 1], clamp);
  const a = pop(f, 30);
  return (
    <Card tint="#fff4e0">
      <svg width={900} height={620}>
        <rect x={60} y={70} width={400} height={470} rx={14} fill="#fff" stroke={INK} strokeWidth={6} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Txt x={110} y={150 + i * 130} size={30} anchor="start">{i + 1}.</Txt>
            <rect x={160} y={132 + i * 130} width={240} height={12} rx={6} fill="#adb5bd" />
            {i !== 1 && <Tick x={430} y={140 + i * 130} r={20} on={1} />}
          </g>
        ))}
        <ellipse cx={270} cy={272} rx={200 * c} ry={52 * c} fill="none" stroke={RED} strokeWidth={7} />
        <g transform={`translate(${470 + (1 - a) * -30} 270)`} opacity={a}>
          <path d="M0 0 h140" stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <path d="M110 -28 l34 28 l-34 28" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(640 150)" opacity={a}>
          <rect x={0} y={0} width={200} height={260} rx={14} fill="#fffdf5" stroke={INK} strokeWidth={6} />
          <Txt x={100} y={70} size={28}>Agla page</Txt>
          <rect x={30} y={110} width={140} height={10} rx={5} fill="#adb5bd" />
          <rect x={30} y={150} width={100} height={10} rx={5} fill="#adb5bd" />
        </g>
        <Txt x={450} y={590} size={38}>Galti hi agla sabak</Txt>
      </svg>
    </Card>
  );
};

// Line 7: the student smiles, a tick on the self-test sheet, the notebook full of their own words.
const SmileSheet: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 8);
  return (
    <Card tint="#e8f4ee">
      <svg width={900} height={620}>
        <Desk />
        <rect x={500} y={300} width={300} height={170} rx={10} fill="#fffdf5" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={530} y={335 + i * 40} width={interpolate(g, [i * 0.25, i * 0.25 + 0.3], [0, 240 - i * 40], clamp)} height={10} rx={5} fill={INK} opacity={0.6} />
        ))}
        <Tick x={760} y={290} r={40} on={g > 0.6 ? 1 : 0} />
        <Student x={250} y={310} s={1.25} look={1} smile />
        <Txt x={450} y={578} size={40}>Apne shabdon mein yaad</Txt>
      </svg>
    </Card>
  );
};

export const QUIZ_CARDS: Record<string, React.FC<P>> = {
  quiz_answer_phone: AnswerPhone, quiz_nod_tick: NodTick, quiz_flip_card: FlipCard, quiz_prompt_board: PromptBoard,
  quiz_write_check: WriteThenCheck, quiz_wrong_circle: WrongCircle, quiz_smile_sheet: SmileSheet,
};
