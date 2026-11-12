// Cards for video 40 (padhai man nahi lagta: what to do in the first 5 minutes).
// Plan: scripts/visuals/40-padhai-man-nahi-lagta/visual-plan.json. One room, one red wind-up timer, one heavy door.
// dur and f are in frames (f = frame inside the line). Beat frames come from BEAT: the caption character position of the beat word (estimate, no timeline yet).
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Card, Show} from './visuals';
import {Txt, clamp} from './vkit';
import {Eyes, Ink, ImpactRing, Poof} from './kit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const RED = '#e5484d';
const CREAM = '#fdf3dc';
const PAGE = '#fffaf0';
const WOOD = '#8a5a33';
const SKIN = '#f2c29b';
const BLUE = '#3a6ea5';
const ORANGE = '#f28c28';
const WARM = '#ffe08a';
const GOLD = '#ffb703';

// Beat word position in each caption line (0 = line start, 1 = line end).
const BEAT = [0.91, 0.73, 0.17, 0.74, 0.7, 0.4, 0.08];
const PAUSE_S = 0.6; // line 0: the picture freezes for the last 0.6 s (the pause after "Ab kya?")

const rad = (a: number) => (a * Math.PI) / 180;
const sp = (f: number, at: number, fps: number, damping = 12, stiffness = 170) =>
  spring({frame: f - at, fps, config: {damping, stiffness}});
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

// The student standing on the right (door cards).
const Standing: React.FC<{mood: 'open' | 'happy'}> = ({mood}) => (
  <>
    <Ink><rect x={640} y={330} width={120} height={210} rx={40} fill={BLUE} /></Ink>
    <g transform="translate(700 280)">
      <Ink><circle cx={0} cy={0} r={58} fill={SKIN} /></Ink>
      <Eyes x={0} y={-4} gap={42} r={9} mood={mood} look={[-1, 0]} seed={4} />
    </g>
  </>
);

// Line 0: the premise. Student slumps at the desk; "Ab kya?" pops on "kya"; clock and screen glow stop for the 0.6 s pause.
export const St5Room: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const live = Math.min(f, Math.max(0, dur - Math.round(PAUSE_S * fps)));
  const HIT = Math.round(dur * BEAT[0]);
  const drop = ease(f, HIT - 6, HIT + 10) * 22;
  const clock = (live / fps) * 30;
  const glow = 0.75 + 0.25 * Math.sin((live / fps) * 6);
  return (
    <Card tint={CREAM}>
      <svg width={900} height={620}>
        <Txt x={450} y={80} size={52}>Man nahi lag raha?</Txt>
        <rect x={0} y={470} width={900} height={150} fill="#ead7ad" />
        <Ink>
          <rect x={40} y={150} width={170} height={320} rx={10} fill={WOOD} />
          <circle cx={760} cy={200} r={60} fill="#fff" />
        </Ink>
        <circle cx={190} cy={320} r={10} fill={GOLD} stroke={INK} strokeWidth={5} />
        <line x1={760} y1={200} x2={760 + 40 * Math.sin(rad(clock))} y2={200 - 40 * Math.cos(rad(clock))} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <Ink><rect x={265} y={370} width={130} height={120} rx={40} fill={BLUE} /></Ink>
        <Ink>
          <rect x={170} y={400} width={580} height={34} rx={8} fill={WOOD} />
          <rect x={200} y={434} width={24} height={40} fill={WOOD} />
          <rect x={676} y={434} width={24} height={40} fill={WOOD} />
        </Ink>
        <Ink>
          <rect x={410} y={350} width={150} height={48} rx={6} fill={ORANGE} />
          <rect x={418} y={356} width={134} height={36} fill={PAGE} />
          <rect x={630} y={320} width={70} height={110} rx={12} fill={INK} />
        </Ink>
        <rect x={640} y={336} width={50} height={78} rx={6} fill="#7fd3ff" opacity={glow} />
        <g transform={`translate(330 ${300 + drop})`}>
          <Ink><circle cx={0} cy={0} r={62} fill={SKIN} /></Ink>
          <Eyes x={0} y={-4} gap={44} r={9} mood={f < HIT ? 'sleepy' : 'open'} look={[1, 0.3]} seed={1} />
        </g>
        <Ink><circle cx={296} cy={372 + drop * 0.5} r={22} fill={SKIN} /></Ink>
        <g transform={`translate(515 232) scale(${sp(f, HIT, fps)}) translate(-515 -232)`}>
          <rect x={400} y={190} width={230} height={84} rx={30} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={515} y={244} size={42}>Ab kya?</Txt>
        </g>
      </svg>
    </Card>
  );
};

