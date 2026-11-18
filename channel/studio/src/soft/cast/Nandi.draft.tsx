// Nandi (draft sample, 2026-11-16). Shiva's white bull. Our own shapes, NOT a copy of the reference image.
// Self-contained: does not edit soft/Mannequin.tsx, SoftPuppet.tsx or Root.tsx.
// Units: ground at y=0, facing right. Withers about y=-460, horn tips about y=-690. Figure centre about x=60.
// Head rule: nothing sits on top of the head. Horns grow out of the skull (their base is hidden under the head shape, so no gap).
// Bell and beads hang on the neck and throat, clear of the face.
import React from 'react';

export const NB = {
	cream: '#F1ECDD',
	shade: '#CBC2AE',
	hornFar: '#B9AE94',
	saddle: '#C0553B',
	saddleDeep: '#9E4029',
	gold: '#D9A531',
	goldLight: '#EBC766',
	beadRed: '#B8322A',
	beadOrange: '#D2602E',
	ink: '#2B201A',
	dot: '#FBF7EC',
	glow: '#F6DDA6',
};

export type NandiOpts = {outline?: boolean; mono?: string; nod?: number; tail?: number; mood?: 'calm' | 'shout'};

type P = [number, number];
const OW = 9; // outline width in units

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

const qp = (A: P, C: P, B: P, t: number): P => [
	(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0],
	(1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1],
];

const HEM_A: P = [-210, -330];
const HEM_C: P = [-20, -278];
const HEM_B: P = [150, -330];
// Point on the saddle hem at a given x (for tassels).
const hemAt = (x: number): P => {
	let lo = 0;
	let hi = 1;
	for (let i = 0; i < 40; i++) {
		const mid = (lo + hi) / 2;
		if (qp(HEM_A, HEM_C, HEM_B, mid)[0] < x) lo = mid;
		else hi = mid;
	}
	return qp(HEM_A, HEM_C, HEM_B, lo);
};

const rectD = (x: number, y: number, w: number, h: number) => `M${x} ${y} H${x + w} V${y + h} H${x} Z`;

