import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// BABY RAMA AND THE PRINCES, sketch-based draft (2026-11-16). Not owner-approved.
// Four small children, one template. One child is drawn in a 400 x 960 cell, feet on about y 909.
// Big head (about a third of the height), chubby round limbs, no adult proportion. Flat soft look, no outline by default.
// Rama: blue-dark skin, yellow dhoti, kohl-lined big eyes, curls tied with a pearl dori, small toy bow, gold anklets.
// Lakshmana: fair, red dhoti, small gold tikka, small toy bow, stands beside Rama.
// Bharata: blue-dark like Rama (a little greyer), green dhoti, small top bun, round soft cheeks, gentle smile.
// Shatrughna: fair, orange dhoti, bangs, stands beside Bharata, no prop.
// Background (BabyScene): rajmahal wall with pillars and sun, lotus talab, a peacock tail as a hint, marble floor.
// Own file; uses only helpers from Mannequin.tsx.

export type BabyWho = 'rama' | 'lakshmana' | 'bharata' | 'shatrughna';
const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'kohl', 'mouth', 'cheek', 'hair', 'hairHi', 'pearl',
	'dhoti', 'dhotiDk', 'fold', 'gold', 'goldDk', 'wood', 'woodDk', 'string', 'tikka', 'fringe',
] as const;
export type BabyPal = Record<(typeof KEYS)[number], string>;

// Rama: neela-gehra (blue-dark) skin, yellow dhoti.
export const BABY_RAMA: BabyPal = {
	skin: '#3D66AE', skinDk: '#2A4B84', ink: '#1E1A22', eyeW: '#FFF9F0', iris: '#15121A', kohl: '#1A1620',
	mouth: '#8E3F30', cheek: '#6B92CF', hair: '#1E1A22', hairHi: '#3A3446', pearl: '#FFF8E8',
	dhoti: '#F2C230', dhotiDk: '#C99A1C', fold: '#B9851A', gold: '#D9A23A', goldDk: '#9C6B18',
	wood: '#7A4F26', woodDk: '#5A3819', string: '#E8E0C8', tikka: '#B9322B', fringe: '#E7AE2A',
};
// Lakshmana: gora (fair) skin, red dhoti.
export const BABY_LAKS: BabyPal = {
	skin: '#E6BA8C', skinDk: '#B98456', ink: '#1E1A22', eyeW: '#FFF9F0', iris: '#1E1410', kohl: '#1E1410',
	mouth: '#B4564A', cheek: '#E9948A', hair: '#1E1A22', hairHi: '#3A2E2A', pearl: '#FFF8E8',
	dhoti: '#C8322B', dhotiDk: '#8E2320', fold: '#8E2320', gold: '#D9A23A', goldDk: '#9C6B18',
	wood: '#7A4F26', woodDk: '#5A3819', string: '#E8E0C8', tikka: '#B9322B', fringe: '#E0524A',
};
// Bharata: Rama's dark tone (a little greyer), green dhoti.
export const BABY_BHA: BabyPal = {
	skin: '#4D6C9E', skinDk: '#34507C', ink: '#1A1A26', eyeW: '#F4EFE6', iris: '#1A1A26', kohl: '#1A1A26',
	mouth: '#7E3A30', cheek: '#8FA8D6', hair: '#1E1A22', hairHi: '#3A3446', pearl: '#FFF8E8',
	dhoti: '#2E8B57', dhotiDk: '#1F5E3B', fold: '#1F5E3B', gold: '#D9A23A', goldDk: '#9C6B18',
	wood: '#7A4F26', woodDk: '#5A3819', string: '#E8E0C8', tikka: '#B9322B', fringe: '#44A46E',
};
// Shatrughna: gora (fair) skin, orange dhoti.
export const BABY_SHA: BabyPal = {
	skin: '#EBC59B', skinDk: '#C48E61', ink: '#1E1A22', eyeW: '#FFF9F0', iris: '#1E1410', kohl: '#1E1410',
	mouth: '#B4564A', cheek: '#F0A08A', hair: '#2A2222', hairHi: '#44383A', pearl: '#FFF8E8',
	dhoti: '#E0812E', dhotiDk: '#A35A1C', fold: '#A35A1C', gold: '#D9A23A', goldDk: '#9C6B18',
	wood: '#7A4F26', woodDk: '#5A3819', string: '#E8E0C8', tikka: '#B9322B', fringe: '#F29A4A',
};
const PAL: Record<BabyWho, BabyPal> = {rama: BABY_RAMA, lakshmana: BABY_LAKS, bharata: BABY_BHA, shatrughna: BABY_SHA};
// Silhouette: every part in one colour.
export const monoBaby = (c: string): BabyPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as BabyPal);

