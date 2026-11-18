import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// DRAUPADI, sketch-based draft (2026-11-16). Panchali, born from the sacrificial fire, wife of the five Pandavas.
// Copies the bible sketch (scratchpad bible-media/38-draupadi.png): sketch units 800 x 960, feet about y 862.
// Dusky skin, strong calm face, deep eyes full of resolve. Crimson silk sari with a heavy gold zari border,
// gold blouse (as in the sketch), gold choker with a red stone, gold armlets and bangles, gold hoops,
// small gold ornament on the hair parting, red bindi. Long open black hair (her vow). No crown (bible: no crown).
// Fire glow and embers behind her. Body covered and dignified: sari over the shoulder and waist, slim tapered arms,
// no tube or ring joints. Hands relaxed at the sides, as in the sketch.
// Own file; uses only helpers from Mannequin.tsx. Flat soft look, no outline by default. No cinematic suffix.

const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'mouth', 'blush', 'bindi', 'hair', 'hairHi',
	'gold', 'goldDk', 'goldHi', 'choli', 'choliDk', 'sari', 'sariDk', 'sariHi', 'ruby',
	'ember', 'emberHi', 'fire', 'fireDk', 'wall', 'pillar', 'pillarDk', 'carve', 'floor', 'ground',
] as const;
export type DraupadiPal = Record<(typeof KEYS)[number], string>;

export const DRA: DraupadiPal = {
	skin: '#8A5636', skinDk: '#643A22', ink: '#2A1C16', eyeW: '#F6EEE0', iris: '#1E1410', mouth: '#7A2A20', blush: '#A4553C', bindi: '#C0262A',
	hair: '#1A1310', hairHi: '#3E2D25',
	gold: '#D9A63A', goldDk: '#A06E1E', goldHi: '#F2D27A', choli: '#D8A23A', choliDk: '#A97624',
	sari: '#B82E2A', sariDk: '#8A2220', sariHi: '#CF4A3E', ruby: '#C0262A',
	ember: '#FFB347', emberHi: '#FFE08A', fire: '#E8702C', fireDk: '#C4541F',
	wall: '#7B2A1B', pillar: '#5A1C12', pillarDk: '#431309', carve: '#8A3A22', floor: '#4E1B12', ground: '#5C4A38',
};
export const monoDra = (c: string): DraupadiPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as DraupadiPal);

export const DRA_NO: MannSt = {ol: 0, ink: DRA.ink};
export const DRA_OUT: MannSt = {ol: 4, ink: DRA.ink};
const NO = DRA_NO;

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
// One continuous outline per arm (no separate joint circles, so no beads in outline mode).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: DraupadiPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	const sx = n1[0] + n2[0], sy = n1[1] + n2[1], L = Math.max(Math.hypot(sx, sy), 1e-3);
	const nm: V2 = [sx / L, sy / L];
	const body = pd([
		off(sh, n1, 14), off(el, nm, 10), off(hand, n2, 7), off(hand, n2, -7), off(el, nm, -10), off(sh, n1, -14),
	]) + ' Z';
	return (
		<g>
			<Shp d={body} c={pal.skin} st={st} />
			<g opacity={0.25}>
				<Shp d={taper(off(sh, n1, 7), off(el, nm, 6), 7, 6)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 5), off(hand, n2, 4), 5, 4)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Gold armlet on the upper arm and two bangles at the wrist.
const Armlet: React.FC<{sh: V2; el: V2; pal: DraupadiPal}> = ({sh, el, pal}) => {
	const p = lerp(sh, el, 0.3), n = nrm(sh, el);
	return <Cap pts={[off(p, n, -15), off(p, n, 15)]} w={9} c={pal.gold} st={NO} />;
};
const Bangles: React.FC<{el: V2; hand: V2; pal: DraupadiPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const band = (t: number) => {
		const p = lerp(el, hand, t);
		return <Cap key={t} pts={[off(p, n, -13), off(p, n, 13)]} w={4} c={pal.gold} st={st} />;
	};
	return (
		<g>
			{band(0.74)}
			{band(0.84)}
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of the wrist.
const Hand: React.FC<{el: V2; hand: V2; pal: DraupadiPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 9);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 12, 10)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 4.5, 6.5)} c={pal.skin} st={st} />
		</g>
	);
};

