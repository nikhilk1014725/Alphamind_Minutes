import React from 'react';
import {Cap, Shp, pd, ell, type MannSt, type V2} from '../Mannequin';

// DURYODHANA, sketch-based draft (2026-11-16). Eldest Kaurava prince, master of the gada, proud and stubborn.
// Layout copies the bible sketch (scratchpad bible-media/40-duryodhana.png): sketch units 800 x 960, feet at about y 868.
// Owner rules: big strong body (chauda sharir); thick moustache; sharp proud eyes; huge gold crown with ruby,
// base sitting on the forehead (no gap, no float); dark gold engraved armour; deep red and black silk;
// heavy gold armlets; huge golden gada resting on the right shoulder; Hastinapur palace at dusk behind him.
// Face: proud and tight, human. Not a cartoon villain.
// Arms: ONE smooth outline each (no ring joints, no segments), clean round hands.
// Flat soft look, no outline by default, no cinematic suffix. Own file. Uses only Cap, Shp, pd, ell, MannSt, V2 from Mannequin.tsx.

const BASE = {
	skin: '#B5764C', skinDk: '#84502E', skinLt: '#D39A6C', ink: '#1E130C', eyeW: '#F3EDE0', iris: '#140D08',
	mouth: '#5A2620', brow: '#140D08', hair: '#17110D', hairDk: '#0A0605', moustache: '#140D09',
	gold: '#E6B43F', goldDk: '#9A6E18', goldLt: '#FFE08A', goldShade: '#B8861F',
	ruby: '#B3122A', rubyLt: '#EE4A5E',
	armour: '#8E6A22', armourDk: '#5C4312', engrave: '#E9C15A',
	red: '#7C1B1A', redDk: '#4B0E0D', redLt: '#A8312A',
	black: '#1C1411', blackLt: '#33261F',
};
export type DurPal = Record<keyof typeof BASE, string>;
export const DUR: DurPal = BASE;
export const monoDur = (c: string): DurPal => Object.keys(BASE).reduce((o, k) => ({...o, [k]: c}), {} as DurPal);

export const DUR_NO: MannSt = {ol: 0, ink: DUR.ink};
export const DUR_OUT: MannSt = {ol: 4, ink: DUR.ink};
const NO = DUR_NO;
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

// Flat band across a limb at sample i (armlet, grip wrap). No outline.
const bandD = (L: Limb, i: number, w: number, grow = 3): string => {
	const p = L.P[i], n = L.N[i], t: V2 = [n[1], -n[0]], r = L.R[i] + grow, h = w / 2;
	const q = (s: number, u: number): V2 => [p[0] + n[0] * s + t[0] * u, p[1] + n[1] * s + t[1] * u];
	return pd([q(-r, -h), q(r, -h), q(r, h), q(-r, h)]) + ' Z';
};

const dots = (y: number, xs: number[], r: number, c: string) =>
	xs.map((x) => <circle key={`${y}_${x}`} cx={x} cy={y} r={r} fill={c} />);

// ---------- ARMS: one centre line per arm, one outline, no segments. Heavy but natural. ----------
const ARM_KEYS: [number, number][] = [[0, 21], [0.25, 18], [0.55, 14], [0.8, 12.5], [1, 11]];
const armLine = (P0: V2[]): Limb => {
	const P = spline(P0, 12);
	return limb(P, radii(P.length, ARM_KEYS));
};
// Left arm (viewer left): hangs down, hand relaxed at the hip, slight bend at the elbow.
const ARM_L = armLine([[326, 418], [298, 486], [290, 548], [288, 606]]);
// Right arm (viewer right): hand grips the gada shaft low down.
const ARM_R = armLine([[474, 418], [502, 486], [508, 548], [520, 612]]);

