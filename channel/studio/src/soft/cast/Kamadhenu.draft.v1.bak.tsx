import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Kamadhenu / Nandini (sacred white Indian zebu cow), draft (2026-11-16, sketch-based).
// Follows the bible sketch 32-kamadhenu.png: white cow, gold-capped horns, saffron cloth with red dot,
// marigold garland, small brass bell, small thatched hut, tree, green ground, morning sun.
// Owner rules: zebu hump on the withers, soft sheen (no conch-like shine), four legs on the ground,
// head and neck in one shape (no gap), no ring joints.
// Not added (not in the sketch): wings, crown, woman's face (divine Kamadhenu variant left for later).
// Own file. Imports cr, limbD, ePts from Shiv.draft (Shiv.draft is not edited).
// Units: canvas 800 x 960. Hooves touch y ~ 858. Figure faces LEFT.

type P = [number, number];

export const KAM_S = {
	skyTop: '#C6DFAA',
	skyLow: '#E3EED0',
	sun: '#EAF3C9',
	glow: '#F4F9E4',
	wall: '#B08A55',
	wallDark: '#8E6B3F',
	roof: '#8B6A3A',
	roofDark: '#6E5230',
	door: '#5C4632',
	tree: '#4F7F45',
	treeDark: '#3F6A39',
	trunk: '#4D3A28',
	grass: '#6B8A4B',
	grassDark: '#4F6E37',
	shadow: '#3F5A2C',
	ivory: '#F7F3EA',
	ivoryShade: '#E4DCCB',
	ivoryDeep: '#CFC4AE',
	ivoryFar: '#E6DDCB',
	muzzle: '#E8B8A6',
	horn: '#C8A572',
	hornTip: '#D9B45A',
	hornHi: '#F6E3A0',
	saffron: '#E08A2A',
	gold: '#D9B45A',
	goldDark: '#9A7233',
	goldHi: '#F6E3A0',
	red: '#B42A26',
	redHi: '#FF9A8A',
	marigold: '#F2952B',
	marigoldHi: '#F6C64A',
	thread: '#B86A1E',
	brass: '#C9A24A',
	brassHi: '#F6E3A0',
	brassDark: '#7A5A22',
	hoof: '#4A3424',
	tuft: '#C8AA7A',
	eye: '#2A1E18',
	ink: '#4F3620',
	paper: '#EFE6D2',
	sil: '#2A2420',
};

export type KamadhenuOpts = {outline?: boolean; mono?: string};

const OW = 7;

// Head, neck, hump and torso as ONE closed outline (poll, face, muzzle, throat, dewlap, chest, belly,
// flank, rump, back, hump, neck crest). One shape = no gap at the neck.
const BODY: P[] = [
	[262, 378], [244, 388], [224, 410], [200, 446], [180, 482], [160, 516], [166, 542], [190, 556],
	[216, 548], [244, 530], [268, 552], [284, 596], [302, 636], [336, 662], [420, 676], [512, 670],
	[584, 646], [640, 598], [664, 546], [656, 498], [600, 468], [520, 460], [460, 462], [420, 454],
	[368, 384], [328, 390], [304, 402], [284, 388],
];

// Tail: falls from the rump, brush at the end.
const TAIL: P[] = [[650, 540], [674, 574], [688, 636], [692, 716], [686, 786], [676, 822]];
const TAIL_W = [16, 20, 20, 16, 12, 8];

// Four legs (far legs use the shade colour for depth). Standing, all four on the ground.
const LEGS: {x: number; far: boolean}[] = [
	{x: 350, far: true},
	{x: 300, far: false},
	{x: 516, far: true},
	{x: 566, far: false},
];

// Saffron cloth on the back: top follows the back, drapes down the flanks, gold hem.
const CAP: P[] = [
	[350, 470], [420, 462], [500, 460], [580, 462], [636, 480], [650, 530], [646, 590], [628, 630],
	[580, 650], [500, 656], [420, 652], [364, 636], [350, 600], [344, 540],
];
const CAP_INSET: P[] = [
	[366, 486], [430, 478], [500, 476], [574, 478], [618, 494], [628, 540], [622, 590], [604, 620],
	[560, 634], [500, 640], [430, 636], [380, 620], [366, 590], [362, 540],
];
const HEM: P[] = [[364, 636], [420, 652], [500, 656], [580, 650], [628, 630]];

// Hem height for a given x (linear between hem points).
const hemY = (x: number): number => {
	for (let i = 0; i < HEM.length - 1; i++) {
		const [x0, y0] = HEM[i];
		const [x1, y1] = HEM[i + 1];
		if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
	}
	return x < HEM[0][0] ? HEM[0][1] : HEM[HEM.length - 1][1];
};

