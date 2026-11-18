import React from 'react';
import {Cap, Shp, pd, ell, type MannSt, type V2} from '../Mannequin';

// BHISHMA PITAMAHA, sketch-based draft (2026-11-16). Grand-sire of the Kurus, lifelong brahmachari, Kaurava commander.
// Copies the bible sketch layout (scratchpad bible-media/37-bhishma.png): sketch units 800 x 960, feet at about y 870.
// Owner rules: very old but powerful (not frail); long white hair and long white beard; white silk and white shawl;
// silver engraved kavach; tall great bow in the viewer-left hand; palm-tree banner (tala dhwaj) at the back;
// standing on a chariot on the Kurukshetra field; small silver pagdi sitting on the head (no gap, no float);
// arms are ONE smooth outline each (no ring joints, no segments), hands clean; expression dignified and burdened.
// Flat soft look, no outline by default, no cinematic suffix. Own file. Uses only Cap, Shp, pd, ell, MannSt, V2 from Mannequin.tsx.

const BASE = {
	skin: '#C98A5A', skinDk: '#9A5F3A', skinLt: '#DDA878', ink: '#2A1C12', eyeW: '#F3EEE2', iris: '#1A110B',
	mouth: '#6B3424', brow: '#E4E6EE', hair: '#F1F2F6', hairDk: '#C4C8D3',
	gold: '#E9B94A', goldDk: '#B07E1E', goldLt: '#FFE38A', gem: '#C8312B',
	silver: '#D2D8E3', silverDk: '#9AA3B5', silverLt: '#FBFCFE', engrave: '#6F7B90',
	white: '#F7F6F2', whiteDk: '#CFCBC1', shawlEdge: '#A8382A',
	wood: '#7A4E26', woodDk: '#4E3015', woodLt: '#A87842', string: '#EFE8D2',
};
export type BhiPal = Record<keyof typeof BASE, string>;
export const BHI: BhiPal = BASE;
export const monoBhi = (c: string): BhiPal => Object.keys(BASE).reduce((o, k) => ({...o, [k]: c}), {} as BhiPal);

export const BHI_NO: MannSt = {ol: 0, ink: BHI.ink};
export const BHI_OUT: MannSt = {ol: 4, ink: BHI.ink};
const NO = BHI_NO;
const MIRROR = 'matrix(-1 0 0 1 800 0)'; // mirror across the centre line x = 400

// Smooth centre line through points (Catmull-Rom), `per` samples per span.
const spline = (P: V2[], per: number): V2[] => {
	const at = (i: number): V2 => P[Math.min(P.length - 1, Math.max(0, i))];
	const out: V2[] = [];
	for (let i = 0; i < P.length - 1; i++) {
		const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
		for (let k = 0; k < per; k++) {
			const t = k / per, t2 = t * t, t3 = t2 * t;
			const f = (a: number, b: number, c: number, d: number) =>
				0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
			out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
		}
	}
	out.push(P[P.length - 1]);
	return out;
};

// Half-width per sample. keys = [fraction along the line, half-width], linear between keys.
const radii = (n: number, keys: [number, number][]): number[] =>
	Array.from({length: n}, (_, i) => {
		const s = i / (n - 1);
		let k = 0;
		while (k < keys.length - 2 && s > keys[k + 1][0]) k++;
		const [s0, r0] = keys[k], [s1, r1] = keys[k + 1];
		const u = Math.min(1, Math.max(0, (s - s0) / Math.max(s1 - s0, 1e-6)));
		return r0 + (r1 - r0) * u;
	});

// A limb: centre line, unit normal and half-width per sample.
type Limb = {P: V2[]; N: V2[]; R: number[]};
const limb = (P: V2[], R: number[]): Limb => {
	const n = P.length;
	const N = P.map((_, i): V2 => {
		const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
		const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
		return [-dy / L, dx / L];
	});
	return {P, N, R};
};

