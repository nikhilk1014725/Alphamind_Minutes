import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// VISHNU, sketch-based draft (2026-11-16). Narayana, the Preserver. Copies the bible sketch look (scratchpad bible-media/21-vishnu.png).
// Units: sketch 800 x 960. Feet about y 858, water line y 740, crown top about y 122.
// FOUR ARMS, exactly: upper-left holds the conch (shankh), upper-right holds the Sudarshana chakra,
// lower-left holds the gada (mace), lower-right holds a lotus. Each hand is its own shape, no arm merges into another.
// Gold kirita sits on the skull top (band over the forehead, no gap). Kaustubha gem on the chest, vanamala garland.
// Flat soft look, no outline by default (st = NO). No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

export const VS = {
	skin: '#3A69AE', skinDk: '#2A4E8A', ink: '#1C1830', eyeW: '#FFF9EE', iris: '#1F2A4A', tilak: '#F4F1E8',
	mouth: '#B8322C', ruby: '#C62E2E', panna: '#2E9A5A',
	gold: '#D9A437', goldDk: '#A8741F', goldLt: '#F3D27A',
	yellow: '#F2C230', yellowDk: '#C99A1C',
	garland: '#EDA33A', garlandDk: '#C97A22', leaf: '#4E9A4A',
	shell: '#F7F3EA', shellDk: '#CFC6B4',
	lotus: '#F2A6BA', lotusDk: '#DF7D9C', stem: '#3F7F3A',
	wheel: '#E0AA3C', wheelDk: '#A8741F',
	halo: '#F7DA8F', haloLn: '#D9A93F', aura: '#2E4F7A', sky: '#1B2A4A', star: '#FFF6DA',
	water: '#2E5F8E', wave: '#A9D3EE', mace: '#8E5A2A', maceDk: '#5C3A1B', sun: '#F7DA8F',
};
export type VisPal = Record<keyof typeof VS, string>;
export const monoVis = (c: string): VisPal => (Object.keys(VS) as (keyof typeof VS)[]).reduce((o, k) => ({...o, [k]: c}), {} as VisPal);

const NO: MannSt = {ol: 0, ink: VS.ink};
export const VIS_OUT: MannSt = {ol: 4, ink: VS.ink};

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
const bez = (a: V2, c: V2, b: V2, t: number): V2 => {
	const u = 1 - t;
	return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};

// Slim arm: tapered upper arm and forearm, round shoulder and elbow, darker strip on one side (volume). No ring joints.
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: VisPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 34, 28)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 28, 20)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 17, 17)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 14, 14)} c={pal.skin} st={st} />
			<g opacity={0.3}>
				<Shp d={taper(off(sh, n1, 9), off(el, n1, 8), 9, 7)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 7), off(hand, n2, 5), 7, 5)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of whatever it holds.
const Hand: React.FC<{el: V2; hand: V2; pal: VisPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 10);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 13, 12)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 5, 8)} c={pal.skin} st={st} />
		</g>
	);
};

