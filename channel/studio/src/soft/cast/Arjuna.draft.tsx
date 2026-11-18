import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// ARJUNA, sketch-based draft (2026-11-16). Third Pandava, archer of the Gandiva, Krishna's friend, listener of the Gita.
// Copies the bible sketch layout (scratchpad bible-media/35-arjuna.png): sketch units 800 x 960, feet at about y 884.
// Owner rules: dusky lean body; kirita crown seated on the forehead (no gap, no float); silver-white engraved kavach
// over white and deep blue silk; gold armlets; quiver of arrows on the back; tall Gandiva bow; Hanuman flag (kapidhvaj)
// on the chariot pole; each arm and leg is ONE smooth outline (no ring joints, no segments); Kurukshetra dusk, dust, flags.
// Flat soft look, no outline by default, no cinematic suffix. Own file. Uses only Cap, Shp, pd, ell, rr from Mannequin.tsx.
// Karna.draft.tsx is a style reference only: its multi-shape arm is NOT copied.

const BASE = {
	skin: '#7A4A2B', skinDk: '#552F19', skinLt: '#9C6440', ink: '#24160E',
	eyeW: '#F3EEE2', iris: '#1A110B', mouth: '#4E2418', brow: '#17100B', hair: '#0F0A07',
	ruby: '#C8312B', gem: '#2E6FD6',
	gold: '#F2C14E', goldDk: '#B8801E', goldLt: '#FFE38A',
	silver: '#E3E8EF', silverDk: '#A2ACBC', silverLt: '#FBFCFE', engrave: '#6F7B90',
	white: '#F6F7F9', whiteDk: '#C9CFDA', blue: '#1E3C7C', blueDk: '#122652', blueLt: '#3C62AE',
	leather: '#5A3A22', leatherDk: '#38220F', fletchW: '#F7F3E8', fletchR: '#B8302A', shaft: '#D8B77C',
	wood: '#8E5C2A', woodDk: '#5C3A18', woodLt: '#C98F45', string: '#EFE8D2',
};
export type ArjunaPal = Record<keyof typeof BASE, string>;
export const ARJ: ArjunaPal = BASE;
export const monoArj = (c: string): ArjunaPal => Object.keys(BASE).reduce((o, k) => ({...o, [k]: c}), {} as ArjunaPal);

export const ARJ_NO: MannSt = {ol: 0, ink: ARJ.ink};
export const ARJ_OUT: MannSt = {ol: 4, ink: ARJ.ink};
const NO = ARJ_NO;
const MIRROR = 'matrix(-1 0 0 1 800 0)'; // mirror across the centre line x = 400

// Smooth centre line through points (Catmull-Rom), `per` samples per span.
const spline = (P: V2[], per: number): V2[] => {
	const at = (i: number): V2 => P[Math.min(P.length - 1, Math.max(0, i))];
	const out: V2[] = [];
	for (let i = 0; i < P.length - 1; i++) {
		const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
		for (let k = 0; k < per; k++) {
			const t = k / per, t2 = t * t, t3 = t2 * t;
			const f = (a: number, b: number, c: number, d: number) =>
				0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
			out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
		}
	}
	out.push(P[P.length - 1]);
	return out;
};

// Half-width per sample. keys = [fraction along the line, half-width], linear between keys.
const radii = (n: number, keys: [number, number][]): number[] =>
	Array.from({length: n}, (_, i) => {
		const s = i / (n - 1);
		let k = 0;
		while (k < keys.length - 2 && s > keys[k + 1][0]) k++;
		const [s0, r0] = keys[k], [s1, r1] = keys[k + 1];
		const u = Math.min(1, Math.max(0, (s - s0) / Math.max(s1 - s0, 1e-6)));
		return r0 + (r1 - r0) * u;
	});

// A limb: centre line, unit normal and half-width per sample.
type Limb = {P: V2[]; N: V2[]; R: number[]};
const limb = (P: V2[], R: number[]): Limb => {
	const n = P.length;
	const N = P.map((_, i): V2 => {
		const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
		const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
		return [-dy / L, dx / L];
	});
	return {P, N, R};
};

