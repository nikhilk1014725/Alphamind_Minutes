import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// NARADA MUNI, sketch-based draft (2026-11-16). Copies the bible sketch look (scratchpad bible-media/11-narada.png):
// youthful sage, small topknot (shikha) rising from the skull, calm face with a gentle smile, Vaishnava tilak (white U with red line),
// pale saffron sash, white dhoti, tulsi mala, long wooden veena held in both hands, bare feet on clouds, stars and a lilac moon behind.
// Flat soft look, no outline by default (the sketch has none). No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.
// Units: the sketch itself, 800 x 960. Skull top y 228, shikha tip y 178, feet about y 862.

export const NP = {
	sky: '#3B3E7A', moon: '#6E71B5', star: '#FFF6DA',
	skin: '#E4B68C', skinDk: '#B9825A',
	ink: '#1E1A2A', white: '#FFFFFF', eyeW: '#FFF9F0', iris: '#2A1E18',
	mouth: '#9A3A2A', tilak: '#B9322B',
	saffron: '#F2CF86', saffronDk: '#D9A95A',
	dhoti: '#F4EFE6', fold: '#CFC8BC',
	gold: '#D8A437',
	veena: '#9A5B26', veenaNeck: '#7A4A22', veenaDk: '#5C3617', veenaLt: '#B87A3E', string: '#EADFC0',
	bead: '#7B4A2A', beadLt: '#A8724A',
	cloud: '#F1EEF9', cloudDk: '#C9C3E0',
};
export type NaradaPal = Record<keyof typeof NP, string>;
export const monoNarada = (c: string): NaradaPal => Object.keys(NP).reduce((o, k) => ({...o, [k]: c}), {} as NaradaPal);

export const NARADA_NO: MannSt = {ol: 0, ink: NP.ink};
export const NARADA_OUT: MannSt = {ol: 4, ink: NP.ink};
const NO = NARADA_NO;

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

// Slim arm: upper arm + forearm as tapered shapes (no tube, no ring joints), soft elbow, darker shade strip for volume.
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: NaradaPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 30, 24)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 24, 15)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 15, 15)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 12, 12)} c={pal.skin} st={st} />
			<g opacity={0.28}>
				<Shp d={taper(off(sh, n1, 9), off(el, n1, 8), 11, 9)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 7), off(hand, n2, 5), 8, 6)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of whatever it holds.
const Hand: React.FC<{el: V2; hand: V2; pal: NaradaPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 10);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 13, 12)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 5, 8)} c={pal.skin} st={st} />
		</g>
	);
};

