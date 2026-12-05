// Thumbnail for Ram Setu film (film-r-ram-setu). 1280x720, 1 frame.
// Two high-CTR YouTube thumbnail variants:
//   Variant A: "तीन दिन की विनती" (Why Ram Prayed 3 Days to the Sea)
//              Sri Rama's divine resolve facing Samudra (Lord of the Ocean) rising from the waves
//   Variant B: "राम सेतु" (100 YOJANA BRIDGE)
//              Sri Rama and Nala on the grand causeway spanning 100 yojanas toward Lanka
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, pose, INK, GOLD, GOLD_D, RED} from './Figure';
import type {PoseData} from './Figure';
import {CAST} from './Cast';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs} from './Set';
import {ThemeBackdrop} from './Theme';
import type {ThemeId} from './Theme';

const DEV = THUMB_DEV; // bundled Mukta ExtraBold, see thumbFont.ts
const LAT = "'Helvetica Neue',Arial,sans-serif";

export const RAMA_THUMB: PoseData = {
  ...pose('point'),
  hipR: -16, knR: 12, torso: 4, head: -2,
  shR: -82, elR: -10, handR: 'point',
  shL: 36, elL: -60, handL: 'fist',
};

export const RAMA_PRAY: PoseData = {
  ...pose('fold'),
  hipR: -10, knR: 8, torso: 2, head: -2,
};

export const SAMUDRA_THUMB: PoseData = {
  ...pose('bless'),
  hipR: -12, knR: 14, torso: 4, head: 0,
  shR: -70, elR: -30, handR: 'bless',
  shL: 32, elL: -40, handL: 'hold',
};

export const NALA_THUMB: PoseData = {
  ...pose('hold'),
  hipR: -14, knR: 16, torso: 6, head: 2,
};

const ramaCast = CAST.rama.c;
const samudraCast = CAST.samudra.c;
const nalaCast = CAST.nala.c;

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
        opacity={0.5}
      />
    ))}
  </g>
);

const BigText: React.FC<{y: number; size: number; text: string; subText?: string; x?: number}> = ({
  y, size, text, subText, x = 960
}) => (
  <g>
    {/* Deep drop shadow for maximum mobile phone contrast */}
    <text x={x + 10} y={y + 12} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#000" opacity={0.9} stroke="#000" strokeWidth={32} strokeLinejoin="round">
      {text}
    </text>
    {/* Glowing outline & golden fill */}
    <text x={x} y={y} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#ffe484" stroke="#2a1408" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke">
      {text}
    </text>
    {subText && (
      <g>
        <text x={x + 4} y={y + size * 0.40 + 4} textAnchor="middle" fontFamily={LAT} fontWeight={900} fontSize={size * 0.28} letterSpacing={size * 0.08} fill="#000" opacity={0.8} stroke="#000" strokeWidth={16} strokeLinejoin="round">
          {subText}
        </text>
        <text x={x} y={y + size * 0.40} textAnchor="middle" fontFamily={LAT} fontWeight={900} fontSize={size * 0.28} letterSpacing={size * 0.08} fill="#ffffff" stroke="#0e2338" strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">
          {subText}
        </text>
      </g>
    )}
  </g>
);

