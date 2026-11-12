// Chhath (video 34): one sun disc on one river line. Two arghya on four days: the setting sun (day 3)
// and the rising sun (day 4). Plan: scripts/visuals/34-chhath-arghya/visual-plan.json and concepts.md.
// Persistent object: THE SUN DISC (SunDisc). Shared pieces: SunDisc, Water, BambooSoop, DayTile, Figure,
// Seated, TopFigure, BrassLamp, PrasadPlate.
// Stage: 960 x 1140 at x 60, y 240 (as in visuals_english.tsx). Mitra (CAST.narrator) is drawn inside the
// stage (cast: []). Frame 0 (line 0) is fully drawn: Stage and Person read InstantCtx (features.frame0).
// Dates: every date pill reads CH_DATES. A date change = edit CH_DATES here AND the script's say/cap (scripter).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Person} from './cast';
import {ImpactRing} from './kit';
import {InstantCtx, Tick, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

// Calendar-site dates (research 2026-11-03), NOT confirmed (open). Day 2 has no date: the script names none.
export const CH_DATES = {day1: '13 Nov', day3: '15 Nov', day4: '16 Nov'};

const INK = '#14182a';
const W = 960;
const H = 1140;
const GOLD = '#FFD400';
const WATER = '#7fc8e8';
const WATER_PALE = '#a9dcef';
const STEP = '#d9c4a0';
const BAMBOO = '#c9a35b';
const BRASS = '#d4a017';
const GREEN = '#2a9d8f';
const GREY = '#c9d1e0';
const SKIN = '#c68863';
const CREAM = '#fff4e0';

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

// River: a flat band from y to the bottom of the stage (or h tall). Ripples drift with the frame count.
const Water: React.FC<{x?: number; w?: number; y: number; h?: number; color?: string; ripples?: boolean}> = ({
  x = 0, w = W, y, h = H - y, color = WATER, ripples = true,
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} />
      {ripples && [0, 1, 2].map((k) => {
        const dx = ((f * 1.2 + k * 110) % 220) - 30;
        return <path key={k} d={`M${x + dx} ${y + 50 + k * 60} q 28 -14 56 0 q 28 14 56 0`} stroke="#ffffffb0" strokeWidth={6} fill="none" />;
      })}
    </g>
  );
};

// The sun disc: the one persistent object. Placed by cy; a Water band drawn after it hides the part under the line.
const SunDisc: React.FC<{cx: number; cy: number; r?: number}> = ({cx, cy, r = 110}) => (
  <g>
    <circle cx={cx} cy={cy} r={r * 1.45} fill={GOLD} opacity={0.25} />
    <circle cx={cx} cy={cy} r={r} fill={GOLD} stroke={INK} strokeWidth={7} />
  </g>
);

// Bamboo tray (soop) with fruit. About 300 px wide at s = 1; (x, y) = the centre of the tray.
const BambooSoop: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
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

// Day icons: river, plate of prasad, setting sun (half disc on a line), rising sun (with rays).
type IconKind = 'river' | 'plate' | 'sunset' | 'sunrise';
const DayIcon: React.FC<{k: IconKind; x: number; y: number; s?: number}> = ({k, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {k === 'river' && (
      <>
        <path d="M-44 -10 q 22 -18 44 0 q 22 18 44 0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M-44 22 q 22 -18 44 0 q 22 18 44 0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </>
    )}
    {k === 'plate' && (
      <>
        <ellipse cx={0} cy={6} rx={46} ry={16} fill="#fff" stroke={INK} strokeWidth={7} />
        <circle cx={-14} cy={-8} r={13} fill="#e76f51" stroke={INK} strokeWidth={4} />
        <circle cx={12} cy={-10} r={12} fill="#ffb703" stroke={INK} strokeWidth={4} />
      </>
    )}
    {(k === 'sunset' || k === 'sunrise') && (
      <>
        {k === 'sunrise' && [-70, -35, 0, 35, 70].map((a) => (
          <line key={a} x1={0} y1={-46} x2={0} y2={-62} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
        ))}
        <path d="M-40 14 A40 40 0 0 1 40 14 Z" fill={GOLD} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-54} y={14} width={108} height={9} rx={4} fill={INK} />
      </>
    )}
  </g>
);

