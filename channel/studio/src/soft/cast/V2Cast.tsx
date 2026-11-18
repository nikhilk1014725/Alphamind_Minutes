// V2 cast (draft, 2026-11-16): one config-driven figure for the Vibhishana film cast, in the same look as
// Vibhishan.v2.draft.tsx. OUR OWN designs: front faces that show feeling, tapered limbs with no ring joints,
// no outline, dot work only on borders. Nothing is taken from the Maya Effects figures (no stepped spire crown,
// no red plume, no side profile, no ear disc, no rivets).
// Self-contained. Units: feet at y=0, head top near y=-492, figure centred on x=0.
import React from 'react';

type P = [number, number];
const perp = (a: P, b: P): P => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const L = Math.hypot(dx, dy) || 1;
	return [-dy / L, dx / L];
};
const off = (p: P, n: P, d: number): P => [p[0] + n[0] * d, p[1] + n[1] * d];
const at = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';

const INK = '#2B1D16';
const GOLD = '#E6BA4A';
const GOLD_D = '#B8862E';
const GOLD_L = '#F4DC8C';
const DOT = '#FFF7E0';

export type V2Mood = 'calm' | 'smile' | 'grave' | 'firm' | 'angry' | 'wonder';
export type V2Pose = 'stand' | 'namaste' | 'point' | 'raise' | 'chest' | 'cheer' | 'heart' | 'bow' | 'sit' | 'walk';
export type V2Cfg = {
	skin: string;
	skinShade: string;
	head: 'human' | 'vanara' | 'bear';
	mask?: string; // lighter face colour for vanara and bear
	hair?: string;
	beard?: 'full' | 'short';
	beardCol?: string;
	moustache?: 'curl' | 'thick';
	tilak?: 'u' | 'dot' | 'tri';
	crown: 'jata' | 'flare' | 'spike' | 'circlet' | 'turban' | 'helm' | 'band' | 'none' | 'crop' | 'parted' | 'king';
	crownCol?: string;
	crownShade?: string;
	gem: string;
	upper: 'stole' | 'thread' | 'garland' | 'kavach' | 'beads' | 'none' | 'kurta' | 'saree';
	upperCol?: string;
	upperShade?: string;
	dhoti: string;
	dhotiShade: string;
	border: string;
	print?: string;
	short?: boolean;
	held?: 'bow' | 'mace';
	quiver?: boolean;
	tail?: boolean;
	sx?: number;
	sy?: number;
	lower?: 'trousers' | 'saree'; // modern: legs in cloth colour (dhoti fields), no dhoti. saree: long skirt to the ankles, no legs
	body?: 'f'; // female build: narrower shoulders and waist, for the saree
	hairStyle?: 'braid'; // long braid over the viewer-right shoulder
	bangles?: string; // thin bangles on both forearms (colour)
	wrist?: string; // thread bracelet colour on the left wrist (kurta only)
	heads?: number; // 10 = Ravana: 5 extra heads on viewer left, 4 on viewer right, in a fan beside the main head
};

const Limb: React.FC<{a: P; b: P; wa: number; wb: number; fill: string; shade?: string; side?: 1 | -1}> = ({a, b, wa, wb, fill, shade, side = -1}) => {
	const n = perp(a, b);
	const body = [off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)];
	const sh = [off(a, n, side * wa * 0.12), off(a, n, (side * wa) / 2), off(b, n, (side * wb) / 2), off(b, n, side * wb * 0.12)];
	return (
		<g>
			<circle cx={a[0]} cy={a[1]} r={wa / 2} fill={fill} />
			<path d={poly(body)} fill={fill} />
			{shade && <path d={poly(sh)} fill={shade} />}
			<circle cx={b[0]} cy={b[1]} r={wb / 2} fill={fill} />
		</g>
	);
};

const Band: React.FC<{a: P; b: P; t: number; w: number; col: string; stone?: string; th?: number}> = ({a, b, t, w, col, stone, th = 8}) => {
	const c = at(a, b, t);
	const n = perp(a, b);
	const p1 = off(c, n, w / 2 + 3);
	const p2 = off(c, n, -(w / 2 + 3));
	return (
		<g>
			<path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={col} strokeWidth={th} strokeLinecap="round" />
			{stone && <circle cx={c[0]} cy={c[1]} r={th * 0.42} fill={stone} />}
		</g>
	);
};

// Arm joints for the viewer-right arm; the left arm mirrors x.
const ARM: Record<string, {el: P; hand: P}> = {
	rest: {el: [84, -290], hand: [82, -232]},
	chest: {el: [96, -294], hand: [40, -318]},
	point: {el: [112, -326], hand: [170, -338]},
	raise: {el: [106, -388], hand: [98, -452]},
	namaste: {el: [82, -292], hand: [9, -322]},
	hold: {el: [90, -294], hand: [106, -250]},
	heart: {el: [94, -300], hand: [6, -292]}, // right hand, lower and in front
	heartL: {el: [94, -300], hand: [6, -306]}, // left hand (mirrored), higher, so the right hand rests over it
	walkR: {el: [100, -296], hand: [74, -224]}, // forward swing (same side as the back leg): elbow out, hand in front of the waist
	walkL: {el: [90, -292], hand: [102, -236]}, // back swing: hand out and down behind the hip
	sit: {el: [96, -282], hand: [72, -214]}, // hands on the knees (both sides)
};

// Saree figure shapes (options body 'f', upper 'saree', lower 'saree', hairStyle 'braid'). Used only when those options are set.
const TORSO_F = 'M-58 -360 C-54 -376 -38 -384 -14 -386 L14 -386 C38 -384 54 -376 58 -360 C60 -330 54 -290 48 -224 L-48 -224 C-54 -290 -60 -330 -58 -360 Z';
const BLOUSE_F = 'M-58 -360 C-54 -376 -38 -384 -14 -386 L14 -386 C38 -384 54 -376 58 -360 C60 -330 56 -296 50 -252 L-50 -252 C-56 -296 -60 -330 -58 -360 Z';
const PALLU_D = 'M-40 -392 C-64 -384 -72 -360 -68 -334 C-64 -296 -58 -262 -56 -220 L-30 -220 C-32 -262 -34 -300 -36 -336 C-38 -352 -34 -370 -22 -388 Z';
const SKIRT_D = 'M-56 -222 L56 -222 C66 -170 74 -100 76 -16 L-76 -16 C-74 -100 -66 -170 -56 -222 Z';
const BRAID_D = 'M44 -444 C70 -432 76 -400 74 -370 C72 -336 76 -306 68 -262';

