// Video 24 rebuild (v2 look): the quiz / self-test card set. THE SHEET (one ruled answer sheet) is the
// persistent object: grey AI words, flip to questions, blue own ink, red check, red circle, stack of checked sheets.
// Canvas is 1080x1920 in absolute coordinates: text band y 60-262 (topic chip at y 110-182), hero plate
// x 60-1020 y 300-1370, captions from y 1400. Mitra is drawn by the card (script cast is []) so he can nod, dim
// and move; Bolt is the kit Robot. No camera flag: the small motion is drawn inside each card.
import React, {useContext, useId} from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {EndCard, Show} from './visuals';
import {CAST, Person} from './cast';
import {ImpactRing, Ink, Shadow, Sparkle, projectile, squashAbout, squashStretch} from './kit';
import {Robot} from './robot';
import {Bubble, FONT, InstantCtx, Tick, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';
const RED = '#e5484d';
const GREEN = '#2fa36b';
const BLUE = '#1f4fd1';
const GREY_C = '#a4adbf';
const PAPER = '#fffdf7';
const RULE = '#c9d6ea';
const FEET = 1330;          // Mitra's feet (ground line of the hero plate)
const TXT_Y = 262;          // card text baseline (one line, text band)
const HX = 60, HY = 300, HW = 960, HH = 1070;   // hero plate

// 0..1 progress from a to b (linear, clamped).
const lin = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
// 0 -> 1 -> 0 hump between a and b (a short beat that ends by itself).
const bump = (f: number, a: number, b: number) => (f < a || f > b ? 0 : Math.sin((Math.PI * (f - a)) / Math.max(1, b - a)));
// Mouth moves while the line is spoken (the last 12 frames are the pause before the next line).
const talkOf = (f: number, dur: number) => (f < dur - 12 ? 0.5 + 0.5 * Math.sin(f / 1.8) : 0);
// Handwriting path: n wave segments of 28 px each, from x0 along height y.
const scribble = (x0: number, y: number, n: number) =>
  `M${x0} ${y} ` + Array.from({length: n}, (_, i) => `q 14 ${i % 2 ? 12 : -12} 28 0`).join(' ');

// --- shared pieces -----------------------------------------------------------------------------

const Canvas: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>
);

// Brightness filter (k < 1 dims, k > 1 lights). Used on Mitra only.
const Dim: React.FC<{id: string; k: number}> = ({id, k}) => (
  <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
    <feComponentTransfer>
      <feFuncR type="linear" slope={k} />
      <feFuncG type="linear" slope={k} />
      <feFuncB type="linear" slope={k} />
    </feComponentTransfer>
  </filter>
);

// Card text (the one line in the text band): white with a dark outline, so it reads on the light and the dark scenes alike.
const Band: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => (
  <text x={540} y={TXT_Y} textAnchor="middle" fontSize={size} fontWeight={900} fill="#ffffff" stroke={INK} strokeWidth={12}
    strokeLinejoin="round" paintOrder="stroke" fontFamily={FONT}>{children}</text>
);

// Hero plate: a big rounded card that pops in (fully drawn on frame 0 when frame0 is on).
// Its content is clipped to the plate, so nothing can run past the card edge.
const Plate: React.FC<{tint: string; cid: string; children: React.ReactNode}> = ({tint, cid, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 17, stiffness: 170}});
  return (
    <>
      <defs>
        <clipPath id={cid}><rect x={HX} y={HY} width={HW} height={HH} rx={44} /></clipPath>
      </defs>
      <g transform={`translate(540 835) scale(${0.94 + 0.06 * s}) translate(-540 -835)`}>
        <rect x={HX} y={HY} width={HW} height={HH} rx={44} fill={tint} />
        <g clipPath={`url(#${cid})`}>{children}</g>
      </g>
    </>
  );
};

