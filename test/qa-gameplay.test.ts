import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { C, DEEDS, DISTRICT_IDS, FEATURE, GOODS, RING, WORKERS_LIST, WORKER } from '../src/sim/data.ts';
import type { DeedDef, DeedId, DistrictId, Feature } from '../src/sim/data.ts';
import {
  createGame,
  dailyCost,
  dispatch,
  distance,
  districtBlock,
  featureUnlocked,
  isGated,
  netWorth,
  portalBlock,
  tollDue,
  visibleGoods,
  workWage,
} from '../src/sim/engine.ts';
import type { SimEvent, SimState } from '../src/sim/engine.ts';
import { blockedAt, PlayerController, WADE_PACE } from '../src/engine/player.ts';
import { LOCK_LEVEL, lockText, REFUSAL_TEXT } from '../src/ui/text.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { UiCallbacks } from '../src/ui/ui.ts';
import { WONDERS } from '../src/ui/wonders.ts';
import { DISTRICTS, DOORS, doorstep, groundY, inTank, KAMALAPURA_TANK, onCanal, onRoad, PLACES, portalEnds, PORTALS, RIVER_Z, wadeAt } from '../src/world/layout.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { level: 10, cash: 1e5, maryada: 100, cart: 2, loan: null }, p);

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
// 1. Level 1 onboarding lock
// ---------------------------------------------------------------------------

test('QA Level 1: fresh game is debt-free, locked to Hampi Bazaar, starter goods only, no credit', () => {
  for (const seed of [1, 7, 42]) {
    const s = createGame(seed);
    assert.equal(s.level, 1);
    assert.equal(s.loan, null);
    assert.equal(s.at, 'hampi_bazaar');
    assert.equal(s.day, 1);
    assert.deepEqual(visibleGoods(s), ['betel', 'pepper']);

    // Every outside destination is refused with its own lock and costs nothing
    for (const dest of RING.filter((d) => d !== 'hampi_bazaar')) {
      assert.deepEqual(
        dispatch(s, { t: 'travel', to: dest }),
        [{ t: 'refused', reason: districtBlock(s, dest) }],
        `travel to ${dest} must be refused on Level 1`,
      );
    }
    assert.equal(s.at, 'hampi_bazaar');
    assert.equal(s.watches, C.watches);

    // Only betel & pepper are buyable; all other goods are level_locked
    assert.equal(s.cash >= 0, true);
    for (const good of ['textile', 'porcelain', 'gem', 'horse'] as const) {
      assert.deepEqual(
        dispatch(s, { t: 'buy', good, qty: 1 }),
        [{ t: 'refused', reason: 'level_locked' }],
        `${good} must wait on Level 1`,
      );
    }
    assert.equal(dispatch(s, { t: 'buy', good: 'betel', qty: 1 })[0]?.t, 'traded');
    assert.equal(dispatch(s, { t: 'buy', good: 'pepper', qty: 1 })[0]?.t, 'traded');
    assert.equal(s.level, 1, 'buying alone must not advance without working');

    // Every panel command that waits says so
    for (const c of [{ t: 'borrow', amount: 50 }, { t: 'endow' }, { t: 'upgradeCart' }, { t: 'acceptContract' }] as const)
      assert.deepEqual(dispatch(s, c), [{ t: 'refused', reason: 'level_locked' }], c.t);
    assert.equal(s.loan, null);
  }
});

// ---------------------------------------------------------------------------
// 2. Panels follow the level (the levels themselves are covered in levels.test.ts)
// ---------------------------------------------------------------------------

