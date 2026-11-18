import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Golden deer (Maricha in disguise, Panchavati), sketch-based draft (2026-11-16).
// Look copied from the bible sketch (33-golden-deer.png): deer facing left, neck up, golden coat with silver
// jewel-like spots, antlers that glitter, tail up at the back, pale green forest with trees, sun and sparkles.
// Owner rules: golden coat, silver spots, antlers like gems, big innocent eyes, long legs, light graceful walk,
// neck and head joined with no gap, antlers attached to the skull, legs on the ground (no ring joints),
// not cartoon or toy-like.
// Own file. Only imports cr, limbD, ePts from Shiv.draft (Shiv.draft is not edited).
// Units: canvas 800 x 960. Hooves touch y = 858. Figure faces LEFT.

type P = [number, number];

export const GD_S = {
	skyTop: '#BFE0A8',
	skyLow: '#F4F0C2',
	sun: '#FFF7D1',
	sunGlow: '#FFFBE8',
	beam: '#FFF6C8',
	trunk: '#5A3E26',
	trunkHi: '#7A5A3A',
	canopyDark: '#3E6B3C',
	canopyMid: '#4F8448',
	canopyHi: '#6A9E56',
	ground: '#5E7D3B',
	groundShadow: '#3F5A26',
	gold: '#E8B93C',
	goldHi: '#FBE08A',
	goldMid: '#D39A2A',
	goldDark: '#A86F1A',
	silver: '#F5F8FB',
	silverEdge: '#A9B8C8',
	hoof: '#4A3320',
	eye: '#2A1A12',
	nose: '#7C4F14',
	muzzle: '#FFF4D6',
	antler: '#F0C35A',
	antlerHi: '#FFF0B8',
	antlerDark: '#B57A22',
	gem: '#FFFBEA',
	sparkle: '#FFFBE6',
	paper: '#EFE9D2',
	sil: '#3A2A14',
	ink: '#6B4413',
};

export type GoldenDeerOpts = {outline?: boolean; mono?: string};

const OW = 6;

// Four-point sparkle star path.
const starD = (x: number, y: number, r: number): string => {
	const k = r * 0.2;
	return `M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r} Z`;
};

// Sparkles in the air: [x, y, size]. Fixed positions so every still matches.
const SPARKS: [number, number, number][] = [
	[150, 300, 14], [640, 250, 12], [120, 600, 10], [690, 560, 16], [262, 196, 10],
	[560, 170, 12], [330, 640, 7], [712, 380, 9], [92, 420, 8], [480, 640, 7],
];

// Dust specks in the air (fixed pattern).
const DUST: [number, number, number][] = Array.from({length: 26}, (_, i) => [
	((i * 137) % 700) + 50,
	((i * 71) % 560) + 130,
	1.5 + (i % 3),
]);

// Panchavati tree: brown trunk and three-tone canopy. s = size scale.
const Tree: React.FC<{x: number; w: number; cy: number; s: number}> = ({x, w, cy, s}) => (
	<g>
		<rect x={x - w / 2} y={cy} width={w} height={860 - cy} fill={GD_S.trunk} />
		<rect x={x - w / 2} y={cy} width={w * 0.3} height={860 - cy} fill={GD_S.trunkHi} />
		<circle cx={x} cy={cy - 40 * s} r={110 * s} fill={GD_S.canopyDark} />
		<circle cx={x - 60 * s} cy={cy + 10 * s} r={92 * s} fill={GD_S.canopyDark} />
		<circle cx={x + 60 * s} cy={cy + 8 * s} r={96 * s} fill={GD_S.canopyDark} />
		<circle cx={x - 20 * s} cy={cy - 70 * s} r={80 * s} fill={GD_S.canopyMid} />
		<circle cx={x + 40 * s} cy={cy - 30 * s} r={70 * s} fill={GD_S.canopyMid} />
		<circle cx={x - 40 * s} cy={cy - 90 * s} r={36 * s} fill={GD_S.canopyHi} />
	</g>
);

