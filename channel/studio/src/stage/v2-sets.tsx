// v2 sets (owner 2026-11-16: "the backgrounds are not good enough"). Own designs in the soft style, drawn only in the v2 film
// (SoftShotView uses them for shot.set 'sab' = Lanka court, 'riv' = sea shore camp, 'akh' = open land under the sky).
// Pilots (backgrounds only, no cast): cast/LankaCourt.tsx and cast/ShoreCamp.tsx.
// World = 1920 x 1080. Every set paints past the world edges (x -900..2820, y -400..1500), so camera pans and zoom-outs stay filled.
// Each set: far / mid / near layers, one light source, traditional design (arches, lotus, toran, diyas, shikharas, banyans),
// and one gently moving layer (lamps, sea shimmer, fire and sparks, clouds) driven by frame f. No Math.random.
import React from 'react';
import {Stars} from './fx';
import {gradeAt} from './grade';
import {mixc} from '../soft/SoftSets';

export const V2_SET_NAMES = ['sab', 'riv', 'akh', 'grv', 'home', 'void'];

const X0 = -900, X1 = 2820, Y0 = -400, Y1 = 1500;
const WW = X1 - X0;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const wrap = (v: number, m: number) => ((v % m) + m) % m;

// ---------- shared pieces ----------
const Flame: React.FC<{x: number; base: number; h: number; w: number; col: string}> = ({x, base, h, w, col}) => (
	<path d={`M${x - w} ${base} Q${x - w * 0.7} ${base - h * 0.45} ${x - w * 0.1} ${base - h} Q${x + w * 0.5} ${base - h * 0.5} ${x + w} ${base} Z`} fill={col} />
);

const Tent: React.FC<{x: number; y: number; s?: number; col?: string; gold: string}> = ({x, y, s = 1, col = '#F4E3C1', gold}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-62 0 L-62 -58 Q0 -112 62 -58 L62 0 Z" fill={col} />
		<path d="M-62 -58 Q0 -112 62 -58 L62 -48 Q0 -98 -62 -48 Z" fill={gold} opacity={0.7} />
		<path d="M-20 0 L-20 -30 Q0 -44 20 -30 L20 0 Z" fill="#5E1722" />
		{Array.from({length: 7}, (_, k) => <circle key={k} cx={-54 + k * 18} cy={-12} r={3} fill="#B3322A" />)}
		<path d="M0 -112 L0 -150" stroke="#9C6F22" strokeWidth={3} />
		<path d="M1 -150 L26 -141 L1 -132 Z" fill="#B3322A" />
		<path d="M92 0 Q98 -14 104 0 Z" fill="#FF8A2A" />
		<path d="M95 0 Q98 -8 101 0 Z" fill="#FFD25A" />
	</g>
);

type P = [number, number];
// Palm frond: curved stem with soft leaflets on both sides.
const Frond: React.FC<{p0: P; c: P; p1: P; n: number; len: number; col: string; stem: number}> = ({p0, c, p1, n, len, col, stem}) => {
	const bez = (t: number): P => [
		(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
		(1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1],
	];
	let d = '';
	for (let i = 0; i < n; i++) {
		const t = 0.22 + (0.74 * i) / Math.max(1, n - 1);
		const B = bez(t), N = bez(t + 0.01);
		const ux = N[0] - B[0], uy = N[1] - B[1];
		const ul = Math.hypot(ux, uy) || 1;
		const tx = ux / ul, ty = uy / ul;
		for (const side of [-1, 1]) {
			const nx = -ty * side, ny = tx * side;
			const L = len * (1 - 0.45 * t) * (0.88 + 0.22 * Math.abs(Math.sin(i * 2.7 + side)));
			const dx = tx * 0.6 + nx * 0.8, dy = ty * 0.6 + ny * 0.8 + 0.3;
			const dl = Math.hypot(dx, dy);
			const E: P = [B[0] + (dx / dl) * L, B[1] + (dy / dl) * L];
			const M: P = [(B[0] + E[0]) / 2, (B[1] + E[1]) / 2];
			const px = -dy / dl, py = dx / dl, w = L * 0.16;
			d += `M${B[0].toFixed(1)} ${B[1].toFixed(1)} Q${(M[0] + px * w).toFixed(1)} ${(M[1] + py * w).toFixed(1)} ${E[0].toFixed(1)} ${E[1].toFixed(1)} Q${(M[0] - px * w).toFixed(1)} ${(M[1] - py * w).toFixed(1)} ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z `;
		}
	}
	return (
		<g>
			<path d={`M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} stroke={col} strokeWidth={stem} fill="none" strokeLinecap="round" />
			<path d={d} fill={col} />
		</g>
	);
};

const Palm: React.FC<{x: number; y: number; h: number; lean: number; s?: number; col: string}> = ({x, y, h, lean, s = 1, col}) => {
	const tx = x + lean, ty = y - h;
	return (
		<g>
			<path d={`M${x} ${y} Q${x + lean * 0.2} ${y - h * 0.55} ${tx} ${ty}`} stroke={col} strokeWidth={18 * s} fill="none" strokeLinecap="round" />
			{[-170, -125, -80, -35, 10, 55, 120].map((a) => {
				const r = (a * Math.PI) / 180, L = 150 * s;
				const ex = tx + Math.cos(r) * L, ey = ty + Math.sin(r) * L * 0.6 + 50 * s;
				const cx = tx + Math.cos(r) * L * 0.5, cy = ty + Math.sin(r) * L * 0.5 - 40 * s;
				return <Frond key={a} p0={[tx, ty]} c={[cx, cy]} p1={[ex, ey]} n={6} len={80 * s} col={col} stem={6 * s} />;
			})}
		</g>
	);
};

// Lamp on a hanging chain (lotus-shaped flame). f flickers the glow.
const Lamp: React.FC<{x: number; y: number; s?: number; f: number; i: number; gold: string; goldD: string; goldL: string}> = ({x, y, s = 1, f, i, gold, goldD, goldL}) => (
	<g>
		<path d={`M${x} 150 L${x} ${y - 30 * s}`} stroke={goldD} strokeWidth={2.5} />
		<circle cx={x} cy={y} r={150 * s * (0.94 + 0.06 * Math.sin(f / 4 + i))} fill="url(#v2sLampGlow)" />
		<path d={`M${x - 26 * s} ${y} Q${x} ${y + 30 * s} ${x + 26 * s} ${y} Z`} fill={gold} stroke={goldD} strokeWidth={1.5} />
		<path d={`M${x - 30 * s} ${y} L${x + 30 * s} ${y}`} stroke={goldL} strokeWidth={4} strokeLinecap="round" />
		<path d={`M${x} ${y - 34 * s} C${x + 12 * s} ${y - 18 * s} ${x + 9 * s} ${y - 4 * s} ${x} ${y - 2 * s} C${x - 9 * s} ${y - 4 * s} ${x - 12 * s} ${y - 18 * s} ${x} ${y - 34 * s} Z`} fill="#FFE9A8" transform={`translate(0 0) scale(1 ${1 + Math.sin(f / 3.1 + i) * 0.08})`} />
		<path d={`M${x} ${y - 22 * s} C${x + 5 * s} ${y - 14 * s} ${x + 4 * s} ${y - 6 * s} ${x} ${y - 4 * s} C${x - 4 * s} ${y - 6 * s} ${x - 5 * s} ${y - 14 * s} ${x} ${y - 22 * s} Z`} fill="#FF9E3D" />
	</g>
);

// Paper-cut cloud: flat shape with a darker paper layer underneath; drifts with f and wraps across the world.
const PaperCloud: React.FC<{x: number; y: number; s: number; f: number; sp: number; top: string; shade: string}> = ({x, y, s, f, sp, top, shade}) => {
	const dx = wrap(x - X0 + 500 + f * sp, WW + 1000) + X0 - 500;
	return (
		<g transform={`translate(${dx} ${y}) scale(${s})`}>
			<ellipse cx={0} cy={14} rx={150} ry={40} fill={shade} /><circle cx={-40} cy={-16} r={52} fill={shade} /><circle cx={30} cy={-30} r={66} fill={shade} /><circle cx={92} cy={2} r={44} fill={shade} />
			<ellipse cx={0} cy={0} rx={150} ry={40} fill={top} /><circle cx={-40} cy={-30} r={52} fill={top} /><circle cx={30} cy={-44} r={66} fill={top} /><circle cx={92} cy={-18} r={44} fill={top} />
		</g>
	);
};

// Nagara temple tower (shikhara) with stepped tiers, amalaka disc, kalash and a lamp.
const Shikhara: React.FC<{x: number; y: number; h: number; w: number; col: string; lit: string}> = ({x, y, h, w, col, lit}) => {
	const top = y - h;
	return (
		<g>
			<rect x={x - w / 2} y={top + h * 0.5} width={w} height={y - top - h * 0.5} fill={col} />
			<path d={`M${x - w / 2} ${top + h * 0.5} Q${x - w * 0.18} ${top + h * 0.12} ${x} ${top} Q${x + w * 0.18} ${top + h * 0.12} ${x + w / 2} ${top + h * 0.5} Z`} fill={col} />
			<rect x={x - w * 0.72} y={top + h * 0.5 - 6} width={w * 1.44} height={12} rx={6} fill={col} />
			<rect x={x - w * 0.6} y={top + h * 0.74} width={w * 1.2} height={10} rx={5} fill={col} />
			<ellipse cx={x} cy={top - 4} rx={w * 0.16} ry={w * 0.1} fill={col} />
			<path d={`M${x} ${top - 12} L${x} ${top - 34}`} stroke={lit} strokeWidth={3} />
			<circle cx={x} cy={top - 38} r={5} fill={lit} />
			<rect x={x - 3} y={top + h * 0.66} width={6} height={10} rx={3} fill={lit} opacity={0.85} />
		</g>
	);
};

// Banyan: round crown of leaves, hanging aerial roots that sway with f.
const Banyan: React.FC<{x: number; y: number; s: number; f: number; seed: number; c1: string; c2: string; trunk: string}> = ({x, y, s, f, seed, c1, c2, trunk}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-60 0 C-46 -160 -36 -300 -24 -400 L34 -400 C46 -300 56 -160 74 0 Z" fill={trunk} />
		{[[-250, -460, 190], [-70, -560, 230], [150, -520, 200], [320, -430, 160], [-360, -380, 140], [10, -430, 190]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={i % 2 ? c2 : c1} />)}
		{[-320, -250, -180, -110, 110, 180, 250, 320].map((x2, i) => { const tx = x2 + Math.sin(f / 30 + i + seed) * 6; return <g key={i}><path d={`M${x2} -330 C${x2 + 8} -200 ${x2 - 8} -100 ${tx} -40`} fill="none" stroke={trunk} strokeWidth={6} strokeLinecap="round" /><circle cx={tx} cy={-36} r={5} fill={trunk} /></g>; })}
	</g>
);

// Toran: a marigold garland hung between posts along the top edge. Marigolds are placed on the curve; leaves between them.
const Toran: React.FC<{y: number; sag: number}> = ({y, sag}) => {
	const segs: number[] = [];
	for (let x = X0; x < X1; x += 300) segs.push(x);
	return (
		<g>
			{segs.map((x) => {
				const pt = (t: number): P => [(1 - t) ** 2 * x + 2 * (1 - t) * t * (x + 150) + t * t * (x + 300), (1 - t) ** 2 * y + 2 * (1 - t) * t * (y + 2 * sag) + t * t * y];
				let d = `M${x} ${y}`;
				for (let k = 1; k <= 20; k++) { const p = pt(k / 20); d += ` L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }
				return (
					<g key={x}>
						<path d={d} fill="none" stroke="#7A4A22" strokeWidth={3} opacity={0.8} />
						<rect x={x - 6} y={y - 16} width={12} height={34} rx={5} fill="#7A4A22" />
						{Array.from({length: 9}, (_, k) => {
							const p = pt((k + 1) / 10);
							return (
								<g key={k}>
									<ellipse cx={p[0] + (k % 2 ? 14 : -14)} cy={p[1] + 10} rx={10} ry={5} fill="#3E8A3A" transform={`rotate(${k % 2 ? 30 : -30} ${p[0]} ${p[1] + 10})`} />
									<circle cx={p[0]} cy={p[1] + 2} r={12} fill="#FF9A2A" />
									<circle cx={p[0]} cy={p[1] + 2} r={6} fill="#FFC24A" />
								</g>
							);
						})}
					</g>
				);
			})}
		</g>
	);
};

