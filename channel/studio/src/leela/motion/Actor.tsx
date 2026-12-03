// <Actor> — the motion tool every new Leela film and Short uses to draw a character (owner, 2026-11-21:
// "ye saab cheezon ko ek tool mein daalo jo har video mein chalega"). It wraps the ORIGINAL <Figure> (same look,
// same proportions) and adds the body physics of the motion engine:
//   - every pose sits on the floor (feet, seat, knees or body: whatever is lowest), nothing floats or sinks
//   - pose changes ease in and out, with anticipation / a small overshoot where a body would have it
//   - the point that carries the weight (heel, seat, knee, hand) stays put during the change: no sliding
//   - head and forearms follow through (lag and settle)
//   - walk / run with a pinned stance foot; turning round pivots on the hip like a turned rod puppet
//
// Use it exactly where <Figure> was used (inside the shot's translate(x, groundY) scale(...)):
//   <Actor c={CAST.rama.c} f={frame} pose="sitChair" />                                   // one pose, grounded
//   <Actor c={CAST.rama.c} f={frame} moves={[                                             // a chain of moves
//     {at: 0, pose: 'stand'}, {at: 40, pose: 'sitChair'}, {at: 120, pose: 'stand'},
//     {at: 130, walk: 300}, {at: 220, pose: 'kneelUp'}, {at: 260, turn: true}]} />
//   `at` = frame (shot-local) where the move STARTS; each move gets the frames up to the next `at`
//   (pose moves reach their pose in `dur` frames, default min(36, gap), then hold).
// For a shot that only needs a grounded static pose inside existing code: <Figure p={grounded('sit')} ... />.
import React, {useMemo} from 'react';
import {Figure, pose as rigPose, type Char, type Mood, type PoseData, type PoseName} from '../Figure';
import {MOVES} from './poses';
import {buildTrack, groundPose, worldPt, P, WITH_HANDS, type Ease, type Frame, type Ground, type Pt, type Seg} from './engine';
import {OLD_MALE, OLD_FEMALE} from '../anatomy/common';
import type {Geo} from '../anatomy/types';

// ---------------------------------------------------------------- pose lookup + default ground rule per pose
const FEET_ONLY: Ground = {groups: ['soleL', 'soleR']};
// rig poses that stand on the feet even though the body bends (chair / throne: the seat prop is drawn by the shot)
const FEET_POSES = new Set(['stand', 'bless', 'bow', 'fold', 'point', 'hold', 'proud', 'angry', 'think', 'flute', 'veena', 'cradle', 'touch', 'coverMouth', 'lungeMace', 'walk', 'sit', 'sitThrone']);
const HAND_POSES = new Set(['pranam', 'lie']);

export type PoseRef = PoseName | keyof typeof MOVES | PoseData;
export const resolvePose = (ref: PoseRef): {p: PoseData; ground?: Ground} => {
  if (typeof ref !== 'string') return {p: ref};
  if (MOVES[ref]) return {p: MOVES[ref].p, ground: MOVES[ref].ground};
  const p = rigPose(ref as PoseName);
  return {p, ground: FEET_POSES.has(ref) ? FEET_ONLY : HAND_POSES.has(ref) ? WITH_HANDS : undefined};
};
const geoOf = (c: Char): Geo => (c.body === 'female' ? OLD_FEMALE : OLD_MALE);
const sexOf = (c: Char): 'm' | 'f' => (c.body === 'female' ? 'f' : 'm');

// A grounded copy of a pose for code that keeps using <Figure> directly.
export const grounded = (ref: PoseRef, c?: Char, ground?: Ground): PoseData => {
  const r = resolvePose(ref);
  return groundPose(r.p, c ? geoOf(c) : OLD_MALE, ground ?? r.ground);
};

// ---------------------------------------------------------------- moves
export type Move =
  | {at: number; pose: PoseRef; dur?: number; ease?: Ease; back?: number; lock?: Pt; ground?: Ground}
  | {at: number; walk: number; run?: boolean; royal?: boolean}          // walk (or run) to world x (shot-local px, + = the way the actor faces)
  | {at: number; turn: boolean; dur?: number};                          // turn round on the spot (true = face left)

// default anchor for a change between two poses: what carries the weight in both
const autoLock = (a: PoseData, b: PoseData): Pt => {
  const lying = (q: PoseData) => Math.abs(q.rot ?? 0) > 45;
  if (lying(a) || lying(b)) return 'seat';
  const low = (q: PoseData) => q.hipY > -170;  // floor / kneeling poses
  if (low(a) && low(b)) return 'seat';
  return 'heelL';
};
// arriving in a lower pose lands softly with a little overshoot; rising eases out
const autoEase = (a: PoseData, b: PoseData): {ease: Ease; back?: number} => (b.hipY > a.hipY + 30 ? {ease: 'back', back: 0.7} : {ease: 'smooth'});

