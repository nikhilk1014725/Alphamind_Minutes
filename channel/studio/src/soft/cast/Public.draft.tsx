import React from 'react';

// THE PUBLIC (praja): four ordinary village people. Draft, 2026-11-16. No crown, no divine mark, no halo, no weapon.
// Self-contained: does not touch soft/Mannequin.tsx, SoftPuppet.tsx or Root.tsx.
// Figure local frame: x centred on 0 (about -130..130), y 0..570, ground about y 566 (standing) or cushion about y 520-540 (seated).

export type PubKind = 'young-man' | 'young-woman' | 'elder-man' | 'elder-woman';
export type PubMood = 'calm' | 'wonder' | 'joy' | 'sad';

export const PUB = {
	skinL: '#B57F52',
	skinM: '#A56E45',
	skinS: '#8A5A36',
	hairD: '#2A1F18',
	hairH: '#4A372A',
	white: '#EFE8D6',
	whiteS: '#CFC3A3',
	gold: '#D9A441',
	goldL: '#F0CD6E',
	goldS: '#A87A2C',
	red: '#B8322A',
	redEdge: '#B8402E',
	redDeep: '#8E2E22',
	yellowBand: '#E2B84E',
	green: '#5E9A4A',
	mat: '#4E8A4A',
	greenD: '#386B36',
	yellowGreen: '#A9B85A',
	ochre: '#C9A24F',
	ochreS: '#9C7838',
	youngRed: '#C4502E',
	youngEdge: '#E0B24A',
	drum: '#B8703F',
	lace: '#F4EEDC',
	cap: '#E6D9B8',
	ink: '#2B1A10',
	rim: '#F6E2B8',
	glow: '#C98A3E',
} as const;

const INK: string = PUB.ink;
export const PUB_OUTLINE = 4;

// ---------- items (a tiny scene list, so the outline pass can run under the whole figure) ----------
export type Item =
	| {t: 'p'; d: string; f: string; tr?: string; u?: boolean}
	| {t: 'c'; x: number; y: number; r: number; f: string; tr?: string; u?: boolean}
	| {t: 'e'; x: number; y: number; rx: number; ry: number; f: string; tr?: string; u?: boolean}
	| {t: 'l'; d: string; w: number; c: string; tr?: string; u?: boolean}
	| {t: 'o'; x: number; y: number; r: number; c: string};

// u = in the outline pass (default true). u:false = detail drawn on top, no outline.
const P = (d: string, f: string, u = true, tr?: string): Item => ({t: 'p', d, f, u, tr});
const C = (x: number, y: number, r: number, f: string, u = true, tr?: string): Item => ({t: 'c', x, y, r, f, u, tr});
const E = (x: number, y: number, rx: number, ry: number, f: string, u = true, tr?: string): Item => ({t: 'e', x, y, rx, ry, f, u, tr});
const L = (d: string, w: number, c: string, u = true, tr?: string): Item => ({t: 'l', d, w, c, u, tr});
// ring joint: circle with a dot (kit look), detail only
const O = (x: number, y: number, r: number, c: string): Item => ({t: 'o', x, y, r, c});

const dots = (x0: number, x1: number, y: number, step: number, r: number, c: string): Item[] => {
	const out: Item[] = [];
	for (let x = x0; x <= x1; x += step) out.push(C(x, y, r, c, false));
	return out;
};
const fringe = (x0: number, x1: number, y: number, step: number, len: number, c: string): Item[] => {
	const out: Item[] = [];
	for (let x = x0; x <= x1; x += step) out.push(L(`M ${x} ${y} L ${x - 2} ${y + len}`, 2, c, false));
	return out;
};