const Finish: React.FC = () => (
  <g pointerEvents="none">
    <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.85} />
    <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.3} />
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
  <AbsoluteFill style={{background: '#040b14'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
    <svg width={1280} height={720} viewBox="0 0 1920 1080">
      {children}
    </svg>
  </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Variant A: तीन दिन की विनती (The Confrontation & Prayer)
export type ThumbTextProps = {text?: string; sub?: string | null; textY?: number; textSize?: number; badge?: number};
export const RamSetuThumbA: React.FC<ThumbTextProps> = ({text = 'तीन दिन की विनती', sub = 'WHY RAM PRAYED TO THE SEA', textY = 260, textSize = 240, badge = 1}) => {
  const S_RAMA = 1.85;
  const S_SAMUDRA = 1.95;
  const G = 1520;
  return (
    <Frame>
      <ThemeBackdrop theme={'divine' as ThemeId} t={0} id="rsta" />

      {/* Ocean Water Layer on bottom half */}
      <rect x={0} y={640} width={1920} height={440} fill="#0a233d" opacity={0.85} />
      {Array.from({length: 5}, (_, i) => {
        const wy = 680 + i * 75;
        return (
          <path
            key={i}
            d={`M 0 ${wy} Q 480 ${wy - 18} 960 ${wy} Q 1440 ${wy + 18} 1920 ${wy}`}
            fill="none"
            stroke="#215c8f"
            strokeWidth={10}
            opacity={0.65 - i * 0.08}
          />
        );
      })}

      {/* Solar aura on Rama's side */}
      <Rays x={380} y={620} c="#ffcc66" o={0.32} />
      <Glow x={480} y={680} r={650} c="#ffb833" o={0.85} />

      {/* Ocean mystique glow behind Samudra */}
      <Glow x={1480} y={600} r={720} c="#0088cc" o={0.75} />
      <Glow x={1320} y={480} r={500} c="#38bdf8" o={0.6} />

      {/* Sri Rama stage-left, facing right */}
      <g transform={`translate(480 ${G}) scale(${S_RAMA})`}>
        <Figure c={ramaCast} p={RAMA_THUMB} t={60} mood="calm" strings={false} />
      </g>

      {/* Samudra Dev stage-right, rising from the sea, facing left (mirrored) */}
      <g transform={`translate(1440 ${G - 40}) scale(${-S_SAMUDRA} ${S_SAMUDRA})`}>
        <Figure c={samudraCast} p={SAMUDRA_THUMB} t={60} mood="calm" strings={false} />
      </g>

      <Finish />

      {/* Hero Title in Center */}
      <BigText y={textY} size={textSize} text={text} subText={sub ?? undefined} />

      {/* Character Name Badges */}
      <g>
        <g transform={`translate(60 40) scale(${badge}) translate(-60 -40)`}>
        <rect x={60} y={40} width={340} height={90} rx={12} fill="#0d1b2a" opacity={0.9} stroke="#ffcc00" strokeWidth={4} />
        <text x={230} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={62} fill="#ffea88">श्री राम</text>
        </g>

        <g transform={`translate(1860 40) scale(${badge}) translate(-1860 -40)`}>
        <rect x={1520} y={40} width={340} height={90} rx={12} fill="#06223d" opacity={0.9} stroke="#38bdf8" strokeWidth={4} />
        <text x={1690} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={60} fill="#93e0ff">समुद्र देव</text>
        </g>
      </g>
    </Frame>
  );
};

// ---------------------------------------------------------------- Variant B: राम सेतु (100-Yojana Causeway Construction)
export const RamSetuThumbB: React.FC = () => {
  const S_RAMA = 1.75;
  const S_NALA = 1.65;
  const G = 1530;
  return (
    <Frame>
      <ThemeBackdrop theme={'forest' as ThemeId} t={0} id="rstb" />

      {/* Ocean Water Layer */}
      <rect x={0} y={540} width={1920} height={540} fill="#0a233d" />
      {Array.from({length: 6}, (_, i) => {
        const wy = 580 + i * 80;
        return (
          <path
            key={i}
            d={`M 0 ${wy} Q 480 ${wy - 18} 960 ${wy} Q 1440 ${wy + 18} 1920 ${wy}`}
            fill="none"
            stroke="#215c8f"
            strokeWidth={10}
            opacity={0.65 - i * 0.08}
          />
        );
      })}

      {/* 100-Yojana Causeway perspective */}
      <polygon
        points="780,560 1140,560 1840,1080 80,1080"
        fill="#b38a5b"
        stroke={INK}
        strokeWidth={7}
      />
      {Array.from({length: 12}, (_, i) => {
        const py = 560 + i * 44 + ((i * i) * 1.4);
        const wLeft = 780 + (80 - 780) * (i / 11);
        const wRight = 1140 + (1840 - 1140) * (i / 11);
        return (
          <g key={i}>
            <line x1={wLeft} y1={py} x2={wRight} y2={py} stroke="#6e4f30" strokeWidth={4} />
            <rect x={wLeft - 24} y={py - 16} width={36} height={28} rx={6} fill="#85613d" stroke={INK} strokeWidth={3} />
            <rect x={wRight - 12} y={py - 16} width={36} height={28} rx={6} fill="#85613d" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}

      {/* Distant Mount Suvela & Golden Towers of Lanka */}
      <g transform="translate(960 550)">
        <polygon points="-120,10 -30,-80 40,-40 110,10" fill="#2d1d33" stroke={INK} strokeWidth={4} />
        <polygon points="-15,-40 -5,-75 5,-75 15,-40" fill={GOLD_D} stroke={INK} strokeWidth={2} />
        <polygon points="20,-30 28,-60 36,-60 44,-30" fill={GOLD_D} stroke={INK} strokeWidth={2} />
      </g>

      {/* Divine Solar Rays */}
      <Rays x={960} y={480} c="#ffe28a" o={0.35} />
      <Glow x={960} y={500} r={600} c="#ffb833" o={0.7} />

      {/* Sri Rama on Shore pointing towards Lanka */}
      <g transform={`translate(380 ${G}) scale(${S_RAMA})`}>
        <Figure c={ramaCast} p={RAMA_THUMB} t={60} mood="proud" strings={false} />
      </g>

      {/* Nala on Shore placing boulders */}
      <g transform={`translate(1520 ${G}) scale(${-S_NALA} ${S_NALA})`}>
        <Figure c={nalaCast} p={NALA_THUMB} t={60} mood="calm" strings={false} />
      </g>

      <Finish />

      {/* Hero Headline */}
      <BigText y={260} size={270} text="राम सेतु" subText="100 YOJANA BRIDGE" />

      {/* Badges */}
      <g>
        <rect x={60} y={40} width={340} height={90} rx={12} fill="#0d1b2a" opacity={0.9} stroke="#ffcc00" strokeWidth={4} />
        <text x={230} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={62} fill="#ffea88">श्री राम</text>

        <rect x={1520} y={40} width={340} height={90} rx={12} fill="#3a1c06" opacity={0.9} stroke="#ff9933" strokeWidth={4} />
        <text x={1690} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={60} fill="#ffc27a">नल शिल्पी</text>
      </g>
    </Frame>
  );
};
