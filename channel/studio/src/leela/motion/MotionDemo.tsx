// Body-movement demo on the ORIGINAL Leela rig (2026-11-21). Rama does a long chain of moves; Sita walks with him at the start.
// Everything comes from the motion engine: ground solve, anchor locks, easing with anticipation / overshoot, follow-through.
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Figure, type PoseData, type Char} from '../Figure';
import {CAST} from '../Cast';
import {ThemeBackdrop} from '../Theme';
import {MOVES} from './poses';
import {buildTrack, groundPose, gaitFrames, worldPt, type Seg, type Pt, type Ease, type Ground, type Frame} from './engine';
import {OLD_MALE} from '../anatomy/common';
import {fk} from '../anatomy/fk';
import type {Pose} from '../anatomy/types';

const FLOOR = 940, S = 0.92, CX = 960;

type Cap = {from: number; to: number; text: string};

// Program builder: keeps the current pose / facing / ground, appends moves.
class Prog {
  f = 0; segs: Seg[] = []; caps: Cap[] = [];
  cur: PoseData; face = 1; ground: Ground | undefined; sex: 'm' | 'f';
  marks: Record<string, number> = {};
  constructor(sex: 'm' | 'f', start: PoseData, x: number) {
    this.sex = sex;
    this.cur = {...groundPose(start, OLD_MALE), ox: x};
  }
  cap(text: string, n: number) { this.caps.push({from: this.f, to: this.f + n, text}); return this; }
  hold(n: number) { return this.to(this.cur, n, {ground: this.ground}); }
  to(target: string | PoseData, n: number, o: {ease?: Ease; back?: number; lock?: Pt; mirror?: boolean; ground?: Ground} = {}) {
    const m = typeof target === 'string' ? MOVES[target] : undefined;
    const p = m ? m.p : (target as PoseData);
    const ground = o.ground ?? m?.ground;
    const face = o.mirror === undefined ? this.face : (o.mirror ? -1 : 1);
    const k0 = {at: this.f, p: this.cur, ground: this.ground, x: (this.cur.ox ?? 0) * this.face, mirror: this.face < 0};
    const k1 = {at: this.f + n, p, ground, ease: o.ease, back: o.back, lock: o.lock, mirror: face < 0};
    const seg: Seg = {kind: 'keys', keys: [k0, k1]};
    this.segs.push(seg);
    // solve the end pose now so the next move starts from it
    const tr = buildTrack([seg], this.sex, this.f + n + 1);
    const last = tr[this.f + n];
    this.cur = last.p; this.face = last.face; this.ground = ground;
    this.f += n;
    return this;
  }
  gait(kind: 'walk' | 'run' | 'slowRoyal', n: number, dir: 1 | -1 = 1) {
    const x0 = (this.cur.ox ?? 0) * this.face;
    const seg: Seg = {kind: 'gait', from: this.f, to: this.f + n, gait: kind, x0, dir};
    this.segs.push(seg);
    const tr = buildTrack([seg], this.sex, this.f + n + 1);
    this.cur = tr[this.f + n].p; this.face = dir; this.ground = undefined;
    this.f += n;
    return this;
  }
  mark(name: string) { this.marks[name] = this.f; return this; }
}

const ramaC = (): Char => ({...CAST.rama.c, itemL: 'none', itemR: 'none'});
const sitaC = (): Char => ({...CAST.sita.c});