// ONE closed outline around the whole limb: left side, round tip, right side back, round root.
const limbD = ({P, N, R}: Limb): string => {
	const n = P.length;
	const tan = (i: number): V2 => {
		const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
		const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
		return [dx / L, dy / L];
	};
	const pts: V2[] = P.map((p, i): V2 => [p[0] + N[i][0] * R[i], p[1] + N[i][1] * R[i]]);
	const t1 = tan(n - 1);
	for (let k = 1; k < 8; k++) {
		const th = (Math.PI * k) / 8, c = Math.cos(th), s = Math.sin(th);
		pts.push([P[n - 1][0] + R[n - 1] * (c * N[n - 1][0] + s * t1[0]), P[n - 1][1] + R[n - 1] * (c * N[n - 1][1] + s * t1[1])]);
	}
	for (let i = n - 1; i >= 0; i--) pts.push([P[i][0] - N[i][0] * R[i], P[i][1] - N[i][1] * R[i]]);
	const t0 = tan(0);
	for (let k = 1; k < 8; k++) {
		const th = (Math.PI * k) / 8, c = Math.cos(th), s = Math.sin(th);
		pts.push([P[0][0] - R[0] * (c * N[0][0] + s * t0[0]), P[0][1] - R[0] * (c * N[0][1] + s * t0[1])]);
	}
	return pd(pts) + ' Z';
};

// Flat band across a limb at sample i (armlet, kada). No outline.
const bandD = (L: Limb, i: number, w: number, grow = 3): string => {
	const p = L.P[i], n = L.N[i], t: V2 = [n[1], -n[0]], r = L.R[i] + grow, h = w / 2;
	const q = (s: number, u: number): V2 => [p[0] + n[0] * s + t[0] * u, p[1] + n[1] * s + t[1] * u];
	return pd([q(-r, -h), q(r, -h), q(r, h), q(-r, h)]) + ' Z';
};

// Soft shadow strip along one side of a limb (inside the same outline, no outline of its own).
const shade = (L: Limb, side: number): Limb =>
	limb(
		L.P.map((p, i): V2 => [p[0] + L.N[i][0] * L.R[i] * 0.55 * side, p[1] + L.N[i][1] * L.R[i] * 0.55 * side]),
		L.R.map((r) => r * 0.42),
	);

const dots = (y: number, xs: number[], r: number, c: string) =>
	xs.map((x) => <circle key={`${y}_${x}`} cx={x} cy={y} r={r} fill={c} />);

// ---------- ARMS: one centre line per arm (shoulder, elbow, wrist, hand), one outline ----------
const ARM_KEYS: [number, number][] = [[0, 19], [0.15, 18], [0.33, 11.5], [0.5, 10.5], [0.66, 9], [0.84, 11.5], [1, 9]];
const armLine = (SH: V2, EL: V2, WR: V2, HT: V2): Limb => {
	const P = spline([SH, EL, WR, HT], 12);
	return limb(P, radii(P.length, ARM_KEYS));
};
const Arm: React.FC<{L: Limb; side: number; pal: ArjunaPal; st: MannSt}> = ({L, side, pal, st}) => {
	const n = L.P.length;
	return (
		<g>
			<Shp d={limbD(L)} c={pal.skin} st={st} />
			<g opacity={0.35}><Shp d={limbD(shade(L, side))} c={pal.skinDk} st={NO} /></g>
			<Shp d={bandD(L, Math.round(0.2 * (n - 1)), 6)} c={pal.gold} st={NO} />
			<Shp d={bandD(L, Math.round(0.62 * (n - 1)), 5, 2)} c={pal.gold} st={NO} />
		</g>
	);
};
// Bow arm (viewer left): elbow out, hand on the Gandiva grip.
const ARM_BOW = armLine([336, 420], [262, 452], [172, 478], [151, 484]);
// Quiver arm (viewer right): elbow out, hand up at the quiver for an arrow.
const ARM_QUIV = armLine([464, 420], [548, 440], [494, 366], [482, 350]);

