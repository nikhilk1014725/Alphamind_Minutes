import React from 'react';
import {Shp, Dots, ell, pd, rr, type MannSt, type V2} from '../Mannequin';

// MANDODARI draft (Ravana's wife). Own drawing, opt-in. Uses only helpers from soft/Mannequin.tsx (Mannequin.tsx is not changed).
// Units: feet on the ground at (0, 0), facing right. Crown top near y -924, so about 925 units tall at s = 1.
// Head in profile (facing right), body frontal like the reference. Limbs are TAPERED (no gold ring joints on the limbs, owner rule).
// Crown: zigzag gold band on the hairline; it covers the top of the skull and never floats above a gap. The face is never covered.

export type MandoPal = {
  skin: string; skinDk: string; hair: string; hairDk: string; gold: string; goldDk: string; red: string; cream: string;
  blouse: string; blouseDk: string; saree: string; sareeDk: string; pallu: string; shoe: string; ink: string; furDk: string;
};
export const MANDO_PAL: MandoPal = {
  skin: '#C48B5C', skinDk: '#9E6A43', hair: '#2A2118', hairDk: '#1A140E', gold: '#D9B04A', goldDk: '#A9822E',
  red: '#B8382A', cream: '#F1EAD6', blouse: '#6E8B6A', blouseDk: '#50664E', saree: '#A64F3C', sareeDk: '#7E3A2C',
  pallu: '#B4604A', shoe: '#4A2A1A', ink: '#2B1D14', furDk: '#6B4426',
};
export type MandoMood = 'calm' | 'sad' | 'wonder';
export type MandoPose = 'lament' | 'stand';
export type MandoProps = {
  x?: number; y?: number; s?: number; flip?: boolean; mood?: MandoMood; outline?: boolean;
  pal?: Partial<MandoPal>; pose?: MandoPose;
};

type Seg = {a: V2; b: V2; w: number};
const segsOf = (a: V2, b: V2, wa: number, wb: number, n = 10): Seg[] =>
  Array.from({length: n}, (_, i) => {
    const t0 = i / n, t1 = (i + 1) / n;
    const at = (t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    return {a: at(t0), b: at(t1), w: wa + (wb - wa) * ((t0 + t1) / 2)};
  });

// Tapered limb. Outline pass first (so no dark seams between segments), then the colour, then a shade strip on one side.
const Limb: React.FC<{a: V2; b: V2; wa: number; wb: number; c: string; shade: string; ol: number; ink: string}> = ({a, b, wa, wb, c, shade, ol, ink}) => {
  const segs = segsOf(a, b, wa, wb);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  const sh = segs.map((s) => ({
    a: [s.a[0] - nx * s.w * 0.28, s.a[1] - ny * s.w * 0.28] as V2,
    b: [s.b[0] - nx * s.w * 0.28, s.b[1] - ny * s.w * 0.28] as V2,
    w: s.w * 0.45,
  }));
  return (
    <g>
      {ol > 0 && segs.map((s, i) => <line key={`o${i}`} x1={s.a[0]} y1={s.a[1]} x2={s.b[0]} y2={s.b[1]} stroke={ink} strokeWidth={s.w + 2 * ol} strokeLinecap="round" />)}
      {segs.map((s, i) => <line key={`f${i}`} x1={s.a[0]} y1={s.a[1]} x2={s.b[0]} y2={s.b[1]} stroke={c} strokeWidth={s.w} strokeLinecap="round" />)}
      {sh.map((s, i) => <line key={`s${i}`} x1={s.a[0]} y1={s.a[1]} x2={s.b[0]} y2={s.b[1]} stroke={shade} strokeWidth={s.w} strokeLinecap="round" opacity={0.55} />)}
    </g>
  );
};

const quad = (p0: V2, p1: V2, p2: V2, t: number): V2 => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];

