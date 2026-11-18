import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {VibFront, VibSheet, VibSmall, VibSilhouette} from './VibhishanV2Stills';

// Own entry for the Vibhishan draft stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/vibhishan-index.tsx VibFront <abs out.png>
//   npx remotion still src/soft/cast/vibhishan-index.tsx VibSheet <abs out.png> --props='{"outline":true}'
const VibRoot: React.FC = () => (
	<>
		<Composition id="VibFront" component={VibFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="VibSheet" component={VibSheet} width={2400} height={1400} fps={30} durationInFrames={1} defaultProps={{outline: true}} />
		<Composition id="VibSmall" component={VibSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="VibSilhouette" component={VibSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(VibRoot);
