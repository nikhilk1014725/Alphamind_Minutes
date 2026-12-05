// Ravana Short s1: The Spear of Maya | शक्ति का वार: जब भाई के लिए भाई ढाल बन गया
// Leela standard, 9:16 vertical, 1080x1920, 30 fps. Id: RavS1Short.
// Bulletproof vertical staging: 150px+ clean headroom, zero text overlap on faces, grounded figures, canonical Ashva horses.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, INK, ItemArt, pose as basePose} from '../Figure';
import type {Char, Mood, PoseData, PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Defs, Dust, Orb} from '../Set';
import {Ranbhoomi, ShoreCamp, SeaDusk, LankaSabha} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {ShaktiSpear, DiyaMacro, HandsThread, RavanaChariot} from '../Props';
import {AshvaFigure} from '../../soft/cast/Ashva.draft';
import {LeelaShortOutro, SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {ShlokaCard} from '../ShlokaCard';
import {sitCross, sitThrone, kneelHan} from '../films/VibhishanaPoses';
import timeline from '../../../public/film-r-ravana-end-s1/timeline.json';

const FPS = 30;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const FR = (s: number) => Math.round(s * FPS);

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
const LINES = timeline.lines as unknown as Line[];
const STORY_END: number = LINES[LINES.length - 1].next ?? LINES[LINES.length - 1].end; // 74.812 s
export const RAV_S1_FRAMES = FR(STORY_END) + Math.round(SHORT_OUTRO_SEC * FPS);

// ---------------------------------------------------------------- cast
const RAV: Char = CAST.ravana.c;
const LAK: Char = CAST.lakshmana.c;
const VIB: Char = CAST.vibhishana.c;
const RAMA: Char = CAST.rama.c;
const HAN: Char = CAST.hanuman.c;

// ---------------------------------------------------------------- figure helpers
const Mat: React.FC<{s: number; kind: 'mat' | 'shadow'}> = ({s, kind}) => kind === 'shadow'
  ? <ellipse cx={0} cy={4} rx={150 * s} ry={20 * s} fill="#000" opacity={0.35} />
  : (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={12} rx={196} ry={32} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={6} rx={186} ry={30} fill="#9c6a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={3} rx={172} ry={24} fill="#c28a50" />
    </g>
  );

const Fig: React.FC<{c: Char; p: PoseData | PoseName; x: number; y: number; s: number; t: number; flip?: boolean; mood?: Mood; talk?: number; ground?: 'mat' | 'shadow'; sil?: boolean; itemR?: any}> =
  ({c, p, x, y, s, t, flip = false, mood = 'calm', talk = 0, ground, sil = false, itemR}) => {
    const charObj = itemR ? {...c, itemR} : c;
    const pp = p === 'fold' ? {...basePose('fold', t), elR: -140} : p;
    return (
      <g filter={sil ? 'url(#rs-sil)' : undefined}>
        {ground && <g transform={`translate(${x} ${y})`}><Mat s={s} kind={ground} /></g>}
        <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
          <Figure c={charObj} p={pp} t={t} mood={mood} talk={talk} strings={false} />
        </g>
      </g>
    );
  };

// ---------------------------------------------------------------- Chariot with canonical Ashva horses
const WarChariotWithHorses: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Canonical demon dark Ashva war horse in front */}
    <g transform="translate(290 85) scale(-0.52 0.52)" opacity={0.94}>
      <AshvaFigure outline mono="#1e1824" />
    </g>
    <RavanaChariot x={0} y={0} s={1.0} t={t} />
  </g>
);

// ---------------------------------------------------------------- scene building blocks
type Ctx = {t: number; lt: number; f: number; d: number; u: number; dur: number};
const PL = {ranbhoomi: Ranbhoomi, camp: ShoreCamp, dusk: SeaDusk, sabha: LankaSabha} as const;
const PLACE: Record<keyof typeof PL, React.FC<PlaceProps>> = PL;

const Ext: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g transform="translate(-800 -900)"><ThemeBackdrop theme={theme} t={f} w={3520} h={2900} groundY={1760} id={`${id}-bd`} /></g>
);

const FLOOR: Record<keyof typeof PL, string> = {ranbhoomi: '#220e0a', camp: '#4a3420', dusk: '#1c2a3a', sabha: '#4e1416'};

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