// Mitra, the narrator, drawn at any spot. Always full size (no pop-in): the cast stays on screen across lines.
const Mitra: React.FC<{fid?: string; x: number; h: number; feet?: number; dy?: number; k?: number; talk?: number}> = ({
  fid, x, h, feet = FEET, dy = 0, k = 1, talk = 0,
}) => {
  const s = h / 640;
  return (
    <>
      <Shadow x={x} y={feet - 2} rx={80 * s * 1.3} ry={14} />
      <g filter={fid && k !== 1 ? `url(#${fid})` : undefined}>
        <InstantCtx.Provider value={true}>
          <g transform={`translate(${x} ${feet + dy}) scale(${s})`}>
            <Person look={CAST.narrator} talk={talk} />
          </g>
        </InstantCtx.Provider>
      </g>
    </>
  );
};

// THE SHEET: paper with ruled guide lines and a red margin. Draw inside <Ink>.
const Paper: React.FC<{x: number; y: number; w: number; h: number; gap?: number; margin?: boolean}> = ({
  x, y, w, h, gap = 100, margin = true,
}) => {
  const rules: number[] = [];
  for (let yy = y + gap; yy < y + h - 40; yy += gap) rules.push(yy);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={PAPER} />
      {rules.map((yy) => <rect key={yy} x={x + 18} y={yy} width={w - 36} height={4} fill={RULE} stroke="none" />)}
      {margin && <rect x={x + w * 0.12} y={y} width={6} height={h} fill={RED} stroke="none" />}
    </g>
  );
};

// Grey bars = the AI's words (nine lines, one per rule). scales[i] shrinks bar i from the left (an erase, not a fade).
const AI_W = [0.86, 0.7, 0.92, 0.62, 0.8, 0.9, 0.56, 0.76, 0.84];
const AiLines: React.FC<{x: number; w: number; scales?: number[]}> = ({x, w, scales}) => (
  <>
    {AI_W.map((k, i) => {
      const sc = scales ? scales[i] : 1;
      const x0 = x + 60;
      return (
        <rect key={i} x={x0} y={410 + 100 * i} width={(w - 120) * k} height={24} rx={12} fill={GREY_C} stroke="none"
          transform={sc === 1 ? undefined : `translate(${x0} 0) scale(${sc} 1) translate(${-x0} 0)`} />
      );
    })}
  </>
);

// Blue ink written along a line: p = 0..1 (the pen draws it left to right).
const Pen: React.FC<{x0: number; y: number; n: number; p: number}> = ({x0, y, n, p}) => (
  <path d={scribble(x0, y, n)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p}
    fill="none" stroke={BLUE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
);

// Teal hand, no face. Drawn over the paper, outlined like the rest.
const Hand: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = -20}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <Ink><rect x={-32} y={-56} width={64} height={112} rx={30} fill={TEAL} /></Ink>
  </g>
);

// Small question bubble beside a head.
const QBubble: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <circle cx={x} cy={y} r={46} fill="#ffffff" stroke={INK} strokeWidth={7} />
    <Txt x={x} y={y + 22} size={64} w={900}>?</Txt>
  </g>
);

// Sweat drop (static).
const Drop: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <path d={`M${x} ${y - s * 1.3} Q ${x + s * 0.9} ${y + s * 0.1} ${x} ${y + s * 0.5} Q ${x - s * 0.9} ${y + s * 0.1} ${x} ${y - s * 1.3} Z`}
    fill="#8fd3ff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);

// One checked sheet in a stack (bottom centre at cx, bottom).
const StackSheet: React.FC<{cx: number; bottom: number; rot: number}> = ({cx, bottom, rot}) => (
  <g transform={`translate(${cx} ${bottom}) rotate(${rot})`}>
    <Ink>
      <rect x={-150} y={-420} width={300} height={420} rx={10} fill={PAPER} />
      {[0, 1, 2].map((i) => <rect key={i} x={-110} y={-340 + i * 56} width={220} height={10} rx={5} fill={BLUE} stroke="none" />)}
    </Ink>
    <Tick x={110} y={-390} r={26} on={1} color={GREEN} />
  </g>
);

