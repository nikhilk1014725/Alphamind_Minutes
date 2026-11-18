import React from 'react';
import {Cap, Shp, pd, ell, type MannSt, type V2} from '../Mannequin';

// DURGA (Mahishasuramardini), sketch-based draft (2026-11-16). Bible sketch: scratchpad bible-media/27-durga.png.
// Sketch units 800 x 960, lion base about y 862. Eight arms, four per side, mirror-symmetric (owner rule: symmetrical).
// Weapons in bible order: trishul, talwar, chakra, shankh, dhanush, kamal, gada, ghanti.
// Viewer's left: trishul (top), kamal, gada, dhanush (low). Viewer's right (mirror of the hands): talwar, chakra, shankh, ghanti.
// Red silk sari with gold border, tall gold crown seated on the forehead, three eyes (third eye on the forehead), calm face.
// Rides a golden lion. Purple Himalaya with snow caps and a crimson sky behind. Soft flat look, no outline by default.
// Own file; uses only helpers from Mannequin.tsx. No cinematic suffix.

export const DUR = {
	skin: '#E3AE84', skinDk: '#B67A56', ink: '#2B1D17', eyeW: '#FFF9F0', iris: '#2E2118', kohl: '#1F1612',
	mouth: '#A3323F', blush: '#E07F6A', ruby: '#C0392B', hair: '#1E1614',
	gold: '#E0A93F', goldDk: '#A8741F', gem: '#2A8C7A', pearl: '#FBF6EA',
	sari: '#C0392B', sariDk: '#8E2620', choli: '#E8B94E', choliDk: '#B98A2C',
	lion: '#E3A234', lionDk: '#B8741C', lionLt: '#F4CC7E', mane: '#C27A22',
	wood: '#8A5A24', steel: '#E4E9F1', steelDk: '#9AA3B3', leaf: '#4E8A3A',
	lotus: '#EE95B2', lotusDk: '#D0678F', conch: '#FFF4E0', conchDk: '#D8C3A0', bell: '#D9A23A',
	sky: '#B23F2A', sun: '#EFA63D', halo: '#F7DC98', mountain: '#7D6588', snow: '#F4F1EC', ground: '#5C4536',
};
export type DurPal = Record<keyof typeof DUR, string>;
export const monoDur = (c: string): DurPal => (Object.keys(DUR) as (keyof typeof DUR)[]).reduce((o, k) => ({...o, [k]: c}), {} as DurPal);

export const DUR_NO: MannSt = {ol: 0, ink: DUR.ink};
export const DUR_OUT: MannSt = {ol: 4, ink: DUR.ink};
const NO = DUR_NO;

type Kind = 'trishul' | 'kamal' | 'gada' | 'dhanush' | 'talwar' | 'chakra' | 'shankh' | 'ghanti';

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
// Elbow bends outward (away from the body): left side points go to negative x.
const elbowOut = (s: V2, h: V2, k: number): V2 => {
	const n0 = nrm(s, h);
	const n: V2 = n0[0] > 0 ? [-n0[0], -n0[1]] : n0;
	return off(mid(s, h), n, k);
};
// Mirror across the body centre line x = 400.
const mx = (p: V2): V2 => [800 - p[0], p[1]];

// Slim tapered arm with a soft elbow and a darker strip for volume (no tube, no ring joints).
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: DurPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 22, 16)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 16, 11)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 11, 11)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 8.5, 8.5)} c={pal.skin} st={st} />
			<g opacity={0.25}>
				<Shp d={taper(off(sh, n1, 6), off(el, n1, 6), 7, 6)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 5), off(hand, n2, 4), 5, 4)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Arm with a gold armlet (bajuband) on the upper arm.
const Arm: React.FC<{sh: V2; el: V2; hand: V2; pal: DurPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const m = mid(sh, el);
	return (
		<g>
			<Limb sh={sh} el={el} hand={hand} pal={pal} st={st} />
			<Shp d={ell(m[0], m[1], 12, 9)} c={pal.gold} st={st} />
		</g>
	);
};

// Mitten hand with a thumb, drawn on top of the item it holds.
const Hand: React.FC<{el: V2; hand: V2; pal: DurPal; st: MannSt}> = ({el, hand, pal, st}) => {
	const n = nrm(el, hand);
	const th = off(hand, n, 8);
	return (
		<g>
			<Shp d={ell(hand[0], hand[1], 10, 9)} c={pal.skin} st={st} />
			<Shp d={ell(th[0], th[1], 4, 6)} c={pal.skin} st={st} />
		</g>
	);
};

