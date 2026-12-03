// Thumbnail for Ravana's Curses film (film-r-ravana-curses). 1280x720, 1 frame.
// High-contrast face-off: Sita calm on the left vs Ravana raging on the right, 2-4 bold Hinglish words.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, pose} from './Figure';
import type {PoseData} from './Figure';
import {CAST} from './Cast';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs} from './Set';
import {ThemeBackdrop} from './Theme';
import type {ThemeId} from './Theme';

const DEV = THUMB_DEV;
const SITA_CLOSE: PoseData = {...pose('fold'), torso: -4, head: 2};
const RAV_CLOSE: PoseData = {...pose('angry'), torso: 12, head: 2};

const sita = CAST.sita.c;
const rav = {...CAST.ravana.c, itemR: 'none' as const};

const Glow: React.FC<{id: string; x: number; y: number; r: number; c: string; o?: number}> = ({id, x, y, r, c, o = 1}) => (
  <g opacity={o}>
    <defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={0.95} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} style={{mixBlendMode: 'screen'}} />
  </g>
);

const BigText: React.FC<{x: number; y: number; size: number; text: string}> = ({x, y, size, text}) => (
  <g>
    <text x={x + 10} y={y + 12} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#000" opacity={0.85} stroke="#000" strokeWidth={30} strokeLinejoin="round">{text}</text>
    <text x={x} y={y} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={size} fill="#ffe27a" stroke="#3a0a0a" strokeWidth={16} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  </g>
);

export const RavanaCursesThumb: React.FC<{text?: string}> = ({text = '4 SHRAAP = PINJRA'}) => {
  useThumbFont();
  const S = 3.0;
  const headY = 600;
  const GY = headY + 506 * S;
  return (
    <AbsoluteFill style={{background: '#050302'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
      <svg width={1280} height={720} viewBox="0 0 1920 1080">
        <defs>
          <clipPath id="rct-l"><polygon points="0,0 1080,0 900,1080 0,1080" /></clipPath>
          <clipPath id="rct-r"><polygon points="1080,0 1920,0 1920,1080 900,1080" /></clipPath>
        </defs>
        <g clipPath="url(#rct-l)">
          <ThemeBackdrop theme={'night' as ThemeId} t={0} id="rctl" />
          <Glow id="rct-gl" x={520} y={560} r={660} c="#ffb04a" o={0.85} />
          <g transform={`translate(470 ${GY}) scale(${S})`}><Figure c={sita} p={SITA_CLOSE} t={60} mood="calm" strings={false} /></g>
        </g>
        <g clipPath="url(#rct-r)">
          <ThemeBackdrop theme={'war' as ThemeId} t={0} id="rctr" />
          <Glow id="rct-gr" x={1480} y={540} r={640} c="#ff3a1a" o={0.88} />
          <g transform={`translate(1500 ${GY}) scale(${-S} ${S})`}><Figure c={rav} p={RAV_CLOSE} t={60} mood="angry" strings={false} /></g>
        </g>
        <line x1={1080} y1={0} x2={900} y2={1080} stroke="#ffe27a" strokeWidth={12} opacity={0.9} />
        <BigText x={960} y={960} size={118} text={text} />
      </svg>
    </AbsoluteFill>
  );
};
