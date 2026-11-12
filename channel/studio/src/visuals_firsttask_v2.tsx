// Cards for video 21 (student ka pehla chhota kaam), REBUILD with the v2 look.
// Plan: scripts/visuals/21-student-ka-pehla-ai-kaam/visual-plan.json and concepts.md.
// One Dost chat thread runs through the video: full screen (i0, i1), two bubble panels (i2),
// a docked tile (i4 to i6), and the tile inside a timer ring (i7, with the shared EndCard on top).
// Cards are drawn in full-frame coordinates (1080 x 1920). The narrator (castFront) stands bottom left,
// so no key content sits at x < 340 below y 820. Roman Hinglish only. 30 fps.
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {Show, EndCard} from './visuals';
import {Eyes, ImpactRing, Poof, Sparkle, projectile, squashStretch} from './kit';
import {InstantCtx, Tick, Txt, clamp, pop} from './vkit';
import {Robot} from './robot';

type P = {dur: number; show: Show};

const INK = '#14182a';
const TEAL = '#2a9d8f';
const GOLD = '#ffd23f';
const RED = '#e5484d';
const GREEN = '#2fa36b';
const MINT = '#d9f7e7';
const GREY = '#e9edf3';
const PAPER = '#fffdf6';
const BAR = '#cfd6e4';
const FONT = 'Avenir Next, Helvetica Neue, Arial, sans-serif';

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
// Pop from frame `at`. On line 0 with frame0 (InstantCtx), anything that starts at frame 0 is already full size.
const popAt = (f: number, at: number, inst: boolean) => (inst && at < 1 ? 1 : pop(f, at));
// Colour morph between two hex colours (the shape morphs; the colour changes by mixing, nothing fades).
const hexMix = (a: string, b: string, u: number) => {
  const part = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = part(a);
  const B = part(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join('');
};

// Scale about a point (pops and squashes). sx/sy override s for squash.
const Zoom: React.FC<{s?: number; sx?: number; sy?: number; cx: number; cy: number; children: React.ReactNode}> = ({s = 1, sx, sy, cx, cy, children}) => (
  <g transform={`translate(${cx} ${cy}) scale(${sx ?? s} ${sy ?? s}) translate(${-cx} ${-cy})`}>{children}</g>
);

// Full-frame stage. `html` sits on top of the drawing (used for the shared EndCard).
const Stage: React.FC<{children?: React.ReactNode; html?: React.ReactNode}> = ({children, html}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, fontFamily: FONT}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
    {html}
  </div>
);

// Ring that grows and ends by itself (a beat, not a glow).
const Ping: React.FC<{x: number; y: number; at: number; dur?: number; r0: number; r1: number; color?: string; w?: number}> = ({x, y, at, dur = 15, r0, r1, color = GOLD, w = 14}) => {
  const f = useCurrentFrame();
  const p = (f - at) / dur;
  if (p < 0 || p > 1) return null;
  const e = 1 - Math.pow(1 - p, 3);
  return <circle cx={x} cy={y} r={r0 + (r1 - r0) * e} fill="none" stroke={color} strokeWidth={w * (1 - p) + 2} opacity={1 - p * p} />;
};

// Chat bubble (rounded box with a small tail). Children use absolute coordinates.
const Bub: React.FC<{x: number; y: number; w: number; h: number; fill?: string; side?: 'l' | 'r' | 'none'; children?: React.ReactNode}> = ({x, y, w, h, fill = GREY, side = 'none', children}) => (
  <g>
    {side === 'l' && <path d={`M${x + 36} ${y + h - 6} L${x + 20} ${y + h + 26} L${x + 86} ${y + h - 6} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    {side === 'r' && <path d={`M${x + w - 36} ${y + h - 6} L${x + w - 20} ${y + h + 26} L${x + w - 86} ${y + h - 6} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    <rect x={x} y={y} width={w} height={h} rx={30} fill={fill} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);

// Typing dots: the lit dot moves every 12 frames (a hard swap, no fade).
const Dots: React.FC<{x: number; y: number}> = ({x, y}) => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 12) % 3;
  return (
    <g>
      {[0, 1, 2].map((i) => <circle key={i} cx={x + i * 34} cy={y} r={10} fill={INK} opacity={i === k ? 1 : 0.3} />)}
    </g>
  );
};

