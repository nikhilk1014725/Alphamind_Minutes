// YouTube thumbnail (1080x1920 portrait) for one Short: a short eye-catching Roman Hinglish headline, a kicker chip,
// the video's own hero picture card, and the AlphaMind Minutes mark. Rendered as a still by tools/make_thumbs.py.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Example, Show} from './visuals';
import {epicVideo} from './epic/mini/registry';

export type ThumbProps = {headline: string[]; kicker: string; show: Show; accent: string};

const FONT = 'Avenir Next, Helvetica Neue, Arial, sans-serif';

export const Thumb: React.FC<ThumbProps> = ({headline, kicker, show, accent}) => {
  // Portrait 1080x1920 (9:16): Studio crops Shorts thumbnails to portrait, so a wide image loses its headline.
  const words = headline.map((l) => l.replace(/\*/g, ''));
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(210, Math.floor(940 / (longest * 0.78)), Math.floor(780 / (words.length * 1.02)));
  // show.kind 'epic': one shot of an Epic Miniature video (label = video id, count = shot index), drawn as the hero.
  const EpicHero = show.kind === 'epic' ? epicVideo(show.label ?? '').shots[show.count ?? 0] : null;
  return (
    <AbsoluteFill style={{background: '#0B1020', fontFamily: FONT, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 68%, ${accent}66 0%, #0B1020 62%)`}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 22, background: accent}} />
      <div style={{position: 'absolute', left: 70, top: 96, padding: '14px 34px', borderRadius: 40, background: accent, color: '#0B1020', fontSize: 50, fontWeight: 900, letterSpacing: 4}}>{kicker}</div>
      <div style={{position: 'absolute', left: 70, top: 220, width: 950}}>
        {headline.map((line, i) => {
          const hot = line.startsWith('*');
          const t = line.replace(/\*/g, '');
          return (
            <div key={i} style={{fontSize: size, lineHeight: 1.02, fontWeight: 900, letterSpacing: -3, color: hot ? '#FFD400' : '#FFFFFF', textShadow: '0 8px 0 #00000088, 0 0 30px #0008'}}>{t}</div>
          );
        })}
      </div>
      {/* hero card: the Example card is laid out for this same 1080x1920 canvas; move it into the lower middle */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 500px', transform: EpicHero ? 'none' : 'translateY(850px) scale(1.12)'}}>
        {EpicHero ? (
          // Epic shot is a 1080x1920 SVG scene: scale it so the figure fills the lower part, and fade its top edge.
          <div style={{position: 'absolute', left: 0, top: 560, width: 1080, height: 1360, overflow: 'hidden',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 8%)', maskImage: 'linear-gradient(to bottom, transparent 0%, #000 8%)'}}>
            <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: -560}}>
              <g transform="translate(0 80)">
                <EpicHero dur={90} talk={0} />
              </g>
            </svg>
          </div>
        ) : <Example show={show} dur={90} />}
      </div>
      <div style={{position: 'absolute', left: 70, bottom: 70, display: 'flex', alignItems: 'center', gap: 22}}>
        <Img src={staticFile('brand-logo.png')} style={{width: 100, height: 100, borderRadius: 50}} />
        <span style={{color: '#fff', fontSize: 48, fontWeight: 800, letterSpacing: 1}}>AlphaMind Minutes</span>
      </div>
    </AbsoluteFill>
  );
};
