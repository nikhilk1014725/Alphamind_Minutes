// Cards for video 25 (Gita 6.5, "khud ko khud hi uthana hai"), REBUILD with the v2 look.
// Plan: scripts/visuals/25-gita-6-5-khud-ko-uthao/visual-plan.json and concepts.md. Kinds uv2_* only;
// the seven v1 uthao_* kinds stay in visuals_uthao.tsx for the v1 render.
// Persistent object: MannBall. Dim slate with shut eyes = the "so ja" voice; warm gold with open eyes = the "utho" voice.
// Stage: 960 x 1140 at x 60, y 240 (under the WISDOM chip, above the captions at y 1400). Card text sits in the stage's top band.
// Mitra is Person from cast.tsx, unchanged. He is drawn inside the stage; the Short's own narrator stays behind it.
// Beats are frames inside each line's card (30 fps), read from the cached voice timeline (Gemini Knox, no new request).
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Show, EndCard} from './visuals';
import {CAST, Person} from './cast';
import {Eyes, ImpactRing, Shadow, Sparkle, SweatDrop, projectile, shake, squashAbout, squashStretch} from './kit';
import type {EyeMood} from './kit';
import {InstantCtx, Txt} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const W = 960;
const H = 1140;
const GOLD = '#ffc53d';
const GOLD_D = '#e0a100';
const SLATE = '#56658a';
const WOOD = '#9c7150';
const WOOD_D = '#6f4f35';
const BED = '#8fb8de';
const BED_D = '#5f8fbe';
const CREAM = '#fff6df';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Beat frames inside each line's card, and the last spoken frame (30 fps, from the cached voice timeline).
const BEAT = [93, 38, 105, 53, 90, 57, 126, 50];
const SPOKEN = [106, 149, 123, 139, 108, 77, 148, 69];

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
const easeIn = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
// A pulse that rises and falls over [a, b] and is exactly 0 outside it, so it stops by itself.
const bump = (f: number, a: number, b: number) => (f <= a || f >= b ? 0 : Math.sin((Math.PI * (f - a)) / (b - a)));
// Smooth sway with a period in frames (never random).
const sway = (f: number, period: number, amp: number) => amp * Math.sin((f / period) * 2 * Math.PI);
// Mouth moves only while the line is spoken.
const talkAt = (f: number, spoken: number) => (f < spoken ? 0.5 + 0.5 * Math.sin(f * 0.8) : 0);

