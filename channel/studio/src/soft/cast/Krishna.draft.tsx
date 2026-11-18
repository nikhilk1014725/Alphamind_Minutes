import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// KRISHNA, sketch-based draft (2026-11-16). Eighth avatar of Vishnu, cowherd of Vrindavan, king of Dwarka, Arjuna's charioteer.
// Copies the bible sketch layout (scratchpad bible-media/36-krishna.png): sketch units 800 x 960, feet at about y 872.
// Owner rules: luminous blue-dark skin; calm lotus eyes and a gentle wise smile; adult, youthful but majestic (not a baby face);
// gold crown (mukut) sitting on the forehead with a peacock feather rising out of it (no gap, no float); yellow silk pitambara;
// long forest-flower garland (vaijayanti mala); gold ornaments; bansuri flute with gold rims held at the mouth;
// each arm and leg is ONE smooth outline (no ring joints, no segments); Vrindavan golden dusk, kadamb tree, Yamuna, cows.
// Flat soft look, no outline by default, no cinematic suffix. Own file. Uses only Cap, Shp, pd, ell, rr from Mannequin.tsx.
// Arjuna.draft.tsx is a style reference only: its helper functions are copied here, not imported.

const BASE = {
	skin: '#2F5FA8', skinDk: '#1C3D7A', skinLt: '#6FA0E8', ink: '#0E1A33',
	eyeW: '#F6F1E6', iris: '#0F1424', kohl: '#0B0F1C', mouth: '#9A3A44', brow: '#0C0A12',
	hair: '#14101C', hairLt: '#2E2540', tilak: '#F4F4F0', ruby: '#C8312B', blueGem: '#2E6FD6', emerald: '#2E9A62',
	gold: '#F2C14E', goldDk: '#B8801E', goldLt: '#FFE38A',
	yellow: '#F5C233', yellowDk: '#C9961E', yellowLt: '#FFE07A',
	petalP: '#E5548C', petalW: '#F6F2E8', petalU: '#7A62C8', leaf: '#3E8E4A', cord: '#2F5A2C',
	feather: '#1F8A7A', featherLt: '#3CB59A', eyeGreen: '#2E9A7A', eyeBlue: '#2A6FC0', eyeDk: '#1E3C7C',
	wood: '#C98F45', woodDk: '#8E5C2A', woodLt: '#E0AE6A', hole: '#4A2E14',
};
export type KriPal = Record<keyof typeof BASE, string>;
export const KRI: KriPal = BASE;
export const monoKri = (c: string): KriPal => Object.keys(BASE).reduce((o, k) => ({...o, [k]: c}), {} as KriPal);

export const KRI_NO: MannSt = {ol: 0, ink: KRI.ink};
export const KRI_OUT: MannSt = {ol: 4, ink: KRI.ink};
const NO = KRI_NO;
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

// Flat band across a limb at sample i (armlet, anklet). No outline.
const bandD = (L: Limb, i: number, w: number, grow = 3): string => {
	const p = L.P[i], n = L.N[i], t: V2 = [n[1], -n[0]], r = L.R[i] + grow, h = w / 2;
	const q = (s: number, u: number): V2 => [p[0] + n[0] * s + t[0] * u, p[1] + n[1] * s + t[1] * u];
	return pd([q(-r, -h), q(r, -h), q(r, h), q(-r, h)]) + ' Z';
};

// Soft shadow strip along one side of a limb (inside the same outline, no outline of its own).
const shade = (L: Limb, side: number): Limb =>
	limb(
		L.P.map((p, i): V2 => [p[0] + L.N[i][0] * L.R[i] * 0.55 * side, p[1] + L.N[i][1] * L.R[i] * 0.55 * side]),
		L.R.map((r) => r * 0.42),
	);

const dots = (y: number, xs: number[], r: number, c: string) =>
	xs.map((x) => <circle key={`${y}_${x}`} cx={x} cy={y} r={r} fill={c} />);

// Point on a quadratic curve (a, control c, b) at t in 0..1.
const quad = (a: V2, c: V2, b: V2, t: number): V2 => {
	const u = 1 - t;
	return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};

