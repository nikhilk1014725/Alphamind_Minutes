import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {LomashaFront, LomashaSheet, LomashaSmall, LomashaSilhouette} from './LomashaStills';

// Own entry for the Maharishi Lomasha stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/lomasha-index.tsx <Id> <out.png>
const LomashaRoot: React.FC = () => (
	<>
		<Composition id="LomashaFront" component={LomashaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="LomashaSheet" component={LomashaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="LomashaSmall" component={LomashaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="LomashaSilhouette" component={LomashaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(LomashaRoot);
