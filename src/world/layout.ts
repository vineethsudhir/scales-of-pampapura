import type { ModelId } from '../models/types.ts';
import type { DistrictId, GoodId, Tier } from '../sim/data.ts';

/**
 * True North-Up geographic Hampi Valley layout inspired by the ASI Kamalapura Valley Model
 * and public archaeological surveys of Vijayanagara:
 * - Screen UP (−z) = Geographic NORTH (Tungabhadra River, Anjanadri, Anegundi)
 * - Screen RIGHT (+x) = Geographic EAST (Vitthala, Moorish Quarter, Bhima's & Domed Gates)
 * - Screen DOWN (+z) = Geographic SOUTH (Royal Centre, Pan Supari, Kamalapura Tank)
 * - Screen LEFT (−x) = Geographic WEST (Virupaksha, Hampi Bazaar, Krishna Bazaar, Hiriya Canal)
 */
export const WORLD = { minX: -70, maxX: 70, minZ: -66, maxZ: 66 };
/** Northern Tungabhadra River shoreline: z <= RIVER_Z is water and never walkable. */
export const RIVER_Z = -44;
const Q = Math.PI / 2;

export interface Place { m: ModelId; x: number; z: number; ry?: number; variant?: string; seed?: number; id?: string }
export interface District { id: DistrictId; label: string; signature: GoodId; x: number; z: number; w: number; d: number; spawn: [number, number] }

export interface MuseumFlag {
  label: string;
  x: number;
  z: number;
  y: number;
}

export const DISTRICTS: readonly District[] = [
  { id: 'hampi_bazaar',    label: 'Hampi Bazaar',    signature: 'pepper',    x: -40, z: -22, w: 60, d: 42, spawn: [-36, -22] },
  { id: 'krishna_bazaar',  label: 'Krishna Bazaar',  signature: 'textile',   x: -40, z: 12,  w: 60, d: 28, spawn: [-36, 12] },
  { id: 'pan_supari',      label: 'Pan Supari',      signature: 'betel',     x: -23, z: 46,  w: 94, d: 40, spawn: [-22, 42] },
  { id: 'moorish_quarter', label: 'Moorish Quarter', signature: 'textile',   x: 47,  z: 36,  w: 46, d: 60, spawn: [44, 42] },
  { id: 'vitthala_bazaar', label: 'Vitthala Bazaar', signature: 'horse',     x: 47,  z: -19, w: 46, d: 50, spawn: [44, -22] },
  { id: 'soolai_bazaar',   label: 'Soolai Bazaar',   signature: 'gem',       x: 7,   z: -26, w: 34, d: 36, spawn: [7, -22] },
];

/** Crossing a portal line is one sim 'travel'. gate = Sunka toll. Index i joins RING[i] and RING[i+1]. */
export interface Portal { x: number; z: number; axis: 'x' | 'z'; half: number; gate?: 'bhima' | 'talarigatta' }
export const PORTALS: readonly Portal[] = [
  { x: -36, z: -2,  axis: 'z', half: 3 },                      // 0: hampi <-> krishna (Internal)
  { x: -36, z: 26,  axis: 'z', half: 3 },                      // 1: krishna <-> pan supari (Internal)
  { x: 24,  z: 42,  axis: 'x', half: 3 },                      // 2: pan supari <-> moorish (Internal Royal Arch)
  { x: 44,  z: 6,   axis: 'z', half: 7, gate: 'bhima' },       // 3: moorish <-> vitthala (Bhima's Toll Gate!)
  { x: 24,  z: -22, axis: 'x', half: 7, gate: 'talarigatta' }, // 4: vitthala <-> soolai (Talarigatta Toll Gate!)
  { x: -10, z: -22, axis: 'x', half: 3 },                      // 5: soolai <-> hampi (Internal)
];

/** Ground a closed portal's bar occupies: the whole 10-deep S-bend at a toll gate, a thin line across a city road. */
export function closedRect(p: Portal): { x0: number; x1: number; z0: number; z1: number } {
  const along = p.gate ? 5 : 0.4;
  const [hx, hz] = p.axis === 'x' ? [along, p.half] : [p.half, along];
  return { x0: p.x - hx, x1: p.x + hx, z0: p.z - hz, z1: p.z + hz };
}

/**
 * Impassable lines [x0, z0, x1, z1], thickness BARRIER_T.
 * Faithfully echoes the boulder dykes & concentric fortification walls from the ASI Valley Model
 * while mathematically sealing all six districts around Matanga Hill so no Sunka gate can be bypassed.
 */
