import { C, CARTS, CHOICES, CROSSING, DEEDS, DISTRICT_IDS, EDGES, EVENTS, FEATURE, GOOD, GOODS, HOMES, LEVELS, MULT, OPENS_AT, PRICING, RING, SEASON, SEASONS, STANDS, TAVERN_AT, TIER_AT, WAREHOUSE_AT, WONDER_IDS, WORKER } from './data.ts';
import type { ChoiceDef, ChoiceId, Crossing, DeedDef, DeedId, DistrictId, DistrictLock, Feature, Footfall, GoodId, HomeId, Mark, Path, Pricing, SeasonId, Tally, Tier, WonderId, WorkerId } from './data.ts';

export type Ending = 'banished' | 'chandragiri' | 'vesuvius' | 'council' | 'chronicler';
/** story: the same city without the risk. See isStory(). */
export type GameMode = 'game' | 'story';
export type InsightId =
  | 'time_for_money' | 'employer_risk'
  | 'spatial_arbitrage' | 'liquidity_vs_solvency' | 'leverage_spiral' | 'comparative_advantage'
  | 'monopoly_preemption' | 'carrying_cost' | 'asymmetric_information' | 'social_capital'
  | 'fixed_overhead' | 'sealed_bid' | 'winners_curse';
export interface Loan { day: number; principal: number; owed: number; dueDay: number }
export interface Contract { good: GoodId; qty: number; to: DistrictId; byDay: number; reward: number }
export interface WorkerReport { worker: WorkerId; revenue: number; wage: number; net: number }
/** A stand the trader holds. A pledge made in the tender fixes its prices at 'fair'. */
export interface Stand { mode: Pricing; paid: number; pledge?: true }
export interface StandReport { at: DistrictId; take: number; dues: number; net: number }
/** What a cup of tea at the tavern bought: today's real price somewhere else. */
export interface Tip { good: GoodId; at: DistrictId; price: number }

/** Plain JSON. No classes, no functions, no Dates: save === JSON.stringify(state). */
export interface SimState {
  version: 7; mode: GameMode; rng: number; day: number; watches: number; at: DistrictId;
  /** 1 to 20: the one number that opens districts, panels, goods and story. */
  level: number;
  /** one story choice per crossroads, oldest first */
  choices: ChoiceId[];
  /** districts entered and first-time deeds, see Mark */
  seen: Mark[];
  workedCount: number;
  /** loads of cargo bought */
  boughtCount: number;
  /** sales booked at a profit */
  soldCount: number;
  /** monument deeds already done today */
  deeds: DeedId[];
  cash: number; maryada: number; heat: number; cart: number; gifts: number; defaults: number;
  destitute: boolean; traded: boolean;
  workers: WorkerId[];
  stands: Partial<Record<DistrictId, Stand>>;
  /** stands already bid for today */
  bids: DistrictId[];
  /** the open-outcry sale in progress; the rival stops at `cap`, which the UI must never reveal */
  auction: { at: DistrictId; high: number; cap: number } | null;
  /** the one residence the trader rents; its deposit is HOMES[home].deposit */
  home: HomeId;
  /** goods in store, safe from rot, guards and thieves */
  chest: Record<GoodId, number>;
  /** today's tavern tip; a second cup waits until tomorrow */
  tip: Tip | null;
  /** avgCost covers cart and chest together */
  inv: Record<GoodId, number>; avgCost: Record<GoodId, number>; profit: Record<GoodId, number>;
  /** log-price deviation from structural price, [good][DISTRICT_IDS index] */
  x: Record<GoodId, number[]>;
  loan: Loan | null; contract: Contract | null; board: Contract | null;
  rumour: { event: string; willHappen: boolean } | null; // UI must never reveal willHappen
  insights: InsightId[]; ending: Ending | null;
}

export type Command =
  | { t: 'buy' | 'sell'; good: GoodId; qty: number }
  | { t: 'travel'; to: DistrictId; night?: boolean }
  | { t: 'work' }
  | { t: 'choose'; id: ChoiceId }
  | { t: 'visit'; id: WonderId | 'guild_hall' }
  | { t: 'deed'; id: DeedId }
  | { t: 'hire' | 'fire'; worker: WorkerId }
  | { t: 'borrow'; amount: number }
  | { t: 'rentStand' | 'openAuction' | 'raise' | 'walkAway' }
  | { t: 'tender'; bid: 0 | 1 | 2; pledge: boolean }
  | { t: 'pricing'; at: DistrictId; mode: Pricing }
  | { t: 'closeStand'; at: DistrictId }
  | { t: 'rentHome'; id: HomeId }
  | { t: 'stash' | 'unstash'; good: GoodId; qty: number }
  | { t: 'tea' }
  | { t: 'repay' | 'upgradeCart' | 'endow' | 'acceptContract' | 'deliverContract' | 'endDay' }
  | { t: 'porter' | 'nightRun' | 'acceptSeat' | 'acceptVoyage' | 'sealChronicle' };

export type SimEvent =
  | { t: 'refused'; reason: string }
  | { t: 'worked'; wage: number }
  | { t: 'hired' | 'fired'; worker: WorkerId }
  | { t: 'deed'; id: DeedId; coin: number; maryada: number }
  | { t: 'chose'; id: ChoiceId }
  | { t: 'found'; id: WonderId }
  | { t: 'levelUp'; level: number }
  | { t: 'traded'; side: 'buy' | 'sell'; good: GoodId; qty: number; total: number; profit: number }
  | { t: 'moved'; to: DistrictId; toll: number } | { t: 'caught'; fine: number }
  | { t: 'stand'; at: DistrictId; open: boolean; coin: number }
  | { t: 'tender'; at: DistrictId; won: boolean; mine: number; rivals: number[] }
  | { t: 'outbid' | 'walkedAway'; at: DistrictId }
  | { t: 'home'; id: HomeId; coin: number }
  | { t: 'stashed'; good: GoodId; qty: number; to: 'chest' | 'cart' }
  | { t: 'tip'; tip: Tip }
  | { t: 'dayEnded'; costs: number; spoiled: Partial<Record<GoodId, number>>; payroll: WorkerReport[]; stands: StandReport[]; walkout: boolean; stipend: number }
  | { t: 'defaulted' } | { t: 'destitute' }
  | { t: 'news'; event: string; happened: boolean } | { t: 'rumour'; event: string }
  | { t: 'insight'; id: InsightId } | { t: 'ending'; id: Ending } | { t: 'ok'; what: string };

