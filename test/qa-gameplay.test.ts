import { test } from 'node:test';
import assert from 'node:assert/strict';
import { C, GOODS, RING, WORKERS_LIST, WORKER } from '../src/sim/data.ts';
import type { DistrictId } from '../src/sim/data.ts';
import {
  createGame,
  dailyCost,
  dispatch,
  isGated,
  netWorth,
  tollDue,
  visibleGoods,
} from '../src/sim/engine.ts';
import type { SimEvent, SimState } from '../src/sim/engine.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { stage: 2 as const, cash: 1e5, maryada: 100, cart: 2, loan: null }, p);

type DayEndedEvent = Extract<SimEvent, { t: 'dayEnded' }>;
function dayEnded(ev: SimEvent[]): DayEndedEvent {
  const found = ev.find((e): e is DayEndedEvent => e.t === 'dayEnded');
  assert.ok(found, 'expected a dayEnded event');
  return found;
}

// ---------------------------------------------------------------------------
// 1. Stage 0 onboarding lock
// ---------------------------------------------------------------------------

test('QA Stage 0: fresh game is debt-free, locked to Hampi Bazaar, starter goods only, no credit', () => {
  for (const seed of [1, 7, 42]) {
    const s = createGame(seed);
    assert.equal(s.stage, 0);
    assert.equal(s.loan, null);
    assert.equal(s.at, 'hampi_bazaar');
    assert.equal(s.day, 1);
    assert.deepEqual(visibleGoods(s), ['betel', 'pepper']);

    // Every outside destination is refused with tutorial_hampi_only and costs nothing
    for (const dest of RING.filter((d) => d !== 'hampi_bazaar')) {
      assert.deepEqual(
        dispatch(s, { t: 'travel', to: dest }),
        [{ t: 'refused', reason: 'tutorial_hampi_only' }],
        `travel to ${dest} must be refused in Stage 0`,
      );
    }
    assert.equal(s.at, 'hampi_bazaar');
    assert.equal(s.watches, C.watches);

    // Only betel & pepper are buyable; all other goods are stage_locked
    assert.equal(s.cash >= 0, true);
    for (const good of ['textile', 'porcelain', 'gem', 'horse'] as const) {
      assert.deepEqual(
        dispatch(s, { t: 'buy', good, qty: 1 }),
        [{ t: 'refused', reason: 'stage_locked' }],
        `${good} must be stage_locked in Stage 0`,
      );
    }
    assert.equal(dispatch(s, { t: 'buy', good: 'betel', qty: 1 })[0]?.t, 'traded');
    assert.equal(dispatch(s, { t: 'buy', good: 'pepper', qty: 1 })[0]?.t, 'traded');
    assert.equal(s.stage, 0, 'buying alone must not advance without working');

    // Credit is refused with learn_first
    assert.deepEqual(dispatch(s, { t: 'borrow', amount: 50 }), [{ t: 'refused', reason: 'learn_first' }]);
    assert.equal(s.loan, null);
  }
});

// ---------------------------------------------------------------------------
// 2. Stage 0 -> Stage 1 -> Stage 2 progression
// ---------------------------------------------------------------------------

test('QA progression: work plus starter cargo unlocks Stage 1 with local bazaars and hiring', () => {
  const s = createGame(11);
  dispatch(s, { t: 'work' });
  const buyEv = dispatch(s, { t: 'buy', good: 'pepper', qty: 1 });
  assert.deepEqual(buyEv.find((e) => e.t === 'stageUp'), { t: 'stageUp', stage: 1 });
  assert.equal(s.stage, 1);
  assert.deepEqual(visibleGoods(s), ['betel', 'pepper', 'textile', 'gem']);

  // Internal local bazaar reachable and ungated at Stage 1
  const moveEv = dispatch(s, { t: 'travel', to: 'soolai_bazaar' });
  assert.deepEqual(moveEv, [{ t: 'moved', to: 'soolai_bazaar', toll: 0 }]);
  assert.equal(s.at, 'soolai_bazaar');

  // Vitthala Bazaar still locked from its Sunka gate entrance at Stage 1
  assert.deepEqual(dispatch(s, { t: 'travel', to: 'vitthala_bazaar' }), [
    { t: 'refused', reason: 'vitthala_locked' },
  ]);
  assert.equal(s.at, 'soolai_bazaar');
  assert.equal(s.watches, C.watches - 2);

  // Credit still locked at Stage 1
  assert.deepEqual(dispatch(s, { t: 'borrow', amount: 50 }), [{ t: 'refused', reason: 'learn_first' }]);

  // Hiring unlocked at Stage 1
  const cashBeforeHire = s.cash;
  assert.deepEqual(dispatch(s, { t: 'hire', worker: 'porter' }), [{ t: 'hired', worker: 'porter' }]);
  assert.equal(s.cash, cashBeforeHire - WORKER.porter.hireCost);
  assert.deepEqual(s.workers, ['porter']);
});

