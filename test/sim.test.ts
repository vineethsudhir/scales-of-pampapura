import { test } from 'node:test';
import assert from 'node:assert/strict';
import { C, GOODS, RING } from '../src/sim/data.ts';
import { createGame, dispatch, netWorth } from '../src/sim/engine.ts';
import type { SimState } from '../src/sim/engine.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { level: 10, cash: 1e5, maryada: 100, cart: 2, loan: null }, p);

test('same seed and commands give the same state; state survives JSON', () => {
  const a = createGame(9);
  let b = createGame(9);
  for (let i = 0; i < 27; i++) { dispatch(a, { t: 'endDay' }); b = JSON.parse(JSON.stringify(b)); dispatch(b, { t: 'endDay' }); }
  assert.deepEqual(a, b);
});
test('buy then sell on the spot never profits', () => {
  for (let seed = 1; seed < 100; seed++) for (const at of RING) for (const good of GOODS) for (const qty of [1, 5, 40]) {
    const s = rich(seed, { at });
    const ev = dispatch(s, { t: 'buy', good, qty });
    if (ev[0]?.t === 'refused') continue;
    dispatch(s, { t: 'sell', good, qty });
    assert.ok(s.cash < 1e5, `${good} ${at} x${qty}`);
  }
});
test('international imports (porcelain, horse) can only be bought in Vitthala Bazaar behind toll gates', () => {
  for (const at of RING) {
    const s = rich(1, { at });
    for (const good of ['porcelain', 'horse'] as const) {
      const ev = dispatch(s, { t: 'buy', good, qty: 1 });
      if (at === 'vitthala_bazaar') assert.equal(ev[0]?.t, 'traded');
      else assert.deepEqual(ev[0], { t: 'refused', reason: 'vitthala_only' });
    }
  }
});
test('borrow-and-return farms no reputation', () => {
  const s = rich(1, { maryada: 10 });
  for (let i = 0; i < 5; i++) { dispatch(s, { t: 'borrow', amount: 100 }); dispatch(s, { t: 'repay' }); }
  assert.equal(s.maryada, 10);
});
test('ending 1: insolvent, night road, caught -> banished', () => {
  const ends = Array.from({ length: 50 }, (_, i) => {
    const s = Object.assign(createGame(i), { destitute: true, cash: 0 });
    dispatch(s, { t: 'nightRun' });
    return s.ending;
  });
  assert.ok(ends.includes('banished') && ends.includes(null));
});
test('ending 2: the last day always ends in Chandragiri', () => {
  const s = rich(1);
  for (let i = 0; i < C.days; i++) dispatch(s, { t: 'endDay' });
  assert.equal(s.ending, 'chandragiri');
});
test('ending 3: the voyage needs window, place, worth and name', () => {
  const at = 'vitthala_bazaar' as const;
  for (const bad of [{ day: C.courtDay }, { day: C.voyageTo + 1 }, { cash: 0, cart: 0 }, { maryada: 29 }, { at: 'hampi_bazaar' as const }]) {
    const s = rich(1, { at, day: C.voyageFrom + 1, ...bad });
    dispatch(s, { t: 'acceptVoyage' });
    assert.equal(s.ending, null, JSON.stringify(bad));
  }
  const s = rich(1, { at, day: C.voyageFrom + 1 });
  dispatch(s, { t: 'acceptVoyage' });
  assert.equal(s.ending, 'vesuvius');
});
test('ending 4: the council seat needs court day, place, worth, name, no debt, no heat', () => {
  const at = 'pan_supari' as const;
  const loan = { day: C.courtDay - 2, principal: 10, owed: 10, dueDay: C.courtDay + 3 };
  for (const bad of [{ day: C.courtDay - 1 }, { cash: C.seatWorth / 2 }, { maryada: 49 }, { heat: 1 }, { loan }]) {
    const s = rich(1, { at, day: C.courtDay, ...bad });
    dispatch(s, { t: 'acceptSeat' });
    assert.equal(s.ending, null, JSON.stringify(bad));
  }
  const s = rich(1, { at, day: C.courtDay });
  dispatch(s, { t: 'acceptSeat' });
  assert.equal(s.ending, 'council');
});
test('doing nothing ruins you, but never soft-locks', () => {
  const s = createGame(3);
  let days = 0;
  while (!s.ending && days++ < C.days + 5) { if (s.destitute) dispatch(s, { t: 'porter' }); dispatch(s, { t: 'endDay' }); }
  assert.equal(s.ending, 'chandragiri');
  assert.ok(netWorth(s) < C.startCash);
});
test('progressive onboarding: starts debt-free in Hampi only, and the first road opens by one shift and two sacks', () => {
  const s = createGame(7);
  assert.equal(s.version, 7);
  assert.equal(s.level, 1);
  assert.equal(s.loan, null);
  assert.deepEqual(dispatch(s, { t: 'travel', to: 'krishna_bazaar' })[0], { t: 'refused', reason: 'krishna_locked' });
  assert.deepEqual(dispatch(s, { t: 'borrow', amount: 50 })[0], { t: 'refused', reason: 'level_locked' });
  assert.deepEqual(dispatch(s, { t: 'work' }), [{ t: 'insight', id: 'time_for_money' }, { t: 'worked', wage: C.workWage }, { t: 'levelUp', level: 2 }]);
  dispatch(s, { t: 'buy', good: 'pepper', qty: 1 });
  assert.equal(s.level, 2, 'one sack short');
  assert.deepEqual(dispatch(s, { t: 'buy', good: 'pepper', qty: 1 }).at(-1), { t: 'levelUp', level: 3 });
  // Hiring and credit still wait
  assert.deepEqual(dispatch(s, { t: 'hire', worker: 'porter' }), [{ t: 'refused', reason: 'level_locked' }]);
  assert.deepEqual(dispatch(s, { t: 'borrow', amount: 50 }), [{ t: 'refused', reason: 'level_locked' }]);
  assert.equal(dispatch(s, { t: 'travel', to: 'krishna_bazaar' })[0]?.t, 'moved');
});
