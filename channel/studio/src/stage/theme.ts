// Chhaya Mandap: the new stage look (PRINCIPLES rule 26, creative/visual-upgrade-plan-2026-11-12.md).
// A dark temple-courtyard theatre lit by lamps. Our own palette and our own characters; nothing is traced from another channel.
export const W = 1920; // world width
export const H = 1080; // world height

export const C = {
  ink: '#150a07',        // outlines
  night0: '#0d0710', night1: '#1c0f1f', night2: '#2f1a24', night3: '#4a2a26',
  wall: '#3a1f1a', wallLit: '#7a4426', stone: '#5a3a2a', stoneLit: '#a8703a',
  gold: '#e7b24c', goldDeep: '#a9761f', goldPale: '#ffe2a0',
  flame: '#ffc766', flameCore: '#fff2c4',
  velvet: '#7d1418', velvetDeep: '#4a0a0e', velvetLit: '#b3262b',
  teal: '#2b6f6c', tealDeep: '#17403f', saffron: '#d9772b', rose: '#a8344f', cream: '#f0dcae',
  skin: '#c98a4b', skinDeep: '#8f5a2c', skinPale: '#e0a868',
};

// small deterministic random so every render looks the same
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Flat vector look (owner, 2026-11-13): no outlines, hard-step shade (one flat shadow tone), dot eyes, hips joined to the torso.
export const FLAT = true;
export const STK = FLAT ? 'none' : C.ink;   // outline colour for sets and props
