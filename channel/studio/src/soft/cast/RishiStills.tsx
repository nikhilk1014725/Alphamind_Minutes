import React from 'react';
import {RishiFigure, RishiScene, AshramNarrow, monoRishi} from './Rishi.draft';

// Stills only. Figures are drawn in sketch units (800 x 960); the scene is 1600 x 960.

// front.png: both gurus in the ashram scene.
export const RishiFront: React.FC = () => (
	<svg width={1600} height={960} viewBox="0 0 1600 960" style={{display: 'block'}}>
		<RishiScene />
	</svg>
);

// small-250px.png: each guru about 250 px tall, side by side (208 x 250 each).
export const RishiSmall: React.FC = () => (
	<svg width={460} height={250} viewBox="0 0 460 250" style={{display: 'block'}}>
		<svg x={0} y={0} width={208} height={250} viewBox="0 0 800 960">
			<AshramNarrow />
			<RishiFigure who="vas" />
		</svg>
		<svg x={252} y={0} width={208} height={250} viewBox="0 0 800 960">
			<AshramNarrow />
			<RishiFigure who="vish" />
		</svg>
	</svg>
);

// silhouette.png: both gurus as one colour on white, no sky, no ground.
export const RishiSilhouette: React.FC = () => (
	<svg width={1600} height={960} viewBox="0 0 1600 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={2000} height={1400} fill="#FFFFFF" />
		<g transform="translate(20 0)"><RishiFigure who="vas" pal={monoRishi('#1C1814')} /></g>
		<g transform="translate(780 0)"><RishiFigure who="vish" pal={monoRishi('#1C1814')} /></g>
	</svg>
);

// sheet.png: each guru alone (full, face close-up, 250 px, silhouette), then both together.
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const RishiSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#4A3F30" />
		<text x={300} y={80} {...TX}>1 Vasishtha, full</text>
		<svg x={40} y={120} width={520} height={624} viewBox="0 0 800 960">
			<AshramNarrow />
			<RishiFigure who="vas" />
		</svg>
		<text x={860} y={80} {...TX}>2 Vishvamitra, full</text>
		<svg x={600} y={120} width={520} height={624} viewBox="0 0 800 960">
			<AshramNarrow />
			<RishiFigure who="vish" />
		</svg>
		<text x={1330} y={80} {...TX}>3 face close-up</text>
		<svg x={1180} y={120} width={300} height={300} viewBox="220 150 360 360">
			<AshramNarrow />
			<RishiFigure who="vas" />
		</svg>
		<svg x={1520} y={120} width={300} height={300} viewBox="220 150 360 360">
			<AshramNarrow />
			<RishiFigure who="vish" />
		</svg>
		<text x={1330} y={470} {...TX}>4 about 250 px tall</text>
		<svg x={1180} y={500} width={208} height={250} viewBox="0 0 800 960">
			<AshramNarrow />
			<RishiFigure who="vas" />
		</svg>
		<svg x={1420} y={500} width={208} height={250} viewBox="0 0 800 960">
			<AshramNarrow />
			<RishiFigure who="vish" />
		</svg>
		<text x={2010} y={80} {...TX}>5 silhouette</text>
		<svg x={1880} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
			<RishiFigure who="vas" pal={monoRishi('#1C1814')} />
		</svg>
		<svg x={2140} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
			<RishiFigure who="vish" pal={monoRishi('#1C1814')} />
		</svg>
		<text x={1080} y={790} {...TX}>6 both together</text>
		<svg x={600} y={810} width={960} height={576} viewBox="0 0 1600 960">
			<RishiScene />
		</svg>
	</svg>
);
