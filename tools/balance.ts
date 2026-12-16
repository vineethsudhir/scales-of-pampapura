// Balance harness: plays thousands of full runs per skill profile. Run with: npm run balance
import * as E from '../src/sim/engine.ts';
import { GOODS, GOOD, MULT, RING, CARTS, C } from '../src/sim/data.ts';
import type { GoodId, DistrictId } from '../src/sim/data.ts';
interface Prof {
  skill: number;
  info: number;
  loan: number;
  rep: boolean;
  cart: boolean;
  size: number;
  night: number;
  desp: number;
  con: boolean;
  passive?: boolean;
}
const B = { loan: 0, rep: false, cart: true, size: 0.7, night: 0, desp: 0.25, con: false };
const P: Record<string, Prof> = {
  idle: { ...B, skill: 0, info: 1, passive: true },
  random: { ...B, skill: 0, info: 1 },
  novice: { ...B, skill: 0.35, info: 0.25, con: true },
  casual: { ...B, skill: 0.65, info: 0.15, loan: 0.15, rep: true, size: 0.85, con: true },
  good: { ...B, skill: 0.9, info: 0.08, loan: 0.4, rep: true, size: 1, con: true },
  expert: { ...B, skill: 1, info: 0, loan: 1, rep: true, size: 1, con: true },
  gambler: { ...B, skill: 0.1, info: 0.5, loan: 1, cart: false, size: 1, night: 0.8, desp: 0.8 },
};
const next = (a: DistrictId, b: DistrictId) => {
  const i = RING.indexOf(a),
    f = (RING.indexOf(b) - i + 6) % 6;
  return RING[(i + (f <= 3 ? 1 : 5)) % 6]!;
};
let ins: Record<string, number> = {};
function run(seed: number, p: Prof) {
  const s = E.createGame(seed);
  const r = { rng: seed * 7 + 13 } as E.SimState;
  const R = () => E.roll(r);
  let w20 = 0,
    desp = 0;
  const D = (c: E.Command) => E.dispatch(s, c);
  const ok = (c: E.Command) => D(c)[0]?.t !== 'refused';
  while (!s.ending) {
    if (s.destitute) {
      desp = 1;
      D({ t: R() < p.desp ? 'nightRun' : 'porter' });
      if (!s.ending) D({ t: 'endDay' });
      continue;
    }
    if (p.passive) {
      D({ t: 'endDay' });
      continue;
    }
    if (s.stage === 0) {
      if (s.workedCount === 0) D({ t: 'work' });
      if (s.boughtCount === 0) D({ t: 'buy', good: 'pepper', qty: 1 });
    }
    if (s.stage === 1 && s.workers.length === 0 && p.skill >= 0.6 && s.cash >= 60) {
      D({ t: 'hire', worker: 'porter' });
    }
    const base = (g: GoodId, d: DistrictId) => GOOD[g].base * MULT[g][RING.indexOf(d)]!;
    const est = (g: GoodId, d: DistrictId) =>
      p.info < 0.2
        ? base(g, d) * Math.exp(E.midPrice(s, g, d) / base(g, d) - 1 + (R() - 0.5) * 2 * p.info)
        : base(g, d) * Math.exp((R() - 0.5) * 2 * p.info);
    const go = (to: DistrictId) => {
      while (s.at !== to && s.watches > 0 && !s.ending)
        if (!ok({ t: 'travel', to: next(s.at, to), night: R() < p.night })) {
          const g = GOODS.find((g) => s.inv[g]);
          if (!g || s.ending) break;
          D({ t: 'sell', good: g, qty: s.inv[g] });
          if (E.tollDue(s) > s.cash) break;
        }
    };
    let guard = 0;
    while (s.watches > 0 && !s.ending && guard++ < 8) {
      D({ t: 'deliverContract' });
      for (const g of GOODS)
        if (s.inv[g] && s.contract?.good !== g) {
          const be = Math.max(...RING.filter((d) => E.ringDistance(s.at, d) <= 2 && d !== s.at).map((d) => est(g, d) * 0.9));
          while (s.inv[g] > 0 && (E.sellPrice(s, g) >= be * 0.97 || (R() > p.skill && R() < 0.5))) D({ t: 'sell', good: g, qty: 1 });
        }
      if (s.loan && s.cash > s.loan.owed * 1.6) D({ t: 'repay' });
      const nx = CARTS[s.cart + 1];
      if (p.cart && nx && s.cash > nx.price * 2) D({ t: 'upgradeCart' });
      if (p.rep && s.maryada < C.seatMaryada && s.day > 3 && s.cash > E.endowCost(s) * 8) D({ t: 'endow' });
      if (p.loan && !s.loan && s.day < 18 && R() < p.loan * (p.rep ? 0.5 : 1)) D({ t: 'borrow', amount: E.creditLimit(s) * (p.rep ? 0.6 : 1) });
      if (E.seatOpen(s)) {
        w20 = E.netWorth(s);
        if (p.rep) {
          D({ t: 'acceptSeat' });
          break;
        }
      }
      if (E.voyageOpen(s)) {
        D({ t: 'acceptVoyage' });
        break;
      }
      const b = s.board;
      if (
        p.con &&
        b &&
        !s.contract &&
        b.to !== s.at &&
        b.reward > E.buyPrice(s, b.good) * b.qty * 1.12 &&
        s.cash > E.buyPrice(s, b.good) * b.qty * 1.15 &&
        E.ringDistance(s.at, b.to) <= s.watches
      ) {
        D({ t: 'acceptContract' });
        D({ t: 'buy', good: b.good, qty: b.qty - s.inv[b.good] });
        go(b.to);
        continue;
      }
      let plans: { g: GoodId | null; d: DistrictId; v: number; n: number }[] = [];
      for (const d of RING)
        if (d !== s.at) {
          const k = E.ringDistance(s.at, d);
          for (const g of GOODS) {
            if (E.buyBlock(s, g) === 'vitthala_only' || s.maryada < GOOD[g].minMaryada) continue;
            const bp = E.buyPrice(s, g),
              sp = est(g, d) * 0.96;
            const c = CARTS[s.cart]!;
            let n = Math.floor((s.cash * 0.92 * p.size) / bp);
            n = Math.min(
              n,
              g === 'horse' ? c.horses - s.inv.horse : g === 'gem' ? c.gems - s.inv.gem : Math.floor((c.cap - E.load(s)) / GOOD[g].weight),
              Math.max(0, Math.floor(Math.log(sp / bp) / (2 * GOOD[g].impact))),
            );
            if (!p.skill) n = Math.floor((s.cash * 0.7) / bp);
            plans.push({
              g,
              d,
              v:
                (n * (sp * (1 - (n * GOOD[g].impact) / 2) - bp * (1 + (n * GOOD[g].impact) / 2)) -
                  k * GOOD[g].base * n * 0.02 -
                  GOOD[g].spoil * (k / 3) * n * bp) /
                k,
              n,
            });
          }
          plans.push({ g: null, d, v: GOODS.reduce((a, g) => a + s.inv[g] * (est(g, d) - E.sellPrice(s, g)), 0) / k - 1, n: 0 });
        }
      plans.sort((a, b) => b.v - a.v);
      let pl = R() < p.skill ? plans[0]! : plans[Math.floor(R() * plans.length)]!;
      if (p.rep && s.day === C.courtDay && s.at !== 'pan_supari' && E.netWorth(s) > C.seatWorth) pl = { g: null, d: 'pan_supari', v: 0, n: 0 };
      if (s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at !== 'vitthala_bazaar' && E.netWorth(s) > C.voyageWorth) {
        D({ t: 'repay' });
        pl = { g: null, d: 'vitthala_bazaar', v: 0, n: 0 };
      }
      if (pl.g && pl.n > 0) D({ t: 'buy', good: pl.g, qty: pl.n });
      if (p.skill > 0.6 && s.cash > 50)
        for (const x of plans.slice(1, 8))
          if (x.d === pl.d && x.g && x.g !== pl.g && x.v > 0)
            D({ t: 'buy', good: x.g, qty: Math.min(x.n, Math.floor((s.cash * 0.8) / E.buyPrice(s, x.g))) });
      go(pl.d);
    }
    if (s.ending) break;
    if (s.loan && s.day >= s.loan.dueDay - 1) D({ t: 'repay' });
    if (s.day === 20) w20 = E.netWorth(s);
    D({ t: 'endDay' });
  }
  for (const i of s.insights) ins[i] = (ins[i] ?? 0) + 1;
  return { e: s.ending!, w20, m: s.maryada, desp, ins: s.insights.length };
}
const N = 2000,
  q = (a: number[], p: number) => a.sort((x, y) => x - y)[Math.floor(a.length * p)] ?? 0;
