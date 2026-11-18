import React from 'react';

// Nala and Nila, vanara engineers (Sugriva's ministers who build the bridge). Soft style, sketch-based draft (2026-11-16).
// Own shapes, self-contained. Does not edit SoftPuppet, Mannequin, Ornate, Hanuman, Sugriva*, Angada*, Root.
// Look from bible-media/07-vanara-counsellors.png (grey monkey with blue dhoti and tail, golden monkey with gold band).
// Nala: senior, golden-brown fur, bigger ears, heavy brow, saffron dhoti, gold armlets and bands, rolled map (naksha) in hand.
// Nila: grey fur, slimmer and shorter, younger face, indigo cotton dhoti, plain gold head band, carved stone block in hand.
// Owner rules (2026-11-16): monkey face (muzzle, brow ridge, round ears, fur ruff), not human, no red face.
//   Head band: lower edge on the forehead line, band top covers the skull top. No float, no gap.
//   Limbs tapered and natural (no tube or ring joints). Hands clean.
// Units: feet on the ground at y=0, centred on x=0, crown top about y=-533. Hero: scale 1.3 in a 1920x1080 frame.

export const NN = {
  ink: '#2A1A0E',
  eyeWhite: '#FFFFFF',
  iris: '#1E120A',
  gold: '#E2AE3F',
  goldLight: '#F9DA7E',
  goldDark: '#A06F1C',
  ruby: '#C21F2E',
  emerald: '#2E8B6A',
  paper: '#F4E6C2',
  paperDark: '#D8C08A',
  mapLine: '#8A6A3A',
  stone: '#6A5F57',
  stoneLight: '#8C8074',
  stoneDark: '#3F3832',
  cream: '#EFE4C8',
  sky1: '#F7C98A',
  sky2: '#F2A065',
  sky3: '#E4784A',
  sun: '#FBE3A4',
  sea: '#6E9AAE',
  seaLight: '#9DBFCB',
  ground: '#6A5340',
  groundDark: '#44342A',
};

export type Who = 'nala' | 'nila';
export type NNOpts = {who?: Who; outline?: boolean; mono?: string};
type St = {ol: boolean; ink: string; mono?: string};
type P = [number, number];

type Cfg = {
  fur: string;
  furDark: string;
  furLight: string;
  face: string;
  faceShade: string;
  muzzle: string;
  nosePad: string;
  dhoti: string;
  dhotiDark: string;
  dhotiKind: 'saffron' | 'indigo';
  bodyK: number;
  limbK: number;
  headK: number;
  earR: number;
  ruffK: number;
  muzRx: number;
  muzRy: number;
  age: boolean;
  ruby: boolean;
  chain: boolean;
  prop: 'scroll' | 'stone';
  tailW: number;
  shadowRx: number;
};

const CFG: Record<Who, Cfg> = {
  nala: {
    fur: '#B57636',
    furDark: '#7E4B1E',
    furLight: '#D9A260',
    face: '#E4BE8C',
    faceShade: '#C9965F',
    muzzle: '#F5DFB5',
    nosePad: '#5E3418',
    dhoti: '#E38A2A',
    dhotiDark: '#A65A18',
    dhotiKind: 'saffron',
    bodyK: 1.08,
    limbK: 1.1,
    headK: 1.04,
    earR: 19,
    ruffK: 1.0,
    muzRx: 23,
    muzRy: 14,
    age: true,
    ruby: true,
    chain: true,
    prop: 'scroll',
    tailW: 1.0,
    shadowRx: 175,
  },
  nila: {
    fur: '#8D8982',
    furDark: '#57534D',
    furLight: '#BDB8AF',
    face: '#DCD0C2',
    faceShade: '#BCAE9E',
    muzzle: '#F0E8DC',
    nosePad: '#4C4541',
    dhoti: '#2F5E8E',
    dhotiDark: '#1E3F63',
    dhotiKind: 'indigo',
    bodyK: 0.9,
    limbK: 0.84,
    headK: 0.92,
    earR: 14,
    ruffK: 0.7,
    muzRx: 19,
    muzRy: 12,
    age: false,
    ruby: false,
    chain: false,
    prop: 'stone',
    tailW: 0.85,
    shadowRx: 150,
  },
};

