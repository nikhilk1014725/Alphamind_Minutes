import React from 'react';
import {Composition, staticFile} from 'remotion';
import {Short, Timeline} from './Short';
import {Thumb, ThumbProps} from './Thumb';
import {Features} from './kit';
import {KitDemo} from './KitDemo';
import {EpicCompare, EpicVideo} from './epic/Epic';
import type {StyleId} from './epic/style';
import {Lineup} from './epic/mini/Lineup';
import {MiniVideo} from './epic/mini/MiniVideo';

export const FPS = 30;

// Which Short to render: set SHORT_ID env var, e.g. SHORT_ID=06-sat-money.
const SHORT_ID = process.env.REMOTION_SHORT_ID ?? '06-sat-money';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="Short"
    component={Short}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: SHORT_ID, timeline: null as Timeline | null, features: undefined as Features | undefined}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {
        durationInFrames: Math.ceil(timeline.duration * FPS),
        props: {...props, timeline},
      };
    }}
  />
  {/* Epic variants of video 29 in five graphic styles (experiment, not published). */}
  <Composition
    id="Epic"
    component={EpicVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: '29-surpanakha-panchavati', timeline: null as Timeline | null, styleId: 'miniature' as StyleId, mute: false}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {durationInFrames: Math.ceil(timeline.duration * FPS), props: {...props, timeline}};
    }}
  />
  <Composition
    id="EpicCompare"
    component={EpicCompare}
    width={2700}
    height={960}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: '29-surpanakha-panchavati', timeline: null as Timeline | null}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {durationInFrames: Math.ceil(timeline.duration * FPS), props: {...props, timeline}};
    }}
  />
  {/* Epic Miniature: the standard look for epic-story videos (PRINCIPLES rule 19). */}
  <Composition
    id="EpicMini"
    component={MiniVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: '29-surpanakha-panchavati', timeline: null as Timeline | null, mute: false}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {durationInFrames: Math.ceil(timeline.duration * FPS), props: {...props, timeline}};
    }}
  />
  {/* Epic Miniature cast sheet (studio only). */}
  <Composition id="MiniLineup" component={Lineup} width={1080} height={1920} fps={FPS} durationInFrames={60} defaultProps={{mode: 0}} />
  {/* Preview of every toolkit piece (camera, faces, physics, effects, sound). Studio only. */}
  <Composition id="KitDemo" component={KitDemo} width={1080} height={1920} fps={FPS} durationInFrames={300} />
  <Composition id="Thumb" component={Thumb} width={1080} height={1920} fps={FPS} durationInFrames={100}
    defaultProps={{headline: ['TEST'], kicker: 'TEST', show: {kind: 'none'}, accent: '#FFD400'} as ThumbProps} />
  </>
);
