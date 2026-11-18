import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// DRONACHARYA, sketch-based draft (2026-11-16). Royal guru of the Kurus and Pandavas, Brahmin master of weapons.
// Layout copies the bible sketch (scratchpad bible-media/39-dronacharya.png): sketch units 800 x 960, feet at about y 866.
// Owner rules: Brahmin-yoddha, NOT a king (no crown). Long white beard; shaved head with a small shikha joined to the skull;
// three tilak lines on the forehead (khadi = upright, see DRO_TILAK_VERTICAL); sacred thread (janeu) visible over the
// bronze engraved kavach; saffron dhoti and saffron shawl; great bow in the viewer-left hand; stern teacher's face;
// background: archery targets (nishaana) and a young prince. Arms are ONE smooth outline each (no ring joints, no segments).
// Flat soft look, no outline by default, no cinematic suffix. Own file. Uses only Cap, Shp, pd, ell, rr, MannSt, V2 from Mannequin.tsx.

const BASE = {
	skin: '#C4875A', skinDk: '#94593A', skinLt: '#DDA677', ink: '#2A1C12', eyeW: '#F4EFE3', iris: '#1A110B',
	mouth: '#6E3424', brow: '#2A1C12', hair: '#ECEAE4', hairDk: '#BDB8AE', shikha: '#1E1A17', tilak: '#FBF8F0', red: '#B8322A',
	gold: '#E7B24A', goldDk: '#A97518', goldLt: '#FFE08A',
	bronze: '#B9793B', bronzeDk: '#7E4A1E', bronzeLt: '#DEA365', engrave: '#5E3A1A',
	janeu: '#F6F1E2', saffron: '#E2702C', saffronDk: '#B4501A',
	dhoti: '#DD8A2F', dhotiDk: '#B86A1E',
	wood: '#7A4E26', woodDk: '#4E3015', woodLt: '#A87842', string: '#EFE8D2',
};
export type DroPal = Record<keyof typeof BASE, string>;
export const DRO: DroPal = BASE;
export const monoDro = (c: string): DroPal => Object.keys(BASE).reduce((o, k) => ({...o, [k]: c}), {} as DroPal);

export const DRO_NO: MannSt = {ol: 0, ink: DRO.ink};
export const DRO_OUT: MannSt = {ol: 4, ink: DRO.ink};
const NO = DRO_NO;
const MIRROR = 'matrix(-1 0 0 1 800 0)'; // mirror across the centre line x = 400
const DRO_TILAK_VERTICAL = true; // owner wrote "khadi" (upright). Bible sketch shows horizontal lines. Owner to confirm.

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

// Soft shadow strip along one side of a limb (inside the same outline, no outline of its own).
const shade = (L: Limb, side: number): Limb =>
	limb(
		L.P.map((p, i): V2 => [p[0] + L.N[i][0] * L.R[i] * 0.55 * side, p[1] + L.N[i][1] * L.R[i] * 0.55 * side]),
		L.R.map((r) => r * 0.42),
	);

// Flat band across a limb at sample i (grip wrap). No outline.
const bandD = (L: Limb, i: number, w: number, grow = 3): string => {
	const p = L.P[i], n = L.N[i], t: V2 = [n[1], -n[0]], r = L.R[i] + grow, h = w / 2;
	const q = (s: number, u: number): V2 => [p[0] + n[0] * s + t[0] * u, p[1] + n[1] * s + t[1] * u];
	return pd([q(-r, -h), q(r, -h), q(r, h), q(-r, h)]) + ' Z';
};

// ---------- ARMS: one centre line per arm (shoulder, elbow, wrist, hand), one outline, tapered, no segments ----------
const ARM_KEYS: [number, number][] = [[0, 15], [0.25, 11], [0.55, 9.5], [0.85, 8], [1, 8.5]];
const armLine = (P0: V2[]): Limb => {
	const P = spline(P0, 12);
	return limb(P, radii(P.length, ARM_KEYS));
};
// Bow arm (viewer left): elbow out, hand on the bow grip (grip = middle of the bow, about x 160, y 500).
const ARM_BOW = armLine([[338, 424], [274, 452], [216, 480], [178, 498]]);
// Other arm (viewer right): hangs down, relaxed.
const ARM_R = armLine([[464, 424], [492, 500], [508, 562], [520, 616]]);