// --- line 0: THE SHEET full size, grey AI answer, Bolt peeks from behind the top-right edge -------------------

const QzAnswerSheet: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const push = 1 + 0.04 * ease(f, 0, dur);          // slow 4% push inside the card (no camera flag)
  const shineX = -50 + lin(f, 56, 70) * 960;        // light band over the grey lines on "jawab"
  const shineO = 0.6 * bump(f, 56, 70);
  return (
    <Canvas>
      <defs>
        <clipPath id={`s${u}`}><rect x={170} y={340} width={740} height={930} rx={14} /></clipPath>
        <Dim id={`f${u}`} k={0.9} />
      </defs>
      <Plate tint="#fdf6e3" cid={`p${u}`}>
        <Robot mood="calm" x={920} y={540} s={0.72} />
        <g transform={`translate(540 805) rotate(-2) scale(${push}) translate(-540 -805)`}>
          <Ink>
            <Paper x={170} y={340} w={740} h={930} />
            <AiLines x={170} w={740} />
          </Ink>
          <g clipPath={`url(#s${u})`}>
            <rect x={shineX} y={330} width={220} height={950} fill="#ffffff" opacity={shineO} stroke="none" />
          </g>
        </g>
        <Mitra fid={`f${u}`} x={250} h={430} k={0.9} talk={talkOf(f, dur)} />
        <Drop x={322} y={968} s={18} />
        <QBubble x={372} y={880} />
      </Plate>
      <Band size={88}>AI se seedha jawab?</Band>
    </Canvas>
  );
};

// --- line 1: a reading bar runs down the grey lines, a green tick pops, Mitra nods twice ------------------

const QzReadTick: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const barY = 350 + lin(f, 6, 50) * 860;
  const barO = f >= 6 && f < 50 ? 0.5 : 0;           // the bar stops by itself at the bottom
  const bubbleS = pop(f, 14);
  const tickS = pop(f, 26);
  const nod = f >= 22 && f <= 60 ? -8 * Math.abs(Math.sin((Math.PI * (f - 22)) / 19)) : 0;   // two nods, 8 px
  return (
    <Canvas>
      <defs>
        <clipPath id={`s${u}`}><rect x={170} y={340} width={740} height={930} rx={14} /></clipPath>
      </defs>
      <Plate tint="#eaf4ff" cid={`p${u}`}>
        <Ink>
          <Paper x={170} y={340} w={740} h={930} />
          <AiLines x={170} w={740} />
        </Ink>
        <g clipPath={`url(#s${u})`}>
          <rect x={170} y={barY} width={740} height={70} fill="#ffe066" opacity={barO} stroke="none" />
        </g>
        <ImpactRing x={870} y={362} at={26} r={90} color={GREEN} />
        <Tick x={870} y={362} r={50} on={tickS} color={GREEN} />
        <Bubble x={380} y={720} w={250} h={150} s={bubbleS}>
          <Tick x={125} y={72} r={38} on={tickS} color={GREEN} />
        </Bubble>
        <Mitra x={250} h={430} talk={talkOf(f, dur)} dy={nod} />
      </Plate>
      <Band size={76}>Lagta hai, samajh aaya</Band>
    </Canvas>
  );
};

// --- line 2: THE SHEET flips (squash to a line, swap to the question side), a big ? lands ------------------

