// Leela 3D puppet (2026-11-21, owner: "pehle wala character rakh ke thoda 3D effect do, three geometry se").
// Every part is the SAME outline as the 2D rig (Figure.tsx), extruded into a carved-wood piece with rounded
// (bevelled) edges, toon-shaded with ink outlines. Same proportions, same pose data (PoseData angles).
// Coordinates: the puppet group is flipped (scale y -1) so the 2D SVG numbers (+y down) are used as they are;
// SVG rotate(a) == rotation.z = a (degrees) inside the flipped group.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type {Char, PoseData, PoseName, Mood} from '../Figure';
import {pose} from '../Figure';

export const INK3 = '#3a1d0e';
export const GOLD3 = '#f2c14e';
export const GOLD3D = '#b9832a';
export const RED3 = '#c8372b';
const DEG = Math.PI / 180;

// ---------------------------------------------------------------- shared materials and geometry caches
let gradient: THREE.DataTexture | null = null;
const toonGradient = () => {
  if (gradient) return gradient;
  // 4 tones: deep shadow, shadow, lit, highlight (nearest filter = hard cel bands)
  const tones = [150, 205, 250, 255];
  const data = new Uint8Array(tones.length * 4);
  tones.forEach((v, i) => data.set([v, v, v, 255], i * 4));
  gradient = new THREE.DataTexture(data, tones.length, 1, THREE.RGBAFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.generateMipmaps = false;
  gradient.needsUpdate = true;
  return gradient;
};

const matCache = new Map<string, THREE.Material>();
export const toon = (color: string, opts: {outline?: number; metal?: boolean} = {}) => {
  const key = color + '|' + (opts.outline ?? 1) + '|' + (opts.metal ? 1 : 0);
  let m = matCache.get(key);
  if (!m) {
    const mm = new THREE.MeshToonMaterial({color: new THREE.Color(color), gradientMap: toonGradient()});
    if (opts.metal) mm.emissive = new THREE.Color(color).multiplyScalar(0.12);
    // OutlineEffect reads this: ink outline, thickness in screen-ish units
    mm.userData.outlineParameters = opts.outline === 0
      ? {visible: false}
      : {thickness: 0.0042 * (opts.outline ?? 1), color: new THREE.Color(INK3).toArray(), alpha: 1, keepAlive: true};
    m = mm;
    matCache.set(key, m);
  }
  return m;
};

const svgShapes = (d: string) => {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  return data.paths.flatMap((p) => SVGLoader.createShapes(p));
};

const geoCache = new Map<string, THREE.BufferGeometry>();
// extruded, bevelled piece centred on z = 0; the visible outline stays the same size as the 2D path
export const extrude = (d: string, depth: number, bevel: number) => {
  const key = `${d}|${depth}|${bevel}`;
  let g = geoCache.get(key);
  if (!g) {
    const b = Math.max(0.01, bevel);
    g = new THREE.ExtrudeGeometry(svgShapes(d), {
      depth: Math.max(0.5, depth - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.9,
      bevelOffset: -b * 0.9, bevelSegments: 5, curveSegments: 28,
    });
    g.translate(0, 0, -depth / 2 + b);
    g.computeVertexNormals();
    geoCache.set(key, g);
  }
  return g;
};

// round tube along an open SVG path (strokes: brows, necklace, sash, bow string)
export const tube = (d: string, r: number) => {
  const key = `tube|${d}|${r}`;
  let g = geoCache.get(key);
  if (!g) {
    const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
    const pts: THREE.Vector3[] = [];
    data.paths.forEach((p) => p.subPaths.forEach((sp) => sp.getPoints(40).forEach((v: THREE.Vector2) => {
      const q = new THREE.Vector3(v.x, v.y, 0);
      // drop repeated points (segment joints): a zero-length step breaks the tube frames
      if (!pts.length || pts[pts.length - 1].distanceTo(q) > 0.05) pts.push(q);
    })));
    const curve = new THREE.CatmullRomCurve3(pts);
    g = new THREE.TubeGeometry(curve, Math.max(24, pts.length), r, 10, false);
    geoCache.set(key, g);
  }
  return g;
};

// ---------------------------------------------------------------- ink outline (inverted hull)
// A second copy of the piece, pushed out along SMOOTH normals by `w` px, drawn back-faces only in ink.
// Smooth normals come from merging the split vertices, so the hull has no gaps at the bevel edges.
const hullCache = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();
const hullOf = (g: THREE.BufferGeometry) => {
  let h = hullCache.get(g);
  if (!h) {
    const c = g.clone();
    c.deleteAttribute('normal');
    if (c.getAttribute('uv')) c.deleteAttribute('uv');
    h = mergeVertices(c, 0.01);
    h.computeVertexNormals();
    hullCache.set(g, h);
  }
  return h;
};
const inkCache = new Map<number, THREE.Material>();
const inkMat = (w: number) => {
  const k = Math.round(w * 100);
  let m = inkCache.get(k);
  if (!m) {
    // polygon offset pushes the hull a little back in depth so it never pokes through the front surface (no speckles)
    const mm = new THREE.MeshBasicMaterial({color: new THREE.Color(INK3), side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2});
    mm.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${w.toFixed(2)};`);
    };
    mm.customProgramCacheKey = () => 'ink' + k;
    m = mm;
    inkCache.set(k, m);
  }
  return m;
};
const INKW = 2.4; // outline width in rig px (the 2D rig uses 4 px strokes)

// ---------------------------------------------------------------- primitives
type PartP = {d: string; c: string; depth: number; bevel?: number; z?: number; outline?: number; metal?: boolean; sx?: number};
// ink plate behind an extruded piece: same outline grown by w px, a little thinner, so only its rim shows
const plateCache = new Map<string, THREE.BufferGeometry>();
const inkPlate = (d: string, depth: number, w: number) => {
  const key = `${d}|${depth}|${w.toFixed(2)}`;
  let g = plateCache.get(key);
  if (!g) {
    const dep = Math.max(1, depth * 0.36);
    g = new THREE.ExtrudeGeometry(svgShapes(d), {depth: dep, bevelEnabled: true, bevelThickness: 0.5, bevelSize: w, bevelOffset: 0, bevelSegments: 1, curveSegments: 28});
    g.translate(0, 0, -dep / 2);
    plateCache.set(key, g);
  }
  return g;
};
const plateMat = new THREE.MeshBasicMaterial({color: new THREE.Color(INK3), side: THREE.DoubleSide});

export const Part: React.FC<PartP> = ({d, c, depth, bevel, z = 0, outline = 1, metal, sx = 1}) => {
  const g = extrude(d, depth, bevel ?? depth * 0.32);
  return (
    <group position={[0, 0, z]} scale={[sx, 1, 1]}>
      <mesh geometry={g} material={toon(c, {outline: 0, metal})} />
      {outline > 0 && <mesh geometry={inkPlate(d, depth, INKW * outline)} material={plateMat} />}
    </group>
  );
};
export const Stroke: React.FC<{d: string; c: string; w: number; z?: number; outline?: number; metal?: boolean}> = ({d, c, w, z = 0, outline = 0, metal}) => {
  const g = tube(d, w / 2);
  return (
    <group position={[0, 0, z]}>
      <mesh geometry={g} material={toon(c, {outline: 0, metal})} />
      {outline > 0 && <mesh geometry={g} material={inkMat(INKW * outline)} />}
    </group>
  );
};
const sphereGeo = new THREE.SphereGeometry(1, 24, 16);
export const Ball: React.FC<{x: number; y: number; z: number; r: number; c: string; outline?: number; sz?: number; metal?: boolean}> = ({x, y, z, r, c, outline = 0.5, sz = 1, metal}) => (
  <group position={[x, y, z]} scale={[r, r, r * sz]}>
    <mesh geometry={sphereGeo} material={toon(c, {outline: 0, metal})} />
    {outline > 0 && <mesh geometry={sphereGeo} material={inkMat((INKW * outline) / Math.max(2, r))} />}
  </group>
);
const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 20);
// brass joint pin: short cylinder pointing at the camera (the puppet's pivot)
export const Pin3: React.FC<{x?: number; y?: number; z: number; r?: number}> = ({x = 0, y = 0, z, r = 6}) => (
  <group position={[x, y, z]}>
    <mesh geometry={cylGeo} material={toon('#cda84b', {outline: 0.5, metal: true})} rotation={[Math.PI / 2, 0, 0]} scale={[r, 8, r]} />
    <mesh geometry={sphereGeo} material={toon('#f2d27a', {outline: 0, metal: true})} position={[0, 0, 4]} scale={[r * 0.55, r * 0.55, r * 0.4]} />
  </group>
);
const torusGeo = new THREE.TorusGeometry(1, 0.32, 12, 28);
export const Ring: React.FC<{x: number; y: number; z: number; r: number; c: string}> = ({x, y, z, r, c}) => (
  <mesh geometry={torusGeo} material={toon(c, {outline: 0.5, metal: true})} position={[x, y, z]} scale={[r, r, r]} />
);

// ---------------------------------------------------------------- 2D path builders (copied from Figure.tsx so the silhouettes match)
const limbD = (L: number, w0: number, wm: number, w1: number, at = 0.35) =>
  `M ${-w0 / 2} 0 C ${-wm / 2 - 2} ${L * at} ${-w1 / 2 - 1} ${L * 0.8} ${-w1 / 2} ${L} Q 0 ${L + w1 * 0.6} ${w1 / 2} ${L} C ${w1 / 2 + 1} ${L * 0.8} ${wm / 2 + 2} ${L * at} ${w0 / 2} 0 Q 0 ${-w0 * 0.6} ${-w0 / 2} 0 Z`;
const FOOT = 'M -13 -6 Q -15 12 -7 17 L 30 17 Q 37 13 30 7 Q 16 1 11 -6 Z';
const rrect = (x: number, y: number, w: number, h: number, r: number) =>
  `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
const ellipseD = (cx: number, cy: number, rx: number, ry: number) =>
  `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;

// gold band (anklet / armlet) wrapped around a limb
const Band3: React.FC<{y: number; w: number; z: number; th: number}> = ({y, w, z, th}) => (
  <group>
    <Part d={rrect(-w / 2 - 2, y - 5, w + 4, 10, 4)} c={GOLD3} depth={th + 6} bevel={3} z={z} metal outline={0.5} />
    <Ball x={0} y={y} z={z + th / 2 + 3} r={2.6} c={RED3} outline={0} />
  </group>
);

// ---------------------------------------------------------------- hand
const Hand3: React.FC<{k: PoseData['handL']; skin: string; dark: string; th: number}> = ({k, skin, th}) => {
  const bangle = (
    <group>
      <Part d={rrect(-13, -7, 26, 9, 4)} c={GOLD3} depth={th + 6} bevel={3} metal outline={0.5} />
      <Part d={rrect(-13, -14, 26, 6, 3)} c={RED3} depth={th + 4} bevel={2.5} outline={0.5} />
    </group>
  );
  if (k === 'open' || k === 'flat') {
    return (
      <group>
        <Part d="M -12 0 Q -15 16 -12 26 L 12 26 Q 15 16 12 0 Z" c={skin} depth={th} bevel={5} />
        {[-9, -3, 3, 9].map((x, i) => <Part key={i} d={rrect(x - 3.4, 22, 6.8, k === 'flat' ? 20 : 18 + (i === 1 || i === 2 ? 4 : 0), 3.4)} c={skin} depth={th * 0.8} bevel={3} outline={0.6} />)}
        <Stroke d="M 12 8 Q 24 10 24 20" c={skin} w={6} z={0} outline={0.7} />
        <Ball x={0} y={14} z={th / 2} r={4} c={RED3} sz={0.3} outline={0} />
        {bangle}
      </group>
    );
  }
  if (k === 'fist' || k === 'point') {
    return (
      <group>
        <Part d="M -13 0 Q -17 14 -13 28 Q 0 34 13 28 Q 17 14 13 0 Z" c={skin} depth={th + 2} bevel={7} />
        {k === 'point' && <Part d={rrect(4, 20, 7.5, 26, 3.7)} c={skin} depth={th * 0.7} bevel={3} />}
        {bangle}
      </group>
    );
  }
  return (
    <group>
      <Part d="M -12 0 Q -16 16 -10 28 Q 0 36 10 30 Q 16 20 12 0 Z" c={skin} depth={th} bevel={6} />
      <Part d="M 10 14 Q 22 18 18 30 Q 12 34 8 28 Z" c={skin} depth={th * 0.7} bevel={3} z={2} />
      {bangle}
    </group>
  );
};

// ---------------------------------------------------------------- bow (Rama's), in the hand frame
const Bow3: React.FC<{z: number; up: number}> = ({z, up}) => (
  <group position={[0, 14, z]} rotation={[0, 0, up * DEG]}>
    <Stroke d="M -6 -190 Q 54 0 -6 190" c="#7a4a1c" w={10} outline={0.7} />
    <Stroke d="M -6 -190 q -12 -10 -4 -22" c={GOLD3} w={5} metal outline={0.4} />
    <Stroke d="M -6 190 q -12 10 -4 22" c={GOLD3} w={5} metal outline={0.4} />
    {[-0.7, -0.35, 0, 0.35, 0.7].map((k) => <Ball key={k} x={-6 + 60 * (1 - k * k) * 0.5} y={k * 190} z={4} r={3.2} c={GOLD3} metal outline={0} />)}
    <Stroke d="M -6 -190 L -6 190" c="#f5e6c8" w={2} />
  </group>
);

// ---------------------------------------------------------------- limbs
type LegP = {x: number; hip: number; kn: number; foot: number; c: Char; front: boolean; z: number};
const Leg3: React.FC<LegP> = ({x, hip, kn, foot, c, front, z}) => {
  const sk = front ? c.skin : c.skinD;
  const cl = front ? c.lc : c.lcD;
  const short = ['dhoti', 'pitambar', 'valkala', 'tiger', 'loin'].includes(c.lower);
  const L1 = 124, L2 = 126, th = 40;
  return (
    <group position={[x, 0, z]} rotation={[0, 0, hip * DEG]}>
      <Part d={limbD(L1, c.body === 'stout' ? 50 : 44, c.body === 'stout' ? 56 : 48, 32, 0.3)} c={short || c.lower === 'robe' ? cl : sk} depth={th + 6} />
      {short && c.lower !== 'loin' && <Stroke d={`M -22 ${L1 * 0.62} Q 0 ${L1 * 0.84} 22 ${L1 * 0.62}`} c={front ? c.trim : c.lcD} w={9} z={(th + 6) / 2 - 2} outline={0.5} />}
      <group position={[0, L1, 0]} rotation={[0, 0, kn * DEG]}>
        <Part d={limbD(L2, 31, 33, 20, 0.28)} c={c.lower === 'robe' ? cl : sk} depth={th - 6} />
        <Band3 y={L2 * 0.92} w={22} z={0} th={th - 6} />
        <group position={[0, L2 + 4, 0]} rotation={[0, 0, foot * DEG]}>
          <Part d={FOOT} c={sk} depth={th - 2} bevel={9} />
          <Ball x={6} y={8} z={(th - 2) / 2} r={3} c={RED3} sz={0.3} outline={0} />
        </group>
        <Pin3 z={(th - 6) / 2 + 2} r={6} />
      </group>
    </group>
  );
};

type ArmP = {x: number; y: number; sh: number; el: number; wr: number; hand: PoseData['handL']; c: Char; front: boolean; z: number; item?: string; base?: number; itemZ?: number};
const Arm3: React.FC<ArmP> = ({x, y, sh, el, wr, hand, c, front, z, item, base = 0, itemZ}) => {
  const up = -(base + sh + el + wr);
  const sk = front ? c.skin : c.skinD;
  const thin = c.body === 'female' || c.body === 'child' || c.body === 'lean';
  const L1 = c.body === 'child' ? 80 : 94, L2 = c.body === 'child' ? 74 : 88, th = thin ? 26 : 32;
  return (
    <group position={[x, y, z]} rotation={[0, 0, sh * DEG]}>
      <Part d={limbD(L1, thin ? 26 : 33, thin ? 27 : 36, thin ? 20 : 24, 0.36)} c={sk} depth={th} />
      <Band3 y={L1 * 0.22} w={thin ? 24 : 32} z={0} th={th} />
      <group position={[0, L1, 0]} rotation={[0, 0, el * DEG]}>
        <Part d={limbD(L2, thin ? 20 : 25, thin ? 21 : 27, thin ? 16 : 19, 0.3)} c={sk} depth={th - 4} />
        <group position={[0, L2 + 2, 0]} rotation={[0, 0, wr * DEG]}>
          {item === 'bow' && <Bow3 z={itemZ ?? -th / 2 - 6} up={up} />}
          <Hand3 k={hand} skin={sk} dark={c.skinD} th={th - 8} />
        </group>
        <Pin3 y={L2} z={(th - 4) / 2 + 2} r={4.5} />
      </group>
      <Pin3 y={L1} z={th / 2 + 2} r={5.5} />
      <Pin3 z={th / 2 + 2} r={7} />
    </group>
  );
};

// ---------------------------------------------------------------- head (profile facing +x)
const Head3: React.FC<{c: Char; mood: Mood; blink: number; talk: number; t: number}> = ({c, mood, blink, talk, t}) => {
  const fem = c.face === 'female';
  const HD = 66; // head thickness
  const F = HD / 2; // front surface z
  const nose = fem ? 'L 47 -8 Q 58 8 54 14 Q 50 18 48 19' : c.nose === 'hook' ? 'L 47 -6 Q 62 4 63 15 Q 62 23 52 22' : c.nose === 'broad' ? 'L 47 -6 L 59 10 Q 67 19 56 23 L 50 21' : 'L 47 -6 L 61 13 Q 63 18 55 20 L 51 21';
  const chin = c.jaw === 'square' ? 'Q 56 36 54 46 L 40 60 L 10 60' : c.jaw === 'narrow' ? 'Q 48 36 42 46 Q 30 57 10 57' : fem ? 'Q 50 34 46 42 Q 34 54 10 54' : 'Q 52 36 48 44 Q 36 58 10 58';
  const face = `M -44 -18 Q -46 -60 0 -62 Q 40 -60 46 -22 ${nose} Q 54 24 50 28 ${chin} Q -30 56 -42 22 Z`;
  const open = Math.max(0.05, (mood === 'sad' ? 0.62 : mood === 'angry' ? 0.8 : mood === 'smile' ? 0.75 : 1) * blink);
  const h = 11 * (fem ? 1.08 : 1) * open;
  const brow = mood === 'angry' ? 'M -14 -26 Q 6 -24 28 -14' : mood === 'sad' ? 'M -14 -16 Q 6 -30 28 -24' : mood === 'wonder' ? 'M -14 -24 Q 6 -40 28 -26' : 'M -14 -20 Q 6 -33 28 -21';
  const sw = Math.sin(t / 30) * 3;
  const mouth = talk > 0.15 ? null : mood === 'smile' ? 'M 33 30 Q 41 37 48 28' : mood === 'sad' ? 'M 34 34 Q 41 28 47 32' : mood === 'angry' ? 'M 33 33 L 48 30' : 'M 34 31 Q 41 34 47 30';
  return (
    <group>
      {/* long hair falling behind the head */}
      {c.hair === 'long' && <Part d={`M -36 -40 Q -78 10 ${-60 + sw} 96 Q -40 80 -26 40 Q -20 10 -10 -20 Z`} c={c.hc} depth={HD * 0.7} z={-10} />}
      {c.hair === 'braid' && (
        <group position={[0, 0, -6]}>
          <Part d="M -38 -40 Q -60 0 -50 40 Q -36 30 -26 0 Z" c={c.hc} depth={HD * 0.7} />
          {Array.from({length: 7}, (_, i) => <Ball key={i} x={-52 + Math.sin(i + t / 30) * 3} y={44 + i * 22} z={0} r={12.5 - i * 0.8} c={c.hc} sz={0.8} outline={0.9} />)}
          <Part d="M -52 196 l -8 22 l 16 0 Z" c={RED3} depth={10} bevel={3} />
          {[[-50, 30], [-40, 10], [-30, -10]].map(([x, y], i) => <Ball key={i} x={x} y={y} z={HD * 0.35 + 2} r={4} c="#ffffff" outline={0} />)}
        </group>
      )}
      <Part d={face} c={c.skin} depth={HD} bevel={20} />
      {/* cheek blush */}
      <Ball x={16} y={20} z={F - 1} r={11} c={'#' + new THREE.Color(c.skin).lerp(new THREE.Color('#ff8a7a'), fem ? 0.42 : 0.28).getHexString()} sz={0.08} outline={0} />
      {mouth && <Stroke d={mouth} c={fem ? '#b8323a' : '#7a2a20'} w={fem ? 4 : 3.4} z={F - 2} outline={0.3} />}
      {talk > 0.15 && <Part d={`M 40 28 Q 48 ${30 + talk * 6} 42 ${34 + talk * 7} Q 36 32 40 28 Z`} c="#5a1a14" depth={6} bevel={1} z={F - 1} />}
      {/* ear + kundal */}
      <Part d="M -8 -8 Q -21 2 -8 16 Q -2 4 -8 -8 Z" c={c.skinD} depth={12} bevel={4} z={F - 2} outline={0.5} />
      <Ring x={-10} y={30} z={F + 2} r={9} c={GOLD3} />
      <Ball x={-10} y={30} z={F + 4} r={3.4} c={c.gem ?? RED3} outline={0} />
      {fem && <><Ring x={52} y={16} z={F + 3} r={6} c={GOLD3} /><Ball x={34} y={-36} z={F + 1} r={4.2} c={RED3} sz={0.4} outline={0} /></>}
      {/* tilak */}
      {c.tilak === 'u' && <><Stroke d="M 30 -46 L 34 -24 L 42 -24 L 44 -46" c="#f4efe2" w={3.2} z={F - 1} outline={0} /><Stroke d="M 37 -42 L 38 -22" c={RED3} w={3.2} z={F} outline={0} /></>}
      {c.tilak === 'line' && <Stroke d="M 36 -42 L 39 -20" c={RED3} w={4} z={F - 1} outline={0} />}
      {c.tilak === 'dot' && <Ball x={37} y={-30} z={F - 1} r={4} c={RED3} sz={0.3} outline={0} />}
      {(c.moustache) && <Part d="M 31 26 Q 44 23 54 27 Q 42 33 31 29 Z" c={c.hc} depth={8} bevel={2} z={F - 2} />}
      {/* eye: almond white, iris, catch-light, outer flick, brow */}
      <group position={[20, -6, F - 2]}>
        <Part d={`M -16 0 Q 0 ${-h * 1.6} 22 -2 Q 6 ${h * 1.1} -16 0 Z`} c="#fff8ea" depth={6} bevel={2} outline={0} />
        <Stroke d={`M -16 0 Q 0 ${-h * 1.6} 22 -2 Q 6 ${h * 1.1} -16 0`} c={INK3} w={2.6} z={2} />
        {open > 0.2 && <Ball x={5} y={-1} z={3} r={7.4 * Math.min(1, open * 1.3)} c="#1a0f0a" sz={0.35} outline={0} />}
        {open > 0.2 && <Ball x={7.6} y={-4} z={6} r={2.4} c="#ffffff" sz={0.3} outline={0} />}
        <Stroke d="M 21 -2 L 32 -9" c={INK3} w={3} z={1} outline={0} />
        {fem && <Stroke d="M 14 -7 l 4 -7 M 19 -5 l 6 -6" c={INK3} w={2} z={1} outline={0} />}
        <Stroke d={brow} c={INK3} w={4} z={2} outline={0} />
      </group>
      <Crown3 c={c} HD={HD} />
    </group>
  );
};

const Crown3: React.FC<{c: Char; HD: number}> = ({c, HD}) => {
  if (c.crown === 'queen') {
    const gem = c.gem ?? RED3, F = (HD + 4) / 2;
    return (
      <group>
        <Part d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -46 -20 -38 Q -36 -30 -46 -16 Z" c={c.hc} depth={HD + 4} bevel={14} />
        <Part d="M -40 -38 Q 0 -60 42 -36 L 34 -70 L 22 -60 L 12 -84 L 0 -64 L -12 -84 L -22 -60 L -34 -70 Z" c={GOLD3} depth={HD * 0.55} bevel={4} metal />
        {[[12, -84], [-12, -84], [34, -70], [-34, -70]].map(([x, y], i) => <Ball key={i} x={x} y={y} z={HD * 0.27} r={4.4} c={gem} outline={0} />)}
        <Stroke d="M 30 -46 Q 36 -40 38 -30" c={GOLD3} w={3} z={F} metal />
        <Ball x={38} y={-27} z={F} r={5} c={gem} outline={0.4} />
      </group>
    );
  }
  if (c.crown === 'none' || !c.crown) {
    return <Part d="M -46 -16 Q -48 -64 0 -66 Q 38 -64 44 -30 Q 10 -46 -20 -38 Q -36 -30 -46 -16 Z" c={c.hc} depth={HD + 6} bevel={14} />;
  }
  const gem = c.gem ?? RED3;
  const tall = c.crown === 'ravana' ? 1.12 : c.crown === 'indra' ? 1.2 : c.crown === 'king' ? 0.92 : 1;
  const wide = c.crown === 'king' ? 1.14 : 1;
  const F = (HD + 8) / 2;
  return (
    <group scale={[wide, tall, 1]}>
      <Part d="M -46 -40 L -40 -80 L -26 -96 L -20 -132 L -8 -150 L 0 -186 L 10 -150 L 22 -132 L 28 -96 L 42 -80 L 48 -40 Q 0 -60 -46 -40 Z" c={GOLD3} depth={HD + 8} bevel={5} metal />
      {[-80, -110, -140].map((y, i) => <Stroke key={i} d={`M ${-36 + i * 10} ${y} Q 4 ${y - 10} ${38 - i * 10} ${y}`} c={GOLD3D} w={6} z={F + 1} metal />)}
      <Ball x={2} y={-66} z={F - 2} r={9} c={gem} sz={0.5} outline={0} />
      {[[-30, -56], [-16, -60], [18, -60], [32, -56]].map(([x, y], i) => <Ball key={i} x={x} y={y} z={F - 3} r={3.2} c={RED3} sz={0.5} outline={0} />)}
      <Stroke d="M 0 -186 Q 14 -200 4 -212" c={GOLD3} w={4} metal />
      {c.crown === 'rama' && <Part d="M 30 -120 q 26 -16 30 6 q -14 -2 -26 8 Z" c={RED3} depth={10} bevel={3} z={F - 8} />}
    </group>
  );
};

// ---------------------------------------------------------------- torso + waist
const Torso3: React.FC<{c: Char; br: number}> = ({c, br}) => {
  const fem = c.body === 'female';
  const sh = fem ? 48 : c.body === 'stout' ? 70 : 62;
  const wa = fem ? 28 : c.body === 'stout' ? 60 : 38;
  const top = -168;
  const TD = 72; // chest thickness
  const F = TD / 2;
  const d = `M ${-wa} -2 C ${-wa - 8} -60 ${-sh - 4} ${top + 58} ${-sh} ${top + 18} Q ${-sh * 0.5} ${top - 4} 0 ${top - 4} Q ${sh * 0.5} ${top - 4} ${sh} ${top + 18} C ${sh + 4} ${top + 58} ${wa + 8} -60 ${wa} -2 Z`;
  const sc = 1 + br * 0.012;
  // garland bead positions on the 2D quadratic curve
  const beads = c.garland ? Array.from({length: 25}, (_, i) => {
    const a = i / 24;
    return [(1 - a) * (1 - a) * (-sh * 0.8) + a * a * (sh * 0.8), (1 - a) * (1 - a) * (top + 16) + 2 * a * (1 - a) * (top + 250) + a * a * (top + 16)];
  }) : [];
  return (
    <group scale={[sc, 1 + br * 0.008, 1]}>
      <Part d={d} c={c.upper === 'robe' || c.upper === 'fur' ? (c.uc ?? c.lc) : c.skin} depth={TD} bevel={26} />
      {!fem && (!c.upper || c.upper === 'none') && <Stroke d={`M -40 ${top + 50} Q -20 ${top + 66} 0 ${top + 56} Q 20 ${top + 66} 40 ${top + 50}`} c={c.skinD} w={3} z={F - 4} outline={0} />}
      {c.upper === 'blouse' && <Part d={`M ${-sh} ${top + 18} Q 0 ${top - 6} ${sh} ${top + 18} L ${sh - 4} ${top + 72} Q 0 ${top + 86} ${-sh + 4} ${top + 72} Z`} c={c.uc ?? RED3} depth={TD + 6} bevel={26} />}
      {/* necklace: gold rope + red stones */}
      <Stroke d={`M -32 ${top + 6} Q 0 ${top + 48} 32 ${top + 6}`} c={GOLD3} w={7} z={F - 6} metal />
      {[[-22, top + 24], [-11, top + 34], [0, top + 38], [11, top + 34], [22, top + 24]].map(([x, y], i) => <Ball key={i} x={x} y={y} z={F - 2} r={4.2} c={c.gem ?? RED3} outline={0} />)}
      {/* garland: real beads draped over the chest */}
      {beads.map(([x, y], i) => {
        const depthAt = F - 8 + Math.sin((i / 24) * Math.PI) * 10;
        return <Ball key={i} x={x} y={y} z={depthAt} r={7.5} c={i % 3 === 1 ? '#f6c34a' : (c.garland as string)} outline={0} />;
      })}
      {/* sacred thread */}
      {!fem && (!c.upper || c.upper === 'none') && <Stroke d={`M ${-sh + 10} ${top + 14} Q 0 ${top + 80} ${wa + 4} -10`} c="#f4efe2" w={3} z={F - 3} outline={0.2} />}
    </group>
  );
};

const Waist3: React.FC<{c: Char}> = ({c}) => {
  const fem = c.body === 'female';
  const wa = fem ? 30 : c.body === 'stout' ? 62 : 40;
  const WD = 80, F = WD / 2;
  return (
    <group>
      <Part d={`M ${-wa - 6} -24 Q 0 -14 ${wa + 6} -24 L ${wa + 14} 30 Q 0 44 ${-wa - 14} 30 Z`} c={c.lc} depth={WD} bevel={22} />
      {(c.lower === 'dhoti' || c.lower === 'pitambar') && (
        <group position={[0, 0, F + 2]}>
          <Part d="M 4 -12 Q 18 40 6 110 L 26 110 Q 36 40 22 -12 Z" c={c.lcD} depth={10} bevel={4} />
          {[10, 16].map((x) => <Stroke key={x} d={`M ${x} -6 Q ${x + 8} 40 ${x + 2} 104`} c={c.lc} w={2} z={6} outline={0} />)}
          <Part d={rrect(5, 101, 22, 6, 2)} c={c.trim} depth={12} bevel={2} />
        </group>
      )}
      <Part d={rrect(-wa - 8, -30, wa * 2 + 16, 16, 6)} c={GOLD3} depth={WD + 8} bevel={6} metal />
      <Ball x={0} y={-22} z={F + 4} r={6} c={c.gem ?? RED3} sz={0.6} outline={0} />
      {[-wa + 6, -wa / 2 + 4, wa / 2 - 4, wa - 6].map((x) => <Part key={x} d={`M ${x} -14 l -3 12 l 6 0 Z`} c={GOLD3} depth={6} bevel={1.5} z={F + 2} metal outline={0} />)}
    </group>
  );
};

// ---------------------------------------------------------------- saree (spans both legs; needs the feet)
const fk = (x: number, a: number, k: number): [number, number] => {
  const L1 = 124, L2 = 130;
  return [x - L1 * Math.sin(a * DEG) - L2 * Math.sin((a + k) * DEG), L1 * Math.cos(a * DEG) + L2 * Math.cos((a + k) * DEG)];
};
const Skirt3: React.FC<{c: Char; fl: [number, number]; fr: [number, number]}> = ({c, fl, fr}) => {
  const xl = Math.min(fl[0], fr[0]) - 40, xr = Math.max(fl[0], fr[0]) + 46;
  const y = Math.max(fl[1], fr[1]) - 26;
  const SD = 96, F = SD / 2;
  return (
    <group>
      <Part d={`M -44 -24 Q 0 -14 44 -24 Q 60 ${y * 0.5} ${xr} ${y} Q ${(xl + xr) / 2} ${y + 14} ${xl} ${y} Q -60 ${y * 0.5} -44 -24 Z`} c={c.lc} depth={SD} bevel={30} />
      {[-0.6, -0.2, 0.2, 0.5].map((k) => <Stroke key={k} d={`M ${k * 40} -14 Q ${k * 60 + 6} ${y * 0.6} ${(xl + xr) / 2 + k * (xr - xl) * 0.45} ${y + 6}`} c={c.lcD} w={3.4} z={F - 3} />)}
      <Stroke d={`M ${xl + 4} ${y - 4} Q ${(xl + xr) / 2} ${y + 10} ${xr - 4} ${y - 4}`} c={c.trim} w={11} z={F - 6} outline={0.4} />
      {Array.from({length: 7}, (_, i) => <Ball key={i} x={xl + 14 + (i * (xr - xl - 28)) / 6} y={y + 3} z={F + 1} r={2.8} c={GOLD3} metal outline={0} />)}
      <Part d={rrect(-40, -30, 80, 14, 6)} c={GOLD3} depth={SD + 6} bevel={6} metal />
    </group>
  );
};

// ---------------------------------------------------------------- whole puppet
export const Puppet3D: React.FC<{c: Char; p?: PoseData | PoseName; t?: number; mood?: Mood; talk?: number; rods?: boolean}> = ({c, p = 'stand', t = 0, mood = 'calm', talk = 0, rods = true}) => {
  const P0 = typeof p === 'string' ? pose(p, t) : p;
  const br = Math.sin(t / 22);
  const sway = Math.sin(t / 45) * 1.2;
  const blinkPh = (t + c.id.length * 17) % 120;
  const blink = blinkPh < 4 ? Math.abs(blinkPh - 2) / 2 : 1;
  const legX = c.body === 'stout' ? 26 : 19;
  const fem = c.body === 'female';
  const torsoTop = -168;
  const shY = torsoTop + 18;
  const shX = fem ? 44 : c.body === 'stout' ? 64 : 56;
  const body = P0.torso - P0.pelvis + sway;
  return (
    // flip y so SVG numbers work; the whole figure stands with its feet at y = 0 (ground)
    <group scale={[1, -1, 1]}>
      {rods && P0.rot === undefined && (
        <group position={[P0.ox ?? 0, 0, -60]}>
          <mesh geometry={cylGeo} material={toon('#2a1a10', {outline: 0})} position={[0, P0.hipY + 180, 0]} scale={[2.2, 360, 2.2]} />
        </group>
      )}
      <group position={[P0.ox ?? 0, P0.hipY, 0]} rotation={[0, 0, ((P0.rot ?? 0) + P0.pelvis + sway * 0.4) * DEG]}>
        {c.lower !== 'saree' && <Leg3 x={-legX} hip={P0.hipL} kn={P0.knL} foot={P0.footL} c={c} front={false} z={-30} />}
        <group rotation={[0, 0, body * DEG]}>
          <Arm3 x={-shX} y={shY} sh={P0.shL} el={P0.elL} wr={P0.wrL} hand={P0.handL} c={c} front={false} z={-44} item={c.itemL} base={body} itemZ={30} />
          {c.shawl && <Part d={`M ${-shX + 6} ${shY - 4} Q ${-shX - 30} ${shY + 120} ${-shX - 12 + sway * 3} ${shY + 260} L ${-shX + 14} ${shY + 250} Q ${-shX + 4} ${shY + 120} ${-shX + 24} ${shY + 6} Z`} c={c.shawl} depth={14} bevel={5} z={-44} />}
          <Torso3 c={c} br={br} />
        </group>
        {c.lower !== 'saree' && <Leg3 x={legX} hip={P0.hipR} kn={P0.knR} foot={P0.footR} c={c} front z={30} />}
        {c.lower === 'saree' ? (
          <group>
            {([[-legX, P0.hipL, P0.knL, -26], [legX, P0.hipR, P0.knR, 26]] as const).map(([x, a, k, zz], i) => {
              const [fx, fy] = fk(x, a, k);
              return (
                <group key={i} position={[fx, fy - 4, zz]}>
                  <Part d={FOOT} c={i ? c.skin : c.skinD} depth={34} bevel={8} />
                  <Part d={rrect(-12, -8, 26, 6, 3)} c={GOLD3} depth={38} bevel={2.5} metal outline={0.5} />
                </group>
              );
            })}
            <Skirt3 c={c} fl={fk(-legX, P0.hipL, P0.knL)} fr={fk(legX, P0.hipR, P0.knR)} />
          </group>
        ) : <group position={[0, 0, 24]}><Waist3 c={c} /></group>}
        <group rotation={[0, 0, body * DEG]}>
          {(c.shawl || c.lower === 'saree') && <Part d={`M ${shX - 6} ${shY - 6} Q 10 ${shY + 40} ${-shX + 4} -30 L ${-shX + 26} -20 Q 18 ${shY + 64} ${shX + 6} ${shY + 10} Z`} c={c.shawl ?? c.lc} depth={12} bevel={4} z={fem ? 44 : 40} />}
          {/* neck */}
          <Part d={rrect(-14, torsoTop - 26, 28, 30, 6)} c={c.skin} depth={40} bevel={10} z={0} />
          <group position={[4, torsoTop - 70, 0]} rotation={[0, 0, (P0.head + Math.sin(t / 40) * 1.2) * DEG]} scale={[1.14, 1.14, 1.14]}>
            <Head3 c={c} mood={mood} blink={blink} talk={talk} t={t} />
          </group>
          <Pin3 y={torsoTop - 12} z={22} r={5} />
          <Arm3 x={shX} y={shY} sh={P0.shR} el={P0.elR} wr={P0.wrR} hand={P0.handR} c={c} front z={70} item={c.itemR} base={body} />
        </group>
        <Pin3 x={legX} z={56} r={7} />
      </group>
    </group>
  );
};

export const useMemoNoop = useMemo; // keep React import used in some bundlers
