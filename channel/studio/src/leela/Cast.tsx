// Leela cast v2 (2026-11-18): every character from channel/characters/REGISTRY.md rebuilt on the Leela rig.
import type {Char, PoseName, Mood} from './Figure';

const BLUE = {skin: '#3f8fbf', skinD: '#2a6690'};
const DEEPBLUE = {skin: '#3a6fb0', skinD: '#27508a'};
const WHEAT = {skin: '#eab67c', skinD: '#c48a52'};
const FAIR = {skin: '#f0c28e', skinD: '#c9935e'};
const DUSK = {skin: '#c98a58', skinD: '#9c653a'};
const BRONZE = {skin: '#9a5a32', skinD: '#6e3d1f'};
const RAKSHASA = {skin: '#b8452f', skinD: '#86301f'};
const HAIR = '#1d1410', WHITE = '#efe9dc', GREY = '#9a948a';

export type Entry = {c: Char; p: PoseName; mood?: Mood};

const ch = (c: Partial<Char> & {id: string; name: string}): Char => ({
  body: 'male', ...WHEAT, lower: 'dhoti', lc: '#f0b93a', lcD: '#c98b1f', trim: '#c2372b', face: 'hero', hair: 'long', hc: HAIR, crown: 'none', tilak: 'line', ...c,
} as Char);

