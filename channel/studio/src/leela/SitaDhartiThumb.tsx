// Thumbnail for Sita Dharti Mein Samaa film (film-r-sita-dharti-mein-samaa). 1280x720, 1 frame.
// High-contrast face-off: Sita (plain ochre saree) left, Rama (king) right, EarthCrack between them, zero blink.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAST} from './Cast';
import {Actor} from './motion/Actor';
import {THUMB_DEV, useThumbFont} from './thumbFont';
import {Defs, EarthCrack, NaimishaPavilion, RoyalThrone} from './Set';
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

export const SitaDhartiThumb: React.FC<{text?: string}> = ({text = 'EK AUR PARIKSHA'}) => {
  useThumbFont();
  return (
    <AbsoluteFill style={{background: '#0b0812'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <Defs />
      </svg>
      <svg width={1280} height={720} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme="grief" t={0} id="sd-thumb" />
        <NaimishaPavilion t={0} w={1920} h={1080} />

        {/* Rim glows: golden earth glow left/center, cool-amber split right */}
        <circle cx={460} cy={620} r={420} fill="url(#lz-glow)" opacity={0.9} />
        <circle cx={960} cy={880} r={340} fill="url(#lz-glow)" opacity={0.85} />
        <circle cx={1460} cy={610} r={380} fill="url(#lz-glow)" opacity={0.55} />

        {/* Ground band */}
        <rect x={0} y={920} width={1920} height={160} fill="#18100a" />

        {/* Valmiki dimmed in deep background center */}
        <g opacity={0.52} transform="translate(960 915) scale(0.84)">
          <g style={{filter: 'brightness(0.65) saturate(0.7)'}}>
            <Actor c={CAST.valmiki.c} f={60} pose="stand" mood="calm" eyes={1} />
          </g>
        </g>

        {/* Royal throne behind Rama on right */}
        <RoyalThrone x={1560} y={920} s={0.92} />

        {/* Jagged golden crack splitting the floor */}
        <EarthCrack x={960} y={945} crack={0.85} glow={1} s={1.45} t={0} />

        {/* Left foreground: Sita in plain ochre saree facing right */}
        <g filter="url(#lz-back)" transform="translate(460 975) scale(1.25)">
          <Actor c={CAST.sitaAshram.c} f={60} pose="fold" mood="calm" eyes={1} />
        </g>

        {/* Right foreground: Rama King facing left */}
        <g filter="url(#lz-back)" transform="translate(1460 975) scale(-1.25 1.25)">
          <Actor c={CAST.ramaKing.c} f={60} pose="hold" mood="sad" eyes={1} />
        </g>

        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.46} />
        <BigText x={960} y={162} size={112} text={text} />
      </svg>
    </AbsoluteFill>
  );
};
