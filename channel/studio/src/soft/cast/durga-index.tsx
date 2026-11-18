import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {DurgaFront, DurgaSmall, DurgaSilhouette, DurgaSheet} from './DurgaStills';

// Own entry for the Durga stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/durga-index.tsx <Id> <out.png>
const DurgaRoot: React.FC = () => (
	<>
		<Composition id="DurgaFront" component={DurgaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="DurgaSheet" component={DurgaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="DurgaSmall" component={DurgaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="DurgaSilhouette" component={DurgaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(DurgaRoot);
