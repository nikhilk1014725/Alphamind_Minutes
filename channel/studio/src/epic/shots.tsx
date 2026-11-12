// The ten shots of video 29 (Surpanakha's anger, Panchavati to Janasthan to Lanka), drawn full frame.
// Story rules kept from scripts/visuals/29-.../visual-plan.json: Ram, Lakshman and Sita calm and human;
// Surpanakha dignified; no blood or wounds (the cut is a flash at the edge); Sita is never pointed at;
// Khara's band and the fourteen are plain silhouettes with no faces.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Sil} from './actor';
import {rnd, useStyle, mix, darken} from './style';
import {Clearing, ClearingFront, Court, Glow, Ground, Hills, Hut, Par, RouteMap, RouteStrip, Sky, Throne, TreeRow, W, H} from './world';

export type ShotProps = {dur: number; talk: number};

const cl = (u: number) => Math.min(1, Math.max(0, u));
const seg = (f: number, a: number, b: number) => cl((f - a) / Math.max(1, b - a));
const ease = (u: number) => u * u * (3 - 2 * u);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// Line 0: the route map at full size; the gold dot of anger travels from the hut to Lanka.
export const Shot0: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  return <RouteMap p={ease(seg(f, 4, dur * 0.96))} />;
};

// Line 1: Surpanakha walks in from the left to Ram, who sits at the hut door, and asks.
export const Shot1: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const arrive = dur * 0.6;
  const walking = f < arrive;
  const x = lerp(-110, 340, ease(seg(f, 0, arrive)));
  return (
    <g>
      <Clearing hutX={810} />
      <Par depth={0.7}>
        <Actor who="ram" x={810} y={1398} h={520} flip pose="sit" mood="calm" mood2="smile" moodT={ease(seg(f, dur * 0.7, dur * 0.9))} look={-0.8} />
      </Par>
      <Actor who="surp" x={x} y={1500} h={800} gait={walking ? 'walk' : undefined} gaitSpeed={0.42}
        pose="stand" pose2="plead" poseT={ease(seg(f, arrive, arrive + 12))} mood="plead" look={0.7} talk={0} />
      <ClearingFront right={false} />
      <RouteStrip at={0} />
    </g>
  );
};

// Line 2: macro. Ram's calm smile and Lakshman's firm refusal, faces large.
export const Shot2: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shake = seg(f, dur * 0.45, dur * 0.95);
  const tiltL = shake > 0 && shake < 1 ? 9 * Math.sin(f * 0.85) * (1 - shake) : 0;
  const h = 2300;
  const feet = 800 + 505 * (h / 600);
  return (
    <g>
      <g style={{filter: 'blur(9px)'}}><Clearing hutX={880} /></g>
      <Actor who="ram" x={300} y={feet} h={h} flip mood="calm" mood2="smile" moodT={ease(seg(f, 4, dur * 0.35))} look={-0.9} tilt={-2} />
      <Actor who="lakshman" x={800} y={feet + 40} h={h * 1.02} flip mood="calm" mood2="stern" moodT={ease(seg(f, dur * 0.35, dur * 0.5))} look={-0.9} tilt={tiltL} seed={3} />
    </g>
  );
};

// Line 3: she lunges toward Sita, who steps back; Ram turns his palm toward Lakshman.
export const Shot3: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  const lunge = ease(seg(f, 8, dur * 0.55));
  const back = ease(seg(f, dur * 0.25, dur * 0.62));
  return (
    <g>
      <Clearing hutX={900} />
      <Par depth={0.7}>
        <Actor who="lakshman" x={535} y={1335} h={480} mood="stern" look={-0.2} seed={2} />
        <Actor who="ram" x={965} y={1335} h={500} flip pose="stand" pose2="point" poseT={ease(seg(f, dur * 0.62, dur * 0.8))} mood="calm" mood2="stern" moodT={ease(seg(f, dur * 0.62, dur * 0.85))} look={-0.6} seed={4} />
      </Par>
      <Actor who="sita" x={lerp(720, 810, back)} y={1500} h={760} pose="stand" pose2="recoil" poseT={back} mood="calm" mood2="alarm" moodT={back} look={-0.8} seed={5} />
      <Actor who="surp" x={lerp(100, 330, lunge)} y={1530} h={800} pose="stand" pose2="lunge" poseT={ease(seg(f, 6, dur * 0.4))} mood="stern" mood2="angry" moodT={ease(seg(f, 4, dur * 0.3))} look={0.8} talk={talk} />
      <ClearingFront right={false} />
      <RouteStrip at={0} />
    </g>
  );
};