export const CAST: Record<string, Entry> = {
  // ---- Ramayana: Ayodhya
  rama: {p: 'bless', c: ch({id: 'rama', name: 'Rama', ...BLUE, lc: '#f0b93a', lcD: '#c98b1f', trim: '#c2372b', crown: 'rama', tilak: 'u', itemL: 'bow', shawl: '#d0452f', garland: '#f08aa6'})},
  ramaKing: {p: 'proud', mood: 'smile', c: ch({id: 'ramaKing', name: 'Rama (king)', ...BLUE, lc: '#f5c542', lcD: '#cf9a22', trim: '#8a2a5a', crown: 'king', tilak: 'u', itemR: 'bow', shawl: '#8a2a5a', gem: '#2f8a5a', garland: '#f6f0e0'})},
  lakshmana: {p: 'bow', c: ch({id: 'lakshmana', name: 'Lakshmana', ...WHEAT, lc: '#e0762a', lcD: '#b0541a', trim: '#2f8a5a', crown: 'cone', itemR: 'bow', shawl: '#2f8a5a'})},
  sita: {p: 'fold', mood: 'calm', c: ch({id: 'sita', name: 'Sita', body: 'female', ...FAIR, lower: 'saree', lc: '#e98a2a', lcD: '#bf6a1a', trim: '#8a1f2a', upper: 'blouse', uc: '#8a1f2a', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', gem: '#2f8a5a'})},
  bharata: {p: 'hold', mood: 'sad', c: ch({id: 'bharata', name: 'Bharata', ...DEEPBLUE, lower: 'valkala', lc: '#c98a3a', lcD: '#9c6420', trim: '#9c6420', hair: 'bun', tilak: 'u', itemR: 'paduka', shawl: '#c9a46a'})},
  shatrughna: {p: 'stand', c: ch({id: 'shatrughna', name: 'Shatrughna', ...FAIR, lc: '#3a8a8a', lcD: '#276464', trim: '#e0a02a', crown: 'cone', itemR: 'spear'})},
  dasharatha: {p: 'sit', mood: 'smile', c: ch({id: 'dasharatha', name: 'Dasharatha', body: 'old', ...DUSK, lc: '#f5c542', lcD: '#cf9a22', trim: '#8a1f2a', hc: WHITE, beard: 'short', moustache: true, crown: 'king', gem: '#2f8a5a', shawl: '#8a1f2a'})},
  kausalya: {p: 'cradle', mood: 'smile', c: ch({id: 'kausalya', name: 'Kausalya', body: 'female', ...FAIR, lower: 'saree', lc: '#f6efe0', lcD: '#d9cdb0', trim: '#c2372b', upper: 'blouse', uc: '#c2372b', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', itemR: 'baby'})},
  kaikeyi: {p: 'proud', mood: 'angry', c: ch({id: 'kaikeyi', name: 'Kaikeyi', body: 'female', ...WHEAT, lower: 'saree', lc: '#2f7a4a', lcD: '#1f5a34', trim: '#e0a02a', upper: 'blouse', uc: '#a8243a', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', gem: '#a8243a'})},
  babyRama: {p: 'bow', mood: 'smile', c: ch({id: 'babyRama', name: 'Young Rama', body: 'child', ...BLUE, face: 'child', lc: '#f0b93a', lcD: '#c98b1f', hair: 'bun', tilak: 'dot', itemR: 'bow'})},
  babyLakshmana: {p: 'stand', mood: 'smile', c: ch({id: 'babyLakshmana', name: 'Young Lakshmana', body: 'child', ...FAIR, face: 'child', lc: '#c2372b', lcD: '#962620', hair: 'bun', tilak: 'dot', itemR: 'bow'})},
  babyBharata: {p: 'fold', mood: 'smile', c: ch({id: 'babyBharata', name: 'Young Bharata', body: 'child', ...BLUE, face: 'child', lc: '#2f8a5a', lcD: '#1f6a42', hair: 'bun', tilak: 'dot'})},
  babyShatrughna: {p: 'point', mood: 'wonder', c: ch({id: 'babyShatrughna', name: 'Young Shatrughna', body: 'child', ...FAIR, face: 'child', lc: '#e0762a', lcD: '#b0541a', hair: 'bun', tilak: 'dot'})},
  // ---- sages
  vasishtha: {p: 'bless', mood: 'calm', c: ch({id: 'vasishtha', name: 'Vasishtha', body: 'old', ...DUSK, lower: 'robe', lc: '#f2c58a', lcD: '#d09a5a', trim: '#c2372b', hair: 'jata', hc: WHITE, beard: 'long', tilak: 'tripundra', itemL: 'staff', shawl: '#e8a456'})},
  vishvamitra: {p: 'point', mood: 'angry', c: ch({id: 'vishvamitra', name: 'Vishvamitra', body: 'lean', ...DUSK, lower: 'robe', lc: '#d8641e', lcD: '#a8480e', trim: '#8a1f2a', hair: 'jata', hc: GREY, beard: 'short', tilak: 'tripundra', itemL: 'mala', shawl: '#c8501a'})},
  narada: {p: 'veena', mood: 'smile', c: ch({id: 'narada', name: 'Narada', ...FAIR, lower: 'robe', lc: '#f6f0e0', lcD: '#d9cdb0', trim: '#e0a02a', hair: 'shikha', tilak: 'u', itemR: 'veena', garland: '#f08aa6'})},
  lomasha: {p: 'hold', mood: 'calm', c: ch({id: 'lomasha', name: 'Lomasha', body: 'old', ...DUSK, lower: 'valkala', lc: '#a07a4a', lcD: '#7a5a30', trim: '#7a5a30', hair: 'open', hc: WHITE, beard: 'long', hairy: true, tilak: 'tripundra', itemR: 'staff'})},
  drona: {p: 'bow', mood: 'calm', c: ch({id: 'drona', name: 'Dronacharya', body: 'old', ...DUSK, lc: '#f6efe0', lcD: '#d9cdb0', trim: '#c2372b', hair: 'bun', hc: GREY, beard: 'long', tilak: 'tripundra', itemR: 'bow', shawl: '#e8a456'})},
  // ---- Lanka
  ravana: {p: 'proud', mood: 'angry', c: ch({id: 'ravana', name: 'Ravana', ...RAKSHASA, lc: '#3f7f4f', lcD: '#2b5c38', trim: '#f2c14e', face: 'demon', crown: 'ravana', heads: 10, headSpread: 36, gem: '#3fb37a', itemR: 'sword', shawl: '#6a2a5a', upper: 'kavach', uc: '#d9a53a'})},
  mandodari: {p: 'fold', mood: 'sad', c: ch({id: 'mandodari', name: 'Mandodari', body: 'female', ...DUSK, lower: 'saree', lc: '#6a2a7a', lcD: '#4a1a5a', trim: '#e0a02a', upper: 'blouse', uc: '#e0a02a', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', gem: '#3fb37a'})},
  vibhishana: {p: 'fold', mood: 'calm', c: ch({id: 'vibhishana', name: 'Vibhishana', ...DUSK, lc: '#f6efe0', lcD: '#d9cdb0', trim: '#2f8a5a', crown: 'king', gem: '#2f8a5a', moustache: true, tilak: 'u', shawl: '#2f8a5a'})},
  indrajit: {p: 'bow', mood: 'angry', c: ch({id: 'indrajit', name: 'Indrajit', ...RAKSHASA, lc: '#2b2b4a', lcD: '#1a1a30', trim: '#e0a02a', face: 'demon', crown: 'ravana', itemR: 'bow', upper: 'kavach', uc: '#b9832a', gem: '#5a8ad0'})},
  kumbhakarna: {p: 'angry', mood: 'angry', c: ch({id: 'kumbhakarna', name: 'Kumbhakarna', body: 'stout', ...BRONZE, lc: '#a8243a', lcD: '#7a1a2a', trim: '#e0a02a', face: 'demon', crown: 'band', hair: 'open', itemR: 'gada', size: 1.25})},
  surpanakha: {p: 'point', mood: 'angry', c: ch({id: 'surpanakha', name: 'Surpanakha', body: 'female', ...RAKSHASA, lower: 'saree', lc: '#3a2a5a', lcD: '#241a3a', trim: '#c2372b', upper: 'blouse', uc: '#c2372b', face: 'female', hair: 'open', crown: 'band', tilak: 'none'})},
  // ---- Vibhishana's four counsellors (rakshasa ministers, calm and dharmic; plainer than Vibhishana: no king crown, no gold shawl)
  anala: {p: 'fold', mood: 'calm', c: ch({jaw: 'narrow', id: 'anala', name: 'Anala', skin: '#c19a62', skinD: '#977544', lc: '#e9e2cf', lcD: '#c4baa0', trim: '#2f6f6a', hair: 'bun', beard: 'short', crown: 'band', gem: '#2f8a5a', tilak: 'u', shawl: '#2f6f6a'})},
  panasa: {p: 'bless', mood: 'calm', c: ch({nose: 'broad', jaw: 'square', id: 'panasa', name: 'Panasa', body: 'stout', skin: '#8a5636', skinD: '#643a20', lc: '#d9902a', lcD: '#a96a18', trim: '#7a2a1a', hair: 'none', moustache: true, crown: 'band', gem: '#e0a02a', tilak: 'line', shawl: '#7a2a1a'})},
  sampati: {p: 'hold', mood: 'calm', c: ch({nose: 'hook', id: 'sampati', name: 'Sampati', body: 'old', skin: '#a89a78', skinD: '#7e7254', lower: 'robe', lc: '#cdbf9a', lcD: '#a29470', trim: '#6a5a3a', hair: 'long', hc: GREY, beard: 'long', tilak: 'tripundra', itemL: 'staff', shawl: '#8a7a56'})},
  pramati: {p: 'think', mood: 'calm', c: ch({nose: 'broad', jaw: 'narrow', id: 'pramati', name: 'Pramati', body: 'lean', skin: '#7d6a52', skinD: '#594a38', lc: '#3a5a7a', lcD: '#274260', trim: '#e0a02a', hair: 'long', moustache: true, tilak: 'dot', itemR: 'book', shawl: '#c9a46a'})},
  prahasta: {p: 'hold', mood: 'angry', c: ch({nose: 'hook', jaw: 'square', id: 'prahasta', name: 'Prahasta', body: 'stout', skin: '#5a5a6a', skinD: '#3e3e4c', lc: '#1f1f2a', lcD: '#12121a', trim: '#c2372b', face: 'demon', hair: 'short', beard: 'short', crown: 'band', gem: '#c2372b', upper: 'kavach', uc: '#8a8a92', itemR: 'spear', itemL: 'shield', tilak: 'none'})},
  // ---- vanaras and allies
  sharabha: {p: 'hold', mood: 'calm', c: ch({snout: 'long', mane: 'tall', id: 'sharabha', name: 'Sharabha', body: 'lean', skin: '#d8c9a0', skinD: '#b0a278', muzzle: '#f8f0dc', face: 'monkey', hc: '#8a7a58', lc: '#2a6a6a', lcD: '#1c4e4e', trim: '#e0a02a', crown: 'band', gem: '#2a6a6a', tail: true, upper: 'kavach', uc: '#b9c4c0', itemR: 'branch', tilak: 'none'})},
  mainda: {p: 'proud', mood: 'calm', c: ch({snout: 'short', mane: 'low', browRidge: true, id: 'mainda', name: 'Mainda', skin: '#7a5238', skinD: '#583824', muzzle: '#d9b98a', face: 'monkey', hc: '#3a2418', lc: '#7a2a3a', lcD: '#561a28', trim: '#e0a02a', crown: 'band', gem: '#c2372b', tail: true, upper: 'kavach', uc: '#b9832a', itemR: 'stone', tilak: 'line'})},
  hanuman: {p: 'hold', mood: 'smile', c: ch({id: 'hanuman', name: 'Hanuman', skin: '#e2843a', skinD: '#b8622a', muzzle: '#f6d9a8', face: 'monkey', hc: '#c8641e', lc: '#c2372b', lcD: '#962620', trim: '#f2c14e', crown: 'vanara', tail: true, itemR: 'gada', tilak: 'line', garland: '#f6c34a'})},
  sugriva: {p: 'proud', c: ch({id: 'sugriva', name: 'Sugriva', skin: '#c99a4a', skinD: '#9c7430', muzzle: '#f2dcae', face: 'monkey', hc: '#a8782a', lc: '#2f7a4a', lcD: '#1f5a34', trim: '#e0a02a', crown: 'king', tail: true, gem: '#2f8a5a', shawl: '#c2372b'})},
  angada: {p: 'hold', mood: 'smile', c: ch({id: 'angada', name: 'Angada', skin: '#d9a050', skinD: '#ae7a32', muzzle: '#f6e2b8', face: 'monkey', hc: '#b8802a', lc: '#3a6aa8', lcD: '#284e80', trim: '#f2c14e', crown: 'vanara', tail: true, itemR: 'gada', gem: '#3a6aa8'})},
  nala: {p: 'hold', c: ch({id: 'nala', name: 'Nala', skin: '#b8864a', skinD: '#8c6230', muzzle: '#efd6a6', face: 'monkey', hc: '#9c6a2a', lc: '#7a5a30', lcD: '#5a4020', trim: '#e0a02a', crown: 'band', tail: true, itemR: 'stone'})},
  nila: {p: 'hold', c: ch({id: 'nila', name: 'Nila', body: 'lean', skin: '#8f8a86', skinD: '#6a6662', muzzle: '#e6ddd0', face: 'monkey', hc: '#6a6662', lc: '#3a6a6a', lcD: '#284e4e', trim: '#e0a02a', crown: 'band', tail: true, itemR: 'stone'})},
  vanara: {p: 'hold', mood: 'smile', c: ch({id: 'vanara', name: 'Vanara soldier', skin: '#a8784a', skinD: '#7c5630', muzzle: '#efd6a6', face: 'monkey', hc: '#8a5a2a', lower: 'loin', lc: '#6a4a2a', lcD: '#4a3218', trim: '#c2372b', tail: true, itemR: 'branch', tilak: 'none'})},
  jambavan: {p: 'bless', mood: 'calm', c: ch({id: 'jambavan', name: 'Jambavan', body: 'stout', skin: '#4a3a32', skinD: '#2e231e', muzzle: '#b89a7a', face: 'bear', hc: '#2e231e', lc: '#c2372b', lcD: '#962620', trim: '#e0a02a', crown: 'band', itemL: 'staff', garland: '#f6c34a'})},
  // ---- gods
  brahma: {p: 'bless', mood: 'calm', c: ch({id: 'brahma', name: 'Brahma', body: 'old', skin: '#f0b45a', skinD: '#c88a34', lc: '#f6efe0', lcD: '#d9cdb0', trim: '#c2372b', hc: WHITE, beard: 'long', crown: 'king', heads: 3, headSpread: 46, arms: 4, extra: ['book', 'kamandalu'], itemL: 'mala', shawl: '#c2372b'})},
  vishnu: {p: 'bless', mood: 'smile', c: ch({id: 'vishnu', name: 'Vishnu', ...DEEPBLUE, lower: 'pitambar', lc: '#f5c542', lcD: '#cf9a22', trim: '#c2372b', crown: 'king', tilak: 'u', arms: 4, extra: ['conch', 'chakra'], itemL: 'gada', gem: '#2f8a5a', garland: '#f08aa6'})},
  lakshmi: {p: 'bless', mood: 'smile', c: ch({id: 'lakshmi', name: 'Lakshmi', body: 'female', ...FAIR, lower: 'saree', lc: '#d02a4a', lcD: '#a01a34', trim: '#f2c14e', upper: 'blouse', uc: '#f2c14e', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', arms: 4, extra: ['lotus', 'lotus'], gem: '#2f8a5a'})},
  shiva: {p: 'hold', mood: 'calm', c: ch({id: 'shiva', name: 'Shiva', skin: '#7fa9c9', skinD: '#5a83a3', lower: 'tiger', lc: '#e0902a', lcD: '#b06a1a', trim: '#3a1d0e', hair: 'jata', hc: '#3a2a20', crescent: true, snake: true, tilak: 'tripundra', itemR: 'trishul', itemL: 'damaru', garland: '#7a3a1c'})},
  indra: {p: 'hold', c: ch({id: 'indra', name: 'Indra', ...FAIR, lc: '#f5c542', lcD: '#cf9a22', trim: '#3a6aa8', crown: 'indra', itemR: 'vajra', moustache: true, shawl: '#3a6aa8', gem: '#3a6aa8'})},
  narasimha: {p: 'angry', mood: 'angry', c: ch({id: 'narasimha', name: 'Narasimha', skin: '#e8a24a', skinD: '#c07a2a', muzzle: '#f6dcae', face: 'lion', hc: '#e8732a', lower: 'pitambar', lc: '#f5c542', lcD: '#cf9a22', trim: '#c2372b', crown: 'king', arms: 4, extra: ['conch', 'chakra'], garland: '#f08aa6'})},
  durga: {p: 'bless', mood: 'calm', c: ch({id: 'durga', name: 'Durga', body: 'female', ...WHEAT, lower: 'saree', lc: '#c8202e', lcD: '#981620', trim: '#f2c14e', upper: 'blouse', uc: '#f2c14e', face: 'female', hair: 'open', crown: 'queen', tilak: 'dot', arms: 8, extra: ['sword', 'chakra', 'conch', 'trishul', 'lotus', 'bow'], itemL: 'none', gem: '#c8202e'})},
  hiranyakashipu: {p: 'proud', mood: 'angry', c: ch({id: 'hiranyakashipu', name: 'Hiranyakashipu', ...BRONZE, lc: '#1a1a1a', lcD: '#0e0e0e', trim: '#c2372b', face: 'demon', crown: 'king', gem: '#c2372b', upper: 'kavach', uc: '#8a6a2a', itemR: 'sword'})},
  // ---- Mahabharata
  krishna: {p: 'flute', mood: 'smile', c: ch({id: 'krishna', name: 'Krishna', ...DEEPBLUE, lower: 'pitambar', lc: '#f5c542', lcD: '#cf9a22', trim: '#2f8a5a', crown: 'krishna', tilak: 'u', itemR: 'flute', garland: '#f6f0e0', gem: '#2f8a5a'})},
  arjuna: {p: 'bow', c: ch({id: 'arjuna', name: 'Arjuna', ...DUSK, lc: '#f6efe0', lcD: '#d9cdb0', trim: '#3a6aa8', crown: 'cone', itemR: 'bow', upper: 'kavach', uc: '#c9c3b0', gem: '#3a6aa8'})},
  karna: {p: 'proud', c: ch({id: 'karna', name: 'Karna', ...WHEAT, lc: '#c2372b', lcD: '#962620', trim: '#f2c14e', crown: 'king', upper: 'kavach', uc: '#f2c14e', gem: '#e8562a', itemR: 'bow'})},
  bhishma: {p: 'hold', mood: 'calm', c: ch({id: 'bhishma', name: 'Bhishma', body: 'old', ...FAIR, lc: '#f6f3ea', lcD: '#d9d3c3', trim: '#b9832a', hc: WHITE, hair: 'long', beard: 'long', crown: 'band', upper: 'kavach', uc: '#c9c9c9', itemR: 'bow', shawl: '#f6f3ea'})},
  draupadi: {p: 'stand', mood: 'calm', c: ch({id: 'draupadi', name: 'Draupadi', body: 'female', ...DUSK, lower: 'saree', lc: '#6a2a8a', lcD: '#4a1a6a', trim: '#e0a02a', upper: 'blouse', uc: '#e0a02a', face: 'female', hair: 'open', crown: 'queen', tilak: 'none', gem: '#c2372b'})},
  duryodhana: {p: 'proud', mood: 'angry', c: ch({id: 'duryodhana', name: 'Duryodhana', body: 'stout', ...DUSK, lc: '#3a2a1a', lcD: '#241a10', trim: '#c2372b', crown: 'king', moustache: true, upper: 'kavach', uc: '#8a6a2a', itemR: 'gada', gem: '#c2372b'})},
  yudhishthira: {p: 'bless', mood: 'calm', c: ch({id: 'yudhishthira', name: 'Yudhishthira', ...WHEAT, lc: '#f6efe0', lcD: '#d9cdb0', trim: '#e0a02a', crown: 'king', tilak: 'u', beard: 'short', itemL: 'spear', shawl: '#f6f3ea'})},
  // ---- Vibhishana film (2026-11-18, second batch). Variants are separate ids (courtier1..3, pandit1..2, lankaCitizenM/F).
  // courtiers: rakshasa darbaris, no crown, plain dhoti, varied skin/hair/face
  courtier1: {p: 'stand', mood: 'smile', c: ch({id: 'courtier1', name: 'Courtier (laughing)', skin: '#a8452f', skinD: '#7e3120', face: 'demon', hair: 'short', hc: '#1d1410', moustache: true, lc: '#8a6a3a', lcD: '#6a4e26', trim: '#7a2a1a', crown: 'none', tilak: 'none', gem: '#c2372b'})},
  courtier2: {p: 'fold', mood: 'calm', c: ch({id: 'courtier2', name: 'Courtier (bowing)', body: 'stout', nose: 'broad', jaw: 'square', skin: '#8a5a46', skinD: '#654030', hair: 'long', hc: '#2a1812', lc: '#3a5a6a', lcD: '#274250', trim: '#d9a53a', crown: 'none', tilak: 'line', shawl: '#6a2a3a'})},
  courtier3: {p: 'stand', mood: 'calm', c: ch({id: 'courtier3', name: 'Courtier (minister)', body: 'lean', nose: 'hook', skin: '#9a7a46', skinD: '#725a30', face: 'demon', hair: 'bun', hc: '#241812', beard: 'short', lc: '#6a2a3a', lcD: '#4a1a28', trim: '#c9a46a', crown: 'none', tilak: 'dot', gem: '#e0a02a'})},
  // pandits: shaved head with choti, janeu (the white sash line is drawn on every bare-chested man), white dhoti, cross-legged on the floor, ladle (karchhi)
  pandit1: {p: 'sitFloorHold', mood: 'calm', c: ch({id: 'pandit1', name: 'Pandit (young)', ...FAIR, hair: 'choti', hc: '#1d1410', lc: '#f6f1e4', lcD: '#d9cdb0', trim: '#c2372b', crown: 'none', tilak: 'u', itemR: 'karchhi', garland: '#f6f0e0'})},
  pandit2: {p: 'sitFloorHold', mood: 'smile', c: ch({id: 'pandit2', name: 'Pandit (elder)', body: 'old', ...WHEAT, hair: 'choti', hc: WHITE, beard: 'short', lc: '#f6f1e4', lcD: '#d9cdb0', trim: '#b9832a', crown: 'none', tilak: 'tripundra', itemR: 'karchhi'})},
  // hunter (nishada): lean, dusky skin, loincloth, net, shivering with cold
  hunter: {p: 'fold', mood: 'sad', c: ch({id: 'hunter', name: 'Hunter (Nishada)', body: 'lean', nose: 'broad', jaw: 'narrow', skin: '#7d5638', skinD: '#5a3c24', hair: 'open', hc: '#1a110d', lower: 'loin', lc: '#6a4a2a', lcD: '#4a3218', trim: '#8a2a1a', crown: 'none', tilak: 'none', itemL: 'jaal', shiver: true})},
  // citizens of Lanka: plain cloth, folded hands (crowd: use crowdCitizen(i) for 8 different ones)
  lankaCitizenM: {p: 'fold', mood: 'sad', c: ch({id: 'lankaCitizenM', name: 'Lanka citizen (man)', skin: '#b8704a', skinD: '#8c5034', hair: 'short', hc: '#1d1410', lc: '#e9e2cf', lcD: '#c4baa0', trim: '#8a8a7a', crown: 'none', tilak: 'none', shawl: '#cfc8b8'})},
  lankaCitizenF: {p: 'fold', mood: 'sad', c: ch({id: 'lankaCitizenF', name: 'Lanka citizen (woman)', body: 'female', skin: '#b8704a', skinD: '#8c5034', lower: 'saree', lc: '#e4ddc8', lcD: '#bdb498', trim: '#7a7a6a', upper: 'blouse', uc: '#bdb498', face: 'female', hair: 'braid', hc: '#1d1410', crown: 'none', tilak: 'none'})},
  // young Ravana at tapasya: ONE head, no crown, matted hair, cross-legged on the floor, hands folded
  ravanaYoung: {p: 'sitFloor', mood: 'calm', c: ch({id: 'ravanaYoung', name: 'Ravana (young, tapasya)', body: 'lean', jaw: 'square', skin: '#c4553a', skinD: '#963a28', hair: 'jata', hc: '#2a1812', lower: 'valkala', lc: '#a07a4a', lcD: '#7a5a30', trim: '#7a5a30', crown: 'none', tilak: 'tripundra', gem: '#3fb37a', itemL: 'mala'})},
  // ---- Ravana film additions (Topic R15)
  sushena: {p: 'kneel', mood: 'calm', c: ch({id: 'sushena', name: 'Sushena', body: 'male', skin: '#c99a4a', skinD: '#9c7430', muzzle: '#efd6a6', face: 'monkey', hc: GREY, beard: 'short', lower: 'dhoti', lc: '#7a5a30', lcD: '#5a4020', trim: '#2f8a5a', crown: 'band', gem: '#2f8a5a', tail: true, shawl: '#5a7a40'})},
  matali: {p: 'fold', mood: 'calm', c: ch({id: 'matali', name: 'Matali', ...FAIR, lc: '#f5c542', lcD: '#cf9a22', trim: '#2f8a5a', crown: 'cone', shawl: '#2f8a5a', gem: '#3a6aa8'})},
  agastya: {p: 'bless', mood: 'calm', c: ch({id: 'agastya', name: 'Agastya', body: 'old', ...DUSK, lower: 'robe', lc: '#d8641e', lcD: '#a8480e', trim: '#8a1f2a', hair: 'jata', hc: WHITE, beard: 'long', tilak: 'tripundra', itemL: 'kamandalu', shawl: '#e8a456'})},
  sarathi: {p: 'fold', mood: 'calm', c: ch({id: 'sarathi', name: 'Sarathi', ...BRONZE, face: 'demon', hair: 'short', hc: HAIR, moustache: true, upper: 'kavach', uc: '#8a6a2a', lc: '#3a2a1a', lcD: '#241a10', trim: '#c2372b', crown: 'band', gem: '#c2372b'})},
  // ---- Ram Setu film additions (Topic R14)
  samudra: {p: 'stand', mood: 'calm', c: ch({id: 'samudra', name: 'Samudra', skin: '#236e96', skinD: '#164863', lower: 'dhoti', lc: '#c2372b', lcD: '#962620', trim: '#f2c14e', crown: 'king', gem: '#38bdf8', moustache: true, garland: '#ffffff', shawl: '#f2c14e', itemR: 'conch'})},
  valmiki: {p: 'sitFloorHold', mood: 'calm', c: ch({id: 'valmiki', name: 'Valmiki', body: 'old', ...DUSK, lower: 'robe', lc: '#f2c58a', lcD: '#d09a5a', trim: '#c2372b', hair: 'jata', hc: WHITE, beard: 'long', tilak: 'tripundra', itemR: 'book', shawl: '#e8a456'})},
  vishwakarma: {p: 'bless', mood: 'calm', c: ch({id: 'vishwakarma', name: 'Vishwakarma', ...FAIR, lower: 'dhoti', lc: '#f5c542', lcD: '#cf9a22', trim: '#c2372b', hair: 'bun', hc: GREY, beard: 'short', crown: 'king', gem: '#2f8a5a', tilak: 'u', shawl: '#c2372b', itemR: 'staff'})},
  ganga: {p: 'stand', mood: 'calm', c: ch({id: 'ganga', name: 'Ganga', body: 'female', ...FAIR, lower: 'saree', lc: '#e0f2fe', lcD: '#bae6fd', trim: '#0284c7', upper: 'blouse', uc: '#0284c7', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', gem: '#38bdf8', garland: '#ffffff', extra: ['lotus', 'lotus']})},
  sindhu: {p: 'stand', mood: 'calm', c: ch({id: 'sindhu', name: 'Sindhu', body: 'female', ...WHEAT, lower: 'saree', lc: '#dcfce7', lcD: '#bbf7d0', trim: '#16a34a', upper: 'blouse', uc: '#16a34a', face: 'female', hair: 'braid', crown: 'queen', tilak: 'none', gem: '#22c55e', garland: '#ffffff', extra: ['lotus', 'lotus']})},
  // ---- Kumbhakarna film addition (Topic B05)
  saraswati: {p: 'veena', mood: 'calm', c: ch({id: 'saraswati', name: 'Saraswati', body: 'female', ...FAIR, lower: 'saree', lc: '#f6f3ea', lcD: '#dfd9c8', trim: '#e0a02a', upper: 'blouse', uc: '#f6f3ea', face: 'female', hair: 'braid', crown: 'queen', tilak: 'dot', itemR: 'veena', gem: '#38bdf8', garland: '#ffffff'})},
  // ---- Ravana's Curses film additions (Topic B06)
  kubera: {p: 'sit', mood: 'calm', c: ch({id: 'kubera', name: 'Kubera', body: 'stout', ...FAIR, lc: '#f5c542', lcD: '#cf9a22', trim: '#2f8a5a', crown: 'king', gem: '#2f8a5a', moustache: true, shawl: '#c2372b', itemR: 'gada'})},
  nandi: {p: 'stand', mood: 'angry', c: ch({id: 'nandi', name: 'Nandi', ...DUSK, face: 'monkey', muzzle: '#f2dcae', lc: '#e0902a', lcD: '#b06a1a', trim: '#c2372b', hair: 'jata', hc: '#2a1812', tilak: 'tripundra', itemR: 'staff', shawl: '#c2372b'})},
  vedavati: {p: 'sitFloor', mood: 'calm', c: ch({id: 'vedavati', name: 'Vedavati', body: 'female', ...FAIR, lower: 'saree', lc: '#e8a456', lcD: '#c48036', trim: '#8a1f2a', upper: 'blouse', uc: '#c8641e', face: 'female', hair: 'open', crown: 'none', tilak: 'tripundra', garland: '#f6f0e0'})},
  anaranya: {p: 'bow', mood: 'angry', c: ch({id: 'anaranya', name: 'Anaranya', body: 'old', ...DUSK, lc: '#f6efe0', lcD: '#d9cdb0', trim: '#c2372b', hc: WHITE, beard: 'long', moustache: true, crown: 'king', tilak: 'u', itemR: 'bow', shawl: '#c2372b'})},
  rambha: {p: 'fold', mood: 'sad', c: ch({id: 'rambha', name: 'Rambha', body: 'female', ...FAIR, lower: 'saree', lc: '#f08aa6', lcD: '#c96280', trim: '#f2c14e', upper: 'blouse', uc: '#c96280', face: 'female', hair: 'braid', crown: 'queen', tilak: 'dot', garland: '#f6f0e0', gem: '#38bdf8'})},
  nalakubara: {p: 'point', mood: 'angry', c: ch({id: 'nalakubara', name: 'Nalakubara', ...FAIR, lc: '#3a6aa8', lcD: '#284e80', trim: '#f2c14e', crown: 'cone', gem: '#38bdf8', shawl: '#f2c14e', itemL: 'kamandalu'})},
  // ---- Sita Agni Pariksha film additions (#64)
  agni: {p: 'bless', mood: 'calm', c: ch({id: 'agni', name: 'Agni Dev', skin: '#e86b2c', skinD: '#b84818', lower: 'pitambar', lc: '#c2372b', lcD: '#962620', trim: '#f5c542', crown: 'king', tilak: 'u', arms: 4, extra: ['lotus', 'mala'], itemR: 'kamandalu', shawl: '#f5c542', garland: '#ff9e2c', gem: '#ffd970'})},
  lav: {p: 'bow', mood: 'smile', c: ch({id: 'lav', name: 'Lav', body: 'child', ...BLUE, face: 'child', lower: 'valkala', lc: '#e0762a', lcD: '#b0541a', trim: '#c2372b', hair: 'bun', tilak: 'dot', itemR: 'bow'})},
  kush: {p: 'bow', mood: 'smile', c: ch({id: 'kush', name: 'Kush', body: 'child', ...FAIR, face: 'child', lower: 'valkala', lc: '#2f8a5a', lcD: '#1f6a42', trim: '#e0a02a', hair: 'bun', tilak: 'dot', itemR: 'bow'})},
  // ---- Lav-Kush Ashwamedha film additions (#69)
  ayodhyaSoldier1: {p: 'hold', mood: 'calm', c: ch({id: 'ayodhyaSoldier1', name: 'Ayodhya Soldier 1', ...WHEAT, upper: 'kavach', uc: '#9a6a2a', lc: '#c2372b', lcD: '#8f2420', trim: '#f2c14e', crown: 'band', hair: 'short', moustache: true, itemR: 'spear'})},
  ayodhyaSoldier2: {p: 'hold', mood: 'calm', c: ch({id: 'ayodhyaSoldier2', name: 'Ayodhya Soldier 2', body: 'stout', ...DUSK, upper: 'kavach', uc: '#7a5220', lc: '#e0762a', lcD: '#b0541a', trim: '#f2c14e', crown: 'band', hair: 'bun', beard: 'short', itemR: 'sword'})},
  ayodhyaCaptain: {p: 'point', mood: 'angry', c: ch({id: 'ayodhyaCaptain', name: 'Ayodhya Captain', ...FAIR, upper: 'kavach', uc: '#b9832a', lc: '#8a1f2a', lcD: '#5e141c', trim: '#f5c542', crown: 'cone', moustache: true, shawl: '#c2372b', itemR: 'sword'})},
  ascetic1: {p: 'sitCross', mood: 'calm', c: ch({id: 'ascetic1', name: 'Ascetic (young)', body: 'lean', ...WHEAT, lower: 'valkala', lc: '#c98a4a', lcD: '#9c642a', trim: '#7a4a20', hair: 'jata', tilak: 'tripundra', itemR: 'kamandalu'})},
  ascetic2: {p: 'sitCross', mood: 'calm', c: ch({id: 'ascetic2', name: 'Ascetic (elder)', body: 'old', ...DUSK, lower: 'valkala', lc: '#a87640', lcD: '#7a5228', trim: '#7a4a20', hair: 'jata', hc: GREY, beard: 'short', tilak: 'u', itemL: 'mala'})},
  servant1: {p: 'fold', mood: 'calm', c: ch({id: 'servant1', name: 'Royal Attendant', ...WHEAT, lc: '#f0d9a0', lcD: '#c9ad6a', trim: '#c2372b', crown: 'band', hair: 'bun', shawl: '#c2372b'})},
  king1: {p: 'fold', mood: 'calm', c: ch({id: 'king1', name: 'Allied King 1', ...FAIR, lc: '#2f8a5a', lcD: '#1f6a42', trim: '#f5c542', crown: 'king', moustache: true, shawl: '#e0a02a'})},
  king2: {p: 'fold', mood: 'calm', c: ch({id: 'king2', name: 'Allied King 2', ...DUSK, lc: '#3a6aa8', lcD: '#244878', trim: '#f5c542', crown: 'king', beard: 'short', shawl: '#c2372b'})},
  // ---- Sita Dharti Mein Samaa additions (#74-#78)
  bhumiDevi: {p: 'bless', mood: 'smile', c: ch({id: 'bhumiDevi', name: 'Bhumi Devi', body: 'female', ...WHEAT, lower: 'saree', lc: '#2f8a5a', lcD: '#1f5a3a', trim: '#f5c542', upper: 'blouse', uc: '#2f8a5a', face: 'female', hair: 'braid', crown: 'queen', tilak: 'dot', garland: '#f08aa6', gem: '#f5c542', extra: ['lotus', 'lotus']})},
  sitaAshram: {p: 'fold', mood: 'calm', c: ch({id: 'sitaAshram', name: 'Sita (Ashram)', body: 'female', ...FAIR, lower: 'saree', lc: '#d87624', lcD: '#a85616', trim: '#8a3a18', upper: 'blouse', uc: '#a85616', face: 'female', hair: 'braid', crown: 'none', tilak: 'none', gem: 'none'})},
  janaka: {p: 'bless', mood: 'smile', c: ch({id: 'janaka', name: 'King Janaka', body: 'old', ...FAIR, lc: '#f5c542', lcD: '#cf9a22', trim: '#8a1f2a', hc: WHITE, beard: 'long', moustache: true, crown: 'king', tilak: 'u', shawl: '#8a1f2a', gem: '#2f8a5a'})},
  // ---- Ram Sarayu Jal Samadhi additions (#79-#83)
  kaal: {p: 'point', mood: 'calm', c: ch({id: 'kaal', name: 'Kaal', ...DEEPBLUE, lower: 'robe', lc: '#2b3a6a', lcD: '#1a2448', trim: '#f5c542', hair: 'jata', hc: '#dce4f7', beard: 'short', tilak: 'tripundra', itemL: 'staff', shawl: '#4a5d9a'})},
  durvasa: {p: 'point', mood: 'angry', c: ch({id: 'durvasa', name: 'Durvasa', body: 'lean', ...DUSK, lower: 'robe', lc: '#a8321e', lcD: '#7a2012', trim: '#f2c14e', hair: 'jata', hc: GREY, beard: 'short', moustache: true, tilak: 'tripundra', itemR: 'staff', shawl: '#c2372b'})},
  ramaWhite: {p: 'stand', mood: 'calm', c: ch({id: 'ramaWhite', name: 'Rama (white robes)', ...BLUE, lc: '#f6f2e8', lcD: '#d4ccb8', trim: '#f5c542', crown: 'none', hair: 'bun', tilak: 'u', shawl: '#efe9d8', garland: '#f6f0e0'})},
};

export const SHEETS: string[][] = [
  ['rama', 'lakshmana', 'sita', 'bharata', 'shatrughna', 'ramaKing'],
  ['dasharatha', 'kausalya', 'kaikeyi', 'babyRama', 'babyLakshmana', 'babyBharata', 'babyShatrughna'],
  ['ravana', 'mandodari', 'vibhishana', 'indrajit', 'kumbhakarna', 'surpanakha'],
  ['hanuman', 'sugriva', 'angada', 'nala', 'nila', 'vanara', 'jambavan'],
  ['brahma', 'vishnu', 'lakshmi', 'shiva', 'indra', 'narasimha', 'durga'],
  ['vasishtha', 'vishvamitra', 'narada', 'lomasha', 'drona', 'hiranyakashipu'],
  ['krishna', 'arjuna', 'karna', 'bhishma', 'draupadi', 'duryodhana', 'yudhishthira'],
  ['prahasta', 'mainda', 'anala', 'sharabha', 'panasa', 'sampati', 'pramati'],
  ['courtier1', 'courtier2', 'courtier3', 'pandit1', 'pandit2', 'hunter', 'ravanaYoung'],
  ['lankaCitizenM', 'lankaCitizenF'],
  ['sushena', 'matali', 'agastya', 'sarathi'],
  ['samudra', 'valmiki', 'vishwakarma', 'ganga', 'sindhu', 'saraswati'],
  ['kubera', 'nandi', 'vedavati', 'anaranya', 'rambha', 'nalakubara'],
  ['agni', 'lav', 'kush'],
];

// 8 different Lanka citizens for the pyre crowd (i = 0..n): alternates man / woman, varies skin, cloth, hair and build.
const CROWD_SKIN = [{skin: '#b8704a', skinD: '#8c5034'}, {skin: '#a8603e', skinD: '#7e4428'}, {skin: '#c98a58', skinD: '#9c653a'}, {skin: '#9a5a38', skinD: '#6e3d1f'}];
const CROWD_CLOTH = [['#e9e2cf', '#c4baa0'], ['#d9d3c3', '#b0a890'], ['#efe6d2', '#cbbd9c'], ['#cfc8b8', '#a89f8a']];
export const crowdCitizen = (i: number): Entry => {
  const base = CAST[i % 2 ? 'lankaCitizenF' : 'lankaCitizenM'];
  const sk = CROWD_SKIN[(i * 3 + (i >> 2) * 2 + 1) % 4], cl = CROWD_CLOTH[(i * 5 + (i >> 2) + 2) % 4];
  const c: Char = {...base.c, id: `citizen${i}`, ...sk, lc: cl[0], lcD: cl[1]};
  if (i % 2) { c.uc = cl[1]; c.hair = (['braid', 'bun', 'open', 'braid'] as const)[(i - 1) / 2]; }
  else { c.shawl = cl[1]; c.body = (['old', 'male', 'lean', 'stout'] as const)[i / 2]; if (i === 0) c.hc = WHITE; if (i === 6) c.hair = 'bun'; }
  return {...base, c};
};
