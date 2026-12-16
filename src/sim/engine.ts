import { C, CARTS, EVENTS, GATED_EDGES, GOOD, GOODS, MULT, RING, WORKER } from './data.ts';
import type { DistrictId, GoodId, WorkerId } from './data.ts';

export type Ending = 'banished' | 'chandragiri' | 'vesuvius' | 'council';
export type InsightId =
  | 'time_for_money' | 'employer_risk'
  | 'spatial_arbitrage' | 'liquidity_vs_solvency' | 'leverage_spiral' | 'comparative_advantage'
  | 'monopoly_preemption' | 'carrying_cost' | 'asymmetric_information' | 'social_capital';
export interface Loan { day: number; principal: number; owed: number; dueDay: number }
export interface Contract { good: GoodId; qty: number; to: DistrictId; byDay: number; reward: number }
export interface WorkerReport { worker: WorkerId; revenue: number; wage: number; net: number }

/**
 * Progressive onboarding stages so new players never feel overwhelmed:
 * - stage 0: Hampi Bazaar ONLY — learn labour (trade time for money) + starter local trade (Betel & Pepper).
 * - stage 1: Internal Local Bazaars + Hiring NPC Workers unlocked (learn spatial arbitrage & employer payroll risk).
 * - stage 2: Credit (Hundi loans) + Vitthala International Bazaar (behind Sunka Toll Gates) unlocked!
 */
export type OnboardingStage = 0 | 1 | 2;