// Motion (all optional; undefined / 0 = draw exactly as before):
//   head: degrees, head turns about the neck (0 = still)
//   talk: 0..1, mouth opens into a soft oval (0 = normal mouth)
//   breath: -1..1, chest and shoulders rise 0..3 units (undefined = no rise); legs stay planted
export const V2Figure: React.FC<{cfg: V2Cfg; pose?: V2Pose; mood?: V2Mood; mono?: string; head?: number; talk?: number; breath?: number}> = ({cfg, pose = 'stand', mood = 'calm', mono, head, talk, breath}) => {
	const saree = cfg.upper === 'saree';
	const skirt = cfg.lower === 'saree';
	const femaleTorso = cfg.body === 'f';
	const C = (c: string) => mono ?? c;
	const S = (c?: string) => (mono ? undefined : c);
	const L = (c: string, w: number) => ({stroke: C(c), strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
	const animal = cfg.head !== 'human';
	const mask = cfg.mask ?? cfg.skin;
	const hair = cfg.hair ?? '#2E2420';
	const hem = cfg.short ? -118 : -64;
	const modern = cfg.lower === 'trousers'; // young-man look: no gold trims, no earrings, no dhoti
	const kurta = cfg.upper === 'kurta';
	const mid = (a: P, b: P): P => at(a, b, 0.5);

	const walk = pose === 'walk';
	const sitting = pose === 'sit';
	const bowing = pose === 'bow';
	const upY = sitting ? 146 : 0; // sit: whole upper body (waist band up) moves down. Bow keeps the hips in place.
	const PIV = -227; // waist line: the upper body folds about this height (waist band sits at -238 to -216)
	const squash = bowing ? 0.78 : walk ? 0.97 : 1; // bow: torso shortened about the waist = a forward fold seen from the front; walk: tiny forward lean
	const headY = bowing ? 10 : 0; // bow: a little extra drop, chin tucked in
	const headDrop = (-440 - PIV) * (squash - 1); // the head follows the neck top when the torso folds; the head itself is not squashed
	const rise = breath === undefined ? 0 : (breath + 1) * 1.5; // motion: breath -1..1 -> chest up 0..3 units (y is negative upward)
	const hd = head ?? 0; // motion: head turn in degrees about the neck (0,-385)
	const armOf = (p: V2Pose): string => (p === 'bow' ? 'namaste' : p === 'cheer' ? 'raise' : p);
	const rKey = sitting ? 'sit' : cfg.held === 'mace' ? 'hold' : pose === 'stand' ? 'rest' : walk ? 'walkR' : armOf(pose);
	const lKey = sitting ? 'sit' : cfg.held === 'bow' ? 'hold' : pose === 'namaste' || bowing ? 'namaste' : pose === 'cheer' ? 'raise' : pose === 'heart' ? 'heartL' : walk ? 'walkL' : 'rest';
	const R = ARM[rKey];
	const Lm = ARM[lKey];
	const shR: P = [64, -352];
	const shL: P = [-64, -352];
	const elL: P = [-Lm.el[0], Lm.el[1]];
	const handL: P = [-Lm.hand[0], Lm.hand[1]];

	const open = mood === 'firm' || mood === 'angry' || mood === 'wonder';
	const brow = {
		calm: ['M-29 -453 Q-19 -459 -9 -453', 'M9 -453 Q19 -459 29 -453'],
		smile: ['M-29 -454 Q-19 -461 -9 -455', 'M9 -455 Q19 -461 29 -454'],
		grave: ['M-29 -450 Q-19 -456 -9 -458', 'M9 -458 Q19 -456 29 -450'],
		firm: ['M-30 -457 L-9 -451', 'M9 -451 L30 -457'],
		angry: ['M-31 -461 L-8 -449', 'M8 -449 L31 -461'],
		wonder: ['M-29 -458 Q-19 -466 -9 -459', 'M9 -459 Q19 -466 29 -458'],
	}[mood];
	const my = animal ? -398 : -401;
	const mouth = {
		calm: `M-7 ${my} Q0 ${my + 5} 7 ${my}`,
		smile: `M-10 ${my - 1} Q0 ${my + 9} 10 ${my - 1}`,
		grave: `M-7 ${my + 3} Q0 ${my - 2} 7 ${my + 3}`,
		firm: `M-7 ${my + 1} L7 ${my + 1}`,
		angry: `M-9 ${my + 4} Q0 ${my - 3} 9 ${my + 4}`,
		wonder: '',
	}[mood];
	const browCol = cfg.beardCol && cfg.beard ? cfg.beardCol : animal ? cfg.skinShade : hair;

	const hand = (p: P, el: P) => (
		<ellipse cx={p[0]} cy={p[1]} rx={11} ry={14} transform={`rotate(${(Math.atan2(p[1] - el[1], p[0] - el[0]) * 180) / Math.PI + 90} ${p[0]} ${p[1]})`} fill={C(cfg.skin)} />
	);

	return (
		<g transform={`scale(${cfg.sx ?? 1} ${cfg.sy ?? 1})`}>
			{!mono && <ellipse cx={0} cy={2} rx={130} ry={11} fill={INK} opacity={0.3} />}

			{/* tail (vanara), behind everything */}
			{cfg.tail && !sitting && <g transform={`translate(0 ${upY})`}><path d="M40 -214 C120 -200 150 -270 132 -330 C126 -352 104 -356 100 -338" {...L(cfg.skin, 15)} /></g>}
			{cfg.tail && !mono && !sitting && <path transform={`translate(0 ${upY})`} d="M40 -214 C120 -200 150 -270 132 -330" {...L(cfg.skinShade, 4)} opacity={0.6} />}
			{cfg.tail && sitting && <path d="M118 -10 C160 -4 178 -20 204 -14 C222 -10 220 -32 204 -34" {...L(cfg.skin, 15)} />}

			{/* quiver behind the right shoulder */}
			{cfg.quiver && (
				<g transform={`translate(0 ${upY}) rotate(24 70 -380)`}>
					<rect x={56} y={-440} width={30} height={130} rx={12} fill={C('#8E3B2C')} />
					{!mono && <rect x={56} y={-420} width={30} height={7} fill={GOLD} />}
					{[62, 71, 80].map((x) => (
						<g key={x}>
							<path d={`M${x} -440 L${x} -468`} {...L('#E9DFC8', 2.4)} />
							<path d={`M${x - 5} -468 L${x} -480 L${x + 5} -468 Z`} fill={C('#C9CED6')} />
						</g>
					))}
				</g>
			)}

			{/* bow in the left hand */}
			{cfg.held === 'bow' && !sitting && (
				<g>
					<path d="M-110 -70 L-110 -430" {...L('#F3EBDC', 1.6)} />
					<path d="M-110 -430 Q-170 -340 -124 -250 Q-170 -160 -110 -70" {...L(GOLD_D, 9)} />
					{!mono && <path d="M-110 -430 Q-170 -340 -124 -250 Q-170 -160 -110 -70" {...L(GOLD, 4)} />}
				</g>
			)}

			{/* legs, anklets, feet (walk: one foot forward-left, one back-right; hidden when seated) */}
			{!sitting && !skirt && ([-1, 1] as const).map((sx) => {
				// walk stride: front leg (viewer-left) straight and planted; back leg (viewer-right) knee bent back, heel lifted by a tilt of its foot
				const k: P = walk ? (sx === -1 ? [-52, -110] : [78, -132]) : [32 * sx, -106];
				const an: P = walk ? (sx === -1 ? [-80, -22] : [104, -26]) : [32 * sx, -22];
				return (
					<g key={sx}>
						<Limb a={[30 * sx, -204]} b={k} wa={34} wb={25} fill={C(modern ? cfg.dhoti : cfg.skin)} shade={S(modern ? cfg.dhotiShade : cfg.skinShade)} side={sx === 1 ? -1 : 1} />
						<Limb a={k} b={an} wa={25} wb={16} fill={C(modern ? cfg.dhoti : cfg.skin)} shade={S(modern ? cfg.dhotiShade : cfg.skinShade)} side={sx === 1 ? -1 : 1} />
						{!modern && <Band a={k} b={an} t={0.82} w={17} col={C(GOLD)} th={6} />}
						<ellipse cx={an[0] + 8 * sx} cy={an[1] + 12} rx={22} ry={9} fill={C(modern ? '#4A3426' : cfg.skin)} transform={walk && sx === 1 ? `rotate(-16 ${an[0] + 8} ${an[1] + 12})` : undefined} />
					</g>
				);
			})}
			{/* dhoti: pleat fan, print, border with dot work */}
			{!sitting && skirt && (
			<g>
			<path d={SKIRT_D} fill={C(cfg.dhoti)} />
			{!mono && <path d="M28 -222 C48 -170 56 -100 60 -16 L76 -16 C74 -100 66 -170 56 -222 Z" fill={cfg.dhotiShade} opacity={0.75} />}
			{!mono && [-40, -20, 0, 20].map((x) => <path key={x} d={`M${x} -214 Q${x * 1.1} -120 ${x * 1.3} -24`} {...L(cfg.dhotiShade, 2.6)} />)}
			{!mono && cfg.print && [-190, -150, -110, -70, -40].flatMap((y, r) => [-56, -36, -16, 4, 24, 44, 60].map((x) => (
				<circle key={`${x}-${y}`} cx={x + (r % 2 ? 8 : 0)} cy={y} r={2.6} fill={cfg.print} />
			)))}
			<path d="M-76 -36 L76 -36 L76 -16 L-76 -16 Z" fill={C(cfg.border)} />
			<path d="M-76 -39 L76 -39" {...L(GOLD, 2.6)} />
			</g>
			)}
			{!sitting && !modern && !skirt && (
			<g>
			<path d={`M-56 -220 L56 -220 C66 -180 69 -150 64 ${hem} L-64 ${hem} C-69 -150 -66 -180 -56 -220 Z`} fill={C(cfg.dhoti)} />
			{!mono && <path d={`M30 -220 C46 -180 48 -150 44 ${hem} L64 ${hem} C69 -150 66 -180 56 -220 Z`} fill={cfg.dhotiShade} opacity={0.75} />}
			{!mono && <path d={`M-9 -218 L9 -218 L${cfg.short ? 14 : 19} ${hem} L${cfg.short ? -14 : -19} ${hem} Z`} fill={cfg.dhotiShade} />}
			{!mono && cfg.print && (cfg.short ? [-186, -158] : [-190, -158, -126, -100]).flatMap((y, r) => [-46, -30, 30, 46].map((x0) => {
				const x = x0 + (r % 2 ? 4 : -4) * Math.sign(x0);
				return <path key={`${x0}-${y}`} d={`M${x} ${y - 6} C${x + 4} ${y - 2} ${x + 4} ${y + 2} ${x} ${y + 4} C${x - 4} ${y + 2} ${x - 4} ${y - 2} ${x} ${y - 6} Z`} fill={cfg.print} />;
			}))}
			<path d={`M-66 ${hem - 18} L66 ${hem - 18} L64 ${hem} L-64 ${hem} Z`} fill={C(cfg.border)} />
			<path d={`M-66 ${hem - 20} L66 ${hem - 20}`} {...L(GOLD, 3)} />
			{!mono && Array.from({length: 13}, (_, i) => -60 + i * 10).map((x) => <circle key={x} cx={x} cy={hem - 9} r={2} fill={DOT} />)}

			</g>
			)}
			{/* seated: folded legs in the dhoti colour, border on the front edge, dot work, two feet */}
			{sitting && (
			<g>
				<path d="M-116 -70 L116 -70 C122 -70 124 -56 122 -40 C118 -14 96 -6 70 -4 L-70 -4 C-96 -6 -118 -14 -122 -40 C-124 -56 -122 -70 -116 -70 Z" fill={C(cfg.dhoti)} />
				{!mono && <path d="M-30 -68 C-14 -40 -14 -18 -26 -6 L-44 -6 C-54 -20 -52 -48 -30 -68 Z" fill={cfg.dhotiShade} opacity={0.75} />}
				{!mono && <path d="M30 -68 C14 -40 14 -18 26 -6 L44 -6 C54 -20 52 -48 30 -68 Z" fill={cfg.dhotiShade} opacity={0.75} />}
				<path d="M-122 -40 C-118 -14 -96 -6 -70 -4 L70 -4 C96 -6 118 -14 122 -40 L116 -40 C112 -22 94 -15 70 -14 L-70 -14 C-96 -15 -112 -22 -116 -40 Z" fill={C(cfg.border)} />
				{!mono && !modern && <path d="M-116 -42 C-112 -24 -94 -17 -70 -16 L70 -16 C94 -17 112 -24 116 -42" {...L(GOLD, 2.4)} />}
				{!mono && !modern && Array.from({length: 13}, (_, i) => -72 + i * 12).map((x) => <circle key={x} cx={x} cy={-9} r={2} fill={DOT} />)}
				<ellipse cx={-34} cy={-6} rx={20} ry={9} fill={C(cfg.skin)} />
				<ellipse cx={34} cy={-6} rx={20} ry={9} fill={C(cfg.skin)} />
			</g>
			)}
			{/* upper body: moves down for sit and bow (torso to head wear) */}
			<g transform={`translate(0 ${upY - rise}) translate(0 ${PIV}) scale(1 ${squash}) translate(0 ${-PIV})`}>
			{/* torso */}
			<path d={femaleTorso ? TORSO_F : 'M-66 -360 C-60 -376 -40 -384 -14 -386 L14 -386 C40 -384 60 -376 66 -360 C70 -330 60 -270 52 -224 L-52 -224 C-60 -270 -70 -330 -66 -360 Z'} fill={C(cfg.skin)} />
			{!mono && <path d="M36 -382 C58 -372 66 -350 66 -330 C64 -290 58 -252 52 -224 L34 -224 C42 -270 46 -330 36 -382 Z" fill={cfg.skinShade} opacity={0.8} />}
			{!mono && animal && <ellipse cx={-2} cy={-306} rx={34} ry={54} fill={mask} opacity={0.85} />}
			{!mono && !animal && cfg.upper !== 'kavach' && !kurta && (
				<g>
					<path d="M-32 -326 Q-17 -314 -3 -326" {...L(cfg.skinShade, 2.4)} />
					<path d="M3 -326 Q17 -314 32 -326" {...L(cfg.skinShade, 2.4)} />
					<circle cx={0} cy={-258} r={3} fill={cfg.skinShade} />
				</g>
			)}

			{kurta && (
				<g>
					<path d="M-66 -360 C-60 -376 -40 -384 -14 -386 L14 -386 C40 -384 60 -376 66 -360 C68 -330 62 -280 58 -214 L-58 -214 C-62 -280 -68 -330 -66 -360 Z" fill={C(cfg.upperCol!)} />
					{!mono && <path d="M30 -382 C52 -372 62 -350 64 -330 C62 -290 60 -250 58 -214 L40 -214 C46 -260 48 -320 30 -382 Z" fill={cfg.upperShade} opacity={0.8} />}
					{!mono && <path d="M-14 -386 L0 -352 L14 -386" {...L(cfg.upperShade!, 2.4)} />}
					{!mono && [-334, -306, -278, -250].map((y) => <circle key={y} cx={0} cy={y} r={2.2} fill={cfg.upperShade} />)}
				</g>
			)}

			{/* hair on the shoulders (humans) */}
			{!animal && cfg.crown !== 'crop' && ([-1, 1] as const).map((sx) => (
				<path key={sx} d={`M${46 * sx} -474 C${62 * sx} -444 ${64 * sx} -404 ${70 * sx} -364 C${56 * sx} -358 ${44 * sx} -368 ${40 * sx} -392 L${38 * sx} -470 Z`} fill={C(hair)} />
			))}

			{/* upper wear */}
			{cfg.upper === 'stole' && ([-1, 1] as const).map((sx) => (
				<g key={sx}>
					<path d={`M${60 * sx} -372 L${32 * sx} -386 C${28 * sx} -340 ${30 * sx} -292 ${34 * sx} -246 L${60 * sx} -250 C${58 * sx} -292 ${62 * sx} -340 ${60 * sx} -372 Z`} fill={C(sx === 1 ? cfg.upperShade ?? cfg.upperCol! : cfg.upperCol!)} />
					<path d={`M${36 * sx} -382 C${33 * sx} -340 ${35 * sx} -292 ${39 * sx} -250`} {...L(GOLD, 3)} />
					{!mono && Array.from({length: 9}, (_, i) => <circle key={i} cx={52 * sx} cy={-366 + i * 14} r={1.8} fill={DOT} />)}
				</g>
			))}
			{cfg.upper === 'kavach' && (
				<g>
					<path d="M-60 -372 C-40 -384 40 -384 60 -372 C64 -340 58 -296 50 -262 L-50 -262 C-58 -296 -64 -340 -60 -372 Z" fill={C(cfg.upperCol!)} />
					{!mono && <path d="M30 -380 C52 -374 60 -372 60 -372 C64 -340 58 -296 50 -262 L32 -262 C40 -296 42 -340 30 -380 Z" fill={cfg.upperShade} opacity={0.8} />}
					{!mono && [-352, -330, -308, -286].flatMap((y, r) => Array.from({length: 6}, (_, i) => -40 + i * 16 + (r % 2 ? 8 : 0)).filter((x) => Math.abs(x) < 48).map((x) => (
						<path key={`${x}-${y}`} d={`M${x - 8} ${y} Q${x} ${y + 12} ${x + 8} ${y}`} {...L(cfg.upperShade ?? GOLD_D, 2)} />
					)))}
					<path d="M-50 -262 L50 -262" {...L(GOLD, 5)} />
					<circle cx={0} cy={-322} r={11} fill={C(GOLD)} />
					<circle cx={0} cy={-322} r={5.5} fill={C(cfg.gem)} />
					{([-1, 1] as const).map((sx) => <path key={sx} d={`M${44 * sx} -384 C${66 * sx} -388 ${84 * sx} -372 ${84 * sx} -350 L${60 * sx} -352 Z`} fill={C(cfg.upperCol!)} stroke={C(GOLD)} strokeWidth={3} />)}
				</g>
			)}
			{saree && (
				<g>
					<path d={BLOUSE_F} fill={C(cfg.upperCol!)} />
					{!mono && <path d="M30 -382 C46 -372 54 -350 56 -330 C54 -300 52 -274 50 -252 L38 -252 C44 -290 46 -330 30 -382 Z" fill={cfg.upperShade} opacity={0.8} />}
					<path d="M-22 -386 Q0 -358 22 -386" {...L(GOLD, 3)} />
					{!mono && [-300, -278].map((y) => <circle key={y} cx={0} cy={y} r={2.2} fill={GOLD_L} />)}
					{/* pallu: the end of the saree, over the viewer-left shoulder and down the front */}
					<path d={PALLU_D} fill={C(cfg.dhoti)} />
					{!mono && <path d="M-50 -340 C-48 -300 -46 -262 -44 -226" {...L(cfg.dhotiShade, 3)} />}
					{!mono && [-52, -42, -32].map((x) => <path key={x} d={`M${x} -300 Q${x + 4} -262 ${x + 2} -224`} {...L(cfg.dhotiShade, 1.8)} />)}
					<path d="M-68 -334 C-64 -296 -58 -262 -56 -220" {...L(cfg.border, 5)} />
					<path d="M-62 -330 C-58 -296 -54 -262 -52 -224" {...L(GOLD, 1.8)} />
				</g>
			)}
			{cfg.hairStyle === 'braid' && (
				<g>
					<path d={BRAID_D} {...L(hair, 17)} />
					{!mono && <path d={BRAID_D} {...L('#3A2E38', 4)} transform="translate(-3 0)" opacity={0.6} />}
					{!mono && [[74, -372], [73, -344], [74, -316], [70, -288]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x - 9} ${y} Q${x} ${y + 4} ${x + 9} ${y - 1}`} {...L('#0E0A0C', 2)} />)}
					<circle cx={68} cy={-254} r={7} fill={C(GOLD)} />
					<circle cx={68} cy={-254} r={3} fill={C(cfg.gem)} />
				</g>
			)}
			{cfg.upper === 'thread' && <path d="M-40 -382 C-10 -330 26 -280 46 -232" {...L('#F7F1E3', 3)} />}
			{cfg.upper === 'garland' && (
				<g>
					<path d="M-40 -382 C-10 -330 26 -280 46 -232" {...L('#F7F1E3', 2.4)} />
					<path d="M-34 -380 C-40 -300 -20 -262 0 -258 C20 -262 40 -300 34 -380" {...L('#4F8F5A', 9)} />
					{!mono && Array.from({length: 11}, (_, i) => {
						const t = i / 10;
						const x = -34 + 68 * t + Math.sin(t * Math.PI) * 0;
						const y = -380 + Math.sin(t * Math.PI) * 122;
						const xx = x + (t < 0.5 ? -1 : 1) * Math.sin(t * Math.PI) * 4;
						return <circle key={i} cx={xx} cy={y} r={3.4} fill={i % 2 ? '#F2C94C' : '#F6EFE0'} />;
					})}
				</g>
			)}
			{cfg.upper === 'beads' && (
				<g>
					<path d="M-30 -380 Q0 -318 30 -380" {...L(GOLD_D, 2)} />
					{!mono && Array.from({length: 11}, (_, i) => {
						const t = i / 10;
						const x = -30 + 60 * t;
						const y = -380 + 62 * 2 * t * (1 - t) * 1.0 + 0;
						return <circle key={i} cx={x} cy={y} r={i === 5 ? 6 : 4} fill={i === 5 ? cfg.gem : i % 2 ? GOLD : GOLD_L} />;
					})}
				</g>
			)}
			{cfg.upper !== 'kavach' && cfg.upper !== 'beads' && !kurta && (
				<g>
					<path d="M-24 -382 Q0 -348 24 -382" {...L(GOLD, 5)} />
					<path d="M0 -368 C6 -360 6 -352 0 -346 C-6 -352 -6 -360 0 -368 Z" fill={C(cfg.gem)} stroke={C(GOLD)} strokeWidth={2} />
				</g>
			)}

			{/* waist band with a lotus buckle (modern: plain dark belt) */}
			{modern && <path d="M-56 -236 L56 -236 L57 -222 L-57 -222 Z" fill="#3A2A20" />}
			{!modern && <g>
			<path d="M-54 -238 L54 -238 L56 -216 L-56 -216 Z" fill={C(GOLD)} />
			{!mono && <path d="M-55 -221 L55 -221 L56 -216 L-56 -216 Z" fill={GOLD_D} />}
			{!mono && [-46, -38, -30, -22, 22, 30, 38, 46].map((x) => <circle key={x} cx={x} cy={-229} r={1.9} fill={GOLD_L} />)}
			{!mono && [0, 60, 120, 180, 240, 300].map((a) => (
				<ellipse key={a} cx={0} cy={-237} rx={4} ry={7} transform={`rotate(${a} 0 -228)`} fill={GOLD_L} stroke={GOLD_D} strokeWidth={1} />
			))}
			<circle cx={0} cy={-228} r={5} fill={C(cfg.gem)} />
			</g>}

			{/* arms, armlets, wrist bands, hands */}
			{kurta ? <>
				<Limb a={shL} b={mid(shL, elL)} wa={34} wb={32} fill={C(cfg.upperCol!)} shade={S(cfg.upperShade)} side={1} />
				<Limb a={mid(shL, elL)} b={elL} wa={26} wb={22} fill={C(cfg.skin)} shade={S(cfg.skinShade)} side={1} />
			</> : <>
				<Limb a={shL} b={elL} wa={28} wb={22} fill={C(cfg.skin)} shade={S(cfg.skinShade)} side={1} />
				<Limb a={elL} b={handL} wa={22} wb={16} fill={C(cfg.skin)} shade={S(cfg.skinShade)} side={1} />
			</>}
			{!kurta && <Band a={shL} b={elL} t={0.5} w={25} col={C(GOLD)} stone={S(cfg.gem)} />}
			{cfg.wrist && <Band a={elL} b={handL} t={0.84} w={16} col={C(cfg.wrist)} th={6} />}
			{!kurta && !cfg.wrist && <Band a={elL} b={handL} t={0.84} w={16} col={C(GOLD)} th={6} />}
			{hand(handL, elL)}
			{kurta ? <>
				<Limb a={shR} b={mid(shR, R.el)} wa={34} wb={32} fill={C(cfg.upperCol!)} shade={S(cfg.upperShade)} />
				<Limb a={mid(shR, R.el)} b={R.el} wa={26} wb={22} fill={C(cfg.skin)} shade={S(cfg.skinShade)} />
			</> : <>
				<Limb a={shR} b={R.el} wa={28} wb={22} fill={C(cfg.skin)} shade={S(cfg.skinShade)} />
			</>}
			<Limb a={R.el} b={R.hand} wa={22} wb={16} fill={C(cfg.skin)} shade={S(cfg.skinShade)} />
			{!kurta && <Band a={shR} b={R.el} t={0.5} w={25} col={C(GOLD)} stone={S(cfg.gem)} />}
			{!kurta && <Band a={R.el} b={R.hand} t={0.84} w={16} col={C(GOLD)} th={6} />}

			{/* mace: head on the ground, grip in the right hand */}
			{cfg.held === 'mace' && !sitting && (
				<g>
					<path d="M108 -262 L116 -52" {...L(GOLD_D, 9)} />
					<circle cx={108} cy={-268} r={8} fill={C(GOLD)} />
					<ellipse cx={117} cy={-32} rx={30} ry={32} fill={C(GOLD)} />
					{!mono && <path d="M132 -58 C150 -44 150 -18 132 -6 C140 -22 140 -42 132 -58 Z" fill={GOLD_D} />}
					{!mono && [-18, -6, 6, 18].map((k) => <path key={k} d={`M${117 + k} -62 Q${117 + k * 1.5} -32 ${117 + k} -2`} {...L(GOLD_D, 2)} />)}
					{!mono && <circle cx={117} cy={-32} r={6} fill={cfg.gem} />}
					<path d="M94 -58 L140 -58" {...L(GOLD_L, 5)} />
				</g>
			)}
			{hand(R.hand, R.el)}
			{cfg.bangles && (
				<g>
					{[0.3, 0.42, 0.54].map((t) => <Band key={`l${t}`} a={elL} b={handL} t={t} w={20} col={C(cfg.bangles!)} th={4} />)}
					{[0.3, 0.42, 0.54].map((t) => <Band key={`r${t}`} a={R.el} b={R.hand} t={t} w={20} col={C(cfg.bangles!)} th={4} />)}
				</g>
			)}

			{/* extra heads (Ravana): a fan of front faces beside the main head, outer ones smaller and lower */}
			{cfg.heads === 10 && [5, 4, 3, 2, 1].flatMap((i) => ([-1, 1] as const).filter((sx) => !(sx === 1 && i === 5)).map((sx) => {
				const k = 0.86 - i * 0.07;
				const cx = sx * [0, 62, 117, 167, 211, 249][i]; // gaps shrink with head size so the outer heads stay touching
				const cy = -452 + i * i * 3.4;
				const m = (i + (sx === 1 ? 1 : 0)) % 3;
				return (
					<g key={`${i}${sx}`} transform={`translate(${cx} ${cy}) rotate(${sx * i * 5}) scale(${k})`}>
						<ellipse cx={0} cy={6} rx={56} ry={62} fill={C(hair)} />
						<ellipse cx={0} cy={0} rx={48} ry={54} fill={C(cfg.skin)} />
						{!mono && <path d="M30 -46 C44 -34 48 -16 48 0 C48 20 42 38 30 48 C36 20 38 -16 30 -46 Z" fill={cfg.skinShade} opacity={0.7} />}
						{!mono && ([-1, 1] as const).map((e) => (
							<g key={e}>
								<ellipse cx={19 * e} cy={1} rx={8} ry={m === 1 ? 7 : 5.5} fill="#FBF6EA" />
								<circle cx={19 * e + (m === 2 ? -sx * 2.5 : 0)} cy={1} r={3.8} fill={INK} />
								<path d={m === 1 ? `M${30 * e} -18 Q${19 * e} -25 ${9 * e} -18` : `M${31 * e} -21 L${8 * e} -9`} {...L(hair, 4)} />
							</g>
						))}
						{!mono && <path d="M-24 24 Q-18 34 -8 30 Q0 24 8 30 Q18 34 24 24 Q20 40 6 36 Q0 32 -6 36 Q-20 40 -24 24 Z" fill={hair} />}
						{!mono && (m === 1 ? <ellipse cx={0} cy={44} rx={5} ry={5} fill={INK} /> : <path d="M-8 44 Q0 38 8 44" {...L(INK, 2.6)} />)}
						{[-1, 0, 1].map((j) => <path key={j} d={`M${j * 22 - 11} -44 L${j * 24} ${-88 + Math.abs(j) * 14} L${j * 22 + 11} -44 Z`} fill={C(j ? GOLD : GOLD_L)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.4} />)}
						<rect x={-50} y={-56} width={100} height={18} rx={6} fill={C(GOLD)} />
						<circle cx={0} cy={-47} r={5} fill={C(cfg.gem)} />
					</g>
				);
			}))}

			{/* neck */}
			<path d="M-15 -398 L15 -398 L15 -376 L-15 -376 Z" fill={C(cfg.skin)} />
			</g>

			{/* head: outside the torso fold (not squashed), moved by the fold + bow drop */}
			<g transform={`translate(0 ${upY + headDrop + headY - rise})`}>
			<g transform={hd ? `rotate(${hd} 0 -385)` : undefined}>
			{/* ears */}
			{cfg.head === 'human' && ([-1, 1] as const).map((sx) => (
				<g key={sx}>
					<ellipse cx={49 * sx} cy={-436} rx={7} ry={11} fill={C(cfg.skin)} />
					{!modern && <circle cx={50 * sx} cy={-420} r={5} fill={C(GOLD)} />}
					{!modern && <circle cx={50 * sx} cy={-410} r={3.4} fill={C(cfg.gem)} />}
				</g>
			))}
			{cfg.head === 'vanara' && ([-1, 1] as const).map((sx) => (
				<g key={sx}>
					<circle cx={54 * sx} cy={-442} r={15} fill={C(cfg.skin)} />
					{!mono && <circle cx={55 * sx} cy={-442} r={8} fill={mask} />}
					<path d={`M${44 * sx} -412 L${64 * sx} -404 L${46 * sx} -398 L${60 * sx} -388 L${40 * sx} -390 Z`} fill={C(cfg.skin)} />
				</g>
			))}
			{cfg.head === 'bear' && ([-1, 1] as const).map((sx) => (
				<g key={sx}>
					<circle cx={36 * sx} cy={-484} r={16} fill={C(cfg.skin)} />
					{!mono && <circle cx={36 * sx} cy={-484} r={8} fill={cfg.skinShade} />}
				</g>
			))}

			{/* head */}
			<path d={animal
				? 'M0 -494 C34 -494 54 -470 54 -440 C54 -408 34 -382 0 -380 C-34 -382 -54 -408 -54 -440 C-54 -470 -34 -494 0 -494 Z'
				: 'M0 -492 C30 -492 48 -470 48 -440 C48 -410 32 -384 0 -382 C-32 -384 -48 -410 -48 -440 C-48 -470 -30 -492 0 -492 Z'} fill={C(cfg.skin)} />
			{!mono && !animal && <path d="M30 -486 C44 -474 48 -456 48 -440 C48 -420 42 -402 30 -392 C36 -420 38 -456 30 -486 Z" fill={cfg.skinShade} opacity={0.7} />}
			{!mono && cfg.head === 'vanara' && (
				<g>
					<path d="M0 -476 C-22 -482 -38 -464 -36 -442 C-35 -426 -28 -418 -24 -414 C-30 -396 -16 -384 0 -384 C16 -384 30 -396 24 -414 C28 -418 35 -426 36 -442 C38 -464 22 -482 0 -476 Z" fill={mask} />
					<ellipse cx={0} cy={-404} rx={23} ry={16} fill="#F0D9B5" opacity={0.75} />
					<circle cx={-4} cy={-412} r={1.8} fill={INK} />
					<circle cx={4} cy={-412} r={1.8} fill={INK} />
				</g>
			)}
			{!mono && cfg.head === 'bear' && (
				<g>
					<ellipse cx={0} cy={-408} rx={22} ry={22} fill={mask} />
					<ellipse cx={0} cy={-421} rx={9} ry={6} fill={INK} />
					<path d="M0 -415 L0 -406" {...L(INK, 2)} />
				</g>
			)}

			{/* beard, moustache (humans) */}
			{!animal && cfg.beard === 'full' && <path d="M-44 -424 C-44 -390 -24 -364 0 -362 C24 -364 44 -390 44 -424 C34 -412 18 -410 0 -410 C-18 -410 -34 -412 -44 -424 Z" fill={C(cfg.beardCol ?? hair)} />}
			{!animal && cfg.beard === 'short' && <path d="M-40 -418 C-38 -392 -22 -376 0 -374 C22 -376 38 -392 40 -418 C30 -402 16 -396 0 -396 C-16 -396 -30 -402 -40 -418 Z" fill={C(cfg.beardCol ?? hair)} />}
			{!animal && cfg.moustache === 'curl' && <path d="M-24 -416 Q-18 -406 -8 -410 Q0 -416 8 -410 Q18 -406 24 -416 Q20 -400 6 -404 Q0 -408 -6 -404 Q-20 -400 -24 -416 Z" fill={C(hair)} />}
			{!animal && cfg.moustache === 'thick' && <path d="M-20 -412 Q-10 -420 0 -413 Q10 -420 20 -412 Q10 -404 0 -408 Q-10 -404 -20 -412 Z" fill={C(cfg.beardCol ?? hair)} />}

			{/* nose, mouth, eyes, brows */}
			{!animal && <path d="M0 -438 L-3 -423 Q1 -419 5 -423" {...L(cfg.skinShade, 2.4)} />}
			{(talk ?? 0) > 0 ? <ellipse cx={0} cy={my + 1} rx={4.6} ry={0.6 + 3.8 * Math.min(1, talk ?? 0)} fill={C(INK)} /> : mood === 'wonder' ? <ellipse cx={0} cy={my + 2} rx={5} ry={6} fill={C(INK)} /> : <path d={mouth} {...L(INK, 2.4)} />}
			{open ? (
				([-1, 1] as const).map((sx) => (
					<g key={sx}>
						<ellipse cx={19 * sx} cy={-439} rx={8} ry={mood === 'wonder' ? 7.5 : 5.5} fill={C('#FBF6EA')} />
						<circle cx={19 * sx} cy={-439} r={3.8} fill={C(INK)} />
						{mood !== 'wonder' && <path d={`M${11 * sx} -441 Q${19 * sx} -447 ${27 * sx} -441`} {...L(INK, 2.4)} />}
					</g>
				))
			) : mood === 'smile' ? (
				<>
					<path d="M-27 -437 Q-19 -445 -11 -437" {...L(INK, 2.8)} />
					<path d="M11 -437 Q19 -445 27 -437" {...L(INK, 2.8)} />
				</>
			) : (
				<>
					<path d="M-27 -440 Q-19 -433 -11 -440" {...L(INK, 2.8)} />
					<path d="M11 -440 Q19 -433 27 -440" {...L(INK, 2.8)} />
				</>
			)}
			<path d={brow[0]} {...L(browCol, animal ? 5 : 3.4)} />
			<path d={brow[1]} {...L(browCol, animal ? 5 : 3.4)} />

			{/* tilak */}
			{!mono && cfg.tilak === 'u' && (
				<g>
					<path d="M-6 -475 L-6 -459 Q0 -451 6 -459 L6 -475" {...L('#FBF6EA', 2.6)} />
					<path d="M0 -474 L0 -460" {...L('#C4472F', 2.6)} />
				</g>
			)}
			{!mono && cfg.tilak === 'dot' && <circle cx={0} cy={-464} r={4} fill="#C4472F" />}
			{!mono && cfg.tilak === 'tri' && [-470, -464, -458].map((y) => <path key={y} d={`M-12 ${y} L12 ${y}`} {...L('#F3EBDC', 2.2)} />)}

			{/* head wear */}
			{cfg.crown === 'crop' && (
				<g>
					<path d="M-50 -438 C-53 -478 -32 -500 0 -500 C32 -500 53 -478 50 -438 C46 -458 40 -470 30 -476 C18 -472 -18 -472 -30 -476 C-40 -470 -46 -458 -50 -438 Z" fill={C(hair)} />
					{!mono && <path d="M22 -496 C42 -486 50 -466 50 -438 C44 -466 36 -480 22 -496 Z" fill="#000" opacity={0.18} />}
				</g>
			)}
			{cfg.crown === 'parted' && (
				<g>
					<path d="M-50 -438 C-53 -478 -32 -500 0 -500 C32 -500 53 -478 50 -438 C46 -458 40 -470 30 -476 C18 -472 -18 -472 -30 -476 C-40 -470 -46 -458 -50 -438 Z" fill={C(hair)} />
					{!mono && <path d="M0 -499 L0 -478" {...L('#6A5244', 2.2)} />}
				</g>
			)}
			{cfg.crown === 'king' && (
				<g>
					{/* hair cap under the crown (same shape as crop) */}
					<path d="M-50 -438 C-53 -478 -32 -500 0 -500 C32 -500 53 -478 50 -438 C46 -458 40 -470 30 -476 C18 -472 -18 -472 -30 -476 C-40 -470 -46 -458 -50 -438 Z" fill={C(hair)} />
					{/* side lobes, centre lobe and a top gem: rounded arches, not steps */}
					<path d="M-38 -506 C-50 -526 -44 -546 -30 -556 C-20 -540 -18 -522 -22 -506 Z" fill={C(GOLD_L)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.4} />
					<path d="M38 -506 C50 -526 44 -546 30 -556 C20 -540 18 -522 22 -506 Z" fill={C(GOLD_L)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.4} />
					<path d="M-22 -506 C-26 -530 -18 -552 0 -568 C18 -552 26 -530 22 -506 Z" fill={C(GOLD)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.4} />
					{!mono && <circle cx={0} cy={-528} r={6} fill={cfg.gem} stroke={GOLD_L} strokeWidth={1.4} />}
					{!mono && <circle cx={-38} cy={-528} r={3.4} fill={cfg.gem} />}
					{!mono && <circle cx={38} cy={-528} r={3.4} fill={cfg.gem} />}
					{/* base band with a dot row */}
					<rect x={-48} y={-506} width={96} height={20} rx={6} fill={C(GOLD)} />
					{!mono && <rect x={-48} y={-492} width={96} height={5} rx={2.5} fill={GOLD_D} />}
					{!mono && [-36, -24, -12, 0, 12, 24, 36].map((x) => <circle key={x} cx={x} cy={-496} r={2.2} fill={x % 24 ? GOLD_L : cfg.gem} />)}
				</g>
			)}
			{cfg.crown === 'jata' && (
				<g>
					<path d="M-46 -470 C-48 -492 -28 -500 0 -500 C28 -500 48 -492 46 -470 C30 -482 -30 -482 -46 -470 Z" fill={C(hair)} />
					<ellipse cx={0} cy={-520} rx={27} ry={24} fill={C(hair)} />
					<ellipse cx={0} cy={-548} rx={15} ry={13} fill={C(hair)} />
					{!mono && [-12, 0, 12].map((x) => <path key={x} d={`M${x} -540 Q${x * 1.5} -520 ${x * 1.2} -500`} {...L('#5A4A40', 1.8)} />)}
					<path d="M-25 -504 Q0 -496 25 -504" {...L(GOLD, 5)} />
					{!mono && [-16, -8, 0, 8, 16].map((x) => <circle key={x} cx={x} cy={-501 - Math.abs(x) * 0.12} r={2.6} fill={x === 0 ? cfg.gem : '#7A5236'} />)}
				</g>
			)}
			{cfg.crown === 'flare' && (
				<g>
					{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => {
						const a = (i * 17 * Math.PI) / 180;
						const len = 96 - Math.abs(i) * 7;
						const tip: P = [Math.sin(a) * len, -486 - Math.cos(a) * len];
						const n: P = [Math.cos(a) * 9, Math.sin(a) * 9];
						return (
							<g key={i}>
								<path d={`M${-n[0] + Math.sin(a) * 6} ${-486 - n[1]} L${tip[0]} ${tip[1]} L${n[0] + Math.sin(a) * 6} ${-486 + n[1]} Z`} fill={C(i % 2 ? GOLD_L : GOLD)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.2} />
								{!mono && <circle cx={Math.sin(a) * len * 0.62} cy={-486 - Math.cos(a) * len * 0.62} r={2.6} fill={cfg.gem} />}
							</g>
						);
					})}
					<path d="M-34 -488 C-36 -520 -18 -538 0 -542 C18 -538 36 -520 34 -488 Z" fill={C(cfg.crownCol ?? GOLD)} />
					{!mono && <path d="M0 -530 C7 -520 7 -510 0 -502 C-7 -510 -7 -520 0 -530 Z" fill={cfg.gem} stroke={GOLD_L} strokeWidth={1.6} />}
					<rect x={-50} y={-496} width={100} height={20} rx={5} fill={C(GOLD)} />
					{!mono && <rect x={-50} y={-481} width={100} height={5} rx={2.5} fill={GOLD_D} />}
					{!mono && [-38, -26, -14, 14, 26, 38].map((x) => <circle key={x} cx={x} cy={-487} r={2.6} fill={x % 4 ? cfg.gem : GOLD_L} />)}
				</g>
			)}
			{cfg.crown === 'spike' && (
				<g>
					{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 19 - 10} -490 L${i * 21} ${-546 + Math.abs(i) * 12} L${i * 19 + 10} -490 Z`} fill={C(i % 2 ? GOLD : GOLD_L)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.2} />)}
					<rect x={-52} y={-498} width={104} height={20} rx={6} fill={C(GOLD)} />
					{!mono && <rect x={-52} y={-483} width={104} height={5} rx={2.5} fill={GOLD_D} />}
					{!mono && [-34, -17, 17, 34].map((x) => <circle key={x} cx={x} cy={-489} r={2.4} fill={GOLD_L} />)}
					<circle cx={0} cy={-489} r={5} fill={C(cfg.gem)} />
				</g>
			)}
			{cfg.crown === 'circlet' && (
				<g>
					<path d="M-12 -494 Q-14 -516 0 -530 Q14 -516 12 -494 Z" fill={C(GOLD_L)} stroke={mono ? 'none' : GOLD_D} strokeWidth={1.4} />
					<rect x={-52} y={-496} width={104} height={15} rx={6} fill={C(GOLD)} />
					{!mono && [-36, -24, 24, 36].map((x) => <circle key={x} cx={x} cy={-488.5} r={2.2} fill={GOLD_L} />)}
					<circle cx={0} cy={-500} r={5} fill={C(cfg.gem)} />
				</g>
			)}
			{cfg.crown === 'band' && (
				<g>
					<rect x={-53} y={-492} width={106} height={14} rx={5} fill={C(cfg.crownCol ?? '#8E3B2C')} />
					{!mono && [-36, -18, 0, 18, 36].map((x) => <circle key={x} cx={x} cy={-485} r={2} fill={DOT} />)}
					<path d="M52 -486 L74 -476 L60 -470 L72 -458" {...L(cfg.crownCol ?? '#8E3B2C', 6)} />
				</g>
			)}
			{cfg.crown === 'turban' && (
				<g>
					<path d="M-52 -470 C-60 -516 -34 -546 0 -546 C34 -546 60 -516 52 -470 C30 -484 -30 -484 -52 -470 Z" fill={C(cfg.crownCol!)} />
					{!mono && <path d="M20 -542 C46 -532 58 -504 52 -470 C44 -476 36 -479 28 -481 C36 -504 32 -526 20 -542 Z" fill={cfg.crownShade} opacity={0.8} />}
					{!mono && [-30, -10, 12].map((x) => <path key={x} d={`M${x - 16} -482 Q${x} -520 ${x + 26} -536`} {...L(cfg.crownShade ?? INK, 2.2)} />)}
					<path d="M0 -500 C6 -492 6 -486 0 -480 C-6 -486 -6 -492 0 -500 Z" fill={C(cfg.gem)} stroke={C(GOLD)} strokeWidth={2} />
				</g>
			)}
			{cfg.crown === 'helm' && (
				<g>
					<path d="M-8 -548 C-4 -572 12 -586 34 -584 C22 -574 16 -562 12 -546 Z" fill={C(cfg.gem)} />
					<path d="M-50 -470 C-56 -520 -30 -550 0 -552 C30 -550 56 -520 50 -470 C30 -482 -30 -482 -50 -470 Z" fill={C(cfg.crownCol!)} />
					{!mono && <path d="M18 -548 C44 -536 56 -508 50 -470 C42 -475 36 -478 28 -480 C36 -504 32 -530 18 -548 Z" fill={cfg.crownShade} opacity={0.8} />}
					<path d="M-51 -474 C-30 -486 30 -486 51 -474" {...L(GOLD, 6)} />
					<path d="M0 -550 L0 -484" {...L(GOLD, 4)} />
					{!mono && [-30, -15, 15, 30].map((x) => <circle key={x} cx={x} cy={-481 - (30 - Math.abs(x)) * 0.1} r={2} fill={DOT} />)}
				</g>
			)}
		</g>
			</g>
		</g>
	);
};

