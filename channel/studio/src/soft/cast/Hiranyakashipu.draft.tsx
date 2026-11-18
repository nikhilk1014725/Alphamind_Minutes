import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// HIRANYAKASHIPU, sketch-based draft (2026-11-16). Asur emperor, father of Prahlad.
// Copies the bible sketch look (scratchpad bible-media/25-hiranyakashipu.png): sketch units 800 x 960, feet about y 862.
// Owner rules: dark bronze skin, thick moustache, fierce eyes, heavy gold crown with rubies (base sits on the skull, no gap),
// dark gold engraved armour, black and red royal silk, heavy gold chain, curved sword (talwar).
// No horns, no devil features: a powerful human king in royal dress. Arms slim and natural (no tube, no ring joints).
// Background: vast dark palace, stone pillars, braziers with red glow.
// Flat soft look, no outline by default. No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'skinLt', 'ink', 'eyeW', 'iris', 'mouth', 'brow', 'hair', 'moustache',
	'gold', 'goldDk', 'goldLt', 'engrave', 'ruby', 'rubyLt', 'red', 'black', 'pants', 'pantsDk',
	'blade', 'bladeDk', 'grip', 'shoe',
] as const;
export type HiranyakashipuPal = Record<(typeof KEYS)[number], string>;

export const HIR: HiranyakashipuPal = {
	skin: '#6E4B30', skinDk: '#4E3320', skinLt: '#8C6442', ink: '#1E1410', eyeW: '#F2EBDD', iris: '#1A120D', mouth: '#6E2A22',
	brow: '#14100D', hair: '#15100D', moustache: '#0F0B09',
	gold: '#D9A43A', goldDk: '#8E6216', goldLt: '#F3D271', engrave: '#7A4E12', ruby: '#C41E2A', rubyLt: '#F0606A',
	red: '#A3231F', black: '#15110F', pants: '#5A1818', pantsDk: '#3A0E0E',
	blade: '#D7D9DE', bladeDk: '#8B9099', grip: '#1E1410', shoe: '#15110F',
};
export const monoHir = (c: string): HiranyakashipuPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as HiranyakashipuPal);

export const HIR_NO: MannSt = {ol: 0, ink: HIR.ink};
export const HIR_OUT: MannSt = {ol: 4, ink: HIR.ink};
const NO = HIR_NO;

// Palace palette (sketch colours, darkened for a dark palace with red braziers).
const KH = {
	wall: '#3F2A3C', wallDk: '#24182A', halo: '#7B3A38', stone: '#4D3A4A', stoneLt: '#614C5E', stoneDk: '#2C202F',
	carve: '#2A1D2A', floor: '#2B1E28', floorLt: '#3D2C38', fire: '#F0782C', fireLt: '#F7C75A', brazier: '#8A6A2A', brazierDk: '#5B4216',
};

// Tapered segment as a closed path: width wa at a, width wb at b.
const taper = (a: V2, b: V2, wa: number, wb: number): string => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
	const nx = -dy / L, ny = dx / L;
	return pd([
		[a[0] + (nx * wa) / 2, a[1] + (ny * wa) / 2], [b[0] + (nx * wb) / 2, b[1] + (ny * wb) / 2],
		[b[0] - (nx * wb) / 2, b[1] - (ny * wb) / 2], [a[0] - (nx * wa) / 2, a[1] - (ny * wa) / 2],
	]) + ' Z';
};
const nrm = (a: V2, b: V2): V2 => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
	return [-dy / L, dx / L];
};
const off = (p: V2, n: V2, k: number): V2 => [p[0] + n[0] * k, p[1] + n[1] * k];
// Points along a quadratic curve (a, control c, b), n points, for dot rows and chains.
const qpts = (a: V2, c: V2, b: V2, n: number): V2[] => Array.from({length: n}, (_, i) => {
	const t = i / (n - 1), u = 1 - t;
	return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]] as V2;
});
// Two points across a limb at fraction t (for an armlet or a wrist kada).
const band = (a: V2, b: V2, t: number, half: number): V2[] => {
	const n = nrm(a, b);
	const p: V2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
	return [off(p, n, half), off(p, n, -half)];
};

