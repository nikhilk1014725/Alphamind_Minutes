import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface TimelineLine {
  id: string;
  part: string;
  scene: string;
  theme?: string;
  say: string;
  cap: string;
  chant?: boolean;
  start: number;
  end: number;
}

export interface TimelineData {
  duration: number;
  lines: TimelineLine[];
}

export interface CameraSpec {
  move: 'dolly_in' | 'pull_out' | 'pan' | 'whip_zoom' | 'impact_shake' | 'slow_drift';
  from_scale?: number;
  to_scale?: number;
  pan_x?: [number, number];
  pan_y?: [number, number];
  shake?: number;
}

export interface ShotSpec {
  shot_id: string;
  line_ids: string[];
  plate_id: string;
  shot_type: 'ECU' | 'CU' | 'MS' | 'OTS' | 'WS' | 'INSERT';
  theme?: string;
  camera?: CameraSpec;
  fx?: {
    particles?: 'dust_gold' | 'embers' | 'ash' | 'snow' | null;
    god_rays?: boolean;
    fire_flicker?: boolean;
    flash_at_start?: boolean;
    orb?: {plate_id: string; label?: string} | null;
  };
  shloka_overlay?: {sanskrit: string; gloss: string; ref?: string} | null;
  end_screen?: boolean;
  pattern_interrupt?: boolean;
}

export interface StoryboardData {
  id: string;
  aspect: '16:9' | '9:16';
  plates: {plate_id: string; fg_element?: string; lighting?: {vignette?: number; fire_flicker?: boolean}}[];
  shots: ShotSpec[];
}

export interface CinemaFilmProps {
  id: string;
  timeline: TimelineData;
  storyboard: StoryboardData;
  audio?: boolean;
}

const PARTICLE_SEEDS = Array.from({length: 22}, (_, i) => ({
  x: (i * 47) % 100,
  y: (i * 73) % 100,
  size: 2 + (i % 4) * 1.6,
  speed: 0.4 + (i % 5) * 0.22,
  phase: i * 1.1,
}));