// The stage: one hero card for the whole line. Starts fully drawn on line 0 (frame0 flag, InstantCtx).
const Stage: React.FC<{tint: string; children: React.ReactNode}> = ({tint, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 17, stiffness: 170}});
  const rot = interpolate(s, [0, 1], [-3, 0]);
  return (
    <div style={{
      position: 'absolute', left: 60, top: 240, width: W, height: H,
      transform: `scale(${s}) rotate(${rot}deg)`, borderRadius: 44, background: tint,
      boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={H}>{children}</svg>
    </div>
  );
};

// Mitra (cast.tsx Person, unchanged). (x, y) = the point between his feet; h = on-screen height in px.
// The hop and squash are plain transforms about the feet (kit squashStretch / projectile).
// enterDelay < 0 keeps him fully sized at the start of his line (no spring from zero).
const Mitra: React.FC<{x: number; y: number; h: number; talk?: number; rot?: number; dy?: number; sx?: number; sy?: number}> = ({
  x, y, h, talk = 0, rot = 0, dy = 0, sx = 1, sy = 1,
}) => {
  const s = h / 640;
  return (
    <g>
      <Shadow x={x} y={y - 2} rx={s * 150} ry={s * 26} />
      <g transform={`translate(${x} ${y + dy}) rotate(${rot}) scale(${s * sx} ${s * sy})`}>
        <Person look={CAST.narrator} talk={talk} enterDelay={-60} />
      </g>
    </g>
  );
};

// A round face-ball (the kit Eyes on a plain body). Used for the mind ball and for the balls on the scale.
const Ball: React.FC<{x: number; y: number; r: number; fill: string; mood: EyeMood; look?: [number, number]; seed?: number; hi?: number}> = ({
  x, y, r, fill, mood, look = [0, 0], seed = 0, hi = 0.8,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={fill} stroke={INK} strokeWidth={8} />
    <ellipse cx={-r * 0.36} cy={-r * 0.42} rx={r * 0.25} ry={r * 0.12} fill="#fff" opacity={hi} transform={`rotate(-30 ${-r * 0.36} ${-r * 0.42})`} />
    <Eyes x={0} y={r * 0.08} gap={r * 0.56} r={r * 0.2} mood={mood} look={look} seed={seed} />
  </g>
);

// THE MANN BALL: dim slate with shut eyes = the "so ja" voice; warm gold with open eyes = the "utho" voice.
export const MannBall: React.FC<{x: number; y: number; r: number; gold?: boolean; mood?: EyeMood; look?: [number, number]; seed?: number}> = ({
  x, y, r, gold = false, mood = 'open', look = [0, 0], seed = 0,
}) => <Ball x={x} y={y} r={r} fill={gold ? GOLD : SLATE} mood={mood} look={look} seed={seed} hi={gold ? 0.9 : 0.45} />;

const Title: React.FC<{y: number; size: number; fill?: string; children: string}> = ({y, size, fill, children}) => (
  <Txt x={480} y={y} size={size} w={900} fill={fill}>{children}</Txt>
);

// Chip: one small pill label at a time (hard swap, no fade).
const Chip: React.FC<{x: number; y: number; w: number; h: number; size: number; children: string}> = ({x, y, w, h, size, children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={INK} />
    <Txt x={x + w / 2} y={y + h / 2 + size * 0.34} size={size} w={900} fill="#fff">{children}</Txt>
  </g>
);

// Alarm clock (about 330 px wide). Bells buzz through the `buzz` offset.
const Alarm: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => {
  const mark = 0.5 + 0.5 * Math.sin(f / 3);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={mark}>
        <path d="M-150 -70 Q -170 -30 -150 10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M150 -70 Q 170 -30 150 10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
      <circle cx={-96} cy={-118} r={36} fill="#264653" stroke={INK} strokeWidth={8} />
      <circle cx={96} cy={-118} r={36} fill="#264653" stroke={INK} strokeWidth={8} />
      <circle r={118} fill="#e76f51" stroke={INK} strokeWidth={8} />
      <circle r={80} fill="#fff8e7" stroke={INK} strokeWidth={6} />
      <line x1={0} y1={0} x2={0} y2={-56} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={0} x2={44} y2={18} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle r={9} fill={INK} />
    </g>
  );
};

// --- line 0: bedside premise. The finished picture from frame 0 (the cover). ----------------------------

const BedsidePremise: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = BEAT[0];
  const buzz = shake(f / fps, 1.5 + 2.5 * bump(f, beat - 8, beat + 24));   // bells always buzz, harder on "so ja"
  const bob = sway(f, 26, 7);
  const pop = bump(f, beat - 3, beat + 16);                                   // the bubble bumps on the key word
  const sc = 1 + 0.12 * pop;
  return (
    <Stage tint="#f7e3c4">
      <Title y={170} size={84}>Alarm baje, so ja?</Title>
      {/* window with dawn light (upper left) */}
      <rect x={60} y={250} width={290} height={330} rx={18} fill="#fff4d6" stroke={INK} strokeWidth={8} />
      <line x1={205} y1={250} x2={205} y2={580} stroke={INK} strokeWidth={8} />
      <line x1={60} y1={415} x2={350} y2={415} stroke={INK} strokeWidth={8} />
      {/* floor, bed and pillow */}
      <rect x={0} y={1000} width={W} height={140} fill="#d9b48f" />
      <rect x={70} y={1020} width={26} height={80} fill={WOOD_D} />
      <rect x={864} y={1020} width={26} height={80} fill={WOOD_D} />
      <rect x={30} y={790} width={900} height={230} rx={40} fill={BED} stroke={INK} strokeWidth={8} />
      <path d="M30 905 Q 300 872 500 908 T 930 900" fill="none" stroke={BED_D} strokeWidth={8} />
      <rect x={220} y={690} width={290} height={130} rx={50} fill="#fff" stroke={INK} strokeWidth={8} />
      {/* bedside table with the alarm */}
      <rect x={640} y={880} width={290} height={120} rx={12} fill={WOOD} stroke={INK} strokeWidth={8} />
      <line x1={640} y1={940} x2={930} y2={940} stroke={INK} strokeWidth={6} />
      <g transform={`translate(${buzz.x * 0.6} ${buzz.y * 0.4})`}>
        <Alarm x={790} y={760} f={f} />
      </g>
      {/* the mann ball (dim, shut eyes) over the pillow, with the "so ja" bubble */}
      <MannBall x={380} y={600 + bob} r={120} mood="shut" seed={1} />
      <circle cx={492} cy={505 + bob * 0.5} r={11} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={520} cy={478 + bob * 0.5} r={17} fill="#fff" stroke={INK} strokeWidth={6} />
      <g transform={`translate(725 465) scale(${sc}) translate(-725 -465)`}>
        <rect x={530} y={380} width={390} height={170} rx={85} fill="#fff" stroke={INK} strokeWidth={8} />
        <Txt x={725} y={502} size={96} w={900}>so ja</Txt>
      </g>
      {/* Mitra at the bedside: doubtful tilt, sweat drops beside his head */}
      <Mitra x={170} y={1090} h={420} talk={talkAt(f, SPOKEN[0])} rot={-4} />
      <SweatDrop x={236} y={700} at={-20} />
      <SweatDrop x={236} y={700} at={26} />
      <SweatDrop x={236} y={700} at={72} />
      <SweatDrop x={236} y={700} at={118} />
    </Stage>
  );
};

// --- line 1: split. Two panels, the same ball in two states, one thread of light between them. ----------

const TwoHalves: React.FC<P> = () => {
  const f = useCurrentFrame();
  const beat = BEAT[1];
  const light = bump(f, beat - 4, beat + 22);                     // thread lights up on "aapki", then dims
  const nod = 7 * (bump(f, 84, 106) + bump(f, 112, 134));         // two small nods on "uthane wali"
  return (
    <Stage tint="#f7e3c4">
      <Title y={170} size={88}>Dono awaaz aapki</Title>
      <rect x={40} y={260} width={430} height={700} rx={36} fill="#33405f" stroke={INK} strokeWidth={8} />
      <rect x={490} y={260} width={430} height={700} rx={36} fill="#ffe49a" stroke={INK} strokeWidth={8} />
      {/* thread across the seam */}
      <line x1={375} y1={560} x2={585} y2={560} stroke={INK} strokeWidth={8 + 8 * light} strokeLinecap="round" />
      <line x1={375} y1={560} x2={585} y2={560} stroke="#fff3b0" strokeWidth={3 + 7 * light} strokeLinecap="round" />
      <MannBall x={255} y={560 + sway(f, 34, 6)} r={120} mood="shut" seed={2} />
      <MannBall x={705} y={560 - sway(f, 34, 6)} r={120} gold mood="open" look={[0, -0.3]} seed={3} />
      <Txt x={255} y={760} size={64} w={900} fill="#fff">so ja</Txt>
      <Txt x={705} y={760} size={64} w={900}>uthao</Txt>
      <Mitra x={480} y={1090} h={300} talk={talkAt(f, SPOKEN[1])} dy={nod} />
    </Stage>
  );
};

// --- line 2: verse page, gold beam, Mitra hops up under the beam on "uthao" ----------------------------

const VerseLift: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = BEAT[2];
  const sq = squashStretch(f, beat, fps, 1.1);                                   // crouch, then stretch on the hop
  const hop = f < beat ? 0 : projectile({x0: 0, y0: 0, x1: 0, y1: 0, T: 0.6, h: 48})((f - beat) / fps).y; // 0 to -48 px and back
  const beam = 0.3 + 0.1 * Math.sin(f / 6);
  return (
    <Stage tint="#2b3a67">
      <Title y={170} size={96} fill="#fff">Gita 6.5</Title>
      {/* verse page */}
      <rect x={90} y={250} width={780} height={730} rx={24} fill={CREAM} stroke={INK} strokeWidth={8} />
      <rect x={112} y={272} width={736} height={686} rx={14} fill="none" stroke={GOLD_D} strokeWidth={4} strokeDasharray="12 14" />
      {/* gold light beam rising from the page bottom (kept inside the page) */}
      <polygon points="330,980 630,980 735,250 225,250" fill="#ffd766" opacity={beam} />
      <text x={480} y={486} textAnchor="middle" fontSize={170} fontWeight={900} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke" fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">6.5</text>
      <Chip x={240} y={254} w={480} h={80} size={50}>Khud ko uthao</Chip>
      {/* the gold ball rests above Mitra's head and rises with his hop */}
      <g transform={`translate(0 ${hop})`}>
        <MannBall x={480} y={640} r={80} gold mood="open" seed={4} />
      </g>
      <Mitra x={480} y={1090} h={380} talk={talkAt(f, SPOKEN[2])} dy={hop} sx={sq.sx} sy={sq.sy} />
    </Stage>
  );
};

