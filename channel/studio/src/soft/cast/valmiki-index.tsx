import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ValFront, ValSheet, ValSheetNoOutline, ValSmall, ValSilhouette} from './ValmikiStills';

// Own entry for the Valmiki stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/valmiki-index.tsx <Id> <out.png>
const ValRoot: React.FC = () => (
	<>
		<Composition id="ValFront" component={ValFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="ValSheet" component={ValSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ValSheetNoOutline" component={ValSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ValSmall" component={ValSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="ValSilhouette" component={ValSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(ValRoot);
