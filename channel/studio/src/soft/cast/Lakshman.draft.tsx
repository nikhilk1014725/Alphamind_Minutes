// Lakshman (draft sample, 2026-11-16). Own shapes, generic archer costume. NOT a copy of the reference.
// Self-contained: does not edit soft/Mannequin.tsx, SoftPuppet.tsx or Root.tsx.
// Units: feet at y=0, crown top near y=-606, figure centred on x=0 (same scale as Ram.draft.tsx).
import React from 'react';

export const LAK = {
	skin: '#D9B77A',
	skinShade: '#B08E55',
	ink: '#2E2418',
	crown: '#4A4037',
	crownShade: '#37302A',
	cream: '#EFE6C8',
	hair: '#231F1A',
	gold: '#E2C36A',
	goldDot: '#F3DC96',
	red: '#B5402C',
	redDeep: '#8A3A26',
	quiver: '#8E4A30',
	quiverDark: '#6B3524',
	feather: '#CDB27A',
	arrowTip: '#5A4A3C',
	bow: '#C99A3E',
	dhoti: '#C9A267',
	dhotiLight: '#DDBB80',
	dhotiShade: '#A3814B',
	panel: '#3F6B45',
	panelEdge: '#6E9A56',
	dotRow: '#F5EBD0',
	thread: '#EDE6CC',
	anklet: '#D6B25C',
};

type P = [number, number];
type St = {ol: boolean; ink: string; mono?: string};
export type LakFace = 'profile' | 'front';
export type LakOpts = {face?: LakFace; walk?: number | null; outline?: boolean; mono?: string; eyes?: 'open' | 'closed'};

const ang = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const perp = (a: P, b: P): P => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const L = Math.hypot(dx, dy) || 1;
	return [-dy / L, dx / L];
};
const off = (p: P, n: P, d: number): P => [p[0] + n[0] * d, p[1] + n[1] * d];
const at = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';
const quad = (p0: P, c: P, p2: P, t: number): P => [
	(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0],
	(1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1],
];
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: st.ink, strokeWidth: 3.5, strokeLinejoin: 'round' as const} : {stroke: 'none'});

// Two-bone IK: returns the middle joint (knee or elbow). side -1 = bend toward -x, +1 = toward +x.
const ik = (S: P, T: P, l1: number, l2: number, side: number, bend = 1): P => {
	const dx = T[0] - S[0];
	const dy = T[1] - S[1];
	const raw = Math.hypot(dx, dy) || 1;
	const u: P = [dx / raw, dy / raw];
	const d = Math.min(Math.max(raw, Math.abs(l1 - l2) + 0.5), l1 + l2 - 0.5);
	const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
	const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
	let n: P = [-u[1], u[0]];
	if (n[0] * side < 0) n = [-n[0], -n[1]];
	const hb = h * bend;
	return [S[0] + u[0] * a + n[0] * hb, S[1] + u[1] * a + n[1] * hb];
};

// Tapered limb with round ends and a darker far side (volume).
const Limb: React.FC<{a: P; b: P; wa: number; wb: number; st: St}> = ({a, b, wa, wb, st}) => {
	const n = perp(a, b);
	const body = [off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)];
	const shade = [off(a, n, wa * 0.15), off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, wb * 0.15)];
	const fill = st.mono ?? LAK.skin;
	return (
		<g>
			<circle cx={a[0]} cy={a[1]} r={wa / 2} fill={fill} {...olProps(st)} />
			<path d={poly(body)} fill={fill} {...olProps(st)} />
			{!st.mono && <path d={poly(shade)} fill={LAK.skinShade} />}
			<circle cx={b[0]} cy={b[1]} r={wb / 2} fill={fill} {...olProps(st)} />
		</g>
	);
};

