import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Ashva (the white Ashvamedha horse), draft v2 (2026-11-16).
// v2 fixes: long horse head with flat face and broad muzzle (not goat), strong arched neck in one shape
// with the body, small upright ears, flowing mane made of long thin strands (not wing-like locks),
// gold bridle with plume fanned on the brow, red and gold saddle cloth with kadhai dots.
// Removed: gold ankle bands (ring joints), chest rosette, goat-style curved horn plume.
// Owner rules: pure white horse, four legs on the ground, no western saddle, no stirrups.
// Own file. Only imports cr, limbD, ePts from Shiv.draft (Shiv.draft is not edited).
// Units: canvas 800 x 960. Hooves touch y = 857. Figure faces LEFT.

type P = [number, number];

export const ASH_S = {
	skyTop: '#EDA564',
	skyLow: '#F7D89C',
	sun: '#F9DC97',
	glow: '#FFF4D4',
	plain: '#B8743F',
	plainDark: '#6F4628',
	road: '#E3B47C',
	dust: '#F4DAAA',
	haze: '#F9E3B6',
	shadow: '#4A301E',
	pole: '#5A3D22',
	flagRed: '#B42A26',
	flagOr: '#E08A2A',
	flagBlue: '#2F5F8F',
	ivory: '#FDFCF8',
	ivoryShade: '#E4DFD3',
	ivoryDeep: '#CFC7B5',
	ink: '#4F3620',
	red: '#B42A26',
	redDark: '#7F1C1A',
	gold: '#D9B45A',
	goldDark: '#9A7233',
	goldHi: '#F6E3A0',
	ruby: '#C41E3A',
	rubyHi: '#FFB3BF',
	hoof: '#3E2A1C',
	eye: '#2A1E18',
	paper: '#EFE6D2',
	sil: '#2A2420',
};

export type AshvaOpts = {outline?: boolean; mono?: string};

const OW = 7;

// Head, neck and body as ONE closed outline (clockwise from the poll, top of head, muzzle, throat, chest,
// belly, croup, back, withers, crest). One shape = no gap at the neck.
const BODY: P[] = [
	[300, 284], [280, 288], [256, 304], [242, 316], [214, 332], [184, 352], [160, 372], [142, 390],
	[136, 404], [140, 416], [154, 424], [178, 426], [204, 414], [232, 398], [258, 382], [272, 412],
	[266, 452], [264, 496], [276, 540], [280, 580], [290, 616], [312, 642], [352, 664], [410, 676],
	[480, 674], [556, 664], [612, 648], [650, 624], [666, 584], [668, 540], [656, 500], [628, 478],
	[590, 468], [530, 462], [470, 458], [420, 456], [388, 434], [358, 396], [332, 352], [316, 318],
];

// Tail: long and full, falls from the croup.
const TAIL: P[] = [[656, 500], [690, 528], [712, 590], [716, 670], [704, 760], [684, 842]];
const TAIL_W = [22, 34, 44, 46, 36, 14];

// Four legs (far legs use the shade colour for depth). Standing, all four on the ground.
const LEGS: {x: number; far: boolean}[] = [
	{x: 640, far: true},
	{x: 592, far: false},
	{x: 258, far: true},
	{x: 318, far: false},
];

// Mane: long thin strands lying along the crest and falling back over the withers.
// Each strand is a tapered line, not a blob, so it reads as hair.
// Crest line of the neck (poll to withers). Strands are offset from it to the outer side, with a gentle wave.
const CREST: P[] = [[304, 292], [318, 318], [336, 348], [358, 378], [382, 406], [404, 432], [424, 452]];
const MANE_WS = [3, 8, 10, 10, 9, 7, 6, 4, 2];
const MANE: {pts: P[]; ws: number[]; shade: boolean}[] = Array.from({length: 5}, (_, k) => {
	const off = 6 + k * 7;
	const pts: P[] = CREST.map((c, i) => {
		const o = off + Math.sin(i * 1.1 + k * 0.9) * 3;
		return [c[0] + 0.82 * o, c[1] - 0.57 * o];
	});
	const last = pts[pts.length - 1];
	const len = 26 + (k % 3) * 12;
	pts.push([last[0] + len * 0.55, last[1] + len * 0.6]);
	pts.push([last[0] + len * 1.05, last[1] + len * 0.95 + (k % 2) * 6]);
	return {pts, ws: MANE_WS, shade: k % 2 === 1};
});

// Red cloth on the back: top edge follows the back, bottom edge has a gold hem that drapes over the barrel.
const CAP: P[] = [[380, 470], [460, 462], [560, 466], [626, 480], [642, 540], [634, 612], [612, 654], [540, 670], [470, 676], [400, 664], [378, 626], [372, 560]];
const CAP_INSET: P[] = [[398, 488], [460, 482], [556, 486], [612, 500], [620, 548], [612, 600], [594, 636], [540, 650], [470, 656], [410, 646], [394, 610], [390, 556]];
const HEM: P[] = [[378, 626], [400, 664], [470, 676], [540, 670], [612, 654]];

