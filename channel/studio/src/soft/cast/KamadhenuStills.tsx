import React from 'react';
import {KamadhenuFigure, KamadhenuBackdrop, KAM_S} from './Kamadhenu.draft';

// Stills for the sketch-based Kamadhenu / Nandini draft (2026-11-16). Own file.
// Figure canvas is 800 x 960 units. Nested <svg> with a viewBox crops each panel.

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={26} textAnchor="start" fontFamily="sans-serif">
		{t}
	</text>
);

// Figure height on the small still: units 330..860 (530 units) scaled to about 250 px.
const SMALL_S = 250 / 530;
const SMALL_TX = 150 - 420 * SMALL_S;
const SMALL_TY = 14 - 330 * SMALL_S;

// Hero frame, no outline (sketch-like flat look), portrait 1200 x 1440.
export const KamadhenuFront: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<KamadhenuBackdrop />
		<KamadhenuFigure outline={false} />
	</svg>
);

// Silhouette: flat dark figure on light paper, same frame size.
export const KamadhenuSilhouette: React.FC = () => (
	<svg width={1200} height={1440} viewBox="0 0 800 960" style={{display: 'block'}}>
		<rect width={800} height={960} fill={KAM_S.paper} />
		<KamadhenuFigure mono={KAM_S.sil} />
	</svg>
);

// About 250 px tall, frame 300 x 280.
export const KamadhenuSmall: React.FC = () => (
	<svg width={300} height={280} viewBox="0 0 300 280" style={{display: 'block'}}>
		<g transform={`translate(${SMALL_TX} ${SMALL_TY}) scale(${SMALL_S})`}>
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={false} />
		</g>
	</svg>
);

// Sheet for checks. outline = true gives the edged sheet, false the no-outline sheet.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#1B2640" />

		<Label x={40} y={52} t={outline ? '1 full figure, outline' : '1 full figure, no outline'} />
		<svg x={40} y={70} width={560} height={672} viewBox="0 0 800 960">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>

		<Label x={640} y={52} t="2 silhouette" />
		<svg x={640} y={70} width={560} height={672} viewBox="0 0 800 960">
			<rect width={800} height={960} fill={KAM_S.paper} />
			<KamadhenuFigure mono={KAM_S.sil} />
		</svg>

		<Label x={1240} y={52} t="3 about 250 px tall" />
		<svg x={1240} y={70} width={300} height={280} viewBox="0 0 300 280">
			<g transform={`translate(${SMALL_TX} ${SMALL_TY}) scale(${SMALL_S})`}>
				<KamadhenuBackdrop />
				<KamadhenuFigure outline={outline} />
			</g>
		</svg>

		<Label x={1580} y={52} t="4 head, horns, tilak, muzzle" />
		<svg x={1580} y={70} width={400} height={400} viewBox="150 320 190 190">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>

		<Label x={1240} y={512} t="5 saffron cloth, red dot, hem" />
		<svg x={1240} y={530} width={300} height={260} viewBox="340 440 320 240">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>

		<Label x={40} y={800} t="6 four legs, hooves" />
		<svg x={40} y={818} width={520} height={266} viewBox="230 600 440 264">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>

		<Label x={600} y={800} t="7 garland, bell, neck join" />
		<svg x={600} y={818} width={300} height={280} viewBox="210 470 130 170">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>

		<Label x={960} y={800} t="8 tail and rump" />
		<svg x={960} y={818} width={200} height={280} viewBox="600 500 140 350">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>

		<Label x={1240} y={842} t="9 hump and withers" />
		<svg x={1240} y={860} width={300} height={260} viewBox="290 370 200 130">
			<KamadhenuBackdrop />
			<KamadhenuFigure outline={outline} />
		</svg>
	</svg>
);

export const KamadhenuSheet: React.FC = () => <Sheet outline={true} />;
export const KamadhenuSheetNoOutline: React.FC = () => <Sheet outline={false} />;
