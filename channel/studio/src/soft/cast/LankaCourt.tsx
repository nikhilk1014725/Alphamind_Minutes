// Lanka court set, pilot for shot v12a (draft, 2026-11-16). OUR OWN set: night sky and golden towers through cusped
// arches (far), lotus pillars, frieze, hanging lamps, sun-disc throne on a dais (mid), inlaid floor, carpet, dark
// framing pillars, toran, dust in lamp light (near). Depth, a real light source, traditional design elements.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2Figure, V2_CAST} from './V2Cast';
import {VibhishanFigure} from './Vibhishan.v2.draft';

const GOLD = '#E6BA4A';
const GOLD_D = '#9C6F22';
const GOLD_L = '#F7E3A0';
const HZ = 700; // floor line
const rnd = (() => {
	let s = 7;
	return () => ((s = (s * 16807) % 2147483647) / 2147483647);
})();
const motes = Array.from({length: 70}, () => ({x: rnd() * 1920, y: 140 + rnd() * 760, r: 1 + rnd() * 2.6, o: 0.15 + rnd() * 0.5}));
const stars = Array.from({length: 90}, () => ({x: rnd() * 1920, y: 190 + rnd() * 330, r: 0.8 + rnd() * 1.8, o: 0.3 + rnd() * 0.7}));
const ARCH_X = [-15, 375, 765, 1155, 1545];
const ARCH_W = 300;

const archPath = (x: number) => {
	const l = x + 45;
	const r = l + ARCH_W;
	const c = (l + r) / 2;
	// cusped (five-lobe) top
	return `M${l} ${HZ} L${l} 330 Q${l} 290 ${l + 34} 284 Q${l + 30} 236 ${l + 78} 232 Q${l + 86} 186 ${c} 170 Q${r - 86} 186 ${r - 78} 232 Q${r - 30} 236 ${r - 34} 284 Q${r} 290 ${r} 330 L${r} ${HZ} Z`;
};