// Line 4: the clearing shakes (the cut is only a flash at the left edge), she runs into the trees, a hand at her face.
export const Shot4: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flash = Math.max(0, 1 - seg(f, 6, dur * 0.28)) * (f > 3 ? 1 : 0);
  const shakeEnv = Math.max(0, 1 - seg(f, 10, dur * 0.7));
  const sway = 9 * shakeEnv * Math.sin(f * 0.7);
  const run = ease(seg(f, dur * 0.18, dur * 0.95));
  const st = useStyle();
  return (
    <g>
      <Clearing hutX={880} sway={sway} />
      <Actor who="surp" x={lerp(620, 150, run)} y={lerp(1520, 1235, run)} h={lerp(830, 400, run)} flip gait="run" gaitSpeed={0.55}
        pose="face" mood="alarm" mood2="hurt" moodT={ease(seg(f, 0, dur * 0.3))} look={-0.6} />
      <ClearingFront sway={sway * 0.7} />
      <g style={{mixBlendMode: 'screen'}} opacity={flash}>
        <path d="M-20,760 Q150,690 300,820" fill="none" stroke="#fff6d8" strokeWidth={22} strokeLinecap="round" />
        <path d="M-20,760 Q150,690 300,820" fill="none" stroke={st.pal.glow} strokeWidth={52} strokeLinecap="round" opacity={0.5} />
        <Glow x={60} y={780} r={300} color={st.pal.glow} o={0.8} />
      </g>
      <RouteStrip at={0} />
    </g>
  );
};

// The Janasthan plain: dusty dusk, Khara's seat, a marching band.
const Plain: React.FC<{tent?: boolean}> = ({tent = true}) => {
  const st = useStyle();
  const p = st.pal;
  return (
    <g>
      <Sky mode="dusk" />
      <Par depth={0.15}><Hills y={1000} color={p.far} amp={60} seed={5} /></Par>
      <Par depth={0.3}><Hills y={1100} color={mix(p.far, p.mid, 0.5)} amp={50} seed={9} /></Par>
      <Ground y={1130} />
      <Glow x={540} y={1150} r={820} color={p.glow} o={0.6} />
      {tent && (
        <Par depth={0.5}>
          <path d="M300,1190 L430,960 L560,1190 Z" fill={p.hutRoof} stroke={st.outline > 0 ? st.outlineColor : 'none'} strokeWidth={st.outline} strokeLinejoin="round" />
          <path d="M560,1190 L700,1000 L840,1190 Z" fill={darken(p.hutRoof, 0.25)} stroke={st.outline > 0 ? st.outlineColor : 'none'} strokeWidth={st.outline} strokeLinejoin="round" />
        </Par>
      )}
      <path d="M-20,1500 L1100,1450 L1100,1650 L-20,1700 Z" fill={darken(p.ground, 0.15)} opacity={0.75} />
    </g>
  );
};

const Tag: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => {
  const st = useStyle();
  return <text x={x} y={y} textAnchor="middle" fontSize={44} fontWeight={900} fill="#fff" stroke="#000b" strokeWidth={8} paintOrder="stroke" fontFamily={st.cap.font}>{text}</text>;
};

const Band: React.FC<{f: number; fall?: (i: number) => {rot: number; sink: number; o: number}}> = ({f, fall}) => {
  const st = useStyle();
  const fill = st.id === 'noir' ? '#05080c' : darken(st.pal.near, 0.25);
  return (
    <g>
      {[0, 1].map((row) => Array.from({length: 7}, (_, c) => {
        const i = row * 7 + c;
        const ff = fall ? fall(i) : {rot: 0, sink: 0, o: 1};
        return <Sil key={i} x={250 + c * 112 + row * 52 - f * 0.9} y={row ? 1640 : 1540} h={row ? 170 : 150} fill={fill} kind="march" ph={f * 0.28 + i} flip rot={ff.rot} sink={ff.sink} o={ff.o} />;
      }))}
    </g>
  );
};

// Line 5: Khara at Janasthan sends fourteen. They march along the route.
export const Shot5: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const st = useStyle();
  const fill = st.id === 'noir' ? '#05080c' : darken(st.pal.near, 0.25);
  return (
    <g>
      <Plain />
      <Par depth={0.6}>
        <path d="M560,1330 L620,1180 L800,1170 L860,1330 Z" fill={st.pal.stone} stroke={st.outline > 0 ? st.outlineColor : 'none'} strokeWidth={st.outline} strokeLinejoin="round" />
        <Sil x={710} y={1190} h={430} fill={fill} kind="sit" spear={false} />
        <Tag x={710} y={760} text="Khara" />
      </Par>
      <Band f={f} />
      <Glow x={900} y={1000} r={380} color={st.pal.glow} o={0.35} />
      <RouteStrip at={1} />
    </g>
  );
};

