import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {BrahmaSketchHero, BrahmaSketchSmall, BrahmaSketchSilhouette, BrahmaSketchSheet} from './BrahmaSketchStills';

// Own entry for the Brahma sketch-look stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/brahma-sketch-index.tsx <Id> <out.png>
const BrahmaSketchRoot: React.FC = () => (
	<>
		<Composition id="BrahmaSketchHero" component={BrahmaSketchHero} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSketchSmall" component={BrahmaSketchSmall} width={300} height={250} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSketchSilhouette" component={BrahmaSketchSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
		<Composition id="BrahmaSketchSheet" component={BrahmaSketchSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(BrahmaSketchRoot);
