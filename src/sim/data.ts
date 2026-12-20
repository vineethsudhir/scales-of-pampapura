export type GoodId = 'betel' | 'pepper' | 'textile' | 'porcelain' | 'gem' | 'horse';
export type DistrictId =
  | 'hampi_bazaar' | 'krishna_bazaar' | 'pan_supari'
  | 'moorish_quarter' | 'vitthala_bazaar' | 'soolai_bazaar'
  | 'kamalapura' | 'anegundi';
export type WorkerId = 'porter' | 'weaver_hand' | 'caravan_agent';
export const GOODS: readonly GoodId[] = ['betel', 'pepper', 'textile', 'porcelain', 'gem', 'horse'];
export const WORKERS_LIST: readonly WorkerId[] = ['porter', 'weaver_hand', 'caravan_agent'];

/** The city is a ring around Matanga Hill. Neighbours are index ±1 (mod 6). */
export const RING: readonly DistrictId[] = [
  'hampi_bazaar', 'krishna_bazaar', 'pan_supari', 'moorish_quarter', 'vitthala_bazaar', 'soolai_bazaar',
];
/** Every district: the ring first, then the two outer ones. Columns of MULT and of SimState.x follow this order. */
export const DISTRICT_IDS: readonly DistrictId[] = [...RING, 'kamalapura', 'anegundi'];
/**
 * The roads between districts. EDGES[i] for i < 6 is the ring road from RING[i] to RING[i + 1];
 * Kamalapura hangs south of Pan Supari, Anegundi north of Vitthala across the river.
 */
export const EDGES: readonly (readonly [DistrictId, DistrictId])[] = [
  ...RING.map((d, i) => [d, RING[(i + 1) % RING.length]!] as const),
  ['pan_supari', 'kamalapura'],
  ['vitthala_bazaar', 'anegundi'],
];
/** What a road costs: the Sunka toll at Bhima's (3) and Talarigatta (4), the coracle fare over the Tungabhadra (7). */
export type Crossing = 'toll' | 'ferry';
export const CROSSING: Partial<Record<number, Crossing>> = { 3: 'toll', 4: 'toll', 7: 'ferry' };

/** The level that opens each district. Read it through districtBlock(), never directly. */
export const OPENS_AT: Record<DistrictId, number> = {
  hampi_bazaar: 1, krishna_bazaar: 3, soolai_bazaar: 5, pan_supari: 5, moorish_quarter: 5, kamalapura: 7, vitthala_bazaar: 10, anegundi: 11,
};
export type DistrictLock = 'krishna_locked' | 'city_locked' | 'kamalapura_locked' | 'vitthala_locked' | 'anegundi_locked';
/** Panels and buttons that wait: the level that brings each one. */
export const FEATURE = { map: 3, cart: 4, hire: 5, endow: 5, stands: 5, contracts: 7, credit: 10, auctions: 10 } as const satisfies Record<string, number>;
export type Feature = keyof typeof FEATURE;

export type Tier = 1 | 2 | 3 | 4;
/** The level that starts each city tier: scaffolds, coronation boom, golden metropolis, long dusk. Read it through cityTier(). */
export const TIER_AT = [1, 5, 10, 18] as const;

/** The places of interest, west to east and south to north. Their words live in ui/wonders.ts. */
export const WONDER_IDS = [
  'gopuram_virupaksha', 'hemakuta_hill', 'vitthala_temple', 'musical_hall', 'royal_palace', 'palace_pavilion', 'stone_chariot', 'lotus_mahal', 'elephant_stables',
  'mahanavami_dibba', 'stepped_tank', 'aqueduct', 'nine_domed_mosque', 'moorish_watchtower', 'gateway_zigzag', 'anegundi_bastion', 'kamalapura_arch',
] as const;
export type WonderId = (typeof WONDER_IDS)[number];

/** Things done once and remembered in SimState.seen, besides every district walked into. */
export type Mark = DistrictId | WonderId | 'guild_hall' | 'deed' | 'helper' | 'import';
export type Tally = 'worked' | 'bought' | 'sales' | 'worth' | 'maryada';
/**
 * LEVELS[n - 1] is level n. It ends when ANY goal is met (and its choice, if it has one, is made),
 * or on the morning of `byDay` whatever happened, so nobody is ever stuck.
 * Acts I and II keep the quick first fortnight; Acts III and IV stretch over the four seasons.
 * Levels 18, 19 and 20 have no goal: they are the court (Day 84), the ship (Days 85-98) and the long dusk (to Day 112).
 */