// ---------- Lanka court (sab): arches with night sky, lotus pillars, frieze, lamps, throne dais, inlaid floor, carpet ----------
const GOLD = '#E6BA4A', GOLD_D = '#9C6F22', GOLD_L = '#F7E3A0';
const HZ = 700;
const archX = (i: number) => -15 + 390 * i; // arch i spans x+45 .. x+345
const ARCH_IDX = Array.from({length: 11}, (_, i) => i - 3);
const archPath = (x: number) => {
	const l = x + 45, r = l + 300, c = (l + r) / 2;
	return `M${l} ${HZ} L${l} 330 Q${l} 290 ${l + 34} 284 Q${l + 30} 236 ${l + 78} 232 Q${l + 86} 186 ${c} 170 Q${r - 86} 186 ${r - 78} 232 Q${r - 30} 236 ${r - 34} 284 Q${r} 290 ${r} 330 L${r} ${HZ} Z`;
};
const TOWERS = Array.from({length: 40}, (_, i) => ({x: X0 + i * 88 + rnd(i) * 30, h: 110 + rnd(i + 5) * 120, w: 46 + rnd(i + 9) * 34}));
const LSTARS = Array.from({length: 120}, (_, i) => ({x: X0 + rnd(i + 3) * WW, y: 190 + rnd(i + 17) * 330, r: 0.8 + rnd(i + 23) * 1.8, o: 0.3 + rnd(i + 31) * 0.7}));
const MOTES = Array.from({length: 120}, (_, i) => ({x: X0 + rnd(i + 41) * WW, y: 140 + rnd(i + 59) * 760, r: 1 + rnd(i + 61) * 2.6, o: 0.15 + rnd(i + 67) * 0.5}));

