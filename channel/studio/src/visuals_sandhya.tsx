// Chhath day 3, Sandhya Arghya (video 37): the setting sun at the ghat, not the sunrise.
// Plan: scripts/visuals/37-chhath-sandhya-arghya/visual-plan.json and concepts.md.
// Persistent object: THE GHAT STAIRS (GhatStairs): seven stone bands from the top of the stage down to the
// water line. The PALE SUNRISE (faded disc, ink X) is the myth at the top; the DUSK SUN sits on the water
// line (the truth). Stage 960 x 1140 at x 60, y 240 (same frame as visuals_chhath.tsx).
// Frame 0 (line 0) is fully drawn: Stage reads InstantCtx (features.frame0).
// Date pill: one constant, CS37_DATE. A date change = edit this constant AND the script's say/cap (scripter).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Person} from './cast';
import {ImpactRing} from './kit';
import {InstantCtx, Txt, pop} from './vkit';

type P = {dur: number; show: Show};

export const CS37_DATE = '15 Nov';

const INK = '#14182a';
const W = 960;
const H = 1140;
const WL = 860; // water line y (stage coordinates)
const GOLD = '#FFD400';
const WATER = '#7fc8e8';
const STEP = '#d9c4a0';
const BAMBOO = '#c9a35b';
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

// Mitra, the narrator, drawn inside the stage. (x, y) = the point between the feet; s = scale.
const Mitra: React.FC<{x: number; y: number; s: number; talk?: number; bob?: number; wave?: boolean}> = ({
  x, y, s, talk = 0, bob = 0, wave = false,
}) => (
  <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
    <Person look={CAST.narrator} talk={talk} wave={wave} enterDelay={-60} />
  </g>
);

// Text on a cream band (kept readable over the stairs).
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

// The one date pill of this video. Text from CS37_DATE only.
const DatePill: React.FC<{cx: number; y: number; s?: number}> = ({cx, y, s = 1}) => (
  <Chip x={cx - 130} y={y} w={260} h={72} size={56} s={s}>{CS37_DATE}</Chip>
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

// The ghat stairs: seven stone bands from `top` down to `bottom` (the water line).
const GhatStairs: React.FC<{top?: number; bottom?: number}> = ({top = 0, bottom = WL}) => {
  const n = 7;
  const bh = (bottom - top) / n;
  return (
    <g>
      {Array.from({length: n}).map((_, k) => (
        <rect key={k} x={0} y={top + k * bh} width={W} height={bh + 2} fill={STEP} stroke={INK} strokeWidth={6} />
      ))}
    </g>
  );
};

// The pale sunrise (the myth): faded disc with an ink X. `x` = show the X.
const PaleSunrise: React.FC<{cx: number; cy: number; r?: number; xo?: number}> = ({cx, cy, r = 95, xo = 1}) => {
  const d = r * 0.55;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#f6e7c1" stroke={INK} strokeWidth={6} />
      <g opacity={xo}>
        <line x1={cx - d} y1={cy - d} x2={cx + d} y2={cy + d} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <line x1={cx + d} y1={cy - d} x2={cx - d} y2={cy + d} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      </g>
    </g>
  );
};

// The dusk sun (the truth): gold disc with six rays on the upper half. Drawn before Water so it sits on the line.
const DuskSun: React.FC<{cx: number; cy: number; r?: number; glow?: number}> = ({cx, cy, r = 120, glow = 0}) => (
  <g>
    {glow > 0 && <circle cx={cx} cy={cy} r={r * 1.6} fill={GOLD} opacity={0.35 * glow} />}
    <circle cx={cx} cy={cy} r={r} fill={GOLD} stroke={INK} strokeWidth={7} />
    {[-160, -125, -90, -55, -20].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return (
        <line key={deg} x1={cx + Math.cos(a) * (r + 18)} y1={cy + Math.sin(a) * (r + 18)}
          x2={cx + Math.cos(a) * (r + 56)} y2={cy + Math.sin(a) * (r + 56)} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      );
    })}
  </g>
);

// Bamboo tray (soop) with fruit, about 300 px wide at s = 1; (x, y) = the centre of the tray.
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

// Line 0: frame 0 premise. The stairs fill the stage; the pale sunrise at the top (myth), the dusk sun on the
// water line at the foot (truth); the question across the top. Everything drawn at t = 0.
const PremiseStairs: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#ffe9c7" len={dur} cam={[1, 1.06]}>
      <GhatStairs />
      <PaleSunrise cx={290} cy={400} r={95} />
      <DuskSun cx={680} cy={WL} r={120} />
      <Water />
      <Band y={110} h={120} size={96}>Sirf subah?</Band>
      <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f < HIT} />
    </Stage>
  );
};