// Ring joint: a circle with a dot.
const Ring: React.FC<{p: P; r: number; st: St}> = ({p, r, st}) => {
	const line = st.mono ? st.mono : st.ol ? st.ink : LAK.skinShade;
	return (
		<g>
			<circle cx={p[0]} cy={p[1]} r={r} fill={st.mono ?? LAK.skin} stroke={line} strokeWidth={st.mono ? 0 : 3} />
			<circle cx={p[0]} cy={p[1]} r={r * 0.3} fill={line} />
		</g>
	);
};

const Blob: React.FC<{p: P; rx: number; ry: number; rot?: number; fill: string; st: St}> = ({p, rx, ry, rot = 0, fill, st}) => (
	<ellipse cx={p[0]} cy={p[1]} rx={rx} ry={ry} transform={`rotate(${rot} ${p[0]} ${p[1]})`} fill={fill} {...olProps(st)} />
);

// Gold band across a limb (armlet, cuff or anklet).
const Band: React.FC<{a: P; b: P; t: number; w: number; st: St}> = ({a, b, t, w, st}) => {
	const c = at(a, b, t);
	const n = perp(a, b);
	const p1 = off(c, n, w / 2 + 3);
	const p2 = off(c, n, -(w / 2 + 3));
	return <path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={st.mono ?? LAK.gold} strokeWidth={7} strokeLinecap="butt" />;
};

// Foot: profile = toe pointing to the figure's front (viewer's left); front = rounded plate.
const Foot: React.FC<{a: P; face: LakFace; st: St}> = ({a, face, st}) => {
	const fy = a[1] + 22; // sole height: 0 when the foot is on the ground
	const fill = st.mono ?? LAK.skin;
	if (face === 'front') {
		return <rect x={a[0] - 18} y={fy - 18} width={36} height={18} rx={8} fill={fill} {...olProps(st)} />;
	}
	const d = `M${a[0] + 14} ${fy - 18} L${a[0] - 14} ${fy - 18} C${a[0] - 34} ${fy - 18} ${a[0] - 44} ${fy - 8} ${a[0] - 42} ${fy} L${a[0] + 14} ${fy} Z`;
	return <path d={d} fill={fill} {...olProps(st)} />;
};

export type LakKey = {lx: number; rx: number; ll: number; rl: number; arm: number};
// Stand: feet apart, both on the ground. Walk: 4 keys, feet touch the ground except the swing foot.
export const LAK_STAND: LakKey = {lx: -6, rx: 6, ll: 0, rl: 0, arm: 0};
export const LAK_WALK: LakKey[] = [
	{lx: -26, rx: 16, ll: 0, rl: 0, arm: 18}, // key 0: left foot forward, right back
	{lx: 0, rx: -6, ll: 0, rl: 26, arm: 0}, // key 1: right foot swings through (lifted)
	{lx: 16, rx: -26, ll: 0, rl: 0, arm: -18}, // key 2: right foot forward, left back
	{lx: -6, rx: 0, ll: 26, rl: 0, arm: 0}, // key 3: left foot swings through (lifted)
];

const HIP_L: P = [-20, -212];
const HIP_R: P = [20, -212];
const SH_A: P = [-52, -362]; // free arm (viewer's left)
const SH_B: P = [52, -362]; // bow arm (viewer's right)
const GRIP: P = [130, -222]; // bow grip, on the belly of the bow (hand hangs near the hip)
const BOW0: P = [110, -520];
const BOWC: P = [150, -164];
const BOW2: P = [110, -40];

// Stepped crown: each tier narrower than the one below it (4 steps, flat top).
// Base sits at the hairline (y -476), where the round skull is about 42 wide, so the crown
// sits ON the head and covers its whole top (old base at y -498 floated above the dome).
const TIERS = [
	{bw: 42, tw: 38, yb: -476, yt: -508},
	{bw: 38, tw: 34, yb: -508, yt: -540},
	{bw: 34, tw: 30, yb: -540, yt: -572},
	{bw: 30, tw: 26, yb: -572, yt: -606},
];

