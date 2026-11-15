import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {SoftShotView} from '../soft/SoftShot';
import {ShotDef} from './shots';
import {VIB_SHOTS} from './vibhishana';
import {Subtitle} from './Film';
import type {FilmTimeline} from './Film';

// Debug only (stills): one Vibhishana-film shot at a moment, 1920x1080, with the caption line that is on screen then.
// Use: npx remotion still VibStill ../out/vib-stills/x.png --props='{"shot":"v01","sec":3}'     (sec = seconds into the shot; or pos 0..1 of its length)
export type VibStillProps = {shot: string; pos: number; sec: number; dur: number; sub: boolean; timeline: FilmTimeline | null};
export const withTimes = (timeline: FilmTimeline): ShotDef[] => {
  const lines = timeline.lines as unknown as {id: string; start: number}[];
  const startOf: Record<string, number> = {};
  lines.forEach((l) => { startOf[l.id] = l.start; });
  return VIB_SHOTS.map((s) => (s.at && startOf[s.at] !== undefined ? {...s, t0: (s.at === lines[0].id ? 0 : startOf[s.at]) + (s.dt ?? 0)} : s)).sort((a, b) => a.t0 - b.t0);
};
export const VibStill: React.FC<VibStillProps> = ({shot, pos, sec, dur, sub, timeline}) => {
  if (!timeline) return <AbsoluteFill style={{background: '#000'}} />;
  const shots = withTimes(timeline);
  const i = shots.findIndex((s) => s.id === shot);
  if (i < 0) return <AbsoluteFill style={{background: '#400'}}><div style={{color: '#fff', font: '40px monospace'}}>no shot {shot}</div></AbsoluteFill>;
  const s = shots[i], end = i + 1 < shots.length ? shots[i + 1].t0 : timeline.duration;
  const len = Math.max(1, Math.round((dur > 0 ? dur : end - s.t0) * 30));
  const at = Math.round((sec >= 0 ? sec : (len / 30) * pos) * 30);
  const lines = timeline.lines as unknown as {start: number; next: number; cap: string; chant?: boolean; hl?: string[]}[];
  const line = lines.find((l) => s.t0 + at / 30 >= l.start && s.t0 + at / 30 < l.next);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence from={-at} durationInFrames={len + at}><SoftShotView shot={s} dur={len} /></Sequence>
      {sub && line && !(s.shloka && line.chant) && <Subtitle text={line.cap} format="film" soft hl={line.hl} />}
      <div style={{position: 'absolute', left: 6, top: 6, font: '700 18px monospace', color: '#0f0', background: 'rgba(0,0,0,0.5)', padding: '1px 5px'}}>{s.id} t0 {s.t0.toFixed(1)} len {(len / 30).toFixed(1)}s @{(at / 30).toFixed(1)}s</div>
    </AbsoluteFill>
  );
};
