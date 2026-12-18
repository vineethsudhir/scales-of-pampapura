import { test } from 'node:test';
import assert from 'node:assert/strict';
import { C, CARTS, GOOD, GOODS, HOME_LADDER, HOMES } from '../src/sim/data.ts';
import type { GoodId, HomeId } from '../src/sim/data.ts';
import { bulk, chestLoad, createGame, creditLimit, dailyCost, dispatch, homeBlock, load, netWorth, sellPrice } from '../src/sim/engine.ts';
import type { Command, SimEvent, SimState } from '../src/sim/engine.ts';
import { GOSSIP, HOME_INFO, levelOpens, MAX_WORDS, REFUSAL_TEXT } from '../src/ui/text.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { ActivePanel, UiCallbacks } from '../src/ui/ui.ts';

const goods = (p: Partial<Record<GoodId, number>> = {}) => ({ betel: 0, pepper: 0, textile: 0, porcelain: 0, gem: 0, horse: 0, ...p });
/** A trader at level 12 with every crossroads behind them. */
const at = (home: HomeId, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(7), { level: 12, choices: ['patron', 'scribe'], cash: 1000, cart: 1, home, at: HOMES[home].at }, p);
const reason = (ev: SimEvent[]) => (ev[0]?.t === 'refused' ? ev[0].reason : null);
const total = (s: SimState) => GOODS.map((g) => s.inv[g] + s.chest[g]);
const words = (html: string) => (html.replace(/<[^>]+>/g, ' ').match(/[\p{L}][\p{L}\p{N}’'-]*/gu) ?? []).length;
const draw = (s: SimState, panel: ActivePanel) => {
  const root = { innerHTML: '', addEventListener() {} };
  const ui = new GameUI(root as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  ui.setPanel(panel, s);
  return root.innerHTML.slice(root.innerHTML.indexOf('ht-backdrop'));
};

test('homes: the ladder is the one agreed, and every step is dearer, roomier and no less honoured', () => {
  assert.deepEqual(HOMES, {
    loft: { at: 'hampi_bazaar', level: 1, deposit: 0, rent: 5, chest: 0, maryada: 0 },
    canal: { at: 'krishna_bazaar', level: 4, deposit: 60, rent: 9, chest: 20, maryada: 0 },
    townhouse: { at: 'soolai_bazaar', level: 7, deposit: 160, rent: 15, chest: 45, maryada: 1 },
    haveli: { at: 'pan_supari', level: 11, deposit: 320, rent: 24, chest: 90, maryada: 2 },
  });
  assert.equal(createGame(1).home, 'loft');
  assert.deepEqual(HOME_LADDER, ['loft', 'canal', 'townhouse', 'haveli']);
  assert.ok(levelOpens(HOMES.canal.level).includes('🏠 Homes'));
});

test('homes: from any home to any other, the old deposit comes back in full and net worth does not move', () => {
  for (const from of HOME_LADDER) for (const to of HOME_LADDER) {
    const s = at(from, { at: HOMES[to].at }), cash = s.cash, worth = netWorth(s);
    if (from === to) { assert.equal(reason(dispatch(s, { t: 'rentHome', id: to })), 'home_owned'); continue; }
    const ev = dispatch(s, { t: 'rentHome', id: to });
    const coin = HOMES[from].deposit - HOMES[to].deposit;
    assert.deepEqual(ev[0], { t: 'home', id: to, coin });
    assert.equal(s.home, to);
    assert.equal(s.cash, cash + coin);
    assert.equal(netWorth(s), worth, `${from} to ${to}`);
    assert.equal(dailyCost(s), HOMES[to].rent + CARTS[s.cart]!.upkeep);
  }
});

test('homes: the level, the place and the coin are asked for, and a refusal changes nothing', () => {
  for (const [p, why] of [
    [{ level: 3, at: 'krishna_bazaar' }, 'level_locked'], [{ at: 'hampi_bazaar' }, 'deed_away'], [{ at: 'krishna_bazaar', cash: 59 }, 'cash'],
  ] as const) {
    const s = at('loft', p as Partial<SimState>), before = JSON.stringify(s);
    assert.equal(reason(dispatch(s, { t: 'rentHome', id: 'canal' })), why);
    assert.equal(JSON.stringify(s), before);
  }
  // the old deposit counts towards the new one
  const s = at('canal', { at: 'soolai_bazaar', cash: 100 });
  assert.equal(homeBlock(s, 'townhouse'), null);
  dispatch(s, { t: 'rentHome', id: 'townhouse' });
  assert.equal(s.cash, 0);
});

test('homes: moving somewhere smaller loads the excess on the cart, or is refused; goods are never destroyed', () => {
  const s = at('haveli', { at: 'krishna_bazaar', cart: 1, chest: goods({ pepper: 20, textile: 4, gem: 1 }) });
  const owned = total(s);
  dispatch(s, { t: 'rentHome', id: 'canal' });
  assert.equal(s.home, 'canal');
  assert.deepEqual(total(s), owned);
  assert.ok(chestLoad(s) <= HOMES.canal.chest && load(s) <= CARTS[1]!.cap);

  // Random chests and carts, every downsizing
  let refused = 0, moved = 0;
  for (let i = 0; i < 600; i++) {
    const cart = i % 3, from = HOME_LADDER[1 + (i % 3)]!, to = HOME_LADDER[i % (1 + (i % 3))]!;
    const t = at(from, { at: HOMES[to].at, cart });
    const r = (n: number) => Math.floor((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453 % 1 + 1) % 1 * 12);
    GOODS.forEach((g, n) => {
      for (let k = r(n); k > 0 && g !== 'horse' && chestLoad(t) + bulk(g) <= HOMES[from].chest; k--) t.chest[g]++;
      for (let k = r(n + 9); k > 0 && g !== 'horse' && g !== 'gem' && load(t) + GOOD[g].weight <= CARTS[cart]!.cap; k--) t.inv[g]++;
    });
    const before = total(t), json = JSON.stringify(t);
    const why = reason(dispatch(t, { t: 'rentHome', id: to }));
    assert.deepEqual(total(t), before);
    if (why) { refused++; assert.equal(why, 'home_full'); assert.equal(JSON.stringify(t), json); }
    else { moved++; assert.ok(chestLoad(t) <= HOMES[to].chest && load(t) <= CARTS[cart]!.cap && t.inv.gem <= CARTS[cart]!.gems); }
  }
  assert.ok(refused > 20 && moved > 20, `${refused} refused, ${moved} moved`);
});

test('chest: goods go in and out for free, from home or the warehouse, within its size', () => {
  const s = at('canal', { inv: goods({ pepper: 30, gem: 1, horse: 1 }), cart: 2 });
  const { cash, watches } = s, worth = netWorth(s);
  assert.deepEqual(dispatch(s, { t: 'stash', good: 'pepper', qty: 3 }), [{ t: 'stashed', good: 'pepper', qty: 3, to: 'chest' }]);
  assert.equal(s.chest.pepper, 3);
  dispatch(s, { t: 'stash', good: 'pepper', qty: 999 });
  assert.equal(s.chest.pepper, Math.floor(HOMES.canal.chest / bulk('pepper')), 'as many as fit');
  assert.equal(reason(dispatch(s, { t: 'stash', good: 'pepper', qty: 1 })), 'chest_full');
  assert.equal(reason(dispatch(s, { t: 'stash', good: 'horse', qty: 1 })), 'chest_horse');
  s.at = 'hampi_bazaar';
  assert.equal(reason(dispatch(s, { t: 'unstash', good: 'pepper', qty: 1 })), 'deed_away');
  s.at = 'soolai_bazaar'; // the warehouse
  dispatch(s, { t: 'unstash', good: 'pepper', qty: 999 });
  assert.equal(s.chest.pepper, 0);
  assert.equal(s.inv.pepper, 30);
  assert.equal(reason(dispatch(s, { t: 'unstash', good: 'pepper', qty: 1 })), 'stock');
  assert.deepEqual([s.cash, s.watches, netWorth(s)], [cash, watches, worth], 'no coin, no daylight, no change in worth');
  assert.equal(reason(dispatch(at('loft', { inv: goods({ pepper: 1 }) }), { t: 'stash', good: 'pepper', qty: 1 })), 'chest_none');
  const full = at('haveli', { cart: 0, chest: goods({ textile: 10 }), inv: goods({ pepper: CARTS[0]!.cap / GOOD.pepper.weight }) });
  assert.equal(reason(dispatch(full, { t: 'unstash', good: 'textile', qty: 1 })), 'capacity');
});

test('chest: nothing in it spoils, and the night road never finds it', () => {
  const s = at('haveli', { inv: goods({ betel: 20 }), chest: goods({ betel: 20 }), maryada: 40 });
  const ev = dispatch(s, { t: 'endDay' });
  const night = ev.find((e) => e.t === 'dayEnded');
  assert.ok(night?.t === 'dayEnded' && night.spoiled.betel! > 0 && s.inv.betel < 20, 'the cart wilts');
  assert.equal(s.chest.betel, 20, 'the chest does not');
  assert.equal(s.maryada, 42, 'and a good address is noticed');

  let caught = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const t = Object.assign(createGame(seed), at('haveli'), { rng: seed * 7919, at: 'moorish_quarter', inv: goods({ pepper: 5 }), chest: goods({ textile: 6, gem: 1 }) });
    if (!dispatch(t, { t: 'travel', to: 'vitthala_bazaar', night: true }).some((e) => e.t === 'caught')) continue;
    caught++;
    assert.equal(load(t), 0, 'cart seized');
    assert.deepEqual(t.chest, goods({ textile: 6, gem: 1 }), 'chest untouched');
  }
  assert.ok(caught > 5, `${caught} caught`);
});

test('homes: a debt the cart cannot cover takes the chest, then the deposit, and puts the trader back in the loft', () => {
  const broke = (p: Partial<SimState>) => at('haveli', { cash: 0, cart: 1, at: 'hampi_bazaar', chest: goods({ textile: 2 }), ...p });
  // the chest alone covers it: the home stays
  const a = broke({});
  dispatch(a, { t: 'endDay' });
  assert.equal(a.home, 'haveli');
  assert.ok(a.chest.textile < 2);
  // an unpaid loan: chest and deposit go before the cart
  const b = broke({ day: 12, loan: { principal: 300, owed: 300, day: 8, dueDay: 12 }, choices: ['patron', 'scribe'] });
  const ev = dispatch(b, { t: 'endDay' });
  assert.equal(b.home, 'loft');
  assert.deepEqual(ev.find((e) => e.t === 'home'), { t: 'home', id: 'loft', coin: HOMES.haveli.deposit });
  assert.equal(chestLoad(b), 0);
  assert.equal(b.cart, 1, 'the cart is the last thing sold');
  assert.equal(b.destitute, false);
  // ruin: everything gone, and the books still balance
  const c = broke({ day: 12, loan: { principal: 5000, owed: 5000, day: 8, dueDay: 12 } });
  dispatch(c, { t: 'endDay' });
  assert.deepEqual([c.home, chestLoad(c), c.cart, c.loan], ['loft', 0, 0, null]);
  assert.ok(creditLimit(c) >= 0 && c.cash >= 0);
});

test('tavern: one cup a day buys one true price, and never the rumour', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const s = at('canal', { rng: seed, cash: 50, day: 5, inv: goods({ pepper: 2 }) });
    s.avgCost.pepper = 20;
    const rumour = JSON.stringify(s.rumour);
    const ev = dispatch(s, { t: 'tea' });
    assert.ok(ev[0]?.t === 'tip');
    const { good, at: where, price } = ev[0].tip;
    assert.equal(s.cash, 50 - C.tea);
    assert.notEqual(where, s.at);
    assert.equal(price, sellPrice(s, good, where), 'the price is real');
    assert.equal(JSON.stringify(s.rumour), rumour);
    assert.equal(reason(dispatch(s, { t: 'tea' })), 'deed_done');
    dispatch(s, { t: 'endDay' });
    assert.equal(s.tip, null);
  }
  assert.equal(reason(dispatch(at('loft'), { t: 'tea' })), 'deed_away');
  assert.equal(reason(dispatch(at('canal', { cash: 5 }), { t: 'tea' })), 'cash');
});

test('homes: copy is short, names fit a button, and every panel can be read at a glance', () => {
  for (const { name, line } of Object.values(HOME_INFO)) { assert.ok(words(name) <= 4, name); assert.ok(words(line) <= MAX_WORDS, line); }
  for (const g of GOSSIP) assert.ok(words(g) <= MAX_WORDS, `${words(g)}: ${g}`);
  for (const r of ['home_owned', 'home_full', 'chest_none', 'chest_horse', 'chest_full']) assert.ok(REFUSAL_TEXT[r], r);
  const full = goods({ betel: 3, pepper: 3, textile: 1, porcelain: 1, gem: 1 });
  for (const home of HOME_LADDER) for (const id of [undefined, ...HOME_LADDER]) for (const level of [1, 4, 12]) {
    const html = draw(at(home, { level, at: HOMES[id ?? home].at }), id ? { kind: 'home', id } : { kind: 'home' });
    assert.ok(words(html) <= 60, `${home} ${id} L${level}: ${words(html)}`);
    const mine = !id || id === home;
    assert.equal(html.includes('data-act="rent-home"'), !mine);
    assert.equal(html.includes('data-act="enter"'), id === home, 'go in only through your own door');
  }
  for (const home of HOME_LADDER) {
    const html = draw(at(home, { inv: { ...full }, chest: home === 'loft' ? goods() : { ...full } }), { kind: 'chest' });
    assert.ok(words(html) <= 60, `chest ${home}: ${words(html)}`);
    assert.equal(html.includes('data-act="stash"'), home !== 'loft');
  }
  const s = at('canal', { inv: { ...full } });
  for (let day = 1; day <= C.days; day++) assert.ok(words(draw({ ...s, day }, { kind: 'tavern', table: true })) <= 40);
  assert.match(draw(s, { kind: 'tavern' }), /data-act="tea"/);
  dispatch(s, { t: 'tea' });
  const tipped = draw(s, { kind: 'tavern' });
  assert.ok(words(tipped) <= 40 && tipped.includes(String(s.tip!.price)) && !tipped.includes('data-act="tea"'));
});

test('homes: a run with a home and a chest replays exactly and survives a save', () => {
  const play = (save: boolean) => {
    let s = at('loft', { at: 'krishna_bazaar', rng: 99 });
    for (const c of [
      { t: 'rentHome', id: 'canal' }, { t: 'buy', good: 'pepper', qty: 6 }, { t: 'stash', good: 'pepper', qty: 4 }, { t: 'tea' },
      { t: 'endDay' }, { t: 'unstash', good: 'pepper', qty: 1 }, { t: 'sell', good: 'pepper', qty: 3 }, { t: 'endDay' },
    ] as Command[]) { dispatch(s, c); if (save) s = JSON.parse(JSON.stringify(s)) as SimState; }
    return JSON.stringify(s);
  };
  assert.equal(play(true), play(false));
});