const LankaSet: React.FC<{f: number; dim: number}> = ({f, dim}) => {
	// dim 0.25 (no night) .. 1 (full night). L = how far the palette moves toward a lighter dusk; the pilot palette is the night.
	const L = 0.5 * clamp01(1 - dim);
	const skyTop = mixc('#10122E', '#6A6AB0', L), skyMid = mixc('#2A2A5E', '#C07A9A', L), skyLow = mixc('#7A4460', '#F0A070', L), skyHz = mixc('#D47A45', '#FFD08A', L);
	const wallTop = mixc('#2A1028', '#6A3A4A', L), wallBot = mixc('#5A1F36', '#8A4A55', L);
	const floorTop = mixc('#5E2A3C', '#8A4A50', L), floorBot = mixc('#1F0E20', '#4A2634', L);
	const carpet = mixc('#8E2B2B', '#B04A40', L);
	return (
		<g>
			<defs>
				<linearGradient id="v2sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wallTop} /><stop offset="1" stopColor={wallBot} /></linearGradient>
				<linearGradient id="v2sSkyCourt" gradientUnits="userSpaceOnUse" x1="0" y1={Y0} x2="0" y2={HZ}>
					<stop offset="0" stopColor={skyTop} /><stop offset="0.5" stopColor={skyMid} /><stop offset="0.8" stopColor={skyLow} /><stop offset="1" stopColor={skyHz} />
				</linearGradient>
				<linearGradient id="v2sFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floorTop} /><stop offset="1" stopColor={floorBot} /></linearGradient>
				<linearGradient id="v2sPillar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8A5E20" /><stop offset="0.35" stopColor="#E9C25A" /><stop offset="1" stopColor="#7A5018" /></linearGradient>
				<radialGradient id="v2sLampGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.6} /><stop offset="0.5" stopColor="#F2A65A" stopOpacity={0.16} /><stop offset="1" stopColor="#F2A65A" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sThroneGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.5} /><stop offset="1" stopColor="#FFD98A" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sVig" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1000}><stop offset="0.6" stopColor="#0A0410" stopOpacity={0} /><stop offset="1" stopColor="#0A0410" stopOpacity={0.7} /></radialGradient>
				<clipPath id="v2sArches">{ARCH_IDX.map((i) => <path key={i} d={archPath(archX(i))} />)}</clipPath>
				<mask id="v2sMoonMask"><rect x={X0} y={Y0} width={WW} height={1500} fill="#fff" /><circle cx={590} cy={290} r={42} fill="#000" /></mask>
				<clipPath id="v2sFloorClip"><rect x={X0} y={HZ} width={WW} height={Y1 - HZ} /></clipPath>
			</defs>

			{/* FAR: wall between the arches, sky + stars + moon + Lanka towers through the arches */}
			<rect x={X0} y={Y0} width={WW} height={HZ - Y0} fill="url(#v2sWall)" />
			<g clipPath="url(#v2sArches)">
				<rect x={X0} y={Y0} width={WW} height={HZ - Y0} fill="url(#v2sSkyCourt)" />
				{LSTARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF3D6" opacity={s.o * (0.7 + 0.3 * Math.sin(f / 12 + i))} />)}
				<g mask="url(#v2sMoonMask)"><circle cx={570} cy={300} r={46} fill="#FBEFC8" /></g>
				{TOWERS.map((t, i) => (
					<g key={i} fill={mixc('#3A2752', '#7A4A6A', L)}>
						<rect x={t.x} y={HZ - t.h} width={t.w} height={t.h} />
						<path d={`M${t.x - 6} ${HZ - t.h} L${t.x + t.w / 2} ${HZ - t.h - 46} L${t.x + t.w + 6} ${HZ - t.h} Z`} />
						<circle cx={t.x + t.w / 2} cy={HZ - t.h - 50} r={5} fill={GOLD} />
						{[0.3, 0.6].map((k) => <rect key={k} x={t.x + t.w / 2 - 4} y={HZ - t.h * k - 14} width={8} height={12} rx={4} fill="#FFC56B" opacity={0.85} />)}
					</g>
				))}
				<rect x={X0} y={HZ - 80} width={WW} height={80} fill="#D47A45" opacity={0.25} />
			</g>
			{ARCH_IDX.map((i) => <path key={i} d={archPath(archX(i))} fill="none" stroke={GOLD} strokeWidth={6} />)}
			{ARCH_IDX.map((i) => <path key={`d${i}`} d={archPath(archX(i))} fill="none" stroke={GOLD_L} strokeWidth={3} strokeDasharray="1 16" strokeLinecap="round" opacity={0.7} transform={`translate(${(archX(i) + 195) * 0.06} 28) scale(0.94 0.96)`} />)}

			{/* MID: frieze, pillars, lamps */}
			<rect x={X0} y={96} width={WW} height={66} fill="#3A1430" />
			<rect x={X0} y={96} width={WW} height={8} fill={GOLD} />
			<rect x={X0} y={154} width={WW} height={8} fill={GOLD} />
			{Array.from({length: 66}, (_, i) => X0 + 30 + i * 60).map((x) => (
				<g key={x}>
					<path d={`M${x - 16} 148 Q${x - 14} 118 ${x} 108 Q${x + 14} 118 ${x + 16} 148 Z`} fill={GOLD} opacity={0.9} />
					<circle cx={x} cy={136} r={5} fill="#B3322A" />
					<circle cx={x + 30} cy={129} r={3} fill={GOLD_L} />
				</g>
			))}
			{Array.from({length: 10}, (_, k) => k - 3).map((k) => {
				const x = 360 + 390 * k;
				return (
					<g key={k}>
						<rect x={x - 24} y={250} width={48} height={HZ - 250} fill="url(#v2sPillar)" />
						{[330, 430, 530, 630].map((y) => (
							<g key={y}>
								<rect x={x - 28} y={y} width={56} height={16} rx={4} fill={GOLD} />
								{[-18, -9, 0, 9, 18].map((d) => <circle key={d} cx={x + d} cy={y + 8} r={2} fill={GOLD_L} />)}
							</g>
						))}
						{[-2, -1, 0, 1, 2].map((j) => <path key={j} d={`M${x + j * 15 - 11} 252 Q${x + j * 20} ${212 + Math.abs(j) * 6} ${x + j * 15 + 11} 252 Z`} fill={j % 2 ? GOLD : GOLD_L} stroke={GOLD_D} strokeWidth={1.5} />)}
						<rect x={x - 40} y={196} width={80} height={18} rx={5} fill={GOLD} />
						<path d={`M${x - 34} ${HZ} L${x - 28} ${HZ - 26} L${x + 28} ${HZ - 26} L${x + 34} ${HZ} Z`} fill={GOLD_D} />
					</g>
				);
			})}
			{ARCH_IDX.filter((i) => i !== 3).map((i) => <Lamp key={i} x={archX(i) + 195} y={360 + (i % 2) * 24} f={f} i={i} gold={GOLD} goldD={GOLD_D} goldL={GOLD_L} />)}

			{/* floor: inlay lines, lamp pools, carpet, dais and throne */}
			<rect x={X0} y={HZ} width={WW} height={Y1 - HZ} fill="url(#v2sFloor)" />
			<g clipPath="url(#v2sFloorClip)">
				{Array.from({length: 30}, (_, i) => -1800 + i * 180).map((x) => <path key={x} d={`M960 ${HZ - 240} L${x + 960} ${Y1}`} stroke={GOLD} strokeWidth={1.4} opacity={0.2} />)}
			</g>
			{[712, 732, 762, 806, 868, 954, 1050, 1160, 1290, 1440].map((y) => <path key={y} d={`M${X0} ${y} L${X1} ${y}`} stroke={GOLD} strokeWidth={1.4} opacity={0.2} />)}
			{ARCH_IDX.filter((i) => i !== 3).map((i) => <ellipse key={i} cx={archX(i) + 195} cy={790} rx={230} ry={46} fill="#FFC56B" opacity={0.13} />)}
			<path d="M18 1300 L887 1300 L1440 800 L1250 800 Z" fill={carpet} />
			<path d="M18 1300 L1250 800 M887 1300 L1440 800" stroke={GOLD} strokeWidth={5} />
			<circle cx={1350} cy={470} r={300} fill="url(#v2sThroneGlow)" />
			{[0, 1, 2].map((i) => <path key={i} d={`M${1140 - i * 40} ${800 - (2 - i) * 30 + 30} L${1560 + i * 40} ${800 - (2 - i) * 30 + 30} L${1552 + i * 40} ${800 - (2 - i) * 30} L${1148 - i * 40} ${800 - (2 - i) * 30} Z`} fill={i % 2 ? '#B8862E' : GOLD} stroke={GOLD_D} strokeWidth={2} />)}
			<path d="M1196 742 C1180 520 1260 350 1350 320 C1440 350 1520 520 1504 742 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={4} />
			<path d="M1226 742 C1214 540 1280 400 1350 372 C1420 400 1486 540 1474 742 Z" fill={mixc('#5B1E3C', '#7A3A50', L)} />
			{Array.from({length: 17}, (_, i) => {
				const a = Math.PI + (i / 16) * Math.PI;
				return <circle key={i} cx={1350 + Math.cos(a) * 138} cy={560 + Math.sin(a) * 214} r={i % 2 ? 4 : 6.5} fill={i % 2 ? GOLD_L : '#B3322A'} />;
			})}
			<circle cx={1350} cy={300} r={34} fill={GOLD_L} stroke={GOLD_D} strokeWidth={3} />
			{Array.from({length: 12}, (_, i) => (i * Math.PI) / 6).map((a) => <path key={a} d={`M${1350 + Math.cos(a) * 40} ${300 + Math.sin(a) * 40} L${1350 + Math.cos(a) * 58} ${300 + Math.sin(a) * 58}`} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />)}
			<rect x={1236} y={690} width={228} height={54} rx={10} fill={carpet} stroke={GOLD} strokeWidth={4} />
			{[1206, 1494].map((x) => <g key={x}><rect x={x - 14} y={610} width={28} height={134} rx={8} fill={GOLD} stroke={GOLD_D} strokeWidth={2} /><circle cx={x} cy={600} r={17} fill={GOLD_L} stroke={GOLD_D} strokeWidth={2} /></g>)}
			{Array.from({length: 14}, (_, i) => i / 13).map((t) => <circle key={t} cx={600 + 660 * t + 26} cy={1066 - 258 * t} r={3.4 - t * 1.6} fill={GOLD_L} />)}
			{/* side rows of lamps on the floor (diyas) */}
			{[-1200, 2160].map((x) => <g key={x}><ellipse cx={x} cy={1010} rx={70} ry={16} fill="#d9a020" /><Lamp x={x} y={1004} f={f} i={x} gold={GOLD} goldD={GOLD_D} goldL={GOLD_L} /></g>)}

			{/* NEAR: scalloped canopy along the top, dust in lamp light, vignette */}
			{Array.from({length: 30}, (_, i) => X0 + i * 128).map((x, i) => (
				<g key={x}>
					<path d={`M${x} 0 L${x + 128} 0 L${x + 128} 34 Q${x + 64} 104 ${x} 34 Z`} fill={i % 2 ? '#7A1F2A' : '#5E1722'} />
					<path d={`M${x} 34 Q${x + 64} 104 ${x + 128} 34`} fill="none" stroke={GOLD} strokeWidth={4} />
					<path d={`M${x + 64} 70 L${x + 64} 96`} stroke={GOLD} strokeWidth={3} />
					<circle cx={x + 64} cy={102} r={6} fill={GOLD_L} />
				</g>
			))}
			{MOTES.map((m, i) => <circle key={i} cx={m.x + Math.sin(f / 45 + i) * 8} cy={140 + wrap(m.y - 140 - f * 0.28, 760)} r={m.r} fill="#FFE2A6" opacity={m.o * 0.7} />)}
			<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sVig)" />
		</g>
	);
};