test('QA progression: arbitrage profit with a hired worker unlocks Stage 2, opening Vitthala and credit', () => {
  const s = createGame(11);
  dispatch(s, { t: 'work' });
  dispatch(s, { t: 'buy', good: 'pepper', qty: 1 });
  dispatch(s, { t: 'hire', worker: 'porter' });
  assert.equal(s.stage, 1);

  // Give the local market a guaranteed premium so the resale books a real profit
  s.x.pepper[RING.indexOf('soolai_bazaar')] = 0.5;
  assert.equal(dispatch(s, { t: 'travel', to: 'soolai_bazaar' })[0]?.t, 'moved');
  const sellEv = dispatch(s, { t: 'sell', good: 'pepper', qty: 1 });
  const trade = sellEv.find((e): e is Extract<SimEvent, { t: 'traded' }> => e.t === 'traded');
  assert.ok(trade);
  assert.equal(trade.side, 'sell');
  assert.ok(trade.profit > 0, `expected profitable arbitrage, got ${trade.profit}`);
  assert.ok(s.insights.includes('spatial_arbitrage'));
  assert.deepEqual(sellEv.find((e) => e.t === 'stageUp'), { t: 'stageUp', stage: 2 });
  assert.equal(s.stage, 2);

  // Vitthala Bazaar now enterable through its Sunka gate
  const toll = tollDue(s);
  const cashBeforeTravel = s.cash;
  const enterEv = dispatch(s, { t: 'travel', to: 'vitthala_bazaar' });
  assert.deepEqual(enterEv, [{ t: 'moved', to: 'vitthala_bazaar', toll }]);
  assert.equal(s.at, 'vitthala_bazaar');
  assert.equal(s.cash, cashBeforeTravel - toll);

  // Credit now unlocked at Stage 2
  assert.deepEqual(dispatch(s, { t: 'borrow', amount: 50 }), [{ t: 'ok', what: 'borrowed' }]);
  assert.equal(s.loan?.principal, 50);
});

test('QA progression: arbitrage profit on/after Day 3 unlocks Stage 2 even without hiring', () => {
  const s = createGame(11);
  dispatch(s, { t: 'work' });
  dispatch(s, { t: 'buy', good: 'pepper', qty: 1 });
  assert.equal(s.stage, 1);
  dispatch(s, { t: 'travel', to: 'soolai_bazaar' });
  dispatch(s, { t: 'endDay' }); // day 2
  dispatch(s, { t: 'endDay' }); // day 3
  assert.equal(s.day, 3);
  assert.equal(s.stage, 1);
  assert.deepEqual(s.workers, []);

  s.x.pepper[RING.indexOf('soolai_bazaar')] = 0.5;
  const sellEv = dispatch(s, { t: 'sell', good: 'pepper', qty: 1 });
  assert.equal(s.stage, 2);
  assert.deepEqual(sellEv.find((e) => e.t === 'stageUp'), { t: 'stageUp', stage: 2 });
});

// ---------------------------------------------------------------------------
// 3. Labour (Time for Money)
// ---------------------------------------------------------------------------

test('QA labour: work spends a watch, pays workWage, teaches time_for_money, refuses at zero watches', () => {
  const s = createGame(5);
  const cashStart = s.cash;
  const ev = dispatch(s, { t: 'work' });
  assert.deepEqual(ev, [{ t: 'insight', id: 'time_for_money' }, { t: 'worked', wage: C.workWage }]);
  assert.equal(s.insights.includes('time_for_money'), true);
  assert.equal(s.watches, C.watches - 1);
  assert.equal(s.cash, cashStart + C.workWage);

  // Repeating work pays the wage again without re-teaching the insight
  assert.deepEqual(dispatch(s, { t: 'work' }), [{ t: 'worked', wage: C.workWage }]);
  dispatch(s, { t: 'work' });
  dispatch(s, { t: 'work' });
  assert.equal(s.watches, 0);

  const cashBefore = s.cash;
  assert.deepEqual(dispatch(s, { t: 'work' }), [{ t: 'refused', reason: 'no_watches' }]);
  assert.equal(s.cash, cashBefore);
  assert.equal(s.watches, 0);

  // Royal Centre / Vitthala pay the +4 wage premium
  const premium = rich(5, { at: 'pan_supari' });
  const premiumCash = premium.cash;
  const premiumEv = dispatch(premium, { t: 'work' });
  assert.deepEqual(premiumEv.at(-1), { t: 'worked', wage: C.workWage + 4 });
  assert.equal(premium.cash, premiumCash + C.workWage + 4);
});

