import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {NarasimhaFront, NarasimhaSmall, NarasimhaSilhouette, NarasimhaSheet} from './NarasimhaStills';

// Own entry for the Narasimha stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/narasimha-index.tsx <Id> <out.png>
const NarasimhaRoot: React.FC = () => (
	<>
		<Composition id="NarasimhaFront" component={NarasimhaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="NarasimhaSheet" component={NarasimhaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="NarasimhaSmall" component={NarasimhaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="NarasimhaSilhouette" component={NarasimhaSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(NarasimhaRoot);
