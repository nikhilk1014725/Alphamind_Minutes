// Example cards for video 23 (Diwali: ek teeli, andhera darwaaza roshan). v2 rebuild.
// Plan: scripts/visuals/23-diwali-diya/visual-plan.json and concepts.md. Hero cards (960 wide, tall, at x 60, y 190)
// use the exported Hero from visuals_padhai.tsx. One persistent object: the clay diya, lit or unlit.
// Frame 0 of line 0 is drawn full size (InstantCtx), so nothing scales up from zero.
import React, {useId} from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {EndCard, Show} from './visuals';
import {Hero} from './visuals_padhai';
import {CAST, Person} from './cast';
import {InstantCtx, Txt, clamp} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const CLAY = '#b5562f';
const FLAME = '#ffb703';
const GLOW = '#ffd166';
const MARI = '#ff8c00';
const LEAF = '#2a9d8f';
const TEAL = '#1f8a8a';
const SKIN = '#c68863';
const RED = '#e5484d';
const W = 960;
const H = 1120;

const at = (dur: number, frac: number) => dur * frac;
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const rise = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], clamp);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// Piecewise path through [frame, value] points (frames ascending).
const track = (f: number, pts: [number, number][]) =>
  interpolate(f, pts.map((p) => p[0]), pts.map((p) => p[1]), clamp);
const sid = (id: string) => id.replace(/[^a-zA-Z0-9]/g, '');

// --- shared pieces -----------------------------------------------------------------------------

// The clay diya. lit 0..1; flame sways on sines only.
const Diya: React.FC<{x: number; y: number; s?: number; lit?: number; f: number; seed?: number; glow?: boolean}> = ({x, y, s = 1, lit = 1, f, seed = 0, glow = true}) => {
  const sway = Math.sin((f + seed * 7) / 5) * 4 * lit;
  const flick = 1 + Math.sin((f + seed * 11) / 3.3) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && lit > 0 && <circle cx={0} cy={-40} r={90 * lit} fill={GLOW} opacity={0.3 * lit} />}
      <path d="M-46 0 Q0 44 46 0 L36 -8 Q0 6 -36 -8 Z" fill={CLAY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={-4} rx={44} ry={10} fill="#8a3b1c" stroke={INK} strokeWidth={5} />
      {lit > 0 && (
        <g transform={`translate(${sway} -10) scale(${lit} ${lit * flick})`}>
          <path d="M0 -50 Q20 -22 0 0 Q-20 -22 0 -50 Z" fill={FLAME} stroke={INK} strokeWidth={4} />
          <path d="M0 -30 Q8 -14 0 -2 Q-8 -14 0 -30 Z" fill="#fff3b0" />
        </g>
      )}
    </g>
  );
};

// Marigold toran (festival garland) hung over a door: orange dots on a shallow curve, green leaves.
const Toran: React.FC<{cx: number; y: number; w: number}> = ({cx, y, w}) => (
  <g>
    <path d={`M${cx - w / 2} ${y} Q ${cx} ${y + 100} ${cx + w / 2} ${y}`} fill="none" stroke={LEAF} strokeWidth={6} />
    {Array.from({length: 11}, (_, i) => {
      const t = i / 10;
      const x = cx - w / 2 + t * w;
      const yy = y + 200 * t * (1 - t);
      return (
        <g key={i}>
          <circle cx={x} cy={yy + 10} r={11} fill={MARI} stroke={INK} strokeWidth={3} />
          <ellipse cx={x + 9} cy={yy + 24} rx={10} ry={6} fill={LEAF} />
        </g>
      );
    })}
  </g>
);

const archPath = (cx: number, base: number, w: number, h: number) => {
  const r = w / 2;
  const top = base - h;
  return `M${cx - r} ${base} V${top + r} A${r} ${r} 0 0 1 ${cx + r} ${top + r} V${base} Z`;
};