// tapered limb from a to b (wa at a, wb at b), with a darker band on one side for volume
const limb = (a: [number, number], b: [number, number], wa: number, wb: number, f: string, sh: string): Item[] => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = -dy / len;
	const ny = dx / len;
	const q = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
	const aL = q(a[0] + (nx * wa) / 2, a[1] + (ny * wa) / 2);
	const bL = q(b[0] + (nx * wb) / 2, b[1] + (ny * wb) / 2);
	const bR = q(b[0] - (nx * wb) / 2, b[1] - (ny * wb) / 2);
	const aR = q(a[0] - (nx * wa) / 2, a[1] - (ny * wa) / 2);
	const body = `M ${aL} L ${bL} L ${bR} L ${aR} Z`;
	const band = `M ${aL} L ${bL} L ${q(b[0] + nx * wb * 0.18, b[1] + ny * wb * 0.18)} L ${q(a[0] + nx * wa * 0.18, a[1] + ny * wa * 0.18)} Z`;
	return [C(a[0], a[1], wa / 2, f), C(b[0], b[1], wb / 2, f), P(body, f), P(band, sh, false)];
};

const headTr = (cx: number, cy: number, s: number): string => `translate(${cx} ${cy}) scale(${s})`;

// Profile head, facing right. Head-local origin at head centre. Neck included.
const SKULL = 'M -40 -6 C -44 -46 -18 -60 4 -58 C 30 -56 46 -34 46 -14 L 48 -8 C 46 -6 46 -4 44 -2 C 44 0 46 2 54 12 C 56 15 53 17 47 17 L 45 20 C 46 24 45 26 44 27 C 46 31 46 34 44 38 C 42 44 36 48 26 50 C 22 52 18 56 18 62 L 18 80 L -26 82 C -30 60 -36 36 -40 16 Z';

const head = (cx: number, cy: number, s: number, mood: PubMood, drop: boolean): Item[] => {
	const tr = headTr(cx, cy, s);
	const eyeD =
		mood === 'sad'
			? 'M 14 -6 Q 24 -10 34 -8 Q 24 -2 14 -6 Z'
			: mood === 'wonder'
				? 'M 13 -6 Q 24 -16 35 -7 Q 24 0 13 -6 Z'
				: 'M 14 -6 Q 24 -13 34 -7 Q 24 -2 14 -6 Z';
	const browD =
		mood === 'wonder'
			? 'M 12 -22 Q 24 -28 37 -21'
			: mood === 'sad'
				? 'M 12 -14 Q 24 -22 37 -17'
				: mood === 'joy'
					? 'M 12 -18 Q 24 -22 37 -18'
					: 'M 12 -16 Q 24 -21 37 -16';
	const mouth: Item =
		mood === 'wonder'
			? E(41, 28, 2.2, 2.8, INK, false, tr)
			: L(
					mood === 'joy' ? 'M 35 26 Q 41 33 46 26' : mood === 'sad' ? 'M 36 31 Q 41 27 46 30' : 'M 36 28 Q 41 29 45 26',
					2.5,
					PUB.skinS,
					false,
					tr,
				);
	const items: Item[] = [
		P(SKULL, PUB.skinL, true, tr),
		E(-4, 8, 7, 11, PUB.skinM, false, tr),
		P(eyeD, INK, false, tr),
		L(browD, 3, INK, false, tr),
		mouth,
		C(-4, 24, 6.5, PUB.gold, false, tr),
		C(-4, 24, 2.8, PUB.red, false, tr),
	];
	if (drop) items.push(C(-4, 35, 2.6, PUB.gold, false, tr));
	return items;
};

// ---------- the four people ----------

// Women's hair mass, drawn ON TOP of the skull (after head()), so the scalp never shows.
// Covers top and sides from the forehead hairline, over the ear top, down the back to the nape.
// Ear, brow, eye and earring stay clear of it. Head-local coords, use with the head transform.
const WOMAN_HAIR =
	'M 46 -40 C 40 -52 22 -58 4 -58 C -22 -58 -42 -42 -44 -18 C -46 4 -44 24 -34 46 C -30 56 -24 58 -18 52 C -18 40 -14 26 -12 14 C -14 2 -12 -8 -4 -12 C 4 -18 14 -30 24 -32 C 32 -36 40 -38 46 -40 Z';

