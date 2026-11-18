import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {KrishnaFront, KrishnaSmall, KrishnaSilhouette, KrishnaSheet} from './KrishnaStills';

// Own entry for the Krishna stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/krishna-index.tsx <Id> <out.png>
const KrishnaRoot: React.FC = () => (
	<>
		<Composition id="KrishnaFront" component={KrishnaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="KrishnaSheet" component={KrishnaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="KrishnaSmall" component={KrishnaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="KrishnaSilhouette" component={KrishnaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(KrishnaRoot);
