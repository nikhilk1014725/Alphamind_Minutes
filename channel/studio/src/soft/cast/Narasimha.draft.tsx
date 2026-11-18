import React from 'react';
import {Cap, Shp, pd, ell, rr, type MannSt, type V2} from '../Mannequin';

// NARASIMHA, sketch-based draft (2026-11-16). Vishnu's fourth avatar: man-lion, half man, half lion.
// Copies the bible sketch look (scratchpad bible-media/26-narasimha.png, 800 x 960 units, feet about y 866).
// Owner rules: lion head with a big fiery orange mane, golden eyes, sharp fangs; human body, strong, FOUR arms;
// upper hands hold the Sudarshan chakra (right) and the conch (left); lower hands have sharp claws.
// Gold crown sits ON the lion head (base follows the skull top, no gap). Yellow dhoti, gold-yellow garland.
// Slim natural arms (no tube, no ring joints). Background: broken stone pillar, twilight sky, sparks and dust.
// Divine being in royal dress, not a realistic animal. Flat soft look, no outline by default, no cinematic suffix.
// Own file; uses only helpers from Mannequin.tsx.

const NAR = {
	skin: '#E2A964', skinDk: '#B97C3E', skinLt: '#F2C58A', ink: '#2A1608',
	face: '#D5802E', faceDk: '#A5561C', muzzle: '#F3CD8E', nose: '#3A1A10', mouth: '#6B1A1A', fang: '#FFF8EA',
	eye: '#F6C34A', pupil: '#2A1606', brow: '#5A2410', hi: '#FFFFFF',
	mane: '#D0561E', maneDk: '#B84A1C', maneM: '#E8702A', maneL: '#F7A23A', maneHot: '#FFD06A',
	gold: '#E4B53E', goldDk: '#B98520', goldLt: '#F8D875', ruby: '#C0272D', rubyLt: '#F06A6A', teal: '#2A8F86',
	yellow: '#F2C230', yellowDk: '#C9961A', yellowLt: '#FBE07A', sash: '#D9A21C',
	flower: '#F7D24A', flowerDk: '#C98F12', conch: '#FFF6E2', conchDk: '#D9C7A6',
	claw: '#2B1808', chakra: '#E9B23E', chakraLt: '#F5CC5C', spoke: '#B9821E',
};
export type NarasimhaPal = Record<keyof typeof NAR, string>;
export const NAR_PAL: NarasimhaPal = NAR;
export const monoNar = (c: string): NarasimhaPal =>
	(Object.keys(NAR) as (keyof typeof NAR)[]).reduce((o, k) => ({...o, [k]: c}), {} as NarasimhaPal);

export const NAR_NO: MannSt = {ol: 0, ink: NAR.ink};
export const NAR_OUT: MannSt = {ol: 4, ink: NAR.ink};
const NO = NAR_NO;

// Background palette: twilight sky, broken pillar, sun, floor.
const BG = {
	skyTop: '#4B2440', skyMid: '#A8452A', skyLow: '#D9742C', sun: '#F0A83C', sunGlow: '#F6B54A',
	pillar: '#5A3340', pillarLt: '#7A4B52', pillarDk: '#2E1A24', stump: '#4A2A3A', floor: '#4E3428', floorDk: '#3A241C',
	stone: '#6E4A44', spark1: '#FFD86A', spark2: '#FF9A3C', dust: '#E9B98A',
};

// Deterministic pseudo random 0..1 (for sparks and dust, so every render is the same).
const rnd = (i: number): number => Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;