const youngMan = (mood: PubMood): Item[] => {
	const sk = PUB.skinL;
	const sm = PUB.skinM;
	const ht = headTr(6, 120, 1);
	return [
		// hair behind head, down to the shoulder
		P('M -42 -30 C -54 -6 -56 40 -58 84 C -60 102 -48 112 -30 110 L -22 100 C -30 70 -28 30 -24 4 C -20 -20 -14 -36 -2 -46 Z', PUB.hairD, true, ht),
		// back arm (viewer's left) to the drum
		...limb([-72, 206], [-98, 290], 34, 26, sk, sm),
		...limb([-98, 290], [-42, 372], 26, 20, sk, sm),
		// legs, stance
		...limb([-36, 440], [-44, 500], 40, 30, sk, sm),
		...limb([-44, 500], [-42, 546], 30, 22, sk, sm),
		...limb([34, 440], [42, 500], 40, 30, sk, sm),
		...limb([42, 500], [46, 546], 30, 22, sk, sm),
		O(-44, 500, 6, PUB.gold),
		O(42, 500, 6, PUB.gold),
		E(-42, 556, 24, 9, sk),
		E(46, 556, 24, 9, sk),
		L('M -62 540 L -26 540', 5, PUB.gold, false),
		L('M 30 540 L 58 540', 5, PUB.gold, false),
		// torso
		P('M -74 192 C -94 204 -96 244 -90 292 C -86 322 -82 336 -78 352 L 72 352 C 78 330 82 300 84 262 C 86 226 82 204 64 192 C 30 184 -30 184 -74 192 Z', sk),
		P('M 40 200 C 74 218 80 280 76 350 L 60 350 C 66 300 62 240 40 200 Z', sm, false),
		L('M -62 224 C -54 226 -46 232 -40 240', 3, PUB.skinS, false),
		// dhoti (white, knee length), yellow waistband, green edge, tassel
		P('M -80 336 L 80 336 L 86 436 C 60 448 22 450 0 440 C -24 450 -62 448 -86 436 Z', PUB.white),
		P('M -86 428 C -62 440 -24 442 0 434 C 24 442 60 440 86 428 L 88 440 C 60 454 22 456 0 446 C -22 456 -60 454 -88 440 Z', PUB.green),
		P('M -81 332 L 81 332 L 82 348 L -82 348 Z', PUB.yellowBand),
		...dots(-64, 64, 341, 16, 2, PUB.goldL),
		L('M -30 352 C -36 380 -34 410 -40 432', 2, PUB.whiteS, false),
		L('M 28 352 C 32 380 32 410 36 436', 2, PUB.whiteS, false),
		L('M -4 352 C -2 388 0 410 0 436', 2, PUB.whiteS, false),
		P('M -5 440 L 6 440 L 9 520 L -6 520 Z', PUB.green),
		C(0, 524, 6, PUB.green),
		// sash, shoulder to hip
		L('M -70 196 C -40 250 0 300 62 344', 12, PUB.gold, false),
		// beaded collar
		...dots(-30, 30, 196, 12, 3, PUB.cap),
		// drum: tan body, cream caps, white lacing
		P('M -46 366 L 52 366 L 52 412 L -46 412 Z', PUB.drum),
		E(-46, 389, 8, 25, PUB.cap),
		E(52, 389, 8, 25, PUB.cap),
		L('M -36 370 L -24 408 L -12 370 L 0 408 L 12 370 L 24 408 L 36 370 L 46 404', 2.5, PUB.lace, false),
		E(-42, 374, 14, 12, sk),
		// front arm (viewer's right) to the drum, armlet
		...limb([66, 206], [98, 292], 34, 26, sk, sm),
		...limb([98, 292], [40, 368], 26, 20, sk, sm),
		L('M 80 236 L 92 246', 6, PUB.gold, false),
		E(40, 372, 14, 12, sk),
		// head
		...head(6, 120, 1, mood, true),
		// headband: yellow cloth wrap on the top of the head, base on the hairline, no gap
		P('M -41 -18 C -44 -50 -16 -60 4 -58 C 30 -56 46 -36 47 -14 C 40 -30 28 -40 6 -40 C -14 -40 -30 -32 -41 -18 Z', PUB.yellowBand, true, ht),
		L('M -40 -22 C -20 -30 20 -32 46 -18', 2, PUB.goldS, false, ht),
		// the rest of the headband fold
		L('M -38 -26 C -22 -36 14 -40 40 -28', 1.5, PUB.goldL, false, ht),
	];
};

