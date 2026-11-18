import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {JamFront, JamSheet, JamSheetNoOutline, JamSmall} from './JambavanStills';

// Own entry for the Jambavan stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/jambavan-index.tsx <Id> <out.png>
const JamRoot: React.FC = () => (
	<>
		<Composition id="JamFront" component={JamFront} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="JamSheet" component={JamSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="JamSheetNoOutline" component={JamSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="JamSmall" component={JamSmall} width={400} height={300} fps={30} durationInFrames={1} />
	</>
);

registerRoot(JamRoot);
