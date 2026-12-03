// Thumbnail for Ram Sarayu Jal Samadhi film (film-r-ram-sarayu-jal-samadhi). 1280x720, 1 frame.
// High-contrast twilight river confrontation: Kaal & closed palace door left, Shri Ram in white robes stepping into Sarayu right.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAST} from './Cast';
import {Actor} from './motion/Actor';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs, RiverBank, Stage} from './Set';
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
      opacity={0.9}
      stroke="#000"
      strokeWidth={28}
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
      stroke="#1e0c06"
      strokeWidth={14}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {text}
    </text>
  </g>
);

export const SarayuThumb: React.FC<{text?: string}> = ({text = 'ANTIM PAG'}) => {
  useThumbFont();
  return (
    <AbsoluteFill style={{background: '#080b14'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <Defs />
      </svg>
      <svg width={1280} height={720} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme="night" t={0} id="sarayu-thumb" />

        {/* Sarayu river glowing across the bottom-right */}
        <RiverBank y={640} t={0} />

        {/* Rim glows */}
        <circle cx={430} cy={560} r={390} fill="url(#lz-glow)" opacity={0.62} />
        <circle cx={1420} cy={600} r={430} fill="url(#lz-glow)" opacity={0.95} />

        {/* Dimmed Lakshmana at palace threshold in background */}
        <g opacity={0.58} transform="translate(880 830) scale(0.84)">
          <g style={{filter: 'brightness(0.68) saturate(0.75)'}}>
            <Actor c={CAST.lakshmana.c} f={60} pose="fold" mood="sad" eyes={1} />
          </g>
        </g>

        {/* Left foreground: Kaal raising hand in stern warning */}
        <g filter="url(#lz-back)" transform="translate(420 965) scale(1.22)">
          <Actor c={CAST.kaal.c} f={60} pose="point" mood="calm" eyes={1} />
        </g>

        {/* Right foreground: Shri Ram in white robes stepping into the river */}
        <g filter="url(#lz-back)" transform="translate(1450 970) scale(1.25) scale(-1 1)">
          <Actor c={CAST.ramaWhite.c} f={60} pose="bless" mood="calm" eyes={1} />
        </g>

        <Stage open={1} t={0} />
        <BigText x={960} y={205} size={142} text={text} />
      </svg>
    </AbsoluteFill>
  );
};