const youngWoman = (mood: PubMood): Item[] => {
	const sk = PUB.skinL;
	const sm = PUB.skinM;
	const ht = headTr(6, 250, 1);
	return [
		// mat (red edge, green face)
		E(0, 540, 126, 26, PUB.red),
		E(0, 536, 118, 20, PUB.mat),
		// one long braid down the back, with dark bands
		L('M -30 230 C -44 280 -58 340 -62 410 C -64 450 -62 480 -60 500', 16, PUB.hairD, true),
		L('M -50 330 L -68 334', 3, PUB.hairH, false),
		L('M -58 380 L -66 382', 3, PUB.hairH, false),
		L('M -62 440 L -66 444', 3, PUB.hairH, false),
		// garment: red-orange wrap over the shoulder, yellow edge, fold lines, hem fringe
		P('M -60 302 C -86 330 -92 410 -84 470 L -70 500 L 60 500 C 66 460 66 410 62 350 C 62 320 56 306 44 300 C 10 292 -30 292 -60 302 Z', PUB.youngRed),
		L('M -60 302 C -86 330 -92 410 -84 470 L -70 500', 7, PUB.youngEdge, false),
		L('M -70 500 L 60 500', 7, PUB.youngEdge, false),
		...fringe(-66, 56, 500, 10, 12, PUB.youngEdge),
		L('M -20 330 C -30 380 -26 430 -34 490', 2, PUB.redDeep, false),
		L('M 20 336 C 22 390 18 440 24 490', 2, PUB.redDeep, false),
		...dots(-64, 50, 492, 14, 2, PUB.youngEdge),
		// blouse
		P('M -6 320 C 10 326 26 326 40 318 L 44 352 C 26 360 6 360 -8 352 Z', PUB.gold),
		// arms, hands clasped at the chest, bangles
		...limb([-62, 320], [-66, 392], 26, 20, sk, sm),
		...limb([-66, 392], [-8, 386], 20, 18, sk, sm),
		...limb([58, 322], [40, 398], 24, 20, sk, sm),
		...limb([40, 398], [12, 384], 20, 18, sk, sm),
		E(-8, 386, 13, 11, sk),
		E(14, 384, 13, 11, sk),
		L('M -20 378 L -18 392', 4, PUB.gold, false),
		L('M 6 376 L 8 392', 4, PUB.gold, false),
		// necklace
		L('M -18 318 Q 4 334 26 318', 3, PUB.gold, false),
		...dots(-14, 22, 326, 8, 2.2, PUB.gold),
		// head, then hair mass on top of the skull (pulled back, sleek), with a light sheen line
		...head(6, 250, 1, mood, true),
		P(WOMAN_HAIR, PUB.hairD, true, ht),
		L('M -20 -46 C -4 -54 14 -54 30 -44', 2, PUB.hairH, false, ht),
	];
};

