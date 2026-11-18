// Mood themes for Leela scenes (owner 2026-11-18): the background follows what the script is about.
// war = dark, dramatic, ember-red; love = soft dawn pink and gold; talk = warm, calm court light;
// divine = glowing gold and blue; grief = cool blue night with mist; forest = green calm day; night = indigo with stars.
import React from 'react';
import {random} from 'remotion';
import {INK, GOLD} from './Figure';

export type ThemeId = 'war' | 'love' | 'talk' | 'divine' | 'grief' | 'forest' | 'night';

export const THEMES: Record<ThemeId, {label: string; sky: [string, string, string]; hill: [string, string]; ground: [string, string]; ray: string; rayO: number; glow: string; vig: number; disc: 'sun' | 'moon' | 'blood' | 'halo' | 'none'; fx: 'embers' | 'petals' | 'dust' | 'sparkle' | 'mist' | 'leaves' | 'stars'}> = {
  war: {label: 'War / fight: dark, dramatic', sky: ['#7a2a18', '#3a120c', '#0e0504'], hill: ['#2a0f0a', '#1a0806'], ground: ['#2a120a', '#0e0504'], ray: '#ff6a3a', rayO: 0.16, glow: '#ff7a3a', vig: 0.95, disc: 'blood', fx: 'embers'},
  love: {label: 'Love / tenderness: soft dawn', sky: ['#ffd9c2', '#f2a6a0', '#9a5a6a'], hill: ['#c98a8a', '#a86a74'], ground: ['#b8787a', '#7a4a54'], ray: '#fff0d8', rayO: 0.32, glow: '#ffe0c0', vig: 0.55, disc: 'sun', fx: 'petals'},
  talk: {label: 'Discussion / court: warm, calm', sky: ['#d9a868', '#9a6a3a', '#3a2412'], hill: ['#6a4426', '#4a2e18'], ground: ['#6a4426', '#2a170b'], ray: '#ffe2a0', rayO: 0.22, glow: '#ffd98a', vig: 0.75, disc: 'none', fx: 'dust'},
  divine: {label: 'Divine / blessing: glowing', sky: ['#fff2c4', '#f2c46a', '#4a3a7a'], hill: ['#8a6aa8', '#5a4a8a'], ground: ['#6a5a9a', '#2a2050'], ray: '#fff6d8', rayO: 0.4, glow: '#fff2b0', vig: 0.5, disc: 'halo', fx: 'sparkle'},
  grief: {label: 'Grief / loss: cool, quiet', sky: ['#7a8aa8', '#3a4a6a', '#0e1424'], hill: ['#2a3450', '#1a2238'], ground: ['#24304a', '#0e1424'], ray: '#c8d8ff', rayO: 0.12, glow: '#b8c8f0', vig: 0.9, disc: 'moon', fx: 'mist'},
  forest: {label: 'Forest / journey: green, gentle', sky: ['#e8e0a8', '#9ab07a', '#2a3a1a'], hill: ['#4a6a3a', '#2f4a26'], ground: ['#4a5a2a', '#1f2a10'], ray: '#fff6c8', rayO: 0.28, glow: '#fff2b0', vig: 0.65, disc: 'sun', fx: 'leaves'},
  night: {label: 'Night / mystery: indigo, stars', sky: ['#3a3a7a', '#1a1a4a', '#06061a'], hill: ['#14143a', '#0a0a26'], ground: ['#14143a', '#06061a'], ray: '#c8c8ff', rayO: 0.1, glow: '#d8d8ff', vig: 0.85, disc: 'moon', fx: 'stars'},
};

const FX: React.FC<{k: (typeof THEMES)[ThemeId]['fx']; t: number; w: number; h: number; id: string}> = ({k, t, w, h, id}) => {
  const n = k === 'stars' ? 60 : 40;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const r1 = random(`${id}a${i}`), r2 = random(`${id}b${i}`), r3 = random(`${id}c${i}`);
        if (k === 'stars') { const tw = 0.4 + 0.6 * Math.abs(Math.sin(t / 15 + i)); return <circle key={i} cx={r1 * w} cy={r2 * h * 0.6} r={1 + r3 * 2.5} fill="#fff" opacity={tw} />; }
        if (k === 'embers') { const y = (h - ((t * (1 + r3 * 2) + r2 * h) % h)); const x = r1 * w + Math.sin(t / 10 + i) * 20; return <circle key={i} cx={x} cy={y} r={1.5 + r3 * 3} fill={r3 > 0.5 ? '#ffb24a' : '#ff5a2a'} opacity={0.5 + 0.5 * Math.sin(t / 5 + i)} />; }
        if (k === 'petals') { const y = ((t * (0.6 + r3) + r2 * h) % h); const x = r1 * w + Math.sin(t / 18 + i) * 30; return <ellipse key={i} cx={x} cy={y} rx={7} ry={4} fill={r3 > 0.5 ? '#f7a8b8' : '#fff0f4'} opacity={0.85} transform={`rotate(${t * 2 + i * 40} ${x} ${y})`} />; }
        if (k === 'leaves') { const y = ((t * (0.5 + r3) + r2 * h) % h); const x = r1 * w + Math.sin(t / 20 + i) * 40; return <path key={i} d={`M ${x} ${y} q 8 -8 16 0 q -8 8 -16 0 Z`} fill={r3 > 0.5 ? '#9ab84a' : '#e0c04a'} opacity={0.8} transform={`rotate(${t + i * 30} ${x} ${y})`} />; }
        if (k === 'sparkle') { const o = Math.max(0, Math.sin(t / 8 + i * 1.7)); const x = r1 * w, y = r2 * h * 0.85; return <path key={i} d={`M ${x} ${y - 8} L ${x + 2} ${y - 2} L ${x + 8} ${y} L ${x + 2} ${y + 2} L ${x} ${y + 8} L ${x - 2} ${y + 2} L ${x - 8} ${y} L ${x - 2} ${y - 2} Z`} fill="#fff6c8" opacity={o} />; }
        if (k === 'mist') { const x = ((r1 * w + t * (0.3 + r3 * 0.5)) % (w + 300)) - 150; return i < 10 ? <ellipse key={i} cx={x} cy={h * (0.6 + r2 * 0.35)} rx={220 + r3 * 160} ry={30 + r3 * 20} fill="#c8d4f0" opacity={0.08 + r3 * 0.06} /> : null; }
        const x = (r1 * w + t * (0.2 + r3 * 0.4)) % w, y = (r2 * h - t * 0.2 + h * 4) % h;
        return <circle key={i} cx={x} cy={y} r={1.5 + r3 * 3} fill="#fff1cf" opacity={0.35} />;
      })}
    </g>
  );
};

