import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Shesha / Adishesha, sketch-based draft (2026-11-16).
// Look copied from the bible sketch (28-shesha.png): dark night sky, round moon, fan of teal hoods with gold rims,
// cream patterned belly, coils stacked in tiers, blue water with white waves.
// Owner rules: seven hoods; each hood has an eye, a tongue and one red mani in its middle; hoods join the body (no gap);
// coils float on the cosmic ocean; calm and sacred, not a monster.
// Own file. Only imports the helpers cr, limbD, ePts from Shiv.draft (Shiv.draft is not edited).
// Units: canvas 800 x 960. Hood root at (400, 404). Water line at y = 740. Coil bottom at y = 868.

type P = [number, number];

export const SH_S = {
	sky: '#1B2A4D',
	moon: '#2F5283',
	star: '#F4EEE6',
	teal: '#2D6E62',
	tealHi: '#3F8A7B',
	ink: '#173B38',
	gold: '#D9B45A',
	cream: '#EBDDAA',
	creamDark: '#C9B47E',
	red: '#B5332A',
	tongue: '#D0503F',
	eye: '#1F1B2A',
	water: '#2D5E8E',
	waveHi: '#A9CBEA',
	paper: '#E8DCC4',
};

export type SheshaOpts = {outline?: boolean; mono?: string};

const OW = 8;
// Seven hoods, evenly fanned, symmetric around the top (-90 deg). Left edge to right edge.
const HOOD_DEG = [-168, -142, -116, -90, -64, -38, -12];
// Coil tiers, top to bottom. Each lower tier is wider and overlaps the one above.
const TIERS = [
	{cy: 616, rx: 170, ry: 42},
	{cy: 676, rx: 220, ry: 50},
	{cy: 738, rx: 262, ry: 56},
	{cy: 806, rx: 300, ry: 62},
];

// Fixed star positions (no randomness, so every render is the same). Stars inside the moon are dropped.
const STARS = Array.from({length: 46}, (_, i) => ({
	x: (i * 137.5) % 800,
	y: 20 + ((i * 71.3) % 680),
	r: i % 4 === 0 ? 3 : 1.8,
})).filter((s) => Math.hypot(s.x - 400, s.y - 330) > 255);

// Wave marks on the water, in rows.
const WAVES: P[] = [];
[772, 834, 902, 944].forEach((y, row) => {
	for (let x = -20 + (row % 2) * 32; x < 820; x += 64) WAVES.push([x, y]);
});

// Scenery: night sky, stars, round moon, water band with white waves.
export const SheshaBackdrop: React.FC = () => (
	<g>
		<rect x={0} y={0} width={800} height={960} fill={SH_S.sky} />
		{STARS.map((s, i) => (
			<circle key={`st${i}`} cx={s.x} cy={s.y} r={s.r} fill={SH_S.star} />
		))}
		<circle cx={400} cy={330} r={235} fill={SH_S.moon} />
		<rect x={0} y={740} width={800} height={220} fill={SH_S.water} />
		{WAVES.map(([x, y], i) => (
			<path
				key={`wv${i}`}
				d={`M${x} ${y} q15 -12 30 0`}
				fill="none"
				stroke={SH_S.waveHi}
				strokeWidth={4}
				strokeLinecap="round"
			/>
		))}
	</g>
);

// Points on an arc of the upper half of a tier (for the light rim).
const topArc = (t: {cy: number; rx: number; ry: number}): string => {
	const pts: P[] = [];
	for (let k = 0; k <= 20; k++) {
		const a = ((200 + (130 * k) / 20) * Math.PI) / 180;
		pts.push([400 + t.rx * 0.9 * Math.cos(a), t.cy + t.ry * 0.8 * Math.sin(a)]);
	}
	return `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}`;
};

// Cream dash line just above the lower edge of visible tier i (follows the next tier's top edge).
const dashLine = (i: number): string => {
	const t = TIERS[i];
	const nx = i + 1 < TIERS.length ? TIERS[i + 1] : null;
	const pts: P[] = [];
	for (let k = 0; k <= 30; k++) {
		const dx = (-0.85 + (1.7 * k) / 30) * t.rx;
		const s = Math.sqrt(Math.max(0, 1 - (dx / t.rx) ** 2));
		let y: number;
		if (nx) {
			const yB = t.cy + t.ry * s;
			const yT = nx.cy - nx.ry * Math.sqrt(Math.max(0, 1 - (dx / nx.rx) ** 2));
			y = Math.min(yB, yT) - 12;
		} else {
			// Bottom tier: nothing covers it, so the dashes sit on its lower front.
			y = t.cy + t.ry * 0.5 * s;
		}
		pts.push([400 + dx, y]);
	}
	return `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}`;
};

