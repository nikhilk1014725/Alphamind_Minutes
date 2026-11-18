import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// KARNA, sketch-based draft (2026-11-16). Son of Surya, peerless archer, born with golden kavach and kundal, fights for Duryodhana.
// Copies the bible sketch look (scratchpad bible-media/34-karna.png): sketch units 800 x 960, feet at about y 864.
// Owner rules: bronze-gold skin with sun radiance; golden organic kavach fused to the chest (not European plate);
// big gold kundal earrings; gold mukut seated on the forehead (no gap); maroon and gold dhoti; gold armlets;
// bow Vijaya in the left hand; sun disc behind him; Kurukshetra dawn field with dust and war flags.
// Arms: tapered, natural shape (no tube, no ring joints). Face: tired, proud, sorrowful eyes, inner brows raised.
// Flat soft look, no outline by default, no cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'skinLt', 'ink', 'eyeW', 'iris', 'mouth', 'brow', 'hair', 'gem', 'ruby',
	'gold', 'goldDk', 'goldLt', 'maroon', 'maroonDk', 'maroonLt', 'bow', 'string',
] as const;
export type KarnaPal = Record<(typeof KEYS)[number], string>;

export const KAR: KarnaPal = {
	skin: '#C98A3E', skinDk: '#9A6127', skinLt: '#EDB35C', ink: '#3A2414', eyeW: '#FBF3E2', iris: '#2A1A10',
	mouth: '#6E2E1E', brow: '#2A1A10', hair: '#1C120C', gem: '#2E8B6A', ruby: '#C8312B',
	gold: '#F2C14E', goldDk: '#B8801E', goldLt: '#FFE38A', maroon: '#7A1F2E', maroonDk: '#4E0F1B', maroonLt: '#9A3040',
	bow: '#E0A93A', string: '#F4EBD0',
};
export const monoKar = (c: string): KarnaPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as KarnaPal);

export const KAR_NO: MannSt = {ol: 0, ink: KAR.ink};
export const KAR_OUT: MannSt = {ol: 4, ink: KAR.ink};
const NO = KAR_NO;

// Background palette (sketch colours, dawn light).
const KB = {
	sky: '#E98F4C', skyLt: '#F4B56E', sun: '#F7C84A', sunLt: '#FBDB78', ray: '#FFE6A0',
	dust: '#8A5A3B', dustLt: '#D9A46E', ground: '#5C4330', pole: '#4A3020',
	flagR: '#B8302A', flagO: '#D9822B', flagB: '#2E5F8A',
};

const MIRROR = 'matrix(-1 0 0 1 800 0)'; // mirror across the figure centre line x = 400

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
const along = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// Flat gold or silk band across a limb at fraction t (armlet, kada).
const band = (a: V2, b: V2, t: number, half: number): V2[] => {
	const n = nrm(a, b);
	const p = along(a, b, t);
	return [off(p, n, half), off(p, n, -half)];
};

// Arm: tapered upper arm and forearm, soft biceps and forearm bulge, darker strip for volume. No ring joints.
const Arm: React.FC<{sh: V2; el: V2; wr: V2; pal: KarnaPal; st: MannSt}> = ({sh, el, wr, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, wr);
	const bi = along(sh, el, 0.35), fo = along(el, wr, 0.3);
	return (
		<g>
			<Shp d={taper(sh, el, 40, 28)} c={pal.skin} st={st} />
			<Shp d={taper(el, wr, 28, 20)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 22, 22)} c={pal.skin} st={st} />
			<Shp d={ell(bi[0], bi[1], 19, 15)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 14, 14)} c={pal.skin} st={st} />
			<Shp d={ell(fo[0], fo[1], 14, 12)} c={pal.skin} st={st} />
			<Shp d={ell(wr[0], wr[1], 10, 10)} c={pal.skin} st={st} />
			<g opacity={0.28}>
				<Shp d={taper(off(sh, n1, 9), off(el, n1, 9), 10, 8)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 7), off(wr, n2, 6), 6, 5)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb.
const Hand: React.FC<{c: V2; th: V2; rx: number; ry: number; pal: KarnaPal; st: MannSt}> = ({c, th, rx, ry, pal, st}) => (
	<g>
		<Shp d={ell(c[0], c[1], rx, ry)} c={pal.skin} st={st} />
		<Shp d={ell(th[0], th[1], 4.5, 8)} c={pal.skin} st={st} />
	</g>
);