// ---------- Sea shore camp (riv): sea, moon or dawn sun, far island city, sand, tents, palms, fire ----------
const RIV_HZ = 600, SHORE = 690, FX = 960, FY = 905;
const RSTARS = Array.from({length: 150}, (_, i) => ({x: X0 + rnd(i + 2) * WW, y: 20 + rnd(i + 9) * 400, r: 0.8 + rnd(i + 13) * 1.8, o: 0.3 + rnd(i + 19) * 0.7}));
const MOON_PATH = Array.from({length: 12}, (_, i) => ({y: RIV_HZ + 8 + i * 7, w: 90 - i * 6 + rnd(i + 90) * 24, dx: (rnd(i + 97) - 0.5) * 16}));
const SPARKS = Array.from({length: 50}, (_, i) => ({x: FX + (rnd(i + 130) - 0.5) * 260, base: rnd(i + 140), r: 1 + rnd(i + 150) * 2.2, o: 0.4 + rnd(i + 160) * 0.6}));

const ShoreSet: React.FC<{f: number; g: number; dawn: number}> = ({f, g, dawn}) => {
	// dk: 0 = night (pilot palette), 1 = dawn/day. Follows the dawn flag and the grade g (g 3 and lower = dawn colours).
	const dk = clamp01(Math.max(dawn, (3.5 - g) / 1.5));
	const skyTop = mixc('#0C0E26', '#5A5A9A', dk), skyMid = mixc('#222452', '#C57A9A', dk), skyLow = mixc('#6E3D5E', '#F09A7A', dk), skyHz = mixc('#D47A45', '#FFD9A0', dk);
	const seaTop = mixc('#4A4A88', '#8A7AB0', dk), seaBot = mixc('#191A40', '#3A3A6A', dk);
	const sandTop = mixc('#8A6A4A', '#D09A70', dk), sandBot = mixc('#3A2232', '#7A4A50', dk);
	const bank = mixc('#4A2E4E', '#9A6A7A', dk), palm = mixc('#1A0F2A', '#2A1A3A', dk);
	const moonCol = mixc('#FFF6DA', '#FFC890', dk);
	const island = mixc('#2B1E3E', '#5A3A50', dk);
	return (
		<g>
			<defs>
				<linearGradient id="v2sRivSky" gradientUnits="userSpaceOnUse" x1="0" y1={Y0} x2="0" y2={RIV_HZ}>
					<stop offset="0" stopColor={skyTop} /><stop offset="0.5" stopColor={skyMid} /><stop offset="0.84" stopColor={skyLow} /><stop offset="1" stopColor={skyHz} />
				</linearGradient>
				<linearGradient id="v2sRivSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={seaTop} /><stop offset="1" stopColor={seaBot} /></linearGradient>
				<linearGradient id="v2sRivSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sandTop} /><stop offset="1" stopColor={sandBot} /></linearGradient>
				<radialGradient id="v2sRivMoon" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF6DA" stopOpacity={0.55} /><stop offset="0.45" stopColor="#FFE9B0" stopOpacity={0.14} /><stop offset="1" stopColor="#FFE9B0" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sRivFire" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFB347" stopOpacity={0.75} /><stop offset="0.45" stopColor="#F2703A" stopOpacity={0.24} /><stop offset="1" stopColor="#F2703A" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sRivGround" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFB35C" stopOpacity={0.3} /><stop offset="1" stopColor="#FFB35C" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sRivSun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFE7A8" stopOpacity={0.7} /><stop offset="1" stopColor="#FFE7A8" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sRivVig" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1000}><stop offset="0.6" stopColor="#0A0410" stopOpacity={0} /><stop offset="1" stopColor="#0A0410" stopOpacity={0.7} /></radialGradient>
			</defs>

			{/* FAR: sky, stars and moon (night) or sunrise glow (dawn), sea, moon path, golden island city */}
			<rect x={X0} y={Y0} width={WW} height={RIV_HZ - Y0} fill="url(#v2sRivSky)" />
			{RSTARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF3D6" opacity={s.o * (1 - dk) * (0.7 + 0.3 * Math.sin(f / 15 + i))} />)}
			<g opacity={1 - dk}><circle cx={1500} cy={230} r={260} fill="url(#v2sRivMoon)" /><circle cx={1500} cy={230} r={56} fill="#FBEFC8" /></g>
			<g opacity={dk}><circle cx={FX} cy={RIV_HZ - 10} r={260} fill="url(#v2sRivSun)" /><circle cx={FX} cy={RIV_HZ - 10} r={70} fill="#FFF0C0" /></g>
			<rect x={X0} y={RIV_HZ} width={WW} height={SHORE - RIV_HZ + 400} fill="url(#v2sRivSea)" />
			{MOON_PATH.map((m, i) => <path key={i} d={`M${1500 - m.w / 2 + m.dx} ${m.y} L${1500 + m.w / 2 + m.dx} ${m.y}`} stroke={moonCol} strokeWidth={4} strokeLinecap="round" opacity={(0.95 - i * 0.05) * (1 - dk * 0.5) * (0.75 + 0.25 * Math.sin(f / 9 + i))} />)}
			{/* a second, smaller band of light on the sea, at the sunrise position (dawn only) */}
			{dk > 0.01 && Array.from({length: 8}, (_, i) => <path key={i} d={`M${FX - 60 + (i % 2) * 20} ${RIV_HZ + 30 + i * 9} L${FX + 60 - (i % 3) * 14} ${RIV_HZ + 30 + i * 9}`} stroke="#FFD9A0" strokeWidth={3} strokeLinecap="round" opacity={dk * 0.5 * (0.6 + 0.4 * Math.sin(f / 10 + i))} />)}
			<ellipse cx={470} cy={RIV_HZ + 6} rx={150} ry={10} fill={island} />
			<ellipse cx={470} cy={RIV_HZ + 2} rx={60} ry={34} fill="url(#v2sRivGround)" opacity={0.9} />
			{[[360, 40], [392, 58], [424, 34], [456, 70], [490, 46], [522, 62], [556, 36], [585, 50]].map(([x, h], i) => (
				<g key={i}>
					<rect x={x} y={RIV_HZ - h} width={16} height={h} fill={island} />
					<path d={`M${x - 2} ${RIV_HZ - h} L${x + 8} ${RIV_HZ - h - 14} L${x + 18} ${RIV_HZ - h} Z`} fill={island} />
					<rect x={x + 6} y={RIV_HZ - h + 10} width={4} height={6} fill="#FFC56B" />
				</g>
			))}
			<rect x={462} y={RIV_HZ - 86} width={16} height={86} fill={mixc('#4A3278', '#7A4A6A', dk)} />
			<circle cx={470} cy={RIV_HZ - 92} r={9} fill={GOLD} />

			{/* sandy shore with a curved edge, and the far sand bank */}
			<path d={`M${X0} ${SHORE + 8} Q480 ${SHORE - 46} 960 ${SHORE - 14} T${X1} ${SHORE - 30} L${X1} ${Y1} L${X0} ${Y1} Z`} fill="url(#v2sRivSand)" />
			<path d={`M${X0} 712 Q480 650 960 672 T${X1} 656 L${X1} 760 L${X0} 760 Z`} fill={bank} />
			<g opacity={0.8}>
				{[[-200, 0.36], [70, 0.36], [640, 0.34], [1190, 0.34], [1880, 0.36], [2300, 0.36]].map(([x, s], i) => <Tent key={i} x={x as number} y={650} s={s as number} col={i % 2 ? '#EAD2A6' : '#F4E3C1'} gold={GOLD} />)}
			</g>
			{[[-200, 652], [360, 652], [1010, 646], [1480, 648], [1760, 656], [2150, 650]].map(([x, y], i) => {
				const k = 1 + 0.08 * Math.sin(f / 3 + i);
				return (
					<g key={`cf${i}`}>
						<circle cx={x} cy={y - 6} r={34} fill="#FF9A4A" opacity={0.12} />
						<Flame x={x} base={y} h={26 * k} w={9} col="#FF8A2A" />
						<Flame x={x} base={y} h={16 * k} w={5} col="#FFD25A" />
					</g>
				);
			})}

			{/* MID: camp tents with dot work and flags, palms, the dark frond corner at the top-right */}
			<Tent x={-120} y={672} s={0.7} gold={GOLD} />
			<Tent x={230} y={672} s={0.7} gold={GOLD} />
			<Tent x={420} y={664} s={0.62} col="#EAD2A6" gold={GOLD} />
			<Tent x={1330} y={668} s={0.66} gold={GOLD} />
			<Tent x={1590} y={664} s={0.62} col="#EAD2A6" gold={GOLD} />
			<Tent x={1690} y={676} s={0.8} gold={GOLD} />
			<Tent x={2050} y={672} s={0.7} gold={GOLD} />
			<Palm x={-300} y={800} h={400} lean={50} col={palm} />
			<Palm x={150} y={770} h={420} lean={70} col={palm} />
			<Palm x={1040} y={676} h={150} lean={-18} s={0.4} col={palm} />
			<Palm x={1790} y={760} h={380} lean={-60} s={0.9} col={palm} />
			<Palm x={2250} y={780} h={400} lean={-50} col={palm} />

			{/* centre: camp-fire (moving flames, rising sparks) and its light on the sand */}
			<circle cx={FX} cy={FY - 40} r={470} fill="url(#v2sRivFire)" />
			<ellipse cx={FX} cy={FY + 10} rx={330} ry={90} fill="url(#v2sRivGround)" />
			<rect x={800} y={FY - 14} width={320} height={28} rx={14} fill="#4A2415" transform={`rotate(-9 ${FX} ${FY})`} />
			<rect x={800} y={FY - 10} width={320} height={26} rx={13} fill="#6B3420" transform={`rotate(8 ${FX} ${FY})`} />
			<ellipse cx={FX} cy={FY + 4} rx={150} ry={16} fill="#FF7A2A" opacity={0.6} />
			{[
				{x: FX - 56, h: 110, w: 34, c: '#B3322A'}, {x: FX + 58, h: 120, w: 36, c: '#B3322A'}, {x: FX, h: 200, w: 58, c: '#B3322A'},
				{x: FX - 56, h: 80, w: 24, c: '#FF8A2A'}, {x: FX + 58, h: 90, w: 26, c: '#FF8A2A'}, {x: FX, h: 150, w: 40, c: '#FF8A2A'},
				{x: FX, h: 110, w: 26, c: '#FFD25A'}, {x: FX - 22, h: 70, w: 14, c: '#FFF3B0'}, {x: FX + 24, h: 60, w: 12, c: '#FFF3B0'},
			].map((fl, j) => <Flame key={j} x={fl.x} base={FY - 6} h={fl.h * (1 + 0.07 * Math.sin(f / 3.2 + j * 1.7))} w={fl.w} col={fl.c} />)}
			{SPARKS.map((p, i) => {
				const pr = wrap(p.base + f * 0.012, 1);
				return <circle key={i} cx={p.x + Math.sin(f / 20 + i) * 6} cy={860 - pr * 300} r={p.r} fill="#FFD27A" opacity={p.o * 0.8 * (1 - pr)} />;
			})}

			{/* NEAR: sand dot work, rocks, the lower palm fronds, vignette */}
			{Array.from({length: 9}, (_, i) => <circle key={i} cx={760 + i * 36} cy={1020 + (i % 2) * 14} r={3} fill="#FFD27A" opacity={0.35} />)}
			<ellipse cx={130} cy={1010} rx={140} ry={44} fill="#1E1228" />
			<ellipse cx={210} cy={1042} rx={80} ry={28} fill="#2A1A30" />
			<ellipse cx={1820} cy={1030} rx={120} ry={38} fill="#1E1228" />
			<ellipse cx={-300} cy={1040} rx={160} ry={50} fill="#1E1228" />
			<ellipse cx={2240} cy={1050} rx={140} ry={44} fill="#2A1A30" />
			<Frond p0={[1930, -20]} c={[1800, 40]} p1={[1640, 10]} n={6} len={78} col="#120A1E" stem={8} />
			<Frond p0={[1930, -20]} c={[1830, 130]} p1={[1700, 230]} n={7} len={92} col="#120A1E" stem={7} />
			<Frond p0={[1930, -20]} c={[1900, 150]} p1={[1880, 300]} n={7} len={86} col="#120A1E" stem={6} />
			<Frond p0={[-10, -20]} c={[120, 40]} p1={[280, 10]} n={6} len={78} col="#120A1E" stem={8} />
			<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sRivVig)" />
		</g>
	);
};

