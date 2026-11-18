import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2Figure, V2_CAST, V2Pose, V2Mood} from './V2Cast';

// Own entry for the YOUTH (young diner) stills only (Root.tsx is not touched). Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/youth-index.tsx YouthSheet <abs out.png>
const CELLS: {pose: V2Pose; mood: V2Mood; label: string}[] = [
	{pose: 'stand', mood: 'calm', label: 'STAND · CALM'},
	{pose: 'stand', mood: 'grave', label: 'STAND · GRAVE'},
	{pose: 'stand', mood: 'smile', label: 'STAND · SMILE'},
	{pose: 'sit', mood: 'grave', label: 'SIT · GRAVE'},
];

const YouthSheet: React.FC = () => {
	const cw = 2400 / CELLS.length;
	const y = 1000;
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="yBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#2B2540" />
					<stop offset="0.6" stopColor="#4B3148" />
					<stop offset="1" stopColor="#6A3E3A" />
				</linearGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#yBg)" />
			{CELLS.map((c, i) => {
				const x = cw * i + cw / 2;
				return (
					<g key={c.label}>
						<g transform={`translate(${x} ${y}) scale(0.9)`}>
							<V2Figure cfg={V2_CAST.youth.cfg} pose={c.pose} mood={c.mood} />
						</g>
						<text x={x} y={y + 60} fill="#FFE2A6" fontSize={34} fontWeight={700} textAnchor="middle" fontFamily="sans-serif">{c.label}</text>
					</g>
				);
			})}
		</svg>
	);
};

const YouthRoot: React.FC = () => (
	<Composition id="YouthSheet" component={YouthSheet} width={2400} height={1400} fps={30} durationInFrames={1} defaultProps={{}} />
);

registerRoot(YouthRoot);
