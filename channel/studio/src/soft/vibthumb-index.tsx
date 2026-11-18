import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {VibThumb} from './VibThumb';

// Own entry for the Vibhishana thumbnail only. Run from channel/studio, one at a time:
//   npx remotion still src/soft/vibthumb-index.tsx VibThumb <abs out.png>
const Root: React.FC = () => (
	<Composition id="VibThumb" component={VibThumb} width={1280} height={720} fps={30} durationInFrames={1} />
);

registerRoot(Root);
