import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Puppet, RAMA, LAKSH, RAVANA} from './Puppet';

export const LeelaCastSheet: React.FC = () => {
  const t = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #9a6a3c 0%, #5a3a20 55%, #24140a 100%)'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(380 1000) scale(1.15)"><Puppet look={LAKSH} t={t} quiver /></g>
        <g transform="translate(900 1000) scale(1.15)"><Puppet look={RAMA} t={t} pose={{shR: -60, elR: -40}} /></g>
        <g transform="translate(1500 1000) scale(1.05)"><Puppet look={RAVANA} t={t} pose={{shR: -30, elR: -20}} /></g>
      </svg>
    </AbsoluteFill>
  );
};