export interface LevelDef { byDay: number; any: readonly (readonly [Tally, number] | readonly [Mark])[] }
export const LEVELS: readonly LevelDef[] = [
  // Act I: First Footsteps (summer)
  { byDay: 2,  any: [['worked', 1]] },
  { byDay: 3,  any: [['bought', 2]] },
  { byDay: 4,  any: [['sales', 1]] },
  { byDay: 5,  any: [['worth', 140]] },
  { byDay: 6,  any: [['worth', 200]] },
  // Act II: A Rising Name (summer)
  { byDay: 8,  any: [['hemakuta_hill'], ['deed']] },
  { byDay: 10, any: [['pan_supari']] },
  { byDay: 11, any: [['guild_hall'], ['helper']] },
  { byDay: 12, any: [['worth', 400], ['maryada', 18]] },
  { byDay: 14, any: [] },
  { byDay: 17, any: [['vitthala_bazaar']] },
  { byDay: 20, any: [['import'], ['musical_hall']] },
  // Act III: Fortune and Faction (monsoon, then the Mahanavami season)
  { byDay: 30, any: [['worth', 1500]] },
  { byDay: 42, any: [['worth', 3000]] },
  { byDay: 54, any: [['worth', 5000]] },
  { byDay: 66, any: [['worth', 7500]] },
  { byDay: 78, any: [['worth', 10500]] },
  // Act IV: Destiny (Vijayadashami, then the harvest)
  { byDay: 85, any: [] },
  { byDay: 99, any: [] },
  { byDay: 999, any: [] },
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

export type StandKind = 'rent' | 'tender' | 'auction';
export interface StandDef {
  kind: StandKind;
  price: number; // rent: the deposit, handed back on leaving. tender: the middle bid. auction: where the rival opens
  dues: number;  // fixed, owed every night whatever the takings
  take: number;  // takings of an ordinary night, before the crowd and the prices you set
}
/** One prime stand in each district, and the three ways a city hands them out. */
export const STANDS: Record<DistrictId, StandDef> = {
  hampi_bazaar:    { kind: 'rent',    price: 40,  dues: 8,  take: 18 },
  krishna_bazaar:  { kind: 'rent',    price: 60,  dues: 14, take: 26 },
  soolai_bazaar:   { kind: 'tender',  price: 140, dues: 6,  take: 24 },
  pan_supari:      { kind: 'tender',  price: 220, dues: 10, take: 34 },
  moorish_quarter: { kind: 'auction', price: 240, dues: 0,  take: 27 },
  vitthala_bazaar: { kind: 'auction', price: 360, dues: 0,  take: 38 },
  kamalapura:      { kind: 'rent',    price: 90,  dues: 16, take: 30 }, // the caravan yard
  anegundi:        { kind: 'auction', price: 420, dues: 0,  take: 40 }, // under the citadel
};

export type Pricing = 'volume' | 'fair' | 'luxury';
/** The crowd that is out tonight: the city tier's, or the Mahanavami feast's. No stand trades in tier 1. */
export type Footfall = 2 | 3 | 4 | 'feast';
/** Takings = take x a roll between these two, once a night. */
export const PRICING: Record<Pricing, { maryada: number; swing: Record<Footfall, readonly [number, number]> }> = {
  volume: { maryada: 0, swing: { 2: [0.9, 1.1],   3: [1.1, 1.3],  feast: [1.4, 1.6], 4: [0.7, 0.9] } },
  fair:   { maryada: 1, swing: { 2: [0.85, 0.95], 3: [1, 1.1],    feast: [1.2, 1.3], 4: [0.7, 0.8] } },
  luxury: { maryada: 0, swing: { 2: [0.4, 1.4],   3: [0.9, 2.1],  feast: [1.6, 2.8], 4: [0.1, 1] } },
};
export const PRICINGS = Object.keys(PRICING) as Pricing[];

/**
 * Structural price multiplier per district, columns in DISTRICT_IDS order.
 * Kamalapura stages the city's bulk goods cheap; Anegundi pays most for warhorses and digs its own gems.
 * Internal bazaars have modest local spreads; high-margin exports (pepper, textile, gem)
 * and exclusive international imports (porcelain, horse) flow through Vitthala Bazaar behind Sunka toll gates!
 */
export const MULT: Record<GoodId, readonly number[]> = {
  //          hampi krish  pan   moor  vitt  soolai kamal aneg
  betel:     [0.96, 0.84, 1.12, 1.02, 1.24, 0.98, 0.86, 1.10],
  pepper:    [0.78, 1.06, 0.98, 1.04, 1.38, 0.92, 0.82, 1.12],
  textile:   [0.94, 0.80, 1.02, 1.05, 1.34, 0.96, 0.84, 1.10],
  porcelain: [1.14, 1.12, 1.36, 1.22, 0.74, 1.16, 1.10, 1.24],
  gem:       [0.98, 1.00, 1.08, 1.06, 1.32, 0.84, 1.02, 0.86],
  horse:     [1.14, 1.12, 1.36, 1.18, 0.78, 1.08, 1.06, 1.40],
};

export interface CartDef { id: 'backpack' | 'handcart' | 'oxcart'; cap: number; horses: number; gems: number; price: number; upkeep: number; workBonus: number }
export const CARTS: readonly CartDef[] = [
  { id: 'backpack', cap: 20,  horses: 0, gems: 1, price: 0,   upkeep: 0, workBonus: 0 },
  { id: 'handcart', cap: 60,  horses: 1, gems: 3, price: 160, upkeep: 2, workBonus: 8 },
  { id: 'oxcart',   cap: 160, horses: 4, gems: 8, price: 600, upkeep: 6, workBonus: 18 },
];

export type HomeId = 'loft' | 'canal' | 'townhouse' | 'haveli';
export interface HomeDef {
  at: DistrictId;
  level: number;
  deposit: number; // handed back in full on moving out
  rent: number;    // every night, food included
  chest: number;   // load units kept dry and safe at home
  maryada: number; // a good address, every night
}
/** The trader always rents exactly one. The ladder climbs from a pilgrims' loft to the Royal Quarter. */
export const HOMES: Record<HomeId, HomeDef> = {
  loft:      { at: 'hampi_bazaar',   level: 1,  deposit: 0,   rent: 5,  chest: 0,  maryada: 0 },
  canal:     { at: 'krishna_bazaar', level: 4,  deposit: 60,  rent: 9,  chest: 20, maryada: 0 },
  townhouse: { at: 'soolai_bazaar',  level: 7,  deposit: 160, rent: 15, chest: 45, maryada: 1 },
  haveli:    { at: 'pan_supari',     level: 11, deposit: 320, rent: 24, chest: 90, maryada: 2 },
};
export const HOME_LADDER = Object.keys(HOMES) as HomeId[];
/** The merchant warehouse opens the same chest as home: one store, two doors. */
export const WAREHOUSE_AT: DistrictId = 'soolai_bazaar';
/** The chatram where a cup of tea buys one true price. */
export const TAVERN_AT: DistrictId = 'krishna_bazaar';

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

export type SeasonId = 'summer' | 'monsoon' | 'festival' | 'harvest';
/** The year turns once in a campaign, in the Deccan's own order. Each season lasts C.season days. */
export const SEASONS: readonly SeasonId[] = ['summer', 'monsoon', 'festival', 'harvest'];
export interface SeasonDef {
  ferry: number;                                  // the coracle fare, times this
  all: Partial<Record<GoodId, number>>;           // demand everywhere
  local?: Partial<Record<DistrictId, Partial<Record<GoodId, number>>>>;
  feast?: true;                                   // every stand sees the Mahanavami crowd
}
const royal = { betel: 1.2, pepper: 1.2, textile: 1.2, porcelain: 1.2, gem: 1.2, horse: 1.2 };
export const SEASON: Record<SeasonId, SeasonDef> = {
  summer:   { ferry: 1, all: {}, local: { vitthala_bazaar: { pepper: 1.12, porcelain: 0.9, horse: 0.9 } } }, // the coast ships are in
  monsoon:  { ferry: 2, all: { betel: 0.85, pepper: 1.1, textile: 1.1 } },                                     // the river swells
  festival: { ferry: 1, all: {}, local: { pan_supari: royal }, feast: true },                                  // Mahanavami
  harvest:  { ferry: 0.75, all: { betel: 0.9, textile: 0.9 } },                                                // full granaries, a calm river
};

export const C = {
  days: 112, season: 28, eraII: 15, eraIII: 85, watches: 4,
  startCash: 60, startMaryada: 10,
  storyCash: 300, storyFloor: 100, // Story Mode: the chronicler's purse, and what the Raya's stipend never lets it fall below
  workWage: 18,
  spread: 0.02, kappa: 0.22,
  horseFeed: 10, tea: 6, gemBulk: 10, tollFlat: 4, tollRate: 0.045,
  loanRate: 0.03, loanTerm: 5, trustPer: 15,
  nightBase: 0.3, nightMap: 0.15, nightHeat: 0.12,
  eventChance: 0.45, rumourTruth: 0.75,
  porterWage: 18, nightPay: 140, recoverAt: 40,
  courtDay: 84, seatWorth: 58000, seatMaryada: 50,
  voyageFrom: 85, voyageTo: 98, voyageWorth: 7500, voyageMaryada: 30,
  ferryFlat: 5, ferryRate: 0.02,
  // sealed tender, in shares of the stand's price: the three bids, what Maryada 100 and the fair-price pledge add, and the rivals' range
  tenderBids: [0.75, 1, 1.3], tenderName: 0.5, tenderPledge: 0.15, rivalLow: 0.85, rivalHigh: 1.45,
  auctionStep: 0.5, auctionRounds: 3,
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
