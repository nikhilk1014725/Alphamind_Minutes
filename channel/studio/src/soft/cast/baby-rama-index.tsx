import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {BabyFront, BabySheet, BabySmall, BabySilhouette} from './BabyRamaStills';

// Own entry for the Baby Rama and princes stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/baby-rama-index.tsx <Id> <out.png>
const BabyRamaRoot: React.FC = () => (
	<>
		<Composition id="BabyFront" component={BabyFront} width={1600} height={960} fps={30} durationInFrames={1} />
		<Composition id="BabySheet" component={BabySheet} width={2400} height={1420} fps={30} durationInFrames={1} />
		<Composition id="BabySmall" component={BabySmall} width={640} height={250} fps={30} durationInFrames={1} />
		<Composition id="BabySilhouette" component={BabySilhouette} width={1600} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(BabyRamaRoot);
