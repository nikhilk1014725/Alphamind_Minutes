import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {AngadaFront, AngadaSheet, AngadaSheetNoOutline, AngadaSmall, AngadaSilhouette} from './AngadaStills';

// Own entry for the Angada stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/angada-index.tsx <Id> <out.png>
const AngadaRoot: React.FC = () => (
  <>
    <Composition id="AngadaFront" component={AngadaFront} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="AngadaSheet" component={AngadaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="AngadaSheetNoOutline" component={AngadaSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="AngadaSmall" component={AngadaSmall} width={400} height={300} fps={30} durationInFrames={1} />
    <Composition id="AngadaSilhouette" component={AngadaSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
  </>
);

registerRoot(AngadaRoot);