// One calm eye: white, iris, upper lid half down (wise, not wide-eyed).
const Eye: React.FC<{x: number; pal: NaradaPal}> = ({x, pal}) => (
	<g>
		<ellipse cx={x} cy={289} rx={11} ry={6.5} fill={pal.eyeW} />
		<circle cx={x} cy={290} r={4.2} fill={pal.iris} />
		<ellipse cx={x} cy={281} rx={13} ry={6} fill={pal.skin} />
		<path d={`M${x - 12} 286.5 Q${x} 288.5 ${x + 12} 286.5`} stroke={pal.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
	</g>
);

// Head: youthful round skull, shikha on top (base inside the skull, no gap, no crown), ears with gold rings, tilak, face.
const Head: React.FC<{pal: NaradaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(400, 300, 60, 72)} c={pal.skin} st={st} />
		<Shp d={ell(340, 304, 10, 14)} c={pal.skin} st={st} />
		<Shp d={ell(460, 304, 10, 14)} c={pal.skin} st={st} />
		<circle cx={334} cy={326} r={6.5} fill={pal.gold} />
		<circle cx={466} cy={326} r={6.5} fill={pal.gold} />
		{/* shikha: small curved topknot, base starts inside the skull */}
		<path d="M390 252 Q378 206 416 178 Q422 214 412 252 Z" fill={pal.ink} />
		{/* Vaishnava tilak: white U with a red centre line */}
		<path d="M385 246 Q400 290 415 246" stroke={pal.white} strokeWidth={5} fill="none" strokeLinecap="round" />
		<path d="M400 244 L400 268" stroke={pal.tilak} strokeWidth={4} strokeLinecap="round" />
		{/* thin, calm brows */}
		<path d="M360 272 Q372 264 386 270" stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
		<path d="M414 270 Q428 264 440 272" stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
		<Eye x={373} pal={pal} />
		<Eye x={427} pal={pal} />
		<path d="M400 292 Q396 304 402 308" stroke={pal.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		{/* gentle smile */}
		<path d="M386 320 Q400 330 414 320" stroke={pal.mouth} strokeWidth={3.5} fill="none" strokeLinecap="round" />
	</g>
);

const TORSO = 'M372 392 Q332 396 314 414 Q302 432 306 482 Q310 540 320 582 L480 582 Q490 540 494 482 Q498 432 486 414 Q468 396 428 392 Z';
const TORSO_SHADE = 'M372 392 Q332 396 314 414 Q302 432 306 482 Q310 540 320 582 L352 582 Q344 530 346 480 Q348 420 372 392 Z';
const DHOTI = 'M318 592 L482 592 Q494 720 492 856 L402 856 Q401 760 400 704 Q399 760 398 856 L308 856 Q306 720 318 592 Z';
// Tulsi mala: 14 beads on a soft U curve across the chest.
const MALA: V2[] = Array.from({length: 14}, (_, i) => {
	const t = i / 13, u = 1 - t;
	return [u * u * 352 + 2 * u * t * 400 + t * t * 448, u * u * 410 + 2 * u * t * 470 + t * t * 410];
});

// The figure, in sketch coordinates. pal = NP for the look, monoNarada(c) for a silhouette. st = outline on or off.
export const NaradaFigure: React.FC<{pal?: NaradaPal; st?: MannSt}> = ({pal = NP, st = NO}) => (
	<g>
		{/* neck and bare upper body, shade on the left */}
		<Cap pts={[[400, 344], [400, 398]]} w={26} c={pal.skin} st={st} />
		<Shp d={TORSO} c={pal.skin} st={st} />
		<g opacity={0.22}><Shp d={TORSO_SHADE} c={pal.skinDk} st={NO} /></g>

		{/* pale saffron sash, shoulder to hip */}
		<Cap pts={[[344, 416], [462, 574]]} w={34} c={pal.saffron} st={st} />

		{/* tulsi mala */}
		{MALA.map((b, i) => (
			<g key={`m${i}`}>
				<circle cx={b[0]} cy={b[1]} r={5.5} fill={pal.bead} />
				<circle cx={b[0] - 1.5} cy={b[1] - 1.5} r={1.7} fill={pal.beadLt} />
			</g>
		))}

		{/* feet, bare, no chappal (drawn before the dhoti so the hem sits over them) */}
		<Shp d={ell(348, 862, 40, 13)} c={pal.skin} st={st} />
		<Shp d={ell(452, 862, 40, 13)} c={pal.skin} st={st} />

		{/* white dhoti with fold lines, hem and gold waist band */}
		<Shp d={DHOTI} c={pal.dhoti} st={st} />
		<Cap pts={[[356, 612], [346, 722], [342, 842]]} w={3.5} c={pal.fold} st={NO} />
		<Cap pts={[[444, 612], [454, 722], [458, 842]]} w={3.5} c={pal.fold} st={NO} />
		<Cap pts={[[308, 846], [398, 846]]} w={4} c={pal.fold} st={NO} />
		<Cap pts={[[402, 846], [492, 846]]} w={4} c={pal.fold} st={NO} />
		<Shp d={rr(316, 574, 168, 20, 6)} c={pal.gold} st={st} />

		{/* slim arms: left holds the veena neck near the gourd, right holds it at the top */}
		<Limb sh={[316, 420]} el={[278, 500]} hand={[326, 584]} pal={pal} st={st} />
		<Limb sh={[484, 420]} el={[512, 512]} hand={[470, 470]} pal={pal} st={st} />

		{/* veena: lamba lakdi body, gourd at the lower left, peg box at the upper right (in front of the arms) */}
		<Shp d={ell(300, 614, 42, 40)} c={pal.veena} st={st} />
		<g opacity={0.6}><Shp d={ell(286, 600, 12, 8)} c={pal.veenaLt} st={NO} /></g>
		<Cap pts={[[322, 598], [490, 452]]} w={14} c={pal.veenaNeck} st={st} />
		<Cap pts={[[330, 590], [486, 456]]} w={3} c={pal.veenaLt} st={NO} />
		<Cap pts={[[316, 606], [496, 444]]} w={1.6} c={pal.string} st={NO} />
		<Cap pts={[[318, 612], [498, 450]]} w={1.6} c={pal.string} st={NO} />
		<Shp d={ell(492, 446, 15, 14)} c={pal.veena} st={st} />
		<Shp d={rr(498, 424, 10, 12, 3)} c={pal.veenaDk} st={NO} />

		<Hand el={[278, 500]} hand={[326, 584]} pal={pal} st={st} />
		<Hand el={[512, 512]} hand={[470, 470]} pal={pal} st={st} />

		{/* head last, so it sits over the neck */}
		<Head pal={pal} st={st} />
	</g>
);

// Sky, lilac moon and stars (sketch coordinates, drawn wide so any frame is covered).
const STARS = Array.from({length: 30}, (_, i) => ({x: ((i * 157) % 1000) - 120, y: ((i * 89) % 700) + 12, r: 1.6 + (i % 3) * 0.7}));
const NaradaSky: React.FC = () => (
	<g>
		<rect x={-1000} y={-200} width={2400} height={1400} fill={NP.sky} />
		{STARS.map((s, i) => <circle key={`st${i}`} cx={s.x} cy={s.y} r={s.r} fill={NP.star} />)}
		<circle cx={400} cy={322} r={236} fill={NP.moon} />
	</g>
);

// Cloud floor the figure walks on (owner: "badal par chalta hua"). Back layer sits behind the feet.
const CLOUD_BACK: [number, number, number][] = [[-80, 872, 70], [60, 852, 62], [190, 876, 58], [330, 846, 64], [470, 872, 60], [610, 850, 68], [752, 874, 60], [880, 850, 64]];
const CloudBack: React.FC = () => (
	<g>
		{CLOUD_BACK.map(([x, y, r], i) => <circle key={`cs${i}`} cx={x} cy={y + 8} r={r} fill={NP.cloudDk} />)}
		<rect x={-1000} y={880} width={2400} height={400} fill={NP.cloud} />
		{CLOUD_BACK.map(([x, y, r], i) => <circle key={`cb${i}`} cx={x} cy={y} r={r} fill={NP.cloud} />)}
	</g>
);
// Front layer: only the bottom of the feet is covered, so the feet look sunk into the cloud.
const CloudFront: React.FC = () => (
	<g>
		<circle cx={300} cy={928} r={56} fill={NP.cloud} />
		<circle cx={500} cy={928} r={56} fill={NP.cloud} />
		<circle cx={400} cy={946} r={62} fill={NP.cloud} />
	</g>
);

// Whole picture: sky, clouds, figure. sky=false gives the figure only (for silhouettes).
export const NaradaArt: React.FC<{sky?: boolean; pal?: NaradaPal; st?: MannSt}> = ({sky = true, pal = NP, st = NO}) => (
	<g>
		{sky && <NaradaSky />}
		{sky && <CloudBack />}
		<NaradaFigure pal={pal} st={st} />
		{sky && <CloudFront />}
	</g>
);
