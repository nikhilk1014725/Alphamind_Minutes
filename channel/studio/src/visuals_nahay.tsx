// Chhath day 1, Nahay Khay (video 35): one quiet river morning, dip, carry water home, one simple meal.
// Plan: scripts/visuals/35-chhath-nahay-khay/visual-plan.json and concepts.md.
// Persistent object: THE BRASS LOTA (BrassLota, new drawing): one pot in every line. Its water level is the story
// meter: low at the river, filled (line 2), on the stove (line 3), the plate (line 4), lit as tile 2 (line 6).
// Stage 960 x 1140 at x 60, y 240 (same frame as visuals_sandhya.tsx). Frame 0 (line 0) is fully drawn: Stage reads
// InstantCtx (features.frame0).
// Date pill: one constant, CS35_DATE (calendar-site date, PRINCIPLES rule 6). A date change = edit this constant AND
// the script's say/cap (scripter).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Person} from './cast';
import {ImpactRing} from './kit';
import {InstantCtx, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

export const CS35_DATE = '13 Nov';

const INK = '#14182a';
const W = 960;
const H = 1140;
const WL = 860; // river line y (stage coordinates)
const WATER = '#7fc8e8';
const STEP = '#d9c4a0';
const BAMBOO = '#c9a35b';
const BRASS = '#d9a441';
const BRASS_HI = '#f3d27a';
const CREAM = '#fff4e0';
const GOLD = '#FFD400';
const SKY = '#ffe6c4';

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

// The big stage that holds each picture. `len` = line length in frames; `cam` = slow zoom over the line.
// Drawn fully at frame 0 when frame0 is on.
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

// The narrator, drawn inside the stage. (x, y) = the point between the feet; s = scale.
const Mitra: React.FC<{x: number; y: number; s: number; talk?: number; bob?: number; wave?: boolean}> = ({
  x, y, s, talk = 0, bob = 0, wave = false,
}) => (
  <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
    <Person look={CAST.narrator} talk={talk} wave={wave} enterDelay={-60} />
  </g>
);

// Text on a cream band (kept readable over the picture).
const Band: React.FC<{y: number; h: number; size: number; children: React.ReactNode}> = ({y, h, size, children}) => (
  <g>
    <rect x={40} y={y} width={W - 80} height={h} rx={28} fill={CREAM} stroke={INK} strokeWidth={6} />
    <Txt x={W / 2} y={y + h / 2 + size * 0.34} size={size}>{children}</Txt>
  </g>
);

// A small white pill with a label, scaled about its centre (0 = hidden).
const Chip: React.FC<{x: number; y: number; w: number; h: number; size: number; s?: number; children: React.ReactNode}> = ({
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

// The one date pill of this video. Text from CS35_DATE only.
const DatePill: React.FC<{cx: number; y: number; s?: number}> = ({cx, y, s = 1}) => (
  <Chip x={cx - 300} y={y} w={600} h={110} size={64} s={s}>{`${CS35_DATE}, Friday`}</Chip>
);

// River: a flat band from y to the bottom of the stage. Ripples drift with the frame count.
const Water: React.FC<{y?: number; color?: string; ripples?: boolean}> = ({y = WL, color = WATER, ripples = true}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={0} y={y} width={W} height={H + 200 - y} fill={color} />
      {ripples && [0, 1, 2].map((k) => {
        const dx = ((f * 1.2 + k * 110) % 220) - 30;
        return <path key={k} d={`M${dx} ${y + 50 + k * 60} q 28 -14 56 0 q 28 14 56 0`} stroke="#ffffffb0" strokeWidth={6} fill="none" />;
      })}
    </g>
  );
};

// Stone steps of the ghat: four bands from `top` down to `bottom`.
const Steps: React.FC<{top: number; bottom: number}> = ({top, bottom}) => {
  const n = 4;
  const bh = (bottom - top) / n;
  return (
    <g>
      {Array.from({length: n}).map((_, k) => (
        <rect key={k} x={0} y={top + k * bh} width={W} height={bh + 2} fill={STEP} stroke={INK} strokeWidth={6} />
      ))}
    </g>
  );
};

// Brass lota (the persistent object). Drawn in its own units: base centre at (0, 0), height 230.
// `level` 0..1 = water inside (the story meter). `id` must be unique per card (clip path name).
const LOTA_BODY = 'M -60 -230 L 60 -230 Q 62 -200 100 -150 Q 122 -110 112 -60 Q 102 -12 70 0 L -70 0 Q -102 -12 -112 -60 Q -122 -110 -100 -150 Q -62 -200 -60 -230 Z';
const BrassLota: React.FC<{x: number; y: number; s?: number; level?: number; id: string}> = ({x, y, s = 1, level = 0, id}) => {
  const wy = -220 * clamp01(level);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={id}><path d={LOTA_BODY} /></clipPath>
      </defs>
      <path d={LOTA_BODY} fill={BRASS} />
      <g clipPath={`url(#${id})`}>
        <rect x={-130} y={wy} width={260} height={-wy + 2} fill={WATER} />
      </g>
      {level > 0.02 && <ellipse cx={0} cy={wy} rx={92} ry={9} fill="#ffffffd0" stroke={INK} strokeWidth={4} />}
      <path d={LOTA_BODY} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -94 -160 Q -104 -110 -96 -70" stroke={BRASS_HI} strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect x={-72} y={-248} width={144} height={18} rx={9} fill={BRASS_HI} stroke={INK} strokeWidth={6} />
    </g>
  );
};

// Bamboo tray (soop) with fruit, side view, about 300 px wide at s = 1; (x, y) = the centre of the tray.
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

// A seated family member (plain clothes). (x, y) = the seat, the base of the body.
const Figure: React.FC<{x: number; y: number; s?: number; c: string}> = ({x, y, s = 1, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -58 0 Q -60 -90 0 -96 Q 60 -90 58 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={0} cy={-132} r={36} fill="#f2c9a0" stroke={INK} strokeWidth={6} />
    <path d="M -36 -132 Q -36 -172 0 -170 Q 36 -172 36 -132 Q 20 -150 0 -150 Q -20 -150 -36 -132 Z" fill="#2b2b2b" stroke={INK} strokeWidth={5} />
  </g>
);

// A bather, shoulders up, standing in the river (the water line covers the body below y).
const Bather: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <path d={`M ${x - 150} ${y + 200} Q ${x - 140} ${y - 70} ${x} ${y - 80} Q ${x + 140} ${y - 70} ${x + 150} ${y + 200} Z`}
      fill="#f2b45a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={x} cy={y - 150} r={60} fill="#f2c9a0" stroke={INK} strokeWidth={6} />
    <path d={`M ${x - 62} ${y - 150} Q ${x - 60} ${y - 214} ${x} ${y - 210} Q ${x + 60} ${y - 214} ${x + 62} ${y - 150} Q ${x + 30} ${y - 170} ${x} ${y - 168} Q ${x - 30} ${y - 170} ${x - 62} ${y - 150} Z`}
      fill="#2b2b2b" stroke={INK} strokeWidth={5} />
  </g>
);

// Steam wisps rising from (x, y) once `at` is reached. Wisps move with sines; they do not fade.
const Steam: React.FC<{x: number; y: number; at: number; h?: number}> = ({x, y, at, h = 160}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = f - at;
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const dx = Math.sin((t + k * 20) / 14) * 14;
        return (
          <path key={k} d={`M${x + (k - 1) * 40 + dx} ${y} q -18 ${-h * 0.25} 0 ${-h * 0.5} t 0 ${-h * 0.5}`}
            stroke="#7a8699" strokeOpacity={0.55} strokeWidth={8} fill="none" strokeLinecap="round" />
        );
      })}
    </g>
  );
};