// A doorway: dark opening, warm fill by `light` 0..1, threshold, toran.
const Arch: React.FC<{cx: number; base: number; w: number; h: number; light?: number; toran?: boolean}> = ({cx, base, w, h, light = 0, toran = true}) => {
  const d = archPath(cx, base, w, h);
  return (
    <g>
      <path d={d} fill="#0d0f1f" />
      <path d={d} fill={GLOW} opacity={0.9 * light} />
      <path d={d} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={cx - w / 2 - 30} y={base} width={w + 60} height={18} fill="#6d597a" stroke={INK} strokeWidth={6} />
      {toran && <Toran cx={cx} y={base - h - 40} w={w + 60} />}
    </g>
  );
};

// Teal sleeve, hand and a match held up from it. rot 0 = upright; burn 0..1 = flame size.
const HandMatch: React.FC<{x: number; y: number; rot?: number; burn?: number; f: number}> = ({x, y, rot = 0, burn = 1, f}) => {
  const flick = 1 + Math.sin(f / 2.5) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-60} y={30} width={120} height={420} rx={40} fill={TEAL} stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={46} ry={40} fill={SKIN} stroke={INK} strokeWidth={6} />
      <rect x={-8} y={-560} width={16} height={570} fill="#e0b07a" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-566} r={24} fill="#c0392b" stroke={INK} strokeWidth={4} />
      {burn > 0 && (
        <g transform={`translate(0 -600) scale(${burn} ${burn * flick})`}>
          <path d="M0 -70 Q40 -20 0 24 Q-40 -20 0 -70 Z" fill={FLAME} stroke={INK} strokeWidth={4} />
          <path d="M0 -36 Q12 -12 0 4 Q-12 -12 0 -36 Z" fill="#fff3b0" />
        </g>
      )}
    </g>
  );
};

// Expanding ring that ends by itself (one hit).
const Ping: React.FC<{x: number; y: number; at: number; r?: number; color?: string}> = ({x, y, at: t, r = 120, color = RED}) => {
  const f = useCurrentFrame();
  const p = (f - t) / 16;
  if (p < 0 || p > 1) return null;
  const e = 1 - Math.pow(1 - p, 3);
  return <circle cx={x} cy={y} r={r * 0.3 + r * 0.7 * e} fill="none" stroke={color} strokeWidth={11 * (1 - p) + 2} opacity={1 - p * p} />;
};

// Label chip: a pill with one or two words on it.
const Pill: React.FC<{x: number; y: number; w: number; h?: number; size?: number; fill?: string; o?: number; children: string}> = ({x, y, w, h = 110, size = 66, fill = '#ffffff', o = 1, children}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth={7} />
    <Txt x={w / 2} y={h / 2 + size * 0.34} size={size} w={w * 2}>{children}</Txt>
  </g>
);

// The night house: 30 small diyas (dotLit 0..1 each) outline the house; door arch in the middle.
const DOTS: [number, number][] = [
  [250, 530], [307, 530], [365, 530], [422, 530], [480, 530], [537, 530], [595, 530], [652, 530], [710, 530],
  [300, 600], [335, 600], [370, 600], [370, 645], [370, 690], [335, 690], [300, 690], [300, 645],
  [590, 600], [625, 600], [660, 600], [660, 645], [660, 690], [625, 690], [590, 690], [590, 645],
  [386, 760], [398, 700], [440, 655], [520, 655], [562, 700],
];
const STARS: [number, number][] = [
  [90, 120], [220, 70], [340, 160], [470, 60], [610, 130], [760, 70], [880, 160], [160, 260], [400, 260],
  [560, 240], [700, 380], [860, 330], [60, 380], [930, 420],
];