const show = (k: string, p: Prof) => {
  ins = {};
  const rs = Array.from({ length: N }, (_, i) => run(i + 1, p));
  const c = (e: string) => ((rs.filter((r) => r.e === e).length / N) * 100).toFixed(0).padStart(4);
  console.log(
    k.padEnd(9),
    'ban',
    c('banished'),
    'chan',
    c('chandragiri'),
    'ves',
    c('vesuvius'),
    'cou',
    c('council'),
    '| w20',
    [0.25, 0.5, 0.75]
      .map((x) =>
        q(
          rs.map((r) => r.w20),
          x,
        ),
      )
      .join('/'),
    'desp',
    ((rs.filter((r) => r.desp).length / N) * 100).toFixed(0),
    'mary',
    q(
      rs.map((r) => r.m),
      0.5,
    ),
    'ins',
    q(
      rs.map((r) => r.ins),
      0.5,
    ),
  );
  return ins;
};
for (const [k, p] of Object.entries(P)) {
  const i = show(k, p);
  if (k === 'casual') console.log(JSON.stringify(i));
}
for (const [n, o] of Object.entries({
  noloan: { loan: 0 },
  norep: { rep: false },
  nocart: { cart: false },
  nocontract: { con: false },
  noisy: { info: 0.3 },
}))
  show(n, { ...P.good!, ...o });
let bad = 0,
  tot = 0;
for (let seed = 1; seed < 400; seed++)
  for (const d of RING)
    for (const g of GOODS)
      for (const n of [1, 5, 40]) {
        const s = E.createGame(seed);
        s.cash = 1e6;
        s.maryada = 100;
        s.cart = 2;
        s.at = d;
        if (E.dispatch(s, { t: 'buy', good: g, qty: n })[0]?.t === 'refused') continue;
        E.dispatch(s, { t: 'sell', good: g, qty: n });
        tot++;
        if (s.cash >= 1e6) bad++;
      }
console.log('roundtrips', tot, 'profitable', bad);
const a = E.createGame(9),
  b = E.createGame(9);
for (let i = 0; i < 27; i++) {
  E.dispatch(a, { t: 'endDay' });
  E.dispatch(b, { t: 'endDay' });
}
console.log('determinism', JSON.stringify(a) === JSON.stringify(b));
