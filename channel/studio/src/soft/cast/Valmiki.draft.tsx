// Valmiki (draft sample, 2026-11-16). Own shapes: seated sage, palm-leaf manuscript and stylus.
// NOT a copy of the reference. Self-contained: does not edit soft/Mannequin.tsx, SoftPuppet.tsx or Root.tsx.
// Units: seat base at y=706, crown top near y=68, figure centred near x=320 (scene cy=385).
// Mukut rule: the crown base sits at the hairline (y 206) and covers the top of the skull. Nothing floats above the head.
import React from 'react';

export const VAL = {
	skin: '#c8a076',
	skinShade: '#a87a55',
	white: '#ece9e0',
	whiteShade: '#c7c2b4',
	gold: '#d4a94a',
	goldDark: '#6b4a1f',
	red: '#b8322a',
	cream: '#f2e6c0',
	lap: '#c9a24e',
	lapShade: '#a57f36',
	seat: '#cfa654',
	seatShade: '#a07a35',
	leaf: '#efe6c8',
	leafLine: '#9b927a',
	stylus: '#bfc4c8',
	ink: '#4a3520',
	mouth: '#7a4530',
	bgKhaki: '#a39560',
	bgGlow: '#c2b07a',
	hills: '#7e7350',
};

type P = [number, number];
export type ValMood = 'calm' | 'reading' | 'speaking';
export type ValOpts = {outline?: boolean; mood?: ValMood; mono?: string};
type St = {ol: boolean; mono?: string; mood: ValMood};

const dirN = (a: P, b: P): P => {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const L = Math.hypot(dx, dy) || 1;
	return [-dy / L, dx / L];
};
const off = (p: P, n: P, d: number): P => [p[0] + n[0] * d, p[1] + n[1] * d];
const at = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';

// Two layers: outline (thick ink under the fill) and fill (with details). Mono = one flat silhouette colour.
const Both: React.FC<{st: St; fill: string; draw: (f: string, detail: boolean) => React.ReactNode}> = ({st, fill, draw}) => {
	if (st.mono) return <>{draw(st.mono, false)}</>;
	return (
		<>
			{st.ol && (
				<g stroke={VAL.ink} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
					{draw(VAL.ink, false)}
				</g>
			)}
			<g>{draw(fill, true)}</g>
		</>
	);
};

// Tapered limb with round ends and a darker far side (volume).
const Limb: React.FC<{st: St; a: P; b: P; wa: number; wb: number}> = ({st, a, b, wa, wb}) => {
	const n = dirN(a, b);
	const body = poly([off(a, n, wa / 2), off(b, n, wb / 2), off(b, n, -wb / 2), off(a, n, -wa / 2)]);
	const shade = poly([off(a, n, -wa / 2), off(b, n, -wb / 2), off(b, n, -wb * 0.2), off(a, n, -wa * 0.2)]);
	return (
		<Both
			st={st}
			fill={VAL.skin}
			draw={(f, d) => (
				<g fill={f}>
					<circle cx={a[0]} cy={a[1]} r={wa / 2} />
					<circle cx={b[0]} cy={b[1]} r={wb / 2} />
					<path d={body} />
					{d && <path d={shade} fill={VAL.skinShade} />}
				</g>
			)}
		/>
	);
};

// Ring joint: a circle with a dot.
const Ring: React.FC<{st: St; p: P; r: number}> = ({st, p, r}) => {
	const line = st.ol ? VAL.ink : VAL.skinShade;
	return (
		<Both
			st={st}
			fill={VAL.skin}
			draw={(f, d) => (
				<g>
					<circle cx={p[0]} cy={p[1]} r={r} fill={f} stroke={d ? line : undefined} strokeWidth={d ? 3 : undefined} />
					{d && <circle cx={p[0]} cy={p[1]} r={r * 0.3} fill={line} />}
				</g>
			)}
		/>
	);
};

// Gold band across a limb (armlet or bangle).
const Band: React.FC<{a: P; b: P; t: number; w: number}> = ({a, b, t, w}) => {
	const m = at(a, b, t);
	const n = dirN(a, b);
	const p1 = off(m, n, w / 2 + 2);
	const p2 = off(m, n, -(w / 2 + 2));
	return <path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={VAL.gold} strokeWidth={7} strokeLinecap="butt" />;
};

const Dots: React.FC<{pts: P[]; r: number; c: string}> = ({pts, r, c}) => (
	<g fill={c}>
		{pts.map((p, i) => (
			<circle key={i} cx={p[0]} cy={p[1]} r={r} />
		))}
	</g>
);

