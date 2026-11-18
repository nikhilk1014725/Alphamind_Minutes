import React from 'react';
import {AshvaFigure, AshvaBackdrop, ASH_S} from './Ashva.draft';

// Stills for the sketch-based Ashva draft (2026-11-16). Own file.
// Figure canvas is 800 x 960 units. Nested <svg> with a viewBox crops each panel.

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={26} textAnchor="start" fontFamily="sans-serif">
		{t}
	</text>
);

// Figure height on the small still: units 252..858 (606 units) scaled to about 250 px.
const SMALL_S = 250 / 610;
const SMALL_TX = 150 - 426 * SMALL_S;
const SMALL_TY = 14 - 252 * SMALL_S;

// Hero frame, sketch-like scene with outline (1200 x 1440, portrait like the bible sketch).
export const AshvaFront: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<AshvaBackdrop />
		<AshvaFigure outline />
	</svg>
);

// Silhouette: flat dark figure on light paper, same frame size.
export const AshvaSilhouette: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect width={800} height={960} fill={ASH_S.paper} />
		<AshvaFigure mono={ASH_S.sil} />
	</svg>
);

// About 250 px tall, frame 300 x 280.
export const AshvaSmall: React.FC = () => (
	<svg width={300} height={280} viewBox="0 0 300 280" style={{display: 'block'}}>
		<g transform={`translate(${SMALL_TX} ${SMALL_TY}) scale(${SMALL_S})`}>
			<AshvaBackdrop />
			<AshvaFigure outline />
		</g>
	</svg>
);

// Sheet for checks. outline = true gives the edged sheet, false the no-outline sheet.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#1B2640" />

		<Label x={40} y={52} t={outline ? '1 full figure, outline' : '1 full figure, no outline'} />
		<svg x={40} y={70} width={560} height={672} viewBox="0 0 800 960">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>

		<Label x={640} y={52} t="2 silhouette" />
		<svg x={640} y={70} width={560} height={672} viewBox="0 0 800 960">
			<rect width={800} height={960} fill={ASH_S.paper} />
			<AshvaFigure mono={ASH_S.sil} />
		</svg>

		<Label x={1240} y={52} t="3 about 250 px tall" />
		<svg x={1240} y={70} width={300} height={280} viewBox="0 0 300 280">
			<g transform={`translate(${SMALL_TX} ${SMALL_TY}) scale(${SMALL_S})`}>
				<AshvaBackdrop />
				<AshvaFigure outline={outline} />
			</g>
		</svg>

		<Label x={1580} y={52} t="4 head, plume, plate, bridle" />
		<svg x={1580} y={70} width={400} height={400} viewBox="120 240 230 230">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>

		<Label x={1240} y={512} t="5 saddle cloth, kadhai, hem" />
		<svg x={1240} y={530} width={300} height={260} viewBox="360 440 300 260">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>

		<Label x={40} y={800} t="6 four legs, hooves" />
		<svg x={40} y={818} width={520} height={266} viewBox="230 600 440 258">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>

		<Label x={600} y={800} t="7 neck join and chest" />
		<svg x={600} y={818} width={300} height={280} viewBox="210 430 170 170">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>

		<Label x={960} y={800} t="8 tail and rump" />
		<svg x={960} y={818} width={200} height={280} viewBox="600 460 140 240">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>

		<Label x={1240} y={842} t="9 mane and withers" />
		<svg x={1240} y={860} width={300} height={260} viewBox="290 280 220 200">
			<AshvaBackdrop />
			<AshvaFigure outline={outline} />
		</svg>
	</svg>
);

export const AshvaSheet: React.FC = () => <Sheet outline={true} />;
export const AshvaSheetNoOutline: React.FC = () => <Sheet outline={false} />;
