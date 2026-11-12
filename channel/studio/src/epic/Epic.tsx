// Epic variants of video 29: the same words, voice and timing (public/<id>/timeline.json), drawn full frame
// in one of five graphic styles. Not the published video: an experiment for the owner to compare.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {Timeline, chunkWords} from '../Short';
import {mouthFrom} from '../cast';
import {CAMS, SHOTS} from './shots';
import {STYLES, STYLE_IDS, StyleCtx, StyleId, CamCtx} from './style';
import {FxDefs, StyleFx, useFxIds} from './fx';

export type EpicProps = {id: string; timeline: Timeline | null; styleId: StyleId; mute?: boolean};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

const camAt = (kind: 'drift' | 'push' | 'punch' | 'none', p: number) => {
  if (kind === 'push') return {z: 1 + 0.07 * p, dx: 0};
  if (kind === 'drift') return {z: 1.03, dx: lerp(-26, 26, p)};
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

// One line's shot: camera, parallax and a short dip at the cut (never on line 0, so frame 0 is a finished picture).
const ShotLine: React.FC<{i: number; dur: number; talk: number}> = ({i, dur, talk}) => {
  const f = useCurrentFrame();
  const p = f / Math.max(1, dur - 1);
  const cam = camAt(CAMS[i] ?? 'none', p);
  const Shot = SHOTS[i] ?? SHOTS[0];
  const dip = i === 0 ? 0 : 1 - interpolate(f, [0, 7], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <CamCtx.Provider value={{dx: cam.dx}}>
          <g transform={`translate(540 960) scale(${cam.z}) translate(-540 -960)`}>
            <Shot dur={dur} talk={talk} />
          </g>
        </CamCtx.Provider>
      </svg>
      {dip > 0 && <div style={{position: 'absolute', inset: 0, background: '#000', opacity: dip * 0.85}} />}
    </AbsoluteFill>
  );
};

const EpicCaption: React.FC<{timeline: Timeline; styleId: StyleId}> = ({timeline, styleId}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cap = STYLES[styleId].cap;
  const t = f / fps;
  const lines = timeline.lines;
  for (const line of lines) {
    const first = line === lines[0];
    if ((t < line.start - 0.05 && !first) || t > line.next) continue;
    const chunks = chunkWords(line.cap, line.start, line.end);
    const chunk = chunks.find((c) => t <= c[c.length - 1].e + 0.15) ?? chunks[chunks.length - 1];
    const startF = Math.round(chunk[0].s * fps);
    const pop = first && chunk === chunks[0] ? 1 : spring({frame: f - startF, fps, config: {damping: 14, stiffness: 220}});
    const boxed = !!cap.box;
    return (
      <div style={{position: 'absolute', left: 50, right: 50, top: 235, textAlign: 'center', fontFamily: cap.font,
        transform: `scale(${0.88 + 0.12 * pop}) rotate(${cap.tilt ?? 0}deg)`}}>
        <span style={{display: 'inline-block', maxWidth: 960, padding: boxed ? '12px 34px' : '0 10px',
          background: cap.box, border: boxed ? `5px solid ${cap.boxBorder}` : undefined, borderRadius: boxed ? (styleId === 'noir' ? 6 : 22) : 0,
          boxShadow: styleId === 'noir' ? '8px 8px 0 #05080c' : undefined}}>
          {chunk.map((x) => {
            const hot = t >= x.s && t < x.e;
            return (
              <span key={x.s} style={{display: 'inline-block', fontSize: cap.size, fontWeight: cap.weight, fontStyle: cap.italic ? 'italic' : 'normal',
                margin: '0 9px', letterSpacing: -0.5, color: hot ? cap.hot : (cap.boxText ?? cap.color),
                textShadow: boxed ? 'none' : cap.shadow + (hot ? `, 0 0 28px ${cap.hot}aa` : '')}}>{x.w}</span>
            );
          })}
        </span>
      </div>
    );
  }
  return null;
};

export const EpicVideo: React.FC<EpicProps> = ({id, timeline, styleId, mute}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const voice = staticFile(`${id}/voice.wav`);
  const level = useVoiceLevel(voice);
  const ids = useFxIds();
  if (!timeline) return null;
  const st = STYLES[styleId];
  const t = f / fps;
  const lines = timeline.lines;
  const cur = Math.max(0, lines.findIndex((l, i) => t < l.next || i === lines.length - 1));
  const musicVol = (fr: number) => {
    const tt = fr / fps;
    const inSpeech = lines.some((l) => tt >= l.start - 0.1 && tt <= l.end + 0.1);
    const fade = interpolate(fr, [0, 12, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (inSpeech ? 0.09 : 0.2) * fade;
  };
  const sceneFilter = styleId === 'noir' ? `url(#${ids.poster})` : styleId === 'dusk' ? `url(#${ids.wobble})` : undefined;
  return (
    <StyleCtx.Provider value={st}>
      <AbsoluteFill style={{background: '#0b0810'}}>
        <FxDefs ids={ids} />
        <AbsoluteFill style={{filter: sceneFilter}}>
          {lines.map((l, i) => {
            const from = Math.round((i === 0 ? 0 : lines[i - 1].next) * fps);
            const to = i === lines.length - 1 ? durationInFrames : Math.round(l.next * fps);
            const speaking = i === cur && t >= l.start && t <= l.end;
            return (
              <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}>
                <ShotLine i={i} dur={to - from} talk={speaking ? mouthFrom(level) : 0} />
              </Sequence>
            );
          })}
        </AbsoluteFill>
        <StyleFx st={st} line={cur} ids={ids} />
        <EpicCaption timeline={timeline} styleId={styleId} />
        <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center', fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif',
          fontSize: 30, fontWeight: 900, letterSpacing: 7, color: '#ffffffcc', textShadow: '0 2px 10px #000a'}}>ALPHAMIND</div>
        {!mute && <Audio src={voice} />}
        {!mute && <Audio src={staticFile(`${id}/music.wav`)} loop volume={musicVol} />}
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};

// Five styles side by side at half size (still frames for choosing).
export const EpicCompare: React.FC<{id: string; timeline: Timeline | null}> = ({id, timeline}) => (
  <AbsoluteFill style={{background: '#000'}}>
    {STYLE_IDS.map((s, k) => (
      <div key={s} style={{position: 'absolute', left: k * 540, top: 0, width: 540, height: 960, overflow: 'hidden'}}>
        <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'relative'}}>
          <EpicVideo id={id} timeline={timeline} styleId={s} mute />
        </div>
      </div>
    ))}
  </AbsoluteFill>
);
