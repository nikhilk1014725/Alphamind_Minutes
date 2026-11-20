// Vibhishana Short s3 (Leela standard, 9:16, 1080x1920, 30 fps). Id: VibS3Short.
// Picture per channel/scripts/drafts/film-r-vibhishana-leela-s3/visual-plan.md (26 shots, real voice times).
// Voice is FINAL: public/film-r-vibhishana-leela-s3/voice.wav + timeline.json + mix.wav.
// World = the 1920x1080 scene. Each shot has a camera [line time, focus x, focus y, zoom] that maps the world into the
// 9:16 frame: canvas = (540, 960) + zoom * (world - focus). Overlay cards, orbs and split frames are drawn in canvas px.
// Rig, places, props and sitting/kneeling poses are reused strictly.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, GOLD_D, INK, RED, ItemArt, pose as basePose} from '../Figure';
import type {Char, Mood, PoseData, PoseName} from '../Figure';
import {CAST, crowdCitizen} from '../Cast';
import {Defs, Dust, Fire, Orb} from '../Set';
import {Ranbhoomi, Chita, LankaSabha, SeaDusk, ShoreCamp, CHITA_PYRE, CHITA_BODY, RANA_FALLEN, RANA_VIBHISHANA, RANA_RAMA} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaShortOutro, SHORT_OUTRO_SEC} from '../Bookends';
import {sitCross, sitThrone, kneelHan} from '../films/VibhishanaPoses';
import timeline from '../../../public/film-r-vibhishana-leela-s3/timeline.json';

const FPS = 30;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const FR = (s: number) => Math.round(s * FPS);

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
const LINES = timeline.lines as unknown as Line[];
const STORY_END: number = LINES[LINES.length - 1].end; // 93.551 s: outro starts
const STORY_FRAME = 2806;
export const VIB_S3_FRAMES = 2942; // exactly 2942 frames @ 30 fps

// Rama poses:
// lowered palm outward (abhaya release)
const RAMA_LOWERED: PoseData = {...basePose('bless'), shR: -36, elR: -26, handR: 'open', wrR: 12};
// touch pose: right arm rests gently on Vibhishana's shoulder
const RAMA_TOUCH: PoseData = {...basePose('touch'), torso: 8, head: 8, shR: -48, elR: -18, handR: 'open', wrR: -10};
const RAMA: Char = CAST.rama.c;
const RAMA_BOW_REST: Char = {...CAST.rama.c, itemL: 'none'}; // bow resting on ground beside him
const VIB: Char = CAST.vibhishana.c;
const RAVANA: Char = CAST.ravana.c;
const RAVANA_NOCROWN: Char = {...CAST.ravana.c, crown: 'none', itemR: 'none'}; // prone body with crown beside or on chest
const RAVANA_YOUNG: Char = CAST.ravanaYoung.c; // young Ravana in tapasya for S14

// ---------------------------------------------------------------- figure & prop helpers
// Mats: ground sitters/kneelers always have a mat or soft shadow under them (never float)
const Mat: React.FC<{s: number; kind: 'mat' | 'shadow'}> = ({s, kind}) =>
  kind === 'shadow' ? (
    <ellipse cx={0} cy={4} rx={160 * s} ry={22 * s} fill="#000" opacity={0.34} />
  ) : (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={12} rx={196} ry={32} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={6} rx={186} ry={30} fill="#9c6a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={3} rx={172} ry={24} fill="#c28a50" />
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + 0.4;
        const r = 0.35 + ((i * 37) % 10) / 16;
        return <ellipse key={i} cx={Math.cos(a) * 140 * r} cy={3 + Math.sin(a) * 15 * r} rx={9} ry={4.5} fill="#f2dcae" opacity={0.85} />;
      })}
    </g>
  );

// one figure: feet at (x, y), scale s, flip = faces left
const Fig: React.FC<{
  c: Char;
  p: PoseData | PoseName;
  x: number;
  y: number;
  s: number;
  t: number;
  flip?: boolean;
  mood?: Mood;
  talk?: number;
  ground?: 'mat' | 'shadow';
  sil?: boolean;
}> = ({c, p, x, y, s, t, flip = false, mood = 'calm', talk = 0, ground, sil = false}) => {
  const pp = p === 'fold' ? {...basePose('fold', t), elR: -140} : p;
  return (
    <g filter={sil ? 'url(#vs-sil)' : undefined}>
      {ground && (
        <g transform={`translate(${x} ${y})`}>
          <Mat s={s} kind={ground} />
        </g>
      )}
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
        <Figure c={c} p={pp} t={t} mood={mood} talk={talk} strings={false} />
      </g>
    </g>
  );
};

// flat cloud bank under a flyer's feet (flyers never float)
const CloudBase: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={200} ry={34} fill="#1d2a3a" opacity={0.35} />
    <ellipse cx={0} cy={0} rx={180} ry={36} fill="#d9dde0" stroke={INK} strokeWidth={3} opacity={0.94} />
    <circle cx={-90} cy={-18} r={46} fill="#e9ecee" />
    <circle cx={-20} cy={-34} r={60} fill="#f1f3f4" />
    <circle cx={70} cy={-22} r={48} fill="#e9ecee" />
  </g>
);