// ---------- deterministic randomness (mulberry32; the state lives in the save) ----------
export function roll(s: SimState): number {
  s.rng = (s.rng + 0x6d2b79f5) >>> 0;
  let t = s.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const gauss = (s: SimState) => Math.sqrt(-2 * Math.log(1 - roll(s))) * Math.cos(2 * Math.PI * roll(s));
const perGood = <T>(f: (g: GoodId) => T) => Object.fromEntries(GOODS.map((g) => [g, f(g)])) as Record<GoodId, T>;
const ix = (d: DistrictId) => DISTRICT_IDS.indexOf(d);
const clampM = (v: number) => Math.max(0, Math.min(100, v));

export function createGame(seed: number, mode: GameMode = 'game'): SimState {
  const s: SimState = {
    version: 7, mode, rng: seed >>> 0, day: 1, watches: C.watches, at: 'hampi_bazaar',
    level: 1, choices: [], seen: ['hampi_bazaar'], workedCount: 0, boughtCount: 0, soldCount: 0, deeds: [],
    cash: mode === 'story' ? C.storyCash : C.startCash, maryada: C.startMaryada, heat: 0, cart: 0, gifts: 0, defaults: 0,
    destitute: false, traded: false,
    workers: [], stands: {}, bids: [], auction: null,
    home: 'loft', chest: perGood(() => 0), tip: null,
    inv: perGood(() => 0), avgCost: perGood(() => 0), profit: perGood(() => 0), x: perGood(() => DISTRICT_IDS.map(() => 0)),
    loan: null,
    contract: null, board: null, rumour: null, insights: [], ending: null,
  };
  for (const g of GOODS) s.x[g] = s.x[g].map(() => gauss(s) * GOOD[g].sigma);
  s.board = makeContract(s);
  return s;
}

// ---------- read model (pure; UI calls these) ----------
/** A trader's level, and the mode when it matters. */
type Standing = Pick<SimState, 'level'> & { mode?: GameMode };
/**
 * Story Mode in full: every district and the map are open, roads cost neither coin nor daylight, each place of
 * interest found tells the next level of the story, and the Raya's stipend keeps the purse from ever running dry.
 * Prices, goods, stands, choices and endings are the same as in Game Mode.
 */
export const isStory = (s: { mode?: GameMode }) => s.mode === 'story';
/** How many of the places of interest have been visited. */
export const wondersSeen = (s: Pick<SimState, 'seen'>) => WONDER_IDS.filter((id) => s.seen.includes(id)).length;
export const chronicleReady = (s: Pick<SimState, 'seen' | 'mode'>) => isStory(s) && wondersSeen(s) === WONDER_IDS.length;
export const era = (day: number) => (day < C.eraII ? 1 : day < C.eraIII ? 2 : 3);
/** How far the city has grown. A level comes by merit or by the calendar (LEVELS.byDay), so the city grows with both. */
export const cityTier = (s: Pick<SimState, 'level'>) => TIER_AT.filter((level) => s.level >= level).length as Tier;
/** Summer, monsoon, the Mahanavami season and the harvest, one after the other, C.season days each. */
export const seasonOf = (day: number): SeasonId => SEASONS[Math.min(SEASONS.length - 1, Math.floor((day - 1) / C.season))]!;
const feast = (day: number) => SEASON[seasonOf(day)].feast === true; // Mahanavami
function demand(s: SimState, g: GoodId, i: number): number {
  const season = SEASON[seasonOf(s.day)];
  let m = (season.all[g] ?? 1) * (season.local?.[DISTRICT_IDS[i]!]?.[g] ?? 1);
  if (era(s.day) === 3) m *= g === 'gem' || g === 'horse' ? 1.1 : 0.92;
  return m;
}
export function midPrice(s: SimState, g: GoodId, d: DistrictId = s.at): number {
  const i = ix(d);
  return GOOD[g].base * MULT[g][i]! * demand(s, g, i) * Math.exp(s.x[g][i]!);
}
export const buyPrice = (s: SimState, g: GoodId, d: DistrictId = s.at) =>
  Math.max(1, Math.ceil(midPrice(s, g, d) * (1 + C.spread)));
/** Sells price AFTER their own impact. Without this, buy-then-sell on the spot is free money. */
export const sellPrice = (s: SimState, g: GoodId, d: DistrictId = s.at) =>
  Math.max(1, Math.floor(midPrice(s, g, d) * Math.exp(-GOOD[g].impact) * (1 - C.spread)));
export const load = (s: Pick<SimState, 'inv'>) => GOODS.reduce((a, g) => a + s.inv[g] * GOOD[g].weight, 0);
export const cargoValue = (s: SimState) => GOODS.reduce((a, g) => a + s.inv[g] * GOOD[g].base, 0);
/** Room a unit takes up in the chest: its load, or a lockbox for a gem. */
export const bulk = (g: GoodId) => GOOD[g].weight || C.gemBulk;
export const chestLoad = (s: Pick<SimState, 'chest'>) => GOODS.reduce((a, g) => a + s.chest[g] * bulk(g), 0);
const chestValue = (s: SimState) => GOODS.reduce((a, g) => a + s.chest[g] * GOOD[g].base, 0);
export const netWorth = (s: SimState) =>
  Math.round(s.cash + (cargoValue(s) + chestValue(s)) * 0.9 + HOMES[s.home].deposit + CARTS[s.cart]!.price * 0.5 - (s.loan?.owed ?? 0)
    + DISTRICT_IDS.reduce((a, d) => a + standValue(s, d), 0));
/** The index into EDGES of the road between a and b, or -1. */
export const edgeOf = (a: DistrictId, b: DistrictId) => EDGES.findIndex(([p, q]) => (p === a && q === b) || (p === b && q === a));
/** Every district next door: the ring neighbours first (onward, then back), then the outer road. */
const NEXT = new Map(DISTRICT_IDS.map((d) => {
  const i = RING.indexOf(d), n = RING.length;
  const ring = i < 0 ? [] : [RING[(i + 1) % n]!, RING[(i + n - 1) % n]!];
  return [d, [...ring, ...EDGES.slice(n).flatMap(([p, q]) => (p === d ? [q] : q === d ? [p] : []))]];
}));
export const neighbours = (d: DistrictId): readonly DistrictId[] => NEXT.get(d)!;
/** Breadth-first from `from` through the districts `open` lets in: each one's hop count and first step. */
function walk(from: DistrictId, open: (d: DistrictId) => boolean) {
  const via = new Map<DistrictId, DistrictId>([[from, from]]), hops = new Map([[from, 0]]);
  for (const [d, k] of hops) for (const n of neighbours(d)) {
    if (via.has(n) || !open(n)) continue;
    via.set(n, d === from ? n : via.get(d)!);
    hops.set(n, k + 1);
  }
  return { via, hops };
}
const DIST = new Map(DISTRICT_IDS.map((d) => [d, walk(d, () => true).hops]));
/** Fewest roads from a to b, the gates of closed districts ignored. */
export const distance = (a: DistrictId, b: DistrictId): number => DIST.get(a)!.get(b)!;
/** What the road between two neighbours costs: a toll gate, the coracle ferry, or nothing. */
export const crossing = (a: DistrictId, b: DistrictId): Crossing | null => CROSSING[edgeOf(a, b)] ?? null;
export const isGated = (a: DistrictId, b: DistrictId) => crossing(a, b) === 'toll';
const LOCK_AT: Record<number, DistrictLock> = { 3: 'krishna_locked', 5: 'city_locked', 7: 'kamalapura_locked', 10: 'vitthala_locked', 11: 'anegundi_locked' };
/** The only place that decides which districts are open. null = open. Sim, world, map and HUD all read it. */
export const districtBlock = (s: Standing, d: DistrictId): DistrictLock | null =>
  isStory(s) || s.level >= OPENS_AT[d] ? null : LOCK_AT[OPENS_AT[d]]!;
/** Road e (an index into EDGES) has its bar down while either end is closed. */
export const portalBlock = (s: Standing, e: number): DistrictLock | null =>
  districtBlock(s, EDGES[e]![0]) ?? districtBlock(s, EDGES[e]![1]);
export const tollDue = (s: SimState) => isStory(s) ? 0 : Math.ceil(C.tollFlat + cargoValue(s) * C.tollRate * (1 - s.maryada / 250));
/** Honna's fare over the Tungabhadra: by the load, double when the monsoon swells the river, less in the calm harvest. */
export const ferryFare = (s: SimState) => isStory(s) ? 0 : Math.ceil((C.ferryFlat + cargoValue(s) * C.ferryRate) * SEASON[seasonOf(s.day)].ferry);
/** What a trader here must keep back to leave again: the toll out of Vitthala, the fare back from Anegundi. */
const exitFee = (s: SimState) => (s.at === 'vitthala_bazaar' ? tollDue(s) : s.at === 'anegundi' ? ferryFare(s) : 0);
/** The only place that decides which panels and buttons are open. */
export const featureUnlocked = (s: Standing, f: Feature) => s.level >= FEATURE[f] || (f === 'map' && isStory(s));

export const levelChoices = (level: number) =>
  (Object.keys(CHOICES) as ChoiceId[]).filter((id) => CHOICES[id].level === level);
/** The crossroads the trader stands at, or [] when there is nothing to decide. */
export function openChoices(s: Pick<SimState, 'level' | 'choices'>): ChoiceId[] {
  const ids = levelChoices(s.level);
  return ids.some((id) => s.choices.includes(id)) ? [] : ids;
}
export interface Goal { id: Tally | Mark | 'wonders'; have: number; need: number }
/** What would finish this level, the main way first. Empty when only a choice or the calendar can. */
export function levelGoals(s: SimState): Goal[] {
  if (isStory(s)) return s.level < TIER_AT[3] ? [{ id: 'wonders', need: s.level, have: wondersSeen(s) }] : [];
  const have: Record<Tally, number> = { worth: netWorth(s), worked: s.workedCount, bought: s.boughtCount, sales: s.soldCount, maryada: s.maryada };
  return LEVELS[s.level - 1]!.any.map(([id, need = 1]) => ({ id, need, have: id in have ? have[id as Tally] : s.seen.includes(id as Mark) ? 1 : 0 }));
}
/** The outcome the trader's choices lean to: most often picked, the latest winning a tie. */
export function pathOf(s: Pick<SimState, 'choices'>): Path {
  const paths = s.choices.map((id): Path => CHOICES[id].path).reverse();
  const n = (p: Path) => paths.filter((q) => q === p).length;
  return paths.reduce((best, p) => (n(p) > n(best) ? p : best), paths[0] ?? 'survivor');
}
/** Chance of being caught on the night road. The smuggler's map shows a quieter way. */
export const nightRisk = (s: Pick<SimState, 'heat' | 'choices'>) =>
  Math.min(0.8, (s.choices.includes('nightmap') ? C.nightMap : C.nightBase) + C.nightHeat * s.heat);
/** Single-digit chance of banishment once caught: 3%–9% on the night road, 5%–9% when smuggling destitute. */
export const banishRisk = (s: Pick<SimState, 'heat'>, desperate = false) =>
  Math.min(0.09, (desperate ? 0.05 : 0.03) + 0.01 * s.heat);
/** Fine when caught on the night road: grows steeper with every repeat offence (heat). */
export const catchFine = (s: SimState) =>
  Math.max(Math.round(60 * (1 + 0.5 * s.heat)), Math.ceil(cargoValue(s) * (0.5 + 0.15 * s.heat)));
/** What a glance at the stall should say: held at a profit, or well below what the city pays on average. */
export function tradeTag(s: SimState, g: GoodId): 'buy' | 'sell' | null {
  if (s.inv[g] > 0 && sellPrice(s, g) - s.avgCost[g] >= 0.5) return 'sell';
  const block = buyBlock(s, g);
  return (block === null || block === 'cash' || block === 'capacity') && buyPrice(s, g) <= GOOD[g].base * 0.92 ? 'buy' : null;
}
/** The most the Max button buys. In Vitthala it leaves the toll home, in Anegundi the fare, so a big load is never stranded. */
export function maxBuy(s: SimState, g: GoodId): number {
  const t: SimState = JSON.parse(JSON.stringify(s));
  let n = 0;
  while (dispatch(t, { t: 'buy', good: g, qty: 1 })[0]?.t === 'traded' && t.cash >= exitFee(t)) n++;
  return n;
}
const ROUTES = new Map<string, ReturnType<typeof walk>>();
/** Hops to an open district, walking only through open ones; `first` is the next district on the way. */
export function route(s: Standing & Pick<SimState, 'at'>, to: DistrictId): { first: DistrictId; hops: number } | null {
  const key = `${s.at}:${isStory(s) ? 'all' : s.level}`;
  let w = ROUTES.get(key);
  if (!w) ROUTES.set(key, (w = walk(s.at, (d) => !districtBlock(s, d))));
  return to !== s.at && w.via.has(to) ? { first: w.via.get(to)!, hops: w.hops.get(to)! } : null;
}
/**
 * Where a trader with no plan should walk next, from the city's usual prices only (never today's hidden ones):
 * to the best buyer of what is in the cart, or else to the stall that starts the best nearby trade.
 */
export function tradeGoal(s: SimState): DistrictId {
  const k = s.contract;
  if (k && s.inv[k.good] >= k.qty) return k.to;
  const open = DISTRICT_IDS.filter((d) => !districtBlock(s, d));
  const hops = (d: DistrictId) => (d === s.at ? 0 : route(s, d)?.hops ?? 9);
  const held = GOODS.filter((g) => s.inv[g] > 0).sort((a, b) => s.inv[b] * GOOD[b].base - s.inv[a] * GOOD[a].base)[0];
  let best = s.at, top = -Infinity;
  const offer = (d: DistrictId, v: number) => { if (v > top) { top = v; best = d; } };
  if (held) for (const d of open) offer(d, GOOD[held].base * MULT[held][ix(d)]! / Math.max(1, s.avgCost[held]) - 0.06 * hops(d));
  else for (const g of visibleGoods(s)) for (const d of open) {
    if (s.maryada < GOOD[g].minMaryada || GOOD[g].base * MULT[g][ix(d)]! * 1.1 > s.cash || (GOOD[g].importOnly && d !== 'vitthala_bazaar')) continue;
    if (g === 'horse' && !s.cart) continue;
    for (const to of open) if (to !== d) offer(d, (MULT[g][ix(to)]! / MULT[g][ix(d)]! - 1.05 - GOOD[g].spoil / 2) / (0.5 + hops(d) + distance(d, to)));
  }
  return best;
}
export const creditLimit = (s: SimState) =>
  !featureUnlocked(s, 'credit') || s.loan || s.defaults >= 2 ? 0 : Math.floor(Math.max(100, netWorth(s)) * (0.5 + s.maryada / 100));
export const endowCost = (s: SimState) => 50 * 2 ** s.gifts;
export const payrollCost = (s: SimState) => s.workers.reduce((a, w) => a + WORKER[w].dailyWage, 0);
export const dailyCost = (s: SimState) => HOMES[s.home].rent + CARTS[s.cart]!.upkeep + s.inv.horse * C.horseFeed;
export const workWage = (s: SimState) =>
  (s.at === 'pan_supari' || s.at === 'vitthala_bazaar' || s.at === 'anegundi' ? C.workWage + 4 : C.workWage) + CARTS[s.cart]!.workBonus;

export const visibleGoods = (s: SimState): readonly GoodId[] => GOODS.filter((g) => s.level >= GOOD[g].level);

/** Whether one more unit goes on the cart. */
function fits(s: Pick<SimState, 'cart' | 'inv'>, g: GoodId): boolean {
  const c = CARTS[s.cart]!;
  return g === 'horse' ? s.inv.horse < c.horses : g === 'gem' ? s.inv.gem < c.gems : load(s) + GOOD[g].weight <= c.cap;
}
export function buyBlock(s: SimState, g: GoodId): string | null {
  if (s.level < GOOD[g].level) return 'level_locked';
  if (GOOD[g].importOnly && s.at !== 'vitthala_bazaar') return 'vitthala_only';
  if (s.maryada < GOOD[g].minMaryada) return 'licence';
  if (s.cash < buyPrice(s, g)) return 'cash';
  return fits(s, g) ? null : 'capacity';
}

export function hireBlock(s: SimState, w: WorkerId): string | null {
  const def = WORKER[w];
  if (s.level < def.minLevel) return 'level_locked';
  if (s.workers.includes(w)) return 'already_hired';
  if (s.maryada < def.minMaryada) return 'licence';
  if (s.cash < def.hireCost) return 'cash';
  return null;
}

export function deedBlock(s: SimState, id: DeedId): string | null {
  const d: DeedDef = DEEDS[id];
  if (!d.at.includes(s.at)) return 'deed_away';
  if (s.deeds.includes(id)) return 'deed_done';
  if (s.watches < d.watches) return 'no_watches';
  return s.cash + d.coin < 0 ? 'cash' : null;
}

// ---------- home, chest and tavern ----------
/** Cart and chest after a move: what the new chest cannot hold goes onto the cart. null when the cart cannot take it either. */
function repack(s: SimState, id: HomeId): Pick<SimState, 'inv' | 'chest'> | null {
  const t = { cart: s.cart, inv: { ...s.inv }, chest: { ...s.chest } };
  for (let over; (over = chestLoad(t) - HOMES[id].chest) > 0;) {
    // gems first, for they weigh nothing on the cart; then the largest piece that is not more than needed
    const size = (g: GoodId) => (g === 'gem' ? -99 : bulk(g) <= over! ? -bulk(g) : bulk(g));
    const g = GOODS.filter((k) => t.chest[k] > 0 && fits(t, k)).sort((a, b) => size(a) - size(b))[0];
    if (!g) return null;
    t.chest[g]--; t.inv[g]++;
  }
  return { inv: t.inv, chest: t.chest };
}
/** Why the trader cannot move in here now. */
export function homeBlock(s: SimState, id: HomeId): string | null {
  const h = HOMES[id];
  if (s.home === id) return 'home_owned';
  if (s.level < h.level) return 'level_locked';
  if (s.at !== h.at) return 'deed_away';
  if (s.cash + HOMES[s.home].deposit < h.deposit) return 'cash';
  return repack(s, id) ? null : 'home_full';
}
/** Why the chest cannot be opened here: it stands at home, and the warehouse keeps a second door to it. */
export function chestBlock(s: SimState): string | null {
  if (s.at !== HOMES[s.home].at && s.at !== WAREHOUSE_AT) return 'deed_away';
  return HOMES[s.home].chest ? null : 'chest_none';
}
export function teaBlock(s: SimState): string | null {
  return s.at !== TAVERN_AT ? 'deed_away' : s.tip ? 'deed_done' : s.cash < C.tea ? 'cash' : null;
}
/** The best price on the road today for something the trader holds or may buy here. A fact, never tomorrow's secret. */
export function bestPrice(s: SimState): Tip {
  let best: Tip = { good: 'pepper', at: 'hampi_bazaar', price: 0 }, top = 0;
  for (const good of visibleGoods(s)) {
    if (!s.inv[good] && (GOOD[good].importOnly || s.maryada < GOOD[good].minMaryada)) continue;
    for (const at of DISTRICT_IDS) {
      if (at === s.at || districtBlock(s, at)) continue;
      const price = sellPrice(s, good, at), gain = price / (s.inv[good] ? Math.max(1, s.avgCost[good]) : buyPrice(s, good));
      if (gain > top) { top = gain; best = { good, at, price }; }
    }
  }
  return best;
}

// ---------- the eight bazaar stands ----------
export const standLevel = (d: DistrictId) => FEATURE[STANDS[d].kind === 'auction' ? 'auctions' : 'stands'];
export const standOpen = (s: Standing, d: DistrictId) => s.level >= standLevel(d) && !districtBlock(s, d);
/** What handing it back returns: the whole deposit, or half a charter's price. An overbid is never paid back. */
export function standValue(s: Pick<SimState, 'stands'>, d: DistrictId): number {
  const own = s.stands[d];
  return !own ? 0 : STANDS[d].kind === 'rent' ? own.paid : Math.floor(Math.min(own.paid, STANDS[d].price) / 2);
}
const standTake = (d: DistrictId, mode: Pricing, f: Footfall, luck: number) => {
  const [lo, hi] = PRICING[mode].swing[f];
  return Math.round(STANDS[d].take * (lo + luck * (hi - lo)));
};
const footfall = (day: number, tier: Tier): Footfall => (feast(day) ? 'feast' : tier === 1 ? 2 : tier);
/** Tonight's worst and best takings at these prices, before dues. */
export const standRange = (s: Pick<SimState, 'day' | 'level'>, d: DistrictId, mode: Pricing) =>
  [0, 1].map((luck) => standTake(d, mode, footfall(s.day, cityTier(s)), luck)) as [number, number];
/** What an honest clerk says a charter or an auctioned stand is worth: steady takings to the last day, and half its price back. */
export function standWorth(s: Pick<SimState, 'day' | 'level'>, d: DistrictId): number {
  let sum = Math.floor(STANDS[d].price / 2);
  for (let day = s.day; day <= C.days; day++) sum += standTake(d, 'volume', footfall(day, day >= LEVELS[TIER_AT[3] - 2]!.byDay ? 4 : cityTier(s)), 0.5) - STANDS[d].dues;
  return sum;
}
/** Why the trader cannot bid for the stand in this district now. */
export function standBlock(s: SimState, cost: number): string | null {
  if (!standOpen(s, s.at)) return 'level_locked';
  if (s.stands[s.at]) return 'stand_owned';
  if (s.bids.includes(s.at)) return 'stand_tried';
  return s.cash < cost ? 'cash' : null;
}
export const tenderBids = (d: DistrictId) => C.tenderBids.map((k) => Math.round(STANDS[d].price * k));
/** Coin is not everything: a good name and a pledge to price fairly count towards a charter. */
export const tenderScore = (s: Pick<SimState, 'maryada'>, d: DistrictId, coin: number, pledge: boolean) =>
  Math.round(coin + STANDS[d].price * ((C.tenderName * s.maryada) / 100 + (pledge ? C.tenderPledge : 0)));
export const auctionStep = (d: DistrictId) => Math.round(STANDS[d].price * C.auctionStep);

/** Enough wealth and standing for each ending; the day and the place are seatOpen's and voyageOpen's business. */
export const seatReady = (s: SimState) => !s.loan && s.heat === 0 && s.maryada >= C.seatMaryada && netWorth(s) >= C.seatWorth;
export const voyageReady = (s: SimState) => !s.loan && s.maryada >= C.voyageMaryada && netWorth(s) >= C.voyageWorth;
export const seatOpen = (s: SimState) => s.day === C.courtDay && s.at === 'pan_supari' && seatReady(s);
export const voyageOpen = (s: SimState) =>
  s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at === 'vitthala_bazaar' && voyageReady(s);

/** One level per command by merit, so districts open one at a time; a late morning catches up with the calendar. */
function advance(s: SimState, out: SimEvent[]) {
  const from = s.level;
  while (s.level < LEVELS.length) {
    const late = s.day >= LEVELS[s.level - 1]!.byDay;
    const goals = levelGoals(s);
    const done = !openChoices(s).length && (goals.length ? goals.some((g) => g.have >= g.need) : levelChoices(s.level).length > 0);
    if (!late && !(done && s.level === from)) break;
    s.level++;
  }
  if (s.level > from) {
    if (!s.board && !s.contract && featureUnlocked(s, 'contracts')) s.board = makeContract(s);
    out.push({ t: 'levelUp', level: s.level });
  }
}
const mark = (s: SimState, id: Mark) => { if (!s.seen.includes(id)) s.seen.push(id); };

// ---------- the only write path ----------
export function dispatch(s: SimState, c: Command): SimEvent[] {
  const out: SimEvent[] = [];
  const no = (reason: string) => (out.push({ t: 'refused', reason }), out);
  if (s.ending) return no('ended');
  if (s.destitute && !['porter', 'nightRun', 'endDay', 'fire', 'choose', 'visit'].includes(c.t)) return no('destitute');
  const i = ix(s.at);
  switch (c.t) {
    case 'work': {
      if (s.watches < 1) return no('no_watches');
      const wage = workWage(s);
      s.watches--;
      s.cash += wage;
      s.workedCount++;
      learn(s, 'time_for_money', out);
      out.push({ t: 'worked', wage });
      break;
    }
    case 'visit':
      if (c.id !== 'guild_hall' && !s.seen.includes(c.id)) out.push({ t: 'found', id: c.id });
      mark(s, c.id);
      break;
    case 'choose': {
      if (!openChoices(s).includes(c.id)) return no('choice');
      const d: ChoiceDef = CHOICES[c.id];
      if (s.cash + d.coin < 0) return no('cash');
      s.cash += d.coin; s.heat = Math.max(0, s.heat + d.heat); s.choices.push(c.id);
      gain(s, d.maryada, out);
      out.push({ t: 'chose', id: c.id });
      break;
    }
    case 'deed': {
      const blk = deedBlock(s, c.id);
      if (blk) return no(blk);
      const d: DeedDef = DEEDS[c.id];
      const before = s.maryada;
      s.cash += d.coin; s.watches -= d.watches; s.workedCount += d.watches; s.deeds.push(c.id); mark(s, 'deed');
      gain(s, d.maryada, out);
      out.push({ t: 'deed', id: c.id, coin: d.coin, maryada: s.maryada - before });
      break;
    }
    case 'hire': {
      const blk = hireBlock(s, c.worker);
      if (blk) return no(blk);
      s.cash -= WORKER[c.worker].hireCost;
      s.workers.push(c.worker); mark(s, 'helper');
      out.push({ t: 'hired', worker: c.worker });
      break;
    }
    case 'fire': {
      const idx = s.workers.indexOf(c.worker);
      if (idx === -1) return no('not_hired');
      s.workers.splice(idx, 1);
      out.push({ t: 'fired', worker: c.worker });
      break;
    }
    case 'rentStand': {
      const { kind, price } = STANDS[s.at];
      const blk = kind === 'rent' ? standBlock(s, price) : 'stand';
      if (blk) return no(blk);
      openStand(s, price, false, out);
      break;
    }
    case 'tender': {
      const { kind, price } = STANDS[s.at], coin = tenderBids(s.at)[c.bid]!;
      const blk = kind === 'tender' ? standBlock(s, coin) : 'stand';
      if (blk) return no(blk);
      const mine = tenderScore(s, s.at, coin, c.pledge);
      const rivals = [0, 1].map(() => Math.round(price * (C.rivalLow + roll(s) * (C.rivalHigh - C.rivalLow))));
      const won = rivals.every((r) => mine >= r);
      s.bids.push(s.at);
      out.push({ t: 'tender', at: s.at, won, mine, rivals });
      if (won) openStand(s, coin, c.pledge, out); // a losing bid is never charged
      learn(s, 'sealed_bid', out);
      break;
    }
    case 'openAuction': {
      const { kind, price } = STANDS[s.at], step = auctionStep(s.at);
      const blk = kind === 'auction' ? standBlock(s, price + step) : 'stand';
      if (blk) return no(blk);
      s.bids.push(s.at);
      s.auction = { at: s.at, high: price, cap: price + roll(s) * 2 * C.auctionRounds * step }; // so he always folds by the last round
      out.push({ t: 'ok', what: 'auction' });
      break;
    }
    case 'raise': {
      const a = s.auction;
      if (a?.at !== s.at) return no('stand');
      const step = auctionStep(a.at), bid = a.high + step;
      if (s.cash < bid) return no('cash');
      if (bid + step <= a.cap) { a.high = bid + step; out.push({ t: 'outbid', at: a.at }); break; }
      s.auction = null;
      if (bid > standWorth(s, s.at)) learn(s, 'winners_curse', out);
      openStand(s, bid, false, out);
      break;
    }
    case 'walkAway':
      if (!s.auction) return no('stand');
      out.push({ t: 'walkedAway', at: s.auction.at });
      s.auction = null;
      learn(s, 'winners_curse', out);
      break;
    case 'pricing': {
      const own = s.stands[c.at];
      if (!own) return no('stand');
      if (own.pledge && c.mode !== 'fair') return no('pledge');
      own.mode = c.mode;
      out.push({ t: 'ok', what: 'pricing' });
      break;
    }
    case 'closeStand': {
      if (!s.stands[c.at]) return no('stand');
      const coin = standValue(s, c.at);
      s.cash += coin;
      delete s.stands[c.at];
      out.push({ t: 'stand', at: c.at, open: false, coin });
      break;
    }
    case 'rentHome': {
      const blk = homeBlock(s, c.id);
      if (blk) return no(blk);
      const coin = HOMES[s.home].deposit - HOMES[c.id].deposit;
      Object.assign(s, repack(s, c.id));
      s.cash += coin; s.home = c.id;
      out.push({ t: 'home', id: c.id, coin });
      break;
    }
    case 'stash':
    case 'unstash': {
      const g = c.good, store = c.t === 'stash';
      const blk = chestBlock(s) ?? (g === 'horse' ? 'chest_horse' : null);
      if (blk) return no(blk);
      const [from, to] = store ? [s.inv, s.chest] : [s.chest, s.inv];
      const room = () => (store ? chestLoad(s) + bulk(g) <= HOMES[s.home].chest : fits(s, g));
      if (!from[g]) return no('stock');
      let n = 0;
      for (; n < c.qty && from[g] > 0 && room(); n++) { from[g]--; to[g]++; }
      if (!n) return no(store ? 'chest_full' : 'capacity');
      out.push({ t: 'stashed', good: g, qty: n, to: store ? 'chest' : 'cart' });
      break;
    }
    case 'tea': {
      const blk = teaBlock(s);
      if (blk) return no(blk);
      s.cash -= C.tea;
      s.tip = bestPrice(s);
      out.push({ t: 'tip', tip: s.tip });
      break;
    }
    case 'buy': {
      let n = 0, total = 0;
      for (; n < c.qty && !buyBlock(s, c.good); n++) {
        const p = buyPrice(s, c.good);
        s.cash -= p; total += p;
        const own = s.inv[c.good] + s.chest[c.good];
        s.avgCost[c.good] = (s.avgCost[c.good] * own + p) / (own + 1);
        s.inv[c.good]++; s.x[c.good][i]! += GOOD[c.good].impact;
      }
      if (!n) return no(buyBlock(s, c.good) ?? 'qty');
      s.boughtCount += n;
      if (GOOD[c.good].importOnly) mark(s, 'import');
      out.push({ t: 'traded', side: 'buy', good: c.good, qty: n, total, profit: 0 });
      break;
    }
    case 'sell': {
      let n = 0, total = 0;
      for (; n < c.qty && s.inv[c.good] > 0; n++) {
        const p = sellPrice(s, c.good);
        s.cash += p; total += p; s.inv[c.good]--; s.x[c.good][i]! -= GOOD[c.good].impact;
      }
      if (!n) return no('stock');
      const profit = Math.round(total - n * s.avgCost[c.good]);
      book(s, c.good, profit, out);
      out.push({ t: 'traded', side: 'sell', good: c.good, qty: n, total, profit });
      break;
    }
    case 'travel': {
      const lock = districtBlock(s, c.to);
      if (lock) return no(lock);
      if (edgeOf(s.at, c.to) < 0) return no('not_adjacent');
      const free = isStory(s);
      if (!free && s.watches < 1) return no('no_watches');
      let toll = 0;
      const via = crossing(s.at, c.to);
      if (via && !free) { // the toll gate or Honna's coracle; by night, the Smuggler Cove
        if (c.night) {
          if (roll(s) < nightRisk(s)) { caught(s, out); if (s.ending) return out; } else s.heat++;
        } else {
          toll = via === 'toll' ? tollDue(s) : ferryFare(s);
          if (s.cash < toll) { if (netWorth(s) > 0) learn(s, 'liquidity_vs_solvency', out); return no(via === 'toll' ? 'toll' : 'fare'); }
          s.cash -= toll;
        }
      }
      if (!free) s.watches--;
      s.at = c.to; s.auction = null; mark(s, c.to);
      out.push({ t: 'moved', to: c.to, toll });
      break;
    }
    case 'borrow': {
      if (!featureUnlocked(s, 'credit')) return no('level_locked');
      const n = Math.min(Math.floor(c.amount), creditLimit(s));
      if (n < 20) return no('credit');
      s.cash += n; s.loan = { day: s.day, principal: n, owed: n, dueDay: s.day + C.loanTerm };
      out.push({ t: 'ok', what: 'borrowed' });
      break;
    }
    case 'repay':
      if (!s.loan || s.cash < s.loan.owed) return no('cash');
      settleLoan(s, out);
      break;
    case 'upgradeCart': {
      if (!featureUnlocked(s, 'cart')) return no('level_locked');
      const next = CARTS[s.cart + 1];
      if (!next) return no('max');
      if (s.cash < next.price) return no('cash');
      s.cash -= next.price; s.cart++; mark(s, 'helper'); out.push({ t: 'ok', what: next.id });
      break;
    }
    case 'endow': {
      if (!featureUnlocked(s, 'endow')) return no('level_locked');
      const cost = endowCost(s);
      if (s.cash < cost) return no('cash');
      s.cash -= cost; s.gifts++; gain(s, 6, out); out.push({ t: 'ok', what: 'endowed' });
      break;
    }
    case 'acceptContract':
      if (!featureUnlocked(s, 'contracts')) return no('level_locked');
      if (!s.board || s.contract) return no('contract');
      s.contract = s.board; s.board = null; out.push({ t: 'ok', what: 'contract' });
      break;
    case 'deliverContract': {
      const k = s.contract;
      if (!k || k.to !== s.at || s.inv[k.good] < k.qty) return no('contract');
      s.inv[k.good] -= k.qty; s.cash += k.reward; s.contract = null;
      book(s, k.good, Math.round(k.reward - k.qty * s.avgCost[k.good]), out);
      gain(s, 5, out); out.push({ t: 'ok', what: 'delivered' });
      break;
    }
    case 'porter':
      if (!s.destitute || s.watches < 1) return no('porter');
      s.cash += C.porterWage; s.watches = 0; out.push({ t: 'ok', what: 'porter' });
      break;
    case 'nightRun': {
      if (!s.destitute || s.watches < 1) return no('nightRun');
      s.watches = 0;
      if (roll(s) < Math.min(0.8, 0.45 + 0.12 * s.heat)) {
        const ban = banishRisk(s, true);
        const fine = Math.min(s.cash, Math.round(30 * (1 + 0.5 * s.heat)));
        s.cash -= fine; s.maryada = clampM(s.maryada - 20); s.heat += 2;
        out.push({ t: 'caught', fine });
        if (roll(s) < ban) finish(s, 'banished', out);
      } else { s.heat += 2; s.cash += C.nightPay; s.destitute = false; out.push({ t: 'ok', what: 'nightRun' }); }
      break;
    }
    case 'acceptSeat': if (!seatOpen(s)) return no('seat'); finish(s, 'council', out); break;
    case 'acceptVoyage': if (!voyageOpen(s)) return no('voyage'); finish(s, 'vesuvius', out); break;
    case 'sealChronicle': if (!chronicleReady(s)) return no('chronicle'); finish(s, 'chronicler', out); break;
    case 'endDay': endDay(s, out); break;
  }
  if (!s.ending) advance(s, out);
  return out;
}

function openStand(s: SimState, paid: number, pledge: boolean, out: SimEvent[]) {
  s.cash -= paid;
  s.stands[s.at] = pledge ? { mode: 'fair', paid, pledge } : { mode: 'volume', paid };
  mark(s, 'helper');
  out.push({ t: 'stand', at: s.at, open: true, coin: -paid });
}
function finish(s: SimState, id: Ending, out: SimEvent[]) { s.ending = id; out.push({ t: 'ending', id }); }
function learn(s: SimState, id: InsightId, out: SimEvent[]) {
  if (!s.insights.includes(id)) { s.insights.push(id); out.push({ t: 'insight', id }); }
}
function gain(s: SimState, n: number, out: SimEvent[]) {
  const before = s.maryada;
  s.maryada = clampM(s.maryada + n);
  if (before < GOOD.gem.minMaryada && s.maryada >= GOOD.gem.minMaryada) learn(s, 'social_capital', out);
}
function book(s: SimState, g: GoodId, profit: number, out: SimEvent[]) {
  s.profit[g] += profit;
  if (profit > 0) {
    s.traded = true;
    s.soldCount++;
    learn(s, 'spatial_arbitrage', out);
  }
  if (GOODS.filter((k) => s.profit[k] > 0).length >= 3) learn(s, 'comparative_advantage', out);
}
function settleLoan(s: SimState, out: SimEvent[]) {
  const l = s.loan!;
  s.cash -= l.owed; s.loan = null;
  gain(s, Math.min(6, Math.floor((l.owed - l.principal) / C.trustPer)), out);
  out.push({ t: 'ok', what: 'repaid' });
}
function caught(s: SimState, out: SimEvent[]) {
  const fine = catchFine(s), ban = banishRisk(s);
  for (const g of GOODS) s.inv[g] = 0;
  s.maryada = clampM(s.maryada - 20); s.heat += 2;
  out.push({ t: 'caught', fine });
  if (s.cash < fine) liquidate(s, fine, out);
  s.cash = Math.max(0, s.cash - fine);
  if (roll(s) < ban) { finish(s, 'banished', out); return; }
  if (s.cash === 0 && !s.destitute) { s.destitute = true; out.push({ t: 'destitute' }); }
}
/** Cart goods go first, then the chest, the home, the stands and last the cart itself. */
function liquidate(s: SimState, need: number, out: SimEvent[]) {
  for (const store of [s.inv, s.chest]) for (const g of [...GOODS].sort((a, b) => GOOD[b].base - GOOD[a].base))
    while (store[g] > 0 && s.cash < need) { store[g]--; s.cash += Math.floor(GOOD[g].base * 0.7); }
  if (s.cash < need && s.home !== 'loft') { // the chest is empty by now
    const coin = HOMES[s.home].deposit;
    s.cash += coin; s.home = 'loft';
    out.push({ t: 'home', id: 'loft', coin });
  }
  for (const d of DISTRICT_IDS) if (s.stands[d] && s.cash < need) { s.cash += standValue(s, d); delete s.stands[d]; }
  while (s.cart > 0 && s.cash < need) { s.cash += Math.floor(CARTS[s.cart]!.price * 0.5); s.cart--; }
}
function makeContract(s: SimState): Contract | null {
  const destPool = DISTRICT_IDS.filter((d) => d !== s.at && !districtBlock(s, d));
  if (!destPool.length) return null;
  const pool = GOODS.filter((g) => s.maryada >= GOOD[g].minMaryada && (!GOOD[g].importOnly || !districtBlock(s, 'vitthala_bazaar')) && (g !== 'horse' || s.cart > 0));
  const good = pool[Math.floor(roll(s) * pool.length)] ?? 'pepper';
  const to = destPool[Math.floor(roll(s) * destPool.length)]!;
  const cart = CARTS[s.cart]!;
  const qty = good === 'horse' ? Math.max(1, cart.horses >> 1) : good === 'gem' ? Math.min(2, cart.gems)
    : Math.max(2, Math.floor((cart.cap * 0.5) / GOOD[good].weight));
  return { good, qty, to, byDay: s.day + 3, reward: Math.round(qty * GOOD[good].base * MULT[good][ix(to)]! * 1.15) };
}

function endDay(s: SimState, out: SimEvent[]) {
  // 1 hired worker settlement (variable revenue vs FIXED wages!)
  const payroll: WorkerReport[] = [];
  const curEra = era(s.day);
  const eraMod = curEra === 2 ? 1.12 : curEra === 3 ? 0.85 : 1.0;
  for (const wId of [...s.workers]) {
    const def = WORKER[wId];
    const rawRev = Math.round((def.revMin + roll(s) * (def.revMax - def.revMin)) * eraMod);
    const net = rawRev - def.dailyWage;
    s.cash += net;
    payroll.push({ worker: wId, revenue: rawRev, wage: def.dailyWage, net });
  }
  // ... and the bazaar stands, the same way: takings swing, dues do not
  const stands: StandReport[] = [];
  // a good address is noticed every night, so is a day of honest profit, and so is every fairly priced stand
  let goodwill = HOMES[s.home].maryada + (s.traded ? 1 : 0);
  for (const at of DISTRICT_IDS) {
    const own = s.stands[at];
    if (!own) continue;
    const { kind, dues } = STANDS[at];
    const take = standTake(at, own.mode, footfall(s.day, cityTier(s)), roll(s));
    const net = take - dues;
    s.cash += net;
    goodwill += PRICING[own.mode].maryada;
    stands.push({ at, take, dues, net });
    if (kind === 'rent' || net < 0) learn(s, 'fixed_overhead', out);
  }
  // Story Mode: the Raya's stipend covers tonight's wages, rent and any loan falling due, and leaves a little over
  let stipend = 0;
  if (isStory(s)) {
    const due = C.storyFloor + dailyCost(s) + payrollCost(s) + (s.loan && s.day >= s.loan.dueDay ? s.loan.owed : 0);
    stipend = Math.max(0, due - s.cash);
    s.cash += stipend;
  }
  // A slow day with no reserve for tomorrow's wages + rent: workers quit and Maryada drops!
  const slowDay = payroll.some((p) => p.net < 0);
  if (slowDay) learn(s, 'employer_risk', out);
  const walkout = s.workers.length > 0 && s.cash < dailyCost(s) + (slowDay ? payrollCost(s) : 0);
  if (walkout) {
    s.workers = [];
    s.maryada = clampM(s.maryada - 10);
    learn(s, 'liquidity_vs_solvency', out);
  }

  // 2 rent & upkeep costs
  const costs = dailyCost(s);
  if (s.cash < costs && netWorth(s) > 0) learn(s, 'liquidity_vs_solvency', out);
  s.cash -= costs;

  // 3 spoilage
  const spoiled: Partial<Record<GoodId, number>> = {};
  for (const g of GOODS) {
    let lost = 0;
    if (GOOD[g].spoil) for (let k = 0; k < s.inv[g]; k++) if (roll(s) < GOOD[g].spoil) lost++;
    if (lost) { s.inv[g] -= lost; spoiled[g] = lost; learn(s, 'carrying_cost', out); }
  }
  out.push({ t: 'dayEnded', costs, spoiled, payroll, stands, walkout, stipend });

  // 4 reputation & loan
  if (goodwill) gain(s, goodwill, out);
  if (s.loan) {
    if (s.day < s.loan.dueDay) s.loan.owed = Math.ceil(s.loan.owed * (1 + C.loanRate));
    if (s.day - s.loan.day >= 3) learn(s, 'leverage_spiral', out);
    if (s.day >= s.loan.dueDay) {
      if (s.cash >= s.loan.owed) settleLoan(s, out);
      else {
        liquidate(s, s.loan.owed, out);
        const short = s.cash < s.loan.owed;
        s.cash = short ? 0 : s.cash - s.loan.owed;
        s.loan = null; s.defaults++; s.maryada = clampM(s.maryada - 25);
        if (short) s.destitute = true;
        out.push({ t: 'defaulted' });
      }
    }
  }
  if (s.cash < 0) { liquidate(s, 0, out); if (s.cash < 0) { s.cash = 0; s.destitute = true; } }
  if (s.contract && s.day >= s.contract.byDay) { s.contract = null; if (!isStory(s)) s.maryada = clampM(s.maryada - 8); }
  if (s.destitute && s.cash + cargoValue(s) >= C.recoverAt) s.destitute = false;
  if (s.destitute) {
    for (const worker of s.workers.splice(0)) out.push({ t: 'fired', worker });
    s.stands = {};
    out.push({ t: 'destitute' });
  }
  if (s.day >= C.days) return finish(s, chronicleReady(s) ? 'chronicler' : 'chandragiri', out);

  s.day++; s.watches = C.watches; s.traded = false; s.deeds = []; s.bids = []; s.auction = null; s.tip = null;
  if (s.heat > 0 && s.day % 3 === 0) s.heat--;
  for (const g of GOODS) s.x[g] = s.x[g].map((v) => v * (1 - C.kappa) + gauss(s) * GOOD[g].sigma);
  if (s.rumour) {
    const { event, willHappen } = s.rumour;
    const e = EVENTS.find((k) => k.id === event)!;
    if (willHappen) {
      DISTRICT_IDS.forEach((d, i) => { if (e.at === 'all' || e.at.includes(d)) s.x[e.good][i]! += e.shock; });
      if (event === 'royal_preemption') learn(s, 'monopoly_preemption', out);
    } else learn(s, 'asymmetric_information', out);
    out.push({ t: 'news', event, happened: willHappen });
    s.rumour = null;
  }
  if (featureUnlocked(s, 'hire') && roll(s) < C.eventChance) {
    const pool = EVENTS.filter((e) => e.eras.includes(era(s.day)));
    s.rumour = { event: pool[Math.floor(roll(s) * pool.length)]!.id, willHappen: roll(s) < C.rumourTruth };
    out.push({ t: 'rumour', event: s.rumour.event });
  }
  if (s.day % 2 === 0 || !s.board) s.board = makeContract(s);
}
