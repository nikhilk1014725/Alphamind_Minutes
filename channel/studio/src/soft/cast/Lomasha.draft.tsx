import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// MAHARISHI LOMASHA, sketch-based draft (2026-11-16). Copies the bible sketch (scratchpad bible-media/14-lomasha.png).
// Human sage whose whole body is covered in long white hair (his defining feature). Face is human and calm, eyes half-closed.
// Sketch units 800 x 960, feet about y 862 (same grid as Rishi.draft.tsx).
// Jata (white matted hair) is a knot joined to the skull: no crown, nothing floating.
// Bark-cloth (valkala) sash and wrap, rudraksha mala, wooden staff (danda), beard to the waist.
// Flat soft look, no outline by default. No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'mouth', 'hair', 'hairDk', 'hairLt', 'beard',
	'bark', 'barkDk', 'barkLt', 'rope', 'rudra', 'rudraHi', 'staff', 'staffDk',
] as const;
export type LomashaPal = Record<(typeof KEYS)[number], string>;

export const LOMASHA_PAL: LomashaPal = {
	skin: '#B98A5E', skinDk: '#8E6140', ink: '#2A1E1A', eyeW: '#F4EFE6', iris: '#3A2A22', mouth: '#9C4A3A',
	hair: '#EEEAE2', hairDk: '#BDB6A9', hairLt: '#FBF9F4', beard: '#F0ECE4',
	bark: '#9A7448', barkDk: '#6A4B2A', barkLt: '#B38D5E', rope: '#B98A4E', rudra: '#4A2E1C', rudraHi: '#7A5538',
	staff: '#7A5230', staffDk: '#4F3218',
};
export const monoLomasha = (c: string): LomashaPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as LomashaPal);

export const LOMASHA_NO: MannSt = {ol: 0, ink: LOMASHA_PAL.ink};
const NO = LOMASHA_NO;

// Background palette (Himalayan pilgrimage path: sky, pale sun, purple peaks with snow, mist, prayer flags, ground).
const SKY = '#C9D7E5', SUN = '#EEF3F7', MTN = '#7E6386', SNOW = '#F5EEF2', GROUND = '#5C4A38', TRAIL = '#C4A070';
const FLAG = ['#3F6FB0', '#F4F0E6', '#C84A3C', '#4F8B4B', '#E2B545'];