// Line 1: macro red timer fills the frame; the dial turns to 5 minutes (30 of 60 degrees).
export const St5Timer: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * BEAT[1]);
  const turn = ease(f, 8, HIT + 4) * 30;
  const tick = (a: number, r0: number, r1: number) => ({
    x1: 450 + r0 * Math.sin(rad(a)), y1: 340 - r0 * Math.cos(rad(a)),
    x2: 450 + r1 * Math.sin(rad(a)), y2: 340 - r1 * Math.cos(rad(a)),
  });
  return (
    <Card tint="#fde9e6">
      <svg width={900} height={620}>
        <Txt x={450} y={66} size={60}>5 minute</Txt>
        <g transform={`translate(450 340) scale(${sp(f, 0, fps, 10, 140)}) translate(-450 -340)`}>
          <Ink>
            <rect x={415} y={96} width={70} height={40} rx={10} fill="#3b3f52" />
            <circle cx={450} cy={340} r={210} fill={RED} />
            <circle cx={450} cy={340} r={160} fill="#fff" />
          </Ink>
          {Array.from({length: 12}, (_, i) => (
            <line key={i} {...tick(i * 30, 132, i % 3 === 0 ? 150 : 144)} stroke={INK} strokeWidth={i % 3 === 0 ? 8 : 4} strokeLinecap="round" />
          ))}
          <line x1={450} y1={340} x2={450 + 120 * Math.sin(rad(turn))} y2={340 - 120 * Math.cos(rad(turn))} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <circle cx={450} cy={340} r={12} fill={INK} />
          <Eyes x={450} y={420} gap={80} r={24} mood="open" look={[0, 0]} seed={2} />
        </g>
      </svg>
    </Card>
  );
};

// Line 2: overhead plan of two rooms; the phone walks from the desk to the shelf through the doorway.
export const St5Plan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * BEAT[2]);
  const t = ease(f, HIT, dur * 0.85);
  const u = 1 - t;
  const A = [250, 230];
  const C = [450, 330];
  const D = [690, 180];
  const px = u * u * A[0] + 2 * u * t * C[0] + t * t * D[0];
  const py = u * u * A[1] + 2 * u * t * C[1] + t * t * D[1];
  return (
    <Card tint="#f4f1e8">
      <svg width={900} height={620}>
        <Txt x={450} y={70} size={56}>Phone door</Txt>
        <Ink>
          <rect x={70} y={120} width={370} height={380} rx={14} fill="#f3e6c4" />
          <rect x={460} y={120} width={370} height={380} rx={14} fill="#e4eee2" />
          <rect x={110} y={250} width={170} height={30} rx={6} fill={WOOD} />
          <rect x={150} y={222} width={60} height={28} rx={4} fill={ORANGE} />
          <rect x={600} y={200} width={180} height={18} rx={4} fill={WOOD} />
          <rect x={620} y={164} width={24} height={36} fill={BLUE} />
          <rect x={650} y={170} width={22} height={30} fill="#7a4fa0" />
        </Ink>
        <rect x={440} y={236} width={20} height={70} fill="#fff" />
        <Txt x={195} y={318} size={30}>Desk</Txt>
        <Txt x={690} y={252} size={30}>Shelf</Txt>
        <path d="M250 230 Q450 330 690 180" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="10 12" opacity={0.5} />
        <g transform={`translate(${px} ${py})`}>
          <Ink>
            <rect x={-17} y={-28} width={34} height={56} rx={8} fill={INK} />
            <rect x={-12} y={-20} width={24} height={40} rx={3} fill="#9fd3ff" />
          </Ink>
        </g>
      </svg>
    </Card>
  );
};

// Line 3: a textbook page; every line fades grey except one question, which gets a pencil circle.
export const St5Page: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * BEAT[3]);
  const fade = ease(f, HIT - 8, HIT + 14);
  const draw = ease(f, HIT, HIT + 22);
  const widths = [360, 300, 340, 280, 350, 320, 290, 340, 310, 260, 330, 150];
  const Q = 5;      // the question row
  const L = 910;    // approx. length of the ellipse outline
  return (
    <Card tint="#eef5ff">
      <svg width={900} height={620}>
        <Txt x={450} y={70} size={56}>Ek sawaal</Txt>
        <Ink><rect x={230} y={120} width={440} height={470} rx={10} fill={PAGE} /></Ink>
        {widths.map((w, i) => (
          <rect key={i} x={270} y={165 + i * 30} width={w} height={12} rx={6} fill={INK} opacity={i === Q ? 1 : 1 - 0.75 * fade} />
        ))}
        <ellipse cx={450} cy={321} rx={220} ry={34} fill="none" stroke={RED} strokeWidth={8} strokeDasharray={L} strokeDashoffset={L * (1 - draw)} />
      </svg>
    </Card>
  );
};

