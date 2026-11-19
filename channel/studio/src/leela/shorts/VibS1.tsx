// Vibhishana Short s1 (Leela standard, 9:16, 1080x1920, 30 fps). Id: VibS1Short.
// Picture per channel/scripts/drafts/film-r-vibhishana-leela-s1/visual-plan.md (26 shots, real voice times).
// Voice is FINAL: public/film-r-vibhishana-leela-s1/voice.wav + timeline.json (never rebuilt here).
// World = the 1920x1080 scene. Each shot has a camera [line time, focus x, focus y, zoom] that maps the world into the
// 9:16 frame: canvas = (540, 960) + zoom * (world - focus). Overlay cards, orbs and split frames are drawn in canvas px.
// Rig, places, props and sitting/kneeling poses are reused as they are (no shared pose is changed here).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, INK, ItemArt, pose as basePose} from '../Figure';
import type {Char, Mood, PoseData, PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Defs, Dust, Orb} from '../Set';
import {LankaSabha, ShoreCamp, SeaDusk} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {DiyaMacro, EyeArrows, HandsThread} from '../Props';
import {LeelaShortOutro, SHORT_OUTRO_SEC} from '../Bookends';
import {sitCross, sitThrone} from '../films/VibhishanaPoses';
import timeline from '../../../public/film-r-vibhishana-leela-s1/timeline.json';

const FPS = 30;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const FR = (s: number) => Math.round(s * FPS);

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
const LINES = timeline.lines as unknown as Line[];
const STORY_END: number = LINES[LINES.length - 1].next ?? LINES[LINES.length - 1].end;   // 93.06 s: outro starts
export const VIB_S1_FRAMES = FR(STORY_END) + Math.round(SHORT_OUTRO_SEC * FPS);

// ---------------------------------------------------------------- cast (presets only; mace = itemR gada)
const VIB: Char = CAST.vibhishana.c;
const VIB_G: Char = {...CAST.vibhishana.c, itemR: 'gada'};
const RAV: Char = CAST.ravana.c;
const RAV_NS: Char = {...CAST.ravana.c, itemR: 'none'};   // cover: no sword, nothing points into Vibhishana
const RAMA: Char = CAST.rama.c;
const SITA: Char = CAST.sita.c;
const VANARA_LOOKS = [
  {skin: '#b88a58', skinD: '#8c6232', hc: '#8a5a2a', lc: '#7a3a2a', lcD: '#5a2a1c'},
  {skin: '#8f8a86', skinD: '#6a6662', hc: '#6a6662', lc: '#3a5a7a', lcD: '#274260', muzzle: '#e6ddd0'},
  {skin: '#c99a4a', skinD: '#9c7430', hc: '#a8782a', lc: '#4a6a3a', lcD: '#334a28'},
  {skin: '#7a5238', skinD: '#583824', hc: '#3a2418', lc: '#8a6a2a', lcD: '#664c1a'},
  {skin: '#d8b078', skinD: '#b0884e', hc: '#b8802a', lc: '#5a3a6a', lcD: '#3e2650'},
  {skin: '#a8784a', skinD: '#7c5630', hc: '#5a3a1a', lc: '#2a6a6a', lcD: '#1c4e4e'},
];
const vanara = (i: number): Char => (i === 0 ? CAST.vanara.c : {...CAST.vanara.c, id: `vanara${i}`, ...VANARA_LOOKS[i % VANARA_LOOKS.length]});

// ---------------------------------------------------------------- figure helpers
// Mats: a ground sitter always has a mat or a soft shadow under him (never floats)
const Mat: React.FC<{s: number; kind: 'mat' | 'shadow'}> = ({s, kind}) => kind === 'shadow'
  ? <ellipse cx={0} cy={4} rx={150 * s} ry={20 * s} fill="#000" opacity={0.32} />
  : (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={12} rx={196} ry={32} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={6} rx={186} ry={30} fill="#9c6a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={3} rx={172} ry={24} fill="#c28a50" />
      {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.4; const r = 0.35 + ((i * 37) % 10) / 16; return <ellipse key={i} cx={Math.cos(a) * 140 * r} cy={3 + Math.sin(a) * 15 * r} rx={9} ry={4.5} fill="#f2dcae" opacity={0.85} />; })}
    </g>
  );