// ---------- Open land (akh): big sky, paper-cut clouds, layered hills, shikharas, river glint, banyans, marigold toran, grass ----------
const AK_TEMPLES = Array.from({length: 10}, (_, i) => ({x: X0 + 120 + i * 330 + rnd(i + 210) * 120, h: 175 + rnd(i + 220) * 105, w: 82 + rnd(i + 230) * 36}));
const AK_TUFTS = Array.from({length: 90}, (_, i) => ({x: X0 + rnd(i + 300) * WW, y: 820 + rnd(i + 310) * 260, s: 0.6 + rnd(i + 320) * 0.9, flower: rnd(i + 330) > 0.7}));
const AK_CLOUDS = [
	{x: 160, y: 190, s: 1.1, sp: 0.25}, {x: 900, y: 140, s: 0.8, sp: 0.18}, {x: 1500, y: 260, s: 1.0, sp: 0.3},
	{x: -600, y: 330, s: 0.9, sp: 0.22}, {x: 2200, y: 300, s: 0.95, sp: 0.2}, {x: 700, y: 400, s: 0.7, sp: 0.16},
];

const OpenLandSet: React.FC<{f: number; g: number; nite: number; light: number}> = ({f, g, nite, light}) => {
	const k = gradeAt(g);
	const dark = Math.min(1, Math.max(0, (g - 4.5) / 2) + nite * 0.35);
	const sky = [mixc(k.top, '#1c1a40', nite * 0.12), mixc(k.mid, '#1c1a40', nite * 0.12), mixc(k.bot, '#1c1a40', nite * 0.12)];
	const farHill = mixc(mixc(k.hill, '#B8A0C8', 0.35), '#2a2450', dark);
	const midHill = mixc(mixc(k.hill, '#3A8A7A', 0.4), '#1E3A48', dark);
	const water = mixc(mixc('#3E86B0', sky[2], 0.12), '#1A2550', dark * 0.5);
	const trunk = mixc('#7A5444', '#3A2430', dark);
	const cloudTop = mixc('#FFF6E8', sky[1], 0.25 + dark * 0.4), cloudShade = mixc(sky[2], '#FFFFFF', 0.25 + 0.2 * (1 - dark));
	const grassA = mixc('#4FB858', '#24523E', dark), grassB = mixc('#3A9A4C', '#1E4238', dark);
	const templeLit = '#FFD98A';
	const ridge = (base: number, amp: number, ph: number) => {
		let d = `M${X0} ${Y1} L${X0} ${base + Math.sin(X0 / 260 + ph) * amp}`;
		for (let x = X0; x <= X1; x += 60) d += ` L${x} ${(base + Math.sin(x / 260 + ph) * amp + Math.sin(x / 90 + ph * 2) * amp * 0.3).toFixed(1)}`;
		return d + ` L${X1} ${Y1} Z`;
	};
	return (
		<g>
			<defs>
				<linearGradient id="v2sAkSky" gradientUnits="userSpaceOnUse" x1="0" y1={Y0} x2="0" y2="700">
					<stop offset="0" stopColor={sky[0]} /><stop offset="0.55" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} />
				</linearGradient>
				<linearGradient id="v2sAkGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={grassA} /><stop offset="1" stopColor={grassB} /></linearGradient>
				<linearGradient id="v2sAkWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={water} /><stop offset="1" stopColor={mixc(water, '#0E1430', 0.4)} /></linearGradient>
				<radialGradient id="v2sAkHalo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff3c4" stopOpacity={0.5 * light} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sAkVig" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1000}><stop offset="0.6" stopColor="#0A0410" stopOpacity={0} /><stop offset="1" stopColor="#0A0410" stopOpacity={0.6} /></radialGradient>
			</defs>

			{/* FAR: sky, stars at dusk, sun or moon glow */}
			<rect x={X0} y={Y0} width={WW} height={1100} fill="url(#v2sAkSky)" />
			{g > 4.6 && <g opacity={Math.min(1, g - 4.6)}><Stars n={60} /></g>}
			<circle cx={960} cy={k.sunY} r={330} fill={k.sun} opacity={0.35 * light} /><circle cx={960} cy={k.sunY} r={80} fill={k.sun} />

			{/* paper-cut clouds, far layer */}
			{AK_CLOUDS.map((c, i) => <PaperCloud key={i} x={c.x} y={c.y} s={c.s} f={f} sp={c.sp} top={cloudTop} shade={cloudShade} />)}

			{/* far ridge with temple towers */}
			<path d={ridge(560, 34, 0.4)} fill={farHill} />
			{AK_TEMPLES.map((t, i) => <Shikhara key={i} x={t.x} y={600} h={t.h} w={t.w} col={mixc('#D8A08A', '#3A2452', dark * 0.85)} lit={templeLit} />)}

			{/* middle ridge and river glint (shimmer) */}
			<path d={ridge(650, 30, 1.7)} fill={midHill} />
			<path d={`M${X0} 690 ${Array.from({length: 58}, (_, i) => `L${X0 + i * 60} ${(690 + Math.sin((X0 + i * 60) / 220) * 8).toFixed(1)}`).join(' ')} ${Array.from({length: 58}, (_, i) => `L${X1 - i * 60} ${(784 + Math.sin((X1 - i * 60) / 220 + 1) * 8).toFixed(1)}`).join(' ')} Z`} fill="url(#v2sAkWater)" />
			{Array.from({length: 34}, (_, i) => {
				const x = X0 + rnd(i + 400) * WW, y = 698 + rnd(i + 410) * 80;
				return <path key={i} d={`M${x.toFixed(0)} ${y.toFixed(0)} q${(40 + rnd(i + 420) * 60).toFixed(0)} -5 ${(80 + rnd(i + 430) * 60).toFixed(0)} 0`} fill="none" stroke="#E8F4FF" strokeWidth={3} strokeLinecap="round" opacity={0.25 + 0.25 * Math.abs(Math.sin((f + i * 13) / 18))} />;
			})}
			{/* soft shimmer: pale light bands drifting along the river */}
			{Array.from({length: 5}, (_, i) => <ellipse key={`sh${i}`} cx={X0 + wrap(i * 800 + f * 3, WW)} cy={728 + i * 12} rx={180} ry={8} fill="#E8F4FF" opacity={0.12 + 0.08 * Math.sin(f / 14 + i)} />)}

			{/* banyan trees on the mid ground, standing at the river bank */}
			{[-260, 230, 1690, 2180].map((x, i) => <Banyan key={x} x={x} y={770} s={0.62 + (i % 2) * 0.1} f={f} seed={i} c1={mixc('#3E9A6A', '#22484A', dark * 0.8)} c2={mixc('#4AAA78', '#2A5A56', dark * 0.8)} trunk={trunk} />)}

			{/* ground band where the army stands: grass, flowers, tufts */}
			<rect x={X0} y={790} width={WW} height={Y1 - 790} fill="url(#v2sAkGrass)" />
			<path d={ridge(800, 10, 2.9)} fill={grassB} opacity={0.55} />
			{AK_TUFTS.map((t, i) => (
				<g key={i} transform={`translate(${t.x.toFixed(0)} ${t.y.toFixed(0)}) scale(${t.s.toFixed(2)})`}>
					<path d="M-10 0 Q-6 -16 -2 0 M0 0 Q4 -20 8 0 M8 0 Q12 -12 16 0" fill="none" stroke={grassB} strokeWidth={3} strokeLinecap="round" />
					{t.flower && <circle cx={4} cy={-22} r={4} fill={i % 2 ? '#FFB04A' : '#FF7A3A'} />}
				</g>
			))}

			{/* marigold toran along the top edge */}
			<Toran y={-30} sag={70} />

			{/* NEAR: vignette */}
			<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sAkVig)" />
		</g>
	);
};

