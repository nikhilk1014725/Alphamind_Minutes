import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// DASHARATHA, sketch-based draft (2026-11-16). King of Ayodhya, father of Rama.
// Copies the bible sketch look (scratchpad bible-media/17-dasharatha.png): sketch units 800 x 960, feet about y 862.
// Owner rule 2: seated on a lion throne. The sketch shows him standing; the owner rule is followed (see report).
// Long white beard and moustache, tired sad eyes, tall gold crown with a ruby and two green gems
// (base sits on the skull, no gap), red and gold royal silk, heavy gold necklaces and armlets, gold sceptre in the right hand.
// Background: Ayodhya palace hall, carved pillars, silk canopy (chhatra), soft warm light.
// Flat soft look, no outline by default. No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'mouth', 'blush', 'ruby', 'gem', 'beard', 'beardDk', 'brow', 'hair',
	'gold', 'goldDk', 'goldLt', 'red', 'redDk', 'dhoti', 'fold', 'throne', 'throneDk', 'cushion',
] as const;
export type DasharathaPal = Record<(typeof KEYS)[number], string>;

export const DAS: DasharathaPal = {
	skin: '#D29A6B', skinDk: '#A9704A', ink: '#3A2A22', eyeW: '#FBF6EC', iris: '#2A1E17', mouth: '#8E4134', blush: '#E0906A',
	ruby: '#C8312B', gem: '#2E8B6A', beard: '#EFE9E0', beardDk: '#CFC6BA', brow: '#E6E0D6', hair: '#E9E4DC',
	gold: '#E0AE3E', goldDk: '#B07E22', goldLt: '#F4D57A', red: '#B8302A', redDk: '#7E1F1C',
	dhoti: '#EBC45C', fold: '#C49A3C', throne: '#C9962E', throneDk: '#8E6518', cushion: '#A8281F',
};
export const monoDas = (c: string): DasharathaPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as DasharathaPal);

export const DAS_NO: MannSt = {ol: 0, ink: DAS.ink};
export const DAS_OUT: MannSt = {ol: 4, ink: DAS.ink};
const NO = DAS_NO;

// Palace background (sketch colours, soft light).
const KB = {
	wall: '#E8AF78', halo: '#F7D6A5', silk: '#B8402F', silkEdge: '#C9962E', pillar: '#CF9F6C', pillarDk: '#B98555',
	carve: '#A8733F', floor: '#D6A46C', dais: '#5C4536',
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
// Points along a quadratic curve (a, control c, b), n points, for beads.
const qpts = (a: V2, c: V2, b: V2, n: number): V2[] => Array.from({length: n}, (_, i) => {
	const t = i / (n - 1), u = 1 - t;
	return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]] as V2;
});
// Flat gold or silk band across a limb at fraction t (armlet, kada).
const band = (a: V2, b: V2, t: number, half: number): V2[] => {
	const n = nrm(a, b);
	const p: V2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
	return [off(p, n, half), off(p, n, -half)];
};
// Mirror across the figure centre line (x = 400).
const M = (p: V2): V2 => [800 - p[0], p[1]];

// Slim arm: tapered upper arm and forearm, soft elbow, darker strip for volume (no tube, no ring joints).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: DasharathaPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 24, 18)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 18, 13)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 12, 12)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 9, 9)} c={pal.skin} st={st} />
			<g opacity={0.25}>
				<Shp d={taper(off(sh, n1, 7), off(el, n1, 7), 8, 7)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 5), off(hand, n2, 4), 5, 4)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of whatever it holds.
const Hand: React.FC<{el: V2; hand: V2; pal: DasharathaPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 8);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 10, 9)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 4, 6)} c={pal.skin} st={st} />
		</g>
	);
};

// Eye: heavy tired lid, outer corner droops (sad). flip = right eye.
const Eye: React.FC<{x: number; y: number; flip?: boolean; pal: DasharathaPal}> = ({x, y, flip = false, pal}) => {
	const lid = flip ? `M${x - 12} 291 Q${x} 288 ${x + 12} 300` : `M${x - 12} 300 Q${x} 288 ${x + 12} 291`;
	return (
		<g>
			<ellipse cx={x} cy={y} rx={11} ry={6.5} fill={pal.eyeW} />
			<circle cx={x + (flip ? -1 : 1)} cy={y + 1.5} r={4.4} fill={pal.iris} />
			<path d={lid} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
			<ellipse cx={x} cy={y + 9} rx={9} ry={2.4} fill={pal.skinDk} opacity={0.35} />
		</g>
	);
};

