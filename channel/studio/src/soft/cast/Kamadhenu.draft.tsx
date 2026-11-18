import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Kamadhenu / Nandini (sacred white Indian zebu cow), draft (2026-11-16, sketch-based, rev 2 = one-direction fix).
// Follows the bible sketch 32-kamadhenu.png: white cow, gold-capped horns, saffron cloth with red dot,
// marigold garland, small brass bell, small thatched hut, tree, green ground, morning sun.
// Owner rules: zebu hump on the withers, soft sheen (no conch-like shine), four legs on the ground,
// head and neck in one shape (no gap), no ring joints.
// Rev 2 (owner feedback): head, neck, hump, body, legs and tail all face LEFT in one pose.
// Head + neck + body are ONE closed outline; the neck rises from the chest to the poll.
// Not added (not in the sketch): wings, crown, woman's face (divine Kamadhenu variant left for later).
// Own file. Imports cr, limbD, ePts from Shiv.draft (Shiv.draft is not edited).
// Units: canvas 800 x 960. Hooves touch y ~ 858. Figure faces LEFT.
// Backup of rev 1: Kamadhenu.draft.v1.bak.tsx (same folder).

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

// Head, neck, hump and body as ONE closed outline, all facing left.
// Order: nose tip, face, poll, neck crest, hump, back, rump, thigh, belly, chest, dewlap, throat, jaw, chin.
const BODY: P[] = [
	[150, 486], [152, 464], [172, 432], [198, 398], [236, 364], [274, 370], [314, 390], [344, 374],
	[370, 360], [400, 374], [428, 408], [470, 430], [530, 440], [590, 448], [626, 456], [654, 482],
	[666, 530], [656, 590], [636, 634], [580, 656], [480, 664], [390, 660], [330, 644], [300, 614],
	[282, 574], [262, 540], [236, 516], [204, 504], [170, 504], [154, 496],
];

// Tail: falls from the rump (right side, behind the thigh), brush at the end.
const TAIL: P[] = [[652, 478], [676, 516], [690, 580], [694, 650], [690, 720], [682, 790], [676, 822]];
const TAIL_W = [14, 18, 18, 16, 12, 9, 7];

// Four legs, standing, all on the ground. Front pair under the chest, hind pair under the rump.
// Far legs use the shade colour for depth.
const LEGS: {x: number; far: boolean}[] = [
	{x: 312, far: true},
	{x: 344, far: false},
	{x: 566, far: true},
	{x: 604, far: false},
];

// Saffron cloth on the back: top sits just under the back line (behind the hump), drapes down the flanks, gold hem.
const CAP: P[] = [
	[392, 402], [426, 424], [470, 438], [530, 448], [590, 456], [628, 466], [646, 494], [648, 548],
	[636, 598], [606, 626], [550, 636], [480, 642], [420, 638], [388, 622], [374, 590], [372, 520], [378, 452],
];
const CAP_INSET: P[] = [
	[404, 420], [430, 436], [470, 448], [530, 458], [590, 466], [614, 476], [628, 500], [630, 548],
	[620, 590], [598, 612], [550, 620], [480, 626], [420, 622], [400, 604], [390, 570], [388, 520], [392, 460],
];
// Hem points, sorted by x (used by hemY).
const HEM: P[] = [[374, 600], [420, 636], [480, 642], [550, 636], [606, 626], [636, 598]];

// Hem height for a given x (linear between hem points).
const hemY = (x: number): number => {
	for (let i = 0; i < HEM.length - 1; i++) {
		const [x0, y0] = HEM[i];
		const [x1, y1] = HEM[i + 1];
		if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
	}
	return x < HEM[0][0] ? HEM[0][1] : HEM[HEM.length - 1][1];
};

