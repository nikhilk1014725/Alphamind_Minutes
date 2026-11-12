// Video 31 (Sita, Dharti Devi, Uttara Kanda) in the Epic Miniature look: one shot per script line
// (16 lines: the optional Kusha-Lava shot SKL sits at index 7; four lead-in shots SY, SG, SR, SM at index 1 to 4, added 2026-11-05 fix round 1 because the voice was 40 s, under the 50 s story minimum). Plan: scripts/visuals/31-sita-dharti-mein-samaa/concepts.md and visual-plan.json.
// Beats are FRACTIONS of each shot (`dur` is the shot's length in frames), so the timing holds if the voice is rebuilt.
// The gods are light only (no figure). The earth goddess has no halo. No blood, no wounds.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {Person} from './Person';
import {ArchWindow, SabhaHall, SabhaPlan, SABHA_SEAM_X} from './scenes';
import {BlankBubble, Chhatra, Diya, Fire, JasmineFlower, NagaThrone, OpenBook, Petals, SpeechArcs} from './props';
import {Glow, W} from './sky';
import {TimeCtx} from './theme';
import type {PlaqueSpec} from './frame';
import type {ShotProps} from './shots';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const SX = SABHA_SEAM_X;
// Sita in turmeric-yellow (video 31: "peele vastra"). Same face, braid, height index as videos 29 and 30.
const DRESS = {top: '#D8972E', dhoti: '#E8B53A'};

// ---- S0: Sita in the Sabha, the premise (frame 0 is a full cover picture) ------------------------------
export const S0: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  // the seam pulses once on "maanga" (0.6 to 0.85 of the shot), faint before and after
  const seam = 0.2 + 0.7 * Math.sin(Math.PI * seg(f, 0.6 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={seam} gods={0.6} sages />
      <Petals amount={0.3} seed={5} speed={0.6} />
      <Person who="sita" x={SX} y={1590} h={860} dress={DRESS} tilt={10} mood="calm" pose="namaste" look={0} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- SY (index 1): Ram's ashvamedha yagya. A sacrificial fire; Ram seated at the right; Valmiki walks in from the left with two small diyas for his two pupils
export const SY: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const walk = ease(seg(f, 0, 0.7 * dur));
  const valX = lerp(-200, 250, walk);
  const d = ease(seg(f, 0.55 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0} gods={0.5} sages />
      <Petals amount={0.2} seed={5} speed={0.6} />
      <Fire x={560} y={1520} s={2.2} />
      <Chhatra x={880} y={1010} s={1} />
      <Person who="ram" x={880} y={1590} h={760} tier="raja" mood="calm" pose="sit" seed={1} />
      <Person who="valmiki" x={valX} y={1590} h={860} mood="calm" pose="stand" gait={f < 0.7 * dur ? 'walk' : undefined} gaitSpeed={0.34} look={0.6} seed={6} />
      <Diya x={valX + 190} y={1585} s={1.3 * d} lit={d} />
      <Diya x={valX + 270} y={1585} s={1.3 * d} lit={d} />
    </TimeCtx.Provider>
  );
};

// ---- SG (index 2): the twins sing the Ramayana. No children drawn: an open book, two diyas that light in turn, notes of petals; Ram listens
export const SG: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const d1 = ease(seg(f, 0.15 * dur, 0.35 * dur));
  const d2 = ease(seg(f, 0.4 * dur, 0.6 * dur));
  const turn = ease(seg(f, 0.5 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0} gods={0.6} sages={false} />
      <Petals amount={0.6} seed={7} x0={150} x1={650} speed={0.5} />
      <Chhatra x={880} y={1010} s={1} />
      <Person who="ram" x={880} y={1590} h={760} tier="raja" mood="calm" mood2="smile" moodT={0.4 * d2} pose="sit" look={-0.5} seed={1} />
      <OpenBook x={330} y={1560} s={1.5} turn={turn} />
      <Diya x={230} y={1280} s={1.8 * d1} lit={d1} />
      <Diya x={430} y={1280} s={1.8 * d2} lit={d2} />
    </TimeCtx.Provider>
  );
};

// ---- SR (index 3): Ram, close in an arch, listens, then learns who the two are; two diyas beside him light together
export const SR: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const d = ease(seg(f, 0.5 * dur, 0.75 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0} gods={0.3} sages={false} />
      <ArchWindow x={300} y={420} w={480} h={980} bg="day">
        <Person who="ram" x={540} y={1583} h={1000} tier="raja" mood="calm" mood2="quiet" moodT={0.4 + 0.3 * d} pose="palmS" look={-0.4} seed={1} shadow={false} />
        <Diya x={190} y={1150} s={1.5 * d} lit={d} />
        <Diya x={270} y={1150} s={1.5 * d} lit={d} />
      </ArchWindow>
    </TimeCtx.Provider>
  );
};

