import React from 'react';
import {NaradaArt, monoNarada, NARADA_NO, NARADA_OUT} from './Narada.draft';

// Stills only. The figure is drawn in sketch units (800 x 960), so every still uses that viewBox.
const Vb: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
	<svg width={w} height={h} viewBox="0 0 800 960" style={{display: 'block'}}>
		{children}
	</svg>
);

// Hero: sketch look, no outline (front.png).
export const NaradaHero: React.FC = () => (
	<Vb w={1200} h={1440}>
		<NaradaArt st={NARADA_NO} />
	</Vb>
);

// About 250 px tall (small-250px.png): 250 / 960 * 800 = 208 px wide.
export const NaradaSmall: React.FC = () => (
	<Vb w={208} h={250}>
		<NaradaArt st={NARADA_NO} />
	</Vb>
);

// Silhouette: one colour on white, no sky, no clouds.
export const NaradaSilhouette: React.FC = () => (
	<Vb w={1200} h={1440}>
		<rect x={-1000} y={-200} width={2400} height={1400} fill="#FFFFFF" />
		<NaradaArt sky={false} pal={monoNarada('#1C1814')} st={NARADA_NO} />
	</Vb>
);

// Sheet: 1 full figure, 2 face close-up, 3 about 250 px tall, 4 silhouette.
const Sheet: React.FC<{outline: boolean}> = ({outline}) => {
	const st = outline ? NARADA_OUT : NARADA_NO;
	const label = outline ? 'outline' : 'no outline';
	const tx = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<rect width={2400} height={1400} fill="#25275A" />
			<text x={420} y={80} {...tx}>1 full, {label}</text>
			<svg x={40} y={110} width={760} height={912} viewBox="0 0 800 960">
				<NaradaArt st={st} />
			</svg>
			<text x={1220} y={80} {...tx}>2 face close-up, {label}</text>
			<svg x={840} y={110} width={760} height={760} viewBox="220 150 360 360">
				<NaradaArt st={st} />
			</svg>
			<text x={1800} y={80} {...tx}>3 about 250 px tall</text>
			<svg x={1696} y={110} width={208} height={250} viewBox="0 0 800 960">
				<NaradaArt st={st} />
			</svg>
			<text x={2100} y={80} {...tx}>4 silhouette</text>
			<svg x={1880} y={110} width={460} height={552} viewBox="0 0 800 960">
				<rect x={0} y={0} width={800} height={960} fill="#FFFFFF" />
				<NaradaArt sky={false} pal={monoNarada('#1C1814')} st={NARADA_NO} />
			</svg>
		</svg>
	);
};

export const NaradaSheet: React.FC = () => <Sheet outline={false} />;
export const NaradaSheetOutline: React.FC = () => <Sheet outline />;
