import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {SugMonkeyFront, SugMonkeySheet, SugMonkeySheetNoOutline, SugMonkeySmall, SugMonkeySilhouette} from './SugrivaMonkeyStills';

// Own entry for the Sugriva monkey-face stills only (Root.tsx and sugriva-index.tsx are not touched).
// Run from channel/studio: npx remotion still src/soft/cast/sugriva-monkey-index.tsx <Id> <out.png>
const SugMonkeyRoot: React.FC = () => (
  <>
    <Composition id="SugMonkeyFront" component={SugMonkeyFront} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="SugMonkeySheet" component={SugMonkeySheet} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="SugMonkeySheetNoOutline" component={SugMonkeySheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="SugMonkeySmall" component={SugMonkeySmall} width={400} height={300} fps={30} durationInFrames={1} />
    <Composition id="SugMonkeySilhouette" component={SugMonkeySilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
  </>
);

registerRoot(SugMonkeyRoot);
