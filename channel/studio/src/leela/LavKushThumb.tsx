// Thumbnail for Lav-Kush Ashwamedha film (film-r-lav-kush). 1280x720, 1 frame.
// High-contrast face-off: Shatrughna + Ayodhya soldiers left, Lav & Kush under Banyan right, zero blink.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAST} from './Cast';
import {Actor} from './motion/Actor';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {BanyanTree, Defs, Spear} from './Set';
import {Ashva} from './Creatures';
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
      opacity={0.88}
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

export const LavKushThumb: React.FC<{text?: string}> = ({text = 'DO BACHCHE, POORI SENA!'}) => {
  useThumbFont();
  return (
    <AbsoluteFill style={{background: '#0b0608'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <Defs />
      </svg>
      <svg width={1280} height={720} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme="war" t={0} id="lk-thumb" />

        {/* Right banyan + warm golden rim glow behind Lav & Kush */}
        <circle cx={430} cy={620} r={380} fill="url(#lz-glow)" opacity={0.68} />
        <circle cx={1420} cy={620} r={420} fill="url(#lz-glow)" opacity={0.92} />

        {/* Background BanyanTree on right */}
        <g opacity={0.82}>
          <BanyanTree x={1650} y={960} s={1.15} t={0} />
        </g>

        {/* Ground band */}
        <rect x={0} y={920} width={1920} height={160} fill="#180e08" />

        {/* Background Ayodhya soldiers + spears on left */}
        <g opacity={0.62}>
          <Spear x={150} y={760} a={18} s={1.15} />
          <Spear x={250} y={740} a={14} s={1.15} />
          <Spear x={350} y={760} a={12} s={1.1} />
          <g transform="translate(185 955) scale(0.95)">
            <Actor c={CAST.ayodhyaSoldier1.c} f={60} pose="hold" mood="angry" eyes={1} />
          </g>
          <g transform="translate(320 960) scale(0.92)">
            <Actor c={CAST.ayodhyaSoldier2.c} f={60} pose="hold" mood="angry" eyes={1} />
          </g>
        </g>

        {/* Center-low: sacred Ashva */}
        <g transform="translate(960 955) scale(-0.78 0.78)">
          <Ashva t={0} gallop={0} coat="krishnasara" goldPlate />
        </g>

        {/* Left foreground: Shatrughna facing right with sword */}
        <g transform="translate(520 980) scale(1.24)">
          <Actor c={{...CAST.shatrughna.c, itemR: 'sword'}} f={60} pose="hold" mood="angry" eyes={1} />
        </g>

        {/* Right foreground: Lav & Kush facing left */}
        <g transform="translate(1590 970) scale(-1.12 1.12)">
          <Actor c={{...CAST.kush.c, itemR: 'none'}} f={60} pose="proud" mood="calm" eyes={1} />
        </g>
        <g transform="translate(1320 975) scale(-1.24 1.24)">
          <Actor c={CAST.lav.c} f={60} pose="bow" mood="calm" eyes={1} />
        </g>

        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.48} />
        <BigText x={960} y={162} size={108} text={text} />
      </svg>
    </AbsoluteFill>
  );
};