// A day card: a white tile with a coloured band (grey = not yet, green = done), an icon, a label and an
// optional date pill (text from CH_DATES, passed in by the card).
// iconS / iconDy: optional per-tile icon scale and vertical nudge (used for the Din 1 river wave, which is taller
// than the other icons and must sit inside the white body). Unset = the old default, so other tiles are unchanged.
const DayTile: React.FC<{x: number; y: number; w?: number; h?: number; label: string; icon: IconKind; lit?: boolean; date?: string; iconS?: number; iconDy?: number}> = ({
  x, y, w = 150, h = 150, label, icon, lit = false, date, iconS, iconDy = 0,
}) => {
  const bh = 46;
  const cx = x + w / 2;
  const labelY = y + h - (date ? 70 : 24);
  const iconY = date ? y + (h - 58) / 2 : y + (h - 12) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={22} fill="#fff" stroke={INK} strokeWidth={6} />
      <path
        d={`M${x} ${y + 22} Q${x} ${y} ${x + 22} ${y} L${x + w - 22} ${y} Q${x + w} ${y} ${x + w} ${y + 22} L${x + w} ${y + bh} L${x} ${y + bh} Z`}
        fill={lit ? GREEN : GREY} stroke={INK} strokeWidth={6} strokeLinejoin="round"
      />
      <DayIcon k={icon} x={cx} y={iconY + iconDy} s={iconS ?? (w >= 200 ? 1 : 0.85)} />
      <Txt x={cx} y={labelY} size={34}>{label}</Txt>
      {date && <Pill x={cx - 60} y={y + h - 54} w={120} h={38} size={26}>{date}</Pill>}
    </g>
  );
};

// A standing figure (plain kurta). (x, y) = the feet centre; s = scale. Total height about 340 px at s = 1.
const Figure: React.FC<{x: number; y: number; s?: number; shirt?: string}> = ({x, y, s = 1, shirt = '#f2c14e'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-120} width={28} height={120} rx={12} fill="#2f3e5c" stroke={INK} strokeWidth={6} />
    <rect x={6} y={-120} width={28} height={120} rx={12} fill="#2f3e5c" stroke={INK} strokeWidth={6} />
    <path d="M-52 -250 Q0 -282 52 -250 L 60 -112 L -60 -112 Z" fill={shirt} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={-302} r={38} fill={SKIN} stroke={INK} strokeWidth={7} />
  </g>
);

// A figure sitting on a step. (x, y) = the seat line.
const Seated: React.FC<{x: number; y: number; s?: number; shirt?: string}> = ({x, y, s = 1, shirt = '#f2c14e'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-4} rx={80} ry={20} fill="#2f3e5c" stroke={INK} strokeWidth={6} />
    <path d="M-50 -112 Q0 -136 50 -112 L 56 -10 L -56 -10 Z" fill={shirt} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={-166} r={36} fill={SKIN} stroke={INK} strokeWidth={7} />
  </g>
);

// Top-down figure (overhead ghat plan): round shoulders, head, and a brass pot at the side.
const TopFigure: React.FC<{x: number; y: number; r?: number; shirt?: string}> = ({x, y, r = 46, shirt = '#f2c14e'}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.7} fill={shirt} stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={-r * 0.1} r={r * 0.5} fill={SKIN} stroke={INK} strokeWidth={6} />
    <circle cx={r + 18} cy={r * 0.25} r={r * 0.4} fill={BRASS} stroke={INK} strokeWidth={5} />
  </g>
);

// Brass lamp on the ghat. The flame turns lit on the beat; `glow` (0..1) is a short pulse, zero outside it.
const BrassLamp: React.FC<{x: number; y: number; lit: boolean; glow: number}> = ({x, y, lit, glow}) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0 && <circle cx={0} cy={-100} r={150 * glow} fill={GOLD} opacity={0.45} />}
    <rect x={-44} y={-16} width={88} height={16} rx={6} fill={BRASS} stroke={INK} strokeWidth={6} />
    <rect x={-14} y={-60} width={28} height={46} rx={6} fill={BRASS} stroke={INK} strokeWidth={6} />
    <path d="M-48 -60 Q0 -96 48 -60 Z" fill={BRASS} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M0 -100 Q-22 -70 0 -48 Q22 -70 0 -100 Z" fill={lit ? '#ff8c00' : '#9b8c6c'} stroke={INK} strokeWidth={5} />
  </g>
);