// --- line 3: macro. The dim ball looks at its "so ja" bubble; a spotlight ring draws on the key word. ---

const SpotBubble: React.FC<P> = () => {
  const f = useCurrentFrame();
  const beat = BEAT[3];
  const shrink = 1 - 0.2 * easeOut(f, beat, beat + 12);                         // bubble shrinks to 0.8, then stays
  const wobAmp = f < beat ? 3 : 3 * Math.max(0, 1 - (f - beat) / 12);          // wobble stops after the key word
  const wob = wobAmp * Math.sin(f / 5);
  const ring = easeOut(f, beat - 2, beat + 14);                                 // ring draws on in about 0.4 s
  const nod = 6 * bump(f, beat - 6, beat + 28);
  return (
    <Stage tint="#e4edf8">
      <Title y={200} size={110}>Pehchaan</Title>
      <Chip x={250} y={246} w={460} h={92} size={60}>Pehla kadam</Chip>
      <ellipse cx={705} cy={700} rx={236} ry={190} fill="none" stroke={INK} strokeWidth={12} pathLength={100}
        strokeDasharray={`${ring * 100} 100`} strokeLinecap="round" />
      <MannBall x={300} y={700 + sway(f, 30, 6)} r={150} mood="sleepy" look={[1, -0.1]} seed={5} />
      <g transform={`translate(705 700) rotate(${wob}) scale(${shrink}) translate(-705 -700)`}>
        <path d="M488 690 L 452 700 L 488 722 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <rect x={485} y={615} width={440} height={170} rx={30} fill="#fff" stroke={INK} strokeWidth={8} />
        <Txt x={705} y={715} size={96} w={900}>so ja</Txt>
      </g>
      <Mitra x={200} y={1090} h={260} talk={talkAt(f, SPOKEN[3])} dy={nod} />
    </Stage>
  );
};

