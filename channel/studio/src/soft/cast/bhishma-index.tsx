import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {BhishmaFront, BhishmaSmall, BhishmaSilhouette, BhishmaSheet} from './BhishmaStills';

// Own entry for the Bhishma stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/bhishma-index.tsx <Id> <out.png>
const BhishmaRoot: React.FC = () => (
	<>
		<Composition id="BhishmaFront" component={BhishmaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="BhishmaSheet" component={BhishmaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="BhishmaSmall" component={BhishmaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="BhishmaSilhouette" component={BhishmaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(BhishmaRoot);
