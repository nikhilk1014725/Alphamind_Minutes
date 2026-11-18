import React from 'react';
import {NalaNilaFigure, NalaNilaScene, NN} from './Nala.draft';

// Stills for the Nala-Nila draft. Own file; other stills files are untouched.
// Sheet (2400x1400): 1 Nala front, 2 Nila front, 3 Nala face crop, 4 Nila face crop, 5 both about 250 px tall.
const SHEET_BG = '#4A3F4E';
const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} fill={NN.goldLight} fontSize={34} textAnchor="middle" fontFamily="sans-serif">
    {t}
  </text>
);

const NNSheetBase: React.FC<{outline: boolean}> = ({outline}) => (
  <svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
    <rect width={2400} height={1400} fill={SHEET_BG} />
    <Label x={1200} y={90} t={outline ? 'Nala-Nila: with outline' : 'Nala-Nila: no outline'} />
    <g transform="translate(380 1250)">
      <NalaNilaFigure who="nala" outline={outline} />
    </g>
    <Label x={380} y={1370} t="1 Nala, front" />
    <g transform="translate(880 1250) scale(0.92)">
      <NalaNilaFigure who="nila" outline={outline} />
    </g>
    <Label x={880} y={1370} t="2 Nila, front" />
    <rect x={1200} y={130} width={360} height={360} fill="#6E6A7E" />
    <svg x={1200} y={130} width={360} height={360} viewBox="-110 -560 220 220" preserveAspectRatio="xMidYMid meet">
      <NalaNilaFigure who="nala" outline={outline} />
    </svg>
    <Label x={1380} y={530} t="3 Nala face" />
    <rect x={1600} y={130} width={360} height={360} fill="#6E6A7E" />
    <svg x={1600} y={130} width={360} height={360} viewBox="-110 -560 220 220" preserveAspectRatio="xMidYMid meet">
      <NalaNilaFigure who="nila" outline={outline} />
    </svg>
    <Label x={1780} y={530} t="4 Nila face" />
    <g transform="translate(2080 1000) scale(0.463)">
      <NalaNilaFigure who="nala" outline={outline} />
    </g>
    <g transform="translate(2290 1000) scale(0.43)">
      <NalaNilaFigure who="nila" outline={outline} />
    </g>
    <Label x={2185} y={1080} t="5 about 250 px tall" />
  </svg>
);

export const NalaNilaFront: React.FC = () => <NalaNilaScene outline={true} />;
export const NalaNilaSheet: React.FC = () => <NNSheetBase outline={true} />;
export const NalaNilaSheetNoOutline: React.FC = () => <NNSheetBase outline={false} />;
export const NalaNilaSmall: React.FC = () => <NalaNilaScene w={400} h={300} plain={true} outline={true} xN={120} xNi={290} ty={290} sN={0.46} sNi={0.43} />;
export const NalaNilaSilhouette: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
    <rect width={1920} height={1080} fill="#E8DCC4" />
    <g transform="translate(700 1010) scale(1.3)">
      <NalaNilaFigure who="nala" mono="#2A1A10" />
    </g>
    <g transform="translate(1210 1010) scale(1.22)">
      <NalaNilaFigure who="nila" mono="#2A1A10" />
    </g>
  </svg>
);