// Slim arm: tapered upper arm and forearm, soft elbow, darker strip for volume (no tube, no ring joints).
const Arm: React.FC<{sh: V2; el: V2; hand: V2; pal: HiranyakashipuPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 26, 20)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 20, 14)} c={pal.skin} st={st} />
			<g opacity={0.3}>
				<Shp d={taper(off(sh, n1, 9), off(el, n1, 9), 8, 7)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 6), off(hand, n2, 5), 5, 4)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Fist: mitten shape with a thumb on the upper side and knuckle lines.
const Fist: React.FC<{el: V2; hand: V2; pal: HiranyakashipuPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 9);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 13, 13)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 5, 8)} c={pal.skin} st={st} />
			<path d={`M${hand[0] - 9} ${hand[1] - 5} Q${hand[0]} ${hand[1] - 9} ${hand[0] + 9} ${hand[1] - 5}`} stroke={pal.skinDk} strokeWidth={1.6} fill="none" opacity={0.45} strokeLinecap="round" />
		</g>
	);
};

// Eye: fierce, heavy upper lid angled down toward the nose. flip = right eye.
const Eye: React.FC<{x: number; y: number; flip?: boolean; pal: HiranyakashipuPal}> = ({x, y, flip = false, pal}) => {
	const outerX = x + (flip ? 11 : -11), innerX = x + (flip ? -11 : 11);
	return (
		<g>
			<ellipse cx={x} cy={y} rx={12} ry={6.5} fill={pal.eyeW} />
			<circle cx={x + (flip ? -2 : 2)} cy={y + 0.5} r={4.8} fill={pal.iris} />
			<circle cx={x + (flip ? -4 : 0)} cy={y - 1.5} r={1.2} fill="#FFFFFF" opacity={0.8} />
			<path d={`M${outerX} ${y - 7} Q${x} ${y - 13} ${innerX} ${y - 3}`} stroke={pal.ink} strokeWidth={3.6} fill="none" strokeLinecap="round" />
			<ellipse cx={x} cy={y + 9} rx={9} ry={2.4} fill={pal.skinDk} opacity={0.35} />
		</g>
	);
};

// Head: round face, small ears with gold drops, heavy angry brows, fierce eyes, broad nose, scowl under the moustache.
const Head: React.FC<{pal: HiranyakashipuPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(342, 312, 9, 14)} c={pal.skin} st={st} />
		<Shp d={ell(458, 312, 9, 14)} c={pal.skin} st={st} />
		<circle cx={340} cy={334} r={5} fill={pal.gold} />
		<circle cx={460} cy={334} r={5} fill={pal.gold} />
		<Shp d={ell(400, 310, 58, 64)} c={pal.skin} st={st} />
		<circle cx={360} cy={326} r={10} fill={pal.skinLt} opacity={0.22} />
		<circle cx={440} cy={326} r={10} fill={pal.skinLt} opacity={0.22} />
		<path d="M346 282 Q372 274 392 294 M454 282 Q428 274 408 294" stroke={pal.brow} strokeWidth={6} fill="none" strokeLinecap="round" />
		<Eye x={372} y={306} pal={pal} />
		<Eye x={428} y={306} flip pal={pal} />
		<path d="M400 316 Q394 330 398 334 Q400 336 404 334 Q408 330 400 316" stroke={pal.skinDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
		<path d="M389 364 Q400 359 411 364" stroke={pal.mouth} strokeWidth={3} fill="none" strokeLinecap="round" />
		{/* thick upturned moustache, sits over the upper lip */}
		<path d="M368 346 Q384 338 400 346 Q416 338 432 346 Q418 356 400 352 Q382 356 368 346 Z" fill={pal.moustache} />
		<path d="M370 346 Q352 346 344 328" stroke={pal.moustache} strokeWidth={9} fill="none" strokeLinecap="round" />
		<path d="M430 346 Q448 346 456 328" stroke={pal.moustache} strokeWidth={9} fill="none" strokeLinecap="round" />
	</g>
);

