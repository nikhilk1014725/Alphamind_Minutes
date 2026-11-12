// Preview of the toolkit (kit/): open "KitDemo" in Remotion Studio.
// 2.5D camera push + pull, depth-of-field, a character with squash and stretch, a box that
// opens its eyes, a thrown ball on a real arc, puff / speed lines / sparkle, a sweat drop,
// camera shake, and the sound-effect layer. Not a Short: it is the tool catalogue.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CameraRig, Cue, Eyes, ImpactRing, Ink, Layer, Poof, Shadow, Sparkle, SpeedLines, SfxLayer, SweatDrop,
  breathe, projectile, shots, squashAbout, squashStretch,
} from './kit';

const W: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);

const FEET = {x: 300, y: 1330};
const HAND = {x: 395, y: 1120};
const BOX = {x: 800, y: 1200};
const THROW = 120, HIT = 150;   // frames

const CUES: Cue[] = [
  {n: 'whoosh', at: 0.3}, {n: 'pop', at: 3.0}, {n: 'swish', at: 4.0}, {n: 'thud', at: 5.0},
  {n: 'boing', at: 5.15}, {n: 'sparkle', at: 8.3}, {n: 'ding', at: 8.3},
];

export const KitDemo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const keys = shots.chain(
    [{t: 0, zoom: 1}],
    [{t: 3, zoom: 1.4, x: 10, y: 90, ease: 'inout'}],
    [{t: 5, zoom: 1.4, x: 10, y: 90, ease: 'linear'}],
    [{t: 6.6, zoom: 1, x: 0, y: 0, ease: 'out'}],
    shots.punch(8.3, 1.02, 1.1),
  );
  const sq = squashStretch(f, THROW, fps);
  const boxSq = squashStretch(f, HIT, fps, 1.6);
  const br = breathe(f, fps);
  const ball = projectile({x0: HAND.x, y0: HAND.y, x1: BOX.x - 60, y1: BOX.y, T: (HIT - THROW) / fps, h: 260, spin: 1});
  const tau = (f - THROW) / fps;
  const b = tau >= 0 && f < HIT ? ball(tau) : null;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(#7cc6f0, #d9f1fb)'}} />
      <CameraRig keys={keys} shakes={[{t: 5.0, dur: 0.5, amp: 14}, {t: 6.6, dur: 0.6, amp: 10}]}>
        <Layer z={3000} dof>
          <W><Ink w={10}><ellipse cx={540} cy={1330} rx={1100} ry={330} fill="#9bb7cc" /><ellipse cx={200} cy={1300} rx={420} ry={260} fill="#b9cfdf" /></Ink></W>
        </Layer>
        <Layer z={1800} dof>
          <W><Ink w={8}>{[120, 520, 960].map((x, i) => <g key={i}><rect x={x - 14} y={1170} width={28} height={140} fill="#8d5a3b" /><circle cx={x} cy={1120} r={90} fill="#81b29a" /></g>)}</Ink></W>
        </Layer>
        <Layer z={1000}>
          <W>
            <rect x={-200} y={1325} width={1500} height={700} fill="#c9a46c" />
            <Ink w={8}>
              <Shadow x={FEET.x} y={FEET.y + 8} rx={110} />
              <Shadow x={BOX.x} y={BOX.y + 108} rx={100} />
              {/* character: squash and stretch about the feet, breathing */}
              <g transform={`${squashAbout(sq.sx, sq.sy * br, FEET.x, FEET.y)}`}>
                <rect x={FEET.x - 40} y={FEET.y - 260} width={30} height={260} rx={14} fill="#2f3e5c" />
                <rect x={FEET.x + 10} y={FEET.y - 260} width={30} height={260} rx={14} fill="#2f3e5c" />
                <rect x={FEET.x - 70} y={FEET.y - 520} width={140} height={290} rx={50} fill="#1f8a8a" />
                <line x1={FEET.x + 55} y1={FEET.y - 440} x2={HAND.x} y2={HAND.y} stroke="#c68863" strokeWidth={34} strokeLinecap="round" />
                <circle cx={FEET.x} cy={FEET.y - 620} r={110} fill="#c68863" />
                <Eyes x={FEET.x + 8} y={FEET.y - 620} gap={78} r={26} mood={f < 150 ? 'open' : f < 215 ? 'scared' : 'smug'} look={[0.9, 0]} seed={2} />
                <SweatDrop x={FEET.x - 80} y={FEET.y - 700} at={165} />
              </g>
              {/* the ball: in the hand, then a real arc */}
              {f < THROW && <circle cx={HAND.x} cy={HAND.y} r={34} fill="#e5484d" />}
              {b && <g transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`}><circle r={34} fill="#e5484d" /><path d="M-34 0 H34" stroke="#fff" strokeWidth={6} /></g>}
              {/* the box that opens its eyes */}
              <g transform={squashAbout(boxSq.sx, boxSq.sy, BOX.x, BOX.y + 100)}>
                <rect x={BOX.x - 110} y={BOX.y - 100} width={220} height={200} rx={36} fill="#f2b45a" />
                <Eyes x={BOX.x} y={BOX.y - 10} gap={90} r={30} at={90} mood={f < HIT ? 'open' : f < 215 ? 'squint' : 'smug'} look={[-1, 0.2]} seed={5} />
              </g>
              <Poof x={BOX.x + 120} y={BOX.y - 90} at={HIT} r={36} />
              <SpeedLines x={BOX.x} y={BOX.y} at={HIT} />
              <ImpactRing x={BOX.x} y={BOX.y + 100} at={HIT} />
              <Sparkle x={BOX.x + 130} y={BOX.y - 150} at={250} />
              <Sparkle x={BOX.x - 120} y={BOX.y - 190} at={256} s={28} />
            </Ink>
          </W>
        </Layer>
        <Layer z={650}>
          <W><Ink w={10}>{[60, 330, 700, 1010].map((x, i) => <path key={i} d={`M${x} 1920 q 10 -150 40 -200 q 10 110 40 200 z`} fill="#6a994e" />)}</Ink></W>
        </Layer>
      </CameraRig>
      <SfxLayer cues={CUES} />
    </AbsoluteFill>
  );
};