// Line 0: frame 0 premise. The pale dawn river, the family on the ghat steps, the big lota and the soop at the
// front. Everything drawn at t = 0.
const PremiseRiver: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#ffe9d2" len={dur} cam={[1, 1.05]}>
      <rect x={0} y={0} width={W} height={WL} fill={SKY} />
      <circle cx={480} cy={WL} r={160} fill="#ffe08a" opacity={0.7} />
      <Steps top={600} bottom={WL} />
      <rect x={0} y={560} width={W} height={70} fill="#ffffff" opacity={0.45} />
      <Figure x={380} y={690} c="#e76f51" />
      <Figure x={530} y={690} c="#2a9d8f" />
      <Figure x={680} y={690} c="#f4a261" />
      <Figure x={600} y={800} s={0.55} c="#8ac926" />
      <Water />
      <BrassLota x={190} y={880} s={1.25} level={0.12} id="nk35-lota-0" />
      <Soop x={790} y={760} s={0.9} />
      <Band y={110} h={120} size={96}>Pehli subah</Band>
      <Mitra x={830} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 1: macro. A bather shoulders-up in the pale water; the low sun sits on the water line behind. On the
// 'dubki' beat two rings spread from the water line (the cause is the dip).
const Dubki: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#cdeefa" len={dur} cam={[1, 1.12]}>
      <rect x={0} y={0} width={W} height={640} fill={SKY} />
      <circle cx={480} cy={640} r={150} fill="#ffe08a" opacity={0.85} />
      <Bather x={480} y={640} />
      <Water y={640} />
      <ImpactRing x={480} y={640} at={HIT} r={190} />
      <ImpactRing x={480} y={640} at={HIT + 8} r={120} />
      <Band y={110} h={120} size={96}>Dubki</Band>
      <Mitra x={130} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 2: transform. The lota stands in the shallows; its water level rises on the 'paani' beat (cause), and three
