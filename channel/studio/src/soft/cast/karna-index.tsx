import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {KarnaFront, KarnaSmall, KarnaSilhouette, KarnaSheet} from './KarnaStills';

// Own entry for the Karna stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/karna-index.tsx <Id> <out.png>
const KarnaRoot: React.FC = () => (
	<>
		<Composition id="KarnaFront" component={KarnaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="KarnaSheet" component={KarnaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="KarnaSmall" component={KarnaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="KarnaSilhouette" component={KarnaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(KarnaRoot);