// Tapered segment as a closed path: width wa at a, width wb at b.
const taper = (a: V2, b: V2, wa: number, wb: number): string => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
	const nx = -dy / L, ny = dx / L;
	return pd([
		[a[0] + (nx * wa) / 2, a[1] + (ny * wa) / 2], [b[0] + (nx * wb) / 2, b[1] + (ny * wb) / 2],
		[b[0] - (nx * wb) / 2, b[1] - (ny * wb) / 2], [a[0] - (nx * wa) / 2, a[1] - (ny * wa) / 2],
	]) + ' Z';
};
// Unit normal of segment a to b.
const nrm = (a: V2, b: V2): V2 => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
	return [-dy / L, dx / L];
};
const off = (p: V2, n: V2, k: number): V2 => [p[0] + n[0] * k, p[1] + n[1] * k];
const lerp = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Body geometry (sketch units).
const TORSO = 'M368 392 Q326 398 306 420 Q296 446 300 500 Q304 560 316 600 L484 600 Q496 560 500 500 Q504 446 494 420 Q474 398 432 392 Z';
const TORSO_SHADE = 'M368 392 Q326 398 306 420 Q296 446 300 500 Q304 560 316 600 L352 600 Q344 530 346 480 Q348 420 368 392 Z';
const DHOTI = 'M318 592 L482 592 Q494 720 492 856 L402 856 Q401 760 400 704 Q399 760 398 856 L308 856 Q306 720 318 592 Z';
// Beard: long white, to the waist (y about 606).
const BEARD = 'M344 326 Q334 420 352 500 Q370 580 400 606 Q430 580 448 500 Q466 420 456 326 Q430 372 400 372 Q370 372 344 326 Z';
const JATA_L: [V2, V2] = [[352, 300], [326, 530]];
const JATA_R: [V2, V2] = [[448, 300], [474, 530]];
// Hair strands down the torso (dense, long, falling).
const TORSO_STRANDS = Array.from({length: 10}, (_, i) => {
	const x0 = 332 + i * 14.5, y0 = 404 + (i % 3) * 8, x1 = x0 + (i % 2 ? 6 : -6), y1 = 548 + (i % 4) * 12;
	return taper([x0, y0], [x1, y1], 3.4, 1.2);
});
// Bark-cloth sash, shoulder to hip, with ribbed fibre lines across it.
const SASH_A: V2 = [336, 414], SASH_B: V2 = [472, 606];
const SASH_N = nrm(SASH_A, SASH_B);
const SASH_RIBS: [V2, V2][] = [0.14, 0.3, 0.46, 0.62, 0.78].map((t) => {
	const c = lerp(SASH_A, SASH_B, t);
	return [[c[0] - SASH_N[0] * 16, c[1] - SASH_N[1] * 16], [c[0] + SASH_N[0] * 16, c[1] + SASH_N[1] * 16]];
});
// Rudraksha mala: 15 beads on a shallow curve across the chest; the middle bead is the big one.
const MALA: V2[] = Array.from({length: 15}, (_, i) => {
	const t = i / 14;
	return [(1 - t) * (1 - t) * 356 + 2 * (1 - t) * t * 400 + t * t * 444, (1 - t) * (1 - t) * 402 + 2 * (1 - t) * t * 452 + t * t * 402];
});
// Dhoti fringe along the hem (quality bar 5).
const FRINGE: [V2, V2][] = Array.from({length: 15}, (_, i) => {
	const x = 316 + i * 12;
	return [[x, 850], [x + (i % 2 ? 2 : -2), 860]];
});

// Tapered arm, all covered in hair (hands stay bare). Hair falls in long strands along it.
const HairArm: React.FC<{sh: V2; el: V2; hand: V2; P: LomashaPal; st: MannSt}> = ({sh, el, hand, P, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand), nH = nrm(sh, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 36, 30)} c={P.hair} st={st} />
			<Shp d={taper(el, hand, 30, 20)} c={P.hair} st={st} />
			<Shp d={ell(sh[0], sh[1], 18, 18)} c={P.hair} st={st} />
			<Shp d={ell(el[0], el[1], 15, 15)} c={P.hair} st={st} />
			<g opacity={0.45}>
				<Shp d={taper(off(sh, n1, 12), off(el, n1, 11), 10, 8)} c={P.hairDk} st={NO} />
				<Shp d={taper(off(el, n2, 10), off(hand, n2, 8), 7, 5)} c={P.hairDk} st={NO} />
			</g>
			<g opacity={0.7}>
				{[0.2, 0.42, 0.64, 0.84].map((t, i) => {
					const p = off(lerp(sh, hand, t), nH, i % 2 ? 9 : -9);
					return <Cap key={`as${i}`} pts={[p, [p[0] + 2, p[1] + 24]]} w={2.2} c={P.hairDk} st={NO} />;
				})}
			</g>
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of whatever it grips.
const Hand: React.FC<{el: V2; hand: V2; P: LomashaPal; st: MannSt}> = ({el, hand, P, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 10);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 13, 12)} c={P.skin} st={st} />
			<Shp d={ell(th[0], th[1], 5, 8)} c={P.skin} st={st} />
		</g>
	);
};