// Scenery: pale green sky, big sun, forest trees, light shafts, sparkles and dust, ground.
export const GoldenDeerBackdrop: React.FC = () => (
	<g>
		<defs>
			<linearGradient id="gdSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={GD_S.skyTop} />
				<stop offset="0.8" stopColor={GD_S.skyLow} />
			</linearGradient>
			<radialGradient id="gdSun">
				<stop offset="0" stopColor={GD_S.sunGlow} stopOpacity={1} />
				<stop offset="0.6" stopColor={GD_S.sun} stopOpacity={0.9} />
				<stop offset="1" stopColor={GD_S.sun} stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={800} height={960} fill="url(#gdSky)" />
		<circle cx={400} cy={300} r={260} fill="url(#gdSun)" />
		<circle cx={400} cy={300} r={170} fill={GD_S.sun} fillOpacity={0.55} />
		<Tree x={70} w={34} cy={470} s={1.05} />
		<Tree x={205} w={24} cy={500} s={0.85} />
		<Tree x={600} w={28} cy={500} s={0.9} />
		<Tree x={740} w={36} cy={460} s={1.1} />
		<polygon points="150,0 230,0 340,860 260,860" fill={GD_S.beam} fillOpacity={0.16} />
		<polygon points="520,0 556,0 640,860 596,860" fill={GD_S.beam} fillOpacity={0.14} />
		<ellipse cx={400} cy={900} rx={620} ry={62} fill={GD_S.ground} />
		<ellipse cx={430} cy={858} rx={240} ry={12} fill={GD_S.groundShadow} fillOpacity={0.5} />
		{DUST.map(([x, y, r], i) => (
			<circle key={`d${i}`} cx={x} cy={y} r={r} fill={GD_S.sparkle} fillOpacity={0.8} />
		))}
		{SPARKS.map(([x, y, r], i) => (
			<path key={`s${i}`} d={starD(x, y, r)} fill={GD_S.sparkle} />
		))}
	</g>
);

