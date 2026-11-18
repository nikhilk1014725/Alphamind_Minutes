import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {DasharathaFront, DasharathaSmall, DasharathaSilhouette, DasharathaSheet} from './DasharathaStills';

// Own entry for the Dasharatha stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/dasharatha-index.tsx <Id> <out.png>
const DasharathaRoot: React.FC = () => (
	<>
		<Composition id="DasharathaFront" component={DasharathaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="DasharathaSheet" component={DasharathaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="DasharathaSmall" component={DasharathaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="DasharathaSilhouette" component={DasharathaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(DasharathaRoot);