// drops fall from the mouth back to the river (effect). Frame ring at the water line.
const LotaFill: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const level = 0.15 + 0.7 * eOut(seg(f, 6, HIT + Math.round(0.4 * fps)));
  const u = eOut(seg(f, HIT, HIT + 22));
  const o = 1 - seg(f, HIT + 16, HIT + 24);
  return (
    <Stage tint="#e6f7ff" len={dur} cam={[1, 1.04]}>
      <rect x={0} y={0} width={W} height={WL} fill={SKY} />
      <circle cx={820} cy={WL} r={110} fill="#ffe08a" opacity={0.7} />
      <Water />
      <BrassLota x={480} y={900} s={1.5} level={level} id="nk35-lota-2" />
      {[-40, 0, 40].map((dx) => (
        <circle key={dx} cx={480 + dx} cy={lerp(560, 840, u)} r={11} fill={WATER} stroke={INK} strokeWidth={4} opacity={o} />
      ))}
      <ImpactRing x={480} y={WL} at={HIT} r={150} />
      <Band y={110} h={120} size={96}>Paani bharo</Band>
      <Mitra x={830} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 3: plan view (overhead). The kitchen floor in tiles, the clay stove with the lota on it (plan view), the flame
// lights on the beat and steam rises. The soop sits at the right in plan view.
const KitchenPlan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const flame = popAt(f, HIT);
  const mouths: [number, number][] = [[210, 520], [470, 520], [340, 700]];
  return (
    <Stage tint="#fff1dc" len={dur} cam={[1, 1.04]}>
      {Array.from({length: 7}).map((_, k) => (
        <rect key={`v${k}`} x={k * 160} y={0} width={160} height={H} fill="none" stroke="#e4c9a0" strokeWidth={5} />
      ))}
      {Array.from({length: 8}).map((_, k) => (
        <rect key={`h${k}`} x={0} y={k * 160} width={W} height={160} fill="none" stroke="#e4c9a0" strokeWidth={5} />
      ))}
      <circle cx={340} cy={610} r={185} fill="#c8703a" stroke={INK} strokeWidth={7} />
      {mouths.map(([mx, my], k) => (
        <circle key={k} cx={mx} cy={my} r={26} fill="#ff8c42" stroke={INK} strokeWidth={4} opacity={flame} />
      ))}
      {/* the lota, plan view: brass rim, water inside */}
      <circle cx={340} cy={610} r={108} fill={BRASS} stroke={INK} strokeWidth={7} />
      <circle cx={340} cy={610} r={84} fill={WATER} stroke={INK} strokeWidth={4} />
      <circle cx={340} cy={610} r={108} fill="none" stroke={BRASS_HI} strokeWidth={6} opacity={0.6} />
      <Steam x={340} y={440} at={HIT} />
      {/* the soop, plan view */}
      <ellipse cx={740} cy={640} rx={160} ry={110} fill={BAMBOO} stroke={INK} strokeWidth={7} />
      <ellipse cx={740} cy={640} rx={128} ry={80} fill="#e2c383" stroke={INK} strokeWidth={4} />
      <circle cx={700} cy={620} r={24} fill="#e76f51" stroke={INK} strokeWidth={5} />
      <circle cx={770} cy={660} r={22} fill="#8ac926" stroke={INK} strokeWidth={5} />
      <Band y={110} h={120} size={96}>Isi paani se</Band>
      <Mitra x={480} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 4: macro. One steel plate of rice and dal on a clean cloth; the empty lota behind. A ring on the 'saada' beat.
const PlateMacro: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#fff7e6" len={dur} cam={[1, 1.06]}>
      <BrassLota x={800} y={600} s={0.6} level={0} id="nk35-lota-4" />
      <path d="M0 560 Q 240 530 480 560 T 960 560 L960 1140 L0 1140 Z" fill="#efd9b6" stroke={INK} strokeWidth={6} />
      <circle cx={460} cy={720} r={290} fill="#dfe6ec" stroke={INK} strokeWidth={7} />
      <circle cx={460} cy={720} r={230} fill="#eef2f5" stroke={INK} strokeWidth={5} />
      <ellipse cx={530} cy={760} rx={110} ry={70} fill="#e8b84a" stroke={INK} strokeWidth={6} />
      <ellipse cx={400} cy={690} rx={120} ry={80} fill="#fffdf0" stroke={INK} strokeWidth={6} />
      {[[360, 670], [400, 650], [440, 680], [380, 710], [420, 715]].map(([gx, gy], k) => (
        <ellipse key={k} cx={gx} cy={gy} rx={9} ry={5} fill={INK} opacity={0.35} />
      ))}
      <Steam x={460} y={420} at={HIT} />
      <ImpactRing x={460} y={720} at={HIT} r={260} />
      <Band y={110} h={120} size={96}>Ek bhojan</Band>
      <Mitra x={150} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 5: big word. 'Din 1' in huge type over a river strip and a faint lota; the date pill (CS35_DATE) pops in
// on the beat. Narrator points up.
const Din1: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#e9f4ff" len={dur} cam={[1, 1.04]}>
      <rect x={0} y={0} width={W} height={WL} fill="#f3f8ff" />
      <g opacity={0.25}>
        <BrassLota x={480} y={960} s={1.6} level={0.8} id="nk35-lota-5" />
      </g>
      <Water y={900} />
      <Txt x={W / 2} y={400} size={150}>Din 1</Txt>
      <Txt x={W / 2} y={520} size={64}>Nahay Khay</Txt>
      <DatePill cx={W / 2} y={600} s={popAt(f, HIT)} />
      <Mitra x={800} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 6} />
    </Stage>
  );
};