// Eye: deep almond, dark upper lid line, kajal wing, strong calm look.
const Eye: React.FC<{x: number; pal: DraupadiPal}> = ({x, pal}) => (
	<g>
		<ellipse cx={x} cy={304} rx={11} ry={6.5} fill={pal.eyeW} />
		<circle cx={x} cy={304} r={5.2} fill={pal.iris} />
		<circle cx={x + 1.5} cy={302.4} r={1.3} fill={pal.eyeW} opacity={0.9} />
		<path d={`M${x - 13} 303 Q${x} 290 ${x + 13} 303`} stroke={pal.ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d={`M${x - 10} 309 Q${x} 312 ${x + 10} 309`} stroke={pal.skinDk} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.6} />
	</g>
);

// Head: oval face, strong brows, deep eyes, straight nose, firm calm mouth, gold hoops, red bindi.
const HAIR_CAP = 'M340 306 Q336 234 400 230 Q464 234 460 306 Q454 270 400 262 Q346 270 340 306 Z';
const Head: React.FC<{pal: DraupadiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(344, 310, 8, 12)} c={pal.skin} st={st} />
		<Shp d={ell(456, 310, 8, 12)} c={pal.skin} st={st} />
		<circle cx={340} cy={330} r={6} fill="none" stroke={pal.gold} strokeWidth={3} />
		<circle cx={460} cy={330} r={6} fill="none" stroke={pal.gold} strokeWidth={3} />
		<Shp d={ell(400, 306, 56, 64)} c={pal.skin} st={st} />
		<circle cx={362} cy={322} r={10} fill={pal.blush} opacity={0.18} />
		<circle cx={438} cy={322} r={10} fill={pal.blush} opacity={0.18} />
		<path d="M352 292 Q372 281 392 289" stroke={pal.ink} strokeWidth={4.2} fill="none" strokeLinecap="round" />
		<path d="M408 289 Q428 281 448 292" stroke={pal.ink} strokeWidth={4.2} fill="none" strokeLinecap="round" />
		<Eye x={374} pal={pal} />
		<Eye x={426} pal={pal} />
		<path d="M400 316 Q397 326 403 330" stroke={pal.skinDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d="M388 352 Q400 356 412 352" stroke={pal.skinDk} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.3} />
		<path d="M384 346 Q400 352 416 346" stroke={pal.mouth} strokeWidth={3.4} fill="none" strokeLinecap="round" />
		<circle cx={400} cy={270} r={4.4} fill={pal.bindi} />
	</g>
);

// Hair: long, open, black, falling behind both shoulders to the hips (her vow). Parting with a small gold ornament.
const HAIR_BACK = 'M344 236 Q400 194 456 236 Q500 300 500 400 Q506 520 494 620 Q470 630 440 626 L360 626 Q330 630 306 620 Q294 520 300 400 Q300 300 344 236 Z';
const Hair: React.FC<{pal: DraupadiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={HAIR_BACK} c={pal.hair} st={st} />
		<path d="M318 330 Q310 440 318 560" stroke={pal.hairHi} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d="M482 330 Q490 440 482 560" stroke={pal.hairHi} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d="M332 420 Q326 500 334 580" stroke={pal.hairHi} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.4} />
		<path d="M468 420 Q474 500 466 580" stroke={pal.hairHi} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.4} />
	</g>
);
const HeadTop: React.FC<{pal: DraupadiPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={HAIR_CAP} c={pal.hair} st={st} />
		<path d="M360 258 Q380 240 400 240" stroke={pal.hairHi} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d="M440 258 Q420 240 400 240" stroke={pal.hairHi} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d="M400 232 L400 262" stroke={pal.ink} strokeWidth={1.6} fill="none" opacity={0.5} />
		<Cap pts={[[400, 237], [400, 262]]} w={1.8} c={pal.gold} st={NO} />
		<Shp d={ell(400, 238, 4.6, 5.4)} c={pal.gold} st={st} />
	</g>
);