// ONE closed outline around the whole limb: left side, round tip, right side back, round root.
const limbD = ({P, N, R}: Limb): string => {
	const n = P.length;
	const tan = (i: number): V2 => {
		const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
		const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
		return [dx / L, dy / L];
	};
	const pts: V2[] = P.map((p, i): V2 => [p[0] + N[i][0] * R[i], p[1] + N[i][1] * R[i]]);
	const t1 = tan(n - 1);
	for (let k = 1; k < 8; k++) {
		const th = (Math.PI * k) / 8, c = Math.cos(th), s = Math.sin(th);
		pts.push([P[n - 1][0] + R[n - 1] * (c * N[n - 1][0] + s * t1[0]), P[n - 1][1] + R[n - 1] * (c * N[n - 1][1] + s * t1[1])]);
	}
	for (let i = n - 1; i >= 0; i--) pts.push([P[i][0] - N[i][0] * R[i], P[i][1] - N[i][1] * R[i]]);
	const t0 = tan(0);
	for (let k = 1; k < 8; k++) {
		const th = (Math.PI * k) / 8, c = Math.cos(th), s = Math.sin(th);
		pts.push([P[0][0] - R[0] * (c * N[0][0] + s * t0[0]), P[0][1] - R[0] * (c * N[0][1] + s * t0[1])]);
	}
	return pd(pts) + ' Z';
};

// Soft shadow strip along one side of a limb (inside the same outline, no outline of its own).
const shade = (L: Limb, side: number): Limb =>
	limb(
		L.P.map((p, i): V2 => [p[0] + L.N[i][0] * L.R[i] * 0.55 * side, p[1] + L.N[i][1] * L.R[i] * 0.55 * side]),
		L.R.map((r) => r * 0.42),
	);

// Flat band across a limb at sample i (grip wrap). No outline.
const bandD = (L: Limb, i: number, w: number, grow = 3): string => {
	const p = L.P[i], n = L.N[i], t: V2 = [n[1], -n[0]], r = L.R[i] + grow, h = w / 2;
	const q = (s: number, u: number): V2 => [p[0] + n[0] * s + t[0] * u, p[1] + n[1] * s + t[1] * u];
	return pd([q(-r, -h), q(r, -h), q(r, h), q(-r, h)]) + ' Z';
};

const dots = (y: number, xs: number[], r: number, c: string) =>
	xs.map((x) => <circle key={`${y}_${x}`} cx={x} cy={y} r={r} fill={c} />);

// ---------- ARMS: one centre line per arm (shoulder, elbow, wrist, hand), one outline, no segments ----------
const ARM_KEYS: [number, number][] = [[0, 17], [0.2, 13], [0.5, 10.5], [0.8, 9.5], [1, 11]];
const armLine = (P0: V2[]): Limb => {
	const P = spline(P0, 12);
	return limb(P, radii(P.length, ARM_KEYS));
};
// Bow arm (viewer left): elbow out, hand on the bow grip.
const ARM_BOW = armLine([[334, 414], [266, 446], [226, 478], [194, 496]]);
// Other arm (viewer right): hangs down, relaxed.
const ARM_R = armLine([[466, 414], [500, 480], [512, 540], [520, 614]]);

// ---------- GREAT BOW: tall, curved to the left, gold tips and grip wrap ----------
const BOW_T: V2 = [212, 250], BOW_B: V2 = [208, 748], BOW_C: V2 = [166, 500];
const bowLine = (): Limb => {
	const P: V2[] = Array.from({length: 61}, (_, i): V2 => {
		const t = i / 60, u = 1 - t;
		return [u * u * BOW_T[0] + 2 * u * t * BOW_C[0] + t * t * BOW_B[0], u * u * BOW_T[1] + 2 * u * t * BOW_C[1] + t * t * BOW_B[1]];
	});
	return limb(P, P.map((_, i) => 3 + 6.5 * Math.pow(Math.sin(Math.PI * (i / 60)), 0.8)));
};
const Bow: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => {
	const L = bowLine();
	return (
		<g>
			<Shp d={limbD(L)} c={pal.wood} st={st} />
			<g opacity={0.6}><Shp d={limbD(shade(L, 1))} c={pal.woodLt} st={NO} /></g>
			<Shp d={bandD(L, 30, 10, 2)} c={pal.gold} st={NO} />
			<circle cx={BOW_T[0]} cy={BOW_T[1]} r={6} fill={pal.goldLt} />
			<circle cx={BOW_B[0]} cy={BOW_B[1]} r={6} fill={pal.goldLt} />
		</g>
	);
};