const nrm = (a: V2, b: V2): V2 => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.hypot(dx, dy), 1e-3);
	return [-dy / L, dx / L];
};
const off = (p: V2, n: V2, k: number): V2 => [p[0] + n[0] * k, p[1] + n[1] * k];
const lerpP = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// Tapered segment as a closed path: width wa at a, width wb at b.
const taper = (a: V2, b: V2, wa: number, wb: number): string => {
	const n = nrm(a, b);
	return pd([
		off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2),
	]) + ' Z';
};
// Points along a quadratic curve (a, control c, b), n points: for dot rows and garlands.
const qpts = (a: V2, c: V2, b: V2, n: number): V2[] => Array.from({length: n}, (_, i) => {
	const t = i / (n - 1), u = 1 - t;
	return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]] as V2;
});
// Two points across a limb at fraction t (for an armlet).
const band = (a: V2, b: V2, t: number, half: number): V2[] => {
	const n = nrm(a, b), p = lerpP(a, b, t);
	return [off(p, n, half), off(p, n, -half)];
};
// One flame tongue of the mane: from radius r0 to tip radius r1, angle a (degrees), half width, curl (degrees).
const flame = (cx: number, cy: number, a0: number, r0: number, r1: number, half: number, curl: number): string => {
	const P = (deg: number, r: number): V2 => {
		const t = (deg * Math.PI) / 180;
		return [cx + Math.cos(t) * r, cy + Math.sin(t) * r];
	};
	const b1 = P(a0 - half, r0), b2 = P(a0 + half, r0), tip = P(a0 + curl, r1);
	const c1 = P(a0 - half * 0.9 + curl * 0.5, (r0 + r1) * 0.62), c2 = P(a0 + half * 0.7 + curl * 0.5, (r0 + r1) * 0.58);
	return `M${b1[0].toFixed(1)} ${b1[1].toFixed(1)} Q${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${b2[0].toFixed(1)} ${b2[1].toFixed(1)} Z`;
};

// Arm (slim, natural): tapered upper arm and forearm, round shoulder and elbow, darker strip for volume.
const Arm: React.FC<{sh: V2; el: V2; wr: V2; pal: NarasimhaPal; st: MannSt}> = ({sh, el, wr, pal, st}) => {
	const n1 = nrm(sh, el), n2 = nrm(el, wr);
	return (
		<g>
			<Shp d={taper(sh, el, 30, 22)} c={pal.skin} st={st} />
			<Shp d={taper(el, wr, 22, 14)} c={pal.skin} st={st} />
			{/* shoulder and elbow are soft fills with no outline, so they do not read as ring joints */}
			<Shp d={ell(sh[0], sh[1], 16, 16)} c={pal.skin} st={NO} />
			<Shp d={ell(el[0], el[1], 11, 11)} c={pal.skin} st={NO} />
			<g opacity={0.3}>
				<Shp d={taper(off(sh, n1, 10), off(el, n1, 10), 7, 6)} c={pal.skinDk} st={NO} />
				<Shp d={taper(off(el, n2, 7), off(wr, n2, 6), 4, 3.5)} c={pal.skinDk} st={NO} />
			</g>
		</g>
	);
};

// Mitten hand that holds an object: palm plus a thumb on one side. side = +1 or -1 for the thumb.
const Mitten: React.FC<{p: V2; side: number; pal: NarasimhaPal; st: MannSt}> = ({p, side, pal, st}) => (
	<g>
		<Shp d={ell(p[0], p[1], 15, 13)} c={pal.skin} st={st} />
		<Shp d={ell(p[0] + side * 10, p[1] - 5, 6, 9)} c={pal.skin} st={st} />
	</g>
);

// Clawed hand: palm at wrist, four fingers that end in dark claws, pointing along dir.
const ClawHand: React.FC<{wr: V2; dir: V2; pal: NarasimhaPal; st: MannSt}> = ({wr, dir, pal, st}) => {
	const L = Math.max(Math.hypot(dir[0], dir[1]), 1e-3);
	const d: V2 = [dir[0] / L, dir[1] / L];
	const perp: V2 = [-d[1], d[0]];
	const P: V2 = [wr[0] + d[0] * 9, wr[1] + d[1] * 9];
	const spread = [-10, -3.5, 3.5, 10];
	return (
		<g>
			<Shp d={ell(P[0], P[1], 16, 14)} c={pal.skin} st={st} />
			{spread.map((k, i) => {
				const B: V2 = [P[0] + d[0] * 6 + perp[0] * k * 0.6, P[1] + d[1] * 6 + perp[1] * k * 0.6];
				const T: V2 = [B[0] + d[0] * 28 + perp[0] * k * 0.4, B[1] + d[1] * 28 + perp[1] * k * 0.4];
				const N: V2 = lerpP(B, T, 0.5);
				return (
					<g key={`cl${i}`}>
						<Shp d={taper(B, T, 9, 6)} c={pal.skin} st={st} />
						<Shp d={taper(N, T, 6.5, 0.8)} c={pal.claw} st={NO} />
					</g>
				);
			})}
		</g>
	);
};

