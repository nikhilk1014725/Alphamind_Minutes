import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {HiranyakashipuFront, HiranyakashipuSmall, HiranyakashipuSilhouette, HiranyakashipuSheet} from './HiranyakashipuStills';

// Own entry for the Hiranyakashipu stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/hiranyakashipu-index.tsx <Id> <out.png>
const HiranyakashipuRoot: React.FC = () => (
	<>
		<Composition id="HiranyakashipuFront" component={HiranyakashipuFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="HiranyakashipuSheet" component={HiranyakashipuSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="HiranyakashipuSmall" component={HiranyakashipuSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="HiranyakashipuSilhouette" component={HiranyakashipuSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(HiranyakashipuRoot);
