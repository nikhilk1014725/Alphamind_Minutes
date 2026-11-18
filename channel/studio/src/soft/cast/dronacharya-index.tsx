import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {DronacharyaFront, DronacharyaSmall, DronacharyaSilhouette, DronacharyaSheet} from './DronacharyaStills';

// Own entry for the Dronacharya stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/dronacharya-index.tsx <Id> <out.png>
const DronacharyaRoot: React.FC = () => (
	<>
		<Composition id="DronacharyaFront" component={DronacharyaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="DronacharyaSheet" component={DronacharyaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="DronacharyaSmall" component={DronacharyaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="DronacharyaSilhouette" component={DronacharyaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(DronacharyaRoot);
