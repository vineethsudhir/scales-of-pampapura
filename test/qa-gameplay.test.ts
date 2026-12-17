import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { C, DEEDS, FEATURE, GOALS, GOODS, RING, WORKERS_LIST, WORKER } from '../src/sim/data.ts';
import type { DeedDef, DeedId, DistrictId, Feature, Stage } from '../src/sim/data.ts';
import {
  createGame,
  dailyCost,
  dispatch,
  districtBlock,
  featureUnlocked,
  isGated,
  netWorth,
  nextGoal,
  portalBlock,
  ringDistance,
  tollDue,
  visibleGoods,
  workWage,
} from '../src/sim/engine.ts';
import type { SimEvent, SimState } from '../src/sim/engine.ts';
import { PlayerController } from '../src/engine/player.ts';
import { LOCK_NAME, lockAsk, REFUSAL_TEXT, UNLOCK_TEXT } from '../src/ui/text.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { UiCallbacks } from '../src/ui/ui.ts';
import { WONDERS } from '../src/ui/wonders.ts';
import { DISTRICTS, groundY, PLACES, PORTALS } from '../src/world/layout.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { stage: 3 as const, cash: 1e5, maryada: 100, cart: 2, loan: null }, p);

const mkUi = () => {
  const root = { innerHTML: '', addEventListener() {} };
  const ui = new GameUI(root as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  return { root, ui };
};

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

    // Every outside destination is refused with its own lock and costs nothing
    for (const dest of RING.filter((d) => d !== 'hampi_bazaar')) {
      assert.deepEqual(
        dispatch(s, { t: 'travel', to: dest }),
        [{ t: 'refused', reason: districtBlock(s, dest) }],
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

    // Every panel command that waits says so
    for (const c of [{ t: 'borrow', amount: 50 }, { t: 'endow' }, { t: 'upgradeCart' }, { t: 'acceptContract' }] as const)
      assert.deepEqual(dispatch(s, c), [{ t: 'refused', reason: 'stage_locked' }], c.t);
    assert.equal(s.loan, null);
  }
});

// ---------------------------------------------------------------------------
// 2. Progression (Issue #2): four stages, each with one plain goal and a day that opens it anyway
// ---------------------------------------------------------------------------

const opened = (ev: SimEvent[]) => ev.flatMap((e) => (e.t === 'stageUp' ? [e.stage] : []));
/** A trader who meets GOALS[stage] exactly, `short` of one count, before that goal's fallback day. */
const ready = (stage: Stage, short: Partial<Record<'worth' | 'worked' | 'bought' | 'sales', number>> = {}) => {
  const need = { worth: 0, worked: 0, bought: 0, sales: 0, ...GOALS[stage]!.need };
  return Object.assign(createGame(1), {
    stage, cash: need.worth - (short.worth ?? 0), workedCount: need.worked - (short.worked ?? 0),
    boughtCount: need.bought - (short.bought ?? 0), soldCount: need.sales - (short.sales ?? 0),
  });
};
/** A command that changes neither coin nor counts. */
const nudge = (s: SimState) => dispatch(s, { t: 'travel', to: 'krishna_bazaar' });

test('QA progression: every goal opens on its exact counts, not one short, one stage at a time', () => {
  for (const stage of [1, 2] as const) {
    assert.deepEqual(opened(nudge(ready(stage))), [stage + 1]);
    for (const id of Object.keys(GOALS[stage]!.need)) {
      const s = ready(stage, { [id]: 1 });
      assert.deepEqual(opened(nudge(s)), [], `stage ${stage} one ${id} short`);
      assert.deepEqual(nextGoal(s)!.left.map((l) => [l.id, l.need - l.have]), [[id, 1]]);
    }
  }
  // Stage 0 has nowhere to walk, so its last shift is the trigger
  const s = ready(0, { worked: 1 });
  assert.deepEqual(opened(dispatch(s, { t: 'work' })), [1]);
  // A rich newcomer still meets the districts one command at a time
  const rush = Object.assign(createGame(1), { cash: 1e4, workedCount: 9, boughtCount: 9, soldCount: 9 });
  assert.deepEqual([1, 2, 3, 4].map(() => opened(dispatch(rush, { t: 'buy', good: 'pepper', qty: 1 }))), [[1], [2], [3], []]);
  assert.equal(nextGoal(rush), null);
});

