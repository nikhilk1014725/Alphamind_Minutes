// AI seekhne ke liye kya chhodein (video 44, "3 cheezein abhi chhod do"): one school rucksack is the whole video.
// Plan: scripts/visuals/44-ai-seekhne-ke-5-kadam/concepts.md and visual-plan.json.
// Persistent object: THE BACKPACK. Frame 0 shows it stuffed; each skipped thing leaves it; one glowing tile is left.
// Frame 0 (line 0) is fully drawn: features.frame0 is on, so Card reads InstantCtx and nothing scales in.
// Roman Hinglish text only on the cards. No digits on cards except "3" (spoken as "teen", see facts).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Card, EndCard, Show} from './visuals';
import {Txt, Cross, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Zero before the frame, then a spring pop (no spring before its start).
const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, at));

// Line 0. The stuffed bag, drawn in full at frame 0.
const RucksackPremise: React.FC<P> = () => (
  <Card tint="#fff3e0">
    <svg width={900} height={620}>
      <rect x={60} y={500} width={780} height={26} rx={8} fill="#9a7142" stroke={INK} strokeWidth={6} />
      <rect x={250} y={60} width={120} height={110} rx={8} fill="#f8f9fa" stroke={INK} strokeWidth={6} />
      <line x1={270} y1={90} x2={350} y2={90} stroke="#adb5bd" strokeWidth={6} />
      <line x1={270} y1={120} x2={350} y2={120} stroke="#adb5bd" strokeWidth={6} />
      <rect x={390} y={40} width={120} height={130} rx={10} fill="#2b8a3e" stroke={INK} strokeWidth={6} />
      <rect x={530} y={90} width={110} height={80} rx={10} fill="#364fc7" stroke={INK} strokeWidth={6} />
      <rect x={600} y={150} width={60} height={110} rx={12} fill={INK} />
      <rect x={200} y={130} width={500} height={330} rx={100} fill="#e8590c" stroke={INK} strokeWidth={8} />
      <rect x={260} y={130} width={380} height={80} rx={36} fill="#c2410c" stroke={INK} strokeWidth={8} />
      <rect x={300} y={330} width={300} height={120} rx={30} fill="#f59f00" stroke={INK} strokeWidth={8} />
      <Txt x={450} y={580} size={52} w={900}>Kya chhodein?</Txt>
    </svg>
  </Card>
);

// Line 1. Overhead of the open bag; three things come out, each gets a red cross. Big "3" = "teen".
const ThreeOut: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const land = Math.round(dur * 0.2);
  const items = [
    {x: 170, fill: '#f8f9fa'},
    {x: 450, fill: '#2b8a3e'},
    {x: 730, fill: '#364fc7'},
  ];
  return (
    <Card tint="#eef7ff">
      <svg width={900} height={620}>
        <rect x={250} y={40} width={400} height={260} rx={60} fill="#e8590c" stroke={INK} strokeWidth={8} />
        <rect x={300} y={80} width={300} height={180} rx={40} fill="#c2410c" />
        <rect x={60} y={470} width={780} height={22} rx={8} fill="#9a7142" stroke={INK} strokeWidth={6} />
        {items.map((it, k) => {
          const start = land + k * 12;
          const u = eOut(seg(f, start, start + 24));
          const x = lerp(450, it.x, u);
          const y = lerp(180, 420, u);
          return (
            <g key={k}>
              <g transform={`translate(${x} ${y})`}>
                <rect x={-75} y={-45} width={150} height={90} rx={14} fill={it.fill} stroke={INK} strokeWidth={6} />
              </g>
              <Cross x={it.x + 62} y={378} r={28} on={popAt(f, start + 24)} />
            </g>
          );
        })}
        <Txt x={130} y={200} size={170} fill="#e5484d" w={900}>3</Txt>
        <Txt x={450} y={580} size={48} w={900}>Abhi chhod do</Txt>
      </svg>
    </Card>
  );
};