// Royal 10-headed crown with crests and gems (base at y = 0, centred on x = 0)
const Crown: React.FC<{x: number; y: number; s?: number; rot?: number; rays?: number; w?: number; gem?: string; dim?: number}> = ({
  x,
  y,
  s = 1,
  rot = 0,
  rays = 10,
  w = 110,
  gem = '#c2372b',
  dim = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({length: rays}, (_, i) => {
      const px = rays === 1 ? 0 : -w * 0.84 + (i * w * 1.68) / (rays - 1);
      const hh = 56 + 86 * (1 - Math.pow(Math.abs(px / w), 1.6));
      return (
        <g key={i}>
          <path d={`M ${px - 26} -44 L ${px} ${-44 - hh} L ${px + 26} -44 Z`} fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={px} cy={-44 - hh - 8} r={9} fill="#f6efe0" stroke={INK} strokeWidth={3} />
          <path d={`M ${px} ${-44 - hh * 0.78} L ${px} ${-52}`} stroke={GOLD_D} strokeWidth={4} />
        </g>
      );
    })}
    <path d={`M ${-w} 0 Q 0 26 ${w} 0 L ${w * 0.95} -58 Q 0 -34 ${-w * 0.95} -58 Z`} fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M ${-w * 0.9} -22 Q 0 4 ${w * 0.9} -22`} fill="none" stroke={GOLD_D} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
    {[-0.62, -0.31, 0.31, 0.62].map((k) => (
      <circle key={k} cx={w * k} cy={-22 + Math.abs(k) * 8} r={8} fill={RED} stroke={INK} strokeWidth={2.5} />
    ))}
    <ellipse cx={0} cy={-26} rx={19} ry={22} fill={gem} stroke={INK} strokeWidth={4} />
    <ellipse cx={-5} cy={-33} rx={5} ry={7} fill="#fff" opacity={0.6} />
    {dim > 0 && <path d={`M ${-w} 0 Q 0 26 ${w} 0 L ${w * 0.95} -58 Q 0 -34 ${-w * 0.95} -58 Z`} fill="#3a2a1a" opacity={dim} />}
  </g>
);

// Kodanda bow resting upright on the ground
const BowGround: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 4}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={22} ry={6} fill="#000" opacity={0.32} />
    <path d="M 0 0 Q -38 -250 0 -500" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M 0 0 Q -38 -250 0 -500" fill="none" stroke="#6a3a1a" strokeWidth={11} strokeLinecap="round" />
    <path d="M 0 0 Q -38 -250 0 -500" fill="none" stroke={GOLD} strokeWidth={3.5} strokeDasharray="3 14" strokeLinecap="round" />
    <line x1={0} y1={-8} x2={0} y2={-492} stroke="#efe9dc" strokeWidth={3} />
    <circle cx={0} cy={-2} r={9} fill={GOLD} stroke={INK} strokeWidth={2.5} />
    <circle cx={0} cy={-498} r={9} fill={GOLD} stroke={INK} strokeWidth={2.5} />
  </g>
);

// Single spent arrow standing upright in the earth
const ArrowDust: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={36} ry={8} fill="#000" opacity={0.4} />
    <line x1={0} y1={0} x2={0} y2={-320} stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-320} stroke="#8a5a2a" strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M 0 ${-320 + i * 24} l -20 -30 l 8 40 Z M 0 ${-320 + i * 24} l 20 -30 l -8 40 Z`}
        fill={i % 2 ? GOLD : RED}
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    ))}
    <path d="M -8 -15 Q 0 -35 8 -15 Z" fill="#6a5240" />
    <circle cy={-328} r={7} fill={GOLD} stroke={INK} strokeWidth={2} />
  </g>
);

// Soft tear on grief cheek
const Tear: React.FC<{x: number; y: number; progress: number}> = ({x, y, progress}) => (
  <g transform={`translate(${x} ${y + progress * 24})`}>
    <path d="M 0 0 C 4 8 6 14 0 20 C -6 14 -4 8 0 0 Z" fill="#eaf6ff" stroke="#ffffff" strokeWidth={1} opacity={0.88} />
    <circle cx={-1} cy={14} r={2} fill="#ffffff" />
  </g>
);

// Golden light rays radiating outward
const RadiantRays: React.FC<{cx: number; cy: number; r: number; color?: string}> = ({cx, cy, r, color = GOLD}) => (
  <g opacity={0.75}>
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={cx + Math.cos(a) * 30}
          y1={cy + Math.sin(a) * 30}
          x2={cx + Math.cos(a) * r}
          y2={cy + Math.sin(a) * r}
          stroke={color}
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.8}
        />
      );
    })}
  </g>
);

