import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {V2CastSheet} from './V2Cast';

// Own entry for the v2 cast sheets only (Root.tsx is not touched). Run from channel/studio, one at a time:
//   npx remotion still src/soft/cast/v2cast-index.tsx V2CastSheet <abs out.png> --props='{"sheet":"a"}'
const V2Root: React.FC = () => (
	<Composition id="V2CastSheet" component={V2CastSheet} width={2400} height={1400} fps={30} durationInFrames={1} defaultProps={{sheet: 'a'}} />
);

registerRoot(V2Root);
