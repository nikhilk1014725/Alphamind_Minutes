import React from 'react';
import {VibhishanFigure, VibhishanScene, PAL} from './Vibhishan.draft';

// Stills only (no render of video). Used by vibhishan-index.tsx.

export const VibFront: React.FC = () => <VibhishanScene pose="stand-mala" outline={false} />;

// Sheet (2400x1400): top row = 2 poses, silhouette, 250 px figure; bottom row = 3 faces + mala hand close-up.
// Outline on or off comes from the prop (outline=true or false), so both sheets use one layout.
// Face crops: viewBox "-104 -600 184 232" covers the whole crown (finial tip y -594, flag x -96) and the full face
// (down to the jaw, y about -380). Crop box is 184 x 232, so the svg is 276 x 348 (same ratio, 1.5x scale).
export const VibSheet: React.FC<{outline?: boolean}> = ({outline = true}) => {
	const label = (x: number, y: number, t: string) => (
		<text x={x} y={y} fill={PAL.dot} fontSize={34} textAnchor="middle" fontFamily="sans-serif">{t}</text>
	);
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="vibSheetBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#9A7656" />
					<stop offset="0.7" stopColor="#6E4E38" />
					<stop offset="1" stopColor="#4A3228" />
				</linearGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#vibSheetBg)" />
			{label(300, 120, `1 stand-mala (${outline ? 'outline' : 'no outline'})`)}
			<g transform="translate(300 720) scale(0.62)">
				<VibhishanFigure pose="stand-mala" outline={outline} />
			</g>
			{label(900, 120, `2 stand-low (${outline ? 'outline' : 'no outline'})`)}
			<g transform="translate(900 720) scale(0.62)">
				<VibhishanFigure pose="stand-low" outline={outline} />
			</g>
			{label(1500, 120, '3 silhouette')}
			<g transform="translate(1500 720) scale(0.62)">
				<VibhishanFigure pose="stand-mala" mono="#2B1D16" />
			</g>
			{label(2100, 120, '4 about 250 px tall')}
			<g transform="translate(2100 720) scale(0.408)">
				<VibhishanFigure pose="stand-mala" outline={outline} />
			</g>
			{label(300, 1000, '5 face: calm (default)')}
			<svg x={162} y={1030} width={276} height={348} viewBox="-104 -600 184 232" style={{overflow: 'hidden'}}>
				<rect x={-104} y={-600} width={184} height={232} fill="#8C6748" />
				<VibhishanFigure pose="stand-mala" outline={outline} mood="calm" />
			</svg>
			{label(900, 1000, '6 face: grave (sad counsel)')}
			<svg x={762} y={1030} width={276} height={348} viewBox="-104 -600 184 232" style={{overflow: 'hidden'}}>
				<rect x={-104} y={-600} width={184} height={232} fill="#8C6748" />
				<VibhishanFigure pose="stand-mala" outline={outline} mood="grave" />
			</svg>
			{label(1500, 1000, '7 face: firm (to Ravana)')}
			<svg x={1362} y={1030} width={276} height={348} viewBox="-104 -600 184 232" style={{overflow: 'hidden'}}>
				<rect x={-104} y={-600} width={184} height={232} fill="#8C6748" />
				<VibhishanFigure pose="stand-mala" outline={outline} mood="firm" />
			</svg>
			{label(2100, 1000, '8 mala hand close-up')}
			<svg x={1960} y={1030} width={280} height={340} viewBox="-50 -360 110 130" style={{overflow: 'hidden'}}>
				<rect x={-50} y={-360} width={110} height={130} fill="#8C6748" />
				<VibhishanFigure pose="stand-mala" outline={outline} />
			</svg>
		</svg>
	);
};

export const VibSmall: React.FC = () => (
	<VibhishanScene w={400} h={300} tx={200} ty={282} s={250 / 612} pose="stand-mala" outline={false} glow={false} bg="#8C6748" />
);

export const VibSilhouette: React.FC = () => (
	<VibhishanScene pose="stand-mala" mono="#2B1D16" glow={false} bg="#E8D8C0" />
);