test('QA progression: an idle trader is let through on the fallback mornings', () => {
  const s = createGame(11);
  const days: number[] = [];
  while (!s.ending) {
    if (s.destitute) dispatch(s, { t: 'porter' });
    if (opened(dispatch(s, { t: 'endDay' })).length) days.push(s.day);
  }
  assert.deepEqual(days, GOALS.map((g) => g.byDay));
});

test('QA progression: featureUnlocked is the panel table, and the sim refuses exactly what it hides', () => {
  const want: Record<Feature, [Stage, number]> = { map: [1, 0], cart: [1, 3], hire: [2, 0], endow: [2, 0], contracts: [2, 6], credit: [3, 0] };
  assert.deepEqual(FEATURE, want);
  const cmd = { cart: { t: 'upgradeCart' }, hire: { t: 'hire', worker: 'stall_attendant' }, endow: { t: 'endow' }, contracts: { t: 'acceptContract' }, credit: { t: 'borrow', amount: 50 } } as const;
  for (const stage of [0, 1, 2, 3] as const) for (const soldCount of [0, 2, 3, 5, 6]) {
    const s = () => rich(1, { stage, soldCount, cart: 0 });
    for (const [f, c] of Object.entries(cmd) as [keyof typeof cmd, (typeof cmd)[keyof typeof cmd]][]) {
      const open = stage >= want[f][0] && soldCount >= want[f][1];
      assert.equal(featureUnlocked(s(), f), open);
      const first = dispatch(s(), c)[0]!;
      assert.equal(first.t === 'refused' && first.reason === 'stage_locked', !open, `${f} at stage ${stage}, ${soldCount} sales`);
    }
  }
});

test('QA progression: a feature that opens on a sale is announced once, on that sale', () => {
  const s = rich(1, { stage: 2, soldCount: 2, day: 2, cash: 0, inv: { ...createGame(1).inv, pepper: 9 } });
  const said = Array.from({ length: 5 }, () => dispatch(s, { t: 'sell', good: 'pepper', qty: 1 }).flatMap((e) => (e.t === 'unlocked' ? [e.feature] : [])));
  assert.deepEqual(said, [['cart'], [], [], ['contracts'], []]);
  for (const f of said.flat()) assert.ok(UNLOCK_TEXT[f], `${f} has a toast`);
});

// ---------------------------------------------------------------------------
// 3. Labour (Time for Money)
// ---------------------------------------------------------------------------

test('QA labour: work spends a watch, pays workWage (scaling with cart), teaches time_for_money, refuses at zero watches', () => {
  const s = rich(5, { cart: 0 });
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

  // Owning a handcart or ox-cart increases hauling pay; Royal Centre / Vitthala add +4
  assert.equal(workWage(rich(5, { cart: 0 })), C.workWage);
  assert.equal(workWage(rich(5, { cart: 1 })), C.workWage + 8);
  assert.equal(workWage(rich(5, { cart: 2 })), C.workWage + 18);
  const premium = rich(5, { at: 'pan_supari', cart: 0 });
  const premiumCash = premium.cash;
  const premiumEv = dispatch(premium, { t: 'work' });
  assert.deepEqual(premiumEv.at(-1), { t: 'worked', wage: C.workWage + 4 });
  assert.equal(premium.cash, premiumCash + C.workWage + 4);
});

