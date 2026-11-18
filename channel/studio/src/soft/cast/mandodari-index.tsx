import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {MandoFront, MandoSheet, MandoSheetNoOutline, MandoSmall, MandoSilhouette} from './MandodariStills';

// Own entry for the Mandodari stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/mandodari-index.tsx <Id> <out.png>
const MandoRoot: React.FC = () => (
	<>
		<Composition id="MandoFront" component={MandoFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="MandoSheet" component={MandoSheet} width={2400} height={1500} fps={30} durationInFrames={1} />
		<Composition id="MandoSheetNoOutline" component={MandoSheetNoOutline} width={2400} height={1500} fps={30} durationInFrames={1} />
		<Composition id="MandoSmall" component={MandoSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="MandoSilhouette" component={MandoSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(MandoRoot);
