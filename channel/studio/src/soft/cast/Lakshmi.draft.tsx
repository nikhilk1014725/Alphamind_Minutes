import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// LAKSHMI, sketch-based draft (2026-11-16). Goddess of wealth, fortune and beauty, consort of Vishnu.
// Copies the bible sketch look (scratchpad bible-media/22-lakshmi.png) and the owner's rules:
// golden-fair glowing skin, calm face, red-pink silk sari with a heavy gold border, tall gold crown sitting on the skull,
// lots of gold jewellery. FOUR ARMS, exactly: upper-left holds a pink lotus, upper-right holds a pink lotus,
// lower-right is the blessing hand with gold coins falling from it, lower-left hangs open (khula).
// Background: large pink lotus under the feet, two white elephants raising trunks that spray water, golden halo.
// Units: sketch 800 x 960. Feet about y 858, pond line y 742, crown top about y 112.
// Flat soft look, no outline by default (st = NO). No cinematic suffix. Own file; uses only helpers from Mannequin.tsx.

export const LAK = {
	skin: '#F2CB94', skinDk: '#D9A56A', skinLt: '#FCE6BE', ink: '#2A1A14', eyeW: '#FFF7EC', iris: '#3A2418',
	brow: '#1E1412', tilak: '#E63F3F', lip: '#B8483C', hair: '#1E1412',
	sari: '#C42B5E', sariLt: '#E35A88', sariDk: '#8E1C45',
	gold: '#E0A93A', goldDk: '#A8741F', goldLt: '#F7D77A', pearl: '#FFF8E8', ruby: '#D7263D', panna: '#2E9A5A',
	blouse: '#D9A437',
	lotus: '#F4A7BC', lotusLt: '#FBD0DC', lotusDk: '#E0708E', stem: '#4F8A46',
	coin: '#F5C84B', coinDk: '#B07A1E',
	ele: '#F7F4EE', eleDk: '#D4CCBE', tusk: '#F2C25A',
	halo: '#F8DD96', haloLn: '#D9A93F', aura: '#FCE4DC', sky: '#F3C3CC',
	water: '#3E7FA3', wave: '#B8E0F5', spray: '#8ECFEF', sprayLt: '#FFFFFF',
};
export type LakPal = Record<keyof typeof LAK, string>;
export const monoLak = (c: string): LakPal => (Object.keys(LAK) as (keyof typeof LAK)[]).reduce((o, k) => ({...o, [k]: c}), {} as LakPal);

const NO: MannSt = {ol: 0, ink: LAK.ink};
export const LAK_OUT: MannSt = {ol: 4, ink: LAK.ink};

const nrm = (a: V2, b: V2): V2 => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
	return [-dy / L, dx / L];
};
const unit = (v: V2): V2 => {
	const L = Math.max(Math.hypot(v[0], v[1]), 1e-3);
	return [v[0] / L, v[1] / L];
};
const off = (p: V2, n: V2, k: number): V2 => [p[0] + n[0] * k, p[1] + n[1] * k];

// Tapered segment as a closed path: width wa at a, width wb at b.
const taper = (a: V2, b: V2, wa: number, wb: number): string => {
	const n = nrm(a, b);
	return pd([
		off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2),
	]) + ' Z';
};

// Slim arm: tapered upper arm and forearm, round shoulder and elbow, darker strip on one side (volume). No ring joints.
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: LakPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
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

// Mitten hand with a thumb.
const Hand: React.FC<{el: V2; hand: V2; pal: LakPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 10);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 13, 12)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 5, 8)} c={pal.skin} st={st} />
		</g>
	);
};