// Line 2. Phone full frame; blank news bubbles are swiped into the bin.
const NewsSwipe: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const first = Math.round(dur * 0.2);
  const bubbles = [
    {y: 120, fill: '#c9d6e8'},
    {y: 220, fill: '#b7c8e0'},
    {y: 320, fill: '#c9d6e8'},
    {y: 420, fill: '#b7c8e0'},
  ];
  return (
    <Card tint="#f4f7fb">
      <svg width={900} height={620}>
        <rect x={260} y={40} width={380} height={520} rx={54} fill={INK} />
        <rect x={285} y={80} width={330} height={440} rx={24} fill="#ffffff" />
        {bubbles.map((b, k) => {
          const start = first + k * 10;
          const u = eOut(seg(f, start, start + 22));
          const s = 1 - 0.7 * u;
          return (
            <g key={k} transform={`translate(${lerp(310, 690, u)} ${b.y}) scale(${s})`}>
              <rect x={0} y={0} width={230} height={60} rx={30} fill={b.fill} stroke={INK} strokeWidth={5} />
            </g>
          );
        })}
        <rect x={700} y={380} width={140} height={150} rx={14} fill="#adb5bd" stroke={INK} strokeWidth={8} />
        <Txt x={450} y={600} size={46} w={900}>Naye tool ki khabar</Txt>
      </svg>
    </Card>
  );
};

// Line 3. Calendar page on the left; the thick book goes into the bag pocket and the zip closes.
const DinPocket: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const go = Math.round(dur * 0.2);
  const u = eOut(seg(f, go, go + 26));
  const zip = eOut(seg(f, go + 30, go + 42));
  return (
    <Card tint="#fff8e6">
      <svg width={900} height={620}>
        <rect x={110} y={110} width={300} height={300} rx={20} fill="#ffffff" stroke={INK} strokeWidth={8} />
        <rect x={110} y={110} width={300} height={72} rx={20} fill="#e5484d" stroke={INK} strokeWidth={8} />
        <line x1={150} y1={240} x2={370} y2={240} stroke="#e3e8f2" strokeWidth={6} />
        <line x1={150} y1={290} x2={370} y2={290} stroke="#e3e8f2" strokeWidth={6} />
        <line x1={150} y1={340} x2={370} y2={340} stroke="#e3e8f2" strokeWidth={6} />
        <rect x={520} y={140} width={300} height={280} rx={80} fill="#e8590c" stroke={INK} strokeWidth={8} />
        <g transform={`translate(${lerp(480, 670, u)} ${lerp(250, 380, u)}) scale(${lerp(1, 0.45, u)})`}>
          <rect x={-60} y={-80} width={120} height={160} rx={10} fill="#2b8a3e" stroke={INK} strokeWidth={6} />
        </g>
        <rect x={560} y={340} width={220} height={80} rx={20} fill="#f59f00" stroke={INK} strokeWidth={8} />
        <g transform={`translate(560 336) scale(${zip} 1)`}>
          <rect x={0} y={0} width={220} height={8} fill={INK} />
        </g>
        <Txt x={450} y={545} size={50} w={900}>Pehle din nahi</Txt>
        <Txt x={450} y={598} size={38} w={900} fill="#5b6275">Coding, maths</Txt>
      </svg>
    </Card>
  );
};

// Line 4. See-saw of two blank tiles; a big "?" lands on it, then the tiles swap ends. Text: "acha".
const SeeSawQuestion: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const q = Math.round(dur * 0.3);
  const shuffle = seg(f, q + 20, q + 46);
  const angle = lerp(6, -6, eOut(shuffle));
  const arc = Math.sin(Math.PI * eOut(shuffle));
  return (
    <Card tint="#fdf0ff">
      <svg width={900} height={620}>
        <g transform={`translate(450 360) rotate(${angle})`}>
          <rect x={-280} y={-8} width={560} height={16} rx={8} fill={INK} />
          <g transform={`translate(${lerp(-240, 240, eOut(shuffle))} ${-70 - 40 * arc})`}>
            <rect x={-65} y={-65} width={130} height={130} rx={30} fill="#c9d6e8" stroke={INK} strokeWidth={8} />
          </g>
          <g transform={`translate(${lerp(240, -240, eOut(shuffle))} ${-70 + 40 * arc})`}>
            <rect x={-65} y={-65} width={130} height={130} rx={30} fill="#ffd9c0" stroke={INK} strokeWidth={8} />
          </g>
        </g>
        <path d="M410 470 L450 360 L490 470 Z" fill="#7d8a97" stroke={INK} strokeWidth={6} />
        <g transform={`translate(450 150) scale(${popAt(f, q)})`}>
          <Txt x={0} y={70} size={200} fill="#e5484d" w={900}>?</Txt>
        </g>
        <Txt x={450} y={590} size={48} w={900}>Kaun sabse acha?</Txt>
      </svg>
    </Card>
  );
};