// ---------- GREAT BOW: tall, bulging to the left, gold tips and grip wrap; string straight on the right ----------
const BOW_T: V2 = [208, 256], BOW_B: V2 = [206, 742], BOW_C: V2 = [112, 500];
const bowLine = (): Limb => {
	const P: V2[] = Array.from({length: 61}, (_, i): V2 => {
		const t = i / 60, u = 1 - t;
		return [u * u * BOW_T[0] + 2 * u * t * BOW_C[0] + t * t * BOW_B[0], u * u * BOW_T[1] + 2 * u * t * BOW_C[1] + t * t * BOW_B[1]];
	});
	return limb(P, P.map((_, i) => 3 + 6.5 * Math.pow(Math.sin(Math.PI * (i / 60)), 0.8)));
};
const Bow: React.FC<{pal: DroPal; st: MannSt}> = ({pal, st}) => {
	const L = bowLine();
	return (
		<g>
			<Shp d={limbD(L)} c={pal.wood} st={st} />
			<g opacity={0.6}><Shp d={limbD(shade(L, 1))} c={pal.woodLt} st={NO} /></g>
			<Shp d={bandD(L, 30, 12, 2)} c={pal.gold} st={NO} />
			<circle cx={BOW_T[0]} cy={BOW_T[1]} r={6} fill={pal.goldLt} />
			<circle cx={BOW_B[0]} cy={BOW_B[1]} r={6} fill={pal.goldLt} />
		</g>
	);
};

// Limb part (arm): one outline, a soft shade strip.
const Part: React.FC<{L: Limb; pal: DroPal; st: MannSt}> = ({L, pal, st}) => (
	<g>
		<Shp d={limbD(L)} c={pal.skin} st={st} />
		<g opacity={0.3}><Shp d={limbD(shade(L, 1))} c={pal.skinDk} st={NO} /></g>
	</g>
);

// ---------- DHOTI (saffron, pleats, hem fringe, split legs) ----------
const DHOTI = 'M318 596 Q400 606 482 596 Q494 720 500 852 Q452 862 416 846 L400 728 L384 846 Q348 862 300 852 Q306 720 318 596 Z';
const PLEATS = 'M344 616 Q336 720 340 842 M372 616 Q368 720 372 836 M428 616 Q432 720 428 836 M456 616 Q464 720 460 842';
const FRINGE = Array.from({length: 16}, (_, i) => 304 + i * 12)
	.filter((x) => x < 380 || x > 420)
	.map((x) => `M${x} 852 L${x - 1.5} 860`)
	.join(' ');
