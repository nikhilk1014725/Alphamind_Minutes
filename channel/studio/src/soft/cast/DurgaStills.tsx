import React from 'react';
import {DurgaScene, DurgaFigure, DUR_OUT, DUR_HANDS, monoDur} from './Durga.draft';

// Stills only. Figure in sketch units (800 x 960), the same units as the bible sketch.

// front.png: Durga on the golden lion, Himalaya and crimson sky (sketch scene).
export const DurgaFront: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<DurgaScene />
	</svg>
);

// small-250px.png: about 250 px tall, full scene.
export const DurgaSmall: React.FC = () => (
	<svg width={208} height={250} viewBox="0 0 800 960" style={{display: 'block'}}>
		<DurgaScene />
	</svg>
);

// silhouette.png: one colour on white, no sky, no ground.
export const DurgaSilhouette: React.FC = () => (
	<svg width={800} height={960} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
		<DurgaFigure pal={monoDur('#1C1814')} />
	</svg>
);

// sheet.png: outline and no-outline checks, numbered hands (count them), face close-up, 250 px, silhouette.
const TX = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
const Panel: React.FC<{x: number; y: number; w: number; h: number; label: string; vb?: string; children: React.ReactNode}> = ({x, y, w, h, label, vb = '0 0 800 960', children}) => (
	<g>
		<text x={x + w / 2} y={y - 22} {...TX}>{label}</text>
		<svg x={x} y={y} width={w} height={h} viewBox={vb}>{children}</svg>
	</g>
);
const HandNumbers: React.FC = () => (
	<g>
		{DUR_HANDS.map((hd, i) => (
			<g key={`hn${i}`}>
				<circle cx={hd.h[0]} cy={hd.h[1]} r={26} fill="#FFFFFF" stroke="#000000" strokeWidth={4} />
				<text x={hd.h[0]} y={hd.h[1] + 13} fontSize={34} fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" fill="#000000">{i + 1}</text>
			</g>
		))}
	</g>
);
export const DurgaSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#4A3F30" />
		<Panel x={40} y={160} w={400} h={480} label="1 full, outline"><DurgaScene st={DUR_OUT} /></Panel>
		<Panel x={480} y={160} w={400} h={480} label="2 full, no outline"><DurgaScene /></Panel>
		<Panel x={920} y={160} w={400} h={480} label="3 hands 1-8 (count)"><DurgaScene /><HandNumbers /></Panel>
		<Panel x={1380} y={160} w={300} h={360} label="4 face close-up" vb="300 160 200 240"><DurgaScene /></Panel>
		<Panel x={1760} y={160} w={208} h={250} label="5 about 250 px"><DurgaScene /></Panel>
		<Panel x={2040} y={160} w={240} h={288} label="6 silhouette">
			<rect x={-200} y={-200} width={1200} height={1400} fill="#FFFFFF" />
			<DurgaFigure pal={monoDur('#1C1814')} />
		</Panel>
		<Panel x={1380} y={700} w={300} h={360} label="7 face outline" vb="300 160 200 240"><DurgaScene st={DUR_OUT} /></Panel>
		<Panel x={1760} y={700} w={208} h={250} label="8 about 250 px outline"><DurgaScene st={DUR_OUT} /></Panel>
	</svg>
);
