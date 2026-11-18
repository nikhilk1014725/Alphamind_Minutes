import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// KAUSALYA, sketch-based draft (2026-11-16). Eldest queen of Ayodhya, mother of Rama.
// Copies the bible sketch look (scratchpad bible-media/16-kausalya.png): sketch units 800 x 960, feet about y 862.
// Mature, calm, gentle face (not Kaikeyi's sharp look). Soft light colours: cream and gold sari, pale rose blouse
// (bible: Kaikeyi wears bold reds, so the sketch's strong red blouse is toned down to pale rose).
// Cream veil (pallu) over the head and shoulders, small gold crown seated on the veil and the skull, pearl necklace, red bindi.
// Optional infant Rama in her arms (prop withBaby). Flat soft look, no outline by default. No cinematic suffix.
// Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'mouth', 'blush', 'dot', 'veil', 'gold', 'goldDk',
	'choli', 'choliDk', 'pallu', 'skirt', 'fold', 'pearl', 'cloth', 'clothDk', 'babySkin', 'babyHair',
] as const;
export type KausalyaPal = Record<(typeof KEYS)[number], string>;

export const KAU: KausalyaPal = {
	skin: '#DDA57A', skinDk: '#B07853', ink: '#3A2A22', eyeW: '#FFF9F0', iris: '#2E2118', mouth: '#A4503E', blush: '#E4937A', dot: '#B8302A',
	veil: '#F5EBD2', gold: '#D8A437', goldDk: '#A8741F',
	choli: '#E8BBA6', choliDk: '#C99480', pallu: '#F7EFDC', skirt: '#F3E7CB', fold: '#D9C8A0',
	pearl: '#FBF6EA', cloth: '#FFF6E6', clothDk: '#E4D5B6', babySkin: '#3E5C9A', babyHair: '#1E1614',
};
export const monoKau = (c: string): KausalyaPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as KausalyaPal);

export const KAU_NO: MannSt = {ol: 0, ink: KAU.ink};
export const KAU_OUT: MannSt = {ol: 4, ink: KAU.ink};
const NO = KAU_NO;

// Palace background: cream wall, pale halo, carved pillars, floor band, dark dais (sketch units 800 x 960).
const KB = {
	wall: '#F2D2A0', halo: '#FBE9C6', arc: '#C9B48A', pillar: '#D4B37A', pillarDk: '#C2995E', carve: '#B88A4E', floor: '#D6B07A', dais: '#5C4536',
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
const mid = (a: V2, b: V2): V2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// Slim arm: tapered upper arm and forearm, soft elbow, darker strip for volume (no tube, no ring joints).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: KausalyaPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 22, 17)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 17, 12)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 11, 11)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 9, 9)} c={pal.skin} st={st} />
			<g opacity={0.25}>
				<Shp d={taper(off(sh, n1, 6), off(el, n1, 6), 7, 6)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 5), off(hand, n2, 4), 5, 4)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of whatever it holds.
const Hand: React.FC<{el: V2; hand: V2; pal: KausalyaPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 8);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 10, 9)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 4, 6)} c={pal.skin} st={st} />
		</g>
	);
};

// Eye: soft almond, dark upper lid line, calm and kind (not sharp).
const Eye: React.FC<{x: number; pal: KausalyaPal}> = ({x, pal}) => (
	<g>
		<ellipse cx={x} cy={292} rx={10.5} ry={6} fill={pal.eyeW} />
		<circle cx={x} cy={292} r={4.6} fill={pal.iris} />
		<path d={`M${x - 12} 291 Q${x} 280 ${x + 12} 291`} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d={`M${x - 9} 297 Q${x} 300 ${x + 9} 297`} stroke={pal.skinDk} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.7} />
	</g>
);

