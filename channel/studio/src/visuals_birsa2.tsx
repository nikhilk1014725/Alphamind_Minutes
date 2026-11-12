// Example cards for video 27 (Bachche ko 15 November ka matlab). Remake of video 19 with a question hook.
// Plan: scripts/visuals/27-birsa-munda-v2/visual-plan.json and concepts.md. Kinds bv2_* only; the v1 birsa-gaurav kinds stay in visuals_birsa.tsx.
// Persistent object: THE THREE CARDS (Pehli baat, Doosri baat, Teesri baat). Each turns into its picture on its own word; in line 6 all three merge into one plate.
// Stage: 960 x 1140 at x 60, y 240 (as in visuals_uthao_v2.tsx). Card text sits in the stage's top band (local y 60 to 200).
// The narrator is drawn inside the stage as the parent (CAST.narrator, via Person). These lines use cast: [] so the Short draws no cast behind the stage.
// Frame 0 (line 0) is fully drawn: the Stage and Person use InstantCtx (features.frame0), so nothing springs in from scale 0.
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {CAST, Person} from './cast';
import {Eyes, ImpactRing, Sparkle, tremble} from './kit';
import type {EyeMood} from './kit';
import {InstantCtx, Tick, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const W = 960;
const H = 1140;
const SAFFRON = '#f77f00';
const SAFFRON_L = '#f4a261';
const GREEN = '#2a9d8f';
const RED = '#d62828';
const SLATE = '#3d5a80';
const GOLD = '#ffb703';
const WOOD = '#b98a5e';
const WOOD_D = '#8d6b4a';
const CREAM = '#fdf1dc';
const FLOOR = '#e9cfa6';
const SKIN = '#d19a73';
const KID_TOP = '#e76f51';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// A card or object moves from `from` to `to` over frames a..b, with an optional hop (arc) upward.
const flight = (f: number, a: number, b: number, from: [number, number], to: [number, number], arc: number) => {
  const u = seg(f, a, b);
  const e = eOut(u);
  return {x: lerp(from[0], to[0], e), y: lerp(from[1], to[1], e) - Math.sin(Math.PI * u) * arc, u};
};

// Small nod: 2 quick dips between frames a and b (pixels down).
const nod = (f: number, a: number, b: number) => (f >= a && f <= b ? 8 * Math.abs(Math.sin((Math.PI * (f - a)) / 12)) : 0);

// The big stage that holds each hero picture. Drawn fully at frame 0 when frame0 is on.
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

const RoomBg: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={CREAM} />
    <rect y={900} width={W} height={H - 900} fill={FLOOR} />
  </g>
);

// The narrator as the parent. (x, y) = the point between the feet; drawn at scale s.
const Parent: React.FC<{x: number; y: number; s: number; lean?: number; bob?: number}> = ({x, y, s, lean = 0, bob = 0}) => (
  <g transform={`translate(${x} ${y - bob}) rotate(${lean}) scale(${s})`}>
    <Person look={CAST.narrator} enterDelay={-60} />
  </g>
);

// The three cards: a white label card. Drawn centred on (0, 0); the parent group moves and flips it.
const PointFace: React.FC<{w: number; h: number; label: string; size?: number}> = ({w, h, label, size = 54}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="#fff" stroke={INK} strokeWidth={7} />
    <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={40} rx={14} fill={SAFFRON} />
    <Txt x={0} y={h * 0.14} size={size}>{label}</Txt>
  </g>
);

// The back of a card once it has turned into the name plate (flip).
const NameBack: React.FC<{w: number; h: number; size: number}> = ({w, h, size}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={SLATE} stroke={INK} strokeWidth={7} />
    <Txt x={0} y={size * 0.34} size={size} fill="#fff">Janjatiya Gaurav Divas</Txt>
  </g>
);

// A slate name plate, a white-text box across the stage.
const Plate: React.FC<{x: number; y: number; w: number; h: number; size: number; label: string}> = ({x, y, w, h, size, label}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={40} fill={SLATE} stroke={INK} strokeWidth={8} />
    <Txt x={w / 2} y={h / 2 + size * 0.34} size={size} fill="#fff">{label}</Txt>
  </g>
);