// Dots along an arc that rises in the middle (follows a dome such as the crown).
const arcUp = (cx: number, yc: number, hw: number, step: number, lift: number): P[] => {
	const out: P[] = [];
	for (let x = cx - hw + 8; x <= cx + hw - 8; x += step) out.push([x, yc - lift * (1 - ((x - cx) / hw) ** 2)]);
	return out;
};

// Head in profile, facing the viewer's right. Crown is drawn on top of it.
const HEAD =
	'M232 214 Q240 176 282 176 Q326 178 336 212 L338 228 Q342 232 340 240 L352 262 L340 266 Q344 272 340 278 L338 282 Q336 286 332 288 L330 298 Q326 312 310 314 L286 318 Q262 318 254 296 Q230 270 232 214 Z';

const EYE: Record<ValMood, {lid: string; pupil: P; brow: string; lash: string; mouth: 'line' | 'open'; mouthD: string}> = {
	calm: {lid: 'M314 240 Q326 230 338 238', pupil: [327, 241], brow: 'M316 226 Q326 220 340 224', lash: 'M316 243 Q327 247 336 242', mouth: 'line', mouthD: 'M332 288 Q338 290 343 286'},
	reading: {lid: 'M314 243 Q326 237 338 242', pupil: [327, 244], brow: 'M314 230 Q326 224 340 228', lash: 'M316 246 Q327 249 336 245', mouth: 'line', mouthD: 'M333 289 Q338 289 342 287'},
	speaking: {lid: 'M314 240 Q326 230 338 238', pupil: [327, 241], brow: 'M316 223 Q326 216 340 221', lash: 'M316 243 Q327 247 336 242', mouth: 'open', mouthD: ''},
};

