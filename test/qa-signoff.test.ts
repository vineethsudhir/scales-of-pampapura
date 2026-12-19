import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { C, HOMES, RING, WORKER } from '../src/sim/data.ts';
import { createGame, dailyCost, dispatch } from '../src/sim/engine.ts';
import type { SimState } from '../src/sim/engine.ts';
import { PlayerController } from '../src/engine/player.ts';
import { DISTRICTS, PORTALS, portalEnds } from '../src/world/layout.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { UiCallbacks } from '../src/ui/ui.ts';
import { EVENT_TEXT, FALSE_RUMOUR } from '../src/ui/text.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { level: 10, cash: 1e5, maryada: 100, cart: 2, loan: null }, p);
const mkUi = () => {
  const root = { innerHTML: '', addEventListener() {} };
  const cb = new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks;
  return { root, ui: new GameUI(root as unknown as HTMLElement, cb) };
};

test('P0-1 Turn Back never strands the player inside a gateway', () => {
  for (const [i, p] of PORTALS.entries()) for (const me of p.ferry ? [portalEnds(p)[p.face ?? 0]] : portalEnds(p)) {
    const spawn = DISTRICTS.find((d) => d.id === me)!.spawn;
    const sign = Math.sign(p.axis === 'x' ? spawn[0] - p.x : spawn[1] - p.z);
    for (let q = -p.half; q <= p.half; q += 0.25) {
      const c = new PlayerController(me);
      const free = () => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([mx, mz]) => {
        const { x, z } = c;
        c.step(0.01, mx!, mz!, me);
        const moved = c.x !== x || c.z !== z;
        c.x = x; c.z = z;
        return moved;
      });
      if (p.axis === 'x') { c.x = p.x + sign * 1.4; c.z = p.z + q; } else { c.z = p.z + sign * 1.4; c.x = p.x + q; }
      if (!free()) continue; // not a position a player can trigger the gate from
      c.pushBackFromPortal(p, me);
      assert.ok(free(), `portal ${i} from ${me} at offset ${q.toFixed(2)} is stuck`);
      assert.equal(Math.sign(p.axis === 'x' ? c.x - p.x : c.z - p.z), sign, 'must stay on the same side');
    }
  }
});

test('P0-1 the player is pushed out before the toll dialog opens, so no way of closing it skips the toll', () => {
  assert.match(
    readFileSync('src/main.ts', 'utf8'),
    /player\.pushBackFromPortal\(portalEvent\.portal, state\.at\);[^\n]*\n\s*openGate\(portalEvent\)/,
  );
});

test('P1-1 first lesson pays: 2-5 Hampi pepper sold in Krishna on Day 1 profits on at least 90% of seeds', () => {
  for (const qty of [2, 3, 5]) {
    let wins = 0;
    for (let seed = 1; seed <= 500; seed++) {
      const s = createGame(seed);
      dispatch(s, { t: 'work' });
      dispatch(s, { t: 'buy', good: 'pepper', qty: 1 });
      dispatch(s, { t: 'buy', good: 'pepper', qty: qty - 1 });
      assert.equal(s.level, 3, 'one shift and two sacks open the road');
      dispatch(s, { t: 'travel', to: 'krishna_bazaar' });
      dispatch(s, { t: 'sell', good: 'pepper', qty });
      if (s.insights.includes('spatial_arbitrage')) wins++;
    }
    assert.ok(wins >= 450, `qty ${qty}: ${wins}/500`);
  }
});

test('P1-3 Maryada cannot be farmed with small Hundis; meaningful interest earns it, capped at 6', () => {
  const cycle = (amount: number, nights: number) => {
    const s = rich(1, { maryada: 10 });
    dispatch(s, { t: 'borrow', amount });
    for (let i = 0; i < nights; i++) dispatch(s, { t: 'endDay' });
    const before = s.maryada;
    const interest = s.loan!.owed - s.loan!.principal;
    dispatch(s, { t: 'repay' });
    return { gained: s.maryada - before, interest };
  };
  assert.equal(cycle(20, 3).gained, 0);
  assert.equal(cycle(20, 5).gained, 0);
  assert.equal(cycle(1000, 0).gained, 0);
  for (const [amount, nights] of [[300, 3], [1000, 3], [5000, 5]] as const) {
    const { gained, interest } = cycle(amount, nights);
    assert.equal(gained, Math.min(6, Math.floor(interest / C.trustPer)));
  }
  assert.equal(cycle(5000, 5).gained, 6);
});

test('P1-5 destitute traders employ nobody and settle no payroll', () => {
  const loan = { day: 5, principal: 900, owed: 900, dueDay: 10 };
  const s = Object.assign(createGame(4), { level: 11, day: 10, cash: 100, maryada: 50, workers: ['porter' as const], loan });
  const ev = dispatch(s, { t: 'endDay' });
  assert.equal(s.destitute, true);
  assert.deepEqual(s.workers, []);
  assert.ok(ev.some((e) => e.t === 'fired' && e.worker === 'porter'));
  const next = dispatch(s, { t: 'endDay' }).find((e) => e.t === 'dayEnded');
  assert.deepEqual(next?.payroll, []);
});