// Shapes (absolute, facing right)
const TORSO = 'M -92 -664 Q -56 -694 -26 -688 L 26 -688 Q 60 -694 90 -664 L 84 -560 Q 0 -548 -84 -560 Z';
const BLOUSE = 'M -94 -668 Q -54 -696 0 -680 Q 54 -696 92 -668 L 86 -578 Q 0 -562 -86 -578 Z';
const HEAD = 'M -40 -872 Q 10 -884 40 -846 L 46 -838 Q 50 -826 50 -820 L 54 -816 Q 60 -810 60 -800 L 66 -792 Q 70 -788 62 -786 L 58 -786 Q 56 -782 60 -778 L 62 -772 Q 64 -766 58 -764 L 56 -758 Q 56 -744 46 -738 Q 30 -732 14 -734 Q -4 -736 -18 -746 Q -36 -790 -56 -812 Q -66 -846 -40 -872 Z';
const HAIR = 'M -58 -820 Q -62 -882 -20 -886 Q 20 -890 44 -846 L 30 -848 Q 0 -852 -16 -838 Q -30 -826 -36 -800 L -50 -800 Z';
const SAREE = 'M -80 -552 Q 0 -564 80 -552 Q 96 -420 104 -260 Q 116 -120 124 -20 L -124 -20 Q -116 -120 -104 -260 Q -96 -420 -80 -552 Z';
const PALLU = 'M -90 -668 L -56 -678 L 88 -512 L 66 -490 Z';
const HEM = 'M -124 -40 L 124 -40 L 124 -20 L -124 -20 Z';

const headD = (mood: MandoMood) => ({
  brow: mood === 'sad' ? 'M 14 -846 Q 28 -840 44 -834' : mood === 'wonder' ? 'M 14 -846 Q 29 -858 44 -846' : 'M 14 -838 Q 29 -846 44 -838',
  eye: mood === 'sad' ? 'M 16 -826 Q 30 -831 46 -826 Q 30 -822 16 -826 Z'
    : mood === 'wonder' ? 'M 14 -828 Q 30 -840 48 -828 Q 30 -816 14 -828 Z'
    : 'M 16 -826 Q 30 -834 46 -826 Q 30 -820 16 -826 Z',
  mouth: mood === 'sad' ? 'M 50 -766 Q 56 -772 61 -767' : 'M 50 -770 Q 56 -767 60 -770',
});