// Limb part (arm, ankle): one outline, a soft shade strip.
const Part: React.FC<{L: Limb; pal: BhiPal; st: MannSt}> = ({L, pal, st}) => (
	<g>
		<Shp d={limbD(L)} c={pal.skin} st={st} />
		<g opacity={0.3}><Shp d={limbD(shade(L, 1))} c={pal.skinDk} st={NO} /></g>
	</g>
);

// ---------- LEGS: ankles under the dhoti, feet on the chariot floor ----------
const ANK_P = spline([[352, 812], [350, 866]], 8);
const ANK = limb(ANK_P, radii(ANK_P.length, [[0, 16], [1, 12]]));
const Feet: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(350, 870, 30, 9)} c={pal.skin} st={st} />
		<g transform={MIRROR}><Shp d={ell(350, 870, 30, 9)} c={pal.skin} st={st} /></g>
	</g>
);

// ---------- DHOTI (white, pleats, hem fringe) ----------
const DHOTI = 'M326 600 Q400 614 474 600 Q492 700 500 852 Q448 862 412 846 Q400 838 388 846 Q352 862 300 852 Q308 700 326 600 Z';
const FRINGE = Array.from({length: 15}, (_, i) => {
	const x = 316 + i * 12;
	return `M${x} 852 L${x - 1.5} 860`;
}).join(' ');
const Dhoti: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={DHOTI} c={pal.white} st={st} />
		<path d="M356 616 Q346 710 352 840 M384 618 Q378 716 384 840 M416 618 Q422 716 416 840 M444 616 Q454 710 448 840" stroke={pal.whiteDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d={FRINGE} stroke={pal.whiteDk} strokeWidth={2} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- KAVACH: silver, engraved (grey lines, gold border and arcs), organic chest shape ----------
const KAV = 'M362 394 Q400 406 438 394 Q468 394 482 420 Q488 480 484 540 Q482 596 472 622 Q400 636 328 622 Q318 596 316 540 Q312 480 318 420 Q332 394 362 394 Z';
const KAV_SHADE = 'M454 424 Q474 480 470 540 Q468 592 462 618 Q480 596 484 540 Q488 480 480 420 Z';
const Kavach: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={KAV} c={pal.silver} st={st} />
		<Shp d={KAV_SHADE} c={pal.silverDk} st={NO} />
		<path d="M356 430 Q344 470 348 520" stroke={pal.silverLt} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
		<path d="M400 420 L400 612" stroke={pal.engrave} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.7} />
		<path d="M340 506 Q400 524 460 506" stroke={pal.gold} strokeWidth={2.8} fill="none" strokeLinecap="round" />
		<path d="M334 548 Q400 568 466 548" stroke={pal.engrave} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />
		<path d="M328 622 Q400 636 472 622" stroke={pal.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
		{dots(470, [352, 366, 380, 420, 434, 448], 2.2, pal.engrave)}
		{dots(586, [340, 356, 372, 388, 412, 428, 444, 460], 2, pal.engrave)}
	</g>
);