// Line 5. The bag is empty except for one glowing tile that rises out and sits big.
const OneTile: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = Math.round(dur * 0.25);
  const u = eOut(seg(f, rise, rise + 22));
  const landed = f >= rise + 22 ? 1 : 0;
  const pulse = 1 + landed * 0.03 * Math.sin(f / 5);
  const y = lerp(400, 190, u);
  const s = lerp(0.5, 1, u) * pulse;
  return (
    <Card tint="#fffbea">
      <svg width={900} height={620}>
        <circle cx={450} cy={240} r={170} fill="#fff4c2" opacity={seg(f, rise, rise + 15) * 0.9} />
        <g transform={`translate(450 ${y}) scale(${s})`}>
          <rect x={-80} y={-80} width={160} height={160} rx={38} fill="#ffd23f" stroke={INK} strokeWidth={8} />
        </g>
        <rect x={290} y={330} width={320} height={230} rx={60} fill="#ffb37a" stroke={INK} strokeWidth={8} />
        <Txt x={450} y={600} size={60} w={900}>Ek tool</Txt>
      </svg>
    </Card>
  );
};

// Line 6. Closed door with "Baad mein" plaque, light under it, three things waiting on a shelf.
const BaadDoor: React.FC<P> = () => (
  <Card tint="#f0f8f1">
    <svg width={900} height={620}>
      <rect x={330} y={90} width={300} height={440} rx={12} fill="#6b4423" stroke={INK} strokeWidth={8} />
      <rect x={350} y={110} width={260} height={400} fill="#8d5a2b" />
      <rect x={380} y={330} width={200} height={150} rx={8} fill="none" stroke="#6b4423" strokeWidth={6} />
      <rect x={380} y={200} width={200} height={70} rx={10} fill="#ffffff" stroke={INK} strokeWidth={6} />
      <Txt x={480} y={248} size={34} w={800}>Baad mein</Txt>
      <rect x={350} y={500} width={260} height={10} fill="#ffe066" />
      <rect x={60} y={420} width={230} height={18} rx={4} fill="#9aa3b5" stroke={INK} strokeWidth={6} />
      <rect x={90} y={330} width={40} height={90} rx={6} fill="#2b8a3e" stroke={INK} strokeWidth={6} />
      <rect x={140} y={360} width={60} height={60} rx={6} fill="#f59f00" stroke={INK} strokeWidth={6} />
      <rect x={210} y={340} width={50} height={80} rx={6} fill="#364fc7" stroke={INK} strokeWidth={6} />
      <Txt x={450} y={580} size={44} w={900}>Baaki sab baad mein</Txt>
    </svg>
  </Card>
);

// Line 7. Lamp-lit desk with the one light bag, then the shared EndCard.
const LampEnd: React.FC<P> = () => (
  <>
    <Card tint="#fff3d6">
      <svg width={900} height={620}>
        <circle cx={450} cy={470} r={260} fill="#ffe08a" opacity={0.5} />
        <rect x={60} y={480} width={780} height={26} rx={8} fill="#9a7142" stroke={INK} strokeWidth={6} />
        <ellipse cx={250} cy={488} rx={120} ry={16} fill="#ffd23f" opacity={0.5} />
        <path d="M210 430 L260 330" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <path d="M215 330 L305 330 L280 280 L240 280 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} />
        <rect x={420} y={350} width={240} height={130} rx={50} fill="#ffb37a" stroke={INK} strokeWidth={8} />
        <rect x={690} y={420} width={110} height={60} rx={6} fill="#ffffff" stroke={INK} strokeWidth={6} />
      </svg>
    </Card>
    <EndCard />
  </>
);

export const SKIP_CARDS: Record<string, React.FC<P>> = {
  skip_rucksack_premise: RucksackPremise,
  skip_three_out: ThreeOut,
  skip_news_swipe: NewsSwipe,
  skip_din_pocket: DinPocket,
  skip_seesaw_question: SeeSawQuestion,
  skip_one_tile: OneTile,
  skip_baad_door: BaadDoor,
  skip_lamp_end: LampEnd,
};