export const buildMoves = (c: Char, moves: Move[], total: number): Frame[] => {
  const geo = geoOf(c), sex = sexOf(c);
  const segs: Seg[] = [];
  const ms = [...moves].sort((x, y) => x.at - y.at);
  const first = ms.find((m) => 'pose' in m) as Extract<Move, {pose: PoseRef}> | undefined;
  const r0 = resolvePose(first?.pose ?? 'stand');
  let cur = groundPose(r0.p, geo, r0.ground), ground = r0.ground, face = 1, f = 0;
  const push = (seg: Seg, end: number) => {
    segs.push(seg);
    const tr = buildTrack([seg], sex, end + 1);
    cur = tr[end].p; face = tr[end].face; f = end;
  };
  const key = (p: PoseData, at: number, o: Partial<{ease: Ease; back: number; lock: Pt; ground: Ground; mirror: boolean}> = {}) =>
    ({at, p, ground: o.ground, ease: o.ease, back: o.back, lock: o.lock, mirror: o.mirror, x: o.lock ? undefined : (p.ox ?? 0) * face});
  ms.forEach((m, i) => {
    const next = ms[i + 1]?.at ?? total - 1;
    const gap = Math.max(1, next - m.at);
    if (m.at > f) push({kind: 'keys', keys: [key(cur, f, {ground, mirror: face < 0}), key(cur, m.at, {ground, mirror: face < 0})]}, m.at);
    if ('pose' in m) {
      const r = resolvePose(m.pose);
      const g = m.ground ?? r.ground;
      const dur = Math.min(gap, m.dur ?? 36);
      const e = m.ease ? {ease: m.ease, back: m.back} : autoEase(cur, groundPose(r.p, geo, g));
      push({kind: 'keys', keys: [key(cur, m.at, {ground, mirror: face < 0}), {at: m.at + dur, p: r.p, ground: g, ease: e.ease, back: e.back, lock: m.lock ?? autoLock(cur, r.p), mirror: face < 0}]}, m.at + dur);
      ground = g;
    } else if ('walk' in m) {
      // settle into a standing start, then walk until the target x (or the next move)
      const kind = m.run ? 'run' : m.royal ? 'slowRoyal' : 'walk';
      const x0 = (cur.ox ?? 0) * face, dir: 1 | -1 = m.walk >= x0 ? 1 : -1;
      const n = Math.min(gap, 400);
      segs.push({kind: 'gait', from: m.at, to: m.at + n, gait: kind, x0, dir});
      const tr = buildTrack(segs.slice(-1), sex, m.at + n + 1);
      // stop at the target: cut the walk at the first frame past it
      let stop = m.at + n;
      for (let k = m.at; k <= m.at + n; k++) { const q = tr[k]; if (q && dir * ((q.p.ox ?? 0) * q.face - m.walk) >= 0) { stop = k; break; } }
      (segs[segs.length - 1] as Extract<Seg, {kind: 'gait'}>).to = stop;
      cur = tr[stop].p; face = dir; f = stop; ground = undefined;
      // come to rest
      const end = Math.min(next, stop + 16);
      if (end > stop) push({kind: 'keys', keys: [key(cur, stop, {mirror: face < 0}), {at: end, p: rigPose('stand'), ease: 'out', mirror: face < 0}]}, end);
      ground = FEET_ONLY;
    } else {
      const dur = Math.min(gap, m.dur ?? 24);
      push({kind: 'keys', keys: [key(cur, m.at, {ground, mirror: face < 0}), {at: m.at + dur, p: cur, ground, lock: autoLock(cur, cur), mirror: m.turn}]}, m.at + dur);
    }
  });
  return buildTrack(segs, sex, total);
};

// ---------------------------------------------------------------- the component
type ActorProps = {
  c: Char; f: number;
  pose?: PoseRef; moves?: Move[]; total?: number;
  mood?: Mood; talk?: number; strings?: boolean; rods?: boolean; glow?: boolean; eyes?: number; tear?: number;
  tOffset?: number;   // phase offset for idle breathing / blink, so two actors do not breathe together
};

export const Actor: React.FC<ActorProps> = ({c, f, pose, moves, total, mood = 'calm', talk = 0, strings = false, rods, glow, eyes, tear, tOffset = 0}) => {
  const len = total ?? Math.max(1, ...(moves ?? []).map((m) => m.at + 60), f + 1);
  const track = useMemo(() => (moves && moves.length ? actorTrack(c, moves, len) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.id, c.body, JSON.stringify(moves), len]);
  const fr: Frame = track
    ? track[Math.max(0, Math.min(track.length - 1, Math.round(f)))]
    : {p: grounded(pose ?? 'stand', c), face: 1};
  const sg = fr.face >= 0 ? 1 : -1;
  const wx = (fr.p.ox ?? 0) * sg;
  const fx = Math.abs(fr.face) < 0.06 ? 0.06 * sg : fr.face;
  return (
    <g transform={`translate(${wx} 0) scale(${fx} 1)`}>
      <Figure c={c} p={{...fr.p, ox: 0}} t={f + tOffset} mood={mood} talk={talk} strings={strings} rods={rods} glow={glow} eyes={eyes} tear={tear} />
    </g>
  );
};

// Where a body point is (actor-local x, y; floor y = 0) at frame f of a move chain: place props by it (the chair under
// the seat, a lamp in the hand, a rug under the lying body). Same cache key as <Actor>, so it costs nothing extra.
const trackCache = new Map<string, Frame[]>();
export const actorTrack = (c: Char, moves: Move[], total: number): Frame[] => {
  const k = `${c.id}|${c.body}|${total}|${JSON.stringify(moves)}`;
  let t = trackCache.get(k);
  if (!t) { t = buildMoves(c, moves, total); trackCache.set(k, t); }
  return t;
};
export const actorPoint = (c: Char, moves: Move[], total: number, f: number, pt: Pt): [number, number] => {
  const tr = actorTrack(c, moves, total);
  const fr = tr[Math.max(0, Math.min(tr.length - 1, Math.round(f)))];
  const sg = fr.face >= 0 ? 1 : -1;
  const [x, y] = worldPt({...fr.p, ox: fr.p.ox ?? 0}, geoOf(c), pt);
  return [x * sg, y];
};

export {P};
