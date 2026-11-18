// "Leela" puppet-theatre sets, stage and effects (2026-11-18). Drawn from scratch.
import React from 'react';
import {random} from 'remotion';
import {INK, GOLD, GOLD_D} from './Puppet';

export const W = 1920, H = 1080;

export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="lz-sky" cx="50%" cy="42%" r="75%">
      <stop offset="0%" stopColor="#c99355" />
      <stop offset="45%" stopColor="#8a5a31" />
      <stop offset="100%" stopColor="#2b170b" />
    </radialGradient>
    <radialGradient id="lz-vig" cx="50%" cy="48%" r="72%">
      <stop offset="55%" stopColor="#000" stopOpacity={0} />
      <stop offset="100%" stopColor="#120804" stopOpacity={0.85} />
    </radialGradient>
    <radialGradient id="lz-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ffd98a" stopOpacity={0.75} />
      <stop offset="60%" stopColor="#ffb85c" stopOpacity={0.18} />
      <stop offset="100%" stopColor="#ffb85c" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="lz-curtain" x1="0" x2="1">
      <stop offset="0%" stopColor="#5e0d12" />
      <stop offset="50%" stopColor="#9c1c22" />
      <stop offset="100%" stopColor="#5e0d12" />
    </linearGradient>
    <linearGradient id="lz-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#5a3a20" />
      <stop offset="100%" stopColor="#2a170b" />
    </linearGradient>
    <filter id="lz-paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} />
      <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.05  0 0 0 0.22 0" />
    </filter>
    <filter id="lz-back" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="14" result="b" />
      <feFlood floodColor="#ffcf73" floodOpacity="0.75" />
      <feComposite in2="b" operator="in" result="g" />
      <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <linearGradient id="lz-ray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#ffe2a0" stopOpacity={0.9} />
      <stop offset="100%" stopColor="#ffe2a0" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="lz-spot" cx="47%" cy="44%" r="55%">
      <stop offset="30%" stopColor="#120804" stopOpacity={0} />
      <stop offset="100%" stopColor="#120804" stopOpacity={0.9} />
    </radialGradient>
    <filter id="lz-soft"><feGaussianBlur stdDeviation="3" /></filter>
  </defs>
);

// Hanging cloud prop on a string, scalloped, with dotted ornament.
export const Cloud: React.FC<{x: number; y: number; s?: number; t: number; ph?: number}> = ({x, y, s = 1, t, ph = 0}) => {
  const sway = Math.sin(t / 40 + ph) * 3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <line x1={-50} y1={-40} x2={-50} y2={-900} stroke="#f6e3b8" strokeWidth={1.2} opacity={0.35} />
      <line x1={60} y1={-40} x2={60} y2={-900} stroke="#f6e3b8" strokeWidth={1.2} opacity={0.35} />
      <path d="M -130 40 Q -150 -10 -100 -20 Q -95 -70 -40 -62 Q -10 -105 40 -70 Q 95 -80 100 -26 Q 150 -16 130 40 Z" fill="#4a3a3e" stroke={INK} strokeWidth={4} />
      <path d="M -100 18 Q -70 -18 -40 16 Q -10 -22 22 16 Q 54 -20 90 18" fill="none" stroke="#c9a46a" strokeWidth={3} />
      {Array.from({length: 11}, (_, i) => <circle key={i} cx={-100 + i * 20} cy={30} r={3} fill="#e8c88a" />)}
      <path d="M -60 -30 q 20 -20 40 0 M 0 -40 q 20 -20 40 0" fill="none" stroke="#c9a46a" strokeWidth={2.5} />
    </g>
  );
};