// ---- cast presets -------------------------------------------------------------------------------------------
const cream = {dhoti: '#F1E8D2', dhotiShade: '#D9CDB1'};
export const V2_CAST: Record<string, {label: string; note: string; cfg: V2Cfg; pose?: V2Pose; mood?: V2Mood}> = {
	rama: {label: 'RAMA', note: 'blue skin, jata, vanamala, bow', mood: 'smile',
		cfg: {skin: '#5B9FB8', skinShade: '#3F7F99', head: 'human', hair: '#2A2230', tilak: 'u', crown: 'jata', gem: '#C4472F', upper: 'garland', dhoti: '#F2C94C', dhotiShade: '#D9A93A', border: '#C4472F', print: '#C4472F', held: 'bow', quiver: true, sy: 1.03}},
	lakshmana: {label: 'LAKSHMANA', note: 'fair, jata, blue dhoti, bow', mood: 'firm',
		cfg: {skin: '#E0B88A', skinShade: '#BF946A', head: 'human', hair: '#2A2230', tilak: 'u', crown: 'jata', gem: '#2F6FA8', upper: 'thread', dhoti: '#3F6FA6', dhotiShade: '#2F5686', border: '#E6BA4A', print: '#F4DC8C', held: 'bow', quiver: true}},
	hanuman: {label: 'HANUMAN', note: 'tan fur, red cloth, mace', mood: 'smile',
		cfg: {skin: '#C98A4B', skinShade: '#A66D36', mask: '#EBC89A', head: 'vanara', crown: 'circlet', gem: '#C4472F', upper: 'beads', dhoti: '#C4472F', dhotiShade: '#9E3524', border: '#E6BA4A', short: true, held: 'mace', tail: true, sx: 1.08}},
	sugriva: {label: 'SUGRIVA', note: 'vanara king, spike crown', mood: 'firm',
		cfg: {skin: '#B27C48', skinShade: '#8F5F33', mask: '#DDB98A', head: 'vanara', crown: 'spike', gem: '#2F8F6B', upper: 'beads', dhoti: '#E08A2E', dhotiShade: '#BE6E1E', border: '#8E3B2C', print: '#F4DC8C', short: true, tail: true, sx: 1.1}},
	angada: {label: 'ANGADA', note: 'young prince, purple cloth', mood: 'calm', pose: 'chest',
		cfg: {skin: '#C4915A', skinShade: '#A27240', mask: '#EBCFA6', head: 'vanara', crown: 'circlet', gem: '#7A4FA3', upper: 'beads', dhoti: '#7A4FA3', dhotiShade: '#5E3A82', border: '#E6BA4A', short: true, tail: true, sx: 0.96, sy: 0.95}},
	jambavan: {label: 'JAMBAVAN', note: 'old bear king, grey muzzle', mood: 'grave',
		cfg: {skin: '#5A4334', skinShade: '#433024', mask: '#C9B8A2', head: 'bear', crown: 'circlet', gem: '#2F6FA8', upper: 'beads', dhoti: '#8E3B2C', dhotiShade: '#6E2C20', border: '#E6BA4A', short: true, sx: 1.2}},
	sharabha: {label: 'SHARABHA', note: 'grey fur, green cloth, headband', mood: 'angry', pose: 'point',
		cfg: {skin: '#9A8F84', skinShade: '#786E64', mask: '#D9CFC2', head: 'vanara', crown: 'band', crownCol: '#3A7A4A', gem: '#E6BA4A', upper: 'beads', dhoti: '#3A7A4A', dhotiShade: '#2B5E38', border: '#E6BA4A', short: true, tail: true}},
	mainda: {label: 'MAINDA', note: 'dark fur, heavy, ochre cloth', mood: 'wonder',
		cfg: {skin: '#7A5234', skinShade: '#5C3B24', mask: '#D2A878', head: 'vanara', crown: 'band', crownCol: '#B8862E', gem: '#C4472F', upper: 'none', dhoti: '#B98A3A', dhotiShade: '#96702C', border: '#5C3B24', short: true, tail: true, sx: 1.16, sy: 0.97}},
	ravana: {label: 'RAVANA', note: 'ten heads, kavach, plum', mood: 'angry', pose: 'point',
		cfg: {skin: '#9C6A48', skinShade: '#7B4F33', head: 'human', hair: '#1E1820', moustache: 'curl', tilak: 'tri', crown: 'flare', crownCol: '#E6BA4A', gem: '#B3322A', upper: 'kavach', upperCol: '#D9A93A', upperShade: '#A87A24', heads: 10, dhoti: '#5B2A52', dhotiShade: '#43203D', border: '#B3322A', print: '#E6BA4A', sx: 1.14, sy: 1.08}},
	indrajit: {label: 'INDRAJIT', note: 'steel helm, dark kavach, bow', mood: 'firm',
		cfg: {skin: '#A87650', skinShade: '#86593A', head: 'human', hair: '#1E1820', moustache: 'thick', tilak: 'tri', crown: 'helm', crownCol: '#59606E', crownShade: '#3E4450', gem: '#B3322A', upper: 'kavach', upperCol: '#4A4F5C', upperShade: '#2F333D', dhoti: '#7A2E2A', dhotiShade: '#5C211E', border: '#E6BA4A', held: 'bow', quiver: true}},
	sita: {label: 'SITA (QUEEN IN EXILE)', note: 'saffron saree, maroon blouse, braid, bindi, bangles, parted hair', mood: 'grave', pose: 'stand',
		cfg: {skin: '#E2B07E', skinShade: '#C48E5C', head: 'human', hair: '#17111A', tilak: 'dot', crown: 'parted', gem: '#E6BA4A', upper: 'saree', upperCol: '#8E3B2C', upperShade: '#6E2C20', body: 'f', lower: 'saree', hairStyle: 'braid', bangles: '#B8402A', dhoti: '#F2B544', dhotiShade: '#D9962E', border: '#B8402A', print: '#FFE7A0'}},
	ramaKing: {label: 'RAMA (KING)', note: 'v2 Rama face, own royal crown, richer yellow dhoti, garland', mood: 'calm', pose: 'stand',
		cfg: {skin: '#5B9FB8', skinShade: '#3F7F99', head: 'human', hair: '#2A2230', tilak: 'u', crown: 'king', gem: '#C4472F', upper: 'garland', dhoti: '#F7B500', dhotiShade: '#D98E00', border: '#C4472F', print: '#FFE27A', held: 'bow', quiver: true, sy: 1.03}},
	youth: {label: 'YOUTH (YOUNG DINER)', note: 'modern kurta, trousers, short hair, clean shave', mood: 'grave', pose: 'stand',
		cfg: {skin: '#C8915E', skinShade: '#A8744A', head: 'human', hair: '#1E1A1C', crown: 'crop', gem: '#B8402A', upper: 'kurta', upperCol: '#5E9A8E', upperShade: '#466F66', wrist: '#B8402A', lower: 'trousers', dhoti: '#3B4A5A', dhotiShade: '#2B3644', border: '#2B3644'}},
	comp1: {label: 'COMPANION 1 (ANALA)', note: 'maroon turban, moustache', mood: 'calm', pose: 'namaste',
		cfg: {skin: '#B58256', skinShade: '#93643E', head: 'human', moustache: 'curl', tilak: 'u', crown: 'turban', crownCol: '#8E3B2C', crownShade: '#6E2C20', gem: '#E6BA4A', upper: 'stole', upperCol: '#8E3B2C', upperShade: '#6E2C20', ...cream, border: '#8E3B2C'}},
	comp2: {label: 'COMPANION 2 (PANASA)', note: 'ochre turban, short beard', mood: 'grave',
		cfg: {skin: '#C69566', skinShade: '#A4764A', head: 'human', beard: 'short', tilak: 'u', crown: 'turban', crownCol: '#C9912E', crownShade: '#A27220', gem: '#2F8F6B', upper: 'thread', ...cream, border: '#C9912E', print: '#C9912E', sx: 1.06}},
	comp3: {label: 'COMPANION 3 (SAMPATI)', note: 'teal turban, mace', mood: 'firm',
		cfg: {skin: '#A9744B', skinShade: '#875835', head: 'human', moustache: 'thick', tilak: 'u', crown: 'turban', crownCol: '#2F7F86', crownShade: '#225F66', gem: '#E6BA4A', upper: 'stole', upperCol: '#2F7F86', upperShade: '#225F66', ...cream, border: '#2F7F86', held: 'mace'}},
	comp4: {label: 'COMPANION 4 (PRAMATI)', note: 'grey turban, grey beard, elder', mood: 'smile', pose: 'chest',
		cfg: {skin: '#BE8C5E', skinShade: '#9B6D44', head: 'human', beard: 'full', beardCol: '#CFC9BE', moustache: 'thick', tilak: 'u', crown: 'turban', crownCol: '#8C8FA0', crownShade: '#6B6E80', gem: '#C4472F', upper: 'thread', ...cream, border: '#6B6E80', sy: 0.96}},
};

