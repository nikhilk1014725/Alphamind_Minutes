import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {KumbFront, KumbSheet, KumbSmall, KumbSilhouette, KumbAsleep} from './KumbhkaranStills';

// Own entry for the Kumbhkaran draft stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/kumbhkaran-index.tsx KumbFront <abs out.png>
const KumbRoot: React.FC = () => (
	<>
		<Composition id="KumbFront" component={KumbFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="KumbSheet" component={KumbSheet} width={2400} height={1400} fps={30} durationInFrames={1} defaultProps={{outline: true}} />
		<Composition id="KumbSmall" component={KumbSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="KumbSilhouette" component={KumbSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="KumbAsleep" component={KumbAsleep} width={1920} height={1080} fps={30} durationInFrames={1} />
	</>
);

registerRoot(KumbRoot);