const QzFlipQuestion: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const t = lin(f, 36, 64);
  const sx = Math.max(0.04, Math.abs(Math.cos(Math.PI * t)));   // 1 -> 0 (edge-on) -> 1
  const question = f >= 50;                                     // the face swaps while the sheet is edge-on
  const sheenO = 0.55 * bump(f, 36, 64);
  const sheenX = -60 + t * 1000;
  const k = 0.9 + 0.2 * ease(f, 60, 72);                        // brightness 0.9 -> 1.1 as the ? lands
  const exS = pop(f, 64);
  return (
    <Canvas>
      <defs>
        <clipPath id={`s${u}`}><rect x={170} y={340} width={740} height={930} rx={14} /></clipPath>
        <Dim id={`f${u}`} k={k} />
      </defs>
      <Plate tint="#f1eefc" cid={`p${u}`}>
        <g transform={`translate(540 805) scale(${sx} 1) translate(-540 -805)`}>
          <Ink>
            <Paper x={170} y={340} w={740} h={930} />
            {!question && <AiLines x={170} w={740} />}
            {question && [0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={230} y={470 + 120 * i} width={560 - 60 * (i % 2)} height={22} rx={11} fill="#bfe3dd" stroke="none" />
            ))}
          </Ink>
          {question && <Txt x={540} y={1010} size={340} w={900} fill={TEAL}>?</Txt>}
          <g clipPath={`url(#s${u})`}>
            <rect x={sheenX} y={330} width={200} height={950} fill="#ffffff" opacity={sheenO} stroke="none" />
          </g>
        </g>
        <Mitra fid={`f${u}`} x={780} h={400} k={k} talk={talkOf(f, dur)} />
        <g transform={`translate(690 930) scale(${exS})`}>
          <circle r={42} fill="#ffd400" stroke={INK} strokeWidth={7} />
          <Txt x={0} y={20} size={60} w={900}>!</Txt>
        </g>
        <Robot mood="think" x={880} y={660} s={0.5} />
      </Plate>
      <Band size={88}>AI se sirf sawaal</Band>
    </Canvas>
  );
};

// --- line 3: plan view of the desk, five question cards are dealt onto the sheet ------------------------------

const QzFiveDeal: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const cards = [0, 1, 2, 3, 4].map((k) => {
    const D = 12 + 12 * k;                                   // one card at a time (12 frames each)
    const p = projectile({x0: 860, y0: 480, x1: 540, y1: 540 + 115 * k, T: 12 / 30, h: 60})(Math.max(0, (f - D) / 30));
    return {k, D, p, rot: (k - 2) * 2.5 * p.u};
  });
  const label = f < 40 ? 'Is chapter par' : 'Paanch sawaal';   // hard swap, one chip at a time
  const labelSize = f < 40 ? 64 : 88;
  const talk = talkOf(f, dur);
  return (
    <Canvas>
      <defs>
        <clipPath id={`t${u}`}><rect x={80} y={1040} width={240} height={300} rx={26} /></clipPath>
      </defs>
      <Plate tint="#d9a66b" cid={`p${u}`}>
        {[330, 620, 900, 1180].map((y) => <rect key={y} x={60} y={y} width={960} height={8} fill="#c48b4f" stroke="none" />)}
        <Ink>
          <Paper x={260} y={400} w={560} h={820} margin={false} />
        </Ink>
        {cards.map(({k, D, p, rot}) => (f < D ? null : (
          <g key={k} transform={`translate(${p.x} ${p.y}) rotate(${rot})`}>
            <Ink><rect x={-150} y={-105} width={300} height={210} rx={22} fill="#ffffff" /></Ink>
            <rect x={-128} y={-83} width={256} height={166} rx={14} fill="none" stroke={TEAL} strokeWidth={6} />
            <Txt x={0} y={52} size={140} w={900} fill={TEAL}>?</Txt>
          </g>
        )))}
        {cards.map(({k, D, p}) => (f >= D && f < D + 12 ? <Hand key={`h${k}`} x={p.x} y={p.y - 110} /> : null))}
        {/* Mitra as a docked inset (head and shoulders in a rounded tile) */}
        <Ink><rect x={80} y={1040} width={240} height={300} rx={26} fill="#fdf6e3" /></Ink>
        <g clipPath={`url(#t${u})`}>
          <Mitra x={200} h={352} feet={1420} talk={talk} />
        </g>
      </Plate>
      <Band size={labelSize}>{label}</Band>
    </Canvas>
  );
};

