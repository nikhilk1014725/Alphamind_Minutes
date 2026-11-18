import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {
	AshvaFront,
	AshvaSilhouette,
	AshvaSmall,
	AshvaSheet,
	AshvaSheetNoOutline,
} from './AshvaStills';

// Own entry for the sketch-based Ashva stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/ashva-index.tsx <Id> <out.png>
const AshvaRoot: React.FC = () => (
	<>
		<Composition id="AshvaFront" component={AshvaFront} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="AshvaSilhouette" component={AshvaSilhouette} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="AshvaSmall" component={AshvaSmall} width={300} height={280} fps={30} durationInFrames={1} />
		<Composition id="AshvaSheet" component={AshvaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="AshvaSheetNoOutline" component={AshvaSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(AshvaRoot);