// Hem height for a given x (linear between hem points).
const hemY = (x: number): number => {
	for (let i = 0; i < HEM.length - 1; i++) {
		const [x0, y0] = HEM[i];
		const [x1, y1] = HEM[i + 1];
		if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
	}
	return x < HEM[0][0] ? HEM[0][1] : HEM[HEM.length - 1][1];
};

// Scenery: warm evening sky, pale sun, dusty plain, road to the horizon, three flags, dust.
export const AshvaBackdrop: React.FC = () => (
	<g>
		<defs>
			<linearGradient id="ashSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={ASH_S.skyTop} />
				<stop offset="0.75" stopColor={ASH_S.skyLow} />
			</linearGradient>
			<radialGradient id="ashGlow">
				<stop offset="0" stopColor={ASH_S.glow} stopOpacity={0.9} />
				<stop offset="0.55" stopColor={ASH_S.glow} stopOpacity={0.35} />
				<stop offset="1" stopColor={ASH_S.glow} stopOpacity={0} />
			</radialGradient>
			<linearGradient id="ashPlain" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={ASH_S.plain} />
				<stop offset="1" stopColor={ASH_S.plainDark} />
			</linearGradient>
		</defs>
		<rect width={800} height={960} fill="url(#ashSky)" />
		<circle cx={400} cy={330} r={420} fill="url(#ashGlow)" />
		<circle cx={400} cy={330} r={235} fill={ASH_S.sun} />

		{/* Three flags on poles, far away. */}
		<rect x={94} y={420} width={6} height={300} fill={ASH_S.pole} />
		<path d="M100 428 L178 452 L100 476 Z" fill={ASH_S.flagRed} />
		<rect x={557} y={420} width={6} height={300} fill={ASH_S.pole} />
		<path d="M563 428 L636 452 L563 476 Z" fill={ASH_S.flagOr} />
		<rect x={738} y={420} width={6} height={300} fill={ASH_S.pole} />
		<path d="M738 428 L662 452 L738 476 Z" fill={ASH_S.flagBlue} />

		{/* Dust arcs in the air, faint. */}
		<path d="M20 600 Q45 586 70 600 M90 606 Q115 592 140 606 M690 612 Q715 598 740 612" fill="none" stroke={ASH_S.haze} strokeWidth={4} strokeLinecap="round" opacity={0.6} />

		{/* Plain: horizon sloping, dusty ground down to the bottom edge. */}
		<path d="M0 700 L800 680 L800 960 L0 960 Z" fill="url(#ashPlain)" />
		{/* Road going back to a point on the horizon. */}
		<path d="M372 690 L428 690 L660 960 L140 960 Z" fill={ASH_S.road} opacity={0.85} />
		<path d="M398 690 L402 690 L440 960 L360 960 Z" fill={ASH_S.dust} opacity={0.35} />
		<rect x={0} y={676} width={800} height={24} fill={ASH_S.haze} fillOpacity={0.5} />

		{/* Dust puffs at the hooves, and the ground shadow. */}
		<ellipse cx={200} cy={846} rx={120} ry={22} fill={ASH_S.dust} opacity={0.55} />
		<ellipse cx={660} cy={850} rx={130} ry={24} fill={ASH_S.dust} opacity={0.55} />
		<ellipse cx={430} cy={872} rx={300} ry={18} fill={ASH_S.shadow} opacity={0.45} />
	</g>
);

