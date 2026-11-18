import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// KAIKEYI, sketch-based draft (2026-11-16). Youngest queen of Ayodhya, mother of Bharata.
// Copies the bible sketch look (scratchpad bible-media/18-kaikeyi.png): sketch units 800 x 960, feet about y 862.
// Proud, cold, dignified (bible: not a cartoon villain). Deep crimson sari with heavy gold zari, bold gold jewellery,
// small crown seated on the skull (not floating), long black braid with gold beads. Sharp brows, narrow eyes, firm mouth.
// Background: palace chamber, oil lamps, dark red-brown glow (kopa bhavan mood) as a faint hint.
// Flat soft look, no outline by default. No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'mouth', 'brow', 'dot', 'hair', 'hairHi',
	'gold', 'goldDk', 'goldHi', 'gem', 'choli', 'choliDk', 'sari', 'sariDk', 'zari', 'fold',
] as const;
export type KaikeyiPal = Record<(typeof KEYS)[number], string>;

export const KAI: KaikeyiPal = {
	skin: '#D9A074', skinDk: '#A8704C', ink: '#24170F', eyeW: '#FFF6EA', iris: '#1A110C', mouth: '#7A2430', brow: '#1E1410', dot: '#B3202E',
	hair: '#14100E', hairHi: '#33282A',
	gold: '#DDA93E', goldDk: '#9A6A1E', goldHi: '#F5D67C', gem: '#C81E36',
	choli: '#E2B656', choliDk: '#A97D2A',
	sari: '#8E1A28', sariDk: '#5C0F1A', zari: '#E9BE55', fold: '#5C0F1A',
};
export const monoKai = (c: string): KaikeyiPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as KaikeyiPal);

export const KAI_NO: MannSt = {ol: 0, ink: KAI.ink};
export const KAI_OUT: MannSt = {ol: 4, ink: KAI.ink};
const NO = KAI_NO;

// Palace chamber: dark maroon wall, faint lamp glow behind the head, carved pillars, dark floor, dark dais.
const KB = {
	wall: '#4A2128', halo: '#8A3A36', arc: '#6E2C2E', pillar: '#5A2A2F', pillarDk: '#3F1C22', carve: '#A8643A',
	floor: '#3C2420', dais: '#23120F', flame: '#F2B24A', bowl: '#B07A2A',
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
const lerp = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Slim arm: tapered upper arm and forearm, soft elbow, darker strip for volume (no tube, no ring joints).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: KaikeyiPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 20, 15)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 15, 10)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 10, 10)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 8, 8)} c={pal.skin} st={st} />
			<g opacity={0.25}>
				<Shp d={taper(off(sh, n1, 5), off(el, n1, 5), 6, 5)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 4), off(hand, n2, 3), 4, 3)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb.
const Hand: React.FC<{el: V2; hand: V2; pal: KaikeyiPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 7);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 9, 9)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 4, 6)} c={pal.skin} st={st} />
		</g>
	);
};

// Eye: narrow, sharp almond, heavy upper lid, steady look (cold, not sleepy).
const Eye: React.FC<{x: number; pal: KaikeyiPal}> = ({x, pal}) => (
	<g>
		<ellipse cx={x} cy={296} rx={11} ry={5} fill={pal.eyeW} />
		<circle cx={x + 1} cy={296} r={4.2} fill={pal.iris} />
		<path d={`M${x - 12} 293 Q${x} 283 ${x + 12} 293`} stroke={pal.ink} strokeWidth={3.6} fill="none" strokeLinecap="round" />
		<path d={`M${x - 9} 301 Q${x} 304 ${x + 9} 300`} stroke={pal.skinDk} strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={0.6} />
	</g>
);

