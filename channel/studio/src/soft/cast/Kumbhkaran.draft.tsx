import React from 'react';

// Kumbhkaran (draft sample, 2026-11-16). Own shapes and own costume: grey giant, mustard dhoti with cream dot V-rows,
// rust sash, five-tier gold crown with its base on the hairline (no gap), small head, big belly.
// Self-contained: does not edit soft/Mannequin.tsx, SoftPuppet.tsx, Ravana.tsx or any published still.
// Units: H = 100 (crown tip y=0, sole y=100). Figure centred on x=0. Head faces the viewer's right.
// Prop s = pixels per unit (s=5.6 gives a 560 px tall figure). Outline = one ink line around the whole silhouette
// (SVG filter), so there are no seams at the joints. Stroke widths are in units, so they scale with s.

export const KUMB_H = 100; // named height constant (units). Change here only.

export const KUMB_PAL = {
	skin: '#7C8187',
	skinDk: '#565B62',
	face: '#8E949A',
	faceDk: '#6A7077',
	ink: '#2B2118',
	cloth: '#D9B554',
	clothDk: '#A9822F',
	gold: '#E2B84A',
	goldDk: '#9C7324',
	red: '#B9382B',
	cream: '#FFF4D6',
	rust: '#8E4B2A',
	rustDk: '#5E2E18',
	green: '#2E9A6A',
	teal: '#5FC9D6',
	jewelRed: '#C0392B',
	bark: '#6B4426',
	barkDk: '#4E3018',
	hair: '#2A2320',
	tine: '#D8B25A',
};
export type KumbPal = typeof KUMB_PAL;
export type KumbMood = 'stern' | 'angry' | 'sad' | 'joy' | 'sleep';
export type KumbPose = 'stand' | 'asleep';
export type KumbOpts = {pose?: KumbPose; mood?: KumbMood; outline?: boolean; pal?: Partial<KumbPal>; mono?: string; f?: number; id?: string};

type P = [number, number];
type St = {c: KumbPal; mono?: string};

const F = (st: St, col: string) => st.mono ?? col;
const det = (st: St) => !st.mono;
const nrm = (a: P, b: P): P => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const L = Math.hypot(dx, dy) || 1;
	return [-dy / L, dx / L];
};
const off = (p: P, n: P, d: number): P => [p[0] + n[0] * d, p[1] + n[1] * d];
const pt = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L') + ' Z';

// Tapered limb with round ends. The far side gets a darker shade (volume).
const Limb: React.FC<{a: P; b: P; wa: number; wb: number; col: string; sh: string; st: St}> = ({a, b, wa, wb, col, sh, st}) => {
	const n = nrm(a, b);
	const c = F(st, col);
	return (
		<g>
			<circle cx={a[0]} cy={a[1]} r={wa / 2} fill={c} />
			<path d={poly([off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)])} fill={c} />
			<circle cx={b[0]} cy={b[1]} r={wb / 2} fill={c} />
			{det(st) && <path d={poly([off(a, n, -wa * 0.2), off(a, n, -wa / 2), off(b, n, -wb / 2), off(b, n, -wb * 0.2)])} fill={sh} opacity={0.75} />}
		</g>
	);
};

// Ring joint: a circle with a dot.
const Ring: React.FC<{p: P; r: number; st: St}> = ({p, r, st}) => (
	<g>
		<circle cx={p[0]} cy={p[1]} r={r} fill={F(st, st.c.skin)} />
		{det(st) && <circle cx={p[0]} cy={p[1]} r={r} fill="none" stroke={st.c.ink} strokeWidth={0.45} />}
		{det(st) && <circle cx={p[0]} cy={p[1]} r={r * 0.3} fill={st.c.ink} />}
	</g>
);

// Gold armlet or anklet across a limb (w = limb width at that point).
const Band: React.FC<{a: P; b: P; t: number; w: number; st: St}> = ({a, b, t, w, st}) => {
	const c = pt(a, b, t);
	const n = nrm(a, b);
	const p1 = off(c, n, w / 2 + 0.5);
	const p2 = off(c, n, -(w / 2 + 0.5));
	return <path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={F(st, st.c.gold)} strokeWidth={1.7} />;
};