export const AshvaFigure: React.FC<AshvaOpts> = ({outline = false, mono}) => {
	const ol = outline && !mono;
	const m = mono;
	// Filled shape, with ink edge when outline is on.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? ASH_S.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Mane strand: thinner edge so the hair reads as hair.
	const MN = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? ASH_S.ink : 'none'} strokeWidth={5} strokeLinejoin="round" />
	);
	// Plume feather: thin edge, so the fan reads as gold feathers, not a dark spiky crown.
	const FP = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? ASH_S.ink : 'none'} strokeWidth={4} strokeLinejoin="round" />
	);
	// Flat shape, no edge.
	const Fl =(d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Small dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) => (m ? null : <circle cx={x} cy={y} r={r} fill={fill} />);

	// Tail.
	const tail = F(limbD(TAIL, TAIL_W), ASH_S.ivory);

	// Legs: tapered, standing on the ground. No ankle bands (no ring joints).
	const legParts = LEGS.map((L, i) => {
		const x = L.x;
		const c = L.far ? ASH_S.ivoryShade : ASH_S.ivory;
		return (
			<g key={`leg${i}`}>
				{F(limbD([[x + 6, 600], [x + 4, 690], [x - 2, 770], [x - 2, 822], [x, 846]], [74, 54, 40, 34, 36]), c)}
				{!L.far && S(`M${x + 18} 640 Q${x + 16} 720 ${x + 14} 790`, ASH_S.ivoryDeep, 5)}
				{F(cr(ePts(x, 846, 24, 11, 0, 14)), ASH_S.hoof)}
			</g>
		);
	});

	// Main body: head, neck and torso in one shape.
	const body = F(cr(BODY), ASH_S.ivory);
	// Soft shade: shoulder, haunch, belly (light, so the white stays white).
	const soft = (d: string) => (m ? null : <path d={d} fill={ASH_S.ivoryShade} opacity={0.45} />);
	const shade = (
		<>
			{soft(cr(ePts(352, 566, 40, 56, 0, 16)))}
			{soft(cr(ePts(606, 580, 36, 60, 0, 16)))}
			{soft(cr(ePts(470, 642, 150, 12, 0, 20)))}
		</>
	);

	// Saddle cloth: red with gold border, kadhai dots, gold hem, small tassels.
	const dots: {x: number; y: number; r: number}[] = [];
	for (let r = 0; r < 4; r++) {
		const y = 520 + r * 32;
		const x0 = 418 + (r % 2) * 18;
		for (let c = 0; c < 6; c++) {
			const x = x0 + c * 34;
			if (x < 600 && y < hemY(x) - 14) dots.push({x, y, r: r % 2 ? 3 : 4});
		}
	}
	const tassels = Array.from({length: 7}, (_, i) => 412 + i * 32);
	const cap = (
		<>
			{F(cr(CAP), ASH_S.red)}
			{S(cr(CAP_INSET), ASH_S.gold, 4)}
			{dots.map((d, i) => (
				<React.Fragment key={`kd${i}`}>{D(d.x, d.y, d.r, ASH_S.gold)}</React.Fragment>
			))}
			{S('M382 470 Q460 460 560 466 Q610 472 630 484', ASH_S.gold, 9)}
			{S('M378 628 Q400 668 470 678 Q540 672 612 654', ASH_S.gold, 12)}
			{tassels.map((x, i) => {
				const y = hemY(x);
				return (
					<React.Fragment key={`ts${i}`}>
						{S(`M${x} ${y + 4} L${x} ${y + 14}`, ASH_S.gold, 4)}
						{D(x, y + 17, 3.5, ASH_S.goldDark)}
					</React.Fragment>
				);
			})}
		</>
	);

	// Mane strands: drawn after the body and cloth so they lie on the crest.
	const mane = MANE.map((L, i) => <React.Fragment key={`mn${i}`}>{MN(limbD(L.pts, L.ws), L.shade ? ASH_S.ivoryShade : ASH_S.ivory)}</React.Fragment>);

	// Ears: small, pointed, upright. Far ear is shaded.
	const ears = (
		<>
			{F(cr([[284, 294], [284, 270], [290, 256], [300, 276], [300, 294]]), ASH_S.ivoryShade)}
			{F(cr([[304, 292], [308, 266], [316, 252], [324, 276], [322, 294]]), ASH_S.ivory)}
			{Fl(cr([[310, 284], [313, 270], [318, 262], [320, 280], [318, 288]]), ASH_S.ivoryShade)}
		</>
	);

	// Gold plume (kalgi): a fan of four feathers standing up from the brow, red tips.
	const plume = (
		<>
			{FP(limbD([[272, 298], [262, 266], [266, 238]], [14, 12, 3]), ASH_S.goldDark)}
			{FP(limbD([[278, 298], [282, 262], [296, 232]], [14, 12, 3]), ASH_S.gold)}
			{FP(limbD([[286, 298], [306, 266], [322, 244]], [14, 12, 3]), ASH_S.goldDark)}
			{D(266, 240, 3.5, ASH_S.red)}
			{D(296, 232, 3.5, ASH_S.red)}
			{D(322, 244, 3.5, ASH_S.red)}
			{F(cr(ePts(278, 296, 8, 7, 0, 12)), ASH_S.gold)}
		</>
	);

	// Head: gold forehead plate with one ruby, gold browband, cheek strap and noseband.
	const head = (
		<>
			{S('M298 288 Q280 294 256 314', ASH_S.gold, 7)}
			{F(cr([[254, 302], [264, 290], [280, 288], [286, 296], [278, 308], [262, 314]]), ASH_S.gold)}
			{Fl(cr(ePts(270, 300, 4, 4, 0, 10)), ASH_S.ruby)}
			{D(268, 298, 1.6, ASH_S.rubyHi)}
			{S('M252 322 Q226 348 186 372', ASH_S.gold, 6)}
			{S('M178 380 Q148 392 150 418', ASH_S.gold, 6)}
			{D(214, 362, 3.5, ASH_S.goldDark)}
		</>
	);

	// Eye: sharp almond with a bright dot and an upper lid line. Nostril and mouth line.
	const face = (
		<>
			{m ? null : <path d="M234 336 Q246 326 258 334 Q246 346 234 336 Z" fill={ASH_S.eye} />}
			{D(248, 333, 2.2, '#FFFFFF')}
			{S('M232 334 Q246 326 260 332', ASH_S.ink, 3)}
			{m ? null : <path d="M142 402 Q148 394 156 400 Q150 406 142 402 Z" fill={ASH_S.ink} />}
			{S('M158 422 Q170 426 180 424', ASH_S.ink, 3)}
		</>
	);

	return (
		<g>
			{tail}
			{legParts}
			{body}
			{shade}
			{cap}
			{mane}
			{ears}
			{plume}
			{head}
			{face}
		</g>
	);
};
