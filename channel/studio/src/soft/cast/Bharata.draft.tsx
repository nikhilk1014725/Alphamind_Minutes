import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// BHARATA, sketch-based draft (2026-11-16). Rama's younger brother, rules Ayodhya as regent from Nandigram as an ascetic.
// Copies the bible sketch look (scratchpad bible-media/19-bharata.png): sketch units 800 x 960, feet about y 862.
// Dark brown skin (bhoora, not Rama's blue-dark). Gentle, grieving face with tears in the eyes.
// Matted jata tied in a bun on top of the skull (bark-cloth band). Bark-cloth dhoti and shawl, white janeu.
// No crown, no jewellery. Holds Rama's WOODEN padukas in both hands, reverently, in front of the chest.
// Background: Nandigram thatched hut, soft morning light. Flat soft look, no outline by default. No cinematic suffix.
// Own file; uses only helpers from Mannequin.tsx.

const KEYS = [
	'skin', 'skinDk', 'skinLt', 'ink', 'eyeW', 'iris', 'mouth', 'blush', 'tilak', 'tilakRed', 'hair', 'hairDk',
	'bark', 'barkDk', 'barkFib', 'janeu', 'wood', 'woodDk', 'woodLt', 'tear',
	'straw', 'strawDk', 'wall', 'wallDk', 'door', 'sky', 'halo', 'ground', 'groundDk', 'tulsi', 'tulsiDk', 'pot',
] as const;
export type BharataPal = Record<(typeof KEYS)[number], string>;

export const BHA: BharataPal = {
	skin: '#5E3E2A', skinDk: '#432B1C', skinLt: '#7C5439', ink: '#2A1A12', eyeW: '#FFF8EE', iris: '#2A1B12', mouth: '#7A3A2C', blush: '#9A5A44',
	tilak: '#FFFFFF', tilakRed: '#B5322A', hair: '#241812', hairDk: '#140D09',
	bark: '#B98C58', barkDk: '#8E6A3E', barkFib: '#7A5630', janeu: '#F8F4EA',
	wood: '#A06E3C', woodDk: '#6A4524', woodLt: '#C99158',
	tear: '#CFEAF7',
	straw: '#C9A35E', strawDk: '#9A7538', wall: '#EAD3A6', wallDk: '#C9A672', door: '#5A3E2A',
	sky: '#F5E2B2', halo: '#FBEFD2', ground: '#D8B57C', groundDk: '#B08A55', tulsi: '#4F8A3E', tulsiDk: '#2F5E2A', pot: '#B5673A',
};
export const monoBha = (c: string): BharataPal => KEYS.reduce((o, k) => ({...o, [k]: c}), {} as BharataPal);