test('QA labour cap: pure 28-day wage worker survives without destitution yet stays below the 4,000p Council threshold', () => {
  const s = createGame(1509);
  let everDestitute = false;
  let daysEnded = 0;

  while (!s.ending) {
    for (let i = 0; i < C.watches; i++) {
      assert.equal(dispatch(s, { t: 'work' }).at(-1)?.t, 'worked');
    }
    const ev = dispatch(s, { t: 'endDay' });
    assert.equal(ev.some((e) => e.t === 'destitute'), false);
    everDestitute ||= s.destitute;
    daysEnded++;
    assert.ok(daysEnded <= C.days, 'pure wage loop must terminate within the 28-day season');
  }

  assert.equal(daysEnded, C.days);
  assert.equal(s.ending, 'chandragiri');
  assert.equal(everDestitute, false);
  assert.equal(s.destitute, false);
  assert.ok(s.cash > 0, 'pure wage worker should finish with positive cash');
  assert.ok(
    netWorth(s) < C.seatWorth,
    `pure wage net worth ${netWorth(s)} must stay below the ${C.seatWorth}p Council seat`,
  );
  assert.ok(!s.insights.includes('spatial_arbitrage'), 'pure wage labour should teach time, not arbitrage');
});

// ---------------------------------------------------------------------------
// 4. Hiring NPC Workers & Employer Risk
// ---------------------------------------------------------------------------

test('QA hiring: every worker deducts hireCost and enforces stage, Maryada, cash, and duplicate gates', () => {
  for (const worker of WORKERS_LIST) {
    const def = WORKER[worker];

    // Stage gate
    const stageLocked = rich(1, { stage: 0 as const, cash: 1e5, maryada: 100 });
    assert.deepEqual(
      dispatch(stageLocked, { t: 'hire', worker }),
      [{ t: 'refused', reason: 'stage_locked' }],
      `${worker} must be stage_locked in Stage 0`,
    );
    if (def.minStage === 2) {
      const stage1 = rich(1, { stage: 1 as const, cash: 1e5, maryada: 100 });
      assert.deepEqual(
        dispatch(stage1, { t: 'hire', worker }),
        [{ t: 'refused', reason: 'stage_locked' }],
        `${worker} must be stage_locked in Stage 1`,
      );
    }

    // Maryada licence gate
    if (def.minMaryada > 0) {
      const lowMaryada = rich(1, { cash: 1e5, maryada: def.minMaryada - 1 });
      assert.deepEqual(
        dispatch(lowMaryada, { t: 'hire', worker }),
        [{ t: 'refused', reason: 'licence' }],
        `${worker} must require Maryada ${def.minMaryada}`,
      );
    }

    // Cash gate
    const lowCash = rich(1, { cash: def.hireCost - 1, maryada: 100 });
    assert.deepEqual(
      dispatch(lowCash, { t: 'hire', worker }),
      [{ t: 'refused', reason: 'cash' }],
      `${worker} must refuse when cash < ${def.hireCost}`,
    );

    // Exact boundary succeeds and deducts exactly hireCost
    const exact = rich(1, { cash: def.hireCost, maryada: def.minMaryada });
    assert.deepEqual(dispatch(exact, { t: 'hire', worker }), [{ t: 'hired', worker }]);
    assert.equal(exact.cash, 0);
    assert.deepEqual(exact.workers, [worker]);

    // Duplicate hire is refused with no extra charge or roster entry
    assert.deepEqual(dispatch(exact, { t: 'hire', worker }), [{ t: 'refused', reason: 'already_hired' }]);
    assert.equal(exact.cash, 0);
    assert.deepEqual(exact.workers, [worker]);

    // With ample cash the deduction still equals hireCost
    const funded = rich(1);
    const before = funded.cash;
    assert.deepEqual(dispatch(funded, { t: 'hire', worker }), [{ t: 'hired', worker }]);
    assert.equal(funded.cash, before - def.hireCost);
    assert.ok(funded.workers.includes(worker));
  }
});

