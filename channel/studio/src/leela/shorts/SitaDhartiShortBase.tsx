// Shared 9:16 Short engine for Sita Dharti Mein Samaa Shorts (s1-s4), Leela standard (1080x1920, 30 fps).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_D, INK} from '../Figure';
import type {Char, Mood} from '../Figure';
import {CAST} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {
  AshramHut, BanyanTree, Cloud, CrownProp, Defs, Dust, EarthCrack, EarthThrone, Fire,
  Flag, Ground, HangingDeepas, Hills, NaimishaPavilion, Orb, RoyalThrone, SunProp, YajnaAltar, Yupa,
} from '../Set';
import {Shesha} from '../Creatures';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaShortOutro, SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';

export const FPS = 30;
export const FR = (s: number) => Math.round(s * FPS);
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export type ShortLine = {
  id: string;
  say: string;
  cap: string;
  chant: boolean;
  start: number;
  end: number;
  next?: number;
  theme: string;
  pic?: string;
  motif?: string;
  sfx?: string;
};

export type ActorSpec = {
  id: keyof typeof CAST;
  x: number;
  x1?: number;
  y?: number;
  y1?: number;
  s?: number;
  dir?: 1 | -1;
  pose?: PoseRef;
  moves?: Move[];
  mood?: Mood;
  dim?: number;
  talk?: number;
  eyes?: number;
  tear?: number;
  itemR?: Char['itemR'];
  halo?: boolean;
};

export type ShortProp =
  | 'pavilion'
  | 'yajnaAltarC'
  | 'royalThroneR'
  | 'royalThroneC'
  | 'crownPropC'
  | 'crownPropR'
  | 'crownPropMacro'
  | 'earthCrackFaint'
  | 'earthCrackGlow'
  | 'earthCrackWide'
  | 'earthCrackSealed'
  | 'earthCrackMacro'
  | 'earthThroneRise'
  | 'earthThroneC'
  | 'earthThroneSink'
  | 'banyanL'
  | 'banyanR'
  | 'banyanC'
  | 'yupaL'
  | 'ashramHut'
  | 'deepas'
  | 'flags'
  | 'petals'
  | 'shockC'
  | 'orbSitaForest'
  | 'orbLankaFire'
  | 'orbFireFade'
  | 'splitDivider'
  | 'malaMacro'
  | 'nagaMacro'
  | 'flashEarly';

export type ShotSpec = {
  theme?: ThemeId;
  cam?: {z0: number; z1: number; px0?: number; px1?: number; py0?: number; py1?: number; fx?: number; fy?: number};
  actors: ActorSpec[];
  props?: ShortProp[];
  overlay?: string;
  spotlight?: boolean;
  shakeAt?: number;
  shakeAmp?: number;
  stage2At?: number;
};

export type CoverSpec = {
  hi: string;
  fadeStart?: number;
  fadeEnd?: number;
};

const ShortShockRings: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.9 + i * 0.33) % 1;
      return <circle key={i} r={55 + p * 280} fill="none" stroke="#ffd875" strokeWidth={Math.max(1.5, 6 * (1 - p))} opacity={(1 - p) * 0.78} />;
    })}
  </g>
);

const FallingPetals: React.FC<{t: number; n?: number}> = ({t, n = 22}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const x = ((i * 197 + Math.sin(t * 1.4 + i) * 40) % 1080 + 1080) % 1080;
      const y = ((i * 131 + t * (55 + (i % 4) * 18)) % 1920);
      const rot = (t * 60 + i * 45) % 360;
      return (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={9}
          ry={4.5}
          transform={`rotate(${rot} ${x} ${y})`}
          fill={i % 3 === 0 ? '#ffd875' : '#f7a8b8'}
          opacity={0.78}
        />
      );
    })}
  </g>
);

function highlightShortCap(cap: string): React.ReactNode {
  const names = [
    'Shri Ram', 'Ram', 'Rama', 'Sita', 'Valmiki', 'Bhumi Devi', 'Mother Earth',
    'Lav', 'Kush', 'Naimisha', 'Vasishtha', 'Brahma', 'Indra', 'Lanka', 'Earth',
  ];
  const regex = new RegExp(`\\b(${names.join('|')})\\b`, 'gi');
  return cap.split(regex).map((part, i) =>
    names.some((n) => n.toLowerCase() === part.toLowerCase())
      ? <span key={i} style={{color: '#f6d68a', fontWeight: 600}}>{part}</span>
      : part,
  );
}