// Lion face: round, golden eyes with dark slit pupils, fierce brows, thick nose, open jaw with fangs.
const LionFace: React.FC<{pal: NarasimhaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		{/* small round ears, half under the crown band */}
		<Shp d={ell(336, 262, 13, 13)} c={pal.face} st={st} />
		<Shp d={ell(464, 262, 13, 13)} c={pal.face} st={st} />
		<circle cx={336} cy={262} r={6} fill={pal.faceDk} opacity={0.5} />
		<circle cx={464} cy={262} r={6} fill={pal.faceDk} opacity={0.5} />
		{/* face */}
		<Shp d={ell(400, 300, 74, 74)} c={pal.face} st={st} />
		{/* cheek tufts */}
		<path d="M328 316 Q316 322 322 336 Q332 332 336 324 Z" fill={pal.faceDk} opacity={0.5} />
		<path d="M472 316 Q484 322 478 336 Q468 332 464 324 Z" fill={pal.faceDk} opacity={0.5} />
		{/* brows: inner ends pulled down, fierce */}
		<Cap pts={[[346, 272], [390, 283]]} w={6} c={pal.brow} st={NO} />
		<Cap pts={[[454, 272], [410, 283]]} w={6} c={pal.brow} st={NO} />
		{/* golden eyes */}
		<ellipse cx={372} cy={298} rx={13} ry={8} fill={pal.eye} />
		<ellipse cx={428} cy={298} rx={13} ry={8} fill={pal.eye} />
		<ellipse cx={372} cy={298} rx={3.4} ry={7} fill={pal.pupil} />
		<ellipse cx={428} cy={298} rx={3.4} ry={7} fill={pal.pupil} />
		<circle cx={368} cy={294} r={1.8} fill={pal.hi} opacity={0.85} />
		<circle cx={424} cy={294} r={1.8} fill={pal.hi} opacity={0.85} />
		{/* muzzle and nose */}
		<ellipse cx={400} cy={346} rx={46} ry={30} fill={pal.muzzle} />
		<path d="M386 330 Q400 320 414 330 Q412 344 400 346 Q388 344 386 330 Z" fill={pal.nose} />
		<path d="M400 346 L400 357" stroke={pal.nose} strokeWidth={2.2} strokeLinecap="round" />
		{/* open jaw, fangs */}
		<path d="M362 356 Q400 384 438 356 Q426 368 400 370 Q374 368 362 356 Z" fill={pal.mouth} />
		<path d="M372 354 L378 374 L386 356 Z" fill={pal.fang} />
		<path d="M428 354 L422 374 L414 356 Z" fill={pal.fang} />
	</g>
);

// Mane: big fiery orange flame tongues around the face (three layers), darker at the bottom.
const Mane: React.FC<{pal: NarasimhaPal; st: MannSt}> = ({pal, st}) => {
	const N = 16;
	const layer = (r1: number, r0: number, half: number, col: string, shift: number, curlK: number, key: string) => (
		<g key={key}>
			{Array.from({length: N}, (_, i) => {
				const a = (i * 360) / N + shift;
				const low = Math.sin((a * Math.PI) / 180) > 0.5;
				const alt = i % 2 ? 1 : 0.86;
				const rr1 = r1 * alt * (low ? 0.78 : 1);
				return <Shp key={`${key}${i}`} d={flame(400, 300, a, r0, rr1, half, (i % 2 ? 1 : -1) * curlK)} c={col} st={st} />;
			})}
		</g>
	);
	return (
		<g>
			<Shp d={ell(400, 300, 98, 98)} c={pal.maneDk} st={st} />
			{layer(164, 62, 11, pal.mane, 0, 7, 'a')}
			{layer(138, 62, 10, pal.maneM, 11.25, 6, 'b')}
			{layer(112, 60, 9, pal.maneL, 0, 5, 'c')}
			{layer(88, 60, 7, pal.maneHot, 11.25, 4, 'd')}
		</g>
	);
};

