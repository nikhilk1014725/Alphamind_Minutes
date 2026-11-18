// Ram (draft sample, 2026-11-16). Own shapes, generic archer costume. NOT a copy of the reference.
// Self-contained: does not edit soft/Mannequin.tsx or SoftPuppet.tsx.
// Units: feet at y=0, crown top near y=-606, figure centred on x=0. Scene scales it (RamScene).
import React from 'react';

export const PAL = {
	skin: '#76B0A6',
	skinShade: '#4F8C84',
	ink: '#2B2420',
	crown: '#3B3330',
	gold: '#E0B040',
	goldDot: '#E8C25A',
	red: '#C8412E',
	redDark: '#8A2E22',
	cream: '#F0E4C0',
	hair: '#2A211D',
	arrowShaft: '#D8D2C4',
	arrowTip: '#5A524C',
	dhoti: '#F3D26B',
	dhotiShade: '#D9A943',
	pleat: '#B8442E',
	dot: '#FFF7E0',
};

type P = [number, number];
type St = {ol: boolean; ink: string; mono?: string};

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
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: st.ink, strokeWidth: 3.5, strokeLinejoin: 'round' as const} : {stroke: 'none'});

// Tapered limb with round ends and a darker far side (volume).
const Limb: React.FC<{a: P; b: P; wa: number; wb: number; st: St}> = ({a, b, wa, wb, st}) => {
	const n = perp(a, b);
	const body = [off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)];
	const shade = [off(a, n, wa * 0.15), off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, wb * 0.15)];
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
	const line = st.mono ? st.mono : st.ol ? st.ink : PAL.skinShade;
	return (
		<g>
			<circle cx={p[0]} cy={p[1]} r={r} fill={st.mono ?? PAL.skin} stroke={line} strokeWidth={st.mono ? 0 : 3} />
			<circle cx={p[0]} cy={p[1]} r={r * 0.3} fill={line} />
		</g>
	);
};

const Blob: React.FC<{p: P; rx: number; ry: number; rot?: number; fill: string; st: St}> = ({p, rx, ry, rot = 0, fill, st}) => (
	<ellipse cx={p[0]} cy={p[1]} rx={rx} ry={ry} transform={`rotate(${rot} ${p[0]} ${p[1]})`} fill={fill} {...olProps(st)} />
);

// Gold band across a limb (armlet).
const Band: React.FC<{a: P; b: P; t: number; w: number; st: St}> = ({a, b, t, w, st}) => {
	const c = at(a, b, t);
	const n = perp(a, b);
	const p1 = off(c, n, w / 2 + 3);
	const p2 = off(c, n, -(w / 2 + 3));
	return <path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={st.mono ?? PAL.gold} strokeWidth={7} strokeLinecap="butt" />;
};

// Arrow head at tip T, pointing away from the nock N.
const ArrowHead: React.FC<{t: P; from: P; st: St}> = ({t, from, st}) => {
	const u = perp(t, from);
	const d = [(from[0] - t[0]) / (Math.hypot(from[0] - t[0], from[1] - t[1]) || 1), (from[1] - t[1]) / (Math.hypot(from[0] - t[0], from[1] - t[1]) || 1)] as P;
	const base = off(t, d, 22);
	const pts: P[] = [t, off(base, u, 7), off(base, u, -7)];
	return <path d={poly(pts)} fill={st.mono ?? PAL.arrowTip} />;
};

export type RamPose = 'hero' | 'idle';
export type RamOpts = {pose?: RamPose; outline?: boolean; mono?: string; eyes?: 'open' | 'closed'};

// Quadratic bezier point.
const quad = (p0: P, c: P, p2: P, t: number): P => [
	(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0],
	(1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1],
];