const ShortShotScene: React.FC<{line: ShortLine; spec: ShotSpec; first?: boolean}> = ({line, spec, first = false}) => {
  const f = useCurrentFrame();
  const lt = f / FPS;
  const dur = Math.max(0.2, (line.next ?? line.end) - line.start + (first ? line.start : 0));
  const p = clamp01(lt / dur);

  const cam = spec.cam ?? {z0: 1, z1: 1.05};
  const z = interpolate(p, [0, 1], [cam.z0, cam.z1]);
  const px = interpolate(p, [0, 1], [cam.px0 ?? 0, cam.px1 ?? 0]);
  const py = interpolate(p, [0, 1], [cam.py0 ?? 0, cam.py1 ?? 0]);
  const fx = cam.fx ?? 540;
  const fy = cam.fy ?? 1020;

  let shakeX = 0;
  let shakeY = 0;
  if (spec.shakeAt !== undefined && lt >= spec.shakeAt && lt <= spec.shakeAt + 1.2) {
    const amp = (spec.shakeAmp ?? 4) * (1 - clamp01((lt - spec.shakeAt) / 1.2));
    shakeX = Math.sin(lt * 55) * amp;
    shakeY = Math.cos(lt * 48) * amp * 0.6;
  }

  const theme = (spec.theme ?? line.theme ?? 'talk') as ThemeId;
  const has = (k: ShortProp) => (spec.props ?? []).includes(k);
  const fadeIn = first ? 1 : clamp01(lt / 0.25);

  const crackVal = has('earthCrackWide') ? 0.95 : has('earthCrackGlow') ? 0.55 : 0.2;
  const crackGlow = has('earthCrackWide') ? 1 : has('earthCrackGlow') ? 0.85 : 0.45;
  const throneRise = has('earthThroneRise')
    ? interpolate(p, [0, 1], [0.1, 1])
    : has('earthThroneSink')
    ? interpolate(p, [0, 1], [1, 0])
    : 1;

  return (
    <AbsoluteFill style={{opacity: fadeIn}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <ThemeBackdrop theme={theme} t={f} w={1080} h={1920} id={`sd-s-${line.id}`} />

        <g transform={`translate(${fx + px + shakeX} ${fy + py + shakeY}) scale(${z}) translate(${-fx} ${-fy})`}>
          <Cloud x={220} y={240} s={0.95} t={f} ph={0.4} />
          <Cloud x={840} y={300} s={0.85} t={f} ph={1.9} />
          {theme === 'divine' && <SunProp x={540} y={420} r={110} t={f} />}
          <Hills y={1280} c="#3e281a" seed={`sd-sh-${line.id}`} amp={55} />

          {has('pavilion') && <NaimishaPavilion t={f} shake={shakeX} w={1080} h={1920} />}
          {has('deepas') && <HangingDeepas t={f} />}
          {has('banyanL') && <BanyanTree x={160} y={1480} s={1.0} t={f} />}
          {has('banyanR') && <BanyanTree x={920} y={1480} s={1.0} t={f} />}
          {has('banyanC') && <BanyanTree x={540} y={1480} s={1.08} t={f} />}
          {has('ashramHut') && <AshramHut x={240} y={1480} s={0.95} />}
          {has('yupaL') && <Yupa x={210} y={1480} s={0.95} />}
          {has('flags') && (
            <>
              <Flag x={140} y={1280} t={f} s={1.05} ph={0.2} />
              <Flag x={940} y={1280} t={f} s={1.05} ph={1.5} />
            </>
          )}

          <Ground y={1480} />

          {has('royalThroneR') && <RoyalThrone x={820} y={1480} s={0.92} />}
          {has('royalThroneC') && <RoyalThrone x={540} y={1480} s={0.98} />}
          {has('crownPropC') && <CrownProp x={540} y={1440} s={1.05} t={f} />}
          {has('crownPropR') && <CrownProp x={810} y={1440} s={0.85} t={f} />}
          {has('crownPropMacro') && <CrownProp x={540} y={1080} s={2.1} t={f} />}

          {(has('earthCrackFaint') || has('earthCrackGlow') || has('earthCrackWide') || has('earthCrackSealed')) && (
            <EarthCrack
              x={540}
              y={1495}
              crack={crackVal}
              glow={crackGlow}
              sealed={has('earthCrackSealed')}
              s={1.15}
              t={f}
            />
          )}
          {has('earthCrackMacro') && (
            <EarthCrack x={540} y={1140} crack={0.75} glow={1} s={2.1} t={f} />
          )}

          {(has('earthThroneRise') || has('earthThroneC') || has('earthThroneSink')) && (
            <EarthThrone x={540} y={1470} s={1.05} t={f} rise={throneRise} />
          )}

          {has('yajnaAltarC') && <YajnaAltar x={540} y={1480} s={1.05} t={f} />}

          {/* Memory Orbs */}
          {has('orbSitaForest') && (
            <Orb x={300} y={760} r={205} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sd-orb-${line.id}`}>
              <g transform="translate(0 165) scale(0.45)">
                <Actor c={CAST.sitaAshram.c} f={f} pose="walk" mood="sad" />
              </g>
            </Orb>
          )}
          {has('orbLankaFire') && (
            <Orb x={310} y={760} r={215} open={clamp01(p * 2.5)} t={f} tint="vision" id={`sd-orb-${line.id}`}>
              <Fire x={0} y={170} s={1.15} t={f} />
              <g transform="translate(0 165) scale(0.45)">
                <Actor c={CAST.sitaAshram.c} f={f} pose="fold" mood="calm" />
              </g>
            </Orb>
          )}
          {has('orbFireFade') && (
            <Orb x={290} y={760} r={200} open={1 - clamp01(p * 0.9)} t={f} tint="memory" id={`sd-orb-${line.id}`}>
              <Fire x={0} y={165} s={0.95} t={f} />
            </Orb>
          )}

          {spec.actors.map((a, idx) => {
            const ax = a.x1 !== undefined ? interpolate(p, [0, 1], [a.x, a.x1]) : a.x;
            const ay = a.y1 !== undefined ? interpolate(p, [0, 1], [a.y ?? 1480, a.y1]) : (a.y ?? 1480);
            const sc = a.s ?? 1;
            const dir = a.dir ?? 1;
            const base = CAST[a.id];
            const charData = a.itemR ? {...base.c, itemR: a.itemR} : base.c;
            return (
              <g
                key={`${a.id}-${idx}`}
                filter="url(#lz-back)"
                transform={`translate(${ax} ${ay}) scale(${dir * sc} ${sc})`}
              >
                {a.halo && <circle cx={0} cy={-360} r={210} fill="url(#lz-glow)" opacity={0.8} />}
                <g style={a.dim !== undefined ? {filter: `brightness(${a.dim}) saturate(0.8)`} : undefined}>
                  <Actor
                    c={charData}
                    f={f}
                    pose={a.pose}
                    moves={a.moves}
                    mood={a.mood ?? base.mood}
                    talk={a.talk ?? 0}
                    eyes={a.eyes}
                    tear={a.tear ?? 0}
                  />
                </g>
              </g>
            );
          })}

          {has('splitDivider') && (
            <g>
              <line x1={540} y1={240} x2={540} y2={1620} stroke={GOLD} strokeWidth={8} />
              <circle cx={540} cy={920} r={18} fill="#ffd875" stroke={INK} strokeWidth={4} />
            </g>
          )}
          {has('malaMacro') && (
            <g transform="translate(540 1080) scale(1.2)">
              <circle cx={0} cy={0} r={120} fill="none" stroke="#b97728" strokeWidth={18} strokeDasharray="20 12" />
              <circle cx={0} cy={-120} r={20} fill="#ffd875" stroke={INK} strokeWidth={4} />
            </g>
          )}
          {has('nagaMacro') && (
            <g transform="translate(540 1180) scale(1.45)">
              <g transform="translate(0 60) scale(0.9)">
                <Shesha t={f} hoods={7} />
              </g>
            </g>
          )}
          {has('shockC') && <ShortShockRings x={540} y={1140} t={f} />}
          {has('flashEarly') && f < 4 && (
            <rect width={1080} height={1920} fill="#fff4c4" opacity={0.45 * (1 - f / 4)} />
          )}
        </g>

        {has('petals') && <FallingPetals t={lt} n={26} />}
        <Dust t={f} n={36} />
        {spec.spotlight && <rect width={1080} height={1920} fill="url(#lz-vig)" opacity={0.55} />}
      </svg>
    </AbsoluteFill>
  );
};

export const SitaDhartiShortPlayer: React.FC<{
  lines: ShortLine[];
  shots: Record<string, ShotSpec>;
  gloss: Record<string, string>;
  cover: CoverSpec;
  voiceFile: string;
  platform?: Platform;
}> = ({lines, shots, gloss, cover, voiceFile, platform = 'yt'}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const last = lines[lines.length - 1];
  const storyEnd = last.next ?? last.end;
  const storyEndFrame = FR(storyEnd);

  let cur: ShortLine | undefined;
  if (t < (lines[0]?.start ?? 0)) {
    cur = lines[0];
  } else {
    for (const l of lines) {
      if (t >= l.start && t < (l.next ?? l.end)) { cur = l; break; }
    }
  }
  const shlokaOn = shlokaVisible(lines, t, storyEnd);
  const spec = cur ? shots[cur.id] : undefined;
  const overlayTxt = spec?.overlay ?? '';

  const fadeS = cover.fadeStart ?? 1.4;
  const fadeE = cover.fadeEnd ?? 1.9;
  const coverOp = t < fadeE ? (t <= fadeS ? 1 : 1 - clamp01((t - fadeS) / Math.max(0.1, fadeE - fadeS))) : 0;

  return (
    <AbsoluteFill style={{background: '#08060e'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <Defs />
      </svg>

      {lines.map((l, i) => {
        const startSec = i === 0 ? 0 : (lines[i - 1].next ?? lines[i - 1].end);
        const endSec = l.next ?? l.end;
        const from = FR(startSec);
        const to = i === lines.length - 1 ? storyEndFrame : Math.min(storyEndFrame, FR(endSec) + 12);
        return (
          <Sequence key={l.id} from={from} durationInFrames={Math.max(1, to - from)}>
            <ShortShotScene line={l} spec={shots[l.id] ?? {actors: []}} first={i === 0} />
          </Sequence>
        );
      })}

      {t <= storyEnd && (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          <ShlokaCard lines={lines} t={t} gloss={gloss} format="short" top={210} endCap={storyEnd} />

          {coverOp > 0 && (
            <div style={{
              position: 'absolute', left: 60, right: 60, top: 225, textAlign: 'center', opacity: coverOp,
            }}>
              <div style={{
                display: 'inline-block', padding: '16px 38px', borderRadius: 16,
                background: 'rgba(110, 16, 18, 0.92)', border: `3px solid ${GOLD}`,
                fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 54, fontWeight: 700,
                color: '#ffd875', boxShadow: '0 8px 28px rgba(0,0,0,0.7)',
              }}>
                {cover.hi}
              </div>
            </div>
          )}

          {overlayTxt && !shlokaOn && coverOp === 0 && (
            <div style={{
              position: 'absolute', left: 60, right: 60, top: 230, textAlign: 'center',
            }}>
              <span style={{
                display: 'inline-block', padding: '8px 24px', borderRadius: 999,
                background: 'rgba(20, 10, 8, 0.78)', border: `2px solid ${GOLD_D}`,
                fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 38, color: '#f6d68a',
              }}>
                {overlayTxt}
              </span>
            </div>
          )}

          {cur && !cur.chant && (
            <div style={{
              position: 'absolute', left: 60, right: 60, bottom: 290, textAlign: 'center',
              fontFamily: 'Baskerville, Georgia, serif', fontSize: 42, lineHeight: 1.38,
              color: '#fbf1dc', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 3px #000',
            }}>
              {highlightShortCap(cur.cap)}
            </div>
          )}
        </AbsoluteFill>
      )}

      <Sequence from={storyEndFrame} durationInFrames={FR(SHORT_OUTRO_SEC)}>
        <LeelaShortOutro platform={platform} />
      </Sequence>

      <Img
        src={staticFile('brand-logo.png')}
        style={{
          position: 'absolute', top: 24, right: 24, width: 72, height: 72,
          opacity: 0.85, pointerEvents: 'none', zIndex: 999,
        }}
      />

      <Audio src={staticFile(voiceFile)} />
    </AbsoluteFill>
  );
};
