import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {KausalyaFront, KausalySmall, KausalySilhouette, KausalyaSheet} from './KausalyaStills';

// Own entry for the Kausalya stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/kausalya-index.tsx <Id> <out.png>
const KausalyaRoot: React.FC = () => (
	<>
		<Composition id="KausalyaFront" component={KausalyaFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="KausalyaSheet" component={KausalyaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="KausalySmall" component={KausalySmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="KausalySilhouette" component={KausalySilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(KausalyaRoot);