// Dotted sun / moon disc prop on a string.
export const SunProp: React.FC<{x: number; y: number; r?: number; t: number; dim?: number}> = ({x, y, r = 70, t, dim = 0}) => (
  <g transform={`translate(${x} ${y})`} opacity={1 - dim * 0.5}>
    <line x1={0} y1={-r} x2={0} y2={-900} stroke="#f6e3b8" strokeWidth={1.2} opacity={0.35} />
    <circle r={r * 2.6} fill="url(#lz-glow)" />
    <g transform={`rotate(${t * 0.2})`}>
      {Array.from({length: 16}, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5})`} d={`M ${-10} ${-r - 2} L 0 ${-r - 30} L 10 ${-r - 2} Z`} fill={i % 2 ? '#e9a23b' : GOLD} stroke={INK} strokeWidth={3} />
      ))}
    </g>
    <circle r={r} fill="#f3c766" stroke={INK} strokeWidth={4} />
    <circle r={r * 0.72} fill="none" stroke={GOLD_D} strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" />
    <circle r={r * 0.42} fill="#f8dc8c" stroke={GOLD_D} strokeWidth={3} />
  </g>
);

// Golden line-art city of Lanka on a hill.
export const Lanka: React.FC<{t: number; x?: number; y?: number; s?: number}> = ({t, x = 0, y = 0, s = 1}) => {
  const towers = Array.from({length: 17}, (_, i) => {
    const r = random(`tw${i}`);
    return {x: -520 + i * 62 + r * 20, h: 150 + random(`th${i}`) * 230 - Math.abs(i - 8) * 14, w: 40 + r * 22};
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -760 120 Q -420 -40 0 -30 Q 420 -40 760 120 Z" fill="#3c2414" stroke="#8a6232" strokeWidth={3} />
      {towers.map((tw, i) => (
        <g key={i} transform={`translate(${tw.x} ${-10 - Math.abs(i - 8) * 4})`}>
          <path d={`M ${-tw.w / 2} 0 L ${-tw.w / 2} ${-tw.h * 0.55} Q ${-tw.w * 0.45} ${-tw.h * 0.9} 0 ${-tw.h} Q ${tw.w * 0.45} ${-tw.h * 0.9} ${tw.w / 2} ${-tw.h * 0.55} L ${tw.w / 2} 0`}
            fill="rgba(255,206,110,0.10)" stroke="#e7b75a" strokeWidth={2.5} />
          {Array.from({length: Math.floor(tw.h / 30)}, (_, k) => (
            <line key={k} x1={-tw.w / 2 + 4} x2={tw.w / 2 - 4} y1={-k * 30 - 14} y2={-k * 30 - 14} stroke="#e7b75a" strokeWidth={1.5} strokeDasharray="3 5" opacity={0.8} />
          ))}
          <circle cx={0} cy={-tw.h - 8} r={4} fill="#ffd27a" opacity={0.6 + 0.4 * Math.sin(t / 9 + i)} />
          <line x1={0} y1={-tw.h} x2={0} y2={-tw.h - 22} stroke="#e7b75a" strokeWidth={2} />
          <path d={`M 0 ${-tw.h - 22} l 16 5 l -16 5`} fill="#c2372b" />
        </g>
      ))}
    </g>
  );
};

export const Hills: React.FC<{y: number; c: string; seed: string; amp?: number; line?: string}> = ({y, c, seed, amp = 70, line = '#8a6232'}) => {
  let d = `M -200 ${H + 200} L -200 ${y}`;
  for (let i = 0; i <= 12; i++) {
    const x = -200 + i * 200;
    const yy = y - random(`${seed}${i}`) * amp;
    d += ` Q ${x + 100} ${yy - amp * 0.6} ${x + 200} ${yy}`;
  }
  d += ` L ${W + 400} ${H + 200} Z`;
  return <path d={d} fill={c} stroke={line} strokeWidth={3} />;
};

export const Fire: React.FC<{x: number; y: number; s?: number; t: number; ph?: number}> = ({x, y, s = 1, t, ph = 0}) => {
  const f = Math.sin(t / 3 + ph) * 0.12 + Math.sin(t / 1.7 + ph * 2) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + f)})`}>
      <circle cy={-20} r={60} fill="url(#lz-glow)" opacity={0.8} />
      <path d="M -26 0 Q -34 -30 -10 -50 Q -14 -30 0 -26 Q -4 -60 18 -76 Q 14 -44 30 -30 Q 36 -10 26 0 Z" fill="#e8562a" stroke={INK} strokeWidth={3} />
      <path d="M -12 0 Q -16 -18 -2 -30 Q 0 -16 10 -14 Q 16 -6 12 0 Z" fill={GOLD} />
    </g>
  );
};

export const Flag: React.FC<{x: number; y: number; t: number; s?: number; ph?: number}> = ({x, y, t, s = 1, ph = 0}) => {
  const w = Math.sin(t / 8 + ph) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-220} stroke="#5a3a1c" strokeWidth={6} />
      <path d={`M 0 -220 Q 40 ${-214 + w} 80 ${-206 - w} L 66 -186 Q 40 ${-176 + w} 0 -180 Z`} fill="#b8302a" stroke={INK} strokeWidth={3} />
    </g>
  );
};

