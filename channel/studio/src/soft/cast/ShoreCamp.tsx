// Vanara night camp on the sea shore, still for film shot v42 (draft, 2026-11-16). OUR OWN set: indigo sky with a full
// moon and a moon path on the sea, golden island city across the water (far), sandy shore, palms, tents with dot work
// and flags, a vanara crowd (mid), a camp-fire with Rama and the counsellors in a half ring (cast), sand in firelight,
// rocks, a palm frond corner and sparks (near). Layering: FAR, MID, centre, NEAR, vignette.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2Figure, V2_CAST} from './V2Cast';

const GOLD = '#E6BA4A';
const GOLD_D = '#9C6F22';
const GOLD_L = '#F7E3A0';
const HZ = 600; // horizon
const SHORE = 690; // where sand meets sea (at the middle)
const FIRE_X = 960;
const FIRE_Y = 905; // fire base
const rnd = (() => {
	let s = 11;
	return () => ((s = (s * 16807) % 2147483647) / 2147483647);
})();
const stars = Array.from({length: 110}, () => ({x: rnd() * 1920, y: 20 + rnd() * 400, r: 0.8 + rnd() * 1.8, o: 0.3 + rnd() * 0.7}));
const sparks = Array.from({length: 46}, () => ({x: 800 + rnd() * 320, y: 560 + rnd() * 300, r: 1 + rnd() * 2.2, o: 0.4 + rnd() * 0.6}));
const moonPath = Array.from({length: 12}, (_, i) => ({y: HZ + 8 + i * 7, w: 90 - i * 6 + rnd() * 24, dx: (rnd() - 0.5) * 16}));

const Tent: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = '#F4E3C1'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-62 0 L-62 -58 Q0 -112 62 -58 L62 0 Z" fill={col} />
		<path d="M-62 -58 Q0 -112 62 -58 L62 -48 Q0 -98 -62 -48 Z" fill={GOLD} opacity={0.7} />
		<path d="M-20 0 L-20 -30 Q0 -44 20 -30 L20 0 Z" fill="#5E1722" />
		{Array.from({length: 7}, (_, k) => <circle key={k} cx={-54 + k * 18} cy={-12} r={3} fill="#B3322A" />)}
		<path d="M0 -112 L0 -150" stroke={GOLD_D} strokeWidth={3} />
		<path d="M1 -150 L26 -141 L1 -132 Z" fill="#B3322A" />
		{[0, 1, 2].map((k) => <circle key={k} cx={6 + k * 7} cy={-141} r={1.5} fill={GOLD_L} />)}
		<path d="M92 0 Q98 -14 104 0 Z" fill="#FF8A2A" />
		<path d="M95 0 Q98 -8 101 0 Z" fill="#FFD25A" />
	</g>
);

type P = [number, number];

