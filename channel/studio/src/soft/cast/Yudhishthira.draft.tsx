import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// YUDHISHTHIRA, sketch-based draft (2026-11-16). Eldest Pandava, Dharmaraja, never told a lie.
// Copies the bible sketch layout (scratchpad bible-media/41-yudhishthira.png): sketch units 800 x 960, feet at about y 868.
// Owner rules: calm, gentle, righteous king; neatly trimmed moustache and small beard; soft thoughtful eyes;
// Vaishnav U tilak on the forehead; gold crown sitting on the head (no gap, no float); cream and gold dhoti,
// white shawl over the left shoulder; tall spear in the viewer-left hand, right hand raised in blessing;
// NO heavy armour (court scene); Indraprastha sabha behind (carved pillars, arch);
// arms are ONE smooth outline each (no ring joints, no segments), hands clean.
// Flat soft look, no outline by default, no cinematic suffix. Own file. Uses only Cap, Shp, pd, ell, rr, MannSt, V2 from Mannequin.tsx.

const BASE = {
	skin: '#C68B5B', skinDk: '#9C6240', skinLt: '#DDA878', ink: '#2A1C12', eyeW: '#F3EEE2', iris: '#1A110B',
	brow: '#2A1C12', mouth: '#7A3A2A', beard: '#3B2A1B', moustache: '#231710',
	gold: '#E9B94A', goldDk: '#B07E1E', goldLt: '#FFE38A', gem: '#C8312B', emerald: '#2F8A5A',
	cream: '#F3E3C0', creamDk: '#CDBE97', white: '#F7F6F2', whiteDk: '#CFCBC1',
	tilak: '#F7F6F2', tilakRed: '#B8322A',
	wood: '#8A6428', woodDk: '#5C4118', silver: '#D2D8E3', silverLt: '#FBFCFE',
};
export type YudPal = Record<keyof typeof BASE, string>;
export const YUD: YudPal = BASE;
export const monoYud = (c: string): YudPal => Object.keys(BASE).reduce((o, k) => ({...o, [k]: c}), {} as YudPal);

export const YUD_NO: MannSt = {ol: 0, ink: BASE.ink};
export const YUD_OUT: MannSt = {ol: 4, ink: BASE.ink};
const NO = YUD_NO;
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

// Flat band across a limb at sample i (gold armlet / bracelet). No outline.
const bandD = (L: Limb, i: number, w: number, grow = 2): string => {
	const p = L.P[i], n = L.N[i], t: V2 = [n[1], -n[0]], r = L.R[i] + grow, h = w / 2;
	const q = (s: number, u: number): V2 => [p[0] + n[0] * s + t[0] * u, p[1] + n[1] * s + t[1] * u];
	return pd([q(-r, -h), q(r, -h), q(r, h), q(-r, h)]) + ' Z';
};

const dots = (y: number, xs: number[], r: number, c: string) =>
	xs.map((x) => <circle key={`${y}_${x}`} cx={x} cy={y} r={r} fill={c} />);

// ---------- ARMS: one centre line per arm (shoulder, elbow, wrist, hand), one outline, no segments ----------
const ARM_KEYS: [number, number][] = [[0, 17], [0.3, 12.5], [0.7, 9.5], [1, 11]];
const armLine = (P0: V2[], keys: [number, number][] = ARM_KEYS): Limb => {
	const P = spline(P0, 12);
	return limb(P, radii(P.length, keys));
};
// Spear arm (viewer left): upper arm down, forearm holds the spear shaft in front of the body.
const ARM_SPEAR = armLine([[330, 428], [304, 488], [288, 546], [280, 602]]);
// Blessing arm (viewer right): elbow out, forearm up, open hand raised near the shoulder (abhaya / ashirwad).
const ARM_BLESS = armLine(
	[[470, 428], [512, 482], [530, 444], [534, 402]],
	[[0, 17], [0.3, 11.5], [0.6, 9], [0.85, 10.5], [1, 13]],
);

// ---------- SPEAR: silver head, long wood shaft (viewer left, drawn behind the hand) ----------
const SHAFT_X = 276;
const Spear: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={rr(SHAFT_X - 3.5, 404, 7, 422, 3)} c={pal.wood} st={st} />
		<Shp d={pd([[SHAFT_X, 344], [SHAFT_X + 16, 404], [SHAFT_X - 16, 404]]) + ' Z'} c={pal.silver} st={st} />
		<Shp d={rr(SHAFT_X - 8, 398, 16, 10, 3)} c={pal.goldDk} st={NO} />
	</g>
);

// Limb part (arm): one outline, a soft shade strip, optional gold band.
const Part: React.FC<{L: Limb; pal: YudPal; st: MannSt}> = ({L, pal, st}) => (
	<g>
		<Shp d={limbD(L)} c={pal.skin} st={st} />
		<g opacity={0.3}><Shp d={limbD(shade(L, 1))} c={pal.skinDk} st={NO} /></g>
	</g>
);

