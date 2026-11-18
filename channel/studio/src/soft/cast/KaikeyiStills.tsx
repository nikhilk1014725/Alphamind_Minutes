import React from 'react';
import {KaikeyiScene, KaikeyiFigure, KAI_OUT, monoKai} from './Kaikeyi.draft';

// Stills only. Figure in sketch units (800 x 960), the same units as the bible sketch.

// front.png: Kaikeyi standing, palace chamber (sketch scene).
export const KaikeyiFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<KaikeyiScene />
	</svg>
);

// small-250px.png: about 250 px tall, full scene.
export const KaikeyiSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<KaikeyiScene />
	</svg>
);

// silhouette.png: one colour on white, no sky, no ground.
export const KaikeyiSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<KaikeyiFigure pal={monoKai('#1C1814')} />
	</svg>
);

// sheet.png: no-outline checks (full, face, 250 px, silhouette) and outline checks (full, face).
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
export const KaikeyiSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#2B2226" />
		<text x={300} y={80} {...TX}>1 full, no outline</text>
		<svg x={40} y={120} width={520} height={624} viewBox="0 0 800 960"><KaikeyiScene /></svg>
		<text x={860} y={80} {...TX}>2 face close-up</text>
		<svg x={600} y={120} width={520} height={520} viewBox="290 180 220 220"><KaikeyiScene /></svg>
		<text x={1330} y={80} {...TX}>3 face outline</text>
		<svg x={1180} y={120} width={300} height={300} viewBox="290 180 220 220"><KaikeyiScene st={KAI_OUT} /></svg>
		<text x={2000} y={80} {...TX}>4 silhouette</text>
		<svg x={1880} y={120} width={240} height={288} viewBox="0 0 800 960">
			<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
			<KaikeyiFigure pal={monoKai('#1C1814')} />
		</svg>
		<text x={1284} y={470} {...TX}>5 about 250 px</text>
		<svg x={1180} y={500} width={208} height={250} viewBox="0 0 800 960"><KaikeyiScene /></svg>
		<text x={1524} y={470} {...TX}>5b 250 px outline</text>
		<svg x={1420} y={500} width={208} height={250} viewBox="0 0 800 960"><KaikeyiScene st={KAI_OUT} /></svg>
		<text x={2000} y={470} {...TX}>6 small silhouette</text>
		<svg x={1880} y={500} width={208} height={250} viewBox="0 0 800 960">
			<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
			<KaikeyiFigure pal={monoKai('#1C1814')} />
		</svg>
		<text x={240} y={780} {...TX}>7 full, outline</text>
		<svg x={40} y={800} width={400} height={480} viewBox="0 0 800 960"><KaikeyiScene st={KAI_OUT} /></svg>
		<text x={680} y={780} {...TX}>8 full, no outline (no bg)</text>
		<svg x={480} y={800} width={400} height={480} viewBox="0 0 800 960"><KaikeyiFigure /></svg>
	</svg>
);