test('QA labour cap: pure 28-day wage worker survives without destitution yet stays below the Council threshold', () => {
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
    const early = rich(1, { stage: (def.minStage - 1) as Stage });
    assert.deepEqual(
      dispatch(early, { t: 'hire', worker }),
      [{ t: 'refused', reason: 'stage_locked' }],
      `${worker} must wait for Stage ${def.minStage}`,
    );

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
  for (const worker of WORKERS_LIST.filter((w) => WORKER[w].dailyWage > 0)) {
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

// ---------------------------------------------------------------------------
// 6. Closed districts (Issue #1, part 2): one rule, visible and solid in the world
// ---------------------------------------------------------------------------

const STAGES = [0, 1, 2, 3] as const;
const OPEN_AT: Record<DistrictId, Stage> = {
  hampi_bazaar: 0, krishna_bazaar: 1, pan_supari: 2, moorish_quarter: 2, vitthala_bazaar: 3, soolai_bazaar: 2,
};
const LOCKS = { 1: 'krishna_locked', 2: 'city_locked', 3: 'vitthala_locked' } as const;

test('QA gating: districtBlock is the access table, and travel refuses with exactly its reason at no cost', () => {
  for (const stage of STAGES) for (const d of RING) {
    const want = stage >= OPEN_AT[d] ? null : LOCKS[OPEN_AT[d] as 1 | 2 | 3];
    assert.equal(districtBlock({ stage }, d), want, `stage ${stage} ${d}`);
    for (const at of RING.filter((x) => ringDistance(x, d) === 1 && stage >= OPEN_AT[x])) {
      const s = rich(1, { stage, at });
      const before = JSON.stringify(s);
      const ev = dispatch(s, { t: 'travel', to: d });
      if (want) {
        assert.deepEqual(ev, [{ t: 'refused', reason: want }]);
        assert.equal(JSON.stringify(s), before, 'a refusal changes nothing, including the RNG');
      } else assert.equal(ev.at(-1)?.t, 'moved');
    }
  }
});

test('QA gating: portals open the Krishna road first, then the city roads, then the two toll gates', () => {
  const closed = (stage: Stage) => PORTALS.flatMap((_, i) => (portalBlock({ stage }, i) ? [i] : []));
  assert.deepEqual(closed(0), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(closed(1), [1, 2, 3, 4, 5]);
  assert.deepEqual(closed(2), PORTALS.flatMap((p, i) => (p.gate ? [i] : [])));
  assert.deepEqual(closed(3), []);
});

/** Walks from a district's side of portal i straight at it for `secs`; returns reported portals and whether the line was crossed. */
function walkInto(i: number, me: DistrictId, stage: Stage, secs: number, offset = 0) {
  const p = PORTALS[i]!;
  const spawn = DISTRICTS.find((d) => d.id === me)!.spawn;
  const side = Math.sign(p.axis === 'x' ? spawn[0] - p.x : spawn[1] - p.z);
  const c = new PlayerController(me);
  c.portalClosed = (k) => portalBlock({ stage }, k) !== null;
  if (p.axis === 'x') { c.x = p.x + side * 8; c.z = p.z + offset; } else { c.z = p.z + side * 8; c.x = p.x + offset; }
  const hits: number[] = [];
  let depth = 8;
  for (let t = 0; t < secs; t += 1 / 60) {
    const ev = c.step(1 / 60, p.axis === 'x' ? -side : 0, p.axis === 'z' ? -side : 0, me);
    if (ev) hits.push(ev.portalIndex);
    depth = Math.min(depth, (p.axis === 'x' ? c.x - p.x : c.z - p.z) * side);
  }
  return { hits, depth, c };
}

test('QA barricades: a closed portal is solid, refuses once per push, and never moves the trader backwards', () => {
  for (const [i, p] of PORTALS.entries()) for (const me of [RING[i]!, RING[(i + 1) % RING.length]!]) {
    for (const stage of STAGES) {
      if (!portalBlock({ stage }, i)) continue;
      for (let offset = -p.half + 0.5; offset <= p.half - 0.5; offset += 0.5) {
        const { hits, depth } = walkInto(i, me, stage, 2.5, offset);
        assert.deepEqual(hits, [i], `portal ${i} from ${me} at ${offset}: one toast in 2.5 s`);
        assert.ok(depth >= (p.gate ? 5 : 0.4), `portal ${i} from ${me} reached ${depth}`);
      }
      assert.equal(walkInto(i, me, stage, 5.5).hits.length, 2, 'a second push after 2.8 s is answered again');
    }
  }
});

test('QA barricades: the same roads open the moment the stage rises', () => {
  for (const [i, stage] of [[0, 1], [5, 2]] as const) {
    const { hits, depth } = walkInto(i, 'hampi_bazaar', stage, 1.6);
    assert.deepEqual(hits.slice(0, 1), [i]);
    assert.ok(depth < 0, 'the trader walks over the line');
  }
});

test('QA barricades: the guard at a closed road or gate can be spoken to, an open city road has no prompt', () => {
  const at = (i: number, me: DistrictId, stage: Stage) => walkInto(i, me, stage, 2.5).c.findNearestInteractable(me);
  assert.equal(at(0, 'hampi_bazaar', 0)?.portalIndex, 0);
  assert.equal(at(5, 'hampi_bazaar', 0)?.portalIndex, 5);
  const c = new PlayerController('hampi_bazaar');
  c.x = -36; c.z = -4;
  assert.notEqual(c.findNearestInteractable('hampi_bazaar')?.kind, 'gate');
  for (const [i, me] of [[3, 'moorish_quarter'], [4, 'soolai_bazaar']] as const) {
    assert.equal(at(i, me, 2)?.portalIndex, i);
  }
});

test('QA gating UI: the HUD, map, gate prompt and refusal all state the same next goal and drop it once open', () => {
  for (const stage of STAGES) {
    const { root, ui } = mkUi();
    const s = Object.assign(createGame(1), { stage });
    const goal = nextGoal(s), def = GOALS[stage];
    ui.setPanel({ kind: 'map' }, s);
    const map = root.innerHTML;
    assert.equal(map.split('🔒 Closed').length - 1, RING.filter((d) => districtBlock(s, d)).length);
    assert.equal((map.match(/data-act="fast-travel"/g) ?? []).length, [0, 1, 2, 2][stage]);

    ui.setPanel({ kind: 'none' }, s);
    ui.render(s, { kind: 'gate', label: 'Talarigatta Toll Gate', portalIndex: 4, dist: 1 });
    assert.equal(root.innerHTML.includes('Talarigatta Toll Gate closed'), stage < 3);
    if (!goal || !def) { assert.doesNotMatch(map + root.innerHTML, /🔒|CLOSED|Next:/); continue; }
    for (const html of [map, root.innerHTML]) {
      assert.ok(html.includes(LOCK_NAME[goal.lock]) && html.includes(`Day ${goal.byDay}`));
      for (const l of goal.left) assert.ok(html.includes(`${l.have}/${l.need}`), `${l.id} count`);
    }
    assert.equal(goal.left.length, Object.keys(def.need).length, 'a fresh purse meets none of it');
    ui.onSimEvents([{ t: 'refused', reason: goal.lock }], s);
    assert.ok(root.innerHTML.includes(`Reach ${def.need.worth}p worth to open ${LOCK_NAME[goal.lock]}.`));
    assert.equal(lockAsk(Object.assign(s, { cash: 1e4 }), goal.lock), stage ? `Make ${def.need.sales} sales at a profit` : 'Work 3 shifts');
  }
});

test('QA gating: no file outside src/sim decides access from the stage', () => {
  for (const f of ['src/main.ts', 'src/ui/ui.ts', 'src/engine/player.ts', 'src/world/world.ts', 'src/world/barricades.ts']) {
    const src = readFileSync(f, 'utf8');
    assert.doesNotMatch(src, /stage\s*(<|===?|>=?)[^\n]*(vitthala_bazaar|hampi_bazaar)|(vitthala_bazaar|hampi_bazaar)'[^\n]*stage\s*(<|===?|>=?)/, f);
  }
  assert.doesNotMatch(readFileSync('src/main.ts', 'utf8'), /state\.stage\s*(<|===?|>)/);
});

test('QA audio UI: Ledger holds both volume buttons, the HUD gains no button, and mute redraws them', () => {
  const { root, ui } = mkUi();
  const s = rich(1);
  ui.audio = { music: 1, sfx: 3, muted: false };
  ui.setPanel({ kind: 'ledger' }, s);
  assert.match(root.innerHTML, /data-bus="music">Music ▮▯▯</);
  assert.match(root.innerHTML, /data-bus="sfx">Effects ▮▮▮</);
  ui.audio = { music: 1, sfx: 3, muted: true };
  ui.render(s, null);
  assert.match(root.innerHTML, /Music ▯▯▯</);
  ui.setPanel({ kind: 'none' }, s);
  const bar = root.innerHTML.split('ht-actionbar')[1]!;
  assert.equal(bar.split('<button').length - 1, 6);
  assert.match(bar, /Sound: Off/);
});

// ---------------------------------------------------------------------------
// 7. Quiet start, monument deeds and the hilltop stall (Issue #2)
// ---------------------------------------------------------------------------

const ECONOMICS = /capital|arbitrage|insight|reflection|labou?r|liquidity|leverage|opportunity cost|employer|modern|lesson|econom/i;
const words = (html: string) => html.replace(/<(details|summary)[\s\S]*?<\/details>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

test('QA quiet start: title, HUD and every Stage 0 panel are short, unlabelled and free of locked buttons', () => {
  const { root, ui } = mkUi();
  const s = createGame(1);
  ui.setPanel({ kind: 'title', hasSave: false, seed: 1 }, s);
  assert.ok(words(root.innerHTML) <= 30, `title is ${words(root.innerHTML)} words`);
  assert.doesNotMatch(root.innerHTML, ECONOMICS);

  ui.setPanel({ kind: 'none' }, s);
  ui.onSimEvents(dispatch(s, { t: 'work' }), s); // teaches time_for_money, silently
  assert.match(root.innerHTML, /A good shift: \+18p\./);
  assert.ok(words(root.innerHTML) <= 50, `HUD is ${words(root.innerHTML)} words`);
  assert.deepEqual([...root.innerHTML.matchAll(/data-act="([\w-]+)"/g)].map((m) => m[1]), ['open-trade', 'open-work', 'end-day', 'audio']);

  const panels = [{ kind: 'trade' }, { kind: 'work' }, { kind: 'ledger' }, { kind: 'guild' }, { kind: 'npc', npcId: 'gauramma_settiti' }, { kind: 'wonder', wonderId: 'gopuram_virupaksha' }, { kind: 'wonder', wonderId: 'hemakuta_hill' }] as const;
  for (const p of panels) {
    ui.setPanel(p, s);
    const body = root.innerHTML.slice(root.innerHTML.search(/ht-backdrop|ht-dialogue-wrap/));
    assert.doesNotMatch(body, ECONOMICS, p.kind);
    assert.doesNotMatch(body, /data-act="(hire-worker|open-guild|borrow|endow|upgrade-cart|accept-contract)"/, p.kind);
    assert.ok(words(body) <= 75, `${p.kind} is ${words(body)} words`);
  }
});

test('QA quiet lessons: insights never toast, and wait closed in the Ledger from Stage 2', () => {
  for (const stage of STAGES) {
    const { root, ui } = mkUi();
    const s = rich(1, { stage, insights: ['spatial_arbitrage', 'employer_risk'] });
    ui.setPanel({ kind: 'none' }, s);
    ui.onSimEvents([{ t: 'insight', id: 'employer_risk' }], s);
    assert.doesNotMatch(root.innerHTML, /ht-toast/);
    ui.setPanel({ kind: 'ledger' }, s);
    assert.equal(/<details class="ht-box"><summary><b>Reflections/.test(root.innerHTML), stage >= 2);
  }
});

test('QA deeds: each pays its table once a day, in its own district, without touching the RNG', () => {
  for (const id of Object.keys(DEEDS) as DeedId[]) {
    const d: DeedDef = DEEDS[id];
    for (const at of RING) {
      const s = rich(1, { at, maryada: 20 });
      const { cash, rng } = s;
      const ev = dispatch(s, { t: 'deed', id });
      if (!d.at.includes(at)) { assert.deepEqual(ev, [{ t: 'refused', reason: 'deed_away' }]); continue; }
      assert.deepEqual(ev, [{ t: 'deed', id, coin: d.coin, maryada: d.maryada }]);
      assert.deepEqual([s.cash, s.watches, s.maryada, s.rng], [cash + d.coin, C.watches - d.watches, 20 + d.maryada, rng]);
      assert.deepEqual(dispatch(s, { t: 'deed', id }), [{ t: 'refused', reason: 'deed_done' }]);
      dispatch(s, { t: 'endDay' });
      assert.equal(dispatch(s, { t: 'deed', id })[0]?.t, 'deed', 'open again at dawn');
    }
    const at = d.at[0]!;
    if (d.coin < 0) assert.deepEqual(dispatch(rich(1, { at, cash: -d.coin - 1 }), { t: 'deed', id }), [{ t: 'refused', reason: 'cash' }]);
    if (d.watches) assert.deepEqual(dispatch(rich(1, { at, watches: 0 }), { t: 'deed', id }), [{ t: 'refused', reason: 'no_watches' }]);
  }
});

test('QA deeds: every deed is offered by a monument standing in each of its districts, at most two at a time', () => {
  const monuments = (d: DistrictId) => {
    const home = DISTRICTS.find((x) => x.id === d)!;
    return new Set(PLACES.filter((p) => p.m in WONDERS && DISTRICTS.reduce((a, b) => (Math.hypot(p.x - b.spawn[0], p.z - b.spawn[1]) < Math.hypot(p.x - a.spawn[0], p.z - a.spawn[1]) ? b : a)) === home).map((p) => p.m as string));
  };
  for (const [id, d] of Object.entries(DEEDS) as [DeedId, DeedDef][]) for (const at of d.at)
    assert.ok([...monuments(at)].some((m) => (WONDERS[m]!.deeds as readonly string[]).includes(id)), `${id} has no monument in ${at}`);
  const { root, ui } = mkUi();
  for (const [wonderId, w] of Object.entries(WONDERS)) {
    assert.ok(w.deeds.length <= 2 && w.line.length <= 90, wonderId);
    for (const at of RING) {
      ui.setPanel({ kind: 'wonder', wonderId }, rich(1, { at }));
      const shown = [...root.innerHTML.matchAll(/data-deed="(\w+)"/g)].map((m) => m[1]);
      assert.deepEqual(shown, w.deeds.filter((id) => (DEEDS[id] as DeedDef).at.includes(at)));
    }
  }
});

test('QA stall: 90p buys exactly 12p every night in every era, no loss day, no walkout, +1 Maryada', () => {
  const def = WORKER.stall_attendant;
  const s = Object.assign(createGame(1), { stage: 2 as const, cash: def.hireCost + 20, day: 5 });
  const worth = netWorth(s);
  assert.deepEqual(dispatch(s, { t: 'hire', worker: def.id }), [{ t: 'hired', worker: def.id }]);
  assert.equal(netWorth(s), worth, 'the pitch is an asset, so opening it never sets a goal back');
  while (!s.ending) {
    const m = s.maryada;
    s.cash = C.living; // a bare purse
    const ev = dispatch(s, { t: 'endDay' });
    assert.deepEqual(dayEnded(ev).payroll, [{ worker: def.id, revenue: 12, wage: 0, net: 12 }]);
    assert.equal(dayEnded(ev).walkout, false);
    assert.equal(s.maryada, Math.min(100, m + 1));
  }
  assert.equal(s.ending, 'chandragiri');
  assert.ok(!s.insights.includes('employer_risk'));
});

test('QA stall: when payroll fails the paid workers leave and the stall stays', () => {
  const s = rich(1, { cash: 0, cart: 0, maryada: 50, workers: ['stall_attendant', 'caravan_agent'] });
  const at = { ...s, rng: 0 };
  let seen = false;
  for (let seed = 1; seed <= 50; seed++) {
    const t: SimState = JSON.parse(JSON.stringify({ ...at, rng: seed }));
    if (dayEnded(dispatch(t, { t: 'endDay' })).walkout) { seen = true; assert.deepEqual(t.workers, t.destitute ? [] : ['stall_attendant']); }
  }
  assert.ok(seen);
});

test('QA stall: the hill stair climbs from the road to the terrace, where the shrine panel opens', () => {
  const hill = PLACES.find((p) => p.m === 'hemakuta_hill')!;
  const c = new PlayerController('hampi_bazaar');
  c.x = hill.x + 8; c.z = hill.z;
  assert.equal(groundY(c.x, c.z), 0);
  let y = 0;
  for (let t = 0; t < 3; t += 1 / 60) {
    c.step(1 / 60, -1, 0, 'hampi_bazaar');
    const next = groundY(c.x, c.z);
    assert.ok(next >= y && next - y < 0.4, 'no jumps');
    y = next;
  }
  assert.equal(y, 2.4, 'on the terrace');
  assert.equal(c.findNearestInteractable('hampi_bazaar')?.wonderId, 'hemakuta_hill');

  const { root, ui } = mkUi();
  for (const [stage, workers, want] of [[1, [], /^(?!.*stall_attendant)(?!.*garland stall)/s], [2, [], /data-worker="stall_attendant"[^>]*>Open a garland stall · −90p · \+12p every night/], [2, ['stall_attendant'], /Your garland stall · \+12p every night/]] as const) {
    ui.setPanel({ kind: 'wonder', wonderId: 'hemakuta_hill' }, rich(1, { stage, workers: [...workers] }));
    assert.match(root.innerHTML, want);
    ui.setPanel({ kind: 'work' }, rich(1, { stage, workers: [...workers] }));
    assert.equal(root.innerHTML.includes('Hilltop Garland Stall'), stage >= 2, 'also in Work & Hire');
  }
});

test('QA copy: every refusal the sim can give has a line', () => {
  const src = readFileSync('src/sim/engine.ts', 'utf8');
  const reasons = new Set([...src.matchAll(/(?:no\(|return )'([a-z]\w+)'/g)].map((m) => m[1]!));
  assert.ok(reasons.size > 12);
  for (const r of reasons) assert.ok(r in LOCK_NAME || r in REFUSAL_TEXT, r);
});