// ---------- ARMS: one centre line per arm (shoulder, elbow, wrist, hand), one outline, slim ----------
const ARM_KEYS: [number, number][] = [[0, 17], [0.16, 15], [0.34, 10.5], [0.5, 9.5], [0.68, 8.5], [0.86, 8], [1, 7.5]];
const armLine = (SH: V2, EL: V2, WR: V2, HT: V2): Limb => {
	const P = spline([SH, EL, WR, HT], 12);
	return limb(P, radii(P.length, ARM_KEYS));
};
const Arm: React.FC<{L: Limb; side: number; pal: KriPal; st: MannSt}> = ({L, side, pal, st}) => {
	const n = L.P.length;
	return (
		<g>
			<Shp d={limbD(L)} c={pal.skin} st={st} />
			<g opacity={0.3}><Shp d={limbD(shade(L, side))} c={pal.skinDk} st={NO} /></g>
			<g opacity={0.35}><Shp d={limbD(shade(L, -side * 0.6))} c={pal.skinLt} st={NO} /></g>
			<Shp d={bandD(L, Math.round(0.22 * (n - 1)), 6)} c={pal.gold} st={NO} />
		</g>
	);
};
// Viewer-left arm: relaxed, elbow out, hand resting at the waist.
const ARM_REST = armLine([338, 418], [296, 488], [318, 548], [332, 566]);
// Viewer-right arm: elbow out, hand up to the flute.
const ARM_FLUTE = armLine([462, 418], [548, 430], [512, 352], [498, 330]);

// ---------- BANSURI: gold-rimmed bamboo flute held at the mouth ----------
const FL_P: V2[] = Array.from({length: 40}, (_, i): V2 => {
	const t = i / 39;
	return [398 + (572 - 398) * t, 344 + (312 - 344) * t];
});
const FLUTE = limb(FL_P, radii(FL_P.length, [[0, 6], [1, 5.5]]));
const Flute: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={limbD(FLUTE)} c={pal.wood} st={st} />
		<g opacity={0.6}><Shp d={limbD(shade(FLUTE, -1))} c={pal.woodLt} st={NO} /></g>
		<Shp d={bandD(FLUTE, 2, 6, 2)} c={pal.gold} st={NO} />
		<Shp d={bandD(FLUTE, 37, 6, 2)} c={pal.gold} st={NO} />
		{[0.42, 0.5, 0.58, 0.66, 0.74].map((f) => {
			const p = FL_P[Math.round(f * (FL_P.length - 1))];
			return <circle key={f} cx={p[0]} cy={p[1]} r={1.9} fill={pal.hole} />;
		})}
	</g>
);

// ---------- PEACOCK FEATHER, rising out of the crown (drawn first, the crown covers its base) ----------
const FEATHER_P = spline([[406, 200], [422, 150], [440, 104], [450, 62]], 10);
const FEATHER = limb(FEATHER_P, radii(FEATHER_P.length, [[0, 4], [0.3, 9], [0.7, 10], [1, 4]]));
const Feather: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => {
	const k = Math.round(0.7 * (FEATHER_P.length - 1));
	const [ex, ey] = FEATHER_P[k];
	return (
		<g>
			<Shp d={limbD(FEATHER)} c={pal.feather} st={st} />
			<g opacity={0.6}><Shp d={limbD(shade(FEATHER, 1))} c={pal.featherLt} st={NO} /></g>
			<circle cx={ex} cy={ey} r={9.5} fill={pal.eyeGreen} />
			<circle cx={ex} cy={ey} r={7} fill={pal.eyeBlue} />
			<circle cx={ex} cy={ey} r={4.2} fill={pal.eyeDk} />
			<circle cx={ex} cy={ey} r={1.8} fill={pal.goldLt} />
		</g>
	);
};

// ---------- LEGS: slim, one outline each, foot is the end of the same line, gold anklet ----------
const LEG_P = spline([[372, 600], [366, 712], [362, 796], [358, 850], [340, 870], [322, 874]], 10);
const Leg: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => {
	const L = limb(LEG_P, radii(LEG_P.length, [[0, 19], [0.3, 15], [0.55, 12.5], [0.72, 11], [0.86, 10.5], [1, 10]]));
	return (
		<g>
			<Shp d={limbD(L)} c={pal.skin} st={st} />
			<g opacity={0.3}><Shp d={limbD(shade(L, -1))} c={pal.skinDk} st={NO} /></g>
			<Shp d={bandD(L, Math.round(0.8 * (LEG_P.length - 1)), 6, 2)} c={pal.gold} st={NO} />
		</g>
	);
};

