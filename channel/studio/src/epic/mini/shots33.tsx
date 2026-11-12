// Video 33 (Sabha Parva, the dice game, Draupadi's third boon) in the Epic Miniature look: one shot per script line
// (15 lines, index 0 to 14). Plan: scripts/visuals/33-sabha-dice-game/visual-plan.json and concepts.md.
// Order follows the script: Vidur's warning (line 5) comes before the offer (line 6).
// Beats are FRACTIONS of each shot (`dur` is the shot's length in frames), so the timing holds if the voice is rebuilt.
// Restraint: Draupadi is always upright, fully clothed, nobody touches her, no cloth, no mockery. Duryodhan and Shakuni
// are firm and neutral (mood 'firm'), never smiling. The brothers and the elders are faceless silhouettes.
// Dice are a prop only. Stakes are tokens that slide off the board. The three-lamp tray is the persistent object.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person} from './Person';
import {ArchWindow, SabhaHall} from './scenes';
import {BigHand, BowArc, ChariotWheel, DiceCube, Diya, DreamCloud, GoldHeap, LampTray, PlainSeat, QMark, Soldier, StakeToken} from './props';
import {archPath, Birds, Glow, W} from './sky';
import {TimeCtx} from './theme';
import type {PlaqueSpec} from './frame';
import type {ShotProps} from './shots';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---- S0 (line 0): frame 0 cover. Draupadi front-centre, palm raised in decline; the tray with three dark lamps;
// Dhritarashtra on the plain gold seat at the right edge, eyes closed. Everything is drawn at t = 0 (no moving parts).
export const S0: React.FC<ShotProps> = () => (
  <TimeCtx.Provider value="dusk">
    <SabhaHall sunX={880} sunY={250} seam={0} gods={0.6} sages />
    <PlainSeat x={890} y={1420} s={1.05} />
    <Person who="dhritarashtra" x={890} y={1300} h={680} tier="raja" pose="sit" mood="closed" seed={6} />
    <Person who="draupadi" x={400} y={1720} h={880} pose="palm" mood="calm" seed={4} />
    <LampTray x={600} y={1660} s={0.9} lit={[0, 0, 0]} />
    <GoldHeap x={790} y={1700} s={0.85} dust={0} />
  </TimeCtx.Provider>
);

// ---- S1 (line 1): the dice table. Stake tokens (casket, bow, crown, lotus) slide off its right edge one by one.
// Yudhishthir sits at the left, head bowed.
export const S1: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const bow = ease(seg(f, 0.1 * dur, 0.5 * dur));
  const slide = ease(seg(f, 0.35 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0.3} sages={false} />
      <Person who="yudhishthir" x={250} y={1700} h={720} tier="raja" pose="sit" mood="sorrow" tilt={lerp(0, 14, bow)} seed={2} />
      <rect x={370} y={1310} width={22} height={300} fill="#5A3018" />
      <rect x={948} y={1310} width={22} height={300} fill="#5A3018" />
      <rect x={340} y={1240} width={640} height={70} rx={10} fill="#6E3E1E" stroke="#3E2010" strokeWidth={5} />
      <rect x={340} y={1240} width={640} height={12} rx={6} fill="#A8642E" />
      <DiceCube x={430} y={1194} s={0.9} face={6} rot={-6} />
      <DiceCube x={500} y={1194} s={0.9} face={2} rot={10} />
      <StakeToken kind="casket" x={600} y={1196} slide={slide} />
      <StakeToken kind="bow" x={680} y={1196} slide={slide} />
      <StakeToken kind="crown" x={760} y={1196} slide={slide} />
      <StakeToken kind="lotus" x={840} y={1196} slide={slide} />
    </TimeCtx.Provider>
  );
};