export const ValFigure: React.FC<ValOpts> = ({outline = false, mood = 'calm', mono}) => {
	const st: St = {ol: outline && !mono, mono, mood};
	const E = EYE[mood];
	const beads = Array.from({length: 9}, (_, i) => {
		const x = 256 + i * 9;
		return [x, 340 + 8 * (1 - ((x - 290) / 36) ** 2)] as P;
	});
	return (
		<g>
			{/* seat (cushion) */}
			<Both
				st={st}
				fill={VAL.seat}
				draw={(f, d) => (
					<g>
						<rect x={100} y={610} width={352} height={96} rx={46} fill={f} />
						{d && <rect x={112} y={676} width={328} height={22} rx={11} fill={VAL.seatShade} opacity={0.55} />}
						{d &&
							[126, 426].map((x) => (
								<g key={x}>
									<circle cx={x} cy={664} r={9} fill={VAL.gold} stroke={VAL.goldDark} strokeWidth={2.5} />
									<circle cx={x} cy={664} r={3.2} fill={VAL.goldDark} />
								</g>
							))}
					</g>
				)}
			/>

			{/* long white hair behind the back and shoulder */}
			<Both
				st={st}
				fill={VAL.white}
				draw={(f, d) => (
					<g>
						<path d="M236 190 Q218 250 204 300 Q196 340 214 362 Q236 372 250 350 Q258 320 258 280 Q252 230 252 200 Z" fill={f} />
						{d && <path d="M204 300 Q196 340 214 362 Q236 372 250 350 Q226 344 218 320 Q212 306 204 300 Z" fill={VAL.whiteShade} />}
					</g>
				)}
			/>

			{/* torso: bare chest, one chest line */}
			<Both
				st={st}
				fill={VAL.skin}
				draw={(f, d) => (
					<g>
						<path d="M172 370 Q152 368 150 392 L166 546 L344 546 L346 386 Q340 360 306 352 Q290 350 268 352 Q200 352 172 370 Z" fill={f} />
						{d && <path d="M300 384 Q330 404 336 470 L340 540 L316 540 Q312 470 300 384 Z" fill={VAL.skinShade} opacity={0.35} />}
						{d && <path d="M262 436 Q300 418 336 438" fill="none" stroke={VAL.skinShade} strokeWidth={3} strokeLinecap="round" />}
					</g>
				)}
			/>

			{/* sash: one solid gold band, left shoulder to right hip */}
			<Both
				st={st}
				fill={VAL.gold}
				draw={(f, d) => {
					const a: P = [160, 352];
					const b: P = [330, 540];
					const n = dirN(a, b);
					return (
						<g>
							<path d={poly([off(a, n, 14), off(b, n, 14), off(b, n, -14), off(a, n, -14)])} fill={f} />
							{d &&
								[14, -14].map((k) => (
									<line
										key={k}
										x1={off(a, n, k)[0]}
										y1={off(a, n, k)[1]}
										x2={off(b, n, k)[0]}
										y2={off(b, n, k)[1]}
										stroke={VAL.goldDark}
										strokeWidth={2.5}
									/>
								))}
						</g>
					);
				}}
			/>

			{/* lap cloth: mustard, stitched edge, dot row, centre fold */}
			<Both
				st={st}
				fill={VAL.lap}
				draw={(f, d) => (
					<g>
						<path d={poly([[170, 536], [340, 536], [368, 640], [142, 640]])} fill={f} />
						{d && <path d={poly([[180, 550], [330, 550], [352, 628], [158, 628]])} fill="none" stroke={VAL.lapShade} strokeWidth={2.5} strokeDasharray="6 5" />}
						{d && <path d="M256 546 Q250 596 262 638" fill="none" stroke={VAL.lapShade} strokeWidth={3} />}
						{d && <Dots pts={Array.from({length: 14}, (_, i) => [160 + i * 14, 634] as P)} r={2.2} c={VAL.cream} />}
					</g>
				)}
			/>

			{/* waist band with gold dotted borders */}
			<Both
				st={st}
				fill={VAL.lapShade}
				draw={(f, d) => (
					<g>
						<rect x={168} y={528} width={176} height={16} fill={f} />
						{d && <Dots pts={Array.from({length: 14}, (_, i) => [176 + i * 12, 531] as P)} r={2} c={VAL.gold} />}
						{d && <Dots pts={Array.from({length: 14}, (_, i) => [176 + i * 12, 541] as P)} r={2} c={VAL.gold} />}
					</g>
				)}
			/>

			{/* neck */}
			<Both st={st} fill={VAL.skin} draw={(f) => <path d="M266 316 L304 316 L308 362 L260 362 Z" fill={f} />} />

			{/* gold bead collar */}
			<Both st={st} fill={VAL.gold} draw={(_f, d) => (d ? <Dots pts={beads} r={3.2} c={VAL.gold} /> : null)} />

			{/* head, profile */}
			<Both
				st={st}
				fill={VAL.skin}
				draw={(f, d) => (
					<g>
						<path d={HEAD} fill={f} />
						{d && (
							<g>
								<ellipse cx={262} cy={250} rx={9} ry={13} fill={VAL.skin} stroke={VAL.skinShade} strokeWidth={2.5} />
								<path d="M304 204 Q316 199 328 204" fill="none" stroke={VAL.skinShade} strokeWidth={2} strokeLinecap="round" />
								<path d="M330 256 Q324 266 322 276" fill="none" stroke={VAL.skinShade} strokeWidth={2.6} strokeLinecap="round" />
								<path d={E.lid} fill="none" stroke={VAL.ink} strokeWidth={2.6} strokeLinecap="round" />
								<ellipse cx={E.pupil[0]} cy={E.pupil[1]} rx={3.4} ry={2.2} fill={VAL.ink} />
								<path d={E.lash} fill="none" stroke={VAL.skinShade} strokeWidth={1.6} strokeLinecap="round" />
								<path d={E.brow} fill="none" stroke={VAL.ink} strokeWidth={3} strokeLinecap="round" />
								<path d="M326 276 Q336 268 348 272 L346 278 Q336 277 327 283 Z" fill={VAL.white} stroke={VAL.whiteShade} strokeWidth={1} />
								{E.mouth === 'line' ? (
									<path d={E.mouthD} fill="none" stroke={VAL.mouth} strokeWidth={2.4} strokeLinecap="round" />
								) : (
									<ellipse cx={338} cy={289} rx={3.6} ry={2.6} fill={VAL.mouth} />
								)}
							</g>
						)}
					</g>
				)}
			/>

			{/* long white beard, tapered point at chest height */}
			<Both
				st={st}
				fill={VAL.white}
				draw={(f, d) => (
					<g>
						<path d="M330 294 Q340 306 334 330 Q324 356 300 372 Q284 362 276 342 Q266 320 262 300 Q272 316 290 318 Q314 318 330 294 Z" fill={f} />
						{d && <path d="M332 326 Q326 354 300 372 Q318 352 332 326 Z" fill={VAL.whiteShade} />}
					</g>
				)}
			/>

			{/* earring (gold disc, cream ring, red centre) and jaw stud */}
			<Both
				st={st}
				fill={VAL.gold}
				draw={(f, d) => (
					<g>
						<circle cx={262} cy={272} r={12} fill={f} />
						{d && (
							<g>
								<circle cx={262} cy={272} r={8.5} fill={VAL.cream} />
								<circle cx={262} cy={272} r={3.8} fill={VAL.red} />
								<circle cx={270} cy={300} r={3.4} fill={VAL.gold} stroke={VAL.goldDark} strokeWidth={1.5} />
							</g>
						)}
					</g>
				)}
			/>

			{/* tall white crown (jata-style), base on the hairline, three dot rows */}
			<Both
				st={st}
				fill={VAL.white}
				draw={(f, d) => (
					<g>
						<path d="M236 206 L234 132 Q232 72 284 68 Q336 72 334 132 L332 206 Q284 212 236 206 Z" fill={f} />
						{d && (
							<g>
								{[116, 136, 156].map((yc, i) => (
									<Dots key={yc} pts={arcUp(284, yc, 44, 9, 7)} r={2.4 - i * 0.2} c={VAL.gold} />
								))}
								<path d="M238 200 Q284 206 330 200" fill="none" stroke={VAL.whiteShade} strokeWidth={2} />
							</g>
						)}
					</g>
				)}
			/>

			{/* right arm: upper arm down, forearm forward, palm leaf and stylus */}
			<Limb st={st} a={[352, 362]} b={[346, 490]} wa={42} wb={34} />
			<Limb st={st} a={[346, 490]} b={[446, 474]} wa={33} wb={26} />
			<Ring st={st} p={[352, 362]} r={11} />
			<Ring st={st} p={[346, 490]} r={9} />
			{!mono && <Band a={[352, 362]} b={[346, 490]} t={0.3} w={44} />}
			{!mono && <Band a={[346, 490]} b={[446, 474]} t={0.84} w={30} />}

			<Both
				st={st}
				fill={VAL.leaf}
				draw={(f, d) => (
					<g>
						<rect x={372} y={452} width={186} height={28} rx={13} fill={f} />
						{d && <path d="M386 466 L546 466" stroke={VAL.leafLine} strokeWidth={2.5} strokeLinecap="round" />}
					</g>
				)}
			/>

			<Both
				st={st}
				fill={VAL.skin}
				draw={(f, d) => (
					<g fill={f}>
						<ellipse cx={460} cy={474} rx={19} ry={16} />
						<ellipse cx={450} cy={462} rx={7} ry={5} transform="rotate(-30 450 462)" />
						<ellipse cx={472} cy={486} rx={11} ry={7} transform="rotate(10 472 486)" />
						{d && <path d="M452 478 Q462 486 474 476" fill="none" stroke={VAL.skinShade} strokeWidth={2.4} strokeLinecap="round" />}
					</g>
				)}
			/>

			{/* stylus: thin, silver-grey, tip on the leaf */}
			{st.ol && <line x1={468} y1={466} x2={548} y2={396} stroke={VAL.ink} strokeWidth={8} strokeLinecap="round" />}
			<line x1={468} y1={466} x2={548} y2={396} stroke={mono ?? VAL.stylus} strokeWidth={4} strokeLinecap="round" />
		</g>
	);
};

