/**
 * Headless Playtest & QA Driver for Hampi Trader.
 * Designed so DeepSeek QA agents can actually play full sessions, execute arbitrary
 * command scripts, inspect economic state, payroll risk, onboarding gates, and all 4 endings!
 *
 * Usage:
 *   node tools/qa-driver.ts --seed 1509 --script '[ {"t":"work"}, {"t":"buy","good":"pepper","qty":2}, ... ]'
 *   node tools/qa-driver.ts --seed 1509 --persona wage_worker
 *   node tools/qa-driver.ts --seed 1509 --persona reckless_employer
 *   node tools/qa-driver.ts --seed 1509 --persona toll_smuggler
 *   node tools/qa-driver.ts --seed 1509 --persona council_climber
 *   node tools/qa-driver.ts --seed 1509 --persona italy_voyager
 *   node tools/qa-driver.ts --seed 1509 --persona temple_friend   (monument deeds and the garland stand, no city trade)
 */
import * as E from '../src/sim/engine.ts';
import { C, CARTS, CHOICES, GOODS, RING, STANDS, WORKER } from '../src/sim/data.ts';
import type { Command, SimEvent, SimState } from '../src/sim/engine.ts';
import type { ChoiceDef, ChoiceId, DistrictId, GoodId, Path } from '../src/sim/data.ts';

function parseArgs() {
  const args = process.argv.slice(2);
  let seed = 1509;
  let scriptJson: string | null = null;
  let persona: string | null = null;
  let verbose = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--seed') seed = Number(args[++i]) || 1509;
    else if (args[i] === '--script') scriptJson = args[++i] ?? null;
    else if (args[i] === '--persona') persona = args[++i] ?? null;
    else if (args[i] === '--verbose') verbose = true;
  }
  return { seed, scriptJson, persona, verbose };
}

/** Next district on the shortest way round that meets no closed district. */
function stepPath(s: SimState, to: DistrictId): DistrictId {
  const i = RING.indexOf(s.at), n = RING.length;
  const way = (step: number) => {
    for (let k = 1; k < n; k++) {
      const d = RING[(i + k * step) % n]!;
      if (E.districtBlock(s, d)) return n;
      if (d === to) return k;
    }
    return n;
  };
  return RING[(i + (way(1) <= way(n - 1) ? 1 : n - 1)) % n]!;
}

/** The outcome each persona leans to when the story asks it to choose. */
const LEANS: Record<string, Path> = { council_climber: 'council', temple_friend: 'council', italy_voyager: 'voyage', toll_smuggler: 'shadow' };
const pick = (s: SimState, persona: string): ChoiceId | undefined => {
  const can = E.openChoices(s).filter((id) => s.cash + (CHOICES[id] as ChoiceDef).coin >= 0);
  return can.find((id) => CHOICES[id].path === (LEANS[persona] ?? 'survivor')) ?? can[0];
};

interface TraceEntry {
  day: number;
  level: number;
  at: DistrictId;
  cmd: Command;
  events: SimEvent[];
  cash: number;
  worth: number;
  maryada: number;
  heat: number;
  workers: number;
}

