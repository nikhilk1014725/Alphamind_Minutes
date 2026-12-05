// Thumbnail for the Ravana Leela film (film-r-ravana-end). 1280x720, 1 frame.
// Two high-CTR YouTube thumbnail variants:
//   Variant A: Epic Duel (Rama with bow facing towering 10-headed Ravana across fiery battlefield)
//   Variant B: Split Clash (Close-up of Ravana's ten raging heads vs Sri Rama's divine calm)
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Figure, pose} from './Figure';
import type {PoseData} from './Figure';
import {CAST} from './Cast';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs} from './Set';
import {ThemeBackdrop} from './Theme';
import type {ThemeId} from './Theme';

const DEV = THUMB_DEV; // bundled Mukta ExtraBold, see thumbFont.ts
const LAT = "'Helvetica Neue',Arial,sans-serif";

// Hero poses tailored for 16:9 thumbnail readability:
// Rama drawing/holding bow resolutely facing Ravana
export const RAMA_HERO: PoseData = {
  ...pose('point'),
  hipR: -16, knR: 12, torso: 4, head: -4,
  shR: -82, elR: -10, handR: 'point',
  shL: 36, elL: -60, handL: 'fist',
};

// Ravana towering in full ten-headed fury, holding sword aloft
export const RAVANA_HERO: PoseData = {
  ...pose('angry'),
  hipR: -18, knR: 20, torso: 10, head: 2,
  shR: -70, elR: -30, handR: 'fist',
  shL: 28, elL: -45, handL: 'fist',
};

// Close-up face variants
export const RAMA_CLOSE: PoseData = {...pose('proud'), torso: 4, head: -2};
export const RAVANA_CLOSE: PoseData = {...pose('angry'), torso: 12, head: 2};

const ramaCast = CAST.rama.c;
const ravanaCast = CAST.ravana.c;

const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={`url(#glow_${c.replace('#','')})`} style={{mixBlendMode: 'screen'}} />
    <defs>
      <radialGradient id={`glow_${c.replace('#','')}`}>
        <stop offset="0%" stopColor={c} stopOpacity={0.95} />
        <stop offset="100%" stopColor={c} stopOpacity={0} />
      </radialGradient>
    </defs>
  </g>
);

const Rays: React.FC<{x: number; y: number; c: string; o: number}> = ({x, y, c, o}) => (
  <g opacity={o} style={{mixBlendMode: 'screen'}}>
    {Array.from({length: 18}, (_, i) => (
      <path
        key={i}
        d={`M ${x} ${y} L ${x + Math.cos((i / 18) * Math.PI * 2 - 0.04) * 2200} ${y + Math.sin((i / 18) * Math.PI * 2 - 0.04) * 2200} L ${x + Math.cos((i / 18) * Math.PI * 2 + 0.04) * 2200} ${y + Math.sin((i / 18) * Math.PI * 2 + 0.04) * 2200} Z`}
        fill={c}
        opacity={0.55}
      />
    ))}
  </g>
);

const BigText: React.FC<{y: number; size: number; text: string; subText?: string; x?: number}> = ({
  y, size, text, subText, x = 960
}) => (
  <g>
    {/* Deep drop shadow for maximum phone feed contrast */}
    <text x={x + 10} y={y + 12} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#000" opacity={0.9} stroke="#000" strokeWidth={32} strokeLinejoin="round">
      {text}
    </text>
    {/* Glowing outline & golden fill */}
    <text x={x} y={y} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#ffe484" stroke="#4a0808" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke">
      {text}
    </text>
    {subText && (
      <g>
        <text x={x + 4} y={y + size * 0.42 + 4} textAnchor="middle" fontFamily={LAT} fontWeight={900} fontSize={size * 0.28} letterSpacing={size * 0.08} fill="#000" opacity={0.8} stroke="#000" strokeWidth={16} strokeLinejoin="round">
          {subText}
        </text>
        <text x={x} y={y + size * 0.42} textAnchor="middle" fontFamily={LAT} fontWeight={900} fontSize={size * 0.28} letterSpacing={size * 0.08} fill="#ffffff" stroke="#1a0404" strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">
          {subText}
        </text>
      </g>
    )}
  </g>
);

const Finish: React.FC = () => (
  <g pointerEvents="none">
    <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.88} />
    <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.32} />
    {/* Keep the bottom-right corner dark for the YouTube timestamp chip */}
    <defs>
      <radialGradient id="yt-chip-dark" cx="100%" cy="100%" r="35%">
        <stop offset="0%" stopColor="#000000" stopOpacity={0.85} />
        <stop offset="100%" stopColor="#000000" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#yt-chip-dark)" />
  </g>
);