// ---------- GADA: golden shaft from the right shoulder, gold flanged head resting on the shoulder ----------
const GADA_HEAD: V2 = [520, 396]; // head rests on the right shoulder top (shoulder root at 474, 418)
const GADA_S = spline([GADA_HEAD, [532, 648]], 10);
const SHAFT = limb(GADA_S, GADA_S.map(() => 6.5));
const Gada: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => {
	const [hx, hy] = GADA_HEAD;
	const knobs = Array.from({length: 8}, (_, k) => {
		const a = (Math.PI * 2 * k) / 8;
		return [hx + 30 * Math.cos(a), hy + 30 * Math.sin(a)] as V2;
	});
	return (
		<g>
			<Shp d={limbD(SHAFT)} c={pal.gold} st={st} />
			<g opacity={0.5}><Shp d={limbD(shade(SHAFT, 1))} c={pal.goldDk} st={NO} /></g>
			<Shp d={bandD(SHAFT, 9, 14, 2)} c={pal.goldDk} st={NO} />
			<Shp d={bandD(SHAFT, 2, 8, 2)} c={pal.goldLt} st={NO} />
			{/* head: outer gold ring, inner disc, knobs, cross ridges (like the bible sketch) */}
			<Shp d={ell(hx, hy, 38, 38)} c={pal.goldDk} st={st} />
			<Shp d={ell(hx, hy, 31, 31)} c={pal.gold} st={NO} />
			{knobs.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={5.5} fill={pal.goldLt} />)}
			<path d={`M${hx - 24} ${hy} L${hx + 24} ${hy} M${hx} ${hy - 24} L${hx} ${hy + 24}`} stroke={pal.goldDk} strokeWidth={4} strokeLinecap="round" />
			<circle cx={hx} cy={hy} r={8} fill={pal.goldLt} />
			<circle cx={hx} cy={hy} r={3.2} fill={pal.ruby} />
		</g>
	);
};

// ---------- LEGS / DHOTI: deep red silk with black pleats and a gold hem ----------
const DHOTI = 'M316 614 Q400 630 484 614 Q500 720 506 852 Q452 864 412 848 Q400 840 388 848 Q348 864 294 852 Q300 720 316 614 Z';
const Dhoti: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={DHOTI} c={pal.red} st={st} />
		<path d="M352 632 Q344 730 350 846 M384 634 Q378 740 384 846 M416 634 Q422 740 416 846 M448 632 Q456 730 450 846" stroke={pal.black} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85} />
		<path d="M300 850 Q400 868 500 850" stroke={pal.gold} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d="M336 690 Q340 760 336 830" stroke={pal.redLt} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
	</g>
);

// ---------- TORSO: red silk under-layer, dark gold engraved armour, gold belt ----------
const RED_VEST = 'M338 390 Q400 376 462 390 Q504 420 504 630 Q400 650 296 630 Q296 420 338 390 Z';
const KAV = 'M350 392 Q400 404 450 392 Q488 396 494 434 Q500 500 494 560 Q490 602 482 620 Q400 636 318 620 Q310 602 306 560 Q300 500 306 434 Q312 396 350 392 Z';
const KAV_SHADE = 'M456 420 Q484 470 480 540 Q478 596 470 622 Q488 602 492 556 Q498 500 490 434 Z';
const BELT = 'M314 604 Q400 620 486 604 L486 622 Q400 638 314 622 Z';
const Torso: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={RED_VEST} c={pal.red} st={st} />
		<Shp d={KAV} c={pal.armour} st={st} />
		<Shp d={KAV_SHADE} c={pal.armourDk} st={NO} />
		{/* engraving: collar arc, centre line, chest arcs, border, dot rows */}
		<path d="M346 404 Q400 438 454 404" stroke={pal.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
		<path d="M400 420 L400 616" stroke={pal.engrave} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.75} />
		<path d="M332 470 Q400 492 468 470" stroke={pal.engrave} strokeWidth={2.8} fill="none" strokeLinecap="round" />
		<path d="M324 530 Q400 552 476 530" stroke={pal.goldLt} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.85} />
		<path d="M340 448 Q356 430 372 448" stroke={pal.goldLt} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d="M428 448 Q444 430 460 448" stroke={pal.goldLt} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		{dots(452, [338, 352, 366, 434, 448, 462], 2.4, pal.engrave)}
		{dots(580, [330, 346, 362, 378, 422, 438, 454, 470], 2.2, pal.goldLt)}
		{/* gold kamarbandh (belt) with ruby buckle */}
		<Shp d={BELT} c={pal.gold} st={st} />
		<circle cx={400} cy={614} r={8} fill={pal.goldDk} />
		<circle cx={400} cy={614} r={5} fill={pal.ruby} />
		<circle cx={398.5} cy={612.5} r={1.8} fill={pal.rubyLt} />
	</g>
);

// Red silk shawl on the viewer-left shoulder, with a gold edge.
const SHAWL = 'M316 396 Q340 382 370 392 Q384 440 352 474 Q322 452 316 396 Z';
const Shawl: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={SHAWL} c={pal.redLt} st={st} />
		<path d="M316 396 Q322 440 352 474" stroke={pal.gold} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d="M352 404 Q362 430 350 462" stroke={pal.redDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
	</g>
);