// --- line 4: balance scale. The mann ball is the pivot; the red dushman ball drops on the right pan. ---

const MindScale: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = BEAT[4];
  const land = beat + 9;
  const u = interpolate(f, [beat, land], [0, 1], clamp);
  const redY = 380 + 272 * u * u;                                               // falls (gravity), lands on the right pan
  const sp = f < land ? 0 : spring({frame: f - land, fps, config: {damping: 9, stiffness: 120}});
  const tilt = 0.7 * Math.sin(f / 22) + 9 * sp;                                // sways, then tips right and bounces
  const panned = (side: -1 | 1) => `translate(${side * 340} 0) rotate(${-tilt})`;
  return (
    <Stage tint="#eef3fb">
      <Title y={190} size={72}>Mann dost ya dushman</Title>
      {/* post and base */}
      <rect x={462} y={560} width={36} height={470} fill="#5b6b8c" stroke={INK} strokeWidth={8} />
      <rect x={360} y={1020} width={240} height={40} rx={14} fill="#5b6b8c" stroke={INK} strokeWidth={8} />
      {/* beam with the two pans */}
      <g transform={`translate(480 560) rotate(${tilt})`}>
        <rect x={-380} y={-14} width={760} height={28} rx={14} fill="#33405f" stroke={INK} strokeWidth={6} />
        <g transform={panned(-1)}>
          <line x1={0} y1={0} x2={0} y2={150} stroke={INK} strokeWidth={6} />
          <path d="M-115 150 H115 Q 105 200 0 200 Q -105 200 -115 150 Z" fill="#c7d2e6" stroke={INK} strokeWidth={8} />
          <Ball x={0} y={92} r={62} fill="#2a9d8f" mood="happy" seed={6} />
        </g>
        <g transform={panned(1)}>
          <line x1={0} y1={0} x2={0} y2={150} stroke={INK} strokeWidth={6} />
          <path d="M-115 150 H115 Q 105 200 0 200 Q -105 200 -115 150 Z" fill="#c7d2e6" stroke={INK} strokeWidth={8} />
          {land <= f && <Ball x={0} y={92} r={62} fill="#e76f6f" mood="angry" seed={7} />}
        </g>
      </g>
      {/* the red ball in the air, before it lands on the right pan */}
      {f < land && <Ball x={820} y={redY} r={62} fill="#e76f6f" mood="angry" seed={7} />}
      {/* the one mind on the pivot */}
      <MannBall x={480} y={436} r={110} gold mood="open" seed={8} />
      <Mitra x={790} y={1090} h={260} talk={talkAt(f, SPOKEN[4])} rot={tilt * 0.5} />
    </Stage>
  );
};

