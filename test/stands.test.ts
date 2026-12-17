import { test } from 'node:test';
import assert from 'node:assert/strict';
import { C, LEVELS, PRICING, PRICINGS, RING, STANDS, TIER_AT } from '../src/sim/data.ts';
import type { DistrictId, Footfall, Pricing } from '../src/sim/data.ts';
import {
  auctionStep, cityTier, createGame, dailyCost, dispatch, netWorth, seatReady, standLevel, standOpen, standRange, standValue, standWorth, tenderBids, tenderScore,
} from '../src/sim/engine.ts';
import type { Command, SimEvent, SimState, Stand } from '../src/sim/engine.ts';
import * as T from '../src/ui/text.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { UiCallbacks } from '../src/ui/ui.ts';
import { buildCity } from '../src/world/city.ts';
import { buildCrowds, CROWD } from '../src/world/crowds.ts';
import { TIER_PROPS } from '../src/world/layout.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { level: 13, day: 10, cash: 1e4, maryada: 50, choices: ['patron', 'scribe'] }, p);
const of = <K extends SimEvent['t']>(ev: SimEvent[], t: K) => ev.find((e): e is Extract<SimEvent, { t: K }> => e.t === t);
const refused = (reason: string) => [{ t: 'refused', reason }];
const kinds = (kind: string) => RING.filter((d) => STANDS[d].kind === kind);
const own = (mode: Pricing = 'volume', paid = 100): Stand => ({ mode, paid });
const all = (mode: Pricing = 'volume') => Object.fromEntries(RING.map((d) => [d, own(mode, STANDS[d].price)])) as SimState['stands'];
/** Words on screen before any fold is opened. */
const words = (html: string) => html.slice(html.search(/<div class="ht-backdrop/)).replaceAll(/<details[^]*?<summary>([^]*?)<\/summary>[^]*?<\/details>/g, '$1 ').replaceAll(/<[^>]*>/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const mkUi = () => {
  const sent: Command[] = [];
  let click: (e: unknown) => void = () => {};
  const root = { innerHTML: '', addEventListener: (_: string, f: typeof click) => { click = f; } };
  const ui = new GameUI(root as unknown as HTMLElement, new Proxy({}, { get: (_, k) => (k === 'onCommand' ? (c: Command) => sent.push(c) : () => undefined) }) as unknown as UiCallbacks);
  return { root, ui, sent, click };
};

// ---------------------------------------------------------------------------
// 1. City tiers
// ---------------------------------------------------------------------------

test('tiers: levels 1-4, 5-9, 10-17 and 18-20, and the calendar alone carries an idle trader through all four', () => {
  assert.deepEqual(Array.from({ length: 20 }, (_, i) => cityTier({ level: i + 1 })), [1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4]);
  const s = createGame(5), first: Record<number, number> = {};
  let last = 1;
  while (!s.ending) {
    const tier = cityTier(s);
    assert.ok(tier >= last, 'the city never shrinks back');
    first[last = tier] ??= s.day;
    dispatch(s, { t: s.destitute && s.watches ? 'porter' : 'endDay' });
  }
  assert.deepEqual(first, { 1: 1, 2: LEVELS[TIER_AT[1] - 2]!.byDay, 3: LEVELS[TIER_AT[2] - 2]!.byDay, 4: LEVELS[TIER_AT[3] - 2]!.byDay });
});

test('tiers: the HUD pill shows I to IV and the Ledger names the city', () => {
  const { root, ui } = mkUi();
  for (const [level, mark] of [[1, 'I'], [5, 'II'], [10, 'III'], [18, 'IV']] as const) {
    const s = rich(1, { level });
    ui.setPanel({ kind: 'ledger' }, s);
    assert.ok(root.innerHTML.includes(`>🏛 ${mark}</span>`), mark);
    assert.ok(root.innerHTML.includes(T.TIER_INFO[cityTier(s)].name.replace('&', '&amp;')));
  }
});

test('world: scaffolds, arches and stand looks follow the state in the same scene, gradually after the first frame', () => {
  const city = buildCity();
  const s = rich(1, { level: 1, choices: [] });
  const shown = () => city.group.children.filter((c) => TIER_PROPS.some((p) => p.m === c.name) && c.visible).map((c) => c.name);
  const settle = () => { for (let i = 0; i < 240; i++) city.update(1 / 60, i / 60, s); };
  const count = city.group.children.length;
  city.update(1 / 60, 0, s);
  assert.deepEqual(shown(), ['tier_scaffold']);
  s.level = 5;
  city.update(1 / 60, 0, s);
  const scaffold = city.group.children.find((c) => c.name === 'tier_scaffold')!;
  assert.ok(scaffold.visible && scaffold.scale.y > 0.8 && scaffold.scale.y < 1, 'comes down, does not vanish');
  settle();
  assert.deepEqual(shown(), []);
  s.level = 10; settle();
  assert.deepEqual(shown(), Array(TIER_PROPS.filter((p) => p.tier === 3).length).fill('imperial_banner_arch'));
  s.level = 18; settle();
  assert.deepEqual(shown(), []);

  const look = (d: DistrictId) => city.group.getObjectByName(`stand:${d}`)!.children[0]!.children;
  const seen = new Set<unknown>();
  for (const mode of [null, ...PRICINGS]) {
    if (mode) s.stands.krishna_bazaar = own(mode); else delete s.stands.krishna_bazaar;
    settle();
    assert.equal(look('krishna_bazaar').length, 1);
    seen.add(look('krishna_bazaar')[0]);
    assert.equal(look('krishna_bazaar')[0]!.name, mode ? 'player_stand' : 'vacant');
    assert.equal(look('hampi_bazaar')[0]!.name, 'vacant');
  }
  assert.equal(seen.size, 4, 'each pricing has its own dress');
  assert.equal(city.group.children.length, count, 'nothing is rebuilt');
});

test('crowds: thin, growing, full, then thinning; every district keeps some people in every tier', () => {
  const rig = buildCrowds();
  const out = ([1, 2, 3, 4] as const).map((tier) => { rig.update(1 / 60, tier); return rig.group.children.filter((c) => c.visible).length; });
  assert.ok(out[0]! < out[1]! && out[1]! < out[2]! && out[3]! < out[1]!, out.join());
  assert.equal(out[2], rig.group.children.length);
  assert.ok(CROWD[4].pace > CROWD[3].pace && CROWD[4].browse < 1, 'the last days are hurried');
});

// ---------------------------------------------------------------------------
// 2. Who gets a stand
// ---------------------------------------------------------------------------

test('stands: one a district, two of each kind, open by level, and bid for only where you stand', () => {
  assert.deepEqual([kinds('rent'), kinds('tender'), kinds('auction')], [['hampi_bazaar', 'krishna_bazaar'], ['pan_supari', 'soolai_bazaar'], ['moorish_quarter', 'vitthala_bazaar']]);
  const cmd = { rent: { t: 'rentStand' }, tender: { t: 'tender', bid: 2, pledge: true }, auction: { t: 'openAuction' } } as const;
  for (const at of RING) {
    const kind = STANDS[at].kind;
    assert.equal(standLevel(at), kind === 'auction' ? 10 : 5);
    for (const level of [1, 4, 5, 9, 10, 20]) {
      const s = rich(1, { at, level });
      assert.equal(standOpen(s, at), level >= standLevel(at));
      for (const k of ['rent', 'tender', 'auction'] as const) {
        const t = structuredClone(s), [ev] = dispatch(t, cmd[k]);
        if (k !== kind) assert.deepEqual([ev, t], [{ t: 'refused', reason: 'stand' }, s]);
        else assert.equal(ev!.t === 'refused', level < standLevel(at), `${at} level ${level}`);
      }
    }
    assert.deepEqual(dispatch(rich(1, { at, cash: 10 }), cmd[kind]), refused('cash'));
    assert.deepEqual(dispatch(rich(1, { at, stands: { [at]: own() } }), cmd[kind]), refused('stand_owned'));
  }
});

test('rent: the deposit comes back whole, from anywhere, and renting never moves net worth', () => {
  for (const at of kinds('rent')) {
    const s = rich(1, { at });
    const worth = netWorth(s);
    const ev = dispatch(s, { t: 'rentStand' });
    assert.deepEqual(ev[0], { t: 'stand', at, open: true, coin: -STANDS[at].price });
    assert.deepEqual([s.cash, netWorth(s)], [1e4 - STANDS[at].price, worth]);
    s.at = 'moorish_quarter';
    assert.deepEqual(dispatch(s, { t: 'closeStand', at })[0], { t: 'stand', at, open: false, coin: STANDS[at].price });
    assert.deepEqual([s.cash, s.stands], [1e4, {}]);
    assert.deepEqual(dispatch(s, { t: 'closeStand', at }), refused('stand'));
  }
});

test('tender: the sealed envelopes decide openly, a loser keeps every coin, and may bid again tomorrow', () => {
  for (const at of kinds('tender')) {
    const { price } = STANDS[at];
    let won = 0;
    for (let seed = 1; seed <= 300; seed++) {
      const s = rich(seed, { at }), before = s.cash;
      const bid = (seed % 3) as 0 | 1 | 2, pledge = seed % 2 === 0, coin = tenderBids(at)[bid]!;
      const ev = dispatch(s, { t: 'tender', bid, pledge }), r = of(ev, 'tender')!;
      assert.equal(r.mine, tenderScore(s, at, coin, pledge));
      assert.ok(r.rivals.length === 2 && r.rivals.every((x) => x >= Math.round(price * C.rivalLow) && x <= Math.round(price * C.rivalHigh)));
      assert.equal(r.won, r.mine >= Math.max(...r.rivals));
      assert.equal(s.cash, before - (r.won ? coin : 0));
      assert.deepEqual(s.stands[at], r.won ? { mode: pledge ? 'fair' : 'volume', paid: coin, ...(pledge && { pledge }) } : undefined);
      assert.ok(s.insights.includes('sealed_bid'));
      if (r.won) { won++; continue; }
      assert.deepEqual(dispatch(s, { t: 'tender', bid, pledge }), refused('stand_tried'));
      dispatch(s, { t: 'endDay' });
      assert.equal(dispatch(s, { t: 'tender', bid, pledge })[0]?.t, 'tender');
    }
    assert.ok(won > 60 && won < 240, `${at}: ${won} of 300`);
  }
});

test('tender: a better name, a pledge and more coin each raise the score, and no score hides its chances', () => {
  for (const at of kinds('tender')) {
    const score = (maryada: number, bid: number, pledge = false) => tenderScore({ maryada }, at, tenderBids(at)[bid]!, pledge);
    assert.ok(score(60, 1) > score(10, 1) && score(10, 1, true) > score(10, 1) && score(10, 2) > score(10, 1) && score(10, 1) > score(10, 0));
    assert.ok(score(0, 0) < STANDS[at].price * C.rivalLow, 'a stranger’s low bid is hopeless');
    assert.ok(score(50, 1, true) > score(0, 2), 'a trusted fair trader beats a stranger with more coin');
    assert.ok(score(50, 2, true) >= STANDS[at].price * C.rivalHigh, 'the best bid of a good name cannot lose');
  }
});

test('auction: a win takes one to three rounds, costs the last bid called and nothing more', () => {
  const rounds = new Set<number>();
  for (const at of kinds('auction')) for (let seed = 1; seed <= 200; seed++) {
    const s = rich(seed, { at }), step = auctionStep(at), before = s.cash;
    dispatch(s, { t: 'openAuction' });
    assert.equal(s.auction!.high, STANDS[at].price);
    assert.equal(s.cash, before, 'raising a hand is free');
    for (let n = 1; ; n++) {
      const bid = s.auction!.high + step, ev = dispatch(s, { t: 'raise' });
      if (of(ev, 'outbid')) { assert.ok(n < C.auctionRounds); assert.equal(s.auction!.high, bid + step); continue; }
      assert.deepEqual(of(ev, 'stand'), { t: 'stand', at, open: true, coin: -bid });
      assert.deepEqual([s.cash, s.auction, s.stands[at]], [before - bid, null, { mode: 'volume', paid: bid }]);
      rounds.add(n);
      break;
    }
  }
  assert.deepEqual([...rounds].sort(), [1, 2, 3]);
});

test('auction: walking away costs nothing, ends the sale for today, and is the lesson itself', () => {
  for (const at of kinds('auction')) {
    const s = rich(3, { at });
    assert.deepEqual(dispatch(s, { t: 'raise' }), refused('stand'));
    assert.deepEqual(dispatch(s, { t: 'walkAway' }), refused('stand'));
    const { cash } = s;
    dispatch(s, { t: 'openAuction' });
    assert.deepEqual(dispatch(s, { t: 'walkAway' }), [{ t: 'walkedAway', at }, { t: 'insight', id: 'winners_curse' }]);
    assert.deepEqual([s.cash, s.auction, s.stands], [cash, null, {}]);
    assert.deepEqual(dispatch(s, { t: 'openAuction' }), refused('stand_tried'));
    dispatch(s, { t: 'endDay' });
    assert.equal(dispatch(s, { t: 'openAuction' })[0]?.t, 'ok', 'a new sale tomorrow');
    dispatch(s, { t: 'endDay' });
    assert.equal(s.auction, null, 'a sale never lasts the night');
  }
});

test('auction: leaving the district drops the sale, and a bid above the purse is refused without a trace', () => {
  const s = rich(3, { at: 'moorish_quarter' });
  dispatch(s, { t: 'openAuction' });
  dispatch(s, { t: 'travel', to: 'pan_supari' });
  assert.equal(s.auction, null);
  const t = rich(3, { at: 'moorish_quarter' });
  dispatch(t, { t: 'openAuction' });
  t.cash = t.auction!.high + auctionStep(t.at) - 1;
  const before = JSON.stringify(t);
  assert.deepEqual(dispatch(t, { t: 'raise' }), refused('cash'));
  assert.equal(JSON.stringify(t), before);
});

test('auction: the winner’s curse is real: a third-round win at the peak costs more than the stand gives back', () => {
  for (const at of kinds('auction')) {
    const first = STANDS[at].price + auctionStep(at), last = first + (C.auctionRounds - 1) * 2 * auctionStep(at);
    const s = rich(1, { at, level: 10, day: 6 }); // sooner than the calendar ever opens an auction
    assert.ok(first < standWorth(s, at) * 0.75, `${at}: the first bid is a bargain`);
    assert.ok(last > standWorth(s, at), `${at}: the last is not`);
    s.auction = { at, high: last - auctionStep(at), cap: 0 };
    const ev = dispatch(s, { t: 'raise' });
    assert.deepEqual(of(ev, 'insight'), { t: 'insight', id: 'winners_curse' });
    let earned = standValue(s, at);
    while (!s.ending) for (const e of dispatch(s, { t: 'endDay' })) if (e.t === 'dayEnded') earned += e.stands.reduce((a, r) => a + r.net, 0);
    assert.ok(earned < last, `${at} paid ${last}, got back ${earned}`);
  }
});

// ---------------------------------------------------------------------------
// 3. Prices, the night and the ledger
// ---------------------------------------------------------------------------

const spread = (at: DistrictId, mode: Pricing, p: Partial<SimState>) => Array.from({ length: 400 }, (_, seed) => {
  const s = rich(seed, { at, stands: { [at]: own(mode) }, ...p });
  return of(dispatch(s, { t: 'endDay' }), 'dayEnded')!.stands[0]!;
});
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;

test('pricing: the button’s range is exact; volume is steady, luxury best in the golden years and worst in the dusk', () => {
  const nights: [Footfall, Partial<SimState>][] = [[2, { level: 8, day: 6 }], [3, { level: 13, day: 10 }], ['feast', { level: 16, day: 18 }], [4, { level: 19, day: 22 }]];
  for (const at of RING) for (const [when, p] of nights) {
    if (!standOpen(rich(1, p), at)) continue;
    const m = {} as Record<Pricing, number>, width = {} as Record<Pricing, number>;
    for (const mode of PRICINGS) {
      const [lo, hi] = standRange(rich(1, p), at, mode);
      const takes = spread(at, mode, p).map((r) => r.take);
      assert.ok(Math.min(...takes) >= lo && Math.max(...takes) <= hi, `${at} ${mode}`);
      m[mode] = mean(takes); width[mode] = hi - lo;
    }
    assert.ok(width.luxury > 2 * width.volume && m.volume > m.fair, `${at} ${when}`);
    if (when === 3 || when === 'feast') assert.ok(m.luxury > m.volume, `${at} ${when}`);
    else assert.ok(m.luxury < m.volume, `${at} ${when}`);
  }
});

test('pricing: one free tap from anywhere; only fair earns Maryada, one a night for each stand', () => {
  const night = (stands: SimState['stands']) => { const s = rich(1, { stands }); dispatch(s, { t: 'endDay' }); return s.maryada - 50; };
  assert.deepEqual([night({}), night(all('volume')), night(all('luxury')), night({ hampi_bazaar: own('fair') }), night(all('fair'))], [0, 0, 0, 1, 6]);
  assert.equal(PRICING.fair.maryada, 1);
  const s = rich(1, { level: 14, choices: [], stands: { vitthala_bazaar: own() } }), before = structuredClone(s);
  assert.deepEqual(dispatch(s, { t: 'pricing', at: 'vitthala_bazaar', mode: 'luxury' }), [{ t: 'ok', what: 'pricing' }]);
  assert.deepEqual(s, { ...before, stands: { vitthala_bazaar: own('luxury') } });
  assert.deepEqual(dispatch(s, { t: 'pricing', at: 'krishna_bazaar', mode: 'fair' }), refused('stand'));
});

test('pledge: fair prices are a promise; breaking it is refused, and giving up the charter ends it', () => {
  const s = rich(1, { at: 'pan_supari', maryada: 100 });
  dispatch(s, { t: 'tender', bid: 2, pledge: true });
  assert.deepEqual(s.stands.pan_supari, { mode: 'fair', paid: tenderBids('pan_supari')[2], pledge: true });
  for (const mode of ['volume', 'luxury'] as const) assert.deepEqual(dispatch(s, { t: 'pricing', at: 'pan_supari', mode }), refused('pledge'));
  assert.equal(dispatch(s, { t: 'pricing', at: 'pan_supari', mode: 'fair' })[0]?.t, 'ok');
  assert.equal(dispatch(s, { t: 'closeStand', at: 'pan_supari' })[0]?.t, 'stand');
  assert.deepEqual(s.stands, {});
});

test('night: the purse moves by exactly what the ledger lists, and a quiet night leaves the rent to pay', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const s = rich(seed, { stands: all(PRICINGS[seed % 3]!) }), { cash } = s, costs = dailyCost(s);
    const r = of(dispatch(s, { t: 'endDay' }), 'dayEnded')!;
    assert.deepEqual(r.stands.map((x) => x.at), RING);
    for (const x of r.stands) assert.deepEqual([x.net, x.dues], [x.take - STANDS[x.at].dues, STANDS[x.at].dues]);
    assert.equal(s.cash, cash - costs + r.stands.reduce((a, x) => a + x.net, 0));
  }
  const dusk = spread('krishna_bazaar', 'luxury', { level: 19, day: 22 });
  assert.ok(dusk.some((r) => r.net < 0) && dusk.some((r) => r.net > 0));
  const { root, ui } = mkUi();
  const s = rich(1, { stands: all(), workers: ['porter', 'weaver_hand', 'caravan_agent'] });
  ui.setPanel({ kind: 'none' }, s);
  ui.onSimEvents(dispatch(s, { t: 'endDay' }), s);
  assert.equal(root.innerHTML.match(/<div>🧺 /g)?.length, 6, 'one short line a stand');
  assert.ok(words(root.innerHTML) <= 110, `the fullest ledger: ${words(root.innerHTML)} words`);
});