// ---------- YELLOW PITAMBARA (silk dhoti) with pattern and fringed hem ----------
const DHOTI_D = 'M330 582 Q400 598 470 582 Q490 680 494 792 Q450 810 414 788 Q400 778 386 788 Q350 810 306 792 Q310 680 330 582 Z';
const Dhoti: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => {
	const hemL = Array.from({length: 9}, (_, k) => quad([306, 792], [354, 810], [388, 788], k / 8));
	const hemR = Array.from({length: 9}, (_, k) => quad([412, 788], [446, 810], [494, 792], k / 8));
	return (
		<g>
			<Shp d={DHOTI_D} c={pal.yellow} st={st} />
			<path d="M354 604 Q344 700 350 792 M384 606 Q378 700 384 786 M416 606 Q422 700 416 786 M446 604 Q456 700 450 792"
				stroke={pal.yellowDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
			{dots(640, [336, 352, 368, 432, 448, 464], 2.2, pal.yellowDk)}
			{dots(700, [330, 346, 362, 438, 454, 470], 2.2, pal.yellowDk)}
			<path d="M306 792 Q354 810 388 788 M412 788 Q446 810 494 792" stroke={pal.goldDk} strokeWidth={5} fill="none" strokeLinecap="round" />
			{[...hemL, ...hemR].map((p, i) => <circle key={i} cx={p[0]} cy={p[1] + 7} r={2.6} fill={pal.goldLt} />)}
		</g>
	);
};

// Gold kamarband (waist band) with a hanging tassel.
const Kamarband: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={rr(318, 570, 164, 22, 10)} c={pal.gold} st={st} />
		<path d="M324 581 L476 581" stroke={pal.goldLt} strokeWidth={2} fill="none" />
		<path d="M462 590 Q470 612 466 636" stroke={pal.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		<circle cx={465} cy={640} r={5} fill={pal.gold} />
	</g>
);

// ---------- TORSO: blue, slim waist, luminous highlight on the chest ----------
const TORSO_D = 'M330 400 Q400 386 470 400 Q484 470 482 560 Q400 580 318 560 Q316 470 330 400 Z';
const Torso: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={TORSO_D} c={pal.skin} st={st} />
		<Shp d="M452 410 Q470 470 468 560 Q458 572 440 578 Q460 500 452 410 Z" c={pal.skinDk} st={NO} />
		<ellipse cx={370} cy={446} rx={18} ry={9} fill={pal.skinLt} opacity={0.45} />
		<circle cx={400} cy={520} r={2.4} fill={pal.skinDk} />
	</g>
);

// ---------- GOLD NECKLACE and VAIJAYANTI MALA (long forest-flower garland) ----------
const NECK_BEADS = Array.from({length: 9}, (_, k) => quad([362, 396], [400, 440], [438, 396], k / 8));
const GAR = spline([[352, 402], [374, 470], [410, 522], [452, 566], [472, 604], [480, 664], [486, 728]], 10);
const Necklace: React.FC<{pal: KriPal}> = ({pal}) => (
	<g>
		<path d="M362 396 Q400 440 438 396" stroke={pal.goldDk} strokeWidth={4.4} fill="none" strokeLinecap="round" />
		{NECK_BEADS.map((p, i) => <circle key={i} cx={p[0]} cy={p[1] - 1} r={3.2} fill={pal.gold} />)}
	</g>
);
const Garland: React.FC<{pal: KriPal}> = ({pal}) => {
	const cols = [pal.petalP, pal.petalW, pal.petalU, pal.yellow];
	const flowers: React.ReactNode[] = [];
	for (let i = 4, n = 0; i < GAR.length - 2; i += 5, n++) {
		const [x, y] = GAR[i];
		flowers.push(<circle key={`f${i}`} cx={x} cy={y} r={6.2} fill={cols[n % cols.length]} />);
		flowers.push(<circle key={`c${i}`} cx={x} cy={y} r={1.8} fill={pal.gold} />);
		if (n % 2 === 1) {
			const [lx, ly] = GAR[i + 2] ?? GAR[i];
			flowers.push(<ellipse key={`l${i}`} cx={(x + lx) / 2 + 5} cy={(y + ly) / 2} rx={4.6} ry={2.4} fill={pal.leaf} transform={`rotate(-30 ${(x + lx) / 2 + 5} ${(y + ly) / 2})`} />);
		}
	}
	return (
		<g>
			<path d={pd(GAR)} stroke={pal.cord} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			{flowers}
		</g>
	);
};

// ---------- HEAD ----------
// Viewer-left half of the face. The right half is the mirror (MIRROR).
const FaceHalf: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(350, 312, 7, 11)} c={pal.skin} st={st} />
		<path d="M352 308 Q368 294 388 305 Q370 318 352 308 Z" fill={pal.eyeW} />
		<circle cx={372} cy={306} r={4.4} fill={pal.iris} />
		<circle cx={373.5} cy={304.5} r={1.2} fill={pal.eyeW} />
		<path d="M350 307 Q368 290 390 304" stroke={pal.kohl} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d="M356 313 Q370 318 386 309" stroke={pal.skinDk} strokeWidth={1.4} fill="none" opacity={0.6} />
		<path d="M352 289 Q370 280 390 288" stroke={pal.brow} strokeWidth={3.6} fill="none" strokeLinecap="round" />
		<ellipse cx={366} cy={328} rx={9} ry={5} fill={pal.skinLt} opacity={0.45} />
	</g>
);

