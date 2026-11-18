import React from 'react';
import {GoldenDeerFigure, GoldenDeerBackdrop, GD_S} from './GoldenDeer.draft';

// Stills for the sketch-based golden deer draft (2026-11-16). Own file.
// Figure canvas is 800 x 960 units. Nested <svg> with a viewBox crops each panel.

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={26} textAnchor="start" fontFamily="sans-serif">
		{t}
	</text>
);

// Figure height on the small still: units 210..860 (650 units) scaled to about 250 px.
const SMALL_S = 250 / 650;

// Hero frame, sketch-like scene without outline (1200 x 1440, portrait like the bible sketch).
export const GoldenDeerFront: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<GoldenDeerBackdrop />
		<GoldenDeerFigure />
	</svg>
);

// Silhouette: flat dark figure on light paper, same frame size.
export const GoldenDeerSilhouette: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect width={800} height={960} fill={GD_S.paper} />
		<GoldenDeerFigure mono={GD_S.sil} />
	</svg>
);

// About 250 px tall, frame 300 x 280.
export const GoldenDeerSmall: React.FC = () => (
	<svg width={300} height={280} viewBox="0 0 300 280" style={{display: 'block'}}>
		<g transform={`translate(${150 - 400 * SMALL_S} ${14 - 210 * SMALL_S}) scale(${SMALL_S})`}>
			<GoldenDeerBackdrop />
			<GoldenDeerFigure />
		</g>
	</svg>
);

// Sheet for checks. outline = true gives the edged sheet, false the no-outline sheet.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#1B2640" />

		<Label x={40} y={52} t={outline ? '1 full figure, outline' : '1 full figure, no outline'} />
		<svg x={40} y={70} width={560} height={672} viewBox="0 0 800 960">
			<GoldenDeerBackdrop />
			<GoldenDeerFigure outline={outline} />
		</svg>

		<Label x={640} y={52} t="2 silhouette" />
		<svg x={640} y={70} width={560} height={672} viewBox="0 0 800 960">
			<rect width={800} height={960} fill={GD_S.paper} />
			<GoldenDeerFigure mono={GD_S.sil} />
		</svg>

		<Label x={1240} y={52} t="3 about 250 px tall" />
		<svg x={1240} y={70} width={300} height={280} viewBox="0 0 300 280">
			<g transform={`translate(${150 - 400 * SMALL_S} ${14 - 210 * SMALL_S}) scale(${SMALL_S})`}>
				<GoldenDeerBackdrop />
				<GoldenDeerFigure outline={outline} />
			</g>
		</svg>

		<Label x={1580} y={52} t="4 head, neck join, ear, eye" />
		<svg x={1580} y={70} width={397} height={468} viewBox="150 190 280 330">
			<GoldenDeerBackdrop />
			<GoldenDeerFigure outline={outline} />
		</svg>

		<Label x={1240} y={402} t="5 antlers, gems, sparkles" />
		<svg x={1240} y={420} width={300} height={229} viewBox="200 180 240 183">
			<GoldenDeerBackdrop />
			<GoldenDeerFigure outline={outline} />
		</svg>

		<Label x={40} y={800} t="6 legs and hooves" />
		<svg x={40} y={818} width={520} height={260} viewBox="280 690 360 180">
			<GoldenDeerBackdrop />
			<GoldenDeerFigure outline={outline} />
		</svg>

		<Label x={600} y={800} t="7 coat spots and neck" />
		<svg x={600} y={818} width={300} height={280} viewBox="300 500 256 240">
			<GoldenDeerBackdrop />
			<GoldenDeerFigure outline={outline} />
		</svg>

		<Label x={960} y={800} t="8 tail" />
		<svg x={960} y={818} width={200} height={280} viewBox="540 470 130 180">
			<GoldenDeerBackdrop />
			<GoldenDeerFigure outline={outline} />
		</svg>
	</svg>
);

export const GoldenDeerSheet: React.FC = () => <Sheet outline={true} />;
export const GoldenDeerSheetNoOutline: React.FC = () => <Sheet outline={false} />;