// The shared picture of the day: a tear-off calendar block with a big 15 ringed in red. Origin top-left, 600 x 600 at s = 1.
const DayBlock: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={0} width={600} height={600} rx={36} fill="#fff" stroke={INK} strokeWidth={8} />
    <rect x={0} y={0} width={600} height={120} rx={36} fill={SAFFRON} stroke={INK} strokeWidth={8} />
    <Txt x={300} y={84} size={60} fill="#fff">November</Txt>
    <ellipse cx={300} cy={330} rx={170} ry={150} fill="none" stroke={RED} strokeWidth={14} />
    <Txt x={300} y={420} size={280} fill={INK} w={900}>15</Txt>
    <rect x={10} y={500} width={580} height={80} rx={20} fill={SAFFRON_L} stroke={INK} strokeWidth={7} />
    <Txt x={300} y={556} size={38} fill={INK}>Janjatiya Gaurav Divas</Txt>
  </g>
);

// The bow: an ink bow standing on (x, y), h tall. The string moves by `pluck` px.
const BowIcon: React.FC<{x: number; y: number; h: number; s?: number; pluck?: number}> = ({x, y, h, s = 1, pluck = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 ${-h} Q ${h * 0.3} ${-h / 2} 0 0`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
    <line x1={0} y1={-h} x2={pluck} y2={-h / 2} stroke={INK} strokeWidth={5} />
    <line x1={pluck} y1={-h / 2} x2={0} y2={0} stroke={INK} strokeWidth={5} />
  </g>
);

// A child on a low stool, seen from the front. The face is an Eyes drawing (no mouth, no nose).
const KidFigure: React.FC<{x: number; y: number; s?: number; mood?: EyeMood; look?: [number, number]; bob?: number}> = ({x, y, s = 1, mood = 'open', look = [0, 0], bob = 0}) => (
  <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
    <rect x={-80} y={-90} width={160} height={24} rx={10} fill={WOOD_D} stroke={INK} strokeWidth={6} />
    <rect x={-58} y={-66} width={116} height={70} rx={24} fill={KID_TOP} stroke={INK} strokeWidth={6} />
    <rect x={-28} y={-132} width={56} height={70} fill={SKIN} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-220} r={100} fill={SKIN} stroke={INK} strokeWidth={6} />
    <path d="M-102 -236 Q -96 -326 0 -322 Q 96 -326 102 -236 Q 60 -284 -50 -276 Q -92 -272 -102 -236 Z" fill="#1d1a1a" />
    <Eyes x={0} y={-212} gap={62} r={22} mood={mood} look={look} seed={4} />
  </g>
);

// A gold ring that pulses once from frame `at` (one touch, one hit; ends by itself).
const Halo: React.FC<{x: number; y: number; at: number; r: number}> = ({x, y, at, r}) => {
  const f = useCurrentFrame();
  const p = (f - at) / 18;
  if (p < 0 || p > 1) return null;
  return <circle cx={x} cy={y} r={r * (0.8 + 0.2 * eOut(p))} fill="none" stroke={GOLD} strokeWidth={14 * (1 - p) + 3} opacity={1 - p} />;
};

// Line 0: frame 0 cover. The day block with 15 and the name, the child looking up at it, the three cards waiting at the edge.
const PremiseDay: React.FC<P> = () => (
  <Stage tint={CREAM}>
    <RoomBg />
    <Txt x={W / 2} y={150} size={64}>15 November ka matlab</Txt>
    <DayBlock x={330} y={230} s={0.85} />
    <rect x={580} y={1040} width={150} height={90} rx={14} fill={SAFFRON} stroke={INK} strokeWidth={7} />
    <rect x={570} y={1026} width={150} height={90} rx={14} fill={SAFFRON} stroke={INK} strokeWidth={7} />
    <rect x={560} y={1012} width={150} height={90} rx={14} fill={SAFFRON} stroke={INK} strokeWidth={7} />
    <KidFigure x={800} y={1040} s={0.8} look={[0, -1]} />
    <Parent x={170} y={1100} s={0.75} />
  </Stage>
);

// Line 1: plan view of a wood table. The three cards drop onto it one after another.
const ThreeDeal: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const labels = ['Pehli baat', 'Doosri baat', 'Teesri baat'];
  const ys = [250, 470, 690];
  return (
    <Stage tint={WOOD}>
      <rect width={W} height={H} fill={WOOD} />
      {[120, 260, 400, 540, 680, 820, 960, 1100].map((y) => (
        <line key={y} x1={0} y1={y} x2={W} y2={y} stroke={WOOD_D} strokeWidth={4} opacity={0.5} />
      ))}
      <Txt x={W / 2} y={150} size={96}>Teen baat</Txt>
      {labels.map((label, i) => {
        const land = HIT - (2 - i) * 8;
        // Dealt in from the right, along its own row, so it never crosses a card already on the table (was: dropped from the top over them).
        const p = flight(f, land - 12, land, [1400, ys[i] + 95], [480, ys[i] + 95], 0);
        const after = f - land;
        const sq = after >= 0 && after < 8 ? 1 - 0.05 * Math.sin((Math.PI * after) / 8) : 1;
        return (
          <g key={label} transform={`translate(${p.x} ${p.y}) scale(1 ${sq})`}>
            <PointFace w={760} h={190} label={label} />
          </g>
        );
      })}
      <Parent x={180} y={1120} s={0.55} />
    </Stage>
  );
};

// Line 2: card 1 lifts, flips in the air and lands as the name plate. Small day block lower right.
const NameFly: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const fly = flight(f, 6, HIT, [480, 900], [480, 330], 180);
  const sx = Math.abs(Math.cos(Math.PI * fly.u));
  return (
    <Stage tint={CREAM}>
      <RoomBg />
      {f < HIT && (
        <g transform={`translate(${fly.x} ${fly.y}) scale(${sx} 1)`}>
          {fly.u < 0.5 ? <PointFace w={440} h={230} label="Pehli baat" size={52} /> : <NameBack w={440} h={230} size={28} />}
        </g>
      )}
      {/* Ring drawn under the plate: it was over the plate text as an oval ghost. */}
      <ImpactRing x={480} y={330} at={HIT} r={240} />
      {f >= HIT && (
        <g transform={`translate(${480} ${330}) scale(${pop(f, HIT)}) translate(-480 -330)`}>
          <Plate x={50} y={200} w={860} h={260} size={56} label="Janjatiya Gaurav Divas" />
        </g>
      )}
      <DayBlock x={560} y={640} s={0.5} />
      <Parent x={200} y={1120} s={0.55} />
    </Stage>
  );
};

// Line 3: card 2 lands on a round Cabinet table and gets a green tick. A dashed arrow runs to the 15 block, which pulses once.
const CabinetArrow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.45);
  // Hop height 40 (was 120): at 120 the card rose through the chip 'Cabinet ne tay kiya' (y 196). At 40 its top stays at y 255 or lower on every frame.
  const fly = flight(f, 6, HIT, [480, 900], [480, 390], 40);
  const arcU = seg(f, HIT, HIT + 18);
  const pulse = 1 + 0.08 * Math.sin(Math.PI * seg(f, HIT + 18, HIT + 30));
  return (
    <Stage tint={CREAM}>
      <RoomBg />
      <rect x={440} y={470} width={80} height={140} fill={WOOD_D} stroke={INK} strokeWidth={7} />
      <ellipse cx={480} cy={380} rx={280} ry={110} fill={WOOD} stroke={INK} strokeWidth={8} />
      <path d="M230 430 Q 110 520 250 640" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round"
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arcU} />
      <polygon points="256,656 228,628 268,624" fill={INK} opacity={arcU > 0.95 ? 1 : 0} />
      {f < HIT && (
        <g transform={`translate(${fly.x} ${fly.y})`}>
          <PointFace w={440} h={230} label="Doosri baat" size={52} />
        </g>
      )}
      {f >= HIT && (
        <g>
          <g transform="translate(480 390)">
            <PointFace w={440} h={230} label="Doosri baat" size={52} />
          </g>
          <Tick x={680} y={390} r={52} on={pop(f, HIT)} />
        </g>
      )}
      {/* Chips drawn after the card so they stay readable even while the card flies past. */}
      <Txt x={W / 2} y={130} size={64}>10 November 2021</Txt>
      <Txt x={W / 2} y={196} size={48}>Cabinet ne tay kiya</Txt>
      <DayBlock x={110} y={660} s={0.5 * pulse} />
      <KidFigure x={800} y={1080} s={0.8} mood={f < HIT ? 'squint' : 'open'} />
      {/* Narrator moved from x 190 to x 560 so the 15 block (x 110 to 410) is not covered. */}
      <Parent x={560} y={1120} s={0.55} />
    </Stage>
  );
};

// Line 4: card 3 flips in place, then a bow grows out of it on the word. The string plucks and the arrow flies right and sticks.
const BowGrow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.5);
  const flipU = seg(f, 6, HIT);
  const sx = Math.abs(Math.cos(Math.PI * flipU));
  const bowS = f >= HIT ? 0.4 + 0.6 * pop(f, HIT) : 0;
  const pluck = f >= HIT && f < HIT + 12 ? tremble(f - HIT, 12 * (1 - (f - HIT) / 12)).x : 0;
  const ar = seg(f, HIT + 12, HIT + 34);
  const tipX = lerp(480, 880, eOut(ar));
  return (
    <Stage tint="#ffe2b8">
      <circle cx={480} cy={1000} r={420} fill="#ffc857" />
      <rect y={1000} width={W} height={140} fill="#c58a4e" />
      <Txt x={W / 2} y={150} size={96}>Birsa Munda</Txt>
      <Txt x={W / 2} y={236} size={56}>Aazadi ke sipahi</Txt>
      {f < HIT && (
        <g transform={`translate(480 880) scale(${sx} 1)`}>
          <PointFace w={380} h={220} label="Teesri baat" size={48} />
        </g>
      )}
      {f >= HIT && <BowIcon x={480} y={1000} h={680} s={bowS} pluck={pluck} />}
      {f >= HIT + 12 && (
        <g>
          <line x1={480} y1={660} x2={tipX} y2={660} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <polygon points={`${tipX},660 ${tipX - 30},648 ${tipX - 30},672`} fill={INK} />
        </g>
      )}
      <ImpactRing x={880} y={660} at={HIT + 34} r={120} />
      <Parent x={200} y={1120} s={0.8} lean={3 * seg(f, HIT - 6, HIT + 6)} />
    </Stage>
  );
};

// Line 5: wide shot. The parent stands at the left, the child sits at the right, a bow stands on the table between them.
const TableWide: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.45);
  const cards = [
    {x: 385, label: 'Pehli baat'},
    {x: 605, label: 'Doosri baat'},
    {x: 825, label: 'Teesri baat'},
  ];
  return (
    <Stage tint={CREAM}>
      <RoomBg />
      <Txt x={W / 2} y={150} size={56}>Aadivasi veeron ko yaad</Txt>
      <KidFigure x={800} y={650} s={0.9} look={[-1, 0]} bob={nod(f, HIT, HIT + 24)} />
      <Halo x={480} y={470} at={HIT} r={230} />
      <BowIcon x={480} y={640} h={300} />
      <rect x={40} y={640} width={880} height={50} rx={10} fill={WOOD_D} stroke={INK} strokeWidth={8} />
      <rect x={90} y={690} width={30} height={330} fill={WOOD_D} stroke={INK} strokeWidth={6} />
      <rect x={840} y={690} width={30} height={330} fill={WOOD_D} stroke={INK} strokeWidth={6} />
      {cards.map((c) => (
        <g key={c.label} transform={`translate(${c.x} 765)`}>
          <PointFace w={190} h={130} label={c.label} size={26} />
        </g>
      ))}
      <Parent x={150} y={1120} s={0.8} lean={3 * seg(f, HIT, HIT + 24)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 6: the three cards slide in from left, right and below and snap into one plate on the top of the 15 block.
const MergeDay: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  // Start points sit inside the stage, so no card is cut at the stage edge during its slide.
  const starts: [number, number][] = [[170, 620], [790, 620], [480, 1000]];
  const labels = ['Pehli baat', 'Doosri baat', 'Teesri baat'];
  return (
    <Stage tint={CREAM}>
      <RoomBg />
      {/* Cards are drawn BEFORE the day block, so the block sits on top of them: the 15 and the November header stay readable on every frame while the cards fly (they slide behind the block). */}
      {f < HIT && labels.map((label, i) => {
        if (f < 6 + i * 3) return null;   // hidden until its slide starts
        const p = flight(f, 6 + i * 3, HIT, starts[i], [480, 230], 0);
        return (
          <g key={label} transform={`translate(${p.x} ${p.y})`}>
            <PointFace w={300} h={120} label={label} size={30} />
          </g>
        );
      })}
      <DayBlock x={240} y={300} s={0.8} />
      {/* Ring drawn under the plate: it was over the 'Teen baat, ek matlab' text as an oval ghost. */}
      <ImpactRing x={480} y={230} at={HIT} r={200} />
      {f >= HIT && (
        <g transform={`translate(480 230) scale(${pop(f, HIT)}) translate(-480 -230)`}>
          <Plate x={130} y={175} w={700} h={110} size={52} label="Teen baat, ek matlab" />
        </g>
      )}
      <KidFigure x={800} y={1080} s={0.8} mood={f < HIT ? 'open' : 'happy'} />
      {f >= HIT && <Sparkle x={800} y={800} at={HIT} s={56} />}
      <Parent x={200} y={1120} s={0.6} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

export const BIRSA_V2_CARDS: Record<string, React.FC<P>> = {
  bv2_premise_day: PremiseDay,
  bv2_three_deal: ThreeDeal,
  bv2_name_fly: NameFly,
  bv2_cabinet_arrow: CabinetArrow,
  bv2_bow_grow: BowGrow,
  bv2_table_wide: TableWide,
  bv2_merge_day: MergeDay,
};
