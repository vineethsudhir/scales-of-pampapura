import { CATALOG } from '../models/catalog.ts';
import type { ModelId } from '../models/types.ts';
import { EDGES } from '../sim/data.ts';
import type { DistrictId, GoodId, Tier } from '../sim/data.ts';

/**
 * True North-Up geographic Hampi Valley layout inspired by the ASI Kamalapura Valley Model
 * and public archaeological surveys of Vijayanagara:
 * - Screen UP (−z) = Geographic NORTH (Tungabhadra River, Anjanadri, Anegundi)
 * - Screen RIGHT (+x) = Geographic EAST (Vitthala, Moorish Quarter, Bhima's & Domed Gates)
 * - Screen DOWN (+z) = Geographic SOUTH (Royal Centre, Pan Supari, Kamalapura Tank, Kamalapura suburb)
 * - Screen LEFT (−x) = Geographic WEST (Virupaksha, Hampi Bazaar, Krishna Bazaar, Hiriya Canal)
 * The six ring districts fill z −59..88; Kamalapura lies south of the old wall, Anegundi north across the river.
 */
export const WORLD = { minX: -94, maxX: 94, minZ: -116, maxZ: 124 };
/** The Tungabhadra: water between its north shore RIVER_N and its south shore RIVER_Z, never walkable. */
export const RIVER_Z = -59;
export const RIVER_N = -77;
/** Kamalapura begins south of the old city wall on this line. */
export const SOUTH_WALL_Z = 88;
/** The banks as the terrain draws them; the walkable shores above stay inside them. */
export const riverSouthBankZ = (x: number) => RIVER_Z - 1.2 + Math.sin(x * 0.055) * 2.2 - Math.cos(x * 0.032) * 1.4;
export const riverNorthBankZ = (x: number) => riverSouthBankZ(x) - 15 - Math.sin(x * 0.04 + 1.0) * 2.0;
/** The sealed granite massif in the middle of the ring, and the great tank in the south. Terrain, scatter and barriers share them. */
export const MATANGA = { x0: -14, x1: 32, z0: -11, z1: 35 };
export const KAMALAPURA_TANK = { x0: -5, x1: 19, z0: 76, z1: 85 };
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
  { id: 'hampi_bazaar',    label: 'Hampi Bazaar',    signature: 'pepper',    x: -54, z: -31,   w: 80,  d: 56, spawn: [-48, -30] },
  { id: 'krishna_bazaar',  label: 'Krishna Bazaar',  signature: 'textile',   x: -54, z: 16,    w: 80,  d: 38, spawn: [-48, 16] },
  { id: 'pan_supari',      label: 'Pan Supari',      signature: 'betel',     x: -31, z: 61.5,  w: 126, d: 53, spawn: [-30, 57] },
  { id: 'moorish_quarter', label: 'Moorish Quarter', signature: 'textile',   x: 63,  z: 48,    w: 62,  d: 80, spawn: [60, 57] },
  { id: 'vitthala_bazaar', label: 'Vitthala Bazaar', signature: 'horse',     x: 63,  z: -25.5, w: 62,  d: 67, spawn: [60, -30] },
  { id: 'soolai_bazaar',   label: 'Soolai Bazaar',   signature: 'gem',       x: 9,   z: -35,   w: 46,  d: 48, spawn: [9, -30] },
  { id: 'kamalapura',      label: 'Kamalapura',      signature: 'pepper',    x: 0,   z: 106,   w: 188, d: 36, spawn: [-16, 100] },
  { id: 'anegundi',        label: 'Anegundi',        signature: 'horse',     x: 63,  z: -87.5, w: 62,  d: 57, spawn: [64, -92] },
];

/**
 * Crossing a portal line is one sim 'travel' along EDGES[edge]. gate = Sunka toll. ferry = one of the two coracle
 * jetties: walking onto it takes the trader to the other bank. face: the guard stands on EDGES[edge][face]'s side.
 */
