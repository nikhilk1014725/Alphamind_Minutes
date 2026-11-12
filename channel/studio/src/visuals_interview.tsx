// Example cards for video 26 (interview mein kamra, roshni, awaaz). Plan: scripts/visuals/26-interview-kamra-awaaz/visual-plan.json.
// One call window (broken at frame 0, fixed in the last answer) is the persistent object; the interviewer's eye watches it.
// Layout: "hero" cards, 960 wide, 780 to 1100 tall, drawn at full size at x 60, y 190 (taller than the 900x620 kit card).
// Lines where the narrator stands in front (Show.castFront) keep the card's bottom-left corner clear
// (card x < 260, y > 670: the narrator is drawn at abs x 140-320, head top at abs y 861).
// Nothing important in the top 60 px of the centre: the topic chip and the camera push can cover it.
import React, {useId} from 'react';
import {Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Show, EndCard} from './visuals';
import {CAST, Person} from './cast';
import {Eyes, Sparkle, squashAbout, squashStretch} from './kit';
import {InstantCtx, Tick, Txt, clamp, pop} from './vkit';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';
const GOLD = '#ffb703';
const RED = '#e5484d';
const W = 960;

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// Big card: starts fully drawn on line 0 when frame0 is on (InstantCtx), springs in otherwise.
const Hero: React.FC<{children: React.ReactNode; tint?: string; h?: number}> = ({children, tint = '#ffffff', h = 780}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 17, stiffness: 170}});   // less bounce than the kit card: this one is nearly full width
  const rot = interpolate(s, [0, 1], [-3, 0]);
  return (
    <div style={{
      position: 'absolute', left: 60, top: 190, width: W, height: h,
      transform: `scale(${s}) rotate(${rot}deg)`, borderRadius: 44, background: tint,
      boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
    }}>
      <svg width={W} height={h}>{children}</svg>
    </div>
  );
};

// Expanding ring that ends by itself (one touch of the gaze, one hit).
const Ping: React.FC<{x: number; y: number; at: number; r?: number; color?: string}> = ({x, y, at, r = 90, color = RED}) => {
  const f = useCurrentFrame();
  const p = (f - at) / 16;
  if (p < 0 || p > 1) return null;
  const e = 1 - Math.pow(1 - p, 3);
  return <circle cx={x} cy={y} r={r * 0.3 + r * 0.7 * e} fill="none" stroke={color} strokeWidth={11 * (1 - p) + 2} opacity={1 - p * p} />;
};

