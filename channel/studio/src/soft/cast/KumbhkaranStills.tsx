import React from 'react';
import {Kumbhkaran, KumbFigure, KumbMood} from './Kumbhkaran.draft';
import {Ravana} from '../Ravana';

// Stills only (no video render). Used by kumbhkaran-index.tsx. Feet line of the stand figure = y + 100 * s.
const BG = (id: string, w: number, h: number) => (
	<defs>
		<linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#9A7656" />
			<stop offset="0.7" stopColor="#6E4E38" />
			<stop offset="1" stopColor="#4A3228" />
		</linearGradient>
	</defs>
);

export const KumbFront: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		{BG('kfBg', 1920, 1080)}
		<rect width={1920} height={1080} fill="url(#kfBg)" />
		{/* feet at y 1010: crown tip at 1010 - 8 * 100 = 210 */}
		<Kumbhkaran x={960} y={210} s={8} outline id="kfOl" />
	</svg>
);

export const KumbSilhouette: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<rect width={1920} height={1080} fill="#E9DCC2" />
		<Kumbhkaran x={960} y={210} s={8} mono="#2B2118" id="ksSil" />
	</svg>
);

export const KumbSmall: React.FC = () => (
	<svg width={400} height={300} viewBox="0 0 400 300" style={{display: 'block'}}>
		<rect width={400} height={300} fill="#8C6748" />
		{/* 2.5 px per unit: 250 px tall; crown tip at y 30, feet at 280 */}
		<Kumbhkaran x={200} y={30} s={2.5} outline id="ksSm" />
	</svg>
);

export const KumbAsleep: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		{BG('kaBg', 1920, 1080)}
		<rect width={1920} height={1080} fill="url(#kaBg)" />
		<Kumbhkaran x={960} y={540 - 28 * 7} s={7} pose="asleep" outline id="kaOl" />
	</svg>
);

// Sheet (2400x1400). Stand figures at 5.6 px per unit (560 px tall). Ravana at 0.46 (about 363 px tall) in the
// same frame, so Kumbhkaran is about 1.5 times Ravana's height (Ravana crown tip about y -790 at s=1).
const SK = 5.6;
const GROUND = 760;
const TOP = GROUND - 100 * SK;
export const KumbSheet: React.FC<{outline?: boolean}> = ({outline = true}) => {
	const label = (x: number, y: number, t: string) => (
		<text x={x} y={y} fill="#FFF7E0" fontSize={34} textAnchor="middle" fontFamily="sans-serif">{t}</text>
	);
	const crop = (x: number, mood: KumbMood, t: string, id: string) => (
		<>
			{label(x + 138, 1000, t)}
			<svg x={x} y={1030} width={276} height={348} viewBox="-11 -1 26 33" style={{overflow: 'hidden'}}>
				<rect x={-11} y={-1} width={26} height={33} fill="#8C6748" />
				<KumbFigure mood={mood} outline={outline} id={id} />
			</svg>
		</>
	);
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			{BG('ksBg', 2400, 1400)}
			<rect width={2400} height={1400} fill="url(#ksBg)" />
			{label(400, 150, `1 stand (${outline ? 'outline' : 'no outline'})`)}
			<g transform={`translate(400 ${TOP}) scale(${SK})`}>
				<KumbFigure outline={outline} id="ks1" />
			</g>
			{label(900, 150, 'scale check: Ravana (same frame)')}
			<g transform={`translate(900 ${GROUND}) scale(0.46)`}>
				<Ravana />
			</g>
			{label(1400, 150, `2 stand (${outline ? 'no outline' : 'outline'})`)}
			<g transform={`translate(1400 ${TOP}) scale(${SK})`}>
				<KumbFigure outline={!outline} id="ks2" />
			</g>
			{label(1900, 150, '3 silhouette')}
			<g transform={`translate(1900 ${TOP}) scale(${SK})`}>
				<KumbFigure mono="#2B2118" id="ks3" />
			</g>
			{label(2250, 150, '4 about 250 px tall')}
			<g transform={`translate(2250 ${GROUND - 250}) scale(2.5)`}>
				<KumbFigure outline={outline} id="ks4" />
			</g>
			{crop(162, 'stern', '5 face: stern (default)', 'kc1')}
			{crop(562, 'angry', '6 face: angry', 'kc2')}
			{crop(962, 'sad', '7 face: sad', 'kc3')}
			{crop(1362, 'joy', '8 face: joy', 'kc4')}
			{label(1950, 1000, '9 asleep')}
			<g transform="translate(1950 1200) scale(3.2)">
				<KumbFigure pose="asleep" outline={outline} id="ks5" />
			</g>
		</svg>
	);
};
