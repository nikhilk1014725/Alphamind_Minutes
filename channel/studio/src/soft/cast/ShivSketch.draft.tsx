import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Shiv, sketch-based draft (2026-11-16). Standing, front view, soft style.
// Look copied from the bible sketch (24-shiva.png): ash-blue skin, matted crown with Ganga,
// tiger-skin lower garment, trishul with damaru, rudraksha mala, gold armlets, dark hills and a round aura.
// 7-hood serpent fan (owner rule): seven teal hoods fan out from behind the neck. Each hood has a cream panel,
// a red jewel, an eye and a tongue. Shiv keeps ONE head.
// Own file. Does not edit Shiv.draft.tsx (only imports its helpers cr, limbD, ePts).
// Units: canvas 800 x 960, ground at y=870, figure centre x=400. Feet on the ground line.

export const SK = {
	sky: '#2E4170',
	aura: '#5E7AA3',
	mount: '#7E6A8C',
	snow: '#F4EEE6',
	ground: '#5C4B3C',
	skin: '#7E95B6',
	skinShade: '#5C7396',
	hair: '#2D2722',
	hairHi: '#4B4240',
	dot: '#EFE3BE',
	crescent: '#F5EDD0',
	gold: '#E0B152',
	goldDark: '#A9772E',
	teal: '#2E7A6E',
	tealDark: '#24605A',
	cream: '#E9DCAE',
	red: '#B3482F',
	tiger: '#DA8D3A',
	tigerDark: '#4A2B17',
	wood: '#7A5234',
	prong: '#E7E0CC',
	ganga: '#8FD0E6',
	gangaHi: '#EAF8FC',
	bead: '#6B4A34',
	ink: '#1F1B2A',
	mouth: '#8E3E2E',
};

export type ShivSketchOpts = {outline?: boolean; mono?: string};

type P = [number, number];
const OW = 8;
// Crescent (hilaal) on the matted crown: outer arc r24 bulging up-right, inner arc r40. Lune about 14 units thick.
const CRESCENT = 'M418 166 A24.1 24.1 0 0 1 452 200 A40 40 0 0 0 418 166 Z';

// Angles of the seven hoods, from the left edge to the right edge (degrees, screen coords).
const HOOD_DEG = [-175, -150, -125, -100, -75, -50, -25];

// Scenery in canvas units (800 x 960). Sky, round aura, purple hills with snow, ground ellipse.
export const ShivSketchBackdrop: React.FC = () => (
	<g>
		<rect x={0} y={0} width={800} height={960} fill={SK.sky} />
		<circle cx={400} cy={330} r={235} fill={SK.aura} />
		<path d="M-10 960 L-10 650 L130 440 L250 610 L300 600 L300 960 Z" fill={SK.mount} />
		<path d="M130 440 L108 476 L152 476 Z" fill={SK.snow} />
		<path d="M810 960 L810 650 L670 430 L550 610 L500 600 L500 960 Z" fill={SK.mount} />
		<path d="M670 430 L648 466 L692 466 Z" fill={SK.snow} />
		<ellipse cx={400} cy={870} rx={420} ry={92} fill={SK.ground} />
	</g>
);