export interface Portal { x: number; z: number; axis: 'x' | 'z'; half: number; edge: number; gate?: 'bhima' | 'talarigatta'; ferry?: true; face?: 1 }
export const PORTALS: readonly Portal[] = [
  { x: -48, z: -3,  axis: 'z', half: 4, edge: 0 },                       // 0: hampi <-> krishna (Internal)
  { x: -48, z: 35,  axis: 'z', half: 4, edge: 1 },                       // 1: krishna <-> pan supari (Internal)
  { x: 32,  z: 57,  axis: 'x', half: 4, edge: 2 },                       // 2: pan supari <-> moorish (Internal Royal Arch)
  { x: 60,  z: 8,   axis: 'z', half: 7, edge: 3, gate: 'bhima' },        // 3: moorish <-> vitthala (Bhima's Toll Gate!)
  { x: 32,  z: -30, axis: 'x', half: 7, edge: 4, gate: 'talarigatta', face: 1 }, // 4: vitthala <-> soolai (Talarigatta Toll Gate!)
  { x: -14, z: -30, axis: 'x', half: 4, edge: 5, face: 1 },              // 5: soolai <-> hampi (Internal)
  { x: -16, z: 88,  axis: 'z', half: 2, edge: 6 },                       // 6: pan supari <-> kamalapura (the gatehouse)
  { x: 64,  z: -55, axis: 'z', half: 3, edge: 7, ferry: true },          // 7: Vitthala jetty -> Anegundi
  { x: 64,  z: -81, axis: 'z', half: 3, edge: 7, ferry: true, face: 1 }, // 8: Anegundi landing -> Vitthala
];
/** The two districts a portal joins. */
export const portalEnds = (p: Portal) => EDGES[p.edge]!;
/** Where a crossing lands: past the portal on the far side, or for a ferry, past the jetty on the other bank. */
export function landing(p: Portal, to: DistrictId): [number, number] {
  const q = p.ferry ? PORTALS.find((o) => o.ferry && o !== p)! : p;
  const spawn = DISTRICTS.find((d) => d.id === to)!.spawn;
  const sign = Math.sign((q.axis === 'x' ? spawn[0] - q.x : spawn[1] - q.z) || 1) * (q.gate || q.ferry ? 5.6 : 1.6);
  return q.axis === 'x' ? [q.x + sign, q.z] : [q.x, q.z + sign];
}
/** The portal on this side of the road from `from` to `to`. */
export const portalTo = (from: DistrictId, to: DistrictId) => PORTALS.findIndex((p) => {
  const [a, b] = portalEnds(p);
  return ((a === from && b === to) || (a === to && b === from)) && (!p.ferry || (from === 'anegundi') === (p.z < RIVER_N));
});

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
  { kind: 'rock', line: [-94, -3, -52, -3] },
  { kind: 'rock', line: [-44, -3, -14, -3] },
  // Hiriya Canal / Royal Enclosure northern wall separating Krishna Bazaar (W) and Royal Centre (S)
  { kind: 'wall', line: [-94, 35, -52, 35] },
  { kind: 'wall', line: [-44, 35, -14, 35] },
  // Central Matanga Hill granite massif (sealed on all 4 sides)
  { kind: 'rock', line: [-14, -11, -14, 35] },
  { kind: 'rock', line: [-14, -11, 32, -11] },
  { kind: 'rock', line: [-14, 35, 32, 35] },
  { kind: 'rock', line: [32, -11, 32, 35] },
  // East end of Hampi Bazaar -> Soolai Bazaar pass (x = -14, north of Matanga)
  { kind: 'rock', line: [-14, -59, -14, -34] },
  { kind: 'rock', line: [-14, -26, -14, -11] },
  // Talarigatta Fortification Wall (x = 32, north of Matanga, Portal 4 at z = -30, half 7 -> -37..-23)
  { kind: 'wall', line: [32, -59, 32, -37] },
  { kind: 'wall', line: [32, -23, 32, -11] },
  // Internal Royal Enclosure wall between Pan Supari & Moorish Quarter (open internal pass at z = 57, half 4 -> 53..61)
  { kind: 'wall', line: [32, 35, 32, 53] },
  { kind: 'wall', line: [32, 61, 32, 88] },
  // Bhima's Gateway Sunka Customs Rampart sealing Vitthala Bazaar from the south (z = 8, Portal 3 at x = 60, half 7 -> 53..67)
  { kind: 'wall', line: [32, 8, 53, 8] },
  { kind: 'wall', line: [67, 8, 94, 8] },
  // The old southern city wall; Kamalapura lies beyond it, through the gatehouse (Portal 6, x -21..-11)
  { kind: 'wall', line: [-94, SOUTH_WALL_Z, -21, SOUTH_WALL_Z] },
  { kind: 'wall', line: [-11, SOUTH_WALL_Z, 94, SOUTH_WALL_Z] },
  // Granite spur closing the north bank west of Anegundi, down into the river
  { kind: 'rock', line: [32, WORLD.minZ, 32, -75] },
];

