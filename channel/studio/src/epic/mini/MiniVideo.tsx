// Epic Miniature video: one shot per script line, the frame layer (border, mark, caption tablet, plaque)
// on top, voice and music from the video's own folder. The standard renderer for epic-story videos.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {Timeline} from '../../Short';
import {mouthFrom} from '../../cast';
import {EndCard} from '../../visuals';
import {CamCtx} from '../style';
import {epicVideo} from './registry';
import {Border, CaptionTablet, Mark, Paper, Plaque} from './frame';
import {C} from './theme';

export type MiniProps = {id: string; timeline: Timeline | null; mute?: boolean};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const camAt = (kind: 'drift' | 'push' | 'punch' | 'none', p: number) => {
  if (kind === 'push') return {z: 1 + 0.045 * p, dx: 0};
  if (kind === 'drift') return {z: 1.03, dx: lerp(-30, 30, p)};
  if (kind === 'punch') return {z: 1 + 0.06 * Math.max(0, 1 - Math.abs(p - 0.48) / 0.1), dx: 0};
  return {z: 1, dx: 0};
};

const useVoiceLevel = (src: string) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audio = useAudioData(src);
  if (!audio) return 0;
  const bins = visualizeAudio({fps, frame: f, audioData: audio, numberOfSamples: 16});
  return bins.reduce((a, b) => a + b, 0) / bins.length;
};

const ShotLine: React.FC<{id: string; i: number; dur: number; talk: number; last: boolean}> = ({id, i, dur, talk, last}) => {
  const {shots, cams, plaques, endNameColor} = epicVideo(id);
  const f = useCurrentFrame();
  const p = f / Math.max(1, dur - 1);
  const cam = camAt(cams[i] ?? 'none', p);
  const Shot = shots[i] ?? shots[0];
  const dip = i === 0 ? 0 : 1 - interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const pq = plaques[i];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <CamCtx.Provider value={{dx: cam.dx}}>
          <g transform={`translate(540 960) scale(${cam.z}) translate(-540 -960)`}>
            <Shot dur={dur} talk={talk} />
          </g>
        </CamCtx.Provider>
      </svg>
      {dip > 0 && <div style={{position: 'absolute', inset: 0, background: C.dip, opacity: dip * 0.8}} />}
      {pq && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          <Plaque spec={pq.spec} f0={pq.f0 ?? 0} showTrack={pq.track} instant={i === 0} />
        </svg>
      )}
      {last && <EndCard nameColor={endNameColor} />}
    </AbsoluteFill>
  );
};

export const MiniVideo: React.FC<MiniProps> = ({id, timeline, mute}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const voice = staticFile(`${id}/voice.wav`);
  const level = useVoiceLevel(voice);
  if (!timeline) return null;
  const t = f / fps;
  const lines = timeline.lines;
  const cur = Math.max(0, lines.findIndex((l, i) => t < l.next || i === lines.length - 1));
  const musicVol = (fr: number) => {
    const tt = fr / fps;
    const inSpeech = lines.some((l) => tt >= l.start - 0.1 && tt <= l.end + 0.1);
    const fade = interpolate(fr, [0, 12, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (inSpeech ? 0.09 : 0.2) * fade;
  };
  const lastIdx = lines.length - 1;
  return (
    <AbsoluteFill style={{background: '#FCEBC6'}}>
      <AbsoluteFill>
        {lines.map((l, i) => {
          const from = Math.round((i === 0 ? 0 : lines[i - 1].next) * fps);
          const to = i === lastIdx ? durationInFrames : Math.round(l.next * fps);
          const speaking = i === cur && t >= l.start && t <= l.end;
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}>
              <ShotLine id={id} i={i} dur={to - from} talk={speaking ? mouthFrom(level) : 0} last={i === lastIdx} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
      <Paper />
      <Border />
      <Mark />
      {cur !== lastIdx && <CaptionTablet timeline={timeline} />}
      {!mute && <Audio src={voice} />}
      {!mute && <Audio src={staticFile(`${id}/music.wav`)} loop volume={musicVol} />}
    </AbsoluteFill>
  );
};