const TORSO = 'M372 392 Q338 396 324 412 Q316 440 318 500 L318 584 L482 584 L482 500 Q484 440 476 412 Q462 396 428 392 Z';
const TORSO_SHADE = 'M372 392 Q338 396 324 412 Q316 440 318 500 L318 584 L340 584 Q336 520 340 470 Q344 420 372 392 Z';
const SKIRT = 'M318 590 L482 590 Q512 716 520 840 L280 840 Q288 716 318 590 Z';
const BELT = rr(314, 572, 172, 20, 6);
// Sari drape (pallu) from the left shoulder across the chest to the waist, gold zari edges.
const PALLU_A: V2 = [344, 400];
const PALLU_B: V2 = [458, 590];
// Gold choker (quadratic curve) with small gold beads.
const CHOKER_PTS: V2[] = Array.from({length: 11}, (_, i) => {
	const t = i / 10, u = 1 - t;
	return [u * u * 364 + 2 * u * t * 400 + t * t * 436, u * u * 398 + 2 * u * t * 432 + t * t * 398] as V2;
});
const SKIRT_DOTS: V2[] = Array.from({length: 11}, (_, i) => [300 + i * 20, 812] as V2);
const PALLU_DOTS: V2[] = Array.from({length: 8}, (_, i) => lerp(PALLU_A, PALLU_B, 0.14 + i * 0.1));

const Pillar: React.FC<{x: number}> = ({x}) => (
	<g>
		<rect x={x + 12} y={240} width={80} height={640} fill={DRA.pillar} />
		<rect x={x + 12} y={240} width={12} height={640} fill={DRA.pillarDk} opacity={0.5} />
		{[300, 420, 540, 660, 780].map((y) => (
			<rect key={y} x={x + 12} y={y} width={80} height={5} fill={DRA.carve} opacity={0.45} />
		))}
		<rect x={x} y={220} width={104} height={28} fill={DRA.pillarDk} />
		{[x + 26, x + 52, x + 78].map((cx) => <circle key={cx} cx={cx} cy={234} r={4} fill={DRA.carve} />)}
	</g>
);

// Embers (chingaariyan): [x, y, radius] around the fire.
const EMBERS: [number, number, number][] = [
	[150, 180, 4], [650, 150, 3.4], [120, 420, 3], [690, 430, 4], [210, 90, 2.6], [590, 80, 2.6],
	[260, 40, 3], [540, 44, 3], [90, 600, 2.6], [712, 610, 2.6], [200, 700, 2.2], [600, 700, 2.2],
	[330, 120, 2.2], [470, 128, 2.4], [60, 320, 2.2], [742, 300, 2.2],
];

// Background: maroon wall, fire halo with a bright arc, soft divine glow, embers, carved pillars, dark ground.
export const DraupadiBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={DRA.wall} />
		<circle cx={400} cy={320} r={330} fill={DRA.ember} opacity={0.1} />
		<circle cx={400} cy={322} r={236} fill={DRA.fire} />
		<path d="M130 280 Q400 10 670 280" stroke={DRA.fireDk} strokeWidth={26} fill="none" opacity={0.55} />
		<rect x={-200} y={800} width={1200} height={160} fill={DRA.floor} opacity={0.5} />
		<Pillar x={48} />
		<Pillar x={648} />
		<ellipse cx={400} cy={900} rx={260} ry={70} fill={DRA.fire} opacity={0.16} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={DRA.ground} />
		{EMBERS.map(([x, y, r], i) => (
			<g key={`e${i}`}>
				<circle cx={x} cy={y} r={r * 2} fill={DRA.ember} opacity={0.18} />
				<circle cx={x} cy={y} r={r} fill={i % 3 ? DRA.ember : DRA.emberHi} />
			</g>
		))}
	</g>
);

