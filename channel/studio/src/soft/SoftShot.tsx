import React, {useContext} from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {World, Cam} from '../stage/Stage';
import {Dust} from '../stage/fx';
import {Smoke} from '../stage/props2';
import {ShotDef, PSpec} from '../stage/shots';
import {talk} from '../stage/Puppet';
import {SoftPuppet, Kind, PoseName, Mood} from './SoftPuppet';
import {SoftArena, SoftHall, SoftGrove, SoftRiver, SoftVoid} from './SoftSets';
import {SoftHome} from './SoftProps';
import {V2Set, V2_SET_NAMES} from '../stage/v2-sets';
import {FxStack} from './Fx';
import {ShlokaCard, shlokaScale} from './ShlokaCard';
import {V2Swap, v2Puppet, v2FaceY} from '../stage/v2-adapter';

// Soft-style shot view: same ShotDef data as the stage runner, drawn with the soft puppets and sets.
const POSEMAP: Record<string, PoseName> = {stiff: 'rest', slap: 'fists', folded: 'fists', rest: 'rest', namaste: 'namaste', point: 'point', plead: 'plead', guard: 'guard', fists: 'fists', up: 'up', cheer: 'cheer', open: 'open', hug: 'hug', draw: 'draw', heart: 'heart'};
const MOODMAP: Record<string, Mood> = {neutral: 'calm', calm: 'calm', smile: 'smile', smirk: 'smirk', angry: 'angry', sad: 'sad', fear: 'fear', wonder: 'wonder'};
const DEFKIND: Record<string, Kind> = {warrior: 'laks', king: 'ram', sage: 'vib', queen: 'sita'};