function summarize(s: SimState, trace: TraceEntry[], verbose: boolean) {
  const refusals = trace.flatMap((t) => t.events.filter((e) => e.t === 'refused').map((e) => `${t.cmd.t}:${e.reason}`));
  const payrollEvents = trace.flatMap((t) =>
    t.events.filter((e): e is Extract<SimEvent, { t: 'dayEnded' }> => e.t === 'dayEnded').flatMap((e) => e.payroll),
  );
  const totalPayrollNet = payrollEvents.reduce((a, p) => a + p.net, 0);
  const payrollLossDays = payrollEvents.filter((p) => p.net < 0).length;
  const tollsPaid = trace.flatMap((t) => t.events.filter((e): e is Extract<SimEvent, { t: 'moved' }> => e.t === 'moved' && e.toll > 0));

  console.log(
    JSON.stringify(
      {
        summary: {
          dayEnded: s.day,
          ending: s.ending,
          levelReached: s.level,
          choices: s.choices,
          path: E.pathOf(s),
          cash: s.cash,
          netWorth: E.netWorth(s),
          maryada: s.maryada,
          heat: s.heat,
          defaults: s.defaults,
          cart: CARTS[s.cart]?.id,
          workersEnd: s.workers,
          stands: s.stands,
          workedShifts: s.workedCount,
          goodSales: s.soldCount,
          deedsDone: trace.flatMap((t) => t.events.filter((e) => e.t === 'deed')).length,
          levelDays: Object.fromEntries(trace.flatMap((t) => t.events.flatMap((e) => (e.t === 'levelUp' ? [[e.level, t.day]] : [])))),
          tollsPaidCount: tollsPaid.length,
          totalTollsPanam: tollsPaid.reduce((a, e) => a + e.toll, 0),
          payrollSettlements: payrollEvents.length,
          payrollLossDays,
          totalPayrollNet,
          insights: s.insights,
          refusalSample: refusals.slice(0, 12),
        },
        ...(verbose ? { trace } : {}),
      },
      null,
      2,
    ),
  );
}

