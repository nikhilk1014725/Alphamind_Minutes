// Jhansi ki Rani (video 39, "teen kadam"): three carved stone steps carry the three dates, 1842 / 22 March 1858 / 1858.
// Plan: scripts/visuals/39-rani-lakshmibai-jhansi/concepts.md and visual-plan.json.
// Persistent object: THE THREE CARVED STEPS. Same staircase, same place (stage 960x1140 at x 60, y 240) in every line.
// Each line lights one step (gold carve-glow) and moves the camera over the same stone. Each line is its own Sequence,
// so the staircase is drawn identically in each card (no carried state).
// Look: dusk-gold warm stone; the last two lines are morning. Armies = faceless silhouettes, no blood.
// Frame 0 (line 0) is fully drawn: Stage reads InstantCtx (features.frame0) and nothing scales in.
// Roman Hinglish text only on the cards.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Person} from './cast';
import {FONT, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const W = 960;
const H = 1140;
const GOLD = '#FFD400';
const CREAM = '#fff4e0';
const STONE = '#e9d6ad';
const STONE_TOP = '#fff3d6';
const CARVE = '#6b4423';
const FORT = '#7a4a2e';
const FORT_DARK = '#3a2416';
const GROUND = '#9a7142';
const SKY_DUSK = '#f3b26a';
const SKY_DUSK_LOW = '#e58a52';
const SUN_DUSK = '#ffe08a';
const SKY_MORN = '#ffe8bf';
const SUN_MORN = '#ffd23f';
const SKIN = '#b8794f';
const RED = '#c0392b';
const FLAG = '#d1462f';
const TROOP = '#3b2a22';
const CLAY = '#c9825a';
const FLAME = '#ff7a1a';
const FLAME_IN = '#ffd23f';
const FLASH = '#fff5a0';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const eIn = (u: number) => clamp01(u) * clamp01(u);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Zero before the frame, then a spring pop (no spring before its start).
const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, at));
// Mouth opening (sines) between frames a and b; closed outside.
const talkWave = (f: number, a: number, b: number) => (f >= a && f <= b ? 0.5 + 0.5 * Math.sin(f / 2.5) : 0);
// Colour between two hex colours (one shape changes colour; no cross-fade of two shapes).
const rgbOf = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => {
  const A = rgbOf(a);
  const B = rgbOf(b);
  const t = clamp01(u);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};
const starPts = (r1: number, r2: number, n = 8) =>
  Array.from({length: n * 2}, (_, k) => {
    const r = k % 2 ? r2 : r1;
    const a = (Math.PI * k) / n;
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

// The three steps, bottom to top. Each is one riser face with its date carved in it.
const STEP_H = 140;
const STEPS = [
  {x: 200, y: 900, w: 560, year: '1842', size: 84},
  {x: 260, y: 760, w: 440, year: '22 March 1858', size: 48},
  {x: 320, y: 620, w: 320, year: '1858', size: 84},
];

// The sky and the sun. Dusk (default) or morning (sun up, paler sky).
const Sky: React.FC<{morning?: boolean}> = ({morning = false}) =>
  morning ? (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={SKY_MORN} />
      <circle cx={480} cy={470} r={150} fill={SUN_MORN} />
    </g>
  ) : (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={SKY_DUSK} />
      <rect x={0} y={640} width={W} height={400} fill={SKY_DUSK_LOW} />
      <circle cx={480} cy={430} r={150} fill={SUN_DUSK} />
    </g>
  );

// The fort wall with its battlements and the gate. The top step leads up to the gate.
const Fort: React.FC = () => (
  <g stroke={INK} strokeWidth={6}>
    <rect x={200} y={330} width={560} height={290} fill={FORT} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} x={215 + i * 80} y={296} width={50} height={40} fill={FORT} />
    ))}
    <path d="M430 620 L430 440 Q430 398 480 398 Q530 398 530 440 L530 620 Z" fill={FORT_DARK} />
  </g>
);

