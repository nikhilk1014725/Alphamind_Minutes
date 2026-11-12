// Example cards for video 21 (student ka pehla chhota kaam: answer a small request clearly, steps only, no money anywhere).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Card, Show, progress} from './visuals';
import {Txt, clamp, pop, Phone, Tick} from './vkit';
import {Robot} from './robot';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';

const Student: React.FC<{x: number; y: number; s?: number; look?: number}> = ({x, y, s = 1, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 120 v-50 a70 70 0 0 1 140 0 v50z" fill="#e76f51" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-30} r={52} fill="#f1c9a5" stroke={INK} strokeWidth={6} />
    <path d="M-52 -40 a52 52 0 0 1 104 0 q-52 -26 -104 0z" fill={INK} />
    <circle cx={-18 + look * 5} cy={-26} r={6} fill={INK} /><circle cx={18 + look * 5} cy={-26} r={6} fill={INK} />
    <path d="M-18 4 q 18 14 36 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

const Bubble2: React.FC<{x: number; y: number; w: number; h: number; mine?: boolean; s?: number; children?: React.ReactNode}> = ({x, y, w, h, mine, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={{transformOrigin: `${w / 2}px ${h / 2}px`}}>
    <rect x={0} y={0} width={w} height={h} rx={26} fill={mine ? '#d9f7e7' : '#fff'} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);

// Line 1: a phone on a desk lights up; a short chat bubble sits on the screen and the student looks at it.
const PhonePing: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const b = pop(f, 10);
  const glow = 0.25 + 0.15 * Math.sin(f / 4);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <rect x={60} y={470} width={780} height={34} rx={12} fill="#c98a4b" stroke={INK} strokeWidth={6} />
        <circle cx={665} cy={250} r={190} fill="#ffd400" opacity={glow} />
        <Phone x={560} y={50} s={0.7} tint="#fff">
          <g transform={`translate(20 90) scale(${b})`}>
            <rect x={0} y={0} width={150} height={64} rx={18} fill="#e8f0ff" stroke={INK} strokeWidth={4} />
            <circle cx={36} cy={32} r={6} fill={INK} /><circle cx={75} cy={32} r={6} fill={INK} /><circle cx={114} cy={32} r={6} fill={INK} />
          </g>
        </Phone>
        <Student x={230} y={350} s={1.3} look={1} />
        <Txt x={450} y={578} size={40}>Pehla kaam, ek chhota sandesh</Txt>
      </svg>
    </Card>
  );
};

// Line 2: the incoming bubble spells out the request (Roman Hinglish) on a big chat screen.
const ChatQuestion: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const b = pop(f, 8);
  return (
    <Card tint="#e8f4ee">
      <svg width={900} height={620}>
        <rect x={60} y={50} width={780} height={520} rx={36} fill="#f7f5ee" stroke={INK} strokeWidth={6} />
        <rect x={60} y={50} width={780} height={80} rx={36} fill={TEAL} />
        <circle cx={120} cy={90} r={26} fill="#fff" stroke={INK} strokeWidth={4} />
        <Txt x={190} y={104} size={38} fill="#fff" anchor="start">Dost</Txt>
        <Bubble2 x={110} y={180} w={640} h={180} s={b}>
          <Txt x={320} y={72} size={40}>Kya aap mere notes</Txt>
          <Txt x={320} y={128} size={40}>saaf kar denge?</Txt>
        </Bubble2>
        <Txt x={450} y={520} size={34} fill="#6b7288">Ek chhoti si request</Txt>
      </svg>
    </Card>
  );
};

// Line 3: the student types a short reply; Bolt points at two lines, Haan (what I will do) and Nahi (what I will not).
const HaanNahi: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 8);
  const a = interpolate(g, [0.2, 0.5], [0, 1], clamp);
  const n = interpolate(g, [0.55, 0.85], [0, 1], clamp);
  return (
    <Card tint="#fff7ea">
      <svg width={900} height={620}>
        <Student x={150} y={350} s={1.05} />
        <g transform="translate(300 90)">
          <rect x={0} y={0} width={560} height={300} rx={28} fill="#fff" stroke={INK} strokeWidth={6} />
          <g opacity={a}>
            <Tick x={60} y={90} r={30} on={a} />
            <Txt x={120} y={104} size={44} fill={TEAL} anchor="start">Haan: notes saaf</Txt>
          </g>
          <g opacity={n}>
            <g transform="translate(60 200)"><circle r={30} fill="#d62828" stroke={INK} strokeWidth={5} /><path d="M-12 -12 l24 24 M12 -12 l-24 24" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>
            <Txt x={120} y={214} size={44} fill="#d62828" anchor="start">Nahi: poori kitaab</Txt>
          </g>
        </g>
        <Robot x={700} y={470} s={0.5} mood="calm" />
        <Txt x={450} y={590} size={38}>Saaf batao: kya karoge, kya nahi</Txt>
      </svg>
    </Card>
  );
};

