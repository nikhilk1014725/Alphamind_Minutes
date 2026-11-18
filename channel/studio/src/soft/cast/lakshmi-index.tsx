import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {LakshmiFront, LakshmiSmall, LakshmiSilhouette, LakshmiSheet} from './LakshmiStills';

// Own entry for the Lakshmi stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/lakshmi-index.tsx <Id> <out.png>
const LakshmiRoot: React.FC = () => (
	<>
		<Composition id="LakshmiFront" component={LakshmiFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="LakshmiSheet" component={LakshmiSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="LakshmiSmall" component={LakshmiSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="LakshmiSilhouette" component={LakshmiSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(LakshmiRoot);