// The three carved steps. lit[k] = 0..1 gold carve-glow of step k+1.
const Steps: React.FC<{lit: number[]}> = ({lit}) => (
  <g>
    {STEPS.map((s, k) => {
      const u = clamp01(lit[k] ?? 0);
      const baseY = s.y + STEP_H / 2 + s.size * 0.34;
      return (
        <g key={s.year + k}>
          <rect x={s.x} y={s.y} width={s.w} height={STEP_H} rx={18} fill={mix(STONE, GOLD, u * 0.8)} stroke={INK} strokeWidth={6} />
          <rect x={s.x + 10} y={s.y + 10} width={s.w - 20} height={14} rx={6} fill={STONE_TOP} />
          {/* carved look: a light edge under the dark cut */}
          <text x={W / 2} y={baseY + 3} textAnchor="middle" fontSize={s.size} fontWeight={900} fill={STONE_TOP} fontFamily={FONT}>{s.year}</text>
          <text x={W / 2} y={baseY} textAnchor="middle" fontSize={s.size} fontWeight={900} fill={mix(CARVE, INK, u)} fontFamily={FONT}>{s.year}</text>
          <rect x={s.x - 6} y={s.y - 6} width={s.w + 12} height={STEP_H + 12} rx={22} fill="none" stroke={GOLD} strokeWidth={10} opacity={u} />
        </g>
      );
    })}
  </g>
);

// The stone world: sky, ground, fort, the three steps. Extra pieces (cloth, sword, troops) go in `children`.
const World: React.FC<{morning?: boolean; lit: number[]; children?: React.ReactNode}> = ({morning = false, lit, children}) => (
  <g>
    <Sky morning={morning} />
    <rect x={0} y={1040} width={W} height={H - 1040} fill={GROUND} />
    <Fort />
    <Steps lit={lit} />
    {children}
  </g>
);

