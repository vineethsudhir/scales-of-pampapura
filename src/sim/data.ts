export type GoodId = 'betel' | 'pepper' | 'textile' | 'porcelain' | 'gem' | 'horse';
export type DistrictId =
  | 'hampi_bazaar' | 'krishna_bazaar' | 'pan_supari'
  | 'moorish_quarter' | 'vitthala_bazaar' | 'soolai_bazaar';
export type WorkerId = 'porter' | 'weaver_hand' | 'caravan_agent' | 'stall_attendant';
/** 0 Hampi Bazaar · 1 + Krishna Bazaar · 2 + the upper city · 3 + Vitthala and credit. */
export type Stage = 0 | 1 | 2 | 3;

export const GOODS: readonly GoodId[] = ['betel', 'pepper', 'textile', 'porcelain', 'gem', 'horse'];
export const WORKERS_LIST: readonly WorkerId[] = ['stall_attendant', 'porter', 'weaver_hand', 'caravan_agent'];

/** The city is a ring around Matanga Hill. Neighbours are index ±1 (mod 6). */
export const RING: readonly DistrictId[] = [
  'hampi_bazaar', 'krishna_bazaar', 'pan_supari', 'moorish_quarter', 'vitthala_bazaar', 'soolai_bazaar',
];
/** Ring edges [i, i+1] that pass through a Sunka customs gate into Vitthala International Bazaar: Bhima's (3) & Talarigatta (4). */
export const GATED_EDGES: readonly number[] = [3, 4];

/** The stage that opens each district. Read it through districtBlock(), never directly. */
export const OPENS_AT: Record<DistrictId, Stage> = {
  hampi_bazaar: 0, krishna_bazaar: 1, soolai_bazaar: 2, pan_supari: 2, moorish_quarter: 2, vitthala_bazaar: 3,
};
export type DistrictLock = 'krishna_locked' | 'city_locked' | 'vitthala_locked';
export interface GoalDef { lock: DistrictLock; byDay: number; need: Partial<Record<'worth' | 'worked' | 'bought' | 'sales', number>> }
/** GOALS[stage] lifts the trader to stage + 1: every count met, or that morning reached. */
export const GOALS: readonly GoalDef[] = [
  { lock: 'krishna_locked', byDay: 3, need: { worth: 110, worked: 3, bought: 2 } },
  { lock: 'city_locked', byDay: 5, need: { worth: 260, sales: 3 } },
  { lock: 'vitthala_locked', byDay: 8, need: { worth: 400, sales: 6 } },
];
/** Panels and buttons that wait: [stage, profitable sales]. */
export const FEATURE = {
  map: [1, 0], cart: [1, 3], hire: [2, 0], endow: [2, 0], contracts: [2, 6], credit: [3, 0],
} as const satisfies Record<string, readonly [Stage, number]>;
export type Feature = keyof typeof FEATURE;

