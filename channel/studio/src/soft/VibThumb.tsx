import React from 'react';
import {AbsoluteFill} from 'remotion';
import {V2Figure, V2_CAST} from './cast/V2Cast';
import {VibhishanFigure} from './cast/Vibhishan.v2.draft';
import {V2Set} from '../stage/v2-sets';

// Vibhishana film thumbnail, 1280x720. Drawn in a 1920x1080 space and scaled down.
// Main subject: Vibhishana (v2 cast, lit), face about a quarter of the frame height, lamp glow from below.
// Four companions smaller, low and beside him. Tiny vanara army along the bottom-left.
// Text on the empty sky at top-left. Bottom-right corner kept free (YouTube time stamp).
const COMP = ['comp1', 'comp2', 'comp3', 'comp4'];
const COMP_X = [300, 500, 690, 880];
const VAN = ['hanuman', 'sugriva', 'angada', 'jambavan'];
const VAN_X = [60, 200, 330, 450];

export const VibThumb: React.FC = () => (
	<AbsoluteFill style={{background: '#2B2540'}}>
		<svg width={1280} height={720} viewBox="0 0 1920 1080">
			<defs>
				<radialGradient id="vtGlow" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0" stopColor="#FFD98A" stopOpacity={0.75} />
					<stop offset="0.5" stopColor="#F2A65A" stopOpacity={0.3} />
					<stop offset="1" stopColor="#F2A65A" stopOpacity={0} />
				</radialGradient>
				<linearGradient id="vtLift" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#FFC55A" stopOpacity={0} />
					<stop offset="0.55" stopColor="#FFC55A" stopOpacity={0.34} />
					<stop offset="1" stopColor="#FFB347" stopOpacity={0.6} />
				</linearGradient>
			</defs>
			<V2Set set="akh" g={4.5} f={40} nite={0.2} light={0.9} />
			<ellipse cx={1250} cy={760} rx={520} ry={420} fill="url(#vtGlow)" />
			{COMP.map((k, i) => (
				<g key={k} transform={`translate(${COMP_X[i]} 1030) scale(0.62)`}>
					<V2Figure cfg={V2_CAST[k].cfg} pose={V2_CAST[k].pose ?? 'stand'} mood={V2_CAST[k].mood ?? 'calm'} />
				</g>
			))}
			{VAN.map((k, i) => (
				<g key={k} transform={`translate(${VAN_X[i]} 1070) scale(0.2)`}>
					<V2Figure cfg={V2_CAST[k].cfg} pose={V2_CAST[k].pose ?? 'stand'} mood={V2_CAST[k].mood ?? 'calm'} />
				</g>
			))}
			<g transform="translate(1250 2013) scale(3.3)">
				<VibhishanFigure pose="stand-mala" mood="calm" />
			</g>
			{/* lift rect removed 2026-11-16: it showed as a see-through box on the face */}
			<text x={90} y={290} fontSize={200} fontWeight={800} fill="#FFD76A" stroke="#2A1408" strokeWidth={16} paintOrder="stroke" fontFamily="'Kohinoor Devanagari','Noto Sans Devanagari','Arial Unicode MS',sans-serif">पाँच बार,</text>
			<text x={90} y={470} fontSize={200} fontWeight={800} fill="#FFF3D0" stroke="#2A1408" strokeWidth={16} paintOrder="stroke" fontFamily="'Kohinoor Devanagari','Noto Sans Devanagari','Arial Unicode MS',sans-serif">एक बात</text>
		</svg>
	</AbsoluteFill>
);
