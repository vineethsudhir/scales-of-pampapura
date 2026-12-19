import type { ColliderBox, ModelId, ModelMeta, ModelOwner } from './types.ts';

type Extra = Partial<Pick<ModelMeta, 'below' | 'originZ' | 'variants' | 'colliders' | 'parts' | 'instanced'>>;
/** Default collider = the full footprint. */
const m = (id: ModelId, owner: ModelOwner, label: string, w: number, d: number, h: number, maxTris: number, e: Extra = {}): ModelMeta => ({
  id, owner, label, w, d, h, maxTris, below: 0, originZ: 0, variants: ['default'], parts: [], instanced: false,
  colliders: [{ x: 0, z: 0, w, d }], ...e,
});
const box = (x: number, z: number, w: number, d: number): ColliderBox => ({ x, z, w, d });
const BODY = ['body', 'head', 'armL', 'armR', 'legL', 'legR', 'hand'] as const;
const npc = (id: ModelId, label: string) =>
  m(id, 'B', label, 1.2, 1, 2.1, 900, { parts: BODY, colliders: [box(0, 0, 0.8, 0.8)] });
const stall = (id: ModelId, label: string) => m(id, 'B', label, 4, 3, 3.4, 1400, { parts: ['counter'] });

export const CATALOG = {
  // ---- Agent A: monuments.ts
  gopuram_virupaksha: m('gopuram_virupaksha', 'A', 'Virupaksha Gopuram', 10, 7, 16, 4500,
    { colliders: [box(-3.25, 0, 3.5, 7), box(3.25, 0, 3.5, 7)] }), // 3-wide walkable passage along z
  vitthala_temple: m('vitthala_temple', 'A', 'Vitthala Temple', 10, 8, 12, 3600,
    { colliders: [box(-3.2, 0, 3.6, 8), box(3.2, 0, 3.6, 8)] }),
  musical_hall: m('musical_hall', 'A', 'Musical Pillars Hall', 9, 6, 5.2, 2800),
  royal_palace: m('royal_palace', 'A', 'Royal Palace', 18, 12, 6.2, 4200,
    { colliders: [box(0, -1, 18, 9.6), box(0, 4.9, 4.2, 2.2)] }),
  palace_pavilion: m('palace_pavilion', 'A', 'Royal Pavilion', 8, 8, 5.5, 2400),
  stone_chariot: m('stone_chariot', 'A', 'Stone Chariot of Vitthala', 4, 6, 5, 3000, { parts: ['wheelFL', 'wheelFR', 'wheelBL', 'wheelBR'] }),
  lotus_mahal: m('lotus_mahal', 'A', 'Lotus Mahal', 9, 9, 7.5, 4500),
  elephant_stables: m('elephant_stables', 'A', 'Elephant Stables', 24, 5, 7, 5500),
  mahanavami_dibba: m('mahanavami_dibba', 'A', 'Mahanavami Dibba', 12, 12, 5, 2000, { parts: ['throne'] }),
  // Stair on +x, 3.2 wide, up to an open terrace at y 2.4; the shrine stands at the back of it.
  hemakuta_hill: m('hemakuta_hill', 'A', 'Hemakuta Hill Shrine', 12, 9, 7, 1800, { parts: ['garlands'],
    colliders: [box(-5.6, 0, 0.8, 9), box(-1.8, -4.2, 8.4, 0.6), box(-1.8, 4.2, 8.4, 0.6), box(-3.6, 0, 3.4, 4), box(4.2, -3.05, 3.6, 2.9), box(4.2, 3.05, 3.6, 2.9), box(0.6, -2.9, 2, 0.9)] }),
  stepped_tank: m('stepped_tank', 'A', 'Stepped Tank', 10, 10, 0.5, 2500, { below: 2.6 }),
  aqueduct: m('aqueduct', 'A', 'Stone Aqueduct', 10, 1.2, 2.6, 700),
  nine_domed_mosque: m('nine_domed_mosque', 'A', 'Nine-Domed Mosque', 9, 9, 6, 4000),
  moorish_watchtower: m('moorish_watchtower', 'A', 'Moorish Watchtower', 4, 4, 9, 1800),
  // ---- Agent A: landscape.ts
  boulder_ridge: m('boulder_ridge', 'A', 'Granite Ridge', 12, 6, 7, 1600, { variants: ['a', 'b', 'c'] }),
  boulder_cluster: m('boulder_cluster', 'A', 'Boulder Cluster', 4, 4, 3, 500, { variants: ['a', 'b', 'c'], instanced: true }),
  boulder_single: m('boulder_single', 'A', 'Boulder', 1.6, 1.6, 1.2, 80, { instanced: true }),
  tree_palm: m('tree_palm', 'A', 'Coconut Palm', 3.6, 3.6, 6, 350, { instanced: true, colliders: [box(0, 0, 0.6, 0.6)] }),
  tree_banyan: m('tree_banyan', 'A', 'Banyan', 8, 8, 7, 900, { instanced: true, colliders: [box(0, 0, 2, 2)] }),
  tree_banana: m('tree_banana', 'A', 'Banana Plant', 2, 2, 2.6, 160, { instanced: true, colliders: [box(0, 0, 0.5, 0.5)] }),
  coracle: m('coracle', 'A', 'Tungabhadra Coracle', 2.4, 2.4, 1, 400, { parts: ['paddle'] }),
  // ---- Agent B: market.ts
  bazaar_mandapa: m('bazaar_mandapa', 'B', 'Bazaar Mandapa', 8, 4, 4.2, 1200, { variants: ['default', 'weathered'] }),
  stall_spice: stall('stall_spice', 'Pepper & Spice Stall'),
  stall_gem: stall('stall_gem', 'Golconda Gem Stall'),
  stall_horse: m('stall_horse', 'B', 'Warhorse Corral', 8, 6, 3.4, 1400, { parts: ['counter', 'horseA', 'horseB'] }),
  stall_porcelain: stall('stall_porcelain', 'Ming Porcelain & Silk Stall'),
  stall_textile: stall('stall_textile', 'Coromandel Textile & Indigo Stall'),
  stall_betel: stall('stall_betel', 'Pan Supari Stall'),
  // S-bend: enter at the right of the front face, leave at the left of the back face; 3 wide throughout.
  gateway_zigzag: m('gateway_zigzag', 'B', 'Zigzag Gateway', 14, 10, 8, 3500, {
    variants: ['talarigatta', 'bhima'],
    colliders: [box(-2.75, 3.5, 8.5, 3), box(5.75, 3.5, 2.5, 3), box(-6.5, 0, 1, 4), box(6.5, 0, 1, 4), box(-5.75, -3.5, 2.5, 3), box(2.75, -3.5, 8.5, 3)],
  }),
  wall_segment: m('wall_segment', 'B', 'Fort Wall', 8, 1.6, 3.6, 300, { instanced: true }),
  coracle_jetty: m('coracle_jetty', 'B', 'Tungabhadra Coracle Jetty', 7, 6, 3.2, 900,
    { colliders: [box(0, -1, 7, 4)], parts: ['boat', 'lantern'] }),
  anegundi_bastion: m('anegundi_bastion', 'B', 'Anegundi River Bastion', 11, 8, 7.2, 1800,
    { parts: ['banner'] }),
  kamalapura_arch: m('kamalapura_arch', 'B', 'Kamalapura South Gatehouse', 10, 5, 6.4, 1400,
    { colliders: [box(-3.6, 0, 2.8, 5), box(3.6, 0, 2.8, 5)] }),
  guild_hall: m('guild_hall', 'B', 'Merchant Guild Hall', 9, 7, 6.5, 2800, { parts: ['door'] }),
  warehouse: m('warehouse', 'B', 'Warehouse', 7, 6, 4.5, 1200, { parts: ['door'] }),
  house_residence: m('house_residence', 'B', 'Pampapura Residence', 6, 5, 4.8, 1400,
    { variants: ['loft', 'canal', 'townhouse', 'haveli'], parts: ['door', 'banner'] }),
  tavern_inn: m('tavern_inn', 'B', 'Bazaar Chatram & Tavern', 7, 6, 4.8, 1300, { parts: ['door', 'lantern'] }),
  foreign_house: m('foreign_house', 'B', 'Foreign Trading House', 8, 6, 5.8, 1500, { parts: ['door', 'crest'] }),
  tier_scaffold: m('tier_scaffold', 'B', 'Timber Scaffolding', 11, 8, 12, 900, { colliders: [] }),
  imperial_banner_arch: m('imperial_banner_arch', 'B', 'Imperial Festival Arch', 7, 2, 6, 700,
    { colliders: [], parts: ['pennants'] }),
  player_stand: m('player_stand', 'B', 'Trader Bazaar Stand', 4, 3, 3.6, 1200,
    { variants: ['volume', 'fair', 'luxury'], parts: ['counter', 'banner'] }),
  // ---- Agent B: characters.ts
  player_trader: m('player_trader', 'B', 'Trader', 2.4, 6, 2.6, 2600, {
    originZ: -2.4, variants: ['backpack', 'handcart', 'oxcart'], colliders: [box(0, 0, 0.8, 0.8)], parts: [...BODY, 'cargo'] }),
  npc_portuguese: npc('npc_portuguese', 'Portuguese Factor'),
  npc_italian: npc('npc_italian', 'Italian Merchant'),
  npc_persian: npc('npc_persian', 'Persian Broker'),
  npc_guild_elder: npc('npc_guild_elder', 'Kannada Guild Elder'),
  npc_royal_guard: npc('npc_royal_guard', 'Royal Guard'),
  npc_scholar_poet: npc('npc_scholar_poet', 'Scholar-Poet'),
  npc_broker: m('npc_broker', 'B', 'Bazaar Specialist Broker', 1.2, 1, 2.1, 900, {
    variants: ['saraf', 'weaver', 'caravaneer', 'musician'], parts: BODY, colliders: [box(0, 0, 0.8, 0.8)],
  }),
  npc_farmer: m('npc_farmer', 'B', 'Canal Grower / Ferryman', 1.2, 1, 2.1, 900, {
    variants: ['farmer', 'ferryman'], parts: BODY, colliders: [box(0, 0, 0.8, 0.8)],
  }),
  npc_crowd: m('npc_crowd', 'B', 'Ambient Pampapura Townsfolk', 1.2, 1, 2.0, 500, {
    variants: ['pilgrim', 'shopper', 'porter', 'foreigner'], parts: BODY, colliders: [],
  }),
  warhorse: m('warhorse', 'B', 'Arabian Warhorse', 1.1, 3, 2.6, 1100, {
    variants: ['bay', 'grey'], colliders: [box(0, 0, 1, 2.4)], parts: ['body', 'head', 'legFL', 'legFR', 'legBL', 'legBR', 'tail'] }),
} as const satisfies Record<ModelId, ModelMeta>;
