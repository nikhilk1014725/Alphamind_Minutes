// Thumbnail for the Kumbhakarna film (film-r-kumbhakarna, YouTube tg0yG87SwH4). 1280x720, 1 frame. 2026-11-28.
// Same split-face layout as the Lanka film's live thumbnail (VibLeelaThumbB, the channel's best CTR):
// left = Kumbhakarna, just woken, big angry face (canonical preset CAST.kumbhakarna); right = Ravana, raging back.
// Text = Kumbhakarna's verdict in the film (lines 01.08, 06.04-06.05, 07.02): "भाई ग़लत है!" — the title says "6 months sleep",
// so the thumbnail carries the other half (the brothers' clash). No change to Figure.tsx / Cast.tsx.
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

const KUMBH_CLOSE: PoseData = {...pose('angry'), torso: 10, head: 4};
const RAV_CLOSE: PoseData = {...pose('angry'), torso: 12, head: 2};

const kumbh = CAST.kumbhakarna.c;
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

export const KumbhThumb: React.FC<{text?: string}> = ({text = 'भाई ग़लत है!'}) => {
  useThumbFont();
  const S = 3.0; // Kumbhakarna preset is size 1.25, so his head reads bigger than Ravana's at the same S
  const SR = 3.0;
  const headY = 600;
  const GK = headY + 506 * 1.25 * S - 210; // stout body: head sits lower on the rig, lift it to match Ravana
  const GR = headY + 506 * SR;
  return (
    <AbsoluteFill style={{background: '#050302'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
      <svg width={1280} height={720} viewBox="0 0 1920 1080">
        <defs>
          <clipPath id="kt-l"><polygon points="0,0 1080,0 900,1080 0,1080" /></clipPath>
          <clipPath id="kt-r"><polygon points="1080,0 1920,0 1920,1080 900,1080" /></clipPath>
          <radialGradient id="kt-br" cx="100%" cy="100%" r="30%"><stop offset="0%" stopColor="#000" stopOpacity={0.75} /><stop offset="100%" stopColor="#000" stopOpacity={0} /></radialGradient>
        </defs>
        {/* left: Kumbhakarna, night chamber he woke in, torch-lit */}
        <g clipPath="url(#kt-l)">
          <ThemeBackdrop theme={'night' as ThemeId} t={0} id="ktl" />
          <Glow id="kt-gl" x={520} y={560} r={660} c="#ffb04a" o={0.8} />
          <g transform={`translate(470 ${GK}) scale(${S})`}><Figure c={kumbh} p={KUMBH_CLOSE} t={60} mood="angry" strings={false} /></g>
        </g>
        {/* right: Ravana, war-red */}
        <g clipPath="url(#kt-r)">
          <ThemeBackdrop theme={'war' as ThemeId} t={0} id="ktr" />
          <Glow id="kt-gr" x={1480} y={540} r={640} c="#ff3a1a" o={0.85} />
          <g transform={`translate(1500 ${GR}) scale(${-SR} ${SR})`}><Figure c={rav} p={RAV_CLOSE} t={60} mood="angry" strings={false} /></g>
        </g>
        <line x1={1080} y1={0} x2={900} y2={1080} stroke="#ffe484" strokeWidth={12} />
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.85} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.3} />
        <rect width={1920} height={1080} fill="url(#kt-br)" />
        <BigText x={900} y={1000} size={240} text={text} />
        <g>
          <rect x={36} y={30} width={500} height={124} rx={12} fill="#120a1e" opacity={0.88} stroke="#ffb04a" strokeWidth={5} />
          <text x={286} y={124} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={96} fill="#ffd28a">कुंभकर्ण</text>
          <rect x={1464} y={30} width={420} height={124} rx={12} fill="#1a0000" opacity={0.88} stroke="#ff3b20" strokeWidth={5} />
          <text x={1674} y={124} textAnchor="middle" fontFamily={DEV} fontWeight={900} fontSize={96} fill="#ff8866">रावण</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
