// Example cards for video 29 (Surpanakha's anger and its cost, Ramayan Aranya Kanda; Epic stories lane).
// Plan: scripts/visuals/29-surpanakha-panchavati/visual-plan.json and concepts.md. Kinds rm_* only.
// Persistent object: THE ROUTE MAP (Panchavati hut, Janasthan, Lanka; one gold dotted line). Full map on lines 0 and 8;
// a strip across the top on lines 1 to 7; a wider band on line 5.
// Stage: 960 x 1140 at x 60, y 240 (as visuals_birsa2.tsx). Mitra (CAST.narrator) is drawn inside the stage; these lines use cast: [].
// Frame 0 (line 0) is fully drawn (InstantCtx): the map, the hut and the gold dot are there at progress 0.
// Looks: Ram, Lakshman, Sita calm and human (no halo); Surpanakha dignified, plain clothes, no mocking mood.
// Khara's band and the fourteen are plain ink silhouettes (no faces). Ravan is seated behind a throne front, one helmet shape.
// No blood, no wounds: the sword cut is off-screen (only a flash at the edge). Sita is never pointed at.
// Roman Hinglish on every card text. Numbers on cards: none (the words "Chaudah", "Chaudah hazaar" are in the script).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Show} from './visuals';
import {EndCard} from './visuals';
import {CAST, Person} from './cast';
import type {Look} from './cast';
import {Eyes} from './kit';
import type {EyeMood} from './kit';
import {InstantCtx, Txt} from './vkit';

type P = {dur: number; show: Show};

const W = 960;
const H = 1140;
const INK = '#14182a';
const GOLD = '#ffb703';
const GROUND_Y = 900;
const SIL = '#2b2f44';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const eOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 3);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// Figures. Ram, Lakshman, Sita, Surpanakha and Ravan use the channel's Person rig with their own clothes.
const LOOK: Record<string, Look> = {
  ram: {skin: '#9a6a46', top: '#e9a23b', bottom: '#e9a23b', hair: '#141414', style: 'short', long: true},
  lakshman: {skin: '#a86f4c', top: '#3d5a80', bottom: '#3d5a80', hair: '#141414', style: 'short', long: true},
  sita: {skin: '#c68863', top: '#e76f51', bottom: '#e76f51', hair: '#141414', style: 'bun', long: true, sash: '#f4d35e'},
  surpanakha: {skin: '#8a5a3c', top: '#6a4c93', bottom: '#6a4c93', hair: '#141414', style: 'swept', long: true, sash: '#f4a261'},
  ravan: {skin: '#5c4033', top: '#264653', bottom: '#264653', hair: '#1a1a1a', style: 'helmet', long: true},
};