// Half of the face (left side). The right side is this group mirrored, so the face is symmetric.
// Kundal: big gold earring hanging from the lobe, beside the skull (no overlap with the face).
// Brows: inner ends raised (sorrow). Eyes: heavy lids, almond shape, looking straight ahead.
const FaceHalf: React.FC<{pal: KarnaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(346, 318, 8, 13)} c={pal.skin} st={st} />
		<circle cx={340} cy={352} r={22} fill={pal.gold} />
		<circle cx={340} cy={352} r={15} fill={pal.goldDk} />
		<circle cx={340} cy={352} r={11} fill={pal.gold} />
		<circle cx={340} cy={352} r={4} fill={pal.ruby} />
		<circle cx={370} cy={334} r={12} fill={pal.skinLt} opacity={0.3} />
		<path d="M352 290 Q370 282 388 272" stroke={pal.brow} strokeWidth={5} fill="none" strokeLinecap="round" />
		<path d="M356 307 Q372 294 390 305 Q372 316 356 307 Z" fill={pal.eyeW} />
		<circle cx={374} cy={307} r={5.2} fill={pal.iris} />
		<circle cx={376} cy={305} r={1.4} fill={pal.eyeW} />
		<path d="M354 306 Q372 290 392 304" stroke={pal.ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d="M358 311 Q374 318 390 308" stroke={pal.skinDk} strokeWidth={1.6} fill="none" opacity={0.6} />
	</g>
);

// Dhoti, left half (x 294 to 400). Right half is this group mirrored. Maroon silk, gold hem border, fringe, dot row, pleat lines.
const DhotiHalf: React.FC<{pal: KarnaPal; st: MannSt}> = ({pal, st}) => {
	const fringe = Array.from({length: 13}, (_, i) => {
		const x = 300 + i * 8;
		return `M${x} 822 L${x - 2} 832`;
	}).join(' ');
	return (
		<g>
			<Shp d="M302 606 L400 606 L400 834 L294 828 Q288 720 302 606 Z" c={pal.maroon} st={st} />
			<path d="M330 628 Q322 720 332 818" stroke={pal.maroonLt} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />
			<path d="M350 622 Q344 720 346 822" stroke={pal.maroonDk} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
			{[312, 326, 340, 354, 368, 382].map((x) => (
				<circle key={x} cx={x} cy={772} r={2.2} fill={pal.goldLt} />
			))}
			<Cap pts={[[296, 814], [400, 820]]} w={7} c={pal.gold} st={st} />
			<path d={fringe} stroke={pal.goldLt} strokeWidth={2} fill="none" strokeLinecap="round" />
		</g>
	);
};

// Golden kavach shell: organic chest shape, pec lines, central ridge, belly rows, ruby at the sun-centre.
const KAVACH = 'M354 392 Q400 414 446 392 Q478 398 492 426 Q502 470 496 530 Q492 582 480 616 Q400 634 320 616 Q308 582 304 530 Q298 470 308 426 Q322 398 354 392 Z';
const KAV_SHADE_R = 'M468 428 Q490 486 486 546 Q482 592 470 616 Q478 586 480 540 Q482 484 462 432 Z';
const PAULDRON_L = 'M298 448 Q286 406 320 392 Q352 386 360 420 Q358 452 332 468 Q306 472 298 448 Z';
const TORSO = 'M352 384 Q318 392 302 420 Q292 460 300 520 Q306 580 316 612 L484 612 Q494 580 500 520 Q508 460 498 420 Q482 392 448 384 Z';
const SH_L: V2 = [318, 424], EL_L: V2 = [226, 458], WR_L: V2 = [184, 496];
const SH_R: V2 = [482, 424], EL_R: V2 = [524, 530], WR_R: V2 = [540, 612];

