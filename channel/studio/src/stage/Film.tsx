import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Timeline} from '../Short';
import {StagePilot} from './Pilot';
import {C} from './theme';
import {ShotTrack, Plaque, chaptersFrom, curtainOpen, ScreenOverlay} from './shots';
import {KARNA_SHOTS, TITLES} from './karna';
import {INDRA_SHOTS, INDRA_TITLES} from './indrajit';
import {SoftShotTrack} from '../soft/SoftShot';
import {INDRA3_SHOTS, INDRA3_TITLES} from './indrajit3';
import {SHORT1_SHOTS, SHORT2_SHOTS, SHORT3_SHOTS} from './indra3-shorts';
import {VIB_SHOTS, VIB_TITLES} from './vibhishana';

// EpicFilm: the long film (1920x1080) and its Shorts (1080x1920) from one timeline. Chapters pick a scene from SCENES;
// small English subtitles are drawn at the bottom from each line's `cap`. Voice = public/<id>/voice.wav (Hindi narration).
// Scenes are registered in SCENES below; a new scene = one component taking {format}. 'pilot' is the sabha pilot.
export type Chapter = {start: number; end: number; scene: string; title?: string};
export type FilmTimeline = Timeline & {chapters?: Chapter[]};
export type FilmProps = {id: string; format: 'film' | 'short'; timeline: FilmTimeline | null; mute?: boolean};

export const SCENES: Record<string, React.FC<{format: 'film' | 'short'}>> = {
  pilot: StagePilot,
};

