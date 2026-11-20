// Vibhishana Short s2 (Leela standard, 9:16, 1080x1920, 30 fps). Id: VibS2Short.
// Picture per channel/scripts/drafts/film-r-vibhishana-leela-s2/visual-plan.md (23 shots, real voice times).
// Voice is FINAL: public/film-r-vibhishana-leela-s2/voice.wav + timeline.json.
// World = the 1920x1080 scene. Each shot has a camera [line time, focus x, focus y, zoom] that maps the world into the
// 9:16 frame: canvas = (540, 960) + zoom * (world - focus). Overlay cards, orbs and split frames are drawn in canvas px.
// Rig, places, props and sitting/kneeling poses are reused as they are.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, INK, ItemArt, pose as basePose} from '../Figure';
import type {Char, Mood, PoseData, PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Defs, Dust, Orb} from '../Set';
import {ShoreCamp, SeaDusk, DoveTree, DOVE_BRANCH, DOVE_HUNTER} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {Dove} from '../Creatures';
import {LeelaShortOutro, SHORT_OUTRO_SEC} from '../Bookends';
import {sitCross, kneelHan} from '../films/VibhishanaPoses';
import timeline from '../../../public/film-r-vibhishana-leela-s2/timeline.json';

const FPS = 30;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const FR = (s: number) => Math.round(s * FPS);

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
const LINES = timeline.lines as unknown as Line[];
const STORY_END: number = LINES[LINES.length - 1].next ?? LINES[LINES.length - 1].end; // 87.96 s: outro starts
export const VIB_S2_FRAMES = FR(STORY_END) + Math.round(SHORT_OUTRO_SEC * FPS); // 92.46 s total

// ---------------------------------------------------------------- cast presets
const RAMA: Char = CAST.rama.c;
const VIB: Char = CAST.vibhishana.c;
const VIB_G: Char = {...CAST.vibhishana.c, itemR: 'gada'};
const SUGRIVA: Char = CAST.sugriva.c;
const HUNTER: Char = CAST.hunter.c;
const SITA: Char = CAST.sita.c;
const RAVANA: Char = CAST.ravana.c;

const VANARA_LOOKS = [
  {skin: '#b88a58', skinD: '#8c6232', hc: '#8a5a2a', lc: '#7a3a2a', lcD: '#5a2a1c'},
  {skin: '#8f8a86', skinD: '#6a6662', hc: '#6a6662', lc: '#3a5a7a', lcD: '#274260', muzzle: '#e6ddd0'},
  {skin: '#c99a4a', skinD: '#9c7430', hc: '#a8782a', lc: '#4a6a3a', lcD: '#334a28'},
  {skin: '#7a5238', skinD: '#583824', hc: '#3a2418', lc: '#8a6a2a', lcD: '#664c1a'},
  {skin: '#d8b078', skinD: '#b0884e', hc: '#b8802a', lc: '#5a3a6a', lcD: '#3e2650'},
  {skin: '#a8784a', skinD: '#7c5630', hc: '#5a3a1a', lc: '#2a6a6a', lcD: '#1c4e4e'},
];
const vanara = (i: number): Char => (i === 0 ? CAST.vanara.c : {...CAST.vanara.c, id: `vanara${i}`, ...VANARA_LOOKS[i % VANARA_LOOKS.length]});

