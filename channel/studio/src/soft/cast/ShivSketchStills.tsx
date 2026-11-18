import React from 'react';
import {ShivSketchFigure, ShivSketchBackdrop, SK} from './ShivSketch.draft';

// Stills for the sketch-based Shiv draft (2026-11-16). Own file. Old Shiv stills are untouched.
// Canvas of the figure is 800 x 960 units; a nested <svg> with a viewBox crops each panel.

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={26} textAnchor="start" fontFamily="sans-serif">
		{t}
	</text>
);

// Full figure with scenery, 1920 x 1080 hero frame.
export const ShSkFront: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<rect width={1920} height={1080} fill={SK.sky} />
		<g transform="translate(510 0) scale(1.125)">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline />
		</g>
	</svg>
);

// Silhouette: flat dark figure on light paper, same frame size.
export const ShSkSilhouette: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<rect width={1920} height={1080} fill="#E8DCC4" />
		<g transform="translate(510 0) scale(1.125)">
			<ShivSketchFigure mono="#2E2622" />
		</g>
	</svg>
);

// Figure at about 250 px tall (frame 400 x 300). Ground line at y=280.
export const ShSkSmall: React.FC = () => (
	<svg width={400} height={300} viewBox="0 0 400 300" style={{display: 'block'}}>
		<rect width={400} height={300} fill={SK.sky} />
		<g transform="translate(200 280) scale(0.31) translate(-400 -870)">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline />
		</g>
	</svg>
);

// Sheet for checks. outline = true gives the edged sheet, false the no-outline sheet.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<rect width={2400} height={1400} fill="#1B2640" />

		<Label x={40} y={52} t={outline ? '1 full figure, outline' : '1 full figure, no outline'} />
		<svg x={40} y={70} width={560} height={672} viewBox="0 0 800 960">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline={outline} />
		</svg>

		<Label x={640} y={52} t="2 silhouette" />
		<svg x={640} y={70} width={560} height={672} viewBox="0 0 800 960">
			<rect width={800} height={960} fill="#E8DCC4" />
			<ShivSketchFigure mono="#2E2622" />
		</svg>

		<Label x={1240} y={52} t="3 about 250 px tall" />
		<svg x={1240} y={70} width={400} height={300} viewBox="0 0 400 300">
			<rect width={400} height={300} fill={SK.sky} />
			<g transform="translate(200 280) scale(0.31) translate(-400 -870)">
				<ShivSketchBackdrop />
				<ShivSketchFigure outline={outline} />
			</g>
		</svg>

		<Label x={1700} y={52} t="4 seven hoods (fan)" />
		<svg x={1700} y={70} width={660} height={433} viewBox="80 60 640 420">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline={outline} />
		</svg>

		<Label x={40} y={800} t="5 head and crown" />
		<svg x={40} y={818} width={440} height={484} viewBox="250 80 300 330">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline={outline} />
		</svg>

		<Label x={520} y={800} t="6 hands, armlets, trishul" />
		<svg x={520} y={818} width={360} height={430} viewBox="250 540 300 340">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline={outline} />
		</svg>

		<Label x={920} y={800} t="7 feet and pants" />
		<svg x={920} y={818} width={360} height={430} viewBox="270 600 260 280">
			<ShivSketchBackdrop />
			<ShivSketchFigure outline={outline} />
		</svg>
	</svg>
);

export const ShSkSheet: React.FC = () => <Sheet outline={true} />;
export const ShSkSheetNoOutline: React.FC = () => <Sheet outline={false} />;