// Mukut (crown): gold, peaked, sitting on the forehead; band edge at about y 284 (no gap).
const CROWN_PEAKS = 'M350 262 L352 226 L368 214 L380 180 L396 206 L400 170 L404 206 L420 180 L432 214 L448 226 L450 262 Q400 240 350 262 Z';
const CROWN_BAND = 'M346 284 Q400 258 454 284 L450 262 Q400 240 350 262 Z';
const Crown: React.FC<{pal: KriPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN_PEAKS} c={pal.gold} st={st} />
		<Shp d={CROWN_BAND} c={pal.gold} st={st} />
		<path d="M352 280 Q400 256 448 280" stroke={pal.goldDk} strokeWidth={2.4} fill="none" opacity={0.8} />
		<path d="M360 226 Q368 218 376 222 M440 226 Q432 218 424 222" stroke={pal.goldDk} strokeWidth={2} fill="none" strokeLinecap="round" />
		<circle cx={372} cy={266} r={3.6} fill={pal.blueGem} />
		<circle cx={428} cy={266} r={3.6} fill={pal.blueGem} />
		<circle cx={400} cy={262} r={5} fill={pal.ruby} />
		<circle cx={400} cy={216} r={4.2} fill={pal.emerald} />
		<circle cx={400} cy={170} r={6} fill={pal.goldLt} />
	</g>
);