// Crown (mukut): base is a curve that follows the top of the skull, so it sits on the forehead with no gap.
const CROWN = 'M342 286 L344 232 L360 256 L378 196 L392 240 L400 180 L408 240 L422 196 L440 256 L456 232 L458 286 Q400 222 342 286 Z';
const Crown: React.FC<{pal: KarnaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M346 272 Q400 232 454 272" stroke={pal.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
		<circle cx={400} cy={258} r={7} fill={pal.ruby} />
		<circle cx={370} cy={266} r={4.5} fill={pal.gem} />
		<circle cx={430} cy={266} r={4.5} fill={pal.gem} />
		<circle cx={378} cy={196} r={4.5} fill={pal.goldLt} />
		<circle cx={400} cy={180} r={6} fill={pal.goldLt} />
		<circle cx={422} cy={196} r={4.5} fill={pal.goldLt} />
	</g>
);

// Figure, standing. Pass pal = monoKar(c) for a silhouette (figure only, no sun, no ground).
export const KarnaFigure: React.FC<{pal?: KarnaPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? KAR;
	const legsAndFeet = (
		<g>
			<Cap pts={[[342, 822], [338, 872]]} w={28} c={P.skin} st={st} />
			<Shp d={ell(330, 880, 34, 11)} c={P.skin} st={st} />
		</g>
	);
	return (
		<g>
			{/* hair behind the head */}
			<Shp d={ell(400, 294, 58, 58)} c={P.hair} st={st} />
			{/* neck and torso skin under the kavach */}
			<Cap pts={[[400, 336], [400, 400]]} w={50} c={P.skin} st={st} />
			<Shp d={TORSO} c={P.skin} st={st} />
			{/* bow arm (viewer left): elbow out, hand on the grip; gold armlet on the upper arm */}
			<Arm sh={SH_L} el={EL_L} wr={WR_L} pal={P} st={st} />
			<Cap pts={band(SH_L, EL_L, 0.4, 19)} w={8} c={P.gold} st={st} />
			{/* Vijaya bow: gold stave (two strokes for an edge), string, gems, grip wrap, tips */}
			<path d="M262 196 Q84 500 262 804" stroke={P.goldDk} strokeWidth={17} fill="none" strokeLinecap="round" />
			<path d="M262 196 Q84 500 262 804" stroke={P.bow} strokeWidth={14} fill="none" strokeLinecap="round" />
			<path d="M258 204 Q112 500 258 796" stroke={P.goldLt} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
			<path d="M262 196 L262 804" stroke={P.string} strokeWidth={2.2} fill="none" />
			<circle cx={195} cy={348} r={4.5} fill={P.ruby} />
			<circle cx={195} cy={652} r={4.5} fill={P.ruby} />
			<circle cx={173} cy={500} r={9} fill={P.maroon} />
			<circle cx={262} cy={196} r={8} fill={P.goldLt} />
			<circle cx={262} cy={804} r={8} fill={P.goldLt} />
			<Hand c={[178, 504]} th={[188, 492]} rx={12} ry={14} pal={P} st={st} />
			{/* gold armour arm (viewer right): hanging, relaxed; armlet and wrist kada */}
			<Arm sh={SH_R} el={EL_R} wr={WR_R} pal={P} st={st} />
			<Cap pts={band(SH_R, EL_R, 0.4, 19)} w={8} c={P.gold} st={st} />
			<Cap pts={band(EL_R, WR_R, 0.9, 13)} w={6} c={P.gold} st={st} />
			<Hand c={[546, 636]} th={[534, 628]} rx={12} ry={15} pal={P} st={st} />
			{/* golden kavach, fused to the chest */}
			<Shp d={KAVACH} c={P.gold} st={st} />
			<path d={KAVACH} fill="none" stroke={P.goldDk} strokeWidth={5} opacity={0.35} />
			<Shp d={KAV_SHADE_R} c={P.goldDk} st={NO} />
			<path d="M332 436 Q318 484 322 546" stroke={P.goldLt} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.65} />
			<path d="M356 396 Q400 418 444 396" stroke={P.goldDk} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.8} />
			<path d="M340 446 Q370 478 398 462 M460 446 Q430 478 402 462" stroke={P.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
			<path d="M400 424 Q392 484 400 530 Q408 566 400 610" stroke={P.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
			<path d="M358 540 Q374 550 390 542 M410 542 Q426 550 442 540 M366 578 Q382 588 396 580 M404 580 Q418 588 434 578" stroke={P.goldDk} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.7} />
			<circle cx={400} cy={486} r={9} fill={P.goldLt} />
			<circle cx={400} cy={486} r={5} fill={P.ruby} />
			{/* fused shoulder plates (organic, same gold), left and mirrored right */}
			<Shp d={PAULDRON_L} c={P.gold} st={st} />
			<path d="M304 426 Q316 404 340 398" stroke={P.goldLt} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
			<g transform={MIRROR}>
				<Shp d={PAULDRON_L} c={P.gold} st={st} />
				<path d="M304 426 Q316 404 340 398" stroke={P.goldLt} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
			</g>
			{/* legs (shins, feet), dhoti, pleat, waist band */}
			{legsAndFeet}
			<g transform={MIRROR}>{legsAndFeet}</g>
			<DhotiHalf pal={P} st={st} />
			<g transform={MIRROR}><DhotiHalf pal={P} st={st} /></g>
			<Shp d="M400 622 L392 832 L408 832 Z" c={P.maroonDk} st={NO} />
			<Shp d={rr(298, 604, 204, 20, 8)} c={P.gold} st={st} />
			{[306, 322, 338, 354, 370, 386, 402, 418, 434, 450, 466, 482].map((x) => (
				<circle key={x} cx={x} cy={614} r={2.2} fill={P.goldDk} />
			))}
			{/* head: skull, face, kundal, mukut */}
			<Shp d={ell(400, 300, 56, 64)} c={P.skin} st={st} />
			<FaceHalf pal={P} st={st} />
			<g transform={MIRROR}><FaceHalf pal={P} st={st} /></g>
			<path d="M400 312 Q396 326 402 330 Q406 331 408 329" stroke={P.skinDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
			<path d="M384 354 Q400 346 416 354" stroke={P.mouth} strokeWidth={3.2} fill="none" strokeLinecap="round" />
			<Crown pal={P} st={st} />
		</g>
	);
};