// --- line 4: two panels, the same sheet. Left: teal hand writes in blue. Right: the lines get red ticks ------

const QzPenSplit: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const LY = [450, 560, 670];                                 // on the paper rules
  const start = (i: number) => 8 + 17 * i;
  const prog = (i: number) => lin(f, start(i), start(i) + 16);
  const act = [0, 1, 2].find((i) => f >= start(i) && f < start(i) + 16);
  const hand = act === undefined ? null : {x: 130 + 308 * prog(act), y: LY[act] - 40};
  const k = 0.6 + 0.4 * ease(f, 50, 66);                      // dim while the left panel writes, lit when ticks land
  const t1 = pop(f, 58);
  const t2 = pop(f, 66);
  const label = f < 52 ? 'Pehle jawab likhiye' : 'Phir AI check';   // hard swap
  const labelSize = f < 52 ? 76 : 88;
  return (
    <Canvas>
      <defs><Dim id={`f${u}`} k={k} /></defs>
      <Plate tint="#eef8f1" cid={`p${u}`}>
        <Ink>
          <Paper x={80} y={340} w={420} h={660} gap={110} margin={false} />
          <Paper x={580} y={340} w={420} h={660} gap={110} margin={false} />
        </Ink>
        {LY.map((y, i) => <Pen key={`l${i}`} x0={130} y={y} n={11} p={prog(i)} />)}
        {LY.map((y, i) => <Pen key={`r${i}`} x0={630} y={y} n={11} p={1} />)}
        <Tick x={955} y={LY[0]} r={34} on={t1} color={RED} />
        <Tick x={955} y={LY[1]} r={34} on={t2} color={RED} />
        {hand && <Hand x={hand.x} y={hand.y} rot={-25} />}
        <Robot mood="stern" x={930} y={1240} s={0.6} />
        <line x1={1002} y1={1078} x2={984} y2={1138} stroke={RED} strokeWidth={16} strokeLinecap="round" />
        <Mitra fid={`f${u}`} x={230} h={310} feet={1350} k={k} talk={talkOf(f, dur)} />
      </Plate>
      <Band size={labelSize}>{label}</Band>
    </Canvas>
  );
};

// --- line 5: circle the wrong line in red, an arrow flies to the next page --------------------------------------

const QzWrongNext: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const LY = [470, 580, 690];
  const cx = 300, cy = 580, rx = 190, ry = 62;               // ring around the second line
  const ring = `M${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy}`;
  const A = projectile({x0: 520, y0: 580, x1: 850, y1: 900, T: 20 / 30, h: 120});
  const tA = Math.max(0, (f - 32) / 30);
  const pa = A(tA);
  const pb = A(Math.max(0, tA - 0.03));
  const ang = (Math.atan2(pa.y - pb.y, pa.x - pb.x) * 180) / Math.PI;
  const sq = squashStretch(f, 52, fps);                       // the next page gives a small squash when hit
  const k = 1 - 0.4 * (ease(f, 16, 22) - ease(f, 52, 58));    // Mitra dims on "galti", lit again when the arrow lands
  return (
    <Canvas>
      <defs><Dim id={`f${u}`} k={k} /></defs>
      <Plate tint="#fff4e6" cid={`p${u}`}>
        <Ink>
          <Paper x={90} y={340} w={610} h={810} gap={110} />
        </Ink>
        {LY.map((y, i) => <Pen key={`l${i}`} x0={150} y={y} n={9} p={lin(f, 4 + 8 * i, 18 + 8 * i)} />)}
        <path d={ring} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lin(f, 14, 30)}
          fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" />
        {f >= 32 && f < 52 && (
          <g transform={`translate(${pa.x} ${pa.y}) rotate(${ang})`}>
            <line x1={-70} y1={0} x2={0} y2={0} stroke={RED} strokeWidth={16} strokeLinecap="round" />
            <path d="M0 -26 L 34 0 L 0 26 Z" fill={RED} />
          </g>
        )}
        <g transform={squashAbout(sq.sx, sq.sy, 860, 1200)}>
          <Ink>
            <Paper x={730} y={820} w={260} h={380} gap={90} margin={false} />
          </Ink>
        </g>
        <Mitra fid={`f${u}`} x={210} h={380} k={k} talk={talkOf(f, dur)} />
      </Plate>
      <Band size={88}>Galti = agla page</Band>
    </Canvas>
  );
};