/** Half the width of a ceremonial street. Drawn into the terrain and kept free of scatter. */
export const ROAD_HALF = 3.5;
/** Road centrelines. */
export const ROADS: readonly (readonly [number, number])[][] = [
  // Main Hampi Bazaar chariot street (West from Virupaksha -> East through Soolai & Talarigatta -> Vitthala)
  [[-76, -30], [60, -30]],
  // Eastern ring road (Vitthala -> Bhima's Gate -> Moorish Quarter -> Domed Gate -> Royal Centre -> Krishna -> Hampi)
  [[60, -30], [60, 57], [-48, 57], [-48, -30]],
  // Vitthala Bazaar chariot street, out to the stand and the foreign trading house
  [[60, -30], [82, -30]],
  // Foreign Caravan Highway entering from the East pass right beside the Islamic / Moorish Quarter!
  [[60, 57], [94, 57]],
  // Kamalapura southern caravan road, through the gatehouse to the caravan yard
  [[-16, 57], [-16, 116]],
  [[-40, 108], [20, 108]],
  // Anegundi: up from the landing to the citadel
  [[64, -82], [64, -93]],
  [[44, -93], [86, -93]],
  // Guild forecourt and the palace approach
  [[-48, -30], [-48, -40]],
  [[-56, 57], [-48, 57]],
  [[-56, 57], [-56, 83], [-85, 83]],
];

const mandapasEW = (z: number, ry: number, xs: number[]): Place[] => xs.map((x) => ({ m: 'bazaar_mandapa', x, z, ry }));
const mandapasNS = (x: number, ry: number, zs: number[]): Place[] => zs.map((z) => ({ m: 'bazaar_mandapa', x, z, ry }));
const ridges = (rows: readonly (readonly [number, number, 'a' | 'b' | 'c', number])[]): Place[] =>
  rows.map(([x, z, variant, ry]) => ({ m: 'boulder_ridge', x, z, variant, ry }));