function runPersona(seed: number, persona: string, verbose: boolean) {
  const s = E.createGame(seed);
  const trace: TraceEntry[] = [];
  const act = (cmd: Command): SimEvent[] => {
    const events = E.dispatch(s, cmd);
    trace.push({
      day: s.day,
      level: s.level,
      at: s.at,
      cmd,
      events,
      cash: s.cash,
      worth: E.netWorth(s),
      maryada: s.maryada,
      heat: s.heat,
      workers: s.workers.length,
    });
    return events;
  };

  /** One step towards `to`; short of the toll, sell cargo for it one by one, or failing that work a shift. */
  const walk = (to: DistrictId) => {
    const next = stepPath(s, to);
    while (act({ t: 'travel', to: next }).some((e) => e.t === 'refused' && e.reason === 'toll')) {
      const held = GOODS.find((g) => s.inv[g] > 0);
      act(held ? { t: 'sell', good: held, qty: 1 } : { t: 'work' });
      if (!held) return;
    }
  };
  let guard = 0;
  while (!s.ending && guard++ < 600) {
    const choice = pick(s, persona);
    if (choice) act({ t: 'choose', id: choice });
    if (s.destitute) {
      act({ t: persona === 'toll_smuggler' ? 'nightRun' : 'porter' });
      if (!s.ending) act({ t: 'endDay' });
      continue;
    }

    if (persona === 'wage_worker') {
      // Pure time-for-money player: works every watch, never trades!
      if (s.watches > 0) act({ t: 'work' });
      else act({ t: 'endDay' });
      continue;
    }

    // Levels 1 and 2: one shift, then the first sacks of pepper
    if (s.level <= 2) {
      if (s.level === 2 && !E.buyBlock(s, 'pepper')) act({ t: 'buy', good: 'pepper', qty: 3 });
      else act({ t: s.watches > 0 ? 'work' : 'endDay' });
      continue;
    }

    if (persona === 'temple_friend') {
      if (s.at === 'hampi_bazaar' && !E.standBlock(s, STANDS.hampi_bazaar.price)) act({ t: 'rentStand' });
      if (!E.deedBlock(s, 'lamps')) act({ t: 'deed', id: 'lamps' });
      act(!E.deedBlock(s, 'scribe') ? { t: 'deed', id: 'scribe' } : { t: s.watches > 0 ? 'work' : 'endDay' });
      continue;
    }

    // Krishna only: shuttle light loads of pepper down and cloth back, and fill the day with shifts
    if (s.level < 5) {
      const [sell, buy, to]: [GoodId, GoodId, DistrictId] = s.at === 'hampi_bazaar' ? ['textile', 'pepper', 'krishna_bazaar'] : ['pepper', 'textile', 'hampi_bazaar'];
      if (s.inv[sell] > 0 && E.sellPrice(s, sell) > s.avgCost[sell]) act({ t: 'sell', good: sell, qty: s.inv[sell] });
      if (s.watches > 1) { act({ t: 'work' }); continue; }
      if (s.inv[buy] < 5 && !E.buyBlock(s, buy)) act({ t: 'buy', good: buy, qty: 5 });
      act(s.watches > 0 ? { t: 'travel', to } : { t: 'endDay' });
      continue;
    }

    if (persona === 'reckless_employer') {
      // Aggressively hires every worker as soon as cash allows without keeping reserves!
      if (s.watches > 0 && s.cash < 120) { act({ t: 'work' }); continue; }
      for (const w of ['porter', 'weaver_hand', 'caravan_agent'] as const) {
        if (!E.hireBlock(s, w)) { act({ t: 'hire', worker: w }); }
      }
      if (s.at === 'hampi_bazaar' && s.inv.pepper > 0 && s.watches > 0) {
        act({ t: 'travel', to: 'soolai_bazaar' });
        continue;
      }
      if (s.at === 'soolai_bazaar' && s.inv.pepper > 0) {
        act({ t: 'sell', good: 'pepper', qty: s.inv.pepper });
      }
      act({ t: 'endDay' });
      continue;
    }

    if (persona === 'toll_smuggler') {
      // Opens Vitthala, then repeatedly sneaks Night Road at Talarigatta!
      if (s.level < 10) {
        if (s.at === 'hampi_bazaar') {
          if (s.inv.pepper === 0) act({ t: 'buy', good: 'pepper', qty: 3 });
          if (s.watches > 0) act({ t: 'travel', to: 'krishna_bazaar' });
          else act({ t: 'endDay' });
        } else {
          if (s.inv.pepper > 0) act({ t: 'sell', good: 'pepper', qty: s.inv.pepper });
          if (s.watches > 0) act({ t: 'travel', to: 'hampi_bazaar' });
          else act({ t: 'endDay' });
        }
        continue;
      }
      // Level 10: walk to Soolai and keep sneaking across Talarigatta!
      if (s.at !== 'soolai_bazaar' && s.at !== 'vitthala_bazaar') {
        if (s.watches > 0) act({ t: 'travel', to: stepPath(s, 'soolai_bazaar') });
        else act({ t: 'endDay' });
        continue;
      }
      if (s.watches > 0) {
        const dest: DistrictId = s.at === 'soolai_bazaar' ? 'vitthala_bazaar' : 'soolai_bazaar';
        act({ t: 'travel', to: dest, night: true });
      } else {
        act({ t: 'endDay' });
      }
      continue;
    }

    // Strategic climber (for council_climber & italy_voyager)
    if (persona === 'council_climber' && E.seatOpen(s)) {
      act({ t: 'acceptSeat' });
      break;
    }
    if (persona === 'italy_voyager' && E.voyageOpen(s)) {
      act({ t: 'acceptVoyage' });
      break;
    }

    // Levels 5 to 9: quick local arbitrage Hampi (pepper) -> Pan Supari / Soolai + hire porter
    if (s.level < 10) {
      if (s.at === 'hampi_bazaar' && !E.standBlock(s, STANDS.hampi_bazaar.price + 35)) act({ t: 'rentStand' });
      if (!E.hireBlock(s, 'porter') && s.cash >= WORKER.porter.hireCost + 35) act({ t: 'hire', worker: 'porter' });
      if (s.at === 'hampi_bazaar') {
        if (s.inv.pepper < 4 && !E.buyBlock(s, 'pepper')) act({ t: 'buy', good: 'pepper', qty: 6 });
        if (s.watches > 0) act({ t: 'travel', to: 'soolai_bazaar' });
        else act({ t: 'endDay' });
      } else if (s.at === 'soolai_bazaar') {
        if (s.inv.pepper > 0) act({ t: 'sell', good: 'pepper', qty: s.inv.pepper });
        if (s.watches > 0) act({ t: 'travel', to: 'hampi_bazaar' });
        else act({ t: 'endDay' });
      } else {
        if (s.watches > 0) act({ t: 'travel', to: stepPath(s, 'hampi_bazaar') });
        else act({ t: 'endDay' });
      }
      continue;
    }

    // Level 10 and up: full Vitthala <-> Royal Centre / Hampi international loop!
    if (s.loan && s.cash >= s.loan.owed && (s.day >= s.loan.dueDay - 1 || s.day >= 19)) act({ t: 'repay' });
    const nextCart = CARTS[s.cart + 1];
    if (nextCart && s.cash >= nextCart.price + 180) act({ t: 'upgradeCart' });
    if (s.maryada < (persona === 'council_climber' ? C.seatMaryada : C.voyageMaryada) && s.cash >= E.endowCost(s) * 4) {
      act({ t: 'endow' });
    }
    if (persona === 'council_climber' && s.day === C.courtDay && s.at !== 'pan_supari') {
      if (s.watches > 0) walk('pan_supari');
      else act({ t: 'endDay' });
      continue;
    }
    if (persona === 'italy_voyager' && s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at !== 'vitthala_bazaar') {
      if (s.loan && s.cash >= s.loan.owed) act({ t: 'repay' });
      if (s.watches > 0) walk('vitthala_bazaar');
      else act({ t: 'endDay' });
      continue;
    }

    // Sell profitable cargo & buy best arbitrage good toward target
    const target: DistrictId =
      s.at === 'vitthala_bazaar' ? 'pan_supari'
      : s.at === 'pan_supari' ? 'vitthala_bazaar'
      : s.inv.porcelain > 0 || s.inv.horse > 0 ? 'pan_supari' : 'vitthala_bazaar';

    if (s.at === 'vitthala_bazaar') {
      for (const g of ['pepper', 'textile', 'gem', 'betel'] as GoodId[]) {
        if (s.inv[g] > 0) act({ t: 'sell', good: g, qty: s.inv[g] });
      }
      if (!E.buyBlock(s, 'horse')) act({ t: 'buy', good: 'horse', qty: 4 });
      if (!E.buyBlock(s, 'porcelain')) act({ t: 'buy', good: 'porcelain', qty: 20 });
    } else if (s.at === 'pan_supari') {
      for (const g of ['porcelain', 'horse', 'betel'] as GoodId[]) {
        if (s.inv[g] > 0) act({ t: 'sell', good: g, qty: s.inv[g] });
      }
      if (!E.buyBlock(s, 'pepper')) act({ t: 'buy', good: 'pepper', qty: 10 });
    } else if (s.at === 'hampi_bazaar' || s.at === 'soolai_bazaar') {
      if (s.at === 'soolai_bazaar' && !E.buyBlock(s, 'gem')) act({ t: 'buy', good: 'gem', qty: 8 });
      if (!E.buyBlock(s, 'pepper')) act({ t: 'buy', good: 'pepper', qty: 15 });
    }

    if (s.watches > 0) {
      walk(target);
    } else {
      act({ t: 'endDay' });
    }
  }

  summarize(s, trace, verbose);
}

const { seed, scriptJson, persona, verbose } = parseArgs();
if (scriptJson) {
  const s = E.createGame(seed);
  const cmds = JSON.parse(scriptJson) as Command[];
  const trace: TraceEntry[] = [];
  for (const cmd of cmds) {
    const events = E.dispatch(s, cmd);
    trace.push({
      day: s.day, level: s.level, at: s.at, cmd, events,
      cash: s.cash, worth: E.netWorth(s), maryada: s.maryada, heat: s.heat, workers: s.workers.length,
    });
  }
  summarize(s, trace, true);
} else if (persona) {
  runPersona(seed, persona, verbose);
} else {
  console.log('Specify --persona <wage_worker|reckless_employer|toll_smuggler|council_climber|italy_voyager|temple_friend> or --script <JSON>');
}