// ---- S2 (line 2): three in a row. Duryodhan (firm, open palm toward Shakuni), Shakuni with dice in hand (neutral),
// Yudhishthir at the left who nods once and lifts his palm on 'maan'.
export const S2: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const palm = ease(seg(f, 0.5 * dur, 0.85 * dur));
  const nod = Math.sin(seg(f, 0.35 * dur, 0.75 * dur) * Math.PI) * 6;
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0} sages={false} />
      <Person who="yudhishthir" x={160} y={1720} h={780} tier="raja" pose="stand" pose2="palmS" poseT={palm} mood="firm" tilt={nod} seed={2} />
      <Person who="duryodhan" x={440} y={1720} h={880} tier="raja" pose="palmS" mood="firm" seed={8} />
      <Person who="shakuni" x={860} y={1740} h={840} flip pose="stand" mood="steady" seed={9} />
      <DiceCube x={800} y={1440} s={0.8} face={4} rot={-8} />
    </TimeCtx.Provider>
  );
};

// ---- S3 (line 3): macro. Draupadi half-length, one hand raised, pleading calm; a gold question mark over rows of
// faceless elder silhouettes at both sides, then fades unanswered.
export const S3: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const fade = 1 - 0.75 * ease(seg(f, 0.6 * dur, 0.95 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0} sages={false} />
      <SageSilRow />
      <QMark x={800} y={640} s={2.2} o={fade} />
      <Person who="draupadi" x={540} y={2010} h={1250} pose="speak" mood="plead" seed={4} />
    </TimeCtx.Provider>
  );
};

// Faceless elders, two rows at both sides of the hall (silhouettes only, no faces).
const SageSilRow: React.FC = () => (
  <>
    {[[90, 1480, 400], [260, 1480, 400], [820, 1480, 400], [990, 1480, 400]].map(([x, y, h], i) => (
      <Soldier key={`b${i}`} x={x} y={y + 220} h={h} kind="stand" spear={false} fill="#4A3044" rim="#2A1A2A" />
    ))}
    {[[50, 1700, 480], [220, 1700, 480], [860, 1700, 480], [1030, 1700, 480]].map(([x, y, h], i) => (
      <Soldier key={`f${i}`} x={x} y={y} h={h} kind="stand" spear={false} fill="#3A2636" rim="#1E1220" />
    ))}
  </>
);

// ---- S4 (line 4): an arch window with a dark flock above. Dhritarashtra on the seat, eyes closed, turns toward the
// window. Vidur leans in beside him.
export const S4: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = ease(seg(f, 0.2 * dur, 0.6 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0.2} sages={false} />
      <ArchWindow x={330} y={420} w={420} h={600} bg="dusk">
        <Birds x={420} y={520} n={5} s={1.3} seed={4} color="#2A2030" speed={1.4} />
      </ArchWindow>
      <PlainSeat x={380} y={1420} s={1} />
      <Person who="dhritarashtra" x={380} y={1300} h={680} tier="raja" pose="sit" mood="closed" tilt={-12 * turn} seed={6} />
      <Person who="vidur" x={680} y={1720} h={820} pose="stand" lean={8} mood="firm" seed={5} />
    </TimeCtx.Provider>
  );
};

// ---- S5 (line 5): Vidur stands, right palm raised, stern then sad. A pale dream cloud above with a gold heap that thins.
export const S5: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sad = ease(seg(f, 0.3 * dur, 0.8 * dur));
  const thin = ease(seg(f, 0.4 * dur, 0.9 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0} sages={false} />
      <DreamCloud x={740} y={760} s={1} />
      <GoldHeap x={740} y={800} s={0.8} dust={thin} />
      <Person who="vidur" x={360} y={1720} h={880} pose="stop" mood="firm" mood2="sad" moodT={sad} seed={5} />
    </TimeCtx.Provider>
  );
};

// ---- S6 (line 6): the offer. Dhritarashtra on the seat, his open palm turned toward Draupadi, slowly.
// Draupadi palms joined, head bowed a little. Three dark lamps on the tray between them.
export const S6: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const open = ease(seg(f, 0.1 * dur, 0.7 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0.3} sages={false} />
      <PlainSeat x={840} y={1420} s={1} />
      <Person who="dhritarashtra" x={840} y={1300} h={680} tier="raja" flip pose="sit" pose2="sitpalm" poseT={open} mood="closed" seed={6} />
      <LampTray x={560} y={1660} s={0.9} lit={[0, 0, 0]} />
      <Person who="draupadi" x={300} y={1720} h={880} pose="namaste" mood="calm" tilt={5} seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S7 (line 7): Draupadi in namaste, calm. Lamp 1 lights on the tray in front of her. Yudhishthir behind her, relief.
export const S7: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const l1 = ease(seg(f, 0.3 * dur, 0.6 * dur));
  const relief = ease(seg(f, 0.2 * dur, 0.8 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0.3} sages={false} />
      <Person who="yudhishthir" x={190} y={1720} h={780} tier="raja" pose="stand" mood="calm" mood2="smile" moodT={relief * 0.6} seed={2} />
      <Person who="draupadi" x={560} y={1720} h={880} pose="namaste" mood="calm" seed={4} />
      <LampTray x={560} y={1800} s={0.95} lit={[l1, 0, 0]} />
    </TimeCtx.Provider>
  );
};