// Figure, standing. Pass pal = monoKri(c) for a silhouette (figure only, no sun, no ground).
export const KrishnaFigure: React.FC<{pal?: KriPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? KRI;
	return (
		<g>
			{/* back: peacock feather (its base sits under the crown) and hair behind the head */}
			<Feather pal={P} st={st} />
			<Shp d={ell(400, 292, 56, 66)} c={P.hair} st={st} />
			{/* legs and feet (viewer right is a mirror of viewer left) */}
			<Leg pal={P} st={st} />
			<g transform={MIRROR}><Leg pal={P} st={st} /></g>
			{/* neck */}
			<Cap pts={[[400, 330], [400, 396]]} w={30} c={P.skin} st={st} />
			{/* arms first: the torso covers their roots */}
			<Arm L={ARM_REST} side={1} pal={P} st={st} />
			<Arm L={ARM_FLUTE} side={1} pal={P} st={st} />
			{/* torso, dhoti, waist band, necklace and garland */}
			<Torso pal={P} st={st} />
			<Dhoti pal={P} st={st} />
			<Kamarband pal={P} st={st} />
			<Necklace pal={P} />
			<Garland pal={P} />
			{/* head: skull, ears, face, earring, tilak, crown */}
			<Shp d={ell(400, 306, 50, 58)} c={P.skin} st={st} />
			<FaceHalf pal={P} st={st} />
			<g transform={MIRROR}><FaceHalf pal={P} st={st} /></g>
			<path d="M400 314 Q396 326 402 328 Q406 328 408 325" stroke={P.skinDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
			<path d="M386 340 Q400 351 414 340" stroke={P.mouth} strokeWidth={2.8} fill="none" strokeLinecap="round" />
			<path d="M400 284 L400 294" stroke={P.tilak} strokeWidth={3} strokeLinecap="round" />
			<circle cx={400} cy={298} r={2.4} fill={P.ruby} />
			<circle cx={347} cy={330} r={5} fill={P.gold} />
			<circle cx={347} cy={340} r={3.6} fill={P.gold} />
			<Crown pal={P} st={st} />
			{/* flute last: it lies over the cheek and the hand */}
			<Flute pal={P} st={st} />
		</g>
	);
};

// ---------- VRINDAVAN GOLDEN DUSK: kadamb tree, Yamuna, meadow, cows ----------
const BG = {
	sky: '#F6DDA6', skyMid: '#F2C885', glow: '#EBA85E', halo: '#FFF0BE', haloLt: '#FFFBE6',
	trunk: '#5A3A22', canopy: '#4F7F3E', canopyDk: '#2F5A2C', canopyLt: '#79A556', kadamb: '#F5C84C', kadambDk: '#D98E2B',
	water: '#3F7FB0', waterLt: '#9BC8E6', meadow: '#7C9446', meadowLt: '#A0B25C', ground: '#5E7A32',
	cowW: '#F4EEE0', cowB: '#9A6A3E', cowDk: '#6E4A2A',
};

const KADAMB_FLOWERS: V2[] = Array.from({length: 26}, (_, i): V2 => [622 + ((i * 37) % 160), 290 + ((i * 53) % 150)]);
const KadambTree: React.FC = () => (
	<g>
		<rect x={612} y={430} width={20} height={360} fill={BG.trunk} />
		<path d="M622 470 Q600 430 580 410 M624 450 Q652 420 672 404" stroke={BG.trunk} strokeWidth={9} fill="none" strokeLinecap="round" />
		{[[700, 330, 86], [628, 380, 70], [776, 372, 74], [690, 430, 80]].map(([x, y, r], i) => (
			<circle key={`c${i}`} cx={x} cy={y} r={r} fill={BG.canopy} />
		))}
		{[[650, 440, 58], [760, 440, 60]].map(([x, y, r], i) => (
			<circle key={`d${i}`} cx={x} cy={y} r={r} fill={BG.canopyDk} />
		))}
		<circle cx={700} cy={300} r={50} fill={BG.canopyLt} opacity={0.7} />
		{KADAMB_FLOWERS.map(([x, y], i) => (
			<g key={`k${i}`}>
				<circle cx={x} cy={y} r={4.6} fill={BG.kadamb} />
				<circle cx={x + 1} cy={y - 1} r={1.6} fill={BG.kadambDk} />
			</g>
		))}
	</g>
);

const Cow: React.FC<{x: number; y: number; s: number; flip?: boolean}> = ({x, y, s, flip = false}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
		<path d="M-46 -6 Q-56 10 -52 24" stroke={BG.cowDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		<rect x={-34} y={14} width={9} height={32} fill={BG.cowW} />
		<rect x={-14} y={14} width={9} height={32} fill={BG.cowW} />
		<rect x={14} y={14} width={9} height={32} fill={BG.cowW} />
		<rect x={30} y={14} width={9} height={32} fill={BG.cowW} />
		<ellipse cx={0} cy={0} rx={48} ry={26} fill={BG.cowW} />
		<ellipse cx={-10} cy={-6} rx={14} ry={9} fill={BG.cowB} />
		<ellipse cx={18} cy={6} rx={9} ry={6} fill={BG.cowB} />
		<ellipse cx={46} cy={-18} rx={16} ry={14} fill={BG.cowW} />
		<ellipse cx={58} cy={-10} rx={7} ry={6} fill={BG.cowB} />
		<path d="M44 -30 Q42 -40 50 -42" stroke={BG.kadamb} strokeWidth={3} fill="none" strokeLinecap="round" />
	</g>
);

export const KrishnaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1000} fill={BG.sky} />
		<rect x={-200} y={380} width={1200} height={260} fill={BG.skyMid} opacity={0.7} />
		<rect x={-200} y={560} width={1200} height={170} fill={BG.glow} opacity={0.5} />
		<circle cx={400} cy={300} r={250} fill={BG.halo} opacity={0.35} />
		<circle cx={400} cy={300} r={180} fill={BG.haloLt} opacity={0.3} />
		{/* left: a smaller tree, right: the kadamb */}
		<rect x={96} y={470} width={14} height={300} fill={BG.trunk} />
		{[[104, 400, 80], [160, 440, 60], [40, 440, 58]].map(([x, y, r], i) => (
			<circle key={`l${i}`} cx={x} cy={y} r={r} fill={BG.canopyDk} />
		))}
		<KadambTree />
		{/* Yamuna: a blue band with light ripples, then the meadow */}
		<path d="M-200 700 Q120 690 400 706 T1000 700 L1000 790 Q700 800 400 782 T-200 800 Z" fill={BG.water} />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<path key={i} d={`M${120 + i * 110} ${726 + (i % 2) * 26} q18 -4 36 0`} stroke={BG.waterLt} strokeWidth={2} fill="none" opacity={0.6} />
		))}
		<path d="M-200 790 Q400 770 1000 790 L1000 1160 L-200 1160 Z" fill={BG.meadow} />
		<ellipse cx={120} cy={840} rx={150} ry={20} fill={BG.meadowLt} opacity={0.4} />
		<ellipse cx={680} cy={850} rx={170} ry={20} fill={BG.meadowLt} opacity={0.4} />
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={BG.ground} />
		<Cow x={130} y={792} s={1} />
		<Cow x={672} y={786} s={0.9} flip />
	</g>
);

// Background and figure, for stills.
export const KrishnaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<KrishnaBG />
		<KrishnaFigure st={st} />
	</g>
);