const brow: Record<KumbMood, string> = {
	stern: 'M1.2 17.5 Q4.6 15.4 7.4 17.3',
	angry: 'M1 15.6 L7.4 18.2',
	sad: 'M1 18.6 Q4 15.4 7.4 17.8',
	joy: 'M1.5 17.5 Q4.5 16.2 7.2 17.3',
	sleep: 'M1.5 18 Q4.5 17.4 7.2 18',
};
const eyeLid: Record<KumbMood, string> = {
	stern: 'M1.8 19.9 Q4.1 21.2 6.3 19.8',
	angry: 'M1.8 20 L6.3 20.4',
	sad: 'M1.8 20.5 Q4 19.5 6.3 20.3',
	joy: 'M1.8 20.3 Q4 18.6 6.3 20.2',
	sleep: 'M1.8 19.9 Q4.1 21.2 6.3 19.8',
};
const mouthLine: Record<KumbMood, string> = {
	stern: 'M4.5 27 L8.2 26.6',
	angry: 'M4.3 27.4 Q6.3 25.9 8.4 26.8',
	sad: 'M4.5 27.6 Q6.3 25.7 8.2 27.4',
	joy: 'M4.4 26.6 Q6.3 28.6 8.4 26.4',
	sleep: '',
};

const Crown: React.FC<{st: St}> = ({st}) => {
	const c = st.c;
	const jewels = [c.jewelRed, c.green, c.teal, c.jewelRed, c.green];
	return (
		<g transform="translate(0.4 0)">
			{[0, 1, 2, 3, 4].map((i) => {
				const yb = 13.4 - i * 2.4;
				const yt = yb - 2.4;
				const hb = 6.5 - i * 1.1;
				const ht = hb - 1.1;
				const jx = ((hb + ht) / 2) * 0.62;
				return (
					<g key={i}>
						<path d={poly([[-hb, yb], [hb, yb], [ht, yt], [-ht, yt]])} fill={F(st, c.gold)} />
						{det(st) && <path d={`M${-hb} ${yb} L${hb} ${yb}`} stroke={c.goldDk} strokeWidth={0.5} />}
						{det(st) && <circle cx={0} cy={yt + 1.2} r={0.62} fill={jewels[i]} />}
						{det(st) && <circle cx={-jx} cy={yt + 1.2} r={0.34} fill={c.cream} />}
						{det(st) && <circle cx={jx} cy={yt + 1.2} r={0.34} fill={c.cream} />}
					</g>
				);
			})}
			<path d={poly([[-1, 1.5], [0, 0], [1, 1.5]])} fill={F(st, c.gold)} />
			{/* small red leaf at the back (viewer's left), attached to the crown side */}
			<path d="M-6.1 11.5 Q-10.6 8.6 -11.4 4.6 Q-8.6 6.4 -5.9 8.4 Z" fill={F(st, c.red)} />
		</g>
	);
};