const Pillar: React.FC<{x: number}> = ({x}) => (
	<g>
		<rect x={x - 24} y={250} width={48} height={HZ - 250} fill="url(#lcPillar)" />
		{[330, 430, 530, 630].map((y) => (
			<g key={y}>
				<rect x={x - 28} y={y} width={56} height={16} rx={4} fill={GOLD} />
				{[-18, -9, 0, 9, 18].map((d) => <circle key={d} cx={x + d} cy={y + 8} r={2} fill={GOLD_L} />)}
			</g>
		))}
		{/* lotus capital */}
		{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${x + i * 15 - 11} 252 Q${x + i * 20} ${212 + Math.abs(i) * 6} ${x + i * 15 + 11} 252 Z`} fill={i % 2 ? GOLD : GOLD_L} stroke={GOLD_D} strokeWidth={1.5} />)}
		<rect x={x - 40} y={196} width={80} height={18} rx={5} fill={GOLD} />
		<path d={`M${x - 34} ${HZ} L${x - 28} ${HZ - 26} L${x + 28} ${HZ - 26} L${x + 34} ${HZ} Z`} fill={GOLD_D} />
	</g>
);

const Lamp: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g>
		<path d={`M${x} 150 L${x} ${y - 30 * s}`} stroke={GOLD_D} strokeWidth={2.5} />
		<circle cx={x} cy={y} r={150 * s} fill="url(#lcGlow)" />
		<path d={`M${x - 26 * s} ${y} Q${x} ${y + 30 * s} ${x + 26 * s} ${y} Z`} fill={GOLD} stroke={GOLD_D} strokeWidth={1.5} />
		<path d={`M${x - 30 * s} ${y} L${x + 30 * s} ${y}`} stroke={GOLD_L} strokeWidth={4} strokeLinecap="round" />
		<path d={`M${x} ${y - 34 * s} C${x + 12 * s} ${y - 18 * s} ${x + 9 * s} ${y - 4 * s} ${x} ${y - 2 * s} C${x - 9 * s} ${y - 4 * s} ${x - 12 * s} ${y - 18 * s} ${x} ${y - 34 * s} Z`} fill="#FFE9A8" />
		<path d={`M${x} ${y - 22 * s} C${x + 5 * s} ${y - 14 * s} ${x + 4 * s} ${y - 6 * s} ${x} ${y - 4 * s} C${x - 4 * s} ${y - 6 * s} ${x - 5 * s} ${y - 14 * s} ${x} ${y - 22 * s} Z`} fill="#FF9E3D" />
	</g>
);

export const LankaCourt: React.FC<{cast?: boolean}> = ({cast = true}) => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
		<defs>
			<linearGradient id="lcSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#10122E" />
				<stop offset="0.6" stopColor="#2A2A5E" />
				<stop offset="0.86" stopColor="#7A4460" />
				<stop offset="1" stopColor="#D47A45" />
			</linearGradient>
			<linearGradient id="lcWall" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#2A1028" />
				<stop offset="1" stopColor="#5A1F36" />
			</linearGradient>
			<linearGradient id="lcFloor" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#5E2A3C" />
				<stop offset="1" stopColor="#1F0E20" />
			</linearGradient>
			<linearGradient id="lcPillar" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stopColor="#8A5E20" />
				<stop offset="0.35" stopColor="#E9C25A" />
				<stop offset="1" stopColor="#7A5018" />
			</linearGradient>
			<radialGradient id="lcGlow" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFD98A" stopOpacity={0.6} />
				<stop offset="0.5" stopColor="#F2A65A" stopOpacity={0.16} />
				<stop offset="1" stopColor="#F2A65A" stopOpacity={0} />
			</radialGradient>
			<radialGradient id="lcVig" cx="0.5" cy="0.52" r="0.75">
				<stop offset="0.55" stopColor="#000" stopOpacity={0} />
				<stop offset="1" stopColor="#0A0410" stopOpacity={0.78} />
			</radialGradient>
			<clipPath id="lcFloorClip"><rect y={HZ} width={1920} height={380} /></clipPath>
			<clipPath id="lcArches">{ARCH_X.map((x) => <path key={x} d={archPath(x)} />)}</clipPath>
		</defs>

		{/* FAR: sky, moon, stars, Lanka towers, seen through the arches */}
		<rect width={1920} height={HZ} fill="url(#lcWall)" />
		<g clipPath="url(#lcArches)">
			<rect width={1920} height={HZ} fill="url(#lcSky)" />
			{stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF3D6" opacity={s.o} />)}
			<circle cx={560} cy={300} r={46} fill="#FBEFC8" />
			<circle cx={578} cy={290} r={42} fill="#1E2050" />
			{[80, 250, 470, 640, 860, 1010, 1240, 1420, 1640, 1800].map((x, i) => {
				const h = 120 + ((i * 53) % 110);
				const w = 46 + ((i * 17) % 30);
				return (
					<g key={x} fill="#3A2752">
						<rect x={x} y={HZ - h} width={w} height={h} />
						<path d={`M${x - 6} ${HZ - h} L${x + w / 2} ${HZ - h - 46} L${x + w + 6} ${HZ - h} Z`} />
						<circle cx={x + w / 2} cy={HZ - h - 50} r={5} fill={GOLD} />
						{[0.3, 0.6].map((t) => <rect key={t} x={x + w / 2 - 4} y={HZ - h * t - 14} width={8} height={12} rx={4} fill="#FFC56B" opacity={0.85} />)}
					</g>
				);
			})}
			<rect y={HZ - 80} width={1920} height={80} fill="#D47A45" opacity={0.25} />
		</g>
		{/* arch rims with dot work */}
		{ARCH_X.map((x) => <path key={x} d={archPath(x)} fill="none" stroke={GOLD} strokeWidth={6} />)}
		{ARCH_X.map((x) => <path key={`d${x}`} d={archPath(x)} fill="none" stroke={GOLD_L} strokeWidth={3} strokeDasharray="1 16" strokeLinecap="round" transform={`translate(${(x + 45 + ARCH_W / 2) * 0.06} 28) scale(0.94 0.96)`} opacity={0.7} />)}

		{/* MID: frieze, pillars, lamps */}
		<rect y={96} width={1920} height={66} fill="#3A1430" />
		<rect y={96} width={1920} height={8} fill={GOLD} />
		<rect y={154} width={1920} height={8} fill={GOLD} />
		{Array.from({length: 33}, (_, i) => 30 + i * 60).map((x) => (
			<g key={x}>
				<path d={`M${x - 16} 148 Q${x - 14} 118 ${x} 108 Q${x + 14} 118 ${x + 16} 148 Z`} fill={GOLD} opacity={0.9} />
				<circle cx={x} cy={136} r={5} fill="#B3322A" />
				<circle cx={x + 30} cy={129} r={3} fill={GOLD_L} />
			</g>
		))}
		{[360, 750, 1140, 1530].map((x) => <Pillar key={x} x={x} />)}
		{[180, 570, 960, 1740].map((x, i) => <Lamp key={x} x={x} y={360 + (i % 2) * 24} />)}

		{/* floor: inlay lines, lamp pools, carpet */}
		<rect y={HZ} width={1920} height={380} fill="url(#lcFloor)" />
		{Array.from({length: 25}, (_, i) => -1200 + i * 180).map((x) => <path key={x} d={`M960 ${HZ - 240} L${x + 960} 1080`} stroke={GOLD} strokeWidth={1.4} opacity={0.2} clipPath="url(#lcFloorClip)" />)}
		{[712, 732, 762, 806, 868, 954].map((y) => <path key={y} d={`M0 ${y} L1920 ${y}`} stroke={GOLD} strokeWidth={1.4} opacity={0.2} />)}
		<rect y={HZ} width={1920} height={380} fill="url(#lcFloor)" opacity={0.35} />
		{[180, 570, 960, 1740].map((x) => <ellipse key={x} cx={x} cy={790} rx={230} ry={46} fill="#FFC56B" opacity={0.13} />)}
		<path d="M560 1080 L1130 1080 L1440 800 L1250 800 Z" fill="#8E2B2B" />
		<path d="M560 1080 L1250 800 M1130 1080 L1440 800" stroke={GOLD} strokeWidth={5} />
		{Array.from({length: 14}, (_, i) => i / 13).map((t) => <circle key={t} cx={600 + 660 * t + 26} cy={1066 - 258 * t} r={3.4 - t * 1.6} fill={GOLD_L} />)}

		{/* throne on a three-step dais */}
		{[0, 1, 2].map((i) => <path key={i} d={`M${1140 - i * 40} ${800 - (2 - i) * 30 + 30} L${1560 + i * 40} ${800 - (2 - i) * 30 + 30} L${1552 + i * 40} ${800 - (2 - i) * 30} L${1148 - i * 40} ${800 - (2 - i) * 30} Z`} fill={i % 2 ? '#B8862E' : GOLD} stroke={GOLD_D} strokeWidth={2} />)}
		<circle cx={1350} cy={470} r={300} fill="url(#lcGlow)" />
		<path d="M1196 742 C1180 520 1260 350 1350 320 C1440 350 1520 520 1504 742 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={4} />
		<path d="M1226 742 C1214 540 1280 400 1350 372 C1420 400 1486 540 1474 742 Z" fill="#5B1E3C" />
		{Array.from({length: 17}, (_, i) => {
			const a = Math.PI + (i / 16) * Math.PI;
			return <circle key={i} cx={1350 + Math.cos(a) * 138} cy={560 + Math.sin(a) * 214} r={i % 2 ? 4 : 6.5} fill={i % 2 ? GOLD_L : '#B3322A'} />;
		})}
		<circle cx={1350} cy={300} r={34} fill={GOLD_L} stroke={GOLD_D} strokeWidth={3} />
		{Array.from({length: 12}, (_, i) => (i * Math.PI) / 6).map((a) => <path key={a} d={`M${1350 + Math.cos(a) * 40} ${300 + Math.sin(a) * 40} L${1350 + Math.cos(a) * 58} ${300 + Math.sin(a) * 58}`} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />)}
		<rect x={1236} y={690} width={228} height={54} rx={10} fill="#8E2B2B" stroke={GOLD} strokeWidth={4} />
		{[1206, 1494].map((x) => <g key={x}><rect x={x - 14} y={610} width={28} height={134} rx={8} fill={GOLD} stroke={GOLD_D} strokeWidth={2} /><circle cx={x} cy={600} r={17} fill={GOLD_L} stroke={GOLD_D} strokeWidth={2} /></g>)}

		{/* cast: ministers in shadow (depth), Ravana on the dais, Vibhishana on the carpet */}
		{cast && (
			<g>
				{[{x: 250, y: 880, s: 0.5, id: 'comp2'}, {x: 1700, y: 900, s: 0.54, id: 'comp3'}, {x: 930, y: 836, s: 0.44, id: 'comp4'}].map((m) => (
					<g key={m.id} transform={`translate(${m.x} ${m.y}) scale(${m.s})`} opacity={0.92}>
						<V2Figure cfg={{...V2_CAST[m.id].cfg, held: undefined}} mono="#2E1630" />
					</g>
				))}
				<g transform="translate(1350 742) scale(-0.62 0.62)">
					<V2Figure cfg={V2_CAST.ravana.cfg} pose="point" mood="angry" />
				</g>
				<ellipse cx={640} cy={700} rx={260} ry={330} fill="url(#lcGlow)" opacity={0.7} />
				<g transform="translate(640 1000) scale(0.74)">
					<VibhishanFigure pose="stand-low" mood="firm" />
				</g>
			</g>
		)}

		{/* NEAR: dust in lamp light, toran, framing pillars, vignette */}
		{motes.map((m, i) => <circle key={i} cx={m.x} cy={m.y} r={m.r} fill="#FFE2A6" opacity={m.o * 0.7} />)}
		{Array.from({length: 16}, (_, i) => i * 128).map((x, i) => (
			<g key={x}>
				<path d={`M${x} 0 L${x + 128} 0 L${x + 128} 34 Q${x + 64} 104 ${x} 34 Z`} fill={i % 2 ? '#7A1F2A' : '#5E1722'} />
				<path d={`M${x} 34 Q${x + 64} 104 ${x + 128} 34`} fill="none" stroke={GOLD} strokeWidth={4} />
				<path d={`M${x + 64} 70 L${x + 64} 96`} stroke={GOLD} strokeWidth={3} />
				<circle cx={x + 64} cy={102} r={6} fill={GOLD_L} />
			</g>
		))}
		<path d="M0 0 L96 0 L120 1080 L0 1080 Z" fill="#160A1C" />
		<path d="M96 0 L120 1080" stroke={GOLD} strokeWidth={3} opacity={0.5} />
		<path d="M1920 0 L1824 0 L1800 1080 L1920 1080 Z" fill="#160A1C" />
		<path d="M1824 0 L1800 1080" stroke={GOLD} strokeWidth={3} opacity={0.5} />
		<rect width={1920} height={1080} fill="url(#lcVig)" />
	</svg>
);

registerRoot(() => (
	<>
		<Composition id="LankaCourt" component={LankaCourt} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{cast: true}} />
	</>
));
