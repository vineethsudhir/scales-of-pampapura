// Balance harness: plays thousands of full runs per skill profile. Run with: npm run balance
import * as E from '../src/sim/engine.ts';
import { GOODS, GOOD, HOME_LADDER, HOMES, MULT, DISTRICT_IDS, CARTS, C, CHOICES, DEEDS, OPENS_AT, STANDS } from '../src/sim/data.ts';
import type { DeedId, GoodId, DistrictId, Path, Pricing } from '../src/sim/data.ts';
import { guideGoal } from '../src/world/guide.ts';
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
  /** which side it takes at each crossroads; random when absent */
  path?: Path;
}
const B = { loan: 0, rep: false, cart: true, size: 0.7, night: 0, desp: 0.25, con: false };
const P: Record<string, Prof> = {
  idle: { ...B, skill: 0, info: 1, passive: true },
  random: { ...B, skill: 0, info: 1 },
  novice: { ...B, skill: 0.35, info: 0.25, con: true },
  casual: { ...B, skill: 0.65, info: 0.15, loan: 0.15, rep: true, size: 0.85, con: true, path: 'voyage' },
  good: { ...B, skill: 0.9, info: 0.08, loan: 0.4, rep: true, size: 1, con: true, path: 'council' },
  expert: { ...B, skill: 1, info: 0, loan: 1, rep: true, size: 1, con: true, path: 'council' },
  gambler: { ...B, skill: 0.1, info: 0.5, loan: 1, cart: false, size: 1, night: 0.8, desp: 0.8, path: 'shadow' },
};
const { route } = E;
const OPENINGS = [OPENS_AT.krishna_bazaar, OPENS_AT.pan_supari, OPENS_AT.kamalapura, OPENS_AT.vitthala_bazaar, OPENS_AT.anegundi];
/** Takes the side it leans to, if it can pay. */
const choose = (s: E.SimState, roll: number, path?: Path) => {
  const ids = E.openChoices(s).filter((id) => s.cash + CHOICES[id].coin >= 0);
  const id = ids.find((k) => CHOICES[k].path === path) ?? ids[Math.floor(roll * ids.length)];
  return id ? E.dispatch(s, { t: 'choose', id }) : [];
};
/** Bids for the stand in this district: careful with cash, and never near what the stand is still worth. */
function bidForStand(s: E.SimState, p: Prof, D: (c: E.Command) => void) {
  const { kind, price } = STANDS[s.at];
  if (E.standBlock(s, price)) return;
  if (kind === 'rent') { if (s.cash >= price + 60) D({ t: 'rentStand' }); return; }
  if (p.skill < 0.6 || s.cash < price * 3 || E.standWorth(s, s.at) < price * 1.5) return;
  if (kind === 'tender') return D({ t: 'tender', bid: 1, pledge: p.rep && s.maryada < C.seatMaryada });
  D({ t: 'openAuction' });
  while (s.auction) {
    const bid = s.auction.high + E.auctionStep(s.at);
    D({ t: bid <= E.standWorth(s, s.at) * 0.75 && s.cash >= bid * 2 ? 'raise' : 'walkAway' });
  }
}
/** Climbs the housing ladder when it passes the door: once the deposit is small change, for the chest or the name it brings. */
function moveHome(s: E.SimState, p: Prof, D: (c: E.Command) => void) {
  const id = HOME_LADDER.filter((k) => HOMES[k].at === s.at && !E.homeBlock(s, k)).at(-1);
  if (!id || p.skill < 0.35 || HOMES[id].rent <= HOMES[s.home].rent) return;
  const wanted = p.rep && s.maryada < C.seatMaryada; // a good address is worth most while a name is still wanted
  if (s.cash >= HOMES[id].deposit * (wanted ? 2.5 : 8) + 60) D({ t: 'rentHome', id });
}
/** Keeps betel out of the night air, and hides the cart's most precious goods, where there is a chest at hand. */
function useChest(s: E.SimState, p: Prof, D: (c: E.Command) => void, store: boolean) {
  if (p.skill < 0.6 || E.chestBlock(s)) return;
  for (const good of store ? (['betel'] as const) : GOODS) if ((store ? s.inv : s.chest)[good]) D({ t: store ? 'stash' : 'unstash', good, qty: 999 });
}
/** Fair while a name is still wanted, luxury for golden and feast crowds, volume for the rest. */
function priceStands(s: E.SimState, p: Prof, D: (c: E.Command) => void) {
  const crowd = E.cityTier(s) === 3 || E.seasonOf(s.day) === 'festival';
  const mode: Pricing = p.rep && s.maryada < C.seatMaryada ? 'fair' : crowd && p.skill > 0.6 ? 'luxury' : 'volume';
  for (const at of DISTRICT_IDS) { const own = s.stands[at]; if (own && !own.pledge && own.mode !== mode) D({ t: 'pricing', at, mode }); }
}
let ins: Record<string, number> = {};
function run(seed: number, p: Prof) {
  const s = E.createGame(seed);
  const r = { rng: seed * 7 + 13 } as E.SimState;
  const R = () => E.roll(r);
  let wCourt = 0,
    desp = 0,
    deeds = 0,
    stands = 0,
    earned = 0,
    home = 0,
    spoiled = 0;
  const opened = OPENINGS.map(() => 0);
  const D = (c: E.Command) => {
    const ev = E.dispatch(s, c);
    for (const e of ev) {
      if (e.t === 'levelUp') OPENINGS.forEach((l, i) => { if (e.level >= l) opened[i] ||= s.day; });
      if (e.t === 'stand') earned += e.coin;
      if (e.t === 'dayEnded') spoiled += e.spoiled.betel ?? 0;
      if (e.t === 'dayEnded') earned += e.stands.reduce((a, r) => a + r.net, 0);
    }
    stands = Math.max(stands, Object.keys(s.stands).length);
    home = Math.max(home, HOME_LADDER.indexOf(s.home));
    return ev;
  };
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
    if (s.level === 1) D({ t: 'work' });
    if (s.level === 2) D({ t: 'buy', good: 'pepper', qty: 3 });
    if (p.skill >= 0.6 && !s.workers.includes('porter') && s.cash >= 60) D({ t: 'hire', worker: 'porter' });
    const base = (g: GoodId, d: DistrictId) => GOOD[g].base * MULT[g][DISTRICT_IDS.indexOf(d)]!;
    const est = (g: GoodId, d: DistrictId) =>
      p.info < 0.2
        ? base(g, d) * Math.exp(E.midPrice(s, g, d) / base(g, d) - 1 + (R() - 0.5) * 2 * p.info)
        : base(g, d) * Math.exp((R() - 0.5) * 2 * p.info);
    const go = (to: DistrictId) => {
      while (s.at !== to && s.watches > 0 && !s.ending && route(s, to))
        if (!ok({ t: 'travel', to: route(s, to)!.first, night: R() < p.night })) {
          const g = GOODS.find((g) => s.inv[g]);
          if (!g || s.ending) break;
          D({ t: 'sell', good: g, qty: s.inv[g] });
          if (E.tollDue(s) > s.cash) break;
        }
    };
    let guard = 0;
    while (s.watches > 0 && !s.ending && guard++ < 8) {
      choose(s, R(), p.path);
      if (p.skill >= 0.35) bidForStand(s, p, D);
      moveHome(s, p, D);
      useChest(s, p, D, false);
      if (s.at === 'hampi_bazaar' && s.level === 6) D({ t: 'visit', id: 'hemakuta_hill' });
      if (s.at === 'hampi_bazaar' && s.level === 8) D({ t: 'visit', id: 'guild_hall' });
      if (s.at === 'vitthala_bazaar' && s.level === 12) D({ t: 'visit', id: 'musical_hall' });
      D({ t: 'deliverContract' });
      for (const g of GOODS)
        if (s.inv[g] && s.contract?.good !== g) {
          const be = Math.max(...DISTRICT_IDS.filter((d) => E.distance(s.at, d) <= 2 && d !== s.at && !E.districtBlock(s, d)).map((d) => est(g, d) * 0.9));
          while (s.inv[g] > 0 && (E.sellPrice(s, g) >= be * 0.97 || (R() > p.skill && R() < 0.5))) D({ t: 'sell', good: g, qty: 1 });
        }
      if (s.loan && s.cash > s.loan.owed * 1.6) D({ t: 'repay' });
      const nx = CARTS[s.cart + 1];
      if (p.cart && nx && s.cash > nx.price * 2) D({ t: 'upgradeCart' });
      if (p.rep && s.maryada < C.seatMaryada && E.featureUnlocked(s, 'credit') && s.cash > E.endowCost(s) * 8) D({ t: 'endow' });
      // leverage is for a thin purse: past a twentieth of a seat, interest only eats the margin
      if (p.loan && !s.loan && s.day < C.courtDay - 2 && E.netWorth(s) < C.seatWorth / 20 && R() < p.loan * (p.rep ? 0.5 : 1)) D({ t: 'borrow', amount: E.creditLimit(s) * (p.rep ? 0.6 : 1) });
      if (E.seatOpen(s)) {
        wCourt = E.netWorth(s);
        if (p.rep) {
          D({ t: 'acceptSeat' });
          break;
        }
      }
      if (E.voyageOpen(s)) {
        D({ t: 'acceptVoyage' });
        break;
      }
      if (p.rep && s.maryada < C.seatMaryada && s.cash > 150) for (const id of ['lamps', 'water'] as const) D({ t: 'deed', id });
      const b = s.board;
      if (
        p.con &&
        b &&
        !s.contract &&
        b.to !== s.at &&
        b.reward > E.buyPrice(s, b.good) * b.qty * 1.12 &&
        s.cash > E.buyPrice(s, b.good) * b.qty * 1.15 &&
        E.featureUnlocked(s, 'contracts') && (route(s, b.to)?.hops ?? 9) <= s.watches
      ) {
        D({ t: 'acceptContract' });
        D({ t: 'buy', good: b.good, qty: b.qty - s.inv[b.good] });
        go(b.to);
        continue;
      }
      let plans: { g: GoodId | null; d: DistrictId; v: number; n: number }[] = [];
      for (const d of DISTRICT_IDS)
        if (d !== s.at && route(s, d)) {
          const k = route(s, d)!.hops;
          for (const g of E.visibleGoods(s)) {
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
      const job = (Object.keys(DEEDS) as DeedId[]).filter((id) => DEEDS[id].watches && !E.deedBlock(s, id)).sort((x, y) => DEEDS[y].coin - DEEDS[x].coin)[0];
      if (job && R() < p.skill && pl.v < DEEDS[job].coin) { D({ t: 'deed', id: job }); deeds++; continue; }
      if (pl.g && pl.n > 0) D({ t: 'buy', good: pl.g, qty: pl.n });
      if (p.skill > 0.6 && s.cash > 50)
        for (const x of plans.slice(1, 8))
          if (x.d === pl.d && x.g && x.g !== pl.g && x.v > 0)
            D({ t: 'buy', good: x.g, qty: Math.min(x.n, Math.floor((s.cash * 0.8) / E.buyPrice(s, x.g))) });
      go(pl.d);
    }
    if (s.ending) break;
    if (s.loan && s.day >= s.loan.dueDay - 1) D({ t: 'repay' });
    if (s.day === C.courtDay) wCourt = E.netWorth(s);
    priceStands(s, p, D);
    useChest(s, p, D, true);
    D({ t: 'endDay' });
  }
  for (const i of s.insights) ins[i] = (ins[i] ?? 0) + 1;
  return { e: s.ending!, wCourt, m: s.maryada, desp, ins: s.insights.length, opened, deeds, stands, earned, home, spoiled };
}
/**
 * The beginner who reads nothing: presses the one glowing thing. Green tag: buy. Gold tag: sell. Otherwise follow
 * the arrow, and work when already there. `pick` is the side taken at crossroads.
 */
function follow(seed: number, pick?: Path) {
  const s = E.createGame(seed);
  const r = { rng: seed * 7 + 13 } as E.SimState;
  const reached: number[] = [];
  let wCourt = 0;
  const D = (c: E.Command) => {
    const ev = E.dispatch(s, c);
    for (let l = 2; l <= s.level; l++) reached[l] ??= s.day;
    return ev[0]?.t !== 'refused';
  };
  while (!s.ending) {
    choose(s, E.roll(r), pick);
    for (let l = 2; l <= s.level; l++) reached[l] ??= s.day;
    if (s.destitute) { D({ t: 'porter' }); D({ t: 'endDay' }); continue; }
    if (E.seatOpen(s)) { D({ t: 'acceptSeat' }); break; }
    if (E.voyageOpen(s) && pick !== 'survivor') { D({ t: 'acceptVoyage' }); break; }
    if (s.day === C.courtDay) wCourt = E.netWorth(s);
    const goal = guideGoal(s);
    if (!s.watches || !goal) { D({ t: 'endDay' }); continue; }
    if (s.level === 1) { D({ t: 'work' }); continue; }
    for (const g of GOODS) if (E.tradeTag(s, g) === 'sell') D({ t: 'sell', good: g, qty: 999 });
    for (const g of [...GOODS].reverse()) if (E.tradeTag(s, g) === 'buy') D({ t: 'buy', good: g, qty: g === 'betel' ? 2 : E.maxBuy(s, g) });
    const { at, place } = guideGoal(s) ?? goal;
    if (at === s.at) {
      const cart = CARTS[s.cart + 1];
      if (place.m === 'guild_hall' && s.level > 8 && cart) { D({ t: 'upgradeCart' }); continue; }
      if (place.m === 'hemakuta_hill' || place.m === 'guild_hall' || place.m === 'musical_hall') { if (!s.seen.includes(place.m)) { D({ t: 'visit', id: place.m }); continue; } }
      D({ t: 'work' });
      continue;
    }
    if (!D({ t: 'travel', to: route(s, at)!.first })) {
      const g = GOODS.find((k) => s.inv[k]);
      if (g) D({ t: 'sell', good: g, qty: 2 });
      else D({ t: 'work' });
    }
  }
  return { e: s.ending!, wCourt, reached, m: s.maryada };
}
/** Runs per profile. 600 keeps a 112-day calendar near two minutes; N=2000 for a release check. */
const N = Number(process.env.N ?? 600),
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
    '| wCourt',
    [0.25, 0.5, 0.75]
      .map((x) =>
        q(
          rs.map((r) => r.wCourt),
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
    'open',
    OPENINGS.map((_, k) => q(rs.map((r) => r.opened[k]!), 0.5)).join('/'),
    'jobs',
    q(rs.map((r) => r.deeds), 0.5),
    'stands',
    q(rs.map((r) => r.stands), 0.5),
    'net',
    q(rs.map((r) => r.earned), 0.5),
    'home',
    q(rs.map((r) => r.home), 0.5),
  );
  return ins;
};
for (const [k, p] of Object.entries(P)) {
  const i = show(k, p);
  if (k === 'casual') console.log(JSON.stringify(i));
}
for (const pick of ['council', 'voyage', 'shadow', 'survivor', undefined] as const) {
  const rs = Array.from({ length: N }, (_, i) => follow(i + 1, pick));
  const c = (e: string) => ((rs.filter((r) => r.e === e).length / N) * 100).toFixed(0).padStart(4);
  console.log(`arrow/${pick ?? 'any'}`.padEnd(15), 'ban', c('banished'), 'chan', c('chandragiri'), 'ves', c('vesuvius'), 'cou', c('council'),
    '| wCourt', [0.25, 0.5, 0.75].map((x) => q(rs.map((r) => r.wCourt), x)).join('/'), 'mary', q(rs.map((r) => r.m), 0.5),
    'level on day', [2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18].map((l) => `L${l}:${q(rs.map((r) => r.reached[l] ?? 999), 0.5)}`).join(' '));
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
  for (const d of DISTRICT_IDS)
    for (const g of GOODS)
      for (const n of [1, 5, 40]) {
        const s = E.createGame(seed);
        s.cash = 1e6;
        s.maryada = 100;
        s.cart = 2;
        s.at = d;
        s.level = 10;
        if (E.dispatch(s, { t: 'buy', good: g, qty: n })[0]?.t === 'refused') continue;
        E.dispatch(s, { t: 'sell', good: g, qty: n });
        tot++;
        if (s.cash >= 1e6) bad++;
      }
console.log('roundtrips', tot, 'profitable', bad);
const a = E.createGame(9),
  b = E.createGame(9);
for (let i = 0; i < C.days - 1; i++) {
  E.dispatch(a, { t: 'endDay' });
  E.dispatch(b, { t: 'endDay' });
}
console.log('determinism', JSON.stringify(a) === JSON.stringify(b));
