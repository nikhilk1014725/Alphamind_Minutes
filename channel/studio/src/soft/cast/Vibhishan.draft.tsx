// Vibhishan (draft sample, 2026-11-16). Own shapes, generic devout-counsellor costume: tiered crown, green sash,
// cream dhoti with green pleat, gold bands, prayer mala in the raised hand. NOT a copy of the reference.
// Self-contained: does not edit soft/Mannequin.tsx, SoftPuppet.tsx or the old Vibhishana rig (kind `vib`).
// Units: feet at y=0, crown top near y=-594, figure centred on x=0. The head faces the viewer's right.
import React from 'react';

export const PAL = {
	skin: '#C9A072',
	skinShade: '#A97E55',
	ink: '#2B1D16',
	outline: '#3A2A1C',
	hair: '#2B1D16',
	gold: '#E3B848',
	goldBand: '#E2B94F',
	goldShade: '#B8862E',
	goldDot: '#E8C25A',
	finial: '#F2DE8A',
	red: '#C8452E',
	redEarring: '#B3322A',
	flagDot: '#FFF4E0',
	green: '#6FA86A',
	greenShade: '#4F8452',
	cream: '#EFE6CF',
	creamShade: '#D8CCB0',
	bead: '#F3EBDC',
	beadRing: '#8A6A3A',
	dot: '#FFF7E0',
};

type P = [number, number];
type St = {ol: boolean; mono?: string};

const ang = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const perp = (a: P, b: P): P => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const L = Math.hypot(dx, dy) || 1;
	return [-dy / L, dx / L];
};
const unit = (a: P, b: P): P => {
	const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
	return [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
};
const off = (p: P, n: P, d: number): P => [p[0] + n[0] * d, p[1] + n[1] * d];
const at = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const bez = (p0: P, c: P, p2: P, t: number): P => [
	(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0],
	(1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1],
];
const poly = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: PAL.outline, strokeWidth: 3.5, strokeLinejoin: 'round' as const} : {stroke: 'none'});

// Tapered limb with round ends and a darker far side (volume).
const Limb: React.FC<{a: P; b: P; wa: number; wb: number; st: St}> = ({a, b, wa, wb, st}) => {
	const n = perp(a, b);
	const body = [off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)];
	const shade = [off(a, n, -wa * 0.1), off(a, n, -wa / 2), off(b, n, -wb / 2), off(b, n, -wb * 0.1)];
	const fill = st.mono ?? PAL.skin;
	return (
		<g>
			<circle cx={a[0]} cy={a[1]} r={wa / 2} fill={fill} {...olProps(st)} />
			<path d={poly(body)} fill={fill} {...olProps(st)} />
			{!st.mono && <path d={poly(shade)} fill={PAL.skinShade} />}
			<circle cx={b[0]} cy={b[1]} r={wb / 2} fill={fill} {...olProps(st)} />
		</g>
	);
};

// Ring joint: a circle with a dot.
const Ring: React.FC<{p: P; r: number; st: St}> = ({p, r, st}) => {
	const line = st.mono ?? (st.ol ? PAL.outline : PAL.skinShade);
	return (
		<g>
			<circle cx={p[0]} cy={p[1]} r={r} fill={st.mono ?? PAL.skin} stroke={st.mono ? 'none' : line} strokeWidth={3} />
			<circle cx={p[0]} cy={p[1]} r={r * 0.3} fill={line} />
		</g>
	);
};

const Blob: React.FC<{p: P; rx: number; ry: number; rot?: number; fill: string; st: St}> = ({p, rx, ry, rot = 0, fill, st}) => (
	<ellipse cx={p[0]} cy={p[1]} rx={rx} ry={ry} transform={`rotate(${rot} ${p[0]} ${p[1]})`} fill={fill} {...olProps(st)} />
);

// Gold band across a limb (armlet, ankle band).
const Band: React.FC<{a: P; b: P; t: number; w: number; st: St}> = ({a, b, t, w, st}) => {
	const c = at(a, b, t);
	const n = perp(a, b);
	const p1 = off(c, n, w / 2 + 3);
	const p2 = off(c, n, -(w / 2 + 3));
	return <path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={st.mono ?? PAL.goldBand} strokeWidth={7} strokeLinecap="butt" />;
};

