// Shiv (draft sample, 2026-11-16). Seated god, our own shapes. NOT a copy of the reference image.
// Self-contained: does not edit soft/Mannequin.tsx, SoftPuppet.tsx or Root.tsx.
// Units: ground at y=0, figure faces LEFT. Crown tip about y=-1112, seat bottom y=8. Figure centre about x=-60.
// Head rule: jata (matted crown) and crescent sit ON the skull. Jata base is inside the skull, so nothing floats and there is no gap.
// Face (profile x < -50) is kept clear of ornament. Cobra hood grows from the neck coil, behind the head.
// Limbs: tapered, curved, one darker side. No ring joints.
import React from 'react';

export const SH = {
	skin: '#A6B1B7',
	skinShade: '#7A878E',
	hair: '#3A332D',
	hairHi: '#534A42',
	dot: '#ECE4CF',
	crescent: '#F3E7C3',
	gold: '#D7AA5A',
	goldDark: '#9A7233',
	serpent: '#7FA98F',
	serpentEdge: '#2C463A',
	cloth: '#C9AE70',
	clothPat: '#A88A52',
	tiger: '#D6B87E',
	stripe: '#6B4A2B',
	shaft: '#4B3B2E',
	prong: '#EFE6CC',
	red: '#B75D43',
	ink: '#2E2622',
};

export type ShivOpts = {outline?: boolean; mono?: string; mood?: 'calm' | 'fierce'};

type P = [number, number];
const OW = 9;

// Smooth curve through points (Catmull-Rom to cubic Bezier). Closed by default.
export function cr(pts: P[], closed = true): string {
	const n = pts.length;
	const at = (i: number): P => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
	let d = `M${pts[0][0]} ${pts[0][1]}`;
	const segs = closed ? n : n - 1;
	for (let i = 0; i < segs; i++) {
		const p0 = at(i - 1);
		const p1 = at(i);
		const p2 = at(i + 1);
		const p3 = at(i + 2);
		const c1x = p1[0] + (p2[0] - p0[0]) / 6;
		const c1y = p1[1] + (p2[1] - p0[1]) / 6;
		const c2x = p2[0] - (p3[0] - p1[0]) / 6;
		const c2y = p2[1] - (p3[1] - p1[1]) / 6;
		d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0]} ${p2[1]}`;
	}
	return closed ? `${d} Z` : d;
}

// Straight-edged shape (prongs).
const poly = (pts: P[]): string => `M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L')} Z`;

// Tapered limb: centre line pts, width per point. Curved through the points, so elbows and knees bend.
export function limbD(pts: P[], ws: number[]): string {
	const n = pts.length;
	const L: P[] = [];
	const R: P[] = [];
	for (let i = 0; i < n; i++) {
		const a = pts[Math.max(0, i - 1)];
		const b = pts[Math.min(n - 1, i + 1)];
		const dx = b[0] - a[0];
		const dy = b[1] - a[1];
		const len = Math.hypot(dx, dy) || 1;
		const nx = -dy / len;
		const ny = dx / len;
		const h = ws[i] / 2;
		L.push([pts[i][0] + nx * h, pts[i][1] + ny * h]);
		R.push([pts[i][0] - nx * h, pts[i][1] - ny * h]);
	}
	return cr([...L, ...R.reverse()]);
}

// Ellipse as points, rotated by rot degrees.
export function ePts(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 12): P[] {
	const out: P[] = [];
	const r = (rot * Math.PI) / 180;
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const x = rx * Math.cos(a);
		const y = ry * Math.sin(a);
		out.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
	}
	return out;
}

const HEAD: P[] = [
	[-100, -842],
	[-62, -874],
	[-4, -880],
	[46, -850],
	[70, -796],
	[62, -738],
	[30, -700],
	[-26, -692],
	[-70, -706],
	[-96, -732],
	[-110, -752],
	[-106, -770],
	[-116, -786],
	[-106, -802],
	[-100, -820],
];