export interface GoodDef {
  stage: Stage;       // when stalls will deal in it with you
  base: number;       // panam at the imperial average
  weight: number;     // load units; gems and horses use their own cart limits
  impact: number;     // log-price move per unit traded (market depth)
  sigma: number;      // daily log-volatility
  spoil: number;      // chance each unit is lost overnight
  minMaryada: number; // guild licence
  importOnly?: boolean; // only sold by international merchants in Vitthala Bazaar
}
export const GOOD: Record<GoodId, GoodDef> = {
  betel:     { stage: 0, base: 5,   weight: 1, impact: 0.012, sigma: 0.06, spoil: 0.25, minMaryada: 0 },
  pepper:    { stage: 0, base: 12,  weight: 1, impact: 0.005, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  textile:   { stage: 1, base: 30,  weight: 2, impact: 0.008, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  porcelain: { stage: 3, base: 75,  weight: 3, impact: 0.012, sigma: 0.06, spoil: 0,    minMaryada: 0,  importOnly: true },
  gem:       { stage: 2, base: 420, weight: 0, impact: 0.05,  sigma: 0.09, spoil: 0,    minMaryada: 20 },
  horse:     { stage: 3, base: 800, weight: 0, impact: 0.06,  sigma: 0.07, spoil: 0,    minMaryada: 30, importOnly: true },
};

export interface WorkerDef {
  id: WorkerId;
  name: string;
  role: string;
  hireCost: number;   // one-time hiring / outfitting advance
  dailyWage: number;  // FIXED obligation paid every night regardless of revenue!
  revMin: number;     // worst-day gross revenue brought in
  revMax: number;     // best-day gross revenue brought in
  minStage: Stage;
  minMaryada: number;
}
export const WORKER: Record<WorkerId, WorkerDef> = {
  /** The steady one: keeps a share of the takings and sends the rest. Never a loss day, never walks out. */
  stall_attendant: {
    id: 'stall_attendant',
    name: 'Hilltop Garland Stall',
    role: 'An attendant sells garlands on Hemakuta Hill',
    hireCost: 90,
    dailyWage: 0,
    revMin: 12,
    revMax: 12,
    minStage: 2,
    minMaryada: 0,
  },
  porter: {
    id: 'porter',
    name: 'Bazaar Porter',
    role: 'Hauls local sacks & deliveries',
    hireCost: 35,
    dailyWage: 14,
    revMin: 10,
    revMax: 29,
    minStage: 2,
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
    minStage: 2,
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
    minStage: 3,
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

export interface CartDef { id: 'backpack' | 'handcart' | 'oxcart'; cap: number; horses: number; gems: number; price: number; upkeep: number; workBonus: number }
export const CARTS: readonly CartDef[] = [
  { id: 'backpack', cap: 20,  horses: 0, gems: 1, price: 0,   upkeep: 0, workBonus: 0 },
  { id: 'handcart', cap: 60,  horses: 1, gems: 3, price: 160, upkeep: 2, workBonus: 8 },
  { id: 'oxcart',   cap: 160, horses: 4, gems: 8, price: 600, upkeep: 6, workBonus: 18 },
];

/** Small things to do at a monument, each once a day. coin < 0 is a gift; watches: 1 is a shift. */
export interface DeedDef { at: readonly DistrictId[]; coin: number; watches: 0 | 1; maryada: number }
export const DEEDS = {
  lamps:     { at: ['hampi_bazaar'],                  coin: -10, watches: 0, maryada: 1 },
  scribe:    { at: ['hampi_bazaar'],                  coin: 20,  watches: 1, maryada: 1 },
  sluice:    { at: ['krishna_bazaar', 'pan_supari'],  coin: 22,  watches: 1, maryada: 0 },
  water:     { at: ['krishna_bazaar', 'pan_supari'],  coin: -20, watches: 0, maryada: 2 },
  errand:    { at: ['pan_supari'],                    coin: 24,  watches: 1, maryada: 1 },
  groom:     { at: ['pan_supari'],                    coin: 26,  watches: 1, maryada: 0 },
  translate: { at: ['moorish_quarter'],               coin: 22,  watches: 1, maryada: 1 },
  guide:     { at: ['vitthala_bazaar'],               coin: 26,  watches: 1, maryada: 1 },
} as const satisfies Record<string, DeedDef>;
export type DeedId = keyof typeof DEEDS;

export const C = {
  days: 28, eraII: 8, eraIII: 21, watches: 4,
  startCash: 60, startMaryada: 10,
  workWage: 18,
  spread: 0.02, kappa: 0.22,
  living: 5, horseFeed: 10, tollFlat: 4, tollRate: 0.045,
  loanRate: 0.03, loanTerm: 5, trustPer: 15,
  eventChance: 0.45, rumourTruth: 0.75,
  porterWage: 18, nightPay: 140, recoverAt: 40,
  courtDay: 20, seatWorth: 5500, seatMaryada: 50,
  voyageFrom: 21, voyageTo: 25, voyageWorth: 2500, voyageMaryada: 30,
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