/** Plain JSON. No classes, no functions, no Dates: save === JSON.stringify(state). */
export interface SimState {
  version: 2; rng: number; day: number; watches: number; at: DistrictId;
  stage: OnboardingStage; workedCount: number; boughtCount: number;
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
  | { t: 'hire' | 'fire'; worker: WorkerId }
  | { t: 'borrow'; amount: number }
  | { t: 'repay' | 'upgradeCart' | 'endow' | 'acceptContract' | 'deliverContract' | 'endDay' }
  | { t: 'porter' | 'nightRun' | 'acceptSeat' | 'acceptVoyage' };

export type SimEvent =
  | { t: 'refused'; reason: string }
  | { t: 'worked'; wage: number }
  | { t: 'hired' | 'fired'; worker: WorkerId }
  | { t: 'stageUp'; stage: OnboardingStage }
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
    version: 2, rng: seed >>> 0, day: 1, watches: C.watches, at: 'hampi_bazaar',
    stage: 0, workedCount: 0, boughtCount: 0,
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
  Math.round(s.cash + cargoValue(s) * 0.9 + CARTS[s.cart]!.price * 0.5 - (s.loan?.owed ?? 0));
export const ringDistance = (a: DistrictId, b: DistrictId) => {
  const k = Math.abs(ix(a) - ix(b));
  return Math.min(k, RING.length - k);
};
export function isGated(a: DistrictId, b: DistrictId): boolean {
  const lo = Math.min(ix(a), ix(b));
  return Math.abs(ix(a) - ix(b)) === 1 && GATED_EDGES.includes(lo);
}
export const tollDue = (s: SimState) => Math.ceil(C.tollFlat + cargoValue(s) * C.tollRate * (1 - s.maryada / 250));
export const creditUnlocked = (s: SimState) => s.stage >= 2;
export const creditLimit = (s: SimState) =>
  !creditUnlocked(s) || s.loan || s.defaults >= 2 ? 0 : Math.floor(Math.max(100, netWorth(s)) * (0.5 + s.maryada / 100));
export const endowCost = (s: SimState) => 50 * 2 ** s.gifts;
export const payrollCost = (s: SimState) => s.workers.reduce((a, w) => a + WORKER[w].dailyWage, 0);
export const dailyCost = (s: SimState) => C.living + CARTS[s.cart]!.upkeep + s.inv.horse * C.horseFeed;
export const workWage = (s: SimState) => (s.at === 'pan_supari' || s.at === 'vitthala_bazaar' ? C.workWage + 4 : C.workWage);

export function visibleGoods(s: SimState): readonly GoodId[] {
  if (s.stage === 0) return ['betel', 'pepper'];
  if (s.stage === 1) return ['betel', 'pepper', 'textile', 'gem'];
  return GOODS;
}

export function buyBlock(s: SimState, g: GoodId): string | null {
  const c = CARTS[s.cart]!;
  if (s.stage === 0 && g !== 'betel' && g !== 'pepper') return 'stage_locked';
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

const clean = (s: SimState) => !s.loan && s.heat === 0;
export const seatOpen = (s: SimState) =>
  s.day === C.courtDay && s.at === 'pan_supari' && clean(s) && s.maryada >= C.seatMaryada && netWorth(s) >= C.seatWorth;
export const voyageOpen = (s: SimState) =>
  s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at === 'vitthala_bazaar' && !s.loan &&
  s.maryada >= C.voyageMaryada && netWorth(s) >= C.voyageWorth;

function checkStageAdvance(s: SimState, out: SimEvent[]) {
  if (s.stage === 0 && s.workedCount >= 1 && s.boughtCount >= 1) {
    s.stage = 1;
    out.push({ t: 'stageUp', stage: 1 });
  }
  if (s.stage === 1 && (s.insights.includes('spatial_arbitrage') && (s.workers.length >= 1 || s.day >= 3 || netWorth(s) >= 130))) {
    s.stage = 2;
    out.push({ t: 'stageUp', stage: 2 });
  }
}

// ---------- the only write path ----------
export function dispatch(s: SimState, c: Command): SimEvent[] {
  const out: SimEvent[] = [];
  const no = (reason: string) => (out.push({ t: 'refused', reason }), out);
  if (s.ending) return no('ended');
  if (s.destitute && !['porter', 'nightRun', 'endDay', 'fire'].includes(c.t)) return no('destitute');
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
      checkStageAdvance(s, out);
      break;
    }
    case 'hire': {
      const blk = hireBlock(s, c.worker);
      if (blk) return no(blk);
      s.cash -= WORKER[c.worker].hireCost;
      s.workers.push(c.worker);
      out.push({ t: 'hired', worker: c.worker });
      checkStageAdvance(s, out);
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
      checkStageAdvance(s, out);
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
      checkStageAdvance(s, out);
      break;
    }
    case 'travel': {
      if (s.stage === 0) return no('tutorial_hampi_only');
      if (c.to === 'vitthala_bazaar' && s.stage < 2) return no('vitthala_locked');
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
      if (!creditUnlocked(s)) return no('learn_first');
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
      const next = CARTS[s.cart + 1];
      if (!next) return no('max');
      if (s.cash < next.price) return no('cash');
      s.cash -= next.price; s.cart++; out.push({ t: 'ok', what: next.id });
      break;
    }
    case 'endow': {
      const cost = endowCost(s);
      if (s.cash < cost) return no('cash');
      s.cash -= cost; s.gifts++; gain(s, 6, out); out.push({ t: 'ok', what: 'endowed' });
      break;
    }
    case 'acceptContract':
      if (s.stage < 1) return no('tutorial_hampi_only');
      if (!s.board || s.contract) return no('contract');
      s.contract = s.board; s.board = null; out.push({ t: 'ok', what: 'contract' });
      break;
    case 'deliverContract': {
      const k = s.contract;
      if (!k || k.to !== s.at || s.inv[k.good] < k.qty) return no('contract');
      s.inv[k.good] -= k.qty; s.cash += k.reward; s.contract = null;
      book(s, k.good, Math.round(k.reward - k.qty * s.avgCost[k.good]), out);
      gain(s, 5, out); out.push({ t: 'ok', what: 'delivered' });
      checkStageAdvance(s, out);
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
  if (profit > 0) { s.traded = true; learn(s, 'spatial_arbitrage', out); }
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
  const pool = GOODS.filter((g) => s.maryada >= GOOD[g].minMaryada && (!GOOD[g].importOnly || s.stage >= 2) && (g !== 'horse' || s.cart > 0));
  const good = pool[Math.floor(roll(s) * pool.length)] ?? 'pepper';
  const destPool = RING.filter((d) => d !== s.at && (s.stage >= 2 || d !== 'vitthala_bazaar'));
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
  // A slow day with no reserve for tomorrow's wages + living: workers quit and Maryada drops!
  const slowDay = payroll.some((p) => p.net < 0);
  if (slowDay) learn(s, 'employer_risk', out);
  const walkout = s.workers.length > 0 && s.cash < dailyCost(s) + (slowDay ? payrollCost(s) : 0);
  if (walkout) {
    s.workers = [];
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

  // 4 reputation & loan
  if (s.traded) gain(s, 1, out);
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

  s.day++; s.watches = C.watches; s.traded = false;
  // Soft safety rail so no player stays stuck in Stage 0/1 forever
  if (s.stage === 0 && s.day >= 3) { s.stage = 1; out.push({ t: 'stageUp', stage: 1 }); }
  if (s.stage === 1 && s.day >= 6) { s.stage = 2; out.push({ t: 'stageUp', stage: 2 }); }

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
  if (s.stage >= 1 && roll(s) < C.eventChance) {
    const pool = EVENTS.filter((e) => e.eras.includes(era(s.day)));
    s.rumour = { event: pool[Math.floor(roll(s) * pool.length)]!.id, willHappen: roll(s) < C.rumourTruth };
    out.push({ t: 'rumour', event: s.rumour.event });
  }
  if (s.day % 2 === 0 || !s.board) s.board = makeContract(s);
}