export const BABY_NO: MannSt = {ol: 0, ink: BABY_RAMA.ink};
const NO = BABY_NO;

// Background palette.
const BB = {
	wall: '#F2C9A0', wallLo: '#E2B98E', sun: '#FCE6C6', band: '#E8CBA8', pillar: '#D8AE84', pillarDk: '#C49A6E',
	floor: '#E9D6B4', floorLn: '#D9C19C', water: '#5FA8B0', waterDk: '#4A8E98', lotusP: '#F28FA0', lotusC: '#F7D35A',
	leaf: '#4E9A6A', peaEye: '#3B8FA0', peaFan: '#2E7A86', peaBody: '#24606B', peaGold: '#E8C35A',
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
// Quadratic curve point at t (used for the pearl dori).
const bez = (t: number, p0: V2, p1: V2, p2: V2): V2 => [
	(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
	(1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];
const DORI_P: V2[] = [0.12, 0.3, 0.5, 0.7, 0.88].map((t) => bez(t, [112, 352], [200, 276], [288, 352]));

// Chubby arm: round upper arm and forearm, soft elbow, darker strip for volume. No tube, no ring joints.
const Arm: React.FC<{sh: V2; el: V2; hand: V2; pal: BabyPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 44, 36)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 36, 28)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 22, 22)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 18, 18)} c={pal.skin} st={st} />
			<g opacity={0.25}>
				<Shp d={taper(off(sh, n1, 12), off(el, n1, 11), 14, 11)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 10), off(hand, n2, 8), 10, 8)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a small thumb.
const Hand: React.FC<{el: V2; hand: V2; pal: BabyPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 16);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 22, 21)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 8, 11)} c={pal.skin} st={st} />
		</g>
	);
};