export const BHA_NO: MannSt = {ol: 0, ink: BHA.ink};
export const BHA_OUT: MannSt = {ol: 4, ink: BHA.ink};
const NO = BHA_NO;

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
const Limb: React.FC<{sh: V2; el: V2; hand: V2; pal: BharataPal; st: MannSt}> = ({sh, el, hand, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, hand);
	return (
		<g>
			<Shp d={taper(sh, el, 22, 17)} c={pal.skin} st={st} />
			<Shp d={taper(el, hand, 17, 12)} c={pal.skin} st={st} />
			<Shp d={ell(sh[0], sh[1], 11, 11)} c={pal.skin} st={st} />
			<Shp d={ell(el[0], el[1], 9, 9)} c={pal.skin} st={st} />
			<g opacity={0.3}>
				<Shp d={taper(off(sh, n1, 6), off(el, n1, 6), 7, 6)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 5), off(hand, n2, 4), 5, 4)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand with a thumb that rests on the paduka edge (grip).
const Hand: React.FC<{hand: V2; thumb: V2; pal: BharataPal; st: MannSt}> = ({hand, thumb, pal, st}) => (
	<g>
		<Shp d={ell(hand[0], hand[1], 11, 10)} c={pal.skin} st={st} />
		<Shp d={ell(thumb[0], thumb[1], 4.5, 7)} c={pal.skin} st={st} />
	</g>
);

// Eye: soft, half-closed, sad upper lid; wet line and a tear drop under the eye (tx = tear x).
const Eye: React.FC<{x: number; tx: number; pal: BharataPal}> = ({x, tx, pal}) => (
	<g>
		<ellipse cx={x} cy={293} rx={11} ry={6.5} fill={pal.eyeW} />
		<circle cx={x} cy={293} r={4.8} fill={pal.iris} />
		<circle cx={x + 1.6} cy={291.4} r={1.4} fill="#FFFFFF" />
		<path d={`M${x - 12} 290 Q${x} 281 ${x + 12} 290`} stroke={pal.ink} strokeWidth={2.8} fill="none" strokeLinecap="round" />
		<path d={`M${x - 9} 298 Q${x} 301 ${x + 9} 298`} stroke={pal.skinDk} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d={`M${tx} 300 L${tx} 320`} stroke={pal.tear} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d={`M${tx} 320 Q${tx - 6} 328 ${tx - 6} 331 Q${tx - 6} 337 ${tx} 337 Q${tx + 6} 337 ${tx + 6} 331 Q${tx + 6} 328 ${tx} 320 Z`} fill={pal.tear} />
		<circle cx={tx - 2} cy={330} r={1.2} fill="#FFFFFF" />
	</g>
);

const BAND_FIB = [368, 382, 396, 410, 424].map((x) => `M${x} 245 L${x + 6} 237`).join(' ');

// Head: round face, small ears, matted jata bun on top (back), hair cap with hairline above the brows,
// bark-cloth band tying the jata, sad brows, tilak, tearful eyes, small nose, gentle downturned mouth.
const Head: React.FC<{pal: BharataPal; st: MannSt}> = ({pal, st}) => (
	<g>
		{/* jata bun: sits on the skull, base hidden under the band */}
		<Shp d={ell(400, 206, 46, 30)} c={pal.hair} st={st} />
		<Shp d={ell(372, 218, 22, 18)} c={pal.hair} st={st} />
		<Shp d={ell(428, 218, 22, 18)} c={pal.hair} st={st} />
		<path d="M378 196 Q400 186 422 196 M372 210 Q400 202 428 210" stroke={pal.hairDk} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.7} />
		{/* ears */}
		<Shp d={ell(341, 304, 9, 13)} c={pal.skin} st={st} />
		<Shp d={ell(459, 304, 9, 13)} c={pal.skin} st={st} />
		{/* face */}
		<Shp d={ell(400, 302, 56, 64)} c={pal.skin} st={st} />
		<circle cx={356} cy={322} r={9} fill={pal.skinLt} opacity={0.3} />
		<circle cx={444} cy={322} r={9} fill={pal.skinLt} opacity={0.3} />
		{/* matted hair cap over the skull top */}
		<Shp d="M343 294 Q334 236 400 230 Q466 236 457 294 L446 282 Q438 262 400 258 Q362 262 354 282 Z" c={pal.hair} st={st} />
		{/* bark-cloth band that ties the jata */}
		<Shp d={rr(362, 234, 76, 12, 5)} c={pal.bark} st={st} />
		<path d={BAND_FIB} stroke={pal.barkFib} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.6} />
		{/* sad brows: inner ends raised */}
		<path d="M357 288 Q372 282 388 277 M412 277 Q428 282 443 288" stroke={pal.ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />
		{/* tilak: white upright mark with a small red dot */}
		<path d="M400 262 L400 274" stroke={pal.tilak} strokeWidth={3.6} strokeLinecap="round" />
		<circle cx={400} cy={281} r={2.2} fill={pal.tilakRed} />
		<Eye x={373} tx={366} pal={pal} />
		<Eye x={427} tx={434} pal={pal} />
		<path d="M400 298 Q396 309 402 311" stroke={pal.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d="M386 330 Q400 322 414 330" stroke={pal.mouth} strokeWidth={3} fill="none" strokeLinecap="round" />
	</g>
);

// Paduka: wooden sandal sole (oval), grain line, wooden peg (nakh) at the front. Held upright.
const Paduka: React.FC<{cx: number; cy: number; pal: BharataPal; st: MannSt}> = ({cx, cy, pal, st}) => (
	<g>
		<Shp d={ell(cx, cy, 22, 56)} c={pal.wood} st={st} />
		<g opacity={0.35}><Shp d={ell(cx + 7, cy + 4, 8, 46)} c={pal.woodDk} st={NO} /></g>
		<path d={`M${cx - 5} ${cy - 40} Q${cx - 8} ${cy} ${cx - 5} ${cy + 40}`} stroke={pal.woodDk} strokeWidth={1.8} fill="none" opacity={0.5} />
		<Shp d={ell(cx, cy - 30, 7, 10)} c={pal.woodLt} st={st} />
		<circle cx={cx} cy={cy - 30} r={2.4} fill={pal.woodDk} />
	</g>
);

// Bark-cloth dhoti: fold lines, fibre dashes in rows, kati cord at the waist, hem band with fringe.
const DHOTI = 'M326 580 L474 580 Q492 712 500 846 L300 846 Q308 712 326 580 Z';
const FIBRE_ROWS = [620, 660, 700, 740, 780, 820];
const FIBRE = FIBRE_ROWS.flatMap((y) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
	const x = 322 + i * 22 + (y % 40 === 0 ? 0 : 11);
	return `M${x} ${y} L${x + 8} ${y - 3}`;
})).join(' ');
const FRINGE = Array.from({length: 14}, (_, i) => 306 + i * 14);

const TORSO = 'M376 390 Q340 394 326 412 Q318 436 322 484 Q326 540 332 586 L468 586 Q474 540 478 484 Q482 436 474 412 Q460 394 424 390 Z';
const TORSO_SHADE = 'M376 390 Q340 394 326 412 Q318 436 322 484 Q326 540 332 586 L352 586 Q348 530 350 480 Q352 420 376 390 Z';
// Sacred thread (janeu): from the left shoulder down across the chest to the right hip.
const JANEU: V2[] = [[334, 414], [384, 478], [424, 534], [462, 584]];