// Open or blessing hand: four short fingers from the palm, pointing along dir.
const Fingers: React.FC<{hand: V2; dir: V2; pal: LakPal; st: MannSt}> = ({hand, dir, pal, st}) => {
	const u = unit(dir), p: V2 = [-u[1], u[0]];
	return (
		<g>
			{[-1.5, -0.5, 0.5, 1.5].map((k, i) => {
				const b: V2 = [hand[0] + p[0] * k * 7 + u[0] * 6, hand[1] + p[1] * k * 7 + u[1] * 6];
				const t: V2 = [b[0] + u[0] * (k === 0.5 || k === -0.5 ? 20 : 17), b[1] + u[1] * (k === 0.5 || k === -0.5 ? 20 : 17)];
				return <Cap key={i} pts={[b, t]} w={7} c={pal.skin} st={st} />;
			})}
		</g>
	);
};

// Gold band across a limb at fraction t between a and b (armlet or bangle).
const Band: React.FC<{a: V2; b: V2; t: number; half: number; pal: LakPal}> = ({a, b, t, half, pal}) => {
	const P: V2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
	const n = nrm(a, b);
	return <Cap pts={[off(P, n, half), off(P, n, -half)]} w={6} c={pal.gold} st={NO} />;
};

// Lotus petal from (cx, cy) at angle ang (degrees, -90 is straight up), length len, half-width w.
const petal = (cx: number, cy: number, ang: number, len: number, w: number): string => {
	const a = (ang * Math.PI) / 180;
	const ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux;
	const mx = cx + ux * len * 0.5, my = cy + uy * len * 0.5;
	const tx = cx + ux * len, ty = cy + uy * len;
	return `M${cx} ${cy} Q${(mx + px * w).toFixed(1)} ${(my + py * w).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(mx - px * w).toFixed(1)} ${(my - py * w).toFixed(1)} ${cx} ${cy} Z`;
};

// Pink lotus held up in a hand: base at (cx, cy), petals fan upward.
const Bloom: React.FC<{cx: number; cy: number; pal: LakPal}> = ({cx, cy, pal}) => (
	<g>
		{[-165, -125, -85, -45, -15].map((a) => <path key={`o${a}`} d={petal(cx, cy, a, 56, 15)} fill={pal.lotusDk} />)}
		{[-145, -105, -65, -35].map((a) => <path key={`i${a}`} d={petal(cx, cy, a, 44, 11)} fill={pal.lotusLt} />)}
		<path d={petal(cx, cy, -90, 52, 12)} fill={pal.lotus} />
	</g>
);

// Calm eye: heavy lid, half-closed, dark iris low in the eye, small lower lid line. Not glamour make-up.
const Eye: React.FC<{x: number; pal: LakPal}> = ({x, pal}) => (
	<g>
		<path d={`M${x - 17} 294 Q${x} 282 ${x + 17} 294 Q${x} 304 ${x - 17} 294 Z`} fill={pal.eyeW} />
		<circle cx={x} cy={295} r={6} fill={pal.iris} />
		<circle cx={x + 2} cy={293} r={1.8} fill={pal.eyeW} />
		<path d={`M${x - 18} 292 Q${x} 278 ${x + 18} 292`} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d={`M${x - 16} 297 Q${x} 304 ${x + 16} 297`} stroke={pal.ink} strokeWidth={1.8} fill="none" strokeLinecap="round" />
	</g>
);

