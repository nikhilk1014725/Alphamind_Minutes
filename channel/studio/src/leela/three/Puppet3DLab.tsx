// Stills / test clips for the 3D Leela puppet (2026-11-21). Left: the original 2D puppet, right: the 3D one.
import React, {useEffect, useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFrame, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {OutlineEffect} from 'three/examples/jsm/effects/OutlineEffect.js';
import {Figure} from '../Figure';
import type {PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Puppet3D} from './Puppet3D';

// renders through OutlineEffect (ink outlines) instead of the plain renderer
const OutlineRender: React.FC = () => {
  const {gl, scene, camera} = useThree();
  const effect = useMemo(() => new OutlineEffect(gl, {defaultThickness: 0.004, defaultColor: [0.23, 0.11, 0.05]}), [gl]);
  useFrame(() => effect.render(scene, camera), 1);
  return null;
};

const CameraRig: React.FC<{yaw: number; pitch: number; dist: number; target: [number, number, number]}> = ({yaw, pitch, dist, target}) => {
  const {camera} = useThree();
  useEffect(() => {
    const y = (yaw * Math.PI) / 180, p = (pitch * Math.PI) / 180;
    camera.position.set(target[0] + Math.sin(y) * Math.cos(p) * dist, target[1] + Math.sin(p) * dist, target[2] + Math.cos(y) * Math.cos(p) * dist);
    camera.lookAt(new THREE.Vector3(...target));
    camera.updateProjectionMatrix();
  }, [camera, yaw, pitch, dist, target]);
  return null;
};

export type Puppet3DLabProps = {who?: string; pose?: PoseName; yaw?: number; pitch?: number; compare?: boolean; spin?: boolean};

export const Puppet3DLab: React.FC<Puppet3DLabProps> = ({who = 'rama', pose = 'bless', yaw = 12, pitch = 3, compare = true, spin = false}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const e = CAST[who] ?? CAST.rama;
  const yawNow = spin ? yaw + Math.sin(frame / 40) * 30 : yaw;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #6b3315 0%, #3a1a0b 55%, #170a04 100%)'}}>
      {compare && (
        <AbsoluteFill>
          <svg width={width / 2} height={height} viewBox={`-480 -820 960 1080`} style={{position: 'absolute', left: 0, top: 0}}>
            <ellipse cx={0} cy={6} rx={170} ry={18} fill="#000" opacity={0.35} />
            <Figure c={e.c} p={pose} t={frame} mood={e.mood ?? 'calm'} />
          </svg>
          <div style={{position: 'absolute', left: 0, width: width / 2, bottom: 40, textAlign: 'center', color: '#f6e3b8', fontFamily: 'Georgia', fontSize: 34}}>2D (purana)</div>
          <div style={{position: 'absolute', left: width / 2, width: width / 2, bottom: 40, textAlign: 'center', color: '#f6e3b8', fontFamily: 'Georgia', fontSize: 34}}>3D (naya)</div>
        </AbsoluteFill>
      )}
      <div style={{position: 'absolute', left: compare ? width / 2 : 0, top: 0, width: compare ? width / 2 : width, height, filter: 'drop-shadow(0 0 16px rgba(255, 210, 110, 0.55)) drop-shadow(0 0 5px rgba(242, 193, 78, 0.35))'}}>
        <ThreeCanvas width={compare ? width / 2 : width} height={height} gl={{antialias: true, alpha: true}} camera={{fov: 24, near: 10, far: 20000, position: [0, 0, 2650]}}>
          <ambientLight color="#ffffff" intensity={0.55} />
                    {/* warm key from the front-left (stage lamp) */}
          <directionalLight color="#fff6e8" intensity={1.25} position={[-700, 900, 1800]} />
          {/* gold rim from behind (the Leela back-glow) */}
          <directionalLight color="#ffc35a" intensity={0.7} position={[600, 500, -1500]} />
          {/* the camera stays on the z axis; the stage turns instead (yaw), tilted by pitch, centred on the puppet */}
          <group rotation={[(pitch * Math.PI) / 180, (-yawNow * Math.PI) / 180, 0]}>
            <group position={[0, -330, 0]}>
              {/* ground shadow */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 1, 0]}>
                <circleGeometry args={[190, 48]} />
                <meshBasicMaterial color="#000000" transparent opacity={0.35} />
              </mesh>
              <Puppet3D c={e.c} p={pose} t={frame} mood={e.mood ?? 'calm'} />
            </group>
          </group>
        </ThreeCanvas>
      </div>
    </AbsoluteFill>
  );
};