// ---------------------------------------------------------------------------
// 4. Safety: no free money, no soft lock, every ending open
// ---------------------------------------------------------------------------

test('stands: taking and giving one up the same day never makes a coin, whatever was paid', () => {
  for (const at of RING) for (let seed = 1; seed <= 80; seed++) {
    const s = rich(seed, { at, maryada: 100 }), { cash } = s, worth = netWorth(s);
    const kind = STANDS[at].kind;
    dispatch(s, kind === 'rent' ? { t: 'rentStand' } : kind === 'tender' ? { t: 'tender', bid: (seed % 3) as 0 | 1 | 2, pledge: false } : { t: 'openAuction' });
    while (s.auction) dispatch(s, { t: 'raise' });
    assert.ok(netWorth(s) <= worth);
    const value = standValue(s, at);
    assert.ok(value <= STANDS[at].price, 'an overbid is never handed back');
    if (s.stands[at]) dispatch(s, { t: 'closeStand', at });
    assert.ok(s.cash <= cash && (kind === 'rent' || !value || s.cash < cash), at);
  }
});

test('ruin: stands are sold for debts before carts, and a destitute trader keeps none yet can still act', () => {
  const s = rich(1, { level: 19, day: 22, cash: 0, cart: 1, stands: { hampi_bazaar: own('volume', 40) }, loan: { day: 12, principal: 45, owed: 45, dueDay: 22 } });
  dispatch(s, { t: 'endDay' });
  assert.deepEqual([s.stands, s.destitute], [{}, false]);
  const t = rich(2, { level: 19, day: 22, cash: 0, stands: { krishna_bazaar: own('luxury', 60) }, loan: { day: 12, principal: 900, owed: 900, dueDay: 22 } });
  dispatch(t, { t: 'endDay' });
  assert.deepEqual([t.stands, t.auction, t.destitute], [{}, null, true]);
  t.at = 'hampi_bazaar';
  for (const c of [{ t: 'rentStand' }, { t: 'openAuction' }, { t: 'tender', bid: 0, pledge: false }] as Command[]) assert.deepEqual(dispatch(t, c), refused('destitute'));
  assert.equal(dispatch(t, { t: 'porter' })[0]?.t, 'ok');
});