// Gold crown on top of the lion head. Bottom edge follows the top of the skull (no gap).
const CROWN = 'M332 272 L324 222 L340 236 L356 186 L372 214 L400 150 L428 214 L444 186 L460 236 L476 222 L468 272 Q400 190 332 272 Z';
const Crown: React.FC<{pal: NarasimhaPal; st: MannSt}> = ({pal, st}) => (
	<g>
		<Shp d={CROWN} c={pal.gold} st={st} />
		<path d="M338 262 Q400 214 462 262" stroke={pal.goldDk} strokeWidth={3} fill="none" strokeLinecap="round" />
		{qpts([346, 258], [400, 222], [454, 258], 13).map((p, i) => (
			<circle key={`cd${i}`} cx={p[0]} cy={p[1]} r={i % 2 ? 1.5 : 2.2} fill={pal.goldDk} />
		))}
		<circle cx={400} cy={240} r={8} fill={pal.ruby} />
		<circle cx={397} cy={237} r={2.4} fill={pal.rubyLt} />
		<circle cx={350} cy={256} r={4} fill={pal.teal} />
		<circle cx={450} cy={256} r={4} fill={pal.teal} />
		<circle cx={400} cy={170} r={4} fill={pal.ruby} />
		<circle cx={356} cy={198} r={2.6} fill={pal.ruby} />
		<circle cx={444} cy={198} r={2.6} fill={pal.ruby} />
		<circle cx={332} cy={244} r={2.4} fill={pal.goldDk} />
		<circle cx={468} cy={244} r={2.4} fill={pal.goldDk} />
	</g>
);

// Sudarshan chakra: gold disc with a toothed rim, eight spokes, red hub.
const Chakra: React.FC<{c: V2; R: number; pal: NarasimhaPal; st: MannSt}> = ({c, R, pal, st}) => {
	const teeth: V2[] = Array.from({length: 32}, (_, k) => {
		const r = k % 2 === 0 ? R : R - 8;
		const a = (k * Math.PI) / 16 - Math.PI / 2;
		return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r] as V2;
	});
	return (
		<g>
			<Shp d={pd(teeth) + ' Z'} c={pal.chakra} st={st} />
			<circle cx={c[0]} cy={c[1]} r={R - 11} fill={pal.chakraLt} />
			{Array.from({length: 8}, (_, k) => {
				const a = (k * Math.PI) / 4;
				return (
					<line key={`sp${k}`} x1={c[0]} y1={c[1]} x2={c[0] + Math.cos(a) * (R - 12)} y2={c[1] + Math.sin(a) * (R - 12)}
						stroke={pal.spoke} strokeWidth={4} strokeLinecap="round" />
				);
			})}
			<circle cx={c[0]} cy={c[1]} r={8} fill={pal.ruby} />
			<circle cx={c[0] - 2} cy={c[1] - 2} r={2.2} fill={pal.rubyLt} />
		</g>
	);
};