// Line 4: the one question in a box, ringed by a red timer arc that sweeps round like a clock hand, with a finger on its end.
export const St5Diagram: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const sweep = ease(f, 4, dur * 0.95) * 300; // degrees
  const cx = 450;
  const cy = 340;
  const rx = 330;
  const ry = 215;
  const pt = (deg: number) => [cx + rx * Math.cos(rad(deg)), cy + ry * Math.sin(rad(deg))];
  const [x0, y0] = pt(-90);
  const [x1, y1] = pt(-90 + sweep);
  const big = sweep > 180 ? 1 : 0;
  return (
    <Card tint="#eefaf4">
      <svg width={900} height={620}>
        <Txt x={450} y={70} size={56}>Sirf yeh ek</Txt>
        <Ink><rect x={190} y={240} width={520} height={200} rx={18} fill={PAGE} /></Ink>
        <rect x={250} y={275} width={440} height={16} rx={8} fill={INK} />
        <rect x={250} y={313} width={380} height={16} rx={8} fill={INK} />
        <rect x={250} y={351} width={300} height={16} rx={8} fill={INK} />
        {sweep > 1 && (
          <path d={`M${x0} ${y0} A ${rx} ${ry} 0 ${big} 1 ${x1} ${y1}`} fill="none" stroke={RED} strokeWidth={22} strokeLinecap="round" />
        )}
        <Ink><circle cx={x1} cy={y1} r={18} fill={SKIN} /></Ink>
      </svg>
    </Card>
  );
};

// Line 5: the timer rings and shakes, the book shuts, the student smiles.
export const St5Ring: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * BEAT[5]);
  const d = Math.max(0, f - HIT);
  const shake = f >= HIT ? Math.sin(d * 1.7) * 10 * Math.exp(-d / 12) : 0;
  const shut = ease(f, HIT + 6, HIT + 20);
  return (
    <Card tint="#eaf4ff">
      <svg width={900} height={620}>
        <Txt x={450} y={70} size={50}>Ruk jao, theek hai</Txt>
        <Ink><rect x={120} y={420} width={660} height={36} rx={8} fill={WOOD} /></Ink>
        <g transform={`rotate(${shake} 430 310)`}>
          <Ink>
            <circle cx={430} cy={310} r={100} fill={RED} />
            <circle cx={430} cy={310} r={70} fill="#fff" />
          </Ink>
          <line x1={430} y1={310} x2={430} y2={262} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle cx={430} cy={310} r={10} fill={INK} />
        </g>
        <ImpactRing x={430} y={310} at={HIT} r={150} />
        <Poof x={430} y={180} at={HIT} />
        <g transform={`translate(0 420) scale(1 ${1 - 0.7 * shut}) translate(0 -420)`}>
          <Ink><rect x={600} y={372} width={150} height={48} rx={5} fill={ORANGE} /></Ink>
        </g>
        <Ink><rect x={130} y={330} width={110} height={90} rx={36} fill={BLUE} /></Ink>
        <g transform="translate(185 290)">
          <Ink><circle cx={0} cy={0} r={58} fill={SKIN} /></Ink>
          <Eyes x={0} y={-4} gap={42} r={9} mood={f >= HIT ? 'happy' : 'open'} look={[0, 0]} seed={3} />
          <path d="M-14 22 Q0 36 14 22" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>
      </svg>
    </Card>
  );
};

// Line 6: the heavy door swings open on "shuru"; warm light and the desk show behind it.
export const St5Door: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const HIT = Math.round(dur * BEAT[6]);
  const e = ease(f, HIT, HIT + 22);
  const w = 440 * (1 - 0.78 * e);
  return (
    <Card tint="#fff4d6">
      <svg width={900} height={620}>
        <Txt x={450} y={70} size={60}>Shuru karo</Txt>
        <rect x={120} y={130} width={440} height={410} rx={8} fill={WARM} opacity={0.4 + 0.6 * e} />
        <Ink>
          <rect x={180} y={430} width={260} height={30} rx={6} fill={WOOD} />
          <rect x={300} y={398} width={70} height={32} rx={4} fill={ORANGE} />
        </Ink>
        <Ink><rect x={120} y={130} width={w} height={410} rx={8} fill={WOOD} /></Ink>
        <circle cx={120 + w - 34} cy={340} r={12} fill={GOLD} stroke={INK} strokeWidth={5} />
        <Standing mood={e > 0.5 ? 'happy' : 'open'} />
      </svg>
    </Card>
  );
};

// Line 7: the picture under the shared end card: door open, warm room, book on the desk, student smiling.
export const St5End: React.FC<P> = () => (
  <Card tint="#fff4d6">
    <svg width={900} height={620}>
      <rect x={120} y={130} width={440} height={410} rx={8} fill={WARM} />
      <Ink>
        <rect x={180} y={430} width={260} height={30} rx={6} fill={WOOD} />
        <rect x={300} y={398} width={70} height={32} rx={4} fill={ORANGE} />
      </Ink>
      <Ink><rect x={120} y={130} width={97} height={410} rx={8} fill={WOOD} /></Ink>
      <circle cx={183} cy={340} r={12} fill={GOLD} stroke={INK} strokeWidth={5} />
      <Standing mood="happy" />
    </svg>
  </Card>
);

export const START5_CARDS: Record<string, React.FC<P>> = {
  st5_room: St5Room,
  st5_timer: St5Timer,
  st5_plan: St5Plan,
  st5_page: St5Page,
  st5_diagram: St5Diagram,
  st5_ring: St5Ring,
  st5_door: St5Door,
  st5_end: St5End,
};