// ---------- DHOTI (cream, pleats, hem fringe) ----------
const DHOTI = 'M318 594 Q400 606 482 594 Q500 700 506 852 Q452 866 412 850 Q400 844 388 850 Q348 866 294 852 Q300 700 318 594 Z';
const FRINGE = Array.from({length: 17}, (_, i) => {
	const x = 302 + i * 12;
	return `M${x} 852 L${x - 1.5} 860`;
}).join(' ');
const Dhoti: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={DHOTI} c={pal.cream} st={st} />
		<path d="M354 612 Q346 720 352 842 M384 612 Q378 720 384 842 M416 612 Q422 720 416 842 M446 612 Q454 720 448 842" stroke={pal.creamDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d={FRINGE} stroke={pal.creamDk} strokeWidth={2} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- FEET (bare, sandals' edge hidden under the hem) ----------
const Feet: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(350, 868, 36, 11)} c={pal.skin} st={st} />
		<Shp d={ell(450, 868, 36, 11)} c={pal.skin} st={st} />
	</g>
);

// ---------- BELT, NECKLACE, SASH ----------
const Belt: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={rr(316, 578, 168, 22, 8)} c={pal.gold} st={st} />
		{dots(589, [330, 344, 358, 372, 386, 400, 414, 428, 442, 456, 470], 2, pal.goldDk)}
	</g>
);
const Necklace: React.FC<{pal: YudPal}> = ({pal}) => (
	<g>
		<path d="M352 408 Q400 462 448 408" stroke={pal.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
		<circle cx={400} cy={444} r={9} fill={pal.gold} />
		<circle cx={400} cy={444} r={6.5} fill={pal.gem} />
	</g>
);
// White shawl (uttariya) from the left shoulder to the right hip.
const SASH = 'M324 402 L364 396 L490 574 L458 600 Z';
const Sash: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={SASH} c={pal.white} st={st} />
		<path d="M352 406 L474 582" stroke={pal.whiteDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- TORSO (smooth shoulders, natural waist) ----------
const TORSO = 'M322 420 Q336 400 400 396 Q464 400 478 420 Q488 480 484 586 Q400 598 316 586 Q312 480 322 420 Z';
const TORSO_SHADE = 'M452 420 Q470 480 466 586 L484 586 Q488 480 478 420 Z';

// ---------- HEAD: calm eyes, neat moustache, small beard, U tilak; crown on top ----------
const Eye: React.FC<{pal: YudPal}> = ({pal}) => (
	<g>
		<ellipse cx={380} cy={304} rx={9} ry={4.4} fill={pal.eyeW} />
		<circle cx={381} cy={304.5} r={3.4} fill={pal.iris} />
		<circle cx={382.2} cy={303.3} r={1} fill={pal.eyeW} />
		<path d="M370 301 Q380 294 390 301" stroke={pal.ink} strokeWidth={2.8} fill="none" strokeLinecap="round" />
		<path d="M372 308 Q380 311 388 308" stroke={pal.skinDk} strokeWidth={1.3} fill="none" opacity={0.6} />
		<path d="M366 292 Q378 285 392 290" stroke={pal.brow} strokeWidth={3.2} fill="none" strokeLinecap="round" />
	</g>
);
const BEARD = 'M354 326 Q352 362 370 376 Q400 386 430 376 Q448 362 446 326 Q440 348 422 356 Q400 364 378 356 Q360 348 354 326 Z';
const MOUSTACHE = 'M372 344 Q386 336 400 340 Q414 336 428 344 Q414 350 400 346 Q386 350 372 344 Z';
const Head: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		{/* ears and gold earrings */}
		<Shp d={ell(344, 318, 9, 13)} c={pal.skin} st={st} />
		<g transform={MIRROR}><Shp d={ell(344, 318, 9, 13)} c={pal.skin} st={st} /></g>
		<circle cx={345} cy={340} r={5} fill={pal.gold} />
		<circle cx={455} cy={340} r={5} fill={pal.gold} />
		{/* head */}
		<Shp d={ell(400, 312, 56, 62)} c={pal.skin} st={st} />
		<Eye pal={pal} />
		<g transform={MIRROR}><Eye pal={pal} /></g>
		<path d="M400 312 Q395 324 402 328" stroke={pal.skinDk} strokeWidth={2} fill="none" strokeLinecap="round" />
		{/* small trimmed beard and neat moustache */}
		<Shp d={BEARD} c={pal.beard} st={st} />
		<Shp d={MOUSTACHE} c={pal.moustache} st={st} />
		<path d="M388 354 Q400 362 412 354" stroke={pal.mouth} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		{/* Vaishnav U tilak: white U with a red centre line */}
		<path d="M386 276 Q388 302 400 302 Q412 302 414 276" stroke={pal.tilak} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d="M400 274 L400 298" stroke={pal.tilakRed} strokeWidth={3.2} fill="none" strokeLinecap="round" />
	</g>
);

// Gold crown: five-point band, pearl row, red centre jewel, green side jewels. Base sits on the forehead (curved bottom).
const CROWN_BODY = pd([[342, 240], [352, 178], [374, 216], [400, 152], [426, 216], [448, 178], [458, 240]]) + ' Z';
const CROWN_BAND = 'M340 236 L460 236 L462 254 Q400 276 338 254 Z';
const Crown: React.FC<{pal: YudPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN_BODY} c={pal.gold} st={st} />
		<Shp d={CROWN_BAND} c={pal.goldDk} st={st} />
		{dots(244, [352, 372, 392, 408, 428, 448], 2.2, pal.goldLt)}
		<circle cx={352} cy={178} r={3.2} fill={pal.gem} />
		<circle cx={448} cy={178} r={3.2} fill={pal.gem} />
		<circle cx={400} cy={216} r={7} fill={pal.gem} />
		<circle cx={366} cy={226} r={5} fill={pal.emerald} />
		<circle cx={434} cy={226} r={5} fill={pal.emerald} />
	</g>
);

