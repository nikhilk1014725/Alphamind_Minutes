import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {
	AiravataFront,
	AiravataSilhouette,
	AiravataSmall,
	AiravataSheet,
	AiravataSheetNoOutline,
} from './AiravataStills';

// Own entry for the sketch-based Airavata stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/airavata-index.tsx <Id> <out.png>
const AiravataRoot: React.FC = () => (
	<>
		<Composition id="AiravataFront" component={AiravataFront} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="AiravataSilhouette" component={AiravataSilhouette} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="AiravataSmall" component={AiravataSmall} width={300} height={280} fps={30} durationInFrames={1} />
		<Composition id="AiravataSheet" component={AiravataSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="AiravataSheetNoOutline" component={AiravataSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(AiravataRoot);