// one figure: feet at (x, y), scale s, flip = faces left
const Fig: React.FC<{c: Char; p: PoseData | PoseName; x: number; y: number; s: number; t: number; flip?: boolean; mood?: Mood; talk?: number; ground?: 'mat' | 'shadow'; sil?: boolean}> =
  ({c, p, x, y, s, t, flip = false, mood = 'calm', talk = 0, ground, sil = false}) => {
    const pp = p === 'fold' ? {...basePose('fold', t), elR: -140} : p;   // parent fix: fold elbow 1 degree past the limit
    return (
      <g filter={sil ? 'url(#vs-sil)' : undefined}>
        {ground && <g transform={`translate(${x} ${y})`}><Mat s={s} kind={ground} /></g>}
        <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
          <Figure c={c} p={pp} t={t} mood={mood} talk={talk} strings={false} />
        </g>
      </g>
    );
  };

// flat cloud bank under a flyer's feet (the flyers never float)
const CloudBase: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={200} ry={34} fill="#1d2a3a" opacity={0.35} />
    <ellipse cx={0} cy={0} rx={180} ry={36} fill="#d9dde0" stroke={INK} strokeWidth={3} opacity={0.94} />
    <circle cx={-90} cy={-18} r={46} fill="#e9ecee" />
    <circle cx={-20} cy={-34} r={60} fill="#f1f3f4" />
    <circle cx={70} cy={-22} r={48} fill="#e9ecee" />
  </g>
);

// ---------------------------------------------------------------- scene building blocks
type Ctx = {t: number; lt: number; f: number; d: number; u: number; dur: number};
const PL = {sabha: LankaSabha, camp: ShoreCamp, dusk: SeaDusk} as const;
const PLACE: Record<keyof typeof PL, React.FC<PlaceProps>> = PL;

// backdrop extended past the 1920x1080 place (the 9:16 frame is taller than the scene)
const Ext: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g transform="translate(-800 -900)"><ThemeBackdrop theme={theme} t={f} w={3520} h={2900} groundY={1760} id={`${id}-bd`} /></g>
);

// floor colour under the place's own 1080-high floor (the 9:16 frame is taller): carpet, sand, sea
const FLOOR: Record<keyof typeof PL, string> = {sabha: '#4e1416', camp: '#4a3420', dusk: '#1c2a3a'};

// a place with its characters between the back and front layers
const Stage: React.FC<{kind: keyof typeof PL; theme: ThemeId; ctx: Ctx; id: string; children?: React.ReactNode}> = ({kind, theme, ctx, id, children}) => {
  const P = PLACE[kind];
  return (
    <>
      <Ext theme={theme} f={ctx.f} id={id} />
      <rect x={-800} y={1040} width={3520} height={1200} fill={FLOOR[kind]} />
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-p`} layer="back" />
      {children}
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-f`} layer="front" />
    </>
  );
};

// top band card (canvas px): Devanagari line over an English line
const TopCard: React.FC<{hi: string; en: string; o: number}> = ({hi, en, o}) => (
  <g opacity={o}>
    <rect x={130} y={232} width={820} height={150} rx={26} fill="#1a0806" opacity={0.72} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={304} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={66} fill="#f6d68a">{hi}</text>
    <text x={540} y={354} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={34} letterSpacing={3} fill="#fbf1dc">{en}</text>
  </g>
);

// faint gold rangoli on the divine floor (world coords, lower half of the 9:16 frame)
const Rangoli: React.FC = () => (
  <g opacity={0.4}>
    {[[420, 100], [300, 70], [180, 40]].map(([rx, ry], i) => <ellipse key={i} cx={960} cy={1400} rx={rx} ry={ry} fill="none" stroke={GOLD} strokeWidth={4 - i} />)}
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={960 + Math.cos(a) * 300} cy={1400 + Math.sin(a) * 70} r={9} fill={GOLD} />; })}
    <circle cx={960} cy={1400} r={22} fill={GOLD} />
  </g>
);

// ---------------------------------------------------------------- the 26 shots (lt = seconds since shot start)
type Shot = {id: string; t0: number; t1: number; theme: ThemeId; cam: number[][]; dissolve?: boolean;
  world: (c: Ctx) => React.ReactNode; screen?: (c: Ctx) => React.ReactNode};

const talkTone = (c: Ctx) => 0.6 * Math.abs(Math.sin(c.f * 0.9));