// --- line 5: the big task card drops onto the gold ball; the ball takes it (squash, impact ring). ---------

const TaskGift: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = BEAT[5];
  const sq = squashStretch(f, beat, fps, 1.3);
  const t0 = beat - 6;
  const card = f < t0 ? 0 : spring({frame: f - t0, fps, config: {damping: 10, stiffness: 180}});
  const cy = 350 + 120 * easeIn(f, beat - 6, beat + 2);
  const hop = -26 * bump(f, beat, beat + 16);
  const ballY = 800 + sway(f, 28, 5);
  return (
    <Stage tint="#e8f1fb">
      <Title y={190} size={96}>Ek chhota kaam</Title>
      <g transform={squashAbout(sq.sx, sq.sy, 380, 950)}>
        <MannBall x={380} y={ballY} r={150} gold mood="happy" seed={9} />
      </g>
      <ImpactRing x={380} y={650} at={beat} r={170} />
      {/* the task card: pops in at the key word and drops onto the ball */}
      <g transform={`translate(380 ${cy}) scale(${card})`}>
        <rect x={-310} y={-180} width={620} height={360} rx={26} fill="#fff" stroke={INK} strokeWidth={8} />
        <rect x={-240} y={-120} width={360} height={18} rx={9} fill="#c9d1e0" />
        <rect x={-240} y={-60} width={300} height={18} rx={9} fill="#c9d1e0" />
        <rect x={-240} y={0} width={330} height={18} rx={9} fill="#c9d1e0" />
        <circle cx={-200} cy={100} r={30} fill="#2a9d8f" stroke={INK} strokeWidth={6} />
        <path d="M-215 100 L -202 114 L -184 88" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M200 -200 V -150 a 22 22 0 0 0 44 0 V -190" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
      <Sparkle x={600} y={410} at={beat + 4} s={54} />
      <Mitra x={800} y={1090} h={380} talk={talkAt(f, SPOKEN[5])} dy={hop} />
    </Stage>
  );
};

// --- line 6: overhead plan. Two bare feet step off the bed onto the floor; the start line lights on "shuru". ---