// Horns: tan, gold-capped at the tip (sing sone se dhake).
const HORN_A: P[] = [[252, 396], [234, 374], [224, 350]];
const HORN_B: P[] = [[278, 388], [294, 370], [306, 348]];
const HORN_A_TIP: P = [224, 346];
const HORN_B_TIP: P = [306, 344];

// Ear: sideways leaf from the poll.
const EAR: P[] = [[268, 404], [296, 400], [326, 404]];

// Marigold garland on the neck (7 flowers along a curve that stays on the neck).
const GAR: P[] = [[250, 500], [258, 514], [267, 528], [276, 545], [284, 562], [290, 580], [296, 598]];

const polyD = (pts: P[]): string => 'M' + pts.map((p) => `${p[0]} ${p[1]}`).join(' L');

// Scenery: morning sky, pale sun, small thatched hut, tree, green ground (sketch palette).
export const KamadhenuBackdrop: React.FC = () => (
	<g>
		<defs>
			<linearGradient id="kamSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={KAM_S.skyTop} />
				<stop offset="0.8" stopColor={KAM_S.skyLow} />
			</linearGradient>
			<radialGradient id="kamGlow">
				<stop offset="0" stopColor={KAM_S.glow} stopOpacity={0.8} />
				<stop offset="1" stopColor={KAM_S.glow} stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={800} height={960} fill="url(#kamSky)" />
		<circle cx={400} cy={330} r={300} fill="url(#kamGlow)" />
		<circle cx={400} cy={330} r={235} fill={KAM_S.sun} />

		{/* Small thatched hut (kutiya) at the left. */}
		<rect x={70} y={600} width={200} height={180} fill={KAM_S.wall} />
		<rect x={70} y={740} width={200} height={40} fill={KAM_S.wallDark} opacity={0.35} />
		<path d="M36 604 L170 478 L304 604 Z" fill={KAM_S.roof} />
		<path d="M36 604 L304 604 L304 616 L36 616 Z" fill={KAM_S.roofDark} opacity={0.5} />
		<rect x={144} y={660} width={52} height={120} fill={KAM_S.door} />

		{/* Tree at the right. */}
		<rect x={684} y={470} width={28} height={390} fill={KAM_S.trunk} />
		<circle cx={700} cy={380} r={112} fill={KAM_S.tree} />
		<circle cx={652} cy={430} r={62} fill={KAM_S.treeDark} opacity={0.6} />

		{/* Green ground, cow stands on it. */}
		<path d="M0 856 Q400 826 800 856 L800 960 L0 960 Z" fill={KAM_S.grass} />
		<path d="M0 900 Q400 880 800 900 L800 960 L0 960 Z" fill={KAM_S.grassDark} opacity={0.35} />
		<ellipse cx={430} cy={860} rx={270} ry={14} fill={KAM_S.shadow} opacity={0.35} />
	</g>
);