const cc = (st: St, c: string) => st.mono ?? c;
const olProps = (st: St) => (st.ol && !st.mono ? {stroke: st.ink, strokeWidth: 3.5, strokeLinejoin: 'round' as const} : {stroke: 'none'});
const ln = (c: string, w: number) => ({stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

const lerpP = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const unit = (a: P, b: P): P => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  return [dx / L, dy / L];
};
const normal = (a: P, b: P): P => {
  const u = unit(a, b);
  return [-u[1], u[0]];
};
const quadP = (p0: P, c: P, p2: P, t: number): P => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1],
];

// Catmull-Rom spline through control points (smooth limb centre line).
const catmull = (pts: P[], per: number): P[] => {
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < per; s++) {
      const t = s / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (k: number): number =>
        0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

const widthAt = (widths: number[], i: number, n: number, m: number): number => {
  const u = (i / (n - 1)) * (m - 1);
  const k = Math.min(m - 2, Math.floor(u));
  const f = u - k;
  return widths[k] * (1 - f) + widths[k + 1] * f;
};

// One closed tapered shape along a smooth centre line (tapers from thick to thin: no ring joints).
const tubeD = (ctrl: P[], widths: number[]): string => {
  const pts = catmull(ctrl, 14);
  const n = pts.length;
  const L: P[] = [];
  const R: P[] = [];
  for (let i = 0; i < n; i++) {
    const w = widthAt(widths, i, n, ctrl.length) / 2;
    const nn = normal(pts[Math.max(0, i - 1)], pts[Math.min(n - 1, i + 1)]);
    L.push([pts[i][0] + nn[0] * w, pts[i][1] + nn[1] * w]);
    R.push([pts[i][0] - nn[0] * w, pts[i][1] - nn[1] * w]);
  }
  const all = [...L, ...R.reverse()];
  return 'M' + all.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z';
};

// Soft shade line along one side of a limb (volume).
const shadeD = (ctrl: P[], widths: number[], outward: number): string => {
  const pts = catmull(ctrl, 14);
  const n = pts.length;
  const mid = Math.floor(n / 2);
  const n0 = normal(pts[mid - 1], pts[mid + 1]);
  const side = Math.sign(n0[0] * outward) || 1;
  const out: P[] = [];
  for (let i = 5; i < n - 5; i++) {
    const w = widthAt(widths, i, n, ctrl.length) / 2;
    const nn = normal(pts[Math.max(0, i - 1)], pts[Math.min(n - 1, i + 1)]);
    out.push([pts[i][0] + nn[0] * side * w * 0.62, pts[i][1] + nn[1] * side * w * 0.62]);
  }
  return 'M' + out.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
};

const Tube: React.FC<{ctrl: P[]; w: number[]; st: St; outward: number; fill: string; shade: string}> = ({ctrl, w, st, outward, fill, shade}) => (
  <g>
    <path d={tubeD(ctrl, w)} fill={cc(st, fill)} {...olProps(st)} />
    {!st.mono && <path d={shadeD(ctrl, w, outward)} {...ln(shade, 6)} />}
  </g>
);

// Arm: shoulder -> upper-arm bulge -> elbow -> forearm bulge -> wrist (slim, natural).
const armCtrl = (S: P, E: P, W: P, out: number): P[] => {
  const m = lerpP(S, E, 0.45);
  const m2 = lerpP(E, W, 0.4);
  return [S, [m[0] + out * 6, m[1]], E, [m2[0] + out * 4, m2[1]], W];
};

// Gold armlet (bazuband): a gold bar across the upper arm, dark edge on one side.
const Armlet: React.FC<{c: P; dir: P; st: St}> = ({c, dir, st}) => {
  const n: P = [-dir[1], dir[0]];
  const h = 26;
  const a: P = [c[0] - n[0] * h, c[1] - n[1] * h];
  const b: P = [c[0] + n[0] * h, c[1] + n[1] * h];
  const d = `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  return (
    <g>
      <path d={d} {...ln(cc(st, NN.gold), 14)} />
      {!st.mono && <path d={d} {...ln(NN.goldDark, 3)} transform={`translate(${(dir[0] * 6).toFixed(1)} ${(dir[1] * 6).toFixed(1)})`} />}
    </g>
  );
};

// Thin wrist band (kangan).
const Band: React.FC<{c: P; dir: P; w: number; st: St}> = ({c, dir, w, st}) => {
  const n: P = [-dir[1], dir[0]];
  const h = w / 2 + 4;
  return <path d={`M${c[0] + n[0] * h} ${c[1] + n[1] * h} L${c[0] - n[0] * h} ${c[1] - n[1] * h}`} {...ln(cc(st, NN.gold), 7)} />;
};

// Hand: slim mitten with finger creases. c = wrist, dir = forearm direction, s = size factor.
const Hand: React.FC<{c: P; dir: P; st: St; fill: string; shade: string; D: boolean; s: number}> = ({c, dir, st, fill, shade, D, s}) => {
  const deg = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI - 90;
  return (
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${deg}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={15} ry={17} fill={cc(st, fill)} {...olProps(st)} />
      {D && (
        <g>
          <path d="M -9 -3 Q 0 3 9 -3" {...ln(shade, 2.2)} />
          <path d="M -9 6 Q 0 12 9 6" {...ln(shade, 2.2)} />
        </g>
      )}
    </g>
  );
};

// Foot: plate on the ground with three small toes at the front.
const Foot: React.FC<{x: number; st: St; fill: string; toe: string}> = ({x, st, fill, toe}) => (
  <g>
    <ellipse cx={x} cy={-16} rx={34} ry={14} fill={cc(st, fill)} {...olProps(st)} />
    {[-20, -6, 8].map((dx) => (
      <ellipse key={dx} cx={x + dx} cy={-6} rx={5.5} ry={4.8} fill={cc(st, toe)} {...olProps(st)} />
    ))}
  </g>
);

// Shared geometry (feet at y=0, head centre HEAD_CY).
const HEAD_CY = -462;
const TUFT_DEG = [12, 30];
const TORSO =
  'M -46 -398 Q -80 -390 -84 -344 Q -86 -300 -68 -262 Q -58 -250 -52 -252 L 52 -252 Q 58 -250 68 -262 Q 86 -300 84 -344 Q 80 -390 46 -398 Z';
const DHOTI = 'M -74 -248 L 74 -248 C 82 -204 84 -156 78 -116 Q 0 -98 -78 -116 C -84 -156 -82 -204 -74 -248 Z';
const hemY = (x: number): number => -116 + 9 * (1 - (x / 78) * (x / 78));
const HEM_XS = Array.from({length: 15}, (_, i) => -70 + i * 10);
const A = {S: [-62, -374] as P, E: [-100, -298] as P, W: [-126, -236] as P}; // viewer's left arm: holds the prop
const B = {S: [62, -374] as P, E: [84, -300] as P, W: [98, -232] as P}; // viewer's right arm: hangs, holds the prop
const ARM_W = [40, 34, 22, 28, 18];
const LEG_L: P[] = [[-26, -250], [-38, -130], [-42, -40]];
const LEG_R: P[] = [[26, -250], [38, -130], [42, -40]];
const LEG_W = [58, 42, 34];
const TAIL: P[] = [[46, -222], [118, -212], [166, -258], [178, -326], [166, -398], [138, -440]];
const TAIL_W = [18, 15, 13, 11, 9, 8];

// Cheek ruff tuft (pointed, behind the skull edge). s = size factor.
const tuft = (a: number, s: number): string => {
  const at = (deg: number, rad: number): P => {
    const t = (deg * Math.PI) / 180;
    return [rad * s * Math.cos(t), HEAD_CY + rad * s * Math.sin(t)];
  };
  const b1 = at(a - 9, 46);
  const b2 = at(a + 9, 46);
  const tip = at(a, 74);
  return `M ${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L ${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L ${b2[0].toFixed(1)} ${b2[1].toFixed(1)} Z`;
};

export const NalaNilaFigure: React.FC<NNOpts> = ({who = 'nala', outline = false, mono}) => {
  const c = CFG[who];
  const st: St = {ol: outline && !mono, ink: NN.ink, mono};
  const D = !mono; // detail layer off for the solid silhouette
  const f = (col: string) => cc(st, col);
  const k = c.limbK;
  const dirA = unit(A.E, A.W);
  const dirB = unit(B.E, B.W);
  const armW = ARM_W.map((v) => v * k);
  const legW = LEG_W.map((v) => v * k);

  // Nala: two gold chains with a ruby pendant. Nila: one thin gold cord with a green bead.
  const beadsA = Array.from({length: 13}, (_, i) => quadP([-36, -392], [0, -330], [36, -392], i / 12));
  const beadsB = Array.from({length: 19}, (_, i) => quadP([-52, -400], [0, -282], [52, -400], i / 18));
  const pendant = quadP([-52, -400], [0, -282], [52, -400], 0.5);

  return (
    <g>
      {/* ground shadow */}
      {D && <ellipse cx={0} cy={2} rx={c.shadowRx} ry={13} fill={NN.ink} opacity={0.35} />}

      {/* tail: raised, behind the body */}
      <Tube ctrl={TAIL} w={TAIL_W.map((v) => v * c.tailW)} st={st} outward={-1} fill={c.fur} shade={c.furDark} />

      {/* legs and feet */}
      <Tube ctrl={LEG_L} w={legW} st={st} outward={-1} fill={c.fur} shade={c.furDark} />
      <Tube ctrl={LEG_R} w={legW} st={st} outward={1} fill={c.fur} shade={c.furDark} />
      <Foot x={-44} st={st} fill={c.fur} toe={c.furDark} />
      <Foot x={44} st={st} fill={c.fur} toe={c.furDark} />

      {/* arms: behind the torso */}
      <Tube ctrl={armCtrl(A.S, A.E, A.W, -1)} w={armW} st={st} outward={-1} fill={c.fur} shade={c.furDark} />
      <Tube ctrl={armCtrl(B.S, B.E, B.W, 1)} w={armW} st={st} outward={1} fill={c.fur} shade={c.furDark} />
      <Band c={[A.W[0] - dirA[0] * 14, A.W[1] - dirA[1] * 14]} dir={dirA} w={22} st={st} />
      <Band c={[B.W[0] - dirB[0] * 14, B.W[1] - dirB[1] * 14]} dir={dirB} w={22} st={st} />

      {/* torso (width set by bodyK: Nala broad, Nila slim) */}
      <g transform={`scale(${c.bodyK} 1)`}>
        <path d={TORSO} fill={f(c.fur)} {...olProps(st)} />
        {D && (
          <g>
            <path d="M -72 -330 Q -68 -306 -72 -282" {...ln(c.furLight, 4)} />
            <path d="M 72 -330 Q 68 -306 72 -282" {...ln(c.furLight, 4)} />
            <path d="M -48 -274 Q -42 -264 -46 -256" {...ln(c.furDark, 3)} />
            <path d="M 48 -274 Q 42 -264 46 -256" {...ln(c.furDark, 3)} />
          </g>
        )}
      </g>

      {/* Nala: gold armlets on both upper arms */}
      {c.ruby && (
        <g>
          <Armlet c={lerpP(A.S, A.E, 0.6)} dir={unit(A.S, A.E)} st={st} />
          <Armlet c={lerpP(B.S, B.E, 0.6)} dir={unit(B.S, B.E)} st={st} />
        </g>
      )}

      {/* neck */}
      <path d="M -24 -414 L 24 -414 L 26 -392 L -26 -392 Z" fill={f(c.fur)} />

      {/* necklace */}
      {c.chain ? (
        <g>
          {beadsA.map((p, i) => (
            <circle key={`a${i}`} cx={p[0]} cy={p[1]} r={3.2} fill={f(NN.goldLight)} />
          ))}
          {beadsB.map((p, i) => (
            <circle key={`b${i}`} cx={p[0]} cy={p[1]} r={3.8} fill={f(i % 3 === 1 ? NN.emerald : NN.gold)} />
          ))}
          <circle cx={pendant[0]} cy={pendant[1]} r={8} fill={f(NN.ruby)} stroke={st.mono ? 'none' : NN.goldLight} strokeWidth={1.8} />
        </g>
      ) : (
        <g>
          <path d="M -40 -398 Q 0 -374 40 -398" {...ln(cc(st, NN.gold), 3)} />
          <circle cx={0} cy={-380} r={5} fill={f(NN.emerald)} stroke={st.mono ? 'none' : NN.goldLight} strokeWidth={1.2} />
        </g>
      )}

      {/* dhoti and waist band (width set by bodyK) */}
      <g transform={`scale(${c.bodyK} 1)`}>
        <path d={DHOTI} fill={f(c.dhoti)} {...olProps(st)} />
        {D && c.dhotiKind === 'saffron' && (
          <g>
            <path d="M -32 -240 Q -38 -180 -34 -112" {...ln(c.dhotiDark, 3)} />
            <path d="M 32 -240 Q 38 -180 34 -112" {...ln(c.dhotiDark, 3)} />
            <path d="M 0 -240 L 0 -110" {...ln(c.dhotiDark, 2)} />
            {[-208, -184, -160].map((y, row) =>
              Array.from({length: 9}, (_, i) => -48 + i * 12).map((x) => (
                <circle key={`${y}-${x}`} cx={x + (row % 2 ? 6 : 0)} cy={y} r={2.2} fill={NN.goldLight} />
              )),
            )}
            <path d="M -78 -116 Q 0 -98 78 -116" {...ln(NN.gold, 7)} />
          </g>
        )}
        {D && c.dhotiKind === 'indigo' && (
          <g>
            <path d="M -30 -240 Q -36 -180 -32 -112" {...ln(c.dhotiDark, 3)} />
            <path d="M 30 -240 Q 36 -180 32 -112" {...ln(c.dhotiDark, 3)} />
            <path d="M -2 -240 L -2 -110" {...ln(c.dhotiDark, 2)} />
            <path d="M 0 -240 L 0 -110" {...ln(NN.cream, 1.6)} />
            <path d="M -78 -116 Q 0 -98 78 -116" {...ln(NN.cream, 6)} />
          </g>
        )}
        {D &&
          HEM_XS.map((x) => (
            <path
              key={x}
              d={`M ${x} ${hemY(x).toFixed(1)} L ${x} ${(hemY(x) + 9).toFixed(1)}`}
              {...ln(c.dhotiKind === 'saffron' ? NN.goldLight : NN.cream, 2)}
            />
          ))}
        {c.dhotiKind === 'saffron' ? (
          <path d="M -76 -262 Q 0 -252 76 -262 L 80 -238 Q 0 -228 -80 -238 Z" fill={f(NN.gold)} {...olProps(st)} />
        ) : (
          <path d="M -76 -262 Q 0 -252 76 -262 L 78 -250 Q 0 -241 -78 -250 Z" fill={f(NN.gold)} {...olProps(st)} />
        )}
        {D && c.dhotiKind === 'saffron' && (
          <g>
            {Array.from({length: 13}, (_, i) => -66 + i * 11).map((x) => (
              <circle key={x} cx={x} cy={-249 + (Math.abs(x) / 80) * 6} r={2} fill={NN.goldDark} />
            ))}
            <circle cx={0} cy={-245} r={6} fill={NN.ruby} stroke={NN.goldLight} strokeWidth={1.5} />
            {[38, 50].map((x) => (
              <g key={x}>
                <path d={`M ${x} -236 L ${x - 2} -206`} {...ln(NN.gold, 2.4)} />
                <circle cx={x - 2} cy={-203} r={2.6} fill={NN.goldLight} />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* head group: scaled by headK around the head centre */}
      <g transform={`translate(0 ${HEAD_CY}) scale(${c.headK}) translate(0 ${-HEAD_CY})`}>
        {/* cheek ruff (monkey mane, kept small) */}
        {[...TUFT_DEG, ...TUFT_DEG.map((a) => 180 - a)].map((a) => (
          <path key={`tuft${a}`} d={tuft(a, c.ruffK)} fill={f(c.fur)} {...olProps(st)} />
        ))}

        {/* round monkey ears on the skull edge */}
        {[-60, 60].map((x) => (
          <g key={x}>
            <circle cx={x} cy={-460} r={c.earR} fill={f(c.fur)} {...olProps(st)} />
            {D && <ellipse cx={x} cy={-460} rx={c.earR * 0.55} ry={c.earR * 0.62} fill={c.faceShade} />}
          </g>
        ))}

        {/* skull and face disk */}
        <ellipse cx={0} cy={HEAD_CY} rx={60} ry={62} fill={f(c.fur)} {...olProps(st)} />
        {D && <path d="M -52 -480 Q -48 -508 -24 -518" {...ln(c.furLight, 5)} />}
        <ellipse cx={0} cy={-446} rx={39} ry={35} fill={f(c.face)} {...olProps(st)} />

        {/* brow ridge: Nala heavy (senior), Nila light */}
        {D && (
          <g>
            {c.age ? (
              <g>
                <path d="M -38 -476 Q -22 -474 -6 -462" {...ln(c.furDark, 8)} />
                <path d="M 38 -476 Q 22 -474 6 -462" {...ln(c.furDark, 8)} />
                <path d="M -28 -436 Q -32 -428 -29 -420" {...ln(c.furDark, 2.4)} />
                <path d="M 28 -436 Q 32 -428 29 -420" {...ln(c.furDark, 2.4)} />
              </g>
            ) : (
              <g>
                <path d="M -30 -474 Q -18 -472 -7 -466" {...ln(c.furDark, 5)} />
                <path d="M 30 -474 Q 18 -472 7 -466" {...ln(c.furDark, 5)} />
              </g>
            )}
          </g>
        )}

        {/* eyes: white, dark iris, highlight, lid line */}
        {D &&
          [-20, 20].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy={-449} rx={9} ry={7.5} fill={NN.eyeWhite} />
              <circle cx={cx} cy={-449} r={5} fill={NN.iris} />
              <circle cx={cx + 1.8} cy={-451} r={1.6} fill={NN.eyeWhite} />
              <path d={`M ${cx - 10} -452 Q ${cx} -459 ${cx + 10} -452`} {...ln(NN.ink, c.age ? 2.8 : 2)} />
            </g>
          ))}

        {/* muzzle, nose pad, nostrils, mouth */}
        <ellipse cx={0} cy={-426} rx={c.muzRx} ry={c.muzRy} fill={f(c.muzzle)} {...olProps(st)} />
        {D && (
          <g>
            <ellipse cx={0} cy={-436} rx={10.5} ry={5.8} fill={c.nosePad} />
            <ellipse cx={-4.4} cy={-435} rx={2.5} ry={1.8} fill={NN.ink} />
            <ellipse cx={4.4} cy={-435} rx={2.5} ry={1.8} fill={NN.ink} />
            {c.age ? <path d="M -9 -420 Q 2 -413 10 -424" {...ln(NN.ink, 2.4)} /> : <path d="M -8 -421 Q 0 -414 8 -421" {...ln(NN.ink, 2.2)} />}
          </g>
        )}

        {/* plain gold head band (Nila) or band with ruby and dots (Nala). Lower edge on the forehead line, top covers the skull top */}
        <path d="M -50 -498 Q -55 -516 -40 -527 Q 0 -539 40 -527 Q 55 -516 50 -498 Z" fill={f(NN.gold)} {...olProps(st)} />
        {D && <path d="M -48 -502 L 48 -502" stroke={NN.goldDark} strokeWidth={4} />}
        {D && c.ruby && (
          <g>
            <circle cx={0} cy={-514} r={6.5} fill={NN.ruby} stroke={NN.goldLight} strokeWidth={1.5} />
            <circle cx={-28} cy={-512} r={2.5} fill={NN.goldLight} />
            <circle cx={28} cy={-512} r={2.5} fill={NN.goldLight} />
          </g>
        )}
      </g>

      {/* prop in the viewer's-left hand: Nala holds a rolled map (naksha) */}
      {c.prop === 'scroll' && (
        <g transform={`translate(${A.W[0]} ${A.W[1]}) rotate(-6)`}>
          <rect x={-15} y={-58} width={30} height={98} rx={4} fill={f(NN.paper)} {...olProps(st)} />
          {D && (
            <g>
              <path d="M -8 -40 L 8 -40" {...ln(NN.mapLine, 2)} />
              <path d="M -8 -24 L 8 -24" {...ln(NN.mapLine, 2)} />
              <path d="M -6 -8 Q 0 -2 6 -8" {...ln(NN.mapLine, 2)} />
              <path d="M -8 10 L 8 10" {...ln(NN.mapLine, 2)} />
            </g>
          )}
          <rect x={-20} y={-64} width={40} height={8} rx={4} fill={f(NN.gold)} {...olProps(st)} />
          <rect x={-20} y={40} width={40} height={8} rx={4} fill={f(NN.gold)} {...olProps(st)} />
          {D && <circle cx={0} cy={-60} r={3.5} fill={NN.ruby} />}
        </g>
      )}

      {/* prop in the viewer's-right hand: Nila holds a carved stone block */}
      {c.prop === 'stone' && (
        <g transform="translate(106 -218) rotate(-6)">
          <rect x={-32} y={-20} width={64} height={40} rx={7} fill={f(NN.stone)} {...olProps(st)} />
          {D && (
            <g>
              <path d="M -22 -10 L 22 -10" {...ln(NN.stoneLight, 3)} />
              <path d="M -28 4 L 28 4" {...ln(NN.stoneDark, 2.5)} />
              <path d="M -12 18 L -12 2 Q 0 -10 12 2 L 12 18" {...ln(NN.stoneDark, 3.5)} />
            </g>
          )}
        </g>
      )}

      {/* hands */}
      <Hand c={A.W} dir={dirA} st={st} fill={c.fur} shade={c.furDark} D={D} s={k} />
      <Hand c={B.W} dir={dirB} st={st} fill={c.fur} shade={c.furDark} D={D} s={k} />
    </g>
  );
};

export const NalaFigure: React.FC<Omit<NNOpts, 'who'>> = (p) => <NalaNilaFigure who="nala" {...p} />;
export const NilaFigure: React.FC<Omit<NNOpts, 'who'>> = (p) => <NalaNilaFigure who="nila" {...p} />;

// Scene (sketch): sunset sky, pale sun, sea with a stone bridge line going to the horizon, dark ground ellipse.
// Figures stand side by side: Nala on the left, Nila on the right (smaller). plain = true leaves out sun, sea and bridge (for tiny stills).
export type NNSceneProps = {
  outline?: boolean;
  mono?: string;
  w?: number;
  h?: number;
  plain?: boolean;
  xN?: number;
  xNi?: number;
  ty?: number;
  sN?: number;
  sNi?: number;
  bg?: string;
};

// Causeway hint: flat stones on the water, getting smaller toward the horizon (not a staircase).
const BRIDGE_STONES = Array.from({length: 9}, (_, i) => {
  const t = i / 8;
  return {x: 1840 - t * 250, y: 975 - t * 250, s: 1 - t * 0.7};
});

export const NalaNilaScene: React.FC<NNSceneProps> = ({
  outline = true,
  mono,
  w = 1920,
  h = 1080,
  plain = false,
  xN = 700,
  xNi = 1210,
  ty = 1010,
  sN = 1.3,
  sNi = 1.22,
  bg,
}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
    <defs>
      <linearGradient id="nnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={NN.sky1} />
        <stop offset="0.6" stopColor={NN.sky2} />
        <stop offset="1" stopColor={NN.sky3} />
      </linearGradient>
    </defs>
    <rect width={w} height={h} fill={bg ?? 'url(#nnSky)'} />
    {!plain && (
      <g>
        <circle cx={960} cy={330} r={260} fill={NN.sun} opacity={0.9} />
        <rect x={0} y={700} width={w} height={h - 700} fill={NN.sea} />
        <rect x={0} y={700} width={w} height={14} fill={NN.seaLight} opacity={0.6} />
        {BRIDGE_STONES.map((s, i) => (
          <rect key={i} x={s.x - 46 * s.s} y={s.y - 12 * s.s} width={92 * s.s} height={24 * s.s} rx={5 * s.s} fill={NN.stoneLight} stroke={NN.stoneDark} strokeWidth={2} />
        ))}
      </g>
    )}
    {/* ground under the feet */}
    <ellipse cx={w / 2} cy={ty + 40} rx={w * 0.4} ry={70} fill={NN.groundDark} />
    <ellipse cx={w / 2} cy={ty} rx={w * 0.36} ry={60} fill={NN.ground} />
    <g transform={`translate(${xN} ${ty}) scale(${sN})`}>
      <NalaNilaFigure who="nala" outline={outline} mono={mono} />
    </g>
    <g transform={`translate(${xNi} ${ty}) scale(${sNi})`}>
      <NalaNilaFigure who="nila" outline={outline} mono={mono} />
    </g>
  </svg>
);
