import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {BrahmaHero, BrahmaHeroNoOutline, BrahmaSmall, BrahmaSilhouette, BrahmaSheetOutline, BrahmaSheetNoOutline} from './BrahmaStills';

// Own entry for the Brahma stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/brahma-index.tsx <Id> <out.png>
const BrahmaRoot: React.FC = () => (
	<>
		<Composition id="BrahmaHero" component={BrahmaHero} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="BrahmaHeroNoOutline" component={BrahmaHeroNoOutline} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSmall" component={BrahmaSmall} width={400} height={300} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSilhouette" component={BrahmaSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSheetOutline" component={BrahmaSheetOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSheetNoOutline" component={BrahmaSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(BrahmaRoot);