// Full backdrop for one panel: sky, light disc, hills, ground, rays, particles, vignette.
export const ThemeBackdrop: React.FC<{theme: ThemeId; t: number; w?: number; h?: number; groundY?: number; id?: string}> = ({theme, t, w = 1920, h = 1080, groundY, id = 'bd'}) => {
  const T = THEMES[theme];
  const gy = groundY ?? h * 0.82;
  const gid = `${id}-${theme}`;
  let hill = `M -40 ${h} L -40 ${gy - 60}`;
  for (let i = 0; i <= 8; i++) hill += ` Q ${(i + 0.5) * w / 8} ${gy - 60 - random(`${gid}h${i}`) * 110} ${(i + 1) * w / 8} ${gy - 50 - random(`${gid}k${i}`) * 50}`;
  hill += ` L ${w + 40} ${h} Z`;
  return (
    <g>
      <defs>
        <radialGradient id={`${gid}-sky`} cx="50%" cy="38%" r="80%"><stop offset="0%" stopColor={T.sky[0]} /><stop offset="50%" stopColor={T.sky[1]} /><stop offset="100%" stopColor={T.sky[2]} /></radialGradient>
        <linearGradient id={`${gid}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.ground[0]} /><stop offset="100%" stopColor={T.ground[1]} /></linearGradient>
        <radialGradient id={`${gid}-glow`}><stop offset="0%" stopColor={T.glow} stopOpacity={0.8} /><stop offset="100%" stopColor={T.glow} stopOpacity={0} /></radialGradient>
        <linearGradient id={`${gid}-ray`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.ray} stopOpacity={0.9} /><stop offset="100%" stopColor={T.ray} stopOpacity={0} /></linearGradient>
        <radialGradient id={`${gid}-vig`} cx="50%" cy="48%" r="72%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#080402" stopOpacity={T.vig} /></radialGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${gid}-sky)`} />
      {T.disc !== 'none' && (
        <g transform={`translate(${w * 0.72} ${h * 0.24})`}>
          <circle r={h * 0.22} fill={`url(#${gid}-glow)`} />
          {T.disc === 'halo' && <g transform={`rotate(${t * 0.3})`}>{Array.from({length: 24}, (_, i) => <line key={i} transform={`rotate(${i * 15})`} x1={0} y1={-h * 0.09} x2={0} y2={-h * 0.15} stroke="#fff6d8" strokeWidth={3} opacity={0.7} />)}</g>}
          <circle r={h * 0.07} fill={T.disc === 'blood' ? '#e8562a' : T.disc === 'moon' ? '#eef0f8' : '#fff2c4'} stroke={INK} strokeWidth={3} />
          {T.disc === 'moon' && <circle cx={h * 0.025} cy={-h * 0.012} r={h * 0.06} fill={T.sky[1]} opacity={0.35} />}
          <circle r={h * 0.05} fill="none" stroke={T.disc === 'blood' ? '#7a1a0a' : GOLD} strokeWidth={2} strokeDasharray="2 7" />
        </g>
      )}
      <path d={hill} fill={T.hill[0]} stroke={T.hill[1]} strokeWidth={3} opacity={0.95} />
      <rect x={0} y={gy} width={w} height={h - gy} fill={`url(#${gid}-gr)`} />
      <line x1={0} x2={w} y1={gy} y2={gy} stroke={T.glow} strokeOpacity={0.5} strokeWidth={2} />
      <g style={{mixBlendMode: 'screen'}} opacity={T.rayO}>
        {[0.25, 0.5, 0.75].map((k, i) => <path key={i} d={`M ${w * k - 40} 0 L ${w * k + 40} 0 L ${w * k + 220} ${h} L ${w * k - 220} ${h} Z`} fill={`url(#${gid}-ray)`} />)}
      </g>
      <FX k={T.fx} t={t} w={w} h={h} id={gid} />
      <rect width={w} height={h} fill={`url(#${gid}-vig)`} />
    </g>
  );
};