const SoftPuppetAt: React.FC<{p: PSpec; t: number; f: number; xs: Record<string, number>; roar?: boolean}> = ({p, t, f, xs, roar}) => {
  const useV2 = useContext(V2Swap);
  if (p.vis && (t < p.vis[0] || t > p.vis[1])) return null;
  const pose = POSEMAP[typeof p.pose === 'string' ? p.pose : 'rest'] ?? 'rest';
  const poseTo = p.poseTo && typeof p.poseTo === 'string' ? POSEMAP[p.poseTo] : undefined;
  const k = p.poseTo && p.poseWin ? Easing.inOut(Easing.cubic)(interpolate(t, p.poseWin, [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) : 0;
  let x = p.x, y = p.y;
  if (p.walk) {
    const w = p.walk, kk = Easing.inOut(Easing.quad)(interpolate(t, [w.t0, w.t1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    x += w.dx * kk; y += (w.dy ?? 0) * kk;
    if (t > w.t0 && t < w.t1) y -= Math.abs(Math.sin(f / 4.2)) * 7;
  }
  const wx = typeof p.watch === 'number' ? p.watch : p.watch ? xs[p.watch] : undefined;
  const turn = wx !== undefined ? Math.max(-1, Math.min(1, (wx - p.x) / 450)) : 0;
  let head = p.head ?? 0, lean = p.lean ?? 0;
  for (const b of p.beats ?? []) if (t > b) { const e = Math.exp(-(t - b) * 3.2); head += 9 * e * Math.sin((t - b) * 9); lean += 3 * e; }
  if (p.tremor) head += Math.sin(f * 1.9) * p.tremor;
  const tk = p.talk && t > p.talk[0] && t < p.talk[1] ? talk(Math.round(t * 30), Math.round(p.talk[0] * 30), Math.round(p.talk[1] * 30)) : 0;
  const rot = p.rot ? Easing.inOut(Easing.cubic)(interpolate(t, [p.rot[0], p.rot[1]], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * p.rot[2] : 0;
  let kind = ((p.sk as Kind) ?? DEFKIND[p.kind]) as Kind;
  if (kind === 'indra' && p.kavach === false) kind = 'indy';
  let mood = MOODMAP[p.mood ?? 'neutral'] ?? 'calm';
  if (roar && mood === 'angry') mood = 'shout';
  if (mood === 'angry' && (p.brow ?? 1) >= 1.8 && !tk) mood = 'grit';
  const open = true;
  const dir: 1 | -1 = p.flip ? -1 : 1;
  const sil = p.sil;
  if (useV2) { const v = v2Puppet(p, x, y, typeof p.pose === 'string' ? p.pose : 'rest', mood, dir, sil, rot, {head, lean, talk: tk, f, pose2: typeof p.poseTo === 'string' ? p.poseTo : undefined, k}); if (v) return <>{v}</>; }
  return <SoftPuppet kind={kind} x={x} y={y} s={(p.scale ?? 1) * 0.72} dir={dir} pose={pose} poseTo={poseTo} k={k} lean={lean} head={head} turn={turn * (dir === -1 ? -1 : 1)} mood={mood} open={open} talk={tk} f={f} rot={rot} sil={sil} seed={p.id.length + 1} tear={p.tear} sweat={p.sweat} look={(p.look ?? 0) + turn * 0.6} gaze={p.gaze} cloth={p.sc ?? (p.cloth && p.kind !== 'warrior' ? p.cloth : undefined)} skin={p.ss} orn={p.orn} />;
};

// Glow anchor in screen pixels: neck height of the visible puppet nearest the camera centre (the one the shot is about), kept inside the frame.
// Undefined = frame centre.
const glowAnchor = (shot: ShotDef, t: number, xs: Record<string, number>, cam: Cam, width: number, height: number) => {
  const vis = shot.puppets.filter((p) => !p.vis || (t >= p.vis[0] && t <= p.vis[1]));
  if (!vis.length) return undefined;
  const p = vis.reduce((a, q) => (Math.abs(xs[q.id] - cam.x) < Math.abs(xs[a.id] - cam.x) ? q : a));
  const wx = xs[p.id], wy = p.y - 520 * (p.scale ?? 1) * 0.72;
  const vh = 1080 / cam.zoom, vw = (vh * width) / height;
  const sx = ((wx - (cam.x - vw / 2)) / vw) * width, sy = ((wy - (cam.y - vh / 2)) / vh) * height;
  return {x: Math.max(width * 0.15, Math.min(width * 0.85, sx)), y: Math.max(height * 0.25, Math.min(height * 0.7, sy))};
};

// Close-up (zoom >= 2) on a v2 puppet: camera y = v2 face centre of the v2 puppet nearest to cam.x. Wide shots keep their camera.
const faceCam = (shot: ShotDef, cam: Cam, t: number): Cam => {
  if (cam.zoom < 2) return cam;
  const cands = shot.puppets.filter((p) => (!p.vis || (t >= p.vis[0] && t <= p.vis[1])) && v2FaceY(p) !== null);
  if (!cands.length) return cam;
  const best = cands.reduce((a, q) => (Math.abs(q.x - cam.x) < Math.abs(a.x - cam.x) ? q : a));
  return {...cam, y: v2FaceY(best) as number};
};

export const SoftShotView: React.FC<{shot: ShotDef; dur: number; v2?: boolean}> = ({shot: shot0, dur, v2}) => {
  let shot = shot0;
  const f = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const t = f / fps, T = dur / fps;
  const u = Math.max(0, Math.min(1, t / T));
  const k = (shot.ease === 'whip' ? Easing.bezier(0.7, 0, 0.2, 1) : Easing.bezier(0.45, 0, 0.25, 1))(u);
  const [c0, c1] = shot.cam;
  const sh = shot.shake ?? 0;
  const cam0: Cam = {x: c0.x + (c1.x - c0.x) * k + (sh ? Math.sin(f * 2.3) * sh : 0), y: c0.y + (c1.y - c0.y) * k + (sh ? Math.cos(f * 3.1) * sh : 0), zoom: c0.zoom + (c1.zoom - c0.zoom) * k};
  // v2 close-ups (owner 2026-11-16, Vibhishana film): centre the camera on the v2 face, so a close-up never shows only the beard or the waist.
  const cam: Cam = v2 ? faceCam(shot, cam0, t) : cam0;
  const gArr = Array.isArray(shot.g) ? shot.g : [shot.g ?? 1, shot.g ?? 1];
  const g = gArr[0] + (gArr[1] - gArr[0]) * u;
  const ctx = {t, f, T};
  const xs: Record<string, number> = {};
  shot.puppets.forEach((q) => { xs[q.id] = q.x + (q.walk ? q.walk.dx * Math.max(0, Math.min(1, (t - q.walk.t0) / (q.walk.t1 - q.walk.t0))) : 0); });
  const ordered = [...shot.puppets].sort((a, b) => a.y - b.y);
  const nite = shot.nite ?? 0;
  // Owner 2026-11-16 (sets 2): with a v2 background the night overlay is halved, so the new sets do not look muddy.
  const v2Bg = !!v2 && V2_SET_NAMES.includes(shot.set);
  const nk = v2Bg ? 0.5 : 1;
  // Owner 2026-11-16 ("doble exposer videos aa rehi hain"): in the v2 film the see-through decor overlays (arches, pillars, toran, big smoke)
  // are dropped, so no palace arch shows through a river or sky; and a shloka shot keeps the full scene (no shrunken box), the card sits on top.
  if (v2 && shot.fx?.decor) {
    const d = shot.fx.decor, keep = (i: string) => !['pillars', 'arches', 'toran', 'smoke'].includes(i);
    shot = {...shot, fx: {...shot.fx, decor: Array.isArray(d) ? d.filter(keep) : {...d, items: d.items.filter(keep)}}};
  }
  const fxAnchor = shot.fx?.glow ? glowAnchor(shot, t, xs, cam, width, height) : undefined;
  // The scene itself (set, puppets, grade, front effects). While a shloka card is shown it is scaled down and anchored at the bottom so the top band is clean.
  const scene = (
    <>
      <AbsoluteFill style={{filter: shot.filter?.(ctx)}}>
      <World width={width} height={height} cam={cam}>
        {v2 && V2_SET_NAMES.includes(shot.set) ? <V2Set set={shot.set} g={g} f={f} nite={nite} dawn={shot.dawn ?? 0} dim={Math.min(1, 0.25 + nite * 0.55)} light={shot.set === 'grv' ? (shot.altar ?? 0.5) : undefined} /> : shot.set === 'akh' ? <SoftArena g={g} f={f} nite={nite} /> : shot.set === 'sab' ? <SoftHall f={f} dim={Math.min(1, 0.25 + nite * 0.55)} /> : shot.set === 'riv' ? <SoftRiver f={f} dawn={shot.dawn ?? 0} /> : shot.set === 'grv' ? <SoftGrove f={f} light={shot.altar ?? 0.5} /> : shot.set === 'home' ? <SoftHome f={f} /> : <SoftVoid f={f} />}
        {shot.fx ? <FxStack fx={shot.fx} layer="back" anchor={fxAnchor} /> : null}
        {shot.back?.(ctx)}
        {/* Owner 2026-11-16: only the new v2 cast in the film (all chapters), puppets AND extras (armies). */}
        <V2Swap.Provider value={!!v2}>{ordered.map((p) => <SoftPuppetAt key={p.id} p={p} t={t} f={f} xs={xs} roar={(shot.shake ?? 0) >= 4} />)}
        {shot.extra?.(ctx)}</V2Swap.Provider>
        {nite ? <Smoke f={f} a={0.1 * Math.min(1.2, nite) * nk} /> : null}
        {shot.overlay?.(ctx)}
      </World>
      </AbsoluteFill>
      {nite ? <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, rgba(20,16,50,${0.05 * Math.min(1.5, nite) * nk}) 0%, rgba(10,8,30,${0.38 * Math.min(1.5, nite) * nk}) 100%)`}} /> : null}
      {shot.fx ? <FxStack fx={shot.fx} layer="front" /> : null}
    </>
  );
  const mask = 'linear-gradient(to bottom, transparent 0, #000 6%), linear-gradient(to right, transparent 0, #000 4%, #000 96%, transparent 100%)';
  return (
    <AbsoluteFill style={{background: '#14102a'}}>
      {shot.shloka && v2 ? <>{scene}<AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(14,10,30,0.92) 0%, rgba(14,10,30,0.75) 20%, rgba(14,10,30,0) 34%)'}} /></> : shot.shloka ? <AbsoluteFill style={{transform: `scale(${shlokaScale(width, height)})`, transformOrigin: '50% 100%', maskImage: mask, WebkitMaskImage: mask, maskComposite: 'intersect', WebkitMaskComposite: 'source-in'}}>{scene}</AbsoluteFill> : scene}
      {shot.screen?.(ctx)}
      {shot.shloka ? <ShlokaCard cfg={shot.shloka} t={t} T={T} /> : null}
    </AbsoluteFill>
  );
};

export const SoftShotTrack: React.FC<{shots: ShotDef[]; duration: number; v2?: boolean}> = ({shots, duration, v2}) => {
  const {fps} = useVideoConfig();
  const sorted = [...shots].sort((a, b) => a.t0 - b.t0);
  return (
    <>
      {sorted.map((s, i) => {
        const end = i + 1 < sorted.length ? sorted[i + 1].t0 : duration;
        const from = Math.round(s.t0 * fps), len = Math.max(1, Math.round(end * fps) - from);
        return <Sequence key={s.id} from={from} durationInFrames={len}><SoftShotView shot={s} dur={len} v2={v2} /></Sequence>;
      })}
    </>
  );
};
