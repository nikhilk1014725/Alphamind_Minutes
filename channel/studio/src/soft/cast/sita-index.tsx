import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2Figure, V2_CAST, V2Pose, V2Mood} from './V2Cast';

// Own entry for the new Sita and Rama-king sheets only (Root.tsx is not touched). Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/sita-index.tsx SitaSheet <abs out.png> --props='{"who":"sita"}'
//   npx remotion still src/soft/cast/sita-index.tsx SitaSheet <abs out.png> --props='{"who":"ramaKing"}'
// Bottom row of each sheet = the same figures at about 250 px high (small-size check).
type Cell = {pose: V2Pose; mood: V2Mood; label: string};
const SHEETS: Record<string, {id: string; cells: Cell[]}> = {
	sita: {
		id: 'sita',
		cells: [
			{pose: 'stand', mood: 'calm', label: 'STAND · CALM'},
			{pose: 'stand', mood: 'grave', label: 'STAND · GRAVE'},
			{pose: 'namaste', mood: 'grave', label: 'NAMASTE · GRAVE'},
			{pose: 'sit', mood: 'grave', label: 'SIT · GRAVE'},
		],
	},
	ramaKing: {
		id: 'ramaKing',
		cells: [
			{pose: 'stand', mood: 'calm', label: 'STAND · CALM'},
			{pose: 'raise', mood: 'calm', label: 'RAISE · CALM'},
		],
	},
};

const SitaSheet: React.FC<{who?: string}> = ({who = 'sita'}) => {
	const sheet = SHEETS[who] ?? SHEETS.sita;
	const cfg = V2_CAST[sheet.id].cfg;
	const cw = 2400 / sheet.cells.length;
	const y = 1000;
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="sitaBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#2B2540" />
					<stop offset="0.6" stopColor="#4B3148" />
					<stop offset="1" stopColor="#6A3E3A" />
				</linearGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#sitaBg)" />
			{sheet.cells.map((c, i) => {
				const x = cw * i + cw / 2;
				return (
					<g key={c.label}>
						<g transform={`translate(${x} ${y}) scale(0.9)`}>
							<V2Figure cfg={cfg} pose={c.pose} mood={c.mood} />
						</g>
						<g transform={`translate(${x} 1340) scale(0.42)`}>
							<V2Figure cfg={cfg} pose={c.pose} mood={c.mood} />
						</g>
						<text x={x} y={y + 60} fill="#FFE2A6" fontSize={34} fontWeight={700} textAnchor="middle" fontFamily="sans-serif">{c.label}</text>
					</g>
				);
			})}
		</svg>
	);
};

const SitaRoot: React.FC = () => (
	<Composition id="SitaSheet" component={SitaSheet} width={2400} height={1400} fps={30} durationInFrames={1} defaultProps={{who: 'sita'}} />
);

registerRoot(SitaRoot);