export const LakFigure: React.FC<LakOpts> = ({face = 'profile', walk = null, outline = false, mono, eyes}) => {
	const st: St = {ol: outline && !mono, ink: LAK.ink, mono};
	const C = (c: string) => mono ?? c;
	const L = (c: string, w: number) => ({stroke: C(c), strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
	const openEyes = eyes ? eyes === 'open' : outline;
	const front = face === 'front';
	const k = walk === null ? LAK_STAND : LAK_WALK[((walk % 4) + 4) % 4];

	const ankL: P = [HIP_L[0] + k.lx, -22 - k.ll];
	const ankR: P = [HIP_R[0] + k.rx, -22 - k.rl];
	const kneeL = ik(HIP_L, ankL, 100, 92, -1);
	const kneeR = ik(HIP_R, ankR, 100, 92, -1);

	const handA: P = [-60 + k.arm, -200];
	const elA = ik(SH_A, handA, 118, 108, -1, 0.35); // relaxed arm, small elbow bend
	const elB = ik(SH_B, GRIP, 118, 108, 1, 0.45); // bow arm: small outward bend

	const bowDots = [0.14, 0.32, 0.8].map((t) => quad(BOW0, BOWC, BOW2, t));
	const beads = Array.from({length: 7}, (_, i) => quad([-22, -380], [0, -362], [22, -380], i / 6));

	const dotRow = (y0: number, xs: number[], slope: number, r: number, alt: number) =>
		xs.map((x, i) => <circle key={`${y0}-${x}`} cx={x} cy={y0 + Math.abs(x) * slope} r={alt && i % 2 ? r * 0.7 : r} fill={C(LAK.dotRow)} />);
	const dhotiRow1 = Array.from({length: 9}, (_, i) => -48 + i * 12);
	const dhotiRow2 = Array.from({length: 7}, (_, i) => -42 + i * 14);
	const hemXs = Array.from({length: 13}, (_, i) => -60 + i * 10);

	return (
		<g>
			{/* ground shadow */}
			{!mono && <ellipse cx={0} cy={2} rx={120} ry={11} fill={LAK.ink} opacity={0.3} />}

			{/* back layer: hair (behind the body) and hair knot */}
			{front ? (
				<path d="M-36 -484 C-58 -460 -58 -400 -50 -350 L-34 -336 L34 -336 L50 -350 C58 -400 58 -460 36 -484 Z" fill={C(LAK.hair)} />
			) : (
				<path d="M2 -494 C34 -490 54 -466 52 -430 C50 -392 48 -352 36 -318 C26 -322 16 -340 12 -370 C8 -410 6 -450 -2 -484 Z" fill={C(LAK.hair)} />
			)}
			<circle cx={46} cy={-486} r={15} fill={C(LAK.hair)} />

			{/* quiver on the back, over the right shoulder; 4 arrows */}
			<g transform="translate(60 -330) rotate(12)">
				<rect x={-13} y={-86} width={26} height={170} rx={10} fill={C(LAK.quiver)} />
				{!mono && <rect x={4} y={-78} width={8} height={156} rx={4} fill={LAK.quiverDark} />}
				{[[-7, -146], [-1, -152], [5, -144], [10, -134]].map(([x, y], i) => (
					<g key={i}>
						<path d={`M${x * 0.3} -80 L${x} ${y}`} stroke={C(LAK.feather)} strokeWidth={3.2} />
						<circle cx={x} cy={y} r={3} fill={C(LAK.arrowTip)} />
						<path d={`M${x - 3} ${y + 9} L${x} ${y + 3} L${x + 3} ${y + 9}`} fill="none" stroke={C(LAK.dotRow)} strokeWidth={2} />
					</g>
				))}
			</g>

			{/* legs (under the dhoti) */}
			<Limb a={HIP_L} b={kneeL} wa={34} wb={24} st={st} />
			<Limb a={kneeL} b={ankL} wa={24} wb={14} st={st} />
			<Limb a={HIP_R} b={kneeR} wa={34} wb={24} st={st} />
			<Limb a={kneeR} b={ankR} wa={24} wb={14} st={st} />
			<Ring p={kneeL} r={9} st={st} />
			<Ring p={kneeR} r={9} st={st} />
			<Band a={kneeL} b={ankL} t={0.9} w={14} st={st} />
			<Band a={kneeR} b={ankR} t={0.9} w={14} st={st} />
			<Ring p={ankL} r={7} st={st} />
			<Ring p={ankR} r={7} st={st} />
			<Foot a={ankL} face={face} st={st} />
			<Foot a={ankR} face={face} st={st} />

			{/* torso: bare chest, slim */}
			<path d="M-14 -380 L-54 -356 C-66 -340 -60 -270 -50 -222 L50 -222 C60 -270 66 -340 54 -356 L14 -380 Z" fill={C(LAK.skin)} {...olProps(st)} />
			{!mono && <path d="M18 -376 C40 -344 50 -300 48 -224 L38 -224 C42 -290 36 -340 18 -376 Z" fill={LAK.skinShade} />}
			{/* chest and belly: sternum line and two short ab lines (no nipple marks) */}
			<path d="M0 -334 L0 -292" {...L(LAK.skinShade, 2.2)} />
			<path d="M-22 -312 Q-12 -306 -3 -310 M3 -310 Q12 -306 22 -312" {...L(LAK.skinShade, 2)} />
			<path d="M-10 -258 L10 -258 M-9 -240 L9 -240" {...L(LAK.skinShade, 2)} />
			{/* sacred thread: thin cream line, left shoulder to right hip */}
			<path d="M-44 -364 L40 -226" {...L(LAK.thread, 3)} />
			{/* necklace of gold beads */}
			{beads.map((p, i) => (
				<circle key={i} cx={p[0]} cy={p[1] + 2} r={2.6} fill={C(LAK.goldDot)} />
			))}

			{/* dhoti: tan, centre fold panel dark green with green edge, dot rows, hem fringe */}
			<path d="M-54 -216 L54 -216 C64 -180 68 -146 62 -112 L-62 -112 C-68 -146 -64 -180 -54 -216 Z" fill={C(LAK.dhoti)} />
			{!mono && <path d="M18 -216 C34 -180 36 -146 32 -112 L46 -112 C52 -146 52 -180 44 -216 Z" fill={LAK.dhotiShade} />}
			<path d="M-30 -210 C-34 -170 -32 -140 -30 -116" {...L(LAK.dhotiShade, 2.5)} />
			<path d="M-14 -214 L14 -214 L10 -114 L-10 -114 Z" fill={C(LAK.panel)} />
			{!mono && <path d="M-14 -214 L-10 -114 M14 -214 L10 -114" stroke={LAK.panelEdge} strokeWidth={4} fill="none" />}
			{!mono && <path d="M-10 -116 L10 -116" stroke={LAK.panelEdge} strokeWidth={4} />}
			{dotRow(-186, dhotiRow1, 0.14, 2.4, 1)}
			{dotRow(-164, dhotiRow2, 0.14, 1.6, 1)}
			{hemXs.map((x) => (
				<path key={x} d={`M${x} -112 L${x} -100`} stroke={C(LAK.dhotiShade)} strokeWidth={2.2} />
			))}
			{hemXs.map((x) => (
				<circle key={`f${x}`} cx={x} cy={-99} r={2} fill={C(LAK.dhotiLight)} />
			))}

			{/* waist band (gold) with two small hanging tassels */}
			<path d="M-52 -230 L52 -230 L54 -216 L-54 -216 Z" fill={C(LAK.gold)} />
			{!mono && <path d="M-54 -216 L54 -216" stroke={LAK.ink} strokeWidth={2.5} />}
			{[-34, -22, -10, 2, 14, 26].map((x) => (
				<circle key={x} cx={x} cy={-223} r={1.6} fill={C(LAK.goldDot)} />
			))}
			{[-28, -20].map((x) => (
				<g key={x}>
					<path d={`M${x} -216 L${x - 2} -196`} {...L(LAK.gold, 2.4)} />
					<circle cx={x - 2} cy={-194} r={2.6} fill={C(LAK.gold)} />
				</g>
			))}

			{/* arms: free arm (viewer's left), bow arm (viewer's right) */}
			<Limb a={SH_A} b={elA} wa={26} wb={20} st={st} />
			<Limb a={elA} b={handA} wa={20} wb={15} st={st} />
			<Ring p={elA} r={8} st={st} />
			<Band a={SH_A} b={elA} t={0.35} w={26} st={st} />
			<Band a={SH_A} b={elA} t={0.7} w={26} st={st} />
			<Band a={elA} b={handA} t={0.9} w={16} st={st} />
			<Blob p={handA} rx={10} ry={13} rot={ang(elA, handA) + 90} fill={C(LAK.skin)} st={st} />

			<Limb a={SH_B} b={elB} wa={26} wb={20} st={st} />
			<Limb a={elB} b={GRIP} wa={20} wb={15} st={st} />
			<Ring p={elB} r={8} st={st} />
			<Band a={SH_B} b={elB} t={0.35} w={26} st={st} />
			<Band a={SH_B} b={elB} t={0.7} w={26} st={st} />
			<Band a={elB} b={GRIP} t={0.9} w={16} st={st} />

			{/* bow: upright, golden wood, 3 red dots, string at the chord */}
			{!mono && <path d={`M${BOW0[0]} ${BOW0[1]} Q${BOWC[0]} ${BOWC[1]} ${BOW2[0]} ${BOW2[1]}`} stroke={LAK.ink} strokeWidth={13} fill="none" strokeLinecap="round" />}
			<path d={`M${BOW0[0]} ${BOW0[1]} Q${BOWC[0]} ${BOWC[1]} ${BOW2[0]} ${BOW2[1]}`} stroke={C(LAK.bow)} strokeWidth={8} fill="none" strokeLinecap="round" />
			<path d={`M${BOW0[0]} ${BOW0[1]} L${BOW2[0]} ${BOW2[1]}`} {...L(LAK.cream, 1.8)} />
			{bowDots.map((p, i) => (
				<circle key={i} cx={p[0]} cy={p[1]} r={3.2} fill={C(LAK.red)} />
			))}
			{/* grip hand: mitten, on top of the bow */}
			<Blob p={GRIP} rx={11} ry={13} rot={ang(elB, GRIP) + 90} fill={C(LAK.skin)} st={st} />

			{/* neck */}
			<path d="M-12 -392 L12 -392 L12 -374 L-12 -374 Z" fill={C(LAK.skin)} />

			{/* head */}
			{front ? (
				<g>
					<path
						d="M0 -498 C28 -498 46 -476 46 -444 C46 -412 30 -394 0 -392 C-30 -394 -46 -412 -46 -444 C-46 -476 -28 -498 0 -498 Z"
						fill={C(LAK.skin)}
						{...olProps(st)}
					/>
					{[-16, 16].map((cx) => (
						<g key={cx}>
							{openEyes ? (
								<path d={`M${cx - 8} -452 Q${cx} -458 ${cx + 8} -452 Q${cx} -448 ${cx - 8} -452 Z`} fill={C(LAK.ink)} />
							) : (
								<path d={`M${cx - 8} -452 Q${cx} -447 ${cx + 8} -452`} {...L(LAK.ink, 2.4)} />
							)}
							<path d={`M${cx - 9} -466 Q${cx} -471 ${cx + 9} -466`} {...L(LAK.ink, 2.6)} />
						</g>
					))}
					<path d="M0 -450 L-4 -434 L2 -434" {...L(LAK.ink, 2.2)} />
					<path d="M-8 -418 Q0 -415 8 -418" {...L(LAK.ink, 2.2)} />
					{/* earring: gold ring, red-brown centre, dot */}
					<circle cx={-46} cy={-430} r={7.5} fill="none" stroke={C(LAK.gold)} strokeWidth={3.5} />
					<circle cx={-46} cy={-430} r={3.6} fill={C(LAK.redDeep)} />
					<circle cx={-46} cy={-430} r={1.2} fill={C(LAK.cream)} />
				</g>
			) : (
				<g>
					<path
						d="M-2 -498 C-22 -498 -36 -486 -40 -470 L-38 -462 L-48 -452 L-40 -446 L-40 -430 L-38 -424 C-40 -416 -42 -408 -36 -402 C-28 -398 -18 -394 -14 -388 L-14 -376 L14 -376 L14 -388 C30 -394 44 -406 48 -430 C52 -456 46 -486 26 -496 C16 -500 8 -500 -2 -498 Z"
						fill={C(LAK.skin)}
						{...olProps(st)}
					/>
					<path d="M-34 -466 Q-26 -472 -18 -466" {...L(LAK.ink, 2.6)} />
					{openEyes ? (
						<path d="M-32 -452 Q-26 -457 -20 -453 Q-26 -449 -32 -452 Z" fill={C(LAK.ink)} />
					) : (
						<path d="M-32 -452 Q-26 -448 -20 -452" {...L(LAK.ink, 2.4)} />
					)}
					<path d="M-41 -426 Q-37 -423 -35 -426" {...L(LAK.ink, 2.2)} />
					{/* earring: gold ring, red-brown centre, dot */}
					<circle cx={0} cy={-432} r={8} fill="none" stroke={C(LAK.gold)} strokeWidth={3.5} />
					<circle cx={0} cy={-432} r={3.6} fill={C(LAK.redDeep)} />
					<circle cx={0} cy={-432} r={1.2} fill={C(LAK.cream)} />
				</g>
			)}

			{/* crown: 4 tiers, slate-brown, 2 rows of cream dots per tier, small red jewel at the front, no flag */}
			{TIERS.map((t, i) => (
				<g key={i}>
					<path d={`M${-t.bw} ${t.yb} L${-t.tw} ${t.yt} L${t.tw} ${t.yt} L${t.bw} ${t.yb} Z`} fill={C(LAK.crown)} {...olProps(st)} />
					{!mono && <path d={`M${-t.bw + 6} ${t.yb} L${t.bw - 6} ${t.yb}`} stroke={LAK.crownShade} strokeWidth={4} />}
					{[0.3, 0.7].map((f, j) => {
						const y = t.yb + (t.yt - t.yb) * f;
						const xs: number[] = [];
						for (let x = -(t.bw - 10) + (j ? 4 : 0); x <= t.bw - 10; x += 8) xs.push(x);
						return xs.map((x) => <circle key={`${i}-${j}-${x}`} cx={x} cy={y} r={2} fill={C(LAK.cream)} />);
					})}
				</g>
			))}
			{!mono && <path d={`M${-TIERS[0].bw} -476 L${TIERS[0].bw} -476`} stroke={LAK.ink} strokeWidth={2} />}
			<circle cx={-26} cy={-524} r={4} fill={C(LAK.red)} stroke={C(LAK.goldDot)} strokeWidth={mono ? 0 : 1.5} />
		</g>
	);
};

// Scene: warm backdrop + optional glow + figure. Feet at ty, figure scaled by s.
export const LakScene: React.FC<LakOpts & {w?: number; h?: number; tx?: number; ty?: number; s?: number; glow?: boolean; bg?: string}> = ({
	w = 1920,
	h = 1080,
	tx = 960,
	ty = 1010,
	s = 1.4,
	glow = true,
	bg,
	...o
}) => (
	<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
		<defs>
			<linearGradient id="lakBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#6F7A5C" />
				<stop offset="0.7" stopColor="#4B5540" />
				<stop offset="1" stopColor="#2C3426" />
			</linearGradient>
			<radialGradient id="lakGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#F0E2B0" stopOpacity={0.5} />
				<stop offset="1" stopColor="#F0E2B0" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill={bg ?? 'url(#lakBg)'} />
		<g transform={`translate(${tx} ${ty}) scale(${s})`}>
			{glow && <ellipse cx={0} cy={-300} rx={380} ry={520} fill="url(#lakGlow)" />}
			<LakFigure {...o} />
		</g>
	</svg>
);