// Falling flower petals for divine reassurance (S18)
const Petals: React.FC<{t: number; n?: number}> = ({t, n = 28}) => (
  <g pointerEvents="none">
    {Array.from({length: n}, (_, i) => {
      const px = (i * 137.5 + t * 45) % 1080;
      const py = (i * 73.1 + t * (60 + (i % 5) * 15)) % 1920;
      const rot = t * 60 + i * 45;
      const s = 0.6 + (i % 4) * 0.25;
      return (
        <g key={i} transform={`translate(${px} ${py}) rotate(${rot}) scale(${s})`}>
          <path d="M 0 0 C 10 -18 24 -10 20 6 C 16 22 0 24 -6 14 C -12 4 -10 18 0 0 Z" fill={i % 2 === 0 ? '#ff8aa0' : '#fcd56a'} opacity={0.75} />
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- scene building blocks
type Ctx = {t: number; lt: number; f: number; d: number; u: number; dur: number};
const PL = {rana: Ranbhoomi, chita: Chita, sabha: LankaSabha, dusk: SeaDusk, camp: ShoreCamp} as const;
const PLACE: Record<keyof typeof PL, React.FC<PlaceProps & {lit?: number}>> = PL;

// extended backdrop past 1920x1080 for 9:16 frame
const Ext: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g transform="translate(-800 -900)">
    <ThemeBackdrop theme={theme} t={f} w={3520} h={2900} groundY={1760} id={`${id}-bd`} />
  </g>
);

const FLOOR: Record<keyof typeof PL, string> = {
  rana: '#2a2018',
  chita: '#30241c',
  sabha: '#4e1416',
  dusk: '#1c2a3a',
  camp: '#4a3420',
};

// Stage with back and front place layers
const Stage: React.FC<{
  kind: keyof typeof PL;
  theme: ThemeId;
  ctx: Ctx;
  id: string;
  fire?: boolean;
  lit?: number;
  children?: React.ReactNode;
}> = ({kind, theme, ctx, id, fire, lit, children}) => {
  const P = PLACE[kind];
  return (
    <>
      <Ext theme={theme} f={ctx.f} id={id} />
      <rect x={-800} y={1040} width={3520} height={1200} fill={FLOOR[kind]} />
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-p`} layer="back" fire={fire} lit={lit} />
      {children}
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-f`} layer="front" fire={fire} lit={lit} />
    </>
  );
};

// Top banner card (canvas px): Devanagari line over English subtitle
const TopCard: React.FC<{hi: string; en: string; o: number; size?: number; y?: number}> = ({hi, en, o, size = 62, y = 232}) => (
  <g opacity={o}>
    <rect x={100} y={y} width={880} height={140} rx={26} fill="#1a0806" opacity={0.78} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={y + 64} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={size} fill="#f6d68a">
      {hi}
    </text>
    <text x={540} y={y + 110} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={28} letterSpacing={2} fill="#fbf1dc">
      {en}
    </text>
  </g>
);

// ---------------------------------------------------------------- the 26 shots
type Shot = {
  id: string;
  t0: number;
  t1: number;
  theme: ThemeId;
  cam: number[][];
  dissolve?: boolean;
  world: (c: Ctx) => React.ReactNode;
  screen?: (c: Ctx) => React.ReactNode;
};

const talkTone = (c: Ctx) => 0.6 * Math.abs(Math.sin(c.f * 0.9));

const SHOTS: Shot[] = [
  // S01 (0.00-5.20 s | Line 01.01): Cover / Hook. Vibhishana left kneeling, Rama right standing lowered palm, prone Ravana between them
  {
    id: 'S01',
    t0: 0,
    t1: 5.2,
    theme: 'grief',
    cam: [
      [0, 960, 980, 1.05],
      [3.2, 960, 980, 1.05],
      [5.2, 1050, 910, 1.25],
    ],
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s01">
        {/* Vibhishana on kneelHan, facing right, joined hands, sad */}
        <Fig c={VIB} p={kneelHan('fold')} x={720} y={1160} s={0.88} t={c.f} ground="shadow" mood="sad" />
        {/* Rama standing tall, facing left, right arm lowered palm outward (bless), calm */}
        <Fig c={RAMA_BOW_REST} p={RAMA_LOWERED} x={1200} y={1140} s={0.94} t={c.f} flip ground="shadow" mood="calm" />
        {/* Kodanda bow upright on ground beside Rama */}
        <BowGround x={1260} y={1140} s={0.9} />
        {/* Prone Ravana lying low along bottom, head left */}
        <Fig c={RAVANA_NOCROWN} p="lie" x={960} y={1420} s={0.88} t={c.f} ground="shadow" />
        {/* Golden crown rolled in dust near feet, well away from face */}
        <Crown x={1160} y={1440} s={0.82} rot={-15} rays={10} gem="#c2372b" dim={0.2} />
      </Stage>
    ),
  },

  // S02 (5.20-10.48 s | Line 01.02): Vision orb beside Vibhishana: torch touching pyre logs, first orange flame
  {
    id: 'S02',
    t0: 5.2,
    t1: 10.48,
    theme: 'grief',
    cam: [
      [0, 850, 940, 1.25],
      [5.28, 850, 940, 1.15],
    ],
    dissolve: true,
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s02">
        <g opacity={0.45}>
          <Fig c={VIB} p={kneelHan('fold')} x={720} y={1040} s={0.9} t={c.f} ground="shadow" mood="sad" />
          <Fig c={RAMA_BOW_REST} p="bless" x={1200} y={1020} s={1.0} t={c.f} flip ground="shadow" mood="calm" />
          <BowGround x={1260} y={1020} s={0.95} />
          <Fig c={RAVANA_NOCROWN} p="lie" x={960} y={1260} s={0.9} t={c.f} ground="shadow" />
        </g>
      </Stage>
    ),
    screen: (c) => (
      <>
        {/* Vision orb blooming beside Vibhishana: torch touches sandalwood, first orange flame climbs */}
        <Orb x={340} y={780} r={200} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="vision" id="s02o">
          <rect x={-200} y={-200} width={400} height={400} fill="#261208" />
          {/* Stacked sandalwood logs inside vision */}
          <g transform="translate(0 60)">
            {[-60, 0, 60].map((dx, i) => (
              <circle key={i} cx={dx} cy={0} r={34} fill="#a86a3a" stroke={INK} strokeWidth={3} />
            ))}
            {[-30, 30].map((dx, i) => (
              <circle key={i} cx={dx} cy={-48} r={32} fill="#8c542a" stroke={INK} strokeWidth={3} />
            ))}
          </g>
          {/* Torch hand touching the logs */}
          <g transform="translate(-100 -40) rotate(42)">
            <rect x={-12} y={-140} width={24} height={180} rx={8} fill="#6a3a1c" stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={-140} r={22} fill="#ff7a2a" />
          </g>
          {/* First flame climbs */}
          <Fire x={-10} y={20} s={1.6} t={c.f} ph={1} />
        </Orb>
        <TopCard hi="चिता की पहली आग" en="The first flame" o={iv(c.lt, [0.8, 1.2, 4.3, 4.7], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S03 (10.48-15.60 s | Line 01.03a): Shloka card opening (Valmiki 6.109.25), dark sacred stage, single diya, small orb far right
  {
    id: 'S03',
    t0: 10.48,
    t1: 15.6,
    theme: 'divine',
    cam: [
      [0, 960, 540, 1.0],
      [5.12, 960, 540, 1.0],
    ],
    dissolve: true,
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s03" />
        <circle cx={960} cy={520} r={520} fill="url(#lz-glow)" opacity={0.5} />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <>
        {/* Small circular orb far right: Rama's open palm lowered over still sandalwood pyre */}
        <Orb x={860} y={760} r={140} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="dream" id="s03o">
          <rect x={-140} y={-140} width={280} height={280} fill="#0c182c" />
          {/* Unlit sandalwood pyre logs */}
          <g transform="translate(0 70)">
            {[-44, 0, 44].map((dx, i) => (
              <circle key={i} cx={dx} cy={0} r={24} fill="#a86a3a" stroke={INK} strokeWidth={2} />
            ))}
          </g>
          {/* Rama's open palm lowered outward (bless) hovering over pyre */}
          <Fig c={RAMA} p="bless" x={0} y={40} s={0.46} t={c.f} />
          <RadiantRays cx={-20} cy={-60} r={90} />
        </Orb>
      </>
    ),
  },

  // S04 (15.60-21.00 s | Line 01.03b): Shloka card verse 2 glowing, radiant rays from halo disc
  {
    id: 'S04',
    t0: 15.6,
    t1: 21.0,
    theme: 'divine',
    cam: [
      [0, 960, 540, 1.0],
      [5.4, 960, 540, 1.06],
    ],
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s04" />
        <circle cx={960} cy={520} r={560} fill="url(#lz-glow)" opacity={0.65} />
        <RadiantRays cx={960} cy={520} r={460} />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <>
        <Orb x={860} y={760} r={140} open={1} t={c.f} tint="dream" id="s04o">
          <rect x={-140} y={-140} width={280} height={280} fill="#0c182c" />
          <g transform="translate(0 70)">
            {[-44, 0, 44].map((dx, i) => (
              <circle key={i} cx={dx} cy={0} r={24} fill="#a86a3a" stroke={INK} strokeWidth={2} />
            ))}
          </g>
          <Fig c={RAMA} p="bless" x={0} y={40} s={0.46} t={c.f} />
          <RadiantRays cx={-20} cy={-60} r={90} />
        </Orb>
      </>
    ),
  },

  // S05 (21.00-26.04 s | Line 01.03c): Push into small pyre orb as Rama's palm glows with gold rim light
  {
    id: 'S05',
    t0: 21.0,
    t1: 26.04,
    theme: 'divine',
    cam: [
      [0, 960, 540, 1.06],
      [5.04, 960, 540, 1.28],
    ],
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s05" />
        <circle cx={960} cy={520} r={580} fill="url(#lz-glow)" opacity={0.7} />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <>
        <Orb x={860} y={760} r={140} open={1} t={c.f} tint="dream" id="s05o">
          <rect x={-140} y={-140} width={280} height={280} fill="#0c182c" />
          <g transform="translate(0 70)">
            {[-44, 0, 44].map((dx, i) => (
              <circle key={i} cx={dx} cy={0} r={24} fill="#a86a3a" stroke={INK} strokeWidth={2} />
            ))}
          </g>
          <Fig c={RAMA} p="bless" x={0} y={40} s={0.46} t={c.f} />
          <RadiantRays cx={-20} cy={-60} r={110} />
        </Orb>
      </>
    ),
  },

  // S06 (26.04-28.99 s | Line 02.01): Lanka Court. Vibhishana small at left, ten-headed Ravana on throne at right
  {
    id: 'S06',
    t0: 26.04,
    t1: 28.99,
    theme: 'talk',
    cam: [
      [0, 880, 680, 1.05],
      [2.95, 880, 660, 1.15],
    ],
    world: (c) => (
      <Stage kind="sabha" theme="talk" ctx={c} id="s06">
        <Fig c={VIB} p="fold" x={640} y={800} s={0.82} t={c.f} mood="calm" />
        <Fig c={RAVANA} p={sitThrone('proud')} x={1080} y={716} s={0.95} t={c.f} flip mood="angry" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="छोटा भाई" en="Younger brother" o={iv(c.lt, [0.3, 0.6, 2.4, 2.8], [0, 1, 1, 0])} />,
  },

  // S07 (28.99-30.80 s | Line 02.02a): Ravana close-up with sneering dismissing hand
  {
    id: 'S07',
    t0: 28.99,
    t1: 30.8,
    theme: 'talk',
    cam: [
      [0, 1080, 520, 1.35],
      [1.81, 1080, 480, 1.55],
    ],
    world: (c) => (
      <Stage kind="sabha" theme="talk" ctx={c} id="s07">
        <Fig c={RAVANA} p={sitThrone('angry')} x={1080} y={716} s={1.05} t={c.f} flip mood="angry" talk={talkTone(c)} />
      </Stage>
    ),
  },

  // S08 (30.80-32.86 s | Line 02.02b): Five flyers on cloud bases soaring over dusk sea to seated Rama below
  {
    id: 'S08',
    t0: 30.8,
    t1: 32.86,
    theme: 'talk',
    cam: [
      [0, 960, 480, 1.1],
      [2.06, 960, 780, 1.18],
    ],
    dissolve: true,
    world: (c) => (
      <Stage kind="dusk" theme="talk" ctx={c} id="s08">
        {/* Five flyers on flat cloud bases */}
        <CloudBase x={820} y={400} s={0.44} />
        <Fig c={VIB} p="hold" x={820} y={385} s={0.42} t={c.f} flip sil />
        <CloudBase x={940} y={350} s={0.4} />
        <Fig c={CAST.anala.c} p="fold" x={940} y={340} s={0.38} t={c.f} flip sil />
        <CloudBase x={1060} y={380} s={0.4} />
        <Fig c={CAST.panasa.c} p="bless" x={1060} y={370} s={0.38} t={c.f} flip sil />
        <CloudBase x={720} y={450} s={0.38} />
        <Fig c={CAST.sampati.c} p="hold" x={720} y={440} s={0.36} t={c.f} flip sil />
        <CloudBase x={1180} y={440} s={0.38} />
        <Fig c={CAST.pramati.c} p="think" x={1180} y={430} s={0.36} t={c.f} flip sil />
        {/* Rama seated calmly on shore sand below */}
        <Fig c={RAMA} p={sitCross('rest')} x={880} y={960} s={0.88} t={c.f} flip ground="mat" mood="calm" />
      </Stage>
    ),
  },

  // S09 (32.86-36.27 s | Line 02.03): Lanka citizens pointing ("घर का भेदी"), Vibhishana head bowed
  {
    id: 'S09',
    t0: 32.86,
    t1: 36.27,
    theme: 'talk',
    cam: [
      [0, 780, 780, 1.15],
      [3.41, 780, 750, 1.35],
    ],
    world: (c) => (
      <Stage kind="sabha" theme="talk" ctx={c} id="s09">
        {/* Vibhishana standing bowed at left */}
        <Fig c={VIB} p="think" x={540} y={920} s={0.82} t={c.f} mood="sad" />
        {/* Citizens pointing left */}
        <Fig c={crowdCitizen(0).c} p="point" x={920} y={900} s={0.82} t={c.f} flip mood="angry" sil />
        <Fig c={crowdCitizen(1).c} p="fold" x={1040} y={890} s={0.8} t={c.f} flip mood="sad" sil />
        <Fig c={crowdCitizen(2).c} p="sitFloor" x={1160} y={920} s={0.78} t={c.f} flip mood="sad" ground="shadow" sil />
        <Fig c={crowdCitizen(3).c} p="point" x={1280} y={890} s={0.8} t={c.f} flip mood="angry" sil />
      </Stage>
    ),
    screen: (c) => <TopCard hi="घर का भेदी" en="Traitor in the house" o={iv(c.lt, [0.3, 0.7, 3.0, 3.3], [0, 1, 1, 0])} />,
  },

  // S10 (36.27-39.85 s | Line 03.01): Ruined battlefield dusk, prone Ravana in dust, golden crown rolled beside head
  {
    id: 'S10',
    t0: 36.27,
    t1: 39.85,
    theme: 'grief',
    cam: [
      [0, 960, 880, 1.0],
      [3.58, 960, 850, 1.15],
    ],
    dissolve: true,
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s10">
        <Fig c={RAVANA_NOCROWN} p="lie" x={960} y={940} s={0.95} t={c.f} ground="shadow" />
        <Crown x={1160} y={950} s={0.88} rot={-15} rays={10} gem="#c2372b" dim={0.2} />
      </Stage>
    ),
    screen: (c) => <TopCard hi="रणभूमि में" en="On the battlefield" o={iv(c.lt, [0.3, 0.7, 3.1, 3.4], [0, 1, 1, 0])} />,
  },

  // S11 (39.85-45.60 s | Lines 03.02-03.04): ONE continuous camera push without cut (running -> stopped -> slow approach)
  {
    id: 'S11',
    t0: 39.85,
    t1: 45.6,
    theme: 'grief',
    cam: [
      [0, 450, 960, 1.7],
      [1.87, 650, 880, 1.5],
      [3.08, 750, 860, 1.45],
      [5.75, 880, 850, 1.4],
    ],
    world: (c) => {
      // Vibhishana runs in (0-1.87s), stops abruptly (1.87-3.08s), then slowly walks the last steps (3.08-5.75s)
      const runX = iv(c.lt, [0, 1.87], [220, 600]);
      const walkX = iv(c.lt, [3.08, 5.75], [600, 760]);
      const vx = c.lt < 1.87 ? runX : c.lt < 3.08 ? 600 : walkX;
      const poseName: PoseName = c.lt < 1.87 ? 'walk' : c.lt < 3.08 ? 'stand' : 'walk';
      return (
        <Stage kind="rana" theme="grief" ctx={c} id="s11">
          <Fig c={RAVANA_NOCROWN} p="lie" x={1050} y={940} s={0.9} t={c.f} ground="shadow" />
          <Crown x={1220} y={950} s={0.85} rot={-15} rays={10} gem="#c2372b" dim={0.2} />
          <Fig c={VIB} p={poseName} x={vx} y={950} s={0.88} t={c.f} mood="sad" ground="shadow" />
        </Stage>
      );
    },
  },

  // S12 (45.60-50.05 s | Line 03.05): Wide still hold (PRIMARY SAG POINT), Vibhishana kneeling in silent grief, Rama far right
  {
    id: 'S12',
    t0: 45.6,
    t1: 50.05,
    theme: 'grief',
    cam: [
      [0, 960, 840, 1.0],
      [4.45, 960, 835, 1.02],
    ],
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s12">
        <Fig c={VIB} p={kneelHan('bow')} x={740} y={950} s={0.88} t={c.f} ground="shadow" mood="sad" />
        <Fig c={RAVANA_NOCROWN} p="lie" x={980} y={940} s={0.92} t={c.f} ground="shadow" />
        <Crown x={1180} y={950} s={0.85} rot={-15} rays={10} gem="#c2372b" dim={0.2} />
        {/* Rama standing far right at respectful distance */}
        <Fig c={RAMA} p="stand" x={1480} y={920} s={0.65} t={c.f} flip ground="shadow" mood="calm" />
        <BowGround x={1520} y={920} s={0.65} />
      </Stage>
    ),
  },

  // S13 (50.05-53.76 s | Line 03.06): Close-up of Vibhishana weeping, hand resting on Ravana's cold hand (“भैया, मैंने कहा था”)
  {
    id: 'S13',
    t0: 50.05,
    t1: 53.76,
    theme: 'grief',
    cam: [
      [0, 780, 780, 1.95],
      [3.71, 780, 760, 2.2],
    ],
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s13">
        <Fig c={VIB} p={kneelHan('talk')} x={720} y={960} s={1.15} t={c.f} ground="shadow" mood="sad" talk={talkTone(c)} />
        <Fig c={RAVANA_NOCROWN} p="lie" x={940} y={970} s={1.1} t={c.f} ground="shadow" />
        <Tear x={712} y={780} progress={iv(c.lt, [0.3, 3.2], [0, 1])} />
      </Stage>
    ),
  },

  // S14 (53.76-58.77 s | Line 03.07): Three memory orbs blooming sequentially (alms hand, young Ravana in penance NO fire, Vedas)
  {
    id: 'S14',
    t0: 53.76,
    t1: 58.77,
    theme: 'grief',
    cam: [
      [0, 780, 800, 1.55],
      [5.01, 780, 800, 1.35],
    ],
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s14">
        <Fig c={VIB} p={kneelHan('bow')} x={540} y={980} s={0.88} t={c.f} ground="shadow" mood="sad" />
        <Fig c={RAVANA_NOCROWN} p="lie" x={860} y={980} s={0.88} t={c.f} ground="shadow" />
      </Stage>
    ),
    screen: (c) => {
      // Sequential blooms: 54.0s (lt ~0.24s), 55.5s (lt ~1.74s), 57.1s (lt ~3.34s)
      const o1 = iv(c.lt, [0.24, 0.74], [0, 1]);
      const o2 = iv(c.lt, [1.74, 2.24], [0, 1]);
      const o3 = iv(c.lt, [3.34, 3.84], [0, 1]);
      const titleHi = c.lt < 1.74 ? 'दानी' : c.lt < 3.34 ? 'तपस्वी' : 'वेदों का ज्ञाता';
      const titleEn = c.lt < 1.74 ? 'The Giver' : c.lt < 3.34 ? 'The Ascetic' : 'Master of the Vedas';
      return (
        <>
          {/* Orb 1: Alms hand */}
          <Orb x={230} y={620} r={140} open={o1} t={c.f} tint="memory" id="s14o1">
            <rect x={-140} y={-140} width={280} height={280} fill="#2a1608" />
            {/* Royal arm reaching down with open palm giving alms */}
            <g transform="translate(40 -30)">
              <path d="M 60 -60 Q 20 -10 -20 20" fill="none" stroke="#b8452f" strokeWidth={26} strokeLinecap="round" />
              <ellipse cx={0} cy={5} rx={14} ry={20} fill={GOLD} stroke={INK} strokeWidth={2.5} />
              <path d="M -20 20 Q -40 32 -60 18" fill="none" stroke="#b8452f" strokeWidth={18} strokeLinecap="round" />
            </g>
            {/* Receiver bowl and falling gold coins */}
            <g transform="translate(-40 70)">
              <ellipse cx={0} cy={6} rx={44} ry={14} fill="#8c5830" stroke={INK} strokeWidth={3} />
            </g>
            {[-18, 0, 18, -8, 10].map((dx, i) => (
              <circle key={i} cx={-10 + dx} cy={10 + i * 14} r={9} fill={GOLD} stroke={INK} strokeWidth={2} />
            ))}
          </Orb>
          {/* Orb 2: Young Ravana in penance with mala (strictly NO fire) */}
          <Orb x={540} y={540} r={155} open={o2} t={c.f} tint="dream" id="s14o2">
            <rect x={-160} y={-160} width={320} height={320} fill="#140c1e" />
            <Fig c={RAVANA_YOUNG} p="sitFloor" x={0} y={90} s={0.54} t={c.f} ground="mat" mood="calm" />
            <RadiantRays cx={0} cy={-20} r={110} />
          </Orb>
          {/* Orb 3: Palm-leaf Vedas */}
          <Orb x={850} y={620} r={140} open={o3} t={c.f} tint="memory" id="s14o3">
            <rect x={-140} y={-140} width={280} height={280} fill="#241a0e" />
            <g transform="translate(0 10) scale(1.4)">
              <rect x={-50} y={-16} width={100} height={32} rx={4} fill="#e8d3a0" stroke={INK} strokeWidth={3} />
              {[-35, -20, -5, 10, 25, 40].map((x) => (
                <line key={x} x1={x} y1={-12} x2={x} y2={12} stroke="#b9832a" strokeWidth={1.5} />
              ))}
              <rect x={-54} y={-8} width={108} height={16} rx={3} fill="none" stroke={RED} strokeWidth={3} />
            </g>
          </Orb>
          <TopCard hi={titleHi} en={titleEn} o={iv(c.lt, [0.3, 0.6, 4.6, 5.0], [0, 1, 1, 0])} />
        </>
      );
    },
  },

  // S15 (58.77-61.59 s | Line 03.08): Two-shot, spent arrow stands upright in dust between Vibhishana and Rama
  {
    id: 'S15',
    t0: 58.77,
    t1: 61.59,
    theme: 'grief',
    cam: [
      [0, 960, 850, 1.25],
      [2.82, 960, 830, 1.45],
    ],
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s15">
        <Fig c={VIB} p={kneelHan('bow')} x={720} y={960} s={0.88} t={c.f} ground="shadow" mood="sad" />
        <Fig c={RAMA} p="stand" x={1200} y={930} s={0.95} t={c.f} flip ground="shadow" mood="calm" />
        <BowGround x={1250} y={930} s={0.95} />
        <Fig c={RAVANA_NOCROWN} p="lie" x={960} y={940} s={0.9} t={c.f} ground="shadow" />
        {/* Upright arrow in dust */}
        <ArrowDust x={960} y={935} s={0.9} rot={-4} />
      </Stage>
    ),
    screen: (c) => <TopCard hi="राम का बाण" en="Rama's arrow" o={iv(c.lt, [0.2, 0.5, 2.5, 2.8], [0, 1, 1, 0])} />,
  },

  // S16 (61.59-64.81 s | Line 03.09): Vibhishana's raised joined hands in supplication (DRAMATIC PEAK)
  {
    id: 'S16',
    t0: 61.59,
    t1: 64.81,
    theme: 'grief',
    cam: [
      [0, 820, 840, 1.75],
      [3.22, 820, 820, 2.15],
    ],
    world: (c) => (
      <Stage kind="rana" theme="grief" ctx={c} id="s16">
        <Fig c={VIB} p={kneelHan('fold')} x={760} y={960} s={1.05} t={c.f} ground="shadow" mood="sad" />
        <Fig c={RAMA} p="stand" x={1100} y={930} s={0.95} t={c.f} flip ground="shadow" mood="calm" />
        <BowGround x={1140} y={930} s={0.95} />
        <Fig c={RAVANA_NOCROWN} p="lie" x={880} y={970} s={0.85} t={c.f} ground="shadow" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="आज्ञा की पुकार" en="The request for leave" o={iv(c.lt, [0.3, 0.6, 2.8, 3.1], [0, 1, 1, 0])} />,
  },

  // S17 (64.81-69.38 s | Line 03.10): Rama close-up, gentle smile, descending palm, floating verse “मरणान्तानि वैराणि”
  {
    id: 'S17',
    t0: 64.81,
    t1: 69.38,
    theme: 'love',
    cam: [
      [0, 780, 680, 1.9],
      [4.57, 780, 660, 2.25],
    ],
    dissolve: true,
    world: (c) => (
      <Stage kind="rana" theme="love" ctx={c} id="s17">
        <Fig c={RAMA} p="bless" x={880} y={880} s={1.35} t={c.f} flip mood="smile" talk={talkTone(c)} />
        <RadiantRays cx={780} cy={660} r={140} color={GOLD} />
      </Stage>
    ),
    screen: (c) => {
      const txtO = iv(c.lt, [1.0, 1.6, 4.0, 4.5], [0, 0.95, 0.95, 0]);
      return (
        <g opacity={txtO}>
          <text
            x={540}
            y={500}
            textAnchor="middle"
            fontFamily="Shobhika, 'Devanagari MT', serif"
            fontSize={58}
            fill="#f6d68a"
            stroke="#2a1608"
            strokeWidth={2}
          >
            मरणान्तानि वैराणि
          </text>
        </g>
      );
    },
  },

  // S18 (69.38-73.21 s | Line 03.11): TOUCH POSE. Rama's hand rests on Vibhishana's shoulder, petals fall (“वह जितना तुम्हारा है, उतना मेरा भी है”)
  {
    id: 'S18',
    t0: 69.38,
    t1: 73.21,
    theme: 'love',
    cam: [
      [0, 860, 840, 1.4],
      [3.83, 860, 850, 1.2],
    ],
    world: (c) => (
      <Stage kind="rana" theme="love" ctx={c} id="s18">
        <Fig c={VIB} p={kneelHan('bow')} x={700} y={960} s={0.9} t={c.f} ground="shadow" mood="sad" />
        <Fig c={RAMA} p={RAMA_TOUCH} x={1020} y={940} s={0.95} t={c.f} flip ground="shadow" mood="calm" />
        <Fig c={RAVANA_NOCROWN} p="lie" x={860} y={960} s={0.85} t={c.f} ground="shadow" />
      </Stage>
    ),
    screen: (c) => (
      <>
        <Petals t={c.t} n={32} />
        <TopCard hi="उतना मेरा भी" en="As much mine" o={iv(c.lt, [0.4, 0.8, 3.2, 3.6], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S19 (73.21-75.08 s | Line 04.01): Sandalwood pyre terrace wide, crown on Ravana's chest, Rama far right edge
  {
    id: 'S19',
    t0: 73.21,
    t1: 75.08,
    theme: 'grief',
    cam: [
      [0, 960, 780, 1.0],
      [1.87, 960, 770, 1.1],
    ],
    dissolve: true,
    world: (c) => (
      <Stage kind="chita" theme="grief" ctx={c} id="s19" lit={0}>
        {/* Prone body on pyre bed */}
        <Fig c={RAVANA_NOCROWN} p="lie" x={CHITA_BODY.x} y={CHITA_BODY.y} s={0.88} t={c.f} />
        <Crown x={CHITA_BODY.x} y={CHITA_BODY.y - 20} s={0.78} rot={-4} rays={10} gem="#c2372b" />
        <Fig c={VIB} p={kneelHan('fold')} x={620} y={880} s={0.82} t={c.f} ground="shadow" mood="sad" />
        {/* Rama far at right edge, apart from pyre */}
        <Fig c={RAMA} p="stand" x={1680} y={880} s={0.65} t={c.f} flip ground="shadow" mood="calm" />
        <BowGround x={1720} y={880} s={0.65} />
      </Stage>
    ),
    screen: (c) => <TopCard hi="चंदन की चिता" en="Sandalwood pyre" o={iv(c.lt, [0.3, 0.6, 1.6, 1.8], [0, 1, 1, 0])} />,
  },

  // S20 (75.08-77.37 s | Line 04.02): Dawn climbs behind pyre, Lanka's citizens gathering in silence
  {
    id: 'S20',
    t0: 75.08,
    t1: 77.37,
    theme: 'grief',
    cam: [
      [0, 880, 680, 1.2],
      [2.29, 880, 640, 1.35],
    ],
    world: (c) => (
      <Stage kind="chita" theme="grief" ctx={c} id="s20" lit={0}>
        <Fig c={crowdCitizen(0).c} p="fold" x={680} y={860} s={0.8} t={c.f} ground="shadow" mood="sad" />
        <Fig c={crowdCitizen(1).c} p="fold" x={800} y={850} s={0.8} t={c.f} ground="shadow" mood="sad" />
        <Fig c={crowdCitizen(2).c} p="fold" x={1120} y={850} s={0.78} t={c.f} flip ground="shadow" mood="sad" />
        <Fig c={crowdCitizen(3).c} p="fold" x={1240} y={860} s={0.8} t={c.f} flip ground="shadow" mood="sad" />
      </Stage>
    ),
  },

  // S21 (77.37-79.65 s | Line 04.03): Pull back from joined hands with sacred kusha thread on wrist
  {
    id: 'S21',
    t0: 77.37,
    t1: 79.65,
    theme: 'grief',
    cam: [
      [0, 720, 760, 2.1],
      [2.28, 720, 760, 1.4],
    ],
    world: (c) => (
      <Stage kind="chita" theme="grief" ctx={c} id="s21" lit={0.05}>
        <Fig c={VIB} p="fold" x={720} y={920} s={1.05} t={c.f} ground="shadow" mood="sad" />
      </Stage>
    ),
  },

  // S22 (79.65-82.03 s | Line 04.04): Torch touches sandalwood, first flame climbs (FIRE ALLOWED). Rama absent
  {
    id: 'S22',
    t0: 79.65,
    t1: 82.03,
    theme: 'grief',
    cam: [
      [0, 850, 800, 1.25],
      [2.38, 850, 780, 1.55],
    ],
    world: (c) => {
      const fl = iv(c.lt, [0, 2.38], [0.1, 0.55]);
      return (
        <Stage kind="chita" theme="grief" ctx={c} id="s22" lit={fl}>
          <Fig c={VIB} p="hold" x={720} y={920} s={0.95} t={c.f} ground="shadow" mood="sad" />
          {/* Torch in hand touching pyre logs */}
          <g transform="translate(760 840) rotate(-35)">
            <rect x={-8} y={-80} width={16} height={100} rx={5} fill="#6a3a1c" stroke={INK} strokeWidth={2.5} />
            <circle cx={0} cy={-80} r={16} fill="#ff7a2a" />
          </g>
          <Fire x={860} y={760} s={1.8} t={c.f} ph={2} />
          {/* Citizens behind in ring */}
          <Fig c={crowdCitizen(1).c} p="fold" x={540} y={880} s={0.78} t={c.f} ground="shadow" mood="sad" />
          <Fig c={crowdCitizen(2).c} p="fold" x={420} y={890} s={0.76} t={c.f} ground="shadow" mood="sad" />
        </Stage>
      );
    },
  },

  // S23 (82.03-86.52 s | Line 04.05): SAME citizens from S09 standing silent around fire (PAYOFF OF LABEL)
  {
    id: 'S23',
    t0: 82.03,
    t1: 86.52,
    theme: 'grief',
    cam: [
      [0, 960, 820, 1.05],
      [4.49, 960, 800, 1.15],
    ],
    world: (c) => (
      <Stage kind="chita" theme="grief" ctx={c} id="s23" lit={0.85}>
        <Fig c={VIB} p="fold" x={760} y={920} s={0.95} t={c.f} ground="shadow" mood="sad" />
        {/* Same citizens from S09 standing silent */}
        <Fig c={crowdCitizen(0).c} p="fold" x={440} y={880} s={0.82} t={c.f} ground="shadow" mood="sad" />
        <Fig c={crowdCitizen(1).c} p="fold" x={580} y={870} s={0.8} t={c.f} ground="shadow" mood="sad" />
        <Fig c={crowdCitizen(2).c} p="fold" x={1340} y={870} s={0.78} t={c.f} flip ground="shadow" mood="sad" />
        <Fig c={crowdCitizen(3).c} p="fold" x={1480} y={880} s={0.8} t={c.f} flip ground="shadow" mood="sad" />
        {/* Rama small and far at right edge */}
        <Fig c={RAMA} p="stand" x={1720} y={880} s={0.65} t={c.f} flip ground="shadow" mood="calm" />
        <BowGround x={1760} y={880} s={0.65} />
      </Stage>
    ),
    screen: (c) => <TopCard hi="वही लोग, वही मौन" en="Same people, silent now" o={iv(c.lt, [0.4, 0.8, 4.0, 4.4], [0, 1, 1, 0])} />,
  },

  // S24 (86.52-90.70 s | Line 05.01): Split frame left: Vibhishana's joined hands lit warm by pyre (CLOSING MIRROR PART 1)
  {
    id: 'S24',
    t0: 86.52,
    t1: 90.7,
    theme: 'grief',
    cam: [
      [0, 540, 960, 1.0],
      [4.18, 540, 960, 1.08],
    ],
    world: () => null,
    screen: (c) => (
      <>
        <defs>
          <clipPath id="vs3-s24-L">
            <rect x={0} y={0} width={540} height={1920} />
          </clipPath>
          <clipPath id="vs3-s24-R">
            <rect x={540} y={0} width={540} height={1920} />
          </clipPath>
        </defs>
        {/* Left half: Vibhishana joined hands lit warm by fire */}
        <g clipPath="url(#vs3-s24-L)">
          <rect x={0} y={0} width={540} height={1920} fill="#1f1008" />
          <circle cx={270} cy={1100} r={280} fill="#3a1c0c" opacity={0.8} />
          <Fire x={360} y={1160} s={2.2} t={c.f} ph={1} />
          <Fig c={VIB} p={kneelHan('fold')} x={270} y={1240} s={0.88} t={c.f} ground="shadow" mood="sad" />
        </g>
        {/* Right half: Dark twilight */}
        <g clipPath="url(#vs3-s24-R)">
          <rect x={540} y={0} width={540} height={1920} fill="#090d18" />
        </g>
        {/* Gold divider line */}
        <line x1={540} y1={0} x2={540} y2={1920} stroke={GOLD} strokeWidth={3} />
        <TopCard hi="जिसने छोड़ा: चिता जलाई" en="The one who left: lit the pyre" o={iv(c.lt, [0.4, 0.8, 3.7, 4.1], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S25 (90.70-93.55 s | Line 05.02): Dual split frame: Left Vibhishana pyre; Right Rama lowered palm, bow on ground; steady glow bridging base
  {
    id: 'S25',
    t0: 90.7,
    t1: 93.55,
    theme: 'grief',
    cam: [
      [0, 540, 960, 1.08],
      [2.85, 540, 960, 1.15],
    ],
    world: () => null,
    screen: (c) => (
      <>
        <defs>
          <clipPath id="vs3-s25-L">
            <rect x={0} y={0} width={540} height={1920} />
          </clipPath>
          <clipPath id="vs3-s25-R">
            <rect x={540} y={0} width={540} height={1920} />
          </clipPath>
        </defs>
        {/* Left half: Vibhishana with joined hands */}
        <g clipPath="url(#vs3-s25-L)">
          <rect x={0} y={0} width={540} height={1920} fill="#1f1008" />
          <circle cx={270} cy={1100} r={280} fill="#3a1c0c" opacity={0.8} />
          <Fire x={360} y={1160} s={2.2} t={c.f} ph={1} />
          <Fig c={VIB} p={kneelHan('fold')} x={270} y={1240} s={0.88} t={c.f} ground="shadow" mood="sad" />
        </g>
        {/* Right half: Rama standing tall with lowered open palm (bless), bow resting on ground */}
        <g clipPath="url(#vs3-s25-R)">
          <rect x={540} y={0} width={540} height={1920} fill="#141026" />
          <circle cx={810} cy={1100} r={280} fill="#241a3c" opacity={0.8} />
          <Fig c={RAMA_BOW_REST} p="bless" x={810} y={1200} s={0.92} t={c.f} flip ground="shadow" mood="calm" />
          <BowGround x={890} y={1200} s={0.9} />
          <RadiantRays cx={750} cy={1020} r={130} />
        </g>
        {/* Steady pyre glow bridging the bottom seam */}
        <ellipse cx={540} cy={1400} rx={280} ry={70} fill="url(#lz-glow)" opacity={0.75} />
        {/* Gold divider line */}
        <line x1={540} y1={0} x2={540} y2={1920} stroke={GOLD} strokeWidth={3} />
        <TopCard hi="छोड़ा: चिता जलाई | मारा: बैर छोड़ा" en="Left: lit pyre | Killed: let go enmity" size={48} o={iv(c.lt, [0.3, 0.6, 2.5, 2.8], [0, 1, 1, 0])} />
      </>
    ),
  },
];

// ---------------------------------------------------------------- one shot on screen
const ShotView: React.FC<{sh: Shot}> = ({sh}) => {
  const lf = useCurrentFrame();
  const lt = lf / FPS;
  const t = sh.t0 + lt;
  const d = sh.t1 - sh.t0;
  const f = Math.round(t * FPS);
  const ks = sh.cam;
  const cam = [1, 2, 3].map((j) => iv(lt, ks.map((k) => k[0]), ks.map((k) => k[j])));
  const [fx, fy, z] = cam;
  const c: Ctx = {t, lt, f, d, u: clamp01(lt / d), dur: d * FPS};
  const fade = sh.dissolve ? iv(lt, [0, 0.8], [0, 1]) : 1;
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${540 - fx * z} ${960 - fy * z}) scale(${z})`}>{sh.world(c)}</g>
        {sh.screen && sh.screen(c)}
        <rect width={1080} height={1920} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={1080} height={1920} filter="url(#lz-paper)" opacity={0.45} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- global layers: title plate, shloka card, subtitles
const TitlePlate: React.FC<{o: number}> = ({o}) => (
  <g opacity={o}>
    <rect x={60} y={180} width={960} height={200} rx={28} fill="#1a0806" opacity={0.78} stroke={GOLD} strokeWidth={2.5} />
    <text
      x={540}
      y={260}
      textAnchor="middle"
      fontFamily="Shobhika, 'Devanagari MT', serif"
      fontSize={56}
      fill="#f6d68a"
      stroke="#3a0a06"
      strokeWidth={1.5}
    >
      जिसने छोड़ा, उसी ने जलाई चिता
    </text>
    <text x={540} y={328} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontStyle="italic" fontSize={30} fill="#f0d9a0">
      Ravana's killer ordered his last rites.
    </text>
  </g>
);

const ChantCard: React.FC<{ln: Line; t: number; o: number}> = ({ln, t, o}) => {
  const verses = ln.say.split(/(?<=[।॥])\s*/).map((s) => s.trim()).filter(Boolean);
  const total = verses.join(' ').split(/\s+/).length;
  const p = clamp01(t / Math.max(0.1, (ln.end - ln.start) * 0.92));
  const lit = Math.floor(p * total) + 1;
  const cut = ln.cap.indexOf(' — ');
  const ref = cut >= 0 ? ln.cap.slice(0, cut) : '';
  const meaning = cut >= 0 ? ln.cap.slice(cut + 3) : ln.cap;
  const boxA = iv(t, [0, 0.5], [0, 1]);
  let w = 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 680,
        height: 580,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: o,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 940,
          padding: '32px 38px',
          background: `rgba(18,8,6,${0.76 * boxA})`,
          border: `3px solid rgba(242,193,78,${boxA})`,
          borderRadius: 26,
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
        }}
      >
        {ref && (
          <div style={{fontFamily: 'Baskerville, Georgia, serif', letterSpacing: 3, fontSize: 24, color: '#f0d9a0', marginBottom: 14}}>
            {ref}
          </div>
        )}
        {verses.map((v, vi) => (
          <div key={vi} style={{fontFamily: "Shobhika, 'Devanagari MT', serif", fontSize: 54, lineHeight: 1.4}}>
            {v.split(/\s+/).map((word, wi) => {
              w++;
              const on = w <= lit;
              return (
                <span
                  key={wi}
                  style={{
                    color: on ? '#ffe08a' : '#7a5a30',
                    textShadow: on ? '0 0 16px rgba(255,200,90,0.85)' : 'none',
                    marginRight: 12,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        ))}
        <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: 30, color: '#fbf1dc', marginTop: 18, lineHeight: 1.35}}>
          {meaning}
        </div>
      </div>
    </div>
  );
};

const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  // Subtitles are strictly hidden during chant
  const subO = cur && !cur.chant ? iv(t, [cur.start - 0.1, cur.start + 0.02, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;
  const chantDim = chant ? iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 0.5, 0.5, 0]) : 0;
  const titleO = iv(t, [0, 3.8, 4.2], [1, 1, 0]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        {chantDim > 0 && <rect width={1080} height={1920} fill="#000" opacity={chantDim} />}
        {titleO > 0 && <TitlePlate o={titleO} />}
      </svg>
      {chant && <ChantCard ln={chant} t={t - chant.start} o={iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 1, 1, 0])} />}
      {cur && !cur.chant && subO > 0 && (
        // Subtitle on dark rounded band at exactly 260 px above canvas bottom (canvas y 1660)
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 260, opacity: subO, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
          <div
            style={{
              background: 'rgba(12,6,4,0.76)',
              borderRadius: 16,
              padding: '12px 26px',
              boxShadow: '0 2px 14px rgba(0,0,0,0.6)',
              fontFamily: 'Baskerville, Georgia, serif',
              fontVariant: 'small-caps',
              fontSize: 52,
              letterSpacing: 1.5,
              lineHeight: 1.25,
              color: '#fbf1dc',
              textAlign: 'center',
              textShadow: '0 2px 6px #000',
            }}
          >
            {cur.cap}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const HUNTER_ALMS: Char = CAST.hunter.c;

// ---------------------------------------------------------------- the Short
export const VibS3Short: React.FC = () => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="vs-sil" x="-20%" y="-20%" width="140%" height="140%">
          {/* dimmed puppet for flyers and citizens (no flat silhouette) */}
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.72" intercept="0.01" />
            <feFuncG type="linear" slope="0.7" intercept="0.01" />
            <feFuncB type="linear" slope="0.78" intercept="0.02" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
    {SHOTS.map((sh, i) => {
      const from = FR(sh.t0);
      const last = i === SHOTS.length - 1;
      const to = last ? STORY_FRAME : FR(sh.t1 + 0.8);
      return (
        <Sequence key={sh.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotView sh={sh} />
        </Sequence>
      );
    })}
    <FilmOverlay />
    <Sequence from={STORY_FRAME}>
      <LeelaShortOutro />
    </Sequence>
    <Audio src={staticFile('film-r-vibhishana-leela-s3/mix.wav')} />
  </AbsoluteFill>
);