const elderMan = (mood: PubMood): Item[] => {
	const sk = PUB.skinL;
	const sm = PUB.skinM;
	const ht = headTr(8, 252, 1);
	return [
		// cream cushion with red edge
		E(0, 526, 130, 24, PUB.redDeep),
		E(0, 520, 122, 20, PUB.white),
		// white hair behind head
		P('M -42 -20 C -56 10 -58 60 -62 90 C -64 100 -52 104 -40 98 L -30 80 C -34 50 -30 0 -24 -20 Z', PUB.white, true, ht),
		// bare chest (slightly rounder), lower body
		P('M -78 306 C -104 330 -100 400 -92 470 C -90 490 -84 500 -80 510 L 84 510 C 86 470 88 400 86 350 C 84 318 66 300 40 298 C 0 292 -40 292 -78 306 Z', sk),
		P('M 30 330 C 70 350 80 420 74 500 L 60 500 C 66 430 56 370 30 330 Z', sm, false),
		// white dhoti folded at the knees
		P('M -82 480 C -40 490 40 490 84 480 L 88 520 L -86 520 Z', PUB.white),
		L('M -20 486 L -28 514', 2, PUB.whiteS, false),
		L('M 30 486 L 36 514', 2, PUB.whiteS, false),
		// white sash, chest to hip, thin gold edge
		L('M 70 322 C 40 380 -10 430 -66 470', 14, PUB.white, false),
		L('M 66 330 C 38 386 -10 432 -62 462', 1.5, PUB.gold, false),
		// crossed forearms, hands folded
		...limb([-72, 334], [-40, 390], 26, 22, sk, sm),
		...limb([-40, 390], [-4, 378], 22, 20, sk, sm),
		...limb([66, 334], [24, 388], 26, 22, sk, sm),
		...limb([24, 388], [-8, 380], 22, 20, sk, sm),
		E(-6, 378, 14, 12, sk),
		L('M -70 350 L -56 356', 6, PUB.gold, false),
		// head, then short white beard and top hair
		...head(8, 252, 1, mood, false),
		L('M 22 -30 Q 28 -34 34 -30', 1.5, PUB.skinS, false, ht),
		P('M 14 62 C 24 58 36 48 42 36 C 46 44 44 58 38 68 C 32 80 24 84 16 80 Z', PUB.white, true, ht),
		L('M 24 66 Q 30 70 36 62', 1.2, PUB.whiteS, false, ht),
		P('M -40 -22 C -44 -52 -14 -62 6 -58 C 26 -54 38 -40 40 -22 C 26 -38 4 -44 -14 -36 C -28 -30 -36 -20 -40 -22 Z', PUB.white, true, ht),
	];
};

const elderWoman = (mood: PubMood): Item[] => {
	const sk = PUB.skinL;
	const sm = PUB.skinM;
	const ht = headTr(6, 252, 1);
	const folds: Item[] = [];
	for (const x of [-80, -50, -20, 10, 40, 70]) {
		folds.push(L(`M ${x} 340 C ${x - 6} 390 ${x - 4} 440 ${x - 10} 500`, 2, PUB.ochreS, false));
	}
	return [
		// cushion, green edge
		E(0, 526, 130, 24, PUB.greenD),
		E(0, 520, 122, 20, PUB.green),
		E(0, 518, 116, 17, PUB.yellowGreen),
		// long dark straight hair behind, to the hip
		L('M -34 236 C -48 290 -60 360 -62 430 C -64 460 -66 480 -62 500', 22, PUB.hairD, true),
		// yellow-ochre garment to the seat
		P('M -62 306 C -92 340 -104 420 -110 500 L 100 500 C 96 420 92 360 80 318 C 60 300 -20 296 -62 306 Z', PUB.ochre),
		P('M 40 330 C 74 360 86 420 90 500 L 70 500 C 70 430 60 370 40 330 Z', PUB.ochreS, false),
		...folds,
		// red bodice, shoulder cloth with green edge
		P('M -40 318 C -14 330 30 330 54 318 L 60 362 C 30 374 -14 374 -40 362 Z', PUB.redEdge),
		L('M -66 306 C -40 300 60 300 80 318', 6, PUB.green, false),
		// arms, hands folded at chest, bangles
		...limb([-64, 334], [-40, 398], 24, 20, sk, sm),
		...limb([-40, 398], [-4, 386], 20, 18, sk, sm),
		...limb([64, 334], [30, 398], 24, 20, sk, sm),
		...limb([30, 398], [2, 386], 20, 18, sk, sm),
		E(-6, 384, 13, 11, sk),
		E(4, 388, 13, 11, sk),
		L('M -18 378 L -16 392', 4, PUB.gold, false),
		L('M 12 380 L 14 394', 4, PUB.gold, false),
		L('M -70 380 L -62 380', 4, PUB.gold, false),
		// head, parting line
		// head, then hair mass on top of the skull (dark, parted in the middle at the front)
		...head(6, 252, 1, mood, true),
		P(WOMAN_HAIR, PUB.hairD, true, ht),
		L('M 4 -55 C 6 -46 10 -36 14 -28', 1.6, PUB.hairH, false, ht),
	];
};