// Small toy bow: a curved stick and a straight string.
const Bow: React.FC<{p0: V2; c: V2; p1: V2; pal: BabyPal}> = ({p0, c, p1, pal}) => (
	<g>
		<path d={`M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} stroke={pal.wood} strokeWidth={7} fill="none" strokeLinecap="round" />
		<path d={`M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]}`} stroke={pal.string} strokeWidth={1.8} fill="none" />
	</g>
);

const CAP = 'M100 440 Q94 304 200 302 Q306 304 300 440 Q292 368 200 362 Q108 368 100 440 Z';
const RAMA_CAP = 'M98 440 Q90 300 200 298 Q310 300 302 440 Q296 372 200 366 Q104 372 98 440 Z';

// Head: big round skull, ears, cheeks, hair per child, eyes, brows, nose, mouth.
const Head: React.FC<{who: BabyWho; pal: BabyPal; st: MannSt}> = ({who, pal, st}) => {
	const rama = who === 'rama', laks = who === 'lakshmana', bha = who === 'bharata', sha = who === 'shatrughna';
	const cheekR = bha ? 17 : 15;
	const cheekO = bha ? 0.55 : 0.4;
	return (
		<g>
			<Shp d={ell(100, 440, 14, 20)} c={pal.skin} st={st} />
			<Shp d={ell(300, 440, 14, 20)} c={pal.skin} st={st} />
			<Shp d={ell(200, 430, 100, 110)} c={pal.skin} st={st} />
			<circle cx={142} cy={466} r={cheekR} fill={pal.cheek} opacity={cheekO} />
			<circle cx={258} cy={466} r={cheekR} fill={pal.cheek} opacity={cheekO} />

			{/* hair: curls + pearl dori (Rama), smooth cap + side part + tikka (Lakshmana), cap + top bun (Bharata), cap + bangs (Shatrughna) */}
			{rama ? (
				<g>
					<Shp d={RAMA_CAP} c={pal.hair} st={st} />
					{[[126, 334, 24], [164, 306, 24], [200, 300, 22], [236, 306, 24], [274, 334, 24], [98, 392, 16], [302, 392, 16]].map(([x, y, r], i) => (
						<circle key={`c${i}`} cx={x} cy={y} r={r} fill={pal.hair} />
					))}
					<path d="M112 352 Q200 276 288 352" stroke={pal.pearl} strokeWidth={2.5} fill="none" opacity={0.9} />
					{DORI_P.map((p, i) => <circle key={`p${i}`} cx={p[0]} cy={p[1]} r={5} fill={pal.pearl} />)}
				</g>
			) : null}
			{laks ? (
				<g>
					<Shp d={CAP} c={pal.hair} st={st} />
					<path d="M178 310 Q186 336 192 364" stroke={pal.hairHi} strokeWidth={3} fill="none" strokeLinecap="round" />
					<ellipse cx={200} cy={382} rx={8} ry={7} fill={pal.gold} />
					<circle cx={200} cy={382} r={3} fill={pal.tikka} />
				</g>
			) : null}
			{bha ? (
				<g>
					<Shp d={CAP} c={pal.hair} st={st} />
					<ellipse cx={200} cy={296} rx={30} ry={24} fill={pal.hair} />
					<path d="M184 284 Q200 270 216 284" stroke={pal.hairHi} strokeWidth={3} fill="none" strokeLinecap="round" />
				</g>
			) : null}
			{sha ? (
				<g>
					<Shp d={CAP} c={pal.hair} st={st} />
					{[[126, 384], [150, 372], [176, 366], [200, 364], [224, 366], [250, 372], [274, 384]].map(([x, y], i) => (
						<circle key={`b${i}`} cx={x} cy={y} r={15} fill={pal.hair} />
					))}
				</g>
			) : null}

			{/* eyes */}
			{rama ? (
				<g>
					{[164, 236].map((x) => (
						<g key={`e${x}`}>
							<ellipse cx={x} cy={432} rx={22} ry={16} fill={pal.eyeW} />
							<circle cx={x} cy={434} r={10} fill={pal.iris} />
							<circle cx={x + 4} cy={429} r={3} fill={pal.eyeW} />
							<ellipse cx={x} cy={432} rx={23} ry={17} fill="none" stroke={pal.kohl} strokeWidth={5} />
						</g>
					))}
					<path d="M142 430 L131 424 M258 430 L269 424" stroke={pal.kohl} strokeWidth={4} strokeLinecap="round" />
					<path d="M146 402 Q164 395 182 402 M218 402 Q236 395 254 402" stroke={pal.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
				</g>
			) : null}
			{laks || sha ? (
				<g>
					{[164, 236].map((x) => (
						<g key={`e${x}`}>
							<ellipse cx={x} cy={432} rx={sha ? 18 : 17} ry={sha ? 17 : 15} fill={pal.eyeW} />
							<circle cx={x} cy={434} r={sha ? 9.5 : 9} fill={pal.iris} />
							<circle cx={x + 4} cy={429} r={3} fill={pal.eyeW} />
						</g>
					))}
					{laks ? <path d="M146 423 Q164 413 182 423 M218 423 Q236 413 254 423" stroke={pal.ink} strokeWidth={3.2} fill="none" strokeLinecap="round" /> : null}
					<path
						d={laks ? 'M146 404 Q164 398 182 404 M218 404 Q236 398 254 404' : 'M146 406 Q164 400 182 406 M218 406 Q236 400 254 406'}
						stroke={laks ? pal.ink : pal.hair} strokeWidth={3.5} fill="none" strokeLinecap="round"
					/>
				</g>
			) : null}
			{bha ? (
				<g>
					<path d="M148 436 Q164 420 180 436 M220 436 Q236 420 252 436" stroke={pal.ink} strokeWidth={4.2} fill="none" strokeLinecap="round" />
					<path d="M146 410 Q164 404 182 409 M218 409 Q236 404 254 410" stroke={pal.ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />
				</g>
			) : null}

			{/* nose and mouth */}
			<path d="M200 438 Q196 454 203 459" stroke={pal.skinDk} strokeWidth={3.2} fill="none" strokeLinecap="round" />
			{rama ? <path d="M184 484 Q200 498 216 484" stroke={pal.mouth} strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
			{laks ? <path d="M184 482 Q200 496 216 482" stroke={pal.mouth} strokeWidth={3.6} fill="none" strokeLinecap="round" /> : null}
			{bha ? <path d="M186 486 Q200 494 214 486" stroke={pal.mouth} strokeWidth={3} fill="none" strokeLinecap="round" /> : null}
			{sha ? <path d="M184 482 Q200 502 216 482 Z" fill={pal.mouth} /> : null}
		</g>
	);
};

const TORSO = 'M140 578 Q112 596 106 656 Q100 706 120 718 L280 718 Q300 706 294 656 Q288 596 260 578 Q200 562 140 578 Z';
const TORSO_SHADE = 'M140 578 Q112 596 106 656 Q100 706 120 718 L146 718 Q132 684 136 640 Q140 600 160 582 Z';
const DHOTI = 'M106 712 L294 712 L304 852 L216 852 L210 786 L190 786 L184 852 L96 852 Z';
const BIG_DOTS: V2[] = [[120, 768], [148, 768], [176, 768], [224, 768], [252, 768], [280, 768]];
const SMALL_DOTS: V2[] = [[108, 806], [136, 806], [164, 806], [236, 806], [264, 806], [292, 806]];
const HEM: V2[] = [100, 116, 132, 148, 164, 180, 220, 236, 252, 268, 284, 300].map((x): V2 => [x, 852]);

// One child. who = rama / lakshmana / bharata / shatrughna. pal defaults to that child's colours; pass monoBaby(c) for a silhouette.
export const BabyFigure: React.FC<{who: BabyWho; pal?: BabyPal; st?: MannSt}> = ({who, pal, st = NO}) => {
	const P = pal ?? PAL[who];
	const rama = who === 'rama', laks = who === 'lakshmana';
	// Arms: Rama holds the bow in his left hand (viewer's left); Lakshmana holds his bow in his right hand (viewer's right).
	const SH_L: V2 = [124, 598], SH_R: V2 = [276, 598];
	const EL_L: V2 = rama ? [92, 672] : [96, 672];
	const HD_L: V2 = rama ? [52, 730] : [100, 746];
	const EL_R: V2 = laks ? [316, 664] : [308, 672];
	const HD_R: V2 = laks ? [346, 726] : [302, 746];
	return (
		<g>
			{/* neck and shadow under the chin */}
			<Cap pts={[[200, 520], [200, 566]]} w={44} c={P.skin} st={st} />

			{/* torso: round, chubby, with a small navel */}
			<Shp d={TORSO} c={P.skin} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
			<circle cx={200} cy={668} r={3.5} fill={P.skinDk} opacity={0.6} />

			{/* bows: drawn before the arm and hand that hold them */}
			{rama ? <Bow p0={[60, 600]} c={[16, 730]} p1={[60, 860]} pal={P} /> : null}
			{laks ? <Bow p0={[346, 630]} c={[380, 726]} p1={[346, 822]} pal={P} /> : null}

			{/* shins and feet, under the dhoti hem */}
			<Shp d={rr(118, 838, 64, 44, 22)} c={P.skin} st={st} />
			<Shp d={rr(218, 838, 64, 44, 22)} c={P.skin} st={st} />
			<Shp d={ell(146, 894, 40, 15)} c={P.skin} st={st} />
			<Shp d={ell(254, 894, 40, 15)} c={P.skin} st={st} />

			{/* dhoti: fold lines, two sizes of dots, fringe at the hem, gold waist band */}
			<Shp d={DHOTI} c={P.dhoti} st={st} />
			<Cap pts={[[150, 728], [140, 796], [136, 846]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[250, 728], [260, 796], [264, 846]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[176, 736], [172, 800]]} w={2.5} c={P.fold} st={NO} />
			<Cap pts={[[224, 736], [228, 800]]} w={2.5} c={P.fold} st={NO} />
			{BIG_DOTS.map((d, i) => <circle key={`bd${i}`} cx={d[0]} cy={d[1]} r={3.2} fill={P.gold} />)}
			{SMALL_DOTS.map((d, i) => <circle key={`sd${i}`} cx={d[0]} cy={d[1]} r={1.8} fill={P.gold} />)}
			{HEM.map((d, i) => <circle key={`h${i}`} cx={d[0]} cy={d[1]} r={4.5} fill={P.fringe} />)}
			<Shp d={rr(100, 702, 200, 20, 9)} c={P.gold} st={st} />
			{rama ? <Shp d={rr(114, 864, 72, 10, 5)} c={P.gold} st={st} /> : null}

			{/* arms and hands, then the head last so it sits over the neck */}
			<Arm sh={SH_L} el={EL_L} hand={HD_L} pal={P} st={st} />
			<Arm sh={SH_R} el={EL_R} hand={HD_R} pal={P} st={st} />
			<Hand el={EL_L} hand={HD_L} pal={P} st={st} />
			<Hand el={EL_R} hand={HD_R} pal={P} st={st} />
			<Head who={who} pal={P} st={st} />
		</g>
	);
};

// Lotus flower on the talab (scale s).
const Lotus: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={10} rx={30} ry={9} fill={BB.leaf} />
		{[-22, 0, 22].map((a) => (
			<ellipse key={`l${a}`} cx={0} cy={-6} rx={11} ry={20} fill={BB.lotusP} transform={`rotate(${a} 0 4)`} />
		))}
		<circle cx={0} cy={-2} r={5} fill={BB.lotusC} />
	</g>
);

// Peacock hint: a fan of tail feathers with eyes, and a small body at the base.
const Peacock: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		{[-60, -30, 0, 30, 60].map((a, i) => (
			<g key={`f${a}`} transform={`rotate(${a} ${x} ${y})`}>
				<ellipse cx={x} cy={y - 92} rx={26} ry={92} fill={i % 2 ? BB.peaFan : BB.peaEye} />
				<circle cx={x} cy={y - 150} r={12} fill={BB.peaGold} />
				<circle cx={x} cy={y - 150} r={6} fill={BB.peaBody} />
			</g>
		))}
		<ellipse cx={x} cy={y + 8} rx={20} ry={14} fill={BB.peaBody} />
		<circle cx={x + 12} cy={y - 8} r={9} fill={BB.peaBody} />
	</g>
);

// Scene background for one wide still (1600 x 960 units).
export const BabyBackdrop: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={2000} height={1400} fill={BB.wall} />
		<circle cx={800} cy={300} r={280} fill={BB.sun} />
		<path d="M60 240 Q800 -120 1540 240" stroke={BB.band} strokeWidth={40} fill="none" opacity={0.8} />
		<rect x={20} y={150} width={96} height={690} fill={BB.pillar} />
		<rect x={8} y={130} width={120} height={32} fill={BB.pillarDk} />
		<rect x={1484} y={150} width={96} height={690} fill={BB.pillar} />
		<rect x={1472} y={130} width={120} height={32} fill={BB.pillarDk} />
		<rect x={-200} y={690} width={2000} height={140} fill={BB.wallLo} opacity={0.6} />
		<ellipse cx={800} cy={770} rx={800} ry={58} fill={BB.water} />
		<ellipse cx={800} cy={784} rx={700} ry={26} fill={BB.waterDk} opacity={0.5} />
		<Lotus x={400} y={770} s={1} />
		<Lotus x={830} y={772} s={0.9} />
		<Lotus x={1200} y={766} s={1.1} />
		<rect x={-200} y={830} width={2000} height={600} fill={BB.floor} />
		<line x1={-200} y1={880} x2={1800} y2={880} stroke={BB.floorLn} strokeWidth={3} />
		<Peacock x={1380} y={250} />
	</g>
);

// Plain courtyard for one child (400 x 960 cell, also used in close-ups and small stills).
export const BabyCellBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={800} height={1400} fill={BB.wall} />
		<circle cx={200} cy={300} r={190} fill={BB.sun} />
		<rect x={-200} y={830} width={800} height={600} fill={BB.floor} />
		<line x1={-200} y1={880} x2={600} y2={880} stroke={BB.floorLn} strokeWidth={3} />
	</g>
);

// All four children in one scene: Rama, Lakshmana (beside Rama), Bharata, Shatrughna (beside Bharata). Same units as BabyBackdrop.
export const BabyScene: React.FC = () => (
	<g>
		<BabyBackdrop />
		<g transform="translate(0 0)"><BabyFigure who="rama" /></g>
		<g transform="translate(400 0)"><BabyFigure who="lakshmana" /></g>
		<g transform="translate(800 0)"><BabyFigure who="bharata" /></g>
		<g transform="translate(1200 0)"><BabyFigure who="shatrughna" /></g>
	</g>
);