// The stage that holds each picture. Drawn fully at frame 0 when frame0 is on.
// cam: 'push' (slow zoom), 'punch' (one small hit at `hit`), 'drift' (slow side sway), 'none'.
const Stage: React.FC<{tint: string; dur: number; cam?: 'push' | 'punch' | 'drift' | 'none'; hit?: number; children: React.ReactNode}> = ({
  tint, dur, cam = 'none', hit = 0, children,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 16, stiffness: 170}});
  let k = 1;
  let dx = 0;
  if (cam === 'push') k = 1 + 0.05 * (f / Math.max(1, dur));
  if (cam === 'punch') k = 1 + 0.06 * Math.max(0, 1 - Math.abs(f - hit) / 10);
  if (cam === 'drift') dx = 10 * Math.sin((Math.PI * f) / Math.max(1, dur));
  return (
    <div style={{
      position: 'absolute', left: 60, top: 240, width: W, height: H, transform: `scale(${s})`,
      borderRadius: 44, background: tint, boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={H}>
        <g transform={`translate(${W / 2 + dx} ${H / 2}) scale(${k}) translate(${-W / 2} ${-H / 2})`}>{children}</g>
      </svg>
    </div>
  );
};

// Mitra, the narrator, docked bottom-left. (x, y) = the point between the feet.
const Mitra: React.FC<{x: number; y: number; s: number; wave?: boolean}> = ({x, y, s, wave = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Person look={CAST.narrator} enterDelay={-60} wave={wave} />
  </g>
);

// A Person figure with feet at (x, y). sq = squash [sx, sy] about the feet. lean in degrees.
const Fig: React.FC<{look: Look; x: number; y: number; s: number; flip?: boolean; wave?: boolean; talk?: number; lean?: number; sq?: [number, number]}> = ({
  look, x, y, s, flip = false, wave = false, talk = 0, lean = 0, sq = [1, 1],
}) => (
  <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s * sq[0]} ${s * sq[1]})`}>
    <Person look={look} enterDelay={-60} flip={flip} wave={wave} talk={talk} />
  </g>
);

// A plain ink silhouette, feet at (x, y), about 210 px tall at s = 1. arm = right arm angle in degrees (-160 is raised).
const Sil: React.FC<{x: number; y: number; s?: number; rot?: number; arm?: number; fill?: string}> = ({
  x, y, s = 1, rot = 0, arm = -20, fill = SIL,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-30} y={-80} width={24} height={80} rx={10} fill={fill} />
    <rect x={6} y={-80} width={24} height={80} rx={10} fill={fill} />
    <rect x={-40} y={-170} width={80} height={104} rx={26} fill={fill} />
    <rect x={-54} y={-162} width={16} height={86} rx={8} fill={fill} />
    <g transform={`rotate(${arm} 44 -158)`}>
      <rect x={36} y={-162} width={16} height={92} rx={8} fill={fill} />
    </g>
    <circle cx={0} cy={-206} r={26} fill={fill} />
  </g>
);

// Khara: sitting on a stone at (x, y), the seat line. arm raised when he gives the order.
const SeatedSil: React.FC<{x: number; y: number; arm?: number}> = ({x, y, arm = -20}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={110} ry={30} fill="#8c8576" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-44} width={160} height={36} rx={14} fill="#1d2035" />
    <rect x={-40} y={-150} width={80} height={110} rx={26} fill="#1d2035" />
    <rect x={-54} y={-140} width={16} height={84} rx={8} fill="#1d2035" />
    <g transform={`rotate(${arm} 44 -136)`}>
      <rect x={36} y={-140} width={16} height={92} rx={8} fill="#1d2035" />
    </g>
    <circle cx={0} cy={-184} r={26} fill="#1d2035" />
  </g>
);

// Trees at the edges of the clearing. sway moves the canopy sideways (the leaves shake).
const Tree: React.FC<{x: number; s?: number; sway?: number}> = ({x, s = 1, sway = 0}) => (
  <g transform={`translate(${x + sway} ${GROUND_Y}) scale(${s})`}>
    <rect x={-18} y={-260} width={36} height={260} rx={12} fill="#6b4f36" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-300} r={110} fill="#5f8f6a" stroke={INK} strokeWidth={6} />
  </g>
);

// The leaf hut. (x, y) = the middle of the floor line. 300 px wide at s = 1, 255 px tall. lamp = gold lamp on the wall.
const Hut: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-130} width={220} height={130} fill="#c8a06a" stroke={INK} strokeWidth={7} />
    <path d="M-150 -120 L0 -255 L150 -120 Z" fill="#7cae6a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-34} y={-80} width={68} height={80} rx={6} fill="#5a3d24" stroke={INK} strokeWidth={6} />
    <circle cx={-80} cy={-96} r={16} fill={GOLD} stroke={INK} strokeWidth={5} />
  </g>
);

// The clearing: light green sky, earth floor.
const Clearing: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#e4efd0" />
    <rect y={GROUND_Y} width={W} height={H - GROUND_Y} fill="#d9c39a" />
  </g>
);

// ---- The route map (lines 0 and 8) ----
const HUT_AT: [number, number] = [250, 560];
const JAN_AT: [number, number] = [470, 780];
const LANKA_AT: [number, number] = [790, 975];
const ROUTE = `M${HUT_AT[0]} ${HUT_AT[1]} L${JAN_AT[0]} ${JAN_AT[1]} L${LANKA_AT[0]} ${LANKA_AT[1]}`;
const SEG1 = Math.hypot(JAN_AT[0] - HUT_AT[0], JAN_AT[1] - HUT_AT[1]);
const SEG2 = Math.hypot(LANKA_AT[0] - JAN_AT[0], LANKA_AT[1] - JAN_AT[1]);
const ROUTE_LEN = SEG1 + SEG2;

// Point on the route after a share u (0 = hut, 1 = Lanka).
const alongRoute = (u: number): [number, number] => {
  const d = clamp01(u) * ROUTE_LEN;
  if (d <= SEG1) {
    const t = d / SEG1;
    return [lerp(HUT_AT[0], JAN_AT[0], t), lerp(HUT_AT[1], JAN_AT[1], t)];
  }
  const t = (d - SEG1) / SEG2;
  return [lerp(JAN_AT[0], LANKA_AT[0], t), lerp(JAN_AT[1], LANKA_AT[1], t)];
};

const MapBase: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#eef3e3" />
    <path d="M600 1140 L600 880 Q 650 850 700 880 T 800 880 T 900 880 T 960 870 L960 1140 Z" fill="#9fd3e6" stroke={INK} strokeWidth={6} />
    <ellipse cx={120} cy={330} rx={130} ry={70} fill="#9cc49a" stroke={INK} strokeWidth={5} />
    <ellipse cx={250} cy={300} rx={110} ry={56} fill="#9cc49a" stroke={INK} strokeWidth={5} />
    <ellipse cx={70} cy={470} rx={90} ry={56} fill="#9cc49a" stroke={INK} strokeWidth={5} />
    <ellipse cx={LANKA_AT[0]} cy={LANKA_AT[1]} rx={120} ry={46} fill="#dcc690" stroke={INK} strokeWidth={6} />
    <rect x={LANKA_AT[0] - 50} y={LANKA_AT[1] - 60} width={100} height={70} fill="#8d6b4a" stroke={INK} strokeWidth={6} />
    <Hut x={HUT_AT[0]} y={HUT_AT[1]} s={0.9} />
  </g>
);

const Route: React.FC<{glow?: number}> = ({glow = 0}) => (
  <g>
    <path d={ROUTE} fill="none" stroke={INK} strokeWidth={6} opacity={0.35} />
    <path d={ROUTE} fill="none" stroke={GOLD} strokeWidth={12} strokeDasharray="22 16" />
    {glow > 0 && (
      <path d={ROUTE} fill="none" stroke={GOLD} strokeWidth={30} opacity={0.45}
        strokeDasharray={`${ROUTE_LEN * glow} ${ROUTE_LEN * 2}`} />
    )}
  </g>
);

const Places: React.FC<{hutDim?: number}> = ({hutDim = 1}) => (
  <g>
    <circle cx={HUT_AT[0]} cy={HUT_AT[1]} r={18} fill="#fff" stroke={INK} strokeWidth={6} opacity={hutDim} />
    <circle cx={JAN_AT[0]} cy={JAN_AT[1]} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={LANKA_AT[0]} cy={LANKA_AT[1]} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
    <Txt x={HUT_AT[0]} y={625} size={40}>Panchavati</Txt>
    <Txt x={JAN_AT[0] + 30} y={JAN_AT[1] + 12} size={40} anchor="start">Janasthan</Txt>
    <Txt x={LANKA_AT[0]} y={1050} size={40}>Lanka</Txt>
  </g>
);

// Line 0: the cover. The gold dot starts on the hut and travels to Lanka on the word "door".
const RouteMap: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const a = Math.round(dur * 0.3);
  const b = Math.round(dur * 0.85);
  const [px, py] = alongRoute(eOut(seg(f, a, b)));
  return (
    <Stage tint="#eef3e3" dur={dur} cam="drift">
      <MapBase />
      <Route />
      <Places />
      <Txt x={W / 2} y={150} size={64}>Ek gussa, kitni door?</Txt>
      <circle cx={px} cy={py} r={20} fill={GOLD} stroke={INK} strokeWidth={6} />
      <Mitra x={130} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 8: the same map at its end state. The route glows from the hut to Lanka (the cause); the hut dot dims on "chukayi" (the effect).
const RouteEnd: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const glow = eOut(seg(f, Math.round(dur * 0.15), Math.round(dur * 0.6)));
  const dim = 1 - 0.7 * eOut(seg(f, Math.round(dur * 0.55), Math.round(dur * 0.55) + 12));
  return (
    <Stage tint="#eef3e3" dur={dur} cam="push">
      <MapBase />
      <Route glow={glow} />
      <Places hutDim={dim} />
      <circle cx={LANKA_AT[0]} cy={LANKA_AT[1]} r={20} fill={GOLD} stroke={INK} strokeWidth={6} />
      <Txt x={W / 2} y={120} size={52}>Mere hisaab se</Txt>
      <Txt x={W / 2} y={190} size={52}>Keemat usne khud chukayi</Txt>
      <Mitra x={130} y={1100} s={0.4} />
    </Stage>
  );
};

// Route strip across the top (lines 1 to 7). lit = index of the current place, -1 for none.
const PLACES = ['Panchavati', 'Janasthan', 'Lanka'];
const PLACE_X = [200, 480, 760];
const Strip: React.FC<{lit: number}> = ({lit}) => (
  <g>
    <line x1={PLACE_X[0]} y1={236} x2={PLACE_X[2]} y2={236} stroke={INK} strokeWidth={6} strokeDasharray="18 14" opacity={0.5} />
    {PLACES.map((name, i) => (
      <g key={name}>
        <circle cx={PLACE_X[i]} cy={236} r={i === lit ? 24 : 16} fill={i === lit ? GOLD : '#fff'} stroke={INK} strokeWidth={6} />
        <Txt x={PLACE_X[i]} y={300} size={40} fill={i === lit ? INK : '#6b7288'}>{name}</Txt>
      </g>
    ))}
  </g>
);

// Line 1: Surpanakha walks from the left to Ram at the hut and stops; her palm opens toward him on "maangi".
const HutWalk: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const a = Math.round(dur * 0.08);
  const b = Math.round(dur * 0.5);
  const HIT = Math.round(dur * 0.6);
  const x = lerp(-80, 520, eOut(seg(f, a, b)));
  const bob = f < b ? 5 * Math.abs(Math.sin(f * 0.45)) : 0;
  return (
    <Stage tint="#e4efd0" dur={dur} cam="push">
      <Clearing />
      <Tree x={60} s={1.3} />
      <Tree x={900} s={1.2} />
      <Hut x={690} y={GROUND_Y} />
      <Strip lit={0} />
      <Txt x={W / 2} y={150} size={60}>Seedha shaadi maangi</Txt>
      <Fig look={LOOK.surpanakha} x={x} y={GROUND_Y - bob} s={0.7} wave={f >= HIT} />
      <Fig look={LOOK.ram} x={740} y={GROUND_Y} s={0.66} />
      <Mitra x={130} y={1100} s={0.4} />
    </Stage>
  );
};

// A calm human face: head, hair, eyes, a small smile (or a flat mouth). tilt rotates the head.
const FaceHead: React.FC<{x: number; y: number; skin: string; hair: string; shirt: string; tilt?: number; smile?: number; mood?: EyeMood; seed: number}> = ({
  x, y, skin, hair, shirt, tilt = 0, smile = 14, mood = 'open', seed,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-170 300 Q -170 170 0 170 Q 170 170 170 300 Z" fill={shirt} stroke={INK} strokeWidth={8} />
    <g transform={`rotate(${tilt})`}>
      <rect x={-26} y={110} width={52} height={70} fill={skin} stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={0} rx={150} ry={175} fill={skin} stroke={INK} strokeWidth={8} />
      <path d="M-156 -20 Q -162 -196 0 -196 Q 162 -196 156 -20 Q 120 -100 0 -104 Q -120 -100 -156 -20 Z" fill={hair} />
      <Eyes x={0} y={-20} gap={100} r={22} mood={mood} seed={seed} at={0} />
      <path d={`M-50 80 Q 0 ${80 + smile} 50 80`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>
);

// Line 2: Ram (left) and Lakshman (right), calm. Lakshman shakes his head once on "diya" (about 0.8 s). Ram stays still.
const FacesNo: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.55);
  const shake = f >= HIT && f < HIT + 24 ? 10 * Math.sin(((f - HIT) / 24) * 2 * Math.PI * 2) : 0;
  return (
    <Stage tint="#fdf1dc" dur={dur} cam="punch" hit={HIT}>
      <rect y={960} width={W} height={H - 960} fill="#f1dcb5" />
      <Strip lit={0} />
      <Txt x={W / 2} y={120} size={60}>Main shaadishuda</Txt>
      <Txt x={W / 2} y={190} size={60}>Lakshman ne mana</Txt>
      <FaceHead x={320} y={600} skin="#9a6a46" hair="#141414" shirt="#e9a23b" seed={2} smile={20} />
      <FaceHead x={640} y={600} skin="#a86f4c" hair="#141414" shirt="#3d5a80" tilt={shake} seed={5} smile={0} />
      <Mitra x={120} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 3: Surpanakha winds up (squash) and lunges across the clearing toward Sita; Sita steps back; Ram turns his palm to Lakshman.
const LungeSita: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const a = Math.round(dur * 0.25);
  const lunge = eOut(seg(f, a + 6, a + 24));
  const surX = lerp(790, 640, lunge);
  const sq: [number, number] = f >= a && f < a + 6 ? [1.06, 0.9] : [1, 1];
  const sitaX = lerp(600, 500, eOut(seg(f, a + 6, a + 30)));
  const HIT = Math.round(dur * 0.6);
  return (
    <Stage tint="#e4efd0" dur={dur} cam="drift">
      <Clearing />
      <Tree x={60} s={1.3} />
      <Hut x={230} y={GROUND_Y} />
      <Strip lit={0} />
      <Txt x={W / 2} y={150} size={64}>Sabak sikhao</Txt>
      <Fig look={LOOK.sita} x={sitaX} y={GROUND_Y} s={0.66} />
      <Fig look={LOOK.ram} x={300} y={GROUND_Y} s={0.66} wave={f >= HIT} />
      <Fig look={LOOK.lakshman} x={880} y={GROUND_Y} s={0.66} />
      <Fig look={LOOK.surpanakha} x={surX} y={GROUND_Y} s={0.7} flip sq={sq} />
      <Mitra x={130} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 4: calm clearing. On "kaat diye" a sword flash at the far left edge (the cut is off-screen). The leaves shake, a cut, then
// Surpanakha runs from the centre into the trees on the left, one hand to her face, cloth flying.
const RunTrees: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const KAAT = Math.round(dur * 0.4);
  const CUT = KAAT + 12;
  const RUN = CUT + 4;
  const shaking = f >= KAAT && f < CUT + 10;
  const sway = shaking ? 8 * Math.sin(f * 1.6) : 0;
  const flash = f >= KAAT && f < KAAT + 10 ? 1 - (f - KAAT) / 10 : 0;
  const runX = lerp(520, -140, eOut(seg(f, RUN, RUN + 28)));
  return (
    <Stage tint="#e4efd0" dur={dur} cam="push">
      <Clearing />
      <Tree x={60} s={1.3} sway={sway} />
      <Tree x={170} s={1} sway={-sway * 0.6} />
      <Tree x={820} s={1.1} sway={sway * 0.5} />
      <Tree x={920} s={1.3} sway={-sway} />
      {flash > 0 && (
        <g opacity={flash}>
          <path d="M20 560 Q 110 470 190 600" fill="none" stroke="#fff7d6" strokeWidth={16} strokeLinecap="round" />
          <path d="M20 560 Q 110 470 190 600" fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      <Strip lit={0} />
      <Txt x={W / 2} y={150} size={64}>Jungle mein bhaagi</Txt>
      {f >= RUN && <Fig look={LOOK.surpanakha} x={runX} y={GROUND_Y} s={0.95} flip lean={-8} />}
      <Mitra x={130} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 5: the route band across the top with Janasthan lit. Khara sits on a stone and lifts a hand on "bheje";
// fourteen silhouettes stand one by one and march along the band.
const JanasthanMarch: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const ORDER = Math.round(dur * 0.35);
  const MARCH = ORDER + 10;
  const arm = f >= ORDER ? -160 : -20;
  const marchX = 220 * eOut(seg(f, MARCH, MARCH + 60));
  const JX = 260;
  const PX = 740;
  const BAND_Y = 430;
  return (
    <Stage tint="#efe3c6" dur={dur} cam="drift">
      <rect y={560} width={W} height={H - 560} fill="#d9c39a" />
      <Txt x={W / 2} y={120} size={60}>Janasthan: Khara</Txt>
      <Txt x={W / 2} y={190} size={60}>Chaudah rakshas bheje</Txt>
      <line x1={JX} y1={BAND_Y} x2={PX} y2={BAND_Y} stroke={GOLD} strokeWidth={12} strokeDasharray="22 16" />
      <circle cx={JX} cy={BAND_Y} r={26} fill={GOLD} stroke={INK} strokeWidth={6} />
      <circle cx={PX} cy={BAND_Y} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
      <Txt x={JX} y={495} size={40}>Janasthan</Txt>
      <Txt x={PX} y={495} size={40}>Panchavati</Txt>
      <Sil x={80} y={GROUND_Y} s={0.8} />
      <Sil x={400} y={GROUND_Y} s={0.8} />
      <SeatedSil x={JX} y={GROUND_Y} arm={arm} />
      {Array.from({length: 14}).map((_, i) => {
        const t = ORDER + 6 + i * 2;
        const sc = 0.5 * eOut(seg(f, t, t + 6));
        return <Sil key={i} x={290 + i * 30 + marchX} y={640} s={sc} arm={f >= MARCH ? -20 - 40 * Math.sin(f * 0.5 + i) : -20} />;
      })}
      <Mitra x={110} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 6: the fourteen fall one by one (arrows stuck upright, no blood); a dense crowd rises behind; on "bhi maare gaye"
// Khara and Dushan drop with a squash-fall and lie still. Labels appear with them.
const FallenArmy: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * 0.45);
  const FALL0 = Math.round(dur * 0.12);
  const FIX = Math.round(dur * 0.8);
  const kdUp = eOut(seg(f, FIX - 10, FIX));
  const kdFall = eOut(seg(f, FIX + 4, FIX + 14));
  return (
    <Stage tint="#e7d9b5" dur={dur} cam="punch" hit={HIT}>
      <rect y={820} width={W} height={H - 820} fill="#cdb98a" />
      <Strip lit={-1} />
      <Txt x={W / 2} y={120} size={60}>Chaudah hazaar</Txt>
      <Txt x={W / 2} y={190} size={56}>Khara, Dushan maare gaye</Txt>
      {Array.from({length: 48}).map((_, k) => {
        const r = Math.floor(k / 16);
        const c = k % 16;
        const t = HIT + c + r * 3;
        const sc = eOut(seg(f, t, t + 10));
        return (
          <g key={k} transform={`translate(${90 + c * 54} ${600 - r * 40}) scale(${sc})`}>
            <rect x={-26} y={20} width={52} height={100} rx={20} fill="#3b3f55" />
            <circle cx={0} cy={0} r={20} fill="#3b3f55" />
          </g>
        );
      })}
      {Array.from({length: 14}).map((_, i) => {
        const t = FALL0 + i * 3;
        const rot = (i % 2 ? -1 : 1) * 90 * eOut(seg(f, t, t + 8));
        const x = 220 + i * 40;
        return (
          <g key={i}>
            <Sil x={x} y={820} s={0.6} rot={rot} />
            {f >= t + 8 && <line x1={x + 26} y1={820} x2={x + 26} y2={730} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
          </g>
        );
      })}
      <Sil x={420} y={830} s={0.95 * kdUp} rot={90 * kdFall} fill="#1d2035" />
      <Sil x={580} y={830} s={0.95 * kdUp} rot={-90 * kdFall} fill="#1d2035" />
      <Txt x={420} y={895} size={40} o={f >= FIX + 6 ? 1 : 0}>Khara</Txt>
      <Txt x={580} y={895} size={40} o={f >= FIX + 6 ? 1 : 0}>Dushan</Txt>
      <Mitra x={110} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 7: Ravan's court in Lanka. Ravan seated on a throne (the throne front hides his legs), ministers in a half-ring,
// Surpanakha at the left third, one hand raised as she speaks.
const LankaCourt: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const talkOn = Math.round(dur * 0.25);
  const talk = f >= talkOn ? 0.5 + 0.5 * Math.sin(f * 0.9) : 0;
  return (
    <Stage tint="#f1e7d0" dur={dur} cam="push">
      <rect y={GROUND_Y} width={W} height={H - GROUND_Y} fill="#d8c39a" />
      <rect x={70} y={330} width={60} height={570} fill="#b9a27a" stroke={INK} strokeWidth={7} />
      <rect x={830} y={330} width={60} height={570} fill="#b9a27a" stroke={INK} strokeWidth={7} />
      <Strip lit={2} />
      <Txt x={W / 2} y={150} size={60}>Lanka: Ravan ka darbaar</Txt>
      <rect x={600} y={460} width={180} height={250} rx={16} fill="#d4a017" stroke={INK} strokeWidth={7} />
      <Fig look={LOOK.ravan} x={690} y={GROUND_Y} s={0.85} />
      <rect x={585} y={700} width={210} height={200} rx={20} fill="#c58f10" stroke={INK} strokeWidth={7} />
      <Sil x={770} y={930} s={0.62} fill="#4b4f66" arm={-20} />
      <Sil x={870} y={930} s={0.6} fill="#4b4f66" arm={-20} />
      <Fig look={LOOK.surpanakha} x={300} y={GROUND_Y} s={0.72} talk={talk} wave={f >= talkOn} />
      <Mitra x={130} y={1100} s={0.4} />
    </Stage>
  );
};

// Line 9: the hut at dusk, lamp lit, with the shared EndCard over the top of the stage (no bespoke layout).
const HutDusk: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const glow = 0.25 + 0.1 * Math.sin(f * 0.2);
  return (
    <>
      <Stage tint="#f6c28b" dur={dur} cam="push">
        <rect y={860} width={W} height={H - 860} fill="#b97a4e" />
        <circle cx={480} cy={990} r={130} fill={GOLD} opacity={glow} />
        <Hut x={480} y={1040} s={0.85} />
        <Mitra x={130} y={1100} s={0.4} wave />
      </Stage>
      <EndCard />
    </>
  );
};

export const SURPANAKHA_CARDS: Record<string, React.FC<P>> = {
  rm_route_map: RouteMap,
  rm_route_end: RouteEnd,
  rm_hut_walk: HutWalk,
  rm_faces_no: FacesNo,
  rm_lunge_sita: LungeSita,
  rm_run_into_trees: RunTrees,
  rm_janasthan_march: JanasthanMarch,
  rm_fallen_army: FallenArmy,
  rm_lanka_court: LankaCourt,
  rm_hut_dusk: HutDusk,
};
