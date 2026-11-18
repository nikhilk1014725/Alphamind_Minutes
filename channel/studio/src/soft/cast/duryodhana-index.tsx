import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {DuryodhanaFront, DuryodhanaSmall, DuryodhanaSilhouette, DuryodhanaSheet} from './DuryodhanaStills';

// Own entry for the Duryodhana stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/duryodhana-index.tsx <Id> <out.png>
const DuryodhanaRoot: React.FC = () => (
	<>
		<Composition id="DuryodhanaFront" component={DuryodhanaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="DuryodhanaSheet" component={DuryodhanaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="DuryodhanaSmall" component={DuryodhanaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="DuryodhanaSilhouette" component={DuryodhanaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(DuryodhanaRoot);
