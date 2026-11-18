// Jambavan (draft sample, 2026-11-16). Own shapes, bear king of Ramayana. Self-contained: does not edit Mannequin.tsx, SoftPuppet.tsx or Root.tsx.
// Units: feet on the ground at y=0, figure centred on x=0, crown top near y=-608. Hero: scale 1.5 in a 1920x1080 frame.
// HEAD/BODY RULE: crown band sits on the forehead line (y -502, skull is about 51 wide there) and its tiers cover the whole skull top (skull top y -530). No gap, no float.
// BODY: tapered limbs as smooth shapes (no ring joints), gada held in a natural grip.
import React from 'react';

export const JAM = {
	fur: '#241E1A',
	furDark: '#120D0B',
	furLight: '#3E342D',
	cream: '#F1E6CB',
	creamShade: '#D6C39C',
	silver: '#EBECEF',
	silverShade: '#AEB4C0',
	saffron: '#E0871C',
	saffronDark: '#A35B0C',
	saffronLight: '#F4B455',
	gold: '#D9A93A',
	goldLight: '#F8DC85',
	goldDark: '#8A5F17',
	ruby: '#B3212E',
	emerald: '#1E8A5A',
	wood: '#8A5E2E',
	woodDark: '#5A3A1A',
	rud: '#7A5230',
	rudDark: '#3A2615',
	amber: '#E9A22A',
	pupil: '#2A1A0E',
	claw: '#EFE4C8',
	ink: '#120D0A',
	tilak: '#C0262F',
	brow: '#F7F4EC',
	stone: '#6B5B4E',
	stoneDark: '#4A3E35',
};

type P = [number, number];
export type JamOpts = {outline?: boolean; mono?: string};
type St = {ol: boolean; ink: string; mono?: string};