export const Spear: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-180} stroke="#5a3a1c" strokeWidth={5} />
    <path d="M -8 -180 L 0 -214 L 8 -180 Z" fill="#cfc6b0" stroke={INK} strokeWidth={2.5} />
  </g>
);

export const Wheel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(-14) scale(${s} ${s * 0.92})`}>
    <circle r={70} fill="none" stroke="#6a4420" strokeWidth={12} />
    <circle r={70} fill="none" stroke={INK} strokeWidth={2} />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={0} x2={70 * Math.cos(i * Math.PI / 4)} y2={70 * Math.sin(i * Math.PI / 4)} stroke="#6a4420" strokeWidth={6} />)}
    <circle r={14} fill={GOLD} stroke={INK} strokeWidth={3} />
  </g>
);

export const Ground: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-400} y={y} width={W + 800} height={H} fill="url(#lz-ground)" />
    <line x1={-400} x2={W + 400} y1={y} y2={y} stroke="#b88a4a" strokeWidth={3} />
    <line x1={-400} x2={W + 400} y1={y + 14} y2={y + 14} stroke="#b88a4a" strokeWidth={2} strokeDasharray="2 14" strokeLinecap="round" />
  </g>
);

export const Dust: React.FC<{t: number; n?: number}> = ({t, n = 70}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const x = (random(`dx${i}`) * W + t * (0.3 + random(`dv${i}`) * 0.6)) % W;
      const y = (random(`dy${i}`) * H - t * (0.2 + random(`dw${i}`) * 0.5) + H * 4) % H;
      const r = 1.5 + random(`dr${i}`) * 4;
      const o = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t / 20 + i));
      return <circle key={i} cx={x} cy={y} r={r} fill="#fff1cf" opacity={o * (r > 4 ? 0.5 : 1)} filter={r > 4.2 ? 'url(#lz-soft)' : undefined} />;
    })}
  </g>
);

// Proscenium stage with curtains. open: 0 closed .. 1 fully open.
export const Stage: React.FC<{open: number; t: number; brand?: number}> = ({open, t, brand = 0}) => {
  const cw = W / 2 + 40;
  const off = open * (cw - 120);
  const folds = (x0: number) => Array.from({length: 9}, (_, i) => (
    <path key={i} d={`M ${x0 + i * (cw / 9) + 20} 150 Q ${x0 + i * (cw / 9) + 30 + Math.sin(t / 25 + i) * 4} 600 ${x0 + i * (cw / 9) + 18} ${H}`} stroke="#4a080c" strokeWidth={14} fill="none" opacity={0.55} />
  ));
  return (
    <g>
      {/* curtains */}
      <g transform={`translate(${-off} 0)`}>
        <rect x={-40} y={120} width={cw} height={H} fill="url(#lz-curtain)" />
        {folds(-40)}
        <rect x={cw - 64} y={120} width={24} height={H} fill={GOLD_D} />
      </g>
      <g transform={`translate(${off} 0)`}>
        <rect x={W / 2} y={120} width={cw} height={H} fill="url(#lz-curtain)" />
        {folds(W / 2)}
        <rect x={W / 2} y={120} width={24} height={H} fill={GOLD_D} />
      </g>
      {/* brand on closed curtain */}
      {brand > 0 && (
        <g opacity={brand}>
          <text x={W / 2} y={520} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={78} letterSpacing={10} fill="#f6d68a" stroke="#4a080c" strokeWidth={1}>ALPHAMIND MINUTES</text>
          <text x={W / 2} y={620} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={56} fill="#f6d68a">पूरी कथा, बहुत जल्द</text>
          <path d={`M ${W / 2 - 220} 560 L ${W / 2 + 220} 560`} stroke="#f6d68a" strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
        </g>
      )}
      {/* pelmet: scalloped valance with tassels */}
      <rect x={0} y={0} width={W} height={130} fill="#3b1a0c" />
      <path d={Array.from({length: 16}, (_, i) => `${i === 0 ? 'M 0 120' : ''} Q ${i * 120 + 60} 210 ${i * 120 + 120} 120`).join(' ') + ` L ${W} 0 L 0 0 Z`} fill="url(#lz-curtain)" stroke={GOLD_D} strokeWidth={5} />
      {Array.from({length: 16}, (_, i) => (
        <g key={i} transform={`translate(${i * 120 + 120} 124) rotate(${Math.sin(t / 30 + i) * 3})`}>
          <line x1={0} y1={0} x2={0} y2={26} stroke={GOLD} strokeWidth={3} />
          <path d="M -8 26 L 8 26 L 4 52 L -4 52 Z" fill={GOLD} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={24 + i * 48} cy={40} r={5} fill={GOLD} opacity={0.8} />)}
      {/* pillars */}
      {[0, W - 110].map((x, k) => (
        <g key={k} transform={`translate(${x} 0)`}>
          <rect x={0} y={0} width={110} height={H} fill="#e9dcc0" stroke={INK} strokeWidth={4} />
          {[16, 38, 60, 82].map((xx) => <line key={xx} x1={xx + 6} x2={xx + 6} y1={110} y2={H - 110} stroke="#bba982" strokeWidth={5} />)}
          <rect x={-10} y={90} width={130} height={36} fill="#c94a35" stroke={INK} strokeWidth={4} />
          <rect x={-10} y={H - 126} width={130} height={36} fill="#c94a35" stroke={INK} strokeWidth={4} />
          <rect x={-16} y={H - 90} width={142} height={90} fill="#d9c9a6" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* footlights: row of small diyas */}
      <rect x={0} y={H - 60} width={W} height={60} fill="#2a1408" />
      {Array.from({length: 22}, (_, i) => {
        const x = 150 + i * 77;
        const fl = 0.85 + 0.15 * Math.sin(t / 3 + i * 1.7);
        return (
          <g key={i} transform={`translate(${x} ${H - 34})`}>
            <circle cy={-14} r={34} fill="url(#lz-glow)" opacity={0.7 * fl} />
            <path d="M -16 0 Q 0 14 16 0 Z" fill="#b5652a" stroke={INK} strokeWidth={2} />
            <path d={`M 0 ${-2} Q -6 -10 0 ${-18 * fl} Q 6 -10 0 -2 Z`} fill="#ffcf5a" />
          </g>
        );
      })}
    </g>
  );
};

// English subtitle, small-caps serif, key word in gold.
export const Sub: React.FC<{text: string; key2?: string; o: number; bottom?: number; size?: number; pad?: number}> = ({text, key2, o, bottom = 74, size = 46, pad = 0}) => {
  const parts = key2 ? text.split(new RegExp(`(${key2})`, 'i')) : [text];
  return (
    <div style={{position: 'absolute', left: pad, right: pad, bottom, textAlign: 'center', opacity: o, fontFamily: 'Baskerville, Georgia, serif', fontVariant: 'small-caps', fontSize: size, letterSpacing: 1.5, color: '#fbf1dc', textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 0 2px #000'}}>
      {parts.map((p, i) => <span key={i} style={key2 && p.toLowerCase() === key2.toLowerCase() ? {color: '#ffc95a'} : undefined}>{p}</span>)}
    </div>
  );
};

// Orb inset (Maya grammar 2026-11-18): a glowing circle that shows a vision (future/curse), a memory (past/gift),
// a wish, or a medallion of an earlier promise, next to the present scene. Children are drawn in orb-local
// coordinates centred on (0,0) and clipped to the circle. tint: 'vision' (red) | 'memory' (sepia) | 'dream' (blue-gold).
export const Orb: React.FC<{x: number; y: number; r: number; open: number; t: number; tint?: 'vision' | 'memory' | 'dream'; id: string; children?: React.ReactNode}> = ({x, y, r, open, t, tint = 'memory', id, children}) => {
  if (open <= 0) return null;
  const col = tint === 'vision' ? ['#e8562a', '#7a1a0a'] : tint === 'dream' ? ['#cfe0ff', '#4a5a9a'] : ['#f0d9a0', '#7a5a30'];
  const rr = r * Math.min(1, open);
  return (
    <g transform={`translate(${x} ${y})`} opacity={Math.min(1, open * 1.5)}>
      <defs>
        <clipPath id={`orb-${id}`}><circle r={rr} /></clipPath>
        <radialGradient id={`orbg-${id}`}><stop offset="0%" stopColor={col[0]} stopOpacity={0.9} /><stop offset="100%" stopColor={col[1]} stopOpacity={0.95} /></radialGradient>
      </defs>
      <circle r={rr * 1.6} fill="url(#lz-glow)" opacity={0.8} />
      <circle r={rr} fill={`url(#orbg-${id})`} />
      <g clipPath={`url(#orb-${id})`}>{children}</g>
      <circle r={rr} fill="none" stroke={GOLD} strokeWidth={4} />
      <circle r={rr + 10} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="2 9" transform={`rotate(${t * 0.5})`} />
      {tint === 'memory' && <circle r={rr} fill="#7a5a30" opacity={0.18} />}
    </g>
  );
};