export const PLACES: readonly Place[] = [
  // ---- 1. HAMPI BAZAAR (NW: x -94..-14, z -59..-3) ----
  // Virupaksha Gopuram (#1) on West edge facing East (+X) down Hampi Bazaar (#3)!
  { m: 'gopuram_virupaksha', x: -78, z: -30, ry: Q },
  { m: 'house_residence', id: 'loft', variant: 'loft', x: -67, z: -39 }, // the pilgrims' lodging beside the temple
  ...mandapasEW(-39, 0, [-58.5, -33, -23]),
  ...mandapasEW(-21, Math.PI, [-65, -54.5, -35]),
  // Hemakuta Hill (#5), the shrine hill just south of Virupaksha; its stair faces the Krishna road
  { m: 'hemakuta_hill', x: -70, z: -10 },
  { m: 'guild_hall', x: -46, z: -47 },
  { m: 'stall_spice', x: -25, z: -21, ry: Math.PI },
  { m: 'npc_guild_elder', id: 'gauramma_settiti', x: -39.5, z: -38 },
  { m: 'npc_broker', id: 'devanna_saraf', variant: 'saraf', x: -28, z: -35 },

  // ---- 2. KRISHNA BAZAAR & HIRIYA CANAL FARMS (W: x -94..-14, z -3..35) ----
  { m: 'stall_textile', x: -57, z: 16, ry: Q },
  { m: 'stall_betel', x: -38, z: 18, ry: -Q },
  ...mandapasNS(-59, Q, [5.5, 26]),
  { m: 'house_residence', id: 'canal', variant: 'canal', x: -67, z: 8 },
  { m: 'tavern_inn', x: -33, z: 5 },
  { m: 'aqueduct', x: -73, z: 19 }, // over the Hiriya Canal
  { m: 'npc_farmer', id: 'basavanna_kadirampura', variant: 'farmer', x: -41.5, z: 22.5 },
  { m: 'npc_broker', id: 'bibi_zaynab', variant: 'weaver', x: -54, z: 21 },

  // ---- 3. PAN SUPARI & ROYAL CENTRE (S: x -94..32, z 35..88) ----
  // Arranged closely to the ASI Royal Centre model: Elephant Stables & Lotus Mahal on the NE royal lawn,
  // Mahanavami Dibba, Stepped Tank + Aqueduct in the heart, Pan Supari Bazaar along the avenue!
  { m: 'elephant_stables', x: -8, z: 44 },
  { m: 'lotus_mahal', x: 19, z: 45 },
  { m: 'mahanavami_dibba', x: -73, z: 46 },
  { m: 'house_residence', id: 'haveli', variant: 'haveli', x: -58, z: 47 },
  { m: 'royal_palace', x: -70, z: 70 },
  { m: 'palace_pavilion', x: -87, z: 71 },
  { m: 'stepped_tank', x: -32, z: 72 },
  { m: 'aqueduct', x: -43.5, z: 72 }, // clear of the tank, so that whoever stands between them reads the nearer one
  { m: 'stall_betel', x: -3, z: 66, ry: Math.PI },
  { m: 'npc_royal_guard', id: 'pattanaswami_timmanna', x: -22, z: 62.5 },
  { m: 'npc_scholar_poet', id: 'allasani_peddana', x: -10, z: 62.5 },
  { m: 'npc_broker', id: 'kunjali_kozhikode', variant: 'caravaneer', x: 6, z: 64.5, ry: Math.PI },

  // ---- 4. MOORISH / CAVALRY QUARTER (E: x 32..94, z 8..88 — Local Traders & Royal Officers) ----
  { m: 'nine_domed_mosque', x: 76, z: 43 },
  { m: 'moorish_watchtower', x: 81, z: 65 },
  { m: 'stall_textile', x: 50, z: 48 },
  ...mandapasNS(50, Q, [22, 33]),
  { m: 'npc_royal_guard', id: 'nayaka_venkatarama', x: 54.5, z: 50 },
  { m: 'npc_broker', id: 'ramaswamy_road_crier', variant: 'caravaneer', x: 44, z: 50 },
  // Bhima's Gateway (#26) — Sunka Toll Gate guarding the southern entry to Vitthala International Bazaar!
  { m: 'gateway_zigzag', x: 60, z: 8, ry: 0, variant: 'bhima' },

  // ---- 5. VITTHALA INTERNATIONAL BAZAAR (NE: x 32..94, z -59..8 — ALL International Merchants!) ----
  { m: 'vitthala_temple', x: 46, z: -50 },
  { m: 'stone_chariot', x: 58, z: -46 },
  { m: 'musical_hall', x: 74, z: -52 },
  { m: 'stall_horse', x: 73, z: -40 },
  { m: 'foreign_house', x: 86, z: -41 }, // the head of the chariot street
  { m: 'stall_porcelain', x: 67, z: -20, ry: Math.PI },
  { m: 'npc_portuguese', id: 'duarte_vaz', x: 67, z: -35.5 },
  { m: 'npc_italian', id: 'marco_aniello_ferraro', x: 51, z: -36 },
  { m: 'npc_persian', id: 'khwaja_mir_hasan', x: 54, z: -21.5, ry: Math.PI },
  { m: 'npc_broker', id: 'lim_wei_chen', variant: 'saraf', x: 72, z: -21.5, ry: Math.PI },
  { m: 'warhorse', x: 66, z: -41 },
  { m: 'coracle_jetty', x: 64, z: -57 }, // Honna's coracles leave for Anegundi from here
  // Coracle floating on the Tungabhadra just north of Vitthala / Purandara Mandapa!
  { m: 'coracle', x: 65, z: -65 },
  // Talarigatta Gate (#24) — Sunka Toll Gate guarding the western entry to Vitthala International Bazaar!
  { m: 'gateway_zigzag', x: 32, z: -30, ry: Q, variant: 'talarigatta' },

  // ---- 6. SOOLAI BAZAAR & MATANGA VALLEY (N-Central: x -14..32, z -59..-11) ----
  { m: 'house_residence', id: 'townhouse', variant: 'townhouse', x: 1, z: -40 },
  ...mandapasEW(-39, 0, [12]),
  { m: 'warehouse', x: 23, z: -42 },
  ...mandapasEW(-21, Math.PI, [-8, 14]),
  { m: 'stall_gem', x: 2, z: -21, ry: Math.PI },
  { m: 'npc_broker', id: 'chinnadevi_veena', variant: 'musician', x: 12, z: -35 },
  { m: 'npc_broker', id: 'nagappa_assayer', variant: 'saraf', x: 7, z: -22.5, ry: Math.PI },

  // ---- CENTRAL MATANGA HILL MASSIF (#14) ----
  { m: 'boulder_ridge', x: 2, z: 4, variant: 'b' },
  { m: 'boulder_ridge', x: 15, z: 14, variant: 'c', ry: 0.45 },
  { m: 'boulder_ridge', x: -3, z: 19, variant: 'a', ry: -0.3 },
  { m: 'boulder_ridge', x: 17, z: -1, variant: 'a', ry: 0.8 },
  { m: 'boulder_ridge', x: 8, z: 26, variant: 'b', ry: 0.2 },
  { m: 'boulder_ridge', x: 23, z: 24, variant: 'a', ry: 1.1 },
  // ---- FAR BANK ACROSS THE TUNGABHADRA: ANJANADRI (#52) ----
  { m: 'boulder_ridge', x: -32, z: -81, variant: 'b', ry: 0.2 },

  // ---- 7. KAMALAPURA SOUTH SUBURB & CARAVAN YARD (S: x -94..94, z 88..124) ----
  { m: 'kamalapura_arch', x: -16, z: SOUTH_WALL_Z },
  { m: 'stall_spice', x: -30, z: 101, ry: Q },
  { m: 'stall_textile', x: -2, z: 102, ry: -Q },
  ...mandapasEW(118, Math.PI, [-34, 4]),
  { m: 'npc_broker', id: 'ramaswamy_road_crier', variant: 'caravaneer', x: -21, z: 95, ry: Q },

  // ---- 8. ANEGUNDI CITADEL & RIVER LANDING (N bank: x 32..94, z -116..-77) ----
  { m: 'coracle_jetty', x: 64, z: -78.5, ry: Math.PI }, // the landing; the steps face the citadel
  { m: 'npc_farmer', id: 'malla_coracle_ferryman', variant: 'ferryman', x: 58.5, z: -83 },
  { m: 'anegundi_bastion', x: 80, z: -102 },
  { m: 'stall_horse', x: 46, z: -99 },
  { m: 'stall_gem', x: 76, z: -86 },
  { m: 'boulder_ridge', x: 39, z: -84, variant: 'a', ry: 0.4 },
  { m: 'boulder_ridge', x: 91, z: -112, variant: 'c', ry: -0.3 },
  { m: 'boulder_ridge', x: 66, z: -112, variant: 'b', ry: 0.15 },
  { m: 'boulder_ridge', x: 92, z: -84, variant: 'a', ry: 1.2 },

  // ---- CORNER GRANITE HILLS (small Hampi rocky knolls framing empty district corners) ----
  ...ridges([
    [-87, -52, 'a', 0.3], [-20, -53, 'b', -0.2], [-87, -14, 'c', 0.45],
    [-20, 3, 'b', 0.35], [-87, 29, 'a', -0.3],
    [-87, 42, 'b', 0.25], [26, 39, 'a', -0.35], [26, 82, 'c', 0.3],
    [38, 14, 'c', 0.3], [87, 15, 'b', -0.3], [38, 82, 'a', 0.4], [87, 82, 'b', -0.25],
    [37, -54, 'a', 0.2], [87, -53, 'c', -0.3], [38, 2, 'b', 0.35], [87, 2, 'a', -0.2],
    [-9, -54, 'b', 0.3], [26, -54, 'a', -0.2], [26, -16, 'c', 0.4],
    [-87, 94, 'b', 0.2], [-87, 118, 'a', -0.3], [87, 94, 'c', 0.3], [86, 118, 'b', -0.2],
    [38, -112, 'b', 0.25],
  ]),

  // ---- ONE PRIME BAZAAR STAND PER DISTRICT: a roped-off pitch until the trader wins it. id = its district ----
  { m: 'player_stand', id: 'hampi_bazaar', x: -59, z: -7, ry: Q }, // where the pilgrims step off Hemakuta's stair
  { m: 'player_stand', id: 'krishna_bazaar', x: -36, z: 27 },
  { m: 'player_stand', id: 'pan_supari', x: -34, z: 48.5 },        // north side of the royal avenue
  { m: 'player_stand', id: 'moorish_quarter', x: 68, z: 27 },      // on the road up to Bhima's gate
  { m: 'player_stand', id: 'vitthala_bazaar', x: 87, z: -28 },     // the head of the chariot street
  { m: 'player_stand', id: 'soolai_bazaar', x: -8, z: -39 },       // first thing on the gem row, coming from Hampi
  { m: 'player_stand', id: 'kamalapura', x: -2, z: 93, ry: -Q },    // inside the gatehouse, where the caravans halt
  { m: 'player_stand', id: 'anegundi', x: 52, z: -108 },            // in the citadel's shadow
];

