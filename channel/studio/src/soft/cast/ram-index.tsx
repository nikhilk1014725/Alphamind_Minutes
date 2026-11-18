import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {RamHero, RamHeroOutline, RamIdle, RamSmall, RamSilhouette, RamSheet} from './RamStills';

// Own entry for the Ram stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/ram-index.tsx <Id> <out.png>
const RamRoot: React.FC = () => (
	<>
		<Composition id="RamHero" component={RamHero} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="RamHeroOutline" component={RamHeroOutline} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="RamIdle" component={RamIdle} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="RamSmall" component={RamSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="RamSilhouette" component={RamSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="RamSheet" component={RamSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(RamRoot);