// Kurukshetra dawn field: sun disc behind the head, light rays, war flags, dusty ground.
const RAYS = Array.from({length: 12}, (_, k) => {
	const a = (k / 12) * Math.PI * 2;
	const p = (ang: number): V2 => [400 + Math.cos(ang) * 900, 300 + Math.sin(ang) * 900];
	return <path key={k} d={pd([[400, 300], p(a - 0.09), p(a + 0.09)]) + ' Z'} fill={KB.ray} />;
});
const MOTES: [number, number, number][] = [[90, 760, 4], [180, 830, 3], [640, 790, 5], [720, 850, 3], [260, 905, 4], [560, 910, 3], [120, 610, 3], [700, 600, 4]];

export const KarnaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={KB.sky} />
		<rect x={-200} y={560} width={1200} height={300} fill={KB.skyLt} opacity={0.45} />
		<g opacity={0.12}>{RAYS}</g>
		<circle cx={400} cy={300} r={250} fill={KB.sun} />
		<circle cx={400} cy={300} r={196} fill={KB.sunLt} opacity={0.55} />
		{/* war flags on poles (poles stand on the horizon) */}
		<rect x={58} y={430} width={6} height={290} fill={KB.pole} />
		<path d="M64 440 L144 462 L64 484 Z" fill={KB.flagR} />
		<rect x={738} y={430} width={6} height={290} fill={KB.pole} />
		<path d="M738 440 L658 462 L738 484 Z" fill={KB.flagO} />
		<rect x={684} y={450} width={5} height={270} fill={KB.pole} />
		<path d="M684 458 L618 478 L684 498 Z" fill={KB.flagB} />
		{/* dusty field */}
		<path d="M-200 716 Q400 680 1000 716 L1000 1160 L-200 1160 Z" fill={KB.dust} />
		<ellipse cx={120} cy={700} rx={160} ry={16} fill={KB.dustLt} opacity={0.35} />
		<ellipse cx={330} cy={716} rx={200} ry={20} fill={KB.dustLt} opacity={0.35} />
		<ellipse cx={600} cy={706} rx={180} ry={16} fill={KB.dustLt} opacity={0.35} />
		<ellipse cx={760} cy={724} rx={140} ry={14} fill={KB.dustLt} opacity={0.35} />
		{MOTES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={KB.dustLt} opacity={0.5} />)}
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={KB.ground} />
	</g>
);

// Background and figure, for stills.
export const KarnaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<KarnaBG />
		<KarnaFigure st={st} />
	</g>
);