export const Mandodari: React.FC<MandoProps> = ({x = 0, y = 0, s = 1, flip = false, mood = 'calm', outline = true, pal: palO, pose = 'lament'}) => {
  const P: MandoPal = {...MANDO_PAL, ...palO};
  const ol = outline ? 4 : 0;
  const st: MannSt = {ol, ink: P.ink};
  const hd = headD(mood);
  const SHL: V2 = [-86, -664];
  const EL: V2 = pose === 'stand' ? [-130, -592] : [-186, -612];
  const HL: V2 = pose === 'stand' ? [-150, -484] : [-110, -748];
  const SHR: V2 = [84, -664], WR: V2 = [122, -474];
  const dotRow = Array.from({length: 17}, (_, i) => [-112 + i * 14, -52] as V2);
  const collar = Array.from({length: 9}, (_, i) => quad([-50, -688], [0, -654], [50, -688], i / 8));
  const braidDots = Array.from({length: 8}, (_, k) => [-50 - 18 * ((k + 1) / 9), -800 + 280 * ((k + 1) / 9)] as V2);
  const armlet = (t: number) => {
    const p: V2 = [EL[0] + (HL[0] - EL[0]) * t, EL[1] + (HL[1] - EL[1]) * t];
    const L = Math.hypot(HL[0] - EL[0], HL[1] - EL[1]);
    const nx = -(HL[1] - EL[1]) / L * 15, ny = (HL[0] - EL[0]) / L * 15;
    return <line x1={p[0] - nx} y1={p[1] - ny} x2={p[0] + nx} y2={p[1] + ny} stroke={P.gold} strokeWidth={6} strokeLinecap="round" />;
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.3} />

      {/* feet (under the hem) */}
      <Shp d={ell(22, -8, 28, 9)} c={P.shoe} st={st} />
      <Shp d={ell(-16, -8, 26, 9)} c={P.shoe} st={st} />

      {/* hanging arm, covered by the saree sleeve; wrist and small hand show at the hip */}
      <Limb a={SHR} b={WR} wa={44} wb={26} c={P.saree} shade={P.sareeDk} ol={ol} ink={P.ink} />

      {/* neck, skin torso, blouse with gold beaded collar */}
      <Shp d={pd([[-26, -748], [24, -744], [28, -684], [-26, -684]]) + ' Z'} c={P.skin} st={st} />
      <Shp d={TORSO} c={P.skin} st={st} />
      <Shp d={BLOUSE} c={P.blouse} st={st} />
      <path d="M -50 -688 Q 0 -654 50 -688" stroke={P.gold} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Dots pts={collar} r={2.6} c={P.cream} />
      <circle cx={2} cy={-712} r={6} fill="none" stroke={P.gold} strokeWidth={3} />
      <circle cx={2} cy={-712} r={2.2} fill={P.red} />

      {/* head in profile, hair, crown on the hairline */}
      <Shp d={HEAD} c={P.skin} st={st} />
      <Shp d={HAIR} c={P.hair} st={st} />
      <Shp d={ell(-6, -812, 9, 13)} c={P.skinDk} st={st} />
      <circle cx={-6} cy={-792} r={12} fill="none" stroke={P.gold} strokeWidth={4.5} />
      <circle cx={-6} cy={-792} r={3.4} fill={P.red} />
      <path d="M -10 -781 L -6 -768 L -2 -781 Z" fill={P.gold} />
      <Shp d={pd([[-42, -914], [-30, -884], [-20, -920], [-10, -886], [0, -924], [10, -886], [20, -920], [30, -884], [42, -914], [52, -872], [-52, -872]]) + ' Z'} c={P.gold} st={st} />
      <Shp d={rr(-52, -872, 104, 20, 5)} c={P.gold} st={st} />
      <Dots pts={Array.from({length: 9}, (_, i) => [-44 + i * 11, -856] as V2)} r={2} c={P.cream} />
      <circle cx={0} cy={-862} r={4.5} fill={P.red} />
      <circle cx={30} cy={-862} r={3.5} fill={P.red} />
      <circle cx={-40} cy={-862} r={3.5} fill={P.red} />

      {/* face: brow, almond eye, nose ring, closed lips */}
      <path d={hd.brow} stroke={P.hairDk} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <path d={hd.eye} fill={P.ink} />
      {mood === 'wonder' ? <circle cx={34} cy={-826} r={4.2} fill={P.cream} /> : <circle cx={34} cy={-826} r={3} fill={P.cream} />}
      <path d="M 56 -790 Q 60 -786 64 -790" stroke={P.skinDk} strokeWidth={2} fill="none" strokeLinecap="round" />
      <circle cx={57} cy={-784} r={4} fill="none" stroke={P.gold} strokeWidth={2.4} />
      {mood === 'wonder'
        ? <ellipse cx={56} cy={-768} rx={3} ry={4} fill={P.ink} />
        : <path d={hd.mouth} stroke={P.ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />}

      {/* raised arm (viewer's left): tapered upper arm and forearm, mitten hand at chin height, not touching the face */}
      <Limb a={SHL} b={EL} wa={40} wb={28} c={P.skin} shade={P.skinDk} ol={ol} ink={P.ink} />
      <Limb a={EL} b={HL} wa={28} wb={20} c={P.skin} shade={P.skinDk} ol={ol} ink={P.ink} />
      {armlet(0.35)}
      {armlet(0.55)}
      <Shp d={ell(HL[0], HL[1], 19, 18)} c={P.skin} st={st} />

      {/* saree: bell with vertical pleats, shade side, gold hem with a dot row */}
      <Shp d={SAREE} c={P.saree} st={st} />
      <path d="M 70 -552 Q 98 -300 116 -22 L 98 -22 Q 84 -280 60 -552 Z" fill={P.sareeDk} opacity={0.55} />
      {[
        'M -44 -530 Q -50 -300 -58 -34', 'M -14 -530 Q -16 -300 -18 -34', 'M 22 -530 Q 24 -300 28 -34', 'M 56 -530 Q 62 -300 72 -34',
      ].map((d) => <path key={d} d={d} stroke={P.sareeDk} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <Shp d={HEM} c={P.gold} st={st} />
      <Dots pts={dotRow} r={2.4} c={P.cream} />

      {/* pallu: diagonal drape with a gold edge */}
      <Shp d={PALLU} c={P.pallu} st={st} />
      <path d="M -56 -678 L 88 -512" stroke={P.gold} strokeWidth={5} strokeLinecap="round" />

      {/* hanging hand, at the hip edge */}
      <Shp d={ell(WR[0] + 6, WR[1] + 6, 13, 15)} c={P.skin} st={st} />

      {/* braid down the back: tapered, cream dots in one column, pointed tip */}
      <Limb a={[-50, -800]} b={[-68, -520]} wa={22} wb={12} c={P.hair} shade={P.hairDk} ol={ol} ink={P.ink} />
      <Dots pts={braidDots} r={3.2} c={P.cream} />
      <Shp d="M -75 -526 L -68 -496 L -61 -526 Z" c={P.hair} st={st} />
    </g>
  );
};