export const BARRIER_T = 1.6;
export interface Barrier { kind: 'wall' | 'rock'; line: readonly [number, number, number, number] }
export const BARRIERS: readonly Barrier[] = [
  // Hemakuta granite ridge separating Hampi Bazaar (NW) and Krishna Bazaar (W)
  { kind: 'rock', line: [-70, -2, -39, -2] },
  { kind: 'rock', line: [-33, -2, -10, -2] },
  // Hiriya Canal / Royal Enclosure northern wall separating Krishna Bazaar (W) and Royal Centre (S)
  { kind: 'wall', line: [-70, 26, -39, 26] },
  { kind: 'wall', line: [-33, 26, -10, 26] },
  // Central Matanga Hill granite massif (sealed on all 4 sides)
  { kind: 'rock', line: [-10, -8, -10, 26] },
  { kind: 'rock', line: [-10, -8, 24, -8] },
  { kind: 'rock', line: [-10, 26, 24, 26] },
  { kind: 'rock', line: [24, -8, 24, 26] },
  // East end of Hampi Bazaar -> Soolai Bazaar pass (x = -10, north of Matanga)
  { kind: 'rock', line: [-10, -44, -10, -25] },
  { kind: 'rock', line: [-10, -19, -10, -8] },
  // Talarigatta Fortification Wall (x = 24, north of Matanga, Portal 4 at z = -22, half 7 -> -29..-15)
  { kind: 'wall', line: [24, -44, 24, -29] },
  { kind: 'wall', line: [24, -15, 24, -8] },
  // Internal Royal Enclosure wall between Pan Supari & Moorish Quarter (open internal pass at z = 42, half 3 -> 39..45)
  { kind: 'wall', line: [24, 26, 24, 39] },
  { kind: 'wall', line: [24, 45, 24, 66] },
  // Bhima's Gateway Sunka Customs Rampart sealing Vitthala Bazaar from the south (z = 6, Portal 3 at x = 44, half 7 -> 37..51)
  { kind: 'wall', line: [24, 6, 37, 6] },
  { kind: 'wall', line: [51, 6, 70, 6] },
];

/** Road centrelines, drawn into the terrain and kept free of scatter. width 5. */
export const ROADS: readonly (readonly [number, number])[][] = [
  // Main Hampi Bazaar chariot street (West from Virupaksha -> East through Soolai & Talarigatta -> Vitthala)
  [[-56, -22], [44, -22]],
  // Eastern ring road (Vitthala -> Bhima's Gate -> Moorish Quarter -> Domed Gate -> Royal Centre -> Krishna -> Hampi)
  [[44, -22], [44, 42], [-36, 42], [-36, -22]],
  // Vitthala Bazaar riverside spur
  [[44, -22], [58, -22]],
  // Foreign Caravan Highway entering from the East pass right beside the Islamic / Moorish Quarter!
  [[44, 42], [70, 42]],
  // Kamalapura southern caravan road
  [[-12, 42], [-12, 62]],
];

const mandapasEW = (z: number, ry: number, xs: number[]): Place[] => xs.map((x) => ({ m: 'bazaar_mandapa', x, z, ry }));
const mandapasNS = (x: number, ry: number, zs: number[]): Place[] => zs.map((z) => ({ m: 'bazaar_mandapa', x, z, ry }));