function paint(o: ShivOpts) {
	const ol = !!o.outline && !o.mono;
	const m = o.mono;
	// Outlined fill shape.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? SH.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Flat fill, no outline (shading).
	const Fl = (d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Circle with outline.
	const C = (x: number, y: number, r: number, fill: string) => (
		<circle cx={x} cy={y} r={r} fill={m ?? fill} stroke={ol ? SH.ink : 'none'} strokeWidth={OW / 2} />
	);
	// Detail dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) => (m ? null : <circle cx={x} cy={y} r={r} fill={fill} />);
	const DR = (pts: P[], r: number, fill: string) =>
		pts.map((p, i) => <React.Fragment key={i}>{D(p[0], p[1], r, fill)}</React.Fragment>);
	return {F, Fl, S, C, D, DR, ol, m};
}

type K = ReturnType<typeof paint>;

// Matted crown (jata): three tiers with dot rows, crescent on the front. Base sits inside the skull.
const Jata: React.FC<{k: K; dx: number; crescent?: boolean}> = ({k, dx, crescent = true}) => {
	const {F, S, DR, C} = k;
	return (
		<g transform={`translate(${dx} 0)`}>
			{F(cr([[-92, -866], [-102, -900], [-88, -932], [-40, -936], [10, -932], [70, -936], [84, -902], [72, -866], [10, -856], [-50, -856]]), SH.hair)}
			{F(cr([[-74, -928], [-82, -962], [-56, -986], [-10, -990], [36, -984], [62, -962], [68, -928], [10, -920], [-40, -920]]), SH.hair)}
			{F(cr([[-46, -982], [-40, -1016], [-10, -1028], [24, -1018], [34, -984], [-6, -976]]), SH.hair)}
			{S('M-70 -904 q8 -12 2 -26', SH.hairHi, 4)}
			{S('M30 -912 q8 -12 2 -24', SH.hairHi, 4)}
			{S('M-62 -994 q8 -10 4 -22', SH.hairHi, 4)}
			{S('M28 -984 q8 -10 2 -20', SH.hairHi, 4)}
			{S('M-30 -1022 q6 -8 2 -18', SH.hairHi, 4)}
			{DR([[-80, -896], [-64, -896], [-48, -896], [-32, -896], [-16, -896], [0, -896], [16, -896], [32, -896], [48, -896], [64, -896]], 4.5, SH.dot)}
			{DR([[-40, -978], [-24, -978], [-8, -978], [8, -978], [24, -978], [40, -978]], 4, SH.dot)}
			{DR([[-24, -1010], [-12, -1010], [0, -1010], [12, -1010], [24, -1010]], 3.5, SH.dot)}
			{/* matted-lock knots (gaanth) and loose strands */}
				{C(-60, -946, 6, SH.hairHi)}
				{C(24, -952, 5, SH.hairHi)}
				{C(-80, -884, 5, SH.hairHi)}
				{C(52, -900, 5, SH.hairHi)}
				{S('M-96 -918 q6 10 0 22', SH.hairHi, 3)}
				{S('M-18 -900 q8 10 2 24', SH.hairHi, 3)}
				{S('M48 -930 q-6 10 0 24', SH.hairHi, 3)}
				{/* Ganga: blue-white river falls from the matted crown, down the left side of the head (clear of the face) */}
				{!k.m && <path d="M-20 -1010 C-70 -1092 -150 -1062 -150 -982 C-150 -930 -178 -902 -158 -850 C-140 -804 -172 -760 -152 -700" fill="none" stroke={SH.ink} strokeWidth={k.ol ? 32 : 0} strokeLinecap="round" />}
				{S('M-20 -1010 C-70 -1092 -150 -1062 -150 -982 C-150 -930 -178 -902 -158 -850 C-140 -804 -172 -760 -152 -700', '#8FD0E6', 24)}
				{S('M-20 -1010 C-70 -1092 -150 -1062 -150 -982 C-150 -930 -178 -902 -158 -850 C-140 -804 -172 -760 -152 -700', '#EEF9FC', 5)}
				{crescent && (
				<path
					d="M-20 -970 A 26 26 0 0 0 -20 -918 A 36 36 0 0 1 -20 -970 Z"
					fill={k.m ?? SH.crescent}
					stroke={k.ol ? SH.ink : 'none'}
					strokeWidth={4}
					strokeLinejoin="round"
				/>
			)}
		</g>
	);
};

// Head in profile, facing left, in figure coordinates (head centre about -20,-800).
const HeadProfile: React.FC<{k: K; mood: 'calm' | 'fierce'}> = ({k, mood}) => {
	const {F, Fl, S, C, D} = k;
	const fierce = mood === 'fierce';
	return (
		<g>
			{F(cr(HEAD), SH.skin)}
			{Fl(cr([[34, -846], [64, -796], [58, -740], [30, -702], [40, -756]]), SH.skinShade)}
			{F(cr([[8, -822], [26, -814], [28, -788], [18, -768], [6, -780]]), SH.skin)}
			{C(16, -756, 10, SH.gold)}
			{D(16, -756, 3.5, SH.red)}
			{fierce ? S('M-100 -822 L-54 -838', SH.ink, 8) : S('M-100 -830 Q-78 -840 -54 -828', SH.ink, 7)}
			{fierce
				? Fl('M-96 -804 Q-76 -822 -54 -806 Q-76 -794 -96 -804 Z', SH.ink)
				: S('M-96 -800 Q-76 -788 -56 -802', SH.ink, 6)}
			{S('M-100 -808 L-112 -788 L-102 -784', SH.ink, 5)}
			{fierce ? S('M-104 -764 L-82 -762', SH.ink, 6) : S('M-102 -762 Q-90 -754 -80 -760', SH.ink, 5)}
			<Jata k={k} dx={0} />
		</g>
	);
};

// Seven-hood cobra fan: big hoods in an arc behind the skull. Each hood has its own head, eye and tongue.
// Bases sit behind the skull and join the nape, so nothing floats. Drawn before the head.
const CobraFan: React.FC<{k: K}> = ({k}) => {
	const {F, S, D} = k;
	const cx = 40;
	const cy = -790;
	const items: React.ReactNode[] = [];
	for (let i = 0; i < 7; i++) {
		const deg = -18 - i * 13;
		const a = (deg * Math.PI) / 180;
		const ux = Math.cos(a);
		const uy = Math.sin(a);
		const px = -uy;
		const py = ux;
		const at = (r: number, s = 0): P => [cx + ux * r + px * s, cy + uy * r + py * s];
		const fill = i % 2 === 0 ? SH.serpent : '#6E9D85';
		const hood = limbD([at(30), at(100), at(158)], [40, 84, 72]);
		const hd = at(170);
		const eye = at(184, 9);
		const tA = at(198);
		const tB = at(220);
		const fk1 = [tB[0] + ux * 12 + px * 7, tB[1] + uy * 12 + py * 7] as P;
		const fk2 = [tB[0] + ux * 12 - px * 7, tB[1] + uy * 12 - py * 7] as P;
		items.push(
			<React.Fragment key={`hood${i}`}>
				{F(hood, fill)}
				{D(at(64)[0], at(64)[1], 3.5, SH.dot)}
				{D(at(96)[0], at(96)[1], 3.5, SH.dot)}
				{D(at(128)[0], at(128)[1], 3.5, SH.dot)}
				{F(cr(ePts(hd[0], hd[1], 30, 30, deg, 12)), fill)}
				{D(eye[0], eye[1], 5, SH.ink)}
				{D(eye[0] + 1.5, eye[1] - 1.5, 1.5, SH.crescent)}
				{S(`M${tA[0]} ${tA[1]} L${tB[0]} ${tB[1]}`, SH.red, 3.5)}
				{S(`M${tB[0]} ${tB[1]} L${fk1[0]} ${fk1[1]}`, SH.red, 3.5)}
				{S(`M${tB[0]} ${tB[1]} L${fk2[0]} ${fk2[1]}`, SH.red, 3.5)}
			</React.Fragment>,
		);
	}
	return <>{items}</>;
};

// Figure: seated, cross-legged, profile, facing left.
export const ShivFigure: React.FC<ShivOpts> = (o) => {
	const k = paint(o);
	const {F, Fl, S, C, D, DR, ol, m} = k;
	const mood = o.mood ?? 'calm';
	const stripes = [
		'M-282 -100 q14 -8 20 8',
		'M-160 -66 q12 -12 22 2',
		'M-40 -110 q12 -10 18 4',
		'M80 -120 q12 -8 14 8',
		'M190 -96 q12 -8 20 6',
		'M250 -40 q10 -6 16 6',
		'M-230 -30 q10 -8 16 4',
	];
	const bandX = [-150, -124, -98, -72, -46, -20, 6, 32, 58, 84, 110, 130];
	const tassX = [-160, -134, -108, -82, -56, -30, -4, 22, 48, 74, 100, 126];
	const clothRow1 = [-170, -140, -110, -80, -50, -20, 10, 40, 70, 100];
	const clothRow2 = [-156, -126, -96, -66, -36, -6, 24, 54, 84];
	const clothRow3 = [-100, -70, -40, -10, 20, 50];
	const threadPts: P[] = Array.from({length: 12}, (_, i) => {
		const t = i / 11;
		return [-118 + (112 + 118) * t, -594 + (-262 + 594) * t] as P;
	});
	const torso: P[] = [
		[-70, -640],
		[-150, -600],
		[-172, -520],
		[-160, -420],
		[-150, -300],
		[-110, -240],
		[-40, -226],
		[90, -226],
		[136, -300],
		[138, -420],
		[126, -540],
		[100, -620],
		[40, -650],
	];
	return (
		<g>
			{/* seat: tiger skin */}
			{F(cr([[-360, -40], [-320, -112], [-200, -132], [60, -134], [220, -118], [290, -60], [250, 0], [-200, 8]]), SH.tiger)}
			{stripes.map((d, i) => (
				<React.Fragment key={i}>{S(d, SH.stripe, 6)}</React.Fragment>
			))}
			{/* feet on the seat */}
			{F(cr(ePts(-292, -136, 26, 13)), SH.skin)}
			{/* legs (under the cloth) */}
			{F(cr([[-40, -250], [-190, -212], [-300, -166], [-296, -124], [-200, -116], [-60, -124], [80, -150], [120, -210]]), SH.skin)}
			{/* hair mass falling behind the shoulder */}
			{F(limbD([[40, -858], [92, -790], [108, -700], [118, -600]], [70, 62, 52, 40]), SH.hair)}
			{S('M60 -820 Q84 -740 88 -640', SH.hairHi, 4)}
			{S('M92 -800 Q112 -720 116 -620', SH.hairHi, 4)}
			{/* serpent neck stem: from the neck coil up behind the skull */}
			{F(limbD([[-6, -668], [14, -712], [40, -772]], [44, 36, 32]), SH.serpent)}
			{/* seven cobra hoods (7 heads) fanning up and back from the skull */}
			<CobraFan k={k} />
			{/* blue throat spot is hidden under the head; kept out on purpose */}
			{/* neck */}
			{F(cr([[-58, -716], [34, -716], [40, -636], [-66, -636]]), SH.skin)}
			{/* torso */}
			{F(cr(torso), SH.skin)}
			{Fl(cr([[60, -640], [120, -560], [134, -420], [132, -300], [88, -232], [46, -250], [92, -340], [98, -460], [78, -580]]), SH.skinShade)}
			{S('M-124 -520 Q-80 -488 -40 -520', SH.skinShade, 5)}
			{S('M-112 -330 Q-60 -314 -22 -334', SH.skinShade, 5)}
			{/* sacred thread: dotted line */}
			{DR(threadPts, 4, SH.dot)}
			{/* rudraksha mala: bead arc across the chest, one gold bead at the centre */}
			{Array.from({length: 15}, (_, i) => {
				const t = i / 14;
				return [-132 + 264 * t, -600 + 110 * Math.sin(Math.PI * t)] as P;
			}).map((p, i) => (
				<React.Fragment key={`mala${i}`}>{C(p[0], p[1], i === 7 ? 9 : 6, i === 7 ? SH.gold : '#5A4636')}</React.Fragment>
			))}
			{/* bhasma (sacred ash) lines on the upper chest */}
			{S('M-112 -566 Q-84 -574 -58 -566', '#E9E4D8', 5)}
			{S('M-108 -548 Q-82 -556 -56 -548', '#E9E4D8', 5)}
			{S('M-104 -530 Q-80 -538 -54 -530', '#E9E4D8', 5)}
			{/* cobra coil around the neck */}
			{ol && <ellipse cx={-14} cy={-668} rx={54} ry={20} fill="none" stroke={SH.ink} strokeWidth={34} />}
			<ellipse cx={-14} cy={-668} rx={54} ry={20} fill="none" stroke={m ?? SH.serpent} strokeWidth={24} />
			{DR([[-14 + 54 * Math.cos(0.5), -668 + 20 * Math.sin(0.5)], [-14 + 54 * Math.cos(1.0), -668 + 20 * Math.sin(1.0)], [-14 + 54 * Math.cos(1.5), -668 + 20 * Math.sin(1.5)], [-14 + 54 * Math.cos(2.0), -668 + 20 * Math.sin(2.0)], [-14 + 54 * Math.cos(2.5), -668 + 20 * Math.sin(2.5)]], 3, SH.dot)}
			{/* tail of the serpent down the back */}
			{F(limbD([[44, -664], [94, -606], [106, -520], [90, -462]], [26, 24, 20, 12]), SH.serpent)}
			{DR([[98, -580], [104, -540]], 3, SH.dot)}
			{/* waist band with dots and tassel fringe */}
			{F(cr([[-186, -262], [0, -272], [150, -262], [158, -236], [0, -226], [-186, -234]]), SH.gold)}
			{DR(bandX.map((x) => [x, -246] as P), 4, SH.goldDark)}
			{tassX.map((x) => (
				<React.Fragment key={x}>
					{F(poly([[x - 6, -232], [x + 6, -232], [x, -204]]), SH.gold)}
					{C(x, -200, 4, SH.goldDark)}
				</React.Fragment>
			))}
			{/* dhoti cloth over the lap, with repeating dot pattern */}
			{F(cr([[-206, -246], [-60, -226], [132, -232], [172, -170], [120, -112], [0, -96], [-120, -104], [-250, -142], [-268, -196]]), SH.cloth)}
			{DR(clothRow1.map((x) => [x, -206] as P), 3.5, SH.clothPat)}
			{DR(clothRow2.map((x) => [x, -178] as P), 3.5, SH.clothPat)}
			{DR(clothRow3.map((x) => [x, -150] as P), 3.5, SH.clothPat)}
			{DR(clothRow2.map((x) => [x, -122] as P), 3.5, SH.clothPat)}
			{/* head (profile) */}
			<g>
				<HeadProfile k={k} mood={mood} />
			</g>
{/* blessing arm, left: raised, abhay mudra (palm out, fingers up). Tapered, natural. */}
			{F(limbD([[-128, -598], [-188, -552], [-240, -604]], [40, 28, 20]), SH.skin)}
			{S('M-168 -588 L-148 -562', SH.gold, 9)}
			{F(limbD([[-240, -604], [-246, -634], [-244, -652]], [30, 34, 28]), SH.skin)}
			{F(limbD([[-256, -640], [-258, -676], [-256, -706]], [13, 11]), SH.skin)}
			{F(limbD([[-246, -644], [-246, -684], [-244, -716]], [13, 11]), SH.skin)}
			{F(limbD([[-236, -642], [-234, -678], [-232, -708]], [13, 11]), SH.skin)}
			{F(limbD([[-226, -636], [-222, -664], [-218, -690]], [12, 10]), SH.skin)}
			{F(limbD([[-252, -624], [-272, -640], [-288, -654]], [14, 11]), SH.skin)}
			{D(-250, -600, 3, SH.dot)}
			
			{/* trident: own shape, upright, shaft past the seat */}
			{F(poly([[238, -1000], [252, -1000], [252, 60], [238, 60]]), SH.shaft)}
			{F(poly([[232, -446], [258, -446], [258, -428], [232, -428]]), SH.gold)}
			{F(poly([[238, -1012], [252, -1012], [252, -1074], [245, -1112], [238, -1074]]), SH.prong)}
			{F(poly([[214, -1012], [230, -1012], [228, -1046], [198, -1076], [212, -1036]]), SH.prong)}
			{F(poly([[276, -1012], [260, -1012], [262, -1046], [292, -1076], [278, -1036]]), SH.prong)}
			{F(poly([[214, -1012], [276, -1012], [276, -992], [214, -992]]), SH.gold)}
			{/* trident arm, right, holds the shaft at hip height */}
			{F(limbD([[104, -598], [170, -560], [196, -520], [222, -470], [236, -436]], [40, 32, 26, 22, 20]), SH.skin)}
			{S('M174 -534 L206 -502', SH.gold, 9)}
			{F(cr(ePts(242, -424, 17, 22, 12)), SH.skin)}
		</g>
	);
};

// Head only, profile, figure coordinates (use with a translate).
export const ShivHeadProfile: React.FC<ShivOpts> = (o) => {
	const k = paint(o);
	return <HeadProfile k={k} mood={o.mood ?? 'calm'} />;
};

// Head only, front view, centre about (0,-800).
export const ShivHeadFront: React.FC<ShivOpts> = (o) => {
	const k = paint(o);
	const {F, Fl, S, C, D} = k;
	const fierce = o.mood === 'fierce';
	return (
		<g>
			{F(cr(ePts(-84, -790, 12, 22, 0, 10)), SH.skinShade)}
			{F(cr(ePts(84, -790, 12, 22, 0, 10)), SH.skinShade)}
			{F(cr([[-40, -706], [40, -706], [44, -636], [-44, -636]]), SH.skin)}
			{F(cr(ePts(0, -800, 84, 92, 0, 24)), SH.skin)}
			{Fl(cr([[30, -840], [66, -800], [60, -740], [30, -712], [44, -760]]), SH.skinShade)}
			{fierce
				? Fl('M-58 -804 Q-36 -822 -14 -806 Q-36 -794 -58 -804 Z', SH.ink)
				: S('M-56 -800 Q-36 -788 -16 -800', SH.ink, 6)}
			{fierce
				? Fl('M58 -804 Q36 -822 14 -806 Q36 -794 58 -804 Z', SH.ink)
				: S('M56 -800 Q36 -788 16 -800', SH.ink, 6)}
			{fierce ? S('M-62 -820 L-12 -838', SH.ink, 8) : S('M-62 -830 Q-36 -840 -12 -828', SH.ink, 7)}
			{fierce ? S('M62 -820 L12 -838', SH.ink, 8) : S('M62 -830 Q36 -840 12 -828', SH.ink, 7)}
			{S('M0 -790 L-6 -766 L6 -764', SH.ink, 5)}
			{fierce ? S('M-22 -744 L22 -744', SH.ink, 6) : S('M-22 -744 Q0 -734 22 -744', SH.ink, 5)}
			{C(-86, -756, 9, SH.gold)}
			{D(-86, -756, 3.5, SH.red)}
			<Jata k={k} dx={10} />
		</g>
	);
};