// Dost chat screen: teal header with the avatar (kit Eyes), cream body. Full-frame coordinates.
const Screen: React.FC<{x: number; y: number; w: number; h: number; hh: number; mood?: 'open' | 'squint'; seed?: number; children?: React.ReactNode}> = ({x, y, w, h, hh, mood = 'open', seed = 1, children}) => {
  const av = hh > 130 ? 44 : 34;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={44} fill={PAPER} stroke={INK} strokeWidth={8} />
      <path d={`M${x} ${y + 44} Q${x} ${y} ${x + 44} ${y} L${x + w - 44} ${y} Q${x + w} ${y} ${x + w} ${y + 44} L${x + w} ${y + hh} L${x} ${y + hh} Z`} fill={TEAL} />
      <circle cx={x + 74} cy={y + hh / 2} r={av} fill="#fff" stroke={INK} strokeWidth={6} />
      <Eyes x={x + 74} y={y + hh / 2 + 2} gap={av * 0.55} r={av * 0.2} mood={mood} look={[1, 0]} seed={seed} brows={false} />
      <Txt x={x + 74 + av + 24} y={y + hh / 2 + 14} size={av > 40 ? 52 : 42} w={800} anchor="start" fill="#fff">Dost</Txt>
      {children}
    </g>
  );
};