const SHOTS: Shot[] = [
  // S01 cover: Vibhishana (joined hands) and Ravana on the throne, both large inside the centre column
  {id: 'S01', t0: 0, t1: 6.14, theme: 'talk', cam: [[0, 790, 629, 1.25], [6.14, 600, 430, 1.5]],
    world: (c) => <Stage kind="sabha" theme="talk" ctx={c} id="s01">
      <Fig c={VIB} p="fold" x={580} y={800} s={0.9} t={c.f} ground={undefined} />
      <Fig c={RAV_NS} p={sitThrone('proud')} x={1000} y={716} s={0.92} t={c.f} flip mood="angry" />
    </Stage>},
  // S02 vision: Vibhishana in an orb, the fist on the gada (plant)
  {id: 'S02', t0: 6.14, t1: 9.44, theme: 'talk', cam: [[0, 640, 560, 1.5], [3.3, 640, 520, 1.7]], dissolve: true,
    world: (c) => <Stage kind="sabha" theme="talk" ctx={c} id="s02">
      <Fig c={VIB} p="stand" x={640} y={800} s={0.9} t={c.f} />
    </Stage>,
    screen: (c) => <>
      <Orb x={860} y={600} r={150} open={iv(c.lt, [0, 0.9], [0, 1])} t={c.f} tint="vision" id="s02o">
        <Fig c={VIB_G} p="hold" x={0} y={150} s={0.42} t={c.f} />
      </Orb>
      <TopCard hi="मुट्ठी" en="the fist" o={iv(c.lt, [0.86, 1.1, 2.6, 2.86], [0, 1, 1, 0])} />
    </>},
  // S03 shloka (Rama's vow) in a divine orb at the top; card is the global chant layer
  {id: 'S03', t0: 9.44, t1: 13.2, theme: 'divine', cam: [[0, 960, 540, 1.0]], dissolve: true,
    world: (c) => <>
      <Ext theme="divine" f={c.f} id="s03" />
      <circle cx={960} cy={520} r={520} fill="url(#lz-glow)" opacity={0.5} />
      <Rangoli />
      <Dust t={c.f} n={20} />
    </>,
    screen: (c) => <Orb x={540} y={470} r={200} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="dream" id="s03o">
      <rect x={-200} y={-200} width={400} height={400} fill="#0c1a2e" />
      <rect x={-200} y={60} width={400} height={200} fill="#0a2038" />
      <Fig c={RAMA} p="bless" x={0} y={205} s={0.56} t={c.f} />
    </Orb>},
  // S04 shloka continues: the empty halo (no figure)
  {id: 'S04', t0: 13.2, t1: 19.5, theme: 'divine', cam: [[0, 960, 540, 1.0], [6.3, 960, 560, 1.08]],
    world: (c) => <>
      <Ext theme="divine" f={c.f} id="s04" />
      <Rangoli />
      <Dust t={c.f} n={20} />
    </>,
    screen: (c) => <Orb x={540} y={470} r={200} open={1} t={c.f} tint="dream" id="s04o">
      <circle r={160} fill="url(#lz-glow)" />
    </Orb>},
  // S05 Rama in the same orb again (plant repeat), slow push into the orb
  {id: 'S05', t0: 19.5, t1: 26.41, theme: 'divine', cam: [[0, 960, 540, 1.0], [6.91, 960, 540, 1.25]], dissolve: false,
    world: (c) => <>
      <Ext theme="divine" f={c.f} id="s05" />
      <circle cx={960} cy={520} r={520} fill="url(#lz-glow)" opacity={0.5} />
      <Rangoli />
      <Dust t={c.f} n={20} />
    </>,
    screen: (c) => <Orb x={540} y={470} r={iv(c.lt, [0, 6.9], [200, 240])} open={1} t={c.f} tint="dream" id="s05o">
      <rect x={-260} y={-260} width={520} height={520} fill="#0c1a2e" />
      <rect x={-260} y={70} width={520} height={260} fill="#0a2038" />
      <Fig c={RAMA} p="bless" x={0} y={230} s={0.5} t={c.f} />
    </Orb>},
  // S06 the court, empty, wide
  {id: 'S06', t0: 26.41, t1: 28.54, theme: 'talk', cam: [[0, 760, 540, 1.0], [2.13, 1160, 540, 1.05]], dissolve: true,
    world: (c) => <Stage kind="sabha" theme="talk" ctx={c} id="s06" />},
  // S07 insert: the joined hands with the sacred thread, then the pull back to Vibhishana
  {id: 'S07', t0: 28.54, t1: 31.19, theme: 'talk', cam: [[0, 960, 540, 1.45], [1.4, 700, 620, 1.3], [2.65, 640, 600, 1.35]],
    world: (c) => <>
      <Ext theme="talk" f={c.f} id="s07" />
      <g opacity={iv(c.lt, [0.9, 1.5], [0, 1])}>
        <Stage kind="sabha" theme="talk" ctx={c} id="s07s">
          <Fig c={VIB} p="stand" x={640} y={800} s={0.9} t={c.f} />
        </Stage>
      </g>
      <g opacity={iv(c.lt, [1.0, 1.4], [1, 0])}>
        <rect x={-800} y={-900} width={3520} height={2900} fill="#3a2612" />
        <HandsThread t={c.lt} id="s07h" />
      </g>
    </>},
  // S08 two-shot: Ravana proud on the throne, Vibhishana calm
  {id: 'S08', t0: 31.19, t1: 34.94, theme: 'talk', cam: [[0, 800, 600, 1.2], [3.75, 800, 600, 1.35]],
    world: (c) => <Stage kind="sabha" theme="talk" ctx={c} id="s08">
      <Fig c={VIB} p="stand" x={640} y={800} s={0.9} t={c.f} />
      <Fig c={RAV} p={sitThrone('smile')} x={960} y={716} s={0.92} t={c.f} flip mood="smile" />
    </Stage>},
  // S09 memory orb: Sita bowed on a mat, Ravana under the orb
  {id: 'S09', t0: 34.94, t1: 37.27, theme: 'talk', cam: [[0, 900, 600, 1.4], [2.33, 900, 600, 1.4]],
    world: (c) => <Stage kind="sabha" theme="talk" ctx={c} id="s09">
      <Fig c={RAV} p={sitThrone('rest')} x={960} y={716} s={0.92} t={c.f} flip />
    </Stage>,
    screen: (c) => <Orb x={820} y={300} r={180} open={iv(c.lt, [0, 1.0], [0, 1])} t={c.f} tint="memory" id="s09o">
      <rect x={-200} y={-200} width={400} height={400} fill="#3a2410" opacity={0.6} />
      <Fig c={SITA} p={sitCross('think')} x={0} y={130} s={0.42} t={c.f} ground="mat" />
    </Orb>},
  // S10 the court: Vibhishana speaks, Sita inset, tally 1-2-3, courtiers fill in at the end
  {id: 'S10', t0: 37.27, t1: 44.35, theme: 'talk', cam: [[0, 700, 640, 1.45], [5.53, 700, 640, 1.6], [7.08, 820, 600, 1.0]],
    world: (c) => <Stage kind="sabha" theme="talk" ctx={c} id="s10">
      <Fig c={VIB} p="stand" x={640} y={800} s={0.84} t={c.f} talk={talkTone(c)} />
      <Fig c={RAV} p={sitThrone('rest')} x={960} y={716} s={0.92} t={c.f} flip />
      <g opacity={iv(c.lt, [5.4, 5.9], [0, 1])}>
        <Fig c={CAST.courtier3.c} p="stand" x={430} y={800} s={0.8} t={c.f} />
        <Fig c={CAST.courtier2.c} p={sitCross('talk')} x={1130} y={840} s={0.82} t={c.f} flip ground="mat" talk={talkTone(c)} />
        <Fig c={CAST.courtier1.c} p="stand" x={1240} y={800} s={0.8} t={c.f} flip mood="wonder" />
      </g>
    </Stage>,
    screen: (c) => <>
      <Orb x={800} y={330} r={130} open={iv(c.lt, [2.33, 2.9], [0, 1])} t={c.f} tint="memory" id="s10o">
        <Fig c={SITA} p="fold" x={0} y={120} s={0.36} t={c.f} flip />
      </Orb>
      <g opacity={iv(c.lt, [0.2, 0.5], [0, 1]) * iv(c.lt, [6.5, 7.0], [1, 0.6])}>
        <rect x={130} y={232} width={300} height={150} rx={26} fill="#1a0806" opacity={0.72} stroke={GOLD} strokeWidth={3} />
        {[['१', 1.03], ['२', 2.53], ['३', 4.23]].map(([n, at], i) => (
          <text key={i} x={225 + i * 90} y={318} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={64}
            fill={c.lt >= (at as number) ? '#ffe08a' : '#5a4a30'}>{n as string}</text>
        ))}
      </g>
    </>},
  // S11 close on Ravana's eyes: embers
  {id: 'S11', t0: 44.35, t1: 47.02, theme: 'war', cam: [[0, 960, 330, 2.2], [2.67, 960, 330, 2.5]],
    world: (c) => <>
      <Ext theme="war" f={c.f} id="s11" />
      <Fig c={RAV} p={sitThrone('angry')} x={960} y={716} s={0.92} t={c.f} flip mood="angry" />
    </>,
    screen: () => <rect width={1080} height={1920} fill="url(#lz-spot)" opacity={0.5} />},
  // S12 Ravana stands half-risen on the dais, Vibhishana small on the left
  {id: 'S12', t0: 47.02, t1: 50.46, theme: 'war', cam: [[0, 780, 560, 1.35], [3.44, 780, 560, 1.42]],
    world: (c) => <Stage kind="sabha" theme="war" ctx={c} id="s12">
      <Fig c={RAV} p="angry" x={960} y={716} s={0.95} t={c.f} flip mood="angry" />
      <Fig c={VIB} p="stand" x={600} y={800} s={0.8} t={c.f} />
    </Stage>},
  // S13 close on the pointing arm; 4-frame shake at 52.4 s
  {id: 'S13', t0: 50.46, t1: 53.48, theme: 'war', cam: [[0, 760, 520, 2.0], [3.02, 760, 520, 2.3]],
    world: (c) => {
      const shake = c.lt >= 1.94 && c.lt < 2.07 ? Math.sin(c.lt * 400) * 14 : 0;
      return <g transform={`translate(${shake} 0)`}>
        <Stage kind="sabha" theme="war" ctx={c} id="s13">
          <Fig c={RAV} p={sitThrone('talk')} x={960} y={716} s={0.92} t={c.f} flip mood="angry" />
          <Fig c={VIB} p="stand" x={600} y={800} s={0.7} t={c.f} />
        </Stage>
      </g>;
    },
    screen: (c) => <TopCard hi="तीसरी बार" en="the third time" o={iv(c.lt, [0.14, 0.4, 2.1, 2.34], [0, 1, 1, 0])} />},
  // S14 reaction: three courtiers, not neighbours in one pose; pan across them
  {id: 'S14', t0: 53.48, t1: 56.58, theme: 'war', cam: [[0, 640, 600, 1.3], [1.4, 900, 600, 1.3], [3.1, 900, 600, 1.3]],
    world: (c) => <Stage kind="sabha" theme="war" ctx={c} id="s14">
      <Fig c={CAST.courtier1.c} p="stand" x={560} y={800} s={0.85} t={c.f} mood="wonder" />
      <Fig c={CAST.courtier2.c} p="fold" x={760} y={800} s={0.85} t={c.f} mood="sad" />
      <Fig c={CAST.courtier3.c} p="stand" x={980} y={800} s={0.85} t={c.f} flip />
    </Stage>},
  // S15 the hand that was joined closes on the gada (plant S02 pays off)
  {id: 'S15', t0: 56.58, t1: 58.84, theme: 'war', cam: [[0, 660, 430, 2.0], [2.26, 660, 400, 2.4]],
    world: (c) => <Stage kind="sabha" theme="war" ctx={c} id="s15">
      <Fig c={VIB_G} p="hold" x={640} y={800} s={0.9} t={c.f} />
    </Stage>,
    screen: () => <rect width={1080} height={1920} fill="url(#lz-spot)" opacity={0.35} />},
  // S16 SAG POINT: after the black cut, soft dawn pink-gold, face close, no anger
  {id: 'S16', t0: 58.84, t1: 61.95, theme: 'love', cam: [[0, 640, 250, 2.2], [3.11, 640, 250, 2.3]],
    world: (c) => <>
      <Ext theme="love" f={c.f} id="s16" />
      <Dust t={c.f} n={30} />
      <Fig c={VIB} p="stand" x={640} y={800} s={0.9} t={c.f} mood="sad" />
    </>,
    screen: () => <rect width={1080} height={1920} fill="url(#lz-spot)" opacity={0.35} />},
  // S17 two-shot, soft: Vibhishana (gada lowered), Ravana turned to him
  {id: 'S17', t0: 61.95, t1: 65.71, theme: 'love', cam: [[0, 760, 600, 1.2], [3.76, 760, 600, 1.35]],
    world: (c) => <Stage kind="sabha" theme="love" ctx={c} id="s17">
      <Fig c={VIB_G} p="stand" x={640} y={800} s={0.9} t={c.f} mood="sad" talk={0.4 * Math.abs(Math.sin(c.f * 0.6))} />
      <Fig c={RAV} p={sitThrone('rest')} x={960} y={716} s={0.92} t={c.f} flip mood="wonder" />
    </Stage>},
  // S18 vision orb (Rama draws the bow, arrows fly to Ravana), Ravana dimmed 70 percent
  {id: 'S18', t0: 65.71, t1: 67.6, theme: 'love', cam: [[0, 800, 600, 1.3], [1.89, 800, 600, 1.35]],
    world: (c) => <Stage kind="sabha" theme="love" ctx={c} id="s18">
      <Fig c={RAV} p={sitThrone('rest')} x={960} y={716} s={0.92} t={c.f} flip sil />
    </Stage>,
    screen: (c) => {
      const p = clamp01((c.lt - 0.6) / 0.9);
      return <Orb x={320} y={430} r={180} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="vision" id="s18o">
        <Fig c={RAMA} p="bow" x={-30} y={150} s={0.42} t={c.f} />
        <line x1={-10} y1={40} x2={-10 + 220 * p} y2={40 - 110 * p} stroke="#ffd36a" strokeWidth={5} />
        <line x1={-10} y1={60} x2={-10 + 220 * p} y2={60 - 90 * p} stroke="#ffd36a" strokeWidth={3} />
      </Orb>;
    }},
  // S19 eye close: the arrows reflected in his eye
  {id: 'S19', t0: 67.6, t1: 69.55, theme: 'love', cam: [[0, 960, 540, 2.0], [1.95, 960, 540, 2.1]],
    world: (c) => <>
      <Ext theme="love" f={c.f} id="s19" />
      <EyeArrows t={c.lt} id="s19e" />
    </>},
  // S20 grieving alone; the gada lies on the ground at his feet (overlay: the mace on the ground)
  {id: 'S20', t0: 69.55, t1: 75.67, theme: 'love', cam: [[0, 640, 600, 1.3], [6.12, 640, 600, 1.45]],
    world: (c) => <Stage kind="sabha" theme="love" ctx={c} id="s20">
      <Fig c={VIB} p="stand" x={640} y={800} s={0.84} t={c.f} mood="sad" />
      <g transform="translate(700 818) rotate(90) scale(1.1)"><ItemArt it="gada" t={c.f} /></g>
    </Stage>,
    screen: (c) => <TopCard hi="गदा ज़मीन पर" en="the mace on the ground" o={iv(c.lt, [0.6, 0.95, 4.9, 5.3], [0, 1, 1, 0])} />},
  // S21 five flyers on cloud banks over the grey sea (grief)
  {id: 'S21', t0: 75.67, t1: 78.86, theme: 'grief', cam: [[0, 960, 600, 1.0], [3.19, 960, 540, 1.05]],
    world: (c) => <Stage kind="dusk" theme="grief" ctx={c} id="s21">
      <CloudBase x={960} y={710} s={0.55} />
      <Fig c={VIB_G} p="hold" x={960} y={700} s={0.5} t={c.f} sil />
      <CloudBase x={770} y={770} s={0.5} />
      <Fig c={CAST.anala.c} p="fold" x={770} y={760} s={0.5} t={c.f} sil />
      <CloudBase x={1150} y={770} s={0.5} />
      <Fig c={CAST.panasa.c} p="bless" x={1150} y={760} s={0.5} t={c.f} flip sil />
      <CloudBase x={860} y={860} s={0.5} />
      <Fig c={CAST.sampati.c} p="hold" x={860} y={850} s={0.5} t={c.f} sil />
      <CloudBase x={1070} y={860} s={0.5} />
      <Fig c={CAST.pramati.c} p="think" x={1070} y={850} s={0.5} t={c.f} flip sil />
    </Stage>},
  // S22 Vibhishana looks back at Lanka (head tilt only; the rig has no head yaw)
  {id: 'S22', t0: 78.86, t1: 80.4, theme: 'grief', cam: [[0, 640, 620, 1.3], [1.54, 640, 620, 1.4]],
    world: (c) => <Stage kind="dusk" theme="grief" ctx={c} id="s22">
      <Fig c={VIB_G} p="hold" x={640} y={800} s={0.84} t={c.f} mood="sad" />
    </Stage>},
  // S23 insert: the unlit diya on the doorstep of Lanka
  {id: 'S23', t0: 80.4, t1: 82.17, theme: 'grief', cam: [[0, 960, 540, 1.8], [1.77, 960, 540, 1.85]],
    world: (c) => <>
      <Ext theme="grief" f={c.f} id="s23" />
      <DiyaMacro t={c.lt} state="out" id="s23d" />
    </>},
  // S24 shore camp: Rama stands beside the fire, the palm lifts at 85.3 s; six vanaras; flyers in the sky
  {id: 'S24', t0: 82.17, t1: 86.88, theme: 'grief', cam: [[0, 900, 560, 0.98], [4.71, 930, 560, 0.98]],
    world: (c) => <Stage kind="camp" theme="grief" ctx={c} id="s24">
      {[[505, 972, 0.78], [592, 968, 0.8], [680, 974, 0.78], [768, 966, 0.8], [856, 972, 0.78], [940, 968, 0.78]].map(([x, y, s], i) => (
        <Fig key={i} c={vanara(i)} p="hold" x={x} y={y} s={s} t={c.f} />
      ))}
      <Fig c={RAMA} p={c.lt >= 3.13 ? 'bless' : 'stand'} x={1400} y={968} s={0.9} t={c.f} flip />
      <CloudBase x={960} y={40} s={0.5} />
      <Fig c={VIB_G} p="hold" x={960} y={20} s={0.5} t={c.f} sil />
      <CloudBase x={770} y={90} s={0.5} />
      <Fig c={CAST.anala.c} p="fold" x={770} y={70} s={0.5} t={c.f} sil />
      <CloudBase x={1150} y={90} s={0.5} />
      <Fig c={CAST.panasa.c} p="bless" x={1150} y={70} s={0.5} t={c.f} flip sil />
    </Stage>},
  // S25 split: left Ravana's pointing arm (cold), right Vibhishana's joined hands (warm after 89.07 s)
  {id: 'S25', t0: 86.88, t1: 91.0, theme: 'grief', cam: [[0, 540, 960, 1.0]],
    world: () => null,
    screen: (c) => {
      const warm = iv(c.t, [88.9, 89.2], [0.75, 0]);
      return <>
        <defs>
          <clipPath id="vs-L"><rect x={0} y={0} width={540} height={1920} /></clipPath>
          <clipPath id="vs-R"><rect x={540} y={0} width={540} height={1920} /></clipPath>
          <clipPath id="vs-hands"><ellipse cx={810} cy={955} rx={250} ry={275} /></clipPath>
        </defs>
        <g clipPath="url(#vs-L)">
          <g transform="translate(-900 105) scale(1.25)">
            <Stage kind="sabha" theme="grief" ctx={c} id="s25l">
              <Fig c={RAV} p={sitThrone('talk')} x={960} y={716} s={0.92} t={c.f} flip mood="angry" />
            </Stage>
          </g>
          <rect x={0} y={0} width={540} height={1920} fill="#0a1a3a" opacity={0.42} />
        </g>
        <g clipPath="url(#vs-R)">
          <g clipPath="url(#vs-hands)">
            <g transform="translate(810 960) scale(0.56) translate(-960 -540)"><HandsThread t={c.lt} id="s25h" /></g>
          </g>
          <rect x={540} y={1762} width={540} height={158} fill="#2a1a10" />
          <line x1={540} y1={1762} x2={1080} y2={1762} stroke={GOLD} strokeWidth={4} />
          <g transform="translate(760 1742) rotate(90) scale(1.1)"><ItemArt it="gada" t={c.f} /></g>
          <rect x={540} y={0} width={540} height={1920} fill="#000" opacity={warm} />
        </g>
        <line x1={540} y1={0} x2={540} y2={1480} stroke={GOLD} strokeWidth={4} />
        <g opacity={iv(c.lt, [0.1, 0.5, 3.3, 3.6], [0, 1, 1, 0])}>
          <text x={270} y={300} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={60} fill="#f6d68a">रावण</text>
          <text x={270} y={344} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={30} letterSpacing={2} fill="#fbf1dc">Ravana</text>
          <text x={810} y={300} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={60} fill="#f6d68a">विभीषण</text>
          <text x={810} y={344} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={30} letterSpacing={2} fill="#fbf1dc">Vibhishana</text>
        </g>
      </>;
    }},
  // S26 mirror: Vibhishana with joined hands in the centre, Ravana far behind, dimmed
  {id: 'S26', t0: 91.0, t1: 93.06, theme: 'grief', cam: [[0, 700, 620, 1.2], [2.06, 700, 620, 1.25]],
    world: (c) => <Stage kind="sabha" theme="grief" ctx={c} id="s26">
      <Fig c={RAV} p={sitThrone('rest')} x={1000} y={716} s={0.6} t={c.f} flip mood="sad" sil />
      <Fig c={VIB} p="fold" x={640} y={800} s={0.9} t={c.f} />
    </Stage>},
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
  const fade = sh.dissolve ? iv(lt, [0, 1.0], [0, 1]) : 1;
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

// ---------------------------------------------------------------- global layers: title plate, shloka card, subtitles, sag cut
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
    <div style={{position: 'absolute', left: 0, right: 0, top: 700, height: 560, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, pointerEvents: 'none'}}>
      <div style={{maxWidth: 940, padding: '34px 40px', background: `rgba(18,8,6,${0.72 * boxA})`, border: `3px solid rgba(242,193,78,${boxA})`, borderRadius: 26, textAlign: 'center'}}>
        {ref && <div style={{fontFamily: 'Baskerville, Georgia, serif', letterSpacing: 3, fontSize: 24, color: '#f0d9a0', marginBottom: 14}}>{ref}</div>}
        {verses.map((v, vi) => (
          <div key={vi} style={{fontFamily: "Shobhika, 'Devanagari MT', serif", fontSize: 58, lineHeight: 1.4}}>
            {v.split(/\s+/).map((word, wi) => {
              w++;
              const on = w <= lit;
              return <span key={wi} style={{color: on ? '#ffe08a' : '#7a5a30', textShadow: on ? '0 0 16px rgba(255,200,90,0.8)' : 'none', marginRight: 12}}>{word}</span>;
            })}
          </div>
        ))}
        <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: 32, color: '#fbf1dc', marginTop: 20, lineHeight: 1.35}}>{meaning}</div>
      </div>
    </div>
  );
};

