// "Show, don't just say": the example card that illustrates each line.
// Every card pops in, then animates its own idea (a count, a fill, a reveal)
// across the line's duration `dur` (frames).
import React from 'react';
import {InstantCtx} from './vkit';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

import {MoreExample} from './visuals2';

export type Show = {
  kind: string; count?: number; label?: string; from?: number; to?: number; suffix?: string; text?: string;
  items?: string[]; highlight?: number; fail?: boolean; launch?: boolean; sub?: string;
  castFront?: boolean;   // draw the cast in front of the card (tall hero cards: the narrator stands over them)
  castWave?: boolean;    // the narrator raises an arm and waves on this line (default: only on the endcard kind)
  castH?: number;        // narrator height in px on this line (default 500); shrink when the shared EndCard chip sits over his head
};

export const GOLD = '#FFD400';
export const INK = '#14182a';
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export const Card: React.FC<{children: React.ReactNode; tint?: string}> = ({children, tint = '#ffffff'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 13, stiffness: 160}});
  const rot = interpolate(s, [0, 1], [-4, 0]);
  return (
    <div style={{
      // 900x620 design space shown at 87% so it sits in y 230-770, clear of heads.
      position: 'absolute', left: 90, top: 190, width: 900, height: 620,
      transform: `scale(${s * 0.87}) rotate(${rot}deg)`, borderRadius: 44, background: tint,
      boxShadow: '0 30px 60px #0005, 0 0 0 8px #ffffff55', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif', color: INK,
    }}>{children}</div>
  );
};