export const KamadhenuFigure: React.FC<KamadhenuOpts> = ({outline = false, mono}) => {
	const ol = outline && !mono;
	const m = mono;
	// Filled shape, with ink edge when outline is on.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? KAM_S.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Flat shape, no edge.
	const Fl = (d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Small dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) => (m ? null : <circle cx={x} cy={y} r={r} fill={fill} />);
	// Soft sheen (white, low opacity; hidden in silhouette).
	const G = (d: string) => (m ? null : <path d={d} fill="#FFFFFF" opacity={0.55} />);
	// Soft shade on the white body.
	const soft = (d: string) => (m ? null : <path d={d} fill={KAM_S.ivoryShade} opacity={0.45} />);

	// Tail with brush at the end.
	const tail = (
		<>
			{F(limbD(TAIL, TAIL_W), KAM_S.ivory)}
			{F(cr(ePts(676, 838, 14, 20, 0, 14)), KAM_S.tuft)}
		</>
	);

	// Legs: tapered, standing on the ground. No ring joints.
	const legParts = LEGS.map((L, i) => {
		const x = L.x;
		const c = L.far ? KAM_S.ivoryFar : KAM_S.ivory;
		return (
			<g key={`leg${i}`}>
				{F(limbD([[x + 4, 612], [x + 2, 700], [x - 2, 778], [x - 4, 822], [x, 846]], [70, 50, 34, 30, 34]), c)}
				{F(cr(ePts(x, 848, 24, 12, 0, 14)), KAM_S.hoof)}
			</g>
		);
	});

	// Main body: head, neck, hump and torso in one shape.
	const body = F(cr(BODY), KAM_S.ivory);
	const shade = (
		<>
			{soft(cr(ePts(322, 560, 40, 56, 0, 16)))}
			{soft(cr(ePts(586, 580, 36, 60, 0, 16)))}
			{soft(cr(ePts(430, 648, 160, 12, 0, 20)))}
			{soft(cr(ePts(374, 440, 44, 12, -0.1, 14)))}
		</>
	);
	const sheen = (
		<>
			{G(cr(ePts(358, 396, 16, 6, -0.3, 12)))}
			{G(cr(ePts(296, 452, 6, 14, 0.2, 10)))}
			{G(cr(ePts(470, 672, 90, 4, 0, 12)))}
		</>
	);

	// Saffron cloth: gold border, kadhai dots, red dot in the centre, gold hem, small tassels.
	const dots: {x: number; y: number; r: number}[] = [];
	for (let r = 0; r < 4; r++) {
		const y = 500 + r * 30;
		const x0 = 392 + (r % 2) * 18;
		for (let c = 0; c < 6; c++) {
			const x = x0 + c * 36;
			const nearRed = Math.hypot(x - 496, y - 548) < 34;
			if (x < 600 && y < hemY(x) - 14 && !nearRed) dots.push({x, y, r: r % 2 ? 3 : 4});
		}
	}
	const tassels = Array.from({length: 7}, (_, i) => 392 + i * 34);
	const cloth = (
		<>
			{F(cr(CAP), KAM_S.saffron)}
			{S(cr(CAP_INSET), KAM_S.gold, 4)}
			{dots.map((d, i) => (
				<React.Fragment key={`kd${i}`}>{D(d.x, d.y, d.r, KAM_S.gold)}</React.Fragment>
			))}
			{S('M352 604 Q364 640 420 652 Q500 660 580 650 Q626 636 646 596', KAM_S.gold, 11)}
			{Fl(cr(ePts(496, 548, 16, 16, 0, 16)), KAM_S.red)}
			{D(490, 541, 3, KAM_S.redHi)}
			{tassels.map((x, i) => {
				const y = hemY(x);
				return (
					<React.Fragment key={`ts${i}`}>
						{S(`M${x} ${y + 4} L${x} ${y + 14}`, KAM_S.gold, 4)}
						{D(x, y + 17, 3.5, KAM_S.goldDark)}
					</React.Fragment>
				);
			})}
		</>
	);

	// Marigold garland: thread line and flower heads (orange and yellow).
	const garland = (
		<>
			{S(polyD(GAR), KAM_S.thread, 2.5)}
			{GAR.map((p, i) => (
				<React.Fragment key={`fl${i}`}>
					{D(p[0], p[1], 7.5, i % 2 ? KAM_S.marigold : KAM_S.marigoldHi)}
					{D(p[0], p[1], 2.6, KAM_S.goldDark)}
				</React.Fragment>
			))}
		</>
	);

	// Small brass bell hanging from the garland end.
	const bell = (
		<>
			{S('M296 598 Q297 606 298 610', KAM_S.red, 3)}
			{F(cr(ePts(298, 622, 11, 12, 0, 14)), KAM_S.brass)}
			{D(294, 616, 3, KAM_S.brassHi)}
			{D(298, 634, 2.5, KAM_S.brassDark)}
		</>
	);

	// Ear: leaf shape, shaded so it reads on the white neck.
	const ear = F(limbD(EAR, [18, 16, 4]), KAM_S.ivoryShade);

	// Horns: tan with gold caps.
	const horns = (
		<>
			{F(limbD(HORN_A, [16, 12, 6]), KAM_S.horn)}
			{F(cr(ePts(HORN_A_TIP[0], HORN_A_TIP[1], 7, 7, 0, 12)), KAM_S.hornTip)}
			{D(HORN_A_TIP[0] - 2, HORN_A_TIP[1] - 2, 2, KAM_S.hornHi)}
			{F(limbD(HORN_B, [16, 12, 6]), KAM_S.horn)}
			{F(cr(ePts(HORN_B_TIP[0], HORN_B_TIP[1], 7, 7, 0, 12)), KAM_S.hornTip)}
			{D(HORN_B_TIP[0] - 2, HORN_B_TIP[1] - 2, 2, KAM_S.hornHi)}
		</>
	);

	// Head: tilak, muzzle, nostril, mouth, eye.
	const face = (
		<>
			{Fl(cr(ePts(240, 402, 6, 4, -0.5, 10)), KAM_S.red)}
			{Fl(cr(ePts(178, 514, 16, 24, -0.2, 14)), KAM_S.muzzle)}
			{D(168, 520, 3.5, KAM_S.ink)}
			{S('M172 542 Q182 548 194 544', KAM_S.ink, 3)}
			{m ? null : <path d="M220 454 Q232 444 244 452 Q232 460 220 454 Z" fill={KAM_S.eye} />}
			{D(234, 450, 1.8, '#FFFFFF')}
			{S('M216 448 Q230 440 246 448', KAM_S.ink, 2.5)}
		</>
	);

	return (
		<g>
			{tail}
			{legParts}
			{body}
			{shade}
			{sheen}
			{cloth}
			{garland}
			{bell}
			{ear}
			{horns}
			{face}
		</g>
	);
};