const House: React.FC<{dotLit: number[]; neighbour?: number; door?: number}> = ({dotLit, neighbour, door = 0}) => {
  const mean = (a: number, b: number) => {
    let s = 0;
    for (let k = a; k <= b; k++) s += dotLit[k] ?? 0;
    return s / (b - a + 1);
  };
  return (
    <g>
      <rect x={240} y={540} width={480} height={400} fill="#2a2446" stroke={INK} strokeWidth={8} />
      <rect x={230} y={518} width={500} height={28} fill="#3a3366" stroke={INK} strokeWidth={6} />
      <rect x={300} y={600} width={70} height={90} fill="#1e1a3a" stroke={INK} strokeWidth={5} />
      <rect x={300} y={600} width={70} height={90} fill={GLOW} opacity={0.8 * mean(9, 16)} />
      <rect x={590} y={600} width={70} height={90} fill="#1e1a3a" stroke={INK} strokeWidth={5} />
      <rect x={590} y={600} width={70} height={90} fill={GLOW} opacity={0.8 * mean(17, 24)} />
      <Arch cx={480} base={940} w={200} h={300} light={door} toran />
      {neighbour !== undefined && (
        <g>
          <rect x={40} y={700} width={170} height={240} fill="#1f1d38" stroke={INK} strokeWidth={6} />
          <rect x={80} y={740} width={50} height={70} fill={GLOW} opacity={neighbour} stroke={INK} strokeWidth={4} />
        </g>
      )}
      {DOTS.map(([x, y], k) => {
        const u = dotLit[k] ?? 0;
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={11} fill={u > 0 ? FLAME : '#3b3560'} stroke={INK} strokeWidth={3} />
            {u > 0 && <circle cx={x} cy={y - 9} r={6 * u} fill="#fff3b0" />}
          </g>
        );
      })}
    </g>
  );
};

// --- cards -------------------------------------------------------------------------------------

// Line 0: dark doorway and lit doorway cut by a moving seam; the match is the seam.
export const DwSplitMatch: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const id = sid(useId());
  const seam = track(f, [[0, 480], [at(dur, 0.1), 480], [at(dur, 0.36), 620], [at(dur, 0.6), 340], [at(dur, 0.76), 480], [dur, 480]]);
  const tFlare = at(dur, 0.78);
  const p = Math.min(1, Math.max(0, (f - tFlare) / 12));
  const flare = 1 + 0.7 * Math.sin(Math.PI * p);
  const wL = Math.min(260, seam * 0.5);
  const wR = Math.min(260, (W - seam) * 0.5);
  return (
    <Hero h={H} tint="#2b2d42">
      <defs>
        <clipPath id={`${id}l`}><rect x={0} y={0} width={seam} height={H} /></clipPath>
        <clipPath id={`${id}r`}><rect x={seam} y={0} width={W - seam} height={H} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}l)`}>
        <rect width={W} height={H} fill="#11142a" />
        <Arch cx={seam / 2} base={960} w={wL} h={wL * 1.5} light={0} />
        <Diya x={seam / 2} y={948} lit={0} f={f} />
      </g>
      <g clipPath={`url(#${id}r)`}>
        <rect width={W} height={H} fill="#3a2c4c" />
        <Arch cx={(seam + W) / 2} base={960} w={wR} h={wR * 1.5} light={1} />
        <Diya x={(seam + W) / 2} y={948} lit={1} f={f} />
      </g>
      <rect x={seam - 5} y={0} width={10} height={H} fill={INK} />
      <HandMatch x={seam} y={1010} f={f} burn={flare} />
      <Ping x={seam} y={440} at={tFlare} r={150} color={FLAME} />
      <Pill x={100} y={36} w={760} h={130} size={84}>Ek teeli ka farq</Pill>
    </Hero>
  );
};

// Line 1: moonless night, neighbour's last window goes out, a small narrator waits on the step.
export const DwNightHouse: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const win = 1 - ease(f, at(dur, 0.68), at(dur, 0.72));
  const dim = ease(f, at(dur, 0.7), at(dur, 0.9));
  const dotLit = Array.from({length: 30}, () => 0);
  return (
    <Hero h={H} tint="#0e1330">
      <rect width={W} height={H} fill="#0e1330" />
      {STARS.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={5} fill="#ffffff" opacity={0.45 + 0.4 * Math.sin((f + k * 9) / 8)} />
      ))}
      <circle cx={790} cy={300} r={90} fill="none" stroke="#3b3f6b" strokeWidth={6} strokeDasharray="10 14" transform={`rotate(${f * 0.5} 790 300)`} />
      <rect x={0} y={965} width={W} height={155} fill="#171c3a" />
      <House dotLit={dotLit} neighbour={win} />
      <g style={{filter: 'brightness(0.45)'}}>
        <g transform="translate(800 965) scale(0.44)">
          <InstantCtx.Provider value={true}><Person look={CAST.narrator} /></InstantCtx.Provider>
        </g>
      </g>
      <rect x={0} y={0} width={W} height={H} fill="#000000" opacity={0.3 * dim} />
      <Pill x={40} y={36} w={220} h={110} size={66}>Pehle</Pill>
      <Pill x={280} y={36} w={640} h={110} size={66}>Amavasya ki raat</Pill>
    </Hero>
  );
};