// ---------- GANDIVA: tall bow, tapered limbs, gold tips and grip ----------
const BOW_T: V2 = [246, 96], BOW_B: V2 = [246, 872], BOW_C: V2 = [40, 484];
const bowLine = (): Limb => {
	const P: V2[] = Array.from({length: 61}, (_, i): V2 => {
		const t = i / 60, u = 1 - t;
		return [u * u * BOW_T[0] + 2 * u * t * BOW_C[0] + t * t * BOW_B[0], u * u * BOW_T[1] + 2 * u * t * BOW_C[1] + t * t * BOW_B[1]];
	});
	return limb(P, P.map((_, i) => 3.5 + 7.5 * Math.pow(Math.sin(Math.PI * (i / 60)), 0.9)));
};
const Bow: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => {
	const L = bowLine();
	const at = (f: number): V2 => L.P[Math.round(f * (L.P.length - 1))];
	return (
		<g>
			<Shp d={limbD(L)} c={pal.wood} st={st} />
			<g opacity={0.6}><Shp d={limbD(shade(L, 1))} c={pal.woodLt} st={NO} /></g>
			<Shp d={bandD(L, 30, 10, 2)} c={pal.gold} st={NO} />
			{[0.2, 0.36, 0.64, 0.8].map((f) => <circle key={f} cx={at(f)[0]} cy={at(f)[1]} r={2.2} fill={pal.goldDk} />)}
			<circle cx={BOW_T[0]} cy={BOW_T[1]} r={6.5} fill={pal.goldLt} />
			<circle cx={BOW_B[0]} cy={BOW_B[1]} r={6.5} fill={pal.goldLt} />
		</g>
	);
};