// TopCard: positioned strictly high in empty sky (y=110 to 240) so it never touches character heads
const TopCard: React.FC<{hi: string; en: string; o: number}> = ({hi, en, o}) => (
  <g opacity={o}>
    <rect x={160} y={110} width={760} height={130} rx={22} fill="#140608" opacity={0.82} stroke={GOLD} strokeWidth={2.5} />
    <text x={540} y={170} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={52} fill="#ffd54f">{hi}</text>
    <text x={540} y={214} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={26} letterSpacing={2} fill="#fbf1dc">{en}</text>
  </g>
);

// TitlePlate: anchored high in top safe zone (y=100 to 300) with 250px+ clearance above character crowns
const TitlePlate: React.FC<{o: number}> = ({o}) => (
  <g opacity={o}>
    <rect x={70} y={100} width={940} height={200} rx={26} fill="#140608" opacity={0.88} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={175} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={66} fill="#ffd54f" stroke="#3a0a06" strokeWidth={1.5}>शक्ति का वार: भाई की ढाल</text>
    <text x={540} y={232} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={28} fill="#f0d9a0">Ravana hurled the deadly spear.</text>
    <text x={540} y={270} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={28} fill="#f0d9a0">Lakshmana became the shield.</text>
  </g>
);

// ---------------------------------------------------------------- the 21 shots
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
  // S01 Cover: Ravana on chariot left, Lakshmana center-right, Vibhishana behind him. All grounded.
  {
    id: 'S01', t0: 0, t1: 4.642, theme: 'war',
    cam: [[0, 540, 620, 1.05], [4.642, 540, 620, 1.08]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s01">
        {/* Chariot at y=940 with Ashva horses, deck platform at y=866 */}
        <WarChariotWithHorses x={300} y={940} s={0.78} t={c.f} />
        {/* Ravana grounded on deck platform at y=866, scale 0.68 -> crown at y=400, well below y=300 plate! */}
        <Fig c={RAV} p="point" x={220} y={866} s={0.68} t={c.f} mood="angry" itemR="spear" />
        {/* Lakshmana grounded at y=1040, scale 0.82 */}
        <Fig c={LAK} p="bow" x={750} y={1040} s={0.82} t={c.f} flip mood="angry" />
        {/* Vibhishana grounded at y=1040, scale 0.78 */}
        <Fig c={VIB} p="fold" x={920} y={1040} s={0.78} t={c.f} flip mood="wonder" />
      </Stage>
    ),
    screen: (c) => <TitlePlate o={iv(c.lt, [0, 3.2, 3.6], [1, 1, 0])} />
  },

  // S02 Vision: Close-up on Ravana's burning eyes, vision orb of Vibhishana
  {
    id: 'S02', t0: 4.642, t1: 9.056, theme: 'war',
    cam: [[0, 480, 560, 1.45], [4.414, 480, 540, 1.55]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s02">
        <Fig c={RAV} p="angry" x={480} y={920} s={0.85} t={c.f} mood="angry" itemR="spear" />
      </Stage>
    ),
    screen: (c) => (
      <>
        <Orb x={800} y={540} r={160} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="vision" id="s02o">
          <Fig c={VIB} p="fold" x={0} y={120} s={0.42} t={c.f} flip mood="calm" />
        </Orb>
        <TopCard hi="अपने भाई पर वार" en="Struck His Brother" o={iv(c.lt, [0.4, 0.8, 3.6, 4.0], [0, 1, 1, 0])} />
      </>
    )
  },

  // S03 Shloka Card 1: dark divine stage, halo disc, Lakshmana falling in inset orb
  {
    id: 'S03', t0: 9.056, t1: 16.000, theme: 'divine',
    cam: [[0, 540, 680, 1.0]], dissolve: true,
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s03" />
        <circle cx={960} cy={520} r={520} fill="url(#lz-glow)" opacity={0.5} />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <Orb x={230} y={1300} r={140} open={iv(c.lt, [0, 0.8], [0, 1])} t={c.f} tint="dream" id="s03o">
        <rect x={-140} y={-140} width={280} height={280} fill="#1a0808" />
        <Fig c={LAK} p="lie" x={0} y={60} s={0.34} t={c.f} mood="sad" />
      </Orb>
    )
  },

  // S04 Shloka Card 2: halo disc expands, inset orb holds
  {
    id: 'S04', t0: 16.000, t1: 23.198, theme: 'divine',
    cam: [[0, 540, 680, 1.0], [7.198, 540, 680, 1.05]],
    world: (c) => (
      <>
        <Ext theme="divine" f={c.f} id="s04" />
        <circle cx={960} cy={520} r={560} fill="url(#lz-glow)" opacity={0.55} />
        <Dust t={c.f} n={24} />
      </>
    ),
    screen: (c) => (
      <Orb x={230} y={1300} r={140} open={1} t={c.f} tint="dream" id="s04o">
        <rect x={-140} y={-140} width={280} height={280} fill="#1a0808" />
        <Fig c={LAK} p="lie" x={0} y={60} s={0.34} t={c.f} mood="sad" />
      </Orb>
    )
  },

  // S05 Battlefield Wide
  {
    id: 'S05', t0: 23.198, t1: 24.580, theme: 'war',
    cam: [[0, 540, 700, 1.05], [1.382, 620, 700, 1.10]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s05">
        <Dust t={c.f} n={36} />
      </Stage>
    )
  },

  // S06 Ravana atop chariot pointing down at Vibhishana & Rama. All grounded with 200px+ headroom.
  {
    id: 'S06', t0: 24.580, t1: 28.760, theme: 'war',
    cam: [[0, 540, 620, 1.05], [4.180, 540, 620, 1.08]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s06">
        <WarChariotWithHorses x={320} y={940} s={0.78} t={c.f} />
        <Fig c={RAV} p="point" x={240} y={866} s={0.68} t={c.f} mood="angry" itemR="spear" />
        <Fig c={VIB} p="stand" x={800} y={1040} s={0.76} t={c.f} flip mood="calm" />
        <Fig c={RAMA} p="stand" x={930} y={1040} s={0.76} t={c.f} flip mood="calm" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="क्रोध से जल उठा" en="Blazed with Fury" o={iv(c.lt, [0.3, 0.7, 3.5, 3.9], [0, 1, 1, 0])} />
  },

  // S07 Macro on eight-belled Spear of Maya
  {
    id: 'S07', t0: 28.760, t1: 31.990, theme: 'war',
    cam: [[0, 540, 540, 1.6], [3.230, 540, 540, 1.75]],
    world: (c) => (
      <>
        <Ext theme="war" f={c.f} id="s07" />
        <ShaktiSpear t={c.lt} id="s07ss" />
      </>
    ),
    screen: (c) => <TopCard hi="मयासुर की शक्ति" en="Spear of Maya" o={iv(c.lt, [0.3, 0.7, 2.7, 3.0], [0, 1, 1, 0])} />
  },

  // S08 Ravana draws spear back to hurl. Safe headroom verified.
  {
    id: 'S08', t0: 31.990, t1: 35.819, theme: 'war',
    cam: [[0, 540, 600, 1.35], [3.829, 540, 600, 1.45]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s08">
        <Fig c={RAV} p="proud" x={540} y={960} s={0.78} t={c.f} mood="angry" talk={talkTone(c)} itemR="spear" />
      </Stage>
    )
  },

  // S09 Flying Spear Fireball
  {
    id: 'S09', t0: 35.819, t1: 39.260, theme: 'war',
    cam: [[0, 420, 620, 1.20], [3.441, 660, 620, 1.35]],
    world: (c) => (
      <>
        <Ext theme="war" f={c.f} id="s09" />
        <g transform={`translate(${iv(c.lt, [0, 3.44], [-200, 400])} 0)`}>
          <ShaktiSpear t={c.lt * 2} id="s09ss" />
        </g>
      </>
    ),
    screen: (c) => <TopCard hi="आग का गोला" en="Sphere of Fire" o={iv(c.lt, [0.3, 0.7, 2.9, 3.2], [0, 1, 1, 0])} />
  },

  // S10 Vibhishana facing death: grounded at y=1040, head at y=800, card at y=110-240
  {
    id: 'S10', t0: 39.260, t1: 43.690, theme: 'war',
    cam: [[0, 540, 640, 1.25], [4.430, 540, 640, 1.35]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s10">
        <Fig c={VIB} p="fold" x={540} y={1040} s={0.85} t={c.f} flip mood="wonder" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="साक्षात मृत्यु" en="Death Itself" o={iv(c.lt, [0.3, 0.7, 3.8, 4.2], [0, 1, 1, 0])} />
  },

  // S11 Lakshmana leaps in between: grounded at y=1040, 350px+ clearance below card
  {
    id: 'S11', t0: 43.690, t1: 46.160, theme: 'war',
    cam: [[0, 560, 640, 1.05], [2.470, 560, 640, 1.08]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s11">
        <Fig c={LAK} p="bow" x={iv(c.lt, [0, 0.8], [780, 540])} y={1040} s={0.82} t={c.f} flip mood="angry" />
        <Fig c={VIB} p="fold" x={820} y={1040} s={0.76} t={c.f} flip mood="wonder" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="बीच में कूदे" en="Leaped In Between" o={iv(c.lt, [0.2, 0.5, 2.0, 2.3], [0, 1, 1, 0])} />
  },

  // S12 Lakshmana hero vow: grounded at y=1040, head at y=760
  {
    id: 'S12', t0: 46.160, t1: 50.230, theme: 'war',
    cam: [[0, 540, 640, 1.25], [4.070, 540, 640, 1.35]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s12">
        <Fig c={LAK} p="bow" x={540} y={1040} s={0.92} t={c.f} flip mood="angry" talk={talkTone(c)} />
      </Stage>
    )
  },

  // S13 Spear impact strike: flash and sparks
  {
    id: 'S13', t0: 50.230, t1: 52.900, theme: 'war',
    cam: [[0, 540, 640, 1.35], [2.670, 540, 640, 1.45]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s13">
        <Fig c={LAK} p="stand" x={540} y={1040} s={0.95} t={c.f} flip mood="sad" />
      </Stage>
    ),
    screen: (c) => (
      <>
        {/* 3-frame white flash */}
        {c.lt < 0.15 && <rect width={1080} height={1920} fill="#fff" opacity={iv(c.lt, [0, 0.15], [0.95, 0])} />}
        <TopCard hi="छाती में धँसी" en="Pierced the Chest" o={iv(c.lt, [0.3, 0.6, 2.2, 2.5], [0, 1, 1, 0])} />
      </>
    )
  },

  // S14 Sag point: Lakshmana collapsed in dust along floor at y=1040
  {
    id: 'S14', t0: 52.900, t1: 56.280, theme: 'grief',
    cam: [[0, 540, 700, 1.15], [3.380, 540, 700, 1.20]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="grief" ctx={c} id="s14">
        <Fig c={LAK} p="lie" x={540} y={1040} s={0.80} t={c.f} mood="sad" />
      </Stage>
    )
  },

  // S15 Rama cradling brother on battlefield sand
  {
    id: 'S15', t0: 56.280, t1: 60.240, theme: 'grief',
    cam: [[0, 540, 700, 1.20], [3.960, 540, 700, 1.28]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="grief" ctx={c} id="s15">
        <Fig c={RAMA} p={kneelHan('fold')} x={440} y={1040} s={0.82} t={c.f} mood="sad" />
        <Fig c={LAK} p="lie" x={630} y={1040} s={0.78} t={c.f} mood="sad" />
      </Stage>
    )
  },

  // S16 Hanuman descending with Sanjeevani peak
  {
    id: 'S16', t0: 60.240, t1: 63.677, theme: 'divine',
    cam: [[0, 540, 600, 1.15], [3.437, 540, 600, 1.20]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s16">
        <g transform={`translate(0 ${iv(c.lt, [0, 3.4], [-60, 100])})`}>
          <Fig c={HAN} p="cradle" x={540} y={640} s={0.76} t={c.f} mood="smile" />
          <circle cx={540} cy={600} r={55} fill="#3fb37a" opacity={0.65} />
          <circle cx={540} cy={600} r={35} fill="#ffd54f" opacity={0.85} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="संजीवनी बूटी" en="Sanjeevani Herb" o={iv(c.lt, [0.3, 0.7, 2.9, 3.2], [0, 1, 1, 0])} />
  },

  // S17 Dawn awakens Lakshmana
  {
    id: 'S17', t0: 63.677, t1: 66.960, theme: 'divine',
    cam: [[0, 540, 680, 1.20], [3.283, 540, 680, 1.25]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s17">
        <Fig c={RAMA} p="bless" x={380} y={1040} s={0.82} t={c.f} mood="smile" />
        <Fig c={LAK} p="lie" x={560} y={1040} s={0.82} t={c.f} mood="smile" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="आँखें खोल दीं" en="Opened His Eyes" o={iv(c.lt, [0.3, 0.7, 2.8, 3.1], [0, 1, 1, 0])} />
  },

  // S18 Three figures united: Rama, Lakshmana, Vibhishana. All grounded at y=1040.
  {
    id: 'S18', t0: 66.960, t1: 69.230, theme: 'love',
    cam: [[0, 540, 640, 1.05], [2.270, 540, 640, 1.08]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="love" ctx={c} id="s18">
        <Fig c={RAMA} p="bless" x={360} y={1040} s={0.82} t={c.f} mood="smile" />
        <Fig c={LAK} p="stand" x={540} y={1040} s={0.82} t={c.f} mood="smile" />
        <Fig c={VIB} p="fold" x={720} y={1040} s={0.78} t={c.f} flip mood="smile" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="त्याग और प्रेम" en="Sacrifice and Love" o={iv(c.lt, [0.2, 0.5, 1.8, 2.1], [0, 1, 1, 0])} />
  },

  // S19 Split Frame: Vibhishana left, Lakshmana right. Grounded at y=1100, 400px+ clearance below card.
  {
    id: 'S19', t0: 69.230, t1: 71.488, theme: 'love',
    cam: [[0, 540, 680, 1.0]],
    world: (c) => (
      <>
        <Ext theme="love" f={c.f} id="s19" />
        <rect x={-800} y={1160} width={3520} height={1200} fill="#3a1c24" opacity={0.7} />
        {/* Left pane: Vibhishana */}
        <Fig c={VIB} p="fold" x={270} y={1160} s={0.82} t={c.f} mood="smile" ground="shadow" />
        {/* Right pane: Lakshmana */}
        <Fig c={LAK} p="proud" x={810} y={1160} s={0.82} t={c.f} flip mood="smile" ground="shadow" />
      </>
    ),
    screen: (c) => (
      <>
        <line x1={540} y1={240} x2={540} y2={1500} stroke={GOLD} strokeWidth={2.5} opacity={0.65} />
        <TopCard hi="शत्रु का भाई | अपनी ढाल" en="Foe's Brother | Own Shield" o={iv(c.lt, [0.2, 0.5, 1.8, 2.1], [0, 1, 1, 0])} />
      </>
    )
  },

  // S20 Mirror Close: Lakshmana hand on healed chest. Headroom verified.
  {
    id: 'S20', t0: 71.488, t1: 74.812, theme: 'love',
    cam: [[0, 540, 640, 1.45], [3.324, 540, 640, 1.55]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="love" ctx={c} id="s20">
        <Fig c={LAK} p="proud" x={540} y={1000} s={0.92} t={c.f} mood="smile" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="छाती पर वार झेला" en="Bore Blow on Chest" o={iv(c.lt, [0.3, 0.7, 2.8, 3.2], [0, 1, 1, 0])} />
  }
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
        <rect width={1080} height={1920} fill="url(#lz-vig)" opacity={0.65} />
        <rect width={1080} height={1920} filter="url(#lz-paper)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shloka & subtitle overlay
const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  const subO = cur && !cur.chant ? iv(t, [cur.start - 0.1, cur.start + 0.02, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;
  const chantDim = chant ? iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 0.5, 0.5, 0]) : 0;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        {chantDim > 0 && <rect width={1080} height={1920} fill="#000" opacity={chantDim} />}
      </svg>
      <ShlokaCard lines={LINES} t={t} format="short" endCap={STORY_END} />
      {cur && !cur.chant && subO > 0 && (
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 260, opacity: subO, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
          <div style={{background: 'rgba(12,6,4,0.76)', borderRadius: 16, padding: '12px 26px', boxShadow: '0 2px 14px rgba(0,0,0,0.6)', fontFamily: 'Baskerville, Georgia, serif', fontVariant: 'small-caps', fontSize: 52, letterSpacing: 1.5, lineHeight: 1.25, color: '#fbf1dc', textAlign: 'center', textShadow: '0 2px 6px #000'}}>
            {cur.cap}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the Short
export const RavS1Short: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="rs-sil" x="-20%" y="-20%" width="140%" height="140%">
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
      const to = last ? FR(STORY_END) : FR(sh.t1 + 0.5);
      return (
        <Sequence key={sh.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotView sh={sh} />
        </Sequence>
      );
    })}
    <FilmOverlay />
    <Sequence from={FR(STORY_END)}>
      <LeelaShortOutro platform={platform} />
    </Sequence>
    <Audio src={staticFile('film-r-ravana-end-s1/voice.wav')} />
    <Audio src={staticFile('film-r-ravana-end-s1/music.wav')} volume={0.22} />
  </AbsoluteFill>
);