test('QA progression: featureUnlocked is the panel table, and the sim refuses exactly what it hides', () => {
  const want: Record<Feature, number> = { map: 3, cart: 4, hire: 5, endow: 5, stands: 5, contracts: 7, credit: 10, auctions: 10 };
  assert.deepEqual(FEATURE, want);
  const cmd = { cart: { t: 'upgradeCart' }, hire: { t: 'hire', worker: 'porter' }, endow: { t: 'endow' }, stands: { t: 'rentStand' }, contracts: { t: 'acceptContract' }, credit: { t: 'borrow', amount: 50 } } as const;
  for (let level = 1; level <= 20; level++) {
    const s = () => rich(1, { level, cart: 0 });
    for (const [f, c] of Object.entries(cmd) as [keyof typeof cmd, (typeof cmd)[keyof typeof cmd]][]) {
      const open = level >= want[f];
      assert.equal(featureUnlocked(s(), f), open);
      const first = dispatch(s(), c)[0]!;
      assert.equal(first.t === 'refused' && first.reason === 'level_locked', !open, `${f} at level ${level}`);
    }
  }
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
      assert.ok(dispatch(s, { t: 'work' }).some((e) => e.t === 'worked'));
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

test('QA hiring: every worker deducts hireCost and enforces level, Maryada, cash, and duplicate gates', () => {
  for (const worker of WORKERS_LIST) {
    const def = WORKER[worker];

    // Stage gate
    const stageLocked = rich(1, { level: 1, cash: 1e5, maryada: 100 });
    assert.deepEqual(
      dispatch(stageLocked, { t: 'hire', worker }),
      [{ t: 'refused', reason: 'level_locked' }],
      `${worker} must wait on Level 1`,
    );
    const early = rich(1, { level: def.minLevel - 1 });
    assert.deepEqual(
      dispatch(early, { t: 'hire', worker }),
      [{ t: 'refused', reason: 'level_locked' }],
      `${worker} must wait for Level ${def.minLevel}`,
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
    const exact = rich(1, { level: 10, cash: def.hireCost, maryada: def.minMaryada });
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

const LEVELS_TRIED = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 20] as const;
const OPEN_AT: Record<DistrictId, number> = {
  hampi_bazaar: 1, krishna_bazaar: 3, pan_supari: 5, moorish_quarter: 5, vitthala_bazaar: 10, soolai_bazaar: 5, kamalapura: 7, anegundi: 11,
};
const LOCKS: Record<number, string> = { 3: 'krishna_locked', 5: 'city_locked', 7: 'kamalapura_locked', 10: 'vitthala_locked', 11: 'anegundi_locked' };

test('QA gating: districtBlock is the access table, and travel refuses with exactly its reason at no cost', () => {
  for (const level of LEVELS_TRIED) for (const d of DISTRICT_IDS) {
    const want = level >= OPEN_AT[d] ? null : LOCKS[OPEN_AT[d]];
    assert.equal(districtBlock({ level }, d), want, `level ${level} ${d}`);
    for (const at of DISTRICT_IDS.filter((x) => distance(x, d) === 1 && level >= OPEN_AT[x])) {
      const s = rich(1, { level, at });
      const before = JSON.stringify(s);
      const ev = dispatch(s, { t: 'travel', to: d });
      if (want) {
        assert.deepEqual(ev, [{ t: 'refused', reason: want }]);
        assert.equal(JSON.stringify(s), before, 'a refusal changes nothing, including the RNG');
      } else assert.equal(ev[0]?.t, 'moved');
    }
  }
});

test('QA gating: portals open the Krishna road, the city roads, the Kamalapura arch, the toll gates, then the ferry', () => {
  const closed = (level: number) => PORTALS.flatMap((p, i) => (portalBlock({ level }, p.edge) ? [i] : []));
  assert.deepEqual(closed(2), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(closed(4), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(closed(6), [3, 4, 6, 7, 8]);
  assert.deepEqual(closed(9), [...PORTALS.flatMap((p, i) => (p.gate ? [i] : [])), 7, 8]);
  assert.deepEqual(closed(10), [7, 8]);
  assert.deepEqual(closed(11), []);
});

/** Walks from a district's side of portal i straight at it for `secs`; returns reported portals and whether the line was crossed. */
function walkInto(i: number, me: DistrictId, level: number, secs: number, offset = 0) {
  const p = PORTALS[i]!;
  const spawn = DISTRICTS.find((d) => d.id === me)!.spawn;
  const side = Math.sign(p.axis === 'x' ? spawn[0] - p.x : spawn[1] - p.z);
  const c = new PlayerController(me);
  c.portalClosed = (k) => portalBlock({ level }, PORTALS[k]!.edge) !== null;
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
  for (const [i, p] of PORTALS.entries()) for (const me of p.ferry ? [portalEnds(p)[p.face ?? 0]] : portalEnds(p)) {
    for (const level of LEVELS_TRIED) {
      if (!portalBlock({ level }, p.edge) || districtBlock({ level }, me)) continue;
      for (let offset = -p.half + 0.5; offset <= p.half - 0.5; offset += 0.5) {
        const { hits, depth } = walkInto(i, me, level, 2.5, offset);
        assert.deepEqual(hits, [i], `portal ${i} from ${me} at ${offset}: one toast in 2.5 s`);
        assert.ok(depth >= (p.gate ? 5 : 0.4), `portal ${i} from ${me} reached ${depth}`);
      }
      assert.equal(walkInto(i, me, level, 5.5).hits.length, 2, 'a second push after 2.8 s is answered again');
    }
  }
});

test('QA barricades: the same roads open the moment the level rises', () => {
  for (const [i, level] of [[0, 3], [5, 5]] as const) {
    const { hits, depth } = walkInto(i, 'hampi_bazaar', level, 1.6);
    assert.deepEqual(hits.slice(0, 1), [i]);
    assert.ok(depth < 0, 'the trader walks over the line');
  }
});

test('QA barricades: the guard at a closed road or gate can be spoken to, an open city road has no prompt', () => {
  const at = (i: number, me: DistrictId, level: number) => walkInto(i, me, level, 2.5).c.findNearestInteractable(me);
  assert.equal(at(0, 'hampi_bazaar', 1)?.portalIndex, 0);
  assert.equal(at(5, 'hampi_bazaar', 1)?.portalIndex, 5);
  const c = new PlayerController('hampi_bazaar');
  c.x = -36; c.z = -4;
  assert.notEqual(c.findNearestInteractable('hampi_bazaar')?.kind, 'gate');
  for (const [i, me] of [[3, 'moorish_quarter'], [4, 'soolai_bazaar'], [6, 'pan_supari'], [7, 'vitthala_bazaar']] as const) {
    assert.equal(at(i, me, i === 6 ? 5 : i === 7 ? 10 : 9)?.portalIndex, i);
  }
  for (const [i, me] of [[7, 'vitthala_bazaar'], [8, 'anegundi']] as const) {
    const open = at(i, me, 11);
    assert.deepEqual([open?.kind, open?.portalIndex, open?.label], ['gate', i, 'Coracle Ferry'], 'an open ferry is still spoken to: Honna asks the fare');
  }
});

test('QA gating UI: map, prompt and refusal all answer a closed road with the same lock and level', () => {
  for (const level of LEVELS_TRIED) {
    const { root, ui } = mkUi();
    const s = Object.assign(createGame(1), { level, choices: ['patron', 'scribe'] });
    ui.setPanel({ kind: 'map' }, s);
    assert.equal(root.innerHTML.split('🔒').length - 1, DISTRICT_IDS.filter((d) => districtBlock(s, d)).length);
    assert.equal((root.innerHTML.match(/data-act="fast-travel"/g) ?? []).length, level < 3 ? 0 : level < 5 ? 1 : 2);
    ui.setPanel({ kind: 'none' }, s);
    ui.render(s, { kind: 'gate', label: 'Talarigatta Toll Gate', portalIndex: 4, dist: 1 });
    assert.ok(root.innerHTML.includes(level < 10 ? '[E] 🔒 Level 10' : '[E] Talarigatta Toll Gate'));
  }
  const { root, ui } = mkUi();
  ui.setPanel({ kind: 'none' }, createGame(1));
  for (const lock of ['krishna_locked', 'city_locked', 'kamalapura_locked', 'vitthala_locked', 'anegundi_locked'] as const) {
    ui.onSimEvents([{ t: 'refused', reason: lock }], createGame(1));
    assert.ok(root.innerHTML.includes(`<div class="ht-toast">${lockText(lock)}</div>`));
  }
});

test('QA gating: no file outside src/sim decides access from the level', () => {
  for (const f of ['src/main.ts', 'src/ui/ui.ts', 'src/engine/player.ts', 'src/world/world.ts', 'src/world/barricades.ts']) {
    const src = readFileSync(f, 'utf8');
    assert.doesNotMatch(src, /level\s*(<|===?|>=?)[^\n]*(vitthala_bazaar|hampi_bazaar)|(vitthala_bazaar|hampi_bazaar)'[^\n]*level\s*(<|===?|>=?)/, f);
  }
  assert.doesNotMatch(readFileSync('src/main.ts', 'utf8'), /state\.level\s*(<|===?|>)/);
});

test('QA audio UI: Ledger holds both volume buttons, the HUD gains no button, and mute redraws them', () => {
  const { root, ui } = mkUi();
  const s = rich(1, { choices: ['scribe'] }); // a crossroads would hold its card open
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
  assert.match(bar, /🔇/);
});

// ---------------------------------------------------------------------------
// 7. Quiet start, monument deeds and Hemakuta's stair (Issue #2)
// ---------------------------------------------------------------------------

const ECONOMICS = /capital|arbitrage|insight|reflection|labou?r|liquidity|leverage|opportunity cost|employer|modern|lesson|econom/i;

test('QA quiet start: no economics label, no locked button and no hidden feature on Level 1', () => {
  const { root, ui } = mkUi();
  const s = createGame(1);
  ui.setPanel({ kind: 'title', hasSave: false, seed: 1 }, s);
  assert.doesNotMatch(root.innerHTML, ECONOMICS);
  ui.setPanel({ kind: 'none' }, s);
  assert.deepEqual([...root.innerHTML.matchAll(/data-act="([\w-]+)"/g)].map((m) => m[1]), ['open-story', 'open-trade', 'open-work', 'end-day', 'audio']);
  ui.onSimEvents(dispatch(s, { t: 'work' }), s); // teaches time_for_money, silently
  assert.match(root.innerHTML, /ht-toast"><i class="ht-coin">🪙<\/i>\+18</);
  for (const p of [{ kind: 'trade' }, { kind: 'work' }, { kind: 'ledger' }, { kind: 'guild' }, { kind: 'story' }, { kind: 'npc', npcId: 'gauramma_settiti' }, { kind: 'wonder', wonderId: 'gopuram_virupaksha' }, { kind: 'wonder', wonderId: 'hemakuta_hill' }] as const) {
    ui.setPanel(p, s);
    const body = root.innerHTML.slice(root.innerHTML.search(/ht-backdrop|ht-dialogue-wrap/));
    assert.doesNotMatch(body, ECONOMICS, p.kind);
    assert.doesNotMatch(body, /data-act="(hire-worker|open-guild|borrow|endow|upgrade-cart|accept-contract)"/, p.kind);
  }
});

test('QA quiet lessons: insights never toast, and wait closed in the Ledger from Level 5', () => {
  for (const level of LEVELS_TRIED) {
    const { root, ui } = mkUi();
    const s = rich(1, { level, insights: ['spatial_arbitrage', 'employer_risk'] });
    ui.setPanel({ kind: 'none' }, s);
    ui.onSimEvents([{ t: 'insight', id: 'employer_risk' }], s);
    assert.doesNotMatch(root.innerHTML, /ht-toast/);
    ui.setPanel({ kind: 'ledger' }, s);
    assert.equal(/<details class="ht-box"><summary><b>Reflections/.test(root.innerHTML), level >= 5);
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

test('QA hill: the stair climbs from the road to the terrace, where the shrine panel opens', () => {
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
  for (const [level, stands, want] of [
    [4, {}, /^(?!.*garland stand)/s], [5, {}, /data-act="open-stand" data-at="hampi_bazaar">🌼 Rent the garland stand/],
    [5, { hampi_bazaar: { mode: 'fair', paid: 40 } }, /data-act="open-stand" data-at="hampi_bazaar">🌼 Your garland stand/],
  ] as const) {
    ui.setPanel({ kind: 'wonder', wonderId: 'hemakuta_hill' }, rich(1, { level, stands: structuredClone(stands) }));
    assert.match(root.innerHTML, want);
    ui.setPanel({ kind: 'work' }, rich(1, { level, stands: structuredClone(stands) }));
    assert.equal(root.innerHTML.includes('data-act="open-stand"'), level >= 5, 'also in Work & Hire');
  }
});

test('QA copy: every refusal the sim can give has a line', () => {
  const src = readFileSync('src/sim/engine.ts', 'utf8');
  const reasons = new Set([...src.matchAll(/(?:no\(|return )'([a-z]\w+)'/g)].map((m) => m[1]!));
  assert.ok(reasons.size > 12);
  reasons.delete('sell'); // tradeTag's answer, not a refusal
  for (const r of reasons) assert.ok(r in LOCK_LEVEL || r in REFUSAL_TEXT, r);
});

test('the trader wades through the tank and canal, but roads bridge the canal and the river stays closed', () => {
  const t = KAMALAPURA_TANK;
  assert.ok(wadeAt((t.x0 + t.x1) / 2, (t.z0 + t.z1) / 2), 'tank centre');
  let wetCanal = 0;
  let bridges = 0;
  for (let x = -94; x < 94; x++) {
    for (let z = -88; z < 88; z++) {
      const [cx, cz] = [x + 0.5, z + 0.5];
      if (onCanal(cx, cz) && onRoad(cx, cz)) {
        bridges++;
        assert.ok(!wadeAt(cx, cz), `road over the canal at ${cx},${cz} is dry`);
      } else if (onCanal(cx, cz) && wadeAt(cx, cz) && !blockedAt(cx, cz)) wetCanal++;
      if (wadeAt(cx, cz)) assert.ok(inTank(cx, cz) || onCanal(cx, cz));
    }
  }
  assert.ok(wetCanal > 100 && bridges > 0, `${wetCanal} wet canal cells, ${bridges} bridged`);
  // One answer per painted cell, wherever in the cell the trader stands
  assert.equal(wadeAt(t.x0 + 0.01, t.z0 + 0.01), wadeAt(t.x0 + 0.99, t.z0 + 0.99));
  for (let x = -90; x < 90; x += 3) assert.ok(blockedAt(x, RIVER_Z), `river at x ${x}`);
  for (const d of DISTRICTS) assert.ok(!wadeAt(...d.spawn), `${d.id} spawn is dry`);
  for (const p of PLACES) if (p.m in DOORS) assert.ok(!wadeAt(...doorstep(p)), `${p.m} doorstep is dry`);
});

test('wading slows the trader to WADE_PACE and sinks the model, then dry ground restores full pace', () => {
  const t = KAMALAPURA_TANK;
  const c = new PlayerController('pan_supari');
  const walk = (x: number, z: number) => {
    [c.x, c.z] = [x, z];
    c.step(0.1, 1, 0, 'pan_supari');
    return c.x - x;
  };
  const wet = walk(t.x0 + 4, (t.z0 + t.z1) / 2);
  assert.ok(c.wading);
  const [sx, sz] = DISTRICTS.find((d) => d.id === 'pan_supari')!.spawn;
  const dry = walk(sx, sz);
  assert.ok(!c.wading && dry > 0.9, `dry stride ${dry}`);
  assert.ok(Math.abs(wet / dry - WADE_PACE) < 1e-9, `wet ${wet} vs dry ${dry}`);
  const src = readFileSync('src/world/actors.ts', 'utf8');
  assert.match(src, /wadeAt\(x, z\)/, 'the model reads the same water test as movement');
});