export const V2_SHEETS: Record<string, string[]> = {
	a: ['rama', 'lakshmana', 'hanuman', 'sugriva', 'angada', 'jambavan', 'sharabha', 'mainda'],
	b: ['ravana', 'indrajit', 'comp1', 'comp2', 'comp3', 'comp4'],
};

export const V2CastSheet: React.FC<{sheet?: string}> = ({sheet = 'a'}) => {
	const ids = V2_SHEETS[sheet] ?? V2_SHEETS.a;
	const cols = ids.length > 6 ? 4 : 3;
	const cw = 2400 / cols;
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="v2SheetBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#2B2540" />
					<stop offset="0.6" stopColor="#4B3148" />
					<stop offset="1" stopColor="#6A3E3A" />
				</linearGradient>
				<radialGradient id="v2Glow" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0" stopColor="#FFD98A" stopOpacity={0.42} />
					<stop offset="1" stopColor="#F2A65A" stopOpacity={0} />
				</radialGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#v2SheetBg)" />
			{ids.map((id, i) => {
				const c = V2_CAST[id];
				const x = cw * (i % cols) + cw / 2;
				const y = 610 + 690 * Math.floor(i / cols);
				return (
					<g key={id}>
						<ellipse cx={x} cy={y - 280} rx={250} ry={330} fill="url(#v2Glow)" />
						<g transform={`translate(${x} ${y}) scale(0.9)`}>
							<V2Figure cfg={c.cfg} pose={c.pose} mood={c.mood} />
						</g>
						<text x={x} y={y + 44} fill="#FFE2A6" fontSize={30} fontWeight={700} textAnchor="middle" fontFamily="sans-serif">{c.label}</text>
						<text x={x} y={y + 76} fill="#D9C8D8" fontSize={22} textAnchor="middle" fontFamily="sans-serif">{c.note} · {c.mood ?? 'calm'}</text>
					</g>
				);
			})}
		</svg>
	);
};