// Pill with a short word on it (label chip).
const Pill: React.FC<{x: number; y: number; w: number; h?: number; size?: number; s?: number; children: string}> = ({x, y, w, h = 98, size = 64, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect width={w} height={h} rx={h / 2} fill="#fff" stroke={INK} strokeWidth={7} />
    <Txt x={w / 2} y={h / 2 + size * 0.34} size={size} w={900}>{children}</Txt>
  </g>
);

// --- shared pieces -----------------------------------------------------------------------------

const Earbuds: React.FC = () => (
  <g>
    <path d="M-80 -486 Q -100 -380 -44 -330 M80 -486 Q 100 -380 44 -330" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    <circle cx={-80} cy={-500} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={80} cy={-500} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
  </g>
);

// Narrator as the candidate: drawn at (x, y) = the point between the feet, scaled by s.
// The Sequence offset moves the blink phase so frame 0 never lands on a closed eye.
const Candidate: React.FC<{x: number; y: number; s: number; talk?: number; wave?: boolean; phones?: boolean}> = ({x, y, s, talk = 0, wave, phones}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sequence from={-8} layout="none"><Person look={CAST.narrator} talk={talk} wave={wave} /></Sequence>
    {phones && <Earbuds />}
  </g>
);

// The call window, designed at 820 x 720 (local coords).
// fix 0: dim, low camera (head low in the frame), tilted, messy room behind.  fix 1: bright, level, earphones on.
const TW = 820;
const TH = 720;
const CallTile: React.FC<{x: number; y: number; k?: number; fix: number; talk?: number; wave?: boolean; live?: boolean; children?: React.ReactNode}> = ({x, y, k = 1, fix, talk = 0, wave, live = true, children}) => {
  const id = useId().replace(/:/g, '');
  const f = useCurrentFrame();
  const tilt = interpolate(fix, [0, 1], [-3, 0]);
  const cs = 1.1;
  const headY = interpolate(fix, [0, 1], [TH * 0.69, TH * 0.5]);
  const yf = headY + 510 * cs;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${tilt} ${TW / 2} ${TH / 2})`}>
      <clipPath id={`${id}c`}><rect x={0} y={0} width={TW} height={TH} rx={34} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect width={TW} height={TH} fill="#d6deef" />
        <rect width={TW} height={70} fill="#bfc8de" />
        {/* shelf with clutter */}
        <rect x={36} y={262} width={270} height={16} rx={6} fill="#8d6b4a" />
        <rect x={58} y={196} width={68} height={66} rx={6} fill="#e76f51" stroke={INK} strokeWidth={5} />
        <rect x={136} y={218} width={48} height={44} rx={8} fill="#4da8ff" stroke={INK} strokeWidth={5} />
        <rect x={200} y={188} width={22} height={74} rx={4} fill="#f2c14e" stroke={INK} strokeWidth={5} transform="rotate(14 211 262)" />
        <rect x={248} y={226} width={44} height={36} rx={8} fill="#f1efe6" stroke={INK} strokeWidth={5} />
        {/* poster, a little crooked */}
        <g transform="rotate(4 665 210)">
          <rect x={580} y={96} width={170} height={230} rx={10} fill="#7c6bd6" stroke={INK} strokeWidth={6} />
          <circle cx={665} cy={206} r={46} fill="#f2c14e" />
        </g>
        {/* unmade bed, bottom left */}
        <rect x={0} y={470} width={26} height={TH - 470} fill="#8d6b4a" stroke={INK} strokeWidth={6} />
        <path d={`M20 540 Q 90 496 170 534 T 320 566 L 340 ${TH} L 20 ${TH} Z`} fill="#e76f51" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M120 600 q36 24 70 0 M200 660 q36 24 70 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
        <path d="M30 520 q50 -50 110 -22 q16 34 -6 50 q-60 14 -104 -28 Z" fill="#fdfaf0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* chair with a shirt on it, bottom right */}
        <rect x={700} y={440} width={96} height={280} rx={14} fill="#8d6b4a" stroke={INK} strokeWidth={6} />
        <path d="M676 456 Q 748 430 820 456 L 812 560 L 690 560 Z" fill="#4da8ff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <Candidate x={410} y={yf} s={cs} talk={talk} wave={wave} phones={fix > 0.5} />
        {/* light off: dim wash. light on: warm light on the face from the front */}
        <rect width={TW} height={TH} fill="#0b1020" opacity={(1 - fix) * 0.5} />
        <rect width={TW} height={TH} fill="#ffe9a8" opacity={fix * 0.14} />
      </g>
      <rect x={0} y={0} width={TW} height={TH} rx={34} fill="none" stroke={INK} strokeWidth={10} />
      {live && <circle cx={50} cy={48} r={14} fill={RED} stroke="#fff" strokeWidth={4} opacity={0.6 + 0.4 * (Math.sin(f / 6) > 0 ? 1 : 0)} />}
      {children}
    </g>
  );
};

// A mini round face for the docked inset tiles. cy moves the face (face moving up / brightening).
const MiniFace: React.FC<{x: number; y: number; k: number; cy: number; bright: number; line?: number}> = ({x, y, k, cy, bright, line}) => {
  const id = useId().replace(/:/g, '');
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <clipPath id={`${id}m`}><rect width={820} height={560} rx={34} /></clipPath>
      <g clipPath={`url(#${id}m)`}>
        <rect width={820} height={560} fill="#d6deef" />
        <rect x={250} y={cy + 150} width={320} height={420} rx={90} fill="#1f8a8a" />
        <circle cx={410} cy={cy} r={125} fill="#c68863" />
        <path d={`M285 ${cy - 20} Q 290 ${cy - 130} 410 ${cy - 132} Q 530 ${cy - 130} 535 ${cy - 20} Q 480 ${cy - 80} 410 ${cy - 82} Q 340 ${cy - 80} 285 ${cy - 20} Z`} fill="#1d1a1a" />
        <ellipse cx={366} cy={cy - 6} rx={14} ry={17} fill={INK} /><ellipse cx={454} cy={cy - 6} rx={14} ry={17} fill={INK} />
        <path d={`M366 ${cy + 54} q44 30 88 0`} fill="none" stroke="#7a2e2e" strokeWidth={10} strokeLinecap="round" />
        <rect width={820} height={560} fill="#0b1020" opacity={(1 - bright) * 0.55} />
        {line !== undefined && <line x1={0} y1={line} x2={820} y2={line} stroke={TEAL} strokeWidth={9} strokeDasharray="28 18" />}
      </g>
      <rect width={820} height={560} rx={34} fill="none" stroke={INK} strokeWidth={14} />
    </g>
  );
};