test('QA employer risk: overnight payroll pays variable revenue minus fixed wage and both profits and losses occur across seeds', () => {
  for (const worker of WORKERS_LIST) {
    const def = WORKER[worker];
    let sawProfit = false;
    let sawLoss = false;

    for (let seed = 1; seed <= 200; seed++) {
      const s = rich(seed);
      const startCash = s.cash;
      assert.deepEqual(dispatch(s, { t: 'hire', worker }), [{ t: 'hired', worker }]);
      const cashAfterHire = s.cash;
      assert.equal(cashAfterHire, startCash - def.hireCost);

      const ev = dispatch(s, { t: 'endDay' });
      const ended = dayEnded(ev);
      const report = ended.payroll.find((r) => r.worker === worker);
      assert.ok(report, `${worker} must appear in overnight payroll`);
      assert.equal(report.wage, def.dailyWage, 'daily wage is fixed regardless of revenue');
      assert.ok(
        report.revenue >= def.revMin && report.revenue <= def.revMax,
        `${worker} revenue ${report.revenue} out of [${def.revMin}, ${def.revMax}]`,
      );
      assert.equal(report.net, report.revenue - def.dailyWage);
      assert.equal(s.cash, cashAfterHire + report.net - dailyCost(s));
      assert.equal(s.insights.includes('employer_risk'), report.net < 0, 'employer_risk is taught only by a real loss day');

      if (report.net > 0) sawProfit = true;
      if (report.net < 0) sawLoss = true;
    }

    assert.ok(sawProfit, `${worker} should have profitable payroll days across seeds`);
    assert.ok(sawLoss, `${worker} should have loss-making payroll days across seeds`);
  }
});

test('QA employer risk: workers walk out losing 10 Maryada when payroll leaves cash below daily costs', () => {
  let sawWalkout = false;
  let sawRetained = false;

  for (let seed = 1; seed <= 100; seed++) {
    const s = rich(seed, { cash: WORKER.porter.hireCost, maryada: 50, cart: 0 });
    assert.deepEqual(dispatch(s, { t: 'hire', worker: 'porter' }), [{ t: 'hired', worker: 'porter' }]);
    assert.equal(s.cash, 0);
    assert.deepEqual(s.workers, ['porter']);

    const ev = dispatch(s, { t: 'endDay' });
    const ended = dayEnded(ev);
    const report = ended.payroll[0];
    assert.ok(report && report.worker === 'porter');
    const cashAfterPayroll = report.net; // cash was exactly 0 after hiring
    const dailyCosts = dailyCost(s); // cart 0 -> living only

    if (cashAfterPayroll < dailyCosts + (report.net < 0 ? WORKER.porter.dailyWage : 0)) {
      assert.equal(ended.walkout, true);
      assert.deepEqual(s.workers, [], 'unpaid workers must walk out');
      assert.equal(s.maryada, 40, 'walkout costs 10 Maryada');
      sawWalkout = true;
    } else {
      assert.deepEqual(s.workers, ['porter'], 'paid workers stay');
      assert.equal(s.maryada, 50);
      sawRetained = true;
    }
  }

  assert.equal(sawWalkout, true, 'expected at least one payroll walkout across seeds');
  assert.equal(sawRetained, true, 'expected at least one retained worker across seeds');
});

test('QA hiring: fire removes a hired worker cleanly and rejects un-hired workers', () => {
  const s = rich(1);
  assert.deepEqual(dispatch(s, { t: 'fire', worker: 'weaver_hand' }), [
    { t: 'refused', reason: 'not_hired' },
  ]);

  assert.deepEqual(dispatch(s, { t: 'hire', worker: 'porter' }), [{ t: 'hired', worker: 'porter' }]);
  assert.deepEqual(dispatch(s, { t: 'hire', worker: 'weaver_hand' }), [
    { t: 'hired', worker: 'weaver_hand' },
  ]);
  assert.deepEqual(s.workers, ['porter', 'weaver_hand']);

  const cashBefore = s.cash;
  assert.deepEqual(dispatch(s, { t: 'fire', worker: 'porter' }), [{ t: 'fired', worker: 'porter' }]);
  assert.deepEqual(s.workers, ['weaver_hand']);
  assert.equal(s.cash, cashBefore, 'firing itself must not change cash');

  assert.deepEqual(dispatch(s, { t: 'fire', worker: 'porter' }), [
    { t: 'refused', reason: 'not_hired' },
  ]);
  assert.deepEqual(dispatch(s, { t: 'fire', worker: 'weaver_hand' }), [
    { t: 'fired', worker: 'weaver_hand' },
  ]);
  assert.deepEqual(s.workers, []);
});

