// Example cards for video 28 (Roz ek English line): three small steps for one English line a day.
// Plan: scripts/visuals/28-roz-ek-english-line/visual-plan.json and concepts.md. Kinds en_* only.
// Persistent object: THE LINE CARD, a white index card with a green band. Hero card in lines 0, 2, 3, 4;
// small tile in lines 1 and 5; a staircase of three cards in line 6.
// Stage: 960 x 1140 at x 60, y 240 (as in visuals_birsa2.tsx). Text sits inside the stage's top band.
// Mitra (CAST.narrator) is drawn inside the stage on lines 0 to 6 (cast: []), as in video 27.
// Frame 0 (line 0) is fully drawn: Stage and Person read InstantCtx (features.frame0).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {CAST, Person} from './cast';
import {ImpactRing} from './kit';
import {InstantCtx, Tick, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const W = 960;
const H = 1140;
const CREAM = '#fdf1dc';
const FLOOR = '#e9cfa6';
const GREEN = '#2a9d8f';
const SLATE = '#3d5a80';
const SAFFRON = '#f4a261';
const GOLD = '#ffb703';
const GREY = '#c9d1e0';
const TAB = '#f1f5f9';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Zero before the frame, then a spring pop (no spring before its start).
const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, at));

// A point moves from `from` to `to` over frames a..b, with an arc (px up) in between. Holds at `to` after b.
const flight = (f: number, a: number, b: number, from: [number, number], to: [number, number], arc: number): [number, number] => {
  const u = seg(f, a, b);
  return [lerp(from[0], to[0], eOut(u)), lerp(from[1], to[1], eOut(u)) - Math.sin(Math.PI * u) * arc];
};
// Mouth opening (sines) between frames a and b; closed outside.
const talkWave = (f: number, a: number, b: number) => (f >= a && f <= b ? 0.5 + 0.5 * Math.sin(f / 2.5) : 0);
// Small nod: two quick dips between a and b (px down).
const nod = (f: number, a: number, b: number) => (f >= a && f <= b ? 8 * Math.abs(Math.sin((Math.PI * (f - a)) / 12)) : 0);

// The big stage that holds each picture. Drawn fully at frame 0 when frame0 is on.
const Stage: React.FC<{tint: string; children: React.ReactNode}> = ({tint, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 16, stiffness: 170}});
  return (
    <div style={{
      position: 'absolute', left: 60, top: 240, width: W, height: H, transform: `scale(${s})`,
      borderRadius: 44, background: tint, boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={H}>{children}</svg>
    </div>
  );
};

const Backdrop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={CREAM} />
    <rect y={960} width={W} height={H - 960} fill={FLOOR} />
  </g>
);

// Mitra, the narrator, drawn inside the stage. (x, y) = the point between the feet; s = scale.
const Mitra: React.FC<{x: number; y: number; s: number; talk?: number; bob?: number}> = ({x, y, s, talk = 0, bob = 0}) => (
  <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
    <Person look={CAST.narrator} talk={talk} enterDelay={-60} />
  </g>
);

// A small white pill with a label and an ink outline. `s` scales it about its centre (0 = hidden).
const Pill: React.FC<{x: number; y: number; w: number; h: number; size: number; s?: number; children: React.ReactNode}> = ({
  x, y, w, h, size, s = 1, children,
}) => {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#fff" stroke={INK} strokeWidth={5} />
      <Txt x={cx} y={cy + size * 0.34} size={size}>{children}</Txt>
    </g>
  );
};

// The band across the top of a card: rounded top corners, square bottom.
const bandPath = (x: number, y: number, w: number, bh: number) =>
  `M${x} ${y + 28} Q${x} ${y} ${x + 28} ${y} L${x + w - 28} ${y} Q${x + w} ${y} ${x + w} ${y + 28} L${x + w} ${y + bh} L${x} ${y + bh} Z`;