const Frame: React.FC<{children: React.ReactNode}> = ({children}) => {
  useThumbFont();
  return (
  <AbsoluteFill style={{background: '#0a0302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
    <svg width={1280} height={720} viewBox="0 0 1920 1080">
      {children}
    </svg>
  </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Variant A: Epic Duel (Full Stage Clash)
export const RavLeelaThumbA: React.FC = () => {
  const S_RAMA = 1.85;
  const S_RAV = 1.95;
  const G = 1520;
  return (
    <Frame>
      <ThemeBackdrop theme={'war' as ThemeId} t={0} id="rta" />

      {/* Solar aura on Rama's side */}
      <Rays x={380} y={620} c="#ffcc66" o={0.28} />
      <Glow x={480} y={680} r={650} c="#ffb833" o={0.85} />

      {/* Fiery demonic conflagration behind Ravana */}
      <Glow x={1480} y={620} r={720} c="#ff2a00" o={0.75} />
      <Glow x={1320} y={480} r={480} c="#ff6a00" o={0.6} />

      {/* Sri Rama stage-left, facing right */}
      <g transform={`translate(480 ${G}) scale(${S_RAMA})`}>
        <Figure c={ramaCast} p={RAMA_HERO} t={60} mood="angry" strings={false} />
      </g>

      {/* Ravana stage-right, facing left (mirrored) */}
      <g transform={`translate(1440 ${G}) scale(${-S_RAV} ${S_RAV})`}>
        <Figure c={ravanaCast} p={RAVANA_HERO} t={60} mood="angry" strings={false} />
      </g>

      <Finish />

      {/* Hero Title in Center */}
      <BigText y={270} size={250} text="आख़िरी दिन" subText="HOW RAVANA REALLY FELL" />

      {/* Name Badges */}
      <g>
        <rect x={60} y={40} width={340} height={90} rx={12} fill="#0d1b2a" opacity={0.88} stroke="#ffcc00" strokeWidth={4} />
        <text x={230} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={62} fill="#ffea88">श्री राम</text>

        <rect x={1520} y={40} width={340} height={90} rx={12} fill="#240000" opacity={0.88} stroke="#ff4422" strokeWidth={4} />
        <text x={1690} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={62} fill="#ff9977">रावण</text>
      </g>
    </Frame>
  );
};

// ---------------------------------------------------------------- Variant B: Split Clash (Close-up Confrontation)
export const RavLeelaThumbB: React.FC<{text?: string; sub?: string | null; textY?: number; textSize?: number; badge?: number}> = ({text = 'रावण का अंत', sub = 'THE FINAL BATTLE', textY = 980, textSize = 230, badge = 1}) => {
  const S = 3.1;
  const headY = 560;
  const G = headY + 506 * S;
  return (
    <Frame>
      <defs>
        <clipPath id="rtb-l">
          <polygon points="0,0 1060,0 860,1080 0,1080" />
        </clipPath>
        <clipPath id="rtb-r">
          <polygon points="1060,0 1920,0 1920,1080 860,1080" />
        </clipPath>
      </defs>

      {/* Left side: Ravana's raging 10 heads in flames */}
      <g clipPath="url(#rtb-l)">
        <ThemeBackdrop theme={'war' as ThemeId} t={0} id="rtbl" />
        <Glow x={500} y={540} r={650} c="#ff2200" o={0.85} />
        <g transform={`translate(460 ${G - 40}) scale(${S})`}>
          <Figure c={ravanaCast} p={RAVANA_CLOSE} t={60} mood="angry" strings={false} />
        </g>
      </g>

      {/* Right side: Sri Rama radiating divine solar power */}
      <g clipPath="url(#rtb-r)">
        <ThemeBackdrop theme={'divine' as ThemeId} t={0} id="rtbr" />
        <Rays x={1440} y={520} c="#ffe28a" o={0.32} />
        <Glow x={1440} y={540} r={640} c="#ffb833" o={0.92} />
        <g transform={`translate(1480 ${G}) scale(${-S} ${S})`}>
          <Figure c={ramaCast} p={RAMA_CLOSE} t={60} mood="angry" strings={false} />
        </g>
      </g>

      {/* Split seam line */}
      <line x1={1060} y1={0} x2={860} y2={1080} stroke="#ffe484" strokeWidth={12} />

      <Finish />

      {/* Bottom Dramatic Headline */}
      <BigText y={textY} size={textSize} text={text} subText={sub ?? undefined} x={960} />

      {/* Name Badges */}
      <g>
        <g transform={`translate(40 40) scale(${badge}) translate(-40 -40)`}>
        <rect x={40} y={40} width={330} height={96} rx={12} fill="#1a0000" opacity={0.88} stroke="#ff3b20" strokeWidth={5} />
        <text x={205} y={110} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={68} fill="#ff8866">रावण</text>
        </g>

        <g transform={`translate(1880 40) scale(${badge}) translate(-1880 -40)`}>
        <rect x={1550} y={40} width={330} height={96} rx={12} fill="#0d1b2a" opacity={0.88} stroke="#ffe27a" strokeWidth={5} />
        <text x={1715} y={110} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={68} fill="#ffea88">श्री राम</text>
        </g>
      </g>
    </Frame>
  );
};