const cc = (st: St, c: string) => st.mono ?? c;
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: st.ink, strokeWidth: 3.5, strokeLinejoin: 'round' as const} : {stroke: 'none'});
const ln = (c: string, w: number) => ({stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

const lerpP = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const unit = (a: P, b: P): P => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const L = Math.hypot(dx, dy) || 1;
	return [dx / L, dy / L];
};
const normal = (a: P, b: P): P => {
	const u = unit(a, b);
	return [-u[1], u[0]];
};
const quadP = (p0: P, c: P, p2: P, t: number): P => [
	(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0],
	(1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1],
];

// Catmull-Rom spline through control points (smooth limb centre line).
const catmull = (pts: P[], per: number): P[] => {
	const out: P[] = [];
	for (let i = 0; i < pts.length - 1; i++) {
		const p0 = pts[Math.max(0, i - 1)];
		const p1 = pts[i];
		const p2 = pts[i + 1];
		const p3 = pts[Math.min(pts.length - 1, i + 2)];
		for (let s = 0; s < per; s++) {
			const t = s / per;
			const t2 = t * t;
			const t3 = t2 * t;
			const f = (k: number): number =>
				0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
			out.push([f(0), f(1)]);
		}
	}
	out.push(pts[pts.length - 1]);
	return out;
};

const widthAt = (widths: number[], i: number, n: number, m: number): number => {
	const u = (i / (n - 1)) * (m - 1);
	const k = Math.min(m - 2, Math.floor(u));
	const f = u - k;
	return widths[k] * (1 - f) + widths[k + 1] * f;
};

// One closed tapered shape along a smooth centre line.
const tubeD = (ctrl: P[], widths: number[]): string => {
	const pts = catmull(ctrl, 14);
	const n = pts.length;
	const L: P[] = [];
	const R: P[] = [];
	for (let i = 0; i < n; i++) {
		const w = widthAt(widths, i, n, ctrl.length) / 2;
		const nn = normal(pts[Math.max(0, i - 1)], pts[Math.min(n - 1, i + 1)]);
		L.push([pts[i][0] + nn[0] * w, pts[i][1] + nn[1] * w]);
		R.push([pts[i][0] - nn[0] * w, pts[i][1] - nn[1] * w]);
	}
	const all = [...L, ...R.reverse()];
	return 'M' + all.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';
};

// Soft shade line along the outer edge of a limb (gives volume without rings).
const shadeD = (ctrl: P[], widths: number[], outward: number): string => {
	const pts = catmull(ctrl, 14);
	const n = pts.length;
	const mid = Math.floor(n / 2);
	const n0 = normal(pts[mid - 1], pts[mid + 1]);
	const side = Math.sign(n0[0] * outward) || 1;
	const out: P[] = [];
	for (let i = 5; i < n - 5; i++) {
		const w = widthAt(widths, i, n, ctrl.length) / 2;
		const nn = normal(pts[Math.max(0, i - 1)], pts[Math.min(n - 1, i + 1)]);
		out.push([pts[i][0] + nn[0] * side * w * 0.62, pts[i][1] + nn[1] * side * w * 0.62]);
	}
	return 'M' + out.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
};

const Tube: React.FC<{ctrl: P[]; w: number[]; st: St; outward: number}> = ({ctrl, w, st, outward}) => (
	<g>
		<path d={tubeD(ctrl, w)} fill={cc(st, JAM.fur)} {...olProps(st)} />
		{!st.mono && <path d={shadeD(ctrl, w, outward)} {...ln(JAM.furDark, 7)} />}
	</g>
);

// Arm: shoulder -> bulge -> elbow -> wrist. Bulge pushed outward for a bear-like upper arm.
const armCtrl = (S: P, E: P, W: P, out: number): P[] => {
	const m = lerpP(S, E, 0.45);
	return [S, [m[0] + out * 8, m[1]], E, W];
};

// Gold armlet / wrist cuff: bar across a limb at centre c, along direction dir.
const Band: React.FC<{c: P; dir: P; w: number; st: St}> = ({c, dir, w, st}) => {
	const n: P = [-dir[1], dir[0]];
	const h = w / 2 + 5;
	return <path d={`M${c[0] + n[0] * h} ${c[1] + n[1] * h} L${c[0] - n[0] * h} ${c[1] - n[1] * h}`} {...ln(cc(st, JAM.gold), 9)} />;
};

// Paw (mitten with 4 cream claws). Centre c, dir = direction of the forearm (claws point along it).
const Paw: React.FC<{c: P; dir: P; st: St}> = ({c, dir, st}) => {
	const deg = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI - 90;
	return (
		<g transform={`translate(${c[0]} ${c[1]}) rotate(${deg})`}>
			<ellipse cx={0} cy={0} rx={19} ry={22} fill={cc(st, JAM.fur)} {...olProps(st)} />
			{!st.mono && <path d="M-10 -8 Q0 -2 10 -8" {...ln(JAM.furLight, 2.4)} />}
			{[-11, -4, 3, 10].map((x) => (
				<path key={x} d={`M${x} 18 Q${x * 1.1} 24 ${x * 1.3} 28`} {...ln(cc(st, JAM.claw), 3.6)} />
			))}
		</g>
	);
};

// Foot: wide bear plate on the ground with 4 claws.
const Foot: React.FC<{x: number; st: St}> = ({x, st}) => (
	<g>
		<ellipse cx={x} cy={-19} rx={38} ry={17} fill={cc(st, JAM.fur)} {...olProps(st)} />
		{[-22, -8, 6, 20].map((dx) => (
			<path key={dx} d={`M${x + dx} -6 Q${x + dx * 1.04} -2 ${x + dx * 1.08} 1`} {...ln(cc(st, JAM.claw), 3.6)} />
		))}
	</g>
);

// Mala bead (rudraksha): brown bead with dark ring.
const Bead: React.FC<{p: P; r: number; st: St}> = ({p, r, st}) => (
	<circle cx={p[0]} cy={p[1]} r={r} fill={cc(st, JAM.rud)} stroke={st.mono ? 'none' : JAM.rudDark} strokeWidth={1.4} />
);

// Mukut tiers: base at the forehead line (y -502), each tier narrower; the lowest tier covers the skull top.
const TIERS = [
	{bw: 54, tw: 44, yb: -502, yt: -524},
	{bw: 44, tw: 36, yb: -524, yt: -546},
	{bw: 36, tw: 28, yb: -546, yt: -568},
	{bw: 28, tw: 18, yb: -568, yt: -586},
];

// Hem line of the dhoti: slight curve from x -86 to 86.
const yHem = (x: number): number => -110 + 14 * (1 - (x / 86) * (x / 86));
const HEM_XS = Array.from({length: 29}, (_, i) => 86 - (i * 172) / 28);

export const JamFigure: React.FC<JamOpts> = ({outline = false, mono}) => {
	const st: St = {ol: outline && !mono, ink: JAM.ink, mono};
	const D = !mono; // detail layer off for the solid silhouette
	const f = (c: string) => cc(st, c);

	// Arms: viewer's left = gada arm (outward -1); viewer's right = free arm (outward +1).
	const A = {S: [-72, -372] as P, E: [-134, -304] as P, W: [-176, -246] as P};
	const B = {S: [72, -372] as P, E: [124, -300] as P, W: [132, -236] as P};
	const dirA = unit(A.E, A.W);
	const dirB = unit(B.E, B.W);
	const pawA: P = [A.W[0] + dirA[0] * 10, A.W[1] + dirA[1] * 10];
	const pawB: P = [B.W[0] + dirB[0] * 10, B.W[1] + dirB[1] * 10];
	const armW = [54, 46, 38, 28];

	// Gada: shaft from the ground to the head, held at the wrist.
	const G_BOT: P = [-192, 0];
	const G_TOP: P = [-168, -440];
	const G_HEAD: P = [-168, -462];
	const gDir = unit(G_BOT, G_TOP);

	// Legs under the dhoti.
	const legL: P[] = [[-34, -252], [-44, -124], [-48, -34]];
	const legR: P[] = [[34, -252], [44, -124], [48, -34]];
	const legW = [96, 66, 50];

	const dhoti =
		`M -80 -240 L 80 -240 C 90 -200 92 -150 86 -110 ` +
		HEM_XS.slice(1)
			.map((x) => `L ${x.toFixed(1)} ${yHem(x).toFixed(1)}`)
			.join(' ') +
		` C -92 -150 -90 -200 -80 -240 Z`;
	const hemLine = 'M ' + HEM_XS.map((x) => `${x.toFixed(1)} ${yHem(x).toFixed(1)}`).join(' L');

	const malaBeads = Array.from({length: 19}, (_, i) => quadP([-58, -392], [0, -270], [58, -392], i / 18));
	const malaGuru = quadP([-58, -392], [0, -270], [58, -392], 0.5);

	const TORSO =
		'M -60 -400 Q -104 -392 -108 -344 Q -110 -300 -90 -262 Q -76 -246 -62 -250 L 62 -250 Q 76 -246 90 -262 Q 110 -300 108 -344 Q 104 -392 60 -400 Z';

	return (
		<g>
			{/* ground shadow */}
			{D && <ellipse cx={0} cy={2} rx={170} ry={14} fill={JAM.ink} opacity={0.35} />}

			{/* back: silver mane frames the face (behind head and shoulders) */}
			<path
				d="M 0 -532 C 60 -534 98 -500 100 -452 Q 110 -420 104 -398 Q 92 -372 70 -366 Q 52 -352 36 -354 Q 16 -346 0 -350 Q -16 -346 -36 -354 Q -52 -352 -70 -366 Q -92 -372 -104 -398 Q -110 -420 -100 -452 C -98 -500 -60 -534 0 -532 Z"
				fill={f(JAM.silver)}
				{...olProps(st)}
			/>
			{D && (
				<g>
					<path d="M -72 -440 Q -88 -404 -80 -372" {...ln(JAM.silverShade, 3)} />
					<path d="M 72 -440 Q 88 -404 80 -372" {...ln(JAM.silverShade, 3)} />
				</g>
			)}

			{/* gada shaft (behind the hand) and head */}
			<path d={`M ${G_BOT[0]} ${G_BOT[1]} L ${G_TOP[0]} ${G_TOP[1]}`} {...ln(f(JAM.wood), 11)} />
			{D && <path d={`M ${G_BOT[0] + 3} ${G_BOT[1]} L ${G_TOP[0] + 3} ${G_TOP[1]}`} {...ln(JAM.woodDark, 2.5)} />}
			{[0.22, 0.8].map((t) => {
				const c = lerpP(G_BOT, G_TOP, t);
				return <Band key={t} c={c} dir={gDir} w={18} st={st} />;
			})}

			{/* legs (under the dhoti) with a shade side */}
			<Tube ctrl={legL} w={legW} st={st} outward={-1} />
			<Tube ctrl={legR} w={legW} st={st} outward={1} />
			<Foot x={-48} st={st} />
			<Foot x={48} st={st} />

			{/* arms (behind torso: shoulder tops hidden by the torso) */}
			<Tube ctrl={armCtrl(A.S, A.E, A.W, -1)} w={armW} st={st} outward={-1} />
			<Tube ctrl={armCtrl(B.S, B.E, B.W, 1)} w={armW} st={st} outward={1} />
			<Band c={lerpP(A.S, A.E, 0.72)} dir={unit(A.S, A.E)} w={46} st={st} />
			<Band c={lerpP(B.S, B.E, 0.72)} dir={unit(B.S, B.E)} w={46} st={st} />
			<Band c={[A.W[0] - dirA[0] * 18, A.W[1] - dirA[1] * 18]} dir={dirA} w={30} st={st} />
			<Band c={[B.W[0] - dirB[0] * 18, B.W[1] - dirB[1] * 18]} dir={dirB} w={30} st={st} />
			<Paw c={pawB} dir={dirB} st={st} />

			{/* torso: broad, bear body, shoulders wide, waist narrower */}
			<path d={TORSO} fill={f(JAM.fur)} {...olProps(st)} />
			{D && (
				<g>
					<path d="M -94 -320 Q -88 -296 -92 -272" {...ln(JAM.furLight, 4)} />
					<path d="M 94 -320 Q 88 -296 92 -272" {...ln(JAM.furLight, 4)} />
					<path d="M -60 -278 Q -54 -266 -58 -256" {...ln(JAM.furDark, 3)} />
					<path d="M 60 -278 Q 54 -266 58 -256" {...ln(JAM.furDark, 3)} />
				</g>
			)}
			{/* neck */}
			<path d="M -38 -416 L 38 -416 L 40 -390 L -40 -390 Z" fill={f(JAM.fur)} />

			{/* cream V-shaped chest marking (sloth bear) */}
			<path d="M -58 -396 L 58 -396 Q 60 -350 26 -300 L 0 -272 L -26 -300 Q -60 -350 -58 -396 Z" fill={f(JAM.cream)} {...olProps(st)} />
			{D && <path d="M -26 -300 L 0 -272 L 26 -300" {...ln(JAM.creamShade, 2.2)} />}

			{/* saffron dhoti: fold lines, gold dot pattern, gold hem and fringe */}
			<path d={dhoti} fill={f(JAM.saffron)} {...olProps(st)} />
			{D && (
				<g>
					<path d="M -34 -236 Q -40 -180 -36 -112" {...ln(JAM.saffronDark, 3)} />
					<path d="M 34 -236 Q 40 -180 36 -112" {...ln(JAM.saffronDark, 3)} />
					<path d="M 0 -236 L 0 -114" {...ln(JAM.saffronDark, 2)} />
					{[-206, -180, -154].map((y, row) =>
						Array.from({length: 11}, (_, i) => -60 + i * 12).map((x) => (
							<circle key={`${y}-${x}`} cx={x + (row % 2 ? 6 : 0)} cy={y} r={2.2} fill={JAM.goldLight} />
						)),
					)}
					<path d={hemLine} {...ln(JAM.gold, 7)} />
					{HEM_XS.map((x) => (
						<path key={x.toFixed(1)} d={`M ${x.toFixed(1)} ${yHem(x).toFixed(1)} L ${x.toFixed(1)} ${(yHem(x) + 10).toFixed(1)}`} {...ln(JAM.goldLight, 2)} />
					))}
				</g>
			)}

			{/* waist sash: gold, embroidered dots, ruby centre, two tassels */}
			<path d="M -80 -262 Q 0 -252 80 -262 L 84 -238 Q 0 -228 -84 -238 Z" fill={f(JAM.gold)} {...olProps(st)} />
			{D && (
				<g>
					{Array.from({length: 13}, (_, i) => -66 + i * 11).map((x) => (
						<circle key={x} cx={x} cy={-249 + (Math.abs(x) / 80) * 6} r={2} fill={JAM.goldDark} />
					))}
					<circle cx={0} cy={-245} r={6} fill={JAM.ruby} stroke={JAM.goldLight} strokeWidth={1.5} />
					{[40, 52].map((x) => (
						<g key={x}>
							<path d={`M ${x} -236 L ${x - 2} -206`} {...ln(JAM.gold, 2.6)} />
							<circle cx={x - 2} cy={-203} r={2.8} fill={JAM.goldLight} />
						</g>
					))}
				</g>
			)}

			{/* mala: rudraksha beads across the chest, gold guru bead */}
			{malaBeads.map((p, i) => (
				<Bead key={i} p={p} r={6} st={st} />
			))}
			<circle cx={malaGuru[0]} cy={malaGuru[1]} r={9} fill={f(JAM.gold)} stroke={st.mono ? 'none' : JAM.goldDark} strokeWidth={1.5} />

			{/* gada grip: paw wraps the shaft */}
			<Paw c={pawA} dir={dirA} st={st} />

			{/* gada head: round golden mace head, ridges, knobs, ruby */}
			<circle cx={G_HEAD[0]} cy={G_HEAD[1]} r={30} fill={f(JAM.gold)} {...olProps(st)} />
			{D && (
				<g>
					<path d={`M ${G_HEAD[0] - 28} ${G_HEAD[1] - 10} Q ${G_HEAD[0]} ${G_HEAD[1] - 2} ${G_HEAD[0] + 28} ${G_HEAD[1] - 10}`} {...ln(JAM.goldDark, 2.6)} />
					<path d={`M ${G_HEAD[0] - 28} ${G_HEAD[1] + 10} Q ${G_HEAD[0]} ${G_HEAD[1] + 18} ${G_HEAD[0] + 28} ${G_HEAD[1] + 10}`} {...ln(JAM.goldDark, 2.6)} />
				</g>
			)}
			{Array.from({length: 8}, (_, k) => {
				const a = (k * Math.PI) / 4;
				return <circle key={k} cx={G_HEAD[0] + Math.cos(a) * 30} cy={G_HEAD[1] + Math.sin(a) * 30} r={5} fill={f(JAM.goldLight)} {...olProps(st)} />;
			})}
			<circle cx={G_HEAD[0]} cy={G_HEAD[1]} r={6.5} fill={f(JAM.ruby)} stroke={st.mono ? 'none' : JAM.goldLight} strokeWidth={1.5} />

			{/* ears (behind skull) */}
			{[-52, 52].map((x) => (
				<g key={x}>
					<circle cx={x} cy={-486} r={15} fill={f(JAM.fur)} {...olProps(st)} />
					{D && <ellipse cx={x} cy={-486} rx={8} ry={8} fill={JAM.furLight} />}
				</g>
			))}

			{/* head: round skull */}
			<ellipse cx={0} cy={-466} rx={62} ry={64} fill={f(JAM.fur)} {...olProps(st)} />
			{D && <path d="M -58 -470 Q -56 -496 -36 -512" {...ln(JAM.furLight, 5)} />}

			{/* long silver beard from the chin */}
			<path
				d="M -26 -420 C -34 -392 -30 -366 -18 -356 C -10 -350 -4 -352 0 -356 C 4 -352 10 -350 18 -356 C 30 -366 34 -392 26 -420 Z"
				fill={f(JAM.silver)}
				{...olProps(st)}
			/>
			{D && (
				<g>
					<path d="M -10 -400 Q -8 -376 -4 -362" {...ln(JAM.silverShade, 2.2)} />
					<path d="M 10 -400 Q 8 -376 4 -362" {...ln(JAM.silverShade, 2.2)} />
				</g>
			)}

			{/* cream muzzle and black nose */}
			<ellipse cx={0} cy={-430} rx={28} ry={20} fill={f(JAM.cream)} {...olProps(st)} />
			<ellipse cx={0} cy={-443} rx={9} ry={6.5} fill={f(JAM.ink)} />
			{D && (
				<g>
					<path d="M 0 -437 L 0 -429" {...ln(JAM.ink, 2.6)} />
					<path d="M -10 -425 Q -5 -419 0 -429 Q 5 -419 10 -425" {...ln(JAM.ink, 2.6)} />
				</g>
			)}

			{/* deep amber eyes with heavy lids, white bushy brows */}
			{D &&
				[-22, 22].map((cx) => (
					<g key={cx}>
						<circle cx={cx} cy={-461} r={8} fill={JAM.amber} />
						<circle cx={cx} cy={-461} r={4} fill={JAM.pupil} />
						<circle cx={cx + 2.5} cy={-463.5} r={1.8} fill={JAM.brow} />
						<path d={`M ${cx - 10} -466 Q ${cx} -474 ${cx + 10} -466`} {...ln(JAM.ink, 2.6)} />
					</g>
				))}
			{D && (
				<g>
					<path d="M -6 -480 Q -20 -492 -38 -480" {...ln(JAM.brow, 6.5)} />
					<path d="M 6 -480 Q 20 -492 38 -480" {...ln(JAM.brow, 6.5)} />
				</g>
			)}

			{/* Vaishnava tilak: white U with red centre line, on the forehead */}
			{D && (
				<g>
					<path d="M -6 -499 L -6 -494 Q 0 -486 6 -494 L 6 -499" {...ln(JAM.brow, 2.8)} />
					<path d="M 0 -497 L 0 -489" {...ln(JAM.tilak, 2.6)} />
				</g>
			)}

			{/* mukut: 4 tiers, gold, gem rows, base on the forehead line, covers the skull top */}
			{TIERS.map((t, i) => (
				<g key={i}>
					<path d={`M ${-t.bw} ${t.yb} L ${-t.tw} ${t.yt} L ${t.tw} ${t.yt} L ${t.bw} ${t.yb} Z`} fill={f(JAM.gold)} {...olProps(st)} />
					{D && <path d={`M ${-t.bw + 4} ${t.yb - 2} L ${t.bw - 4} ${t.yb - 2}`} stroke={JAM.goldDark} strokeWidth={3.5} />}
					{D &&
						[0.35, 0.7].map((fr, j) => {
							const y = t.yb + (t.yt - t.yb) * fr;
							const xs: number[] = [];
							for (let x = -(t.bw - 10) + (j ? 4 : 0); x <= t.bw - 10; x += 8) xs.push(x);
							return xs.map((x) => <circle key={`${i}-${j}-${x}`} cx={x} cy={y} r={2} fill={JAM.goldLight} />);
						})}
				</g>
			))}
			{D && (
				<g>
					{[-36, -24, -12, 0, 12, 24, 36].map((x, i) => (
						<circle key={x} cx={x} cy={-513} r={3.4} fill={i % 2 ? JAM.emerald : JAM.ruby} stroke={JAM.goldDark} strokeWidth={1} />
					))}
					<circle cx={0} cy={-535} r={5.5} fill={JAM.ruby} stroke={JAM.goldLight} strokeWidth={1.5} />
					<circle cx={-22} cy={-535} r={3.4} fill={JAM.emerald} />
					<circle cx={22} cy={-535} r={3.4} fill={JAM.emerald} />
				</g>
			)}
			<path d="M -5 -586 L -5 -594 L 5 -594 L 5 -586 Z" fill={f(JAM.gold)} />
			<circle cx={0} cy={-600} r={8} fill={f(JAM.goldLight)} stroke={st.mono ? 'none' : JAM.goldDark} strokeWidth={1.5} />
		</g>
	);
};

// Scene: warm golden-hour backdrop, snowy peaks, rock ledge, soft rim glow. Feet at ty, figure scaled by s.
export const JamScene: React.FC<JamOpts & {w?: number; h?: number; tx?: number; ty?: number; s?: number; glow?: boolean; bg?: string}> = ({
	w = 1920,
	h = 1080,
	tx = 960,
	ty = 1010,
	s = 1.5,
	glow = true,
	bg,
	...o
}) => (
	<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
		<defs>
			<linearGradient id="jamSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#D9823A" />
				<stop offset="0.55" stopColor="#F0B05A" />
				<stop offset="1" stopColor="#F8D991" />
			</linearGradient>
			<radialGradient id="jamGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFF3C8" stopOpacity={0.75} />
				<stop offset="1" stopColor="#FFF3C8" stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={w} height={h} fill={bg ?? 'url(#jamSky)'} />
		{bg === undefined && (
			<g>
				<circle cx={960} cy={300} r={210} fill="#FFF2C4" opacity={0.8} />
				<path d="M0 560 L180 330 L330 430 L560 240 L760 400 L960 300 L1180 420 L1400 250 L1600 400 L1780 300 L1920 420 L1920 1080 L0 1080 Z" fill="#B69AB0" />
				<path d="M560 240 L520 292 L540 284 L560 300 L580 284 L600 292 Z" fill="#FFFFFF" />
				<path d="M1400 250 L1355 315 L1380 304 L1400 320 L1420 304 L1445 315 Z" fill="#FFFFFF" />
				<path d="M960 300 L925 350 L945 342 L960 356 L975 342 L995 350 Z" fill="#FFFFFF" />
				<path d="M0 700 L240 520 L420 640 L700 480 L960 640 L1220 500 L1500 650 L1740 520 L1920 640 L1920 1080 L0 1080 Z" fill="#8A6B7E" />
			</g>
		)}
		{/* rock ledge under the feet */}
		<ellipse cx={tx} cy={ty + 40} rx={600} ry={70} fill={JAM.stoneDark} />
		<ellipse cx={tx} cy={ty} rx={560} ry={60} fill={JAM.stone} />
		<g transform={`translate(${tx} ${ty}) scale(${s})`}>
			{glow && <ellipse cx={0} cy={-466} rx={230} ry={250} fill="url(#jamGlow)" />}
			<JamFigure {...o} />
		</g>
	</svg>
);
