import React from 'react';
import {BrahmaSketchFigure, SketchBg, monoPal} from './BrahmaSketch.draft';

// Stills only (sketch look). Figure units = the bible sketch (800 x 960); the frame scales it so the figure is full height.
const MONO = '#1C1814';

const Frame: React.FC<{w: number; h: number; bg: boolean}> = ({w, h, bg}) => (
	<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
		{!bg && <rect width={w} height={h} fill="#FFFFFF" />}
		<g transform={`translate(${w / 2} 0) scale(${h / 960}) translate(-400 0)`}>
			{bg && <SketchBg />}
			<BrahmaSketchFigure pal={bg ? undefined : monoPal(MONO)} />
		</g>
	</svg>
);

export const BrahmaSketchHero: React.FC = () => <Frame w={1920} h={1080} bg />;
export const BrahmaSketchSmall: React.FC = () => <Frame w={300} h={250} bg />;
export const BrahmaSketchSilhouette: React.FC = () => <Frame w={1920} h={1080} bg={false} />;

// Sheet: 1 full figure, 2 face close-up, 3 about 250 px tall, 4 silhouette.
export const BrahmaSketchSheet: React.FC = () => {
	const lab = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<rect width={2400} height={1400} fill="#24264A" />
			<text x={400} y={120} {...lab}>1 full, sketch look</text>
			<svg x={40} y={160} width={720} height={864} viewBox="0 0 800 960"><SketchBg /><BrahmaSketchFigure /></svg>
			<text x={1100} y={120} {...lab}>2 face close-up</text>
			<svg x={800} y={170} width={600} height={496} viewBox="200 120 400 330"><SketchBg /><BrahmaSketchFigure /></svg>
			<text x={1604} y={120} {...lab}>3 about 250 px tall</text>
			<svg x={1500} y={160} width={208} height={250} viewBox="0 0 800 960"><SketchBg /><BrahmaSketchFigure /></svg>
			<text x={2040} y={120} {...lab}>4 silhouette</text>
			<svg x={1800} y={160} width={480} height={576} viewBox="0 0 800 960">
				<rect x={-1000} y={-100} width={2800} height={1200} fill="#FFFFFF" />
				<BrahmaSketchFigure pal={monoPal(MONO)} />
			</svg>
		</svg>
	);
};