// Interviewer's ring timer: the red arc drains, no digits.
const RingTimer: React.FC<{x: number; y: number; left: number}> = ({x, y, left}) => {
  const arc = 2 * Math.PI * 30;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={30} fill="none" stroke="#b9c3dc" strokeWidth={11} />
      <circle r={30} fill="none" stroke={RED} strokeWidth={11} strokeLinecap="round" strokeDasharray={`${arc * left} ${arc}`} transform="rotate(-90)" />
    </g>
  );
};

// --- line 0: the interviewer's view of the call (frame 0 = the whole picture, broken state) -----

const CallOpen: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const BR = Math.round(dur * 0.76);                      // "nazar" is near the end of the line: the brackets snap there
  const snap = easeOut(f, BR - 8, BR + 3);
  const left = interpolate(f, [0, dur], [0.94, 0.1], clamp);
  const talk = f < dur - 10 ? 0.35 + 0.3 * Math.sin(f * 0.9) : 0;
  const g = 30 * (1 - snap);
  const cx = 410, cy = TH * 0.69, bw = 240, bh = 250;     // brackets around the face, tile coordinates
  const br = (px: number, py: number, sx: number, sy: number) => `M${px} ${py + 46 * sy} V${py} H${px + 46 * sx}`;
  return (
    <Hero tint="#e9eefb" h={1060}>
      <Eyes x={90} y={74} gap={72} r={27} mood="open" look={[0.5, 0.7]} seed={2} />
      <Txt x={520} y={96} size={58} w={900}>Samne wale ki nazar</Txt>
      <RingTimer x={894} y={74} left={left} />
      <CallTile x={53} y={140} k={1.04} fix={0} talk={talk} wave={f > 12 && f < 42}>
        <g fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={snap}>
          <path d={br(cx - bw / 2 - g, cy - bh / 2 - g, 1, 1)} /><path d={br(cx + bw / 2 + g, cy - bh / 2 - g, -1, 1)} />
          <path d={br(cx - bw / 2 - g, cy + bh / 2 + g, 1, -1)} /><path d={br(cx + bw / 2 + g, cy + bh / 2 + g, -1, -1)} />
        </g>
      </CallTile>
      {/* call toolbar: mic, camera, hang up */}
      <g transform="translate(480 986)">
        <circle cx={-110} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect x={-119} y={-22} width={18} height={28} rx={9} fill={INK} /><path d="M-126 -4 q 16 26 32 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <circle r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect x={-20} y={-14} width={28} height={26} rx={6} fill={INK} /><path d="M12 -5 L 25 -14 L 25 14 L 12 5 Z" fill={INK} />
        <circle cx={110} r={36} fill={RED} stroke={INK} strokeWidth={6} />
        <path d="M91 6 q 19 -24 38 0" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      </g>
    </Hero>
  );
};

// --- line 1: giant eye on top, giant ear below, small call tile between ---------------------------