// ---------- Cold grove (grv): huge banyan, fog bands, stone fire altar (glow and flames follow `light`), pillar ruins, fireflies and embers ----------
const GR_STARS = Array.from({length: 90}, (_, i) => ({x: X0 + rnd(i + 600) * WW, y: Y0 + 60 + rnd(i + 610) * 560, r: 0.8 + rnd(i + 620) * 1.6, o: 0.25 + rnd(i + 630) * 0.5}));
const GR_EMB = Array.from({length: 26}, (_, i) => ({x: (rnd(i + 540) - 0.5) * 200, b: rnd(i + 550), r: 1.4 + rnd(i + 560) * 2.2, sw: (rnd(i + 570) - 0.5) * 60}));
const GR_FLIES = Array.from({length: 22}, (_, i) => ({x: X0 + 200 + rnd(i + 900) * (WW - 400), y: 560 + rnd(i + 910) * 300, r: 2 + rnd(i + 920) * 1.4}));
const GR_FOG = [{y: 560, s: 1.2, a: 0.26, ph: 0, per: 90}, {y: 700, s: 1.0, a: 0.3, ph: 2, per: 110}, {y: 820, s: 1.5, a: 0.2, ph: 4, per: 130}];

// Carved stone pillar with a lotus capital; optional broken top and a yaksha carving in the shaft.
const RuinPillar: React.FC<{x: number; base: number; h: number; broken?: boolean; yaksha?: boolean; col: string; lit: string}> = ({x, base, h, broken = false, yaksha = false, col, lit}) => {
	const top = base - h;
	return (
		<g>
			<rect x={x - 26} y={top + 60} width={52} height={h - 60} fill={col} />
			<rect x={x - 26} y={top + 60} width={12} height={h - 60} fill={lit} opacity={0.3} />
			<rect x={x - 38} y={base - 34} width={76} height={34} rx={6} fill={col} />
			{broken ? (
				<path d={`M${x - 26} ${top + 60} L${x - 14} ${top + 30} L${x + 2} ${top + 46} L${x + 18} ${top + 14} L${x + 26} ${top + 60} Z`} fill={col} />
			) : (
				<>
					<path d={`M${x - 46} ${top + 60} Q${x - 40} ${top + 24} ${x} ${top + 10} Q${x + 40} ${top + 24} ${x + 46} ${top + 60} Z`} fill={col} />
					{[-22, 0, 22].map((d) => <path key={d} d={`M${x + d - 12} ${top + 56} Q${x + d} ${top + 36} ${x + d + 12} ${top + 56} Z`} fill={lit} opacity={0.35} />)}
				</>
			)}
			{yaksha && <><circle cx={x} cy={top + 130} r={17} fill={lit} opacity={0.35} /><path d={`M${x - 34} ${top + 210} Q${x} ${top + 150} ${x + 34} ${top + 210} Z`} fill={lit} opacity={0.3} /></>}
		</g>
	);
};

// Grove banyan: wide leafy crown, one thick trunk, hanging aerial roots that curve and sway with f (roots end in small tips).
const GrBanyan: React.FC<{x: number; y: number; s: number; f: number; seed: number; c1: string; c2: string; trunk: string}> = ({x, y, s, f, seed, c1, c2, trunk}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-120 0 C-80 -120 -50 -250 -40 -360 L50 -360 C70 -250 100 -120 130 0 Z" fill={trunk} />
		{[[-260, -520, 170], [-120, -620, 200], [60, -640, 190], [230, -540, 180], [-330, -400, 130], [330, -420, 130], [-30, -430, 150]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={i % 2 ? c2 : c1} />)}
		{[-300, -230, -160, -90, 90, 160, 230, 300].map((x2, i) => {
			const tx = x2 + Math.sin(f / 30 + i + seed) * 8;
			return (
				<g key={i}>
					<path d={`M${x2} -340 Q${x2 * 0.9 + 14} -200 ${tx} -40`} fill="none" stroke={trunk} strokeWidth={4 + (i % 3)} strokeLinecap="round" opacity={0.9} />
					<circle cx={tx} cy={-36} r={5} fill={trunk} />
				</g>
			);
		})}
	</g>
);

