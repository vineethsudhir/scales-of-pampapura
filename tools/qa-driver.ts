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
 */
import * as E from '../src/sim/engine.ts';
import { C, CARTS, GOOD, GOODS, RING, WORKER } from '../src/sim/data.ts';
import type { Command, SimEvent, SimState } from '../src/sim/engine.ts';
import type { DistrictId, GoodId } from '../src/sim/data.ts';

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

function stepPath(from: DistrictId, to: DistrictId): DistrictId {
  const i = RING.indexOf(from);
  const f = (RING.indexOf(to) - i + RING.length) % RING.length;
  return RING[(i + (f <= 3 ? 1 : RING.length - 1)) % RING.length]!;
}

interface TraceEntry {
  day: number;
  stage: number;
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
          stageReached: s.stage,
          cash: s.cash,
          netWorth: E.netWorth(s),
          maryada: s.maryada,
          heat: s.heat,
          defaults: s.defaults,
          cart: CARTS[s.cart]?.id,
          workersEnd: s.workers,
          workedShifts: s.workedCount,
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
      stage: s.stage,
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

  let guard = 0;
  while (!s.ending && guard++ < 600) {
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

    // Complete Stage 0 cleanly for non-pure-wage personas
    if (s.stage === 0) {
      if (s.workedCount === 0) { act({ t: 'work' }); continue; }
      if (s.boughtCount === 0) { act({ t: 'buy', good: 'pepper', qty: 2 }); continue; }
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
      // Unlocks Stage 2 then repeatedly sneaks Night Road at Talarigatta!
      if (s.stage === 1) {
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
      // Stage 2: walk to Soolai and keep sneaking across Talarigatta!
      if (s.at !== 'soolai_bazaar' && s.at !== 'vitthala_bazaar') {
        if (s.watches > 0) act({ t: 'travel', to: stepPath(s.at, 'soolai_bazaar') });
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

    // Stage 1: quick local arbitrage Hampi (pepper) -> Pan Supari / Soolai + hire porter
    if (s.stage === 1) {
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
        if (s.watches > 0) act({ t: 'travel', to: stepPath(s.at, 'hampi_bazaar') });
        else act({ t: 'endDay' });
      }
      continue;
    }

    // Stage 2: Full Vitthala <-> Royal Centre / Hampi international loop!
    if (s.loan && s.cash >= s.loan.owed && (s.day >= s.loan.dueDay - 1 || s.day >= 19)) act({ t: 'repay' });
    const nextCart = CARTS[s.cart + 1];
    if (nextCart && s.cash >= nextCart.price + 180) act({ t: 'upgradeCart' });
    if (s.maryada < (persona === 'council_climber' ? C.seatMaryada : C.voyageMaryada) && s.cash >= E.endowCost(s) * 4) {
      act({ t: 'endow' });
    }
    if (persona === 'council_climber' && s.day === C.courtDay && s.at !== 'pan_supari') {
      if (s.watches > 0) act({ t: 'travel', to: stepPath(s.at, 'pan_supari') });
      else act({ t: 'endDay' });
      continue;
    }
    if (persona === 'italy_voyager' && s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at !== 'vitthala_bazaar') {
      if (s.loan && s.cash >= s.loan.owed) act({ t: 'repay' });
      if (s.watches > 0) act({ t: 'travel', to: stepPath(s.at, 'vitthala_bazaar') });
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
      const nextStep = stepPath(s.at, target);
      const ev = act({ t: 'travel', to: nextStep });
      if (ev[0]?.t === 'refused' && ev[0].reason === 'toll') {
        // Liquidate 1 item to pay toll
        const held = GOODS.find((g) => s.inv[g] > 0);
        if (held) act({ t: 'sell', good: held, qty: 1 });
        else act({ t: 'work' });
      }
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
      day: s.day, stage: s.stage, at: s.at, cmd, events,
      cash: s.cash, worth: E.netWorth(s), maryada: s.maryada, heat: s.heat, workers: s.workers.length,
    });
  }
  summarize(s, trace, true);
} else if (persona) {
  runPersona(seed, persona, verbose);
} else {
  console.log('Specify --persona <wage_worker|reckless_employer|toll_smuggler|council_climber|italy_voyager> or --script <JSON>');
}