/** Ambient Vijayanagara village cottages & courtyard houses [x, z, ry, style (0 cottage, 1 courtyard)]. Solid colliders, instanced in scatter.ts. */
export const VILLAGE_HOMES: readonly (readonly [number, number, number, 0 | 1])[] = [
  // Kamalapura village west & east lanes
  [-74, 97, 0, 0], [-65, 97, 0, 1], [-55, 98, 0, 0], [-46, 97, 0, 1],
  [-71, 115, Math.PI, 1], [-60, 115, Math.PI, 0], [-48, 115, Math.PI, 0],
  [18, 97, 0, 1], [28, 98, 0, 0], [39, 97, 0, 1], [50, 98, 0, 0], [62, 97, 0, 1], [73, 98, 0, 0],
  [23, 115, Math.PI, 0], [35, 116, Math.PI, 1], [47, 115, Math.PI, 0], [59, 115, Math.PI, 1], [71, 116, Math.PI, 0],
  // Anegundi old walled village
  [44, -88, 0, 0], [52, -85, 0, 1], [39, -104, Q, 0], [68, -103, 0, 1], [61, -104, 0, 0],
  // Krishna Bazaar & Hiriya Canal farm homes
  [-24, 15, -Q, 0], [-24, 24, -Q, 1], [-24, 30, Math.PI, 0],
  [-85, 6, Q, 0], [-84, 15, Q, 1], [-83, 23, Q, 0], [-69, 29, 0, 1],
  // Hampi Bazaar riverbank & quiet back lanes
  [-75, -49, 0, 0], [-65, -50, 0, 1], [-56, -50, 0, 0], [-34, -50, 0, 1], [-26, -49, 0, 0],
  [-33, -11, Math.PI, 0], [-23, -11, Math.PI, 1],
  // Soolai Bazaar riverside cottages
  [-4, -50, 0, 0], [6, -51, 0, 1], [16, -51, 0, 0],
  // Moorish / Cavalry Quarter residential blocks
  [41, 22, Q, 0], [41, 32, Q, 1], [82, 24, -Q, 1], [82, 33, -Q, 0],
  [43, 68, 0, 1], [52, 74, 0, 0], [68, 75, Math.PI, 1], [77, 76, Math.PI, 0],
  // Vitthala Bazaar southern residential lanes
  [44, -14, 0, 0], [44, -5, 0, 1], [80, -14, -Q, 1], [80, -6, -Q, 0],
  // Pan Supari village edge
  [23, 68, -Q, 1], [14, 68, -Q, 0], [-47, 79, Math.PI, 0],
];