// Thick gold armlet (bazubandh) on each upper arm: a band with a dark line in the middle.
const Armlet: React.FC<{L: Limb; pal: DurPal; st: MannSt}> = ({L, pal, st}) => (
	<g>
		<Shp d={bandD(L, 8, 14, 3)} c={pal.gold} st={st} />
		<Shp d={bandD(L, 8, 3, 3)} c={pal.goldDk} st={NO} />
	</g>
);

// Limb part (arm): one outline, a soft shade strip on one side.
const Part: React.FC<{L: Limb; pal: DurPal; st: MannSt}> = ({L, pal, st}) => (
	<g>
		<Shp d={limbD(L)} c={pal.skin} st={st} />
		<g opacity={0.3}><Shp d={limbD(shade(L, 1))} c={pal.skinDk} st={NO} /></g>
	</g>
);

// ---------- HEAD: strong jaw, tight eyes, heavy brows, thick moustache, proud smirk ----------
const EyeL: React.FC<{pal: DurPal}> = ({pal}) => (
	<g>
		<path d="M370 312 Q380 304 391 311 Q381 319 370 312 Z" fill={pal.eyeW} />
		<circle cx={382} cy={311} r={3.8} fill={pal.iris} />
		<circle cx={383.2} cy={309.8} r={1} fill={pal.eyeW} />
		<path d="M368 309 Q380 300 393 307" stroke={pal.ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />
		<path d="M372 316 Q381 318 390 314" stroke={pal.skinDk} strokeWidth={1.4} fill="none" opacity={0.55} />
		{/* heavy brow, pulled down toward the nose: proud and stern */}
		<path d="M366 292 Q380 286 396 300" stroke={pal.brow} strokeWidth={5.2} fill="none" strokeLinecap="round" />
	</g>
);
const Head: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		{/* ears with gold kundal */}
		<Shp d={ell(354, 322, 7, 12)} c={pal.skin} st={st} />
		<g transform={MIRROR}><Shp d={ell(354, 322, 7, 12)} c={pal.skin} st={st} /></g>
		<circle cx={352} cy={340} r={4.5} fill={pal.gold} />
		<circle cx={448} cy={340} r={4.5} fill={pal.gold} />
		{/* strong jaw under the skull */}
		<Shp d={ell(400, 352, 36, 22)} c={pal.skin} st={st} />
		<Shp d={ell(400, 318, 46, 52)} c={pal.skin} st={st} />
		<EyeL pal={pal} />
		<g transform={MIRROR}><EyeL pal={pal} /></g>
		{/* nose */}
		<path d="M400 320 Q394 334 402 337" stroke={pal.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		{/* thick curled moustache */}
		<Shp d="M356 340 Q372 326 400 336 Q428 326 444 340 Q434 348 420 342 Q400 350 380 342 Q366 348 356 340 Z" c={pal.moustache} st={st} />
		<path d="M356 340 Q348 334 350 326 M444 340 Q452 334 450 326" stroke={pal.moustache} strokeWidth={3.4} fill="none" strokeLinecap="round" />
		{/* mouth: tight, one corner up (proud smirk) */}
		<path d="M386 362 Q400 368 416 358" stroke={pal.mouth} strokeWidth={2.8} fill="none" strokeLinecap="round" />
		{/* cheek line: strong face */}
		<path d="M362 346 Q360 356 368 362" stroke={pal.skinDk} strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d="M438 346 Q440 356 432 362" stroke={pal.skinDk} strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.6} />
	</g>
);

// Heavy gold crown with a ruby. Band sits on the forehead (no gap), spikes rise above it.
const CROWN_SPIKES = 'M346 266 L336 196 L374 242 L400 184 L426 242 L464 196 L454 266 Q400 254 346 266 Z';
const CROWN_BAND = 'M346 262 Q400 252 454 262 L458 292 Q400 300 342 292 Z';
const Crown: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN_SPIKES} c={pal.gold} st={st} />
		<path d="M374 242 L380 220 M426 242 L420 220" stroke={pal.goldDk} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />
		<Shp d={CROWN_BAND} c={pal.goldShade} st={st} />
		<path d="M344 270 Q400 260 456 270" stroke={pal.goldLt} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M344 286 Q400 294 456 286" stroke={pal.goldDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		{dots(282, [358, 372, 386, 414, 428, 442], 2.2, pal.goldLt)}
		{/* ruby on the front, and small rubies on the spike tips */}
		<circle cx={400} cy={274} r={8} fill={pal.ruby} />
		<circle cx={398} cy={271.5} r={2.6} fill={pal.rubyLt} />
		<circle cx={336} cy={196} r={3.6} fill={pal.ruby} />
		<circle cx={464} cy={196} r={3.6} fill={pal.ruby} />
		<circle cx={400} cy={184} r={4.4} fill={pal.ruby} />
	</g>
);

