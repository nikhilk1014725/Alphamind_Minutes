import React from 'react';
import {LakFigure, LakScene, LAK, LakOpts} from './Lakshman.draft';

// Sheet (2400x1400): row 1 = front stand, profile stand, 4 walk keys; row 2 = silhouette, about 250 px tall.
const LakSheetBase: React.FC<{outline: boolean}> = ({outline}) => {
	const row1: {x: number; label: string; o: LakOpts}[] = [
		{x: 230, label: '1 front stand', o: {face: 'front', outline}},
		{x: 600, label: '2 profile stand', o: {face: 'profile', outline}},
		{x: 970, label: '3 walk key 1', o: {face: 'profile', walk: 0, outline}},
		{x: 1340, label: '4 walk key 2', o: {face: 'profile', walk: 1, outline}},
		{x: 1710, label: '5 walk key 3', o: {face: 'profile', walk: 2, outline}},
		{x: 2080, label: '6 walk key 4', o: {face: 'profile', walk: 3, outline}},
	];
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="lakBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#6F7A5C" />
					<stop offset="0.7" stopColor="#4B5540" />
					<stop offset="1" stopColor="#2C3426" />
				</linearGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#lakBg)" />
			{row1.map((f) => (
				<g key={f.label}>
					<text x={f.x} y={400} fill={LAK.dotRow} fontSize={32} textAnchor="middle" fontFamily="sans-serif">
						{f.label}
					</text>
					<g transform={`translate(${f.x} 760) scale(0.5)`}>
						<LakFigure {...f.o} />
					</g>
				</g>
			))}
			<text x={230} y={1010} fill={LAK.dotRow} fontSize={32} textAnchor="middle" fontFamily="sans-serif">
				7 silhouette (front)
			</text>
			<g transform="translate(230 1300) scale(0.4)">
				<LakFigure face="front" mono="#1E1A18" />
			</g>
			<text x={600} y={1010} fill={LAK.dotRow} fontSize={32} textAnchor="middle" fontFamily="sans-serif">
				8 about 250 px tall
			</text>
			<g transform="translate(600 1300) scale(0.4125)">
				<LakFigure face="front" outline={outline} />
			</g>
		</svg>
	);
};

export const LakFront: React.FC = () => <LakScene face="front" outline={true} />;
export const LakSheet: React.FC = () => <LakSheetBase outline={true} />;
export const LakSheetNoOutline: React.FC = () => <LakSheetBase outline={false} />;
export const LakSmall: React.FC = () => (
	<LakScene w={400} h={300} tx={200} ty={290} s={250 / 606} face="front" outline={true} glow={false} bg="#5C6650" />
);
export const LakSilhouette: React.FC = () => <LakScene face="front" mono="#2E2418" glow={false} bg="#E8DCC4" />;
