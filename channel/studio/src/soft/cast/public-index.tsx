import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {PubFront, PubSheet, PubFaces, PubSmall, PubSilhouette} from './PublicStills';

// Own entry for THE PUBLIC stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/public-index.tsx <Id> <out.png>
const PubRoot: React.FC = () => (
	<>
		<Composition id="PubFront" component={PubFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="PubSheet" component={PubSheet} width={2400} height={1240} fps={30} durationInFrames={1} />
		<Composition id="PubFaces" component={PubFaces} width={2400} height={600} fps={30} durationInFrames={1} />
		<Composition id="PubSmall" component={PubSmall} width={1000} height={300} fps={30} durationInFrames={1} />
		<Composition id="PubSilhouette" component={PubSilhouette} width={1000} height={300} fps={30} durationInFrames={1} />
	</>
);

registerRoot(PubRoot);
