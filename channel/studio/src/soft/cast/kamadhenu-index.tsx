import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {
	KamadhenuFront,
	KamadhenuSilhouette,
	KamadhenuSmall,
	KamadhenuSheet,
	KamadhenuSheetNoOutline,
} from './KamadhenuStills';

// Own entry for the sketch-based Kamadhenu / Nandini stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/kamadhenu-index.tsx <Id> <out.png>
const KamadhenuRoot: React.FC = () => (
	<>
		<Composition id="KamadhenuFront" component={KamadhenuFront} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="KamadhenuSilhouette" component={KamadhenuSilhouette} width={1200} height={1440} fps={30} durationInFrames={1} />
		<Composition id="KamadhenuSmall" component={KamadhenuSmall} width={300} height={280} fps={30} durationInFrames={1} />
		<Composition id="KamadhenuSheet" component={KamadhenuSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
		<Composition id="KamadhenuSheetNoOutline" component={KamadhenuSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
	</>
);

registerRoot(KamadhenuRoot);