// Yellow sticker with the card text (Roman Hinglish, 1 or 2 lines). Callers split the lines.
const Lane: React.FC<{lines: string[]; s?: number; y?: number; x?: number; size?: number}> = ({lines, s = 1, y, x = 540, size: sizeArg}) => {
  const longest = Math.max(...lines.map((t) => t.length));
  const size = sizeArg ?? (lines.length > 1 ? 80 : longest * 0.56 * 92 > 900 ? 84 : 92);
  const w = Math.min(1010, longest * size * 0.56 + 80);
  const h = lines.length * size * 1.12 + 40;
  const cy = y ?? (lines.length > 1 ? 295 : 262);
  return (
    <g transform={`translate(${x} ${cy}) rotate(-3) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={GOLD} stroke={INK} strokeWidth={7} />
      {lines.map((t, k) => (
        <text key={k} x={0} y={-h / 2 + 20 + size * 0.9 + k * size * 1.12} textAnchor="middle" fontSize={size} fontWeight={800} fill={INK} fontFamily={FONT}>{t}</text>
      ))}
    </g>
  );
};

// Loose paper for the notes pile (line 1).
const Page: React.FC<{cx: number; cy: number; a: number; children?: React.ReactNode}> = ({cx, cy, a, children}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${a})`}>
    <rect x={-115} y={-145} width={230} height={290} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
    {[-90, -50, -10, 30].map((yy, i) => <rect key={i} x={-90} y={yy} width={[170, 150, 170, 110][i]} height={12} rx={6} fill={BAR} />)}
    {children}
  </g>
);

// ---------- line 0: the chat screen at full size (frame 0 already shows the premise) ----------
export const FaiChatBanner: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const sq = squashStretch(f, 61, 30);
  const glow = 0.32 + 0.05 * Math.sin((f / 30) * 2 * Math.PI / 1.2);
  return (
    <Stage>
      <Zoom s={hero} cx={540} cy={845}>
        <circle cx={540} cy={845} r={560} fill={GOLD} opacity={glow} />
        <Screen x={120} y={410} w={840} h={920} hh={140} mood="open" seed={1}>
          <g transform="translate(0 50)">
          {/* older messages: shapes only, no words */}
          <Bub x={420} y={840} w={480} h={84} fill={MINT} side="r" />
          <Bub x={180} y={950} w={520} h={84} fill={GREY} side="l" />
          <Bub x={420} y={1060} w={460} h={84} fill={MINT} side="r" />
          {/* banner already dropped at the top; squashes on "sandesh" (2.04 s) */}
          <Zoom sx={sq.sx} sy={sq.sy} cx={540} cy={562}>
            <Bub x={170} y={520} w={740} h={84} fill={GOLD}>
              <Txt x={540} y={574} size={50} w={800} fill={INK}>Naya sandesh aaya</Txt>
            </Bub>
          </Zoom>
          <ImpactRing x={540} y={562} at={61} r={130} />
          <Sparkle x={240} y={520} at={61} s={56} />
          <Sparkle x={840} y={600} at={63} s={44} />
          {/* the typing bubble, always on in this line */}
          <Bub x={170} y={650} w={260} h={120} fill={GREY} side="l">
            <Dots x={232} y={710} />
          </Bub>
          </g>
        </Screen>
      </Zoom>
      <Lane lines={['Pehla kaam,', 'chhota sandesh']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 1: overhead desk, the phone with the question, the notes pile ----------
export const FaiQuestionPlan: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const nudge = -4 * ease(f, 75, 85);
  const b1 = pop(f, 41);
  const b2 = pop(f, 57);
  const q = pop(f, 69);
  const hl = ease(f, 90, 105);
  return (
    <Stage>
      <Zoom s={hero} cx={540} cy={830}>
        <rect x={60} y={330} width={960} height={1010} rx={44} fill="#e8d6b5" stroke={INK} strokeWidth={8} />
        {/* phone lying flat */}
        <rect x={200} y={360} width={540} height={980} rx={60} fill={INK} />
        <Screen x={222} y={384} w={496} h={932} hh={116} mood={f >= 41 ? 'squint' : 'open'} seed={3}>
          {f < 41 ? (
            <Bub x={240} y={540} w={452} h={100} fill={GREY} side="l">
              <Dots x={324} y={590} />
            </Bub>
          ) : (
            <Zoom s={b1} cx={466} cy={590}>
              <Bub x={240} y={540} w={452} h={100} fill={GREY} side="l">
                <Txt x={270} y={602} size={40} w={800} anchor="start">Kya aap mere notes</Txt>
              </Bub>
            </Zoom>
          )}
          <Zoom s={b2} cx={446} cy={722}>
            <Bub x={246} y={672} w={400} h={100} fill={GREY} side="l">
              <Txt x={270} y={734} size={40} w={800} anchor="start">saaf kar denge?</Txt>
            </Bub>
          </Zoom>
          <Zoom s={q} cx={630} cy={705}>
            <circle cx={630} cy={705} r={42} fill={GOLD} stroke={INK} strokeWidth={6} />
            <Txt x={630} y={718} size={56} w={900} fill={INK}>?</Txt>
          </Zoom>
        </Screen>
        {/* messy notes pile, bottom right */}
        <Page cx={850} cy={1080} a={-9} />
        <Page cx={905} cy={1110} a={6} />
        <Page cx={870} cy={1150} a={3 + nudge}>
          <rect x={-95} y={-92} width={150 * hl} height={26} fill={GOLD} opacity={0.85} />
        </Page>
        <Ping x={870} y={1150} at={75} dur={15} r0={170} r1={200} color={GOLD} />
      </Zoom>
      <Lane lines={['Dost ne poocha']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 2: two bubble panels, Haan (tick) and Nahi (cross) ----------
export const FaiHaanNahiSplit: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const tk = pop(f, 15);
  const cr = pop(f, 87);
  const cq = squashStretch(f, 87, 30);
  const br = 1 + 0.008 * Math.sin((f / 30) * 2 * Math.PI / 1.6);
  return (
    <Stage>
      <Zoom s={hero} cx={540} cy={820}>
        {/* the two panels breathe a little on the holds */}
        <g transform={`translate(540 1000) scale(${br}) translate(-540 -1000)`}>
          <rect x={60} y={380} width={460} height={620} rx={60} fill={MINT} stroke={INK} strokeWidth={8} />
          <rect x={560} y={380} width={460} height={620} rx={60} fill="#fde2e2" stroke={INK} strokeWidth={8} />
          <Txt x={290} y={492} size={110} w={900} fill={INK}>Haan</Txt>
          <Txt x={790} y={492} size={110} w={900} fill={INK}>Nahi</Txt>
          {/* empty rings: the answers not given yet */}
          {f < 15 && <circle cx={290} cy={620} r={95} fill="none" stroke={GREEN} strokeWidth={10} strokeDasharray="18 14" />}
          {f < 87 && <circle cx={790} cy={620} r={95} fill="none" stroke={RED} strokeWidth={10} strokeDasharray="18 14" />}
          {/* green tick (0.49 s) */}
          <Zoom s={tk} cx={290} cy={620}>
            <circle cx={290} cy={620} r={95} fill={GREEN} stroke={INK} strokeWidth={8} />
            <path d="M246 624 L280 658 L336 580" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          </Zoom>
          <ImpactRing x={290} y={620} at={15} r={140} color={GREEN} />
          <Zoom s={tk} cx={290} cy={800}>
            <Txt x={290} y={800} size={72} w={800} fill={INK}>notes saaf</Txt>
          </Zoom>
          {/* red cross (2.90 s) with squash */}
          <Zoom sx={cr * cq.sx} sy={cr * cq.sy} cx={790} cy={620}>
            <circle cx={790} cy={620} r={95} fill={RED} stroke={INK} strokeWidth={8} />
            <path d="M742 568 L838 664 M838 568 L742 664" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" />
          </Zoom>
          <ImpactRing x={790} y={620} at={87} r={140} color={RED} />
          <Zoom s={cr} cx={790} cy={800}>
            <Txt x={790} y={800} size={60} w={800} fill={INK}>poori kitaab</Txt>
          </Zoom>
        </g>
      </Zoom>
      <Lane lines={['Kya karoge,', 'kya nahi']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 3: the AI draft page, the pencil checks it, Bolt (kit Robot) reacts ----------
export const FaiDraftCheck: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const kx = [0, 36, 54, 72, 100, 125];
  const pen = {
    x: interpolate(f, kx, [930, 820, 820, 820, 600, 600], {...clamp, easing: Easing.inOut(Easing.cubic)}),
    y: interpolate(f, kx, [880, 571, 641, 711, 790, 800], {...clamp, easing: Easing.inOut(Easing.cubic)}),
  };
  const mood = f < 18 ? 'think' : f < 114 ? 'calm' : 'happy';
  return (
    <Stage>
      <Zoom s={hero} cx={580} cy={830}>
        <rect x={200} y={300} width={760} height={1030} rx={36} fill="#fff" stroke={INK} strokeWidth={8} />
        <rect x={216} y={430} width={728} height={84} fill={TEAL} />
        <Txt x={580} y={490} size={56} w={800} fill="#fff">Pehla draft</Txt>
        {[[560, 620], [630, 560], [700, 620], [770, 400]].map(([y, w], i) => (
          <rect key={i} x={240} y={y} width={w} height={22} rx={11} fill={BAR} />
        ))}
        {/* ticks on lines 1 to 3 */}
        <Tick x={880} y={571} r={26} on={pop(f, 36)} />
        <Tick x={880} y={641} r={26} on={pop(f, 54)} />
        <Tick x={880} y={711} r={26} on={pop(f, 72)} />
        {/* red circle round line 4 (3.61 s) */}
        <ellipse cx={520} cy={781} rx={360} ry={60} fill="none" stroke={RED} strokeWidth={12} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - ease(f, 108, 120))} />
        <ImpactRing x={520} y={781} at={108} r={130} color={RED} />
        {/* pencil: no face, moves between the ticks */}
        <g transform={`translate(${pen.x} ${pen.y}) rotate(-40)`}>
          <rect x={-14} y={-150} width={28} height={140} rx={8} fill={TEAL} stroke={INK} strokeWidth={6} />
          <path d="M-14 -10 L14 -10 L0 22 Z" fill="#f2d6a2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {/* Bolt, bottom right of the page */}
        <Robot mood={mood} x={846} y={1290} s={1.2} />
        {f >= 114 && <Sparkle x={760} y={1020} at={114} s={48} />}
        {f >= 114 && <Sparkle x={930} y={1000} at={116} s={40} />}
      </Zoom>
      <Lane lines={['Pehle AI,', 'phir jaanch']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 4: the clock, the send arrow, the docked Dost tile ----------
export const FaiSendClock: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const minA = -60 + Math.min(f, 30) * 3 + Math.max(0, f - 30) * 0.6;
  const secA = Math.floor(f / 15) * 30;
  const T0 = 67;
  const T1 = 85;
  const pr = projectile({x0: 540, y0: 830, x1: 850, y1: 650, T: (T1 - T0) / 30, h: 180});
  const tau = Math.max(0, f - T0) / 30;
  const p0 = pr(tau);
  const p1 = pr(tau + 0.02);
  const ang = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
  const ticks = Array.from({length: 12}).map((_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return {x1: 540 + Math.sin(a) * 430, y1: 830 - Math.cos(a) * 430, x2: 540 + Math.sin(a) * 472, y2: 830 - Math.cos(a) * 472};
  });
  return (
    <Stage>
      <Zoom s={hero} cx={540} cy={830}>
        <circle cx={540} cy={830} r={490} fill="#fff" stroke={INK} strokeWidth={10} />
        {ticks.map((t, i) => <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
        <g transform={`rotate(${minA / 12 + 40} 540 830)`}><line x1={540} y1={830} x2={540} y2={620} stroke={INK} strokeWidth={28} strokeLinecap="round" /></g>
        <g transform={`rotate(${minA} 540 830)`}><line x1={540} y1={830} x2={540} y2={460} stroke={INK} strokeWidth={22} strokeLinecap="round" /></g>
        <g transform={`rotate(${secA} 540 830)`}><line x1={540} y1={900} x2={540} y2={440} stroke={RED} strokeWidth={6} strokeLinecap="round" /></g>
        <circle cx={540} cy={830} r={14} fill={INK} />
        {/* gold flash when the time is set (1.00 s) */}
        <Ping x={540} y={830} at={30} dur={12} r0={470} r1={560} color={GOLD} w={26} />
        {/* docked Dost tile, bubbles as bars, no words */}
        <rect x={700} y={420} width={320} height={410} rx={36} fill={PAPER} stroke={INK} strokeWidth={8} />
        <path d="M700 456 Q700 420 736 420 L984 420 Q1020 420 1020 456 L1020 500 L700 500 Z" fill={TEAL} />
        <circle cx={748} cy={462} r={22} fill="#fff" stroke={INK} strokeWidth={4} />
        <rect x={730} y={540} width={190} height={46} rx={23} fill={GREY} stroke={INK} strokeWidth={4} />
        <rect x={790} y={620} width={180} height={46} rx={23} fill={MINT} stroke={INK} strokeWidth={4} />
        <rect x={730} y={700} width={150} height={46} rx={23} fill={GREY} stroke={INK} strokeWidth={4} />
        {/* two ticks on the mint bubble at 2.95 s */}
        <Tick x={958} y={643} r={17} on={pop(f, 88)} />
        <Tick x={985} y={643} r={17} on={pop(f, 90)} />
        {/* teal arrow on a curved arc, 2.25 s to 2.85 s */}
        {f >= T0 && f < T1 && (
          <g transform={`translate(${p0.x} ${p0.y}) rotate(${ang})`}>
            <line x1={-70} y1={0} x2={28} y2={0} stroke={TEAL} strokeWidth={18} strokeLinecap="round" />
            <path d="M24 -30 L72 0 L24 30 Z" fill={TEAL} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
        )}
        <Poof x={850} y={650} at={T1} r={40} />
      </Zoom>
      <Lane lines={['Samay batao,', 'seedha bhejo']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 5: yellow poster block, reply bubble, a big thumbs-up ----------
export const FaiTrustThumbs: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const sq = squashStretch(f, 15, 30);
  const breath = 1 + 0.015 * Math.sin((f / 30) * 2 * Math.PI / 1.6);
  const ps = pop(f, 74);
  const wig = f >= 74 ? 4 * Math.sin((f - 74) / 5) * Math.min(1, (f - 74) / 12) : 0;
  return (
    <Stage>
      <Zoom s={hero} cx={540} cy={830}>
        <g transform={`translate(540 830) scale(${breath}) translate(-540 -830)`}>
          <rect x={60} y={330} width={960} height={1000} rx={50} fill={GOLD} stroke={INK} strokeWidth={10} />
        </g>
        {/* the other person's reply, squashes on "saaf jawab" (0.50 s) */}
        <Zoom sx={sq.sx} sy={sq.sy} cx={390} cy={500}>
          <Bub x={110} y={440} w={560} h={120} fill={GREY} side="l">
            <Txt x={140} y={514} size={56} w={800} anchor="start">Haan, theek hai</Txt>
          </Bub>
        </Zoom>
        {/* empty ring waits for "bharosa" (2.48 s) */}
        {f < 74 && <circle cx={760} cy={960} r={300} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="22 16" />}
        <ImpactRing x={760} y={960} at={74} r={260} color={INK} />
        <g transform={`translate(760 960) rotate(${wig}) scale(${0.9 * ps}) translate(-760 -960)`}>
          <g transform="translate(760 960)">
            <rect x={-150} y={-40} width={300} height={310} rx={80} fill="#fff" stroke={INK} strokeWidth={10} />
            <rect x={-150} y={-330} width={170} height={320} rx={84} fill="#fff" stroke={INK} strokeWidth={10} />
            <path d="M-20 40 L110 40 M-20 120 L110 120 M-20 200 L110 200" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
        </g>
        <Sparkle x={470} y={690} at={75} s={56} />
        <Sparkle x={930} y={640} at={77} s={46} />
        <Sparkle x={470} y={1180} at={78} s={46} />
      </Zoom>
      <Lane lines={['Saaf jawab, bharosa']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 6: the mint bubble lifts off the tile and morphs into a notebook note ----------
export const FaiNoteTransform: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const t = ease(f, 32, 50);
  const bob = (1 - t) * 6 * Math.sin((f / 30) * 2 * Math.PI / 1.2);
  const nx = lerp(600, 110, t);
  const ny = lerp(640, 350, t) + bob;
  const nw = lerp(400, 860, t);
  const nh = lerp(130, 980, t);
  const fill = hexMix(MINT, '#fff1a8', t);
  const title = [{w: 'Mera', x: 150}, {w: 'pehla', x: 372}, {w: 'jawab', x: 640}];
  return (
    <Stage>
      <Zoom s={hero} cx={540} cy={830}>
        {/* docked thread tile, bubbles as bars */}
        <rect x={640} y={430} width={320} height={570} rx={36} fill={PAPER} stroke={INK} strokeWidth={8} />
        <path d="M640 466 Q640 430 676 430 L924 430 Q960 430 960 466 L960 510 L640 510 Z" fill={TEAL} />
        <rect x={670} y={560} width={240} height={46} rx={23} fill={GREY} stroke={INK} strokeWidth={4} />
        <rect x={670} y={640} width={190} height={46} rx={23} fill={GREY} stroke={INK} strokeWidth={4} />
        <rect x={670} y={720} width={220} height={46} rx={23} fill={GREY} stroke={INK} strokeWidth={4} />
        {/* the bubble, then the note (same shape, rectangle interpolated) */}
        <rect x={nx} y={ny} width={nw} height={nh} rx={lerp(30, 44, t)} fill={fill} stroke={INK} strokeWidth={8} />
        {/* bubble text fades out (frames 26 to 38) while the note words fade in (34 to 46): the card is never blank.
            The words travel with the note (same start-to-end morph as the shape), so they stay on the paper. */}
        {f < 38 && <Txt x={nx + nw / 2} y={ny + nh / 2 + 14} size={40} w={800} fill={INK} o={1 - ease(f, 26, 38)}>Haan, notes saaf</Txt>}
        {title.map((w, i) => (
          <Txt key={w.w} x={lerp(nx + 40 + i * 110, w.x, t)} y={lerp(ny + 60, 520, t)} size={72} w={900} anchor="start" fill={INK} o={ease(f, 34 + i * 2, 46 + i * 2)}>{w.w}</Txt>
        ))}
        {/* pen draws three ruled lines (1.80 s to 2.40 s) */}
        {[600, 700, 800].map((y, k) => (
          <line key={k} x1={360} y1={y} x2={900} y2={y} stroke="#9aa5bd" strokeWidth={8} strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - ease(f, 54 + k * 8, 66 + k * 8))} />
        ))}
        <Tick x={880} y={1230} r={46} on={popAt(f, 75, false)} />
      </Zoom>
      <Lane lines={['Aaj hi likhkar', 'rakho']} s={popAt(f, 0, inst)} />
    </Stage>
  );
};

// ---------- line 7: one-minute ring around the tile, shared EndCard on top ----------
// The shared EndCard (visuals.tsx) sits in the top band, as on videos 20 and 18 (no narrator arm wave).
export const FaiMinuteRing: React.FC<P> = () => {
  const f = useCurrentFrame();
  const inst = React.useContext(InstantCtx);
  const hero = popAt(f, 0, inst);
  const R = 170;
  const C = 2 * Math.PI * R;
  const turn = Math.min(1, f / 33);
  const rise = easeOut(f, 57, 67) * 40;
  const bob = Math.sin((f / 30) * 2 * Math.PI / 1.0) * 5;
  const arrowS = pop(f, 57);
  return (
    <Stage html={<EndCard />}>
      <Zoom s={hero} cx={540} cy={1190}>
        <circle cx={540} cy={1190} r={R} fill="none" stroke="#f1e6c4" strokeWidth={40} />
        <circle cx={540} cy={1190} r={R} fill="none" stroke={GOLD} strokeWidth={40} strokeDasharray={`${C * turn} ${C}`} transform="rotate(-90 540 1190)" />
        {f >= 33 && <Tick x={540} y={1020} r={20} on={popAt(f, 33, false)} />}
        <g transform={`translate(0 ${-rise})`}>
          <rect x={440} y={1085} width={200} height={210} rx={28} fill={PAPER} stroke={INK} strokeWidth={8} />
          <path d="M440 1113 Q440 1085 468 1085 L612 1085 Q640 1085 640 1113 L640 1120 L440 1120 Z" fill={TEAL} />
          {[1128, 1154, 1180, 1206, 1232].map((y, i) => (
            <rect key={i} x={i % 2 === 0 ? 458 : 500} y={y} width={i % 2 === 0 ? 120 : 100} height={16} rx={8} fill={i % 2 === 0 ? GREY : MINT} stroke={INK} strokeWidth={3} />
          ))}
          <Tick x={612} y={1188} r={12} on={popAt(f, 72, false)} />
        </g>
        <g transform={`translate(664 ${1050 - rise + bob}) scale(${arrowS})`}>
          <path d="M0 -40 L30 -4 L12 -4 L12 30 L-12 30 L-12 -4 L-30 -4 Z" fill={GOLD} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        </g>
      </Zoom>
      {/* no gold tag box here: the shared EndCard carries "Roz 1 minute. Kal se behtar." (chip y 795 to 895) */}
    </Stage>
  );
};

export const FIRSTTASK_V2_CARDS: Record<string, React.FC<P>> = {
  fai_chat_banner: FaiChatBanner,
  fai_question_plan: FaiQuestionPlan,
  fai_haan_nahi_split: FaiHaanNahiSplit,
  fai_draft_check: FaiDraftCheck,
  fai_send_clock: FaiSendClock,
  fai_trust_thumbs: FaiTrustThumbs,
  fai_note_transform: FaiNoteTransform,
  fai_minute_ring: FaiMinuteRing,
};