export const PLACES: readonly Place[] = [
  // ---- 1. HAMPI BAZAAR (NW: x -70..-10, z -44..-2) ----
  // Virupaksha Gopuram (#1) on West edge facing East (+X) down Hampi Bazaar (#3)!
  { m: 'gopuram_virupaksha', x: -58, z: -22, ry: Q },
  ...mandapasEW(-29, 0, [-46, -26, -18]),
  ...mandapasEW(-15, Math.PI, [-46, -26]),
  // Hemakuta Hill (#5), the shrine hill just south of Virupaksha; its stair faces the Krishna road
  { m: 'hemakuta_hill', x: -51, z: -8.2 },
  { m: 'guild_hall', x: -46, z: -37 },
  { m: 'stall_spice', x: -18, z: -15, ry: Math.PI },
  { m: 'npc_guild_elder', id: 'gauramma_settiti', x: -40, z: -31 },
  { m: 'npc_broker', id: 'devanna_saraf', variant: 'saraf', x: -25, z: -25.5 },

  // ---- 2. KRISHNA BAZAAR & HIRIYA CANAL FARMS (W: x -70..-10, z -2..26) ----
  { m: 'stall_textile', x: -44, z: 12, ry: Q },
  { m: 'stall_betel', x: -28, z: 12, ry: -Q },
  ...mandapasNS(-46, Q, [4, 20]),
  { m: 'warehouse', x: -20, z: 10 },
  { m: 'aqueduct', x: -54, z: 14 }, // over the Hiriya Canal
  { m: 'npc_farmer', id: 'basavanna_kadirampura', variant: 'farmer', x: -31.5, z: 16 },
  { m: 'npc_broker', id: 'bibi_zaynab', variant: 'weaver', x: -41, z: 17 },

  // ---- 3. PAN SUPARI & ROYAL CENTRE (S: x -70..24, z 26..66) ----
  // Arranged closely to the ASI Royal Centre model: Elephant Stables & Lotus Mahal on the NE royal lawn,
  // Mahanavami Dibba, Stepped Tank + Aqueduct in the heart, Pan Supari Bazaar along the avenue!
  { m: 'elephant_stables', x: -6, z: 33 },
  { m: 'lotus_mahal', x: 12, z: 34 },
  { m: 'mahanavami_dibba', x: -54, z: 33.5 },
  { m: 'royal_palace', x: -50.5, z: 55 },
  { m: 'palace_pavilion', x: -64.5, z: 55 },
  { m: 'stepped_tank', x: -24, z: 54 },
  { m: 'aqueduct', x: -35, z: 54 },
  { m: 'stall_betel', x: -2, z: 49, ry: Math.PI },
  { m: 'npc_royal_guard', id: 'pattanaswami_timmanna', x: -16, z: 46 },
  { m: 'npc_scholar_poet', id: 'allasani_peddana', x: -8, z: 46 },
  { m: 'npc_broker', id: 'kunjali_kozhikode', variant: 'caravaneer', x: 4, z: 48, ry: Math.PI },

  // ---- 4. MOORISH / CAVALRY QUARTER (E: x 24..70, z 6..66 — Local Traders & Royal Officers) ----
  { m: 'nine_domed_mosque', x: 56, z: 32 },
  { m: 'moorish_watchtower', x: 60, z: 47.5 },
  { m: 'stall_textile', x: 37, z: 35 },
  { m: 'npc_royal_guard', id: 'nayaka_venkatarama', x: 41, z: 36.5 },
  { m: 'npc_broker', id: 'ramaswamy_road_crier', variant: 'caravaneer', x: 33, z: 36.5 },
  // Bhima's Gateway (#26) — Sunka Toll Gate guarding the southern entry to Vitthala International Bazaar!
  { m: 'gateway_zigzag', x: 44, z: 6, ry: 0, variant: 'bhima' },

  // ---- 5. VITTHALA INTERNATIONAL BAZAAR (NE: x 24..70, z -44..6 — ALL International Merchants!) ----
  { m: 'vitthala_temple', x: 35, z: -37 },
  { m: 'stone_chariot', x: 44, z: -34 },
  { m: 'musical_hall', x: 56, z: -38 },
  { m: 'stall_horse', x: 58, z: -29 },
  { m: 'stall_porcelain', x: 48, z: -15, ry: Math.PI },
  { m: 'npc_portuguese', id: 'duarte_vaz', x: 52, z: -25 },
  { m: 'npc_italian', id: 'marco_aniello_ferraro', x: 38, z: -26 },
  { m: 'npc_persian', id: 'khwaja_mir_hasan', x: 43, z: -16, ry: Math.PI },
  { m: 'npc_broker', id: 'lim_wei_chen', variant: 'saraf', x: 52, z: -16, ry: Math.PI },
  { m: 'npc_farmer', id: 'malla_coracle_ferryman', variant: 'ferryman', x: 49, z: -39 },
  { m: 'warhorse', x: 52, z: -31 },
  // Coracle floating on the Tungabhadra just north of Vitthala / Purandara Mandapa!
  { m: 'coracle', x: 48, z: -48 },
  // Talarigatta Gate (#24) — Sunka Toll Gate guarding the western entry to Vitthala International Bazaar!
  { m: 'gateway_zigzag', x: 24, z: -22, ry: Q, variant: 'talarigatta' },

  // ---- 6. SOOLAI BAZAAR & MATANGA VALLEY (N-Central: x -10..24, z -44..-8) ----
  ...mandapasEW(-29, 0, [0, 10]),
  ...mandapasEW(-15, Math.PI, [10]),
  { m: 'stall_gem', x: 0, z: -15, ry: Math.PI },
  { m: 'npc_broker', id: 'chinnadevi_veena', variant: 'musician', x: 10, z: -25.5 },
  { m: 'npc_broker', id: 'nagappa_assayer', variant: 'saraf', x: 4.5, z: -16.5, ry: Math.PI },

  // ---- CENTRAL MATANGA HILL MASSIF (#14) ----
  { m: 'boulder_ridge', x: 2, z: 4, variant: 'b' },
  { m: 'boulder_ridge', x: 12, z: 12, variant: 'c', ry: 0.45 },
  { m: 'boulder_ridge', x: -1, z: 15, variant: 'a', ry: -0.3 },
  { m: 'boulder_ridge', x: 11, z: -1, variant: 'a', ry: 0.8 },
  // ---- FAR BANK ACROSS THE TUNGABHADRA: ANJANADRI (#52) & ANEGUNDI (#53) ----
  { m: 'boulder_ridge', x: -24, z: -57, variant: 'b', ry: 0.2 },
  { m: 'boulder_ridge', x: 42, z: -57, variant: 'c', ry: -0.35 },

  // ---- ONE PRIME BAZAAR STAND PER DISTRICT: a roped-off pitch until the trader wins it. id = its district ----
  { m: 'player_stand', id: 'hampi_bazaar', x: -41, z: -5.6, ry: Q }, // where the pilgrims step off Hemakuta's stair
  { m: 'player_stand', id: 'krishna_bazaar', x: -29.5, z: 19.5 },
  { m: 'player_stand', id: 'pan_supari', x: -25, z: 36.5 },        // north side of the royal avenue
  { m: 'player_stand', id: 'moorish_quarter', x: 50, z: 20 },      // on the road up to Bhima's gate
  { m: 'player_stand', id: 'vitthala_bazaar', x: 63, z: -23 },     // the head of the chariot street
  { m: 'player_stand', id: 'soolai_bazaar', x: -6.4, z: -29 },     // first thing on the gem row, coming from Hampi
];