// Heavy gold crown. Base curve follows the top of the skull (sits on the forehead, no gap).
// Five tall points, centre highest. Ruby in the centre of the band, rubies on the sides.
const CROWN = 'M346 292 L338 236 L346 198 L366 230 L378 168 L392 220 L400 144 L408 220 L422 168 L434 230 L454 198 L462 236 L454 292 Q400 228 346 292 Z';
const Crown: React.FC<{pal: HiranyakashipuPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M350 270 Q400 240 450 270" stroke={pal.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		{qpts([356, 262], [400, 236], [444, 262], 13).map((p, i) => (
			<circle key={`cd${i}`} cx={p[0]} cy={p[1]} r={i % 2 ? 1.5 : 2.2} fill={pal.goldDk} />
		))}
		<circle cx={400} cy={252} r={9} fill={pal.ruby} />
		<circle cx={397} cy={249} r={2.8} fill={pal.rubyLt} />
		<circle cx={366} cy={266} r={4.5} fill={pal.ruby} />
		<circle cx={434} cy={266} r={4.5} fill={pal.ruby} />
		<circle cx={378} cy={180} r={2.6} fill={pal.ruby} />
		<circle cx={422} cy={180} r={2.6} fill={pal.ruby} />
		<circle cx={344} cy={236} r={2.2} fill={pal.goldDk} />
		<circle cx={456} cy={236} r={2.2} fill={pal.goldDk} />
	</g>
);

