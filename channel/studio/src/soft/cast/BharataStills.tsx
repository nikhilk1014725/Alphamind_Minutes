import React from 'react';
import {BharataScene, BharataFigure, BHA_OUT, monoBha} from './Bharata.draft';

// Stills only. Figure in sketch units (800 x 960), the same units as the bible sketch.

// front.png: Bharata with Rama's padukas, Nandigram hut (sketch scene).
export const BharataFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<BharataScene />
	</svg>
);

// small-250px.png: about 250 px tall, full scene.
export const BharataSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<BharataScene />
	</svg>
);

// silhouette.png: one colour on white, no sky, no ground.
export const BharataSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<BharataFigure pal={monoBha('#1C1814')} />
	</svg>
);

// sheet.png: no-outline checks (full, face, hands and padukas, silhouette, 250 px) and outline checks (face, full, 250 px).
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const BharataSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#4A3F30" />
		<text x={240} y={80} {...TX}>1 full, no outline</text>
		<svg x={40} y={120} width={400} height={480} viewBox="0 0 800 960"><BharataScene /></svg>
		<text x={680} y={80} {...TX}>2 face close-up</text>
		<svg x={480} y={120} width={400} height={400} viewBox="220 150 360 360"><BharataScene /></svg>
		<text x={1040} y={80} {...TX}>3 hands and padukas</text>
		<svg x={880} y={120} width={400} height={300} viewBox="280 430 240 180"><BharataScene /></svg>
		<text x={1520} y={80} {...TX}>4 face outline</text>
		<svg x={1320} y={120} width={400} height={400} viewBox="220 150 360 360"><BharataScene st={BHA_OUT} /></svg>
		<text x={1880} y={80} {...TX}>5 silhouette</text>
		<svg x={1760} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
			<BharataFigure pal={monoBha('#1C1814')} />
		</svg>
		<text x={2184} y={80} {...TX}>6 about 250 px</text>
		<svg x={2080} y={120} width={208} height={250} viewBox="0 0 800 960"><BharataScene /></svg>
		<text x={240} y={660} {...TX}>7 full, outline</text>
		<svg x={40} y={700} width={400} height={480} viewBox="0 0 800 960"><BharataScene st={BHA_OUT} /></svg>
		<text x={584} y={660} {...TX}>8 250 px, outline</text>
		<svg x={480} y={700} width={208} height={250} viewBox="0 0 800 960"><BharataScene st={BHA_OUT} /></svg>
		<text x={844} y={660} {...TX}>9 250 px, no outline</text>
		<svg x={740} y={700} width={208} height={250} viewBox="0 0 800 960"><BharataScene /></svg>
	</svg>
);