// One icon tile of the three-tile diagram. `lit` 0..1: unlit tiles sit at 45% opacity.
const IconTile: React.FC<{x0: number; lit: number; label: string; children: React.ReactNode}> = ({x0, lit, label, children}) => (
  <g opacity={0.45 + 0.55 * lit}>
    <rect x={x0} y={330} width={260} height={420} rx={30} fill="#ffffff" stroke={INK} strokeWidth={7} />
    <rect x={x0} y={330} width={260} height={420} rx={30} fill={GOLD} opacity={0.35 * lit} />
    {children}
    <Txt x={x0 + 130} y={720} size={56}>{label}</Txt>
  </g>
);

// Line 6: diagram. Three tiles light one by one on their words: dip (nahana), lota (paani), plate (bhojan).
const ThreeTiles: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const at = [6, 6 + Math.round(0.35 * fps), HIT];
  const lit = at.map((a) => seg(f, a, a + 8));
  const tx = [40, 350, 660];
  return (
    <Stage tint="#f3f8ec" len={dur} cam={[1, 1.03]}>
      <Txt x={W / 2} y={190} size={96}>Matlab</Txt>
      <IconTile x0={tx[0]} lit={lit[0]} label="Nahana">
        <circle cx={tx[0] + 130} cy={480} r={44} fill="#f2c9a0" stroke={INK} strokeWidth={6} />
        <path d={`M ${tx[0] + 50} 620 Q ${tx[0] + 60} 540 ${tx[0] + 130} 530 Q ${tx[0] + 200} 540 ${tx[0] + 210} 620 Z`}
          fill="#f2b45a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x={tx[0] + 20} y={620} width={220} height={60} rx={14} fill={WATER} stroke={INK} strokeWidth={5} />
      </IconTile>
      <IconTile x0={tx[1]} lit={lit[1]} label="Paani">
        <BrassLota x={tx[1] + 130} y={640} s={0.6} level={0.8} id="nk35-lota-t1" />
      </IconTile>
      <IconTile x0={tx[2]} lit={lit[2]} label="Bhojan">
        <circle cx={tx[2] + 130} cy={520} r={100} fill="#dfe6ec" stroke={INK} strokeWidth={6} />
        <ellipse cx={tx[2] + 130} cy={520} rx={62} ry={44} fill="#fffdf0" stroke={INK} strokeWidth={5} />
        <ellipse cx={tx[2] + 150} cy={550} rx={34} ry={22} fill="#e8b84a" stroke={INK} strokeWidth={4} />
      </IconTile>
      <Mitra x={480} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// A small day tile for the closing row. `lit` 0..1 adds a gold glow.
const DayTile: React.FC<{x: number; y: number; lit: number}> = ({x, y, lit}) => (
  <g>
    <rect x={x} y={y} width={150} height={150} rx={30} fill="#ffffff" stroke={INK} strokeWidth={6} />
    <rect x={x} y={y} width={150} height={150} rx={30} fill={GOLD} opacity={0.6 * lit} />
    <circle cx={x + 75} cy={y + 75} r={30} fill={GOLD} stroke={INK} strokeWidth={5} opacity={0.4 + 0.6 * lit} />
  </g>
);

// Line 7: the four day tiles in a row over the dawn river, the first one glowing. The shared EndCard lands on top,
// unchanged (drawn outside the stage, as the endcard kind does).
const DayEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const glow = eOut(seg(f, 6, 6 + Math.round(0.5 * fps)));
  return (
    <>
      <Stage tint="#e6f5ff" len={dur}>
        <rect x={0} y={0} width={W} height={WL} fill={SKY} />
        <circle cx={480} cy={WL} r={150} fill="#ffe08a" opacity={0.7} />
        <Water />
        {[0, 1, 2, 3].map((k) => (
          <DayTile key={k} x={120 + k * 200} y={460} lit={k === 0 ? glow : 0} />
        ))}
        <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
      </Stage>
      <EndCard />
    </>
  );
};

export const NAHAY_CARDS: Record<string, React.FC<P>> = {
  nk_premise_river: PremiseRiver,
  nk_dubki_macro: Dubki,
  nk_lota_fill: LotaFill,
  nk_kitchen_plan: KitchenPlan,
  nk_plate_macro: PlateMacro,
  nk_din1_big: Din1,
  nk_three_tiles: ThreeTiles,
  nk_day_tiles_end: DayEnd,
};