const EyeEar: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const HIT = Math.round(dur * 0.42);                     // "sawaal": the pupil lands on the tile
  const hit = ease(f, HIT - 7, HIT);
  const sq = squashStretch(f, HIT, fps);
  const irisY = 335 + 44 * hit;
  const irisX = 480 + 80 * (1 - hit) * Math.sin(f / 6);
  const rings = (side: -1 | 1) => [0, 1, 2].map((i) => {
    const o = 0.7 * Math.max(0, Math.sin(f / 6 - i * 1.1));
    const x0 = 480 + side * (104 + i * 40);
    return <path key={i} d={`M ${x0} ${860 - i * 18} q ${side * (34 + 12 * i)} ${60 + 10 * i} 0 ${120 + 36 * i}`} opacity={o} />;
  });
  return (
    <Hero tint="#f1ecfb" h={1100}>
      <Txt x={480} y={118} size={62} w={900}>Dikhte? Sunayi dete?</Txt>
      {/* giant eye */}
      <path d="M200 232 Q 480 120 760 232" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <clipPath id="eyeclip"><ellipse cx={480} cy={345} rx={290} ry={140} /></clipPath>
      <ellipse cx={480} cy={345} rx={290} ry={140} fill="#fff" />
      <g clipPath="url(#eyeclip)">
        <circle cx={irisX} cy={irisY} r={96} fill="#4da8ff" stroke={INK} strokeWidth={8} />
        <circle cx={irisX} cy={irisY} r={46} fill={INK} /><circle cx={irisX - 24} cy={irisY - 26} r={17} fill="#fff" />
      </g>
      <ellipse cx={480} cy={345} rx={290} ry={140} fill="none" stroke={INK} strokeWidth={10} />
      {/* the call tile in the middle, squashes when the pupil hits it */}
      <g transform={squashAbout(sq.sx, sq.sy, 480, 800)}>
        <CallTile x={316} y={510} k={0.355} fix={0} live={false} />
      </g>
      {/* giant ear with sound rings */}
      <g stroke="#7c6bd6" strokeWidth={12} fill="none" strokeLinecap="round">{rings(-1)}{rings(1)}</g>
      <ellipse cx={480} cy={930} rx={96} ry={124} fill="#f1c9a5" stroke={INK} strokeWidth={10} />
      <path d="M470 856 Q 536 874 514 946 Q 498 1000 448 988" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={468} cy={940} rx={22} ry={38} fill="#d79d78" />
      <g transform={`translate(850 800) rotate(${Math.sin(f / 9) * 6}) scale(${pop(f, 14)})`}>
        <text textAnchor="middle" fontSize={270} fontWeight={900} fill={RED} stroke={INK} strokeWidth={9} fontFamily="Avenir Next, Helvetica Neue, Arial, sans-serif">?</text>
      </g>
    </Hero>
  );
};

// --- line 2: pull out of the window to the whole messy room ---------------------------------------

const RoomWide: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const pull = easeOut(f, 0, 18);
  const z = 1.5 - 0.5 * pull;
  const FACE: [number, number] = [480, 700];
  const EYE: [number, number] = [150, 96];                  // the gaze leaves the interviewer's eye icon
  const path: [number, number][] = [EYE, [175, 820], [450, 300], [835, 640], FACE];   // eye, bed, shelf, lamp, then the face
  const arr = [0.5, 0.64, 0.78, 0.92].map((t) => Math.round(dur * t));
  let gx: number = EYE[0], gy: number = EYE[1];
  for (let i = 0; i < 4; i++) {
    const u = ease(f, arr[i] - 12, arr[i]);
    gx = lerp(path[i][0], path[i + 1][0], u);
    gy = lerp(path[i][1], path[i + 1][1], u);
    if (u < 1) break;
  }
  const look: [number, number] = [clamp01((gx - 90) / 400 - 0.5) * 2, clamp01((gy - 90) / 700) * 2 - 1];
  return (
    <Hero tint="#f6e9d6" h={1100}>
      <g transform={`translate(480 700) scale(${z}) translate(-480 -700)`}>
        <rect y={730} width={W} height={370} fill="#c9a77a" /><rect y={724} width={W} height={12} fill="#8d6b4a" />
        {/* bright window */}
        <rect x={670} y={200} width={240} height={220} rx={14} fill="#fff6c9" stroke={INK} strokeWidth={8} />
        <path d="M670 310 H910 M790 200 V420" stroke={INK} strokeWidth={6} /><rect x={670} y={200} width={240} height={220} rx={14} fill="#ffe08a" opacity={0.4} />
        {/* poster */}
        <rect x={50} y={200} width={170} height={230} rx={8} fill="#e76f51" stroke={INK} strokeWidth={7} /><circle cx={135} cy={315} r={40} fill="#f7d35a" />
        {/* shelf with clutter */}
        <rect x={310} y={350} width={290} height={16} rx={6} fill="#8d6b4a" />
        <rect x={330} y={280} width={64} height={70} rx={6} fill="#4da8ff" stroke={INK} strokeWidth={6} />
        <rect x={406} y={302} width={46} height={48} rx={8} fill="#f1efe6" stroke={INK} strokeWidth={5} />
        <rect x={476} y={274} width={22} height={76} rx={4} fill="#2a9d8f" stroke={INK} strokeWidth={5} transform="rotate(16 487 350)" />
        <rect x={530} y={310} width={40} height={40} rx={8} fill="#f2c14e" stroke={INK} strokeWidth={5} />
        {/* unmade bed */}
        <g transform="translate(20 700)">
          <rect width={310} height={260} rx={22} fill="#9bb7e8" stroke={INK} strokeWidth={7} />
          <path d="M24 60 q70 -56 150 -12 t120 8 v190 h-270 z" fill="#e76f51" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={90} cy={58} rx={64} ry={32} fill="#fff" stroke={INK} strokeWidth={6} />
          <path d="M120 130 q30 20 60 0 M170 180 q30 20 60 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
        </g>
        {/* floor lamp, off */}
        <ellipse cx={835} cy={1012} rx={56} ry={14} fill="#555" /><rect x={828} y={690} width={14} height={322} fill="#555" />
        <path d="M785 690 L 885 690 L 862 596 L 808 596 Z" fill="#e9d58b" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* the call tile with the candidate */}
        <rect x={330} y={480} width={300} height={420} rx={26} fill="#d6deef" stroke={INK} strokeWidth={8} />
        <clipPath id="rwc"><rect x={330} y={480} width={300} height={420} rx={26} /></clipPath>
        <g clipPath="url(#rwc)"><Candidate x={480} y={985} s={0.55} /></g>
        <rect x={330} y={480} width={300} height={420} rx={26} fill="none" stroke={INK} strokeWidth={8} />
        <circle cx={356} cy={506} r={9} fill={RED} />
        {[0, 1, 2].map((i) => <Ping key={i} x={path[i + 1][0]} y={path[i + 1][1]} at={arr[i]} />)}
        <Ping x={FACE[0]} y={FACE[1]} at={arr[3]} color={TEAL} r={110} />
      </g>
      {/* the gaze dot: appears when it leaves the eye, shrinks away once it reaches the face */}
      <g opacity={f < arr[0] - 14 ? 0 : 1 - ease(f, arr[3] + 2, arr[3] + 8)}>
        <circle cx={gx} cy={gy} r={24} fill="none" stroke={RED} strokeWidth={9} /><circle cx={gx} cy={gy} r={7} fill={RED} />
      </g>
      <Eyes x={96} y={90} gap={66} r={24} mood="open" look={look} seed={5} />
      <Pill x={250} y={50} w={480} size={64}>Pehle kamra</Pill>
    </Hero>
  );
};
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// --- line 3: laptop climbs on three books, lens rises to eye level -------------------------------

