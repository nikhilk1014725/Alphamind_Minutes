import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// RISHI / GURU, sketch-based draft (2026-11-16). One template, two figures:
// Vasishtha (Dasharatha's guru): old, long white beard, calm eyes, pale saffron shawl, white dhoti.
// Vishvamitra (stern guru, trains Rama): shorter beard, sharp eyes and brows, deep saffron robes.
// Copies the bible sketch look (scratchpad bible-media/13-rishi-guru.png): sketch units 800 x 960, feet about y 862.
// Shaved head, shikha tuft attached to the skull (no crown), tripundra on the forehead, janeu (sacred thread) on the chest,
// kamandalu in the left hand, wooden staff in the right. Flat soft look, no outline by default. No cinematic suffix.
// Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'ink', 'eyeW', 'iris', 'mouth', 'ash', 'dot', 'beard', 'beardDk',
	'shawl', 'shawlDk', 'janeu', 'dhoti', 'fold', 'gold', 'brass', 'brassDk', 'staff', 'staffDk',
] as const;
export type RishiPal = Record<(typeof KEYS)[number], string>;
export type RishiWho = 'vas' | 'vish';

// Vasishtha: pale saffron shawl, white dhoti, white beard.
export const RISHI_VAS: RishiPal = {
	skin: '#E2B387', skinDk: '#B8805A', ink: '#2A1E22', eyeW: '#FFF9F0', iris: '#3A2A22', mouth: '#A4543F',
	ash: '#F6F3EC', dot: '#B9322B', beard: '#E6E2DA', beardDk: '#B9B3A8',
	shawl: '#F1CD8E', shawlDk: '#D6A55A', janeu: '#FBF7EE', dhoti: '#F6F2EA', fold: '#D2CBBE',
	gold: '#D8A437', brass: '#C98D3A', brassDk: '#8E5E22', staff: '#7A4F26', staffDk: '#5A3819',
};
// Vishvamitra: deep burnt saffron robes, grey short beard, darker skin, sharp features.
export const RISHI_VISH: RishiPal = {
	skin: '#B97A4E', skinDk: '#8A5532', ink: '#1E1614', eyeW: '#F4EBDD', iris: '#1A110D', mouth: '#6E2F22',
	ash: '#B7B0A6', dot: '#8E2A22', beard: '#77706A', beardDk: '#4F4944',
	shawl: '#B9582A', shawlDk: '#7E3516', janeu: '#F3EBDD', dhoti: '#A94F22', fold: '#7A3514',
	gold: '#D8A437', brass: '#B9782F', brassDk: '#7A4C1E', staff: '#4A2E18', staffDk: '#2E1B0E',
};
export const monoRishi = (c: string): RishiPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as RishiPal);

export const RISHI_NO: MannSt = {ol: 0, ink: RISHI_VAS.ink};
export const RISHI_OUT: MannSt = {ol: 4, ink: RISHI_VAS.ink};
const NO = RISHI_NO;

// Background palette (ashram: sand ground, pale sun, hut, tree, sacred fire).
const RB = {
	bg: '#DBC08A', sun: '#F2DCA8', hut: '#B08A55', roof: '#8C6A3A', door: '#5C4536',
	tree: '#4E7F45', trunk: '#4A3428', ground: '#5C4536', fire: '#E8782A', fireLt: '#F7C34A',
	ash: '#3A2E28', smoke: '#CFC1A3',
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

// Slim arm: tapered upper arm and forearm, soft elbow, darker strip for volume (no tube, no ring joints).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: RishiPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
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

// Mitten hand with a thumb, drawn on top of whatever it grips.
const Hand: React.FC<{el: V2; hand: V2; pal: RishiPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 10);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 13, 12)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 5, 8)} c={pal.skin} st={st} />
		</g>
	);
};

