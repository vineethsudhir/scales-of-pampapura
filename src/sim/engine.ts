import { C, CARTS, DEEDS, EVENTS, FEATURE, GATED_EDGES, GOALS, GOOD, GOODS, MULT, OPENS_AT, RING, WORKER } from './data.ts';
import type { DeedDef, DeedId, DistrictId, DistrictLock, Feature, GoodId, Stage, WorkerId } from './data.ts';

export type Ending = 'banished' | 'chandragiri' | 'vesuvius' | 'council';
export type InsightId =
  | 'time_for_money' | 'employer_risk'
  | 'spatial_arbitrage' | 'liquidity_vs_solvency' | 'leverage_spiral' | 'comparative_advantage'
  | 'monopoly_preemption' | 'carrying_cost' | 'asymmetric_information' | 'social_capital';
export interface Loan { day: number; principal: number; owed: number; dueDay: number }
export interface Contract { good: GoodId; qty: number; to: DistrictId; byDay: number; reward: number }
export interface WorkerReport { worker: WorkerId; revenue: number; wage: number; net: number }

/** Plain JSON. No classes, no functions, no Dates: save === JSON.stringify(state). */
export interface SimState {
  version: 3; rng: number; day: number; watches: number; at: DistrictId;
  stage: Stage; workedCount: number; boughtCount: number;
  /** sales booked at a profit */
  soldCount: number;
  /** monument deeds already done today */
  deeds: DeedId[];
  cash: number; maryada: number; heat: number; cart: number; gifts: number; defaults: number;
  destitute: boolean; traded: boolean;
  workers: WorkerId[];
  inv: Record<GoodId, number>; avgCost: Record<GoodId, number>; profit: Record<GoodId, number>;
  /** log-price deviation from structural price, [good][RING index] */
  x: Record<GoodId, number[]>;
  loan: Loan | null; contract: Contract | null; board: Contract | null;
  rumour: { event: string; willHappen: boolean } | null; // UI must never reveal willHappen
  insights: InsightId[]; ending: Ending | null;
}

export type Command =
  | { t: 'buy' | 'sell'; good: GoodId; qty: number }
  | { t: 'travel'; to: DistrictId; night?: boolean }
  | { t: 'work' }
  | { t: 'deed'; id: DeedId }
  | { t: 'hire' | 'fire'; worker: WorkerId }
  | { t: 'borrow'; amount: number }
  | { t: 'repay' | 'upgradeCart' | 'endow' | 'acceptContract' | 'deliverContract' | 'endDay' }
  | { t: 'porter' | 'nightRun' | 'acceptSeat' | 'acceptVoyage' };

export type SimEvent =
  | { t: 'refused'; reason: string }
  | { t: 'worked'; wage: number }
  | { t: 'hired' | 'fired'; worker: WorkerId }
  | { t: 'deed'; id: DeedId; coin: number; maryada: number }
  | { t: 'unlocked'; feature: Feature }
  | { t: 'stageUp'; stage: Stage }
  | { t: 'traded'; side: 'buy' | 'sell'; good: GoodId; qty: number; total: number; profit: number }
  | { t: 'moved'; to: DistrictId; toll: number } | { t: 'caught'; fine: number }
  | { t: 'dayEnded'; costs: number; spoiled: Partial<Record<GoodId, number>>; payroll: WorkerReport[]; walkout: boolean }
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
const ix = (d: DistrictId) => RING.indexOf(d);
const clampM = (v: number) => Math.max(0, Math.min(100, v));