// The eight weapons. h = the hand that holds it (grip point).
const Item: React.FC<{kind: Kind; h: V2; pal: DurPal; st: MannSt}> = ({kind, h, pal, st}) => {
	const [x, y] = h;
	switch (kind) {
		case 'trishul': {
			const t = y - 100;
			// three tines (centre tall, sides angled out) and a crossbar
			const centre = `M${x - 4} ${t + 20} L${x - 4} ${t - 8} L${x} ${t - 30} L${x + 4} ${t - 8} L${x + 4} ${t + 20} Z`;
			const left = `M${x - 4} ${t + 10} L${x - 20} ${t - 14} L${x - 12} ${t + 22} L${x - 4} ${t + 24} Z`;
			const right = `M${x + 4} ${t + 10} L${x + 20} ${t - 14} L${x + 12} ${t + 22} L${x + 4} ${t + 24} Z`;
			return (
				<g>
					<Cap pts={[[x, y + 70], [x, t + 20]]} w={7} c={pal.wood} st={NO} />
					<Shp d={left} c={pal.steel} st={st} />
					<Shp d={right} c={pal.steel} st={st} />
					<Shp d={centre} c={pal.steel} st={st} />
					<Shp d={`M${x - 14} ${t + 12} L${x + 14} ${t + 12} L${x + 14} ${t + 20} L${x - 14} ${t + 20} Z`} c={pal.gold} st={st} />
				</g>
			);
		}
		case 'talwar': {
			const blade = `M${x - 6} ${y - 6} L${x - 6} ${y - 120} Q${x} ${y - 150} ${x + 6} ${y - 120} L${x + 6} ${y - 6} Z`;
			return (
				<g>
					<Shp d={blade} c={pal.steel} st={st} />
					<path d={`M${x} ${y - 10} L${x} ${y - 120}`} stroke={pal.steelDk} strokeWidth={1.6} fill="none" />
					<Shp d={`M${x - 22} ${y - 14} L${x + 22} ${y - 14} L${x + 22} ${y - 5} L${x - 22} ${y - 5} Z`} c={pal.gold} st={st} />
				</g>
			);
		}
		case 'chakra': {
			const cy = y - 56;
			const spokes = Array.from({length: 8}, (_, i) => {
				const a = (Math.PI * 2 * i) / 8;
				return <path key={`s${i}`} d={`M${x} ${cy} L${x + Math.cos(a) * 26} ${cy + Math.sin(a) * 26}`} stroke={pal.goldDk} strokeWidth={2.5} strokeLinecap="round" />;
			});
			return (
				<g>
					<circle cx={x} cy={cy} r={34} fill={pal.gold} />
					<circle cx={x} cy={cy} r={26} fill="none" stroke={pal.goldDk} strokeWidth={3} />
					{spokes}
					<circle cx={x} cy={cy} r={7} fill={pal.ruby} />
				</g>
			);
		}
		case 'shankh': {
			return (
				<g>
					<Shp d={`M${x + 2} ${y - 6} L${x + 16} ${y - 24} L${x + 16} ${y + 2} Z`} c={pal.conch} st={st} />
					<ellipse cx={x + 36} cy={y - 26} rx={36} ry={22} transform={`rotate(-18 ${x + 36} ${y - 26})`} fill={pal.conch} />
					<path d={`M${x + 22} ${y - 26} Q${x + 36} ${y - 44} ${x + 52} ${y - 30} Q${x + 46} ${y - 14} ${x + 30} ${y - 16}`} stroke={pal.conchDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
					<ellipse cx={x + 62} cy={y - 34} rx={6} ry={5} fill={pal.conchDk} />
				</g>
			);
		}
		case 'dhanush': {
			return (
				<g>
					<path d={`M${x + 4} ${y - 34} Q${x - 56} ${y} ${x + 4} ${y + 34}`} stroke={pal.wood} strokeWidth={8} fill="none" strokeLinecap="round" />
					<path d={`M${x + 4} ${y - 32} L${x + 4} ${y + 32}`} stroke={pal.conch} strokeWidth={1.4} fill="none" />
				</g>
			);
		}
		case 'kamal': {
			const cy = y - 62;
			return (
				<g>
					<Cap pts={[[x, y], [x, y - 40]]} w={5} c={pal.leaf} st={NO} />
					<ellipse cx={x - 18} cy={cy + 6} rx={10} ry={19} transform={`rotate(-25 ${x - 18} ${cy + 6})`} fill={pal.lotusDk} />
					<ellipse cx={x + 18} cy={cy + 6} rx={10} ry={19} transform={`rotate(25 ${x + 18} ${cy + 6})`} fill={pal.lotusDk} />
					<ellipse cx={x} cy={cy} rx={13} ry={24} fill={pal.lotus} />
				</g>
			);
		}
		case 'gada': {
			const hx = x - 36, hy = y - 94;
			const knobs = Array.from({length: 6}, (_, i) => {
				const a = (Math.PI * 2 * i) / 6;
				return <circle key={`k${i}`} cx={hx + Math.cos(a) * 17} cy={hy + Math.sin(a) * 17} r={3.4} fill={pal.goldDk} />;
			});
			return (
				<g>
					<Cap pts={[[x, y], [x - 30, y - 76]]} w={8} c={pal.wood} st={NO} />
					<circle cx={hx} cy={hy} r={24} fill={pal.gold} />
					{knobs}
				</g>
			);
		}
		case 'ghanti': {
			const bell = `M${x - 22} ${y + 46} Q${x - 20} ${y + 8} ${x} ${y + 6} Q${x + 20} ${y + 8} ${x + 22} ${y + 46} L${x + 28} ${y + 54} L${x - 28} ${y + 54} Z`;
			return (
				<g>
					<Shp d={bell} c={pal.bell} st={st} />
					<circle cx={x} cy={y + 3} r={5} fill={pal.goldDk} />
					<circle cx={x} cy={y + 58} r={5} fill={pal.goldDk} />
				</g>
			);
		}
	}
};

// Hands and the kind of item each holds. Left side as drawn; right side is the mirror (same heights, other items).
const SL: V2[] = [[332, 392], [322, 420], [318, 452], [318, 490]];
const HL: V2[] = [[200, 232], [150, 352], [160, 500], [226, 580]];
const KL: Kind[] = ['trishul', 'kamal', 'gada', 'dhanush'];
const KR: Kind[] = ['talwar', 'chakra', 'shankh', 'ghanti'];
const ARMS = [
	...SL.map((s, i) => ({s, h: HL[i], el: elbowOut(s, HL[i], 28), kind: KL[i]})),
	...SL.map((s, i) => ({s: mx(s), h: mx(HL[i]), el: mx(elbowOut(s, HL[i], 28)), kind: KR[i]})),
];
// Hand positions with their item, for the numbered check still (order: 1-4 left top to low, 5-8 right top to low).
export const DUR_HANDS: {h: V2; kind: Kind}[] = ARMS.map((a) => ({h: a.h, kind: a.kind}));

const HAIR = 'M344 262 Q336 250 400 248 Q464 250 456 262 L470 404 Q400 432 330 404 Z';
const TORSO = 'M372 384 Q334 392 322 414 Q316 470 320 520 Q322 560 318 594 L482 594 Q478 560 480 520 Q484 470 478 414 Q466 392 428 384 Z';
const TORSO_SHADE = 'M372 384 Q334 392 322 414 Q316 470 320 520 Q322 560 318 594 L344 594 Q340 540 342 500 Q344 430 372 384 Z';
// Sari pallu: red band from the left shoulder across the chest to the right hip, gold edges.
const PAL_A: V2 = [344, 402];
const PAL_B: V2 = [456, 598];
const SKIRT = 'M318 590 L482 590 Q508 690 520 716 L280 716 Q292 690 318 590 Z';
const CROWN = 'M340 268 L342 252 L344 196 L370 226 L400 168 L430 226 L456 196 L458 252 L460 268 Z';

// Lion (golden, seated under her). Head to the viewer's left, body in side view, tail to the right.
const Lion: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => {
	const spikes = Array.from({length: 8}, (_, i) => {
		const a = (Math.PI * 2 * i) / 8 + 0.2;
		const tip: V2 = [236 + Math.cos(a) * 80, 716 + Math.sin(a) * 80];
		const b1: V2 = [236 + Math.cos(a + 0.2) * 56, 716 + Math.sin(a + 0.2) * 56];
		const b2: V2 = [236 + Math.cos(a - 0.2) * 56, 716 + Math.sin(a - 0.2) * 56];
		return <Shp key={`sp${i}`} d={pd([b1, tip, b2]) + ' Z'} c={pal.mane} st={NO} />;
	});
	return (
		<g>
			{/* far legs (darker) */}
			<Cap pts={[[520, 790], [526, 850]]} w={26} c={pal.lionDk} st={st} />
			<Cap pts={[[300, 796], [294, 850]]} w={26} c={pal.lionDk} st={st} />
			<ellipse cx={526} cy={856} rx={22} ry={11} fill={pal.lionDk} />
			<ellipse cx={294} cy={856} rx={22} ry={11} fill={pal.lionDk} />
			{/* tail with tuft */}
			<path d="M586 748 Q640 740 636 690" stroke={pal.lionDk} strokeWidth={10} fill="none" strokeLinecap="round" />
			<circle cx={636} cy={684} r={14} fill={pal.mane} />
			{/* body */}
			<ellipse cx={400} cy={758} rx={164} ry={56} fill={pal.lion} />
			<ellipse cx={400} cy={792} rx={140} ry={22} fill={pal.lionDk} opacity={0.45} />
			{/* near legs */}
			<Cap pts={[[548, 792], [552, 852]]} w={30} c={pal.lion} st={st} />
			<Cap pts={[[448, 800], [444, 852]]} w={30} c={pal.lion} st={st} />
			<ellipse cx={552} cy={858} rx={24} ry={12} fill={pal.lion} />
			<ellipse cx={444} cy={858} rx={24} ry={12} fill={pal.lion} />
			{/* neck, mane (few small spikes inside the outline), head */}
			<Cap pts={[[262, 736], [318, 732]]} w={56} c={pal.lion} st={st} />
			{spikes}
			<circle cx={236} cy={716} r={66} fill={pal.mane} />
			<circle cx={236} cy={716} r={46} fill={pal.lion} />
			<circle cx={210} cy={664} r={8} fill={pal.lionDk} />
			<circle cx={256} cy={662} r={8} fill={pal.lionDk} />
			<ellipse cx={212} cy={734} rx={24} ry={16} fill={pal.lionLt} />
			<path d="M200 720 L214 720 L207 728 Z" fill={pal.ink} />
			<ellipse cx={222} cy={700} rx={4.5} ry={3} fill={pal.kohl} />
			<ellipse cx={248} cy={696} rx={4.5} ry={3} fill={pal.kohl} />
			<path d="M214 690 Q224 686 232 690 M240 688 Q250 684 258 688" stroke={pal.ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
			<path d="M204 740 Q212 748 220 740 Q228 748 236 740" stroke={pal.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
		</g>
	);
};

// Face: calm, level brows, heavy-lidded eyes, third eye on the forehead, small smile.
const Eye: React.FC<{x: number; pal: DurPal}> = ({x, pal}) => (
	<g>
		<ellipse cx={x} cy={307} rx={11} ry={5.5} fill={pal.eyeW} />
		<circle cx={x} cy={307} r={4.4} fill={pal.iris} />
		<path d={`M${x - 13} 306 Q${x} 295 ${x + 13} 306`} stroke={pal.kohl} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d={`M${x - 10} 311 Q${x} 314 ${x + 10} 311`} stroke={pal.kohl} strokeWidth={1.4} fill="none" opacity={0.7} />
	</g>
);
const Head: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(343, 322, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(457, 322, 9, 13)} c={pal.skin} st={st} />
		<circle cx={342} cy={340} r={6} fill={pal.gold} />
		<circle cx={458} cy={340} r={6} fill={pal.gold} />
		<Shp d={ell(400, 316, 56, 66)} c={pal.skin} st={st} />
		<circle cx={360} cy={322} r={9} fill={pal.blush} opacity={0.2} />
		<circle cx={440} cy={322} r={9} fill={pal.blush} opacity={0.2} />
		{/* third eye (tisri aankh) on the forehead, under the crown band */}
		<ellipse cx={400} cy={277} rx={11} ry={6.5} fill={pal.eyeW} stroke={pal.goldDk} strokeWidth={1.6} />
		<circle cx={400} cy={277} r={4.2} fill={pal.ruby} />
		<circle cx={400} cy={277} r={1.5} fill={pal.ink} />
		<path d="M358 294 Q372 287 388 292 M412 292 Q428 287 442 294" stroke={pal.ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<Eye x={372} pal={pal} />
		<Eye x={428} pal={pal} />
		<path d="M400 306 Q396 316 402 319" stroke={pal.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d="M384 333 Q400 344 416 333" stroke={pal.mouth} strokeWidth={3.2} fill="none" strokeLinecap="round" />
	</g>
);

// Tall gold crown, base band sits on the top of the head (no gap). Red and teal gems.
const Crown: React.FC<{pal: DurPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M344 258 Q400 246 456 258" stroke={pal.goldDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<circle cx={400} cy={226} r={6.5} fill={pal.ruby} />
		<circle cx={372} cy={240} r={4} fill={pal.gem} />
		<circle cx={428} cy={240} r={4} fill={pal.gem} />
	</g>
);

// One figure: lion, Durga on it. pal defaults to the sketch colours; pass monoDur(c) for a silhouette.
export const DurgaFigure: React.FC<{pal?: DurPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? DUR;
	const n = nrm(PAL_A, PAL_B);
	const pleats: [V2[], string][] = [
		[[[360, 610], [340, 700], [330, 712]], 'L'],
		[[[400, 600], [400, 712]], 'M'],
		[[[440, 610], [460, 700], [470, 712]], 'R'],
	];
	return (
		<g>
			<Lion pal={P} st={st} />
			<path d={HAIR} fill={P.hair} />
			{ARMS.map((a, i) => <Arm key={`arm${i}`} sh={a.s} el={a.el} hand={a.h} pal={P} st={st} />)}
			<Cap pts={[[400, 350], [400, 398]]} w={24} c={P.skin} st={st} />
			{/* choli (gold) and gold necklace with a red pendant */}
			<Shp d={TORSO} c={P.choli} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.choliDk} st={NO} /></g>
			<path d="M360 404 Q400 440 440 404" stroke={P.gold} strokeWidth={6} fill="none" strokeLinecap="round" />
			<circle cx={400} cy={440} r={9} fill={P.ruby} />
			{/* red sari pallu across the chest, gold edges */}
			<Cap pts={[PAL_A, PAL_B]} w={38} c={P.sari} st={st} />
			<Cap pts={[off(PAL_A, n, 23), off(PAL_B, n, 23)]} w={4} c={P.gold} st={NO} />
			<Cap pts={[off(PAL_A, n, -23), off(PAL_B, n, -23)]} w={4} c={P.gold} st={NO} />
			{/* sari skirt: red, pleats, gold dot row, gold hem band, gold waist band */}
			<Shp d={SKIRT} c={P.sari} st={st} />
			{pleats.map(([pts], i) => <Cap key={`pl${i}`} pts={pts} w={3.5} c={P.sariDk} st={NO} />)}
			{Array.from({length: 11}, (_, i) => <circle key={`dot${i}`} cx={296 + i * 20} cy={650} r={i % 2 ? 1.8 : 2.8} fill={P.gold} />)}
			<Shp d={`M282 700 L518 700 L518 714 L282 714 Z`} c={P.gold} st={st} />
			<Shp d={`M316 578 L484 578 L484 596 L316 596 Z`} c={P.gold} st={st} />
			{/* items, then hands on top of them */}
			{ARMS.map((a, i) => <Item key={`it${i}`} kind={a.kind} h={a.h} pal={P} st={st} />)}
			{ARMS.map((a, i) => <Hand key={`hd${i}`} el={a.el} hand={a.h} pal={P} st={st} />)}
			<Head pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

// Crimson sky, golden sun, Himalaya with snow caps, dark ground (sketch units 800 x 960).
export const DurgaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={DUR.sky} />
		<circle cx={400} cy={330} r={236} fill={DUR.sun} />
		<circle cx={400} cy={316} r={124} fill={DUR.halo} />
		<path d="M-120 760 L140 436 L330 720 L330 960 L-120 960 Z" fill={DUR.mountain} />
		<path d="M140 436 L104 500 Q126 486 140 496 Q156 486 180 500 Z" fill={DUR.snow} />
		<path d="M920 740 L660 428 L470 720 L470 960 L920 960 Z" fill={DUR.mountain} />
		<path d="M660 428 L626 492 Q646 480 660 490 Q676 480 696 494 Z" fill={DUR.snow} />
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={DUR.ground} />
	</g>
);

// Background plus figure, for stills.
export const DurgaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<DurgaBG />
		<DurgaFigure st={st} />
	</g>
);