// Head: round face, small ears with gold drops, white brows raised in the middle (worried), sad eyes, long nose line.
const Head: React.FC<{pal: DasharathaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(341, 308, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(459, 308, 9, 13)} c={pal.skin} st={st} />
		<circle cx={338} cy={330} r={5.5} fill={pal.gold} />
		<circle cx={462} cy={330} r={5.5} fill={pal.gold} />
		<Shp d={ell(400, 312, 60, 62)} c={pal.skin} st={st} />
		<circle cx={357} cy={322} r={9} fill={pal.blush} opacity={0.2} />
		<circle cx={443} cy={322} r={9} fill={pal.blush} opacity={0.2} />
		<path d="M352 292 Q368 276 388 284 M412 284 Q432 276 448 292" stroke={pal.brow} strokeWidth={4} fill="none" strokeLinecap="round" />
		<Eye x={373} y={304} pal={pal} />
		<Eye x={427} y={304} flip pal={pal} />
		<path d="M385 322 Q381 330 383 336 M415 322 Q419 330 417 336" stroke={pal.skinDk} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.5} />
		<path d="M400 306 Q397 314 403 317" stroke={pal.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
	</g>
);

// Long white beard: top edge follows the cheeks, point reaches the chest. Moustache and mouth sit on top.
const BEARD = 'M344 316 Q340 388 362 428 Q380 484 400 526 Q420 484 438 428 Q460 388 456 316 Q430 360 400 364 Q370 360 344 316 Z';
const Beard: React.FC<{pal: DasharathaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={BEARD} c={pal.beard} st={st} />
		<path d="M372 392 Q370 440 368 486 M400 382 L400 500 M428 392 Q430 440 432 486" stroke={pal.beardDk} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.8} />
		<path d="M366 340 Q384 328 400 336 Q416 328 434 340 Q420 350 400 346 Q380 350 366 340 Z" fill={pal.beard} stroke={pal.beardDk} strokeWidth={1.5} />
		<path d="M390 356 Q400 351 410 356" stroke={pal.mouth} strokeWidth={2.6} fill="none" strokeLinecap="round" />
	</g>
);

// Small gold crown. Base: a curved line that follows the top of the skull (sits on the forehead, no gap).
// Ruby in the centre, two green gems on the band, gold band line.
const CROWN = 'M352 278 L344 238 L346 196 L366 226 L380 172 L390 214 L400 150 L410 214 L420 172 L434 226 L454 196 L456 238 L448 278 Q400 244 352 278 Z';
const Crown: React.FC<{pal: DasharathaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M356 262 Q400 240 444 262" stroke={pal.goldDk} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />
		<circle cx={400} cy={234} r={8} fill={pal.ruby} />
		<circle cx={400} cy={234} r={3} fill={pal.goldLt} opacity={0.7} />
		<circle cx={366} cy={246} r={4.5} fill={pal.gem} />
		<circle cx={434} cy={246} r={4.5} fill={pal.gem} />
		<circle cx={344} cy={236} r={2.2} fill={pal.goldDk} />
		<circle cx={456} cy={236} r={2.2} fill={pal.goldDk} />
	</g>
);