export type VibPose = 'stand-mala' | 'stand-low';
export type VibMood = 'calm' | 'grave' | 'firm';
export type VibOpts = {pose?: VibPose; outline?: boolean; mono?: string; mood?: VibMood};

export const VibhishanFigure: React.FC<VibOpts> = ({pose = 'stand-mala', outline = false, mono, mood = 'calm'}) => {
	const st: St = {ol: outline && !mono, mono};
	const C = (c: string) => mono ?? c;
	const L = (c: string, w: number) => ({stroke: C(c), strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
	const low = pose === 'stand-low';

	// Joints
	const shL: P = [-62, -350];
	const elL: P = [-82, -292];
	const handL: P = [-86, -234]; // relaxed open hand at the side
	const shR: P = [60, -352];
	const elR: P = low ? [98, -300] : [92, -296];
	const fist: P = low ? [70, -246] : [34, -326]; // mala hand
	const hipL: P = [-30, -210];
	const hipR: P = [30, -210];
	const knL: P = [-36, -100];
	const knR: P = [38, -100];
	const anL: P = [-40, -24];
	const anR: P = [42, -24];

	// Mala: quadratic strand from the fist, 27 beads, one guru bead, tassel.
	const m0: P = low ? [66, -238] : [30, -318];
	const mc: P = low ? [58, -204] : [-6, -282];
	const m2: P = low ? [50, -160] : [8, -204];
	const tan = unit(mc, m2);
	const guru: P = off(m2, tan, 8);
	const beadList = Array.from({length: 27}, (_, i) => {
		const t = 0.04 + (i / 26) * 0.92;
		return {p: bez(m0, mc, m2, t), r: i % 9 === 4 ? 4 : 3.1};
	});
	const tassTop = off(guru, tan, 6);
	const tn = perp(mc, m2);

	// Sash: from left shoulder to right hip
	const S0: P = [-64, -362];
	const S1: P = [56, -214];
	const sn = perp(S0, S1);

	// Crown sits ON the skull: base at the hairline (y -476), where the skull is about 80 wide.
	const crownCx = 8;
	const tiers: [number, number, number][] = [
		[40, -500, -476],
		[33, -524, -500],
		[27, -546, -524],
		[21, -566, -546],
	];

	const chevronX = [-52, -40, -28, -18, 18, 28, 40, 52];
	const repeatY = [-186, -160, -134];
	const hemXs = Array.from({length: 11}, (_, i) => -60 + i * 12);
	const sashDots = Array.from({length: 9}, (_, i) => 0.12 + i * 0.08);
	const faceLines = {
		calm: {brow: 'M10 -466 Q22 -471 36 -462', mouth: 'M38 -406 Q44 -404 50 -407'},
		grave: {brow: 'M10 -471 Q22 -466 36 -458', mouth: 'M38 -402 Q44 -408 50 -404'},
		firm: {brow: 'M10 -462 Q22 -465 36 -461', mouth: 'M38 -406 L50 -406'},
	}[mood];

	return (
		<g>
			{/* ground shadow */}
			{!mono && <ellipse cx={0} cy={2} rx={140} ry={12} fill={PAL.ink} opacity={0.3} />}

			{/* far arm (viewer left, relaxed, open hand) */}
			<Limb a={shL} b={elL} wa={26} wb={21} st={st} />
			<Limb a={elL} b={handL} wa={21} wb={16} st={st} />
			<Ring p={elL} r={8} st={st} />
			<Blob p={[handL[0] - 2, handL[1] + 10]} rx={12} ry={15} fill={C(PAL.skin)} st={st} />

			{/* legs (under the dhoti) */}
			<Limb a={hipL} b={knL} wa={34} wb={24} st={st} />
			<Limb a={knL} b={anL} wa={24} wb={15} st={st} />
			<Limb a={hipR} b={knR} wa={34} wb={24} st={st} />
			<Limb a={knR} b={anR} wa={24} wb={15} st={st} />
			<Ring p={knL} r={8} st={st} />
			<Ring p={knR} r={8} st={st} />
			<Band a={knL} b={anL} t={0.82} w={20} st={st} />
			<Band a={knR} b={anR} t={0.82} w={20} st={st} />
			<Blob p={[anL[0] - 12, -10]} rx={22} ry={9} fill={C(PAL.skin)} st={st} />
			<Blob p={[anR[0] + 12, -10]} rx={22} ry={9} fill={C(PAL.skin)} st={st} />

			{/* dhoti: cream, fold shade, green centre pleat, dot-and-diamond repeat, hem fringe */}
			<path d="M-56 -216 L56 -216 C64 -186 70 -150 66 -122 L-66 -122 C-70 -150 -64 -186 -56 -216 Z" fill={C(PAL.cream)} />
			{!mono && <path d="M14 -216 C34 -184 38 -150 34 -122 L58 -122 C62 -150 60 -186 50 -216 Z" fill={PAL.creamShade} />}
			<path d="M-30 -210 C-34 -176 -32 -148 -30 -124" {...L(PAL.creamShade, 2.5)} />
			<path d="M26 -210 C30 -180 30 -150 26 -124" {...L(PAL.creamShade, 2)} />
			{!mono && chevronX.flatMap((x) => repeatY.map((y) => (
				<path key={`${x}-${y}`} d={`M${x} ${y - 4} L${x + 3} ${y} L${x} ${y + 4} L${x - 3} ${y} Z`} fill={PAL.goldShade} />
			)))}
			<path d="M-7 -214 L7 -214 L11 -124 L-11 -124 Z" fill={C(PAL.green)} />
			<path d="M-66 -130 L66 -130" {...L(PAL.green, 3)} />
			{hemXs.map((x) => (
				<path key={x} d={`M${x} -122 a6 6 0 0 0 12 0 Z`} fill={C(PAL.green)} />
			))}

			{/* torso: broad shoulders, slim waist */}
			<path d="M-64 -372 L-44 -386 L14 -386 L46 -372 C66 -362 70 -342 68 -322 C64 -290 58 -250 54 -222 L-52 -222 C-56 -250 -62 -290 -68 -322 C-70 -342 -66 -362 -64 -372 Z" fill={C(PAL.skin)} {...olProps(st)} />
			{!mono && <path d="M30 -370 C54 -350 62 -330 66 -322 C62 -290 56 -250 52 -222 L30 -222 C36 -260 40 -320 30 -370 Z" fill={PAL.skinShade} />}
			<path d="M-30 -330 Q-14 -316 2 -330" {...L(PAL.skinShade, 2.4)} />
			<circle cx={0} cy={-256} r={3} fill={C(PAL.skinShade)} />

			{/* sash: green, shade on the lower side, dot row on the upper edge */}
			<path d={poly([off(S0, sn, 13), off(S1, sn, 13), off(S1, sn, -13), off(S0, sn, -13)])} fill={C(PAL.green)} {...olProps(st)} />
			{!mono && <path d={poly([S0, S1, off(S1, sn, -13), off(S0, sn, -13)])} fill={PAL.greenShade} />}
			{sashDots.map((t, i) => {
				const c = off(at(S0, S1, t), sn, 8);
				return <circle key={i} cx={c[0]} cy={c[1]} r={1.7} fill={C(PAL.dot)} />;
			})}

			{/* waist band: gold, dot row, tassel fringe */}
			<path d="M-56 -232 L56 -232 L58 -214 L-58 -214 Z" fill={C(PAL.goldBand)} {...olProps(st)} />
			{[-48, -40, -32, -24, -16, -8, 0, 8, 16, 24, 32, 40, 48].map((x) => (
				<circle key={x} cx={x} cy={-223} r={1.8} fill={C(PAL.goldDot)} />
			))}
			{[-46, -34, -22, -10, 2, 14, 26, 38, 50].map((x) => (
				<g key={x}>
					<path d={`M${x} -214 L${x} -203`} {...L(PAL.goldBand, 2.4)} />
					<circle cx={x} cy={-200} r={2.4} fill={C(PAL.goldBand)} />
				</g>
			))}

			{/* raised arm (viewer right): armlet, forearm up to the fist */}
			<Limb a={shR} b={elR} wa={26} wb={21} st={st} />
			<Band a={shR} b={elR} t={0.45} w={26} st={st} />
			<Ring p={elR} r={8} st={st} />
			<Limb a={elR} b={fist} wa={20} wb={16} st={st} />

			{/* mala strand (thread, then beads) */}
			<path d={`M${m0[0]} ${m0[1]} Q${mc[0]} ${mc[1]} ${m2[0]} ${m2[1]} L${guru[0]} ${guru[1]}`} stroke={C(PAL.beadRing)} strokeWidth={1.4} fill="none" />
			{beadList.map((b, i) => (
				<circle key={i} cx={b.p[0]} cy={b.p[1]} r={b.r} fill={C(PAL.bead)} stroke={mono ? 'none' : PAL.beadRing} strokeWidth={1.2} />
			))}
			{[-3, 0, 3].map((k) => (
				<path key={k} d={`M${tassTop[0]} ${tassTop[1]} L${tassTop[0] + tan[0] * 14 + tn[0] * k * 1.4} ${tassTop[1] + tan[1] * 14 + tn[1] * k * 1.4}`} stroke={C(PAL.goldBand)} strokeWidth={2} />
			))}
			<circle cx={guru[0]} cy={guru[1]} r={6.5} fill={C(PAL.gold)} stroke={mono ? 'none' : PAL.goldShade} strokeWidth={1.2} />

			{/* fist: mitten, finger lines wrap the strand */}
			<Blob p={fist} rx={11} ry={13} rot={ang(elR, fist) + 90} fill={C(PAL.skin)} st={st} />
			{!mono && [-1, 0, 1].map((k) => {
				const a = unit(elR, fist);
				const n2 = perp(elR, fist);
				const c = off(fist, a, k * 5);
				const p1 = off(c, n2, -9);
				const p2 = off(c, n2, 9);
				return <path key={k} d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={PAL.skinShade} strokeWidth={2} />;
			})}

			{/* neck, hair (behind the head, falls to the shoulder), head in profile */}
			<path d="M-12 -392 L12 -392 L12 -374 L-12 -374 Z" fill={C(PAL.skin)} />
			<path d="M-4 -494 C-30 -492 -46 -470 -50 -440 C-54 -406 -60 -372 -70 -338 C-54 -334 -40 -348 -34 -380 C-28 -400 -20 -420 -18 -440 C-16 -466 -12 -484 -4 -494 Z" fill={C(PAL.hair)} />
			<path
				d="M-6 -498 C28 -500 48 -478 50 -450 C50 -444 52 -440 56 -434 L64 -420 C65 -416 62 -414 56 -414 L50 -413 C49 -410 50 -408 49 -405 C47 -399 46 -396 40 -392 C34 -388 22 -386 14 -382 L12 -374 L-12 -374 L-14 -386 C-26 -390 -36 -398 -40 -414 C-44 -430 -42 -458 -34 -478 C-26 -492 -16 -498 -6 -498 Z"
				fill={C(PAL.skin)}
				{...olProps(st)}
			/>
			{!mono && <path d="M-34 -478 C-42 -458 -44 -430 -40 -414 C-30 -420 -22 -440 -14 -470 Z" fill={PAL.skinShade} />}
			<path d="M12 -452 Q22 -459 32 -452 Q22 -447 12 -452 Z" fill={C(PAL.ink)} />
			<path d={faceLines.brow} {...L(PAL.ink, 2.8)} />
			<path d="M36 -414 Q44 -418 54 -414" {...L(PAL.hair, 3.2)} />
			<path d={faceLines.mouth} {...L(PAL.ink, 2.6)} />
			{/* earring: gold disc, red centre */}
			<circle cx={-4} cy={-424} r={7} fill="none" stroke={C(PAL.gold)} strokeWidth={3.5} />
			<circle cx={-4} cy={-424} r={2.8} fill={C(PAL.redEarring)} />

			{/* flag at the back of the crown (viewer left), drawn before the crown */}
			<g transform="translate(0 18)">
					<path d="M-24 -552 C-48 -566 -66 -596 -96 -590 C-86 -572 -82 -560 -72 -550 C-60 -540 -40 -538 -24 -538 Z" fill={C(PAL.red)} {...olProps(st)} />
			{!mono && [[-44, -562], [-58, -578], [-74, -588], [-88, -584]].map(([x, y], i) => (
				<circle key={i} cx={x} cy={y} r={1.8} fill={PAL.flagDot} />
			))}

			</g>

			{/* crown: 4 tiers, pale gold finial, red jewels on tiers 2 and 3, dot rows */}
			<path d={`M${crownCx - 6} -566 L${crownCx} -594 L${crownCx + 8} -566 Z`} fill={C(PAL.finial)} {...olProps(st)} />
			{tiers.map(([h, yt, yb], i) => (
				<g key={i}>
					<path d={`M${crownCx - h} ${yb} L${crownCx - h} ${yt} L${crownCx + h} ${yt} L${crownCx + h} ${yb} Z`} fill={C(PAL.gold)} {...olProps(st)} />
					{!mono && <path d={`M${crownCx - h} ${yb - 4} L${crownCx + h} ${yb - 4} L${crownCx + h} ${yb} L${crownCx - h} ${yb} Z`} fill={PAL.goldShade} />}
				</g>
			))}
			{[-26, -18, -10, -2, 6, 14, 22, 30, 38].map((x, i) => (
				<circle key={x} cx={x} cy={-488} r={i % 2 ? 1.6 : 2.3} fill={C(PAL.goldDot)} />
			))}
			{[-22, -12, -2, 8, 18, 28, 38].map((x, i) => (
				<circle key={x} cx={x} cy={-512} r={i % 2 ? 1.6 : 2.2} fill={C(PAL.goldDot)} />
			))}
			{[-10, 0, 8, 16, 24].map((x, i) => (
				<circle key={x} cx={x} cy={-535} r={i % 2 ? 1.6 : 2.2} fill={C(PAL.goldDot)} />
			))}
			{[-14, 8, 30].map((x) => (
				<circle key={`j2-${x}`} cx={x} cy={-512} r={x === 8 ? 4.5 : 3} fill={C(PAL.red)} />
			))}
			{[-6, 8, 22].map((x) => (
				<circle key={`j3-${x}`} cx={x} cy={-535} r={x === 8 ? 4.5 : 3} fill={C(PAL.red)} />
			))}
			{[-4, 2, 8, 14, 20].map((x) => (
				<circle key={`t4-${x}`} cx={x} cy={-556} r={1.8} fill={C(PAL.goldDot)} />
			))}
		</g>
	);
};

// Scene: sepia backdrop + optional warm glow + figure. Feet at ty, figure scaled by s.
export const VibhishanScene: React.FC<VibOpts & {w?: number; h?: number; tx?: number; ty?: number; s?: number; glow?: boolean; bg?: string}> = ({
	w = 1920,
	h = 1080,
	tx = 960,
	ty = 1010,
	s = 1.3,
	glow = true,
	bg,
	...o
}) => (
	<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
		<defs>
			<linearGradient id="vibBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#9A7656" />
				<stop offset="0.7" stopColor="#6E4E38" />
				<stop offset="1" stopColor="#4A3228" />
			</linearGradient>
			<radialGradient id="vibGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#F7D9A0" stopOpacity={0.55} />
				<stop offset="1" stopColor="#F7D9A0" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill={bg ?? 'url(#vibBg)'} />
		<g transform={`translate(${tx} ${ty}) scale(${s})`}>
			{glow && <ellipse cx={0} cy={-300} rx={380} ry={520} fill="url(#vibGlow)" />}
			<VibhishanFigure {...o} />
		</g>
	</svg>
);
