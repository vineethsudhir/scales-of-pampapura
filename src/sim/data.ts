export type GoodId = 'betel' | 'pepper' | 'textile' | 'porcelain' | 'gem' | 'horse';
export type DistrictId =
  | 'hampi_bazaar' | 'krishna_bazaar' | 'pan_supari'
  | 'moorish_quarter' | 'vitthala_bazaar' | 'soolai_bazaar';
export type WorkerId = 'porter' | 'weaver_hand' | 'caravan_agent' | 'stall_attendant';
export const GOODS: readonly GoodId[] = ['betel', 'pepper', 'textile', 'porcelain', 'gem', 'horse'];
export const WORKERS_LIST: readonly WorkerId[] = ['stall_attendant', 'porter', 'weaver_hand', 'caravan_agent'];

/** The city is a ring around Matanga Hill. Neighbours are index ±1 (mod 6). */
export const RING: readonly DistrictId[] = [
  'hampi_bazaar', 'krishna_bazaar', 'pan_supari', 'moorish_quarter', 'vitthala_bazaar', 'soolai_bazaar',
];
/** Ring edges [i, i+1] that pass through a Sunka customs gate into Vitthala International Bazaar: Bhima's (3) & Talarigatta (4). */
export const GATED_EDGES: readonly number[] = [3, 4];

/** The level that opens each district. Read it through districtBlock(), never directly. */
export const OPENS_AT: Record<DistrictId, number> = {
  hampi_bazaar: 1, krishna_bazaar: 3, soolai_bazaar: 5, pan_supari: 5, moorish_quarter: 5, vitthala_bazaar: 10,
};
export type DistrictLock = 'krishna_locked' | 'city_locked' | 'vitthala_locked';
/** Panels and buttons that wait: the level that brings each one. */
export const FEATURE = { map: 3, cart: 4, hire: 5, endow: 5, contracts: 7, credit: 10 } as const satisfies Record<string, number>;
export type Feature = keyof typeof FEATURE;

/** Things done once and remembered in SimState.seen, besides every district walked into. */
export type Mark = DistrictId | 'hemakuta_hill' | 'guild_hall' | 'musical_hall' | 'deed' | 'helper' | 'import';
export type Tally = 'worked' | 'bought' | 'sales' | 'worth' | 'maryada';
/**
 * LEVELS[n - 1] is level n. It ends when ANY goal is met (and its choice, if it has one, is made),
 * or on the morning of `byDay` whatever happened, so nobody is ever stuck.
 * Levels 18, 19 and 20 have no goal: they are Day 20, Days 21-25 and Days 26-28.
 */
export interface LevelDef { byDay: number; any: readonly (readonly [Tally, number] | readonly [Mark])[] }
export const LEVELS: readonly LevelDef[] = [
  // Act I: First Footsteps
  { byDay: 2,  any: [['worked', 1]] },
  { byDay: 3,  any: [['bought', 2]] },
  { byDay: 4,  any: [['sales', 1]] },
  { byDay: 5,  any: [['worth', 140]] },
  { byDay: 6,  any: [['worth', 200]] },
  // Act II: A Rising Name
  { byDay: 7,  any: [['hemakuta_hill'], ['deed']] },
  { byDay: 8,  any: [['pan_supari']] },
  { byDay: 8,  any: [['guild_hall'], ['helper']] },
  { byDay: 8,  any: [['worth', 350], ['maryada', 18]] },
  { byDay: 9,  any: [] },
  { byDay: 10, any: [['vitthala_bazaar']] },
  { byDay: 11, any: [['import'], ['musical_hall']] },
  // Act III: Fortune and Faction
  { byDay: 12, any: [['worth', 900]] },
  { byDay: 14, any: [['worth', 1400]] },
  { byDay: 15, any: [['worth', 2200]] },
  { byDay: 17, any: [['worth', 3200]] },
  { byDay: 19, any: [['worth', 4500]] },
  // Act IV: Destiny
  { byDay: 21, any: [] },
  { byDay: 26, any: [] },
  { byDay: 99, any: [] },
];