// Head: golden-fair oval face, gentle brows, calm eyes, small nose, gentle smile, tilak, makara-style gold earrings.
const Head: React.FC<{pal: LakPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(342, 308, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(458, 308, 9, 13)} c={pal.skin} st={st} />
		<circle cx={340} cy={328} r={6} fill={pal.gold} />
		<circle cx={460} cy={328} r={6} fill={pal.gold} />
		<path d="M340 334 Q334 348 342 354" stroke={pal.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M460 334 Q466 348 458 354" stroke={pal.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
		<Shp d={ell(400, 306, 58, 64)} c={pal.skin} st={st} />
		<ellipse cx={380} cy={292} rx={14} ry={8} fill={pal.skinLt} opacity={0.7} />
		<path d="M354 276 Q370 268 386 274 M414 274 Q430 268 446 276" stroke={pal.brow} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<Eye x={372} pal={pal} />
		<Eye x={428} pal={pal} />
		<circle cx={400} cy={266} r={4} fill={pal.tilak} />
		<path d="M400 300 Q396 309 402 312" stroke={pal.skinDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d="M384 326 Q400 338 416 326" stroke={pal.lip} strokeWidth={3.4} fill="none" strokeLinecap="round" />
	</g>
);

// Tall gold crown (mukut): base band sits on the skull top and over the forehead, no gap. Dome above with ruby and panna jewels.
const Crown: React.FC<{pal: LakPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d="M346 240 L350 180 Q356 132 400 104 Q444 132 450 180 L454 240 Z" c={pal.gold} st={st} />
		<path d="M352 196 Q400 186 448 196 M350 220 Q400 210 450 220" stroke={pal.goldDk} strokeWidth={3} fill="none" />
		<Shp d={rr(334, 228, 132, 34, 8)} c={pal.goldLt} st={st} />
		{Array.from({length: 9}, (_, i) => <circle key={`p${i}`} cx={346 + i * 13.5} cy={246} r={3.5} fill={pal.pearl} />)}
		<circle cx={400} cy={178} r={10} fill={pal.ruby} />
		<circle cx={372} cy={200} r={5} fill={pal.panna} />
		<circle cx={428} cy={200} r={5} fill={pal.panna} />
		<circle cx={400} cy={112} r={7} fill={pal.ruby} />
	</g>
);

// Sari and blouse shapes (feet at y 858).
const SARI = 'M298 590 L502 590 Q530 720 534 858 L266 858 Q270 720 298 590 Z';
const SARI_SHADE = 'M298 590 Q280 720 270 858 L300 858 Q312 720 322 600 Z';
const BLOUSE = 'M352 392 Q400 412 448 392 Q476 420 486 474 L498 594 L302 594 L314 474 Q324 420 352 392 Z';

// Gold coins falling from the blessing hand toward the pond.
const Coins: React.FC<{pal: LakPal}> = ({pal}) => (
	<g>
		{([[562, 664], [574, 700], [596, 716], [592, 736], [612, 750], [606, 772], [622, 806]] as V2[]).map((p, i) => (
			<g key={`c${i}`}>
				<circle cx={p[0]} cy={p[1]} r={9} fill={pal.coin} />
				<circle cx={p[0]} cy={p[1]} r={5} fill="none" stroke={pal.coinDk} strokeWidth={2} />
			</g>
		))}
	</g>
);

// One figure. Four arms: upper-left and upper-right hold pink lotuses, lower-right blessing with coins, lower-left open.
export const LakshmiFigure: React.FC<{pal?: LakPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? (LAK as LakPal);
	const PA: V2 = [324, 414], PB: V2 = [482, 606];
	const pn = nrm(PA, PB);
	const LA: V2 = [300, 486], LE: V2 = [258, 556], LH: V2 = [252, 620];
	const RA: V2 = [500, 486], RE: V2 = [548, 556], RH: V2 = [560, 612];
	const UA: V2 = [316, 428], UE: V2 = [246, 398], UH: V2 = [222, 344];
	const VA: V2 = [484, 428], VE: V2 = [554, 398], VH: V2 = [578, 344];
	return (
		<g>
			{/* hair behind the head and down to the shoulders */}
			<Shp d="M340 280 Q342 226 400 226 Q458 226 460 280 L474 430 Q400 456 326 430 Z" c={P.hair} st={st} />
			{/* feet on the lotus, drawn before the sari so the hem sits over them */}
			<Shp d={ell(364, 856, 34, 12)} c={P.skin} st={st} />
			<Shp d={ell(436, 856, 34, 12)} c={P.skin} st={st} />
			{/* sari: red-pink silk, flared to the feet, shade on the left, pleats and dot pattern */}
			<Shp d={SARI} c={P.sari} st={st} />
			<g opacity={0.35}><Shp d={SARI_SHADE} c={P.sariDk} st={NO} /></g>
			<Cap pts={[[350, 604], [340, 730], [330, 850]]} w={3} c={P.sariDk} st={NO} />
			<Cap pts={[[400, 606], [400, 850]]} w={3} c={P.sariDk} st={NO} />
			<Cap pts={[[450, 604], [460, 730], [470, 850]]} w={3} c={P.sariDk} st={NO} />
			{[640, 684, 728, 772, 816].map((y) => [365, 435].map((x) => (
				<circle key={`d${x}${y}`} cx={x} cy={y} r={3} fill={P.goldLt} />
			)))}
			{/* gold hem border with a fringe */}
			<Shp d={rr(266, 836, 268, 22, 6)} c={P.gold} st={st} />
			{Array.from({length: 17}, (_, i) => <Cap key={`f${i}`} pts={[[272 + i * 16, 858], [272 + i * 16, 868]]} w={3} c={P.gold} st={NO} />)}
			{/* neck, blouse with a dot pattern, gold waist band with a ruby clasp */}
			<Cap pts={[[400, 354], [400, 394]]} w={26} c={P.skin} st={st} />
			<Shp d={BLOUSE} c={P.blouse} st={st} />
			{[420, 448, 476, 504, 532, 560].map((y, r) => [336, 356, 376, 396, 416, 436, 456].map((x) => (
				<circle key={`b${r}${x}`} cx={x + (r % 2 ? 10 : 0)} cy={y} r={2.8} fill={P.goldLt} />
			)))}
			<Shp d={rr(296, 574, 208, 22, 8)} c={P.gold} st={st} />
			<circle cx={400} cy={585} r={6} fill={P.ruby} />
			{/* gold necklaces and a ruby pendant */}
			<Cap pts={[[352, 398], [400, 452], [448, 398]]} w={7} c={P.gold} st={NO} />
			<Cap pts={[[344, 414], [400, 482], [456, 414]]} w={6} c={P.goldDk} st={NO} />
			<circle cx={400} cy={470} r={12} fill={P.gold} />
			<circle cx={400} cy={470} r={7} fill={P.ruby} />
			{/* pallu: the sari end from the left shoulder across the chest, gold edges */}
			<Cap pts={[PA, PB]} w={46} c={P.sari} st={NO} />
			<Cap pts={[off(PA, pn, 21), off(PB, pn, 21)]} w={5} c={P.gold} st={NO} />
			<Cap pts={[off(PA, pn, -21), off(PB, pn, -21)]} w={5} c={P.gold} st={NO} />
			{/* lower-left arm: open hand hanging down */}
			<Limb sh={LA} el={LE} hand={LH} pal={P} st={st} />
			<Band a={LE} b={LH} t={0.55} half={14} pal={P} />
			<Hand el={LE} hand={LH} pal={P} st={st} />
			<Fingers hand={LH} dir={[-0.3, 1]} pal={P} st={st} />
			{/* lower-right arm: blessing hand, coins falling from the fingers */}
			<Limb sh={RA} el={RE} hand={RH} pal={P} st={st} />
			<Band a={RE} b={RH} t={0.55} half={14} pal={P} />
			<Hand el={RE} hand={RH} pal={P} st={st} />
			<Fingers hand={RH} dir={[0.1, 1]} pal={P} st={st} />
			<Coins pal={P} />
			{/* upper-left arm: holds a pink lotus */}
			<Cap pts={[UH, [UH[0], UH[1] - 30]]} w={8} c={P.stem} st={NO} />
			<Limb sh={UA} el={UE} hand={UH} pal={P} st={st} />
			<Band a={UA} b={UE} t={0.5} half={15} pal={P} />
			<Hand el={UE} hand={UH} pal={P} st={st} />
			<Bloom cx={UH[0]} cy={UH[1] - 32} pal={P} />
			{/* upper-right arm: holds a pink lotus */}
			<Cap pts={[VH, [VH[0], VH[1] - 30]]} w={8} c={P.stem} st={NO} />
			<Limb sh={VA} el={VE} hand={VH} pal={P} st={st} />
			<Band a={VA} b={VE} t={0.5} half={15} pal={P} />
			<Hand el={VE} hand={VH} pal={P} st={st} />
			<Bloom cx={VH[0]} cy={VH[1] - 32} pal={P} />
			{/* head last, so it sits over the neck and the hair; crown on the skull top */}
			<Head pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

// Lotus pad under the feet: wide pink fan in the pond, petals fan left and right, centre petals behind the sari.
const LotusPad: React.FC<{pal: LakPal}> = ({pal}) => (
	<g>
		{[-176, -158, -140, -122].map((a) => <path key={`lp${a}`} d={petal(400, 868, a, 170, 36)} fill={pal.lotusDk} />)}
		{[-4, -22, -40, -58].map((a) => <path key={`rp${a}`} d={petal(400, 868, a, 170, 36)} fill={pal.lotusDk} />)}
		{[-112, -90, -68].map((a) => <path key={`cp${a}`} d={petal(400, 868, a, 130, 30)} fill={pal.lotus} />)}
		<path d={petal(400, 868, -90, 96, 24)} fill={pal.lotusLt} />
	</g>
);

// White elephant standing in the pond, trunk raised, gold forehead dot, small tusk. Drawn facing right.
const Elephant: React.FC<{pal: LakPal}> = ({pal}) => (
	<g>
		{[60, 96, 166, 200].map((x) => <Shp key={`leg${x}`} d={rr(x - 13, 746, 26, 56, 12)} c={pal.ele} st={NO} />)}
		<Shp d={ell(130, 700, 100, 62)} c={pal.ele} st={NO} />
		<ellipse cx={130} cy={732} rx={88} ry={20} fill={pal.eleDk} opacity={0.5} />
		<Shp d={ell(214, 606, 58, 56)} c={pal.ele} st={NO} />
		<Shp d={ell(184, 612, 32, 44)} c={pal.eleDk} st={NO} />
		<path d="M266 630 Q306 636 304 596 Q302 560 286 540" stroke={pal.ele} strokeWidth={22} fill="none" strokeLinecap="round" />
		<path d="M264 646 Q278 664 268 682" stroke={pal.tusk} strokeWidth={7} fill="none" strokeLinecap="round" />
		<circle cx={232} cy={596} r={4} fill={pal.ink} />
		<circle cx={210} cy={560} r={8} fill={pal.gold} />
	</g>
);

// Water from the trunk tip, arching up beside the figure, with drops at the top.
const Spray: React.FC<{pal: LakPal}> = ({pal}) => (
	<g>
		<path d="M286 528 Q270 380 330 280" stroke={pal.spray} strokeWidth={12} fill="none" strokeLinecap="round" />
		<path d="M286 528 Q270 380 330 280" stroke={pal.sprayLt} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />
		<circle cx={322} cy={262} r={6} fill={pal.spray} />
		<circle cx={340} cy={248} r={5} fill={pal.spray} />
		<circle cx={312} cy={246} r={4} fill={pal.spray} />
		<circle cx={346} cy={268} r={3.5} fill={pal.spray} />
	</g>
);

// Background: pale rose sky, soft aura, golden halo, pond with waves, two elephants (right one mirrored), pink lotus pad.
export const LakshmiBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={LAK.sky} />
		<circle cx={400} cy={322} r={250} fill={LAK.aura} />
		<circle cx={400} cy={300} r={132} fill={LAK.halo} stroke={LAK.haloLn} strokeWidth={6} />
		<rect x={-200} y={742} width={1200} height={230} fill={LAK.water} />
		<path
			d={[790, 850, 920].map((y) => Array.from({length: 11}, (_, k) => `M${k * 80 - 30} ${y} q 14 -12 28 0`).join(' ')).join(' ')}
			stroke={LAK.wave} strokeWidth={4} fill="none" strokeLinecap="round"
		/>
		<Elephant pal={LAK} />
		<g transform="translate(800 0) scale(-1 1)"><Elephant pal={LAK} /><Spray pal={LAK} /></g>
		<Spray pal={LAK} />
		<LotusPad pal={LAK} />
	</g>
);

// Background plus figure, for stills.
export const LakshmiScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<LakshmiBG />
		<LakshmiFigure st={st} />
	</g>
);