// Figure, standing. Pass pal = monoHir(c) for a silhouette (figure only, no braziers, no background).
export const HiranyakashipuFigure: React.FC<{pal?: HiranyakashipuPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? HIR;
	const ARMOUR = 'M368 400 Q400 420 432 400 Q470 398 486 418 Q496 440 492 500 Q488 548 484 582 L316 582 Q312 548 308 500 Q304 440 314 418 Q330 398 368 400 Z';
	const ARMOUR_SHADE = 'M432 400 Q470 398 486 418 Q496 440 492 500 Q488 548 484 582 L444 582 Q456 530 452 480 Q450 430 432 400 Z';
	const RED_COLLAR = 'M366 394 L434 394 L420 406 Q400 424 380 406 Z';
	const LEG_L = taper([352, 596], [344, 846], 78, 62);
	const LEG_R = taper([448, 596], [456, 846], 78, 62);
	const SASH_A: V2 = [482, 420], SASH_B: V2 = [326, 586];
	const sn = nrm(SASH_A, SASH_B);
	const SH_L: V2 = [322, 432], EL_L: V2 = [296, 520], HD_L: V2 = [282, 606];
	const SH_R: V2 = [478, 432], EL_R: V2 = [556, 456], HD_R: V2 = [588, 382];
	// Curved talwar: convex edge out to the right, thin spine on the inner side.
	const BLADE = 'M582 362 Q652 262 606 146 L598 148 Q624 262 590 362 Z';
	return (
		<g>
			{/* hair at the back of the head */}
			<Shp d={ell(346, 298, 8, 18)} c={P.hair} st={st} />
			<Shp d={ell(454, 298, 8, 18)} c={P.hair} st={st} />
			{/* neck, red silk collar, dark gold armour with engraved lines */}
			<Cap pts={[[400, 356], [400, 400]]} w={30} c={P.skin} st={st} />
			<Shp d={RED_COLLAR} c={P.red} st={st} />
			{/* legs: dark red silk, black side borders, gold hem; fold lines */}
			<Shp d={LEG_L} c={P.pants} st={st} />
			<Shp d={LEG_R} c={P.pants} st={st} />
			<Shp d={rr(314, 586, 172, 30, 4)} c={P.pants} st={NO} />
			<Cap pts={[[354, 622], [348, 760]]} w={3} c={P.pantsDk} st={NO} />
			<Cap pts={[[446, 622], [452, 760]]} w={3} c={P.pantsDk} st={NO} />
			<Cap pts={[[316, 600], [314, 840]]} w={5} c={P.black} st={NO} />
			<Cap pts={[[484, 600], [486, 840]]} w={5} c={P.black} st={NO} />
			<Cap pts={[[322, 806], [384, 808]]} w={3} c={P.gold} st={NO} />
			<Cap pts={[[478, 806], [416, 808]]} w={3} c={P.gold} st={NO} />
			<Shp d={ell(338, 858, 30, 11)} c={P.shoe} st={st} />
			<Shp d={ell(462, 858, 30, 11)} c={P.shoe} st={st} />
			{/* armour body */}
			<Shp d={ARMOUR} c={P.gold} st={st} />
			<g opacity={0.3}><Shp d={ARMOUR_SHADE} c={P.goldDk} st={NO} /></g>
			<Cap pts={[[312, 436], [310, 572]]} w={5} c={P.red} st={NO} />
			<Cap pts={[[488, 436], [490, 572]]} w={5} c={P.red} st={NO} />
			<Cap pts={[[400, 432], [400, 576]]} w={2.6} c={P.engrave} st={NO} />
			<path d="M326 478 Q400 506 474 478 M324 528 Q400 556 476 528" stroke={P.engrave} strokeWidth={3} fill="none" strokeLinecap="round" />
			{qpts([340, 428], [400, 452], [460, 428], 11).map((p, i) => (
				<circle key={`ad${i}`} cx={p[0]} cy={p[1]} r={i % 2 ? 1.6 : 2.6} fill={P.goldLt} />
			))}
			{qpts([330, 500], [400, 534], [470, 500], 9).map((p, i) => (
				<circle key={`bd${i}`} cx={p[0]} cy={p[1]} r={i % 2 ? 1.4 : 2.2} fill={P.goldLt} />
			))}
			{/* arms (bare, slim, dark bronze), armlets and wrist kadas */}
			<Arm sh={SH_L} el={EL_L} hand={HD_L} pal={P} st={st} />
			<Cap pts={band(SH_L, EL_L, 0.42, 11)} w={7} c={P.gold} st={st} />
			<Cap pts={band(EL_L, HD_L, 0.86, 9)} w={5} c={P.gold} st={st} />
			<Fist el={EL_L} hand={HD_L} pal={P} st={st} />
			<Arm sh={SH_R} el={EL_R} hand={HD_R} pal={P} st={st} />
			<Cap pts={band(SH_R, EL_R, 0.42, 11)} w={7} c={P.gold} st={st} />
			<Cap pts={band(EL_R, HD_R, 0.8, 8)} w={5} c={P.gold} st={st} />
			{/* talwar: blade, guard, grip, fist, pommel */}
			<Shp d={BLADE} c={P.blade} st={st} />
			<path d="M590 362 Q624 262 598 148" stroke={P.bladeDk} strokeWidth={2} fill="none" strokeLinecap="round" />
			<Cap pts={[[570, 366], [604, 358]]} w={7} c={P.gold} st={st} />
			<Cap pts={[[588, 384], [586, 366]]} w={9} c={P.grip} st={st} />
			<Fist el={EL_R} hand={HD_R} pal={P} st={st} />
			<circle cx={590} cy={402} r={5.5} fill={P.gold} />
			{/* heavy gold chain with ruby pendant */}
			{qpts([356, 410], [400, 470], [444, 410], 15).map((p, i) => (
				<circle key={`ch${i}`} cx={p[0]} cy={p[1]} r={3.6} fill={P.gold} stroke={P.goldDk} strokeWidth={1} />
			))}
			<circle cx={400} cy={452} r={12} fill={P.goldDk} />
			<circle cx={400} cy={452} r={8} fill={P.ruby} />
			<circle cx={397} cy={449} r={2.2} fill={P.rubyLt} />
			{/* black silk sash with gold edges, shoulder to hip */}
			<Cap pts={[SASH_A, SASH_B]} w={22} c={P.black} st={st} />
			<Cap pts={[off(SASH_A, sn, 12), off(SASH_B, sn, 12)]} w={2.6} c={P.gold} st={NO} />
			<Cap pts={[off(SASH_A, sn, -12), off(SASH_B, sn, -12)]} w={2.6} c={P.gold} st={NO} />
			{/* gold waist belt with ruby buckle */}
			<Shp d={rr(312, 572, 176, 22, 6)} c={P.gold} st={st} />
			<Shp d={rr(384, 570, 32, 26, 5)} c={P.goldDk} st={st} />
			<circle cx={400} cy={583} r={6} fill={P.ruby} />
			{/* gold shoulder plates over the arm joints */}
			<Shp d={ell(318, 428, 24, 16)} c={P.gold} st={st} />
			<Shp d={ell(482, 428, 24, 16)} c={P.gold} st={st} />
			<path d="M300 428 Q318 416 336 428 M464 428 Q482 416 500 428" stroke={P.engrave} strokeWidth={2.4} fill="none" strokeLinecap="round" />
			{/* head, crown on top of the skull */}
			<Head pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

const Pillar: React.FC<{x: number; w?: number; op?: number}> = ({x, w = 104, op = 1}) => (
	<g opacity={op}>
		<rect x={x} y={240} width={w} height={640} fill={KH.stone} />
		<rect x={x} y={240} width={12} height={640} fill={KH.stoneLt} opacity={0.6} />
		<rect x={x + w - 14} y={240} width={14} height={640} fill={KH.stoneDk} opacity={0.6} />
		{[300, 420, 540, 660, 780].map((y) => (
			<rect key={y} x={x + 14} y={y} width={w - 28} height={5} fill={KH.carve} opacity={0.5} />
		))}
		<rect x={x - 8} y={220} width={w + 16} height={26} fill={KH.stoneDk} />
		<rect x={x - 8} y={868} width={w + 16} height={22} fill={KH.stoneDk} />
	</g>
);

// Brazier (angithi): gold-brown bowl on a stand, red-orange flame, warm glow on the floor and pillars.
const Brazier: React.FC<{x: number}> = ({x}) => (
	<g>
		<circle cx={x} cy={716} r={120} fill="url(#hirGlow)" />
		<path d={`M${x - 10} 800 L${x - 4} 840 L${x + 4} 840 L${x + 10} 800 Z`} fill={KH.brazierDk} />
		<ellipse cx={x} cy={842} rx={26} ry={7} fill={KH.brazierDk} />
		<path d={`M${x - 36} 740 L${x + 36} 740 Q${x + 28} 796 ${x + 12} 802 L${x - 12} 802 Q${x - 28} 796 ${x - 36} 740 Z`} fill={KH.brazier} />
		<ellipse cx={x} cy={740} rx={36} ry={8} fill={KH.brazierDk} />
		<path d={`M${x - 22} 736 Q${x - 32} 706 ${x - 10} 692 Q${x - 8} 712 ${x} 700 Q${x + 10} 680 ${x + 6} 660 Q${x + 30} 690 ${x + 22} 736 Z`} fill={KH.fire} />
		<path d={`M${x - 10} 734 Q${x - 14} 714 ${x - 2} 706 Q${x + 2} 720 ${x + 8} 710 Q${x + 12} 726 ${x + 10} 734 Z`} fill={KH.fireLt} />
	</g>
);

// Palace hall (800 x 960 units): dark wall, dark vaulted top, pale red halo, stone pillars, braziers, dark floor.
export const HiranyakashipuBG: React.FC = () => (
	<g>
		<defs>
			<radialGradient id="hirGlow">
				<stop offset="0%" stopColor={KH.fire} stopOpacity={0.55} />
				<stop offset="100%" stopColor={KH.fire} stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect x={-200} y={-200} width={1200} height={1400} fill={KH.wall} />
		<rect x={-200} y={-200} width={1200} height={360} fill={KH.wallDk} opacity={0.55} />
		<circle cx={400} cy={322} r={236} fill={KH.halo} />
		<rect x={-200} y={800} width={1200} height={160} fill={KH.floorLt} opacity={0.35} />
		<Pillar x={186} w={56} op={0.45} />
		<Pillar x={558} w={56} op={0.45} />
		<Pillar x={48} />
		<Pillar x={648} />
		<Brazier x={196} />
		<Brazier x={604} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={KH.floor} />
	</g>
);

// Background and figure, for stills.
export const HiranyakashipuScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<HiranyakashipuBG />
		<HiranyakashipuFigure st={st} />
	</g>
);