// ---------- SHAWL (white uttariya over both shoulders, red-brown edge) ----------
const SHAWL = 'M318 418 Q322 388 350 382 Q374 386 372 424 Q364 458 342 474 Q322 466 318 418 Z';
const Shawl: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={SHAWL} c={pal.white} st={st} />
		<path d="M352 404 Q360 430 350 458" stroke={pal.whiteDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
		<path d="M318 418 Q322 450 342 474" stroke={pal.shawlEdge} strokeWidth={3.5} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- HEAD: skull, ears, calm heavy eyes, sad brows, white brows, mustache, mouth ----------
const EyeL: React.FC<{pal: BhiPal}> = ({pal}) => (
	<g>
		<ellipse cx={380} cy={305} rx={9} ry={4.6} fill={pal.eyeW} />
		<circle cx={381} cy={305.5} r={3.6} fill={pal.iris} />
		<circle cx={382.2} cy={304.3} r={1} fill={pal.eyeW} />
		<path d="M370 302 Q380 295 391 302" stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M371 309 Q380 312 390 309" stroke={pal.skinDk} strokeWidth={1.4} fill="none" opacity={0.6} />
		<path d="M368 296 Q380 292 393 286" stroke={pal.brow} strokeWidth={4} fill="none" strokeLinecap="round" />
	</g>
);
const Head: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(354, 322, 7, 11)} c={pal.skin} st={st} />
		<g transform={MIRROR}><Shp d={ell(354, 322, 7, 11)} c={pal.skin} st={st} /></g>
		<Shp d={ell(400, 312, 46, 52)} c={pal.skin} st={st} />
		<circle cx={354} cy={338} r={4.5} fill={pal.gold} />
		<circle cx={446} cy={338} r={4.5} fill={pal.gold} />
		<EyeL pal={pal} />
		<g transform={MIRROR}><EyeL pal={pal} /></g>
		<path d="M372 276 Q400 270 428 276" stroke={pal.skinDk} strokeWidth={1.6} fill="none" opacity={0.5} strokeLinecap="round" />
		<path d="M400 316 Q395 328 402 332" stroke={pal.skinDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
	</g>
);

const BEARD = 'M352 318 Q346 362 356 402 Q366 470 384 508 Q400 530 416 508 Q434 470 444 402 Q454 362 448 318 Q440 350 400 366 Q360 350 352 318 Z';
const MUSTACHE = 'M376 344 Q390 336 400 340 Q410 336 424 344 Q412 352 400 349 Q388 352 376 344 Z';

// Small silver pagdi on top of the white hair: band, gold rim, red gem at the front. Base sits on the hair, no float.
const PAGDI = 'M342 282 Q400 212 458 282 L452 288 Q400 226 348 288 Z';
const Pagdi: React.FC<{pal: BhiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={PAGDI} c={pal.silver} st={st} />
		<path d="M348 285 Q400 219 452 285" stroke={pal.gold} strokeWidth={1.8} fill="none" opacity={0.85} />
		<circle cx={400} cy={252} r={4} fill={pal.gem} />
	</g>
);