// Eye: half-closed meditative lid. Lower part of the eye shows, upper part is under the lid.
const Eye: React.FC<{x: number; P: LomashaPal}> = ({x, P}) => (
	<g>
		<ellipse cx={x} cy={302} rx={11} ry={5.5} fill={P.eyeW} />
		<circle cx={x} cy={303} r={4} fill={P.iris} />
		<ellipse cx={x} cy={296} rx={12.5} ry={7} fill={P.skin} />
		<path d={`M${x - 12} 299 Q${x} 304 ${x + 12} 299`} stroke={P.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
	</g>
);

// Head: hair mass round the skull, jata knot on top (base inside the hair), round human face, calm mouth.
const Head: React.FC<{P: LomashaPal; st: MannSt}> = ({P, st}) => (
	<g>
		<Shp d={ell(400, 282, 72, 82)} c={P.hair} st={st} />
		<Shp d={ell(400, 206, 30, 24)} c={P.hair} st={st} />
		<path d="M382 200 Q400 190 418 200 M384 214 Q400 206 416 214" stroke={P.hairDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		<Shp d={ell(400, 302, 56, 66)} c={P.skin} st={st} />
		<Shp d={ell(342, 304, 10, 14)} c={P.skin} st={st} />
		<Shp d={ell(458, 304, 10, 14)} c={P.skin} st={st} />
		<path d="M354 276 Q371 268 388 274 M412 274 Q429 268 446 276" stroke={P.hairDk} strokeWidth={6} fill="none" strokeLinecap="round" />
		<Eye x={373} P={P} />
		<Eye x={427} P={P} />
		<path d="M400 300 Q396 313 404 315" stroke={P.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M378 326 Q400 316 422 326 Q400 334 378 326 Z" fill={P.beard} />
		<path d="M388 341 Q400 349 412 341" stroke={P.mouth} strokeWidth={3.5} fill="none" strokeLinecap="round" />
	</g>
);

// One figure. pal defaults to the sage's colours; pass monoLomasha(c) for a silhouette.
export const LomashaFigure: React.FC<{pal?: LomashaPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? LOMASHA_PAL;
	return (
		<g>
			{/* jata: long matted hair falling behind both shoulders */}
			<Cap pts={JATA_L} w={50} c={P.hair} st={st} />
			<Cap pts={JATA_R} w={50} c={P.hair} st={st} />
			<g opacity={0.6}>
				<Cap pts={[[356, 318], [342, 520]]} w={6} c={P.hairDk} st={NO} />
				<Cap pts={[[444, 318], [458, 520]]} w={6} c={P.hairDk} st={NO} />
			</g>

			{/* neck (skin), then the torso covered in white hair */}
			<Cap pts={[[400, 344], [400, 400]]} w={26} c={P.skin} st={st} />
			<Shp d={TORSO} c={P.hair} st={st} />
			<g opacity={0.35}><Shp d={TORSO_SHADE} c={P.hairDk} st={NO} /></g>
			<g opacity={0.7}>{TORSO_STRANDS.map((d, i) => <Shp key={`ts${i}`} d={d} c={P.hairDk} st={NO} />)}</g>

			{/* bark-cloth sash across the chest, ribbed */}
			<Cap pts={[SASH_A, SASH_B]} w={40} c={P.bark} st={st} />
			<Cap pts={[SASH_A, SASH_B]} w={2} c={P.barkDk} st={NO} />
			{SASH_RIBS.map((r, i) => <Cap key={`sr${i}`} pts={r} w={2} c={P.barkDk} st={NO} />)}

			{/* feet, bare, on the ground; drawn before the dhoti so the hem sits over them */}
			<Shp d={ell(348, 862, 40, 13)} c={P.skin} st={st} />
			<Shp d={ell(452, 862, 40, 13)} c={P.skin} st={st} />
			{/* valkala wrap: bark cloth, fold lines, fringe at the hem */}
			<Shp d={DHOTI} c={P.bark} st={st} />
			<Cap pts={[[356, 612], [346, 722], [342, 842]]} w={3.5} c={P.barkDk} st={NO} />
			<Cap pts={[[444, 612], [454, 722], [458, 842]]} w={3.5} c={P.barkDk} st={NO} />
			<Cap pts={[[400, 704], [400, 852]]} w={3} c={P.barkDk} st={NO} />
			{FRINGE.map((f, i) => <Cap key={`f${i}`} pts={f} w={2.6} c={P.barkLt} st={NO} />)}
			{/* rope belt with twists */}
			<Shp d={rr(316, 574, 168, 20, 8)} c={P.rope} st={st} />
			{[332, 354, 376, 398, 420, 442, 464].map((x, i) => (
				<Cap key={`b${i}`} pts={[[x, 578], [x + 8, 590]]} w={2.2} c={P.barkDk} st={NO} />
			))}

			{/* wooden staff (danda), right side, tall; the right hand grips it */}
			<Cap pts={[[532, 330], [530, 862]]} w={13} c={P.staff} st={st} />
			<Cap pts={[[527, 342], [525, 850]]} w={2.5} c={P.staffDk} st={NO} />
			<Shp d={ell(532, 330, 9, 9)} c={P.staff} st={st} />

			{/* slim hair-covered arms; bare hands on top */}
			<HairArm sh={[316, 420]} el={[274, 506]} hand={[300, 598]} P={P} st={st} />
			<HairArm sh={[484, 420]} el={[516, 508]} hand={[528, 556]} P={P} st={st} />
			<Hand el={[274, 506]} hand={[300, 598]} P={P} st={st} />
			<Hand el={[516, 508]} hand={[528, 556]} P={P} st={st} />

			{/* beard: drawn before the head, so only the part below the jaw shows */}
			<Shp d={BEARD} c={P.beard} st={st} />
			<Cap pts={[[380, 430], [376, 500]]} w={2.5} c={P.hairDk} st={NO} />
			<Cap pts={[[400, 436], [400, 514]]} w={2.5} c={P.hairDk} st={NO} />
			<Cap pts={[[420, 430], [424, 500]]} w={2.5} c={P.hairDk} st={NO} />

			{/* rudraksha mala last among the chest parts, so the beads show over the beard */}
			{MALA.map((p, i) => (
				<g key={`m${i}`}>
					<Shp d={ell(p[0], p[1], i === 7 ? 8 : 5.2, i === 7 ? 8.5 : 5.6)} c={P.rudra} st={NO} />
					<circle cx={p[0] - 1.6} cy={p[1] - 1.8} r={1.6} fill={P.rudraHi} />
				</g>
			))}

			{/* head last, so it sits over the neck and beard */}
			<Head P={P} st={st} />
		</g>
	);
};

// Himalayan pilgrimage backdrop (800 x 960 units): sky, sun, two purple peaks with snow, mist, prayer flags,
// ground and a pilgrim trail. flags=false for the small still (keeps the figure bold).
export const LomashaBackdrop: React.FC<{flags?: boolean}> = ({flags = true}) => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={SKY} />
		<circle cx={400} cy={322} r={236} fill={SUN} />
		<path d="M-200 960 L-200 640 L140 440 L330 700 L340 960 Z" fill={MTN} />
		<path d="M470 960 L530 700 L660 432 L800 640 L820 960 Z" fill={MTN} />
		<path d="M140 440 L104 468 L118 466 L128 476 L140 462 L152 474 L162 466 L170 482 Z" fill={SNOW} />
		<path d="M660 432 L642 470 L652 466 L660 476 L668 464 L678 472 L686 470 Z" fill={SNOW} />
		<ellipse cx={400} cy={640} rx={480} ry={34} fill="#FFFFFF" opacity={0.22} />
		{flags ? (
			<g>
				<path d="M-20 100 Q400 150 820 100" stroke="#5A4636" strokeWidth={2} fill="none" />
				{Array.from({length: 9}, (_, i) => {
					const t = (i + 1) / 10;
					const x = (1 - t) * (1 - t) * -20 + 2 * (1 - t) * t * 400 + t * t * 820;
					const y = (1 - t) * (1 - t) * 100 + 2 * (1 - t) * t * 150 + t * t * 100;
					return <rect key={`pf${i}`} x={x - 11} y={y} width={22} height={26} fill={FLAG[i % FLAG.length]} />;
				})}
			</g>
		) : null}
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={GROUND} />
		<path d="M250 960 Q330 880 366 800 L434 800 Q470 880 550 960 Z" fill={TRAIL} />
	</g>
);

// The whole still: backdrop + figure (800 x 960 units).
export const LomashaScene: React.FC = () => (
	<g>
		<LomashaBackdrop />
		<LomashaFigure />
	</g>
);
