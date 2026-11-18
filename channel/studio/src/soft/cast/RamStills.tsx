import React from 'react';
import {RamFigure, RamScene, PAL} from './Ram.draft';

// Sheet (2400x1400): four poses in a row, silhouette and 250 px figure below. Stills only.
export const RamSheet: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		<defs>
			<linearGradient id="ramBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#9A7656" />
				<stop offset="0.7" stopColor="#6E4E38" />
				<stop offset="1" stopColor="#4A3228" />
			</linearGradient>
		</defs>
		<rect width={2400} height={1400} fill="url(#ramBg)" />
		{[
			{x: 300, label: '1 hero, outline', o: {pose: 'hero' as const, outline: true}},
			{x: 900, label: '2 hero, no outline', o: {pose: 'hero' as const, outline: false}},
			{x: 1500, label: '3 idle, outline', o: {pose: 'idle' as const, outline: true}},
			{x: 2100, label: '4 idle, no outline', o: {pose: 'idle' as const, outline: false}},
		].map((f) => (
			<g key={f.label}>
				<text x={f.x} y={90} fill={PAL.dot} fontSize={34} textAnchor="middle" fontFamily="sans-serif">{f.label}</text>
				<g transform={`translate(${f.x} 640) scale(0.5)`}>
					<RamFigure {...f.o} />
				</g>
			</g>
		))}
		<text x={300} y={1000} fill={PAL.dot} fontSize={34} textAnchor="middle" fontFamily="sans-serif">5 silhouette (hero)</text>
		<g transform="translate(300 1330) scale(0.5)">
			<RamFigure pose="hero" mono="#1E1A18" />
		</g>
		<text x={900} y={1000} fill={PAL.dot} fontSize={34} textAnchor="middle" fontFamily="sans-serif">6 about 250 px tall</text>
		<g transform="translate(900 1330) scale(0.4167)">
			<RamFigure pose="hero" outline={false} />
		</g>
	</svg>
);

export const RamHero: React.FC = () => <RamScene pose="hero" outline={false} />;
export const RamHeroOutline: React.FC = () => <RamScene pose="hero" outline={true} />;
export const RamIdle: React.FC = () => <RamScene pose="idle" outline={false} />;
export const RamSmall: React.FC = () => <RamScene w={400} h={300} tx={200} ty={290} s={250 / 600} pose="hero" outline={false} glow={false} bg="#8C6748" />;
export const RamSilhouette: React.FC = () => <RamScene pose="hero" mono="#2B2420" glow={false} bg="#E8D8C0" />;