export const progress = (f: number, dur: number, start = 6) =>
  interpolate(f, [start, Math.max(start + 1, dur * 0.8)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

export const Icon: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <circle cx={0} cy={-14} r={9} />
    <path d="M-13 12 Q -13 -4 0 -4 Q 13 -4 13 12 Z" />
  </g>
);

const Followers: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const n = interpolate(progress(f, dur, 4), [0, 1], [0, 1000000]);
  const cross = interpolate(f, [dur * 0.55, dur * 0.75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Card tint="#f3f0ff">
      <svg width={900} height={620}>
        <rect x={300} y={40} width={300} height={540} rx={40} fill={INK} />
        <rect x={318} y={80} width={264} height={460} rx={20} fill="#fff" />
        <circle cx={450} cy={190} r={60} fill="#c68863" />
        <text x={450} y={320} textAnchor="middle" fontSize={44} fontWeight={800}>{Math.round(n).toLocaleString('en-IN')}</text>
        <text x={450} y={370} textAnchor="middle" fontSize={30} fill="#666">followers</text>
        <rect x={350} y={410} width={200} height={60} rx={30} fill="#e63946" />
        <text x={450} y={450} textAnchor="middle" fontSize={28} fill="#fff" fontWeight={700}>Follow</text>
        <g stroke="#e63946" strokeWidth={26} strokeLinecap="round" opacity={cross}>
          <line x1={220} y1={80} x2={220 + 460 * cross} y2={80 + 460 * cross} />
          <line x1={680} y1={80} x2={680 - 460 * cross} y2={80 + 460 * cross} />
        </g>
      </svg>
    </Card>
  );
};

const People: React.FC<{dur: number; count: number}> = ({dur, count}) => {
  const f = useCurrentFrame();
  const shown = Math.round(progress(f, dur) * count);
  const cols = 40;
  return (
    <Card tint="#eafaf1">
      <svg width={900} height={620}>
        {Array.from({length: count}).map((_, i) => (
          <Icon key={i} x={45 + (i % cols) * 20.5} y={60 + Math.floor(i / cols) * 22} s={0.62} c={i < shown ? '#2a9d8f' : '#d5e8df'} />
        ))}
        <rect x={290} y={500} width={320} height={96} rx={48} fill={INK} />
        <text x={450} y={566} textAnchor="middle" fontSize={56} fontWeight={900} fill={GOLD}>{shown} log</text>
      </svg>
    </Card>
  );
};

const Coin: React.FC<{dur: number; label: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  return (
    <Card tint="#fff8e1">
      <svg width={900} height={620}>
        {[0, 1, 2].map((k) => {
          const t = interpolate(f - k * 8, [6, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const x = 180 + k * 270;
          return (
            <g key={k}>
              <Icon x={x} y={430} s={4} c="#457b9d" />
              <g transform={`translate(${x} ${interpolate(t, [0, 1], [380, 150])})`} opacity={t}>
                <circle r={62} fill={GOLD} stroke="#e0a800" strokeWidth={8} />
                <text y={18} textAnchor="middle" fontSize={56} fontWeight={900} fill="#8a5a00">₹</text>
              </g>
            </g>
          );
        })}
        <text x={450} y={580} textAnchor="middle" fontSize={50} fontWeight={800}>{label}</text>
      </svg>
    </Card>
  );
};

const Counter: React.FC<{dur: number; from: number; to: number; suffix?: string}> = ({dur, from, to, suffix}) => {
  const f = useCurrentFrame();
  const v = interpolate(progress(f, dur, 3), [0, 1], [from, to]);
  const bounce = 1 + Math.max(0, Math.sin((f - dur * 0.8) / 3)) * 0.06 * (f > dur * 0.8 ? 1 : 0);
  return (
    <Card tint={INK}>
      <div style={{textAlign: 'center', transform: `scale(${bounce})`}}>
        <div style={{fontSize: 150, fontWeight: 900, color: GOLD, letterSpacing: -4}}>{inr(v)}</div>
        <div style={{fontSize: 56, color: '#fff', fontWeight: 700}}>{suffix}</div>
      </div>
    </Card>
  );
};

const Calendar: React.FC<{dur: number; to: number}> = ({dur, to}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur * 0.75, 3);
  const months = Math.round(p * 12);
  const stamp = spring({frame: f - Math.round(dur * 0.7), fps: 30, config: {damping: 9}});
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return (
    <Card tint="#f1faee">
      <svg width={900} height={620}>
        {names.map((m, i) => (
          <g key={m} transform={`translate(${60 + (i % 6) * 135} ${50 + Math.floor(i / 6) * 150})`}>
            <rect width={115} height={125} rx={16} fill={i < months ? '#2a9d8f' : '#dde7e3'} />
            <text x={57} y={72} textAnchor="middle" fontSize={30} fontWeight={800} fill={i < months ? '#fff' : '#7a8a84'}>{m}</text>
          </g>
        ))}
        <text x={450} y={440} textAnchor="middle" fontSize={84} fontWeight={900}>{inr(p * to)}</text>
        <g transform={`translate(450 535) scale(${stamp}) rotate(-6)`}>
          <rect x={-230} y={-52} width={460} height={96} rx={18} fill="#e63946" />
          <text y={18} textAnchor="middle" fontSize={56} fontWeight={900} fill="#fff">≈ ₹1 crore</text>
        </g>
      </svg>
    </Card>
  );
};

const Crowd: React.FC<{dur: number; label?: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  const grow = progress(f, dur, 0);
  return (
    <Card tint="#2d2150">
      <svg width={900} height={620}>
        {Array.from({length: Math.round(30 + grow * 170)}).map((_, i) => (
          <Icon key={i} x={(i * 53) % 880 + 10} y={600 - Math.floor(i / 17) * 40} s={1.6} c={['#7b5cc4', '#9d84d8', '#5b3a8c'][i % 3]} />
        ))}
        {(label ?? 'Sabko khush karna?') !== '' && <text x={450} y={120} textAnchor="middle" fontSize={64} fontWeight={900} fill="#fff">{label ?? 'Sabko khush karna?'}</text>}
      </svg>
    </Card>
  );
};

const Spotlight: React.FC<{dur: number; label?: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  const p = progress(f, dur, 4);
  return (
    <Card tint="#1b1340">
      <svg width={900} height={620}>
        {Array.from({length: 120}).map((_, i) => (
          <Icon key={i} x={(i * 61) % 880 + 10} y={590 - Math.floor(i / 15) * 44} s={1.5} c="#3a2d66" />
        ))}
        <polygon points={`420,0 480,0 ${450 + 190 * p},560 ${450 - 190 * p},560`} fill="#fff6c2" opacity={0.35 * p} />
        {[-2, -1, 0, 1, 2].map((k) => <Icon key={k} x={450 + k * 62} y={520} s={2.4} c={p > 0.3 ? GOLD : '#3a2d66'} />)}
        {(label ?? 'Chhota group') !== '' && <text x={450} y={100} textAnchor="middle" fontSize={60} fontWeight={900} fill={GOLD} opacity={p}>{label ?? 'Chhota group'}</text>}
      </svg>
    </Card>
  );
};

const Magnifier: React.FC<{dur: number; label?: string}> = ({dur, label}) => {
  const f = useCurrentFrame();
  const x = interpolate(progress(f, dur, 2), [0, 1], [200, 600]);
  return (
    <Card tint="#e8f4fd">
      <svg width={900} height={620}>
        {[0, 1, 2, 3, 4].map((k) => <Icon key={k} x={130 + k * 160} y={430} s={4} c={Math.abs(130 + k * 160 - x) < 90 ? '#e76f51' : '#9db4c0'} />)}
        <g transform={`translate(${x} 330)`}>
          <circle r={110} fill="#ffffff55" stroke={INK} strokeWidth={18} />
          <rect x={70} y={70} width={30} height={130} rx={14} fill={INK} transform="rotate(-45 85 135)" />
        </g>
        <g transform={`translate(${x} 130)`}>
          <rect x={-130} y={-50} width={260} height={90} rx={45} fill="#e76f51" />
          {(label ?? 'Problem?') !== '' && <text y={12} textAnchor="middle" fontSize={44} fontWeight={800} fill="#fff">{label ?? 'Problem?'}</text>}
        </g>
      </svg>
    </Card>
  );
};

const Solved: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const fix = spring({frame: f - Math.round(dur * 0.35), fps: 30, config: {damping: 10}});
  return (
    <Card tint="#ecfdf3">
      <svg width={900} height={620}>
        <g opacity={1 - fix}>
          <circle cx={450} cy={260} r={150} fill="#e76f51" />
          <text x={450} y={300} textAnchor="middle" fontSize={140} fontWeight={900} fill="#fff">!</text>
        </g>
        <g transform={`translate(450 260) scale(${fix})`}>
          <circle r={150} fill="#2a9d8f" />
          <path d="M-70 0 L -20 55 L 80 -60" stroke="#fff" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x={450} y={530} textAnchor="middle" fontSize={56} fontWeight={900} opacity={fix}>Har mahine ₹ 😊</text>
      </svg>
    </Card>
  );
};

const Paper: React.FC<{dur: number; text: string}> = ({dur, text}) => {
  const f = useCurrentFrame();
  const chars = Math.round(progress(f, dur, 8) * text.length);
  return (
    <Card tint="#fdf6e3">
      <div style={{width: 760, padding: 40, fontFamily: 'Bradley Hand, Noteworthy, Marker Felt, cursive', fontSize: 70, lineHeight: 1.25, color: '#1d3557', borderLeft: '6px solid #e63946'}}>
        {text.slice(0, chars)}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>✎</span>
      </div>
    </Card>
  );
};

export const EndCard: React.FC<{nameColor?: string}> = ({nameColor = INK}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = React.useContext(InstantCtx);
  const s = instant ? 1 : spring({frame: f, fps, config: {damping: 12}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', transform: `scale(${s})`,
      fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif'}}>
      <div style={{fontSize: 110, fontWeight: 900, color: nameColor, letterSpacing: -2}}>AlphaMind</div>
      <div style={{fontSize: 110, fontWeight: 900, color: '#fff', WebkitTextStroke: `6px ${INK}`}}>Minutes</div>
      <div style={{marginTop: 30, display: 'inline-block', padding: '18px 44px', borderRadius: 60, background: '#e63946', color: '#fff', fontSize: 52, fontWeight: 800}}>Subscribe 🔔</div>
      {/* end tag line: sits in the normal flow under Subscribe, so it can never overlap the pill, the title or the captions */}
      <div style={{marginTop: 28, display: 'inline-block', maxWidth: 940, padding: '14px 36px', borderRadius: 40, background: '#14182ae6', color: GOLD, fontSize: 60, fontWeight: 900, letterSpacing: -1, lineHeight: 1.2}}>Roz 1 minute. Kal se behtar.</div>
    </div>
  );
};

export const Example: React.FC<{show: Show; dur: number}> = ({show, dur}) => {
  switch (show.kind) {
    case 'followers': return <Followers dur={dur} />;
    case 'people': return <People dur={dur} count={show.count ?? 100} />;
    case 'coin': return <Coin dur={dur} label={show.label ?? ''} />;
    case 'counter': return <Counter dur={dur} from={show.from ?? 0} to={show.to ?? 0} suffix={show.suffix} />;
    case 'calendar': return <Calendar dur={dur} to={show.to ?? 0} />;
    case 'crowd': return <Crowd dur={dur} label={show.label} />;
    case 'spotlight': return <Spotlight dur={dur} label={show.label} />;
    case 'magnifier': return <Magnifier dur={dur} label={show.label} />;
    case 'solved': return <Solved dur={dur} />;
    case 'paper': return <Paper dur={dur} text={show.text ?? ''} />;
    case 'endcard': return <EndCard />;
    case 'none': return null;
    default: return <MoreExample show={show} dur={dur} />;
  }
};