const Foot: React.FC<{x: number; y: number; sx?: number; sy?: number}> = ({x, y, sx = 1, sy = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
    <ellipse cx={0} cy={0} rx={58} ry={112} fill="#c68863" stroke={INK} strokeWidth={8} />
    {[-38, -13, 13, 38].map((dx) => (
      <circle key={dx} cx={dx} cy={104 - Math.abs(dx) * 0.35} r={13} fill="#c68863" stroke={INK} strokeWidth={6} />
    ))}
  </g>
);

const PlanFeet: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = BEAT[6];
  const stepL = projectile({x0: 330, y0: 690, x1: 330, y1: 880, T: 0.6, h: 46});
  const stepR = projectile({x0: 600, y0: 690, x1: 600, y1: 880, T: 0.6, h: 46});
  const pL = f < 34 ? {x: 330, y: 690} : stepL(Math.max(0, (f - 34) / fps));
  const pR = f < 44 ? {x: 600, y: 690} : stepR(Math.max(0, (f - 44) / fps));
  const sqL = squashStretch(f, 52, fps, 1.2);
  const sqR = squashStretch(f, 62, fps, 1.2);
  const lit = bump(f, beat - 4, beat + 26);                                    // the start line lights, then dims
  const nod = 6 * bump(f, beat - 6, beat + 24);
  return (
    <Stage tint="#cfe0e8">
      <Title y={170} size={84}>Bas wahin se shuru</Title>
      {/* floor tiles */}
      {[1, 2, 3, 4, 5, 6, 7].map((i) => <line key={`v${i}`} x1={i * 120} y1={690} x2={i * 120} y2={H} stroke="#b7cdd8" strokeWidth={4} />)}
      {[1, 2, 3].map((i) => <line key={`h${i}`} x1={0} y1={690 + i * 120} x2={W} y2={690 + i * 120} stroke="#b7cdd8" strokeWidth={4} />)}
      {/* bed from above, blanket pulled to one side */}
      <rect x={80} y={240} width={800} height={460} rx={30} fill={BED} stroke={INK} strokeWidth={8} />
      <path d="M80 430 Q 480 380 880 430 V 700 H 80 Z" fill="#f4b98a" stroke={INK} strokeWidth={8} />
      <path d="M120 520 Q 480 480 840 520 M120 600 Q 480 560 840 600" fill="none" stroke="#d98f5c" strokeWidth={6} strokeLinecap="round" />
      <rect x={330} y={262} width={300} height={120} rx={50} fill="#fff" stroke={INK} strokeWidth={8} />
      {/* glass of water on the floor */}
      <circle cx={770} cy={900} r={50} fill="#fff" stroke={INK} strokeWidth={8} />
      <circle cx={770} cy={900} r={34} fill="#7cc6f0" stroke={INK} strokeWidth={6} />
      {/* start line */}
      <line x1={180} y1={1000} x2={780} y2={1000} stroke={GOLD} strokeWidth={16} strokeOpacity={0.6 * lit} />
      <line x1={180} y1={1000} x2={780} y2={1000} stroke={GOLD_D} strokeWidth={12} strokeDasharray="28 20" />
      <ImpactRing x={470} y={1000} at={beat} r={140} />
      <MannBall x={470} y={934 + sway(f, 30, 4)} r={66} gold mood="happy" seed={10} />
      <Foot x={pL.x} y={pL.y} sx={sqL.sx} sy={sqL.sy} />
      <Foot x={pR.x} y={pR.y} sx={sqR.sx} sy={sqR.sy} />
      <Mitra x={200} y={1090} h={260} talk={talkAt(f, SPOKEN[6])} dy={nod} />
    </Stage>
  );
};

// --- line 7: the ball grows into the sun. Full frame dawn; the shared EndCard on top; Mitra in front. -----

const SunRise: React.FC<P> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const k = 0.35 + 0.65 * spring({frame: f, fps, config: {damping: 11, stiffness: 120}});
  const R = 150 * k;
  const cx = 540, cy = 1260;
  const rays = Array.from({length: 12}).map((_, i) => (i / 12) * 360 + f * 0.8);
  const pulse = 1 + 0.08 * Math.sin(f / 6);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="uv2-dawn-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff9a62" />
            <stop offset="1" stopColor="#ffe29a" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#uv2-dawn-sky)" />
        <path d="M0 1400 Q 300 1250 560 1360 T 1080 1330 V 1920 H 0 Z" fill="#9c4a3c" />
        {/* the sun: the mann ball, growing; drawn before the ground so it sits on the horizon */}
        <circle cx={cx} cy={cy} r={R * 1.5 * pulse} fill="#ffd54a" opacity={0.3} />
        {rays.map((a, i) => (
          <line key={i}
            x1={cx + Math.cos((a * Math.PI) / 180) * (R + 18)} y1={cy + Math.sin((a * Math.PI) / 180) * (R + 18)}
            x2={cx + Math.cos((a * Math.PI) / 180) * (R + 18 + R * 0.4 * pulse)} y2={cy + Math.sin((a * Math.PI) / 180) * (R + 18 + R * 0.4 * pulse)}
            stroke="#ffd54a" strokeWidth={12 * k} strokeLinecap="round" />
        ))}
        <g transform={`translate(${cx} ${cy}) scale(${k})`}>
          <circle r={150} fill={GOLD} stroke={INK} strokeWidth={8 / k} />
          <Eyes x={0} y={-10} gap={80} r={24} mood="happy" />
        </g>
        <rect x={0} y={1330} width={1080} height={590} fill="#5e2f2a" />
      </svg>
      <EndCard />
    </>
  );
};

export const UTHAO_V2_CARDS: Record<string, React.FC<P>> = {
  uv2_bedside_premise: BedsidePremise,
  uv2_two_halves: TwoHalves,
  uv2_verse_lift: VerseLift,
  uv2_spot_bubble: SpotBubble,
  uv2_mind_scale: MindScale,
  uv2_task_gift: TaskGift,
  uv2_plan_feet: PlanFeet,
  uv2_sun_rise: SunRise,
};