function mk(outline: boolean, mono?: string) {
	const ol = outline && !mono;
	const c = (col: string) => mono ?? col;
	const shape = (pts: P[], fill: string) => (
		<path d={cr(pts)} fill={c(fill)} stroke={ol ? NB.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	const rect = (x: number, y: number, w: number, h: number, fill: string) => (
		<path d={rectD(x, y, w, h)} fill={c(fill)} stroke={ol ? NB.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	const stroke = (d: string, col: string, w: number) => (
		<path d={d} fill="none" stroke={c(col)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
	);
	return {ol, c, shape, rect, stroke};
}
type M = ReturnType<typeof mk>;

// ---- Body geometry (profile, facing right) ----
const BODY: P[] = [
	[-250, -380], [-238, -430], [-170, -455], [-40, -462], [60, -455], [135, -440], [170, -400],
	[172, -330], [150, -270], [90, -238], [-20, -232], [-140, -236], [-215, -258], [-248, -310],
];
// Cream upper part; the strip left below it stays shade-coloured (belly and underside).
const BODY_TOP: P[] = [
	[-250, -380], [-238, -430], [-170, -455], [-40, -462], [60, -455], [135, -440], [170, -400],
	[172, -330], [150, -290], [90, -262], [-20, -256], [-140, -260], [-215, -280], [-248, -310],
];
const SADDLE: P[] = [
	[-215, -440], [-40, -466], [120, -452], [152, -392], [148, -330], [112, -300], [-20, -290],
	[-150, -300], [-210, -330], [-226, -390],
];
const NECK: P[] = [
	[80, -440], [140, -502], [206, -548], [276, -546], [298, -478], [240, -384], [168, -326], [104, -326], [70, -380],
];
const HEAD: P[] = [
	[220, -566], [256, -620], [312, -626], [352, -606], [362, -572], [380, -540], [396, -512], [398, -482],
	[378, -458], [332, -448], [288, -462], [240, -494], [216, -530],
];
const HORN: P[] = [
	[248, -598], [250, -618], [236, -636], [226, -656], [236, -672], [252, -662], [266, -640], [284, -616], [296, -598],
];
const HORN_FAR: P[] = HORN.map(([x, y]) => [x + 16, y + 2] as P);
const HORN_TIP: P[] = [[226, -656], [236, -672], [250, -664], [240, -652]];
const EAR: P[] = [[236, -580], [200, -590], [186, -572], [200, -550], [236, -546]];
const EAR_IN: P[] = [[226, -574], [206, -578], [200, -566], [212, -556], [226, -556]];
const TAIL: P[] = [[-250, -400], [-274, -330], [-276, -250], [-278, -180], [-276, -146]];
const TUFT: P[] = [[-292, -150], [-262, -150], [-258, -122], [-270, -92], [-284, -92], [-296, -120]];

const legPts = (cx: number): P[] => [
	[cx - 30, -255], [cx - 19, -190], [cx - 17, -125], [cx - 16, -55],
	[cx + 16, -55], [cx + 17, -125], [cx + 19, -190], [cx + 30, -255],
];
// Darker strip on the back edge of each near leg (volume).
const legStripe = (cx: number): P[] => [
	[cx - 30, -255], [cx - 19, -190], [cx - 17, -125], [cx - 16, -55],
	[cx - 6, -55], [cx - 9, -125], [cx - 8, -190], [cx - 18, -255],
];
const hoofPts = (cx: number): P[] => [[cx - 19, -64], [cx + 19, -64], [cx + 19, -12], [cx + 10, 0], [cx - 10, 0], [cx - 19, -12]];

// Front-view head (close-up). Centre near (0,-20).
const FRONT_HEAD: P[] = [
	[-104, -44], [-90, -102], [-48, -130], [0, -134], [48, -130], [90, -102], [104, -44], [102, 6],
	[88, 58], [66, 102], [34, 122], [-34, 122], [-66, 102], [-88, 58], [-102, 6],
];
const FRONT_HORN: P[] = [[-54, -112], [-80, -124], [-104, -140], [-112, -162], [-100, -170], [-86, -152], [-62, -132]];
const FRONT_EAR: P[] = [[-100, -72], [-124, -100], [-150, -96], [-156, -74], [-140, -52], [-110, -50]];
const FRONT_EAR_IN: P[] = [[-112, -72], [-128, -88], [-142, -84], [-144, -72], [-130, -62], [-114, -60]];

function profileHead(m: M, mood: 'calm' | 'shout', nod: number, det: boolean) {
	const shout = mood === 'shout';
	return (
		<g transform={`rotate(${nod} 230 -470)`}>
			{m.shape(EAR, NB.cream)}
			{det && <path d={cr(EAR_IN)} fill={NB.shade} />}
			{m.shape(HORN_FAR, NB.hornFar)}
			{m.shape(HORN, NB.cream)}
			{m.shape(HORN_TIP, NB.gold)}
			{m.shape(HEAD, NB.cream)}
			{det && (
				<>
					{m.stroke(shout ? 'M280 -600 Q302 -606 328 -592' : 'M280 -588 Q302 -596 326 -586', NB.ink, 10)}
					{shout ? (
						<>
							<ellipse cx={304} cy={-562} rx={9} ry={10} fill={NB.ink} />
							<circle cx={307} cy={-566} r={2.8} fill={NB.dot} />
						</>
					) : (
						<>
							<path d="M292 -562 Q304 -552 316 -562" fill="none" stroke={NB.ink} strokeWidth={4.5} strokeLinecap="round" />
							<ellipse cx={304} cy={-558} rx={6} ry={3.5} fill={NB.ink} />
						</>
					)}
					<ellipse cx={380} cy={-506} rx={6} ry={4.5} fill={NB.ink} />
					{shout ? (
						<ellipse cx={372} cy={-478} rx={15} ry={11} fill={NB.ink} />
					) : (
						<path d="M352 -474 Q370 -464 388 -480" fill="none" stroke={NB.ink} strokeWidth={4.5} strokeLinecap="round" />
					)}
				</>
			)}
		</g>
	);
}

export const NandiFigure: React.FC<NandiOpts> = ({outline = true, mono, nod = 0, tail = 0, mood = 'calm'}) => {
	const m = mk(outline, mono);
	const det = !mono;
	const leg = (cx: number, far: boolean, key: string) => (
		<g key={key}>
			{m.shape(legPts(cx), far ? NB.shade : NB.cream)}
			{det && !far && <path d={cr(legStripe(cx))} fill={NB.shade} />}
			{m.rect(cx - 20, -80, 40, 16, NB.gold)}
			<path d={cr(hoofPts(cx))} fill={m.c(NB.ink)} />
		</g>
	);
	const hem = 'M-210 -330 Q-20 -278 150 -330';
	const tassels = [-180, -120, -60, 0, 60, 120].map((x) => hemAt(x));
	const beadRow = (dx: number, dy: number, r: number, col: string, key: string) =>
		Array.from({length: 9}, (_, i) => {
			const [x, y] = qp([262, -478], [205, -420], [150, -350], 0.1 + i * 0.1);
			return <circle key={`${key}${i}`} cx={x + dx} cy={y + dy} r={r} fill={col} />;
		});

	return (
		<g>
			{det && <ellipse cx={0} cy={4} rx={330} ry={16} fill={NB.ink} opacity={0.3} />}
			{leg(-150, true, 'fb')}
			{leg(100, true, 'ff')}
			{leg(-200, false, 'nb')}
			{leg(125, false, 'nf')}
			<g transform={`rotate(${tail} -250 -400)`}>
				{m.ol && <path d={cr(TAIL, false)} fill="none" stroke={NB.ink} strokeWidth={20} strokeLinecap="round" />}
				{m.stroke(cr(TAIL, false), NB.cream, 12)}
				{m.shape(TUFT, NB.ink)}
			</g>
			{m.shape(BODY, NB.shade)}
			{m.shape(BODY_TOP, NB.cream)}
			{m.shape(SADDLE, NB.saddle)}
			{det && (
				<>
					{m.stroke('M-150 -420 Q-132 -372 -160 -322', NB.saddleDeep, 3)}
					{m.stroke('M60 -432 Q84 -380 58 -326', NB.saddleDeep, 3)}
					{m.ol && m.stroke(hem, NB.ink, 17)}
					{m.stroke(hem, NB.gold, 12)}
					{tassels.map(([x, y], i) => (
						<g key={`t${i}`}>
							<path d={`M${x} ${y + 2} L${x} ${y + 20}`} stroke={NB.gold} strokeWidth={4} strokeLinecap="round" />
							<circle cx={x} cy={y + 22} r={3} fill={NB.gold} />
						</g>
					))}
					{[-190, -160, -130, -100, -72, 28, 58, 88, 118].map((x) => (
						<circle key={`d${x}`} cx={x} cy={-414} r={3} fill={NB.dot} />
					))}
					<circle cx={-30} cy={-380} r={26} fill={NB.gold} stroke={m.ol ? NB.ink : 'none'} strokeWidth={OW} />
					{Array.from({length: 12}, (_, i) => {
						const a = (i / 12) * Math.PI * 2;
						return <circle key={`r${i}`} cx={-30 + Math.cos(a) * 17} cy={-380 + Math.sin(a) * 17} r={2} fill={NB.dot} />;
					})}
					<circle cx={-30} cy={-380} r={4.5} fill={NB.dot} />
				</>
			)}
			{m.shape(NECK, NB.cream)}
			{det && beadRow(9, 7, 4.5, NB.beadOrange, 'o')}
			{det && beadRow(0, 0, 5, NB.beadRed, 'r')}
			{det && (
				<>
					<path d="M205 -417 Q200 -398 194 -392" fill="none" stroke={NB.ink} strokeWidth={3} />
					<circle cx={192} cy={-376} r={15} fill={NB.gold} stroke={m.ol ? NB.ink : 'none'} strokeWidth={OW * 0.8} />
					<path d="M184 -366 Q192 -362 200 -366" fill="none" stroke={NB.ink} strokeWidth={3} />
				</>
			)}
			{profileHead(m, mood, nod, det)}
		</g>
	);
};

// Head only, profile, in figure coordinates (neck pivot at 230,-470).
export const NandiHeadProfile: React.FC<NandiOpts> = ({outline = true, mono, nod = 0, mood = 'calm'}) => {
	const m = mk(outline, mono);
	return profileHead(m, mood, nod, !mono);
};

// Head only, front view, centred near (0,-20).
export const NandiHeadFront: React.FC<NandiOpts> = ({outline = true, mono}) => {
	const m = mk(outline, mono);
	const det = !mono;
	const ink = m.c(NB.ink);
	const sidePart = (
		<>
			{m.shape(FRONT_EAR, NB.cream)}
			{det && <path d={cr(FRONT_EAR_IN)} fill={NB.shade} />}
			{m.shape(FRONT_HORN, NB.cream)}
			<circle cx={-106} cy={-164} r={8} fill={m.c(NB.gold)} stroke={m.ol ? NB.ink : 'none'} strokeWidth={OW * 0.8} />
		</>
	);
	const beadRow = (dy: number, col: string, key: string) =>
		Array.from({length: 9}, (_, i) => {
			const [x, y] = qp([-70, 140], [0, 220], [70, 140], 0.1 + i * 0.1);
			return <circle key={`${key}${i}`} cx={x} cy={y + dy} r={5} fill={col} />;
		});
	return (
		<g>
			{det && beadRow(0, NB.beadRed, 'r')}
			{det && beadRow(9, NB.beadOrange, 'o')}
			{sidePart}
			<g transform="scale(-1 1)">{sidePart}</g>
			{m.shape(FRONT_HEAD, NB.cream)}
			{det && (
				<>
					{[-1, 1].map((s) => (
						<g key={`e${s}`}>
							<ellipse cx={42 * s} cy={-34} rx={11} ry={8.5} fill={ink} />
							<circle cx={42 * s + 3} cy={-37} r={2.8} fill={NB.dot} />
							{m.stroke(`M${42 * s - 24} -60 Q${42 * s} -74 ${42 * s + 24} -58`, NB.ink, 10)}
						</g>
					))}
					{[-20, 20].map((x) => (
						<ellipse key={`n${x}`} cx={x} cy={92} rx={6} ry={4.5} fill={ink} />
					))}
					<path d="M-26 112 Q0 124 26 112" fill="none" stroke={ink} strokeWidth={4.5} strokeLinecap="round" />
					{[-14, 0, 14].map((x, i) => (
						<circle key={`f${i}`} cx={x} cy={-104 - (i === 1 ? 8 : 0)} r={3} fill={NB.gold} />
					))}
					<path d="M0 180 L0 186" stroke={ink} strokeWidth={4} />
					<circle cx={0} cy={200} r={14} fill={NB.gold} stroke={NB.ink} strokeWidth={OW * 0.8} />
					<circle cx={0} cy={208} r={3} fill={ink} />
				</>
			)}
		</g>
	);
};
