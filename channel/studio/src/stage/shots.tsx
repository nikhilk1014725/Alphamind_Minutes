import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {World, Cam} from './Stage';
import {Defs, Dust, ScreenOverlay} from './fx';
import {SabhaBack, SabhaFront, ArenaBack, ArenaFront} from './sets';
import {gradeAt} from './grade';
import {C} from './theme';
import {RiverBack, Void} from './props';
import {GroveBack, Smoke} from './props2';
import type {OrnSpec} from '../soft/Ornate';
import {Puppet, idle, talk, POSES, Kind, Look} from './Puppet';
import type {FxConfig} from '../soft/Fx';
import type {ShlokaCfg} from '../soft/ShlokaCard';

// Shot runner (SR asset): a film is a list of shots; each shot is a set + grade + puppets + camera path + optional extra props.
// Times are in seconds from the start of the whole film (from the voice timeline); local time inside a shot is `t`.
type Arm = readonly [number, number];
export type PoseRef = keyof typeof POSES | {armL: Arm; armR: Arm; lean?: number; head?: number};
export type PSpec = {
  id: string; kind: Kind; x: number; y: number; scale?: number; flip?: boolean;
  cloth?: string; cloth2?: string; accent?: string; glow?: boolean;
  pose?: PoseRef; poseTo?: PoseRef; poseWin?: [number, number];   // blend pose -> poseTo between these local seconds
  lean?: number; head?: number; talk?: [number, number];          // local seconds the mouth moves (voice is off screen, so rare)
  walk?: {dx: number; t0: number; t1: number; dy?: number};                    // glide-walk: slide with a rock and a bob
  sil?: boolean; seed?: number; rot?: [number, number, number]; tremor?: number;
  sk?: string; sc?: string; ss?: string; gaze?: boolean; watch?: string | number; vis?: [number, number]; shut?: boolean;                 // id of another puppet this one looks at
  beats?: number[];               // local seconds: a nod + hand pulse (a reaction)
  width?: number; kavach?: boolean; bowPos?: 'hand' | 'shoulder' | 'none'; mace?: boolean; staff?: boolean; skin?: string; tail?: boolean;
  orn?: OrnSpec;                  // soft style only, opt-in: ornate skin (soft/Ornate.tsx); absent = draws as before
} & Look;
export type ShotCtx = {t: number; f: number; T: number};
export type ShotDef = {
  id: string; t0: number; at?: string; dt?: number; empty?: boolean; set: 'akh' | 'sab' | 'riv' | 'void' | 'grv' | 'home'; dawn?: number; altar?: number; nite?: number; g?: number | [number, number];
  puppets: PSpec[]; cam: [Cam, Cam]; ease?: 'slow' | 'whip'; shake?: number;
  noPole?: boolean; cheer?: number; filter?: (c: ShotCtx) => string;
  back?: (c: ShotCtx) => React.ReactNode;      // world-space drawn right after the set, behind the puppets (gate, altar)
  screen?: (c: ShotCtx) => React.ReactNode;    // screen-space HTML above everything (title card)
  extra?: (c: ShotCtx) => React.ReactNode;     // world-space props drawn above the puppets (tree, arrow, rings)
  overlay?: (c: ShotCtx) => React.ReactNode;   // world-space drawn above everything in the world (vision ring mask)
  fx?: FxConfig;                               // soft style only, opt-in: glow, hanging stars, paper clouds, embers, vignette, grain, tone (soft/Fx.tsx)
  shloka?: ShlokaCfg;                          // soft style only, opt-in: chanted-verse card with word glosses (soft/ShlokaCard.tsx)
};

const refPose = (p: PoseRef | undefined) => {
  const b = typeof p === 'string' ? POSES[p] : p ?? POSES.rest;
  return {armL: b.armL as unknown as [number, number], armR: b.armR as unknown as [number, number], lean: (b as {lean?: number}).lean ?? 0, head: (b as {head?: number}).head ?? 0};
};