// ---- SM (index 4): Ram sends word to Valmiki. Gold dots arc from Ram (right) to Valmiki (left), who stands with a calm palm
export const SM: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const a = ease(seg(f, 0.3 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0.1} gods={0.5} sages />
      <Chhatra x={880} y={1010} s={1} />
      <Person who="ram" x={880} y={1590} h={760} tier="raja" mood="calm" pose="sit" look={-0.6} seed={1} />
      <Person who="valmiki" x={260} y={1590} h={860} mood="calm" pose="stand" pose2="palm" poseT={ease(seg(f, 0.7 * dur, 0.95 * dur))} look={0.5} seed={6} />
      <SpeechArcs from={[800, 1180]} to={[330, 1180]} p={[a, a * 0.85]} lift={60} />
    </TimeCtx.Provider>
  );
};

// ---- S1: Valmiki walks Sita to the centre; he raises his palm as witness. Ram seated at the right edge ----
export const S1: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const valX = lerp(-200, 260, ease(seg(f, 0, 0.6 * dur)));
  const sitaX = lerp(-60, 430, ease(seg(f, 0, 0.7 * dur)));
  const raise = ease(seg(f, 0.65 * dur, 0.9 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0.2} gods={0.4 + 0.5 * raise} sages />
      <Petals amount={0.2} seed={5} speed={0.6} />
      <Chhatra x={880} y={1010} s={1} />
      <Person who="ram" x={880} y={1590} h={760} tier="raja" mood="calm" pose="sit" seed={1} />
      <Person who="valmiki" x={valX} y={1590} h={860} mood="calm" pose="stand" pose2="palm" poseT={raise}
        gait={f < 0.6 * dur ? 'walk' : undefined} gaitSpeed={0.34} look={0.6} seed={6} />
      <Person who="sita" x={sitaX} y={1590} h={860} dress={DRESS} tilt={12} mood="calm" pose="namaste"
        gait={f < 0.7 * dur ? 'walk' : undefined} gaitSpeed={0.34} look={0.4} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S2: Ram, close, in an arch. Blank speech bubbles ring him and shrink away on "dar" -----------------
export const S2: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const dar = ease(seg(f, 0.55 * dur, 0.8 * dur));
  const bub = (s: number) => ({s: s * (1 - 0.45 * dar), o: 1 - 0.7 * dar});
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0} gods={0.3} sages={false} />
      <BlankBubble x={170} y={640} {...bub(1.1)} />
      <BlankBubble x={150} y={980} {...bub(0.9)} />
      <BlankBubble x={910} y={640} {...bub(1)} />
      <BlankBubble x={930} y={960} {...bub(1.2)} />
      <ArchWindow x={300} y={420} w={480} h={980} bg="day">
        <Person who="ram" x={540} y={1583} h={1000} tier="raja" mood="quiet" mood2="sad" moodT={0.3} pose="palmS" look={0.3} seed={1} shadow={false} />
      </ArchWindow>
    </TimeCtx.Provider>
  );
};

// ---- SKL: Kusha and Lava (optional line, index 3). Ram in the arch, soft smile, open palm; two diyas light above it
export const SKL: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const d1 = ease(seg(f, 0.2 * dur, 0.35 * dur));
  const d2 = ease(seg(f, 0.45 * dur, 0.6 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0} gods={0.3} sages={false} />
      <ArchWindow x={300} y={420} w={480} h={980} bg="day">
        <Person who="ram" x={540} y={1583} h={1000} tier="raja" mood="calm" mood2="smile" moodT={0.3} pose="palmS" look={0.3} seed={1} shadow={false} />
        <Diya x={600} y={1120} s={1.5 * d1} lit={d1} />
        <Diya x={680} y={1120} s={1.5 * d2} lit={d2} />
      </ArchWindow>
    </TimeCtx.Provider>
  );
};

