import React from 'react';
import {JamFigure, JamScene, JAM} from './Jambavan.draft';

// Sheet (2400x1400): 1 front stand (full), 2 face crop, 3 about 250 px tall, 4 silhouette.
const SHEET_BG = '#4E4232';
const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill={JAM.goldLight} fontSize={34} textAnchor="middle" fontFamily="sans-serif">
		{t}
	</text>
);

const JamSheetBase: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill={SHEET_BG} />
		<Label x={1200} y={90} t={outline ? 'Jambavan draft: with outline' : 'Jambavan draft: no outline'} />
		<g transform="translate(420 1250)">
			<JamFigure outline={outline} />
		</g>
		<Label x={420} y={1370} t="1 front stand" />
		<rect x={800} y={300} width={460} height={480} fill="#6F7A5C" />
		<svg x={800} y={300} width={460} height={480} viewBox="-110 -612 220 230" preserveAspectRatio="xMidYMid meet">
			<JamFigure outline={outline} />
		</svg>
		<Label x={1030} y={830} t="2 face crop" />
		<g transform="translate(1420 1250) scale(0.4153)">
			<JamFigure outline={outline} />
		</g>
		<Label x={1420} y={1370} t="3 about 250 px tall" />
		<g transform="translate(1900 1250)">
			<JamFigure mono="#1E1A18" />
		</g>
		<Label x={1900} y={1370} t="4 silhouette" />
	</svg>
);

export const JamFront: React.FC = () => <JamScene outline={true} />;
export const JamSheet: React.FC = () => <JamSheetBase outline={true} />;
export const JamSheetNoOutline: React.FC = () => <JamSheetBase outline={false} />;
export const JamSmall: React.FC = () => (
	<JamScene w={400} h={300} tx={200} ty={290} s={250 / 608} outline={true} glow={false} bg="#5C6650" />
);