const Dhoti: React.FC<{pal: DroPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={DHOTI} c={pal.dhoti} st={st} />
		<path d={PLEATS} stroke={pal.dhotiDk} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		<path d={FRINGE} stroke={pal.dhotiDk} strokeWidth={2} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- KAVACH: bronze, engraved (gold border arcs, dot rows), light and shade strips ----------
const KAV = 'M356 396 Q400 408 444 396 Q470 398 480 422 Q486 490 482 570 Q480 584 470 598 Q400 614 330 598 Q320 584 318 570 Q314 490 320 422 Q330 398 356 396 Z';
const KAV_SHADE = 'M448 404 Q476 420 480 470 Q484 530 482 570 Q480 590 468 604 Q462 560 456 500 Q450 450 448 404 Z';
const KAV_LIGHT = 'M340 412 Q326 440 324 490 Q322 540 326 590 Q334 560 336 500 Q338 450 352 414 Z';
const Kavach: React.FC<{pal: DroPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={KAV} c={pal.bronze} st={st} />
		<Shp d={KAV_LIGHT} c={pal.bronzeLt} st={NO} />
		<g opacity={0.55}><Shp d={KAV_SHADE} c={pal.bronzeDk} st={NO} /></g>
		<path d="M330 500 Q400 518 470 500" stroke={pal.goldDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d="M324 548 Q400 566 476 548" stroke={pal.goldDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<path d="M320 602 Q400 616 480 602" stroke={pal.gold} strokeWidth={3} fill="none" strokeLinecap="round" />
		{[346, 360, 374, 426, 440, 454].map((x) => <circle key={`a${x}`} cx={x} cy={438} r={2.2} fill={pal.engrave} />)}
		{[340, 356, 372, 388, 412, 428, 444, 460].map((x) => <circle key={`b${x}`} cx={x} cy={466} r={2} fill={pal.engrave} />)}
	</g>
);

// ---------- JANEU (sacred thread): cream cord over the kavach, from left shoulder to right hip ----------
const JANEU = 'M350 410 Q404 440 462 584';
const Janeu: React.FC<{pal: DroPal}> = ({pal}) => (
	<g>
		<path d={JANEU} transform="translate(2 2)" stroke={pal.bronzeDk} strokeWidth={4.6} fill="none" strokeLinecap="round" opacity={0.4} />
		<path d={JANEU} stroke={pal.janeu} strokeWidth={4} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- SHAWL (saffron, one side flap per shoulder, hem fringe) ----------
const SHAWL = 'M338 398 Q306 408 300 452 Q296 506 292 560 Q300 572 320 570 Q322 510 330 462 Q336 430 352 404 Z';
const Shawl: React.FC<{pal: DroPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={SHAWL} c={pal.saffron} st={st} />
		<path d="M316 420 Q312 480 314 540" stroke={pal.saffronDk} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.6} />
		<path d="M296 566 L292 578 M304 570 L300 582 M312 571 L309 583 M320 570 L318 582" stroke={pal.saffronDk} strokeWidth={2} fill="none" strokeLinecap="round" />
	</g>
);

// ---------- HEAD: shaved skull, ears, earrings, stern brows and eyes, tilak, beard, moustache ----------
const EyeL: React.FC<{pal: DroPal}> = ({pal}) => (
	<g>
		<ellipse cx={380} cy={302} rx={9} ry={4.2} fill={pal.eyeW} />
		<circle cx={381} cy={302.5} r={3.4} fill={pal.iris} />
		<circle cx={382.1} cy={301.4} r={0.9} fill={pal.eyeW} />
		<path d="M369 300 Q380 292 392 300" stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M371 307 Q380 309 390 307" stroke={pal.skinDk} strokeWidth={1.3} fill="none" opacity={0.6} />
		<path d="M362 282 L394 292" stroke={pal.brow} strokeWidth={5} fill="none" strokeLinecap="round" />
	</g>
);
const Head: React.FC<{pal: DroPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={ell(343, 304, 7, 12)} c={pal.skin} st={st} />
		<g transform={MIRROR}><Shp d={ell(343, 304, 7, 12)} c={pal.skin} st={st} /></g>
		<Shp d={ell(400, 300, 56, 64)} c={pal.skin} st={st} />
		<circle cx={343} cy={330} r={4.2} fill={pal.gold} />
		<circle cx={457} cy={330} r={4.2} fill={pal.gold} />
		<EyeL pal={pal} />
		<g transform={MIRROR}><EyeL pal={pal} /></g>
		{DRO_TILAK_VERTICAL
			? [391, 400, 409].map((x) => <path key={x} d={`M${x} 248 L${x} 272`} stroke={pal.tilak} strokeWidth={3.4} strokeLinecap="round" />)
			: [0, 1, 2].map((i) => <path key={i} d={`M390 ${252 + i * 8} L410 ${252 + i * 8}`} stroke={pal.tilak} strokeWidth={3} strokeLinecap="round" />)}
		<path d="M400 316 Q395 326 402 330" stroke={pal.skinDk} strokeWidth={2.2} fill="none" strokeLinecap="round" />
	</g>
);

// Shikha: small tuft. Base sits inside the skull and is drawn BEFORE the head, so the skull covers it (no gap, no float).
const SHIKHA = 'M394 254 Q394 224 418 202 Q414 230 416 254 Z';
const BEARD = 'M346 316 Q340 370 350 420 Q364 480 400 520 Q436 480 450 420 Q460 370 454 316 Q446 350 400 362 Q354 350 346 316 Z';
const MUSTACHE = 'M372 344 Q386 336 400 340 Q414 336 428 344 Q414 350 400 346 Q386 350 372 344 Z';

// ---------- FIGURE, standing on the ground. Pass pal = monoDro(c) for a silhouette (figure only). ----------
export const DronacharyaFigure: React.FC<{pal?: DroPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? DRO;
	return (
		<g>
			{/* great bow, then the string (arm and hand cover the string at the grip) */}
			<Bow pal={P} st={st} />
			<path d={`M${BOW_T[0]} ${BOW_T[1]} L${BOW_B[0]} ${BOW_B[1]}`} stroke={P.string} strokeWidth={2} fill="none" />
			{/* arms and hands: one outline each, clean hands */}
			<Part L={ARM_BOW} pal={P} st={st} />
			<Shp d={ell(174, 500, 12, 10)} c={P.skin} st={st} />
			<Part L={ARM_R} pal={P} st={st} />
			<Shp d={ell(521, 628, 12, 15)} c={P.skin} st={st} />
			<Shp d={rr(502, 590, 28, 10, 4)} c={P.gold} st={st} />
			{/* feet, dhoti, belt */}
			<Shp d={ell(350, 866, 36, 11)} c={P.skin} st={st} />
			<Shp d={ell(450, 866, 36, 11)} c={P.skin} st={st} />
			<Dhoti pal={P} st={st} />
			<Shp d={rr(316, 578, 168, 22, 6)} c={P.gold} st={st} />
			{/* neck, bronze kavach, janeu over it, saffron shawl on both shoulders */}
			<Cap pts={[[400, 346], [400, 404]]} w={26} c={P.skin} st={st} />
			<Kavach pal={P} st={st} />
			<Janeu pal={P} />
			<Shawl pal={P} st={st} />
			<g transform={MIRROR}><Shawl pal={P} st={st} /></g>
			{/* shikha (base under the skull), head, beard, moustache, mouth */}
			<Shp d={SHIKHA} c={P.shikha} st={st} />
			<Head pal={P} st={st} />
			<Shp d={BEARD} c={P.hair} st={st} />
			<path d="M384 378 Q380 440 382 500 M400 384 L400 512 M416 378 Q420 440 418 500" stroke={P.hairDk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
			<Shp d={MUSTACHE} c={P.hair} st={st} />
			<path d="M390 356 Q400 353 410 356" stroke={P.mouth} strokeWidth={2.6} fill="none" strokeLinecap="round" />
		</g>
	);
};

// ---------- BACKGROUND: training ground at dusk, archery targets (nishaana), young prince ----------
const BG = {
	wall: '#DCA76B', sun: '#F3D3A0', ground: '#8B5A3C', groundDk: '#5C4632', dust: '#EBC79A',
	red: '#B8322A', cream: '#F2E6C9', blue: '#2F5F8F', pole: '#4A3A2A',
	prince: '#3F6F8E', princeCloth: '#A4422D', princeSkin: '#B07048', princeHair: '#1E1A17',
};

const Target: React.FC<{x: number; y: number; r: number; base: number}> = ({x, y, r, base}) => (
	<g>
		<rect x={x - 3.5} y={y} width={7} height={base - y} fill={BG.pole} />
		<circle cx={x} cy={y} r={r} fill={BG.blue} />
		<circle cx={x} cy={y} r={r * 0.72} fill={BG.cream} />
		<circle cx={x} cy={y} r={r * 0.44} fill={BG.red} />
		<circle cx={x} cy={y} r={r * 0.16} fill={BG.cream} />
	</g>
);

// Young prince, small and behind the guru (background, flat colours, no outline).
const Prince: React.FC = () => (
	<g>
		<path d="M598 606 L646 606 L652 700 L636 700 L622 636 L608 700 L592 700 Z" fill={BG.princeCloth} />
		<path d="M604 540 Q622 530 640 540 L646 608 L598 608 Z" fill={BG.prince} />
		<path d="M640 546 Q656 572 650 604" stroke={BG.princeSkin} strokeWidth={6} fill="none" strokeLinecap="round" />
		<path d="M664 528 Q680 572 664 616" stroke={BG.ground} strokeWidth={2.5} fill="none" strokeLinecap="round" />
		<rect x={617} y={524} width={10} height={12} fill={BG.princeSkin} />
		<ellipse cx={622} cy={512} rx={13} ry={15} fill={BG.princeSkin} />
		<path d="M609 512 Q609 496 622 495 Q636 496 635 512 Q628 504 622 504 Q616 504 609 512 Z" fill={BG.princeHair} />
	</g>
);

export const DronacharyaBG: React.FC = () => (
	<g>
		<rect x={-200} y={-200} width={1200} height={1000} fill={BG.wall} />
		<circle cx={400} cy={330} r={236} fill={BG.sun} />
		<path d="M-200 728 L1000 672 L1000 1200 L-200 1200 Z" fill={BG.ground} />
		{[0, 110, 220, 330, 440, 550, 660, 770].map((x) => (
			<path key={x} d={`M${x} 604 Q${x + 40} 586 ${x + 80} 604`} stroke={BG.dust} strokeWidth={4} fill="none" strokeLinecap="round" />
		))}
		<Target x={566} y={430} r={22} base={700} />
		<Target x={98} y={470} r={46} base={716} />
		<Target x={706} y={470} r={42} base={716} />
		<Prince />
		<ellipse cx={400} cy={920} rx={560} ry={88} fill={BG.groundDk} />
	</g>
);

// Background and figure, for stills.
export const DronacharyaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<DronacharyaBG />
		<DronacharyaFigure st={st} />
	</g>
);