// ---- S3: Sita, full height, head bowed, hands rise to join (namaste) -----------------------------------
export const S3: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const hands = ease(seg(f, 0.2 * dur, 0.65 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0.2} gods={0.6} sages />
      <Person who="sita" x={SX} y={1590} h={860} dress={DRESS} tilt={12} mood="calm" pose="stand" pose2="namaste" poseT={hands} look={0} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S4: Sita in an arch, lifts her head to level, palms joined; her lips move with the voice ---------
export const S4: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const up = ease(seg(f, 0, 0.25 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={0.2} gods={0.6} sages={false} />
      <ArchWindow x={300} y={420} w={480} h={980} bg="day">
        <Person who="sita" x={SX} y={1583} h={1000} dress={DRESS} tilt={12 * (1 - up)} mood="calm" mood2="proud" moodT={0.15}
          pose="namaste" talk={talk} look={0} seed={4} shadow={false} />
      </ArchWindow>
    </TimeCtx.Provider>
  );
};

// ---- S5: Sita asks the earth. She looks down, hand on her chest; the seam in the floor brightens -------
export const S5: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const seam = 0.2 + 0.8 * ease(seg(f, 0.65 * dur, 0.9 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={seam} gods={0.6} sages={false} />
      <Person who="sita" x={SX} y={1590} h={860} dress={DRESS} tilt={10} mood="plead" mood2="calm" moodT={0.3} pose="chest" look={0} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S6: the floor opens along the seam and a gold naga throne rises out of it. Sita steps back half a step
export const S6: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const rise = ease(seg(f, 0.3 * dur, 0.8 * dur));
  const open = ease(seg(f, 0.25 * dur, 0.55 * dur));
  const step = ease(seg(f, 0.3 * dur, 0.6 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={1} open={open} gods={0.6} sages={false} />
      <clipPath id={`${id}f`}><rect x={0} y={0} width={W} height={1600} /></clipPath>
      <g clipPath={`url(#${id}f)`}>
        <NagaThrone x={SX} y={1600} rise={rise} />
      </g>
      <Person who="sita" x={lerp(300, 240, step)} y={1590} h={860} dress={DRESS} mood="calm" mood2="alarm" moodT={0.15}
        pose="stand" look={0.8} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S7: Sita sits on the throne. The earth goddess opens her arms, then closes them round her ----------
export const S7: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const close = ease(seg(f, 0.35 * dur, 0.65 * dur));
  const calm = ease(seg(f, 0.6 * dur, 0.9 * dur));
  const petals = 0.25 + 0.75 * calm;
  return (
    <TimeCtx.Provider value="day">
      <SabhaHall seam={1} open={1} gods={0.8} sages={false} />
      <NagaThrone x={SX} y={1600} s={1.3} />
      <Person who="sita" x={SX} y={1570} h={860} dress={DRESS} mood="calm" mood2="quiet" moodT={calm} pose="sit" look={0} seed={4} />
      <Person who="dharti" x={760} y={1600} h={860} mood="calm" mood2="smile" moodT={0.4} pose="arms-open" pose2="arms-hug" poseT={close} look={-0.6} seed={8} />
      <Petals amount={petals} seed={11} speed={1.2} />
    </TimeCtx.Provider>
  );
};

// ---- S8: no people. Two panels: an open book (Valmiki's account) and a calm lamp, a line of petals between
export const S8: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = ease(seg(f, 0.4 * dur, 0.6 * dur));
  return (
    <TimeCtx.Provider value="day">
      <rect x={0} y={0} width={W} height={1920} fill="#FCEBC6" />
      <rect x={70} y={560} width={440} height={560} rx={36} fill="#FFF6E0" stroke="#8C2D19" strokeWidth={6} />
      <rect x={570} y={560} width={440} height={560} rx={36} fill="#F7E2A8" stroke="#8C2D19" strokeWidth={6} />
      <OpenBook x={290} y={1010} s={1.25} turn={turn} />
      <Diya x={790} y={1060} s={2.6} lit={1} />
      <Petals amount={0.9} seed={9} x0={480} x1={600} speed={0.5} />
    </TimeCtx.Provider>
  );
};

// ---- S9: no person. The floor from above: the seam closes, petals settle on it, the light fades, the jasmine stays
export const S9: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const fade = ease(seg(f, 0.65 * dur, 0.9 * dur));
  return (
    <TimeCtx.Provider value="day">
      <SabhaPlan />
      <Glow x={SX} y={1000} r={620} color="#FFE8AE" o={0.5 * (1 - fade)} />
      <Petals amount={0.9} seed={13} x0={500} x1={580} speed={0.15} />
      <JasmineFlower x={SX} y={1000} s={2.4} />
    </TimeCtx.Provider>
  );
};

// ---- S10: no people. A small diya on a stone ledge at dawn; the shared EndCard sits on top (MiniVideo)
export const S10: React.FC<ShotProps> = () => (
  <TimeCtx.Provider value="day">
    <SabhaHall seam={0.25} gods={0} sages={false} />
    <Petals amount={0.3} seed={15} speed={0.5} />
    <rect x={470} y={1380} width={140} height={60} fill="#C9A06A" />
    <rect x={462} y={1372} width={156} height={12} rx={4} fill="#F6E3B8" />
    <Diya x={540} y={1372} s={1.3} lit={1} />
  </TimeCtx.Provider>
);

export const SHOTS31: React.FC<ShotProps>[] = [S0, SY, SG, SR, SM, S1, S2, SKL, S3, S4, S5, S6, S7, S8, S9, S10];
export const CAMS31: ('push' | 'drift' | 'punch' | 'none')[] = ['push', 'drift', 'push', 'push', 'drift', 'drift', 'push', 'push', 'drift', 'push', 'none', 'punch', 'drift', 'none', 'push', 'none'];
// Place plaques per line index: 0 the title, 1 the yagya, 5 the sabha (was 1), 11 the throne (was 7). The rest repeat the caption's words.
export const PLAQUES31: Record<number, {spec: PlaqueSpec; track: boolean; f0?: number}> = {
  0: {spec: {name: 'Dharti maa', node: 0}, track: false},
  1: {spec: {name: 'Ashvamedh yagya', node: 0}, track: false},
  5: {spec: {name: 'Ram ki sabha', node: 0}, track: false},
  11: {spec: {name: 'Divya singhasan', node: 0}, track: false},
};