export const ShivSketchFigure: React.FC<ShivSketchOpts> = ({outline = false, mono}) => {
	const ol = outline && !mono;
	const m = mono;
	// Filled shape, with ink edge when outline is on.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? SK.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Flat shade, no edge.
	const Fl = (d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Thick stroke with an ink edge when outline is on (serpent coil, shaft, armlets).
	const Band = (d: string, col: string, w: number) => (
		<>
			{ol && <path d={d} fill="none" stroke={SK.ink} strokeWidth={w + OW} strokeLinecap="round" />}
			<path d={d} fill="none" stroke={m ?? col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
		</>
	);
	// Small dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) =>
		m ? null : <circle cx={x} cy={y} r={r} fill={fill} />;
	// Circle with edge.
	const C = (x: number, y: number, r: number, fill: string) => (
		<circle cx={x} cy={y} r={r} fill={m ?? fill} stroke={ol ? SK.ink : 'none'} strokeWidth={OW / 2} />
	);
	const poly = (pts: P[]) => `M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L')} Z`;

	// Seven-hood fan. Bases hide behind the neck, so each hood is joined to the neck.
	const hoods = HOOD_DEG.map((deg) => {
		const a = (deg * Math.PI) / 180;
		const ux = Math.cos(a);
		const uy = Math.sin(a);
		const px = -uy;
		const py = ux;
		const at = (r: number, s = 0): P => [400 + ux * r + px * s, 400 + uy * r + py * s];
		const tip = at(268);
		const tA = at(298);
		const tB = at(312);
		const eye = at(262, 14);
		const panel = limbD([at(96), at(170), at(238)], [18, 46, 34]);
		const fk1: P = [tB[0] + ux * 9 + px * 6, tB[1] + uy * 9 + py * 6];
		const fk2: P = [tB[0] + ux * 9 - px * 6, tB[1] + uy * 9 - py * 6];
		const g1 = at(124, 14);
		const g2 = at(124, -14);
		const g3 = at(196, 10);
		const g4 = at(196, -10);
		const jw = at(172);
		return (
			<g key={deg}>
				{F(limbD([at(50), at(150), at(258)], [16, 84, 66]), SK.teal)}
				{F(cr(ePts(tip[0], tip[1], 40, 36, deg, 14)), SK.teal)}
				{Fl(panel, SK.cream)}
				{S(panel, SK.gold, 3)}
				{D(g1[0], g1[1], 3.5, SK.gold)}
				{D(g2[0], g2[1], 3.5, SK.gold)}
				{D(g3[0], g3[1], 3, SK.gold)}
				{D(g4[0], g4[1], 3, SK.gold)}
				{D(jw[0], jw[1], 8, SK.red)}
				{D(eye[0], eye[1], 6.5, SK.ink)}
				{D(eye[0] + 2, eye[1] - 2, 2, SK.cream)}
				{S(`M${tA[0]} ${tA[1]} L${tB[0]} ${tB[1]}`, SK.red, 4)}
				{S(`M${tB[0]} ${tB[1]} L${fk1[0]} ${fk1[1]}`, SK.red, 4)}
				{S(`M${tB[0]} ${tB[1]} L${fk2[0]} ${fk2[1]}`, SK.red, 4)}
			</g>
		);
	});

	// Coil of the serpent over the chest, and the rudraksha mala under it.
	const coil = 'M352 396 Q400 446 448 396';
	const beads = Array.from({length: 11}, (_, i) => {
		const t = i / 10;
		return [358 + 84 * t, 424 + 34 * Math.sin(Math.PI * t)] as P;
	});
	const coilDots = [0.2, 0.35, 0.5, 0.65, 0.8].map((t) => {
		const x = (1 - t) * (1 - t) * 352 + 2 * (1 - t) * t * 400 + t * t * 448;
		const y = (1 - t) * (1 - t) * 396 + 2 * (1 - t) * t * 446 + t * t * 396;
		return [x, y] as P;
	});

	// Pants (tiger skin), two legs, with a fringe at the hem and spots.
	const spots: P[] = [
		[352, 640],
		[428, 664],
		[378, 706],
		[446, 748],
		[360, 790],
		[430, 806],
	];
	const fringe = [312, 332, 352, 372, 392, 412, 432, 452, 472, 492];

	return (
		<g>
			{/* Seven hoods: behind the neck, fanned out. Drawn first so the body covers their bases. */}
			{hoods}

			{/* Trishul: shaft, three prongs, crossbar, damaru (red hourglass) tied under the prongs. */}
			{F(poly([[519, 456], [529, 456], [529, 870], [519, 870]]), SK.wood)}
			{F(poly([[519, 448], [529, 448], [529, 392], [524, 376], [519, 392]]), SK.prong)}
			{F(poly([[519, 448], [511, 448], [500, 410], [506, 402], [519, 428]]), SK.prong)}
			{F(poly([[529, 448], [537, 448], [548, 410], [542, 402], [529, 428]]), SK.prong)}
			{F(poly([[497, 448], [551, 448], [551, 458], [497, 458]]), SK.gold)}
			{F(poly([[506, 482], [542, 482], [524, 500]]), SK.red)}
			{F(poly([[506, 518], [542, 518], [524, 500]]), SK.red)}

			{/* Pants: tiger skin, two legs, fringe and spots. */}
			{F(cr([[322, 580], [400, 584], [398, 800], [404, 852], [352, 860], [304, 846], [300, 760], [306, 660]]), SK.tiger)}
			{F(cr([[400, 584], [478, 580], [494, 660], [500, 760], [496, 846], [448, 860], [402, 852], [404, 800]]), SK.tiger)}
			{spots.map(([x, y], i) => (
				<React.Fragment key={`sp${i}`}>{S(`M${x - 8} ${y} q8 -7 16 0`, SK.tigerDark, 5)}</React.Fragment>
			))}
			{fringe.map((x) => (
				<React.Fragment key={`fr${x}`}>{S(`M${x} 852 L${x + 2} 868`, SK.dot, 3)}</React.Fragment>
			))}

			{/* Feet on the ground line. */}
			{F(cr(ePts(352, 860, 44, 14)), SK.skin)}
			{F(cr(ePts(448, 860, 44, 14)), SK.skin)}

			{/* Neck, then torso (ash-blue, slender, not bulky). */}
			{F(cr([[386, 344], [414, 344], [420, 404], [380, 404]]), SK.skin)}
			{F(cr([[360, 392], [440, 392], [478, 412], [486, 470], [478, 540], [470, 586], [330, 586], [322, 540], [314, 470], [322, 412]]), SK.skin)}
			{Fl(cr([[430, 410], [468, 430], [474, 500], [466, 560], [458, 580], [440, 580], [448, 500], [440, 430]]), SK.skinShade)}

			{/* Rudraksha mala under the serpent coil. */}
			{beads.map((p, i) => (
				<React.Fragment key={`bd${i}`}>{C(p[0], p[1], 6.5, SK.bead)}</React.Fragment>
			))}
			{/* Serpent coil around the neck, teal with dots. */}
			{Band(coil, SK.teal, 22)}
			{coilDots.map((p, i) => (
				<React.Fragment key={`cd${i}`}>{D(p[0], p[1], 3, SK.dot)}</React.Fragment>
			))}

			{/* Waist band (gold) with dots. */}
			{F(cr([[316, 570], [484, 570], [488, 594], [312, 594]]), SK.gold)}
			{[330, 350, 370, 390, 410, 430, 450, 470].map((x) => (
				<React.Fragment key={`wb${x}`}>{D(x, 582, 3, SK.goldDark)}</React.Fragment>
			))}

			{/* Left arm (viewer's left): tapered, bent at the elbow, shade on the outer side. Hand open, clean shape. */}
			{F(limbD([[330, 418], [300, 500], [286, 572]], [40, 30, 22]), SK.skin)}
			{Fl(limbD([[318, 430], [290, 500], [276, 566]], [12, 9, 7]), SK.skinShade)}
			{Band('M276 580 L302 584', SK.gold, 12)}
			{F(cr(ePts(282, 606, 18, 24, 8, 12)), SK.skin)}
			{F(cr(ePts(298, 592, 7, 12, -30, 10)), SK.skin)}

			{/* Right arm (viewer's right): holds the trishul shaft. */}
			{F(limbD([[470, 418], [502, 500], [516, 566]], [40, 30, 22]), SK.skin)}
			{Fl(limbD([[482, 430], [508, 500], [522, 562]], [12, 9, 7]), SK.skinShade)}
			{Band('M496 578 L522 574', SK.gold, 12)}
			{F(cr(ePts(524, 606, 18, 24, -6, 12)), SK.skin)}
			{S('M512 614 L536 614', SK.skinShade, 3)}

			{/* Head: face, ears, earrings, features. */}
			{F(cr(ePts(337, 306, 12, 18, 0, 10)), SK.skinShade)}
			{F(cr(ePts(463, 306, 12, 18, 0, 10)), SK.skinShade)}
			{C(338, 334, 7, SK.gold)}
			{C(462, 334, 7, SK.gold)}
			{F(cr(ePts(400, 308, 60, 64, 0, 24)), SK.skin)}
			{Fl(cr([[436, 268], [456, 300], [452, 336], [434, 358], [432, 320]]), SK.skinShade)}
			{S('M362 280 Q378 272 392 278', SK.ink, 4)}
			{S('M408 278 Q422 272 438 280', SK.ink, 4)}
			{S('M364 296 Q378 304 392 296', SK.ink, 5)}
			{S('M408 296 Q422 304 436 296', SK.ink, 5)}
			{S('M400 302 L394 320 L402 323', SK.ink, 4)}
			{S('M386 340 Q400 350 414 340', SK.mouth, 5)}
			{D(400, 262, 5, SK.red)}

			{/* Matted crown: dome sits on the skull top, bun on top of the dome. Dot rows. */}
			{F(cr([[336, 268], [344, 232], [372, 212], [400, 206], [428, 212], [456, 232], [464, 268], [430, 252], [400, 246], [370, 252]]), SK.hair)}
			{F(cr(ePts(400, 196, 42, 34, 0, 14)), SK.hair)}
			{S('M352 240 Q362 226 380 222', SK.hairHi, 4)}
			{S('M448 240 Q438 226 420 222', SK.hairHi, 4)}
			{S('M380 180 q-6 -10 2 -18', SK.hairHi, 3)}
			{D(370, 232, 3, SK.dot)}
			{D(386, 230, 3, SK.dot)}
			{D(414, 230, 3, SK.dot)}
			{D(430, 232, 3, SK.dot)}
			{D(382, 200, 2.5, SK.dot)}
			{D(400, 196, 2.5, SK.dot)}
			{D(418, 200, 2.5, SK.dot)}

			{/* Crescent moon (hilaal) on the right side of the matted crown, as in the bible sketch (24-shiva).
			    Required by the bible, not optional. Drawn last so it sits over the hoods. Dark edge keeps it
			    readable on the cream hood panel. Silhouette: paper-coloured cutout so it still shows. */}
			{mono ? (
				<path d={CRESCENT} fill="#E8DCC4" />
			) : (
				<>
					{/* Edge first, then the fill on top, so the thin lune keeps its cream colour. */}
					<path d={CRESCENT} fill="none" stroke={ol ? SK.ink : SK.hair} strokeWidth={ol ? OW : 6} strokeLinejoin="round" />
					<path d={CRESCENT} fill={SK.crescent} />
				</>
			)}

			{/* Ganga: blue river from the top of the crown, up and out. */}
			{Band('M404 176 C380 130 430 110 414 62', SK.ganga, 16)}
			{S('M404 176 C380 130 430 110 414 62', SK.gangaHi, 4)}
		</g>
	);
};