// Eye: Vasishtha has calm half-closed lids; Vishvamitra has open eyes with a sloping, stern lid.
const Eye: React.FC<{x: number; pal: RishiPal; calm: boolean}> = ({x, pal, calm}) =>
	calm ? (
		<g>
			<ellipse cx={x} cy={289} rx={11} ry={6.5} fill={pal.eyeW} />
			<circle cx={x} cy={290} r={4.2} fill={pal.iris} />
			<ellipse cx={x} cy={281} rx={13} ry={6} fill={pal.skin} />
			<path d={`M${x - 12} 286.5 Q${x} 288.5 ${x + 12} 286.5`} stroke={pal.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
		</g>
	) : (
		<g>
			<ellipse cx={x} cy={289} rx={12} ry={7.5} fill={pal.eyeW} />
			<circle cx={x} cy={289} r={5} fill={pal.iris} />
			<path
				d={x < 400 ? `M${x - 13} 281 L${x + 13} 287` : `M${x - 13} 287 L${x + 13} 281`}
				stroke={pal.ink} strokeWidth={3.2} fill="none" strokeLinecap="round"
			/>
		</g>
	);

// Head: round skull, shikha on top (base inside the skull), ears, tripundra, brows, eyes, nose, mouth, moustache.
const Head: React.FC<{who: RishiWho; pal: RishiPal; st: MannSt}> = ({who, pal, st}) => {
	const vas = who === 'vas';
	return (
		<g>
			<Shp d={ell(400, 300, 60, 72)} c={pal.skin} st={st} />
			<Shp d={ell(340, 304, 10, 14)} c={pal.skin} st={st} />
			<Shp d={ell(460, 304, 10, 14)} c={pal.skin} st={st} />
			{/* shikha: small topknot, base inside the skull (not floating, no crown) */}
			<path d={vas ? 'M390 252 Q380 210 414 184 Q420 218 412 252 Z' : 'M388 252 Q374 206 408 178 Q424 216 412 252 Z'} fill={pal.ink} />
			{/* tripundra: three ash lines and a red dot in the centre */}
			{vas ? (
				<g>
					<path d="M374 244 L426 244 M376 254 L424 254 M378 264 L422 264" stroke={pal.ash} strokeWidth={4.5} strokeLinecap="round" fill="none" />
					<circle cx={400} cy={254} r={4} fill={pal.dot} />
				</g>
			) : (
				<g>
					<path d="M378 244 L422 244 M378 255 L422 255 M378 266 L422 266" stroke={pal.ash} strokeWidth={4} strokeLinecap="round" fill="none" />
					<circle cx={400} cy={255} r={3.5} fill={pal.dot} />
				</g>
			)}
			{/* brows: Vasishtha soft and arched, Vishvamitra low and slanting to the nose */}
			{vas ? (
				<g>
					<path d="M356 273 Q372 266 388 271" stroke={pal.beardDk} strokeWidth={4} fill="none" strokeLinecap="round" />
					<path d="M412 271 Q428 266 444 273" stroke={pal.beardDk} strokeWidth={4} fill="none" strokeLinecap="round" />
				</g>
			) : (
				<g>
					<path d="M356 268 Q372 272 390 282" stroke={pal.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
					<path d="M410 282 Q428 272 444 268" stroke={pal.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
				</g>
			)}
			<Eye x={373} pal={pal} calm={vas} />
			<Eye x={427} pal={pal} calm={vas} />
			{vas ? (
				<path d="M343 292 L337 289 M457 292 L463 289" stroke={pal.skinDk} strokeWidth={2} strokeLinecap="round" />
			) : null}
			{/* nose */}
			{vas ? (
				<path d="M400 292 Q396 304 402 308" stroke={pal.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" />
			) : (
				<path d="M400 288 L394 304 Q400 309 406 304" stroke={pal.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			)}
			{/* moustache and mouth */}
			{vas ? (
				<g>
					<path d="M374 322 Q388 314 400 320 Q412 314 426 322 Q412 331 400 327 Q388 331 374 322 Z" fill={pal.beard} />
					<path d="M388 338 Q400 346 412 338" stroke={pal.mouth} strokeWidth={3.5} fill="none" strokeLinecap="round" />
				</g>
			) : (
				<g>
					<path d="M376 326 Q390 318 400 324 Q410 318 424 326 Q410 334 400 330 Q390 334 376 326 Z" fill={pal.beardDk} />
					<path d="M388 344 Q400 340 412 344" stroke={pal.mouth} strokeWidth={3.5} fill="none" strokeLinecap="round" />
				</g>
			)}
		</g>
	);
};

const TORSO = 'M372 392 Q332 396 314 414 Q302 432 306 482 Q310 540 320 582 L480 582 Q490 540 494 482 Q498 432 486 414 Q468 396 428 392 Z';
const TORSO_SHADE = 'M372 392 Q332 396 314 414 Q302 432 306 482 Q310 540 320 582 L352 582 Q344 530 346 480 Q348 420 372 392 Z';
// Vishvamitra: robe covers the chest down to the waist band.
const ROBE = 'M372 392 Q332 396 314 414 Q302 432 306 482 Q310 540 320 592 L480 592 Q490 540 494 482 Q498 432 486 414 Q468 396 428 392 Z';
const ROBE_SHADE = 'M372 392 Q332 396 314 414 Q302 432 306 482 Q310 540 320 592 L352 592 Q344 530 346 480 Q348 420 372 392 Z';
const DHOTI = 'M318 592 L482 592 Q494 720 492 856 L402 856 Q401 760 400 704 Q399 760 398 856 L308 856 Q306 720 318 592 Z';
// Beards: Vasishtha long, to the belly; Vishvamitra short, to the chin.
const BEARD_VAS = 'M348 340 Q338 410 352 462 Q372 520 400 536 Q428 520 448 462 Q462 410 452 340 Q430 384 400 384 Q370 384 348 340 Z';
const BEARD_VISH = 'M354 338 Q350 372 364 386 Q400 404 436 386 Q450 372 446 338 Q428 364 400 364 Q372 364 354 338 Z';
// Dot row on the dhoti, 2 sizes of ornament (quality bar 6).
const DOTS: V2[] = Array.from({length: 10}, (_, i) => [326 + i * 16, 828] as V2);

// One figure. who = 'vas' or 'vish'. pal defaults to that guru's colours; pass monoRishi(c) for a silhouette.
export const RishiFigure: React.FC<{who: RishiWho; pal?: RishiPal; st?: MannSt}> = ({who, pal, st = NO}) => {
	const P = pal ?? (who === 'vas' ? RISHI_VAS : RISHI_VISH);
	const vas = who === 'vas';
	return (
		<g>
			{/* neck */}
			<Cap pts={[[400, 344], [400, 398]]} w={26} c={P.skin} st={st} />
			{/* upper body: bare chest with pale saffron sash (Vasishtha), or saffron robe (Vishvamitra) */}
			{vas ? (
				<g>
					<Shp d={TORSO} c={P.skin} st={st} />
					<g opacity={0.22}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
					<Cap pts={[[344, 416], [462, 574]]} w={34} c={P.shawl} st={st} />
				</g>
			) : (
				<g>
					<Shp d={ROBE} c={P.shawl} st={st} />
					<g opacity={0.25}><Shp d={ROBE_SHADE} c={P.shawlDk} st={NO} /></g>
					<Cap pts={[[362, 418], [404, 562]]} w={3} c={P.shawlDk} st={NO} />
				</g>
			)}
			{/* janeu: white sacred thread, shoulder to hip */}
			<Cap pts={[[338, 420], [456, 582]]} w={3.5} c={P.janeu} st={NO} />

			{/* feet, bare, touching the ground; drawn before the dhoti so the hem sits over them */}
			<Shp d={ell(348, 862, 40, 13)} c={P.skin} st={st} />
			<Shp d={ell(452, 862, 40, 13)} c={P.skin} st={st} />
			{/* dhoti: white (Vasishtha) or deep saffron (Vishvamitra), fold lines, dot row, gold waist band */}
			<Shp d={DHOTI} c={P.dhoti} st={st} />
			<Cap pts={[[356, 612], [346, 722], [342, 842]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[444, 612], [454, 722], [458, 842]]} w={3.5} c={P.fold} st={NO} />
			<Cap pts={[[308, 846], [398, 846]]} w={4} c={P.fold} st={NO} />
			<Cap pts={[[402, 846], [492, 846]]} w={4} c={P.fold} st={NO} />
			{DOTS.map((d, i) => <circle key={`d${i}`} cx={d[0]} cy={d[1]} r={2.4} fill={P.gold} />)}
			<Shp d={rr(316, 574, 168, 20, 6)} c={P.gold} st={st} />

			{/* wooden staff (danda), right side, tall */}
			<Cap pts={[[532, 318], [530, 862]]} w={13} c={P.staff} st={st} />
			<Cap pts={[[527, 330], [525, 850]]} w={2.5} c={P.staffDk} st={NO} />
			<Shp d={ell(532, 318, 9, 9)} c={P.staff} st={st} />

			{/* kamandalu (water pot), held by the left hand */}
			<Cap pts={[[262, 650], [246, 628]]} w={7} c={P.brassDk} st={NO} />
			<Shp d={ell(284, 642, 36, 32)} c={P.brass} st={st} />
			<g opacity={0.5}><Shp d={ell(274, 630, 10, 8)} c={P.gold} st={NO} /></g>
			<Shp d={rr(280, 604, 20, 20, 5)} c={P.brassDk} st={st} />

			{/* slim arms (tapered, no tube), then hands on top of what they hold */}
			<Limb sh={[316, 420]} el={[272, 500]} hand={[300, 596]} pal={P} st={st} />
			<Limb sh={[484, 420]} el={[516, 508]} hand={[528, 556]} pal={P} st={st} />
			<Hand el={[272, 500]} hand={[300, 596]} pal={P} st={st} />
			<Hand el={[516, 508]} hand={[528, 556]} pal={P} st={st} />

			{/* beard: drawn before the head, so only the part below the jaw shows */}
			{vas ? <Shp d={BEARD_VAS} c={P.beard} st={st} /> : <Shp d={BEARD_VISH} c={P.beard} st={st} />}
			{vas ? (
				<g>
					<Cap pts={[[380, 430], [376, 500]]} w={2.5} c={P.beardDk} st={NO} />
					<Cap pts={[[400, 436], [400, 512]]} w={2.5} c={P.beardDk} st={NO} />
					<Cap pts={[[420, 430], [424, 500]]} w={2.5} c={P.beardDk} st={NO} />
				</g>
			) : (
				<g>
					<Cap pts={[[384, 374], [382, 396]]} w={2.5} c={P.beardDk} st={NO} />
					<Cap pts={[[416, 374], [418, 396]]} w={2.5} c={P.beardDk} st={NO} />
				</g>
			)}

			{/* head last, so it sits over the neck and beard */}
			<Head who={who} pal={P} st={st} />
		</g>
	);
};

// Ashram for one wide scene (1600 x 960 units): sun, hut left, tree right, ground, sacred fire in the middle.
export const AshramWide: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={2000} height={1400} fill={RB.bg} />
		<circle cx={800} cy={330} r={260} fill={RB.sun} />
		<rect x={60} y={624} width={200} height={240} fill={RB.hut} />
		<path d="M36 630 L160 504 L284 630 Z" fill={RB.roof} />
		<rect x={130} y={724} width={60} height={140} fill={RB.door} />
		<rect x={1450} y={536} width={26} height={330} fill={RB.trunk} />
		<circle cx={1463} cy={470} r={100} fill={RB.tree} />
		<ellipse cx={800} cy={960} rx={1000} ry={125} fill={RB.ground} />
		{/* sacred fire: smoke, pit, flames */}
		<circle cx={796} cy={640} r={22} fill={RB.smoke} opacity={0.45} />
		<circle cx={812} cy={590} r={28} fill={RB.smoke} opacity={0.3} />
		<ellipse cx={800} cy={858} rx={80} ry={18} fill={RB.ash} />
		<path d="M800 790 Q768 828 788 850 Q800 836 800 806 Q812 836 812 850 Q832 828 800 790 Z" fill={RB.fire} />
		<path d="M800 814 Q792 830 800 840 Q808 830 800 814 Z" fill={RB.fireLt} />
	</g>
);

// Ashram for one figure (800 x 960 units): sun behind the head, hut left, tree right, ground.
export const AshramNarrow: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={RB.bg} />
		<circle cx={400} cy={322} r={236} fill={RB.sun} />
		<rect x={18} y={640} width={170} height={240} fill={RB.hut} />
		<path d="M-6 646 L103 520 L212 646 Z" fill={RB.roof} />
		<rect x={72} y={740} width={50} height={140} fill={RB.door} />
		<rect x={728} y={552} width={22} height={330} fill={RB.trunk} />
		<circle cx={739} cy={486} r={78} fill={RB.tree} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={RB.ground} />
	</g>
);

// Both gurus in one scene: Vasishtha left, Vishvamitra right, fire between them. Same units as AshramWide.
export const RishiScene: React.FC = () => (
	<g>
		<AshramWide />
		<g transform="translate(20 0)"><RishiFigure who="vas" /></g>
		<g transform="translate(780 0)"><RishiFigure who="vish" /></g>
	</g>
);
