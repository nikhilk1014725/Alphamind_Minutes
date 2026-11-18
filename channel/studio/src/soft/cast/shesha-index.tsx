import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {SheshaFront, SheshaSilhouette, SheshaSmall, SheshaSheet, SheshaSheetNoOutline} from './SheshaStills';

// Own entry for the sketch-based Shesha stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/shesha-index.tsx <Id> <out.png>
const SheshaRoot: React.FC = () => (
	<>
		<Composition id="SheshaFront" component={SheshaFront} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="SheshaSilhouette" component={SheshaSilhouette} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="SheshaSmall" component={SheshaSmall} width={300} height={280} fps={30} durationInFrames={1} />
		<Composition id="SheshaSheet" component={SheshaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="SheshaSheetNoOutline" component={SheshaSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(SheshaRoot);
