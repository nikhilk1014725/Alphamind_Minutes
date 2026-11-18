import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {YudhishthiraFront, YudhishthiraSmall, YudhishthiraSilhouette, YudhishthiraSheet} from './YudhishthiraStills';

// Own entry for the Yudhishthira stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/yudhishthira-index.tsx <Id> <out.png>
const YudhishthiraRoot: React.FC = () => (
	<>
		<Composition id="YudhishthiraFront" component={YudhishthiraFront} width={800} height={960} fps={30} durationInFrames={1} />
		<Composition id="YudhishthiraSheet" component={YudhishthiraSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="YudhishthiraSmall" component={YudhishthiraSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="YudhishthiraSilhouette" component={YudhishthiraSilhouette} width={800} height={960} fps={30} durationInFrames={1} />
	</>
);

registerRoot(YudhishthiraRoot);