export const RamFigure: React.FC<RamOpts> = ({pose = 'hero', outline = false, mono, eyes}) => {
	const st: St = {ol: outline && !mono, ink: PAL.ink, mono};
	const hero = pose === 'hero';
	const openEyes = eyes ? eyes === 'open' : outline;
	const C = (c: string) => mono ?? c;
	const L = (c: string, w: number) => ({stroke: C(c), strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

	// Joints
	const shL: P = [-62, -348]; // bow arm (viewer left)
	const shR: P = [60, -350]; // string arm / relaxed arm (viewer right)
	const grip: P = hero ? [-241, -340] : [-121, -236];
	const elL: P = hero ? [-150, -336] : [-96, -290];
	const elR: P = hero ? [6, -292] : [72, -292];
	const hR: P = hero ? [-70, -384] : [70, -232]; // hero: string hand at the face (nock)
	const hipL: P = [-30, -208];
	const hipR: P = [30, -208];
	const knL: P = [-36, -96];
	const knR: P = [40, -96];
	const anL: P = [-40, -24];
	const anR: P = [44, -24];

	const collarP0: P = [-40, -376];
	const collarC: P = [0, -336];
	const collarP2: P = [40, -376];
	const beads = Array.from({length: 9}, (_, i) => quad(collarP0, collarC, collarP2, i / 8));

	const chevron = [-48, -36, -24, -12, 0, 12, 24, 36, 48];
	const hemXs = Array.from({length: 8}, (_, i) => -62 + i * 15.5);

	const crownDots = (ys: number, xs: number[], r: number, alt = 0) =>
		xs.map((x, i) => <circle key={`${ys}-${x}`} cx={x} cy={ys} r={alt && i % 2 ? r * 0.7 : r} fill={C(PAL.goldDot)} />);

	return (
		<g>
			{/* ground shadow */}
			{!mono && <ellipse cx={0} cy={2} rx={130} ry={12} fill={PAL.ink} opacity={0.3} />}

			{/* back: hair and quiver (behind the body) */}
			<path d="M14 -486 C38 -478 52 -458 50 -430 C49 -400 46 -360 38 -316 C32 -340 26 -372 20 -402 C14 -420 6 -440 4 -460 Z" fill={C(PAL.hair)} />
			<g transform="translate(66 -360) rotate(-20)">
				<rect x={-13} y={-78} width={26} height={158} rx={10} fill={C(PAL.red)} />
				{!mono && <rect x={3} y={-70} width={10} height={142} rx={5} fill={PAL.redDark} />}
				{[[-6, -124], [0, -130], [6, -122]].map(([x, y], i) => (
					<g key={i}>
						<path d={`M${x / 2} -70 L${x} ${y}`} stroke={C(PAL.arrowShaft)} strokeWidth={3.5} />
						<circle cx={x} cy={y} r={3.2} fill={C(PAL.arrowTip)} />
						<path d={`M${x / 2 - 4} -70 L${x / 2} -80 L${x / 2 + 4} -70`} fill="none" stroke={C(PAL.dot)} strokeWidth={2.5} />
					</g>
				))}
			</g>

			{/* legs (under the dhoti) */}
			<Limb a={hipL} b={knL} wa={32} wb={24} st={st} />
			<Limb a={knL} b={anL} wa={24} wb={16} st={st} />
			<Limb a={hipR} b={knR} wa={32} wb={24} st={st} />
			<Limb a={knR} b={anR} wa={24} wb={16} st={st} />
			<Ring p={knL} r={9} st={st} />
			<Ring p={knR} r={9} st={st} />
			<Blob p={[anL[0] - 12, -8]} rx={20} ry={8} fill={C(PAL.skin)} st={st} />
			<Blob p={[anR[0] - 12, -8]} rx={20} ry={8} fill={C(PAL.skin)} st={st} />
			<path d={`M${anL[0] - 14} -22 L${anL[0] + 9} -22 L${anL[0] + 9} -14 L${anL[0] - 14} -14 Z`} fill={C(PAL.gold)} />
			<path d={`M${anR[0] - 14} -22 L${anR[0] + 9} -22 L${anR[0] + 9} -14 L${anR[0] - 14} -14 Z`} fill={C(PAL.gold)} />

			{/* torso */}
			<path d="M-40 -380 L-62 -350 C-70 -330 -58 -262 -48 -222 L48 -222 C58 -262 70 -330 62 -350 L40 -380 Z" fill={C(PAL.skin)} {...olProps(st)} />
			{!mono && <path d="M20 -376 C44 -342 56 -300 50 -224 L40 -224 C46 -290 40 -340 20 -376 Z" fill={PAL.skinShade} />}
			<path d="M-30 -326 Q-16 -308 -2 -326 M2 -326 Q16 -308 30 -326" {...L(PAL.ink, 2.5)} />
			<circle cx={0} cy={-256} r={3} fill={C(PAL.skinShade)} />
			<path d="M-40 -376 Q0 -336 40 -376" {...L(PAL.gold, 7)} />
			{beads.map((p, i) => (
				<circle key={i} cx={p[0]} cy={p[1] + 2} r={2.6} fill={C(PAL.goldDot)} />
			))}

			{/* dhoti */}
			<path d="M-54 -214 L54 -214 C62 -180 66 -150 62 -124 L-62 -124 C-66 -150 -62 -180 -54 -214 Z" fill={C(PAL.dhoti)} />
			{!mono && <path d="M16 -214 C32 -180 34 -150 30 -124 L44 -124 C50 -150 50 -180 42 -214 Z" fill={PAL.dhotiShade} />}
			<path d="M-28 -206 C-32 -176 -30 -150 -28 -128" {...L(PAL.dhotiShade, 2.5)} />
			{chevron.map((x, i) => (
				<circle key={x} cx={x} cy={-170 + Math.abs(x) * 0.45} r={i % 2 ? 1.6 : 2.2} fill={C(PAL.dot)} />
			))}
			{hemXs.map((x) => (
				<path key={x} d={`M${x} -124 a7.75 7.75 0 0 0 15.5 0 Z`} fill={C(PAL.pleat)} />
			))}
			<path d="M-7 -212 L7 -212 L0 -62 Z" fill={C(PAL.pleat)} />

			{/* waist band */}
			<path d="M-52 -228 L52 -228 L54 -206 L-54 -206 Z" fill={C(PAL.cream)} />
			<path d="M-54 -206 L54 -206" stroke={C(PAL.ink)} strokeWidth={3} />
			{[-44, -36, -28, -20, -12, -4, 4, 12, 20, 28, 36, 44].map((x) => (
				<circle key={x} cx={x} cy={-216} r={1.8} fill={C(PAL.goldDot)} />
			))}

			{/* chest strap (quiver strap, cream) */}
			<path d="M46 -388 L-50 -218" {...L(PAL.cream, 5)} />

			{/* arms */}
			<Limb a={shR} b={elR} wa={24} wb={19} st={st} />
			<Limb a={elR} b={hR} wa={19} wb={13} st={st} />
			<Ring p={elR} r={8} st={st} />
			<Band a={shR} b={elR} t={0.5} w={24} st={st} />
			<Blob p={hR} rx={10} ry={12} rot={ang(elR, hR) + 90} fill={C(PAL.skin)} st={st} />

			<Limb a={shL} b={elL} wa={26} wb={20} st={st} />
			<Limb a={elL} b={grip} wa={20} wb={15} st={st} />
			<Ring p={elL} r={8} st={st} />
			<Band a={shL} b={elL} t={0.5} w={26} st={st} />
			<Blob p={grip} rx={10} ry={12} rot={ang(elL, grip) + 90} fill={C(PAL.skin)} st={st} />

			{/* bow + arrow */}
			{hero ? (
				<g>
					<path d="M-70 -384 L-420 -330" stroke={C(PAL.arrowShaft)} strokeWidth={4} />
					<ArrowHead t={[-420, -330]} from={[-70, -384]} st={st} />
					<path d="M-70 -384 L-58 -396 M-70 -384 L-58 -372" {...L(PAL.dot, 3)} />
					{!mono && <path d="M-200 -484 Q-282 -340 -200 -196" stroke={PAL.ink} strokeWidth={13} fill="none" strokeLinecap="round" />}
					<path d="M-200 -484 Q-282 -340 -200 -196" stroke={C(PAL.gold)} strokeWidth={8} fill="none" strokeLinecap="round" />
					<path d="M-200 -484 L-70 -384 L-200 -196" {...L(PAL.cream, 2.2)} />
					<circle cx={-241} cy={-340} r={10} fill={C(PAL.red)} stroke={C(PAL.gold)} strokeWidth={3} />
				</g>
			) : (
				<g>
					{!mono && <path d="M-92 -420 Q-150 -236 -92 -52" stroke={PAL.ink} strokeWidth={13} fill="none" strokeLinecap="round" />}
					<path d="M-92 -420 Q-150 -236 -92 -52" stroke={C(PAL.gold)} strokeWidth={8} fill="none" strokeLinecap="round" />
					<path d="M-92 -420 L-92 -52" {...L(PAL.cream, 2.2)} />
					<circle cx={-121} cy={-236} r={10} fill={C(PAL.red)} stroke={C(PAL.gold)} strokeWidth={3} />
				</g>
			)}

			{/* neck, head, hair ends, crown */}
			<path d="M-12 -392 L12 -392 L12 -374 L-12 -374 Z" fill={C(PAL.skin)} />
			<path
				d="M-2 -496 C30 -498 50 -472 48 -442 C47 -420 40 -404 26 -394 L22 -384 L-14 -384 L-18 -394 C-26 -396 -32 -401 -34 -406 C-37 -412 -38 -416 -38 -420 C-38 -424 -40 -428 -42 -430 L-48 -436 L-42 -444 C-40 -448 -38 -454 -36 -458 C-35 -462 -34 -466 -32 -470 C-26 -486 -14 -496 -2 -496 Z"
				fill={C(PAL.skin)}
				{...olProps(st)}
			/>
			{openEyes ? (
				<path d="M-31 -449 Q-24 -456 -16 -450 Q-24 -446 -31 -449 Z" fill={C(PAL.ink)} />
			) : (
				<path d="M-31 -449 Q-24 -443 -16 -449" {...L(PAL.ink, 2.4)} />
			)}
			<path d="M-36 -462 Q-26 -468 -16 -461" {...L(PAL.ink, 2.6)} />
			<path d="M-38 -420 Q-33 -417 -29 -420" {...L(PAL.ink, 2.2)} />
			{/* earring: gold ring, red centre */}
			<circle cx={4} cy={-430} r={7} fill="none" stroke={C(PAL.gold)} strokeWidth={3.5} />
			<circle cx={4} cy={-430} r={3} fill={C(PAL.red)} />

			{/* crown: tiered, two dot bands */}
			<path d="M-27 -540 L-25 -582 C-25 -598 -12 -606 0 -606 C12 -606 25 -598 25 -582 L27 -540 Z" fill={C(PAL.crown)} />
			<path d="M-33 -478 L-28 -540 L28 -540 L33 -478 Z" fill={C(PAL.crown)} />
			<path d="M-40 -456 L-38 -476 L38 -476 L40 -456 Z" fill={C(PAL.crown)} />
			{!mono && <path d="M-30 -540 L30 -540" stroke={PAL.ink} strokeWidth={2} />}
			{crownDots(-566, [-20, -10, 0, 10, 20], 2.4)}
			{crownDots(-512, [-26, -18, -10, -2, 6, 14, 22], 3, 1)}
			{crownDots(-465, [-34, -26, -18, -10, -2, 6, 14, 22, 30], 2)}
		</g>
	);
};

// Scene: sepia backdrop + optional warm glow + figure. Feet at ty, figure scaled by s.
export const RamScene: React.FC<RamOpts & {w?: number; h?: number; tx?: number; ty?: number; s?: number; glow?: boolean; bg?: string}> = ({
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
			<linearGradient id="ramBg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#9A7656" />
				<stop offset="0.7" stopColor="#6E4E38" />
				<stop offset="1" stopColor="#4A3228" />
			</linearGradient>
			<radialGradient id="ramGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#F7D9A0" stopOpacity={0.55} />
				<stop offset="1" stopColor="#F7D9A0" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill={bg ?? 'url(#ramBg)'} />
		<g transform={`translate(${tx} ${ty}) scale(${s})`}>
			{glow && <ellipse cx={0} cy={-300} rx={380} ry={520} fill="url(#ramGlow)" />}
			<RamFigure {...o} />
		</g>
	</svg>
);
