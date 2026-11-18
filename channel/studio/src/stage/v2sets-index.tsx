import React from 'react';
import {registerRoot, Composition, AbsoluteFill} from 'remotion';
import {V2Set} from './v2-sets';

// Set-only check frames (no cast, no extras). Run from channel/studio, one at a time:
//   npx remotion still src/stage/v2sets-index.tsx V2SetOnly <abs out.png> --props='{"set":"home","g":5,"nite":1}'
const SetOnly: React.FC<{set: string; g: number; nite: number}> = ({set, g, nite}) => (
	<AbsoluteFill style={{background: '#14102a'}}>
		<svg viewBox="0 0 1920 1080" width={1920} height={1080}><V2Set set={set} g={g} f={40} nite={nite} light={0.8} /></svg>
	</AbsoluteFill>
);
const R: React.FC = () => <Composition id="V2SetOnly" component={SetOnly} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{set: 'home', g: 5, nite: 1}} />;
registerRoot(R);