// ---------------------------------------------------------------- figure & prop helpers
// Mats: a ground sitter always has a mat or a soft shadow under him (never floats)
const Mat: React.FC<{s: number; kind: 'mat' | 'shadow' | 'grove'}> = ({s, kind}) => {
  if (kind === 'shadow') {
    return <ellipse cx={0} cy={4} rx={150 * s} ry={20 * s} fill="#000" opacity={0.32} />;
  }
  if (kind === 'grove') {
    return (
      <g transform={`scale(${s})`}>
        <ellipse cx={0} cy={8} rx={190} ry={28} fill="#000" opacity={0.35} />
        <ellipse cx={0} cy={4} rx={180} ry={26} fill="#2e3820" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={0} cy={2} rx={166} ry={22} fill="#445830" />
        {Array.from({length: 14}, (_, i) => {
          const a = (i / 14) * Math.PI * 2 + 0.3;
          return <ellipse key={i} cx={Math.cos(a) * 130 * 0.75} cy={2 + Math.sin(a) * 12 * 0.75} rx={8} ry={4} fill="#627a44" opacity={0.8} />;
        })}
      </g>
    );
  }
  return (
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
};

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
  ground?: 'mat' | 'shadow' | 'grove';
  sil?: boolean;
}> = ({c, p, x, y, s, t, flip = false, mood = 'calm', talk = 0, ground, sil = false}) => {
  const pp = p === 'fold' ? {...basePose('fold', t), elR: -140} : p;
  return (
    <g filter={sil ? 'url(#vs-sil)' : undefined}>
      {ground && <g transform={`translate(${x} ${y})`}><Mat s={s} kind={ground} /></g>}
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

// stylized Ashoka tree for S15 (Ashoka vatika, drooping red-gold leaves)
const AshokaTree: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Trunk: graceful slender curved bark */}
    <path d="M -15 0 C -20 -150 -60 -300 -40 -480 C -25 -580 20 -680 10 -800" fill="none" stroke={INK} strokeWidth={32} strokeLinecap="round" />
    <path d="M -15 0 C -20 -150 -60 -300 -40 -480 C -25 -580 20 -680 10 -800" fill="none" stroke="#4a2e18" strokeWidth={24} strokeLinecap="round" />
    {/* Drooping branches with weeping leaves */}
    {[
      {x: -40, y: -480, d: 'M 0 0 C -80 -20 -140 40 -180 140', leafRot: 40},
      {x: -25, y: -580, d: 'M 0 0 C 80 -40 160 20 200 120', leafRot: -30},
      {x: 0, y: -680, d: 'M 0 0 C -90 -40 -150 20 -210 100', leafRot: 50},
      {x: 10, y: -760, d: 'M 0 0 C 70 -50 140 -10 180 80', leafRot: -40},
      {x: 10, y: -800, d: 'M 0 0 C -40 -60 -90 -20 -120 60', leafRot: 30},
    ].map((b, i) => (
      <g key={i} transform={`translate(${b.x} ${b.y})`}>
        <path d={b.d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d={b.d} fill="none" stroke="#4a2e18" strokeWidth={10} strokeLinecap="round" />
        {/* Leaf clusters: drooping lanceolate copper/red-gold leaves */}
        {[-40, -20, 0, 20, 40].map((dx, j) => (
          <g key={j} transform={`translate(${dx * 2} ${60 + Math.abs(dx)}) rotate(${b.leafRot + dx * 0.5})`}>
            <path d="M 0 0 C 8 20 12 50 0 80 C -12 50 -8 20 0 0 Z" fill={j % 2 === 0 ? '#8b2518' : '#d96a28'} stroke={INK} strokeWidth={2} />
            <path d="M 0 0 L 0 75" stroke="#f6c25a" strokeWidth={1.5} opacity={0.7} />
          </g>
        ))}
        {/* Red flower cluster */}
        <circle cx={b.leafRot > 0 ? -120 : 120} cy={60} r={14} fill="#e85a20" stroke={INK} strokeWidth={2} />
        <circle cx={b.leafRot > 0 ? -110 : 130} cy={50} r={10} fill="#f49a30" />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- scene building blocks
type Ctx = {t: number; lt: number; f: number; d: number; u: number; dur: number};
const PL = {camp: ShoreCamp, dusk: SeaDusk, dovetree: DoveTree} as const;
const PLACE: Record<keyof typeof PL, React.FC<PlaceProps>> = PL;

// backdrop extended past the 1920x1080 place
const Ext: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g transform="translate(-800 -900)"><ThemeBackdrop theme={theme} t={f} w={3520} h={2900} groundY={1760} id={`${id}-bd`} /></g>
);

const FLOOR: Record<keyof typeof PL, string> = {camp: '#4a3420', dusk: '#1c2a3a', dovetree: '#3a2e1c'};

// stage with its characters between back and front layers (fire disabled for dovetree per Valmiki 6.18 & draft)
const Stage: React.FC<{kind: keyof typeof PL; theme: ThemeId; ctx: Ctx; id: string; fire?: boolean; children?: React.ReactNode}> = ({
  kind,
  theme,
  ctx,
  id,
  fire,
  children,
}) => {
  const P = PLACE[kind];
  return (
    <>
      <Ext theme={theme} f={ctx.f} id={id} />
      <rect x={-800} y={1040} width={3520} height={1200} fill={FLOOR[kind]} />
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-p`} layer="back" fire={fire} />
      {/* For dovetree, ensure stone chabutra cover over platform fire coordinates (960, 940) */}
      {kind === 'dovetree' && (
        <g transform="translate(960 940)">
          <ellipse cx={0} cy={6} rx={110} ry={26} fill="#4a3a28" stroke={INK} strokeWidth={3} />
          <ellipse cx={0} cy={0} rx={98} ry={20} fill="#6d5840" />
          <ellipse cx={-20} cy={-2} rx={16} ry={6} fill="#c2372b" opacity={0.7} />
          <circle cx={25} cy={2} r={8} fill="#c9953a" opacity={0.6} />
        </g>
      )}
      {children}
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-f`} layer="front" fire={fire} />
    </>
  );
};

// top band card (canvas px): Devanagari line over an English line
const TopCard: React.FC<{hi: string; en: string; o: number; size?: number; y?: number}> = ({hi, en, o, size = 66, y = 232}) => (
  <g opacity={o}>
    <rect x={100} y={y} width={880} height={140} rx={26} fill="#1a0806" opacity={0.76} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={y + 66} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={size} fill="#f6d68a">{hi}</text>
    <text x={540} y={y + 112} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={30} letterSpacing={2} fill="#fbf1dc">{en}</text>
  </g>
);

// light rays radiating from a palm or divine source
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

// faint gold rangoli on the divine floor
const Rangoli: React.FC = () => (
  <g opacity={0.4}>
    {[[420, 100], [300, 70], [180, 40]].map(([rx, ry], i) => (
      <ellipse key={i} cx={960} cy={1400} rx={rx} ry={ry} fill="none" stroke={GOLD} strokeWidth={4 - i} />
    ))}
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={960 + Math.cos(a) * 300} cy={1400 + Math.sin(a) * 70} r={9} fill={GOLD} />;
    })}
    <circle cx={960} cy={1400} r={22} fill={GOLD} />
  </g>
);

// helper for the small memory orb with hunter and bowing dove
const DoveMemoryOrb: React.FC<{x: number; y: number; r: number; open: number; t: number; id: string}> = ({x, y, r, open, t, id}) => (
  <Orb x={x} y={y} r={r} open={open} t={t} tint="memory" id={id}>
    <rect x={-r} y={-r} width={r * 2} height={r * 2} fill="#2a1808" />
    {/* Ground banyan root */}
    <path d={`M ${-r * 0.9} ${r * 0.35} Q 0 ${r * 0.22} ${r * 0.9} ${r * 0.38}`} fill="none" stroke="#5a3a22" strokeWidth={r * 0.12} strokeLinecap="round" />
    <g transform={`translate(${-r * 0.35} ${r * 0.36}) scale(${r * 0.0032})`}>
      <Fig c={HUNTER} p={kneelHan('fold')} x={0} y={0} s={0.86} t={t} mood="sad" />
    </g>
    <g transform={`translate(${r * 0.35} ${r * 0.22}) scale(${-r * 0.0032} ${r * 0.0032})`}>
      <Dove t={t} mode="bow" />
    </g>
  </Orb>
);

