import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SoftPuppet} from './SoftPuppet';
import {AltarClose, Smoke} from '../stage/props2';
import {Stars} from '../stage/fx';

// Film thumbnail 1280x720 built from the real soft rig: Indrajit looking back over his shoulder at the half-fed flame.
// Title says the stake ("He knew his father was wrong"), the picture says the object, the overlay is the other half: अधूरी आहुति / UNFINISHED FIRE.
export const SoftThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0b1226'}}>
    <svg width={1280} height={720} viewBox="600 90 1280 720">
      <defs>
        <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1a3a" /><stop offset="0.7" stopColor="#1f3a52" /><stop offset="1" stopColor="#2f5a5a" /></linearGradient>
        <radialGradient id="tGlow" cx="0.2" cy="0.75" r="0.7"><stop offset="0" stopColor="#ffb860" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={400} y={-100} width={2000} height={1200} fill="url(#tSky)" />
      <Stars n={40} />
      {[700, 980, 1560, 1790].map((x, i) => <g key={x}><rect x={x - 14} y={300} width={28} height={500} fill="#10202a" /><circle cx={x} cy={290 - (i % 2) * 40} r={150} fill="#10303a" /></g>)}
      <g transform="translate(-110 -10)"><AltarClose f={0} size={0.8} lean={-14} steady /></g>
      <rect x={400} y={90} width={2000} height={720} fill="url(#tGlow)" />
      <SoftPuppet kind="indy" x={1370} y={2120} s={2.4} dir={-1} pose="draw" mood="worry" open tear head={-6} turn={-0.6} f={20} seed={3} />
    </svg>
    <div style={{position: 'absolute', left: 54, top: 46}}>
      <div style={{font: '800 100px/1.05 sans-serif', color: '#fff', textShadow: '0 6px 0 rgba(20,10,40,0.85), 0 0 40px rgba(255,170,70,0.65)'}}>अधूरी आहुति</div>
      <div style={{font: '800 40px Georgia, serif', color: '#ffd98a', letterSpacing: 8, textShadow: '0 4px 0 rgba(20,10,40,0.85)', marginTop: 4}}>UNFINISHED FIRE</div>
    </div>
  </AbsoluteFill>
);
