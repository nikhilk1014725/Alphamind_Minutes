import React from 'react';
import {AngFigure, AngScene, ANG} from './Angada.draft';

// Stills for the Angada draft. Own file; Sugriva and other stills files are untouched.
// Sheet (2400x1400): 1 front stand, 2 face crop, 3 about 250 px tall, 4 silhouette.
const SHEET_BG = '#4A3F4E';
const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} fill={ANG.goldLight} fontSize={34} textAnchor="middle" fontFamily="sans-serif">
    {t}
  </text>
);

const AngSheetBase: React.FC<{outline: boolean}> = ({outline}) => (
  <svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
    <rect width={2400} height={1400} fill={SHEET_BG} />
    <Label x={1200} y={90} t={outline ? 'Angada: with outline' : 'Angada: no outline'} />
    <g transform="translate(420 1250)">
      <AngFigure outline={outline} />
    </g>
    <Label x={420} y={1370} t="1 front stand" />
    <rect x={800} y={300} width={460} height={480} fill="#6E6A7E" />
    <svg x={800} y={300} width={460} height={480} viewBox="-110 -560 220 200" preserveAspectRatio="xMidYMid meet">
      <AngFigure outline={outline} />
    </svg>
    <Label x={1030} y={830} t="2 face crop" />
    <g transform="translate(1420 1250) scale(0.4167)">
      <AngFigure outline={outline} />
    </g>
    <Label x={1420} y={1370} t="3 about 250 px tall" />
    <g transform="translate(1900 1250)">
      <AngFigure mono="#2A1A10" />
    </g>
    <Label x={1900} y={1370} t="4 silhouette" />
  </svg>
);

export const AngadaFront: React.FC = () => <AngScene outline={true} />;
export const AngadaSheet: React.FC = () => <AngSheetBase outline={true} />;
export const AngadaSheetNoOutline: React.FC = () => <AngSheetBase outline={false} />;
export const AngadaSmall: React.FC = () => <AngScene w={400} h={300} tx={200} ty={290} s={250 / 560} outline={true} />;
export const AngadaSilhouette: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
    <rect width={1920} height={1080} fill="#E8DCC4" />
    <g transform="translate(960 1010) scale(1.5)">
      <AngFigure mono="#2A1A10" />
    </g>
  </svg>
);