const PuppetAt: React.FC<{p: PSpec; t: number; f: number; xs: Record<string, number>}> = ({p, t, f, xs}) => {
  const {id: _i, vis: _vi, shut: _sh, rot: _ro, tremor: _tr, watch: _wa, beats: _be, orn: _orn, kind: _k, x: _x, y: _y, scale: _s, flip: _f, cloth: _c, cloth2: _c2, accent: _a, glow: _g, pose: _p, poseTo: _pt, poseWin: _pw, lean: _l, head: _h, talk: _t, walk: _w, sil: _si, seed: _sd, ...cast} = p;
  const a = refPose(p.pose);
  let armL = a.armL, armR = a.armR, lean = a.lean + (p.lean ?? 0), head = a.head + (p.head ?? 0);
  if (p.poseTo && p.poseWin) {
    const b = refPose(p.poseTo);
    const k = Easing.inOut(Easing.cubic)(interpolate(t, p.poseWin, [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    const mix = (u: [number, number], v: [number, number]): [number, number] => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k];
    armL = mix(armL, b.armL); armR = mix(armR, b.armR); lean += (b.lean - a.lean) * k; head += (b.head - a.head) * k;
  }
  let x = p.x, y = p.y, sway = 0;
  if (p.walk) {
    const w = p.walk;
    const k = Easing.inOut(Easing.quad)(interpolate(t, [w.t0, w.t1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    x += w.dx * k; y += (w.dy ?? 0) * k;
    if (t > w.t0 && t < w.t1) { y -= Math.abs(Math.sin(f / 4.2)) * 7; sway = Math.sin(f / 4.2) * 1.6; }
  }
  const mouth = p.talk ? talk(Math.round(t * 30) + 0, Math.round(p.talk[0] * 30), Math.round(p.talk[1] * 30)) : 0;
  let turn = 0;
  const wx = typeof p.watch === 'number' ? p.watch : p.watch ? xs[p.watch] : undefined;
  if (wx !== undefined) turn = Math.max(-1, Math.min(1, (wx - p.x) / 450)) * 0.85;
  if (p.vis && (t < p.vis[0] || t > p.vis[1])) return null;
  for (const b of p.beats ?? []) {          // reaction: nod, lean in, hand pulse, decays in about a second
    if (t > b) { const k = Math.exp(-(t - b) * 3.2); head += 9 * k * Math.sin((t - b) * 9); lean += 3 * k; armL = [armL[0] + 10 * k, armL[1]]; armR = [armR[0] + 10 * k, armR[1]]; }
  }
  if (p.talk && t > p.talk[0] && t < p.talk[1]) {   // talking: gesture with the free hand and nod on stress
    const g = Math.sin(t * 3.1) * 0.5 + 0.5;
    armR = [armR[0] + 14 * g, armR[1] + 20 * g]; head += Math.sin(t * 5.3) * 2.4;
  }
  if (p.tremor) { head += Math.sin(f * 1.9) * p.tremor; armL = [armL[0] + Math.sin(f * 2.3) * p.tremor * 2, armL[1]]; armR = [armR[0] + Math.sin(f * 2.1 + 1) * p.tremor * 2, armR[1]]; }
  const pose = idle(f, p.seed ?? p.id.length, {armL, armR, lean, head, mouth, turn, blink: p.shut ? 1 : 0});
  pose.sway += sway;
  const el = <Puppet kind={p.kind} x={x} y={y} scale={p.scale} flip={p.flip} pose={pose} cloth={p.cloth} cloth2={p.cloth2} accent={p.accent} glow={p.glow ?? true} {...cast} />;
  const wrapped = p.rot ? <g transform={`rotate(${Easing.inOut(Easing.cubic)(interpolate(t, [p.rot[0], p.rot[1]], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * p.rot[2]} ${x} ${y})`}>{el}</g> : el;
  return p.sil ? <g style={{filter: 'brightness(0)'}} opacity={0.94}>{wrapped}</g> : wrapped;
};

export const ShotView: React.FC<{shot: ShotDef; dur: number}> = ({shot, dur}) => {
  const f = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const t = f / fps, T = dur / fps;
  const u = Math.max(0, Math.min(1, t / T));
  const k = (shot.ease === 'whip' ? Easing.bezier(0.7, 0, 0.2, 1) : Easing.bezier(0.45, 0, 0.25, 1))(u);
  const [c0, c1] = shot.cam;
  const sh = shot.shake ?? 0;
  const cam: Cam = {
    x: c0.x + (c1.x - c0.x) * k + (sh ? Math.sin(f * 2.3) * sh : 0),
    y: c0.y + (c1.y - c0.y) * k + (sh ? Math.cos(f * 3.1) * sh : 0),
    zoom: c0.zoom + (c1.zoom - c0.zoom) * k,
  };
  const gArr = Array.isArray(shot.g) ? shot.g : [shot.g ?? 1, shot.g ?? 1];
  const g = gArr[0] + (gArr[1] - gArr[0]) * u;
  const grade = gradeAt(g);
  const ctx = {t, f, T};
  const xs: Record<string, number> = {};
  shot.puppets.forEach((q) => { xs[q.id] = q.x + (q.walk ? q.walk.dx * Math.max(0, Math.min(1, (t - q.walk.t0) / (q.walk.t1 - q.walk.t0))) : 0); });
  const ordered = [...shot.puppets].sort((a, b) => a.y - b.y);   // back to front
  return (
    <AbsoluteFill style={{background: grade.top}}>
      <World width={width} height={height} cam={cam}>
        <Defs />
        {shot.set === 'akh' ? <ArenaBack g={g} pole={!shot.noPole} cheer={shot.cheer ?? 0} empty={shot.empty ?? !!shot.nite} /> : shot.set === 'sab' ? <SabhaBack /> : shot.set === 'riv' ? <RiverBack dawn={shot.dawn ?? 0} f={f} /> : shot.set === 'grv' ? <GroveBack f={f} light={shot.altar ?? 0.5} /> : <Void f={f} />}
        {shot.back?.(ctx)}
        {ordered.map((p) => <PuppetAt key={p.id} p={p} t={t} f={f} xs={xs} />)}
        {shot.extra?.(ctx)}
        <Dust n={30} />
        {shot.set === 'sab' && <SabhaFront />}
        {shot.set === 'akh' && !shot.nite && <ArenaFront g={g} />}
        {shot.nite ? <Smoke f={f} a={0.18 * shot.nite} /> : null}
        {shot.overlay?.(ctx)}
      </World>
      {shot.set === 'akh' && <AbsoluteFill style={{background: grade.tint}} />}
      {shot.nite ? <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, rgba(8,26,20,${0.12 * shot.nite}) 0%, rgba(4,12,10,${0.55 * shot.nite}) 100%)`}} /> : null}
      {shot.screen?.(ctx)}
    </AbsoluteFill>
  );
};

export type Chapter = {n: number; start: number; end: number; hi: string; en: string};

// Chapter plaque (TITLE asset): a gold plaque with the Devanagari and English chapter name; fades in, holds, fades out.
export const Plaque: React.FC<{hi: string; en: string; t: number}> = ({hi, en, t}) => {
  const o = interpolate(t, [0.5, 1.1, 3.6, 4.3], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 128, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${(1 - o) * -14}px)`}}>
      <div style={{padding: '12px 38px', textAlign: 'center', background: 'linear-gradient(#e7b24c,#a9761f)', border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: '0 8px 0 rgba(0,0,0,0.35)'}}>
        <div style={{font: '700 46px/1.15 sans-serif', color: C.ink}}>{hi}</div>
        <div style={{font: '700 28px/1.2 Georgia, serif', color: '#3a1f12', letterSpacing: 1}}>{en}</div>
      </div>
    </div>
  );
};

// Derive chapters from the voice timeline: a chapter starts mid-gap before its first line (so the curtain wipe crosses the boundary).
export const chaptersFrom = (lines: {scene: string; start: number; end: number}[], duration: number, titles: {hi: string; en: string}[]): Chapter[] => {
  const names = [...new Set(lines.map((l) => l.scene))].sort();
  return names.map((nm, i) => {
    const mine = lines.filter((l) => l.scene === nm);
    const prev = i ? lines.filter((l) => l.scene === names[i - 1]) : [];
    const next = i + 1 < names.length ? lines.filter((l) => l.scene === names[i + 1]) : [];
    const start = i ? (prev[prev.length - 1].end + mine[0].start) / 2 : 0;
    const end = i + 1 < names.length ? (mine[mine.length - 1].end + next[0].start) / 2 : duration;
    return {n: i + 1, start, end, hi: titles[i]?.hi ?? '', en: titles[i]?.en ?? ''};
  });
};

export const curtainOpen = (t: number, chapters: Chapter[], duration: number) => {
  const bounds = [0, ...chapters.slice(1).map((c) => c.start), duration];
  const d = Math.min(...bounds.map((b) => Math.abs(t - b)));
  return Math.max(0, Math.min(1, d / 0.5));
};

export const ShotTrack: React.FC<{shots: ShotDef[]; duration: number; fallback: React.ReactNode}> = ({shots, duration, fallback}) => {
  const {fps} = useVideoConfig();
  const sorted = [...shots].sort((a, b) => a.t0 - b.t0);
  return (
    <>
      {fallback}
      {sorted.map((s, i) => {
        const end = i + 1 < sorted.length ? sorted[i + 1].t0 : duration;
        const from = Math.round(s.t0 * fps), len = Math.max(1, Math.round(end * fps) - from);
        return <Sequence key={s.id} from={from} durationInFrames={len}><ShotView shot={s} dur={len} /></Sequence>;
      })}
    </>
  );
};
export {ScreenOverlay};
