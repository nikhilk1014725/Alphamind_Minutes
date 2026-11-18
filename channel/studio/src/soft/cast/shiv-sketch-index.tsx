import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ShSkFront, ShSkSilhouette, ShSkSmall, ShSkSheet, ShSkSheetNoOutline} from './ShivSketchStills';

// Own entry for the sketch-based Shiv stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/shiv-sketch-index.tsx <Id> <out.png>
const ShSkRoot: React.FC = () => (
	<>
		<Composition id="ShSkFront" component={ShSkFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="ShSkSilhouette" component={ShSkSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="ShSkSmall" component={ShSkSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="ShSkSheet" component={ShSkSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ShSkSheetNoOutline" component={ShSkSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(ShSkRoot);