// Tall lion-throne back: gold wood, carved inner panel, dot rows, lion heads on the top corners, red seat, lion-paw legs.
const THRONE_BACK = 'M292 700 L292 320 Q292 250 400 246 Q508 250 508 320 L508 700 Z';
const THRONE_IN = 'M318 330 Q318 282 400 276 Q482 282 482 330 L482 690 L318 690 Z';
// Lion head: spiky mane ring (14 points, short spikes inside the outline), round face, almond eyes, broad nose, no smile.
const LionHead: React.FC<{x: number; y: number; r: number; pal: DasharathaPal}> = ({x, y, r, pal}) => {
	const mane: V2[] = Array.from({length: 36}, (_, i) => {
		const a = (i / 36) * Math.PI * 2, rad = i % 2 ? r + 1 : r + 5;
		return [x + Math.cos(a) * rad, y + Math.sin(a) * rad] as V2;
	});
	return (
		<g>
			<path d={pd(mane) + ' Z'} fill={pal.goldDk} />
			<circle cx={x} cy={y} r={r} fill={pal.gold} />
			<circle cx={x - r * 0.38} cy={y - r * 0.12} r={r * 0.11} fill={pal.ink} />
			<circle cx={x + r * 0.38} cy={y - r * 0.12} r={r * 0.11} fill={pal.ink} />
			<path d={`M${x} ${y + r * 0.02} L${x - r * 0.2} ${y + r * 0.34} L${x + r * 0.2} ${y + r * 0.34} Z`} fill={pal.ink} />
			<path d={`M${x - r * 0.3} ${y + r * 0.5} Q${x - r * 0.1} ${y + r * 0.44} ${x} ${y + r * 0.5} Q${x + r * 0.1} ${y + r * 0.44} ${x + r * 0.3} ${y + r * 0.5}`} stroke={pal.ink} strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
		</g>
	);
};
const Throne: React.FC<{pal: DasharathaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={THRONE_BACK} c={pal.throne} st={st} />
		<g opacity={0.35}><Shp d={THRONE_IN} c={pal.throneDk} st={NO} /></g>
		{[360, 420, 480, 540, 600, 660].map((y) => (
			<g key={y}>
				<circle cx={334} cy={y} r={2.6} fill={pal.goldLt} />
				<circle cx={466} cy={y} r={2.6} fill={pal.goldLt} />
			</g>
		))}
		<LionHead x={300} y={266} r={22} pal={pal} />
		<LionHead x={500} y={266} r={22} pal={pal} />
		<Shp d={rr(256, 548, 50, 22, 10)} c={pal.throne} st={st} />
		<Shp d={rr(494, 548, 50, 22, 10)} c={pal.throne} st={st} />
		<Shp d={rr(300, 708, 38, 118, 10)} c={pal.throne} st={st} />
		<Shp d={rr(462, 708, 38, 118, 10)} c={pal.throne} st={st} />
		<Shp d={ell(319, 832, 24, 6)} c={pal.throneDk} st={st} />
		<Shp d={ell(481, 832, 24, 6)} c={pal.throneDk} st={st} />
		<Shp d={rr(290, 652, 220, 40, 10)} c={pal.cushion} st={st} />
		<Shp d={rr(282, 686, 236, 22, 6)} c={pal.throne} st={st} />
	</g>
);

// One leg from hip to ankle: dhoti shin, bare ankle and foot. mir = right leg.
const Leg: React.FC<{mir?: boolean; pal: DasharathaPal; st: MannSt}> = ({mir = false, pal, st}) => {
	const p = (v: V2): V2 => (mir ? M(v) : v);
	const f = p([330, 850]);
	return (
		<g>
			<Shp d={ell(f[0], f[1], 30, 12)} c={pal.skin} st={st} />
			<Cap pts={[p([326, 672]), p([332, 760]), p([334, 800])]} w={40} c={pal.dhoti} st={st} />
			<Cap pts={[p([330, 690]), p([334, 800])]} w={3} c={pal.fold} st={NO} />
			<Cap pts={[p([334, 806]), p([334, 832])]} w={20} c={pal.skin} st={st} />
		</g>
	);
};