// --- line 6: the student's own blue ink covers the grey AI lines, a tick and sparkles on the key word ------

const QzOwnInk: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const push = 1 + 0.04 * ease(f, 0, dur);                    // slow push: the long hold keeps moving
  const scales = AI_W.map((_, i) => 1 - ease(f, 14 + 5 * i, 22 + 5 * i));   // grey bars erased one by one
  const k = 1.1;                                              // lit
  const tickS = pop(f, 56);
  return (
    <Canvas>
      <defs>
        <Dim id={`f${u}`} k={k} />
      </defs>
      <Plate tint="#fff8e1" cid={`p${u}`}>
        <g transform={`translate(540 790) scale(${push}) translate(-540 -790)`}>
          <Ink>
            <Paper x={140} y={340} w={800} h={900} />
            <AiLines x={140} w={800} scales={scales} />
          </Ink>
          {AI_W.map((_, i) => <Pen key={`b${i}`} x0={200} y={430 + 100 * i} n={20} p={lin(f, 6 + 5 * i, 18 + 5 * i)} />)}
        </g>
        <Tick x={915} y={362} r={40} on={tickS} color={GREEN} />
        <Sparkle x={800} y={960} at={58} s={60} />
        <Sparkle x={935} y={980} at={62} s={48} />
        <Mitra fid={`f${u}`} x={880} h={380} k={k} talk={talkOf(f, dur)} />
      </Plate>
      <Band size={76}>Aksar yaad rehti hai</Band>
    </Canvas>
  );
};

// --- line 7 (shared end card): a stack of checked sheets on the sunrise, one more drops in on "Kal" ------

const QzStackEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const s = pop(f, 30);                                       // the new sheet pops onto the stack on "Kal" (no flight: it stays clear of Subscribe)
  const sq = squashStretch(f, 34, fps);                       // small squash on landing
  const K = 0.66;                                             // v5: whole stack at 66% about its base (1340). Top sheet peak (pop overshoot + squash) stays ~49 px under the chip (chip bottom 895); rest top ~999
  return (
    <>
      <EndCard />
      <Canvas>
        <defs><Dim id={`f${u}`} k={1} /></defs>
        <g transform={`translate(540 1340) scale(${K}) translate(-540 -1340)`}>
          {[0, 1, 2, 3].map((k) => <StackSheet key={k} cx={540} bottom={1340 - 24 * k} rot={k % 2 ? 2 : -2} />)}
          <g transform={`translate(540 1244) scale(${s}) ${squashAbout(sq.sx, sq.sy, 0, 0)}`}>
            <StackSheet cx={0} bottom={0} rot={0} />
          </g>
        </g>
        <Sparkle x={690} y={975} at={34} s={39} />
        <Mitra fid={`f${u}`} x={200} h={380} talk={talkOf(f, dur)} />
      </Canvas>
    </>
  );
};

export const QZ_V2_CARDS: Record<string, React.FC<P>> = {
  qz_answer_sheet: QzAnswerSheet,
  qz_read_tick: QzReadTick,
  qz_flip_question: QzFlipQuestion,
  qz_five_deal: QzFiveDeal,
  qz_pen_split: QzPenSplit,
  qz_wrong_next: QzWrongNext,
  qz_own_ink: QzOwnInk,
  qz_stack_end: QzStackEnd,
};