const TitlePlate: React.FC<{o: number}> = ({o}) => (
  <g opacity={o}>
    <rect x={60} y={170} width={960} height={260} rx={30} fill="#1a0806" opacity={0.74} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={266} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={84} fill="#f6d68a" stroke="#3a0a06" strokeWidth={2}>कलंक कहा, पिता माना</text>
    <text x={540} y={336} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={34} fill="#f0d9a0">Ravana called Vibhishana a stain.</text>
    <text x={540} y={382} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={34} fill="#f0d9a0">He called Ravana father.</text>
  </g>
);

const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  const subO = cur && !cur.chant ? iv(t, [cur.start - 0.1, cur.start + 0.02, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;
  const chantDim = chant ? iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 0.5, 0.5, 0]) : 0;
  const titleO = iv(t, [0, 3.5, 3.8], [1, 1, 0]);
  const sag = iv(t, [58.45, 58.7, 59.2, 59.6], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        {chantDim > 0 && <rect width={1080} height={1920} fill="#000" opacity={chantDim} />}
        {titleO > 0 && <TitlePlate o={titleO} />}
        {sag > 0 && <rect width={1080} height={1920} fill="#000" opacity={sag} />}
      </svg>
      {chant && <ChantCard ln={chant} t={t - chant.start} o={iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 1, 1, 0])} />}
      {cur && !cur.chant && subO > 0 && (
        // subtitle on a dark backing band (readable on carpet, sand and sky)
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 260, opacity: subO, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
          <div style={{background: 'rgba(12,6,4,0.74)', borderRadius: 16, padding: '12px 26px', boxShadow: '0 2px 14px rgba(0,0,0,0.6)', fontFamily: 'Baskerville, Georgia, serif', fontVariant: 'small-caps', fontSize: 54, letterSpacing: 1.5, lineHeight: 1.25, color: '#fbf1dc', textAlign: 'center', textShadow: '0 2px 6px #000'}}>{cur.cap}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the Short
export const VibS1Short: React.FC = () => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="vs-sil" x="-20%" y="-20%" width="140%" height="140%">
          {/* dimmed, cooled full puppet (no flat silhouette) */}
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
      const to = last ? FR(STORY_END) : FR(sh.t1 + 1);   // 1 s overlap: the next shot dissolves over it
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
    <Audio src={staticFile('film-r-vibhishana-leela-s1/voice.wav')} />
  </AbsoluteFill>
);
