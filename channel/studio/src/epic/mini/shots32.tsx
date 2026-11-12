// Video 32 (Ekalavya, Guru Dakshina, Adi Parva) in the Epic Miniature look: one shot per script line
// (18 lines, index 0 to 17; the optional Pandavas-find-the-archer beat 10.5 is NOT built, see the plan).
// Plan: scripts/visuals/32-ekalavya-guru-dakshina/concepts.md and visual-plan.json.
// Beats are FRACTIONS of each shot (`dur` is the shot's length in frames), so the timing holds if the voice is rebuilt.
// The clay Drona is the persistent object. The thumb moment is never drawn as a cut: no blade, no blood, no wound,
// no pain face, no thumb away from the hand. The leaf-cup and cream cloth are green and cream only.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person} from './Person';
import {ArchWindow, Clearing, ClearingFront} from './scenes';
import {ArrowRow, BigHand, BowLaid, ClayDrona, Diya, Dog, DOG_MOUTH, LeafCup, Mat, OpenBook, Petals, Target} from './props';
import {Glow, LeafTree, Mounds, W} from './sky';
import {C, TimeCtx} from './theme';
import type {PlaqueSpec} from './frame';
import type {ShotProps} from './shots';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---- S0 (line 0): frame 0 cover. Ekalavya, bow lowered, pranam at the chest, the clay Drona on its mound --------
export const S0: React.FC<ShotProps> = () => {
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={120} hutY={1360} hutS={0.8} />
      <Petals amount={0.25} seed={3} speed={0.6} />
      <ClayDrona x={760} y={1560} s={1.9} grow={1} garland />
      <Person who="ekalavya" x={330} y={1600} h={820} bow pose="pranamBow" mood="calm" mood2="smile" moodT={0.25} look={1} seed={3} quiver />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S1 (line 1): the Adi Parva palm-leaf book. A bow and a tiny clay figure inked on the left page -----------
export const S1: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = ease(seg(f, 0.5 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="day">
      <rect x={0} y={0} width={W} height={1920} fill="#FCEBC6" />
      <Petals amount={0.3} seed={5} speed={0.5} />
      <OpenBook x={540} y={1060} s={2.2} turn={turn} />
      <g transform="translate(330 960) scale(1.2)">
        <path d="M0,-150 Q-70,-80 0,0" fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
        <path d="M0,-150 Q-70,-80 0,0" fill="none" stroke="#B8763A" strokeWidth={3} strokeLinecap="round" />
        <path d="M0,-150 L0,0" stroke={C.ink} strokeWidth={1.6} />
        <path d="M80,-40 L80,-80" stroke={C.ink} strokeWidth={3} />
        <ellipse cx={80} cy={-96} rx={14} ry={18} fill="#B8763A" stroke={C.ink} strokeWidth={3} />
      </g>
    </TimeCtx.Provider>
  );
};

// ---- S2 (line 2): two arched windows. Hiranyadhanu, the Nishad king, and his son Ekalavya; a gold thread between -
export const S2: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const thread = ease(seg(f, 0.5 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing showHut={false} />
      <ArchWindow x={110} y={560} w={360} h={880} bg="day">
        <Person who="hiranya" x={290} y={1583} h={820} tier="raja" mood="calm" mood2="smile" moodT={0.3} pose="stand" look={0.2} seed={2} shadow={false} />
      </ArchWindow>
      <ArchWindow x={610} y={560} w={360} h={880} bg="day">
        <Person who="ekalavya" x={790} y={1583} h={800} mood="calm" mood2="smile" moodT={0.3} pose="stand" look={-0.2} seed={3} quiver shadow={false} />
      </ArchWindow>
      <path d="M470,1010 Q540,960 610,1010" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round"
        pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - thread)} />
    </TimeCtx.Provider>
  );
};

