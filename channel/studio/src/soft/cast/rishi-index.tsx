import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {RishiFront, RishiSheet, RishiSmall, RishiSilhouette} from './RishiStills';

// Own entry for the Rishi / Guru stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/rishi-index.tsx <Id> <out.png>
const RishiRoot: React.FC = () => (
	<>
		<Composition id="RishiFront" component={RishiFront} width={1600} height={960} fps={30} durationInFrames={1} />
		<Composition id="RishiSheet" component={RishiSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="RishiSmall" component={RishiSmall} width={460} height={250} fps={30} durationInFrames={1} />
		<Composition id="RishiSilhouette" component={RishiSilhouette} width={1600} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(RishiRoot);