// ---- S8 (line 8): four faceless brothers in a row, each lifts a gold-rimmed bow one by one; a chariot wheel turns at
// the right; lamp 2 lights on the tray in front.
export const S8: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const l2 = ease(seg(f, 0.3 * dur, 0.6 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0} sages={false} />
      <ChariotWheel x={1000} y={1600} r={62} rot={f * 0.6} />
      {/* Four faceless brothers, 220 apart, each with its own bow standing in the gap at its right (bow is drawn
          against the hall, not against the body). Alternate two mauve tones so each figure reads apart. */}
      {[130, 350, 570, 790].map((x, i) => {
        const bowIn = ease(seg(f, (0.1 + 0.15 * i) * dur, (0.25 + 0.15 * i) * dur));
        return (
          <g key={i}>
            <Soldier x={x} y={1740} h={440} kind="stand" spear={false} fill={i % 2 ? '#4F3A4C' : '#5E4256'} rim="#C9A24A" />
            <g opacity={bowIn}>
              <BowArc x={x + 118} y={1470} h={300} />
            </g>
          </g>
        );
      })}
      <LampTray x={560} y={1840} s={0.95} lit={[1, l2, 0]} />
    </TimeCtx.Provider>
  );
};

// ---- S9 (line 9): macro. Draupadi half-length, her palm lowers over dark lamp 3; a gold heap in the foreground;
// the king's open palm blurred behind. Calm, no smile, she does not look at the gold.
export const S9: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lower = ease(seg(f, 0.2 * dur, 0.7 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <rect x={0} y={0} width={W} height={1920} fill="#5B3B3F" />
      <Glow x={540} y={1100} r={700} color="#FFC46B" o={0.35} />
      <g opacity={0.3}>
        <BigHand x={180} y={560} s={1.4} />
      </g>
      <Person who="draupadi" x={520} y={2000} h={1250} pose="palm" pose2="stand" poseT={lower} mood="quiet" seed={4} />
      <LampTray x={730} y={1640} s={1} lit={[1, 1, 0]} />
      <GoldHeap x={220} y={1900} s={2} dust={0} />
    </TimeCtx.Provider>
  );
};

// ---- S10 (line 10): transform. The gold heap collapses to grey dust while a diya burns steady. Draupadi above, still.
export const S10: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const dust = ease(seg(f, 0.1 * dur, 0.85 * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <rect x={0} y={0} width={W} height={1920} fill="#4A2F3A" />
      <Glow x={240} y={1600} r={320} color="#FFC46B" o={0.5} />
      <Person who="draupadi" x={600} y={1220} h={1150} pose="stand" mood="calm" seed={4} />
      <Diya x={230} y={1720} s={1.6} lit={1} />
      <GoldHeap x={560} y={1800} s={3.6} dust={dust} />
    </TimeCtx.Provider>
  );
};

// ---- S11 (line 11): overhead of the dice board. The stake tokens glide back home in reverse order (the last one
// taken comes back first). Dhritarashtra's raised hand at the top. No person on the board.
export const S11: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const back = (k: number) => 1 - ease(seg(f, (0.05 + 0.12 * (3 - k)) * dur, (0.45 + 0.12 * (3 - k)) * dur));
  return (
    <TimeCtx.Provider value="dusk">
      <rect x={0} y={0} width={W} height={1920} fill="#2E2230" />
      <rect x={160} y={560} width={760} height={760} rx={20} fill="#6E3E1E" stroke="#3E2010" strokeWidth={6} />
      <rect x={190} y={590} width={700} height={700} rx={12} fill="none" stroke="#A8642E" strokeWidth={4} />
      <StakeToken kind="casket" x={300} y={760} s={1.1} slide={back(0)} />
      <StakeToken kind="bow" x={300} y={920} s={1.1} slide={back(1)} />
      <StakeToken kind="crown" x={300} y={1080} s={1.1} slide={back(2)} />
      <StakeToken kind="lotus" x={300} y={1240} s={1.1} slide={back(3)} />
      <BigHand x={540} y={420} s={0.9} />
    </TimeCtx.Provider>
  );
};

