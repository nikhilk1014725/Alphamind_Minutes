import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2Figure, V2_CAST, V2Pose} from './V2Cast';

// Proof sheet for the V2 body poses (cheer, heart, bow, sit, walk). Own entry; Root.tsx is not touched.
// Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/v2poses-index.tsx V2PoseSheet <abs out.png>
const POSES: V2Pose[] = ['stand', 'cheer', 'heart', 'bow', 'sit', 'walk'];
const ROWS: {id: string; cfg: (typeof V2_CAST)[string]['cfg']; y: number}[] = [
	{id: 'lakshmana', cfg: {...V2_CAST.lakshmana.cfg, held: undefined, quiver: false}, y: 640},
	{id: 'hanuman', cfg: {...V2_CAST.hanuman.cfg, held: undefined}, y: 1200},
];

const V2PoseSheet: React.FC = () => {
	const cw = 2400 / POSES.length;
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="v2PoseBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#2B2540" />
					<stop offset="0.6" stopColor="#4B3148" />
					<stop offset="1" stopColor="#6A3E3A" />
				</linearGradient>
				<radialGradient id="v2PoseGlow" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0" stopColor="#FFD98A" stopOpacity={0.42} />
					<stop offset="1" stopColor="#F2A65A" stopOpacity={0} />
				</radialGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#v2PoseBg)" />
			{ROWS.map((row) =>
				POSES.map((pose, i) => {
					const x = cw * i + cw / 2;
					const y = row.y;
					return (
						<g key={`${row.id}-${pose}`}>
							<ellipse cx={x} cy={y - 280} rx={200} ry={270} fill="url(#v2PoseGlow)" />
							<g transform={`translate(${x} ${y}) scale(0.8)`}>
								<V2Figure cfg={row.cfg} pose={pose} mood={V2_CAST[row.id].mood} />
							</g>
							<text x={x} y={y + 60} fill="#FFE2A6" fontSize={34} fontWeight={700} textAnchor="middle" fontFamily="sans-serif">{pose}</text>
						</g>
					);
				}),
			)}
		</svg>
	);
};

const V2PoseRoot: React.FC = () => (
	<Composition id="V2PoseSheet" component={V2PoseSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
);

registerRoot(V2PoseRoot);