export function createGame(seed: number): SimState {
  const s: SimState = {
    version: 3, rng: seed >>> 0, day: 1, watches: C.watches, at: 'hampi_bazaar',
    stage: 0, workedCount: 0, boughtCount: 0, soldCount: 0, deeds: [],
    cash: C.startCash, maryada: C.startMaryada, heat: 0, cart: 0, gifts: 0, defaults: 0,
    destitute: false, traded: false,
    workers: [],
    inv: perGood(() => 0), avgCost: perGood(() => 0), profit: perGood(() => 0), x: perGood(() => RING.map(() => 0)),
    loan: null,
    contract: null, board: null, rumour: null, insights: [], ending: null,
  };
  for (const g of GOODS) s.x[g] = s.x[g].map(() => gauss(s) * GOOD[g].sigma);
  s.board = makeContract(s);
  return s;
}

// ---------- read model (pure; UI calls these) ----------
export const era = (day: number) => (day < C.eraII ? 1 : day < C.eraIII ? 2 : 3);
function demand(s: SimState, g: GoodId, i: number): number {
  let m = 1;
  if (era(s.day) === 3) m *= g === 'gem' || g === 'horse' ? 1.1 : 0.92;
  if (s.day >= 18 && s.day <= 20 && i === 2) m *= 1.2; // Mahanavami at the Royal Centre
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
export const load = (s: SimState) => GOODS.reduce((a, g) => a + s.inv[g] * GOOD[g].weight, 0);
export const cargoValue = (s: SimState) => GOODS.reduce((a, g) => a + s.inv[g] * GOOD[g].base, 0);
export const netWorth = (s: SimState) =>
  Math.round(s.cash + cargoValue(s) * 0.9 + CARTS[s.cart]!.price * 0.5 - (s.loan?.owed ?? 0)
    + (s.workers.includes('stall_attendant') ? WORKER.stall_attendant.hireCost : 0)); // the hilltop pitch is yours
export const ringDistance = (a: DistrictId, b: DistrictId) => {
  const k = Math.abs(ix(a) - ix(b));
  return Math.min(k, RING.length - k);
};
export function isGated(a: DistrictId, b: DistrictId): boolean {
  const lo = Math.min(ix(a), ix(b));
  return Math.abs(ix(a) - ix(b)) === 1 && GATED_EDGES.includes(lo);
}
/** The only place that decides which districts are open. null = open. Sim, world, map and HUD all read it. */
export const districtBlock = (s: Pick<SimState, 'stage'>, d: DistrictId): DistrictLock | null =>
  s.stage >= OPENS_AT[d] ? null : GOALS[OPENS_AT[d] - 1]!.lock;
/** Portal i joins RING[i] and RING[i + 1]; its bar is down while either side is closed. */
export const portalBlock = (s: Pick<SimState, 'stage'>, i: number): DistrictLock | null =>
  districtBlock(s, RING[i]!) ?? districtBlock(s, RING[(i + 1) % RING.length]!);
export const tollDue = (s: SimState) => Math.ceil(C.tollFlat + cargoValue(s) * C.tollRate * (1 - s.maryada / 250));
/** The only place that decides which panels and buttons are open. */
export const featureUnlocked = (s: Pick<SimState, 'stage' | 'soldCount'>, f: Feature) =>
  s.stage >= FEATURE[f][0] && s.soldCount >= FEATURE[f][1];
export interface Goal { lock: DistrictLock; byDay: number; left: { id: 'worth' | 'worked' | 'bought' | 'sales'; have: number; need: number }[] }
/** What still stands between the trader and the next district. null once the whole valley is open. */
export function nextGoal(s: SimState): Goal | null {
  const g = GOALS[s.stage];
  if (!g) return null;
  const have = { worth: netWorth(s), worked: s.workedCount, bought: s.boughtCount, sales: s.soldCount };
  const left = (Object.entries(g.need) as [keyof typeof have, number][])
    .filter(([id, need]) => have[id] < need).map(([id, need]) => ({ id, have: have[id], need }));
  return { lock: g.lock, byDay: g.byDay, left };
}
export const creditLimit = (s: SimState) =>
  !featureUnlocked(s, 'credit') || s.loan || s.defaults >= 2 ? 0 : Math.floor(Math.max(100, netWorth(s)) * (0.5 + s.maryada / 100));
export const endowCost = (s: SimState) => 50 * 2 ** s.gifts;
export const payrollCost = (s: SimState) => s.workers.reduce((a, w) => a + WORKER[w].dailyWage, 0);
export const dailyCost = (s: SimState) => C.living + CARTS[s.cart]!.upkeep + s.inv.horse * C.horseFeed;
export const workWage = (s: SimState) =>
  (s.at === 'pan_supari' || s.at === 'vitthala_bazaar' ? C.workWage + 4 : C.workWage) + CARTS[s.cart]!.workBonus;

export const visibleGoods = (s: SimState): readonly GoodId[] => GOODS.filter((g) => s.stage >= GOOD[g].stage);

export function buyBlock(s: SimState, g: GoodId): string | null {
  const c = CARTS[s.cart]!;
  if (s.stage < GOOD[g].stage) return 'stage_locked';
  if (GOOD[g].importOnly && s.at !== 'vitthala_bazaar') return 'vitthala_only';
  if (s.maryada < GOOD[g].minMaryada) return 'licence';
  if (s.cash < buyPrice(s, g)) return 'cash';
  if (g === 'horse' ? s.inv.horse >= c.horses : g === 'gem' ? s.inv.gem >= c.gems : load(s) + GOOD[g].weight > c.cap) return 'capacity';
  return null;
}

export function hireBlock(s: SimState, w: WorkerId): string | null {
  const def = WORKER[w];
  if (s.stage < def.minStage) return 'stage_locked';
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

const clean = (s: SimState) => !s.loan && s.heat === 0;
export const seatOpen = (s: SimState) =>
  s.day === C.courtDay && s.at === 'pan_supari' && clean(s) && s.maryada >= C.seatMaryada && netWorth(s) >= C.seatWorth;
export const voyageOpen = (s: SimState) =>
  s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at === 'vitthala_bazaar' && !s.loan &&
  s.maryada >= C.voyageMaryada && netWorth(s) >= C.voyageWorth;

/** At most one stage per command, so districts always open one at a time. */
function advance(s: SimState, soldBefore: number, out: SimEvent[]) {
  if (s.soldCount > soldBefore) for (const f of Object.keys(FEATURE) as Feature[])
    if (FEATURE[f][1] === s.soldCount && featureUnlocked(s, f)) out.push({ t: 'unlocked', feature: f });
  const goal = nextGoal(s);
  if (!goal || (goal.left.length > 0 && s.day < goal.byDay)) return;
  s.stage = (s.stage + 1) as Stage;
  out.push({ t: 'stageUp', stage: s.stage });
}

// ---------- the only write path ----------
export function dispatch(s: SimState, c: Command): SimEvent[] {
  const out: SimEvent[] = [];
  const no = (reason: string) => (out.push({ t: 'refused', reason }), out);
  if (s.ending) return no('ended');
  if (s.destitute && !['porter', 'nightRun', 'endDay', 'fire'].includes(c.t)) return no('destitute');
  const i = ix(s.at);
  const soldBefore = s.soldCount;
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
    case 'deed': {
      const blk = deedBlock(s, c.id);
      if (blk) return no(blk);
      const d: DeedDef = DEEDS[c.id];
      const before = s.maryada;
      s.cash += d.coin; s.watches -= d.watches; s.workedCount += d.watches; s.deeds.push(c.id);
      gain(s, d.maryada, out);
      out.push({ t: 'deed', id: c.id, coin: d.coin, maryada: s.maryada - before });
      break;
    }
    case 'hire': {
      const blk = hireBlock(s, c.worker);
      if (blk) return no(blk);
      s.cash -= WORKER[c.worker].hireCost;
      s.workers.push(c.worker);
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
    case 'buy': {
      let n = 0, total = 0;
      for (; n < c.qty && !buyBlock(s, c.good); n++) {
        const p = buyPrice(s, c.good);
        s.cash -= p; total += p;
        s.avgCost[c.good] = (s.avgCost[c.good] * s.inv[c.good] + p) / (s.inv[c.good] + 1);
        s.inv[c.good]++; s.x[c.good][i]! += GOOD[c.good].impact;
      }
      if (!n) return no(buyBlock(s, c.good) ?? 'qty');
      s.boughtCount++;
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
      if (ringDistance(s.at, c.to) !== 1) return no('not_adjacent');
      if (s.watches < 1) return no('no_watches');
      let toll = 0;
      if (isGated(s.at, c.to)) {
        if (c.night) {
          if (roll(s) < Math.min(0.8, 0.3 + 0.12 * s.heat)) { caught(s, out); if (s.ending) return out; } else s.heat++;
        } else {
          toll = tollDue(s);
          if (s.cash < toll) { if (netWorth(s) > 0) learn(s, 'liquidity_vs_solvency', out); return no('toll'); }
          s.cash -= toll;
        }
      }
      s.watches--; s.at = c.to;
      out.push({ t: 'moved', to: c.to, toll });
      break;
    }
    case 'borrow': {
      if (!featureUnlocked(s, 'credit')) return no('stage_locked');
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
      if (!featureUnlocked(s, 'cart')) return no('stage_locked');
      const next = CARTS[s.cart + 1];
      if (!next) return no('max');
      if (s.cash < next.price) return no('cash');
      s.cash -= next.price; s.cart++; out.push({ t: 'ok', what: next.id });
      break;
    }
    case 'endow': {
      if (!featureUnlocked(s, 'endow')) return no('stage_locked');
      const cost = endowCost(s);
      if (s.cash < cost) return no('cash');
      s.cash -= cost; s.gifts++; gain(s, 6, out); out.push({ t: 'ok', what: 'endowed' });
      break;
    }
    case 'acceptContract':
      if (!featureUnlocked(s, 'contracts')) return no('stage_locked');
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
    case 'nightRun':
      if (!s.destitute || s.watches < 1) return no('nightRun');
      s.watches = 0;
      if (roll(s) < Math.min(0.8, 0.45 + 0.12 * s.heat)) finish(s, 'banished', out);
      else { s.heat += 2; s.cash += C.nightPay; s.destitute = false; out.push({ t: 'ok', what: 'nightRun' }); }
      break;
    case 'acceptSeat': if (!seatOpen(s)) return no('seat'); finish(s, 'council', out); break;
    case 'acceptVoyage': if (!voyageOpen(s)) return no('voyage'); finish(s, 'vesuvius', out); break;
    case 'endDay': endDay(s, out); break;
  }
  if (!s.ending) advance(s, soldBefore, out);
  return out;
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
  const fine = Math.max(60, Math.ceil(cargoValue(s) * 0.5));
  for (const g of GOODS) s.inv[g] = 0;
  s.maryada = clampM(s.maryada - 20); s.heat += 2;
  out.push({ t: 'caught', fine });
  if (s.cash < fine) finish(s, 'banished', out); else s.cash -= fine;
}
function liquidate(s: SimState, need: number) {
  for (const g of [...GOODS].sort((a, b) => GOOD[b].base - GOOD[a].base))
    while (s.inv[g] > 0 && s.cash < need) { s.inv[g]--; s.cash += Math.floor(GOOD[g].base * 0.7); }
  while (s.cart > 0 && s.cash < need) { s.cash += Math.floor(CARTS[s.cart]!.price * 0.5); s.cart--; }
}
function makeContract(s: SimState): Contract {
  const pool = GOODS.filter((g) => s.maryada >= GOOD[g].minMaryada && (!GOOD[g].importOnly || s.stage >= 3) && (g !== 'horse' || s.cart > 0));
  const good = pool[Math.floor(roll(s) * pool.length)] ?? 'pepper';
  const destPool = RING.filter((d) => d !== s.at && (s.stage >= 3 || d !== 'vitthala_bazaar'));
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
    const steady = def.revMin === def.revMax;
    const rawRev = steady ? def.revMin : Math.round((def.revMin + roll(s) * (def.revMax - def.revMin)) * eraMod);
    const net = rawRev - def.dailyWage;
    s.cash += net;
    payroll.push({ worker: wId, revenue: rawRev, wage: def.dailyWage, net });
  }
  // A slow day with no reserve for tomorrow's wages + living: workers quit and Maryada drops!
  const slowDay = payroll.some((p) => p.net < 0);
  if (slowDay) learn(s, 'employer_risk', out);
  const quitters = s.workers.filter((w) => WORKER[w].dailyWage > 0);
  const walkout = quitters.length > 0 && s.cash < dailyCost(s) + (slowDay ? payrollCost(s) : 0);
  if (walkout) {
    s.workers = s.workers.filter((w) => !quitters.includes(w));
    s.maryada = clampM(s.maryada - 10);
    learn(s, 'liquidity_vs_solvency', out);
  }

  // 2 living & upkeep costs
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
  out.push({ t: 'dayEnded', costs, spoiled, payroll, walkout });

  // 4 reputation & loan. A day of honest profit, or of garlands for the pilgrims, is remembered.
  if (s.traded || s.workers.includes('stall_attendant')) gain(s, 1, out);
  if (s.loan) {
    if (s.day < s.loan.dueDay) s.loan.owed = Math.ceil(s.loan.owed * (1 + C.loanRate));
    if (s.day - s.loan.day >= 3) learn(s, 'leverage_spiral', out);
    if (s.day >= s.loan.dueDay) {
      if (s.cash >= s.loan.owed) settleLoan(s, out);
      else {
        liquidate(s, s.loan.owed);
        const short = s.cash < s.loan.owed;
        s.cash = short ? 0 : s.cash - s.loan.owed;
        s.loan = null; s.defaults++; s.maryada = clampM(s.maryada - 25);
        if (short) s.destitute = true;
        out.push({ t: 'defaulted' });
      }
    }
  }
  if (s.cash < 0) { liquidate(s, 0); if (s.cash < 0) { s.cash = 0; s.destitute = true; } }
  if (s.contract && s.day >= s.contract.byDay) { s.contract = null; s.maryada = clampM(s.maryada - 8); }
  if (s.destitute && s.cash + cargoValue(s) >= C.recoverAt) s.destitute = false;
  if (s.destitute) {
    for (const worker of s.workers.splice(0)) out.push({ t: 'fired', worker });
    out.push({ t: 'destitute' });
  }
  if (s.day >= C.days) return finish(s, 'chandragiri', out);

  s.day++; s.watches = C.watches; s.traded = false; s.deeds = [];
  if (s.heat > 0 && s.day % 3 === 0) s.heat--;
  for (const g of GOODS) s.x[g] = s.x[g].map((v) => v * (1 - C.kappa) + gauss(s) * GOOD[g].sigma);
  if (s.rumour) {
    const { event, willHappen } = s.rumour;
    const e = EVENTS.find((k) => k.id === event)!;
    if (willHappen) {
      RING.forEach((d, i) => { if (e.at === 'all' || e.at.includes(d)) s.x[e.good][i]! += e.shock; });
      if (event === 'royal_preemption') learn(s, 'monopoly_preemption', out);
    } else learn(s, 'asymmetric_information', out);
    out.push({ t: 'news', event, happened: willHappen });
    s.rumour = null;
  }
  if (s.stage >= 2 && roll(s) < C.eventChance) {
    const pool = EVENTS.filter((e) => e.eras.includes(era(s.day)));
    s.rumour = { event: pool[Math.floor(roll(s) * pool.length)]!.id, willHappen: roll(s) < C.rumourTruth };
    out.push({ t: 'rumour', event: s.rumour.event });
  }
  if (s.day % 2 === 0 || !s.board) s.board = makeContract(s);
}