/** Each choice leans towards one of the four outcomes. It never locks the other three. */
export type Path = 'council' | 'voyage' | 'shadow' | 'survivor';
export interface ChoiceDef { level: number; path: Path; coin: number; maryada: number; heat: number }
export const CHOICES = {
  patron:     { level: 5,  path: 'council',  coin: -20,  maryada: 3, heat: 0 },
  hustler:    { level: 5,  path: 'shadow',   coin: 35,   maryada: 0, heat: 1 },
  scribe:     { level: 10, path: 'council',  coin: 0,    maryada: 4, heat: 0 },
  letter:     { level: 10, path: 'voyage',   coin: 30,   maryada: 0, heat: 0 },
  nightmap:   { level: 10, path: 'shadow',   coin: 90,   maryada: 0, heat: 2 }, // and a safer night road, see nightRisk()
  waterworks: { level: 14, path: 'council',  coin: -80,  maryada: 8, heat: 0 },
  corner:     { level: 14, path: 'shadow',   coin: 140,  maryada: 0, heat: 1 },
  syndicate:  { level: 14, path: 'voyage',   coin: 60,   maryada: 3, heat: 0 },
  oath:       { level: 17, path: 'council',  coin: -150, maryada: 6, heat: -2 },
  berth:      { level: 17, path: 'voyage',   coin: -60,  maryada: 4, heat: 0 },
  nightking:  { level: 17, path: 'shadow',   coin: 300,  maryada: 0, heat: 3 }, // Heat this late shuts the court
  oxen:       { level: 17, path: 'survivor', coin: 0,    maryada: 1, heat: 0 },
} as const satisfies Record<string, ChoiceDef>;
export type ChoiceId = keyof typeof CHOICES;

export interface GoodDef {
  level: number;      // when stalls will deal in it with you
  base: number;       // panam at the imperial average
  weight: number;     // load units; gems and horses use their own cart limits
  impact: number;     // log-price move per unit traded (market depth)
  sigma: number;      // daily log-volatility
  spoil: number;      // chance each unit is lost overnight
  minMaryada: number; // guild licence
  importOnly?: boolean; // only sold by international merchants in Vitthala Bazaar
}
export const GOOD: Record<GoodId, GoodDef> = {
  betel:     { level: 1,  base: 5,   weight: 1, impact: 0.012, sigma: 0.06, spoil: 0.25, minMaryada: 0 },
  pepper:    { level: 1,  base: 12,  weight: 1, impact: 0.005, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  textile:   { level: 3,  base: 30,  weight: 2, impact: 0.008, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  porcelain: { level: 10, base: 75,  weight: 3, impact: 0.012, sigma: 0.06, spoil: 0,    minMaryada: 0,  importOnly: true },
  gem:       { level: 5,  base: 420, weight: 0, impact: 0.05,  sigma: 0.09, spoil: 0,    minMaryada: 20 },
  horse:     { level: 10, base: 800, weight: 0, impact: 0.06,  sigma: 0.07, spoil: 0,    minMaryada: 30, importOnly: true },
};

export interface WorkerDef {
  id: WorkerId;
  name: string;
  hireCost: number;   // one-time hiring / outfitting advance
  dailyWage: number;  // FIXED obligation paid every night regardless of revenue!
  revMin: number;     // worst-day gross revenue brought in
  revMax: number;     // best-day gross revenue brought in
  minLevel: number;
  minMaryada: number;
}
export const WORKER: Record<WorkerId, WorkerDef> = {
  /** The steady one: keeps a share of the takings and sends the rest. Never a loss day, never walks out. */
  stall_attendant: {
    id: 'stall_attendant',
    name: 'Hilltop Garland Stall',
    hireCost: 90,
    dailyWage: 0,
    revMin: 12,
    revMax: 12,
    minLevel: 5,
    minMaryada: 0,
  },
  porter: {
    id: 'porter',
    name: 'Bazaar Porter',
    hireCost: 35,
    dailyWage: 14,
    revMin: 10,
    revMax: 29,
    minLevel: 5,
    minMaryada: 0,
  },
  weaver_hand: {
    id: 'weaver_hand',
    name: 'Loom & Dye Hand',
    hireCost: 85,
    dailyWage: 30,
    revMin: 12,
    revMax: 62,
    minLevel: 5,
    minMaryada: 10,
  },
  caravan_agent: {
    id: 'caravan_agent',
    name: 'Caravan Factor',
    hireCost: 190,
    dailyWage: 58,
    revMin: 10,
    revMax: 138,
    minLevel: 10,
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
  nightBase: 0.3, nightMap: 0.15, nightHeat: 0.12,
  eventChance: 0.45, rumourTruth: 0.75,
  porterWage: 18, nightPay: 140, recoverAt: 40,
  courtDay: 20, seatWorth: 6600, seatMaryada: 50,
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
