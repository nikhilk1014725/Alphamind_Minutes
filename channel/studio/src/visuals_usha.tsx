// Chhath day 4, Usha arghya (video 38): the same morning before and after the arghya.
// Plan: scripts/visuals/38-chhath-usha-arghya/visual-plan.json and concepts.md.
// Persistent object: THE SEAM, one thin gold vertical line down the stage (960 x 1140 at x 60, y 240).
// Left of it = Pehle (dim grey-blue dawn), right of it = Baad (full light). The same riverside scene is drawn on
// both sides in every line; the sun rides the seam. Not video 34's SunDisc layout and not video 37's GhatStairs.
// Frame 0 (line 0) is fully drawn: Stage reads InstantCtx (features.frame0).
// Date: one constant, CU38_DATE. A date change = edit this constant AND the script's say/cap (scripter).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Look, Person} from './cast';
import {ImpactRing} from './kit';
import {InstantCtx, Tick, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

// The one date of this video. Shown on the date pill of line 5 only.
export const CU38_DATE = '16 Nov';

const INK = '#14182a';
const W = 960;
const H = 1140;
const WL = 860; // water line y (stage coordinates)
const SEAM = W / 2;
const GOLD = '#FFD400';
const CREAM = '#fff4e0';
const STEP = '#d9c4a0';
const BAMBOO = '#c9a35b';
const DIM_SKY = '#8ea2c6'; // grey-blue dawn (Pehle)
const LIT_SKY = '#ffd9a0'; // full light (Baad)
const DIM_WATER = '#5e7ea3';
const LIT_WATER = '#7fc8e8';
const WATER_BLUE = '#2f8fd0';
// The woman of the ghat (Chhath family look, made up): red saree, bun, yellow sash.
const VRATI: Look = {skin: '#b8794f', top: '#e4572e', bottom: '#e4572e', hair: '#1d1a1a', style: 'bun', long: true, sash: '#ffd23f'};

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Zero before the frame, then a spring pop (no spring before its start).
const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, at));
// Mouth opening (sines) between frames a and b; closed outside.
const talkWave = (f: number, a: number, b: number) => (f >= a && f <= b ? 0.5 + 0.5 * Math.sin(f / 2.5) : 0);
// Small nod: two quick dips between a and b (px down).
const nod = (f: number, a: number, b: number) => (f >= a && f <= b ? 8 * Math.abs(Math.sin((Math.PI * (f - a)) / 12)) : 0);
// Colour between two hex colours (one shape changes colour; no cross-fade of two shapes).
const rgbOf = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => {
  const A = rgbOf(a);
  const B = rgbOf(b);
  const t = clamp01(u);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

// The big stage that holds each picture. `len` = line length in frames; `cam` = slow zoom over the line.
const Stage: React.FC<{tint: string; len: number; cam?: [number, number]; children: React.ReactNode}> = ({
  tint, len, cam = [1, 1], children,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 16, stiffness: 170}});
  const z = lerp(cam[0], cam[1], eOut(seg(f, 0, len)));
  return (
    <div style={{
      position: 'absolute', left: 60, top: 240, width: W, height: H, transform: `scale(${s})`,
      borderRadius: 44, background: tint, boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={H}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-W / 2} ${-H / 2})`}>{children}</g>
      </svg>
    </div>
  );
};

// Mitra, the narrator, drawn inside the stage. (x, y) = the point between the feet; s = scale.
const Mitra: React.FC<{x: number; y: number; s: number; talk?: number; bob?: number; wave?: boolean}> = ({
  x, y, s, talk = 0, bob = 0, wave = false,
}) => (
  <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
    <Person look={CAST.narrator} talk={talk} wave={wave} enterDelay={-60} />
  </g>
);

// Bamboo tray (soop) with fruit; (x, y) = the centre of the tray, s = scale.
const Soop: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-150 -20 Q-150 40 -110 44 L110 44 Q150 40 150 -20 Z" fill={BAMBOO} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[-90, -45, 0, 45, 90].map((bx) => <line key={bx} x1={bx} y1={-6} x2={bx} y2={40} stroke={INK} strokeWidth={4} opacity={0.5} />)}
    <rect x={-150} y={-26} width={300} height={16} rx={8} fill="#e2c383" stroke={INK} strokeWidth={6} />
    <circle cx={-70} cy={-44} r={26} fill="#e76f51" stroke={INK} strokeWidth={6} />
    <circle cx={-10} cy={-56} r={28} fill="#f4a261" stroke={INK} strokeWidth={6} />
    <circle cx={60} cy={-44} r={24} fill="#8ac926" stroke={INK} strokeWidth={6} />
    <circle cx={120} cy={-40} r={20} fill="#ffb703" stroke={INK} strokeWidth={6} />
  </g>
);

// The woman of the ghat holding the soop. (x, y) = the feet on the top step; s = scale. Hands sit at about y - 200 s.
const Woman: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Person look={VRATI} enterDelay={-60} />
    <Soop x={0} y={-200} s={0.5} />
  </g>
);

// A cream tile with a line of text (the band at the top, or a label).
const Tile: React.FC<{x: number; y: number; w: number; h: number; size: number; fill?: string; children: React.ReactNode}> = ({
  x, y, w, h, size, fill = CREAM, children,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={28} fill={fill} stroke={INK} strokeWidth={6} />
    <Txt x={x + w / 2} y={y + h / 2 + size * 0.34} size={size}>{children}</Txt>
  </g>
);

// The top band of the stage, full width.
const Band: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => (
  <Tile x={40} y={110} w={W - 80} h={120} size={size}>{children}</Tile>
);

// Sky of both halves. Each half has its own light (0 = dim grey-blue dawn, 1 = full light).
const Sky: React.FC<{litL: number; litR: number}> = ({litL, litR}) => (
  <g>
    <rect x={0} y={0} width={SEAM} height={WL} fill={mix(DIM_SKY, LIT_SKY, litL)} />
    <rect x={SEAM} y={0} width={SEAM} height={WL} fill={mix(DIM_SKY, LIT_SKY, litR)} />
  </g>
);

// The rising sun (gold disc with eight rays). Drawn before the river so it sits on the water line.
const RiseSun: React.FC<{cx: number; cy: number; r?: number}> = ({cx, cy, r = 110}) => (
  <g>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return (
        <line key={deg} x1={cx + Math.cos(a) * (r + 18)} y1={cy + Math.sin(a) * (r + 18)}
          x2={cx + Math.cos(a) * (r + 54)} y2={cy + Math.sin(a) * (r + 54)} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      );
    })}
    <circle cx={cx} cy={cy} r={r} fill={GOLD} stroke={INK} strokeWidth={7} />
  </g>
);

// The river and the ghat steps. Each half has its own water colour (the same light as the sky).
const River: React.FC<{litL: number; litR: number}> = ({litL, litR}) => {
  const f = useCurrentFrame();
  const ripple = (ox: number, k: number) => {
    const dx = ((f * 1.2 + k * 150) % 380) + 40;
    return <path key={`${ox}-${k}`} d={`M${ox + dx} ${WL + 60 + k * 50} q 26 -13 52 0 q 26 13 52 0`} stroke="#ffffffb0" strokeWidth={6} fill="none" />;
  };
  return (
    <g>
      <rect x={0} y={WL} width={SEAM} height={H + 200 - WL} fill={mix(DIM_WATER, LIT_WATER, litL)} />
      <rect x={SEAM} y={WL} width={SEAM} height={H + 200 - WL} fill={mix(DIM_WATER, LIT_WATER, litR)} />
      {[0, 1].map((k) => ripple(0, k))}
      {[0, 1].map((k) => ripple(SEAM, k))}
      {[0, 1, 2].map((k) => (
        <rect key={k} x={0} y={WL - 120 + k * 40} width={W} height={42} fill={STEP} stroke={INK} strokeWidth={6} />
      ))}
    </g>
  );
};

// The seam: one thin gold line down the stage (the divider between Pehle and Baad). `flash` 0..1 brightens it.
const Seam: React.FC<{flash?: number; op?: number}> = ({flash = 0, op = 1}) => (
  <g opacity={op}>
    <rect x={SEAM - 9} y={0} width={18} height={H} fill={mix(GOLD, '#ffffff', flash)} stroke={INK} strokeWidth={5} />
  </g>
);

// A small white pill with a label, scaled about its centre (0 = hidden).
const DatePill: React.FC<{cx: number; y: number; s?: number; children: React.ReactNode}> = ({cx, y, s = 1, children}) => {
  const w = 680;
  const h = 90;
  const x = cx - w / 2;
  const mx = cx;
  const my = y + h / 2;
  return (
    <g transform={`translate(${mx} ${my}) scale(${s}) translate(${-mx} ${-my})`}>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#fff" stroke={INK} strokeWidth={5} />
      <Txt x={cx} y={y + h / 2 + 56 * 0.34} size={56}>{children}</Txt>
    </g>
  );
};

// Line 0: frame 0 premise. Dim dawn on the left with the woman and the soop; full light on the right with the
// sun over the river and the soop set down. The seam between them. Everything drawn at t = 0.
const Premise: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#f4f1e6" len={dur} cam={[1, 1.06]}>
      <Sky litL={0} litR={1} />
      <RiseSun cx={720} cy={420} r={110} />
      <River litL={0} litR={1} />
      <Woman x={240} y={WL - 120} s={0.5} />
      <Soop x={720} y={WL - 165} s={0.9} />
      <Seam />
      <Tile x={50} y={110} w={390} h={120} size={96}>Pehle</Tile>
      <Tile x={520} y={110} w={390} h={120} size={96}>Baad</Tile>
      <ImpactRing x={W / 2} y={520} at={HIT} r={150} />
      <Mitra x={W / 2} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f < HIT} />
    </Stage>
  );
};

// Line 1: macro of the dim half. The woman and the soop fill the stage; the faint sun ring sits under the water line;
// the tile 'Vrat chal raha' sits on top. The narrator stands small on the left, hands together.
const Waiting: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const WLM = 980;
  return (
    <Stage tint={DIM_SKY} len={dur} cam={[1.12, 1]}>
      <rect x={0} y={0} width={W} height={WLM} fill={DIM_SKY} />
      <circle cx={300} cy={WLM} r={150} fill="none" stroke="#e7edf7" strokeWidth={10} opacity={0.85} />
      <rect x={0} y={WLM} width={W} height={H + 200 - WLM} fill={DIM_WATER} />
      <rect x={0} y={900} width={W} height={40} fill={STEP} stroke={INK} strokeWidth={6} />
      <rect x={0} y={940} width={W} height={40} fill={STEP} stroke={INK} strokeWidth={6} />
      <Woman x={640} y={900} s={1} />
      <Tile x={40} y={110} w={W - 80} h={120} size={72}>Vrat chal raha</Tile>
      <Mitra x={170} y={1120} s={0.45} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 2: wide. The sun climbs the seam from the water line on 'bhent'. The woman tips the soop; a thin water stream
// runs to the sun and a ring spreads on the touch. The narrator stands at the left edge.
const Rising: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const up = eOut(seg(f, 6, HIT));
  const sunCy = lerp(WL, 470, up);
  const lit = 0.55 + 0.45 * eOut(seg(f, 6, HIT));
  const stream = eOut(seg(f, HIT - 4, HIT + 18));
  const d = 'M300 612 Q 330 530 372 478';
  return (
    <Stage tint="#ffe0a8" len={dur} cam={[1, 1.04]}>
      <Sky litL={lit} litR={lit} />
      <RiseSun cx={W / 2} cy={sunCy} r={110} />
      <River litL={lit} litR={lit} />
      <Woman x={300} y={WL - 120} s={0.55} />
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - stream} stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - stream} stroke={WATER_BLUE} strokeWidth={8} strokeLinecap="round" fill="none" />
      <ImpactRing x={372} y={478} at={HIT + 4} r={110} />
      <Seam />
      <Band size={72}>Usha arghya</Band>
      <Mitra x={110} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 4 && f < HIT + 40} />
    </Stage>
  );
};

// Line 3: plan view. Looking down: the river strip at the top, the steps as bands, the soop set down on the steps
// with the family seated round it in a half circle. On 'parana' the tile lights.
const PlanView: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const light = eOut(seg(f, HIT - 6, HIT + 12));
  const CX = W / 2;
  const CY = 640;
  const family = [
    {a: 25, top: '#e4572e', skin: '#b8794f'},
    {a: 65, top: '#2a9d8f', skin: '#8d5a3b'},
    {a: 115, top: '#f4a261', skin: '#c68863'},
    {a: 155, top: '#457b9d', skin: '#a86f4c'},
  ];
  return (
    <Stage tint="#f3e3bf" len={dur} cam={[1, 1.03]}>
      {Array.from({length: 10}).map((_, k) => (
        <rect key={k} x={0} y={170 + k * 97} width={W} height={97} fill={STEP} stroke={INK} strokeWidth={5} />
      ))}
      <rect x={0} y={0} width={W} height={150} fill={LIT_WATER} stroke={INK} strokeWidth={6} />
      <path d="M60 60 q 28 -14 56 0 q 28 14 56 0" stroke="#ffffffb0" strokeWidth={6} fill="none" />
      <path d="M600 100 q 28 -14 56 0 q 28 14 56 0" stroke="#ffffffb0" strokeWidth={6} fill="none" />
      {family.map((p) => {
        const rad = (p.a * Math.PI) / 180;
        const sx = CX + Math.cos(rad) * 265;
        const sy = CY + Math.sin(rad) * 265;
        const hx = CX + Math.cos(rad) * 238;
        const hy = CY + Math.sin(rad) * 238;
        return (
          <g key={p.a}>
            <ellipse cx={sx} cy={sy} rx={92} ry={46} fill={p.top} stroke={INK} strokeWidth={6} transform={`rotate(${p.a + 90} ${sx} ${sy})`} />
            <circle cx={hx} cy={hy} r={40} fill={p.skin} stroke={INK} strokeWidth={5} />
          </g>
        );
      })}
      <ellipse cx={CX} cy={CY} rx={175} ry={105} fill={BAMBOO} stroke={INK} strokeWidth={7} />
      <circle cx={420} cy={620} r={24} fill="#e76f51" stroke={INK} strokeWidth={5} />
      <circle cx={470} cy={600} r={26} fill="#f4a261" stroke={INK} strokeWidth={5} />
      <circle cx={530} cy={630} r={22} fill="#8ac926" stroke={INK} strokeWidth={5} />
      <circle cx={455} cy={652} r={20} fill="#ffb703" stroke={INK} strokeWidth={5} />
      <Seam />
      <Tile x={220} y={960} w={520} h={130} size={96} fill={mix(CREAM, GOLD, light)}>Parana</Tile>
      <Mitra x={840} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 4: diagram. A big Sahapedia chip at the top. One timeline 'puja' -> 'baad', cut by the seam; the gold tick
// lands on 'baad' on the beat. The narrator points at the chip from the bottom right.
const SourceBaad: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const tick = popAt(f, HIT);
  const drawn = eOut(seg(f, 6, HIT));
  const x1 = 150;
  const x2 = 810;
  return (
    <Stage tint="#fff6e0" len={dur} cam={[1, 1.03]}>
      <rect x={120} y={260} width={720} height={170} rx={85} fill="#fff" stroke={INK} strokeWidth={7} />
      <Txt x={480} y={260 + 85 + 96 * 0.34} size={96}>Sahapedia</Txt>
      <Tick x={790} y={345} r={46} on={tick} color={GOLD} />
      <line x1={x1} y1={640} x2={x1 + (x2 - x1) * drawn} y2={640} stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <rect x={SEAM - 9} y={560} width={18} height={160} fill={GOLD} stroke={INK} strokeWidth={5} />
      <circle cx={x1 + 80} cy={640} r={26} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={x2 - 80} cy={640} r={26} fill="#fff" stroke={INK} strokeWidth={6} />
      <Tick x={x2 - 80} y={640} r={40} on={tick} color={GOLD} />
      <Txt x={x1 + 80} y={570} size={72}>Puja</Txt>
      <Txt x={x2 - 80} y={570} size={72}>Baad</Txt>
      <Txt x={480} y={790} size={72}>Puja ke baad</Txt>
      <Mitra x={820} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 6} />
    </Stage>
  );
};

// Line 5: big word. 'Din 4' across the stage with the seam behind at 30%. The date pill (CU38_DATE) drops in on the
// beat. The narrator points up from the bottom left.
const DinFour: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#e9f4ff" len={dur} cam={[1, 1.05]}>
      <Seam op={0.3} />
      <g transform={`translate(480 430) scale(${popAt(f, 4)}) translate(-480 -430)`}>
        <Txt x={W / 2} y={470} size={120} w={900}>Din 4</Txt>
      </g>
      <DatePill cx={W / 2} y={560} s={popAt(f, HIT)}>{`Monday ${CU38_DATE} 2026`}</DatePill>
      <Mitra x={230} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 6} />
    </Stage>
  );
};

// Line 6: transform. The sun sits on the seam. On 'arghya' the dim left half brightens to gold and the seam flashes
// once (the cause is the arghya). The narrator stands on the seam and nods.
const SeamArghya: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const brighten = eOut(seg(f, HIT - 6, HIT + Math.round(0.6 * fps)));
  const flash = f >= HIT && f <= HIT + 12 ? Math.sin((Math.PI * (f - HIT)) / 12) : 0;
  return (
    <Stage tint="#ffe0a8" len={dur} cam={[1, 1.05]}>
      <Sky litL={brighten} litR={1} />
      <RiseSun cx={W / 2} cy={470} r={110} />
      <River litL={brighten} litR={1} />
      <ImpactRing x={W / 2} y={470} at={HIT} r={200} />
      <Seam flash={flash} />
      <Band size={96}>Usha arghya</Band>
      <Mitra x={W / 2} y={1120} s={0.55} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 7: the four day tiles in a row, day 4 lit (gold), then the shared EndCard on top, unchanged.
// Layout is this video's own (the shared EndCard covers stage y 0 to about 650: title, Subscribe chip, tag bar).
// Tiles sit below the tag bar (stage y 672 to 838), each with its label "Din 1".."Din 4" inside the tile.
// Narrator is smaller (s 0.45) and stands below the row so he does not cover tile 1.
const DayRow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const lit = eOut(seg(f, HIT - 6, HIT + 12));
  const xs = [60, 280, 500, 720];
  const TOP = 672;
  const TH = 166;
  return (
    <>
      <Stage tint="#ffe3b0" len={dur}>
        <Sky litL={1} litR={1} />
        <River litL={1} litR={1} />
        {xs.map((x, k) => (
          <g key={k}>
            <rect x={x} y={TOP} width={180} height={TH} rx={28} fill={k === 3 ? mix(CREAM, GOLD, lit) : '#eadfc8'} stroke={INK} strokeWidth={6} />
            <Txt x={x + 90} y={TOP + TH / 2 + 20} size={56}>{`Din ${k + 1}`}</Txt>
          </g>
        ))}
        <Mitra x={110} y={1135} s={0.45} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
      </Stage>
      <EndCard />
    </>
  );
};

export const USHA_CARDS: Record<string, React.FC<P>> = {
  cu_premise_split: Premise,
  cu_macro_chal: Waiting,
  cu_wide_bhent: Rising,
  cu_plan_parana: PlanView,
  cu_source_baad: SourceBaad,
  cu_din4_big: DinFour,
  cu_seam_arghya: SeamArghya,
  cu_day_row_end: DayRow,
};