const LaptopBooks: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const BOOK = 66;
  const FLOOR = 880;
  const SCREEN = 300;
  const q = [0, 1, 2].map((k) => easeOut(f, Math.round(dur * (0.14 + 0.12 * k)), Math.round(dur * (0.24 + 0.12 * k))));
  const lift = BOOK * (q[0] + q[1] + q[2]);
  const fixU = lift / (BOOK * 3);
  const baseTop = FLOOR - 24 - lift;
  const lensX = 264;
  const lensY = baseTop - SCREEN + 4;
  const eyeY = FLOOR - 24 - BOOK * 3 - SCREEN + 4;        // eye level = lens height once the books are in
  const hc = eyeY + 18;
  const cx = 806;
  const level = fixU > 0.97;
  const books: [number, number, string][] = [[430, 0, '#e76f51'], [380, 1, '#4da8ff'], [330, 2, '#f2c14e']];
  return (
    <Hero tint="#eef5ff" h={1040}>
      <rect y={FLOOR} width={W} height={160} fill="#d9b382" /><rect y={FLOOR - 4} width={W} height={12} fill="#8d6b4a" />
      {books.map(([bw, k, c]) => (
        <rect key={k} x={485 - bw / 2 - (1 - q[k]) * 700} y={FLOOR - BOOK * (k + 1)} width={bw} height={BOOK - 4} rx={9} fill={c} stroke={INK} strokeWidth={7} />
      ))}
      {/* laptop, side view: base on top of the books, the screen standing at its left end */}
      <rect x={290} y={baseTop} width={390} height={24} rx={9} fill="#c9d1e0" stroke={INK} strokeWidth={7} />
      <path d={`M308 ${baseTop} L 266 ${baseTop - SCREEN}`} stroke={INK} strokeWidth={38} strokeLinecap="round" />
      <path d={`M308 ${baseTop} L 266 ${baseTop - SCREEN}`} stroke="#3b4a6e" strokeWidth={24} strokeLinecap="round" />
      <circle cx={lensX + 8} cy={lensY} r={12} fill="#4da8ff" stroke="#fff" strokeWidth={5} />
      {/* sight line from the lens to the eyes: slanted and red while the laptop is low, level and green when it is raised */}
      <line x1={lensX + 26} y1={lensY} x2={cx - 100} y2={eyeY} stroke={level ? TEAL : RED} strokeWidth={8} strokeDasharray="24 16" />
      {/* the candidate, seated behind the desk */}
      <path d={`M${cx - 114} ${FLOOR} V ${hc + 120} Q ${cx - 114} ${hc + 80} ${cx - 60} ${hc + 76} H ${cx + 60} Q ${cx + 114} ${hc + 80} ${cx + 114} ${hc + 120} V ${FLOOR} Z`} fill="#1f8a8a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={cx - 24} y={hc + 50} width={48} height={40} fill="#c68863" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${-12 * (1 - fixU)} ${cx} ${hc + 70})`}>
        <circle cx={cx} cy={hc} r={92} fill="#c68863" stroke={INK} strokeWidth={7} />
        <path d={`M${cx - 92} ${hc - 10} Q ${cx - 96} ${hc - 120} ${cx} ${hc - 122} Q ${cx + 96} ${hc - 120} ${cx + 92} ${hc - 10} Q ${cx + 60} ${hc - 66} ${cx} ${hc - 68} Q ${cx - 60} ${hc - 66} ${cx - 92} ${hc - 10} Z`} fill="#1d1a1a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={cx - 32} cy={eyeY - 2 + 18 - 18} rx={9} ry={11} fill={INK} /><ellipse cx={cx + 32} cy={eyeY - 2 + 18 - 18} rx={9} ry={11} fill={INK} />
        <g fill="none" stroke={INK} strokeWidth={5}><circle cx={cx - 32} cy={eyeY - 2} r={24} /><circle cx={cx + 32} cy={eyeY - 2} r={24} /><line x1={cx - 8} y1={eyeY - 2} x2={cx + 8} y2={eyeY - 2} /></g>
        <path d={`M${cx - 26} ${hc + 40} q26 20 52 0`} fill="none" stroke="#7a2e2e" strokeWidth={7} strokeLinecap="round" />
      </g>
      <MiniFace x={30} y={74} k={0.32} cy={interpolate(fixU, [0, 1], [430, 270])} bright={1} line={250} />
      <Pill x={330} y={64} w={300} size={66} s={pop(f, 0)}>Dikhna</Pill>
      <Tick x={800} y={112} r={44} on={pop(f, Math.round(dur * 0.8))} />
    </Hero>
  );
};