const GroveSet: React.FC<{f: number; light: number}> = ({f, light}) => {
	const L = clamp01(light);
	return (
		<g>
			<defs>
				<linearGradient id="v2sGrSky" gradientUnits="userSpaceOnUse" x1="0" y1={Y0} x2="0" y2="900">
					<stop offset="0" stopColor="#0A1430" /><stop offset="0.5" stopColor="#16304A" /><stop offset="1" stopColor="#2C5258" />
				</linearGradient>
				<linearGradient id="v2sGrGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E5050" /><stop offset="1" stopColor="#10242C" /></linearGradient>
				<radialGradient id="v2sGrFog" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#CFE3EA" stopOpacity={1} /><stop offset="1" stopColor="#CFE3EA" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sGrGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.75} /><stop offset="0.4" stopColor="#FF9A4A" stopOpacity={0.24} /><stop offset="1" stopColor="#FF9A4A" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sGrPool" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFB35C" stopOpacity={0.55} /><stop offset="1" stopColor="#FFB35C" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sGrVig" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1000}><stop offset="0.6" stopColor="#050A14" stopOpacity={0} /><stop offset="1" stopColor="#050A14" stopOpacity={0.45} /></radialGradient>
			</defs>

			{/* FAR: cold sky, faint stars, far hills, far hazy banyan, fog bands drifting */}
			<rect x={X0} y={Y0} width={WW} height={900 - Y0} fill="url(#v2sGrSky)" />
			{GR_STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E8F4FF" opacity={s.o * (0.7 + 0.3 * Math.sin(f / 14 + i))} />)}
			<path d={`M${X0} 640 C300 520 560 540 800 610 C1080 500 1400 520 ${X1} 640 L${X1} 1000 L${X0} 1000 Z`} fill="#1E3E4E" />
			<GrBanyan x={300} y={800} s={0.85} f={f} seed={3} c1="#2C5A60" c2="#244C58" trunk="#1F3446" />
			{GR_FOG.map((b, i) => <ellipse key={`fg${i}`} cx={960 + Math.sin(f / b.per + b.ph) * (900 + i * 80)} cy={b.y} rx={1100 * b.s} ry={70 * b.s} fill="url(#v2sGrFog)" opacity={b.a} />)}

			{/* ground where the puppets stand (feet about 900 to 1060) */}
			<path d={`M${X0} 884 Q960 860 ${X1} 884 L${X1} ${Y1} L${X0} ${Y1} Z`} fill="url(#v2sGrGround)" />

			{/* MID: carved pillar ruins (lotus capital, one broken, one with a yaksha), big banyan with hanging roots */}
			<RuinPillar x={560} base={884} h={330} yaksha col="#6B6584" lit="#B8B0D8" />
			<RuinPillar x={1420} base={884} h={250} broken col="#5E5878" lit="#A8A0C8" />
			<RuinPillar x={-380} base={884} h={300} col="#5E5878" lit="#A8A0C8" />
			<GrBanyan x={1480} y={890} s={1.15} f={f} seed={1} c1="#2F6E68" c2="#25585A" trunk="#2A2C3C" />

			{/* altar: stone base, fire pit; glow, pool of light and flames all follow `light` (0 = cold, cold stone only) */}
			<ellipse cx={960} cy={905} rx={380 + 260 * L} ry={80} fill="url(#v2sGrPool)" opacity={0.9 * L} />
			<circle cx={960} cy={800} r={150 + 180 * L} fill="url(#v2sGrGlow)" opacity={L} />
			<circle cx={960} cy={780} r={260 + 380 * L} fill="url(#v2sGrGlow)" opacity={1.0 * L} />
			<rect x={740} y={896} width={440} height={26} rx={8} fill="#3E3A54" />
			<rect x={780} y={862} width={360} height={36} rx={6} fill="#5A5474" />
			<path d="M880 862 L1040 862 L1018 806 L902 806 Z" fill="#6E6890" />
			{Array.from({length: 8}, (_, k) => <circle key={k} cx={800 + k * 45} cy={880} r={4} fill="#A89CCB" opacity={0.5} />)}
			<ellipse cx={960} cy={808} rx={60} ry={10} fill="#2A1E30" />
			{L > 0.02 && [{x: 960, w: 46, h: 150, c: '#FF8A2A'}, {x: 934, w: 28, h: 110, c: '#FF8A2A'}, {x: 990, w: 30, h: 120, c: '#FF9A3A'}, {x: 960, w: 24, h: 90, c: '#FFD25A'}, {x: 948, w: 12, h: 60, c: '#FFF3B0'}].map((fl, j) => (
				<Flame key={j} x={fl.x} base={808} h={fl.h * (0.2 + 0.8 * L) * (1 + 0.08 * Math.sin(f / 3.4 + j * 1.6))} w={fl.w} col={fl.c} />
			))}

			{/* embers rising from the altar and fireflies (both stop when the altar is cold) */}
			{GR_EMB.map((e, i) => {
				const pr = wrap(e.b + f * 0.008, 1);
				return <circle key={`em${i}`} cx={960 + e.x + Math.sin(f / 22 + i) * 12 + e.sw * pr} cy={800 - pr * 420} r={e.r} fill="#FFB35C" opacity={0.9 * (1 - pr) * L} />;
			})}
			{GR_FLIES.map((b, i) => <circle key={`fl${i}`} cx={b.x + Math.sin(f / 40 + i) * 30} cy={b.y + Math.cos(f / 33 + i) * 18} r={b.r} fill="#E8F08A" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 16 + i * 1.9))} />)}

			{/* NEAR: dark hanging leaves at the top corners, soft vignette */}
			<Frond p0={[-20, -20]} c={[160, 60]} p1={[300, 10]} n={6} len={80} col="#0B1C24" stem={8} />
			<Frond p0={[1940, -20]} c={[1760, 80]} p1={[1600, 20]} n={6} len={80} col="#0B1C24" stem={8} />
			<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sGrVig)" />
		</g>
	);
};

// ---------- Present-day home at night (home): warm wall, mandir niche, jaali window, toran over the door, rangoli, family photo, wall lamp ----------
const HM_BULBS = Array.from({length: 47}, (_, i) => ({x: X0 + i * 80 + 20, c: ['#FF7A9A', '#FFC24A', '#7AD0FF', '#FFA34A'][i % 4]}));
const HM_DUST = Array.from({length: 40}, (_, i) => ({x: X0 + rnd(i + 1000) * WW, y: 100 + rnd(i + 1010) * 800, r: 1 + rnd(i + 1020) * 2, o: 0.2 + rnd(i + 1030) * 0.4}));
const hmFairy = (x: number) => 60 + 80 * (1 - ((x - 960) / 1800) ** 2);

