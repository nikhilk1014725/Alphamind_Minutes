import React from 'react';
import {SugFigure, SugScene, SUG} from './SugrivaMonkey.draft';

// Monkey-face version of the Sugriva stills. Old stills file (SugrivaStills.tsx) is untouched.
// Sheet (2400x1400): 1 front stand, 2 face crop, 3 about 250 px tall, 4 silhouette.
const SHEET_BG = '#4A3F4E';
const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} fill={SUG.goldLight} fontSize={34} textAnchor="middle" fontFamily="sans-serif">
    {t}
  </text>
);

const SugSheetBase: React.FC<{outline: boolean}> = ({outline}) => (
  <svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
    <rect width={2400} height={1400} fill={SHEET_BG} />
    <Label x={1200} y={90} t={outline ? 'Sugriva monkey face: with outline' : 'Sugriva monkey face: no outline'} />
    <g transform="translate(420 1250)">
      <SugFigure outline={outline} />
    </g>
    <Label x={420} y={1370} t="1 front stand" />
    <rect x={800} y={300} width={460} height={480} fill="#6E6A7E" />
    <svg x={800} y={300} width={460} height={480} viewBox="-110 -600 220 230" preserveAspectRatio="xMidYMid meet">
      <SugFigure outline={outline} />
    </svg>
    <Label x={1030} y={830} t="2 face crop" />
    <g transform="translate(1420 1250) scale(0.4167)">
      <SugFigure outline={outline} />
    </g>
    <Label x={1420} y={1370} t="3 about 250 px tall" />
    <g transform="translate(1900 1250)">
      <SugFigure mono="#2A1A10" />
    </g>
    <Label x={1900} y={1370} t="4 silhouette" />
  </svg>
);

export const SugMonkeyFront: React.FC = () => <SugScene outline={true} />;
export const SugMonkeySheet: React.FC = () => <SugSheetBase outline={true} />;
export const SugMonkeySheetNoOutline: React.FC = () => <SugSheetBase outline={false} />;
export const SugMonkeySmall: React.FC = () => (
  <SugScene w={400} h={300} tx={200} ty={290} s={250 / 572} outline={true} bg="#E8A85C" />
);
export const SugMonkeySilhouette: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
    <rect width={1920} height={1080} fill="#E8DCC4" />
    <g transform="translate(960 1010) scale(1.5)">
      <SugFigure mono="#2A1A10" />
    </g>
  </svg>
);
