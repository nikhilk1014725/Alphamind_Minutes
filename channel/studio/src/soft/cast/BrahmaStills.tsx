import React from 'react';
import {BrahmaFigure} from './Brahma.draft';

// Stills only. Figure coordinates: seat base (0,0), crown top about y -604.
const MONO = '#1C1814';
const BG = '#7A5A3C';

const Scene: React.FC<{w: number; h: number; x: number; y: number; s: number; outline: boolean; mono?: string; bg: string; glow: boolean; gid: string}> = ({w, h, x, y, s, outline, mono, bg, glow, gid}) => (
	<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
		<defs>
			<radialGradient id={gid}>
				<stop offset="0" stopColor="#E8C77A" stopOpacity={0.2} />
				<stop offset="1" stopColor="#E8C77A" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill={bg} />
		{glow && <circle cx={x} cy={y - 330 * s} r={620 * s} fill={`url(#${gid})`} />}
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<BrahmaFigure outline={outline} mono={mono} />
		</g>
	</svg>
);

export const BrahmaHero: React.FC = () => <Scene w={1920} h={1080} x={960} y={940} s={1.25} outline bg={BG} glow gid="brGlowA" />;
export const BrahmaHeroNoOutline: React.FC = () => <Scene w={1920} h={1080} x={960} y={940} s={1.25} outline={false} bg={BG} glow gid="brGlowB" />;
export const BrahmaSmall: React.FC = () => <Scene w={400} h={300} x={200} y={275} s={0.411} outline bg={BG} glow={false} gid="brGlowC" />;
export const BrahmaSilhouette: React.FC = () => <Scene w={1920} h={1080} x={960} y={940} s={1.25} outline={false} mono={MONO} bg="#FFFFFF" glow={false} gid="brGlowD" />;

// Sheet: 1 full figure, 2 face close-up (crown and faces), 3 about 250 px tall, 4 silhouette.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => {
	const label = outline ? 'outline' : 'no outline';
	const tx = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<rect width={2400} height={1400} fill={BG} />
			<text x={400} y={130} {...tx}>1 full, {label}</text>
			<g transform="translate(400 1180) scale(0.85)"><BrahmaFigure outline={outline} /></g>
			<text x={1150} y={130} {...tx}>2 face close-up, {label}</text>
			<svg x={850} y={200} width={600} height={520} viewBox="-190 -640 380 370" preserveAspectRatio="xMidYMid meet">
				<BrahmaFigure outline={outline} />
			</svg>
			<text x={1600} y={130} {...tx}>3 about 250 px tall</text>
			<g transform="translate(1600 1130) scale(0.411)"><BrahmaFigure outline={outline} /></g>
			<text x={2075} y={130} {...tx}>4 silhouette</text>
			<g transform="translate(2075 1100) scale(0.6)"><BrahmaFigure mono={MONO} /></g>
		</svg>
	);
};

export const BrahmaSheetOutline: React.FC = () => <Sheet outline />;
export const BrahmaSheetNoOutline: React.FC = () => <Sheet outline={false} />;
