import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ArjunaFront, ArjunaSmall, ArjunaSilhouette, ArjunaSheet} from './ArjunaStills';

// Own entry for the Arjuna stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/arjuna-index.tsx <Id> <out.png>
const ArjunaRoot: React.FC = () => (
	<>
		<Composition id="ArjunaFront" component={ArjunaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="ArjunaSheet" component={ArjunaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="ArjunaSmall" component={ArjunaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="ArjunaSilhouette" component={ArjunaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(ArjunaRoot);
