import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ShivFront, ShivSheet, ShivSheetNoOutline, ShivSmall, ShivSilhouette} from './ShivStills';

// Own entry for the Shiv stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/shiv-index.tsx <Id> <out.png>
const ShvRoot: React.FC = () => (
	<>
		<Composition id="ShvFront" component={ShivFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="ShvSheet" component={ShivSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ShvSheetNoOutline" component={ShivSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ShvSmall" component={ShivSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="ShvSilhouette" component={ShivSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(ShvRoot);