// One figure: standing, feet bare on the ground, both hands holding Rama's padukas in front of the chest.
export const BharataFigure: React.FC<{pal?: BharataPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? BHA;
	return (
		<g>
			{/* bare feet, drawn first so the dhoti hem sits over them */}
			<Shp d={ell(362, 862, 30, 13)} c={P.skin} st={st} />
			<Shp d={ell(438, 862, 30, 13)} c={P.skin} st={st} />
			{/* torso (bare chest) and neck */}
			<Shp d={TORSO} c={P.skin} st={st} />
			<g opacity={0.25}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
			<Cap pts={[[400, 346], [400, 392]]} w={24} c={P.skin} st={st} />
			<g opacity={0.25}><Cap pts={[[405, 352], [405, 390]]} w={6} c={P.skinDk} st={NO} /></g>
			{/* dhoti */}
			<Shp d={DHOTI} c={P.bark} st={st} />
			<g opacity={0.55}>
				<Cap pts={[[352, 600], [338, 724], [332, 836]]} w={3} c={P.barkDk} st={NO} />
				<Cap pts={[[400, 596], [400, 838]]} w={3} c={P.barkDk} st={NO} />
				<Cap pts={[[448, 600], [462, 724], [468, 836]]} w={3} c={P.barkDk} st={NO} />
			</g>
			<path d={FIBRE} stroke={P.barkFib} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.5} />
			<Cap pts={[[302, 830], [498, 830]]} w={6} c={P.barkDk} st={NO} />
			{FRINGE.map((x, i) => <circle key={`f${i}`} cx={x} cy={850} r={i % 2 ? 2.2 : 3} fill={P.barkFib} />)}
			{/* kati cord at the waist */}
			<Cap pts={[[326, 586], [474, 586]]} w={10} c={P.barkDk} st={NO} />
			<circle cx={470} cy={590} r={5} fill={P.barkDk} />
			{/* sacred thread */}
			<Cap pts={JANEU} w={4} c={P.janeu} st={NO} />
			{/* arms (slim, tapered) reach in to grip the outer edges of the padukas */}
			<Limb sh={[318, 420]} el={[296, 498]} hand={[338, 546]} pal={P} st={st} />
			<Limb sh={[482, 420]} el={[504, 498]} hand={[462, 546]} pal={P} st={st} />
			{/* padukas held upright in front of the chest, then the hands on top */}
			<Paduka cx={360} cy={518} pal={P} st={st} />
			<Paduka cx={440} cy={518} pal={P} st={st} />
			<Hand hand={[336, 546]} thumb={[350, 530]} pal={P} st={st} />
			<Hand hand={[464, 546]} thumb={[450, 530]} pal={P} st={st} />
			{/* head last */}
			<Head pal={P} st={st} />
		</g>
	);
};

// Nandigram background: thatched hut, mud walls, wooden door, tulsi pot, soft morning sky and sun halo.
const THATCH = Array.from({length: 9}, (_, i) => `M172 466 L${60 + i * 28} 598`).join(' ');
export const BharataBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1400} fill={BHA.sky} />
		<circle cx={400} cy={330} r={240} fill={BHA.halo} />
		{/* hut */}
		<path d="M48 600 L172 466 L296 600 Z" fill={BHA.straw} />
		<path d={THATCH} stroke={BHA.strawDk} strokeWidth={2.4} fill="none" opacity={0.45} />
		<rect x={40} y={596} width={264} height={10} fill={BHA.strawDk} />
		<rect x={74} y={606} width={196} height={186} fill={BHA.wall} />
		<rect x={74} y={606} width={14} height={186} fill={BHA.wallDk} opacity={0.6} />
		<rect x={140} y={684} width={68} height={6} fill={BHA.wallDk} />
		<rect x={146} y={690} width={56} height={102} fill={BHA.door} />
		<rect x={66} y={790} width={212} height={12} fill={BHA.wallDk} />
		{/* tulsi pot, right side */}
		<path d="M600 760 L640 760 L634 800 L606 800 Z" fill={BHA.pot} />
		<rect x={596} y={752} width={48} height={10} fill={BHA.pot} />
		<ellipse cx={606} cy={722} rx={12} ry={7} fill={BHA.tulsi} />
		<ellipse cx={634} cy={722} rx={12} ry={7} fill={BHA.tulsi} />
		<ellipse cx={620} cy={700} rx={11} ry={16} fill={BHA.tulsi} />
		<path d="M620 752 L620 700" stroke={BHA.tulsiDk} strokeWidth={2} fill="none" />
		{/* ground */}
		<rect x={-200} y={800} width={1200} height={170} fill={BHA.ground} opacity={0.6} />
		<ellipse cx={400} cy={960} rx={520} ry={125} fill={BHA.groundDk} />
	</g>
);

// Background plus figure, for stills.
export const BharataScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<BharataBG />
		<BharataFigure st={st} />
	</g>
);