// --- line 4: overhead desk, lamp slides from behind to the front ---------------------------------

const LampPlan: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const slide = ease(f, Math.round(dur * 0.46), Math.round(dur * 0.74));   // lamp reaches the front on "saamne"
  const win = easeOut(f, Math.round(dur * 0.28), Math.round(dur * 0.42));  // window glow on "khidki"
  const hx = 480, hy = 700;                                 // the person sits at the bottom and faces the laptop (top)
  const lx = 790, ly = lerp(930, 380, slide);               // lamp: behind the head at first, then in front
  const dx = hx - lx, dy = hy - ly, d = Math.hypot(dx, dy);
  const ux = dx / d, uy = dy / d, px = -uy, py = ux;
  const cone = `${lx},${ly} ${hx + ux * 40 + px * 150},${hy + uy * 40 + py * 150} ${hx + ux * 40 - px * 150},${hy + uy * 40 - py * 150}`;
  const sdx = ux * 130, sdy = uy * 100;
  return (
    <Hero tint="#f3ead9" h={1040}>
      <rect x={0} y={0} width={W} height={200} fill="#e8dcc6" />
      <rect x={70} y={210} width={820} height={800} rx={34} fill="#d9b382" stroke={INK} strokeWidth={8} />
      {/* window glow on the far wall (the "ya khidki" option) */}
      <g opacity={0.4 + 0.6 * win}>
        <rect x={590} y={44} width={290} height={118} rx={12} fill="#cfeaff" stroke={INK} strokeWidth={7} />
        <path d="M735 44 V162 M590 103 H880" stroke={INK} strokeWidth={6} />
        <circle cx={650} cy={80} r={14} fill="#fff" opacity={0.9} />
      </g>
      <polygon points="610,162 860,162 780,640 400,600" fill="#fff3a8" opacity={0.2 * win} />
      {/* dashed track of the lamp */}
      <line x1={790} y1={930} x2={790} y2={380} stroke={INK} strokeWidth={5} strokeDasharray="10 16" opacity={0.25} />
      {/* laptop, seen from above */}
      <rect x={340} y={246} width={280} height={22} rx={7} fill="#2b3550" stroke={INK} strokeWidth={6} />
      <rect x={350} y={280} width={260} height={110} rx={14} fill="#c9d1e0" stroke={INK} strokeWidth={6} />
      <path d="M380 312 H580 M380 340 H580 M380 368 H520" stroke="#8791a8" strokeWidth={8} strokeLinecap="round" />
      {/* shadow of the head, always on the side away from the lamp */}
      <ellipse cx={hx + sdx} cy={hy + sdy + 20} rx={120} ry={104} fill={INK} opacity={0.22} />
      <polygon points={cone} fill="#ffe36e" opacity={0.36} />
      {/* shoulders, head seen from above (face toward the laptop) */}
      <ellipse cx={hx} cy={hy + 150} rx={200} ry={84} fill="#1f8a8a" stroke={INK} strokeWidth={7} />
      <ellipse cx={hx - 98} cy={hy - 4} rx={13} ry={22} fill="#c68863" stroke={INK} strokeWidth={5} /><ellipse cx={hx + 98} cy={hy - 4} rx={13} ry={22} fill="#c68863" stroke={INK} strokeWidth={5} />
      <circle cx={hx} cy={hy} r={96} fill="#c68863" stroke={INK} strokeWidth={7} />
      <path d={`M${hx - 90} ${hy - 32} Q ${hx} ${hy - 78} ${hx + 90} ${hy - 32} A96 96 0 1 1 ${hx - 90} ${hy - 32} Z`} fill="#1d1a1a" />
      <ellipse cx={hx} cy={hy - 100} rx={14} ry={18} fill="#b0724f" stroke={INK} strokeWidth={5} />
      <circle cx={hx} cy={hy} r={96} fill={INK} opacity={(1 - slide) * 0.5} />
      <circle cx={hx} cy={hy} r={96} fill="#fff3a8" opacity={slide * 0.3} />
      {/* the lamp */}
      <g transform={`translate(${lx} ${ly})`}>
        <circle r={52} fill="#555" stroke={INK} strokeWidth={7} /><circle r={36} fill="#e9d58b" stroke={INK} strokeWidth={6} /><circle r={14} fill="#fff7c9" />
      </g>
      <MiniFace x={56} y={330} k={0.34} cy={300} bright={slide} />
      <Pill x={40} y={64} w={330} size={66}>Roshni</Pill>
    </Hero>
  );
};

