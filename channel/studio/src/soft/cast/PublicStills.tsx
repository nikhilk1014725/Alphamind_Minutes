import React from 'react';
import {PublicFigure, PubGlowDefs, PUB, PubKind} from './Public.draft';

// Stills only (no video). Used by public-index.tsx.
const KINDS: PubKind[] = ['young-man', 'young-woman', 'elder-man', 'elder-woman'];
const NAME: Record<PubKind, string> = {
	'young-man': 'young man (drummer)',
	'young-woman': 'young woman',
	'elder-man': 'elder man',
	'elder-woman': 'elder woman',
};
// head centre of each person in figure coordinates (used for the face crops)
const HEAD: Record<PubKind, [number, number]> = {
	'young-man': [6, 120],
	'young-woman': [6, 250],
	'elder-man': [8, 252],
	'elder-woman': [6, 252],
};

const Bg: React.FC<{w: number; h: number}> = ({w, h}) => (
	<>
		<defs>
			<linearGradient id="pubBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#6B5238" />
				<stop offset="1" stopColor="#3A2A1E" />
			</linearGradient>
		</defs>
		<rect width={w} height={h} fill="url(#pubBg)" />
	</>
);

// Sheet 2400x1240: row 1 WITH outline, row 2 WITHOUT outline. Four people per row.
export const PubSheet: React.FC = () => (
	<svg width={2400} height={1240} viewBox="0 0 2400 1240" style={{display: 'block'}}>
		<PubGlowDefs />
		<Bg w={2400} h={1240} />
		{[0, 1].map((row) =>
			KINDS.map((k, i) => {
				const cx = 300 + i * 600;
				const top = row === 0 ? 110 : 690;
				return (
					<g key={`${row}-${k}`}>
						<text x={cx} y={top - 40} fill={PUB.goldL} fontSize={30} textAnchor="middle" fontFamily="sans-serif">
							{row === 0 ? 'outline' : 'no outline'}: {NAME[k]}
						</text>
						<g transform={`translate(${cx} ${top}) scale(0.9)`}>
							<PublicFigure kind={k} outline={row === 0} />
						</g>
					</g>
				);
			}),
		)}
	</svg>
);

// Face crops, 2400x600, outline on. The whole head and the headband must show, nothing cut.
export const PubFaces: React.FC = () => (
	<svg width={2400} height={600} viewBox="0 0 2400 600" style={{display: 'block'}}>
		<PubGlowDefs />
		<Bg w={2400} h={600} />
		{KINDS.map((k, i) => {
			const cx = 300 + i * 600;
			const cy = 300;
			const [hx, hy] = HEAD[k];
			return (
				<g key={k}>
					<g transform={`translate(${cx - 2 * hx} ${cy - 2 * hy}) scale(2)`}>
						<PublicFigure kind={k} outline={true} />
					</g>
				</g>
			);
		})}
	</svg>
);

// Four people at about 250 px tall, 1000x300. outline on (mono=null) or silhouette.
const SmallRow: React.FC<{outline: boolean; mono?: string; bg: string}> = ({outline, mono, bg}) => (
	<svg width={1000} height={300} viewBox="0 0 1000 300" style={{display: 'block'}}>
		<PubGlowDefs />
		<rect width={1000} height={300} fill={bg} />
		{KINDS.map((k, i) => (
			<g key={k} transform={`translate(${125 + i * 250} 20) scale(0.44)`}>
				<PublicFigure kind={k} outline={outline} mono={mono} glow={!mono} />
			</g>
		))}
	</svg>
);

export const PubSmall: React.FC = () => <SmallRow outline={true} bg="#5C4A36" />;
export const PubSilhouette: React.FC = () => <SmallRow outline={false} mono="#2E2418" bg="#E8DCC4" />;

// Hero: young man, outline, 1920x1080.
export const PubFront: React.FC = () => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<PubGlowDefs />
		<Bg w={1920} h={1080} />
		<g transform="translate(960 60) scale(1.6)">
			<PublicFigure kind="young-man" outline={true} />
		</g>
	</svg>
);