// ---- S12 (line 12): Draupadi walks at the centre; Yudhishthir and four faceless brothers a half step behind,
// toward an arch of light; two lit lamps behind them.
export const S12: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const u = ease(seg(f, 0, dur));
  return (
    <TimeCtx.Provider value="dusk">
      <SabhaHall sunX={880} sunY={250} seam={0} gods={0} sages={false} />
      <path d={archPath(300, 760, 480, 760)} fill="#FFF3CE" opacity={0.55} />
      <LampTray x={540} y={1480} s={0.8} lit={[1, 1, 0]} />
      {[420, 560, 700, 840].map((x, i) => (
        <Soldier key={i} x={x} y={1660} h={600} kind="march" ph={f * 0.3 + i} spear={false} fill="#4A3044" rim="#C9A24A" />
      ))}
      <Person who="yudhishthir" x={300} y={1740} h={800} tier="raja" gait="walk" gaitSpeed={0.3} mood="calm" seed={2} />
      <Person who="draupadi" x={lerp(480, 540, u)} y={1760} h={880} gait="walk" gaitSpeed={0.3} mood="calm" seed={4} />
    </TimeCtx.Provider>
  );
};

// ---- S13 (line 13, recap, new): Draupadi still at the brass tray: two lamps lit, the third dark; the gold heap is dust.
export const S13: React.FC<ShotProps> = () => (
  <TimeCtx.Provider value="dusk">
    <SabhaHall sunX={880} sunY={250} seam={0} gods={0.3} sages={false} />
    <Person who="draupadi" x={400} y={1760} h={880} pose="stand" mood="calm" seed={4} />
    <LampTray x={660} y={1800} s={0.95} lit={[1, 1, 0]} />
    <GoldHeap x={880} y={1780} s={0.7} dust={1} />
  </TimeCtx.Provider>
);

// ---- S14 (line 14, closing): no people. One lit diya on the sabha floor, two dice beside it, the hall dim.
// The shared EndCard holds the top (MiniVideo).
export const S14: React.FC<ShotProps> = () => (
  <TimeCtx.Provider value="dusk">
    <rect x={0} y={0} width={W} height={1920} fill="#3A2A34" />
    <rect x={0} y={1420} width={W} height={500} fill="#2E2230" />
    <Glow x={540} y={1450} r={460} color="#FFD789" o={0.7} />
    <Diya x={540} y={1470} s={2.2} lit={1} />
    <DiceCube x={400} y={1560} s={1.1} face={6} rot={-12} />
    <DiceCube x={690} y={1580} s={1.1} face={3} rot={14} />
  </TimeCtx.Provider>
);

export const SHOTS33: React.FC<ShotProps>[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
// Camera per line. The plan's cameras, with Vidur and the offer swapped to match the script order.
export const CAMS33: ('push' | 'drift' | 'punch' | 'none')[] = [
  'push', 'push', 'drift', 'push', 'drift', 'push', 'push', 'push', 'drift', 'push', 'none', 'drift', 'push', 'drift', 'none',
];
// Place plaques per line index (the words of the line, on the frame). The rest is carried by the caption.
export const PLAQUES33: Record<number, {spec: PlaqueSpec; track: boolean; f0?: number}> = {
  0: {spec: {name: 'Teesra vardaan', node: 0}, track: false},
  5: {spec: {name: 'Sapne ki jeet', node: 0}, track: false},
  7: {spec: {name: 'Pehla vardaan', node: 0}, track: false},
  8: {spec: {name: 'Doosra vardaan', node: 0}, track: false},
  9: {spec: {name: 'Teesra nahi', node: 0}, track: false},
  10: {spec: {name: 'Lalach', node: 0}, track: false},
};
