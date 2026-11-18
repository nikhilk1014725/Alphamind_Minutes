import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {LakFront, LakSheet, LakSheetNoOutline, LakSmall, LakSilhouette} from './LakshmanStills';

// Own entry for the Lakshman stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/lakshman-index.tsx <Id> <out.png>
const LakRoot: React.FC = () => (
	<>
		<Composition id="LakFront" component={LakFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="LakSheet" component={LakSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="LakSheetNoOutline" component={LakSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="LakSmall" component={LakSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="LakSilhouette" component={LakSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(LakRoot);