/** Buildings the trader can walk into, and the room behind each door. A home opens only to whoever rents it. */
export type InteriorKind = 'guild' | 'home' | 'tavern' | 'warehouse' | 'foreign_house' | 'palace_hall';
export const DOORS: Partial<Record<ModelId, InteriorKind>> = {
  guild_hall: 'guild', house_residence: 'home', tavern_inn: 'tavern', warehouse: 'warehouse', foreign_house: 'foreign_house',
  royal_palace: 'palace_hall', palace_pavilion: 'palace_hall',
};
/** The ground just outside a building's front door. */
export function doorstep(p: Place): [number, number] {
  const f = CATALOG[p.m].d / 2 + 1.2, ry = p.ry ?? 0;
  return [p.x + Math.sin(ry) * f, p.z + Math.cos(ry) * f];
}

/** What the growing city puts up and takes down again. All of it is walk-through, so nobody is ever shut in. */
export const TIER_PROPS: readonly (Place & { tier: Tier })[] = [
  { m: 'tier_scaffold', x: -78, z: -30, ry: Q, tier: 1 }, // wraps the Virupaksha gopuram
  { m: 'imperial_banner_arch', x: -40, z: -30, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: 20, z: -30, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: 46, z: -30, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: 60, z: 35, tier: 3 },
  { m: 'imperial_banner_arch', x: -39, z: 57, ry: Q, tier: 3 },
  { m: 'imperial_banner_arch', x: -48, z: 8, tier: 3 },
];