// Scene: figure fitted to a frame. scale = px per unit. cx, cy = centre of the figure in units.
export const ValScene: React.FC<ValOpts & {w: number; h: number; scale: number; cx?: number; cy?: number; glow?: boolean; bg?: string}> = ({
	w,
	h,
	scale,
	cx = 320,
	cy = 385,
	glow = true,
	bg,
	outline = true,
	mood = 'calm',
	mono,
}) => {
	const vw = w / scale;
	const vh = h / scale;
	const x0 = cx - vw / 2;
	const y0 = cy - vh / 2;
	const fx = glow && !mono;
	return (
		<svg width={w} height={h} viewBox={`${x0} ${y0} ${vw} ${vh}`} style={{display: 'block'}}>
			<defs>
				<radialGradient id="valGlow" cx="50%" cy="50%" r="50%">
					<stop offset="0" stopColor={VAL.bgGlow} stopOpacity={0.95} />
					<stop offset="1" stopColor={VAL.bgGlow} stopOpacity={0} />
				</radialGradient>
				<linearGradient id="valBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#B3A46F" />
					<stop offset="1" stopColor={VAL.bgKhaki} />
				</linearGradient>
			</defs>
			<rect x={x0 - 600} y={y0 - 600} width={vw + 1200} height={vh + 1200} fill={mono ? bg ?? '#E8DCC4' : bg ?? 'url(#valBg)'} />
			{fx && <circle cx={300} cy={330} r={460} fill="url(#valGlow)" />}
			{fx && <path d="M-1200 540 Q0 470 600 500 T2000 530 L2000 1400 L-1200 1400 Z" fill={VAL.hills} opacity={0.35} />}
			{fx &&
				[[60, 120], [520, 180], [470, 70], [120, 420], [560, 420], [40, 640], [600, 300]].map(([x, y], i) => (
					<circle key={i} cx={x} cy={y} r={3.5} fill={VAL.cream} opacity={0.85} />
				))}
			<ValFigure outline={outline} mood={mood} mono={mono} />
		</svg>
	);
};
