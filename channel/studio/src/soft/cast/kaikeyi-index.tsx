import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {KaikeyiFront, KaikeyiSmall, KaikeyiSilhouette, KaikeyiSheet} from './KaikeyiStills';

// Own entry for the Kaikeyi stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/kaikeyi-index.tsx <Id> <out.png>
const KaikeyiRoot: React.FC = () => (
	<>
		<Composition id="KaikeyiFront" component={KaikeyiFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="KaikeyiSheet" component={KaikeyiSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="KaikeyiSmall" component={KaikeyiSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="KaikeyiSilhouette" component={KaikeyiSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(KaikeyiRoot);