/** Authentic ASI Museum Valley & Royal Centre numbered flags shown on the Museum Map view */
export const MUSEUM_FLAGS: readonly MuseumFlag[] = [
  { label: 'Virupaksha Temple', x: -78, z: -30, y: 16 },
  { label: 'Hemakuta Hill', x: -70, z: -10, y: 7 },
  { label: 'Hampi Bazaar', x: -42, z: -30, y: 4.5 },
  { label: 'Krishna Bazaar', x: -48, z: 16, y: 4.5 },
  { label: 'Bazaar Tavern', x: -33, z: 5, y: 5 },
  { label: 'Matanga Hill', x: 9, z: 12, y: 8 },
  { label: 'Soolai Bazaar', x: 8, z: -30, y: 4.5 },
  { label: 'Warehouse', x: 23, z: -42, y: 4.5 },
  { label: 'Vitthala Temple', x: 46, z: -50, y: 12.5 },
  { label: 'Stone Chariot', x: 58, z: -46, y: 6 },
  { label: 'Musical Pillars', x: 74, z: -52, y: 6 },
  { label: 'Foreign House', x: 86, z: -41, y: 3 },
  { label: 'Vitthala Bazaar', x: 70, z: -30, y: 4 },
  { label: 'Talarigatta Toll Gate', x: 32, z: -30, y: 8.5 },
  { label: 'Bhima’s Toll Gate', x: 60, z: 8, y: 8.5 },
  { label: 'Royal Enclosure Arch', x: 32, z: 57, y: 4.5 },
  { label: 'Mahanavami Dibba', x: -73, z: 46, y: 6 },
  { label: 'Royal Palace', x: -70, z: 70, y: 7 },
  { label: 'Royal Pavilion', x: -87, z: 71, y: 6 },
  { label: 'Stepped Tank & Aqueduct', x: -32, z: 72, y: 2.5 },
  { label: 'Lotus Mahal', x: 19, z: 45, y: 8 },
  { label: 'Elephant Stables', x: -8, z: 44, y: 7.5 },
  { label: 'Kamalapura Tank', x: 7, z: 80, y: 1.5 },
  { label: 'Anjanadri Hill', x: -32, z: -81, y: 8 },
  { label: 'Coracle Jetty', x: 64, z: -57, y: 4 },
  { label: 'Anegundi Citadel', x: 80, z: -102, y: 9 },
  { label: 'Kamalapura Gatehouse', x: -16, z: 88, y: 8 },
  { label: 'Caravan Yard', x: -16, z: 108, y: 4 },
  { label: 'Islamic Quarter & Mosque', x: 76, z: 43, y: 7 },
  { label: 'Foreign Caravan Road', x: 88, z: 57, y: 4 },
  { label: 'Hiriya Canal', x: -74, z: 14, y: 1.5 },
];

