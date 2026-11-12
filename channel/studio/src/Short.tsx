// One Short, driven entirely by public/<id>/timeline.json (made by
// tools/build_voice.py). Per line: a scene, the cast, an example card and a
// Hinglish caption; voice + ducked music underneath.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {Scene, SceneName, GROUND_Y} from './scenes';
import {CAST, Person, Standing, mouthFrom} from './cast';
import {RobotActor} from './robot';
import {InstantCtx} from './vkit';
import {Example, Show} from './visuals';
import {Cam2D, CineBeams, CineGrade, CineLight, CineRelief, CineRim, CineShade, Cue, Features, InkAll, SfxLayer, autoCamera, autoCues} from './kit';

export type Word = {w: string; s: number; e: number};
export type Line = {
  i: number; say: string; cap: string; scene: SceneName; cast: string[]; show: Show;
  start: number; end: number; next: number;
  sfx?: Cue[] | false;    // extra sound effects for this line (kit/sfx.tsx)
  words?: Word[];         // per-word times from tools/word_times.py
};
export type Timeline = {id: string; title: string; topic: string; duration: number; lines: Line[]; features?: Features};

const TOPIC_LABEL: Record<string, [string, string]> = {
  money: ['MONEY & CAREER', '#2BD97C'],
  'self-growth': ['SELF-GROWTH', '#FFD400'],
  heroes: ['INDIAN HEROES', '#FF9933'],
  wisdom: ['WISDOM', '#FFD400'],
  recap: ['WEEK RECAP', '#FFD400'],
  ai: ['AI & TECH', '#4DA8FF'],
  creator: ['CREATOR TIPS', '#FF7AC6'],
};

// Split a Hinglish line into 1-3 word chunks; each word gets a time slice
// proportional to its length inside the line's spoken window.
export const chunkWords = (cap: string, start: number, end: number, real?: Word[]) => {
  const words = cap.split(/\s+/).filter(Boolean);
  const total = words.reduce((n, w) => n + w.length + 1, 0);
  let t = start;
  const estimated = words.map((w) => {
    const d = ((w.length + 1) / total) * (end - start);
    const item = {w, s: t, e: t + d};
    t += d;
    return item;
  });
  // Real per-word times (features.words) when they match the caption word for word.
  const timed = real && real.length === words.length ? real : estimated;
  const chunks: typeof timed[] = [];
  let cur: typeof timed = [];
  const width = (c: typeof timed) => c.reduce((n, y) => n + y.w.length, 0) + Math.max(c.length - 1, 0);
  for (const x of timed) {
    // Never let a chunk grow past 16 visible characters: start a new one first.
    if (cur.length && width([...cur, x]) > 16) {
      chunks.push(cur);
      cur = [];
    }
    cur.push(x);
    const chars = width(cur);
    // Initials like "A." or "Dr." don't end a chunk; real sentence ends do.
    const sentenceEnd = /[,!?:]$/.test(x.w) || (/\.$/.test(x.w) && x.w.length > 3);
    if (cur.length === 3 || chars >= 16 || sentenceEnd) {
      chunks.push(cur);
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur);
  return chunks;
};

const Captions: React.FC<{lines: Line[]; useWords?: boolean; frame0?: boolean; cine?: boolean; color?: string}> = ({lines, useWords, frame0, cine, color}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  for (const line of lines) {
    const first = !!frame0 && line === lines[0];   // frame0 flag: the first chunk is on screen from t = 0
    if ((t < line.start - 0.05 && !first) || t > line.next) continue;
    const chunks = chunkWords(line.cap, line.start, line.end, useWords ? line.words : undefined);
    const chunk = chunks.find((c) => t <= c[c.length - 1].e + 0.15) ?? chunks[chunks.length - 1];
    const startF = Math.round(chunk[0].s * fps);
    const pop = first && chunk === chunks[0] ? 1 : spring({frame: f - startF, fps, config: {damping: 14, stiffness: 220}});
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: 1400, textAlign: 'center',
        transform: `scale(${0.85 + 0.15 * pop})`, fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif'}}>
        <span style={{display: 'inline-block', maxWidth: 940, padding: '14px 30px', borderRadius: 28,
          background: cine ? '#0a0812d9' : '#14182ae6', boxShadow: cine ? `0 0 44px ${color}40, 0 14px 40px #000b` : undefined}}>
          {chunk.map((x) => {
            const hot = t >= x.s && t < x.e;
            return (
              <span key={x.s} style={{display: 'inline-block', fontSize: 80, fontWeight: 900, margin: '0 10px', letterSpacing: -1,
                color: hot ? '#FFD400' : '#ffffff',
                textShadow: cine ? (hot ? '0 0 26px #FFD400aa' : '0 4px 14px #000c') : undefined}}>{x.w}</span>
            );
          })}
        </span>
      </div>
    );
  }
  return null;
};

