import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {NalaNilaFront, NalaNilaSheet, NalaNilaSheetNoOutline, NalaNilaSmall, NalaNilaSilhouette} from './NalaStills';

// Own entry for the Nala-Nila stills only (Root.tsx is not touched).
// Run from channel/studio, one at a time: npx remotion still src/soft/cast/nala-index.tsx <Id> <out.png>
const NalaRoot: React.FC = () => (
  <>
    <Composition id="NalaNilaFront" component={NalaNilaFront} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="NalaNilaSheet" component={NalaNilaSheet} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="NalaNilaSheetNoOutline" component={NalaNilaSheetNoOutline} width={2400} height={1400} fps={30} durationInFrames={1} />
    <Composition id="NalaNilaSmall" component={NalaNilaSmall} width={400} height={300} fps={30} durationInFrames={1} />
    <Composition id="NalaNilaSilhouette" component={NalaNilaSilhouette} width={1920} height={1080} fps={30} durationInFrames={1} />
  </>
);

registerRoot(NalaRoot);
