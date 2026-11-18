import React from 'react';
import {AiravataFigure, AirBackdrop, AIR_S} from './Airavata.draft';

// Stills for the sketch-based Airavata draft (2026-11-16). Own file.
// Figure canvas is 800 x 960 units. Nested <svg> with a viewBox crops each panel.

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={26} textAnchor="start" fontFamily="sans-serif">
		{t}
	</text>
);

// Figure height on the small still: units 240..870 (630 units) scaled to about 250 px.
const SMALL_S = 250 / 630;

// Hero frame, sketch-like scene with outline (1200 x 1440, portrait like the bible sketch).
export const AiravataFront: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<AirBackdrop />
		<AiravataFigure outline />
	</svg>
);

// Silhouette: flat dark figure on light paper, same frame size.
export const AiravataSilhouette: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect width={800} height={960} fill={AIR_S.paper} />
		<AiravataFigure mono={AIR_S.sil} />
	</svg>
);

// About 250 px tall, frame 300 x 280.
export const AiravataSmall: React.FC = () => (
	<svg width={300} height={280} viewBox="0 0 300 280" style={{display: 'block'}}>
		<g transform={`translate(${150 - 395 * SMALL_S} ${14 - 240 * SMALL_S}) scale(${SMALL_S})`}>
			<AirBackdrop />
			<AiravataFigure outline />
		</g>
	</svg>
);

// Sheet for checks. outline = true gives the edged sheet, false the no-outline sheet.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#1B2640" />

		<Label x={40} y={52} t={outline ? '1 full figure, outline' : '1 full figure, no outline'} />
		<svg x={40} y={70} width={560} height={672} viewBox="0 0 800 960">
			<AirBackdrop />
			<AiravataFigure outline={outline} />
		</svg>

		<Label x={640} y={52} t="2 silhouette" />
		<svg x={640} y={70} width={560} height={672} viewBox="0 0 800 960">
			<rect width={800} height={960} fill={AIR_S.paper} />
			<AiravataFigure mono={AIR_S.sil} />
		</svg>

		<Label x={1240} y={52} t="3 about 250 px tall" />
		<svg x={1240} y={70} width={300} height={280} viewBox="0 0 300 280">
			<g transform={`translate(${150 - 395 * SMALL_S} ${14 - 240 * SMALL_S}) scale(${SMALL_S})`}>
				<AirBackdrop />
				<AiravataFigure outline={outline} />
			</g>
		</svg>

		<Label x={1580} y={52} t="4 head, four tusks, ear, ruby plate" />
		<svg x={1580} y={70} width={397} height={468} viewBox="90 360 280 330">
			<AirBackdrop />
			<AiravataFigure outline={outline} />
		</svg>

		<Label x={1240} y={402} t="5 howdah, chhatri, caparison" />
		<svg x={1240} y={420} width={300} height={229} viewBox="280 230 340 260">
			<AirBackdrop />
			<AiravataFigure outline={outline} />
		</svg>

		<Label x={40} y={800} t="6 legs, anklets, bells" />
		<svg x={40} y={818} width={520} height={266} viewBox="190 660 430 220">
			<AirBackdrop />
			<AiravataFigure outline={outline} />
		</svg>

		<Label x={600} y={800} t="7 trunk tip and feet" />
		<svg x={600} y={818} width={300} height={280} viewBox="110 740 150 140">
			<AirBackdrop />
			<AiravataFigure outline={outline} />
		</svg>

		<Label x={960} y={800} t="8 tail and back" />
		<svg x={960} y={818} width={200} height={280} viewBox="560 470 200 280">
			<AirBackdrop />
			<AiravataFigure outline={outline} />
		</svg>
	</svg>
);

export const AiravataSheet: React.FC = () => <Sheet outline={true} />;
export const AiravataSheetNoOutline: React.FC = () => <Sheet outline={false} />;