// ---- S3 (line 3): the ashram under a big tree. Drona seated on a mat; Ekalavya stands with palms joined -------
export const S3: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const hope = ease(seg(f, 0.4 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={40} hutY={1360} hutS={0.7} />
      <LeafTree x={900} y={1260} s={1.7} seed={3} />
      <Mat x={600} y={1520} w={380} />
      <Person who="drona" x={600} y={1500} h={720} pose="sit" mood="calm" look={0.4} seed={5} />
      <Person who="ekalavya" x={300} y={1600} h={820} pose="namaste" mood="calm" mood2="smile" moodT={0.3 * hope} look={0.4} seed={3} quiver />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S4 (line 4): two faces. Drona turns away with quiet sorrow; Ekalavya large at the right, eyes lowered -----
export const S4: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = ease(seg(f, 0.2 * dur, 0.7 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing showHut={false} sunX={880} sunY={520} />
      <Petals amount={0.2} seed={6} speed={0.4} />
      <Person who="drona" x={400} y={1700} h={1020} flip tilt={-16 * turn} mood="sad" mood2="calm" moodT={0.2} look={-1} pose="stand" seed={5} />
      <Person who="ekalavya" x={780} y={1700} h={980} mood="calm" mood2="sad" moodT={0.5} look={0.4} pose="namaste" seed={3} quiver />
    </TimeCtx.Provider>
  );
};

// ---- S5 (line 5): Ekalavya walks into the forest on a gold path; the ashram shrinks behind him ----------------
export const S5: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const u = ease(seg(f, 0, dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={290} hutY={1260} hutS={0.5} />
      <path d="M300,1920 L500,1070 L580,1070 L780,1920 Z" fill="#E9C46A" opacity={0.55} />
      <Person who="ekalavya" x={lerp(540, 540, u)} y={lerp(1600, 1120, u)} h={lerp(820, 400, u)} gait="walk" gaitSpeed={0.3}
        mood="calm" look={0} seed={3} quiver />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S6 (line 6): the clay Drona is shaped by Ekalavya's hands: a lump rises to a seated figure --------------------
export const S6: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const g = ease(seg(f, 0.1 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing showHut={false} />
      <ellipse cx={660} cy={1560} rx={lerp(120, 60, g)} ry={lerp(56, 30, g)} fill="#B98A4E" stroke="#7A5530" strokeWidth={4} />
      <ClayDrona x={660} y={1600} s={1.5} grow={g} garland={g > 0.8} />
      <Person who="ekalavya" x={440} y={1600} h={820} pose="fold" mood="calm" mood2="smile" moodT={0.2} look={1} seed={3} quiver />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S7 (line 7): a day passes (the sun goes low, high, low); three times he bows, draws and hits the target ---
export const S7: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sp = seg(f, 0, dur);
  const draw = 0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * sp);   // 0 (bow) to 1 (draw), three times
  const sunY = 760 - 380 * Math.sin(Math.PI * sp);
  const sunX = lerp(260, 860, sp);
  const hits = Math.min(3, Math.floor(sp * 3.99));
  const diya = ease(seg(sp, 0.6, 0.9));
  return (
    <TimeCtx.Provider value="day">
      <Clearing sunX={sunX} sunY={sunY} sunR={90} hutX={120} hutY={1360} hutS={0.6} />
      <Target x={900} y={1220} s={1} hits={hits} />
      <ClayDrona x={600} y={1600} s={1.3} grow={1} garland lit={0.5 + 0.5 * diya} />
      <Person who="ekalavya" x={300} y={1600} h={820} bow pose="pranamBow" pose2="draw" poseT={draw} mood="calm" look={1} seed={3} quiver />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S8 (line 8): the Pandavas' dog barks at the forest edge; three princes far back on the path ----------------
export const S8: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const barkP = seg(f, 0.2 * dur, 0.7 * dur);
  const bark = barkP * (0.5 + 0.5 * Math.sin(f * 0.45));
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={960} hutY={1300} hutS={0.6} />
      <Person who="arjun" x={520} y={1200} h={400} tier="raja" mood="calm" look={-1} pose="stand" seed={2} />
      <Person who="pandav" x={610} y={1205} h={380} tier="raja" dress={{sash: '#2A7A4A', sashEdge: '#1B5A34', dhoti: '#E0A030', panel: '#8E4A1E'}}
        mood="calm" look={-1} pose="stand" seed={4} />
      <Person who="pandav" x={690} y={1210} h={360} tier="raja" dress={{sash: '#7A3A8A', sashEdge: '#4E2459', dhoti: '#D8D2C0', panel: '#7A3A8A'}}
        mood="calm" look={-1} pose="stand" seed={7} />
      <Dog x={330} y={1720} s={1.35} bark={bark} wag={1} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S9 (line 9): a macro of the dog's open mouth with seven neat arrows, one by one; the dog is calm and unhurt ----
export const S9: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const p = seg(f, 0, 0.75 * dur);
  const DS = 2.6;
  const dogX = 230;
  const dogY = 1500;
  const mx = dogX + DOG_MOUTH.x * DS;
  const my = dogY + DOG_MOUTH.y * DS;
  return (
    <TimeCtx.Provider value="day">
      <Clearing showHut={false} />
      <Dog x={dogX} y={dogY} s={DS} bark={0.6} wag={1} />
      <ArrowRow x={mx + 6} y={my} n={7} gap={11} p={p} len={200} />
    </TimeCtx.Provider>
  );
};

// ---- S10 (line 10): three Pandav princes in the front lane, mouths open, bows lowered; Arjun nearest; the dog trots to them --
export const S10: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const dogX = lerp(60, 250, ease(seg(f, 0, dur)));
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={930} hutY={1330} hutS={0.5} />
      <Person who="arjun" x={470} y={1600} h={840} tier="raja" bow mood="alarm" moodT={0.5} pose="stand" look={0.2} seed={2} />
      <Person who="pandav" x={720} y={1620} h={800} tier="raja" bow mood="alarm" moodT={0.5} pose="stand"
        dress={{sash: '#2A7A4A', sashEdge: '#1B5A34', dhoti: '#E0A030', panel: '#8E4A1E'}} look={-0.3} seed={4} />
      <Person who="pandav" x={890} y={1640} h={760} tier="raja" flip bow mood="alarm" moodT={0.4} pose="stand"
        dress={{sash: '#7A3A8A', sashEdge: '#4E2459', dhoti: '#D8D2C0', panel: '#7A3A8A'}} seed={7} />
      <Dog x={dogX} y={1760} s={1.1} bark={0.2} wag={1} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S11 (line 11): two-shot at the clay mound. Ekalavya's open palm toward the clay Drona; Arjun listens -----
export const S11: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const palm = ease(seg(f, 0.4 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing hutX={80} hutY={1360} hutS={0.6} />
      <ClayDrona x={660} y={1620} s={1.1} grow={1} garland />
      <Person who="ekalavya" x={330} y={1600} h={820} pose="stand" pose2="palmS" poseT={palm} mood="calm" mood2="smile" moodT={0.2} look={1} seed={3} quiver />
      <Person who="arjun" x={920} y={1610} h={800} tier="raja" mood="calm" look={-1} pose="stand" seed={2} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S12 (line 12): low wide. Drona big in the front lane, palm out, grave; Ekalavya bowed; the clay Drona behind ----
export const S12: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const stop = ease(seg(f, 0.2 * dur, 0.7 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <Clearing showHut={false} sunX={760} sunY={980} low />
      <ClayDrona x={880} y={1480} s={0.9} grow={1} garland />
      <Person who="ekalavya" x={720} y={1480} h={700} pose="foldlow" mood="sad" moodT={0.3} tilt={8} look={-0.4} seed={3} quiver />
      <Person who="drona" x={300} y={1700} h={980} pose="stand" pose2="stop" poseT={stop} mood="sorrow" look={0} seed={5} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S13 (line 13): macro on Ekalavya's right hand, palm up, thumb straight; a calm-eyes roundel at the top -----
export const S13: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = ease(seg(f, 0, 0.7 * dur));
  const handY = lerp(1500, 1200, rise);
  return (
    <TimeCtx.Provider value="dusk">
      <rect x={0} y={0} width={W} height={1920} fill="#C98B2E" />
      <Glow x={560} y={1120} r={600} color="#FFD789" o={0.55} />
      <BigHand x={520} y={handY} s={1.6} />
      <circle cx={540} cy={560} r={120} fill="#B98456" stroke="#6E4327" strokeWidth={6} />
      <path d="M478,548 Q500,528 522,548" fill="none" stroke="#3A1D10" strokeWidth={6} strokeLinecap="round" />
      <path d="M558,548 Q580,528 602,548" fill="none" stroke="#3A1D10" strokeWidth={6} strokeLinecap="round" />
      <path d="M480,500 Q500,488 520,500" fill="none" stroke="#3A1D10" strokeWidth={5} strokeLinecap="round" />
      <path d="M560,500 Q580,488 600,500" fill="none" stroke="#3A1D10" strokeWidth={5} strokeLinecap="round" />
      <path d="M520,610 Q540,622 560,610" fill="none" stroke="#6E4327" strokeWidth={5} strokeLinecap="round" />
    </TimeCtx.Provider>
  );
};

// ---- S14 (line 14): the offering. Ekalavya kneels, bow laid on the grass, both palms raised with a leaf-cup and a
// cream cloth; Drona stands with a hand on his heart, moved. The cut is never shown. -----------------------------
export const S14: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const kneel = ease(seg(f, 0.1 * dur, 0.6 * dur));
  const cup = ease(seg(f, 0.5 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing sunX={840} sunY={520} />
      <ClayDrona x={560} y={1540} s={1} grow={1} garland lit={1} />
      <BowLaid x={300} y={1690} s={0.9} />
      <Person who="ekalavya" x={320} y={1640} h={800} pose="sit" pose2="offer" poseT={kneel} mood="calm" look={1} seed={3} quiver={false} />
      <g opacity={cup}>
        <LeafCup x={330} y={1372} s={0.9} />
      </g>
      <Person who="drona" x={800} y={1640} h={900} pose="stand" pose2="chest" poseT={ease(seg(f, 0.3 * dur, 0.7 * dur))}
        mood="sorrow" look={0} seed={5} />
    </TimeCtx.Provider>
  );
};

// ---- S15 (line 15): four-finger draw with a plain cream wrap. A pale ghost trail (the old fast arrow) and the real arrow (slow, soft dip)
export const S15: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = seg(f, 0.2 * dur, 0.85 * dur);
  const S = [320, 1030];
  const T = [900, 1050];
  const Cc = [610, 1180];
  const bez = (u: number) => [
    (1 - u) * (1 - u) * S[0] + 2 * (1 - u) * u * Cc[0] + u * u * T[0],
    (1 - u) * (1 - u) * S[1] + 2 * (1 - u) * u * Cc[1] + u * u * T[1],
  ];
  const a = bez(Math.max(0, t - 0.05));
  const b = bez(t);
  return (
    <TimeCtx.Provider value="day">
      <Clearing sunX={840} sunY={520} />
      <Target x={920} y={1200} s={1} hits={0} />
      <line x1={S[0]} y1={S[1]} x2={T[0]} y2={T[1]} stroke={C.gold} strokeWidth={4} strokeDasharray="14 16" opacity={0.6} />
      <Person who="ekalavya" x={280} y={1600} h={820} bow pose="draw" mood="calm" look={1} seed={3} quiver />
      {t > 0 && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#E9DCC0" strokeWidth={6} strokeLinecap="round" />}
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S16 (line 16): no people. The clay Drona alone on its mound, one lit diya at its feet, wild flowers ----------
export const S16: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lit = 0.6 + 0.4 * ease(seg(f, 0.6 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="day">
      <Clearing showHut={false} sunX={800} sunY={520} />
      <ClayDrona x={540} y={1560} s={1.6} grow={1} garland lit={lit} />
      <Petals amount={0.4} seed={9} speed={0.4} />
      <ClearingFront />
    </TimeCtx.Provider>
  );
};

// ---- S17 (line 17): no people. A small diya on a stone ledge at dawn; the shared EndCard sits on top (MiniVideo) ----
export const S17: React.FC<ShotProps> = () => (
  <TimeCtx.Provider value="day">
    <rect x={0} y={0} width={W} height={1920} fill="#F8DDA6" />
    <Mounds y={1300} color="#EBC58E" amp={40} seed={4} n={6} to={1920} />
    <rect x={0} y={1340} width={W} height={580} fill="#E9C27A" />
    <Petals amount={0.3} seed={15} speed={0.5} />
    <rect x={470} y={1380} width={140} height={60} fill="#C9A06A" />
    <rect x={462} y={1372} width={156} height={12} rx={4} fill="#F6E3B8" />
    <Diya x={540} y={1372} s={1.3} lit={1} />
  </TimeCtx.Provider>
);

export const SHOTS32: React.FC<ShotProps>[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];
// Camera per line (plan: drift, push, none, drift, push, drift, push, none, drift, punch, push, drift, push, push, push, drift, push, none).
export const CAMS32: ('push' | 'drift' | 'punch' | 'none')[] = [
  'drift', 'push', 'none', 'drift', 'push', 'drift', 'push', 'none', 'drift', 'punch', 'push', 'drift', 'push', 'push', 'push', 'drift', 'push', 'none',
];
// Place plaques per line index: 0 the title, 1 the book, 3 the ashram. The rest repeat the caption's words.
export const PLAQUES32: Record<number, {spec: PlaqueSpec; track: boolean; f0?: number}> = {
  0: {spec: {name: 'Mitti ke guru', node: 0}, track: false},
  1: {spec: {name: 'Adi Parva', node: 0}, track: false},
  3: {spec: {name: 'Drona ka ashram', node: 0}, track: false},
};
