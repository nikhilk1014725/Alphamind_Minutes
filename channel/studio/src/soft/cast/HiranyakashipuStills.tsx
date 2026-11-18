import React from 'react';
import {HiranyakashipuScene, HiranyakashipuFigure, HIR_OUT, monoHir} from './Hiranyakashipu.draft';

// Stills only. Figure in sketch units (800 x 960), the same units as the bible sketch.

// front.png: Hiranyakashipu in the dark palace hall (sketch scene).
export const HiranyakashipuFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<HiranyakashipuScene />
	</svg>
);

// small-250px.png: about 250 px tall, full scene.
export const HiranyakashipuSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<HiranyakashipuScene />
	</svg>
);

// silhouette.png: figure only, one colour on white (no braziers, no palace, no floor).
export const HiranyakashipuSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<HiranyakashipuFigure pal={monoHir('#1C1814')} />
	</svg>
);

// sheet.png: full, outline, face close-up, 250 px, silhouette, crown check, figure only.
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const HiranyakashipuSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#4A3F30" />
		<text x={300} y={80} {...TX}>1 full, no outline</text>
		<svg x={40} y={120} width={520} height={624} viewBox="0 0 800 960"><HiranyakashipuScene /></svg>
		<text x={860} y={80} {...TX}>2 full, outline</text>
		<svg x={600} y={120} width={520} height={624} viewBox="0 0 800 960"><HiranyakashipuScene st={HIR_OUT} /></svg>
		<text x={1330} y={80} {...TX}>3 face close-up</text>
		<svg x={1180} y={120} width={300} height={300} viewBox="250 160 300 300"><HiranyakashipuScene /></svg>
		<text x={1670} y={80} {...TX}>3b face outline</text>
		<svg x={1520} y={120} width={300} height={300} viewBox="250 160 300 300"><HiranyakashipuScene st={HIR_OUT} /></svg>
		<text x={2000} y={80} {...TX}>5 silhouette</text>
		<svg x={1880} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
			<HiranyakashipuFigure pal={monoHir('#1C1814')} />
		</svg>
		<text x={1284} y={470} {...TX}>4 250 px</text>
		<svg x={1180} y={500} width={208} height={250} viewBox="0 0 800 960"><HiranyakashipuScene /></svg>
		<text x={1524} y={470} {...TX}>4b outline</text>
		<svg x={1420} y={500} width={208} height={250} viewBox="0 0 800 960"><HiranyakashipuScene st={HIR_OUT} /></svg>
		<text x={2000} y={470} {...TX}>6 crown and skull</text>
		<svg x={1880} y={500} width={240} height={240} viewBox="300 120 200 200"><HiranyakashipuScene /></svg>
		<text x={240} y={780} {...TX}>7 figure only, no palace</text>
		<svg x={40} y={800} width={400} height={480} viewBox="0 0 800 960"><HiranyakashipuFigure /></svg>
		<text x={680} y={780} {...TX}>8 figure only, outline</text>
		<svg x={480} y={800} width={400} height={480} viewBox="0 0 800 960"><HiranyakashipuFigure st={HIR_OUT} /></svg>
	</svg>
);
