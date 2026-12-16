export type GoodId = 'betel' | 'pepper' | 'textile' | 'porcelain' | 'gem' | 'horse';
export type DistrictId =
  | 'hampi_bazaar' | 'krishna_bazaar' | 'pan_supari'
  | 'moorish_quarter' | 'vitthala_bazaar' | 'soolai_bazaar';
export type WorkerId = 'porter' | 'weaver_hand' | 'caravan_agent';

export const GOODS: readonly GoodId[] = ['betel', 'pepper', 'textile', 'porcelain', 'gem', 'horse'];
export const WORKERS_LIST: readonly WorkerId[] = ['porter', 'weaver_hand', 'caravan_agent'];

/** The city is a ring around Matanga Hill. Neighbours are index ±1 (mod 6). */
export const RING: readonly DistrictId[] = [
  'hampi_bazaar', 'krishna_bazaar', 'pan_supari', 'moorish_quarter', 'vitthala_bazaar', 'soolai_bazaar',
];
/** Ring edges [i, i+1] that pass through a Sunka customs gate into Vitthala International Bazaar: Bhima's (3) & Talarigatta (4). */
export const GATED_EDGES: readonly number[] = [3, 4];

export interface GoodDef {
  base: number;       // panam at the imperial average
  weight: number;     // load units; gems and horses use their own cart limits
  impact: number;     // log-price move per unit traded (market depth)
  sigma: number;      // daily log-volatility
  spoil: number;      // chance each unit is lost overnight
  minMaryada: number; // guild licence
  importOnly?: boolean; // only sold by international merchants in Vitthala Bazaar
}
export const GOOD: Record<GoodId, GoodDef> = {
  betel:     { base: 5,   weight: 1, impact: 0.012, sigma: 0.06, spoil: 0.25, minMaryada: 0 },
  pepper:    { base: 12,  weight: 1, impact: 0.005, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  textile:   { base: 30,  weight: 2, impact: 0.008, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  porcelain: { base: 75,  weight: 3, impact: 0.012, sigma: 0.06, spoil: 0.02, minMaryada: 0,  importOnly: true },
  gem:       { base: 420, weight: 0, impact: 0.05,  sigma: 0.09, spoil: 0,    minMaryada: 20 },
  horse:     { base: 800, weight: 0, impact: 0.06,  sigma: 0.07, spoil: 0.03, minMaryada: 30, importOnly: true },
};

export interface WorkerDef {
  id: WorkerId;
  name: string;
  role: string;
  hireCost: number;   // one-time hiring / outfitting advance
  dailyWage: number;  // FIXED obligation paid every night regardless of revenue!
  revMin: number;     // worst-day gross revenue brought in
  revMax: number;     // best-day gross revenue brought in
  minStage: 1 | 2;
  minMaryada: number;
}
export const WORKER: Record<WorkerId, WorkerDef> = {
  porter: {
    id: 'porter',
    name: 'Bazaar Porter',
    role: 'Hauls local sacks & deliveries',
    hireCost: 35,
    dailyWage: 14,
    revMin: 10,
    revMax: 29,
    minStage: 1,
    minMaryada: 0,
  },
  weaver_hand: {
    id: 'weaver_hand',
    name: 'Loom & Dye Hand',
    role: 'Finishes & peddles local cloth',
    hireCost: 85,
    dailyWage: 30,
    revMin: 12,
    revMax: 62,
    minStage: 1,
    minMaryada: 10,
  },
  caravan_agent: {
    id: 'caravan_agent',
    name: 'Caravan Factor',
    role: 'Speculates on regional convoys',
    hireCost: 190,
    dailyWage: 58,
    revMin: 10,
    revMax: 138,
    minStage: 2,
    minMaryada: 20,
  },
};

/**
 * Structural price multiplier per district, columns in RING order.
 * Internal bazaars have modest local spreads; high-margin exports (pepper, textile, gem)
 * and exclusive international imports (porcelain, horse) flow through Vitthala Bazaar behind Sunka toll gates!
 */
export const MULT: Record<GoodId, readonly number[]> = {
  //          hampi krish  pan   moor  vitt  soolai
  betel:     [0.96, 0.84, 1.12, 1.02, 1.24, 0.98],
  pepper:    [0.78, 1.06, 0.98, 1.04, 1.38, 0.92],
  textile:   [0.94, 0.80, 1.02, 1.05, 1.34, 0.96],
  porcelain: [1.14, 1.12, 1.36, 1.22, 0.74, 1.16],
  gem:       [0.98, 1.00, 1.08, 1.06, 1.32, 0.84],
  horse:     [1.14, 1.12, 1.36, 1.18, 0.78, 1.08],
};

export interface CartDef { id: 'backpack' | 'handcart' | 'oxcart'; cap: number; horses: number; gems: number; price: number; upkeep: number }
export const CARTS: readonly CartDef[] = [
  { id: 'backpack', cap: 20,  horses: 0, gems: 1, price: 0,   upkeep: 0 },
  { id: 'handcart', cap: 60,  horses: 1, gems: 3, price: 160, upkeep: 2 },
  { id: 'oxcart',   cap: 160, horses: 4, gems: 8, price: 600, upkeep: 6 },
];

export const C = {
  days: 28, eraII: 8, eraIII: 21, watches: 4,
  startCash: 60, startMaryada: 10,
  workWage: 18,
  spread: 0.02, kappa: 0.22,
  living: 5, horseFeed: 10, tollFlat: 4, tollRate: 0.045,
  loanRate: 0.03, loanTerm: 5, trustPer: 15,
  eventChance: 0.45, rumourTruth: 0.75,
  porterWage: 18, nightPay: 140, recoverAt: 40,
  courtDay: 20, seatWorth: 4000, seatMaryada: 50,
  voyageFrom: 21, voyageTo: 25, voyageWorth: 1500, voyageMaryada: 30,
} as const;

export interface EventDef { id: string; good: GoodId; at: readonly DistrictId[] | 'all'; shock: number; eras: readonly number[] }
export const EVENTS: readonly EventDef[] = [
  { id: 'monsoon_flood',         good: 'betel',     at: 'all',                                 shock: 0.45,  eras: [1, 2, 3] },
  { id: 'malabar_convoy',        good: 'pepper',    at: ['hampi_bazaar', 'soolai_bazaar'],     shock: -0.35, eras: [1, 2] },
  { id: 'portuguese_galleon',    good: 'horse',     at: ['vitthala_bazaar', 'moorish_quarter'], shock: -0.35, eras: [1, 2] },
  { id: 'portuguese_pepper_bid', good: 'pepper',    at: ['vitthala_bazaar'],                   shock: 0.4,   eras: [2, 3] },
  { id: 'deccan_skirmish',       good: 'horse',     at: ['pan_supari'],                        shock: 0.4,   eras: [1, 2, 3] },
  { id: 'royal_preemption',      good: 'horse',     at: 'all',                                 shock: -0.3,  eras: [2, 3] },
  { id: 'ming_cargo_glut',       good: 'porcelain', at: ['vitthala_bazaar'],                   shock: -0.35, eras: [2] },
  { id: 'golconda_find',         good: 'gem',       at: ['soolai_bazaar'],                     shock: -0.35, eras: [2] },
  { id: 'coromandel_cyclone',    good: 'textile',   at: 'all',                                 shock: 0.35,  eras: [2, 3] },
  { id: 'flight_to_gems',        good: 'gem',       at: 'all',                                 shock: 0.3,   eras: [3] },
];