// Line 2: door fills the frame; a burning match comes in and lights the diya; gold floods the doorway.
export const DwMatchLight: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const id = sid(useId());
  const tIgn = at(dur, 0.34);
  const tFlood = at(dur, 0.52);
  const ignite = ease(f, tIgn, tIgn + 8);
  const flood = ease(f, tFlood, tFlood + 14);
  const tIn = ease(f, at(dur, 0.12), at(dur, 0.3));
  const tOut = ease(f, at(dur, 0.4), at(dur, 0.5));
  const handScale = 0.5 * tIn * (1 - tOut);
  const arch = archPath(480, 1000, 640, 820);
  return (
    <Hero h={H} tint="#2a1f3d">
      <defs>
        <clipPath id={`${id}a`}><path d={arch} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="#2a1f3d" />
      <Arch cx={480} base={1000} w={640} h={820} light={0} />
      <circle cx={480} cy={880} r={1000 * flood} fill={GLOW} opacity={0.92} clipPath={`url(#${id}a)`} />
      <Diya x={480} y={962} s={2.2} lit={ignite} f={f} glow={false} />
      {/* Hand grows in at half size, pivoting on the match flame (430,870), so hand and match stay inside the card. */}
      <g transform={`translate(430 870) scale(${handScale}) translate(-430 -870)`}>
        <HandMatch x={994} y={1075} rot={-70} burn={1} f={f} />
      </g>
      <Ping x={480} y={880} at={tIgn} r={140} color={FLAME} />
      {f < tFlood && <Pill x={40} y={20} w={330} h={110} size={66}>Ek diya</Pill>}
      {f >= tFlood && <Pill x={40} y={20} w={460} h={150} size={120}>Roshni</Pill>}
    </Hero>
  );
};

// Line 3: plan view of a lane; light fans out of the door; a golden lotus glow climbs to the doorstep.
export const DwLanePlan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const fan = ease(f, at(dur, 0.3), at(dur, 0.6));
  const lp = ease(f, at(dur, 0.35), at(dur, 0.95));
  const ly = lerp(1060, 420, lp);
  const bottom = 340 + (H - 340) * fan;
  return (
    <Hero h={H} tint="#2b2d42">
      <rect width={W} height={H} fill="#2b2d42" />
      <rect x={0} y={0} width={330} height={H} fill="#5c6078" stroke={INK} strokeWidth={6} />
      <rect x={630} y={0} width={330} height={H} fill="#5c6078" stroke={INK} strokeWidth={6} />
      <circle cx={160} cy={560} r={80} fill="#7b6f8e" stroke={INK} strokeWidth={6} />
      <circle cx={800} cy={860} r={90} fill="#7b6f8e" stroke={INK} strokeWidth={6} />
      <polygon points={`440,340 520,340 630,${bottom} 330,${bottom}`} fill={GLOW} opacity={0.35 * fan} />
      {[0, 1, 2, 3, 4].map((k) => {
        const y = 1080 - ((f * 5 + k * 180) % 880);
        return (
          <path key={k} d={`M${450} ${y + 20} L480 ${y - 10} L510 ${y + 20}`} fill="none" stroke={GLOW} strokeWidth={10} opacity={fan} />
        );
      })}
      <rect x={330} y={170} width={300} height={170} fill="#8d7aa8" stroke={INK} strokeWidth={7} />
      <rect x={440} y={260} width={80} height={80} fill="#0d0f1f" />
      <rect x={440} y={260} width={80} height={80} fill={GLOW} opacity={fan} />
      <g transform={`translate(480 ${ly})`}>
        <circle r={120} fill={GLOW} opacity={0.35} />
        {Array.from({length: 8}, (_, k) => (
          <ellipse key={k} cx={0} cy={-40} rx={26} ry={52} fill={GLOW} stroke={INK} strokeWidth={4} transform={`rotate(${k * 45})`} />
        ))}
        <circle r={26} fill="#fff3b0" stroke={INK} strokeWidth={4} />
      </g>
      <Ping x={480} y={420} at={at(dur, 0.95)} r={130} color={GLOW} />
      <Pill x={170} y={30} w={620} h={110} size={64}>Maana jaata hai</Pill>
      <Pill x={220} y={900} w={520} h={200} size={150}>Raasta</Pill>
    </Hero>
  );
};