// Horns: tan, gold-capped at the tip (sing sone se dhake). Rooted on the poll, rising up.
const HORN_A: P[] = [[226, 380], [212, 360], [202, 340]];
const HORN_B: P[] = [[252, 376], [262, 356], [274, 338]];
const HORN_A_TIP: P = [200, 334];
const HORN_B_TIP: P = [276, 332];

// Ear: sideways leaf from the poll, pointing back along the crest.
const EAR: P[] = [[262, 386], [286, 384], [312, 392]];

// Marigold garland across the neck (7 flowers from the crest down to the throat).
const GAR: P[] = [[298, 410], [290, 430], [282, 450], [274, 470], [266, 490], [258, 510], [252, 528]];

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

	// Legs: tapered, standing on the ground. No ring joints. Tops hide under the body.
	const legParts = LEGS.map((L, i) => {
		const x = L.x;
		const c = L.far ? KAM_S.ivoryFar : KAM_S.ivory;
		return (
			<g key={`leg${i}`}>
				{F(limbD([[x + 3, 600], [x + 2, 700], [x - 1, 778], [x - 3, 822], [x, 846]], [56, 44, 30, 26, 34]), c)}
				{F(cr(ePts(x, 848, 24, 12, 0, 14)), KAM_S.hoof)}
			</g>
		);
	});

	// Main body: head, neck, hump and body in one shape.
	const body = F(cr(BODY), KAM_S.ivory);
	const shade = (
		<>
			{soft(cr(ePts(340, 560, 30, 52, 0, 16)))}
			{soft(cr(ePts(612, 556, 30, 58, 0, 16)))}
			{soft(cr(ePts(470, 650, 170, 12, 0, 20)))}
			{soft(cr(ePts(300, 470, 20, 40, -20, 16)))}
		</>
	);
	const sheen = (
		<>
			{G(cr(ePts(340, 396, 18, 5, -8, 12)))}
			{G(cr(ePts(430, 436, 50, 4, -6, 12)))}
		</>
	);

	// Saffron cloth: gold border, kadhai dots, red dot in the centre, gold hem, small tassels.
	const dots: {x: number; y: number; r: number}[] = [];
	for (let r = 0; r < 5; r++) {
		const y = 446 + r * 34;
		const x0 = 410 + (r % 2) * 18;
		for (let c = 0; c < 6; c++) {
			const x = x0 + c * 36;
			const nearRed = Math.hypot(x - 512, y - 530) < 34;
			if (x < 612 && y < hemY(x) - 14 && !nearRed) dots.push({x, y, r: r % 2 ? 3 : 4});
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
			{S('M372 592 Q384 628 420 638 Q480 646 550 638 Q610 630 638 590', KAM_S.gold, 11)}
			{Fl(cr(ePts(512, 530, 16, 16, 0, 16)), KAM_S.red)}
			{D(506, 523, 3, KAM_S.redHi)}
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

	// Small brass bell hanging from the garland end, at the throat.
	const bell = (
		<>
			{S('M252 530 Q258 544 262 560', KAM_S.red, 3)}
			{F(cr(ePts(262, 574, 11, 12, 0, 14)), KAM_S.brass)}
			{D(258, 568, 3, KAM_S.brassHi)}
			{D(262, 588, 2.5, KAM_S.brassDark)}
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

	// Head: tilak, muzzle, nostril, mouth, eye. Face looks left.
	const face = (
		<>
			{Fl(cr(ePts(218, 396, 6, 4, -20, 10)), KAM_S.red)}
			{Fl(cr(ePts(164, 482, 14, 22, -18, 14)), KAM_S.muzzle)}
			{D(156, 480, 3.2, KAM_S.ink)}
			{S('M160 500 Q172 506 186 498', KAM_S.ink, 3)}
			{m ? null : <path d="M200 428 Q212 418 226 426 Q212 434 200 428 Z" fill={KAM_S.eye} />}
			{D(216, 425, 1.8, '#FFFFFF')}
			{S('M198 420 Q212 412 228 420', KAM_S.ink, 2.5)}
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