// ---------- FIGURE, standing on the sabha floor. Pass pal = monoYud(c) for a silhouette (figure only). ----------
export const YudhishthiraFigure: React.FC<{pal?: YudPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? YUD;
	const nS = ARM_SPEAR.P.length, nB = ARM_BLESS.P.length;
	return (
		<g>
			{/* spear first (behind the grip) */}
			<Spear pal={P} st={st} />
			{/* feet, dhoti, torso, neck */}
			<Feet pal={P} st={st} />
			<Dhoti pal={P} st={st} />
			<Shp d={TORSO} c={P.skin} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
			<Cap pts={[[400, 350], [400, 410]]} w={28} c={P.skin} st={st} />
			<Belt pal={P} st={st} />
			<Necklace pal={P} />
			{/* arms: one outline each, gold bands at the wrists */}
			<Part L={ARM_SPEAR} pal={P} st={st} />
			<g opacity={1}><Shp d={bandD(ARM_SPEAR, Math.round(0.86 * (nS - 1)), 9, 2)} c={P.gold} st={NO} /></g>
			<Part L={ARM_BLESS} pal={P} st={st} />
			<g opacity={1}><Shp d={bandD(ARM_BLESS, Math.round(0.7 * (nB - 1)), 9, 2)} c={P.gold} st={NO} /></g>
			{/* thumb of the raised hand */}
			<g transform="rotate(-20 522 420)"><Shp d={ell(522, 420, 5, 10)} c={P.skin} st={st} /></g>
			{/* white shawl over the left shoulder, over the arm root */}
			<Sash pal={P} st={st} />
			{/* head and crown */}
			<Head pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

// ---------- BACKGROUND: Indraprastha sabha (arch, carved pillars, floor) ----------
const BG = {
	wall: '#E9C79C', sun: '#F7E4BE', arch: '#D2B890', pillar: '#CDAB7E', capital: '#B8905F',
	carve: '#8E6A3E', floorBand: '#C4A577', floor: '#5C4632',
};
const Pillar: React.FC = () => (
	<g>
		<rect x={60} y={248} width={80} height={600} fill={BG.pillar} />
		<rect x={48} y={220} width={104} height={28} fill={BG.capital} />
		<rect x={48} y={842} width={104} height={22} fill={BG.capital} />
		{[300, 420, 540, 660].map((y) => <rect key={y} x={60} y={y} width={80} height={5} fill={BG.carve} />)}
		{[330, 450, 570, 690].map((y) => <React.Fragment key={y}>{dots(y, [70, 84, 98, 112, 126, 140], 2.6, BG.carve)}</React.Fragment>)}
		{[370, 490, 610, 730].map((y) => <path key={y} d={`M100 ${y} L111 ${y + 12} L100 ${y + 24} L89 ${y + 12} Z`} fill={BG.carve} />)}
	</g>
);
export const YudhishthiraBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1000} fill={BG.wall} />
		<circle cx={400} cy={330} r={236} fill={BG.sun} />
		{/* arch of the sabha */}
		<path d="M130 270 Q400 30 670 270 L670 290 Q400 52 130 290 Z" fill={BG.arch} opacity={0.85} />
		{/* carved pillars, left and mirrored right */}
		<Pillar />
		<g transform={MIRROR}><Pillar /></g>
		<rect x={-200} y={800} width={1200} height={400} fill={BG.floorBand} opacity={0.5} />
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={BG.floor} />
	</g>
);

// Background and figure, for stills.
export const YudhishthiraScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<YudhishthiraBG />
		<YudhishthiraFigure st={st} />
	</g>
);