// Line 4: six steps with a diya on each; a spark hops from diya to diya and each one lights.
const STEP_X = [80, 200, 320, 440, 560, 680];
const STEP_TOP = [980, 870, 760, 650, 540, 430];
export const DwStepRow: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const landing = [0, 1, 2, 3, 4, 5].map((k) => at(dur, 0.15 + 0.1 * (k - 1)));
  const fl = ease(f, at(dur, 0.58), at(dur, 0.58) + 10);
  return (
    <Hero h={H} tint="#2a2440">
      <rect width={W} height={H} fill="#2a2440" />
      {STEP_X.map((x, k) => (
        <rect key={k} x={x} y={STEP_TOP[k]} width={220} height={H - STEP_TOP[k]} fill="#7a6a8f" stroke={INK} strokeWidth={6} />
      ))}
      <Arch cx={790} base={430} w={180} h={260} light={fl} />
      {STEP_X.map((x, k) => {
        const lit = k === 0 ? 1 : rise(f, landing[k], landing[k] + 4);
        return <Diya key={k} x={x + 60} y={STEP_TOP[k] - 4} lit={Math.max(lit, fl)} f={f} seed={k} />;
      })}
      {[1, 2, 3, 4, 5].map((k) => {
        const t0 = landing[k] - 8;
        const p = (f - t0) / 8;
        if (p <= 0 || p >= 1) return null;
        const ax = STEP_X[k - 1] + 60, ay = STEP_TOP[k - 1] - 34;
        const bx = STEP_X[k] + 60, by = STEP_TOP[k] - 34;
        const sx = lerp(ax, bx, p), sy = lerp(ay, by, p) - 120 * Math.sin(Math.PI * p);
        return (
          <g key={k}>
            <circle cx={sx} cy={sy} r={26} fill={GLOW} opacity={0.5} />
            <circle cx={sx} cy={sy} r={12} fill={FLAME} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      <Pill x={40} y={36} w={600} h={110} size={76}>Poori kataar</Pill>
    </Hero>
  );
};

// Line 5: the same house as line 1, now outlined in diyas; the dark retreats. Narrator stands by it.
export const DwHouseLit: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const warm = ease(f, at(dur, 0.79), at(dur, 0.92));
  const jeet = rise(f, at(dur, 0.79), at(dur, 0.79) + 4);
  const dotLit = Array.from({length: 30}, (_, k) => {
    if (k >= 25) return 1;
    if (k >= 9) return rise(f, at(dur, 0.05 + (0.2 * (k - 9)) / 16), at(dur, 0.05 + (0.2 * (k - 9)) / 16) + 3);
    return rise(f, at(dur, 0.25 + (0.45 * k) / 9), at(dur, 0.25 + (0.45 * k) / 9) + 3);
  });
  return (
    <Hero h={H} tint="#0e1330">
      <rect width={W} height={H} fill="#0e1330" />
      <circle cx={480} cy={760} r={560} fill={GLOW} opacity={0.35 * warm} />
      <Ping x={480} y={620} at={at(dur, 0.79)} r={520} color={GLOW} />
      <rect x={0} y={965} width={W} height={155} fill="#171c3a" />
      <House dotLit={dotLit} door={1} />
      <g transform="translate(800 965) scale(0.42)">
        <InstantCtx.Provider value={true}><Person look={CAST.narrator} /></InstantCtx.Provider>
      </g>
      <Pill x={40} y={36} w={560} h={110} size={62}>Kaha jaata hai</Pill>
      <Pill x={40} y={170} w={420} h={220} size={150} o={jeet}>Jeet</Pill>
    </Hero>
  );
};

// Line 6: parent and child either side of a diya on a stool; a speech bubble holds a tiny lit doorway.
// The stage narrator stands in front on the left (show.castFront).
export const DwParentChild: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const kindle = ease(f, at(dur, 0.22), at(dur, 0.22) + 8);
  const bub = ease(f, at(dur, 0.58), at(dur, 0.58) + 6);
  const chip = ease(f, at(dur, 0.45), at(dur, 0.55));
  const sp = Math.min(1, Math.max(0, (f - at(dur, 0.65)) / (at(dur, 0.75) - at(dur, 0.65))));
  const sx = lerp(480, 580, sp);
  const sy = lerp(960, 560, sp) - 150 * Math.sin(Math.PI * sp);
  const mini = rise(f, at(dur, 0.75), at(dur, 0.75) + 4);
  const talk = f >= at(dur, 0.45) && f <= at(dur, 0.85) ? 0.5 + 0.5 * Math.sin(f / 3) : 0;
  return (
    <Hero h={1140} tint="#f6e7c8">
      <rect width={W} height={1140} fill="#f6e7c8" />
      <rect x={0} y={1000} width={W} height={140} fill="#c8a27a" />
      <rect x={0} y={1000} width={W} height={12} fill="#a9825a" />
      <rect x={420} y={1000} width={16} height={140} fill="#6d4c2f" stroke={INK} strokeWidth={4} />
      <rect x={524} y={1000} width={16} height={140} fill="#6d4c2f" stroke={INK} strokeWidth={4} />
      <ellipse cx={480} cy={1000} rx={110} ry={20} fill="#8a5a3c" stroke={INK} strokeWidth={6} />
      <Diya x={480} y={962} s={1.1} lit={kindle} f={f} />
      <g transform="translate(720 1140) scale(0.516)">
        <InstantCtx.Provider value={true}><Person look={CAST.bachcha} talk={talk} /></InstantCtx.Provider>
      </g>
      <g transform="translate(580 400)">
        <g transform={`scale(${bub})`}>
          <path d="M-200 220 L-300 330 L-60 230 Z" fill="#ffffff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-350} y={-230} width={700} height={460} rx={60} fill="#ffffff" stroke={INK} strokeWidth={8} />
          <Arch cx={0} base={180} w={150} h={230} light={mini} toran={false} />
          <Diya x={0} y={170} s={0.45} lit={mini} f={f} />
        </g>
      </g>
      {sp > 0 && sp < 1 && (
        <g>
          <circle cx={sx} cy={sy} r={26} fill={GLOW} opacity={0.5} />
          <circle cx={sx} cy={sy} r={12} fill={FLAME} stroke={INK} strokeWidth={3} />
        </g>
      )}
      <Pill x={40} y={lerp(-120, 40, chip)} w={880} h={120} size={72}>Bachchon ko vajah</Pill>
    </Hero>
  );
};

// Line 7: shared end card (EndCard: name, tag, Subscribe) on top; the big diya stays low right on a ledge
// in front of the sunrise, flame grows. No bespoke pill: it collided with Subscribe (blocker 28.0 s, v4).
export const DwDawnDiya: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const g = ease(f, at(dur, 0.61), at(dur, 0.61) + 8);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Ping x={880} y={1150} at={at(dur, 0.61)} r={180} color={FLAME} />
        <rect x={740} y={1290} width={280} height={34} fill="#5b4636" stroke={INK} strokeWidth={6} />
        <Diya x={880} y={1280} s={2.6 * (1 + 0.35 * g)} lit={1} f={f} />
      </svg>
      <EndCard />
    </div>
  );
};

export const DIWALI_CARDS: Record<string, React.FC<P>> = {
  dw_split_match: DwSplitMatch,
  dw_night_house: DwNightHouse,
  dw_match_light: DwMatchLight,
  dw_lane_plan: DwLanePlan,
  dw_step_row: DwStepRow,
  dw_house_lit: DwHouseLit,
  dw_parent_child: DwParentChild,
  dw_dawn_diya: DwDawnDiya,
};
