// Thumbnail for Sita Agni Pariksha film (film-r-sita-agni-pariksha). 1280x720, 1 frame.
// High-contrast 3-figure face-off: Sita left, roaring pyre center, Shri Ram right (+ Lakshmana far-right), zero blink.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAST} from './Cast';
import {Actor} from './motion/Actor';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs, Fire, HangingStars} from './Set';
import {ThemeBackdrop} from './Theme';

const BigText: React.FC<{x: number; y: number; size: number; text: string}> = ({x, y, size, text}) => (
  <g>
    <text
      x={x + 8}
      y={y + 10}
      textAnchor="middle"
      fontFamily={THUMB_DEV}
      fontWeight={900}
      fontSize={size}
      fill="#000"
      opacity={0.85}
      stroke="#000"
      strokeWidth={26}
      strokeLinejoin="round"
    >
      {text}
    </text>
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily={THUMB_DEV}
      fontWeight={900}
      fontSize={size}
      fill="#ffd875"
      stroke="#2a1106"
      strokeWidth={14}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {text}
    </text>
  </g>
);

export const SitaAgniParikshaThumb: React.FC<{text?: string}> = ({text = 'LANKA KI CHITA'}) => {
  useThumbFont();
  return (
    <AbsoluteFill style={{background: '#050308'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <Defs />
      </svg>
      <svg width={1280} height={720} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme="night" t={0} id="sap-thumb" />
        <HangingStars t={10} opacity={0.75} />

        {/* Warm orange fire-rim glow behind Sita, Pyre, and Ram */}
        <circle cx={440} cy={620} r={340} fill="url(#lz-glow)" opacity={0.75} />
        <circle cx={960} cy={680} r={420} fill="url(#lz-glow)" opacity={0.95} />
        <circle cx={1480} cy={620} r={340} fill="url(#lz-glow)" opacity={0.7} />

        {/* Ground band */}
        <rect x={0} y={910} width={1920} height={170} fill="#140c0a" />

        {/* Center: Roaring Pyre */}
        <Fire x={960} y={940} s={3.2} t={4} />

        {/* Left: Sita facing right (zero blink via eyes={1}) */}
        <g transform="translate(420 940) scale(1.22)">
          <Actor c={CAST.sita.c} f={60} pose="stand" mood="calm" eyes={1} />
        </g>

        {/* Right: Shri Ram facing left (zero blink via eyes={1}) */}
        <g transform="translate(1440 940) scale(-1.22 1.22)">
          <Actor c={CAST.rama.c} f={60} pose="stand" mood="angry" eyes={1} />
        </g>

        {/* Far-Right Background: Lakshmana (cleanly separated) */}
        <g transform="translate(1770 930) scale(-0.85 0.85)" opacity={0.72}>
          <Actor c={CAST.lakshmana.c} f={60} pose="stand" mood="sad" eyes={1} />
        </g>

        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.45} />
        <BigText x={920} y={165} size={120} text={text} />
      </svg>
    </AbsoluteFill>
  );
};