// --- line 5: jagged echoing wave becomes clean when the earphone plug snaps in --------------------

const WavePlug: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const SNAP = Math.round(dur * 0.36);                      // "earphone lagaiye": plug lands
  const slide = easeOut(f, Math.round(dur * 0.1), SNAP);
  const clean = f >= SNAP;
  const n = 24;
  const mid = 420;
  const jag = (i: number) => 50 + 96 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) + 40 * Math.abs(Math.sin(i * 4.1 + f / 3));
  const cl = (i: number) => 40 + 180 * Math.sin((Math.PI * (i + 0.5)) / n) * (0.64 + 0.36 * Math.cos(i * 0.55));
  const sweep = ease(f, SNAP + 4, Math.round(dur * 0.95));
  const px = lerp(1040, 858, slide);
  const X0 = 74, PITCH = 30;
  return (
    <Hero tint="#eaf4ff" h={820}>
      {/* the player panel */}
      <rect x={40} y={170} width={780} height={500} rx={30} fill="#f7fbff" stroke={INK} strokeWidth={8} />
      {Array.from({length: n}).map((_, i) => {
        const h = clean ? cl(i) : jag(i);
        const x = X0 + i * PITCH;
        return (
          <g key={i}>
            {!clean && <rect x={x + 10} y={mid - h * 0.7} width={20} height={h * 1.4} rx={8} fill={RED} opacity={0.28} />}
            <rect x={x} y={mid - h} width={20} height={h * 2} rx={8} fill={clean ? (x < X0 + sweep * (n * PITCH) ? TEAL : '#9bd3cb') : RED} stroke={INK} strokeWidth={5} />
          </g>
        );
      })}
      {clean && sweep > 0 && <line x1={X0 + sweep * (n * PITCH)} y1={210} x2={X0 + sweep * (n * PITCH)} y2={630} stroke={INK} strokeWidth={7} />}
      {/* earphone plug */}
      <g transform={`translate(${px} ${mid})`}>
        <path d="M70 0 H 260" stroke="#f1f1f1" strokeWidth={12} strokeLinecap="round" /><path d="M70 0 H 260" stroke={INK} strokeWidth={2} opacity={0.25} />
        <rect x={-42} y={-8} width={46} height={16} rx={7} fill="#c9d1e0" stroke={INK} strokeWidth={6} />
        <rect x={0} y={-17} width={76} height={34} rx={10} fill="#f1f1f1" stroke={INK} strokeWidth={7} />
      </g>
      <rect x={804} y={mid - 36} width={36} height={72} rx={12} fill="#c9d1e0" stroke={INK} strokeWidth={7} /><circle cx={822} cy={mid} r={8} fill={INK} opacity={clean ? 0 : 1} />
      <Ping x={822} y={mid} at={SNAP} r={120} color={TEAL} />
      <MiniFace x={30} y={30} k={0.2} cy={300} bright={1} />
      <Txt x={560} y={128} size={74} w={900}>Sunayi</Txt>
      <Tick x={800} y={102} r={42} on={pop(f, Math.round(dur * 0.84))} />
    </Hero>
  );
};