export const SheshaFigure: React.FC<SheshaOpts> = ({outline = false, mono}) => {
	const ol = outline && !mono;
	const m = mono;
	// Filled shape, with ink edge when outline is on.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? SH_S.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Flat shade, no edge.
	const Fl = (d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Small dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) =>
		m ? null : <circle cx={x} cy={y} r={r} fill={fill} />;
	// Hood shape. Ink edge (outline on), then a gold rim, then the teal fill on top.
	// The rim is drawn under the fill, so a seam between two parts of one hood does not show.
	const hoodShape = (ds: string[], key: string) => (
		<g key={key}>
			{ol && ds.map((d, i) => <path key={`i${i}`} d={d} fill="none" stroke={SH_S.ink} strokeWidth={22} strokeLinejoin="round" />)}
			{!m && ds.map((d, i) => <path key={`g${i}`} d={d} fill="none" stroke={SH_S.gold} strokeWidth={12} strokeLinejoin="round" />)}
			{ds.map((d, i) => <path key={`f${i}`} d={d} fill={m ?? SH_S.teal} />)}
		</g>
	);

	// Seven hoods, fanned out from the root. Each: teal body + rounded tip, cream panel, red mani, eye, tongue.
	const hoods = HOOD_DEG.map((deg) => {
		const a = (deg * Math.PI) / 180;
		const ux = Math.cos(a);
		const uy = Math.sin(a);
		const px = -uy;
		const py = ux;
		// Point at radius r from the root centre, s units sideways.
		const at = (r: number, s = 0): P => [400 + ux * r + px * s, 400 + uy * r + py * s];
		const tip = at(236);
		const body = limbD([at(56), at(150), at(232)], [50, 66, 60]);
		const cap = cr(ePts(tip[0], tip[1], 32, 31, deg, 16));
		const panel = limbD([at(118), at(190), at(222)], [26, 40, 30]);
		const mani = at(150);
		const eye = at(200);
		const t0 = at(262);
		const t1 = at(280);
		const f1 = at(290, 5);
		const f2 = at(290, -5);
		return (
			<g key={deg}>
				{hoodShape([body, cap], `hood${deg}`)}
				{Fl(panel, SH_S.cream)}
				{S(panel, SH_S.gold, 3)}
				{!m && <circle cx={mani[0]} cy={mani[1]} r={9} fill={SH_S.red} stroke={SH_S.gold} strokeWidth={3} />}
				{!m && <path d={cr(ePts(eye[0], eye[1], 9, 6, deg, 14))} fill={SH_S.eye} />}
				{D(eye[0] + 1.5, eye[1] - 1.5, 2, SH_S.cream)}
				{S(`M${t0[0]} ${t0[1]} L${t1[0]} ${t1[1]} L${f1[0]} ${f1[1]} M${t1[0]} ${t1[1]} L${f2[0]} ${f2[1]}`, SH_S.tongue, 4)}
			</g>
		);
	});

	// Body: neck column from the coils up to the hood root. Drawn before the root so the root covers its top.
	const neck = cr([[346, 440], [454, 440], [470, 540], [476, 620], [324, 620], [330, 540]]);
	// Root: the round base where all seven hoods join the body. No gap.
	const root = cr(ePts(400, 404, 80, 60, 0, 24));

	// Cream patterned throat strip down the front of the neck.
	const strip = limbD([[400, 470], [400, 606]], [40, 36]);
	const stripDots = [492, 516, 540, 564, 588];

	// Coil tiers. Each tier is an outlined teal ring; a light rim along its top; cream dashes on its visible front.
	const tiers = TIERS.map((t, i) => {
		const sil = m ? SH_S.paper : ol ? SH_S.ink : 'none';
		const sw = m ? 8 : OW;
		return (
			<g key={`tier${i}`}>
				<path d={cr(ePts(400, t.cy, t.rx, t.ry, 0, 48))} fill={m ?? SH_S.teal} stroke={sil} strokeWidth={sw} strokeLinejoin="round" />
				{S(topArc(t), SH_S.tealHi, 5)}
			</g>
		);
	});
	const dashes = TIERS.map((_, i) =>
		m ? null : (
			<path key={`dash${i}`} d={dashLine(i)} fill="none" stroke={SH_S.cream} strokeWidth={10} strokeDasharray="16 12" />
		),
	);

	return (
		<g>
			{/* Seven hoods first: their bases sit behind the root. */}
			{hoods}
			{/* Neck, then root on top (covers the neck top and the hood bases). */}
			{F(neck, SH_S.teal)}
			{F(root, SH_S.teal)}
			{/* Cream throat strip with dots. */}
			{Fl(strip, SH_S.cream)}
			{stripDots.map((y, i) => (
				<React.Fragment key={`sd${y}`}>{D(i % 2 ? 392 : 408, y, 3.5, SH_S.creamDark)}</React.Fragment>
			))}
			{/* Coils: top tier first, lower tiers over it. Coil ends in the water. */}
			{tiers}
			{dashes}
		</g>
	);
};