// Figure, seated. Pass pal = monoDas(c) for a silhouette (figure only, no throne, no background).
export const DasharathaFigure: React.FC<{pal?: DasharathaPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? DAS;
	const TORSO = 'M372 392 Q336 396 318 412 Q306 432 310 486 Q314 540 322 582 L478 582 Q486 540 490 486 Q494 432 482 412 Q464 396 428 392 Z';
	const TORSO_SHADE = 'M372 392 Q336 396 318 412 Q306 432 310 486 Q314 540 322 582 L346 582 Q340 530 342 480 Q344 420 372 392 Z';
	const SASH_A: V2 = [336, 414], SASH_B: V2 = [458, 596];
	const sn = nrm(SASH_A, SASH_B);
	const SH_L: V2 = [316, 420], EL_L: V2 = [290, 506], HD_L: V2 = [300, 562];
	const SH_R: V2 = [484, 420], EL_R: V2 = [516, 500], HD_R: V2 = [530, 556];
	const LAP = 'M316 592 L484 592 Q512 640 520 690 L280 690 Q288 640 316 592 Z';
	return (
		<g>
			{/* hair at the sides, behind the head */}
			<Shp d={ell(345, 294, 9, 20)} c={P.hair} st={st} />
			<Shp d={ell(455, 294, 9, 20)} c={P.hair} st={st} />
			{/* neck and bare upper body */}
			<Cap pts={[[400, 344], [400, 400]]} w={24} c={P.skin} st={st} />
			<Shp d={TORSO} c={P.skin} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
			{/* red silk sash, left shoulder to right waist, gold edges */}
			<Cap pts={[SASH_A, SASH_B]} w={34} c={P.red} st={st} />
			<Cap pts={[off(SASH_A, sn, 18), off(SASH_B, sn, 18)]} w={3} c={P.gold} st={NO} />
			<Cap pts={[off(SASH_A, sn, -18), off(SASH_B, sn, -18)]} w={3} c={P.gold} st={NO} />
			{/* choker: gold beads on a curve */}
			<Cap pts={[[362, 394], [400, 414], [438, 394]]} w={4} c={P.gold} st={NO} />
			{qpts([362, 394], [400, 414], [438, 394], 9).map((p, i) => <circle key={`c${i}`} cx={p[0]} cy={p[1]} r={3} fill={P.goldLt} />)}
			{/* feet, shins and lap of the dhoti (red border, red dot row, pleat lines) */}
			<Leg pal={P} st={st} />
			<Leg mir pal={P} st={st} />
			<Shp d={LAP} c={P.dhoti} st={st} />
			<Cap pts={[[360, 600], [336, 684]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[400, 600], [400, 690]]} w={3} c={P.fold} st={NO} />
			<Cap pts={[[440, 600], [464, 684]]} w={3.5} c={P.fold} st={NO} />
			{Array.from({length: 9}, (_, i) => <circle key={`d${i}`} cx={300 + i * 25} cy={672} r={i % 2 ? 1.8 : 2.8} fill={P.red} />)}
			<Cap pts={[[284, 688], [516, 688]]} w={8} c={P.red} st={st} />
			{/* waist band with a red stone */}
			<Shp d={rr(314, 574, 172, 20, 6)} c={P.gold} st={st} />
			<circle cx={400} cy={584} r={6} fill={P.ruby} />
			{/* arms: tapered, armlets (flat bands) and wrist kadas; left hand rests on the armrest, right hand holds the sceptre */}
			<Limb sh={SH_L} el={EL_L} hand={HD_L} pal={P} st={st} />
			<Cap pts={band(SH_L, EL_L, 0.45, 11)} w={7} c={P.gold} st={st} />
			<Cap pts={band(EL_L, HD_L, 0.85, 7)} w={5} c={P.gold} st={st} />
			<Hand el={EL_L} hand={HD_L} pal={P} st={st} />
			<Limb sh={SH_R} el={EL_R} hand={HD_R} pal={P} st={st} />
			<Cap pts={band(SH_R, EL_R, 0.45, 11)} w={7} c={P.gold} st={st} />
			<Cap pts={band(EL_R, HD_R, 0.85, 7)} w={5} c={P.gold} st={st} />
			{/* sceptre: gold rod, red-gold finial, foot on the floor */}
			<Cap pts={[[530, 470], [530, 834]]} w={8} c={P.gold} st={st} />
			<Shp d={ell(530, 458, 13, 13)} c={P.gold} st={st} />
			<circle cx={530} cy={458} r={6.5} fill={P.ruby} />
			<Shp d={ell(530, 834, 9, 4)} c={P.goldDk} st={st} />
			<Hand el={EL_R} hand={HD_R} pal={P} st={st} />
			{/* head, beard, long gold necklace over the beard with a ruby pendant */}
			<Head pal={P} st={st} />
			<Beard pal={P} st={st} />
			{qpts([338, 398], [400, 478], [462, 398], 13).map((p, i) => (
				<circle key={`m${i}`} cx={p[0]} cy={p[1]} r={i === 6 ? 0 : 3.2} fill={P.gold} />
			))}
			<circle cx={400} cy={438} r={11} fill={P.gold} />
			<circle cx={400} cy={438} r={7} fill={P.ruby} />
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

// Silk canopy (chhatra) end tassel, hanging on the pillar.
const Tassel: React.FC<{x: number}> = ({x}) => (
	<g>
		<path d={`M${x} 300 L${x} 336`} stroke={KB.silkEdge} strokeWidth={3} strokeLinecap="round" />
		<circle cx={x} cy={342} r={5} fill={KB.silkEdge} />
	</g>
);

// Palace hall (800 x 960 units): warm wall, pale halo, carved pillars, silk canopy, floor band, dark dais.
export const DasharathaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={KB.wall} />
		<circle cx={400} cy={322} r={236} fill={KB.halo} />
		<rect x={-200} y={800} width={1200} height={160} fill={KB.floor} opacity={0.5} />
		<Pillar x={48} />
		<Pillar x={648} />
		<path d="M120 300 Q400 -20 680 300" stroke={KB.silkEdge} strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.9} />
		<path d="M120 300 Q400 -20 680 300" stroke={KB.silk} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
		<Tassel x={120} />
		<Tassel x={680} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={KB.dais} />
	</g>
);

// Background, lion throne and figure, for stills.
export const DasharathaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<DasharathaBG />
		<Throne pal={DAS} st={st} />
		<DasharathaFigure st={st} />
	</g>
);
