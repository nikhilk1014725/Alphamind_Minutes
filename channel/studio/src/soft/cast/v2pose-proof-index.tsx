import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2Figure, V2_CAST, V2Pose} from './V2Cast';
import {VibhishanFigure, VibPose} from './Vibhishan.v2.draft';

// Proof stills for the bow / walk fix and the Vibhishana namaste (own entry; Root.tsx untouched).
// Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/v2pose-proof-index.tsx ProofBowWalk <abs out.png>
//   npx remotion still src/soft/cast/v2pose-proof-index.tsx ProofPresets <abs out.png>
//   npx remotion still src/soft/cast/v2pose-proof-index.tsx ProofVib <abs out.png>
const BG = (
	<defs>
		<linearGradient id="proofBg" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#2B2540" />
			<stop offset="0.6" stopColor="#4B3148" />
			<stop offset="1" stopColor="#6A3E3A" />
		</linearGradient>
	</defs>
);

const Row: React.FC<{items: {id: string; pose: V2Pose; label: string}[]; w: number; h: number; y: number; scale: number}> = ({items, w, h, y, scale}) => {
	const cw = w / items.length;
	return (
		<>
			{items.map((it, i) => {
				const x = cw * i + cw / 2;
				const c = V2_CAST[it.id];
				return (
					<g key={`${it.id}-${it.pose}-${i}`}>
						<g transform={`translate(${x} ${y}) scale(${scale})`}>
							<V2Figure cfg={c.cfg} pose={it.pose} mood={c.mood} />
						</g>
						<text x={x} y={y + 60} fill="#FFE2A6" fontSize={34} fontWeight={700} textAnchor="middle" fontFamily="sans-serif">{it.label}</text>
					</g>
				);
			})}
			{h < 0 && null}
		</>
	);
};

const ProofBowWalk: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		{BG}
		<rect width={2400} height={1400} fill="url(#proofBg)" />
		<Row w={2400} h={1400} y={1000} scale={0.8} items={[
			{id: 'rama', pose: 'bow', label: 'rama bow'},
			{id: 'rama', pose: 'walk', label: 'rama walk'},
			{id: 'hanuman', pose: 'walk', label: 'hanuman walk'},
			{id: 'lakshmana', pose: 'bow', label: 'lakshmana bow'},
		]} />
	</svg>
);

const POSES: {pose: V2Pose; label: string}[] = [
	{pose: 'stand', label: 'stand'},
	{pose: 'namaste', label: 'namaste'},
	{pose: 'point', label: 'point'},
	{pose: 'raise', label: 'raise'},
	{pose: 'chest', label: 'chest'},
	{pose: 'cheer', label: 'cheer'},
	{pose: 'heart', label: 'heart'},
	{pose: 'sit', label: 'sit'},
	{pose: 'walk', label: 'walk'},
	{pose: 'bow', label: 'bow'},
];

const ProofPresets: React.FC = () => (
	<svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{display: 'block'}}>
		{BG}
		<rect width={2400} height={1400} fill="url(#proofBg)" />
		<Row w={2400} h={1400} y={1000} scale={0.5} items={POSES.map((p) => ({id: 'lakshmana', pose: p.pose, label: p.label}))} />
	</svg>
);

const VIB_POSES: {pose: VibPose; label: string}[] = [
	{pose: 'namaste', label: 'namaste'},
	{pose: 'stand-mala', label: 'stand-mala'},
	{pose: 'stand-low', label: 'stand-low'},
];

const ProofVib: React.FC = () => (
	<svg width={1200} height={1000} viewBox="0 0 1200 1000" style={{display: 'block'}}>
		{BG}
		<rect width={1200} height={1000} fill="url(#proofBg)" />
		{VIB_POSES.map((p, i) => (
			<g key={p.pose}>
				<g transform={`translate(${200 + i * 400} 900) scale(0.6)`}>
					<VibhishanFigure pose={p.pose} mood="calm" />
				</g>
				<text x={200 + i * 400} y={960} fill="#FFE2A6" fontSize={30} fontWeight={700} textAnchor="middle" fontFamily="sans-serif">{p.label}</text>
			</g>
		))}
	</svg>
);

const ProofRoot: React.FC = () => (
	<>
		<Composition id="ProofBowWalk" component={ProofBowWalk} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ProofPresets" component={ProofPresets} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ProofVib" component={ProofVib} width={1200} height={1000} fps={30} durationInFrames={1} />
	</>
);

registerRoot(ProofRoot);
