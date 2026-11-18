// Vibhishan v2 (draft, 2026-11-16). OUR OWN design. Inspired by the leather-puppet craft (dot work on borders,
// warm back-glow), but nothing taken from the Maya Effects figure. What is different on purpose:
//   front-facing head with a kind face (not a side profile), white beard, Vaishnava U-tilak (he is Rama's devotee),
//   rounded dome crown with lotus petals and a lotus-bud finial (no stepped tiers, no spire, no red plume),
//   drop earrings (no ear disc), green stole round the neck (no diagonal sash), long pleated dhoti,
//   tapered limbs with no ring joints, no outline by default.
// Self-contained. The old draft (Vibhishan.draft.tsx) and the old rig (kind `vib`) are not touched.
// Units: feet at y=0, finial tip near y=-592, figure centred on x=0.
import React from 'react';

export const PAL = {
	skin: '#C89A6B',
	skinShade: '#A87B50',
	ink: '#2B1D16',
	outline: '#3A2A1C',
	hair: '#2E2420',
	beard: '#F1ECE0',
	beardShade: '#D3CBBB',
	gold: '#E6BA4A',
	goldShade: '#B8862E',
	goldLight: '#F4DC8C',
	red: '#C4472F',
	green: '#5E9C6A',
	greenShade: '#437A52',
	emerald: '#2F8F6B',
	cream: '#F1E8D2',
	creamShade: '#D9CDB1',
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
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: PAL.outline, strokeWidth: 3, strokeLinejoin: 'round' as const} : {stroke: 'none'});

// One smooth tapered limb piece (no joint rings). `side` picks which edge gets the shade.
const Limb: React.FC<{a: P; b: P; wa: number; wb: number; st: St; side?: 1 | -1}> = ({a, b, wa, wb, st, side = -1}) => {
	const n = perp(a, b);
	const body = [off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)];
	const shade = [off(a, n, side * wa * 0.12), off(a, n, (side * wa) / 2), off(b, n, (side * wb) / 2), off(b, n, side * wb * 0.12)];
	const fill = st.mono ?? PAL.skin;
	return (
		<g>
			<circle cx={a[0]} cy={a[1]} r={wa / 2} fill={fill} />
			<path d={poly(body)} fill={fill} {...olProps(st)} />
			{!st.mono && <path d={poly(shade)} fill={PAL.skinShade} />}
			<circle cx={b[0]} cy={b[1]} r={wb / 2} fill={fill} />
		</g>
	);
};

const Blob: React.FC<{p: P; rx: number; ry: number; rot?: number; fill: string; st: St}> = ({p, rx, ry, rot = 0, fill, st}) => (
	<ellipse cx={p[0]} cy={p[1]} rx={rx} ry={ry} transform={`rotate(${rot} ${p[0]} ${p[1]})`} fill={fill} {...olProps(st)} />
);

// Gold band across a limb with an optional stone.
const Band: React.FC<{a: P; b: P; t: number; w: number; st: St; stone?: string; th?: number}> = ({a, b, t, w, st, stone, th = 8}) => {
	const c = at(a, b, t);
	const n = perp(a, b);
	const p1 = off(c, n, w / 2 + 3);
	const p2 = off(c, n, -(w / 2 + 3));
	return (
		<g>
			<path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={st.mono ?? PAL.gold} strokeWidth={th} strokeLinecap="round" />
			{stone && !st.mono && <circle cx={c[0]} cy={c[1]} r={th * 0.42} fill={stone} />}
		</g>
	);
};

export type VibPose = 'stand-mala' | 'stand-low' | 'namaste';
export type VibMood = 'calm' | 'grave' | 'firm';
// Motion (optional; undefined / 0 = as before): head = degrees about the neck; talk = 0..1 mouth opens; breath = -1..1 chest rises 0..3 units.
export type VibOpts = {pose?: VibPose; outline?: boolean; mono?: string; mood?: VibMood; head?: number; talk?: number; breath?: number};

