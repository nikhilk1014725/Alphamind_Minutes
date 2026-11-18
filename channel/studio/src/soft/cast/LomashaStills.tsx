import React from 'react';
import {LomashaFigure, LomashaScene, LomashaBackdrop, monoLomasha} from './Lomasha.draft';

// Stills only. Figure is drawn in sketch units (800 x 960).

// front.png: the sage in the pilgrimage scene.
export const LomashaFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<LomashaScene />
	</svg>
);

// small-250px.png: the sage about 250 px tall (208 x 250), no flags.
export const LomashaSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<LomashaBackdrop flags={false} />
		<LomashaFigure />
	</svg>
);

// silhouette.png: the sage as one colour on white, no sky, no ground.
export const LomashaSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<LomashaFigure pal={monoLomasha('#1C1814')} />
	</svg>
);

// sheet.png: full figure, face close-up, hair detail, about 250 px, silhouette.
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const LomashaSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#4A3F30" />
		<text x={300} y={80} {...TX}>1 Lomasha, full</text>
		<svg x={40} y={120} width={520} height={624} viewBox="0 0 800 960">
			<LomashaScene />
		</svg>
		<text x={750} y={80} {...TX}>2 face close-up</text>
		<svg x={600} y={120} width={300} height={300} viewBox="220 150 360 360">
			<LomashaScene />
		</svg>
		<text x={1090} y={80} {...TX}>3 hair and mala</text>
		<svg x={940} y={120} width={300} height={300} viewBox="280 380 240 240">
			<LomashaScene />
		</svg>
		<text x={750} y={470} {...TX}>4 about 250 px tall</text>
		<svg x={600} y={500} width={208} height={250} viewBox="0 0 800 960">
			<LomashaBackdrop flags={false} />
			<LomashaFigure />
		</svg>
		<text x={1420} y={470} {...TX}>5 silhouette</text>
		<svg x={1300} y={500} width={240} height={288} viewBox="0 0 800 960">
			<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
			<LomashaFigure pal={monoLomasha('#1C1814')} />
		</svg>
	</svg>
);