// ---------------------------------------------------------------------------
// 5. Vitthala International Exchange & Sunka Tolls
// ---------------------------------------------------------------------------

test('QA Vitthala: porcelain and horse are vitthala_only in all five internal bazaars and buyable in Vitthala', () => {
  const internal = RING.filter((d) => d !== 'vitthala_bazaar');
  assert.equal(internal.length, 5);

  for (const at of internal) {
    for (const good of ['porcelain', 'horse'] as const) {
      const s = rich(3, { at });
      assert.deepEqual(
        dispatch(s, { t: 'buy', good, qty: 1 }),
        [{ t: 'refused', reason: 'vitthala_only' }],
        `${good} must be refused at ${at}`,
      );
      assert.equal(s.inv[good], 0);
    }
  }

  for (const good of ['porcelain', 'horse'] as const) {
    const s = rich(3, { at: 'vitthala_bazaar' });
    const ev = dispatch(s, { t: 'buy', good, qty: 1 });
    assert.equal(ev[0]?.t, 'traded', `${good} must be purchasable in Vitthala Bazaar`);
    assert.equal(s.inv[good], 1);
  }
  assert.deepEqual(visibleGoods(rich(3)), GOODS);
});

test('QA Sunka tolls: only the two Vitthala entrances are gated, all internal roads are ungated', () => {
  const gated = new Set([
    ['moorish_quarter', 'vitthala_bazaar'].sort().join('|'),
    ['soolai_bazaar', 'vitthala_bazaar'].sort().join('|'),
  ]);

  for (let i = 0; i < RING.length; i++) {
    const a = RING[i]!;
    const b = RING[(i + 1) % RING.length]!;
    const key = [a, b].sort().join('|');
    assert.equal(isGated(a, b), gated.has(key), `${a} <-> ${b} (forward)`);
    assert.equal(isGated(b, a), gated.has(key), `${b} <-> ${a} (reverse)`);
  }

  const internalRoads: readonly [DistrictId, DistrictId][] = [
    ['hampi_bazaar', 'krishna_bazaar'],
    ['krishna_bazaar', 'pan_supari'],
    ['pan_supari', 'moorish_quarter'],
    ['soolai_bazaar', 'hampi_bazaar'],
  ];
  for (const [a, b] of internalRoads) {
    assert.equal(isGated(a, b), false, `internal road ${a} <-> ${b} must be ungated`);
    assert.equal(isGated(b, a), false, `internal road ${b} <-> ${a} must be ungated`);
  }
});

test('QA Sunka tolls: travelling through either Vitthala entrance charges tollDue, internal roads charge zero', () => {
  for (const from of ['soolai_bazaar', 'moorish_quarter'] as const) {
    const s = rich(4, { at: from });
    const due = tollDue(s);
    const before = s.cash;
    const ev = dispatch(s, { t: 'travel', to: 'vitthala_bazaar' });
    assert.deepEqual(ev, [{ t: 'moved', to: 'vitthala_bazaar', toll: due }]);
    assert.equal(s.at, 'vitthala_bazaar');
    assert.equal(s.cash, before - due);
    assert.ok(due >= C.tollFlat);
    assert.equal(s.watches, C.watches - 1);
  }

  const internalRoads: readonly [DistrictId, DistrictId][] = [
    ['hampi_bazaar', 'krishna_bazaar'],
    ['krishna_bazaar', 'pan_supari'],
    ['pan_supari', 'moorish_quarter'],
    ['soolai_bazaar', 'hampi_bazaar'],
  ];
  for (const [from, to] of internalRoads) {
    const s = rich(4, { at: from });
    const before = s.cash;
    assert.deepEqual(dispatch(s, { t: 'travel', to }), [{ t: 'moved', to, toll: 0 }]);
    assert.equal(s.cash, before);
    assert.equal(s.at, to);
    assert.equal(s.watches, C.watches - 1);
  }
});
