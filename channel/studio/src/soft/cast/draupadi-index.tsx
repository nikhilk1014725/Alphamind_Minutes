import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {DraupadiFront, DraupadiSmall, DraupadiSilhouette, DraupadiSheet} from './DraupadiStills';

// Own entry for the Draupadi stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/draupadi-index.tsx <Id> <out.png>
const DraupadiRoot: React.FC = () => (
	<>
		<Composition id="DraupadiFront" component={DraupadiFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="DraupadiSheet" component={DraupadiSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="DraupadiSmall" component={DraupadiSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="DraupadiSilhouette" component={DraupadiSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(DraupadiRoot);