// One palm frond: a curved stem with soft leaflets on both sides (shorter toward the tip, a little droop).
const Frond: React.FC<{p0: P; c: P; p1: P; n: number; len: number; col: string; stem: number}> = ({p0, c, p1, n, len, col, stem}) => {
	const bez = (t: number): P => [
		(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
		(1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1],
	];
	let d = '';
	for (let i = 0; i < n; i++) {
		const t = 0.22 + (0.74 * i) / Math.max(1, n - 1);
		const B = bez(t);
		const N = bez(t + 0.01);
		const ux = N[0] - B[0];
		const uy = N[1] - B[1];
		const ul = Math.hypot(ux, uy) || 1;
		const tx = ux / ul;
		const ty = uy / ul;
		for (const side of [-1, 1]) {
			const nx = -ty * side;
			const ny = tx * side;
			const L = len * (1 - 0.45 * t) * (0.88 + 0.22 * Math.abs(Math.sin(i * 2.7 + side)));
			const dx = tx * 0.6 + nx * 0.8;
			const dy = ty * 0.6 + ny * 0.8 + 0.3; // droop
			const dl = Math.hypot(dx, dy);
			const E: P = [B[0] + (dx / dl) * L, B[1] + (dy / dl) * L];
			const M: P = [(B[0] + E[0]) / 2, (B[1] + E[1]) / 2];
			const px = -dy / dl;
			const py = dx / dl;
			const w = L * 0.16;
			d += `M${B[0].toFixed(1)} ${B[1].toFixed(1)} Q${(M[0] + px * w).toFixed(1)} ${(M[1] + py * w).toFixed(1)} ${E[0].toFixed(1)} ${E[1].toFixed(1)} Q${(M[0] - px * w).toFixed(1)} ${(M[1] - py * w).toFixed(1)} ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z `;
		}
	}
	return (
		<g>
			<path d={`M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} stroke={col} strokeWidth={stem} fill="none" strokeLinecap="round" />
			<path d={d} fill={col} />
		</g>
	);
};

const Palm: React.FC<{x: number; y: number; h: number; lean: number; s?: number}> = ({x, y, h, lean, s = 1}) => {
	const tx = x + lean;
	const ty = y - h;
	const fronds = [-170, -125, -80, -35, 10, 55, 120];
	return (
		<g>
			<path d={`M${x} ${y} Q${x + lean * 0.2} ${y - h * 0.55} ${tx} ${ty}`} stroke="#1A0F2A" strokeWidth={18 * s} fill="none" strokeLinecap="round" />
			{fronds.map((a) => {
				const r = (a * Math.PI) / 180;
				const L = 150 * s;
				const ex = tx + Math.cos(r) * L;
				const ey = ty + Math.sin(r) * L * 0.6 + 50 * s;
				const cx = tx + Math.cos(r) * L * 0.5;
				const cy = ty + Math.sin(r) * L * 0.5 - 40 * s;
				return <Frond key={a} p0={[tx, ty]} c={[cx, cy]} p1={[ex, ey]} n={6} len={80 * s} col="#1A0F2A" stem={6 * s} />;
			})}
			{[0, 1, 2].map((k) => <circle key={k} cx={tx - 8 + k * 8} cy={ty + 10} r={5 * s} fill="#2A1A3A" />)}
		</g>
	);
};

const Flame: React.FC<{x: number; base: number; h: number; w: number; col: string}> = ({x, base, h, w, col}) => (
	<path d={`M${x - w} ${base} Q${x - w * 0.7} ${base - h * 0.45} ${x - w * 0.1} ${base - h} Q${x + w * 0.5} ${base - h * 0.5} ${x + w} ${base} Z`} fill={col} />
);

const Fire: React.FC = () => (
	<g>
		<circle cx={FIRE_X} cy={FIRE_Y - 40} r={470} fill="url(#scFire)" />
		<ellipse cx={FIRE_X} cy={FIRE_Y + 10} rx={330} ry={90} fill="url(#scGround)" />
		<rect x={800} y={FIRE_Y - 14} width={320} height={28} rx={14} fill="#4A2415" transform={`rotate(-9 ${FIRE_X} ${FIRE_Y})`} />
		<rect x={800} y={FIRE_Y - 10} width={320} height={26} rx={13} fill="#6B3420" transform={`rotate(8 ${FIRE_X} ${FIRE_Y})`} />
		<ellipse cx={FIRE_X} cy={FIRE_Y + 4} rx={150} ry={16} fill="#FF7A2A" opacity={0.6} />
		<Flame x={FIRE_X - 56} base={FIRE_Y - 6} h={110} w={34} col="#B3322A" />
		<Flame x={FIRE_X + 58} base={FIRE_Y - 6} h={120} w={36} col="#B3322A" />
		<Flame x={FIRE_X} base={FIRE_Y - 6} h={200} w={58} col="#B3322A" />
		<Flame x={FIRE_X - 56} base={FIRE_Y - 6} h={80} w={24} col="#FF8A2A" />
		<Flame x={FIRE_X + 58} base={FIRE_Y - 6} h={90} w={26} col="#FF8A2A" />
		<Flame x={FIRE_X} base={FIRE_Y - 6} h={150} w={40} col="#FF8A2A" />
		<Flame x={FIRE_X} base={FIRE_Y - 6} h={110} w={26} col="#FFD25A" />
		<Flame x={FIRE_X - 22} base={FIRE_Y - 6} h={70} w={14} col="#FFF3B0" />
		<Flame x={FIRE_X + 24} base={FIRE_Y - 6} h={60} w={12} col="#FFF3B0" />
	</g>
);

// Figure placed by its feet (y) and centre (x); scale s; full figure ~600 units tall.
const Fig: React.FC<{id: string; x: number; y: number; s: number; pose?: 'stand' | 'namaste' | 'point' | 'raise' | 'chest'; mood?: 'calm' | 'smile' | 'grave' | 'firm' | 'angry' | 'wonder'; noBow?: boolean; mono?: string}> = ({id, x, y, s, pose, mood, noBow, mono}) => {
	const base = V2_CAST[id];
	const cfg = noBow ? {...base.cfg, held: undefined} : base.cfg;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<V2Figure cfg={cfg} pose={pose ?? base.pose} mood={mood ?? base.mood} mono={mono} />
		</g>
	);
};

export const ShoreCamp: React.FC<{cast?: boolean}> = ({cast = true}) => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<defs>
			<linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#0C0E26" />
				<stop offset="0.5" stopColor="#222452" />
				<stop offset="0.84" stopColor="#6E3D5E" />
				<stop offset="1" stopColor="#D47A45" />
			</linearGradient>
			<linearGradient id="scSea" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#4A4A88" />
				<stop offset="1" stopColor="#191A40" />
			</linearGradient>
			<linearGradient id="scSand" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#8A6A4A" />
				<stop offset="1" stopColor="#3A2232" />
			</linearGradient>
			<radialGradient id="scMoon" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFF6DA" stopOpacity={0.55} />
				<stop offset="0.45" stopColor="#FFE9B0" stopOpacity={0.14} />
				<stop offset="1" stopColor="#FFE9B0" stopOpacity={0} />
			</radialGradient>
			<radialGradient id="scFire" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFB347" stopOpacity={0.75} />
				<stop offset="0.45" stopColor="#F2703A" stopOpacity={0.24} />
				<stop offset="1" stopColor="#F2703A" stopOpacity={0} />
			</radialGradient>
			<radialGradient id="scGround" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFB35C" stopOpacity={0.3} />
				<stop offset="1" stopColor="#FFB35C" stopOpacity={0} />
			</radialGradient>
			<radialGradient id="scVig" cx="0.5" cy="0.52" r="0.75">
				<stop offset="0.55" stopColor="#000" stopOpacity={0} />
				<stop offset="1" stopColor="#0A0410" stopOpacity={0.78} />
			</radialGradient>
		</defs>

		{/* FAR: sky, stars, moon with glow, sea, moon path, golden island city */}
		<rect width={1920} height={HZ} fill="url(#scSky)" />
		{stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF3D6" opacity={s.o} />)}
		<circle cx={1500} cy={230} r={260} fill="url(#scMoon)" />
		<circle cx={1500} cy={230} r={56} fill="#FBEFC8" />
		<rect y={HZ} width={1920} height={SHORE - HZ + 80} fill="url(#scSea)" />
		{moonPath.map((m, i) => <path key={i} d={`M${1500 - m.w / 2 + m.dx} ${m.y} L${1500 + m.w / 2 + m.dx} ${m.y}`} stroke="#FFF6DA" strokeWidth={4} strokeLinecap="round" opacity={0.95 - i * 0.05} />)}
		{/* Lanka: small golden island city across the water */}
		<ellipse cx={470} cy={HZ + 6} rx={150} ry={10} fill="#2B1E3E" />
		<ellipse cx={470} cy={HZ + 2} rx={60} ry={34} fill="url(#scGround)" opacity={0.9} />
		{[[360, 40], [392, 58], [424, 34], [456, 70], [490, 46], [522, 62], [556, 36], [585, 50]].map(([x, h], i) => (
			<g key={i}>
				<rect x={x} y={HZ - h} width={16} height={h} fill="#3A2752" />
				<path d={`M${x - 2} ${HZ - h} L${x + 8} ${HZ - h - 14} L${x + 18} ${HZ - h} Z`} fill="#3A2752" />
				<rect x={x + 6} y={HZ - h + 10} width={4} height={6} fill="#FFC56B" />
			</g>
		))}
		<rect x={462} y={HZ - 86} width={16} height={86} fill="#4A3278" />
		<circle cx={470} cy={HZ - 92} r={9} fill={GOLD} />
		<rect x={460} y={HZ - 2} width={20} height={4} fill="#FFC56B" opacity={0.6} />

		{/* sandy shore, curved edge */}
		<path d={`M0 ${SHORE + 8} Q480 ${SHORE - 46} 960 ${SHORE - 14} T1920 ${SHORE - 30} L1920 1080 L0 1080 Z`} fill="url(#scSand)" />

		{/* far sand bank where the crowd stands: warm, a little lighter than the night */}
		<path d="M0 712 Q480 650 960 672 T1920 656 L1920 760 L0 760 Z" fill="#4A2E4E" />

		{/* distant tents and small campfires (behind the crowd) */}
		<g opacity={0.8}>
			<Tent x={70} y={652} s={0.36} />
			<Tent x={640} y={648} s={0.34} col="#EAD2A6" />
			<Tent x={1190} y={648} s={0.34} />
			<Tent x={1880} y={650} s={0.36} col="#EAD2A6" />
		</g>
		{[[360, 652], [1010, 646], [1480, 648], [1760, 656]].map(([x, y], i) => (
			<g key={`cf${i}`}>
				<circle cx={x} cy={y - 6} r={34} fill="#FF9A4A" opacity={0.28} />
				<Flame x={x} base={y} h={26} w={9} col="#FF8A2A" />
				<Flame x={x} base={y} h={16} w={5} col="#FFD25A" />
			</g>
		))}

		{/* MID: camp tents with dot work and flags, palms */}
		<Tent x={230} y={672} s={0.7} />
		<Tent x={420} y={664} s={0.62} col="#EAD2A6" />
		<Tent x={1330} y={668} s={0.66} />
		<Tent x={1590} y={664} s={0.62} col="#EAD2A6" />
		<Tent x={1690} y={676} s={0.8} />
		<Palm x={150} y={770} h={420} lean={70} />
		<Palm x={1790} y={760} h={380} lean={-60} s={0.9} />
		<Palm x={1040} y={676} h={150} lean={-18} s={0.4} />

		{/* vanara crowd: a back row (lighter, smaller) and a front row, with raised spears and tails */}
		{Array.from({length: 16}, (_, i) => 50 + i * 122 + (i % 2) * 30).map((x, i) => (
			<Fig key={`b${i}`} id="sharabha" x={x} y={650 + (i % 3) * 3} s={0.17} pose="stand" mood="calm" noBow mono="#7A5068" />
		))}
		{Array.from({length: 13}, (_, i) => 90 + i * 140 + (i % 2) * 36).map((x, i) => (
			<g key={`a${i}`}>
				{i % 3 === 1 && <path d={`M${x - 12} ${684 - 6} Q${x - 50} ${684 - 30} ${x - 40} ${684 - 74}`} stroke="#8A5A62" strokeWidth={5} fill="none" strokeLinecap="round" />}
				<Fig id="sharabha" x={x} y={684 + (i % 3) * 4} s={0.2} pose="stand" mood="calm" noBow mono="#8A5A62" />
				{i % 3 === 0 && (
					<g>
						<path d={`M${x + 14} ${684 - 6} L${x + 24} ${684 - 170}`} stroke="#C9A06A" strokeWidth={3} strokeLinecap="round" />
						<path d={`M${x + 24} ${684 - 170} L${x + 19} ${684 - 154} L${x + 29} ${684 - 154} Z`} fill={GOLD} />
					</g>
				)}
			</g>
		))}

		{/* the council ring around the fire: back (higher, smaller), sides, front (lower, bigger) */}
		{cast && (
			<g>
				<Fig id="lakshmana" x={690} y={738} s={0.6} pose="stand" mood="firm" />
				<Fig id="sugriva" x={1230} y={738} s={0.6} pose="stand" mood="grave" />
			</g>
		)}

		{/* centre: camp-fire and its light on the sand */}
		<Fire />

		{cast && (
			<g>
				<Fig id="hanuman" x={520} y={852} s={0.74} pose="stand" mood="wonder" />
				<Fig id="angada" x={1400} y={858} s={0.74} pose="chest" mood="calm" />
				<Fig id="sharabha" x={300} y={948} s={0.82} pose="point" mood="angry" noBow />
				<Fig id="jambavan" x={1600} y={944} s={0.8} pose="namaste" mood="grave" />
				<Fig id="mainda" x={1820} y={952} s={0.78} pose="stand" mood="firm" noBow />
			</g>
		)}

		{/* sparks drifting up from the fire */}
		{sparks.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#FFD27A" opacity={p.o * 0.8} />)}

		{/* Rama: drawn last among the cast so no flame or spark covers him. Stands at the back of the ring, above the flame tips. */}
		{cast && <Fig id="rama" x={FIRE_X} y={690} s={0.62} pose="stand" mood="calm" noBow />}

		{/* NEAR: rocks, sand dot work, palm frond at the top-right corner, vignette */}
		<ellipse cx={130} cy={1010} rx={140} ry={44} fill="#1E1228" />
		<ellipse cx={210} cy={1042} rx={80} ry={28} fill="#2A1A30" />
		<ellipse cx={1820} cy={1030} rx={120} ry={38} fill="#1E1228" />
		{Array.from({length: 9}, (_, i) => <circle key={i} cx={760 + i * 36} cy={1020 + (i % 2) * 14} r={3} fill="#FFD27A" opacity={0.35} />)}
		{/* foreground palm fronds from the top-right corner: full leaflets along each frond */}
		<Frond p0={[1930, -20]} c={[1800, 40]} p1={[1640, 10]} n={6} len={78} col="#120A1E" stem={8} />
		<Frond p0={[1930, -20]} c={[1830, 130]} p1={[1700, 230]} n={7} len={92} col="#120A1E" stem={7} />
		<Frond p0={[1930, -20]} c={[1900, 150]} p1={[1880, 300]} n={7} len={86} col="#120A1E" stem={6} />
		<rect width={1920} height={1080} fill="url(#scVig)" />
	</svg>
);

registerRoot(() => (
	<>
		<Composition id="ShoreCamp" component={ShoreCamp} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{cast: true}} />
	</>
));
