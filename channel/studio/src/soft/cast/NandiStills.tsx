import React from 'react';
import {NandiFigure, NandiHeadFront, NandiHeadProfile, NB} from './Nandi.draft';

// Stills for Nandi (draft, 2026-11-16). Own file; Root.tsx is not touched.
const Backdrop: React.FC<{w: number; h: number; glow?: boolean; gx?: number; gy?: number; gr?: number}> = ({
	w,
	h,
	glow = true,
	gx = 0,
	gy = 0,
	gr = 400,
}) => (
	<>
		<defs>
			<linearGradient id="nBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#5E5444" />
				<stop offset="0.7" stopColor="#4A3B2E" />
				<stop offset="1" stopColor="#2E251C" />
			</linearGradient>
			<radialGradient id="nGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor={NB.glow} stopOpacity={0.55} />
				<stop offset="1" stopColor={NB.glow} stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill="url(#nBg)" />
		{glow && <ellipse cx={gx} cy={gy} rx={gr} ry={gr * 1.2} fill="url(#nGlow)" />}
	</>
);

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<text x={x} y={y} fill="#F5EBD0" fontSize={30} textAnchor="middle" fontFamily="sans-serif">
		{t}
	</text>
);

// Hero front (head close-up, outline on).
export const NandiFront: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<Backdrop w={1920} h={1080} gx={960} gy={520} gr={520} />
		<g transform="translate(960 520) scale(2.4)">
			<NandiHeadFront outline />
		</g>
	</svg>
);

const SheetBase: React.FC<{outline: boolean}> = ({outline}) => {
	// Head-only cell: head centre (290,-560) placed at (cx,cy).
	const head = (cx: number, cy: number, s: number, o: {mood?: 'calm' | 'shout'; nod?: number}) => (
		<g transform={`translate(${cx - 290 * s} ${cy + 560 * s}) scale(${s})`}>
			<NandiHeadProfile outline={outline} mood={o.mood} nod={o.nod} />
		</g>
	);
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<Backdrop w={2400} h={1400} glow={false} />
			<Label x={460} y={230} t="1 stand, side (main)" />
			<g transform="translate(444 700) scale(0.6)">
				<NandiFigure outline={outline} />
			</g>
			<Label x={1000} y={230} t="2 about 250 px tall" />
			<g transform="translate(978 700) scale(0.362)">
				<NandiFigure outline={outline} />
			</g>
			<rect x={1300} y={270} width={520} height={460} rx={14} fill="#E8DCC4" />
			<Label x={1560} y={240} t="3 silhouette" />
			<g transform="translate(1524 700) scale(0.6)">
				<NandiFigure outline={false} mono={NB.ink} />
			</g>
			<Label x={2080} y={230} t="4 tail flick" />
			<g transform="translate(2044 700) scale(0.6)">
				<NandiFigure outline={outline} tail={-14} />
			</g>
			<Label x={400} y={1270} t="5 face calm, profile" />
			{head(400, 1000, 0.9, {mood: 'calm'})}
			<Label x={800} y={1270} t="6 face shout, profile" />
			{head(800, 1000, 0.9, {mood: 'shout'})}
			<Label x={1200} y={1270} t="7 head nod (idle)" />
			{head(1200, 1000, 0.9, {nod: 8})}
			<Label x={1600} y={1270} t="8 front face" />
			<g transform="translate(1600 1010) scale(0.8)">
				<NandiHeadFront outline={outline} />
			</g>
		</svg>
	);
};

export const NandiSheet: React.FC = () => <SheetBase outline={true} />;
export const NandiSheetNoOutline: React.FC = () => <SheetBase outline={false} />;

// Full bull at about 250 px tall (frame 400x300).
export const NandiSmall: React.FC = () => (
	<svg width={400} height={300} viewBox="0 0 400 300" style={{display: 'block'}}>
		<Backdrop w={400} h={300} gx={200} gy={150} gr={170} />
		<g transform="translate(168 285) scale(0.362)">
			<NandiFigure outline />
		</g>
	</svg>
);

// Main pose as a flat dark shape on light paper.
export const NandiSilhouette: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<rect width={1920} height={1080} fill="#E8DCC4" />
		<g transform="translate(894 1000) scale(1.1)">
			<NandiFigure outline={false} mono={NB.ink} />
		</g>
	</svg>
);