export const buildPublic = (kind: PubKind, mood: PubMood = 'calm'): Item[] => {
	switch (kind) {
		case 'young-man':
			return youngMan(mood);
		case 'young-woman':
			return youngWoman(mood);
		case 'elder-man':
			return elderMan(mood);
		case 'elder-woman':
			return elderWoman(mood);
	}
};

// ---------- drawing ----------

type Opt = {under?: number; mono?: string};

const renderItem = (it: Item, key: number, o: Opt = {}): React.ReactNode => {
	const ink = o.under !== undefined ? INK : undefined;
	const sw = o.under;
	switch (it.t) {
		case 'p':
			return <path key={key} d={it.d} transform={it.tr} fill={o.mono ?? ink ?? it.f} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />;
		case 'c':
			return <circle key={key} cx={it.x} cy={it.y} r={it.r} transform={it.tr} fill={o.mono ?? ink ?? it.f} stroke={ink} strokeWidth={sw} />;
		case 'e':
			return <ellipse key={key} cx={it.x} cy={it.y} rx={it.rx} ry={it.ry} transform={it.tr} fill={o.mono ?? ink ?? it.f} stroke={ink} strokeWidth={sw} />;
		case 'l':
			return (
				<path
					key={key}
					d={it.d}
					transform={it.tr}
					fill="none"
					stroke={o.mono ?? ink ?? it.c}
					strokeWidth={ink ? it.w + (sw ?? 0) : it.w}
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			);
		case 'o':
			return (
				<g key={key}>
					<circle cx={it.x} cy={it.y} r={it.r} fill="none" stroke={it.c} strokeWidth={2.5} />
					<circle cx={it.x} cy={it.y} r={it.r * 0.35} fill={it.c} />
				</g>
			);
	}
};

const Draw: React.FC<{items: Item[]; ol: number; mono?: string}> = ({items, ol, mono}) => {
	if (mono) {
		return <g>{items.filter((i) => i.t !== 'o' && i.u !== false).map((it, i) => renderItem(it, i, {mono}))}</g>;
	}
	return (
		<g>
			{ol > 0
				? items.filter((i) => i.t !== 'o' && i.u !== false).map((it, i) => renderItem(it, i, {under: ol * 2}))
				: null}
			{items.map((it, i) => renderItem(it, i + 1000))}
		</g>
	);
};

export const PubGlowDefs: React.FC = () => (
	<defs>
		<radialGradient id="pubGlow" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0" stopColor={PUB.glow} stopOpacity={0.5} />
			<stop offset="1" stopColor={PUB.glow} stopOpacity={0} />
		</radialGradient>
	</defs>
);

// One person. Local frame: x centred on 0, y 0..570. outline=true adds the dark brown outline (same width all round).
export const PublicFigure: React.FC<{kind: PubKind; mood?: PubMood; outline?: boolean; mono?: string; glow?: boolean}> = ({
	kind,
	mood = 'calm',
	outline = false,
	mono,
	glow = true,
}) => {
	const items = buildPublic(kind, mood);
	return (
		<g>
			{glow && !mono ? <ellipse cx={0} cy={300} rx={200} ry={330} fill="url(#pubGlow)" /> : null}
			<Draw items={items} ol={outline ? PUB_OUTLINE : 0} mono={mono} />
		</g>
	);
};