export const KumbFigure: React.FC<KumbOpts> = ({pose = 'stand', mood = 'stern', outline = true, pal, mono, f = 0, id = 'kumbOl'}) => {
	const c: KumbPal = {...KUMB_PAL, ...(pal ?? {})};
	const st: St = {c, mono};
	const asleep = pose === 'asleep';
	const m: KumbMood = asleep && mood === 'stern' ? 'sleep' : mood;
	const breath = Math.sin(f / 14) * 0.6; // about one unit up and down
	const ink = outline && !mono;
	const skin = F(st, c.skin);

	const body = (
		<g>
			{/* raised right arm (viewer's right), fist at crown-to-chin height */}
			<Limb a={[16, 34]} b={[27, 30]} wa={11} wb={10} col={c.skin} sh={c.skinDk} st={st} />
			<Limb a={[27, 30]} b={[26, 20]} wa={10} wb={7.5} col={c.skin} sh={c.skinDk} st={st} />
			<Blob p={[26, 16.6]} rx={4} ry={4.6} fill={skin} />
			<Band a={[16, 34]} b={[27, 30]} t={0.35} w={11} st={st} />
			<Band a={[16, 34]} b={[27, 30]} t={0.7} w={10} st={st} />
			<Band a={[27, 30]} b={[26, 20]} t={0.3} w={9} st={st} />
			<Ring p={[27, 30]} r={2} st={st} />
			<Ring p={[16, 34]} r={2.2} st={st} />

			{/* legs: thick, short, wide stance; feet flat on the ground */}
			<Limb a={[-9, 72]} b={[-14, 85]} wa={15} wb={13} col={c.skin} sh={c.skinDk} st={st} />
			<Limb a={[-14, 85]} b={[-15, 94]} wa={13} wb={8} col={c.skin} sh={c.skinDk} st={st} />
			<Limb a={[9, 72]} b={[14, 85]} wa={15} wb={13} col={c.skin} sh={c.skinDk} st={st} />
			<Limb a={[14, 85]} b={[15, 94]} wa={13} wb={8} col={c.skin} sh={c.skinDk} st={st} />
			<Ring p={[-14, 85]} r={2.3} st={st} />
			<Ring p={[14, 85]} r={2.3} st={st} />
			<Ring p={[-15, 94]} r={1.6} st={st} />
			<Ring p={[15, 94]} r={1.6} st={st} />
			<Band a={[-14, 85]} b={[-15, 94]} t={0.75} w={8} st={st} />
			<Band a={[14, 85]} b={[15, 94]} t={0.75} w={8} st={st} />
			<rect x={-21.5} y={94.2} width={14} height={5.8} rx={2.8} fill={skin} />
			<rect x={8.5} y={94.2} width={14} height={5.8} rx={2.8} fill={skin} />
			{det(st) && <rect x={-21.5} y={98.6} width={14} height={1.4} rx={0.7} fill={c.skinDk} opacity={0.6} />}
			{det(st) && <rect x={8.5} y={98.6} width={14} height={1.4} rx={0.7} fill={c.skinDk} opacity={0.6} />}

			{/* long dark hair pulled back, behind the neck */}
			<path d="M-6.2 14 C-9.6 17 -9.8 24 -8.8 31.5 L-4.6 33.8 L-2.2 30 C-4.2 26.5 -5 21 -4.9 16 Z" fill={F(st, c.hair)} />

			{/* chest and big round belly (belly is wider than the shoulders) */}
			<path d="M-17 33 Q0 29 17 33 Q19.5 40 17 45 L-15 45 Q-19 40 -17 33 Z" fill={skin} />
			<ellipse cx={1.5} cy={49} rx={24.5} ry={10 + breath} fill={skin} />
			{det(st) && <ellipse cx={6} cy={54} rx={19} ry={3.8} fill={c.skinDk} opacity={0.55} />}
			{det(st) && <path d="M-16 44 Q0 40 22.5 44" fill="none" stroke={c.ink} strokeWidth={0.45} />}
			{det(st) && <path d="M-7 56.5 Q4 59.2 15.5 55.5" fill="none" stroke={c.ink} strokeWidth={0.5} strokeLinecap="round" />}
			{det(st) && <circle cx={3} cy={50.5} r={0.9} fill={c.skinDk} />}
			{det(st) && <path d="M-10 37.5 Q-5 40.5 -1 38.5 M4 37 Q8 40 12 37.5" fill="none" stroke={c.skinDk} strokeWidth={0.5} strokeLinecap="round" />}

			{/* dhoti: mustard, cream dot V-rows in 2 sizes, fold lines, red hem with fringe */}
			<path d={poly([[-21, 57], [21, 57], [23, 70], [21.5, 78], [-21.5, 78], [-23, 70]])} fill={F(st, c.cloth)} />
			{det(st) && <path d={poly([[9, 57], [21, 57], [23, 70], [21.5, 78], [11, 78], [13, 68]])} fill={c.clothDk} opacity={0.55} />}
			{det(st) && [62.5, 67.5, 72.5].map((row) =>
				[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
					const x = -17.5 + k * 5;
					return <circle key={`${row}-${k}`} cx={x} cy={row + Math.abs(x) * 0.14} r={k % 2 ? 0.55 : 0.85} fill={c.cream} />;
				}),
			)}
			{det(st) && <path d="M-12 58 Q-14 68 -13.5 77 M-3.5 58 Q-4.5 68 -4 77 M6 58 Q7.5 68 8.5 77" fill="none" stroke={c.clothDk} strokeWidth={0.55} strokeLinecap="round" />}
			<rect x={-21.5} y={76.4} width={43} height={1.9} fill={F(st, c.red)} />
			{det(st) && [-20, -17.5, -15, -12.5, -10, -7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20].map((x) => (
				<path key={x} d={`M${x} 78.2 L${x} 80`} stroke={c.red} strokeWidth={0.45} />
			))}

			{/* red cloth triangle between the legs, from the belt */}
			<path d={poly([[-2.8, 57], [2.8, 57], [0.2, 84]])} fill={F(st, c.red)} />
			{det(st) && <path d="M0 58 L0.2 83" stroke={c.clothDk} strokeWidth={0.45} />}

			{/* belt: gold with dots, under the belly */}
			<rect x={-21.5} y={56.2} width={43} height={2.6} rx={0.4} fill={F(st, c.gold)} />
			{det(st) && [-19, -16.6, -14.2, -11.8, -9.4, -7, -4.6, -2.2, 0.2, 2.6, 5, 7.4, 9.8, 12.2, 14.6, 17, 19].map((x) => (
				<circle key={x} cx={x} cy={57.5} r={0.32} fill={c.cream} />
			))}

			{/* rust sash: left shoulder over chest and belly to right hip, gold tassel, dotted gold edge */}
			<Limb a={[-13, 33]} b={[18.5, 58]} wa={3.6} wb={3.6} col={c.rust} sh={c.rustDk} st={st} />
			{det(st) && [0.08, 0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92].map((t, i) => {
				const p = pt([-13, 33], [18.5, 58], t);
				const n = nrm([-13, 33], [18.5, 58]);
				const q1 = off(p, n, 1.45);
				const q2 = off(p, n, -1.45);
				return (
					<g key={i}>
						<circle cx={q1[0]} cy={q1[1]} r={0.3} fill={c.gold} />
						<circle cx={q2[0]} cy={q2[1]} r={0.3} fill={c.gold} />
					</g>
				);
			})}
			<path d="M18.5 58.5 L19.4 63.2" stroke={c.gold} strokeWidth={0.6} />
			<circle cx={19.6} cy={64} r={1.05} fill={c.gold} />

			{/* neck and dotted gold necklace */}
			<rect x={-4.5} y={25} width={9} height={8} fill={skin} />
			{det(st) && [0, 1, 2, 3, 4, 5, 6].map((i) => {
				const t = i / 6;
				const x = -7.5 + 15 * t;
				const y = (1 - t) * (1 - t) * 31 + 2 * t * (1 - t) * 35 + t * t * 31;
				return <circle key={i} cx={x} cy={y} r={0.55} fill={c.gold} />;
			})}

			{/* head: small for the body. Face is the 'face' colour, jaw shade underneath */}
			<path d="M-6.5 17 C-6.5 13.6 -3.2 12.4 0.2 12.4 C4 12.4 7 14 7.4 17 L7.7 18.2 L10.1 21.2 L7.7 21.8 C8.2 23.4 8.2 25 7.2 26.3 C5.8 27.9 2.2 28.2 -0.8 27.6 C-4.2 27 -6.5 24.2 -6.5 20.5 Z" fill={F(st, c.face)} />
			{det(st) && <path d="M-6.5 22 C-5.5 26.5 -2 28 2 27.6 C-1.5 26 -3.8 24.5 -4.6 21 Z" fill={c.faceDk} opacity={0.5} />}
			{det(st) && <path d="M-5.5 16.5 C-3.5 14.8 1 14.6 4 16.6" fill="none" stroke={c.hair} strokeWidth={0.35} opacity={0.5} />}
			{/* top-knot under the crown */}
			<ellipse cx={0.4} cy={12.6} rx={2.4} ry={1.8} fill={F(st, c.hair)} />
			{/* ear, gold ring earring with red centre dot */}
			{det(st) && <ellipse cx={0.6} cy={20.6} rx={1.5} ry={2.5} fill={c.faceDk} stroke={c.ink} strokeWidth={0.3} />}
			{det(st) && <circle cx={0.6} cy={23.7} r={1.45} fill="none" stroke={c.gold} strokeWidth={0.7} />}
			{det(st) && <circle cx={0.6} cy={23.7} r={0.5} fill={c.jewelRed} />}
			{/* heavy brow, closed eye, nostril, moustache with drooping ends, firm mouth */}
			{det(st) && <path d={brow[m]} fill="none" stroke={c.ink} strokeWidth={1.1} strokeLinecap="round" />}
			{det(st) && <path d={eyeLid[m]} fill="none" stroke={c.ink} strokeWidth={0.6} strokeLinecap="round" />}
			{det(st) && <circle cx={7.2} cy={21.6} r={0.35} fill={c.skinDk} />}
			{det(st) && <path d="M2.6 23.1 Q6.4 21.1 9.9 22.7 L10.6 25.6 Q7.2 23.9 3.6 25.6 Z" fill={c.hair} />}
			{det(st) && (m === 'sleep'
				? <path d="M5.2 27 Q6.3 28.6 7.6 27 Z" fill={c.ink} />
				: <path d={mouthLine[m]} fill="none" stroke={c.ink} strokeWidth={0.55} strokeLinecap="round" />)}
			{det(st) && (m === 'stern' || m === 'angry') && <rect x={7} y={26.9} width={0.6} height={0.7} fill={c.cream} />}

			{/* crown: base on the hairline, covers the top of the head, no gap */}
			<Crown st={st} />

			{/* left arm (holds the trident): two armlets above the elbow, one on the forearm */}
			<Limb a={[-16, 35]} b={[-20.5, 47]} wa={11} wb={10} col={c.skin} sh={c.skinDk} st={st} />
			<Limb a={[-20.5, 47]} b={[-21.5, 57]} wa={10} wb={7.2} col={c.skin} sh={c.skinDk} st={st} />
			<Band a={[-16, 35]} b={[-20.5, 47]} t={0.3} w={11} st={st} />
			<Band a={[-16, 35]} b={[-20.5, 47]} t={0.62} w={10} st={st} />
			<Band a={[-20.5, 47]} b={[-21.5, 57]} t={0.5} w={8} st={st} />
			<Ring p={[-20.5, 47]} r={2.1} st={st} />
			<Ring p={[-16, 35]} r={2.3} st={st} />

			{/* trident: thin shaft, three bold tines, one crossbar. Held by the mitten hand below */}
			{!asleep && (
				<g>
					<Limb a={[-23.5, 69]} b={[-23.5, 47]} wa={0.9} wb={0.9} col={c.bark} sh={c.barkDk} st={st} />
					<path d={poly([[-24.8, 47.6], [-23.5, 40.5], [-22.2, 47.6]])} fill={F(st, c.tine)} />
					<path d={poly([[-24.6, 47.6], [-28.4, 42.6], [-26.8, 42], [-23.9, 45.6]])} fill={F(st, c.tine)} />
					<path d={poly([[-22.4, 47.6], [-18.6, 42.6], [-20.2, 42], [-23.1, 45.6]])} fill={F(st, c.tine)} />
					<rect x={-26} y={46.2} width={5} height={1.3} fill={F(st, c.tine)} />
				</g>
			)}
			{/* left mitten hand, over the shaft (grip) */}
			<Blob p={[-21.5, 61.5]} rx={4} ry={4.8} fill={skin} />
		</g>
	);

	const shadow = !mono && (asleep
		? <ellipse cx={50} cy={27} rx={56} ry={3.5} fill="#000" opacity={0.3} />
		: <ellipse cx={0} cy={100} rx={40} ry={3} fill="#000" opacity={0.3} />);

	return (
		<g>
			{ink && (
				<defs>
					<filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
						<feMorphology in="SourceAlpha" operator="dilate" radius={0.7} result="grow" />
						<feFlood floodColor={c.ink} />
						<feComposite in2="grow" operator="in" result="edge" />
						<feMerge>
							<feMergeNode in="edge" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>
			)}
			{!asleep && shadow}
			<g transform={asleep ? 'translate(-50 0)' : undefined}>
				{asleep && shadow}
				<g filter={ink ? `url(#${id})` : undefined}>
					{asleep ? <g transform="rotate(-90)">{body}</g> : body}
				</g>
			</g>
		</g>
	);
};

// Blob helper (mitten hands, fists).
const Blob: React.FC<{p: P; rx: number; ry: number; fill: string}> = ({p, rx, ry, fill}) => (
	<ellipse cx={p[0]} cy={p[1]} rx={rx} ry={ry} fill={fill} />
);

// Scene-free figure. x = centre line, y = crown tip line (feet are at y + 100 * s), s = px per unit. flip mirrors it.
export const Kumbhkaran: React.FC<KumbOpts & {x?: number; y?: number; s?: number; flip?: boolean}> = ({x = 0, y = 0, s = 1, flip = false, ...o}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
		<KumbFigure {...o} />
	</g>
);