// Figure, standing. Pass pal = monoNar(c) for a silhouette (figure only, no background).
export const NarasimhaFigure: React.FC<{pal?: NarasimhaPal; st?: MannSt}> = ({pal, st = NO}) => {
	const P = pal ?? NAR_PAL;
	const TORSO = 'M364 396 Q400 404 436 396 Q468 402 478 428 Q486 500 472 584 L328 584 Q314 500 322 428 Q332 402 364 396 Z';
	const TORSO_SHADE = 'M400 400 Q468 404 478 428 Q486 500 472 584 L400 584 Z';
	const LEG_L = taper([356, 600], [350, 846], 84, 70);
	const LEG_R = taper([444, 600], [450, 846], 84, 70);
	const DHOTI_TOP = 'M318 572 L482 572 Q496 640 498 700 L302 700 Q304 640 318 572 Z';
	// Upper arms, forearms, hands.
	const SH_UL: V2 = [326, 432], EL_UL: V2 = [268, 392], WR_UL: V2 = [236, 336];
	const SH_UR: V2 = [474, 432], EL_UR: V2 = [534, 392], WR_UR: V2 = [562, 338];
	const SH_LL: V2 = [322, 478], EL_LL: V2 = [286, 540], WR_LL: V2 = [280, 598];
	const SH_LR: V2 = [478, 478], EL_LR: V2 = [520, 536], WR_LR: V2 = [526, 592];
	// Conch (shankh) in the upper-left hand; chakra (sudarshan) in the upper-right hand.
	const CONCH_B: V2 = [232, 332], CONCH_T: V2 = [186, 256];
	const CHAKRA_C: V2 = [586, 296];
	const garland = qpts([340, 410], [400, 500], [460, 410], 17);
	return (
		<g>
			{/* fiery mane behind the head and over the upper chest; neck skin under the chin */}
			<Mane pal={P} st={st} />
			<Cap pts={[[400, 344], [400, 406]]} w={54} c={P.skin} st={st} />
			{/* legs and dhoti (yellow silk, pleats, pattern row, fringe hem) */}
			<Shp d={LEG_L} c={P.yellow} st={st} />
			<Shp d={LEG_R} c={P.yellow} st={st} />
			<Shp d={DHOTI_TOP} c={P.yellow} st={st} />
			<Cap pts={[[400, 612], [400, 846]]} w={3} c={P.yellowDk} st={NO} />
			<Cap pts={[[364, 626], [360, 740], [366, 846]]} w={3} c={P.yellowDk} st={NO} />
			<Cap pts={[[436, 626], [440, 740], [434, 846]]} w={3} c={P.yellowDk} st={NO} />
			<Cap pts={[[330, 606], [326, 700]]} w={2.6} c={P.yellowLt} st={NO} />
			<Cap pts={[[470, 606], [474, 700]]} w={2.6} c={P.yellowLt} st={NO} />
			{Array.from({length: 9}, (_, i) => (
				<circle key={`pt${i}`} cx={326 + i * 18} cy={772} r={2.4} fill={P.yellowDk} />
			))}
			{Array.from({length: 13}, (_, i) => (
				<path key={`hm${i}`} d={`M${318 + i * 12} 846 l4 8 l4 -8`} fill={P.sash} opacity={0.9} />
			))}
			{/* feet on the floor */}
			<Shp d={ell(342, 862, 34, 12)} c={P.skin} st={st} />
			<Shp d={ell(458, 862, 34, 12)} c={P.skin} st={st} />
			{/* torso: strong chest and shoulders */}
			<Shp d={TORSO} c={P.skin} st={st} />
			<g opacity={0.28}><Shp d={TORSO_SHADE} c={P.skinDk} st={NO} /></g>
			<path d="M356 452 Q378 472 398 456" stroke={P.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
			<path d="M444 452 Q422 472 402 456" stroke={P.skinDk} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
			<path d="M378 532 Q400 540 422 532" stroke={P.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.45} />
			<path d="M384 554 Q400 562 416 554" stroke={P.skinDk} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.45} />
			{/* waist sash with pattern row */}
			<Shp d={rr(322, 570, 156, 20, 6)} c={P.sash} st={st} />
			{Array.from({length: 13}, (_, i) => (
				<circle key={`ws${i}`} cx={332 + i * 12} cy={580} r={1.8} fill={P.yellowLt} />
			))}
			{/* garland of marigolds, red bead at the centre */}
			{garland.map((p, i) => (
				<circle key={`gl${i}`} cx={p[0]} cy={p[1]} r={i % 2 ? 3.2 : 4.2} fill={P.flower} stroke={P.flowerDk} strokeWidth={1} />
			))}
			<circle cx={400} cy={456} r={7.5} fill={P.ruby} />
			{/* upper arms: slim, armlets on each */}
			<Arm sh={SH_UL} el={EL_UL} wr={WR_UL} pal={P} st={st} />
			<Cap pts={band(SH_UL, EL_UL, 0.42, 11)} w={6} c={P.gold} st={st} />
			<Arm sh={SH_UR} el={EL_UR} wr={WR_UR} pal={P} st={st} />
			<Cap pts={band(SH_UR, EL_UR, 0.42, 11)} w={6} c={P.gold} st={st} />
			{/* lower arms */}
			<Arm sh={SH_LL} el={EL_LL} wr={WR_LL} pal={P} st={st} />
			<Arm sh={SH_LR} el={EL_LR} wr={WR_LR} pal={P} st={st} />
			{/* conch in the upper-left hand */}
			<Shp d={taper(CONCH_B, CONCH_T, 34, 12)} c={P.conch} st={st} />
			<g opacity={0.35}>
				<Shp d={taper(off(CONCH_B, nrm(CONCH_B, CONCH_T), 10), off(CONCH_T, nrm(CONCH_B, CONCH_T), 4), 8, 4)} c={P.conchDk} st={NO} />
			</g>
			<Cap pts={band(CONCH_B, CONCH_T, 0.36, 15)} w={3} c={P.conchDk} st={NO} />
			<Cap pts={band(CONCH_B, CONCH_T, 0.62, 10)} w={3} c={P.conchDk} st={NO} />
			<Mitten p={[228, 332]} side={-1} pal={P} st={st} />
			{/* upper-right hand holds the chakra rim */}
			<Chakra c={CHAKRA_C} R={44} pal={P} st={st} />
			<Mitten p={[566, 334]} side={1} pal={P} st={st} />
			{/* lower hands: sharp claws */}
			<ClawHand wr={WR_LL} dir={[0.12, 1]} pal={P} st={st} />
			<ClawHand wr={WR_LR} dir={[0.28, 1]} pal={P} st={st} />
			{/* lion head, crown on top */}
			<LionFace pal={P} st={st} />
			<Crown pal={P} st={st} />
		</g>
	);
};