export const VibhishanFigure: React.FC<VibOpts> = ({pose = 'stand-mala', outline = false, mono, mood = 'calm', head, talk, breath}) => {
	const st: St = {ol: outline && !mono, mono};
	const C = (c: string) => mono ?? c;
	const L = (c: string, w: number) => ({stroke: C(c), strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
	const low = pose === 'stand-low';
	const nam = pose === 'namaste'; // both palms joined in front of the chest, mala hangs from them

	// Joints
	const shL: P = [-64, -352];
	const elL: P = nam ? [-72, -270] : [-84, -290];
	const handL: P = nam ? [-9, -318] : [-82, -232];
	const shR: P = [64, -352];
	const elR: P = nam ? [72, -270] : low ? [90, -292] : [96, -294];
	const fist: P = nam ? [9, -318] : low ? [82, -238] : [42, -318];
	const knL: P = [-30, -72];
	const knR: P = [30, -72];
	const anL: P = [-32, -22];
	const anR: P = [32, -22];

	// Japa mala hanging from the fist: 27 beads, guru bead, tassel.
	const m0: P = nam ? [4, -304] : low ? [80, -230] : [38, -310];
	const mc: P = nam ? [16, -258] : low ? [72, -196] : [16, -272];
	const m2: P = nam ? [10, -212] : low ? [70, -158] : [30, -218];
	const tan = unit(mc, m2);
	const guru: P = off(m2, tan, 8);
	const beadList = Array.from({length: 27}, (_, i) => {
		const t = 0.04 + (i / 26) * 0.92;
		return {p: bez(m0, mc, m2, t), r: i % 9 === 4 ? 4 : 3.1};
	});
	const tassTop = off(guru, tan, 6);
	const tn = perp(mc, m2);

	const eyes = {
		calm: {browL: 'M-29 -453 Q-19 -459 -9 -453', browR: 'M9 -453 Q19 -459 29 -453', open: false},
		grave: {browL: 'M-29 -450 Q-19 -456 -9 -458', browR: 'M9 -458 Q19 -456 29 -450', open: false},
		firm: {browL: 'M-30 -457 L-9 -451', browR: 'M9 -451 L30 -457', open: true},
	}[mood];
	const mouth = {calm: 'M-6 -401 Q0 -396 6 -401', grave: 'M-6 -398 Q0 -402 6 -398', firm: 'M-6 -400 L6 -400'}[mood];
	const rise = breath === undefined ? 0 : (breath + 1) * 1.5; // motion: chest up 0..3 units
	const hd = head ?? 0; // motion: head turn about the neck (0,-385)
	const tk = Math.min(1, talk ?? 0);

	// Lotus-bud block print on the dhoti (our motif, not white perforation dots).
	const buds: P[] = [];
	[-190, -158, -126, -100].forEach((y, r) => [-46, -30, 30, 46].forEach((x) => buds.push([x + (r % 2 ? 4 : -4) * Math.sign(x), y])));
	const stole = (sx: 1 | -1) => {
		const x0 = 60 * sx;
		const x1 = 32 * sx;
		return {
			body: `M${x0} -372 L${x1} -386 C${28 * sx} -340 ${30 * sx} -292 ${34 * sx} -246 L${60 * sx} -250 C${58 * sx} -292 ${62 * sx} -340 ${x0} -372 Z`,
			edge: `M${x1 + 4 * sx} -382 C${33 * sx} -340 ${35 * sx} -292 ${39 * sx} -250`,
			dots: Array.from({length: 9}, (_, i) => [52 * sx, -366 + i * 14] as P),
			fringe: Array.from({length: 5}, (_, i) => 36 * sx + i * 5.5 * sx),
		};
	};

	return (
		<g>
			{!mono && <ellipse cx={0} cy={2} rx={130} ry={11} fill={PAL.ink} opacity={0.3} />}

			{/* legs below the dhoti, anklets, feet */}
			<Limb a={knL} b={anL} wa={24} wb={16} st={st} side={1} />
			<Limb a={knR} b={anR} wa={24} wb={16} st={st} />
			<Band a={knL} b={anL} t={0.8} w={17} st={st} th={6} />
			<Band a={knR} b={anR} t={0.8} w={17} st={st} th={6} />
			<Blob p={[-40, -10]} rx={22} ry={9} rot={-4} fill={C(PAL.skin)} st={st} />
			<Blob p={[40, -10]} rx={22} ry={9} rot={4} fill={C(PAL.skin)} st={st} />

			{/* left arm (viewer left): relaxed at the side */}
			<Limb a={shL} b={elL} wa={27} wb={22} st={st} side={1} />
			<Limb a={elL} b={handL} wa={22} wb={16} st={st} side={1} />
			<Band a={shL} b={elL} t={0.5} w={24} st={st} stone={PAL.emerald} />
			<Band a={elL} b={handL} t={0.88} w={16} st={st} th={6} />
			<Blob p={nam ? [handL[0], handL[1] - 8] : [handL[0], handL[1] + 11]} rx={nam ? 9 : 11} ry={nam ? 21 : 15} fill={C(PAL.skin)} st={st} />

			{/* long dhoti: cream, soft side shade, pleat fan, lotus-bud print, green and gold hem with dot work */}
			<path d="M-56 -220 L56 -220 C66 -172 70 -112 64 -64 L-64 -64 C-70 -112 -66 -172 -56 -220 Z" fill={C(PAL.cream)} {...olProps(st)} />
			{!mono && <path d="M30 -220 C46 -170 48 -112 44 -64 L64 -64 C70 -112 66 -172 56 -220 Z" fill={PAL.creamShade} opacity={0.75} />}
			{!mono && <path d="M-9 -218 L9 -218 L19 -64 L-19 -64 Z" fill={PAL.creamShade} />}
			{!mono && [-5, 0, 5].map((k) => <path key={k} d={`M${k * 0.9} -216 L${k * 2.6} -82`} {...L('#BFB190', 1.6)} />)}
			{!mono && buds.map(([x, y], i) => (
				<g key={i}>
					<path d={`M${x} ${y - 6} C${x + 4} ${y - 2} ${x + 4} ${y + 2} ${x} ${y + 4} C${x - 4} ${y + 2} ${x - 4} ${y - 2} ${x} ${y - 6} Z`} fill={PAL.green} />
					<circle cx={x} cy={y + 7} r={1.3} fill={PAL.goldShade} />
				</g>
			))}
			<path d="M-66 -84 L66 -84 L64 -64 L-64 -64 Z" fill={C(PAL.green)} />
			<path d="M-66 -86 L66 -86" {...L(PAL.gold, 3)} />
			{!mono && Array.from({length: 13}, (_, i) => -60 + i * 10).map((x) => <circle key={x} cx={x} cy={-74} r={2} fill={PAL.dot} />)}

			<g transform={`translate(0 ${-rise})`}>
			{/* torso */}
			<path d="M-66 -360 C-60 -376 -40 -384 -14 -386 L14 -386 C40 -384 60 -376 66 -360 C70 -330 60 -270 52 -224 L-52 -224 C-60 -270 -70 -330 -66 -360 Z" fill={C(PAL.skin)} {...olProps(st)} />
			{!mono && <path d="M36 -382 C58 -372 66 -350 66 -330 C64 -290 58 -252 52 -224 L34 -224 C42 -270 46 -330 36 -382 Z" fill={PAL.skinShade} opacity={0.8} />}
			<path d="M-32 -326 Q-17 -314 -3 -326" {...L(PAL.skinShade, 2.4)} />
			<path d="M3 -326 Q17 -314 32 -326" {...L(PAL.skinShade, 2.4)} />
			<circle cx={0} cy={-258} r={3} fill={C(PAL.skinShade)} />

			{/* hair on the shoulders (behind the head) */}
			<path d="M-46 -474 C-62 -444 -64 -404 -70 -364 C-56 -358 -44 -368 -40 -392 L-38 -470 Z" fill={C(PAL.hair)} />
			<path d="M46 -474 C62 -444 64 -404 70 -364 C56 -358 44 -368 40 -392 L38 -470 Z" fill={C(PAL.hair)} />

			{/* green stole round the neck, both ends down the front: gold inner edge, dot work, fringe */}
			{([-1, 1] as const).map((sx) => {
				const s = stole(sx);
				return (
					<g key={sx}>
						<path d={s.body} fill={C(sx === 1 ? PAL.greenShade : PAL.green)} {...olProps(st)} />
						<path d={s.edge} {...L(PAL.gold, 3)} />
						{!mono && s.dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.8} fill={PAL.dot} />)}
						{s.fringe.map((x, i) => <path key={i} d={`M${x} -247 L${x} -236`} {...L(PAL.gold, 2.2)} />)}
					</g>
				);
			})}

			{/* gold haar with an emerald pendant */}
			<path d="M-24 -382 Q0 -348 24 -382" {...L(PAL.gold, 5)} />
			{!mono && [-16, -8, 8, 16].map((x) => <circle key={x} cx={x} cy={-365 + Math.abs(x) * 0.45 - 4} r={1.6} fill={PAL.goldLight} />)}
			<path d="M0 -368 C6 -360 6 -352 0 -346 C-6 -352 -6 -360 0 -368 Z" fill={C(PAL.emerald)} stroke={C(PAL.gold)} strokeWidth={2} />

			{/* waist band with a lotus buckle */}
			<path d="M-54 -238 L54 -238 L56 -216 L-56 -216 Z" fill={C(PAL.gold)} {...olProps(st)} />
			{!mono && <path d="M-55 -221 L55 -221 L56 -216 L-56 -216 Z" fill={PAL.goldShade} />}
			{!mono && [-46, -38, -30, -22, 22, 30, 38, 46].map((x) => <circle key={x} cx={x} cy={-229} r={1.9} fill={PAL.goldLight} />)}
			{!mono && [0, 60, 120, 180, 240, 300].map((a) => (
				<ellipse key={a} cx={0} cy={-237} rx={4} ry={7} transform={`rotate(${a} 0 -228)`} fill={PAL.goldLight} stroke={PAL.goldShade} strokeWidth={1} />
			))}
			<circle cx={0} cy={-228} r={5} fill={C(PAL.emerald)} />

			{/* right arm (viewer right): raised with the mala, or low */}
			<Limb a={shR} b={elR} wa={27} wb={22} st={st} />
			<Band a={shR} b={elR} t={0.5} w={24} st={st} stone={PAL.emerald} />
			<Limb a={elR} b={fist} wa={21} wb={16} st={st} />
			<Band a={elR} b={fist} t={0.8} w={17} st={st} th={6} />

			{/* mala strand, beads, guru bead, tassel */}
			<path d={`M${m0[0]} ${m0[1]} Q${mc[0]} ${mc[1]} ${m2[0]} ${m2[1]} L${guru[0]} ${guru[1]}`} stroke={C(PAL.beadRing)} strokeWidth={1.4} fill="none" />
			{beadList.map((b, i) => (
				<circle key={i} cx={b.p[0]} cy={b.p[1]} r={b.r} fill={C(PAL.bead)} stroke={mono ? 'none' : PAL.beadRing} strokeWidth={1.2} />
			))}
			{[-3, 0, 3].map((k) => (
				<path key={k} d={`M${tassTop[0]} ${tassTop[1]} L${tassTop[0] + tan[0] * 14 + tn[0] * k * 1.4} ${tassTop[1] + tan[1] * 14 + tn[1] * k * 1.4}`} stroke={C(PAL.gold)} strokeWidth={2} />
			))}
			<circle cx={guru[0]} cy={guru[1]} r={6} fill={C(PAL.gold)} stroke={mono ? 'none' : PAL.goldShade} strokeWidth={1.2} />
			<Blob p={nam ? [fist[0], fist[1] - 8] : fist} rx={nam ? 9 : 11} ry={nam ? 21 : 13} rot={nam ? 0 : ang(elR, fist) + 90} fill={C(PAL.skin)} st={st} />
			{/* namaste: thin line where the two palms meet */}
			{nam && !mono && <path d={`M0 ${fist[1] - 27} L0 ${fist[1] + 10}`} stroke={PAL.skinShade} strokeWidth={1.8} />}
			{!mono && !nam && [-1, 0, 1].map((k) => {
				const a = unit(elR, fist);
				const n2 = perp(elR, fist);
				const c = off(fist, a, k * 4.5);
				const p1 = off(c, n2, -8);
				const p2 = off(c, n2, 8);
				return <path key={k} d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={PAL.skinShade} strokeWidth={1.8} />;
			})}

			{/* neck */}
			<path d="M-15 -398 L15 -398 L15 -376 L-15 -376 Z" fill={C(PAL.skin)} />
			{!mono && <path d="M-15 -392 Q0 -382 15 -392 L15 -398 L-15 -398 Z" fill={PAL.skinShade} />}

			<g transform={hd ? `rotate(${hd} 0 -385)` : undefined}>
			{/* ears and drop earrings */}
			{([-1, 1] as const).map((sx) => (
				<g key={sx}>
					<ellipse cx={49 * sx} cy={-436} rx={7} ry={11} fill={C(PAL.skin)} {...olProps(st)} />
					<circle cx={50 * sx} cy={-421} r={4.5} fill={C(PAL.gold)} />
					<path d={`M${50 * sx} -417 C${56 * sx} -408 ${55 * sx} -400 ${50 * sx} -397 C${45 * sx} -400 ${44 * sx} -408 ${50 * sx} -417 Z`} fill={C(PAL.emerald)} stroke={C(PAL.gold)} strokeWidth={1.8} />
				</g>
			))}

			{/* head: front view, soft jaw */}
			<path d="M0 -492 C30 -492 48 -470 48 -440 C48 -410 32 -384 0 -382 C-32 -384 -48 -410 -48 -440 C-48 -470 -30 -492 0 -492 Z" fill={C(PAL.skin)} {...olProps(st)} />
			{!mono && <path d="M30 -486 C44 -474 48 -456 48 -440 C48 -420 42 -402 30 -392 C36 -420 38 -456 30 -486 Z" fill={PAL.skinShade} opacity={0.7} />}

			</g>
			{/* namaste: forearms and joined palms drawn again on top of the torso and vest, so the hands show in front of the chest */}
			{nam && (
				<g>
					<Limb a={elL} b={handL} wa={22} wb={16} st={st} side={1} />
					<Limb a={elR} b={fist} wa={21} wb={16} st={st} />
					<Band a={elL} b={handL} t={0.8} w={16} st={st} th={6} />
					<Band a={elR} b={fist} t={0.8} w={17} st={st} th={6} />
					{/* palms sit on bare chest skin, so give them a soft shade edge or they vanish */}
					{!mono && <ellipse cx={0} cy={handL[1] - 6} rx={23} ry={28} fill={PAL.skinShade} opacity={0.85} />}
					<Blob p={[handL[0] - 1, handL[1] - 8]} rx={10} ry={24} fill={C(PAL.skin)} st={st} />
					<Blob p={[fist[0] + 1, fist[1] - 8]} rx={10} ry={24} fill={C(PAL.skin)} st={st} />
					{!mono && <path d={`M0 ${fist[1] - 30} L0 ${fist[1] + 14}`} stroke={PAL.skinShade} strokeWidth={2.2} />}
				</g>
			)}
			<g transform={hd ? `rotate(${hd} 0 -385)` : undefined}>
			{/* beard and moustache (white, soft) */}
			<path d="M-44 -424 C-44 -390 -24 -364 0 -362 C24 -364 44 -390 44 -424 C34 -412 18 -410 0 -410 C-18 -410 -34 -412 -44 -424 Z" fill={C(PAL.beard)} />
			{!mono && <path d="M18 -410 C30 -410 40 -416 44 -424 C44 -394 28 -368 6 -363 C20 -374 26 -392 18 -410 Z" fill={PAL.beardShade} />}
			{!mono && [-16, 0, 16].map((x) => <path key={x} d={`M${x} -392 Q${x * 0.9} -382 ${x * 0.7} -372`} {...L(PAL.beardShade, 1.8)} />)}
			<path d="M-20 -413 Q-10 -421 0 -414 Q10 -421 20 -413 Q10 -406 0 -409 Q-10 -406 -20 -413 Z" fill={C(PAL.beard)} stroke={mono ? 'none' : PAL.beardShade} strokeWidth={1.2} />
			{tk > 0 ? <ellipse cx={0} cy={-400} rx={4.6} ry={0.6 + 3.8 * tk} fill={C(PAL.ink)} /> : <path d={mouth} {...L(PAL.ink, 2.2)} />}

			{/* nose, eyes, brows */}
			<path d="M0 -438 L-3 -423 Q1 -419 5 -423" {...L(PAL.skinShade, 2.4)} />
			{eyes.open ? (
				([-1, 1] as const).map((sx) => (
					<g key={sx}>
						<ellipse cx={19 * sx} cy={-439} rx={8} ry={5.5} fill={C('#FBF6EA')} />
						<circle cx={19 * sx} cy={-439} r={3.6} fill={C(PAL.ink)} />
						<path d={`M${11 * sx} -441 Q${19 * sx} -447 ${27 * sx} -441`} {...L(PAL.ink, 2.4)} />
					</g>
				))
			) : (
				<>
					<path d="M-27 -440 Q-19 -433 -11 -440" {...L(PAL.ink, 2.8)} />
					<path d="M11 -440 Q19 -433 27 -440" {...L(PAL.ink, 2.8)} />
				</>
			)}
			<path d={eyes.browL} {...L(PAL.beardShade, 3.4)} />
			<path d={eyes.browR} {...L(PAL.beardShade, 3.4)} />

			{/* Vaishnava tilak: white U, red centre line */}
			{!mono && (
				<g>
					<path d="M-6 -475 L-6 -459 Q0 -451 6 -459 L6 -475" {...L('#FBF6EA', 2.6)} />
					<path d="M0 -474 L0 -460" {...L(PAL.red, 2.6)} />
				</g>
			)}

			{/* crown: dome with ribs, lotus petals, band on the forehead line, lotus-bud finial, side leaves */}
			{([-1, 1] as const).map((sx) => (
				<path key={sx} d={`M${46 * sx} -480 C${62 * sx} -486 ${68 * sx} -506 ${60 * sx} -524 C${54 * sx} -510 ${50 * sx} -502 ${44 * sx} -494 Z`} fill={C(PAL.gold)} {...olProps(st)} />
			))}
			<path d="M-38 -488 C-41 -530 -22 -556 0 -562 C22 -556 41 -530 38 -488 Z" fill={C(PAL.gold)} {...olProps(st)} />
			{!mono && <path d="M16 -556 C32 -544 40 -520 38 -488 L22 -488 C26 -516 24 -540 16 -556 Z" fill={PAL.goldShade} opacity={0.7} />}
			{!mono && (
				<g>
					<path d="M0 -560 L0 -490" {...L(PAL.goldShade, 1.8)} />
					<path d="M-14 -553 C-21 -534 -22 -510 -20 -490" {...L(PAL.goldShade, 1.8)} />
					<path d="M14 -553 C21 -534 22 -510 20 -490" {...L(PAL.goldShade, 1.8)} />
					{[-27, -18, -9, 9, 18, 27].map((x) => <circle key={x} cx={x} cy={-538 + Math.abs(x) * 0.35} r={1.8} fill={PAL.goldLight} />)}
				</g>
			)}
			{[-2, -1, 0, 1, 2].map((i) => {
				const x = i * 17;
				const top = -522 + Math.abs(i) * 5;
				return <path key={i} d={`M${x - 9} -490 Q${x - 9} ${top + 10} ${x} ${top} Q${x + 9} ${top + 10} ${x + 9} -490 Z`} fill={C(PAL.goldLight)} stroke={mono ? 'none' : PAL.goldShade} strokeWidth={1.4} />;
			})}
			<path d="M0 -514 C5 -507 5 -501 0 -496 C-5 -501 -5 -507 0 -514 Z" fill={C(PAL.emerald)} />
			<rect x={-48} y={-494} width={96} height={18} rx={5} fill={C(PAL.gold)} {...olProps(st)} />
			{!mono && <rect x={-48} y={-481} width={96} height={5} rx={2.5} fill={PAL.goldShade} />}
			{!mono && [-38, -30, -14, -7, 7, 14, 30, 38].map((x) => <circle key={x} cx={x} cy={-486} r={1.7} fill={PAL.goldLight} />)}
			{!mono && [-22, 22].map((x) => <circle key={x} cx={x} cy={-486} r={3.6} fill={PAL.red} />)}
			<circle cx={0} cy={-486} r={4.6} fill={C(PAL.emerald)} />
			<circle cx={0} cy={-563} r={5} fill={C(PAL.gold)} />
			<path d="M-7 -564 C-10 -576 -3 -585 0 -592 C3 -585 10 -576 7 -564 Z" fill={C(PAL.goldLight)} {...olProps(st)} />
			</g>
			</g>
		</g>
	);
};

// Scene: our own dusk backdrop (plum to ember), a soft lamp glow and a dotted ring behind the figure.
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
			<linearGradient id="vib2Bg" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#2B2540" />
				<stop offset="0.6" stopColor="#4B3148" />
				<stop offset="1" stopColor="#8A4B3C" />
			</linearGradient>
			<radialGradient id="vib2Glow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFD98A" stopOpacity={0.6} />
				<stop offset="0.6" stopColor="#F2A65A" stopOpacity={0.18} />
				<stop offset="1" stopColor="#F2A65A" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill={bg ?? 'url(#vib2Bg)'} />
		<g transform={`translate(${tx} ${ty}) scale(${s})`}>
			{glow && <ellipse cx={0} cy={-320} rx={400} ry={500} fill="url(#vib2Glow)" />}
			{glow && Array.from({length: 48}, (_, i) => {
				const a = (i / 48) * Math.PI * 2;
				return <circle key={i} cx={Math.cos(a) * 250} cy={-330 + Math.sin(a) * 300} r={i % 4 ? 2.2 : 4} fill="#FFE2A6" opacity={0.45} />;
			})}
			<VibhishanFigure {...o} />
		</g>
	</svg>
);