// One figure. pal defaults to the sketch colours; pass monoDra(c) for a silhouette.
export const DraupadiFigure: React.FC<{pal?: DraupadiPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? DRA;
	const n = nrm(PALLU_A, PALLU_B);
	const armL: [V2, V2, V2] = [[320, 420], [294, 516], [284, 614]];
	const armR: [V2, V2, V2] = [[480, 420], [506, 516], [516, 614]];
	return (
		<g>
			{/* long open hair behind the shoulders */}
			<Hair pal={P} st={st} />
			{/* bare feet on the ground, before the skirt */}
			<Shp d={ell(362, 862, 30, 13)} c={P.skin} st={st} />
			<Shp d={ell(438, 862, 30, 13)} c={P.skin} st={st} />
			{/* red sari skirt: pleats, gold border on both sides, dot row, gold hem */}
			<Shp d={SKIRT} c={P.sari} st={st} />
			<Cap pts={[[358, 600], [344, 722], [334, 836]]} w={3.5} c={P.sariDk} st={NO} />
			<Cap pts={[[400, 600], [400, 834]]} w={3} c={P.sariDk} st={NO} />
			<Cap pts={[[442, 600], [456, 722], [466, 836]]} w={3.5} c={P.sariDk} st={NO} />
			<Cap pts={[[372, 600], [362, 722], [356, 836]]} w={1.8} c={P.sariHi} st={NO} />
			<Cap pts={[[322, 600], [290, 836]]} w={6} c={P.gold} st={NO} />
			<Cap pts={[[478, 600], [510, 836]]} w={6} c={P.gold} st={NO} />
			{SKIRT_DOTS.map((d, i) => <circle key={`d${i}`} cx={d[0]} cy={d[1]} r={i % 2 ? 1.8 : 2.8} fill={P.gold} />)}
			<Shp d={rr(278, 832, 244, 24, 4)} c={P.gold} st={st} />
			{/* gold waist belt */}
			<Shp d={BELT} c={P.gold} st={st} />
			<Cap pts={[[322, 580], [474, 580]]} w={2} c={P.goldDk} st={NO} />
			<Cap pts={[[322, 586], [474, 586]]} w={2} c={P.goldHi} st={NO} />
			{/* neck, then the gold blouse (choli) */}
			<Cap pts={[[400, 352], [400, 398]]} w={26} c={P.skin} st={st} />
			<Shp d={TORSO} c={P.choli} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.choliDk} st={NO} /></g>
			{/* arms: slim, tapered, with gold armlets and bangles; hands relaxed at the sides */}
			<Limb sh={armL[0]} el={armL[1]} hand={armL[2]} pal={P} st={st} />
			<Limb sh={armR[0]} el={armR[1]} hand={armR[2]} pal={P} st={st} />
			<Armlet sh={armL[0]} el={armL[1]} pal={P} />
			<Armlet sh={armR[0]} el={armR[1]} pal={P} />
			<Bangles el={armL[1]} hand={armL[2]} pal={P} st={st} />
			<Bangles el={armR[1]} hand={armR[2]} pal={P} st={st} />
			<Hand el={armL[1]} hand={armL[2]} pal={P} st={st} />
			<Hand el={armR[1]} hand={armR[2]} pal={P} st={st} />
			{/* red sari drape over the left shoulder and chest, gold zari edges, dot row */}
			<Cap pts={[PALLU_A, PALLU_B]} w={44} c={P.sari} st={st} />
			<Cap pts={[off(PALLU_A, n, 22), off(PALLU_B, n, 22)]} w={4} c={P.gold} st={NO} />
			<Cap pts={[off(PALLU_A, n, -22), off(PALLU_B, n, -22)]} w={4} c={P.gold} st={NO} />
			{PALLU_DOTS.map((p, i) => <circle key={`pd${i}`} cx={p[0]} cy={p[1]} r={i % 2 ? 1.8 : 2.6} fill={P.gold} />)}
			{/* gold choker with a red stone */}
			<Cap pts={CHOKER_PTS} w={8} c={P.gold} st={NO} />
			{CHOKER_PTS.filter((_, i) => i % 2 === 0).map((p, i) => <circle key={`cb${i}`} cx={p[0]} cy={p[1]} r={1.9} fill={P.goldHi} />)}
			<circle cx={400} cy={432} r={8} fill={P.gold} />
			<circle cx={400} cy={432} r={5} fill={P.ruby} />
			{/* head last, so the hair cap and face sit over the neck */}
			<Head pal={P} st={st} />
			<HeadTop pal={P} st={st} />
		</g>
	);
};

// Background plus figure, for stills.
export const DraupadiScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<DraupadiBG />
		<DraupadiFigure st={st} />
	</g>
);
