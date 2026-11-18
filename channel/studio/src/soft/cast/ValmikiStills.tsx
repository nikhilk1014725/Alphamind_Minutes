import React from 'react';
import {VAL, ValFigure, ValScene, ValOpts} from './Valmiki.draft';

// Figure height is about 640 units (crown top 68 to seat base 706). Scale = px per unit.
const HERO = 1.316; // figure about 78 percent of a 1080 px frame
const SMALL = 250 / 640; // figure 250 px tall

// One sheet cell: nested SVG, units centred on (cx, cy), fitted to w x h px at scale s.
const Cell: React.FC<{x: number; y: number; w: number; h: number; s: number; cx?: number; cy?: number; bg?: string; children: React.ReactNode}> = ({
	x,
	y,
	w,
	h,
	s,
	cx = 320,
	cy = 385,
	bg,
	children,
}) => {
	const vw = w / s;
	const vh = h / s;
	return (
		<svg x={x} y={y} width={w} height={h} viewBox={`${cx - vw / 2} ${cy - vh / 2} ${vw} ${vh}`}>
			{bg && <rect x={cx - vw} y={cy - vh} width={vw * 2} height={vh * 2} fill={bg} />}
			{children}
		</svg>
	);
};

const SheetBase: React.FC<{outline: boolean}> = ({outline}) => {
	const label = (x: number, y: number, t: string) => (
		<text x={x} y={y} fill={VAL.cream} fontSize={30} fontFamily="sans-serif" textAnchor="start">
			{t}
		</text>
	);
	const o: ValOpts = {outline};
	return (
		<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
			<defs>
				<linearGradient id="valSheetBg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#B3A46F" />
					<stop offset="0.7" stopColor={VAL.bgKhaki} />
					<stop offset="1" stopColor="#7E7350" />
				</linearGradient>
			</defs>
			<rect width={2400} height={1400} fill="url(#valSheetBg)" />
			{label(20, 44, '1 hero seated (' + (outline ? 'outline' : 'no outline') + ')')}
			<Cell x={20} y={60} w={640} h={760} s={1.05}>
				<ValFigure {...o} mood="calm" />
			</Cell>
			{label(700, 44, '2 face calm')}
			<Cell x={700} y={60} w={300} h={372} s={1.15} cx={300} cy={225}>
				<ValFigure {...o} mood="calm" />
			</Cell>
			{label(1040, 44, '3 face reading')}
			<Cell x={1040} y={60} w={300} h={372} s={1.15} cx={300} cy={225}>
				<ValFigure {...o} mood="reading" />
			</Cell>
			{label(1380, 44, '4 face speaking')}
			<Cell x={1380} y={60} w={300} h={372} s={1.15} cx={300} cy={225}>
				<ValFigure {...o} mood="speaking" />
			</Cell>
			{label(20, 868, '5 silhouette')}
			<Cell x={20} y={884} w={400} h={480} s={0.6} bg="#E8DCC4">
				<ValFigure outline={false} mono="#2E2418" />
			</Cell>
			{label(460, 868, '6 about 250 px tall')}
			<Cell x={460} y={884} w={300} h={300} s={SMALL}>
				<ValFigure {...o} mood="calm" />
			</Cell>
		</svg>
	);
};

export const ValFront: React.FC = () => <ValScene w={1920} h={1080} scale={HERO} outline={true} mood="calm" />;
export const ValSheet: React.FC = () => <SheetBase outline={true} />;
export const ValSheetNoOutline: React.FC = () => <SheetBase outline={false} />;
export const ValSmall: React.FC = () => <ValScene w={400} h={300} scale={SMALL} outline={true} mood="calm" bg="#5C6650" glow={false} />;
export const ValSilhouette: React.FC = () => <ValScene w={1920} h={1080} scale={HERO} mono="#2E2418" glow={false} bg="#E8DCC4" />;
