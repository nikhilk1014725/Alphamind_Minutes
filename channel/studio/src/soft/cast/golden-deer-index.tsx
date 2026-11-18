import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {
	GoldenDeerFront,
	GoldenDeerSilhouette,
	GoldenDeerSmall,
	GoldenDeerSheet,
	GoldenDeerSheetNoOutline,
} from './GoldenDeerStills';

// Own entry for the sketch-based golden deer stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/golden-deer-index.tsx <Id> <out.png>
const GoldenDeerRoot: React.FC = () => (
	<>
		<Composition id="GoldenDeerFront" component={GoldenDeerFront} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="GoldenDeerSilhouette" component={GoldenDeerSilhouette} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="GoldenDeerSmall" component={GoldenDeerSmall} width={300} height={280} fps={30} durationInFrames={1} />
		<Composition id="GoldenDeerSheet" component={GoldenDeerSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="GoldenDeerSheetNoOutline" component={GoldenDeerSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(GoldenDeerRoot);
