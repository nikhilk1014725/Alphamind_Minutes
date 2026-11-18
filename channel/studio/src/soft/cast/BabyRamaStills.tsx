import React from 'react';
import {BabyFigure, BabyScene, BabyCellBG, monoBaby, type BabyWho} from './BabyRama.draft';

// Stills only. One child = 400 x 960 units (feet about y 909). Scene = 1600 x 960 (four cells side by side).

const ORDER: BabyWho[] = ['rama', 'lakshmana', 'bharata', 'shatrughna'];
const NAMES = ['Rama', 'Lakshmana', 'Bharata', 'Shatrughna'];
const CELL_VB = '0 260 400 680';
const LBL = {fill: '#F4E9CF', fontSize: 34, fontFamily: 'sans-serif', textAnchor: 'middle' as const};

// front.png: all four children in the palace courtyard.
export const BabyFront: React.FC = () => (
	<svg width={1600} height={960} viewBox="0 0 1600 960" style={{display: 'block'}}>
		<BabyScene />
	</svg>
);

// small-250px.png: each child about 250 px tall, side by side, plain courtyard.
export const BabySmall: React.FC = () => (
	<svg width={640} height={250} viewBox="0 0 640 250" style={{display: 'block'}}>
		{ORDER.map((w, i) => (
			<svg key={w} x={i * 160} y={0} width={146} height={250} viewBox={CELL_VB}>
				<BabyCellBG />
				<BabyFigure who={w} />
			</svg>
		))}
	</svg>
);

// silhouette.png: all four children as one colour on white, same positions as the front still.
export const BabySilhouette: React.FC = () => (
	<svg width={1600} height={960} viewBox="0 0 1600 960" style={{display: 'block'}}>
		<rect x={-200} y={-200} width={2000} height={1400} fill="#FFFFFF" />
		{ORDER.map((w, i) => (
			<g key={w} transform={`translate(${i * 400} 0)`}>
				<BabyFigure who={w} pal={monoBaby('#1C1814')} />
			</g>
		))}
	</svg>
);

// sheet.png: each child alone (full, face close-up, 250 px, silhouette), then all four together.
export const BabySheet: React.FC = () => (
	<svg width={2400} height={1420} viewBox="0 0 2400 1420" style={{display: 'block'}}>
		<rect width={2400} height={1420} fill="#4A3F30" />
		{ORDER.map((w, i) => (
			<g key={w}>
				{/* row 1: full figure */}
				<text x={170 + i * 280} y={80} {...LBL}>{`${i + 1} ${NAMES[i]}`}</text>
				<svg x={40 + i * 280} y={110} width={260} height={442} viewBox={CELL_VB}>
					<BabyCellBG />
					<BabyFigure who={w} />
				</svg>
				{/* row 1, right: face close-up in a 2 x 2 grid */}
				<svg x={1200 + (i % 2) * 240} y={110 + Math.floor(i / 2) * 220} width={220} height={200} viewBox="90 280 220 200">
					<BabyCellBG />
					<BabyFigure who={w} />
				</svg>
				{/* row 1, far right: about 250 px tall */}
				<svg x={1720 + i * 160} y={110} width={146} height={250} viewBox={CELL_VB}>
					<BabyCellBG />
					<BabyFigure who={w} />
				</svg>
				{/* row 2: silhouette */}
				<svg x={40 + i * 280} y={700} width={260} height={442} viewBox={CELL_VB}>
					<rect x={-200} y={-200} width={800} height={1400} fill="#FFFFFF" />
					<BabyFigure who={w} pal={monoBaby('#1C1814')} />
				</svg>
			</g>
		))}
		<text x={1820} y={80} {...LBL}>5 face close-ups</text>
		<text x={1800} y={400} {...LBL}>6 about 250 px tall</text>
		<text x={300} y={680} {...LBL}>7 silhouette, one colour</text>
		{/* row 2, right: all four together */}
		<text x={1780} y={680} {...LBL}>8 all four together</text>
		<svg x={1200} y={700} width={1140} height={684} viewBox="0 0 1600 960">
			<BabyScene />
		</svg>
	</svg>
);