// Line 4: Bolt hands over a first-draft page; the student ticks it with a pencil (check it yourself).
const DraftCheck: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 6);
  const slide = interpolate(g, [0, 0.45], [0, 1], clamp);
  const t1 = interpolate(g, [0.5, 0.7], [0, 1], clamp);
  const t2 = interpolate(g, [0.72, 0.92], [0, 1], clamp);
  return (
    <Card tint="#eef3fb">
      <svg width={900} height={620}>
        <Robot x={140} y={470} s={0.55} mood="happy" />
        <g transform={`translate(${260 + slide * 120} 120)`}>
          <rect x={0} y={0} width={340} height={400} rx={18} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={170} y={60} size={34} fill="#6b7288">Pehla draft</Txt>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={30} y={100 + i * 60} width={220} height={12} rx={6} fill="#ced4da" />)}
          <Tick x={290} y={106} r={22} on={t1} />
          <Tick x={290} y={226} r={22} on={t2} />
        </g>
        <g transform={`translate(740 ${300 - 60 * t2}) rotate(-35)`}>
          <rect x={-10} y={-120} width={20} height={150} rx={5} fill="#f4a261" stroke={INK} strokeWidth={5} />
          <path d="M-10 30 l10 28 l10 -28z" fill="#f1c9a5" stroke={INK} strokeWidth={4} />
          <rect x={-10} y={-136} width={20} height={20} rx={5} fill="#e76f51" stroke={INK} strokeWidth={4} />
        </g>
        <Txt x={450} y={590} size={38}>AI ka draft, jaanch aapki</Txt>
      </svg>
    </Card>
  );
};

// Line 5: a clock on the screen, then a send arrow flies off the phone (give a time and send).
const ClockSend: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 6);
  const hand = interpolate(g, [0, 0.55], [0, 300], clamp);
  const fly = interpolate(g, [0.6, 1], [0, 1], clamp);
  return (
    <Card tint="#fff9e0">
      <svg width={900} height={620}>
        <g transform="translate(260 300)">
          <circle r={150} fill="#fff" stroke={INK} strokeWidth={8} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-130} x2={0} y2={-116} stroke={INK} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-100} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${hand})`} />
          <line x1={0} y1={0} x2={0} y2={-64} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${hand / 12 + 30})`} />
          <circle r={12} fill={INK} />
        </g>
        <Phone x={560} y={70} s={0.75} tint="#fff" />
        <g transform={`translate(${670 + fly * 140} ${260 - fly * 120}) rotate(-25) scale(${1 - fly * 0.4})`} opacity={1 - fly * 0.9}>
          <path d="M-50 -24 L56 0 L-50 24 L-34 0z" fill={TEAL} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
        <Txt x={450} y={590} size={38}>Samay batao, seedha bhejo</Txt>
      </svg>
    </Card>
  );
};

// Line 6: the other person's reply bubble pops up with a thumbs up (trust).
const ReplyThumbs: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const b = pop(f, 8);
  const t = pop(f, Math.round(dur * 0.4));
  return (
    <Card tint="#e8f4ee">
      <svg width={900} height={620}>
        <Bubble2 x={80} y={90} w={420} h={110} mine s={b}>
          <Txt x={210} y={66} size={36}>Kal tak bhej dena</Txt>
        </Bubble2>
        <Bubble2 x={330} y={240} w={460} h={110} s={b}>
          <Txt x={230} y={66} size={36}>Haan, theek hai</Txt>
        </Bubble2>
        <g transform={`translate(450 470) scale(${t})`}>
          <circle r={86} fill="#ffd400" stroke={INK} strokeWidth={7} />
          <path d="M-34 8 h22 v-46 q22 -8 22 18 v14 h30 q16 4 12 22 l-8 36 q-4 14 -20 14 h-58z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
        <Txt x={150} y={590} size={34} fill="#6b7288" anchor="start">Saaf jawab = bharosa</Txt>
      </svg>
    </Card>
  );
};

// Line 7: a note saved on the phone, titled "Mera pehla jawab", with a few written lines.
const SavedNote: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = progress(f, dur, 8);
  return (
    <Card tint="#fff4e0">
      <svg width={900} height={620}>
        <Phone x={327} y={40} s={0.82} tint="#fffbea">
          <Txt x={140} y={80} size={26} fill={INK}>Mera pehla jawab</Txt>
          {[0, 1, 2, 3].map((i) => {
            const w = interpolate(g, [i * 0.2, i * 0.2 + 0.25], [0, 200 - i * 24], clamp);
            return <rect key={i} x={40} y={120 + i * 44} width={w} height={10} rx={5} fill="#adb5bd" />;
          })}
          <g transform="translate(220 340)" opacity={g > 0.8 ? 1 : 0}><circle r={26} fill={TEAL} stroke={INK} strokeWidth={4} /><path d="M-11 0 l8 9 l16 -18" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>
        </Phone>
        <Txt x={450} y={590} size={38}>Aaj hi likhkar rakh lijiye</Txt>
      </svg>
    </Card>
  );
};

export const FIRSTTASK_CARDS: Record<string, React.FC<P>> = {
  phone_ping_chat: PhonePing, chat_notes_question: ChatQuestion, haan_nahi_reply: HaanNahi, draft_check_pencil: DraftCheck,
  clock_send_arrow: ClockSend, reply_thumbs_up: ReplyThumbs, saved_note_reply: SavedNote,
};
