// Thumbnail for the Vibhishana Leela film (2026-11-18). 1280x720, one frame. Two variants (A: the brief, B: split-frame faces).
// Drawn on the Leela rig. No change to Figure.tsx / Cast.tsx; the two poses below are built here from existing pose data.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, pose} from './Figure';
import type {PoseData} from './Figure';
import {CAST} from './Cast';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs} from './Set';
import {ThemeBackdrop} from './Theme';
import type {ThemeId} from './Theme';

const DEV = THUMB_DEV; // bundled Mukta ExtraBold, see thumbFont.ts
const LAT = "'Helvetica Neue',Arial,sans-serif";

// Ravana accusing: right arm straight out at shoulder height (finger on the clash), torso leaning forward, weight on the back leg
// (hipL 3 / knL 0, straight), front knee bent. Same numbers as the existing 'angry' + 'point' poses; physics audit in the report.
export const RAV_ACCUSE: PoseData = {...pose('point'), hipR: -18, knR: 18, torso: 10, head: 0, shR: -92, elR: -8, handR: 'point', shL: 30, elL: -40, handL: 'fist'};
// Ravana (close-up, B): fist forward and raised, jaw thrust out.
export const RAV_RAGE: PoseData = {...pose('angry'), torso: 12, head: 2};
// Vibhishana: existing 'fold' (namaste), a touch more upright. Calm.
export const VIB_NAMASTE: PoseData = {...pose('fold'), head: 4};

const rav = {...CAST.ravana.c, itemR: 'none' as const};
const vib = CAST.vibhishana.c;

const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill="url(#vt-glow)" style={{mixBlendMode: 'screen'}} /><defs><radialGradient id="vt-glow"><stop offset="0%" stopColor={c} stopOpacity={0.95} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs></g>
);

const Rays: React.FC<{x: number; y: number; c: string; o: number}> = ({x, y, c, o}) => (
  <g opacity={o} style={{mixBlendMode: 'screen'}}>
    {Array.from({length: 16}, (_, i) => <path key={i} d={`M ${x} ${y} L ${x + Math.cos((i / 16) * Math.PI * 2 - 0.05) * 1900} ${y + Math.sin((i / 16) * Math.PI * 2 - 0.05) * 1900} L ${x + Math.cos((i / 16) * Math.PI * 2 + 0.05) * 1900} ${y + Math.sin((i / 16) * Math.PI * 2 + 0.05) * 1900} Z`} fill={c} opacity={0.5} />)}
  </g>
);

const BigText: React.FC<{y: number; size: number; x?: number; text?: string}> = ({y, size, x = 960, text = 'कलंक कौन?'}) => (
  <g>
    <text x={x + 8} y={y + 10} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#000" opacity={0.7} stroke="#000" strokeWidth={26} strokeLinejoin="round">{text}</text>
    <text x={x} y={y} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#ffe27a" stroke="#3a0a0a" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  </g>
);

const SmallText: React.FC<{y: number; size: number; x?: number; text: string}> = ({y, size, x = 960, text}) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={LAT} fontWeight={900} fontSize={size} letterSpacing={size * 0.12} fill="#fff4dc" stroke="#000" strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  </g>
);

const Finish: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.85} />
    <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.3} />
    {/* keep the bottom-right (YouTube timestamp) calm and dark */}
    <defs><radialGradient id="vt-br" cx="100%" cy="100%" r="30%"><stop offset="0%" stopColor="#000" stopOpacity={0.75} /><stop offset="100%" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#vt-br)" />
  </g>
);

const Frame: React.FC<{children: React.ReactNode}> = ({children}) => {
  useThumbFont();
  return (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
    <svg width={1280} height={720} viewBox="0 0 1920 1080">{children}</svg>
  </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- A: Ravana accuses, Vibhishana's joined hands
export const VibLeelaThumbA: React.FC<{text?: string; sub?: string | null; textY?: number; textSize?: number}> = ({text = 'कलंक कौन?', sub = 'WHO WAS THE STAIN?', textY = 290, textSize = 290}) => {
  const S = 1.7, G = 1500;
  return (
    <Frame>
      <ThemeBackdrop theme={'war' as ThemeId} t={0} id="vta" />
      <rect x={1080} y={0} width={700} height={500} fill="#2a0c08" opacity={0.0} />
      <Rays x={960} y={640} c="#ffb55c" o={0.16} />
      <Glow x={1130} y={700} r={560} c="#ffc66a" o={0.9} />
      {/* Ravana left, faces right (rig default) */}
      <g transform={`translate(560 ${G}) scale(${S})`}><Figure c={rav} p={RAV_ACCUSE} t={60} mood="angry" strings={false} /></g>
      {/* Vibhishana right, faces left (mirrored) */}
      <g transform={`translate(1400 ${G}) scale(${-S} ${S})`}><Figure c={vib} p={VIB_NAMASTE} t={60} mood="calm" strings={false} /></g>
      <Finish />
      <BigText y={textY} size={textSize} text={text} />
      {sub ? <SmallText y={textY + 100} size={64} text={sub} /> : null}
    </Frame>
  );
};

// ---------------------------------------------------------------- B: split frame, the two faces
export const VibLeelaThumbB: React.FC<{text?: string; textX?: number; textSize?: number; badge?: number}> = ({text = 'कलंक कौन?', textX = 900, textSize = 250, badge = 1}) => {
  const S = 3.0;
  const headY = 560, G = headY + 506 * S;
  return (
    <Frame>
      <defs>
        <clipPath id="vtb-l"><polygon points="0,0 1040,0 880,1080 0,1080" /></clipPath>
        <clipPath id="vtb-r"><polygon points="1040,0 1920,0 1920,1080 880,1080" /></clipPath>
      </defs>
      <g clipPath="url(#vtb-l)">
        <ThemeBackdrop theme={'war' as ThemeId} t={0} id="vtbl" />
        <Glow x={480} y={560} r={620} c="#ff6a3a" o={0.75} />
        <g transform={`translate(430 ${G}) scale(${S})`}><Figure c={rav} p={RAV_RAGE} t={60} mood="angry" strings={false} /></g>
      </g>
      <g clipPath="url(#vtb-r)">
        <ThemeBackdrop theme={'divine' as ThemeId} t={0} id="vtbr" />
        <Rays x={1460} y={520} c="#fff0b0" o={0.2} />
        <Glow x={1470} y={540} r={620} c="#ffe08a" o={0.95} />
        <g transform={`translate(1520 ${G}) scale(${-S} ${S})`}><Figure c={vib} p={VIB_NAMASTE} t={60} mood="calm" strings={false} /></g>
      </g>
      {/* split seam */}
      <line x1={1040} y1={0} x2={880} y2={1080} stroke="#fff4dc" strokeWidth={10} />
      <Finish />
      <BigText y={1000} size={textSize} x={textX} text={text} />
      <g>
        <g transform={`translate(40 34) scale(${badge}) translate(-40 -34)`}>
        <rect x={40} y={34} width={330} height={96} rx={10} fill="#1a0505" opacity={0.85} stroke="#ff7a4a" strokeWidth={5} />
        <text x={205} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={72} fill="#ffb59a">रावण</text>
        </g>
        <g transform={`translate(1380 34) scale(${badge}) translate(-1380 -34)`}>
        <rect x={1180} y={34} width={400} height={96} rx={10} fill="#1a1205" opacity={0.85} stroke="#ffe27a" strokeWidth={5} />
        <text x={1380} y={104} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={72} fill="#ffe9a0">विभीषण</text>
        </g>
      </g>
    </Frame>
  );
};