// Optional keyword highlight (owner, 2026-11-15): a line in timeline.json may carry `hl: ["word", "two words"]`; those words are drawn teal.
// No `hl` = the subtitle is drawn exactly as before. Matching ignores case and only matches whole words.
const HL_TEAL = '#5fe0d0';
const escRe = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const withHighlight = (text: string, hl?: string[]): React.ReactNode => {
  const list = (hl ?? []).map((x) => x.trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!list.length) return text;
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${list.map(escRe).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  return text.split(re).map((part, i) => (i % 2 ? <span key={i} style={{color: HL_TEAL}}>{part}</span> : part));
};
export const Subtitle: React.FC<{text: string; format: 'film' | 'short'; soft?: boolean; hl?: string[]}> = ({text, format, soft, hl}) => (
  <div style={{position: 'absolute', left: '8%', right: '8%', bottom: format === 'film' ? 54 : 260, textAlign: 'center'}}>
    <span style={{
      font: `600 ${format === 'film' ? 38 : 46}px/1.25 Georgia, serif`, color: soft ? '#fff' : C.goldPale, background: soft ? 'rgba(40,20,60,0.42)' : 'rgba(13,7,16,0.62)',
      padding: soft ? '8px 24px' : '6px 18px', borderRadius: soft ? 20 : 10, border: soft ? 'none' : `2px solid ${C.goldDeep}`,
    }}>{withHighlight(text, hl)}</span>
  </div>
);

// `short: true` = a vertical Short with its own timeline: the frame-0 curtain is skipped (the hook frame shows from frame 0); only the closing fade stays.
const SHORT_TITLES = [{hi: '', en: ''}];
const FILMS: Record<string, {shots: typeof KARNA_SHOTS; titles: {hi: string; en: string}[]; soft?: boolean; short?: boolean}> = {
  'film-m04-karna': {shots: KARNA_SHOTS, titles: TITLES},
  'film-r-indrajit': {shots: INDRA_SHOTS, titles: INDRA_TITLES, soft: true},
  'film-r-indrajit-v3': {shots: INDRA3_SHOTS, titles: INDRA3_TITLES, soft: true},
  'film-r-indrajit-v3g': {shots: INDRA3_SHOTS, titles: INDRA3_TITLES, soft: true},
  'film-r-indrajit-s1': {shots: SHORT1_SHOTS, titles: SHORT_TITLES, soft: true, short: true},
  'film-r-indrajit-s2': {shots: SHORT2_SHOTS, titles: SHORT_TITLES, soft: true, short: true},
  'film-r-indrajit-s3': {shots: SHORT3_SHOTS, titles: SHORT_TITLES, soft: true, short: true},
  'film-r-vibhishana-g': {shots: VIB_SHOTS, titles: VIB_TITLES, soft: true},
  'film-r-vibhishana-g4': {shots: VIB_SHOTS, titles: VIB_TITLES, soft: true},
};

export const FilmVideo: React.FC<FilmProps> = ({id, format, timeline, mute}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (!timeline) return <AbsoluteFill style={{background: '#000'}} />;
  const t = f / fps;
  const line = timeline.lines.find((l) => t >= l.start && t < l.next);
  const film = FILMS[id];
  if (film) {
    const startOf: Record<string, number> = {};
    timeline.lines.forEach((l) => { startOf[(l as unknown as {id: string}).id] = l.start; });
    // g4 voice merged old X.1/X.2 lines; `aliases` (tools/vib_g4_aliases.py) gives each old sub-id its time in the new voice.
    Object.entries((timeline as unknown as {aliases?: Record<string, number>}).aliases ?? {}).forEach(([k, v]) => { if (startOf[k] === undefined) startOf[k] = v; });
    // `at` = line id, `dt` = seconds after that line starts (stages inside a line). The first line's shot starts at frame 0 so the opening picture shows at once.
    // fix4 (2026-11-16): one central rule for every shot, reuse(...) shots included. A shot never starts after the next line begins: an old `dt` (seconds inside the old take) could push a shot past its own line and bring the old picture back over the next line (v16b ran over 02.09 at 108 s).
    const lineStarts = timeline.lines.map((l) => l.start).sort((a, b) => a - b);
    const nextLineAfter = (t: number) => lineStarts.find((x) => x > t + 1e-6) ?? Infinity;
    const shots = film.shots.map((s) => {
      if (!(s.at && startOf[s.at] !== undefined)) return s;
      const base = s.at === (timeline.lines[0] as unknown as {id: string}).id ? 0 : startOf[s.at];
      return {...s, t0: Math.min(base + (s.dt ?? 0), nextLineAfter(startOf[s.at]))};
    });
    const lines = timeline.lines as unknown as {scene: string; start: number; end: number}[];
    const chapters = chaptersFrom(lines, timeline.duration, film.titles);
    const ch = chapters.find((c) => t >= c.start && t < c.end);
    // Vibhishana film: frame 0 is the chant-opening picture (no fade-in from black), no chapter plaque on chapter 1, and no plaque or caption line while a shloka card owns the top band.
    const vib = id.startsWith('film-r-vibhishana');
    const onShloka = vib && !!shots.filter((x) => x.t0 <= t).sort((a, b) => b.t0 - a.t0)[0]?.shloka;
    const dip = vib ? Math.max(0, Math.min(1, Math.min(...[...chapters.slice(1).map((c) => c.start), timeline.duration].map((b) => Math.abs(t - b))) / 0.5)) : curtainOpen(t, chapters, timeline.duration);
    return (
      <AbsoluteFill style={{background: '#0d0710'}}>
        {film.soft ? <SoftShotTrack shots={shots} duration={timeline.duration} v2={id === 'film-r-vibhishana-g4'} /> : <ShotTrack shots={shots} duration={timeline.duration} fallback={<StagePilot format={format} />} />}
        {film.soft ? <AbsoluteFill style={{background: '#14102a', opacity: 1 - (film.short ? Math.max(0, Math.min(1, (timeline.duration - t) / 0.5)) : dip)}} /> : <ScreenOverlay width={width} height={height} curtains={format === 'film'} open={curtainOpen(t, chapters, timeline.duration)} />}
        {ch && !(id.startsWith('film-r-indrajit') && ch.n === 1) && !(vib && (ch.n === 1 || onShloka)) && <Plaque hi={ch.hi} en={ch.en} t={t - ch.start - 0.5} />}
        {line && !(onShloka && (line as unknown as {chant?: boolean}).chant) && <Subtitle text={line.cap} format={format} soft={!!film.soft} hl={(line as unknown as {hl?: string[]}).hl} />}
        {!mute && <Audio src={staticFile(`${id}/voice.wav`)} />}
      </AbsoluteFill>
    );
  }
  const chapters: Chapter[] = timeline.chapters && timeline.chapters.length ? timeline.chapters : [{start: 0, end: timeline.duration, scene: 'pilot'}];
  const fade = interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#0d0710', opacity: fade}}>
      {chapters.map((c, i) => {
        const Scene = SCENES[c.scene] ?? StagePilot;
        return (
          <Sequence key={i} from={Math.round(c.start * fps)} durationInFrames={Math.max(1, Math.round((c.end - c.start) * fps))}>
            <Scene format={format} />
          </Sequence>
        );
      })}
      {line && <Subtitle text={line.cap} format={format} hl={(line as unknown as {hl?: string[]}).hl} />}
      {!mute && <Audio src={staticFile(`${id}/voice.wav`)} />}
    </AbsoluteFill>
  );
};

// Film thumbnail 1280x720 (CP6): the stage still with the English twist title and the Devanagari line.
export const FilmThumb: React.FC<{title: string; hindi: string}> = ({title, hindi}) => (
  <AbsoluteFill style={{background: '#0d0710'}}>
    <div style={{position: 'absolute', inset: 0}}><Sequence from={-150}><StagePilot format="film" /></Sequence></div>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(13,7,16,0.92) 0%, rgba(13,7,16,0.55) 48%, rgba(13,7,16,0) 78%)'}} />
    <div style={{position: 'absolute', left: 56, top: 120, width: 640}}>
      <div style={{font: '800 78px/1.05 Georgia, serif', color: C.goldPale, textShadow: `0 4px 0 ${C.ink}`}}>{title}</div>
      <div style={{font: '700 54px/1.2 sans-serif', color: C.gold, marginTop: 24, textShadow: `0 3px 0 ${C.ink}`}}>{hindi}</div>
    </div>
  </AbsoluteFill>
);