test('endings: all four stay reachable for a trader who holds every stand', () => {
  const reach = (p: Partial<SimState>, c: Command) => { const s = rich(1, { maryada: 60, stands: all('fair'), choices: ['patron', 'scribe', 'waterworks', 'oath'], ...p }); dispatch(s, c); return s.ending; };
  assert.equal(reach({ level: 18, day: C.courtDay, at: 'pan_supari' }, { t: 'acceptSeat' }), 'council');
  assert.equal(reach({ level: 19, day: C.voyageFrom, at: 'vitthala_bazaar' }, { t: 'acceptVoyage' }), 'vesuvius');
  assert.equal(reach({ level: 20, day: C.days }, { t: 'endDay' }), 'chandragiri');
  assert.ok(Array.from({ length: 40 }, (_, rng) => reach({ rng, cash: 0, heat: 5, level: 18, at: 'soolai_bazaar' }, { t: 'travel', to: 'vitthala_bazaar', night: true })).includes('banished'));
  assert.equal(seatReady(rich(1, { maryada: 60, cash: 0, stands: all() })), false, 'stands alone do not buy the seat');
});

test('save: a season of stands is plain JSON and replays the same from any point', () => {
  const run = (save: boolean) => {
    let s = createGame(21);
    const step = (c: Command) => { dispatch(s, c); if (save) s = JSON.parse(JSON.stringify(s)); };
    for (let i = 0; !s.ending; i++) {
      if (s.destitute) { step({ t: 'porter' }); step({ t: 'endDay' }); continue; }
      s.cash += 300;
      step({ t: 'rentStand' }); step({ t: 'tender', bid: (i % 3) as 0 | 1 | 2, pledge: i % 2 === 0 }); step({ t: 'openAuction' });
      step({ t: 'raise' }); step(i % 2 ? { t: 'walkAway' } : { t: 'raise' });
      step({ t: 'pricing', at: s.at, mode: PRICINGS[i % 3]! });
      step({ t: 'travel', to: RING[(RING.indexOf(s.at) + 1) % 6]! });
      step({ t: 'endDay' });
    }
    return s;
  };
  const a = run(false);
  assert.deepEqual(run(true), a);
  assert.ok(Object.keys(a.stands).length >= 3);
});