const HomeSet: React.FC<{f: number}> = ({f}) => {
	const flick = 0.94 + 0.06 * Math.sin(f / 4.5);
	const cord = Array.from({length: 48}, (_, k) => { const x = X0 + (k * WW) / 47; return `${x.toFixed(0)} ${hmFairy(x).toFixed(1)}`; }).join(' L');
	const toran = Array.from({length: 11}, (_, k) => { const t = k / 10; return {x: 780 + 360 * t, y: 330 + 60 * t * (1 - t)}; });
	return (
		<g>
			<defs>
				<linearGradient id="v2sHmWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2850" /><stop offset="1" stopColor="#5C3A52" /></linearGradient>
				<linearGradient id="v2sHmFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5A44" /><stop offset="1" stopColor="#3A2030" /></linearGradient>
				<radialGradient id="v2sHmGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFC078" stopOpacity={0.5} /><stop offset="1" stopColor="#FFC078" stopOpacity={0} /></radialGradient>
				<radialGradient id="v2sHmVig" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1000}><stop offset="0.6" stopColor="#1A0C18" stopOpacity={0} /><stop offset="1" stopColor="#1A0C18" stopOpacity={0.45} /></radialGradient>
			</defs>

			{/* FAR: wall, wainscot band, warm room light */}
			<rect x={X0} y={Y0} width={WW} height={860 - Y0} fill="url(#v2sHmWall)" />
			<rect x={X0} y={690} width={WW} height={20} fill="#4A2F48" />
			<rect x={X0} y={710} width={WW} height={150} fill="#44293F" opacity={0.6} />
			<circle cx={960} cy={560} r={820} fill="url(#v2sHmGlow)" />

			{/* fairy-light cord along the top, bulbs twinkle */}
			<path d={`M${cord}`} fill="none" stroke="#2A1E30" strokeWidth={3} />
			{HM_BULBS.map((b, i) => <circle key={`bl${i}`} cx={b.x} cy={hmFairy(b.x) + 12} r={7} fill={b.c} opacity={0.5 + 0.45 * Math.sin(f / 9 + i)} />)}

			{/* jaali window (lattice bars and beads) at the top right */}
			<rect x={1170} y={170} width={380} height={310} rx={10} fill="#5A3A4A" />
			<rect x={1186} y={186} width={348} height={278} rx={6} fill="#1E2A5E" />
			{Array.from({length: 8}, (_, c) => <rect key={`jv${c}`} x={1186 + c * 44} y={186} width={8} height={278} fill="#5A3A4A" />)}
			{Array.from({length: 7}, (_, r) => <rect key={`jh${r}`} x={1186} y={186 + r * 40} width={348} height={8} fill="#5A3A4A" />)}
			{Array.from({length: 56}, (_, k) => <circle key={`jb${k}`} cx={1190 + (k % 8) * 44} cy={190 + Math.floor(k / 8) * 40} r={3.5} fill="#FFD98A" opacity={0.5 + 0.3 * Math.sin(f / 10 + k)} />)}
			<rect x={1160} y={478} width={400} height={16} rx={8} fill="#7A4A5A" />

			{/* mandir niche with a small shikhara and a flame, lit */}
			<path d="M330 600 L330 380 Q330 280 420 280 Q510 280 510 380 L510 600 Z" fill="#241A38" />
			<circle cx={420} cy={500} r={150} fill="url(#v2sHmGlow)" opacity={flick} />
			<Shikhara x={420} y={600} h={170} w={80} col="#F0C0A8" lit="#FFD98A" />
			<rect x={340} y={596} width={160} height={14} rx={6} fill="#6A4A5A" />
			<Flame x={420} base={596} h={44 * flick} w={10} col="#FF9E3D" />

			{/* floor from the wall base, skirting */}
			<rect x={X0} y={860} width={WW} height={Y1 - 860} fill="url(#v2sHmFloor)" />
			<rect x={X0} y={852} width={WW} height={10} fill="#5A3A4A" />

			{/* toran of marigolds over the door, door frame */}
			<rect x={800} y={470} width={320} height={390} rx={8} fill="#2A1A30" />
			<rect x={820} y={490} width={280} height={370} rx={6} fill="#5A3446" />
			<rect x={840} y={510} width={110} height={170} rx={4} fill="#6E4256" />
			<rect x={970} y={510} width={110} height={170} rx={4} fill="#6E4256" />
			<path d="M780 330 Q960 360 1140 330" fill="none" stroke="#7A4A22" strokeWidth={3} opacity={0.8} />
			{toran.map((p, k) => (
				<g key={`tr${k}`}>
					<ellipse cx={p.x + (k % 2 ? 10 : -10)} cy={p.y + 6} rx={9} ry={4} fill="#3E8A3A" />
					<circle cx={p.x} cy={p.y + 8} r={11} fill="#FF9A2A" />
					<circle cx={p.x} cy={p.y + 8} r={5} fill="#FFC24A" />
				</g>
			))}

			{/* wall lamp (the night lamp: the room's main light, flickers) */}
			<path d="M1270 600 L1330 600 L1318 556 L1282 556 Z" fill="#D9A040" />
			<circle cx={1300} cy={580} r={170} fill="url(#v2sHmGlow)" opacity={0.7 * flick} />
			<Flame x={1300} base={598} h={44 * flick} w={14} col="#FF9E3D" />

			{/* framed family photo (gold frame, two figures) */}
			<rect x={1610} y={300} width={170} height={130} rx={8} fill="#C9A050" />
			<rect x={1626} y={316} width={138} height={98} rx={4} fill="#F4D8C0" />
			<circle cx={1665} cy={362} r={16} fill="#8A5A4A" /><rect x={1649} y={380} width={32} height={34} rx={14} fill="#8A5A4A" />
			<circle cx={1715} cy={368} r={13} fill="#6A4438" /><rect x={1701} y={382} width={28} height={32} rx={12} fill="#6A4438" />

			{/* rug and rangoli on the doorstep (feet stand on the rug) */}
			<rect x={560} y={960} width={800} height={96} rx={14} fill="#7A2434" />
			<rect x={560} y={968} width={800} height={8} fill="#E0A83A" />
			<rect x={560} y={1032} width={800} height={8} fill="#E0A83A" />
			<ellipse cx={960} cy={880} rx={210} ry={40} fill="#3A2030" opacity={0.5} />
			{Array.from({length: 24}, (_, k) => {
				const a = (k / 24) * Math.PI * 2;
				return <circle key={`rg${k}`} cx={960 + Math.cos(a) * 190} cy={880 + Math.sin(a) * 32} r={k % 2 ? 4 : 6} fill={['#FF7AA0', '#FFC24A', '#7AD0FF', '#FF9A3A'][k % 4]} opacity={0.85} />;
			})}

			{/* warm dust in the lamp light, drifting slowly */}
			{HM_DUST.map((m, i) => <circle key={`dd${i}`} cx={m.x + Math.sin(f / 50 + i) * 14} cy={m.y + Math.cos(f / 60 + i) * 8} r={m.r} fill="#FFE2A6" opacity={m.o * 0.6} />)}

			{/* NEAR: vignette */}
			<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sHmVig)" />
		</g>
	);
};

// ---------- Dark night / abstract space (void): deep indigo glow, faint lotus mandala far back, slow drifting motes, low horizon hint ----------
const VD_MOTES = Array.from({length: 110}, (_, i) => ({x: X0 + rnd(i + 800) * WW, y: 80 + rnd(i + 810) * 900, r: 1 + rnd(i + 820) * 2.4, o: 0.15 + rnd(i + 830) * 0.5}));
const VD_STARS = Array.from({length: 70}, (_, i) => ({x: X0 + rnd(i + 840) * WW, y: Y0 + rnd(i + 850) * 900, r: 0.8 + rnd(i + 860) * 1.6, o: 0.15 + rnd(i + 870) * 0.4}));

const VoidSet: React.FC<{f: number}> = ({f}) => (
	<g>
		<defs>
			<radialGradient id="v2sVdSky" gradientUnits="userSpaceOnUse" cx={960} cy={520} r={1100}><stop offset="0" stopColor="#3A3290" /><stop offset="0.5" stopColor="#221E5E" /><stop offset="1" stopColor="#0E0C2C" /></radialGradient>
			<radialGradient id="v2sVdHaze" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#7A6AD0" stopOpacity={0.5} /><stop offset="1" stopColor="#7A6AD0" stopOpacity={0} /></radialGradient>
			<linearGradient id="v2sVdGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1650" /><stop offset="1" stopColor="#0A0822" /></linearGradient>
			<radialGradient id="v2sVdVig" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1000}><stop offset="0.6" stopColor="#06040F" stopOpacity={0} /><stop offset="1" stopColor="#06040F" stopOpacity={0.5} /></radialGradient>
		</defs>
		<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sVdSky)" />
		{VD_STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E6E0FF" opacity={s.o * (0.7 + 0.3 * Math.sin(f / 15 + i))} />)}

		{/* far mandala: lotus petals and a dot ring, very faint, turning very slowly */}
		<g transform={`rotate(${f * 0.03} 960 500)`}>
			{Array.from({length: 16}, (_, k) => <ellipse key={`pt${k}`} cx={960} cy={270} rx={34} ry={120} fill="#8A7AE0" opacity={0.1} transform={`rotate(${k * 22.5} 960 500)`} />)}
			{Array.from({length: 24}, (_, k) => { const a = (k / 24) * Math.PI * 2; return <circle key={`dt${k}`} cx={960 + Math.cos(a) * 380} cy={500 + Math.sin(a) * 380} r={5} fill="#B0A0F0" opacity={0.18} />; })}
			<circle cx={960} cy={500} r={300} fill="#8A7AE0" opacity={0.06} />
			<circle cx={960} cy={500} r={150} fill="#B0A0F0" opacity={0.08} />
		</g>
		<circle cx={960} cy={500} r={520} fill="url(#v2sVdHaze)" opacity={0.6} />

		{/* low horizon hint and the ground under the puppets */}
		<ellipse cx={960} cy={860} rx={1400} ry={90} fill="url(#v2sVdHaze)" opacity={0.35} />
		<rect x={X0} y={864} width={WW} height={Y1 - 864} fill="url(#v2sVdGround)" />
		<rect x={X0} y={862} width={WW} height={3} fill="#7A6AD0" opacity={0.35} />
		<ellipse cx={960} cy={1000} rx={1000} ry={40} fill="#2A2470" opacity={0.25} />

		{/* drifting motes (slow, wrap inside the world) */}
		{VD_MOTES.map((m, i) => <circle key={`mo${i}`} cx={m.x + Math.sin(f / 45 + i) * 10} cy={80 + wrap(m.y - 80 - f * 0.25, 900)} r={m.r} fill="#D8D0FF" opacity={m.o * 0.7} />)}

		{/* NEAR: vignette */}
		<rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="url(#v2sVdVig)" />
	</g>
);

// Entry point used by SoftShotView (v2 film only). Other set names return null: the old set stays for them.
export const V2Set: React.FC<{set: string; g: number; f: number; nite: number; dawn?: number; dim?: number; light?: number}> = ({set, g, f, nite, dawn = 0, dim = 0.5, light = 1}) => {
	if (set === 'sab') return <LankaSet f={f} dim={dim} />;
	if (set === 'riv') return <ShoreSet f={f} g={g} dawn={dawn} />;
	if (set === 'akh') return <OpenLandSet f={f} g={g} nite={nite} light={light} />;
	if (set === 'grv') return <GroveSet f={f} light={light} />;
	if (set === 'home') return <HomeSet f={f} />;
	if (set === 'void') return <VoidSet f={f} />;
	return null;
};