// The stage that holds the picture. The world zooms (cam, around origin); the overlay (top band, narrator) does not.
// No scale-in: the staircase is the same object on every line, and it is complete at frame 0 (InstantCtx not needed for it).
const Stage: React.FC<{
  morning?: boolean; len: number; cam?: [number, number]; origin?: [number, number]; overlay?: React.ReactNode; children: React.ReactNode;
}> = ({morning = false, len, cam = [1, 1], origin = [W / 2, H / 2], overlay, children}) => {
  const f = useCurrentFrame();
  const z = lerp(cam[0], cam[1], eOut(seg(f, 0, len)));
  const [ox, oy] = origin;
  return (
    <div style={{
      position: 'absolute', left: 60, top: 240, width: W, height: H,
      borderRadius: 44, background: morning ? SKY_MORN : SKY_DUSK, boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={H}>
        <g transform={`translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g>
        {overlay}
      </svg>
    </div>
  );
};

// Top band with the card text. With `sub`, a small second line sits under the main text.
const Band: React.FC<{size?: number; sub?: string; children: React.ReactNode}> = ({size = 100, sub, children}) => (
  <g>
    <rect x={40} y={110} width={W - 80} height={120} rx={28} fill={CREAM} stroke={INK} strokeWidth={6} />
    {sub ? (
      <g>
        <Txt x={W / 2} y={184} size={64} w={900}>{children}</Txt>
        <Txt x={W / 2} y={220} size={38} w={700}>{sub}</Txt>
      </g>
    ) : (
      <Txt x={W / 2} y={110 + 60 + size * 0.34} size={size} w={900}>{children}</Txt>
    )}
  </g>
);

// Mitra, the narrator, at the foot of the stairs (left, beside the steps). Not zoomed.
const Actor: React.FC<{talk?: number; wave?: boolean}> = ({talk = 0, wave = false}) => (
  <g transform="translate(110 1120) scale(0.5)">
    <Person look={CAST.narrator} talk={talk} wave={wave} enterDelay={-60} />
  </g>
);

// Faceless troop silhouette, feet at (x, y). No face, no blood.
const Troop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} fill={TROOP}>
    <rect x={-40} y={-150} width={80} height={150} rx={30} />
    <circle cx={0} cy={-185} r={28} />
    <rect x={44} y={-170} width={10} height={140} fill={INK} />
  </g>
);

// Cannon flash on a fort wall. Pops on its own frame and stays.
const Flash: React.FC<{x: number; y: number; at: number; f: number; s?: number}> = ({x, y, at, f, s = 1}) => {
  if (f < at) return null;
  const k = popAt(f, at) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <polygon points={starPts(60, 24)} fill={FLASH} stroke={INK} strokeWidth={6} />
    </g>
  );
};

// The red dupatta, pinned at its centre x, top at y. Drapes over the step's top edge.
const Dupatta: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}>
    <path d="M-130 0 Q-65 -30 0 0 Q65 30 130 0 L130 90 Q65 60 0 90 Q-65 120 -130 90 Z" fill={RED} />
    <path d="M-130 66 Q-65 46 0 66 Q65 86 130 66" fill="none" stroke="#ffd23f" strokeWidth={8} />
  </g>
);

// The sword standing upright on the top step (base at y 620, centre x).
const Sword: React.FC<{x: number}> = ({x}) => (
  <g stroke={INK} strokeWidth={6}>
    <polygon points={`${x - 16},600 ${x + 16},600 ${x + 16},430 ${x},398 ${x - 16},430`} fill="#e6edf4" />
    <rect x={x - 50} y={596} width={100} height={20} rx={8} fill="#c9a13b" />
    <rect x={x - 12} y={616} width={24} height={30} rx={8} fill={RED} />
  </g>
);

// The flagpole on the top step (x, base at y 620). `top` = pole top; the flag hangs from it.
const Flagpole: React.FC<{x: number; top: number}> = ({x, top}) => (
  <g stroke={INK} strokeWidth={6}>
    <rect x={x - 4} y={top} width={8} height={620 - top} fill={INK} />
    <rect x={x + 4} y={top} width={110} height={64} fill={FLAG} />
    <rect x={x + 4} y={top + 26} width={110} height={12} fill={GOLD} stroke="none" />
  </g>
);

// Card 0. Premise: the full staircase with the years carved, the fort gate, dusk. Camera pushes in slowly.
const PremiseSteps: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Stage len={dur} cam={[1, 1.06]} overlay={<><Band size={100}>Teen kadam</Band><Actor talk={talkWave(f, 6, dur - 6)} /></>}>
      <World lit={[0, 0, 0]} />
    </Stage>
  );
};

// Card 1. 1842: step 1 fills the stage (punch-in), the dupatta slides down onto it on the beat.
const Step1Dupatta: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.3);
  const drop = eOut(seg(f, HIT - 6, HIT + 12));
  const y = lerp(200, 800, drop);
  const lit = seg(f, HIT, HIT + 8);
  return (
    <Stage len={dur} cam={[1, 1.7]} origin={[480, 970]}
      overlay={<><Band size={100}>1842: Shaadi</Band><Actor talk={talkWave(f, 6, HIT + 12)} /></>}>
      <World lit={[lit, 0, 0]}>
        <Dupatta x={560} y={y} />
      </World>
    </Stage>
  );
};

// Card 2. 22 March 1858: step 2 lit low in frame, faceless troops on the right, cannon flashes pop on the fort walls one by one.
const Step2Firing: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.4);
  const lit = seg(f, HIT - 4, HIT + 8);
  return (
    <Stage len={dur} cam={[1, 1.05]} origin={[300, 600]}
      overlay={<><Band sub="Goliyaari shuru">22 March 1858</Band><Actor /></>}>
      <World lit={[0, lit, 0]}>
        <Flash x={300} y={380} at={HIT} f={f} />
        <Flash x={410} y={345} at={HIT + 4} f={f} s={0.9} />
        <Flash x={560} y={350} at={HIT + 8} f={f} s={0.9} />
        <Flash x={665} y={390} at={HIT + 12} f={f} />
        <Troop x={830} y={1040} s={0.7} />
        <Troop x={900} y={1050} s={0.6} />
      </World>
    </Stage>
  );
};

// Card 3. 1858: low angle on step 3, the sword stands, the flag pole rises on the beat.
const Step3SwordFlag: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.45);
  const lit = seg(f, HIT - 4, HIT + 8);
  const top = lerp(620, 300, eOut(seg(f, HIT, HIT + 22)));
  return (
    <Stage len={dur} cam={[1, 1.35]} origin={[480, 690]}
      overlay={<><Band size={96}>1858: Aakhir tak</Band><Actor /></>}>
      <World lit={[0, 0, lit]}>
        <Sword x={480} />
        <Flagpole x={610} top={top} />
      </World>
    </Stage>
  );
};

// Card 4. The three years in one line: a finger goes up the steps; each year glows when touched and stays lit.
const TraceYears: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const t1 = Math.round(dur * 0.2);
  const t2 = Math.round(dur * 0.5);
  const t3 = Math.round(dur * 0.8);
  const tipY = f < t1 ? lerp(1000, 975, eOut(seg(f, 0, t1)))
    : f < t2 ? lerp(975, 830, eOut(seg(f, t1, t2)))
      : lerp(830, 690, eOut(seg(f, t2, t3)));
  const g1 = clamp01((f - t1) / 6);
  const g2 = clamp01((f - t2) / 6);
  const g3 = clamp01((f - t3) / 6);
  return (
    <Stage len={dur} cam={[1, 1.25]} origin={[560, 880]}
      overlay={<><Band size={96}>1842 1858 1858</Band><Actor talk={talkWave(f, 6, dur - 8)} /></>}>
      <World lit={[g1, g2, g3]}>
        <g transform={`translate(620 ${tipY})`} stroke={INK} strokeWidth={6}>
          <rect x={-22} y={0} width={44} height={190} rx={22} fill={SKIN} />
        </g>
      </World>
    </Stage>
  );
};

// Card 5. Plain dates: everything put up on the beat (dupatta, flag, sword, troops, flashes) lifts off the top of the frame;
// the sky turns to morning; bare stone is left. No fade, no ghosts.
const StripMorning: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.15);
  const lift = -1100 * eIn(seg(f, HIT, HIT + 18));
  const morning = f >= HIT;
  return (
    <Stage morning={morning} len={dur} overlay={<><Band size={90}>Sirf tareekhein</Band><Actor /></>}>
      <World morning={morning} lit={[0, 0, 0]}>
        <g transform={`translate(0 ${lift})`}>
          <Dupatta x={560} y={800} />
          <Sword x={480} />
          <Flagpole x={610} top={300} />
          <Flash x={300} y={380} at={-40} f={f} />
          <Flash x={410} y={345} at={-40} f={f} s={0.9} />
          <Flash x={560} y={350} at={-40} f={f} s={0.9} />
          <Flash x={665} y={390} at={-40} f={f} />
          <Troop x={830} y={1040} s={0.7} />
          <Troop x={900} y={1050} s={0.6} />
        </g>
      </World>
    </Stage>
  );
};

// Card 6. Ending: the same staircase in morning light, one small diya on the top step, then the shared EndCard.
// No narrator and no band here: the shared EndCard carries the line.
const DiyaEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const flick = 1 + 0.06 * Math.sin(f / 4);
  return (
    <>
      <Stage morning len={dur}>
        <World morning lit={[0, 0, 0]}>
          <circle cx={480} cy={600} r={120} fill="#ffe08a" opacity={0.45} />
          <g transform="translate(480 620)" stroke={INK} strokeWidth={6}>
            <path d="M-60 0 L60 0 Q50 40 0 40 Q-50 40 -60 0 Z" fill={CLAY} />
            <g transform={`scale(${flick})`}>
              <path d="M0 -70 Q28 -30 18 -6 Q0 6 -18 -6 Q-28 -30 0 -70 Z" fill={FLAME} />
              <path d="M0 -40 Q10 -20 6 -6 Q0 0 -6 -6 Q-10 -20 0 -40 Z" fill={FLAME_IN} stroke="none" />
            </g>
          </g>
        </World>
      </Stage>
      <EndCard />
    </>
  );
};

export const JHANSI_CARDS: Record<string, React.FC<P>> = {
  jh_premise_steps: PremiseSteps,
  jh_step1_dupatta: Step1Dupatta,
  jh_step2_firing: Step2Firing,
  jh_step3_sword_flag: Step3SwordFlag,
  jh_trace_years: TraceYears,
  jh_strip_morning: StripMorning,
  jh_diya_end: DiyaEnd,
};