// Head: oval face, sharp angled brows (inner end low), firm straight mouth, bold jhumka earrings, red bindi.
const Head: React.FC<{pal: KaikeyiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(341, 304, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(459, 304, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(400, 305, 57, 66)} c={pal.skin} st={st} />
		<circle cx={400} cy={270} r={4.5} fill={pal.dot} />
		<path d="M352 278 Q370 273 390 289 M448 278 Q430 273 410 289" stroke={pal.brow} strokeWidth={4.2} fill="none" strokeLinecap="round" />
		<Eye x={373} pal={pal} />
		<Eye x={427} pal={pal} />
		<path d="M400 300 L396 314 Q400 317 405 313" stroke={pal.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d="M383 330 Q400 326 417 330" stroke={pal.mouth} strokeWidth={3.2} fill="none" strokeLinecap="round" />
	</g>
);

// Hair: black, parted, smooth over the top of the skull, back hair falls behind the shoulders.
const HairBack: React.FC<{pal: KaikeyiPal; st: MannSt}> = ({pal, st}) => (
	<Shp d="M332 428 L326 300 Q322 226 400 222 Q478 226 474 300 L468 428 Z" c={pal.hair} st={st} />
);
const HairFront: React.FC<{pal: KaikeyiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d="M340 300 Q334 230 400 228 Q466 230 460 300 Q452 262 400 258 Q348 262 340 300 Z" c={pal.hair} st={st} />
		<path d="M356 252 Q390 236 420 246" stroke={pal.hairHi} strokeWidth={3} fill="none" strokeLinecap="round" />
	</g>
);

// Small crown: base arc sits on the top of the hair/skull (no float). Five points, red jewel at the centre.
const CROWN = 'M352 262 Q400 214 448 262 L446 246 L434 236 L428 218 L416 230 L400 204 L384 230 L372 218 L366 236 L354 246 Z';
const Crown: React.FC<{pal: KaikeyiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M356 254 Q400 226 444 254" stroke={pal.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		<circle cx={400} cy={238} r={4.8} fill={pal.gem} />
		<circle cx={372} cy={250} r={2.8} fill={pal.gem} />
		<circle cx={428} cy={250} r={2.8} fill={pal.gem} />
	</g>
);

// Bold gold jhumka earrings with a red stone.
const Earring: React.FC<{x: number; pal: KaikeyiPal}> = ({x, pal}) => (
	<g>
		<circle cx={x} cy={326} r={6.5} fill={pal.gold} />
		<ellipse cx={x} cy={340} rx={5} ry={7} fill={pal.gold} />
		<circle cx={x} cy={341} r={2.2} fill={pal.gem} />
	</g>
);

const TORSO = 'M372 392 Q336 396 318 412 Q306 432 310 486 Q314 540 322 580 L478 580 Q486 540 490 486 Q494 432 482 412 Q464 396 428 392 Z';
const TORSO_SHADE = 'M372 392 Q336 396 318 412 Q306 432 310 486 Q314 540 322 580 L346 580 Q340 530 342 480 Q344 420 372 392 Z';
const SKIRT = 'M318 594 L482 594 Q510 716 518 840 L282 840 Q290 716 318 594 Z';
// Wide gold collar with red stones on a soft curve (bold necklace), pendant at the lowest point.
const COLLAR_A: V2 = [352, 404];
const COLLAR_C: V2 = [400, 448];
const COLLAR_B: V2 = [448, 404];
const COLLAR_PTS: V2[] = Array.from({length: 9}, (_, i) => {
	const t = i / 8, u = 1 - t;
	return [u * u * COLLAR_A[0] + 2 * u * t * COLLAR_C[0] + t * t * COLLAR_B[0], u * u * COLLAR_A[1] + 2 * u * t * COLLAR_C[1] + t * t * COLLAR_B[1]] as V2;
});
// Sari pallu: crimson band from the left shoulder down across the body to the right hip, gold zari edges.
const SASH_A: V2 = [340, 412];
const SASH_B: V2 = [462, 586];
const BEADS: V2[] = [0.12, 0.3, 0.48, 0.66, 0.84].map((t) => lerp([330, 420], [330, 560], t) as V2);

// One figure. pal defaults to the sketch colours; pass monoKai(c) for a silhouette.
export const KaikeyiFigure: React.FC<{pal?: KaikeyiPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? KAI;
	const n = nrm(SASH_A, SASH_B);
	const armL = {sh: [318, 420] as V2, el: [296, 512] as V2, hand: [282, 598] as V2};
	const armR = {sh: [482, 420] as V2, el: [504, 512] as V2, hand: [518, 598] as V2};
	return (
		<g>
			<HairBack pal={P} st={st} />
			{/* feet, bare, touching the dais; drawn before the skirt */}
			<Shp d={ell(360, 862, 30, 13)} c={P.skin} st={st} />
			<Shp d={ell(440, 862, 30, 13)} c={P.skin} st={st} />
			{/* sari skirt: crimson, pleat lines, gold zari border on both sides, gold dot row, gold hem */}
			<Shp d={SKIRT} c={P.sari} st={st} />
			<Cap pts={[[322, 606], [292, 830]]} w={5} c={P.zari} st={NO} />
			<Cap pts={[[478, 606], [508, 830]]} w={5} c={P.zari} st={NO} />
			<Cap pts={[[356, 610], [342, 722], [334, 834]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[400, 600], [400, 834]]} w={3} c={P.fold} st={NO} />
			<Cap pts={[[444, 610], [458, 722], [466, 834]]} w={3.5} c={P.fold} st={NO} />
			{Array.from({length: 11}, (_, i) => <circle key={`z${i}`} cx={300 + i * 20} cy={800} r={i % 2 ? 1.8 : 2.8} fill={P.zari} />)}
			<Shp d={rr(280, 834, 240, 22, 4)} c={P.gold} st={st} />
			{/* gold waist belt with red stones */}
			<Shp d={rr(312, 574, 176, 22, 6)} c={P.gold} st={st} />
			{[360, 400, 440].map((x) => <circle key={`b${x}`} cx={x} cy={585} r={3.4} fill={P.gem} />)}
			{/* gold blouse (choli) with a dark gold neckline */}
			<Shp d={TORSO} c={P.choli} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.choliDk} st={NO} /></g>
			<path d="M362 402 Q400 430 438 402" stroke={P.goldDk} strokeWidth={4} fill="none" strokeLinecap="round" />
			{/* bold collar with red stones */}
			<Cap pts={[COLLAR_A, COLLAR_C, COLLAR_B]} w={1} c={P.gold} st={NO} />
			{COLLAR_PTS.map((p, i) => (
				<g key={`c${i}`}>
					<circle cx={p[0]} cy={p[1]} r={i % 2 ? 4.2 : 5.4} fill={i % 2 ? P.gold : P.gem} />
				</g>
			))}
			{/* arms: slim, tapered, gold blouse sleeves, gold armlets and bangles */}
			<Limb sh={armL.sh} el={armL.el} hand={armL.hand} pal={P} st={st} />
			<Limb sh={armR.sh} el={armR.el} hand={armR.hand} pal={P} st={st} />
			<Cap pts={[armL.sh, lerp(armL.sh, armL.el, 0.5)]} w={30} c={P.choli} st={st} />
			<Cap pts={[armR.sh, lerp(armR.sh, armR.el, 0.5)]} w={30} c={P.choli} st={st} />
			<Cap pts={[lerp(armL.sh, armL.el, 0.45), lerp(armL.sh, armL.el, 0.5)]} w={24} c={P.gold} st={st} />
			<Cap pts={[lerp(armR.sh, armR.el, 0.45), lerp(armR.sh, armR.el, 0.5)]} w={24} c={P.gold} st={st} />
			<Cap pts={[lerp(armL.el, armL.hand, 0.7), lerp(armL.el, armL.hand, 0.78)]} w={12} c={P.gold} st={st} />
			<Cap pts={[lerp(armR.el, armR.hand, 0.7), lerp(armR.el, armR.hand, 0.78)]} w={12} c={P.gold} st={st} />
			<Hand el={armL.el} hand={armL.hand} pal={P} st={st} />
			<Hand el={armR.el} hand={armR.hand} pal={P} st={st} />
			{/* sari pallu across the body, gold zari edges, red stone at the brooch */}
			<Cap pts={[SASH_A, SASH_B]} w={40} c={P.sari} st={st} />
			<Cap pts={[off(SASH_A, n, 19), off(SASH_B, n, 19)]} w={4} c={P.zari} st={NO} />
			<Cap pts={[off(SASH_A, n, -19), off(SASH_B, n, -19)]} w={4} c={P.zari} st={NO} />
			<circle cx={400} cy={446} r={6} fill={P.gold} />
			<circle cx={400} cy={446} r={3} fill={P.gem} />
			{/* long black braid over the left shoulder, gold beads and a gold tassel */}
			<Cap pts={[[336, 300], [326, 360], [322, 420], [330, 480], [338, 540], [344, 596]]} w={16} c={P.hair} st={st} />
			{BEADS.map((b, i) => <circle key={`g${i}`} cx={b[0]} cy={b[1]} r={6} fill={P.gold} />)}
			<Shp d={ell(344, 606, 7, 10)} c={P.gold} st={st} />
			<Earring x={340} pal={P} />
			<Earring x={460} pal={P} />
			{/* head last, so the hair, the crown and the collar sit around it */}
			<Head pal={P} st={st} />
			<HairFront pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

const Pillar: React.FC<{x: number}> = ({x}) => (
	<g>
		<rect x={x + 12} y={240} width={80} height={640} fill={KB.pillar} />
		<rect x={x + 12} y={240} width={12} height={640} fill={KB.pillarDk} opacity={0.5} />
		{[300, 420, 540, 660, 780].map((y) => (
			<rect key={y} x={x + 12} y={y} width={80} height={5} fill={KB.carve} opacity={0.4} />
		))}
		<rect x={x} y={220} width={104} height={28} fill={KB.pillarDk} />
		{[x + 26, x + 52, x + 78].map((cx) => <circle key={cx} cx={cx} cy={234} r={4} fill={KB.carve} />)}
	</g>
);

// Oil lamp on the floor: gold bowl, small flame, faint warm glow.
const Diya: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<circle cx={x} cy={y - 6} r={70} fill={KB.flame} opacity={0.12} />
		<ellipse cx={x} cy={y} rx={22} ry={7} fill={KB.bowl} />
		<path d={`M${x - 4} ${y - 6} Q${x} ${y - 30} ${x + 4} ${y - 6} Z`} fill={KB.flame} />
	</g>
);

// Palace chamber for one figure (800 x 960 units).
export const KaikeyiBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={KB.wall} />
		<circle cx={400} cy={322} r={236} fill={KB.halo} opacity={0.55} />
		<path d="M130 280 Q400 10 670 280" stroke={KB.arc} strokeWidth={26} fill="none" opacity={0.6} />
		<rect x={-200} y={800} width={1200} height={160} fill={KB.floor} opacity={0.6} />
		<Pillar x={48} />
		<Pillar x={648} />
		<Diya x={130} y={850} />
		<Diya x={670} y={850} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={KB.dais} />
	</g>
);

// Background plus figure, for stills.
export const KaikeyiScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<KaikeyiBG />
		<KaikeyiFigure st={st} />
	</g>
);
