import React from 'react';
import {SheshaFigure, SheshaBackdrop, SH_S} from './Shesha.draft';

// Stills for the sketch-based Shesha draft (2026-11-16). Own file.
// Figure canvas is 800 x 960 units. Nested <svg> with a viewBox crops each panel.

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={26} textAnchor="start" fontFamily="sans-serif">
		{t}
	</text>
);

// Figure height on the small still: units 100..868 (768 units) scaled to about 250 px.
const SMALL_S = 250 / 768;

// Hero frame, sketch-like scene with outline (1200 x 1440, portrait like the bible sketch).
export const SheshaFront: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<SheshaBackdrop />
		<SheshaFigure outline />
	</svg>
);

// Silhouette: flat dark figure on light paper, same frame size.
export const SheshaSilhouette: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect width={800} height={960} fill={SH_S.paper} />
		<SheshaFigure mono="#2A2420" />
	</svg>
);

// About 250 px tall, frame 300 x 280.
export const SheshaSmall: React.FC = () => (
	<svg width={300} height={280} viewBox="0 0 300 280" style={{display: 'block'}}>
		<g transform={`translate(${150 - 400 * SMALL_S} ${14 - 100 * SMALL_S}) scale(${SMALL_S})`}>
			<SheshaBackdrop />
			<SheshaFigure outline />
		</g>
	</svg>
);

// Sheet for checks. outline = true gives the edged sheet, false the no-outline sheet.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#1B2640" />

		<Label x={40} y={52} t={outline ? '1 full figure, outline' : '1 full figure, no outline'} />
		<svg x={40} y={70} width={560} height={672} viewBox="0 0 800 960">
			<SheshaBackdrop />
			<SheshaFigure outline={outline} />
		</svg>

		<Label x={640} y={52} t="2 silhouette" />
		<svg x={640} y={70} width={560} height={672} viewBox="0 0 800 960">
			<rect width={800} height={960} fill={SH_S.paper} />
			<SheshaFigure mono="#2A2420" />
		</svg>

		<Label x={1240} y={52} t="3 about 250 px tall" />
		<svg x={1240} y={70} width={300} height={280} viewBox="0 0 300 280">
			<g transform={`translate(${150 - 400 * SMALL_S} ${14 - 100 * SMALL_S}) scale(${SMALL_S})`}>
				<SheshaBackdrop />
				<SheshaFigure outline={outline} />
			</g>
		</svg>

		<Label x={1580} y={52} t="4 seven hoods (fan)" />
		<svg x={1580} y={70} width={780} height={468} viewBox="100 80 600 360">
			<SheshaBackdrop />
			<SheshaFigure outline={outline} />
		</svg>

		<Label x={40} y={800} t="5 root, neck, throat" />
		<svg x={40} y={818} width={400} height={533} viewBox="280 90 240 320">
			<SheshaBackdrop />
			<SheshaFigure outline={outline} />
		</svg>

		<Label x={480} y={800} t="6 coils on the water" />
		<svg x={480} y={818} width={760} height={392} viewBox="90 560 620 320">
			<SheshaBackdrop />
			<SheshaFigure outline={outline} />
		</svg>

		<Label x={1280} y={800} t="7 centre hood: eye, mani, tongue" />
		<svg x={1280} y={818} width={400} height={500} viewBox="320 90 160 200">
			<SheshaBackdrop />
			<SheshaFigure outline={outline} />
		</svg>
	</svg>
);

export const SheshaSheet: React.FC = () => <Sheet outline={true} />;
export const SheshaSheetNoOutline: React.FC = () => <Sheet outline={false} />;