const HILL = PLACES.find((p) => p.m === 'hemakuta_hill')!;
/** Ground height: 0 everywhere but Hemakuta's stair (model x 2.1 to 6) and the terrace it climbs to. */
export function groundY(x: number, z: number): number {
  const dx = x - HILL.x;
  return Math.abs(dx) > 6 || Math.abs(z - HILL.z) > 4.5 ? 0 : 2.4 * Math.min(1, (6 - dx) / 3.9);
}

export function distToSegment(px: number, pz: number, x0: number, z0: number, x1: number, z1: number): number {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const lenSq = dx * dx + dz * dz;
  if (lenSq === 0) return Math.hypot(px - x0, pz - z0);
  const t = Math.max(0, Math.min(1, ((px - x0) * dx + (pz - z0) * dz) / lenSq));
  return Math.hypot(px - (x0 + t * dx), pz - (z0 + t * dz));
}

export function onRoad(x: number, z: number): boolean {
  return ROADS.some((poly) => poly.some(([x0, z0], i) => {
    const next = poly[i + 1];
    return next !== undefined && distToSegment(x, z, x0, z0, next[0], next[1]) <= ROAD_HALF;
  }));
}

/** Hiriya Canal (#102): from the Tungabhadra through the Krishna paddies to the Royal Centre and Kamalapura Tank (#50) */
const CANAL: readonly (readonly [number, number, number, number])[] = [[-89, -46, -76, 11], [-76, 11, -65, 41], [-65, 41, -49, 72], [-32, 72, 4, 80]];
const CANAL_HALF = 1.6;

export function onCanal(x: number, z: number): boolean {
  return CANAL.some(([x0, z0, x1, z1]) => distToSegment(x, z, x0, z0, x1, z1) <= CANAL_HALF);
}

export function inTank(x: number, z: number): boolean {
  const t = KAMALAPURA_TANK;
  return x >= t.x0 && x <= t.x1 && z >= t.z0 && z <= t.z1;
}

/** Inside a sunken model's footprint (a stepped tank), where the terrain leaves a hole for the model's own floor */
export function isUnderCutout(x: number, z: number): boolean {
  return PLACES.some((p) => {
    const meta = CATALOG[p.m];
    return meta.below > 0 && Math.abs(x - p.x) < meta.w / 2 - 0.15 && Math.abs(z - p.z) < meta.d / 2 - 0.15;
  });
}

/**
 * Shallow water the trader wades through: Kamalapura Tank and the Hiriya Canal, but not where a road bridges the canal.
 * Read per 1-unit terrain cell, so it matches the painted water exactly. The river stays out of bounds (see RIVER_Z).
 */
export function wadeAt(x: number, z: number): boolean {
  const cx = Math.floor(x) + 0.5;
  const cz = Math.floor(z) + 0.5;
  return !isUnderCutout(cx, cz) && (inTank(cx, cz) || (onCanal(cx, cz) && !onRoad(cx, cz)));
}