// ---------------------------------------------------------------- the 23 shots (lt = seconds since shot start)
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
  // S01 (0.00-4.35 s): Cover / Hook. Hunter & dove in orb upper-left; Rama large lower-right at shore fire
  {
    id: 'S01',
    t0: 0,
    t1: 4.35,
    theme: 'talk',
    cam: [[0, 1150, 800, 1.35], [3.5, 1150, 770, 1.55], [4.35, 1150, 760, 1.55]],
    world: (c) => (
      <Stage kind="camp" theme="talk" ctx={c} id="s01">
        {/* Rama seated beside campfire on reed mat, calm profile, facing left toward the orb */}
        <Fig c={RAMA} p={sitCross('rest')} x={1400} y={968} s={0.92} t={c.f} flip ground="mat" />
      </Stage>
    ),
    screen: (c) => (
      <>
        {/* Warm amber memory orb upper-left: hunter on root facing right, dove on branch facing left bowing */}
        <Orb x={300} y={590} r={210} open={1} t={c.f} tint="memory" id="s01o">
          <rect x={-210} y={-210} width={420} height={420} fill="#2a1808" />
          {/* Exposed banyan root & low branch */}
          <path d="M -210 130 Q -70 100 40 140 Q 130 170 210 140" fill="none" stroke="#5a3a22" strokeWidth={32} strokeLinecap="round" />
          <path d="M 30 50 Q 110 50 200 30" fill="none" stroke="#5a3a22" strokeWidth={16} strokeLinecap="round" />
          {/* Hunter on root, kneelHan, facing right */}
          <Fig c={HUNTER} p={kneelHan('fold')} x={-90} y={130} s={0.52} t={c.f} mood="sad" />
          {/* Dove bowing on branch, facing left toward hunter */}
          <g transform="translate(110 40) scale(-0.46 0.46)">
            <Dove t={c.f} mode="bow" />
          </g>
        </Orb>
      </>
    ),
  },

  // S02 (4.35-9.31 s): Rama profile close-up, five dim flyers in copper dusk sky above him
  {
    id: 'S02',
    t0: 4.35,
    t1: 9.31,
    theme: 'talk',
    cam: [[0, 1360, 780, 1.8], [4.96, 1360, 720, 1.7]],
    dissolve: true,
    world: (c) => (
      <Stage kind="camp" theme="talk" ctx={c} id="s02">
        <Fig c={RAMA} p={sitCross('rest')} x={1400} y={968} s={0.95} t={c.f} flip ground="mat" />
        {/* Above in copper sky: five dim flyers on cloud bases in the vertical clearance zone */}
        <CloudBase x={1300} y={400} s={0.38} />
        <Fig c={VIB_G} p="hold" x={1300} y={385} s={0.35} t={c.f} sil />
        <CloudBase x={1170} y={450} s={0.35} />
        <Fig c={CAST.anala.c} p="fold" x={1170} y={440} s={0.33} t={c.f} sil />
        <CloudBase x={1430} y={450} s={0.35} />
        <Fig c={CAST.panasa.c} p="bless" x={1430} y={440} s={0.33} t={c.f} flip sil />
        <CloudBase x={1100} y={500} s={0.34} />
        <Fig c={CAST.sampati.c} p="hold" x={1100} y={490} s={0.32} t={c.f} sil />
        <CloudBase x={1500} y={500} s={0.34} />
        <Fig c={CAST.pramati.c} p="think" x={1500} y={490} s={0.32} t={c.f} flip sil />
      </Stage>
    ),
    screen: (c) => (
      <>
        {/* Dove memory orb glows beside Rama at left */}
        <DoveMemoryOrb x={260} y={780} r={120} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} id="s02do" />
        <TopCard y={150} hi="रावण का भाई" en="Ravana's brother" o={iv(c.lt, [0.65, 0.9, 3.6, 3.9], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S03 (9.31-14.50 s): Shloka card opening (6.18.33). Rama in divine orb top-centre, abhaya palm glowing
  {
    id: 'S03',
    t0: 9.31,
    t1: 14.50,
    theme: 'divine',
    cam: [[0, 960, 540, 1.0], [5.19, 960, 530, 1.05]],
    dissolve: true,
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s03" />
        <circle cx={960} cy={520} r={520} fill="url(#lz-glow)" opacity={0.5} />
        <Rangoli />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <>
        {/* Rama in divine orb top-centre with glowing abhaya blessing palm */}
        <Orb x={540} y={450} r={190} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="dream" id="s03o">
          <rect x={-200} y={-200} width={400} height={400} fill="#0c1a2e" />
          <rect x={-200} y={70} width={400} height={200} fill="#0a2038" />
          <Fig c={RAMA} p="bless" x={0} y={200} s={0.52} t={c.f} />
          <RadiantRays cx={-24} cy={-20} r={120} />
        </Orb>
        {/* Small dove orb holds at left edge */}
        <DoveMemoryOrb x={150} y={480} r={110} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} id="s03do" />
      </>
    ),
  },

  // S04 (14.50-20.00 s): Shloka card line 2 glowing. Halo disc with rays (empty halo hold)
  {
    id: 'S04',
    t0: 14.50,
    t1: 20.00,
    theme: 'divine',
    cam: [[0, 960, 540, 1.0], [5.5, 960, 520, 1.08]],
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s04" />
        <Rangoli />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <>
        <Orb x={540} y={450} r={190} open={1} t={c.f} tint="dream" id="s04o">
          <circle r={150} fill="url(#lz-glow)" opacity={0.8} />
          <RadiantRays cx={0} cy={0} r={160} />
        </Orb>
        <DoveMemoryOrb x={150} y={480} r={110} open={1} t={c.f} id="s04do" />
      </>
    ),
  },

  // S05 (20.00-26.41 s): Push into Rama's glowing abhaya palm in the divine orb
  {
    id: 'S05',
    t0: 20.00,
    t1: 26.41,
    theme: 'divine',
    cam: [[0, 960, 540, 1.0], [6.41, 960, 540, 1.25]],
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s05" />
        <circle cx={960} cy={520} r={520} fill="url(#lz-glow)" opacity={0.5} />
        <Rangoli />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <>
        <Orb x={540} y={450} r={iv(c.lt, [0, 6.4], [190, 235])} open={1} t={c.f} tint="dream" id="s05o">
          <rect x={-260} y={-260} width={520} height={520} fill="#0c1a2e" />
          <rect x={-260} y={80} width={520} height={260} fill="#0a2038" />
          <Fig c={RAMA} p="bless" x={0} y={220} s={0.54} t={c.f} />
          <RadiantRays cx={-24} cy={-20} r={150} />
        </Orb>
        <DoveMemoryOrb x={150} y={480} r={110} open={1} t={c.f} id="s05do" />
      </>
    ),
  },

  // S06 (26.41-28.41 s): ShoreCamp wide, campfire smoking, vanara camp at dusk
  {
    id: 'S06',
    t0: 26.41,
    t1: 28.41,
    theme: 'war',
    cam: [[0, 800, 600, 1.0], [2.0, 1100, 600, 1.05]],
    dissolve: true,
    world: (c) => <Stage kind="camp" theme="war" ctx={c} id="s06" />,
  },

  // S07 (28.41-32.91 s): Tilt up to five flyers in copper sky on cloud bases
  {
    id: 'S07',
    t0: 28.41,
    t1: 32.91,
    theme: 'war',
    cam: [[0, 960, 480, 1.2], [4.5, 960, 430, 1.3]],
    world: (c) => (
      <Stage kind="dusk" theme="war" ctx={c} id="s07">
        <CloudBase x={960} y={420} s={0.55} />
        <Fig c={VIB_G} p="hold" x={960} y={405} s={0.5} t={c.f} sil />
        <CloudBase x={770} y={480} s={0.5} />
        <Fig c={CAST.anala.c} p="fold" x={770} y={470} s={0.48} t={c.f} sil />
        <CloudBase x={1150} y={480} s={0.5} />
        <Fig c={CAST.panasa.c} p="bless" x={1150} y={470} s={0.48} t={c.f} flip sil />
        <CloudBase x={690} y={560} s={0.48} />
        <Fig c={CAST.sampati.c} p="hold" x={690} y={550} s={0.46} t={c.f} sil />
        <CloudBase x={1230} y={560} s={0.48} />
        <Fig c={CAST.pramati.c} p="think" x={1230} y={550} s={0.46} t={c.f} flip sil />
      </Stage>
    ),
    screen: (c) => <TopCard hi="विभीषण" en="Vibhishana" o={iv(c.lt, [0.6, 0.9, 3.5, 3.8], [0, 1, 1, 0])} />,
  },

  // S08 (32.91-37.53 s): Sugriva shouting, raised fist on branch, 2 vanaras behind with rocks
  {
    id: 'S08',
    t0: 32.91,
    t1: 37.53,
    theme: 'war',
    cam: [[0, 660, 780, 1.8], [4.62, 660, 740, 2.1]],
    world: (c) => (
      <Stage kind="camp" theme="war" ctx={c} id="s08">
        <Fig c={vanara(1)} p="hold" x={380} y={970} s={0.88} t={c.f} mood="angry" />
        <Fig c={vanara(2)} p="hold" x={490} y={966} s={0.88} t={c.f} mood="angry" />
        {/* Sugriva standing left facing right, fist raised, mouth moving */}
        <Fig c={SUGRIVA} p="point" x={680} y={968} s={0.96} t={c.f} mood="angry" talk={talkTone(c)} />
      </Stage>
    ),
  },

  // S09 (37.53-41.75 s): Rama seated, hand rises calmly, amber memory orb blooms with banyan tree
  {
    id: 'S09',
    t0: 37.53,
    t1: 41.75,
    theme: 'war',
    cam: [[0, 1380, 820, 1.8], [4.22, 1340, 800, 2.2]],
    world: (c) => (
      <Stage kind="camp" theme="war" ctx={c} id="s09">
        <Fig c={RAMA} p={sitCross('talk')} x={1400} y={968} s={0.92} t={c.f} flip ground="mat" talk={talkTone(c)} />
      </Stage>
    ),
    screen: (c) => (
      <>
        {/* Blooming amber memory orb with banyan tree silhouette inside */}
        <Orb x={380} y={720} r={iv(c.lt, [0.3, 1.5], [10, 190])} open={iv(c.lt, [0.3, 1.5], [0, 1])} t={c.f} tint="memory" id="s09o">
          <rect x={-200} y={-200} width={400} height={400} fill="#3a2210" />
          <path d="M 0 160 L 0 -40 C -80 -120 -140 -80 -160 0 C -60 -180 60 -180 160 0 C 140 -80 80 -120 0 -40 Z" fill="#5a3a22" />
          <circle cx={-50} cy={-60} r={60} fill="#2f4a24" opacity={0.8} />
          <circle cx={50} cy={-60} r={60} fill="#2f4a24" opacity={0.8} />
          <circle cx={0} cy={-90} r={70} fill="#3e5e2e" opacity={0.9} />
        </Orb>
        <TopCard hi="कबूतर की कथा" en="Story of a dove" o={iv(c.lt, [0.97, 1.3, 3.6, 3.97], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S10 (41.75-43.61 s): Parable world (DoveTree): ancient banyan at dusk, rain falling. Dove perched. NO fire!
  {
    id: 'S10',
    t0: 41.75,
    t1: 43.61,
    theme: 'divine',
    cam: [[0, 960, 540, 1.0], [1.86, 990, 500, 1.15]],
    world: (c) => (
      <Stage kind="dovetree" theme="divine" ctx={c} id="s10" fire={false}>
        {/* Dove perched on low branch, facing left */}
        <g transform={`translate(${DOVE_BRANCH.x} ${DOVE_BRANCH.y}) scale(-0.5 0.5)`}>
          <Dove t={c.f} mode="perch" />
        </g>
      </Stage>
    ),
  },

  // S11 (43.61-47.06 s): Hunter standing with net; bamboo cage on ground with trapped mate; dove looks down
  {
    id: 'S11',
    t0: 43.61,
    t1: 47.06,
    theme: 'divine',
    cam: [[0, 600, 780, 1.35], [3.45, 680, 780, 1.35]],
    world: (c) => (
      <Stage kind="dovetree" theme="divine" ctx={c} id="s11" fire={false}>
        {/* Hunter standing left facing right with net */}
        <Fig c={HUNTER} p="stand" x={520} y={940} s={0.88} t={c.f} mood="calm" />
        {/* Caged mate on the ground */}
        <g transform="translate(740 940) scale(0.58)">
          <Dove t={c.f} caged={true} />
        </g>
        {/* Dove on branch looking down */}
        <g transform="translate(1040 440) scale(-0.48 0.48)">
          <Dove t={c.f} mode="perch" />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="बंदी साथिन" en="The captive mate" o={iv(c.lt, [0.4, 0.7, 2.5, 2.8], [0, 1, 1, 0])} />,
  },

  // S12 (47.06-52.48 s): Close-up of shivering hunter on root, breath mist, rain. Dove looks down with sorrow
  {
    id: 'S12',
    t0: 47.06,
    t1: 52.48,
    theme: 'divine',
    cam: [[0, 690, 780, 1.8], [5.42, 690, 750, 2.15]],
    world: (c) => {
      const breathPhase = (c.f % 45) / 45;
      return (
        <Stage kind="dovetree" theme="divine" ctx={c} id="s12" fire={false}>
          {/* Shivering hunter on root, arms wrapped */}
          <Fig c={HUNTER} p={kneelHan('fold')} x={DOVE_HUNTER.x} y={DOVE_HUNTER.y} s={0.94} t={c.f} mood="sad" />
          {/* Breath mist puff */}
          <ellipse
            cx={DOVE_HUNTER.x + 35 + breathPhase * 18}
            cy={DOVE_HUNTER.y - 170 - breathPhase * 10}
            rx={10 + breathPhase * 12}
            ry={5 + breathPhase * 6}
            fill="#e0e8f0"
            opacity={0.4 * (1 - breathPhase)}
          />
          {/* Dove looking down from low branch above */}
          <g transform="translate(820 560) scale(-0.45 0.45)">
            <Dove t={c.f} mode="perch" />
          </g>
        </Stage>
      );
    },
  },

  // S13 (52.48-57.42 s): Parable climax: dove drops to root, bows low offering body; hunter's hands rise in wonder
  {
    id: 'S13',
    t0: 52.48,
    t1: 57.42,
    theme: 'divine',
    cam: [[0, 720, 840, 1.4], [4.95, 720, 840, 1.6]],
    world: (c) => (
      <Stage kind="dovetree" theme="divine" ctx={c} id="s13" fire={false}>
        {/* Hunter on root, kneeling, hands rising in wonder, shivering easing */}
        <Fig c={HUNTER} p={kneelHan('talk')} x={640} y={936} s={0.88} t={c.f} mood="wonder" />
        {/* Dove on root before him, bowing low with wings spread and offered */}
        <g transform="translate(800 910) scale(-0.55 0.55)">
          <Dove t={c.f} mode="bow" />
        </g>
        {/* Warm backlight glow between them (NO fire, NO gore) */}
        <circle cx={720} cy={880} r={140} fill="url(#lz-glow)" opacity={0.4} />
      </Stage>
    ),
  },

  // S14 (57.42-59.66 s): Twist Part 1 (Left Half Lights Up): hunter with caged mate, right half is completely dark
  {
    id: 'S14',
    t0: 57.42,
    t1: 59.66,
    theme: 'grief',
    cam: [[0, 540, 960, 1.0], [2.24, 540, 960, 1.08]],
    world: () => null,
    screen: (c) => (
      <>
        <defs>
          <clipPath id="vs2-L"><rect x={0} y={0} width={540} height={1920} /></clipPath>
        </defs>
        {/* Left half lit in cold blue tone */}
        <g clipPath="url(#vs2-L)">
          <rect x={0} y={0} width={540} height={1920} fill="#141c2b" />
          <rect x={0} y={1150} width={540} height={770} fill="#0d141e" />
          {/* Bare root */}
          <path d="M 0 1150 Q 200 1130 540 1170" fill="none" stroke="#3e2a18" strokeWidth={28} strokeLinecap="round" />
          {/* Hunter kneeling beside cage facing right */}
          <Fig c={HUNTER} p={kneelHan('fold')} x={180} y={1150} s={0.65} t={c.f} mood="sad" />
          <g transform="translate(360 1150) scale(0.5)"><Dove t={c.f} caged={true} /></g>
          <rect x={0} y={0} width={540} height={1920} fill="#0a1a3a" opacity={0.35} />
        </g>
        {/* Right half completely dark */}
        <rect x={540} y={0} width={540} height={1920} fill="#000" />
        <line x1={540} y1={0} x2={540} y2={1920} stroke={GOLD} strokeWidth={2} opacity={0.6} />
        <TopCard hi="शिकारी ने साथिन" en="The hunter took the mate" o={iv(c.lt, [0.38, 0.6, 1.7, 1.98], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S15 (59.66-62.10 s): Twist Part 2 (Dual Split Frame): Left hunter & cage; Right Ashoka vatika Sita & Ravana
  {
    id: 'S15',
    t0: 59.66,
    t1: 62.10,
    theme: 'grief',
    cam: [[0, 540, 960, 1.08], [2.44, 540, 960, 1.15]],
    world: () => null,
    screen: (c) => (
      <>
        <defs>
          <clipPath id="vs2-s15-L"><rect x={0} y={0} width={540} height={1920} /></clipPath>
          <clipPath id="vs2-s15-R"><rect x={540} y={0} width={540} height={1920} /></clipPath>
        </defs>
        {/* Left half: Hunter & caged mate held */}
        <g clipPath="url(#vs2-s15-L)">
          <rect x={0} y={0} width={540} height={1920} fill="#141c2b" />
          <rect x={0} y={1150} width={540} height={770} fill="#0d141e" />
          <path d="M 0 1150 Q 200 1130 540 1170" fill="none" stroke="#3e2a18" strokeWidth={28} strokeLinecap="round" />
          <Fig c={HUNTER} p={kneelHan('fold')} x={180} y={1150} s={0.65} t={c.f} mood="sad" />
          <g transform="translate(360 1150) scale(0.5)"><Dove t={c.f} caged={true} /></g>
          <rect x={0} y={0} width={540} height={1920} fill="#0a1a3a" opacity={0.35} />
        </g>
        {/* Right half: Ashoka vatika Sita on bare mat + 10-headed Ravana */}
        <g clipPath="url(#vs2-s15-R)">
          {/* Indigo dusk background */}
          <rect x={540} y={0} width={540} height={1920} fill="#0c1220" />
          <rect x={540} y={1160} width={540} height={760} fill="#121a28" />
          {/* Single Ashoka tree with drooping red-gold leaves */}
          <AshokaTree x={760} y={1160} s={0.88} />
          {/* Sita on bare grove grass mat, head bowed, sad, facing right */}
          <Fig c={SITA} p={sitCross('think')} x={680} y={1180} s={0.65} t={c.f} mood="sad" ground="grove" />
          {/* 10-headed Ravana towering over her, facing left */}
          <Fig c={RAVANA} p="proud" x={930} y={1180} s={0.72} t={c.f} flip mood="angry" />
        </g>
        {/* Thin gold dividing line down canvas x: 540 */}
        <line x1={540} y1={0} x2={540} y2={1920} stroke={GOLD} strokeWidth={4} />
        <TopCard hi="शिकारी ने साथिन | रावण ने सीता" en="Hunter: mate | Ravana: Sita" size={50} o={iv(c.lt, [0.14, 0.35, 1.9, 2.14], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S16 (62.10-63.28 s): SAG POINT - The Silence. Sharp cut to wide frozen camp, Sugriva's fist lowering, real silence
  {
    id: 'S16',
    t0: 62.10,
    t1: 63.28,
    theme: 'grief',
    cam: [[0, 960, 600, 1.0], [1.18, 960, 600, 1.02]],
    dissolve: false,
    world: (c) => {
      // Sugriva's raised fist slowly lowering to his side over 1.18 s
      const dropP = clamp01(c.lt / 1.18);
      const sugrivaPose: PoseData = {
        ...basePose('stand', c.f),
        shR: iv(dropP, [0, 1], [-60, 15]),
        elR: iv(dropP, [0, 1], [-50, -15]),
        handR: dropP > 0.7 ? 'relax' : 'fist',
        head: 4,
        torso: 4,
      };
      return (
        <Stage kind="camp" theme="grief" ctx={c} id="s16">
          <Fig c={SUGRIVA} p={sugrivaPose} x={660} y={968} s={0.92} t={c.f} mood="calm" />
          <Fig c={RAMA} p={sitCross('rest')} x={1400} y={968} s={0.92} t={c.f} flip ground="mat" />
          <Dust t={c.f} n={16} />
        </Stage>
      );
    },
    screen: () => <rect width={1080} height={1920} fill="#050a14" opacity={0.3} />,
  },

  // S17 (63.28-70.11 s): Rama close quote. Gentle face, abhaya blessing palm, Sugriva bows head
  {
    id: 'S17',
    t0: 63.28,
    t1: 70.11,
    theme: 'divine',
    cam: [[0, 1340, 800, 2.0], [6.83, 1340, 770, 2.3]],
    world: (c) => (
      <Stage kind="camp" theme="divine" ctx={c} id="s17">
        <Fig c={SUGRIVA} p="fold" x={880} y={968} s={0.88} t={c.f} mood="calm" />
        <Fig c={RAMA} p={sitCross('talk')} x={1400} y={968} s={0.94} t={c.f} flip ground="mat" talk={talkTone(c)} />
      </Stage>
    ),
    screen: () => <rect width={1080} height={1920} fill="url(#lz-glow)" opacity={0.2} />,
  },

  // S18 (70.11-75.86 s): Palm beacon to sky; golden dawn light flooding up to 5 flyers
  {
    id: 'S18',
    t0: 70.11,
    t1: 75.86,
    theme: 'divine',
    cam: [[0, 1300, 680, 1.5], [5.75, 1260, 620, 1.8]],
    world: (c) => (
      <Stage kind="camp" theme="divine" ctx={c} id="s18">
        <Fig c={RAMA} p={sitCross('talk')} x={1400} y={968} s={0.94} t={c.f} flip ground="mat" />
        {/* Palm beacon radiation */}
        <RadiantRays cx={1340} cy={820} r={280} />
        {/* In upper frame, flyers catch the golden glow */}
        <CloudBase x={1260} y={230} s={0.44} />
        <Fig c={VIB_G} p="hold" x={1260} y={215} s={0.4} t={c.f} sil />
        <CloudBase x={1120} y={290} s={0.4} />
        <Fig c={CAST.anala.c} p="fold" x={1120} y={280} s={0.38} t={c.f} sil />
        <CloudBase x={1390} y={290} s={0.4} />
        <Fig c={CAST.panasa.c} p="bless" x={1390} y={280} s={0.38} t={c.f} flip sil />
      </Stage>
    ),
    screen: (c) => <TopCard hi="चाहे रावण ख़ुद" en="Even Ravana himself" o={iv(c.lt, [0.89, 1.2, 4.3, 4.65], [0, 1, 1, 0])} />,
  },

  // S19 (75.86-78.06 s): Five flyers descend gently on cloud bases onto the sand
  {
    id: 'S19',
    t0: 75.86,
    t1: 78.06,
    theme: 'divine',
    cam: [[0, 960, 500, 1.15], [2.2, 960, 620, 1.05]],
    world: (c) => {
      const descY = iv(c.lt, [0, 2.2], [240, 800]);
      return (
        <Stage kind="camp" theme="divine" ctx={c} id="s19">
          {/* Parted vanaras on left and right creating an open path */}
          <Fig c={vanara(0)} p="hold" x={340} y={968} s={0.84} t={c.f} />
          <Fig c={vanara(1)} p="hold" x={470} y={968} s={0.84} t={c.f} />
          <Fig c={vanara(2)} p="hold" x={1480} y={968} s={0.84} t={c.f} flip />
          <Fig c={vanara(3)} p="hold" x={1600} y={968} s={0.84} t={c.f} flip />
          {/* Descending flyers */}
          <CloudBase x={960} y={descY} s={0.52} />
          <Fig c={VIB_G} p="fold" x={960} y={descY - 15} s={0.48} t={c.f} sil />
          <CloudBase x={780} y={descY + 50} s={0.48} />
          <Fig c={CAST.anala.c} p="fold" x={780} y={descY + 38} s={0.45} t={c.f} sil />
          <CloudBase x={1140} y={descY + 50} s={0.48} />
          <Fig c={CAST.panasa.c} p="bless" x={1140} y={descY + 38} s={0.45} t={c.f} flip sil />
          <CloudBase x={700} y={descY + 110} s={0.46} />
          <Fig c={CAST.sampati.c} p="hold" x={700} y={descY + 98} s={0.43} t={c.f} sil />
          <CloudBase x={1220} y={descY + 110} s={0.46} />
          <Fig c={CAST.pramati.c} p="think" x={1220} y={descY + 98} s={0.43} t={c.f} flip sil />
        </Stage>
      );
    },
  },

  // S20 (78.06-80.84 s): Surrender: Vibhishana touches Rama's feet, mace flat on sand, Rama blessing. Kept clear of campfire!
  {
    id: 'S20',
    t0: 78.06,
    t1: 80.84,
    theme: 'divine',
    cam: [[0, 1420, 840, 1.35], [2.78, 1420, 840, 1.55]],
    world: (c) => (
      <Stage kind="camp" theme="divine" ctx={c} id="s20">
        {/* 4 companions bowing on sand to the left of the campfire */}
        <Fig c={CAST.pramati.c} p={kneelHan('fold')} x={560} y={968} s={0.8} t={c.f} ground="shadow" />
        <Fig c={CAST.sampati.c} p={kneelHan('fold')} x={690} y={968} s={0.8} t={c.f} ground="shadow" />
        <Fig c={CAST.panasa.c} p={kneelHan('fold')} x={820} y={968} s={0.82} t={c.f} ground="shadow" />
        <Fig c={CAST.anala.c} p={kneelHan('fold')} x={950} y={968} s={0.82} t={c.f} ground="shadow" />
        {/* Mace laid flat on sand beside Vibhishana */}
        <g transform="translate(1260 970) rotate(90) scale(1.0)">
          <ItemArt it="gada" t={c.f} />
        </g>
        {/* Vibhishana kneeling, hands touching Rama's feet (clear of 1130 fire) */}
        <Fig c={VIB} p={kneelHan('bow')} x={1330} y={968} s={0.86} t={c.f} ground="shadow" />
        {/* Rama seated on reed mat, blessing hand */}
        <Fig c={RAMA} p={sitCross('talk')} x={1530} y={968} s={0.92} t={c.f} flip ground="mat" />
      </Stage>
    ),
  },

  // S21 (80.84-84.39 s): Split mirror Part 1: left memory orb (dove offering body); right shore camp hold
  {
    id: 'S21',
    t0: 80.84,
    t1: 84.39,
    theme: 'divine',
    cam: [[0, 960, 600, 1.0], [3.55, 960, 600, 1.08]],
    world: (c) => (
      <Stage kind="camp" theme="divine" ctx={c} id="s21">
        {/* Right camp holds still, dimmed 60% */}
        <g opacity={0.6}>
          <Fig c={VIB} p={kneelHan('bow')} x={1330} y={968} s={0.86} t={c.f} ground="shadow" />
          <Fig c={RAMA} p={sitCross('talk')} x={1530} y={968} s={0.92} t={c.f} flip ground="mat" />
        </g>
      </Stage>
    ),
    screen: (c) => (
      <>
        {/* Amber memory orb at left edge */}
        <DoveMemoryOrb x={280} y={960} r={220} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} id="s21do" />
        <TopCard hi="कबूतर का माँस" en="The dove's flesh" o={iv(c.lt, [0.36, 0.6, 2.9, 3.2], [0, 1, 1, 0])} />
      </>
    ),
  },

  // S22 (84.39-87.96 s): Split mirror finale: Left hunter's open hands; Right Rama seated abhaya palm; bridging gold beam
  {
    id: 'S22',
    t0: 84.39,
    t1: 87.96,
    theme: 'divine',
    cam: [[0, 540, 960, 1.08], [3.57, 540, 960, 1.15]],
    world: () => null,
    screen: (c) => (
      <>
        <defs>
          <clipPath id="vs2-s22-L"><rect x={0} y={0} width={540} height={1920} /></clipPath>
          <clipPath id="vs2-s22-R"><rect x={540} y={0} width={540} height={1920} /></clipPath>
        </defs>
        {/* Left half: Hunter with light in cupped hands */}
        <g clipPath="url(#vs2-s22-L)">
          <rect x={0} y={0} width={540} height={1920} fill="#1a1008" />
          <circle cx={270} cy={960} r={230} fill="#321e0a" />
          <Fig c={HUNTER} p={kneelHan('talk')} x={270} y={1160} s={0.72} t={c.f} mood="wonder" />
          <circle cx={320} cy={1040} r={36} fill="url(#lz-glow)" opacity={0.85} />
        </g>
        {/* Right half: Rama seated sitCross abhaya palm blazes warm gold over kneeling Vibhishana */}
        <g clipPath="url(#vs2-s22-R)">
          <rect x={540} y={0} width={540} height={1920} fill="#140c1e" />
          <Fig c={VIB} p={kneelHan('bow')} x={690} y={1200} s={0.78} t={c.f} ground="shadow" />
          <Fig c={RAMA} p={sitCross('talk')} x={920} y={1200} s={0.84} t={c.f} flip ground="mat" />
          {/* Radiant abhaya palm glow */}
          <circle cx={840} cy={1040} r={60} fill="url(#lz-glow)" opacity={0.9} />
          <RadiantRays cx={840} cy={1040} r={140} />
        </g>
        {/* Thin gold dividing line */}
        <line x1={540} y1={0} x2={540} y2={1920} stroke={GOLD} strokeWidth={4} />
        {/* Single radiant gold light beam bridging the two halves */}
        <line x1={320} y1={1040} x2={840} y2={1040} stroke={GOLD} strokeWidth={8} strokeLinecap="round" opacity={0.85} />
        <line x1={320} y1={1040} x2={840} y2={1040} stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.9} />
        <TopCard hi="कबूतर: माँस | राम: वचन" en="Dove: Flesh | Rama: Word" size={54} o={iv(c.lt, [0.41, 0.7, 3.1, 3.4], [0, 1, 1, 0])} />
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
          background: `rgba(18,8,6,${0.74 * boxA})`,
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
          <div key={vi} style={{fontFamily: "Shobhika, 'Devanagari MT', serif", fontSize: 56, lineHeight: 1.4}}>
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

const TitlePlate: React.FC<{o: number}> = ({o}) => (
  <g opacity={o}>
    <rect x={60} y={150} width={960} height={200} rx={28} fill="#1a0806" opacity={0.76} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={236} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={78} fill="#f6d68a" stroke="#3a0a06" strokeWidth={2}>
      कबूतर और शिकारी
    </text>
    <text x={540} y={304} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={31} fill="#f0d9a0">
      A dove offered his flesh to the man who took his mate.
    </text>
  </g>
);

const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  const subO = cur && !cur.chant ? iv(t, [cur.start - 0.1, cur.start + 0.02, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;
  const chantDim = chant ? iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 0.5, 0.5, 0]) : 0;
  const titleO = iv(t, [0, 3.2, 3.6], [1, 1, 0]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        {chantDim > 0 && <rect width={1080} height={1920} fill="#000" opacity={chantDim} />}
        {titleO > 0 && <TitlePlate o={titleO} />}
      </svg>
      {chant && <ChantCard ln={chant} t={t - chant.start} o={iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 1, 1, 0])} />}
      {cur && !cur.chant && subO > 0 && (
        // Subtitle on dark rounded band at 260 px above canvas bottom
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 260, opacity: subO, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
          <div
            style={{
              background: 'rgba(12,6,4,0.74)',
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

// ---------------------------------------------------------------- the Short
export const VibS2Short: React.FC = () => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="vs-sil" x="-20%" y="-20%" width="140%" height="140%">
          {/* dimmed full puppet for flyers and silhouettes (no flat silhouette) */}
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
      // Cut S15 cleanly at 62.10 s without overlap to allow sharp sag point drop
      const to = last ? FR(STORY_END) : sh.id === 'S15' ? FR(sh.t1) : FR(sh.t1 + 0.8);
      return (
        <Sequence key={sh.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotView sh={sh} />
        </Sequence>
      );
    })}
    <FilmOverlay />
    <Sequence from={FR(STORY_END)}>
      <LeelaShortOutro />
    </Sequence>
    <Audio src={staticFile('film-r-vibhishana-leela-s2/voice.wav')} />
    <Audio
      src={staticFile('film-r-vibhishana-leela-s2/music.wav')}
      volume={(fr) => {
        const s = fr / 30;
        // Real silence sag point at 62.10 to 63.28 s
        if (s >= 62.1 && s <= 63.28) return 0;
        return interpolate(s, [0, 2, 85, 87.96], [0, 0.16, 0.16, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      }}
    />
  </AbsoluteFill>
);
