import React from 'react';
import {ShivFigure, ShivHeadProfile, ShivHeadFront} from './Shiv.draft';

// Stills for Shiv (draft, 2026-11-16). Own file; Root.tsx is not touched.
// Himalaya and Kailash backdrop. Drawn in 1920x1080 units, scaled to the frame.
const Scenery: React.FC<{w: number; h: number}> = ({w, h}) => (
	<g transform={`scale(${w / 1920} ${h / 1080})`}>
		<path d="M0 700 L120 560 L230 640 L330 480 L420 600 L520 500 L640 650 L760 540 L880 640 L1000 520 L1120 640 L1240 560 L1360 660 L1480 500 L1600 630 L1720 540 L1840 640 L1920 600 L1920 1080 L0 1080 Z" fill="#A99A7C" opacity={0.7} />
		{/* Kailash: big flat pyramid behind the figure, snow cap, rock bands */}
		<path d="M1040 70 L520 960 L1040 960 Z" fill="#A08E6E" />
		<path d="M1040 70 L1560 960 L1040 960 Z" fill="#7E6E55" />
		<path d="M1040 70 L900 300 L950 270 L990 322 L1040 262 L1090 322 L1130 270 L1180 300 Z" fill="#F7F0E0" />
		<path d="M720 700 L800 752 M1230 600 L1310 690 M640 860 L720 890 M1360 820 L1450 880 M900 560 L960 620" stroke="#6B5C44" strokeWidth={6} fill="none" strokeLinecap="round" />
		{/* rock seat ledge under the figure */}
		<path d="M600 1080 L640 1000 L760 972 L1320 972 L1440 1000 L1480 1080 Z" fill="#8F8268" />
		<path d="M860 1030 L940 1010 M1120 1050 L1200 1030" stroke="#6B5C44" strokeWidth={5} fill="none" />
		{/* right side Himalaya peak with snow */}
		<path d="M1480 680 L1640 300 L1770 530 L1830 440 L1920 660 Z" fill="#B3A588" />
		<path d="M1640 300 L1598 390 L1626 376 L1652 404 L1680 372 L1712 420 L1770 530 Z" fill="#F3EBDA" opacity={0.9} />
		<path d="M0 860 Q240 780 480 840 T960 820 T1440 840 T1920 800 L1920 1080 L0 1080 Z" fill="#8F8268" opacity={0.85} />
	</g>
);

const Backdrop: React.FC<{w: number; h: number; gx?: number; gy?: number; gr?: number}> = ({w, h, gx, gy, gr = 420}) => (
	<>
		<defs>
			<linearGradient id="shBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#CDBE9B" />
				<stop offset="0.75" stopColor="#B9A987" />
				<stop offset="1" stopColor="#8F8268" />
			</linearGradient>
			<radialGradient id="shGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#F2E3B8" stopOpacity={0.75} />
				<stop offset="1" stopColor="#F2E3B8" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill="url(#shBg)" />
		<Scenery w={w} h={h} />
		{gx !== undefined && gy !== undefined && <ellipse cx={gx} cy={gy} rx={gr} ry={gr * 1.2} fill="url(#shGlow)" />}
	</>
);

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={30} textAnchor="middle" fontFamily="sans-serif">
		{t}
	</text>
);

// Hero (1920x1080): seated figure, profile, centre-right, soft glow.
export const ShivFront: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<Backdrop w={1920} h={1080} gx={1000} gy={640} gr={460} />
		<g transform="translate(1040 1000) scale(0.8)">
			<ShivFigure outline />
		</g>
	</svg>
);

// Sheet with outline (2400x1400).
const SheetBase: React.FC<{outline: boolean}> = ({outline}) => {
	// Profile head cell: head centre placed at (cx, cy) with scale s.
	const headP = (cx: number, cy: number, s: number, mood: 'calm' | 'fierce') => (
		<g transform={`translate(${cx} ${cy}) scale(${s}) translate(20 800)`}>
			<ShivHeadProfile outline={outline} mood={mood} />
		</g>
	);
	const headF = (cx: number, cy: number, s: number, mood: 'calm' | 'fierce') => (
		<g transform={`translate(${cx} ${cy}) scale(${s}) translate(0 800)`}>
			<ShivHeadFront outline={outline} mood={mood} />
		</g>
	);
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<Backdrop w={2400} h={1400} />
			<Label x={450} y={240} t="1 seated, profile (main)" />
			<g transform="translate(450 900) scale(0.5)">
				<ShivFigure outline={outline} />
			</g>
			<Label x={1013} y={240} t="2 about 250 px tall" />
			<g transform="translate(1013 900) scale(0.223)">
				<ShivFigure outline={outline} />
			</g>
			<rect x={1300} y={300} width={500} height={640} rx={14} fill="#E8DCC4" />
			<Label x={1550} y={240} t="3 silhouette" />
			<g transform="translate(1590 900) scale(0.5)">
				<ShivFigure outline={false} mono="#2E2622" />
			</g>
			<Label x={400} y={1270} t="4 face calm, profile" />
			{headP(400, 1120, 0.7, 'calm')}
			<Label x={800} y={1270} t="5 face fierce, profile" />
			{headP(800, 1120, 0.7, 'fierce')}
			<Label x={1200} y={1270} t="6 front face, calm" />
			{headF(1200, 1120, 0.7, 'calm')}
			<Label x={1600} y={1270} t="7 front face, fierce" />
			{headF(1600, 1120, 0.7, 'fierce')}
		</svg>
	);
};

export const ShivSheet: React.FC = () => <SheetBase outline={true} />;
export const ShivSheetNoOutline: React.FC = () => <SheetBase outline={false} />;

// Full figure at about 250 px tall (frame 400x300).
export const ShivSmall: React.FC = () => (
	<svg width={400} height={300} viewBox="0 0 400 300" style={{display: 'block'}}>
		<Backdrop w={400} h={300} gx={200} gy={150} gr={170} />
		<g transform="translate(213 270) scale(0.223)">
			<ShivFigure outline />
		</g>
	</svg>
);

// Main pose as a flat dark shape on light paper.
export const ShivSilhouette: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<rect width={1920} height={1080} fill="#E8DCC4" />
		<g transform="translate(1040 1000) scale(0.8)">
			<ShivFigure outline={false} mono="#2E2622" />
		</g>
	</svg>
);
