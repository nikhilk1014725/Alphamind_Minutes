import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {NaradaHero, NaradaSmall, NaradaSilhouette, NaradaSheet, NaradaSheetOutline} from './NaradaStills';

// Own entry for the Narada stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/narada-index.tsx <Id> <out.png>
const NaradaRoot: React.FC = () => (
	<>
		<Composition id="NaradaHero" component={NaradaHero} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="NaradaSmall" component={NaradaSmall} width={208} height={250} fps={30} durationInFrames={1} />
		<Composition id="NaradaSilhouette" component={NaradaSilhouette} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="NaradaSheet" component={NaradaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="NaradaSheetOutline" component={NaradaSheetOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(NaradaRoot);