// Line 6: the fourteen fall, fourteen thousand rise behind them, then Khara and Dushan fall.
export const Shot6: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  const st = useStyle();
  const fill = st.id === 'noir' ? '#05080c' : darken(st.pal.near, 0.25);
  const crowd = ease(seg(f, dur * 0.4, dur * 0.62));
  const kd = ease(seg(f, dur * 0.72, dur * 0.88));
  const arrows = seg(f, dur * 0.08, dur * 0.4);
  return (
    <g>
      <Plain tent={false} />
      {/* the fourteen thousand: five rows behind */}
      {Array.from({length: 5}, (_, r) => Array.from({length: 24}, (_, c) => {
        const i = r * 24 + c;
        const rise = (1 - crowd) * (260 + r * 40);
        return <Sil key={i} x={20 + c * 46 + (r % 2) * 22 + (rnd(i, 1) - 0.5) * 12} y={1210 + r * 58 + rise} h={96 + r * 10} fill={mix(fill, st.pal.far, 0.25 - r * 0.04)} kind="stand" o={crowd > 0.01 ? 1 : 0} spear />;
      }))}
      <Par depth={0.6}>
        <path d="M560,1330 L620,1180 L800,1170 L860,1330 Z" fill={st.pal.stone} />
        <Sil x={710} y={1190} h={430} fill={fill} kind="sit" spear={false} rot={kd * 78} sink={kd * 60} o={1 - kd * 0.3} />
        <Sil x={420} y={1290} h={420} fill={fill} kind="stand" rot={-kd * 80} sink={kd * 60} o={1 - kd * 0.3} flip />
        {kd > 0.05 && <Tag x={710} y={820} text="Khara" />}
        {kd > 0.05 && <Tag x={420} y={860} text="Dushan" />}
      </Par>
      <Band f={f} fall={(i) => {
        const t = ease(seg(f, dur * (0.14 + i * 0.011), dur * (0.3 + i * 0.011)));
        return {rot: -t * 84, sink: t * 34, o: 1 - t * 0.35};
      }} />
      {/* Ram's arrows: light streaks from the left edge */}
      <g style={{mixBlendMode: 'screen'}}>
        {Array.from({length: 9}, (_, i) => {
          const u = cl(arrows * 1.4 - i * 0.08);
          const x = -200 + u * 1500;
          const y = 1300 + i * 36;
          return <path key={i} d={`M${x - 160},${y - 22} L${x},${y}`} stroke="#fff3c4" strokeWidth={5} strokeLinecap="round" opacity={u > 0 && u < 1 ? 0.95 : 0} />;
        })}
      </g>
      <RouteStrip at={1} />
    </g>
  );
};

// Line 7: Ravan's court in Lanka. Surpanakha speaks at the edge; Ravan listens, ministers turn to her.
export const Shot7: React.FC<ShotProps> = ({dur, talk}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Court />
      <Par depth={0.5}><Throne x={690} y={1385} s={1.05} /></Par>
      <Par depth={0.6}>
        <Actor who="minister" x={360} y={1360} h={520} flip mood="calm" look={-0.9} seed={1} tilt={-3} />
        <Actor who="minister" x={965} y={1360} h={520} flip mood="stern" look={-0.8} seed={2} tilt={-2} />
      </Par>
      <Actor who="ravan" x={690} y={1400} h={860} pose="sit" mood="stern" mood2="angry" moodT={ease(seg(f, dur * 0.4, dur * 0.95)) * 0.6} look={-0.7} />
      <Actor who="surp" x={150} y={1540} h={900} pose="speak" mood="plead" mood2="hurt" moodT={ease(seg(f, 0, dur * 0.7))} look={0.6} talk={talk} />
      <RouteStrip at={2} />
    </g>
  );
};

// Line 8: the route map again. The gold line now runs from the hut to Lanka; the hut dims.
export const Shot8: React.FC<ShotProps> = ({dur}) => {
  const f = useCurrentFrame();
  return <RouteMap p={ease(seg(f, 0, dur * 0.7))} hutDim={ease(seg(f, dur * 0.3, dur * 0.8))} />;
};

// Line 9: the hut at dusk, lamp lit, with the end card (shared EndCard text).
export const Shot9: React.FC<ShotProps> = () => {
  const st = useStyle();
  const p = st.pal;
  return (
    <g>
      <Sky mode="dusk" />
      <Par depth={0.15}><Hills y={1050} color={p.far} amp={80} seed={2} /></Par>
      <Par depth={0.3}><TreeRow y={1130} n={9} s={0.55} seed={3} dark={0.3} /></Par>
      <Ground y={1100} />
      <Hut x={540} y={1600} s={1.25} lit={1} />
      <g fontFamily={st.cap.font} textAnchor="middle">
        <text x={540} y={640} fontSize={130} fontWeight={900} fill="#fff" stroke="#000b" strokeWidth={14} paintOrder="stroke">AlphaMind</text>
        <text x={540} y={770} fontSize={130} fontWeight={900} fill={p.gold} stroke="#000b" strokeWidth={14} paintOrder="stroke">Minutes</text>
        <rect x={290} y={820} width={500} height={96} rx={48} fill="#e63946" />
        <text x={540} y={888} fontSize={52} fontWeight={800} fill="#fff">Subscribe</text>
        <rect x={120} y={950} width={840} height={96} rx={44} fill="#14182ae6" />
        <text x={540} y={1018} fontSize={52} fontWeight={900} fill={p.gold}>Roz 1 minute. Kal se behtar.</text>
      </g>
    </g>
  );
};

export const SHOTS: React.FC<ShotProps>[] = [Shot0, Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7, Shot8, Shot9];
// Camera per line (from the visual plan): drift | push | punch | none.
export const CAMS: ('drift' | 'push' | 'punch' | 'none')[] = ['drift', 'push', 'punch', 'drift', 'push', 'none', 'punch', 'push', 'drift', 'none'];
export {W, H};