export const GoldenDeerFigure: React.FC<GoldenDeerOpts> = ({outline = false, mono}) => {
	const ol = outline && !mono;
	const m = mono;
	// Filled shape, with ink edge when outline is on.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? GD_S.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Flat shape, no edge.
	const Fl = (d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Small dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) => (m ? null : <circle cx={x} cy={y} r={r} fill={fill} />);
	// Silver jewel-like spot: pale disc, thin edge, bright glint.
	const Spot = (x: number, y: number, r: number) =>
		m ? null : (
			<g>
				<circle cx={x} cy={y} r={r} fill={GD_S.silver} stroke={GD_S.silverEdge} strokeWidth={2} />
				<circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#FFFFFF" />
			</g>
		);
	// Sparkle star (hidden in silhouette).
	const Star = (x: number, y: number, r: number) => (m ? null : <path d={starD(x, y, r)} fill={GD_S.sparkle} />);

	// Legs: four tapered limbs. Far pair is darker for depth. Each leg has a shade strip on its right side.
	const legs: {pts: P[]; ws: number[]; far: boolean}[] = [
		{pts: [[548, 626], [562, 730], [572, 850]], ws: [54, 36, 22], far: true},
		{pts: [[362, 622], [356, 728], [350, 850]], ws: [56, 38, 22], far: true},
		{pts: [[496, 636], [520, 736], [502, 850]], ws: [60, 40, 24], far: false},
		{pts: [[316, 636], [312, 736], [322, 850]], ws: [60, 40, 24], far: false},
	];
	const legParts = legs.map((L, i) => {
		const c = L.far ? GD_S.goldMid : GD_S.gold;
		const end = L.pts[2];
		const shadePts: P[] = L.pts.map(([x, y]) => [x + 10, y] as P);
		return (
			<g key={`leg${i}`}>
				{F(limbD(L.pts, L.ws), c)}
				{m ? null : (
					<path d={limbD(shadePts, L.ws.map((w) => w * 0.42))} fill={GD_S.goldDark} opacity={0.45} />
				)}
				{Fl(cr(ePts(end[0], 850, 16, 9, 0, 14)), GD_S.hoof)}
			</g>
		);
	});

	// Tail, up at the back, with a silver tuft. Drawn before the body so the body covers its root.
	const tail = (
		<>
			{F(limbD([[578, 584], [602, 560], [612, 528], [600, 502]], [22, 18, 13, 9]), GD_S.gold)}
			{Spot(600, 500, 7)}
		</>
	);

	// Body, chest, belly shade and a sunlit top line.
	const body = F(cr(ePts(430, 588, 160, 80, 0, 30)), GD_S.gold);
	const belly = m ? null : <path d={cr(ePts(430, 652, 100, 12, 0, 24))} fill={GD_S.goldMid} opacity={0.5} />;
	const topLight = S('M352 548 Q430 534 508 546', GD_S.goldHi, 8);
	const chest = F(cr(ePts(318, 594, 58, 76, 0, 24)), GD_S.gold);

	// Neck: tapered, from the chest up to the head. Starts inside the body so there is no gap.
	const neck = F(limbD([[356, 556], [332, 480], [306, 422], [298, 384]], [112, 88, 72, 68]), GD_S.gold);
	const neckLines = (
		<>
			{S('M372 536 Q350 470 322 412', GD_S.goldHi, 7)}
			{S('M286 410 Q300 470 322 520', GD_S.goldMid, 6)}
		</>
	);

	// Silver spots on the coat: two sizes, staggered rows, plus two on the neck.
	const bodySpots: [number, number, number][] = [
		[356, 566, 9], [392, 548, 11], [438, 556, 8], [486, 548, 11], [530, 570, 8],
		[360, 612, 8], [404, 616, 11], [452, 612, 9], [500, 624, 10], [542, 616, 7],
	];
	const neckSpots: [number, number, number][] = [[330, 474, 8], [312, 440, 6], [344, 512, 7]];

	// Far antler (behind the head, darker) with tines and gems.
	const farAntler = (
		<>
			{F(limbD([[322, 348], [340, 300], [370, 258], [410, 230]], [16, 12, 9, 5]), GD_S.antlerDark)}
			{F(limbD([[352, 290], [378, 286], [396, 300]], [9, 7, 4]), GD_S.antlerDark)}
			{F(limbD([[372, 262], [374, 236], [392, 216]], [8, 6, 3]), GD_S.antlerDark)}
		</>
	);

	// Ear: leaf shape, back of head, drawn before the head.
	const ear = (
		<>
			{F(cr(ePts(348, 350, 34, 13, -24, 16)), GD_S.gold)}
			{Fl(cr(ePts(350, 351, 20, 6, -24, 12)), GD_S.goldMid)}
		</>
	);

	// Head: long, gentle profile from the nose to the back of the skull.
	const HEAD: P[] = [
		[196, 402], [210, 378], [244, 356], [290, 340], [330, 346], [346, 372],
		[334, 404], [300, 424], [254, 434], [218, 424],
	];
	const head = F(cr(HEAD), GD_S.gold);
	const muzzle = Fl(cr(ePts(212, 414, 24, 16, -14, 14)), GD_S.muzzle);
	const jaw = S('M226 420 Q256 434 300 424', GD_S.goldMid, 4);

	// Big innocent eye with a soft brow and a glint.
	const eye = (
		<>
			{D(262, 384, 15, GD_S.eye)}
			{D(267, 378, 5, '#FFFFFF')}
			{S('M240 370 Q258 356 280 368', GD_S.eye, 4)}
		</>
	);

	// Near antler: from the skull top, tapered, with tines, gems and a glint line.
	const nearAntler = (
		<>
			{F(limbD([[300, 352], [288, 300], [262, 256], [226, 224]], [18, 13, 9, 6]), GD_S.antler)}
			{F(limbD([[286, 302], [254, 296], [232, 282]], [9, 7, 4]), GD_S.antler)}
			{F(limbD([[266, 262], [264, 234], [246, 210]], [9, 7, 4]), GD_S.antler)}
			{S('M296 344 Q284 300 262 262', GD_S.antlerHi, 3)}
			{D(276, 278, 4, GD_S.gem)}
			{D(262, 256, 3.5, GD_S.gem)}
			{D(242, 236, 3, GD_S.gem)}
		</>
	);
	// Pedicle: the round base of the antler, covers the join with the skull.
	const pedicle = F(cr(ePts(302, 352, 17, 13, 0, 14)), GD_S.antlerDark);

	return (
		<g>
			{legParts}
			{tail}
			{body}
			{belly}
			{topLight}
			{neck}
			{neckLines}
			{chest}
			{bodySpots.map(([x, y, r], i) => (
				<React.Fragment key={`bs${i}`}>{Spot(x, y, r)}</React.Fragment>
			))}
			{neckSpots.map(([x, y, r], i) => (
				<React.Fragment key={`ns${i}`}>{Spot(x, y, r)}</React.Fragment>
			))}
			{farAntler}
			{ear}
			{head}
			{muzzle}
			{jaw}
			{D(196, 404, 6.5, GD_S.nose)}
			{eye}
			{nearAntler}
			{pedicle}
			{Star(226, 224, 12)}
			{Star(410, 230, 13)}
		</g>
	);
};
