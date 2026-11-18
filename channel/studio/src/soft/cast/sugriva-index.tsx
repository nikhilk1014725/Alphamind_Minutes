import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {SugFront, SugSheet, SugSheetNoOutline, SugSmall, SugSilhouette} from './SugrivaStills';

// Own entry for the Sugriva stills only (Root.tsx is not touched).
// Run from channel/studio: npx remotion still src/soft/cast/sugriva-index.tsx <Id> <out.png>
const SugRoot: React.FC = () => (
  <>
    <Composition id="SugFront" component={SugFront} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="SugSheet" component={SugSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="SugSheetNoOutline" component={SugSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="SugSmall" component={SugSmall} width={400} height={300} fps={30} durationInFrames={1} />
    <Composition id="SugSilhouette" component={SugSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
  </>
);

registerRoot(SugRoot);