const useVoiceLevel = (src: string) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audio = useAudioData(src);
  if (!audio) return 0;
  const bins = visualizeAudio({fps, frame: f, audioData: audio, numberOfSamples: 16});
  return bins.reduce((a, b) => a + b, 0) / bins.length;
};

const Cast: React.FC<{line: Line; level: number; speaking: boolean}> = ({line, level, speaking}) => {
  const others = line.cast.filter((c) => c !== 'narrator');
  const hasNarrator = line.cast.includes('narrator');
  // With the narrator on the left, others fill the right; without, they centre.
  const slots = hasNarrator
    ? (others.length === 1 ? [760] : [560, 860])
    : (others.length === 1 ? [540] : others.length === 2 ? [360, 740] : [220, 540, 860]);
  return (
    <>
      {others.map((name, k) => (
        <Standing key={name} x={slots[k]} groundY={GROUND_Y} height={name === 'robot' ? 560 : CAST[name]?.height ?? 480}>
          {name === 'robot'
            ? <RobotActor mood={line.show.kind === 'none' ? 'happy' : 'calm'} talk={speaking && !hasNarrator} />
            : <Person look={CAST[name]} enterDelay={k * 7} wave={k === 0 && line.show.kind === 'none'} />}
        </Standing>
      ))}
      {hasNarrator && (
        <Standing x={others.length ? 200 : 230} groundY={GROUND_Y} height={line.show.castH ?? 500}>
          <Person look={CAST.narrator} talk={speaking ? mouthFrom(level) : 0} wave={line.show.kind === 'endcard' || !!line.show.castWave} />
        </Standing>
      )}
    </>
  );
};

const SceneBlocks: React.FC<{lines: Line[]; fps: number; total: number; endFrame: number; frame0?: boolean}> = ({lines, fps, total, endFrame, frame0}) => {
  // Merge consecutive lines with the same scene so parallax keeps flowing.
  const blocks: {scene: SceneName; from: number; to: number}[] = [];
  lines.forEach((l, i) => {
    const from = i === 0 ? 0 : lines[i - 1].next;
    const to = i === lines.length - 1 ? total : l.next;
    const last = blocks[blocks.length - 1];
    if (last && last.scene === l.scene) last.to = to;
    else blocks.push({scene: l.scene, from, to});
  });
  return (
    <>
      {blocks.map((b, k) => (
        // The last block runs to the composition's last frame (Root rounds the length UP,
        // Math.round here could leave the final frame with no scene).
        <Sequence key={k} from={Math.round(b.from * fps)} durationInFrames={Math.max(1, (k === blocks.length - 1 ? endFrame : Math.round(b.to * fps)) - Math.round(b.from * fps))}>
          <Scene name={b.scene} />
          {!(frame0 && b.from === 0) && <Wipe />}
        </Sequence>
      ))}
    </>
  );
};

// A quick diagonal colour wipe at every scene change.
const Wipe: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 9], [0, 2400], {extrapolateRight: 'clamp'});
  if (f > 9) return null;
  return <div style={{position: 'absolute', top: -400, left: x - 1200, width: 900, height: 2800, background: '#FFD400', transform: 'rotate(18deg)'}} />;
};

