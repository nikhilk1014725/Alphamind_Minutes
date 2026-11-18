import React from 'react';
import {cr, limbD, ePts} from './Shiv.draft';

// Airavata (Indra's divine white elephant), sketch-based draft (2026-11-16).
// Look copied from the bible sketch (30-airavata.png): elephant facing left, red caparison with gold hem and dots,
// gold howdah under a red chhatri, orange flag on a pole, cloud bank and golden Amaravati at the back, soft light.
// Owner rules: pure white body, four tusks, small Indian ears, gold forehead plate with ruby, gold anklets with bells,
// trunk hangs clear to the ground, divine glow, smooth limbs (no ring joints). No rider on the howdah (not in the sketch).
// Own file. Only imports the helpers cr, limbD, ePts from Shiv.draft (Shiv.draft is not edited).
// Units: canvas 800 x 960. Feet touch y = 858. Figure faces LEFT. Flag top at y = 256.

type P = [number, number];

export const AIR_S = {
	skyTop: '#E8A267',
	skyLow: '#F7DDA6',
	glow: '#FFF8E4',
	cloud: '#FCEFD9',
	cloudSh: '#EDC79C',
	city: '#D9A454',
	cityHi: '#F2CB78',
	haze: '#FBE7B5',
	ground: '#6E4D33',
	groundShadow: '#4F3523',
	ivory: '#FBF8F1',
	ivoryShade: '#E6DFD0',
	ivoryDeep: '#D2CABA',
	toe: '#D8CDB6',
	tusk: '#FFFDF6',
	tuskFar: '#E8DEC9',
	ink: '#5C3D22',
	red: '#B42A26',
	redDark: '#7F1C1A',
	gold: '#D9B45A',
	goldDark: '#9A7233',
	goldHi: '#F6E3A0',
	ruby: '#C41E3A',
	rubyHi: '#FFB3BF',
	eye: '#2A1E18',
	flag: '#E08A2A',
	pole: '#7A5A2A',
	paper: '#EFE6D2',
	sil: '#2A2420',
};

export type AiravataOpts = {outline?: boolean; mono?: string};

const OW = 8;

// Amaravati skyline: [centre x, width, height above the base line y = 840].
const CITY: [number, number, number][] = [
	[30, 70, 150],
	[112, 52, 226],
	[190, 60, 128],
	[262, 46, 196],
	[600, 48, 200],
	[672, 60, 130],
	[748, 52, 232],
	[810, 70, 156],
];

// Cloud banks: [centre x, centre y, rx, ry].
const CLOUDS: [number, number, number, number][] = [
	[110, 200, 170, 40],
	[700, 176, 176, 44],
	[410, 104, 132, 26],
	[64, 336, 140, 32],
	[748, 332, 150, 34],
	[250, 292, 110, 22],
	[566, 286, 120, 24],
];

const Tower: React.FC<{cx: number; w: number; h: number}> = ({cx, w, h}) => {
	const top = 840 - h;
	return (
		<g>
			<rect x={cx - w / 2} y={top} width={w} height={h} fill={AIR_S.city} />
			<rect x={cx - w / 2} y={top} width={w} height={12} fill={AIR_S.cityHi} />
			<path d={`M${cx - w * 0.4} ${top} Q${cx} ${top - w * 1.1} ${cx + w * 0.4} ${top} Z`} fill={AIR_S.cityHi} />
		</g>
	);
};

// Scenery: warm sky, divine glow behind the figure, clouds, golden Amaravati, ground.
export const AirBackdrop: React.FC = () => (
	<g>
		<defs>
			<linearGradient id="airSky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={AIR_S.skyTop} />
				<stop offset="0.75" stopColor={AIR_S.skyLow} />
			</linearGradient>
			<radialGradient id="airGlow">
				<stop offset="0" stopColor={AIR_S.glow} stopOpacity={0.95} />
				<stop offset="0.5" stopColor={AIR_S.glow} stopOpacity={0.5} />
				<stop offset="1" stopColor={AIR_S.glow} stopOpacity={0} />
			</radialGradient>
		</defs>
		<rect width={800} height={960} fill="url(#airSky)" />
		<circle cx={400} cy={520} r={380} fill="url(#airGlow)" />
		{CLOUDS.map(([cx, cy, rx, ry], i) => (
			<g key={`cl${i}`}>
				<ellipse cx={cx} cy={cy + ry * 0.5} rx={rx * 0.92} ry={ry * 0.6} fill={AIR_S.cloudSh} />
				<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={AIR_S.cloud} />
			</g>
		))}
		{CITY.map(([cx, w, h], i) => (
			<Tower key={`tw${i}`} cx={cx} w={w} h={h} />
		))}
		<rect x={0} y={700} width={800} height={140} fill={AIR_S.haze} fillOpacity={0.55} />
		<ellipse cx={400} cy={900} rx={600} ry={62} fill={AIR_S.ground} />
		<ellipse cx={420} cy={858} rx={330} ry={14} fill={AIR_S.groundShadow} fillOpacity={0.5} />
	</g>
);