const ParticleLayer: React.FC<{kind: 'dust_gold' | 'embers' | 'ash' | 'snow'; frame: number}> = ({kind, frame}) => {
  const color =
    kind === 'embers' ? '#ff7b29' : kind === 'snow' ? '#e6f0ff' : kind === 'ash' ? '#9aa0a6' : '#ffd27d';
  const dir = kind === 'embers' ? -1 : 1;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      {PARTICLE_SEEDS.map((p, idx) => {
        const y = (((p.y + dir * frame * p.speed * 0.25) % 100) + 100) % 100;
        const x = p.x + Math.sin(frame * 0.03 + p.phase) * 2.5;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: color,
              opacity: 0.35 + 0.35 * Math.sin(frame * 0.05 + p.phase),
              filter: idx % 3 === 0 ? 'blur(1.5px)' : 'none',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const CinemaFilm: React.FC<CinemaFilmProps> = ({id, timeline, storyboard, audio = false}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const isShort = height > width;

  // Map line_id -> time span
  const lineMap = new Map(timeline.lines.map((l) => [l.id, l]));
  const activeLine =
    timeline.lines.find((l) => t >= l.start && t < l.end) ??
    timeline.lines[timeline.lines.length - 1];

  // Find active shot by line_id, falling back to first shot
  const activeShot =
    storyboard.shots.find((s) => activeLine && s.line_ids.includes(activeLine.id)) ??
    storyboard.shots[0];

  const shotLines = activeShot
    ? activeShot.line_ids.map((lid) => lineMap.get(lid)).filter((x): x is TimelineLine => Boolean(x))
    : [];
  const shotStart = shotLines.length ? Math.min(...shotLines.map((l) => l.start)) : 0;
  const shotEnd = shotLines.length ? Math.max(...shotLines.map((l) => l.end)) : Math.max(1, timeline.duration);
  const progress = Math.min(1, Math.max(0, (t - shotStart) / Math.max(0.2, shotEnd - shotStart)));

  const cam = activeShot?.camera ?? {move: 'dolly_in', from_scale: 1.03, to_scale: 1.12};
  const fromS = cam.from_scale ?? (cam.move === 'pull_out' ? 1.14 : 1.03);
  const toS = cam.to_scale ?? (cam.move === 'pull_out' ? 1.03 : cam.move === 'whip_zoom' ? 1.24 : 1.12);
  const scale = interpolate(progress, [0, 1], [fromS, toS]);
  const panX = cam.pan_x ? interpolate(progress, [0, 1], cam.pan_x) : 0;
  const panY = cam.pan_y ? interpolate(progress, [0, 1], cam.pan_y) : 0;
  const breathY = Math.sin(t * 1.4) * 2.5;
  const shakeAmt = cam.shake ?? (cam.move === 'impact_shake' ? 10 : 0);
  const shakeX = shakeAmt > 0 && progress < 0.35 ? Math.sin(frame * 2.7) * shakeAmt * (1 - progress / 0.35) : 0;
  const shakeY = shakeAmt > 0 && progress < 0.35 ? Math.cos(frame * 3.1) * shakeAmt * (1 - progress / 0.35) : 0;

  const plateSrc = activeShot ? staticFile(`${id}/plates/${activeShot.plate_id}.png`) : '';
  const flashOpacity =
    activeShot?.fx?.flash_at_start && progress < 0.12 ? interpolate(progress, [0, 0.12], [0.75, 0]) : 0;
  const flickerOpacity = activeShot?.fx?.fire_flicker ? 0.1 + 0.08 * Math.sin(frame * 0.45) : 0;

  const shlokaPop = spring({frame: Math.max(0, Math.round((t - shotStart) * fps)), fps, config: {damping: 16}});

  return (
    <AbsoluteFill style={{backgroundColor: '#07080d', overflow: 'hidden'}}>
      {audio && <Audio src={staticFile(`${id}/mix.wav`)} />}

      {/* 2.5D Plate Layer */}
      {plateSrc && (
        <Img
          src={plateSrc}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `translate(${panX + shakeX}px, ${panY + breathY + shakeY}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
        />
      )}

      {/* Atmospheric Vignette & Firelight */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 42%, rgba(5,6,11,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />
      {flickerOpacity > 0 && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 70%, rgba(255,140,40,0.45), transparent 70%)',
            opacity: flickerOpacity,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      )}
      {activeShot?.fx?.particles && <ParticleLayer kind={activeShot.fx.particles} frame={frame} />}
      {flashOpacity > 0 && (
        <AbsoluteFill style={{backgroundColor: '#fff4dc', opacity: flashOpacity, pointerEvents: 'none'}} />
      )}

      {/* Vision / Memory Orb */}
      {activeShot?.fx?.orb && (
        <div
          style={{
            position: 'absolute',
            right: isShort ? '12%' : '8%',
            top: isShort ? '14%' : '16%',
            width: isShort ? 360 : 340,
            height: isShort ? 360 : 340,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(255, 200, 95, 0.85)',
            boxShadow: '0 0 42px rgba(255, 165, 55, 0.45)',
          }}
        >
          <Img
            src={staticFile(`${id}/plates/${activeShot.fx.orb.plate_id}.png`)}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        </div>
      )}

      {/* Metallic-Gold Shloka Card Overlay */}
      {activeShot?.shloka_overlay && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(6, 7, 14, 0.56)',
            padding: isShort ? '0 72px' : '0 160px',
            opacity: shlokaPop,
          }}
        >
          <div
            style={{
              textAlign: 'center',
              color: '#f6d37a',
              fontSize: isShort ? 44 : 50,
              fontWeight: 700,
              lineHeight: 1.45,
              textShadow: '0 4px 24px rgba(0,0,0,0.9)',
            }}
          >
            {activeShot.shloka_overlay.sanskrit}
          </div>
          <div
            style={{
              marginTop: 22,
              textAlign: 'center',
              color: '#eef1f6',
              fontSize: isShort ? 28 : 30,
              fontWeight: 500,
              textShadow: '0 2px 12px rgba(0,0,0,0.95)',
            }}
          >
            {activeShot.shloka_overlay.gloss}
          </div>
        </AbsoluteFill>
      )}

      {/* Clean Binge-Bridge End-Screen Guides (NO curtains, NO cartoon Like/Subscribe buttons) */}
      {activeShot?.end_screen && !isShort && (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 230,
              width: 560,
              height: 315,
              borderRadius: 16,
              border: '2px solid rgba(246, 211, 122, 0.65)',
              background: 'rgba(8, 10, 18, 0.35)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 170,
              top: 290,
              width: 210,
              height: 210,
              borderRadius: '50%',
              border: '2px solid rgba(246, 211, 122, 0.5)',
              background: 'rgba(8, 10, 18, 0.35)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Cinema Subtitles */}
      {activeLine?.cap && !activeShot?.shloka_overlay && (
        <div
          style={{
            position: 'absolute',
            left: isShort ? 64 : 140,
            right: isShort ? 64 : 140,
            bottom: isShort ? 280 : 62,
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              borderRadius: 10,
              backgroundColor: 'rgba(6, 7, 12, 0.72)',
              color: '#f8f9fb',
              fontSize: isShort ? 38 : 34,
              fontWeight: 600,
              lineHeight: 1.32,
              textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            }}
          >
            {activeLine.cap}
          </span>
        </div>
      )}

      {/* Persistent Brand Logo (mandatory on every frame incl. outro) */}
      <Img
        src={staticFile('brand-logo.png')}
        style={{
          position: 'absolute',
          top: 24,
          right: 24,
          width: 72,
          height: 72,
          opacity: 0.85,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
