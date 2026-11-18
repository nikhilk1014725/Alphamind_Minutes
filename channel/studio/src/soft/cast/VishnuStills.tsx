import React from 'react';
import {VishnuFigure, VishnuScene, VishnuBG, monoVis, VIS_OUT} from './Vishnu.draft';

// Stills only. Figure in sketch units (800 x 960), the same units as the bible sketch.

// front.png: Vishnu, four arms, full sketch scene (cosmic ocean, stars, halo).
export const VishnuFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<VishnuScene />
	</svg>
);

// small-250px.png: about 250 px tall, full scene.
export const VishnuSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<VishnuScene />
	</svg>
);

// silhouette.png: one colour on white, no sky, no ground.
export const VishnuSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<VishnuFigure pal={monoVis('#1C1814')} />
	</svg>
);

// sheet.png: sketch-look checks (full, face, 250 px, silhouette) and outline checks (face, 250 px, full), plus figure on a dark ground.
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const VishnuSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#2A3550" />
		<text x={300} y={80} {...TX}>1 full, sketch look</text>
		<svg x={40} y={120} width={520} height={624} viewBox="0 0 800 960"><VishnuScene /></svg>
		<text x={750} y={80} {...TX}>2 face close-up</text>
		<svg x={600} y={120} width={300} height={300} viewBox="220 110 360 360"><VishnuScene /></svg>
		<text x={1090} y={80} {...TX}>3 face outline</text>
		<svg x={940} y={120} width={300} height={300} viewBox="220 110 360 360"><VishnuScene st={VIS_OUT} /></svg>
		<text x={1450} y={80} {...TX}>4 silhouette</text>
		<svg x={1300} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
			<VishnuFigure pal={monoVis('#1C1814')} />
		</svg>
		<text x={1704} y={80} {...TX}>5 about 250 px</text>
		<svg x={1600} y={120} width={208} height={250} viewBox="0 0 800 960"><VishnuScene /></svg>
		<text x={2150} y={80} {...TX}>6 about 250 px outline</text>
		<svg x={2000} y={120} width={208} height={250} viewBox="0 0 800 960"><VishnuScene st={VIS_OUT} /></svg>
		<text x={240} y={800} {...TX}>7 full outline</text>
		<svg x={40} y={820} width={400} height={480} viewBox="0 0 800 960"><VishnuScene st={VIS_OUT} /></svg>
		<text x={680} y={800} {...TX}>8 figure only, no sky, no outline</text>
		<svg x={480} y={820} width={400} height={480} viewBox="0 0 800 960"><VishnuFigure /></svg>
		<text x={1120} y={800} {...TX}>9 figure only, outline</text>
		<svg x={920} y={820} width={400} height={480} viewBox="0 0 800 960"><VishnuFigure st={VIS_OUT} /></svg>
		<text x={1560} y={800} {...TX}>10 background only</text>
		<svg x={1360} y={820} width={400} height={480} viewBox="0 0 800 960"><VishnuBG /></svg>
	</svg>
);
