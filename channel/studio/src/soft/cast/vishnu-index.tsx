import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {VishnuFront, VishnuSmall, VishnuSilhouette, VishnuSheet} from './VishnuStills';

// Own entry for the Vishnu stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/vishnu-index.tsx <Id> <out.png>
const VishnuRoot: React.FC = () => (
	<>
		<Composition id="VishnuFront" component={VishnuFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="VishnuSheet" component={VishnuSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="VishnuSmall" component={VishnuSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="VishnuSilhouette" component={VishnuSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(VishnuRoot);