// Lotus-shaped eye (kamal nayan): calm, half-closed lid, dark iris, small tail at the outer corner.
const Eye: React.FC<{x: number; pal: VisPal}> = ({x, pal}) => (
	<g>
		<path d={`M${x - 17} 292 Q${x} 280 ${x + 17} 292 Q${x} 302 ${x - 17} 292 Z`} fill={pal.eyeW} />
		<circle cx={x} cy={292} r={6.5} fill={pal.iris} />
		<circle cx={x + 2} cy={290} r={2} fill={pal.eyeW} />
		<path d={`M${x - 18} 291 Q${x} 278 ${x + 19} 288`} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d={`M${x + 17} 292 L${x + 25} 287`} stroke={pal.ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
	</g>
);

// Head: round blue face, gold makara earrings, dark brows, lotus eyes, tilak, small nose, gentle smile.
const Head: React.FC<{pal: VisPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(341, 306, 10, 14)} c={pal.skin} st={st} />
		<Shp d={ell(459, 306, 10, 14)} c={pal.skin} st={st} />
		<circle cx={339} cy={324} r={6} fill={pal.gold} />
		<circle cx={461} cy={324} r={6} fill={pal.gold} />
		<Shp d={ell(400, 306, 60, 66)} c={pal.skin} st={st} />
		<path d="M356 276 Q372 266 388 274 M412 274 Q428 266 444 276" stroke={pal.ink} strokeWidth={3.6} fill="none" strokeLinecap="round" />
		<Eye x={372} pal={pal} />
		<Eye x={428} pal={pal} />
		<path d="M393 264 Q400 278 407 264" stroke={pal.tilak} strokeWidth={4} fill="none" strokeLinecap="round" />
		<circle cx={400} cy={270} r={2.6} fill={pal.ruby} />
		<path d="M400 298 Q397 307 402 310" stroke={pal.skinDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d="M385 327 Q400 338 415 327" stroke={pal.mouth} strokeWidth={3.4} fill="none" strokeLinecap="round" />
	</g>
);

// Tall gold kirita: base band sits on the skull top (no gap), dome above, ruby and panna jewels, gold bands.
const Crown: React.FC<{pal: VisPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d="M352 240 L356 180 Q358 140 400 122 Q442 140 444 180 L448 240 Z" c={pal.gold} st={st} />
		<path d="M357 196 L443 196 M357 218 L443 218" stroke={pal.goldDk} strokeWidth={3} fill="none" />
		<Shp d={rr(338, 230, 124, 28, 5)} c={pal.goldLt} st={st} />
		<circle cx={400} cy={200} r={9} fill={pal.ruby} />
		<circle cx={372} cy={208} r={5} fill={pal.panna} />
		<circle cx={428} cy={208} r={5} fill={pal.panna} />
		<circle cx={400} cy={130} r={6} fill={pal.ruby} />
	</g>
);

// Vanamala: garland of jungle flowers from shoulder to shoulder, drawn over the chest.
const GARLAND_PTS: V2[] = Array.from({length: 17}, (_, i) => bez([336, 404], [400, 520], [464, 404], i / 16));

// Lotus petal from (cx, cy) at angle ang (degrees), length len, half-width w.
const petal = (cx: number, cy: number, ang: number, len: number, w: number): string => {
	const a = (ang * Math.PI) / 180;
	const ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux;
	const mx = cx + ux * len * 0.5, my = cy + uy * len * 0.5;
	const tx = cx + ux * len, ty = cy + uy * len;
	return `M${cx} ${cy} Q${(mx + px * w).toFixed(1)} ${(my + py * w).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(mx - px * w).toFixed(1)} ${(my - py * w).toFixed(1)} ${cx} ${cy} Z`;
};

// Sudarshana chakra: gold disc, 8 spokes, ruby hub. Centre (cx, cy), radius r.
const Chakra: React.FC<{cx: number; cy: number; r: number; pal: VisPal}> = ({cx, cy, r, pal}) => (
	<g>
		<circle cx={cx} cy={cy} r={r} fill={pal.wheel} />
		<circle cx={cx} cy={cy} r={r - 9} fill="none" stroke={pal.wheelDk} strokeWidth={3} />
		{Array.from({length: 8}, (_, k) => {
			const a = (k * Math.PI) / 4;
			return <path key={`s${k}`} d={`M${cx + Math.cos(a) * 10} ${cy + Math.sin(a) * 10} L${cx + Math.cos(a) * (r - 4)} ${cy + Math.sin(a) * (r - 4)}`} stroke={pal.wheelDk} strokeWidth={5} strokeLinecap="round" />;
		})}
		<circle cx={cx} cy={cy} r={10} fill={pal.ruby} />
		<circle cx={cx} cy={cy} r={4} fill={pal.goldLt} />
	</g>
);

// Shankh (conch): white spiral shell, open end at the top, held at the base.
const Conch: React.FC<{pal: VisPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={taper([196, 346], [176, 266], 16, 36)} c={pal.shell} st={st} />
		<ellipse cx={176} cy={264} rx={18} ry={9} fill={pal.shellDk} transform="rotate(-20 176 264)" />
		<path d="M190 318 Q206 312 198 300 M184 296 Q198 288 190 278" stroke={pal.shellDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d="M178 330 L192 326" stroke={pal.goldDk} strokeWidth={3} strokeLinecap="round" />
	</g>
);

// Gada (mace): tall shaft, round gold head with ribs and a ruby. Shaft x = 266, head centre (266, 340).
const Gada: React.FC<{pal: VisPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Cap pts={[[266, 350], [266, 772]]} w={12} c={pal.mace} st={NO} />
		<circle cx={266} cy={340} r={34} fill={pal.gold} />
		<path d="M242 330 Q266 344 290 330 M240 350 Q266 362 292 350" stroke={pal.goldDk} strokeWidth={3} fill="none" />
		<circle cx={266} cy={340} r={6} fill={pal.ruby} />
		<Shp d={rr(258, 760, 16, 14, 4)} c={pal.maceDk} st={NO} />
	</g>
);

// Lotus held in the lower right hand: stem from the hand, bloom to the right, petals drawn back to front.
const LotusBloom: React.FC<{pal: VisPal}> = ({pal}) => (
	<g>
		<path d="M548 610 Q570 610 598 606" stroke={pal.stem} strokeWidth={6} fill="none" strokeLinecap="round" />
		<path d={petal(598, 606, -140, 44, 12)} fill={pal.lotusDk} />
		<path d={petal(598, 606, -40, 44, 12)} fill={pal.lotusDk} />
		<path d={petal(598, 606, -118, 62, 18)} fill={pal.lotus} />
		<path d={petal(598, 606, -90, 70, 20)} fill={pal.lotus} />
		<path d={petal(598, 606, -62, 62, 18)} fill={pal.lotus} />
	</g>
);

const TORSO = 'M372 386 Q334 392 300 410 Q284 428 288 490 Q294 548 304 584 L496 584 Q506 548 512 490 Q516 428 500 410 Q466 392 428 386 Z';
const TORSO_SHADE = 'M372 386 Q334 392 300 410 Q284 428 288 490 Q294 548 304 584 L340 584 Q334 530 336 480 Q340 420 372 386 Z';
// Pitambara: yellow silk dhoti from the waist to the feet, two pleat lines each side, centre fold.
const DHOTI = 'M300 592 L500 592 Q514 720 510 858 L404 858 Q401 760 400 712 Q399 760 396 858 L290 858 Q286 720 300 592 Z';

// One figure. Four arms: upper-left conch, upper-right chakra, lower-left gada, lower-right lotus.
export const VishnuFigure: React.FC<{pal?: VisPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? VS as VisPal;
	return (
		<g>
			{/* gada first, so arms and hands sit in front of its shaft */}
			<Gada pal={P} st={st} />
			{/* neck */}
			<Cap pts={[[400, 362], [400, 392]]} w={28} c={P.skin} st={st} />
			{/* chest and shoulders, deep blue */}
			<Shp d={TORSO} c={P.skin} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
			{/* kaustubha gem with gold setting, inside the garland's V */}
			<circle cx={400} cy={440} r={13} fill={P.gold} />
			<circle cx={400} cy={440} r={9} fill={P.ruby} />
			{/* vanamala garland: flower beads and small leaves along the curve */}
			<Cap pts={GARLAND_PTS} w={9} c={P.garland} st={NO} />
			{GARLAND_PTS.map((p, i) => (
				i % 2 === 0
					? <circle key={`g${i}`} cx={p[0]} cy={p[1]} r={6} fill={i % 4 === 0 ? P.garlandDk : P.garland} />
					: <ellipse key={`g${i}`} cx={p[0]} cy={p[1] + 2} rx={4} ry={7} fill={P.leaf} />
			))}
			{/* feet on the water, drawn before the dhoti so the hem sits over them */}
			<Shp d={ell(352, 858, 42, 13)} c={P.skin} st={st} />
			<Shp d={ell(448, 858, 42, 13)} c={P.skin} st={st} />
			{/* yellow dhoti with pleats and a gold waist band with a ruby clasp */}
			<Shp d={DHOTI} c={P.yellow} st={st} />
			<Cap pts={[[340, 612], [330, 730], [322, 850]]} w={3.5} c={P.yellowDk} st={NO} />
			<Cap pts={[[400, 610], [400, 706]]} w={3} c={P.yellowDk} st={NO} />
			<Cap pts={[[460, 612], [470, 730], [478, 850]]} w={3.5} c={P.yellowDk} st={NO} />
			<Shp d={rr(292, 574, 216, 22, 6)} c={P.gold} st={st} />
			<circle cx={400} cy={585} r={6} fill={P.ruby} />
			{/* lower-left arm holds the gada shaft */}
			<Limb sh={[292, 446]} el={[246, 528]} hand={[266, 612]} pal={P} st={st} />
			<Hand el={[246, 528]} hand={[266, 612]} pal={P} st={st} />
			{/* lower-right arm holds the lotus stem */}
			<Limb sh={[508, 446]} el={[556, 528]} hand={[548, 610]} pal={P} st={st} />
			<LotusBloom pal={P} />
			<Hand el={[556, 528]} hand={[548, 610]} pal={P} st={st} />
			{/* upper-left arm holds the conch */}
			<Limb sh={[298, 420]} el={[228, 404]} hand={[196, 350]} pal={P} st={st} />
			<Conch pal={P} st={st} />
			<Hand el={[228, 404]} hand={[196, 350]} pal={P} st={st} />
			{/* upper-right arm holds the chakra by its rim */}
			<Limb sh={[502, 420]} el={[560, 392]} hand={[580, 334]} pal={P} st={st} />
			<Chakra cx={608} cy={296} r={46} pal={P} />
			<Hand el={[560, 392]} hand={[580, 334]} pal={P} st={st} />
			{/* head last, so it sits over the neck and the shoulders; kirita on the skull top */}
			<Head pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

const STARS: V2[] = [
	[67, 218], [133, 237], [103, 285], [144, 305], [228, 47], [254, 91], [256, 101], [262, 193], [363, 31], [442, 69],
	[568, 73], [603, 67], [651, 71], [693, 87], [721, 75], [556, 106], [632, 85], [765, 262], [708, 193], [757, 326],
	[717, 367], [783, 358], [740, 403], [598, 465], [600, 593], [704, 553], [127, 513], [155, 561], [202, 389], [534, 437],
];

// Background: starry sky, deep aura circle, pale halo with gold ring, cosmic ocean with wave arcs (sketch units 800 x 960).
export const VishnuBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={VS.sky} />
		{STARS.map((s, i) => <circle key={`st${i}`} cx={s[0]} cy={s[1]} r={i % 3 ? 2 : 3.2} fill={VS.star} />)}
		<circle cx={400} cy={80} r={12} fill={VS.sun} />
		<circle cx={400} cy={322} r={236} fill={VS.aura} />
		<circle cx={400} cy={300} r={130} fill={VS.halo} stroke={VS.haloLn} strokeWidth={6} />
		<rect x={-200} y={740} width={1200} height={230} fill={VS.water} />
		<path
			d={[770, 830, 890].map((y) => Array.from({length: 11}, (_, k) => `M${k * 80 - 30} ${y} q 14 -12 28 0`).join(' ')).join(' ')}
			stroke={VS.wave} strokeWidth={4} fill="none" strokeLinecap="round"
		/>
	</g>
);

// Background plus figure, for stills.
export const VishnuScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<VishnuBG />
		<VishnuFigure st={st} />
	</g>
);
