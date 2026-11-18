import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {BharataFront, BharataSmall, BharataSilhouette, BharataSheet} from './BharataStills';

// Own entry for the Bharata stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/bharata-index.tsx <Id> <out.png>
const BharataRoot: React.FC = () => (
	<>
		<Composition id="BharataFront" component={BharataFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="BharataSheet" component={BharataSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="BharataSmall" component={BharataSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="BharataSilhouette" component={BharataSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(BharataRoot);