// Head: round face, small ears with gold drops, soft brows, gentle eyes, small nose, gentle smile, red bindi.
const Head: React.FC<{pal: KausalyaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(341, 304, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(459, 304, 9, 13)} c={pal.skin} st={st} />
		<circle cx={339} cy={324} r={5.5} fill={pal.gold} />
		<circle cx={461} cy={324} r={5.5} fill={pal.gold} />
		<Shp d={ell(400, 305, 58, 66)} c={pal.skin} st={st} />
		<circle cx={358} cy={316} r={9} fill={pal.blush} opacity={0.22} />
		<circle cx={442} cy={316} r={9} fill={pal.blush} opacity={0.22} />
		<circle cx={400} cy={262} r={4.5} fill={pal.dot} />
		<path d="M356 282 Q371 274 388 280 M412 280 Q429 274 444 282" stroke={pal.ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />
		<Eye x={373} pal={pal} />
		<Eye x={427} pal={pal} />
		<path d="M400 296 Q397 306 402 309" stroke={pal.skinDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d="M385 322 Q400 332 415 322" stroke={pal.mouth} strokeWidth={3.2} fill="none" strokeLinecap="round" />
	</g>
);

// Small gold crown: its base follows the top of the skull (sits on the veil over the head, no float).
const CROWN = 'M352 266 L356 222 L378 240 L400 200 L422 240 L444 222 L448 266 Q400 234 352 266 Z';
const Crown: React.FC<{pal: KausalyaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M356 258 Q400 228 444 258" stroke={pal.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		<circle cx={400} cy={232} r={4.5} fill={pal.dot} />
		<circle cx={366} cy={256} r={2.4} fill={pal.pearl} />
		<circle cx={434} cy={256} r={2.4} fill={pal.pearl} />
	</g>
);

// Infant Rama: blue-dark head peeking out of white silk, cloth wrapped at the chest.
const Baby: React.FC<{pal: KausalyaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(424, 478, 23, 24)} c={pal.babySkin} st={st} />
		<path d="M401 474 Q424 448 447 474 Q436 462 424 461 Q412 462 401 474 Z" fill={pal.babyHair} />
		<path d="M412 480 Q416 483 420 480 M428 480 Q432 483 436 480" stroke={pal.ink} strokeWidth={1.8} fill="none" strokeLinecap="round" />
		<Shp d={ell(400, 530, 58, 32)} c={pal.cloth} st={st} />
		<g opacity={0.5}><Shp d={ell(400, 548, 46, 12)} c={pal.clothDk} st={NO} /></g>
	</g>
);

const TORSO = 'M372 392 Q336 396 318 412 Q306 432 310 486 Q314 540 322 580 L478 580 Q486 540 490 486 Q494 432 482 412 Q464 396 428 392 Z';
const TORSO_SHADE = 'M372 392 Q336 396 318 412 Q306 432 310 486 Q314 540 322 580 L346 580 Q340 530 342 480 Q344 420 372 392 Z';
// Veil (pallu over the head): behind the face, over the shoulders, gold edge on both sides.
const VEIL = 'M400 192 Q318 200 306 292 Q298 364 300 436 L500 436 Q502 364 494 292 Q482 200 400 192 Z';
const VEIL_EDGE_L = 'M400 194 Q322 202 310 292 Q302 362 304 436';
const VEIL_EDGE_R = 'M400 194 Q478 202 490 292 Q498 362 496 436';
const SKIRT = 'M318 594 L482 594 Q510 716 518 840 L282 840 Q290 716 318 594 Z';
// Pearl necklace (moti haar): nine pearls on a soft curve, pendant at the lowest point.
const PEARL_PTS: V2[] = Array.from({length: 9}, (_, i) => {
	const t = i / 8, u = 1 - t;
	return [u * u * 356 + 2 * u * t * 400 + t * t * 444, u * u * 404 + 2 * u * t * 458 + t * t * 404] as V2;
});
const SKIRT_DOTS: V2[] = Array.from({length: 11}, (_, i) => [300 + i * 20, 780] as V2);

// Pallu band (cream, gold edges) from the left shoulder down across the chest to the waist.
const PALLU_A: V2 = [346, 414];
const PALLU_B: V2 = [452, 588];

// One figure. withBaby = Rama in her arms. pal defaults to the sketch colours; pass monoKau(c) for a silhouette.
export const KausalyaFigure: React.FC<{pal?: KausalyaPal; st?: MannSt; withBaby?: boolean}> = ({pal, st = NO, withBaby = true}) => {
	const P = pal ?? KAU;
	const n = nrm(PALLU_A, PALLU_B);
	return (
		<g>
			{/* veil over the head and shoulders (behind the face), gold edges */}
			<Shp d={VEIL} c={P.veil} st={st} />
			<path d={VEIL_EDGE_L} stroke={P.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
			<path d={VEIL_EDGE_R} stroke={P.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
			{/* neck */}
			<Cap pts={[[400, 346], [400, 400]]} w={22} c={P.skin} st={st} />
			{/* blouse (choli), soft rose; gold trim at the neckline */}
			<Shp d={TORSO} c={P.choli} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.choliDk} st={NO} /></g>
			<path d="M362 402 Q400 430 438 402" stroke={P.gold} strokeWidth={4} fill="none" strokeLinecap="round" />
			{/* pallu band across the chest, gold edges */}
			<Cap pts={[PALLU_A, PALLU_B]} w={44} c={P.pallu} st={st} />
			<Cap pts={[off(PALLU_A, n, 21), off(PALLU_B, n, 21)]} w={4} c={P.gold} st={NO} />
			<Cap pts={[off(PALLU_A, n, -21), off(PALLU_B, n, -21)]} w={4} c={P.gold} st={NO} />
			{/* pearl necklace with gold chain and a small red pendant */}
			<Cap pts={PEARL_PTS} w={2} c={P.gold} st={NO} />
			{PEARL_PTS.map((p, i) => (
				<g key={`p${i}`}>
					<circle cx={p[0] + 0.8} cy={p[1] + 0.8} r={3.4} fill={P.skinDk} opacity={0.25} />
					<circle cx={p[0]} cy={p[1]} r={3.2} fill={P.pearl} />
				</g>
			))}
			<circle cx={400} cy={440} r={6} fill={P.gold} />
			<circle cx={400} cy={440} r={3} fill={P.dot} />
			{/* feet, bare, touching the dais; drawn before the skirt so the hem sits over them */}
			<Shp d={ell(360, 862, 30, 13)} c={P.skin} st={st} />
			<Shp d={ell(440, 862, 30, 13)} c={P.skin} st={st} />
			{/* sari skirt: cream, pleat lines, dot row (2 sizes), gold waist band and gold hem */}
			<Shp d={SKIRT} c={P.skirt} st={st} />
			<Cap pts={[[358, 610], [344, 722], [336, 836]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[400, 600], [400, 834]]} w={3} c={P.fold} st={NO} />
			<Cap pts={[[442, 610], [456, 722], [464, 836]]} w={3.5} c={P.fold} st={NO} />
			{SKIRT_DOTS.map((d, i) => <circle key={`d${i}`} cx={d[0]} cy={d[1]} r={i % 2 ? 1.8 : 2.8} fill={P.gold} />)}
			<Shp d={rr(280, 834, 240, 22, 4)} c={P.gold} st={st} />
			<Shp d={rr(316, 574, 168, 20, 6)} c={P.gold} st={st} />
			{/* arms: slim, tapered, short choli sleeves; hands cradle Rama (or rest at the waist) */}
			<Limb sh={[318, 420]} el={[292, 500]} hand={[352, 548]} pal={P} st={st} />
			<Limb sh={[482, 420]} el={[508, 498]} hand={[446, 552]} pal={P} st={st} />
			<Cap pts={[[318, 420], mid([318, 420], [292, 500])]} w={30} c={P.choli} st={st} />
			<Cap pts={[[482, 420], mid([482, 420], [508, 498])]} w={30} c={P.choli} st={st} />
			{withBaby ? <Baby pal={P} st={st} /> : null}
			<Hand el={[292, 500]} hand={[352, 548]} pal={P} st={st} />
			<Hand el={[508, 498]} hand={[446, 552]} pal={P} st={st} />
			{/* head last, so it sits over the veil, the neck and the pallu */}
			<Head pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

const Pillar: React.FC<{x: number}> = ({x}) => (
	<g>
		<rect x={x + 12} y={240} width={80} height={640} fill={KB.pillar} />
		<rect x={x + 12} y={240} width={12} height={640} fill={KB.pillarDk} opacity={0.5} />
		{[300, 420, 540, 660, 780].map((y) => (
			<rect key={y} x={x + 12} y={y} width={80} height={5} fill={KB.carve} opacity={0.45} />
		))}
		<rect x={x} y={220} width={104} height={28} fill={KB.pillarDk} />
		{[x + 26, x + 52, x + 78].map((cx) => <circle key={cx} cx={cx} cy={234} r={4} fill={KB.carve} />)}
	</g>
);

// Palace hall for one figure (800 x 960 units): cream wall, pale halo, carved pillars, floor band, dark dais.
export const KausalyaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={KB.wall} />
		<circle cx={400} cy={322} r={236} fill={KB.halo} />
		<path d="M130 280 Q400 10 670 280" stroke={KB.arc} strokeWidth={26} fill="none" opacity={0.55} />
		<rect x={-200} y={800} width={1200} height={160} fill={KB.floor} opacity={0.5} />
		<Pillar x={48} />
		<Pillar x={648} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={KB.dais} />
	</g>
);

// Background plus figure, for stills.
export const KausalyaScene: React.FC<{withBaby?: boolean; st?: MannSt}> = ({withBaby = true, st = NO}) => (
	<g>
		<KausalyaBG />
		<KausalyaFigure withBaby={withBaby} st={st} />
	</g>
);