export const AiravataFigure: React.FC<AiravataOpts> = ({outline = false, mono}) => {
	const ol = outline && !mono;
	const m = mono;
	// Filled shape, with ink edge when outline is on.
	const F = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? AIR_S.ink : 'none'} strokeWidth={OW} strokeLinejoin="round" />
	);
	// Flat shape, no edge.
	const Fl = (d: string, fill: string) => <path d={d} fill={m ?? fill} />;
	// Thin tusk shape: thinner edge so four thin tusks stay separate.
	const T = (d: string, fill: string) => (
		<path d={d} fill={m ?? fill} stroke={ol ? AIR_S.ink : 'none'} strokeWidth={5} strokeLinejoin="round" />
	);
	// Detail line (hidden in silhouette).
	const S = (d: string, col: string, w: number) =>
		m ? null : <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	// Small dot (hidden in silhouette).
	const D = (x: number, y: number, r: number, fill: string) => (m ? null : <circle cx={x} cy={y} r={r} fill={fill} />);

	// Legs: four tapered columns. Far legs use the shade colour for depth.
	const legs: {pts: P[]; ws: number[]; far: boolean}[] = [
		{pts: [[584, 700], [584, 772], [582, 846]], ws: [96, 74, 84], far: true},
		{pts: [[338, 700], [336, 772], [342, 846]], ws: [98, 76, 86], far: true},
		{pts: [[500, 700], [500, 772], [498, 846]], ws: [104, 80, 92], far: false},
		{pts: [[266, 690], [262, 772], [268, 846]], ws: [108, 82, 94], far: false},
	];
	const legParts = legs.map((L, i) => {
		const cx = L.pts[2][0];
		const c = L.far ? AIR_S.ivoryShade : AIR_S.ivory;
		return (
			<g key={`leg${i}`}>
				{F(limbD(L.pts, L.ws), c)}
				{F(cr(ePts(cx, 852, 58, 14, 0, 20)), c)}
				{!L.far && (
					<>
						{D(cx - 36, 850, 3, AIR_S.toe)}
						{D(cx - 12, 852, 3, AIR_S.toe)}
						{D(cx + 14, 852, 3, AIR_S.toe)}
					</>
				)}
				{/* Gold anklet with small bells. */}
				{F(limbD([[cx - 44, 812], [cx, 814], [cx + 44, 812]], [12, 12, 12]), AIR_S.gold)}
				{D(cx - 26, 824, 4.5, AIR_S.goldDark)}
				{D(cx, 826, 5, AIR_S.goldDark)}
				{D(cx + 26, 824, 4.5, AIR_S.goldDark)}
			</g>
		);
	});

	// Tail with a tuft, behind the body.
	const tail = F(limbD([[626, 560], [664, 604], [682, 664], [676, 722]], [22, 18, 14, 20]), AIR_S.ivory);
	const tuft = F(cr(ePts(676, 736, 13, 20, 0, 14)), AIR_S.ivoryShade);

	// Chest, body and belly shade.
	const chest = F(cr(ePts(290, 650, 84, 80, 0, 28)), AIR_S.ivory);
	const body = F(cr(ePts(452, 596, 218, 146, 0, 48)), AIR_S.ivory);
	const belly = Fl(cr(ePts(452, 700, 196, 36, 0, 36)), AIR_S.ivoryShade);

	// Trunk: hangs from under the head to just above the ground. Drawn before the head, so the head covers its root.
	const trunk = F(limbD([[182, 604], [150, 650], [140, 716], [150, 780], [172, 822], [198, 834]], [88, 78, 64, 50, 38, 30]), AIR_S.ivory);
	const trunkLines = (
		<>
			{S('M164 668 Q150 712 158 756', AIR_S.ivoryDeep, 4)}
			{S('M186 676 Q176 716 182 750', AIR_S.ivoryDeep, 3)}
			{S('M180 822 Q196 818 202 830', AIR_S.ivoryDeep, 3)}
		</>
	);

	// Red caparison (velvet cloth on the back), gold top trim, gold hem with dots in two sizes.
	const CAP: P[] = [[312, 492], [456, 452], [600, 492], [616, 600], [574, 690], [452, 720], [330, 690], [296, 600]];
	const hemDots = Array.from({length: 9}, (_, i) => {
		const t = i / 8;
		const u = 1 - t;
		const x = u * u * 330 + 2 * t * u * 452 + t * t * 574;
		const y = u * u * 688 + 2 * t * u * 748 + t * t * 688;
		return {x, y, r: i % 2 ? 3.5 : 5};
	});
	const caparison = (
		<>
			{F(cr(CAP), AIR_S.red)}
			{S('M312 492 Q456 440 600 492', AIR_S.gold, 8)}
			{S('M372 530 Q360 600 380 668', AIR_S.redDark, 4)}
			{S('M532 530 Q546 600 528 668', AIR_S.redDark, 4)}
			{S('M330 688 Q452 748 574 688', AIR_S.gold, 12)}
			{hemDots.map((d, i) => (
				<React.Fragment key={`hd${i}`}>{D(d.x, d.y, d.r, AIR_S.gold)}</React.Fragment>
			))}
		</>
	);

	// Howdah (gold box) with a red chhatri (dome), a finial, a pole and an orange flag.
	const howdah = (
		<>
			{F(cr([[384, 424], [452, 412], [520, 424], [524, 474], [452, 482], [380, 474]]), AIR_S.gold)}
			{[402, 428, 452, 476, 502].map((x) => (
				<React.Fragment key={`hw${x}`}>{D(x, 448, 3.5, AIR_S.goldDark)}</React.Fragment>
			))}
			{F(cr([[356, 420], [392, 372], [452, 344], [512, 372], [548, 420]]), AIR_S.red)}
			{S('M352 420 Q452 436 552 420', AIR_S.gold, 10)}
			{F(cr(ePts(452, 338, 9, 9, 0, 12)), AIR_S.gold)}
			{Fl('M448 340 L448 256 L456 256 L456 340 Z', AIR_S.pole)}
			{Fl('M456 258 L494 270 L456 282 Z', AIR_S.flag)}
		</>
	);

	// Head: round forehead, long profile down to the trunk root.
	const HEAD: P[] = [
		[330, 478], [318, 420], [280, 392], [226, 384], [172, 398], [132, 440], [114, 500],
		[112, 566], [128, 626], [170, 652], [230, 656], [290, 630], [334, 574],
	];
	const head = F(cr(HEAD), AIR_S.ivory);

	// Small Indian ear, with a shaded inner part.
	const ear = (
		<>
			{F(cr(ePts(300, 528, 40, 52, -8, 24)), AIR_S.ivory)}
			{Fl(cr(ePts(306, 530, 26, 38, -8, 20)), AIR_S.ivoryShade)}
		</>
	);

	// Gold forehead plate with one ruby in the middle.
	const plate = (
		<>
			{F(limbD([[152, 452], [198, 416], [238, 404], [278, 416], [322, 452]], [18, 34, 40, 34, 18]), AIR_S.gold)}
			{S('M166 446 Q202 418 238 408', AIR_S.goldHi, 4)}
			{D(196, 426, 3, AIR_S.goldDark)}
			{D(280, 426, 3, AIR_S.goldDark)}
			{Fl(cr(ePts(238, 410, 11, 11, 0, 12)), AIR_S.ruby)}
			{D(234, 406, 3, AIR_S.rubyHi)}
		</>
	);

	// Four tusks: two long (near and far) and two short (near and far). Far ones use the shade colour.
	const tusks = (
		<>
			{T(limbD([[176, 628], [150, 642], [130, 642], [120, 634]], [9, 8, 6, 3]), AIR_S.tuskFar)}
			{T(limbD([[168, 590], [128, 604], [92, 590], [72, 562]], [14, 12, 9, 3]), AIR_S.tuskFar)}
			{T(limbD([[172, 612], [130, 630], [100, 626], [78, 604]], [18, 15, 11, 3]), AIR_S.tusk)}
			{T(limbD([[168, 650], [146, 664], [124, 664], [114, 656]], [12, 10, 7, 3]), AIR_S.tusk)}
		</>
	);

	return (
		<g>
			{legParts}
			{tail}
			{tuft}
			{chest}
			{body}
			{belly}
			{trunk}
			{trunkLines}
			{caparison}
			{howdah}
			{head}
			{ear}
			{plate}
			{D(192, 508, 9, AIR_S.eye)}
			{D(195, 505, 2.5, '#FFFFFF')}
			{tusks}
		</g>
	);
};