export const buildDemo = () => {
  const r = new Prog('m', MOVES.stand.p, -1250);
  // 1. walk in with Sita
  r.cap('Chalna (walk) — paav zameen pe tika rehta hai, fisalta nahi', 150).gait('walk', 150);
  r.to('stand', 18, {ease: 'out'}).hold(16);
  // 2. chair: lean first (anticipation), then sit with a soft landing
  r.mark('chairIn');
  r.cap('Kursi pe baithna — pehle aage jhukna, phir dheere baithna', 70)
    .to('halfSquat', 22, {lock: 'heelL'}).to('sitChairLean', 18, {lock: 'heelL'}).to('sitChair', 16, {lock: 'heelL', ease: 'back', back: 0.9}).hold(24);
  r.mark('chairSeat');
  r.cap('Ulta baithna — kursi pe ghoom ke doosri taraf', 80).to('sitChair', 26, {lock: 'seat', mirror: true}).hold(30).to('sitChair', 26, {lock: 'seat', mirror: false}).hold(14);
  r.cap('Uthna — aage jhuk ke wazan paav pe, phir khade', 66)
    .to('sitChairLean', 18, {lock: 'heelL'}).to('halfSquat', 18, {lock: 'heelL'}).to('stand', 22, {lock: 'heelL', ease: 'back', back: 0.7}).hold(10);
  r.mark('chairOut');
  // step forward off the chair
  r.gait('walk', 42).to('stand', 16, {ease: 'out'}).hold(10);
  // 3. floor: squat, cross-legged, legs out, lotus
  r.cap('Ukdu baithna (Malasana)', 64).to('halfSquat', 20, {lock: 'heelL'}).to('malasana', 22, {lock: 'heelL', ease: 'back', back: 0.6}).hold(22);
  r.cap('Paalthi maar ke baithna (Sukhasana)', 60).to('sitCross', 30, {lock: 'hip'}).hold(30);
  r.cap('Pair kholna (Dandasana)', 56).to('dandasana', 30, {lock: 'seat'}).hold(26);
  r.cap('Pair modna (Padmasana)', 56).to('padmasana', 30, {lock: 'seat'}).hold(26);
  r.to('dandasana', 26, {lock: 'seat'});
  // 4. lying: back, head to the left; sit up, turn round, lie the other way
  r.cap('Peeche letna (Shavasana) — sir bayen taraf', 92).to('leanBack', 26, {lock: 'seat'}).to('lieBack', 26, {lock: 'seat', ease: 'out'}).hold(40);
  r.cap('Uth ke baithna', 50).to('leanBack', 24, {lock: 'seat'}).to('dandasana', 26, {lock: 'seat', ease: 'back', back: 0.6});
  r.cap('Ghoom ke doosri taraf letna — sir dayen taraf', 140).to('dandasana', 28, {lock: 'seat', mirror: true}).hold(8)
    .to('leanBack', 26, {lock: 'seat'}).to('lieBack', 26, {lock: 'seat', ease: 'out'}).hold(30).to('leanBack', 24, {lock: 'seat'}).to('dandasana', 24, {lock: 'seat'});
  r.to('dandasana', 26, {lock: 'seat', mirror: false}).to('sitCross', 26, {lock: 'seat'}).hold(8);
  // 5. knees: kneel, vajrasana, child pose
  r.cap('Ghutno pe aana', 46).to('kneelUp', 34, {lock: 'kneeR', ease: 'back', back: 0.5}).hold(12);
  r.cap('Vajrasana — ediyon pe baithna', 56).to('vajrasana', 30, {lock: 'kneeR'}).hold(26);
  r.cap('Balasana — aage jhuk ke aaram', 70).to('balasana', 34, {lock: 'kneeR'}).hold(36);
  r.to('vajrasana', 30, {lock: 'kneeR'}).to('allFours', 28, {lock: 'kneeR'}).hold(10);
  // 6. belly: lie down on the front, cobra
  r.cap('Pet ke bal letna', 66).to('lieFront', 40, {lock: 'handR', ease: 'out'}).hold(26);
  r.cap('Bhujangasana (cobra) — chhaati upar', 80).to('cobra', 34, {lock: 'hip', ease: 'back', back: 0.5}).hold(30).to('lieFront', 26, {lock: 'hip'});
  r.to('allFours', 34, {lock: 'kneeR'});
  r.cap('Adho Mukha Svanasana — kulhe upar', 76).to('downDog', 36, {lock: 'handR', ease: 'back', back: 0.5}).hold(40);
  r.cap('Seedhe khade hona', 70).to('forwardFold', 30, {lock: 'heelL'}).to('halfSquat', 18, {lock: 'heelL'}).to('stand', 22, {lock: 'heelL', ease: 'back', back: 0.6}).hold(12);
  // 7. standing yoga
  r.cap('Vrikshasana (tree) — ek pair pe santulan', 76).to('tree', 30, {lock: 'heelL', ease: 'back', back: 0.6}).hold(36).to('stand', 22, {lock: 'heelL'});
  r.cap('Virabhadrasana II (warrior)', 80).to('warrior2', 30, {lock: 'heelR', ease: 'back', back: 0.6}).hold(36).to('stand', 24, {lock: 'heelR'});
  // 8. run off
  r.mark('run');
  r.cap('Daudna (run)', 90).gait('run', 90);
  const total = r.f + 20;

  // Sita: walks in beside Rama, then walks on and leaves the stage
  const s = new Prog('f', MOVES.stand.p, -1460);
  s.gait('walk', 150).to('stand', 18, {ease: 'out'}).hold(40).gait('walk', 560).hold(Math.max(1, total - s.f));
  const rama = buildTrack(r.segs, 'm', total), sita = buildTrack(s.segs, 'f', total);
  // camera: follows the middle of Rama's body (zero-lag smoothing), only to the right of the stage centre; frozen for the final run
  const mid = rama.map((fr) => {
    const sk = fk(fr.p as Pose, OLD_MALE);
    const xs = sk.groups.all.map((q) => q[0]);
    return ((Math.min(...xs) + Math.max(...xs)) / 2) * (fr.face >= 0 ? 1 : -1);
  });
  const smooth = (a: number[], w: number) => a.map((_, i) => { let s0 = 0, n = 0; for (let j = Math.max(0, i - w); j <= Math.min(a.length - 1, i + w); j++) { s0 += a[j]; n++; } return s0 / n; });
  let cam = smooth(smooth(mid, 45), 45).map((v) => Math.max(0, v - 60));
  cam = cam.map((v, i) => (i >= r.marks.run ? cam[r.marks.run] : v));
  cam = smooth(cam, 20);
  return {rama, sita, caps: r.caps, marks: r.marks, total, cam};
};