// ---------- FIGURE, standing on the ground. Pass pal = monoDur(c) for a silhouette (figure only). ----------
export const DuryodhanaFigure: React.FC<{pal?: DurPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? DUR;
	return (
		<g>
			{/* feet (under the dhoti hem) */}
			<Shp d={ell(350, 868, 34, 10)} c={P.skin} st={st} />
			<g transform={MIRROR}><Shp d={ell(350, 868, 34, 10)} c={P.skin} st={st} /></g>
			<Dhoti pal={P} st={st} />
			{/* neck, torso */}
			<Cap pts={[[400, 340], [400, 404]]} w={44} c={P.skin} st={st} />
			<Torso pal={P} st={st} />
			{/* arms (one outline each), armlets */}
			<Part L={ARM_L} pal={P} st={st} />
			<Part L={ARM_R} pal={P} st={st} />
			<Armlet L={ARM_L} pal={P} st={st} />
			<Armlet L={ARM_R} pal={P} st={st} />
			{/* gada: shaft, then the head resting on the right shoulder */}
			<Gada pal={P} st={st} />
			<Shawl pal={P} st={st} />
			{/* head, crown on top */}
			{/* head and crown, 12% bigger (regal, big-headed hero look) */}
			<g transform="translate(400 330) scale(1.12) translate(-400 -330)">
				<Head pal={P} st={st} />
				<Crown pal={P} st={st} />
			</g>
		</g>
	);
};

// ---------- BACKGROUND: Hastinapur palace at dusk, sun, flags (bible layout) ----------
const BG = {
	sky: '#8B3A2E', sun: '#CC6F3A', ground: '#8B5A3C', groundDk: '#5C4632', dust: '#B88A5A',
	flagR: '#B0302A', flagO: '#D98A2E', flagB: '#2E5C8A', pole: '#4A3024',
	palace: '#5E2620', palaceDk: '#44190F', window: '#F0B45A',
};
export const DuryodhanaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1000} fill={BG.sky} />
		<circle cx={400} cy={330} r={236} fill={BG.sun} />
		{/* Hastinapur palace behind the figure: base wall, central hall with dome, side towers */}
		<rect x={170} y={560} width={460} height={150} fill={BG.palace} />
		<rect x={330} y={452} width={140} height={120} fill={BG.palace} />
		<path d="M330 452 Q400 362 470 452 Z" fill={BG.palace} />
		<rect x={396} y={340} width={8} height={30} fill={BG.palace} />
		<circle cx={400} cy={338} r={5} fill={BG.palaceDk} />
		<rect x={170} y={500} width={56} height={210} fill={BG.palace} />
		<path d="M168 500 L198 430 L228 500 Z" fill={BG.palace} />
		<rect x={574} y={500} width={56} height={210} fill={BG.palace} />
		<path d="M572 500 L602 430 L632 500 Z" fill={BG.palace} />
		{[200, 240, 280, 520, 560, 600].map((x) => (
			<rect key={x} x={x - 4} y={590} width={8} height={16} fill={BG.window} opacity={0.85} />
		))}
		{[360, 440].map((x) => (
			<rect key={x} x={x - 5} y={478} width={10} height={18} fill={BG.window} opacity={0.85} />
		))}
		{/* ground */}
		<path d="M-200 728 L1000 672 L1000 1200 L-200 1200 Z" fill={BG.ground} />
		{[0, 110, 220, 330, 440, 550, 660, 770].map((x) => (
			<path key={x} d={`M${x} 604 Q${x + 40} 586 ${x + 80} 604`} stroke={BG.dust} strokeWidth={4} fill="none" strokeLinecap="round" />
		))}
		{/* flags on poles (bible layout) */}
		<rect x={96} y={420} width={6} height={300} fill={BG.pole} />
		<path d="M102 430 L180 452 L102 474 Z" fill={BG.flagR} />
		<rect x={598} y={420} width={6} height={300} fill={BG.pole} />
		<path d="M604 430 L680 452 L604 474 Z" fill={BG.flagO} />
		<rect x={676} y={420} width={6} height={300} fill={BG.pole} />
		<path d="M682 430 L760 452 L682 474 Z" fill={BG.flagB} />
		{/* dark ground shadow under the feet */}
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={BG.groundDk} />
	</g>
);

// Background and figure, for stills.
export const DuryodhanaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<DuryodhanaBG />
		<DuryodhanaFigure st={st} />
	</g>
);
