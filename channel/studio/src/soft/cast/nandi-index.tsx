import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {NandiFront, NandiSheet, NandiSheetNoOutline, NandiSmall, NandiSilhouette} from './NandiStills';

// Own entry for the Nandi stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/nandi-index.tsx <Id> <out.png>
const NanRoot: React.FC = () => (
	<>
		<Composition id="NanFront" component={NandiFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="NanSheet" component={NandiSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="NanSheetNoOutline" component={NandiSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="NanSmall" component={NandiSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="NanSilhouette" component={NandiSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(NanRoot);