// --- line 6: the line-0 window again, now fixed; three chips tick on their spoken words -----------

const FixedChips: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const talk = f < dur - 10 ? 0.35 + 0.3 * Math.sin(f * 0.9) : 0;
  const at = [0.56, 0.73, 0.9].map((t) => Math.round(dur * t));
  const names = ['Dikhna', 'Roshni', 'Sunayi'];
  const happy = f > dur * 0.42;
  const wv = f > dur * 0.1 && f < dur * 0.45;               // wave on "jawab"
  return (
    <Hero tint="#e9eefb" h={1060}>
      <Eyes x={90} y={74} gap={72} r={27} mood={happy ? 'happy' : 'squint'} look={[0.5, 0.7]} seed={4} />
      <RingTimer x={894} y={74} left={0.02} />
      <CallTile x={53} y={140} k={1.04} fix={1} talk={talk} wave={wv} />
      {names.map((nm, i) => {
        const s = 0.92 + 0.08 * pop(f, at[i]);
        return (
          <g key={nm} transform={`translate(${27 + i * 308} 924) scale(${s})`}>
            <rect width={290} height={112} rx={56} fill="#fff" stroke={INK} strokeWidth={7} />
            <Txt x={145} y={82} size={62} w={900}>{nm}</Txt>
            <Tick x={262} y={2} r={34} on={pop(f, at[i])} />
          </g>
        );
      })}
    </Hero>
  );
};

// --- line 7: three window tiles as sunrise steps, with the shared end card on top ------------------

const SunriseSteps: React.FC<P> = ({dur}) => {
  const f = useCurrentFrame();
  const T = Math.round(dur * 0.78);
  const tick = pop(f, T);
  const GY = 1330;
  // Moved below the shared EndCard chip (chip y 790-900, Subscribe above it): top window starts at y 925.
  const steps = [{x: 330, y: 1115, b: 0.3}, {x: 470, y: 1020, b: 0.65}, {x: 610, y: 925, b: 1}];
  const K = 0.32;
  const TWK = 820 * K;
  return (
    <>
      <EndCard />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {[2, 1, 0].map((i) => {
          const s = steps[i];
          const rise = easeOut(f, 6 + i * 5, 20 + i * 5);
          return (
            <g key={i} transform={`translate(0 ${(1 - rise) * 40})`} opacity={rise}>
              <rect x={s.x - 6} y={s.y + 560 * K - 6} width={TWK + 12} height={GY - (s.y + 560 * K) + 6} rx={12} fill="#f4b75a" stroke={INK} strokeWidth={7} />
              <MiniFace x={s.x} y={s.y} k={K} cy={300} bright={s.b} />
            </g>
          );
        })}
        <Tick x={steps[2].x + TWK - 42} y={steps[2].y + 42} r={34} on={tick} />
        <Sparkle x={steps[2].x + TWK - 42} y={steps[2].y + 42} at={T} s={44} />
        {/* desk lamp, callback to the lamp line */}
        <g transform={`translate(972 ${GY}) scale(0.8)`}>
          <ellipse cy={-4} rx={40} ry={10} fill="#555" /><rect x={-8} y={-130} width={16} height={126} fill="#555" />
          <path d="M-42 -128 L 42 -128 L 28 -196 L -28 -196 Z" fill="#e9d58b" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      </svg>
    </>
  );
};

export const INTERVIEW_CARDS: Record<string, React.FC<P>> = {
  iv_call_open: CallOpen,
  iv_eye_ear: EyeEar,
  iv_room_wide: RoomWide,
  iv_laptop_books: LaptopBooks,
  iv_lamp_plan: LampPlan,
  iv_wave_plug: WavePlug,
  iv_fixed_chips: FixedChips,
  iv_sunrise_steps: SunriseSteps,
};