// Plate of prasad (fruit on a white plate). (x, y) = the plate centre.
const PrasadPlate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={90} ry={26} fill="#fff" stroke={INK} strokeWidth={7} />
    <circle cx={-30} cy={-14} r={22} fill="#e76f51" stroke={INK} strokeWidth={5} />
    <circle cx={10} cy={-22} r={20} fill="#ffb703" stroke={INK} strokeWidth={5} />
    <circle cx={45} cy={-10} r={18} fill="#8ac926" stroke={INK} strokeWidth={5} />
  </g>
);

// Line 0: frame 0 premise. Two halves of one river line: the sun half-sunk at dusk (left), the same sun
// clearing the water at dawn (right). Soop centre-bottom, four labelled day tiles along the bottom.
const Premise: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const u = eOut(seg(f, 0, Math.round(0.6 * fps)));
  const setY = lerp(640, 700, u);   // left sun sinks onto the water line
  const riseY = lerp(640, 580, u);  // right sun clears the water line
  return (
    <Stage tint={CREAM}>
      <Txt x={W / 2} y={180} size={72}>Kis suraj ko arghya?</Txt>
      <rect x={60} y={260} width={390} height={690} rx={30} fill="#ffb38a" />
      <rect x={510} y={260} width={390} height={690} rx={30} fill="#bde0fe" />
      <SunDisc cx={255} cy={setY} r={105} />
      <SunDisc cx={705} cy={riseY} r={105} />
      <Water x={60} w={390} y={700} h={250} ripples={false} />
      <Water x={510} w={390} y={700} h={250} ripples={false} />
      <rect x={60} y={260} width={390} height={690} rx={30} fill="none" stroke={INK} strokeWidth={7} />
      <rect x={510} y={260} width={390} height={690} rx={30} fill="none" stroke={INK} strokeWidth={7} />
      <BambooSoop x={480} y={845} />
      <DayTile x={220} y={985} w={150} h={130} label="Din 1" icon="river" iconS={0.55} iconDy={3} />
      <DayTile x={386} y={985} w={150} h={130} label="Din 2" icon="plate" />
      <DayTile x={552} y={985} w={150} h={130} label="Din 3" icon="sunset" />
      <DayTile x={718} y={985} w={150} h={130} label="Din 4" icon="sunrise" />
      <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 1: overhead ghat. Stone steps as bands running down to the water; a family walks down with brass
// pots and the soop; a small sun in the top corner (low morning sun). Chip: Diwali + 6 din.
const GhatPlan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const walk = eOut(seg(f, 0, Math.round(0.6 * fps)));
  const fy = lerp(0, 90, walk);
  return (
    <Stage tint="#eef7ff">
      <SunDisc cx={840} cy={250} r={52} />
      <Txt x={W / 2} y={180} size={72}>Diwali + 6 din</Txt>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <rect key={k} x={230} y={300 + k * 78} width={650} height={64} rx={14} fill={STEP} stroke={INK} strokeWidth={6} />
      ))}
      <Water y={770} />
      <TopFigure x={400} y={330 + fy} r={46} />
      <TopFigure x={500} y={340 + fy} r={44} shirt="#e76f51" />
      <TopFigure x={600} y={350 + fy * 0.6} r={26} shirt="#8ac926" />
      <BambooSoop x={420} y={290 + fy} s={0.3} />
      <Mitra x={110} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 2: macro. One drawn figure (plain kurta) waist-deep in a pale river, cupping water. Splash and