// ---------------------------------------------------------------------------
// 5. The stand panel
// ---------------------------------------------------------------------------

test('stand panel: every face is a glance: at most 45 words and three choices', () => {
  const faces: [DistrictId, Partial<SimState>][] = RING.flatMap((at): [DistrictId, Partial<SimState>][] => [
    [at, { level: 1 }], [at, {}], [at, { bids: [at] }], [at, { stands: { [at]: own() } }], [at, { stands: { [at]: { mode: 'fair', paid: 99, pledge: true } } }],
    ...(STANDS[at].kind === 'auction' ? [0, 2, 4].map((k): [DistrictId, Partial<SimState>] => [at, { auction: { at, high: STANDS[at].price + k * auctionStep(at), cap: 1e9 } }]) : []),
  ]);
  for (const [at, p] of faces) {
    const { root, ui } = mkUi();
    ui.setPanel({ kind: 'stand', at }, rich(1, { at, ...p }));
    assert.ok(words(root.innerHTML) <= 45, `${at} ${JSON.stringify(p)}: ${words(root.innerHTML)}`);
    assert.ok((root.innerHTML.match(/ht-choice/g) ?? []).length <= 3);
    assert.doesNotMatch(root.innerHTML, /undefined|NaN/);
  }
});

test('stand panel: each button sends its command, a losing tender names the rivals, and the rival’s limit stays secret', () => {
  const { root, ui, sent, click } = mkUi();
  const press = (act: string, dataset: Record<string, string> = {}) => {
    assert.ok(root.innerHTML.includes(`data-act="${act}"`), `${act} is on screen`);
    const el = { dataset: { act, ...dataset }, hasAttribute: () => false, closest: () => el };
    click({ target: el, preventDefault() {}, stopPropagation() {} });
    return sent.splice(0);
  };
  const s = rich(1, { at: 'pan_supari', maryada: 0 });
  ui.setPanel({ kind: 'stand', at: 'pan_supari' }, s);
  press('pledge');
  const [bid] = press('tender', { bid: '0' });
  assert.deepEqual(bid, { t: 'tender', bid: 0, pledge: true });
  ui.onSimEvents(dispatch(s, { t: 'tender', bid: 0, pledge: false }), s);
  assert.match(root.innerHTML, /📜 You 165 · Bellary \d+ · Chetti \d+/);
  assert.match(root.innerHTML, /Outbid by (Bellary Syndicate|Chetti Guild)/);

  s.at = 'moorish_quarter';
  ui.setPanel({ kind: 'stand', at: s.at }, s);
  assert.deepEqual(press('open-auction'), [{ t: 'openAuction' }]);
  ui.onSimEvents(dispatch(s, { t: 'openAuction' }), s);
  s.auction!.cap = 98765.4321;
  ui.render(s, null);
  assert.match(root.innerHTML, /Hormuz Factor[^]*A fair corner/);
  assert.doesNotMatch(root.innerHTML, /98765/);
  assert.deepEqual([press('raise'), press('walk-away')], [[{ t: 'raise' }], [{ t: 'walkAway' }]]);
  const high = (k: number) => { s.auction!.high = STANDS[s.at].price + k * auctionStep(s.at); ui.render(s, null); return /ht-btn-danger" data-act="raise"/.test(root.innerHTML); };
  assert.deepEqual([high(0), high(4)], [false, true], 'the bid turns red once it costs more than the stand is worth');

  s.auction = null;
  s.stands = { hampi_bazaar: own() };
  ui.setPanel({ kind: 'stand', at: 'hampi_bazaar' }, s);
  assert.deepEqual(press('pricing', { at: 'hampi_bazaar', mode: 'fair' }), [{ t: 'pricing', at: 'hampi_bazaar', mode: 'fair' }]);
  assert.deepEqual(press('close-stand', { at: 'hampi_bazaar' }), [{ t: 'closeStand', at: 'hampi_bazaar' }]);
});

test('stand panel: a level gained in the middle of a sale waits until the panel is closed', () => {
  const { ui } = mkUi();
  const s = rich(1, { at: 'moorish_quarter' });
  ui.setPanel({ kind: 'stand', at: s.at }, s);
  ui.onSimEvents([...dispatch(s, { t: 'openAuction' }), { t: 'levelUp', level: s.level }], s);
  assert.equal(ui.panel.kind, 'stand');
  ui.dismiss();
  assert.equal(ui.panel.kind, 'story');
});