// Line 1: transform. The pale sunrise shrinks into a thought bubble over the narrator (the claim). On the
// 'alag' beat the bubble pops (ring) and the dusk sun at the water line brightens (the cause is the claim).
const ThoughtSlide: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const u = eOut(seg(f, 6, Math.round(6 + 0.6 * fps)));
  const sx = lerp(290, 800, u);
  const sy = lerp(400, 640, u);
  const sr = lerp(95, 34, u);
  const bubble = popAt(f, 4) * (f < HIT ? 1 : 0);
  return (
    <Stage tint="#ffe9c7" len={dur} cam={[1, 1.03]}>
      <GhatStairs />
      <DuskSun cx={680} cy={WL} r={120} glow={seg(f, HIT, HIT + 12)} />
      <Water />
      <Band y={110} h={120} size={72}>Teesra din alag</Band>
      {f < HIT && (
        <g>
          <g transform={`translate(800 640) scale(${bubble}) translate(-800 -640)`}>
            <ellipse cx={800} cy={640} rx={150} ry={110} fill="#fff" stroke={INK} strokeWidth={6} />
            <circle cx={680} cy={790} r={18} fill="#fff" stroke={INK} strokeWidth={5} />
            <circle cx={650} cy={820} r={10} fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
          <PaleSunrise cx={sx} cy={sy} r={sr} />
        </g>
      )}
      <ImpactRing x={800} y={640} at={HIT} r={170} />
      <Mitra x={800} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// One tile of the split (MYTH or SACH). Content drawn in tile coordinates; `dx` shifts it sideways.
const MythTile: React.FC<{dx: number; dim: number; label: string}> = ({dx, dim, label}) => (
  <g transform={`translate(${dx} 0)`} opacity={1 - 0.5 * dim}>
    <rect x={40} y={260} width={420} height={500} rx={30} fill="#ffe3cc" stroke={INK} strokeWidth={7} />
    <Txt x={250} y={340} size={96}>{label}</Txt>
    <PaleSunrise cx={250} cy={500} r={100} xo={dim} />
    {[0, 1, 2].map((k) => (
      <rect key={k} x={40} y={640 + k * 40} width={420} height={40} fill={STEP} stroke={INK} strokeWidth={5} />
    ))}
  </g>
);
const SachTile: React.FC<{dx: number; lit: number; label: string}> = ({dx, lit, label}) => (
  <g transform={`translate(${dx} 0)`}>
    <rect x={500} y={260} width={420} height={500} rx={30} fill="#cfeeff" stroke={INK} strokeWidth={7} />
    <Txt x={710} y={340} size={96}>{label}</Txt>
    {[0, 1, 2].map((k) => (
      <rect key={k} x={500} y={640 + k * 40} width={420} height={40} fill={STEP} stroke={INK} strokeWidth={5} />
    ))}
    <DuskSun cx={710} cy={640} r={100} glow={lit} />
    <rect x={500} y={640} width={420} height={120} fill={WATER} />
  </g>
);

// Line 2: split. Two tiles slide in from the sides (eased); on 'sach' the SACH tile lights and MYTH dims with
// an ink X (cause then effect). The date line sits in the top band.
const MythSach: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const slide = eOut(seg(f, 0, Math.round(0.5 * fps)));
  const dim = seg(f, HIT, HIT + 10);
  return (
    <Stage tint="#f4f1e6" len={dur} cam={[1, 1.03]}>
      <Band y={110} h={120} size={56}>Din 3: Sandhya Arghya</Band>
      <MythTile dx={lerp(-460, 0, slide)} dim={dim} label="Myth" />
      <SachTile dx={lerp(460, 0, slide)} lit={dim} label="Sach" />
      <Mitra x={480} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 3: macro. The water edge: the dusk sun half-sunk on the water line, the stairs at the bottom, the bamboo
// soop held over the water. On 'doobte' the tray tilts toward the sun and a ring spreads on the water.
const SoopDusk: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const tilt = eOut(seg(f, HIT - 6, HIT + 20));
  return (
    <Stage tint="#ffd9a0" len={dur} cam={[1, 1.1]}>
      <rect x={0} y={0} width={W} height={WL} fill="#ffb38a" />
      <GhatStairs top={WL - 240} bottom={WL} />
      <DuskSun cx={480} cy={WL} r={230} />
      <Water />
      <Soop x={480} y={790} s={1.1} rot={-tilt * 8} />
      <ImpactRing x={480} y={WL} at={HIT} r={240} />
      <Band y={110} h={120} size={96}>Doobta suraj</Band>
      <Mitra x={110} y={1120} s={0.55} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 4: big word. 'Main din' in big text over the stairs at 30% opacity; the date pill (CS37_DATE) slides in
// on the beat. Narrator points up.
const DateMain: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  return (
    <Stage tint="#e9f4ff" len={dur} cam={[1, 1.04]}>
      <g opacity={0.3}>
        <GhatStairs />
        <Water />
      </g>
      <Txt x={W / 2} y={520} size={96}>Main din</Txt>
      <DatePill cx={W / 2} y={580} s={popAt(f, HIT)} />
      <Mitra x={800} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} wave={f >= HIT - 6} />
    </Stage>
  );
};

// Line 5: macro of the bottom ghat steps at about 1.6x (scaled about the water line). The narrator steps down one
// step on 'ghat'; two rings spread on the water.
const GhatSteps: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const step = eOut(seg(f, HIT - 6, HIT + Math.round(0.6 * fps)));
  return (
    <Stage tint="#e4f1ff" len={dur} cam={[1, 1.05]}>
      <g transform="translate(-288 -516) scale(1.6)">
        <GhatStairs />
        <Water />
      </g>
      <ImpactRing x={480} y={WL} at={HIT} r={200} />
      <ImpactRing x={480} y={WL} at={HIT + 8} r={140} />
      <Band y={110} h={120} size={72}>Ghat</Band>
      <Mitra x={300} y={lerp(560, 760, step)} s={0.55} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 6: diagram. The stairs, the dusk sun near the water line; three labels light in turn with pointers. On
// 'shaam' the sun sinks the last part to the water line (the cause of the time of day).
const ThreeLabels: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const sink = eOut(seg(f, HIT - 6, HIT + 18));
  const sunCy = lerp(WL - 40, WL, sink);
  const labels: {text: string; y: number; tx: number; ty: number}[] = [
    {text: 'Doobta suraj', y: 330, tx: 440, ty: sunCy - 40},
    {text: 'Ghat', y: 500, tx: 360, ty: 560},
    {text: 'Paani', y: 670, tx: 620, ty: 920},
  ];
  return (
    <Stage tint="#ffe9d0" len={dur} cam={[1, 1.03]}>
      <GhatStairs />
      <DuskSun cx={340} cy={sunCy} r={120} />
      <Water />
      {labels.map((l, k) => {
        const at = 6 + k * Math.round(0.4 * fps);
        const s = popAt(f, at);
        return (
          <g key={l.text}>
            <line x1={500} y1={l.y + 42} x2={l.tx} y2={l.ty} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={s} />
            <Chip x={500} y={l.y} w={420} h={84} size={56} s={s}>{l.text}</Chip>
          </g>
        );
      })}
      <Mitra x={110} y={1120} s={0.5} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
    </Stage>
  );
};

// Line 7: the dusk sun dips under the water line (the day ends); the stairs dim to 40%; the shared EndCard lands
// on top, unchanged (drawn outside the stage, as the endcard kind does).
const SunUnderEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.55);
  const down = eOut(seg(f, 6, Math.round(6 + 1.0 * fps)));
  const sunCy = lerp(WL, WL + 170, down);
  const dim = lerp(1, 0.4, eOut(seg(f, 0, Math.round(0.6 * fps))));
  return (
    <>
      <Stage tint="#ffe3b0" len={dur}>
        <g opacity={dim}>
          <GhatStairs />
        </g>
        <DuskSun cx={480} cy={sunCy} r={120} />
        <Water />
        <Mitra x={110} y={1120} s={0.6} talk={talkWave(f, 6, HIT + 12)} bob={nod(f, HIT, HIT + 24)} />
      </Stage>
      <EndCard />
    </>
  );
};

export const SANDHYA_CARDS: Record<string, React.FC<P>> = {
  cs_premise_stairs: PremiseStairs,
  cs_thought_slide: ThoughtSlide,
  cs_myth_sach: MythSach,
  cs_soop_dusk: SoopDusk,
  cs_date_main: DateMain,
  cs_ghat_steps: GhatSteps,
  cs_three_labels: ThreeLabels,
  cs_sun_under_end: SunUnderEnd,
};