// ripple on the beat, then they stop. Day tile 1 with the date pill from CH_DATES.
const NahayMacro: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const SURF = 690;
  const drops = [0, 1, 2, 3, 4, 5, 6];
  const su = seg(f, HIT, HIT + 18);
  return (
    <Stage tint="#fde8c8">
      <Txt x={W / 2} y={180} size={76}>Nahay khay</Txt>
      <rect x={0} y={250} width={W} height={SURF - 250} fill="#fff1c9" />
      <SunDisc cx={820} cy={360} r={58} />
      <circle cx={480} cy={430} r={72} fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d="M380 540 Q480 470 580 540 L 600 700 L 360 700 Z" fill="#f4f1e6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M392 560 Q 352 640 440 668" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M568 560 Q 608 640 520 668" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M392 560 Q 352 640 440 668" fill="none" stroke={SKIN} strokeWidth={22} strokeLinecap="round" />
      <path d="M568 560 Q 608 640 520 668" fill="none" stroke={SKIN} strokeWidth={22} strokeLinecap="round" />
      <Water y={SURF} color={WATER_PALE} ripples={false} />
      {f >= HIT && f < HIT + 30 && (
        <ellipse cx={480} cy={SURF + 12} rx={lerp(30, 260, eOut(seg(f, HIT, HIT + 30)))} ry={lerp(10, 50, eOut(seg(f, HIT, HIT + 30)))}
          fill="none" stroke="#ffffffcc" strokeWidth={7} />
      )}
      {f >= HIT && f < HIT + 26 && drops.map((k) => {
        const a = -Math.PI * (0.2 + 0.1 * k);
        const u = su;
        const x = 480 + Math.cos(a) * 170 * eOut(u);
        const y = 660 + Math.sin(a) * 150 * eOut(u) + 220 * u * u;
        return <circle key={k} cx={x} cy={y} r={11} fill="#fff" stroke={INK} strokeWidth={5} />;
      })}
      <DayTile x={640} y={900} w={270} h={180} label="Din 1" icon="river" date={CH_DATES.day1} iconS={0.6} iconDy={3} />
      <Mitra x={110} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 3: the diagram. An ink arc across the stage; the sun rides it down to the water. On the touch a brass
// lamp lights (cause) and a prasad plate pops in beside it (effect). Corner tile Din 2, no date.
const VratArc: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const t = eOut(seg(f, 6, HIT));
  const P0 = [200, 770];
  const P1 = [470, 230];
  const P2 = [740, 880];
  const bx = (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0];
  const by = (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1];
  const glow = f >= HIT && f < HIT + 18 ? Math.sin(Math.PI * seg(f, HIT, HIT + 18)) : 0;
  return (
    <Stage tint="#fff7ea">
      <Txt x={W / 2} y={180} size={72}>Din 2: poora vrat</Txt>
      <rect x={0} y={250} width={W} height={650} fill="#fde2b8" />
      <path d={`M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="18 16" strokeLinecap="round" />
      <SunDisc cx={bx} cy={by} r={92} />
      <Water y={880} h={80} />
      <rect x={0} y={960} width={W} height={180} fill={STEP} stroke={INK} strokeWidth={6} />
      <BrassLamp x={330} y={960} lit={f >= HIT} glow={glow} />
      <PrasadPlate x={560} y={985} s={popAt(f, HIT + 2)} />
      <DayTile x={690} y={270} w={220} h={170} label="Din 2" icon="plate" />
    </Stage>
  );
};

// Line 4: wide dusk river. Sun half-sunk on the water line (the same disc as line 0), soop on the lowest step
// at lower-left, family small on the steps, day tile 3 with the date pill from CH_DATES.
const DoobteWide: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#ffd9a0">
      <Txt x={W / 2} y={180} size={76}>Shaam ka arghya</Txt>
      <rect x={0} y={250} width={W} height={320} fill="#ffb38a" />
      <rect x={0} y={570} width={W} height={230} fill="#ffd08a" />
      <SunDisc cx={480} cy={800} r={120} />
      <Water y={800} h={170} />
      <rect x={420} y={832} width={120} height={12} rx={6} fill="#ffe08a" />
      <rect x={370} y={858} width={220} height={12} rx={6} fill="#ffe08a" />
      <rect x={400} y={884} width={160} height={12} rx={6} fill="#ffe08a" />
      <rect x={0} y={970} width={W} height={170} fill={STEP} stroke={INK} strokeWidth={6} />
      <BambooSoop x={300} y={1010} s={0.85} rot={-8} />
      <Figure x={520} y={1040} s={0.75} />
      <Figure x={610} y={1050} s={0.6} shirt="#e76f51" />
      <DayTile x={660} y={880} w={250} h={180} label="Din 3" icon="sunset" date={CH_DATES.day3} />
      <Mitra x={110} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 5: transform. The same sun rises from the river line into the sky; in the shallows the family lifts the
// soop on the beat; the splash ring when the disc clears the line. Tile 4 with the date pill from CH_DATES.
const UgteRise: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const rise = eOut(seg(f, 0, Math.round(1.0 * fps)));
  const sunY = lerp(780, 430, rise);
  const liftT = eOut(seg(f, HIT - 8, HIT + 10));
  const soopY = lerp(940, 650, liftT);
  return (
    <Stage tint="#ffe9c7">
      <Txt x={W / 2} y={180} size={76}>Usha arghya</Txt>
      <rect x={0} y={250} width={W} height={530} fill="#ffd9b0" />
      <SunDisc cx={480} cy={sunY} r={120} />
      <Water y={780} h={360} color={WATER_PALE} ripples={false} />
      <Figure x={400} y={1010} s={0.8} shirt="#e76f51" />
      <Figure x={540} y={1010} s={0.7} />
      <Water y={930} ripples={false} />
      <BambooSoop x={470} y={soopY} s={0.8} rot={liftT * -6} />
      <ImpactRing x={480} y={780} at={HIT} r={170} />
      <DayTile x={690} y={270} w={220} h={170} label="Din 4" icon="sunrise" date={CH_DATES.day4} />
      <Mitra x={110} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 6: big word. Two lines of type across the upper stage, the full sun above a calm river, family seated on
// the steps with the soop set down. Chip "Vrat tootta" lands with a tick on 'baad'.
const UshaBig: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const tickS = popAt(f, HIT);
  return (
    <Stage tint="#fff1d6">
      <Txt x={W / 2} y={240} size={96}>Usha arghya</Txt>
      <Txt x={W / 2} y={350} size={96}>ke baad</Txt>
      <SunDisc cx={480} cy={590} r={130} />
      <Water y={790} h={350} color={WATER_PALE} ripples={false} />
      <rect x={180} y={880} width={600} height={60} rx={12} fill={STEP} stroke={INK} strokeWidth={6} />
      <rect x={0} y={940} width={W} height={200} fill={STEP} stroke={INK} strokeWidth={6} />
      <Seated x={330} y={945} s={0.9} />
      <Seated x={460} y={945} s={0.8} shirt="#e76f51" />
      <Seated x={580} y={945} s={0.6} shirt="#8ac926" />
      <BambooSoop x={740} y={905} s={0.6} />
      <Pill x={250} y={1000} w={420} h={72} size={56} s={tickS}>Vrat tootta</Pill>
      <Tick x={720} y={1036} r={34} on={tickS} />
      <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 7: the four day tiles in a row, all lit (callback to frame 0), full sun over the river behind.
// The shared EndCard sits on top, unchanged (drawn outside the stage, as the endcard kind does).
const StripEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const tiles: {label: string; icon: IconKind}[] = [
    {label: 'Din 1', icon: 'river'},
    {label: 'Din 2', icon: 'plate'},
    {label: 'Din 3', icon: 'sunset'},
    {label: 'Din 4', icon: 'sunrise'},
  ];
  return (
    <>
      <Stage tint="#ffe3b0">
        <rect x={0} y={250} width={W} height={450} fill="#ffd08a" />
        <SunDisc cx={480} cy={480} r={140} />
        <Water y={700} h={440} />
        {tiles.map((t, k) => (
          <DayTile key={t.label} x={230 + k * 167} y={880} w={150} h={150} label={t.label} icon={t.icon} lit />
        ))}
        <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
      </Stage>
      <EndCard />
    </>
  );
};

export const CHHATH_CARDS: Record<string, React.FC<P>> = {
  ch_premise_split: Premise,
  ch_ghat_plan: GhatPlan,
  ch_nahay_macro: NahayMacro,
  ch_vrat_arc: VratArc,
  ch_doobte_wide: DoobteWide,
  ch_ugte_rise: UgteRise,
  ch_usha_big: UshaBig,
  ch_strip_end: StripEnd,
};