// Background: twilight sky, setting sun, broken stone pillar (he comes out of it), side stumps, floor, sparks, dust.
export const NarasimhaBG: React.FC = () => {
	const sparks = Array.from({length: 34}, (_, i) => ({
		x: 40 + rnd(i) * 720, y: 60 + rnd(i + 100) * 640, r: 1.4 + rnd(i + 200) * 2.6, c: rnd(i + 300) > 0.5 ? BG.spark1 : BG.spark2,
	}));
	return (
		<g>
			<defs>
				<linearGradient id="narSky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor={BG.skyTop} />
					<stop offset="55%" stopColor={BG.skyMid} />
					<stop offset="100%" stopColor={BG.skyLow} />
				</linearGradient>
			</defs>
			<rect x={-200} y={-200} width={1200} height={1400} fill="url(#narSky)" />
			{/* setting sun behind the figure */}
			<circle cx={400} cy={322} r={282} fill={BG.sunGlow} opacity={0.3} />
			<circle cx={400} cy={322} r={236} fill={BG.sun} />
			<path d="M178 300 Q400 240 622 300" stroke={BG.skyMid} strokeWidth={14} fill="none" opacity={0.25} />
			{/* far side stumps (broken tops) */}
			<path d="M20 880 L20 400 L44 384 L62 410 L90 378 L130 396 L130 880 Z" fill={BG.stump} opacity={0.85} />
			<path d="M670 880 L670 370 L700 352 L716 378 L744 344 L780 366 L780 880 Z" fill={BG.stump} opacity={0.85} />
			{/* central broken pillar: jagged top, cracks, a chunk falling off */}
			<path d="M236 880 L236 334 L256 318 L272 296 L300 316 L322 282 L350 306 L372 270 L400 300 L420 262 L446 296 L468 280 L494 312 L520 292 L540 318 L564 308 L564 880 Z" fill={BG.pillar} />
			<path d="M236 334 L256 318 L272 296 L300 316 L322 282 L350 306 L372 270 L400 300 L420 262 L446 296 L468 280 L494 312 L520 292 L540 318 L564 308 L564 330 L540 340 L520 316 L494 336 L468 300 L446 322 L420 286 L400 318 L372 292 L350 320 L322 300 L300 332 L272 316 L256 336 Z" fill={BG.pillarLt} opacity={0.55} />
			<path d="M330 420 L344 520 L330 610 L352 700" stroke={BG.pillarDk} strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d="M480 380 L470 500 L486 600 L470 720" stroke={BG.pillarDk} strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d="M236 600 L268 590 L252 640 Z" fill={BG.pillarDk} opacity={0.6} />
			<path d="M572 520 L560 560 L586 566 Z" fill={BG.pillarDk} opacity={0.6} />
			{/* floor and rubble */}
			<ellipse cx={400} cy={900} rx={470} ry={110} fill={BG.floor} />
			<ellipse cx={400} cy={884} rx={360} ry={58} fill={BG.floorDk} opacity={0.5} />
			<path d="M170 868 L192 846 L214 866 Z" fill={BG.stone} />
			<path d="M600 862 L624 838 L646 864 Z" fill={BG.stone} />
			<path d="M262 884 L280 870 L298 888 Z" fill={BG.stone} opacity={0.8} />
			<path d="M520 890 L536 876 L552 892 Z" fill={BG.stone} opacity={0.8} />
			{/* dust: soft clouds near the floor and around the pillar top */}
			{[[150, 850, 90, 16], [640, 846, 100, 18], [300, 874, 70, 12], [500, 880, 80, 14], [400, 276, 150, 22], [250, 300, 60, 14], [560, 282, 56, 12]].map(([x, y, rx, ry], i) => (
				<ellipse key={`du${i}`} cx={x} cy={y} rx={rx} ry={ry} fill={BG.dust} opacity={0.12 + (i % 3) * 0.04} />
			))}
			{/* sparks */}
			{sparks.map((s, i) => (
				<circle key={`sp${i}`} cx={s.x} cy={s.y} r={s.r} fill={s.c} opacity={0.9} />
			))}
		</g>
	);
};

// Background and figure, for stills.
export const NarasimhaScene: React.FC<{st?: MannSt}> = ({st = NO}) => (
	<g>
		<NarasimhaBG />
		<NarasimhaFigure st={st} />
	</g>
);