let cache: ReturnType<typeof buildDemo> | null = null;
export const demoData = () => (cache ??= buildDemo());
export const MOTION_DEMO_FRAMES = () => demoData().total;

// world x = local ox x facing sign; the turn (face between -1 and 1) squeezes the puppet around its own hip, like a turned rod puppet
const Puppet: React.FC<{c: Char; fr: Frame; t: number; cam?: number}> = ({c, fr, t, cam = 0}) => {
  const sg = fr.face >= 0 ? 1 : -1;
  const wx = (fr.p.ox ?? 0) * sg;
  const fx = Math.abs(fr.face) < 0.06 ? 0.06 * sg : fr.face;
  return (
    <g transform={`translate(${CX + (wx - cam) * S} ${FLOOR}) scale(${S * fx} ${S})`}>
      <Figure c={c} p={{...fr.p, ox: 0}} t={t} />
    </g>
  );
};

export const MotionDemo: React.FC = () => {
  const f = useCurrentFrame();
  const d = useMemo(() => demoData(), []);
  const rama = ramaC(), sita = sitaC();
  const R = d.rama[Math.min(f, d.total - 1)], Sf = d.sita[Math.min(f, d.total - 1)];
  const cam = d.cam[Math.min(f, d.total - 1)];
  // the stool: appears before Rama sits, goes after he stands; placed under his seat
  const seatX = useMemo(() => {
    const fr = d.rama[d.marks.chairSeat];
    return worldPt(fr.p, OLD_MALE, 'seat')[0] * (fr.face >= 0 ? 1 : -1);
  }, [d]);
  const chairO = interpolate(f, [d.marks.chairIn - 20, d.marks.chairIn, d.marks.chairOut, d.marks.chairOut + 20], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cap = d.caps.find((c) => f >= c.from && f < c.to);
  const capO = cap ? interpolate(f, [cap.from, cap.from + 8, cap.to - 8, cap.to], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <AbsoluteFill style={{background: '#2a1208'}}>
      <svg width={1920} height={1080}>
        <ThemeBackdrop theme="talk" t={f} groundY={FLOOR} />
        {/* floor shadow line */}
        <rect x={0} y={FLOOR} width={1920} height={1080 - FLOOR} fill="#000" opacity={0.18} />
        {chairO > 0 && (
          <g opacity={chairO} transform={`translate(${CX + (seatX - cam) * S} ${FLOOR}) scale(${S})`}>
            <rect x={-70} y={-123} width={140} height={20} rx={6} fill="#8a5424" stroke="#3a1d0e" strokeWidth={4} />
            <rect x={-60} y={-103} width={16} height={103} fill="#6e3f18" stroke="#3a1d0e" strokeWidth={3} />
            <rect x={44} y={-103} width={16} height={103} fill="#6e3f18" stroke="#3a1d0e" strokeWidth={3} />
            <path d="M -58 -60 L 58 -60" stroke="#3a1d0e" strokeWidth={4} />
          </g>
        )}
        {(Sf.p.ox ?? 0) - cam < 1150 && <Puppet c={sita} fr={Sf} t={f + 37} cam={cam} />}
        <Puppet c={rama} fr={R} t={f} cam={cam} />
      </svg>
      {cap && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', opacity: capO}}>
          <span style={{fontFamily: 'Georgia, serif', fontSize: 40, color: '#fbe9c0', background: 'rgba(30,12,4,0.62)', padding: '10px 28px', borderRadius: 12}}>{cap.text}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

void gaitFrames;

// Contact sheet of chosen frames of the demo (for checking before the full render)
export const MotionDemoSheet: React.FC<{frames?: number[]}> = ({frames = [60, 230, 300, 405, 540, 650, 700, 800, 965, 1200, 1262, 1400, 1470, 1590, 1750, 1930]}) => {
  const d = demoData();
  const cols = 4, rows = Math.ceil(frames.length / cols), cw = 1920 / cols, rh = 1080 / rows, sc = cw / 1920;
  return (
    <AbsoluteFill style={{background: '#1a0a04'}}>
      <svg width={1920} height={1080}>
        {frames.map((f, i) => {
          const R = d.rama[f], Sf = d.sita[f];
          return (
            <g key={f} transform={`translate(${(i % cols) * cw} ${Math.floor(i / cols) * rh}) scale(${sc})`}>
              <rect width={1920} height={1080} fill="#4a2410" stroke="#000" strokeWidth={6} />
              <line x1={0} x2={1920} y1={FLOOR} y2={FLOOR} stroke="#f6e3b8" strokeOpacity={0.4} strokeWidth={4} />
              <Puppet c={sitaC()} fr={Sf} t={f + 37} cam={d.cam[f]} />
              <Puppet c={ramaC()} fr={R} t={f} cam={d.cam[f]} />
              <text x={30} y={90} fill="#fbe9c0" fontSize={70} fontFamily="Georgia">{f}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