// ---------- QUIVER on the back, arrows above the right shoulder ----------
const QUIV = spline([[486, 432], [504, 330], [524, 240]], 8);
const ARROWS: [V2, V2][] = [[[508, 254], [482, 136]], [[517, 248], [500, 116]], [[526, 248], [530, 110]], [[534, 254], [556, 132]]];
const Quiver: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => {
	const L = limb(QUIV, radii(QUIV.length, [[0, 18], [1, 16]]));
	return (
		<g>
			<Shp d={limbD(L)} c={pal.leather} st={st} />
			<g opacity={0.5}><Shp d={limbD(shade(L, 1))} c={pal.leatherDk} st={NO} /></g>
			<Shp d={bandD(L, L.P.length - 3, 7, 1)} c={pal.gold} st={NO} />
			{ARROWS.map(([b, t], i) => {
				const dx = t[0] - b[0], dy = t[1] - b[1], len = Math.hypot(dx, dy);
				const d: V2 = [dx / len, dy / len], n: V2 = [-d[1], d[0]];
				const q: V2 = [b[0] + dx * 0.22, b[1] + dy * 0.22];
				const feather = pd([
					[q[0] + n[0] * 7 - d[0] * 12, q[1] + n[1] * 7 - d[1] * 12],
					[q[0] + d[0] * 3, q[1] + d[1] * 3],
					[q[0] - n[0] * 7 - d[0] * 12, q[1] - n[1] * 7 - d[1] * 12],
				]) + ' Z';
				const head = pd([
					[t[0] + d[0] * 10, t[1] + d[1] * 10],
					[t[0] + n[0] * 4.5, t[1] + n[1] * 4.5],
					[t[0] - n[0] * 4.5, t[1] - n[1] * 4.5],
				]) + ' Z';
				return (
					<g key={i}>
						<path d={`M${b[0]} ${b[1]} L${t[0]} ${t[1]}`} stroke={pal.shaft} strokeWidth={3} strokeLinecap="round" />
						<Shp d={feather} c={i % 2 ? pal.fletchR : pal.fletchW} st={NO} />
						<Shp d={head} c={pal.silver} st={NO} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- LEGS: lean, one outline each, foot is the end of the same line ----------
const LEG_P = spline([[374, 596], [366, 712], [360, 796], [356, 850], [340, 870], [322, 874]], 10);
const Leg: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => {
	const L = limb(LEG_P, radii(LEG_P.length, [[0, 19], [0.3, 16], [0.55, 13], [0.72, 11.5], [0.86, 11.5], [1, 10.5]]));
	return (
		<g>
			<Shp d={limbD(L)} c={pal.skin} st={st} />
			<g opacity={0.3}><Shp d={limbD(shade(L, -1))} c={pal.skinDk} st={NO} /></g>
		</g>
	);
};

// ---------- DHOTI (white, blue hem) and blue kamarband ----------
const Dhoti: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d="M330 598 Q400 612 470 598 Q486 690 490 790 Q446 806 412 786 Q400 776 388 786 Q354 806 310 790 Q314 690 330 598 Z" c={pal.white} st={st} />
		<path d="M356 612 Q346 700 352 790 M384 614 Q378 700 384 784 M416 614 Q422 700 416 784 M444 612 Q454 700 448 790" stroke={pal.whiteDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d="M312 790 Q354 808 388 786 M412 786 Q446 808 488 790" stroke={pal.blue} strokeWidth={10} fill="none" strokeLinecap="round" />
		<Shp d={rr(326, 594, 148, 22, 10)} c={pal.blue} st={st} />
		<path d="M332 605 L468 605" stroke={pal.gold} strokeWidth={2} fill="none" />
		<path d="M456 616 Q462 640 458 660" stroke={pal.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
		<circle cx={458} cy={664} r={5} fill={pal.gold} />
	</g>
);

// ---------- KAVACH: silver-white, engraved, organic chest shape ----------
const KAV = 'M364 392 Q400 408 436 392 Q462 390 474 410 Q482 468 478 528 Q474 584 466 620 Q400 634 334 620 Q326 584 322 528 Q318 468 326 410 Q338 390 364 392 Z';
const KAV_SHADE = 'M452 424 Q470 470 466 530 Q462 580 458 614 Q478 580 480 528 Q482 468 470 412 Z';
const Kavach: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={KAV} c={pal.silver} st={st} />
		<Shp d={KAV_SHADE} c={pal.silverDk} st={NO} />
		<path d="M356 430 Q344 470 348 520" stroke={pal.silverLt} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
		<path d="M334 620 Q400 634 466 620" stroke={pal.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M400 418 Q392 500 400 560 Q404 596 400 618" stroke={pal.engrave} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
		<path d="M344 506 Q400 526 456 506 M338 536 Q400 558 462 536 M340 568 Q400 586 460 568" stroke={pal.engrave} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />
		<path d="M360 452 Q370 436 384 448 Q372 456 366 470 M440 452 Q430 436 416 448 Q428 456 434 470" stroke={pal.engrave} strokeWidth={2.2} fill="none" strokeLinecap="round" />
		{dots(470, [350, 364, 378, 422, 436, 450], 2.2, pal.engrave)}
		{dots(550, [352, 368, 384, 416, 432, 448], 2, pal.engrave)}
		<circle cx={400} cy={486} r={8} fill={pal.gem} />
		<circle cx={398} cy={483} r={2.4} fill={pal.silverLt} />
	</g>
);

// Blue uttariya (sash) across the chest, from under the left pauldron to the hip.
const SASH = spline([[350, 402], [406, 506], [462, 606]], 10);
const Sash: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => (
	<Shp d={limbD(limb(SASH, SASH.map(() => 8)))} c={pal.blue} st={st} />
);

// Silver pauldron (left; right is the mirror).
const PAUL = 'M318 436 Q306 398 338 386 Q370 382 376 420 Q374 452 348 462 Q324 466 318 436 Z';
const Pauldron: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={PAUL} c={pal.silver} st={st} />
		<path d="M330 414 Q344 404 360 410 M326 432 Q342 424 358 432 M322 444 Q340 438 356 446" stroke={pal.engrave} strokeWidth={2.4} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- HEAD ----------
const FaceHalf: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(350, 312, 7, 11)} c={pal.skin} st={st} />
		<path d="M358 306 Q374 294 392 304 Q374 316 358 306 Z" fill={pal.eyeW} />
		<circle cx={378} cy={306} r={4.6} fill={pal.iris} />
		<circle cx={379.5} cy={304.5} r={1.2} fill={pal.eyeW} />
		<path d="M356 306 Q374 292 394 304" stroke={pal.ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />
		<path d="M360 311 Q376 317 392 308" stroke={pal.skinDk} strokeWidth={1.4} fill="none" opacity={0.6} />
		<path d="M354 288 Q372 281 392 290" stroke={pal.brow} strokeWidth={4} fill="none" strokeLinecap="round" />
	</g>
);

// Kirita (kiriti): tall gold crown; the band sits on the forehead (its lower edge overlaps the skull, no gap).
const Kirita: React.FC<{pal: ArjunaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d="M356 262 Q350 200 372 166 Q386 140 400 132 Q414 140 428 166 Q450 200 444 262 Q400 244 356 262 Z" c={pal.gold} st={st} />
		<path d="M362 224 Q400 214 438 224 M370 192 Q400 184 430 192" stroke={pal.goldDk} strokeWidth={2.5} fill="none" strokeLinecap="round" />
		<path d="M366 180 Q376 160 386 150" stroke={pal.goldLt} strokeWidth={3} fill="none" strokeLinecap="round" />
		<Shp d="M346 290 Q400 238 454 290 L454 272 Q400 222 346 272 Z" c={pal.gold} st={st} />
		<path d="M352 280 Q400 232 448 280" stroke={pal.goldDk} strokeWidth={2.5} fill="none" opacity={0.8} />
		<circle cx={372} cy={236} r={4} fill={pal.gem} />
		<circle cx={428} cy={236} r={4} fill={pal.gem} />
		<circle cx={400} cy={206} r={5} fill={pal.ruby} />
		<circle cx={400} cy={130} r={7} fill={pal.goldLt} />
	</g>
);

// Figure, standing. Pass pal = monoArj(c) for a silhouette (figure only, no sun, no ground).
export const ArjunaFigure: React.FC<{pal?: ArjunaPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? ARJ;
	return (
		<g>
			{/* back: quiver with arrows, hair behind the head */}
			<Quiver pal={P} st={st} />
			<Shp d={ell(400, 298, 55, 63)} c={P.hair} st={st} />
			{/* legs and feet (viewer right is a mirror of viewer left) */}
			<Leg pal={P} st={st} />
			<g transform={MIRROR}><Leg pal={P} st={st} /></g>
			{/* neck */}
			<Cap pts={[[400, 330], [400, 396]]} w={30} c={P.skin} st={st} />
			{/* bow first (the hand sits on top of the grip), then the two arms */}
			<Bow pal={P} st={st} />
			<Arm L={ARM_BOW} side={-1} pal={P} st={st} />
			<Arm L={ARM_QUIV} side={1} pal={P} st={st} />
			{/* bowstring over the bow arm */}
			<path d={`M${BOW_T[0]} ${BOW_T[1]} L${BOW_B[0]} ${BOW_B[1]}`} stroke={P.string} strokeWidth={2.2} fill="none" />
			{/* dhoti, torso armour, sash, shoulders */}
			<Dhoti pal={P} st={st} />
			<Kavach pal={P} st={st} />
			<Sash pal={P} st={st} />
			<Pauldron pal={P} st={st} />
			<g transform={MIRROR}><Pauldron pal={P} st={st} /></g>
			{/* head: skull, ears, face, tilak, kirita */}
			<Shp d={ell(400, 306, 50, 58)} c={P.skin} st={st} />
			<FaceHalf pal={P} st={st} />
			<g transform={MIRROR}><FaceHalf pal={P} st={st} /></g>
			<path d="M400 314 Q397 326 402 329 Q406 330 408 327" stroke={P.skinDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
			<path d="M388 341 Q400 345 412 341" stroke={P.mouth} strokeWidth={2.8} fill="none" strokeLinecap="round" />
			<path d="M400 268 L400 282" stroke="#FFFFFF" strokeWidth={3.2} strokeLinecap="round" />
			<Kirita pal={P} st={st} />
		</g>
	);
};

// ---------- KURUKSHETRA DUSK: dust, dim sun, flags (one with the Hanuman mark) ----------
const BG = {
	sky: '#4B5770', skyMid: '#6E6470', glow: '#C98F5E', glowLt: '#E7B57A', sun: '#F3D28E',
	field: '#6E5440', fieldLt: '#9A7656', dust: '#B99573', ground: '#4A3324', pole: '#3A2818',
	flagR: '#A8322A', flagO: '#D9822B', flagH: '#6E1F2A', haze: '#E7CFB0', spear: '#2F2620',
};
const SPEARS = Array.from({length: 22}, (_, i) => {
	const x = 20 + i * 38 + (i % 3) * 6, h = 40 + (i % 4) * 8;
	return (
		<path key={i}
			d={`M${x} 700 L${x} ${700 - h} M${x - 2} ${700 - h} L${x} ${700 - h - 10} L${x + 2} ${700 - h}`}
			stroke={BG.spear} strokeWidth={2.2} fill="none" opacity={0.45} />
	);
});
const MOTES: [number, number, number][] = [[90, 760, 4], [180, 830, 3], [640, 790, 5], [720, 850, 3], [260, 905, 4], [560, 910, 3], [120, 610, 3], [700, 600, 4]];

export const ArjunaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1000} fill={BG.sky} />
		<rect x={-200} y={380} width={1200} height={260} fill={BG.skyMid} opacity={0.7} />
		<rect x={-200} y={560} width={1200} height={170} fill={BG.glow} opacity={0.55} />
		<circle cx={400} cy={300} r={240} fill={BG.sun} opacity={0.22} />
		<circle cx={400} cy={300} r={170} fill={BG.glowLt} opacity={0.3} />
		{SPEARS}
		<rect x={-200} y={600} width={1200} height={130} fill={BG.haze} opacity={0.18} />
		{/* flags on poles (poles stand on the horizon) */}
		<rect x={58} y={430} width={6} height={290} fill={BG.pole} />
		<path d="M64 440 L144 462 L64 484 Z" fill={BG.flagR} />
		<rect x={738} y={430} width={6} height={290} fill={BG.pole} />
		<path d="M738 440 L658 462 L738 484 Z" fill={BG.flagO} />
		{/* chariot pole with the Hanuman flag (kapidhvaj) */}
		<rect x={688} y={300} width={5} height={416} fill={BG.pole} />
		<path d="M690 330 L604 352 L690 374 Z" fill={BG.flagH} />
		<circle cx={644} cy={352} r={6.5} fill={ARJ.gold} />
		<circle cx={637} cy={344} r={3} fill={ARJ.gold} />
		<circle cx={651} cy={344} r={3} fill={ARJ.gold} />
		<circle cx={641} cy={350} r={1} fill={BG.flagH} />
		<circle cx={647} cy={350} r={1} fill={BG.flagH} />
		<path d="M650 358 Q664 360 660 348" stroke={ARJ.gold} strokeWidth={2} fill="none" strokeLinecap="round" />
		{/* dusty field */}
		<path d="M-200 716 Q400 684 1000 716 L1000 1160 L-200 1160 Z" fill={BG.field} />
		<ellipse cx={120} cy={760} rx={150} ry={22} fill={BG.dust} opacity={0.3} />
		<ellipse cx={400} cy={740} rx={260} ry={18} fill={BG.dust} opacity={0.3} />
		<ellipse cx={690} cy={770} rx={160} ry={24} fill={BG.dust} opacity={0.3} />
		{MOTES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={BG.fieldLt} opacity={0.5} />)}
		<ellipse cx={400} cy={900} rx={560} ry={110} fill={BG.ground} />
	</g>
);

// Background and figure, for stills.
export const ArjunaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<ArjunaBG />
		<ArjunaFigure st={st} />
	</g>
);