export const Short: React.FC<{id: string; timeline: Timeline | null; features?: Features}> = ({id, timeline, features: override}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const voice = staticFile(`${id}/voice.wav`);
  const level = useVoiceLevel(voice);
  if (!timeline) return null;
  const t = f / fps;
  const lines = timeline.lines;
  const current = lines.find((l, i) => t < l.next || i === lines.length - 1) ?? lines[0];
  const speaking = t >= current.start && t <= current.end;
  const [label, color] = TOPIC_LABEL[timeline.topic] ?? ['ALPHAMIND', '#FFD400'];

  // Music: louder in pauses, ducked under speech, fades out at the end.
  const musicVol = (fr: number) => {
    const tt = fr / fps;
    const inSpeech = lines.some((l) => tt >= l.start - 0.1 && tt <= l.end + 0.1);
    const fade = interpolate(fr, [0, 12, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (inSpeech ? 0.09 : 0.2) * fade;
  };

  // Toolkit features (kit/features.ts): all off unless the script or the render asks.
  const ft: Features = {...timeline.features, ...override};
  const world = (
    <>
      <SceneBlocks lines={lines} fps={fps} total={timeline.duration} endFrame={durationInFrames} frame0={ft.frame0} />
      {ft.cine && <CineLight color={color} groundY={GROUND_Y} />}
      {ft.cine && <CineShade groundY={GROUND_Y} />}
      {lines.map((l, i) => {
        const from = Math.round((i === 0 ? 0 : lines[i - 1].next) * fps);
        const to = i === lines.length - 1 ? durationInFrames : Math.round(l.next * fps);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}>
            <InstantCtx.Provider value={!!ft.frame0 && i === 0}>
              {(() => {
                const cast = ft.castDy || (ft.castScale && ft.castScale !== 1) ? (
                  <div style={{position: 'absolute', inset: 0, transformOrigin: `200px ${GROUND_Y}px`,
                    transform: `translateY(${ft.castDy ?? 0}px) scale(${ft.castScale ?? 1})`}}>
                    <Cast line={l} level={level} speaking={speaking && current.i === l.i} />
                  </div>
                ) : <Cast line={l} level={level} speaking={speaking && current.i === l.i} />;
                const example = ft.big && ft.big !== 1 && l.show.kind !== 'endcard' ? (
                  <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 500px',
                    transform: `translateY(${ft.bigDy ?? 0}px) scale(${ft.big})`}}>
                    <Example show={l.show} dur={to - from} />
                  </div>
                ) : <Example show={l.show} dur={to - from} />;
                // show.castFront: the cast is drawn over the card (tall hero cards); default is card over cast.
                const lit = ft.cine ? <CineRim color={color}>{cast}</CineRim> : cast;
                const card = ft.cine ? <CineRelief>{example}</CineRelief> : example;
                return l.show.castFront ? <>{card}{lit}</> : <>{lit}{card}</>;
              })()}
            </InstantCtx.Provider>
          </Sequence>
        );
      })}
    </>
  );
  const inked = ft.ink ? <InkAll>{world}</InkAll> : world;

  return (
    <AbsoluteFill style={{background: ft.cine ? 'radial-gradient(ellipse at 50% 30%, #2b1d10 0%, #0b0810 75%)' : '#0B1020'}}>
      {ft.camera ? <Cam2D keys={autoCamera(lines, timeline.duration, ft.camera)}>{inked}</Cam2D> : inked}
      {ft.cine && <CineBeams color={color} />}
      {ft.cine && <CineGrade />}
      {ft.sfx && <SfxLayer cues={autoCues(lines)} offsetDb={ft.sfxDb ?? 0} />}
      <Captions lines={lines} useWords={ft.words} frame0={ft.frame0} cine={ft.cine} color={color} />
      {/* topic chip + progress bar */}
      <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center'}}>
        <span style={{padding: '12px 30px', borderRadius: 40, background: '#14182acc', color, fontSize: 40, fontWeight: 900,
          letterSpacing: 5, fontFamily: 'Avenir Next, Helvetica Neue, Arial, sans-serif'}}>{label}</span>
      </div>
      <div style={{position: 'absolute', top: 0, left: 0, height: 12, width: `${(f / durationInFrames) * 100}%`, background: '#FFD400'}} />
      <Audio src={voice} />
      <Audio src={staticFile(`${id}/music.wav`)} loop volume={musicVol} />
    </AbsoluteFill>
  );
};
