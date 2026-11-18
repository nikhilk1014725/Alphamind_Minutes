import React from 'react';
import {DronacharyaScene, DronacharyaFigure, DRO_OUT, monoDro} from './Dronacharya.draft';

// Stills only. Figure in sketch units (800 x 960), the same units as the bible sketch.

// front.png: Drona on the training ground (sketch scene).
export const DronacharyaFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<DronacharyaScene />
	</svg>
);

// small-250px.png: about 250 px tall, full scene.
export const DronacharyaSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<DronacharyaScene />
	</svg>
);

// silhouette.png: figure only, one colour on white (no sun, no field, no targets).
export const DronacharyaSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<DronacharyaFigure pal={monoDro('#1C1814')} />
	</svg>
);

// sheet.png: full no-outline and outline, face close-ups, 250 px, silhouette, figure only.
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const DronacharyaSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#4A3F30" />
		<text x={300} y={80} {...TX}>1 full, no outline</text>
		<svg x={40} y={120} width={520} height={624} viewBox="0 0 800 960"><DronacharyaScene /></svg>
		<text x={860} y={80} {...TX}>2 full, outline</text>
		<svg x={600} y={120} width={520} height={624} viewBox="0 0 800 960"><DronacharyaScene st={DRO_OUT} /></svg>
		<text x={1330} y={80} {...TX}>3 face and shikha</text>
		<svg x={1180} y={120} width={300} height={300} viewBox="300 180 200 200"><DronacharyaScene /></svg>
		<text x={1670} y={80} {...TX}>3b face and shikha outline</text>
		<svg x={1520} y={120} width={300} height={300} viewBox="300 180 200 200"><DronacharyaScene st={DRO_OUT} /></svg>
		<text x={1984} y={80} {...TX}>4 about 250 px</text>
		<svg x={1880} y={120} width={208} height={250} viewBox="0 0 800 960"><DronacharyaScene /></svg>
		<text x={1984} y={450} {...TX}>4b 250 px outline</text>
		<svg x={1880} y={490} width={208} height={250} viewBox="0 0 800 960"><DronacharyaScene st={DRO_OUT} /></svg>
		<text x={2240} y={80} {...TX}>5 silhouette</text>
		<svg x={2120} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
			<DronacharyaFigure pal={monoDro('#1C1814')} />
		</svg>
		<text x={240} y={780} {...TX}>6 figure only, no field</text>
		<svg x={40} y={800} width={400} height={480} viewBox="0 0 800 960"><DronacharyaFigure /></svg>
		<text x={680} y={780} {...TX}>7 figure only, outline</text>
		<svg x={480} y={800} width={400} height={480} viewBox="0 0 800 960"><DronacharyaFigure st={DRO_OUT} /></svg>
		<text x={1240} y={780} {...TX}>8 hero, 60 px check</text>
		<svg x={1100} y={800} width={60} height={72} viewBox="0 0 800 960"><DronacharyaScene /></svg>
	</svg>
);