// ---------- FIGURE, standing on the chariot. Pass pal = monoBhi(c) for a silhouette (figure only). ----------
export const BhishmaFigure: React.FC<{pal?: BhiPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? BHI;
	return (
		<g>
			{/* long white hair behind the head */}
			<Shp d={ell(400, 296, 58, 66)} c={P.hair} st={st} />
			{/* ankles, dhoti, feet */}
			<Part L={ANK} pal={P} st={st} />
			<g transform={MIRROR}><Part L={ANK} pal={P} st={st} /></g>
			<Dhoti pal={P} st={st} />
			<Feet pal={P} st={st} />
			{/* neck, silver kavach */}
			<Cap pts={[[400, 344], [400, 400]]} w={28} c={P.skin} st={st} />
			<Kavach pal={P} st={st} />
			{/* bow first (the hand sits on top of the grip), then the two arms, then the string */}
			<Bow pal={P} st={st} />
			<Part L={ARM_BOW} pal={P} st={st} />
			<Part L={ARM_R} pal={P} st={st} />
			<path d={`M${BOW_T[0]} ${BOW_T[1]} L${BOW_B[0]} ${BOW_B[1]}`} stroke={P.string} strokeWidth={2} fill="none" />
			{/* white shawl over both shoulders */}
			<Shawl pal={P} st={st} />
			<g transform={MIRROR}><Shawl pal={P} st={st} /></g>
			{/* head, beard, mustache, mouth, pagdi */}
			<Head pal={P} st={st} />
			<Shp d={BEARD} c={P.hair} st={st} />
			<path d="M384 388 Q380 450 380 500 M400 384 L400 516 M416 388 Q420 450 420 500" stroke={P.hairDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
			<Shp d={MUSTACHE} c={P.hair} st={st} />
			<path d="M390 357 Q400 361 410 357" stroke={P.mouth} strokeWidth={2.6} fill="none" strokeLinecap="round" />
			<Pagdi pal={P} st={st} />
		</g>
	);
};

// ---------- BACKGROUND: Kurukshetra dusk, chariot, flags (palm-tree banner at the back) ----------
const BG = {
	sky: '#B9A894', sun: '#E6DCCD', ground: '#8B5A3C', groundDk: '#5C4632', dust: '#E0C9A8',
	flagR: '#BE3A2F', flagO: '#E07B2A', cream: '#EFE6D2', palmG: '#3F6B3A', trunk: '#6B4A2A', pole: '#3A2818',
};
const WHEEL = (cx: number) => {
	const cy = 932, R = 56;
	return (
		<g key={cx}>
			<circle cx={cx} cy={cy} r={R} fill="none" stroke={BHI.woodDk} strokeWidth={11} />
			{[0, 45, 90, 135].map((a) => {
				const r = (a * Math.PI) / 180;
				return <line key={a} x1={cx - R * Math.cos(r)} y1={cy - R * Math.sin(r)} x2={cx + R * Math.cos(r)} y2={cy + R * Math.sin(r)} stroke={BHI.woodDk} strokeWidth={4} />;
			})}
			<circle cx={cx} cy={cy} r={7} fill={BHI.woodDk} />
		</g>
	);
};

export const BhishmaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1000} fill={BG.sky} />
		<circle cx={400} cy={330} r={236} fill={BG.sun} />
		<path d="M-200 728 L1000 672 L1000 1200 L-200 1200 Z" fill={BG.ground} />
		{[0, 110, 220, 330, 440, 550, 660, 770].map((x) => (
			<path key={x} d={`M${x} 604 Q${x + 40} 586 ${x + 80} 604`} stroke={BG.dust} strokeWidth={4} fill="none" strokeLinecap="round" />
		))}
		{/* flags on poles (poles stand on the horizon) */}
		<rect x={96} y={420} width={6} height={300} fill={BG.pole} />
		<path d="M102 430 L180 452 L102 474 Z" fill={BG.flagR} />
		<rect x={598} y={420} width={6} height={300} fill={BG.pole} />
		<path d="M604 430 L680 452 L604 474 Z" fill={BG.flagO} />
		{/* palm-tree banner (tala dhwaj) at the back */}
		<rect x={684} y={420} width={6} height={300} fill={BG.pole} />
		<path d="M690 432 L768 454 L690 476 Z" fill={BG.cream} />
		<path d="M720 466 Q726 456 720 446" stroke={BG.trunk} strokeWidth={3.5} fill="none" strokeLinecap="round" />
		<path d="M720 446 Q732 440 740 448 M720 446 Q708 440 700 448 M720 446 Q732 452 740 458 M720 446 Q708 452 700 458" stroke={BG.palmG} strokeWidth={4} fill="none" strokeLinecap="round" />
		{/* dark ground shadow */}
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={BG.groundDk} />
		{/* chariot: wheels, floor, side posts (figure stands on the floor at y 878) */}
		{WHEEL(262)}
		{WHEEL(538)}
		<rect x={232} y={878} width={336} height={14} fill={BHI.wood} />
		<rect x={232} y={878} width={336} height={3} fill={BHI.woodLt} />
		<rect x={226} y={842} width={10} height={36} fill={BHI.woodDk} />
		<rect x={564} y={842} width={10} height={36} fill={BHI.woodDk} />
	</g>
);

// Background and figure, for stills.
export const BhishmaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<BhishmaBG />
		<BhishmaFigure st={st} />
	</g>
);