// The line card: white index card with a coloured band. Hero cards (w >= 500) show the ENGLISH chip unless chip={false}.
const LineCard: React.FC<{x: number; y: number; w: number; h: number; band?: string; rot?: number; chip?: boolean; children?: React.ReactNode}> = ({
  x, y, w, h, band = GREEN, rot = 0, chip = true, children,
}) => {
  const bh = Math.max(40, Math.round(h * 0.075));
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={28} fill="#fff" stroke={INK} strokeWidth={7} />
      <path d={bandPath(x, y, w, bh)} fill={band} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {chip && w >= 500 && <Pill x={x + (w - 220) / 2} y={y + (bh - 48) / 2} w={220} h={48} size={30}>ENGLISH</Pill>}
      {children}
    </g>
  );
};

// Small drawn objects. Each is centred on (x, y); s = scale.
const CupIcon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-44 -40 L44 -40 L36 30 Q34 44 18 44 L-18 44 Q-34 44 -36 30 Z" fill={SAFFRON} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M44 -20 Q70 -20 70 4 Q70 22 42 22" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <rect x={-60} y={46} width={120} height={12} rx={6} fill={GREY} stroke={INK} strokeWidth={5} />
  </g>
);

const BrushIcon: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-20} width={28} height={150} rx={14} fill={GREEN} stroke={INK} strokeWidth={7} />
    <rect x={-26} y={-96} width={52} height={84} rx={16} fill="#fff" stroke={INK} strokeWidth={7} />
    {[-14, -4, 6, 16].map((bx) => (
      <line key={bx} x1={bx} y1={-88} x2={bx} y2={-56} stroke={SLATE} strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

const WatchIcon: React.FC<{x: number; y: number; s?: number; ang?: number}> = ({x, y, s = 1, ang = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-82} width={24} height={22} rx={6} fill={INK} />
    <circle r={56} fill="#fff" stroke={INK} strokeWidth={8} />
    <line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${ang})`} />
    <circle r={7} fill={INK} />
  </g>
);

const PencilIcon: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-16} y={-120} width={32} height={160} rx={6} fill={GOLD} stroke={INK} strokeWidth={7} />
    <rect x={-16} y={-142} width={32} height={24} rx={6} fill="#e76f51" stroke={INK} strokeWidth={6} />
    <path d="M-16 40 L16 40 L0 84 Z" fill="#f4e3b2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

const PhoneIcon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-70} width={80} height={140} rx={16} fill={INK} />
    <rect x={-30} y={-54} width={60} height={108} rx={8} fill="#fff" />
  </g>
);

const BusIcon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-5} y={-40} width={10} height={130} fill={INK} />
    <rect x={-56} y={-100} width={112} height={64} rx={14} fill={SAFFRON} stroke={INK} strokeWidth={7} />
    <rect x={-30} y={-82} width={60} height={20} rx={6} fill="#fff" />
  </g>
);

// A white badge (ring) that an icon sits in.
const Badge: React.FC<{x: number; y: number; r?: number; ring?: string; children: React.ReactNode}> = ({x, y, r = 70, ring = INK, children}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" stroke={ring} strokeWidth={6} />
    {children}
  </g>
);

// Line 0: frame 0 cover. The line card (tilted) with three tabs, a cup, a toothbrush and a stopwatch already drawn.
const Premise: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <Txt x={W / 2} y={150} size={80}>Roz ek English line</Txt>
      <LineCard x={190} y={250} w={600} h={800} rot={-2}>
        <g>
          <rect x={215} y={340} width={170} height={60} rx={18} fill={TAB} stroke={INK} strokeWidth={5} />
          <CupIcon x={247} y={370} s={0.3} />
          <Txt x={316} y={380} size={30}>Pehla</Txt>
        </g>
        <g>
          <rect x={415} y={340} width={170} height={60} rx={18} fill={TAB} stroke={INK} strokeWidth={5} />
          <PencilIcon x={447} y={370} s={0.22} rot={45} />
          <Txt x={516} y={380} size={30}>Dusra</Txt>
        </g>
        <g>
          <rect x={615} y={340} width={170} height={60} rx={18} fill={TAB} stroke={INK} strokeWidth={5} />
          <WatchIcon x={647} y={370} s={0.28} ang={f * 4} />
          <Txt x={716} y={380} size={30}>Teesra</Txt>
        </g>
        <rect x={240} y={560} width={500} height={330} rx={24} fill="none" stroke={SLATE} strokeWidth={5} strokeDasharray="16 14" />
        <CupIcon x={320} y={700} s={1.2} />
        <BrushIcon x={480} y={720} s={1.1} rot={12} />
        <WatchIcon x={640} y={700} s={1.2} ang={f * 4} />
        <Txt x={490} y={960} size={46}>Roz ek line</Txt>
      </LineCard>
      <Mitra x={110} y={1120} s={0.6} bob={nod(f, HIT, HIT + 24)} talk={talkWave(f, 6, HIT + 12)} />
    </Stage>
  );
};

// Line 1: a day ring with four daily moments (cup, toothbrush, bus stop, phone). A loop draws one lap on 'roz'.
const DayRing: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const cx = 400;
  const cy = 500;
  const R = 230;
  const C = 2 * Math.PI * R;
  const lap = seg(f, 6, HIT);
  const lit = f >= HIT;
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={GREY} strokeWidth={18} />
      <circle
        cx={cx} cy={cy} r={R} fill="none" stroke={GREEN} strokeWidth={18} strokeLinecap="round"
        strokeDasharray={C} strokeDashoffset={C * (1 - lap)} transform={`rotate(-90 ${cx} ${cy})`}
      />
      <Badge x={cx} y={cy - R} ring={INK}><CupIcon x={cx} y={cy - R} s={0.45} /></Badge>
      <Badge x={cx + R} y={cy} ring={lit ? GREEN : INK}><BrushIcon x={cx + R} y={cy} s={0.28} /></Badge>
      <Badge x={cx} y={cy + R} ring={INK}><BusIcon x={cx} y={cy + R} s={0.36} /></Badge>
      <Badge x={cx - R} y={cy} ring={INK}><PhoneIcon x={cx - R} y={cy} s={0.4} /></Badge>
      <Pill x={220} y={815} w={400} h={84} size={46}>Roz wala pal</Pill>
      <LineCard x={660} y={800} w={240} h={300} chip={false}>
        <rect x={690} y={900} width={180} height={16} rx={8} fill={GREY} />
        <rect x={690} y={940} width={130} height={16} rx={8} fill={GREY} />
        <rect x={690} y={980} width={160} height={16} rx={8} fill={GREY} />
      </LineCard>
      <Mitra x={110} y={1120} s={0.55} bob={nod(f, HIT, HIT + 24)} talk={talkWave(f, 6, HIT)} />
    </Stage>
  );
};

// Line 2: the day ring is small at the top right. The toothbrush and the tea cup lift out of it and land in two slots on the card.
const TwoMoments: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const a1 = 8;
  const b1 = Math.round(dur * 0.4);
  const a2 = Math.round(dur * 0.3);
  const b2 = Math.round(dur * 0.6);
  const brushAt: [number, number] = [340, 620];
  const cupAt: [number, number] = [620, 620];
  const bp = flight(f, a1, b1, [710, 140], brushAt, 180);
  const cp = flight(f, a2, b2, [870, 140], cupAt, 180);
  const sB = lerp(0.3, 0.9, eOut(seg(f, a1, b1)));
  const sC = lerp(0.3, 1.1, eOut(seg(f, a2, b2)));
  const rB = lerp(90, 0, eOut(seg(f, a1, b1)));
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <Txt x={340} y={150} size={72}>Do pal</Txt>
      <circle cx={790} cy={140} r={80} fill="none" stroke={GREY} strokeWidth={12} />
      <LineCard x={190} y={250} w={600} h={800} chip={false}>
        <rect x={240} y={520} width={200} height={200} rx={24} fill="none" stroke={SLATE} strokeWidth={5} strokeDasharray="16 14" />
        <rect x={520} y={520} width={200} height={200} rx={24} fill="none" stroke={SLATE} strokeWidth={5} strokeDasharray="16 14" />
      </LineCard>
      <BrushIcon x={bp[0]} y={bp[1]} s={sB} rot={rB} />
      <CupIcon x={cp[0]} y={cp[1]} s={sC} />
      <ImpactRing x={340} y={620} at={b1} r={150} />
      <ImpactRing x={620} y={620} at={b2} r={150} />
      <Tick x={430} y={530} r={28} on={popAt(f, b1)} />
      <Tick x={710} y={530} r={28} on={popAt(f, b2)} />
      {f < b2 && <Pill x={175} y={745} w={330} h={60} size={30} s={popAt(f, b1)}>Brush karte waqt</Pill>}
      {f >= b2 && <Pill x={455} y={745} w={330} h={60} size={30} s={popAt(f, b2)}>Chai banate waqt</Pill>}
      <Mitra x={110} y={1120} s={0.55} bob={Math.max(nod(f, b1, b1 + 20), nod(f, b2, b2 + 20))} talk={talkWave(f, 6, b2)} />
    </Stage>
  );
};

// Line 3: a pencil draws one wavy line across the card. The ENGLISH chip stamps onto the band on 'English'.
const PencilLine: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const p = seg(f, 6, 36);
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <Txt x={W / 2} y={150} size={64}>English mein ek line</Txt>
      <LineCard x={190} y={250} w={600} h={800} chip={false}>
        <path
          d="M260 620 q40 -36 80 0 t80 0 t80 0 t80 0 t80 0 t80 0" fill="none" stroke={SLATE} strokeWidth={12}
          strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p}
        />
        {p < 1 && <PencilIcon x={260 + 480 * p} y={600} s={0.8} rot={60} />}
        <Pill x={380} y={256} w={220} h={48} size={30} s={popAt(f, HIT)}>ENGLISH</Pill>
      </LineCard>
      <Mitra x={110} y={1120} s={0.55} bob={nod(f, HIT, HIT + 24)} talk={talkWave(f, 6, HIT + 10)} />
    </Stage>
  );
};

// Line 4: the five English words, one row each. A toothbrush slides down the left edge and each word lights as it passes.
const WordSlide: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const words = ['I', 'am', 'brushing', 'my', 'teeth.'];
  const rows = [470, 580, 690, 800, 910];
  const cur = Math.min(4, Math.floor(seg(f, 6, HIT) * 4.99));
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <LineCard x={190} y={250} w={600} h={800} chip={false}>
        <rect x={250} y={rows[cur] - 80} width={500} height={104} rx={22} fill="#ffe8a3" />
        {words.map((word, i) => (
          <Txt key={word + i} x={300} y={rows[i]} size={84} anchor="start" fill={i <= cur ? INK : SLATE}>{word}</Txt>
        ))}
        <BrushIcon x={224} y={rows[cur] - 36} s={0.5} />
        <Tick x={740} y={rows[4]} r={30} on={popAt(f, HIT)} />
        <Pill x={240} y={960} w={480} h={60} size={36}>Brush karte waqt</Pill>
      </LineCard>
      <Mitra x={830} y={1120} s={0.55} talk={talkWave(f, 6, HIT)} />
    </Stage>
  );
};

// Line 5: Mitra big in the middle, mouth open on 'zor', sound rings out of the mouth. A tile at the right with a timer ring that drains.
const SayOut: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const END = Math.round(dur * 0.8);
  const C = 2 * Math.PI * 46;
  const rings = [0.3, 0.5, 0.7].map((k) => Math.round(dur * k));
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <Txt x={W / 2} y={170} size={88}>10 second tak</Txt>
      <Pill x={260} y={220} w={440} h={90} size={40}>Bas, zor se boliye</Pill>
      <Mitra x={380} y={1110} s={1.15} talk={talkWave(f, 6, END)} bob={nod(f, HIT, HIT + 24)} />
      {rings.map((a, k) => {
        if (f < a || f > a + 14) return null;
        const u = seg(f, a, a + 14);
        return <circle key={k} cx={470} cy={655} r={40 + 120 * eOut(u)} fill="none" stroke={SLATE} strokeWidth={8} opacity={1 - u} />;
      })}
      <LineCard x={640} y={700} w={260} h={340}>
        <rect x={670} y={800} width={200} height={16} rx={8} fill={GREY} />
        <rect x={670} y={840} width={160} height={16} rx={8} fill={GREY} />
        <rect x={670} y={880} width={180} height={16} rx={8} fill={GREY} />
      </LineCard>
      <circle cx={900} cy={700} r={58} fill="#fff" stroke={INK} strokeWidth={7} />
      <circle
        cx={900} cy={700} r={46} fill="none" stroke={GREEN} strokeWidth={16}
        strokeDasharray={C} strokeDashoffset={C * seg(f, 6, END)} transform="rotate(-90 900 700)"
      />
      <Tick x={900} y={700} r={30} on={popAt(f, END)} />
    </Stage>
  );
};

// Line 6: three cards become a staircase. Each object swaps into its card on a hard cut (no fade). Mitra hops up and stands on the top card, which turns green on 'shuruaat'.
type Thing = 'cup' | 'pencil' | 'watch';
const ThingIcon: React.FC<{kind: Thing; x: number; y: number; s: number}> = ({kind, x, y, s}) => {
  if (kind === 'cup') return <CupIcon x={x} y={y} s={s} />;
  if (kind === 'pencil') return <PencilIcon x={x} y={y} s={s} rot={-30} />;
  return <WatchIcon x={x} y={y} s={s} />;
};

const StairCards: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.54);
  const at = [8, Math.round(dur * 0.22), Math.round(dur * 0.38)];
  const steps: {x: number; y: number; obj: Thing}[] = [
    {x: 180, y: 800, obj: 'cup'},
    {x: 420, y: 560, obj: 'pencil'},
    {x: 660, y: 320, obj: 'watch'},
  ];
  const P0: [number, number] = [110, 1120];
  const P1: [number, number] = [300, 800];
  const P2: [number, number] = [540, 560];
  const P3: [number, number] = [780, 320];
  const hops: [number, number, [number, number], [number, number]][] = [
    [Math.round(dur * 0.12), Math.round(dur * 0.24), P0, P1],
    [Math.round(dur * 0.28), Math.round(dur * 0.4), P1, P2],
    [Math.round(dur * 0.44), HIT, P2, P3],
  ];
  let pos: [number, number] = P0;
  hops.forEach(([a, b, from, to]) => {
    if (f >= a) pos = flight(f, a, b, from, to, to[1] < 400 ? 20 : 70);
  });
  return (
    <Stage tint={CREAM}>
      <Backdrop />
      <Txt x={280} y={140} size={52}>Roz ke teen kadam</Txt>
      {steps.map((st, k) => {
        const cx = st.x + 120;
        const cy = st.y + 150;
        const a = at[k];
        if (f < a) return <ThingIcon key={k} kind={st.obj} x={cx} y={cy} s={1.4} />;
        const lit = k === 2 && f >= HIT;
        const s = pop(f, a);
        return (
          <g key={k} transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>
            <LineCard x={st.x} y={st.y} w={240} h={300} band={lit ? GREEN : SLATE} chip={false}>
              <ThingIcon kind={st.obj} x={cx} y={cy} s={0.9} />
              {k === 2 && <Txt x={cx} y={st.y + 250} size={30}>Asli shuruaat</Txt>}
            </LineCard>
          </g>
        );
      })}
      <Mitra x={pos[0]} y={pos[1]} s={0.55} talk={talkWave(f, 6, HIT)} />
    </Stage>
  );
};

export const ENGLISH_CARDS: Record<string, React.FC<P>> = {
  en_premise_card: Premise,
  en_day_ring: DayRing,
  en_two_moments: TwoMoments,
  en_pencil_line: PencilLine,
  en_word_slide: WordSlide,
  en_say_out: SayOut,
  en_stair_cards: StairCards,
};