test('P1-4 walkout: only a slow day without tomorrow’s wages + living in reserve, and it is reported', () => {
  const seen = new Set<string>();
  for (let seed = 1; seed <= 300; seed++) for (const cash of [0, 10, 18, 25, 60]) {
    const s = rich(seed, { cash, maryada: 50, cart: 0, workers: ['porter'] });
    const ended = dispatch(s, { t: 'endDay' }).find((e) => e.t === 'dayEnded')!;
    const net = ended.payroll[0]!.net;
    const reserve = HOMES.loft.rent + (net < 0 ? WORKER.porter.dailyWage : 0);
    const expected = cash + net < reserve;
    assert.equal(ended.walkout, expected);
    assert.equal(s.workers.length, expected ? 0 : 1);
    assert.equal(s.maryada, expected ? 40 : 50);
    assert.equal(s.insights.includes('employer_risk'), net < 0);
    seen.add(`${net < 0}/${expected}`);
  }
  assert.equal(seen.size, 4, 'all four slow/good x kept/quit cases must occur');
});

test('P1-2 the Ledger reports today’s news, never yesterday’s', () => {
  let news = 0, quiet = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const s = rich(seed, { cart: 0 });
    const { ui, root } = mkUi();
    while (!s.ending) {
      const ev = dispatch(s, { t: 'endDay' });
      ui.onSimEvents(ev, s);
      if (s.ending || ui.panel.kind !== 'ledger') break;
      const n = ev.find((e) => e.t === 'news');
      const want = n ? (n.happened ? EVENT_TEXT[n.event]!.happened : FALSE_RUMOUR) : undefined;
      assert.equal(ui.panel.lastSummary?.news, want);
      assert.equal(root.innerHTML.includes('📣'), Boolean(n));
      n ? news++ : quiet++;
    }
  }
  assert.ok(news > 20 && quiet > 20);
});

test('P1-6 WORK is reachable from the handheld deck', () => {
  assert.match(readFileSync('index.html', 'utf8'), /data-hh="work"/);
  assert.match(readFileSync('src/engine/input.ts', 'utf8'), /case 'work':\s*handlers\.onWork\(\)/);
});

test('P1-8 every accepted command autosaves', () => {
  assert.match(readFileSync('src/main.ts', 'utf8'), /if \(events\[0\]\?\.t !== 'refused'\) persist\(\);/);
});

test('P2 guild contracts never target the district they are posted in', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const s = createGame(seed);
    assert.equal(s.board, null);
    for (const level of [5, 10]) {
      const r = rich(seed, { level, board: null, at: RING[seed % RING.length]! });
      dispatch(r, { t: 'endDay' });
      assert.ok(r.board !== null && r.board.to !== r.at && Number.isFinite(r.board.reward));
      if (level === 5) assert.notEqual(r.board.to, 'vitthala_bazaar');
    }
  }
});

test('P2 a 5-day Hundi accrues exactly 5 nights of interest', () => {
  const s = rich(1);
  dispatch(s, { t: 'borrow', amount: 1000 });
  let owed = 1000;
  for (let i = 0; i < C.loanTerm; i++) { dispatch(s, { t: 'endDay' }); owed = Math.ceil(owed * (1 + C.loanRate)); }
  assert.equal(s.loan!.owed, owed);
  const { cash } = s;
  const cost = dailyCost(s);
  dispatch(s, { t: 'endDay' });
  assert.equal(s.loan, null);
  assert.equal(s.cash, cash - cost - owed);
});

test('P1-7 + P2 UI copy: Maryada explained once it matters, no ending spoilers before Level 10', () => {
  const s = Object.assign(createGame(1), { level: 3 });
  const { ui, root } = mkUi();
  ui.setPanel({ kind: 'ledger' }, s);
  assert.match(root.innerHTML, /Maryada: your good name/);
  assert.doesNotMatch(root.innerHTML, /Council|Italy|Talikota|Three doors/);
  s.level = 11;
  s.day = 12;
  ui.render(s, null);
  assert.match(root.innerHTML, /Three doors/);
  assert.match(root.innerHTML, new RegExp(`Day ${C.courtDay}, Pan Supari · 💰\\d+/${C.seatWorth} · ★10/${C.seatMaryada}`));
  s.day = C.courtDay + 2;
  ui.render(s, null);
  assert.doesNotMatch(root.innerHTML, new RegExp(`Day ${C.courtDay}, Pan Supari`), 'a door that has closed is gone');
  s.ending = 'chandragiri';
  ui.setPanel({ kind: 'ending' }, s);
  assert.doesNotMatch(root.innerHTML, /Reflections/, 'nothing learned, nothing to show');
  s.insights = ['spatial_arbitrage'];
  ui.render(s, null);
  assert.match(root.innerHTML, /<details class="ht-box"><summary><b>Reflections<\/b>/);
});