/** What the growing city puts up and takes down again. All of it is walk-through, so nobody is ever shut in. */
export const TIER_PROPS: readonly (Place & { tier: Tier })[] = [
  { m: 'tier_scaffold', x: -58, z: -22, ry: Q, tier: 1 }, // wraps the Virupaksha gopuram
  { m: 'imperial_banner_arch', x: -31, z: -22, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: 14, z: -22, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: 36, z: -22, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: 44, z: 26, tier: 3 },
  { m: 'imperial_banner_arch', x: -30, z: 42, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: -36, z: 7, tier: 3 },
];

/** Authentic ASI Museum Valley & Royal Centre numbered flags shown on the Museum Map view */
export const MUSEUM_FLAGS: readonly MuseumFlag[] = [
  { label: 'Virupaksha Temple', x: -58, z: -22, y: 16 },
  { label: 'Hemakuta Hill', x: -51, z: -8, y: 7 },
  { label: 'Hampi Bazaar', x: -32, z: -22, y: 4.5 },
  { label: 'Krishna Bazaar', x: -36, z: 12, y: 4.5 },
  { label: 'Matanga Hill', x: 6, z: 8, y: 8 },
  { label: 'Soolai Bazaar', x: 7, z: -22, y: 4.5 },
  { label: 'Vitthala Temple', x: 35, z: -37, y: 12.5 },
  { label: 'Vitthala Stone Chariot', x: 44, z: -34, y: 6 },
  { label: 'Musical Pillars Hall', x: 56, z: -38, y: 6 },
  { label: 'Vitthala Bazaar', x: 52, z: -22, y: 4 },
  { label: 'Talarigatta Toll Gate', x: 24, z: -22, y: 8.5 },
  { label: 'Bhima’s Toll Gate', x: 44, z: 6, y: 8.5 },
  { label: 'Royal Enclosure Arch', x: 24, z: 42, y: 4.5 },
  { label: 'Mahanavami Dibba', x: -54, z: 33.5, y: 6 },
  { label: 'Royal Palace', x: -50.5, z: 55, y: 7 },
  { label: 'Royal Pavilion', x: -64.5, z: 55, y: 6 },
  { label: 'Stepped Tank & Aqueduct', x: -24, z: 54, y: 2.5 },
  { label: 'Lotus Mahal', x: 12, z: 34, y: 8 },
  { label: 'Elephant Stables', x: -6, z: 33, y: 7.5 },
  { label: 'Kamalapura Tank', x: 4, z: 61, y: 1.5 },
  { label: 'Anjanadri Hill', x: -24, z: -57, y: 8 },
  { label: 'Anegundi Citadel', x: 42, z: -57, y: 8 },
  { label: 'Islamic Quarter & Mosque', x: 56, z: 32, y: 7 },
  { label: 'Foreign Caravan Road', x: 65, z: 42, y: 4 },
  { label: 'Hiriya Canal', x: -55, z: 16, y: 1.5 },
];

const HILL = PLACES.find((p) => p.m === 'hemakuta_hill')!;
/** Ground height: 0 everywhere but Hemakuta's stair (model x 2.1 to 6) and the terrace it climbs to. */
export function groundY(x: number, z: number): number {
  const dx = x - HILL.x;
  return Math.abs(dx) > 6 || Math.abs(z - HILL.z) > 4.5 ? 0 : 2.4 * Math.min(1, (6 - dx) / 3.9);
}
