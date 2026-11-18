// Design script for the sitCross legs (sukhasana): builds the legs in 3D (x forward, y up, z toward the viewer),
// checks the true joint angles, then projects to the side view and prints the rig values (angle + foreshortening).
const d2r = Math.PI / 180, r2d = 180 / Math.PI;
type V3 = [number, number, number];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(...a);
const ang = (a: V3, b: V3) => Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (len(a) * len(b))))) * r2d;
const TH = 124, SH = 130; // hip->knee, knee->ankle pivot (rig)
const H = 22; // hip joint height above the ground (sitting bones on the floor)
function leg(side: 1 | -1, yaw: number, pitch: number, ax: number, ah: number) {
  const hip: V3 = [0, H, side * 19];
  const dir: V3 = [Math.cos(yaw * d2r) * Math.cos(pitch * d2r), Math.sin(pitch * d2r), side * Math.sin(yaw * d2r) * Math.cos(pitch * d2r)];
  const knee: V3 = [hip[0] + TH * dir[0], hip[1] + TH * dir[1], hip[2] + TH * dir[2]];
  // ankle on the opposite side: solve z so |ankle - knee| = SH
  const dx = ax - knee[0], dy = ah - knee[1];
  const dz = -side * Math.sqrt(Math.max(0, SH * SH - dx * dx - dy * dy));
  const ankle: V3 = [ax, ah, knee[2] + dz];
  const th = sub(knee, hip), sh = sub(ankle, knee);
  const hipFlex = Math.atan2(th[0], -th[1]) * r2d, hipAbd = Math.asin(Math.abs(th[2]) / TH) * r2d;
  const kneeFlex = ang(th, sh);
  // projection (x, ht) -> rig: angle a = atan2(-dx, ddown)
  const VIEW = (Number(process.env.VIEW ?? 30)) * d2r; // 3/4 view: the legs are drawn turned by this yaw (torso stays in side view)
  const proj = (v: V3) => { const x = v[0] * Math.cos(VIEW) + v[2] * Math.sin(VIEW); return {a: Math.atan2(-x, -v[1]) * r2d, l: Math.hypot(x, v[1])}; };
  const pt = proj(th), ps = proj(sh);
  return {hip, knee, ankle, hipFlex, hipAbd, kneeFlex, rigHip: pt.a, lenTh: pt.l / TH, rigKn: ps.a - pt.a, lenSh: ps.l / SH, shAbs: ps.a};
}
const YAW = Number(process.env.YAW ?? 26), AXN = Number(process.env.AXN ?? 78), AXF = Number(process.env.AXF ?? 70), PN = Number(process.env.PN ?? 6);
const near = leg(1, YAW, PN, AXN, 44), far = leg(-1, YAW, 0, AXF, 14);
const f = (n: number) => n.toFixed(1);
for (const [nm, l] of [['near (hipR, front)', near], ['far (hipL, back)', far]] as const) {
  console.log(nm, 'knee', l.knee.map(f), 'ankle', l.ankle.map(f));
  console.log('  true: hip flex', f(l.hipFlex), 'abd', f(l.hipAbd), 'knee flex', f(l.kneeFlex));
  console.log('  rig: hip', f(l.rigHip), 'kn', f(l.rigKn), 'lenTh', l.lenTh.toFixed(3), 'lenSh', l.lenSh.toFixed(3));
}
// crossing clearance of the shins at z = 0
const at0 = (l: ReturnType<typeof leg>) => { const t = (0 - l.knee[2]) / (l.ankle[2] - l.knee[2]); return [l.knee[0] + t * (l.ankle[0] - l.knee[0]), l.knee[1] + t * (l.ankle[1] - l.knee[1])]; };
console.log('shin crossing at z=0 (x, ht): near', at0(near).map(f), 'far', at0(far).map(f));
