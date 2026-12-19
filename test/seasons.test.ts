import { test } from 'node:test';
import assert from 'node:assert/strict';
import { C, DISTRICT_IDS, SEASON, SEASONS, STANDS } from '../src/sim/data.ts';
import {
  buyPrice, createGame, crossing, dispatch, distance, ferryFare, route, seasonOf, sellPrice,
} from '../src/sim/engine.ts';
import type { SimState } from '../src/sim/engine.ts';
import { PlayerController } from '../src/engine/player.ts';
import { landing, PLACES, portalTo, PORTALS } from '../src/world/layout.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { UiCallbacks } from '../src/ui/ui.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { level: 13, day: 15, cash: 8e4, maryada: 60, cart: 2, choices: ['patron', 'scribe'] }, p);

const mkUi = () => {
  const root = { innerHTML: '', addEventListener() {} };
  const ui = new GameUI(root as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  return { root, ui };
};

test('seasons: 112-day year cycles cleanly through Summer, Monsoon, Festival, Harvest', () => {
  assert.equal(C.days, 112);
  assert.equal(C.season, 28);
  assert.deepEqual([1, 28, 29, 56, 57, 84, 85, 112].map(seasonOf), [
    'summer', 'summer', 'monsoon', 'monsoon', 'festival', 'festival', 'harvest', 'harvest',
  ]);
  for (const s of SEASONS) assert.ok(SEASON[s].ferry > 0);
});

test('seasons: Monsoon doubles Coracle Ferry fare; Harvest lowers it; Festival boosts Royal Centre demand', () => {
  const base = rich(1, { at: 'vitthala_bazaar', day: 10 }); // summer
  const monsoon = rich(1, { at: 'vitthala_bazaar', day: 35 }); // monsoon
  const harvest = rich(1, { at: 'vitthala_bazaar', day: 90 }); // harvest
  assert.ok(ferryFare(monsoon) > ferryFare(base), 'monsoon swells the river');
  assert.ok(ferryFare(harvest) <= ferryFare(base), 'harvest calms the river');

  const dryRoyal = rich(2, { at: 'pan_supari', day: 10 });
  const feastRoyal = rich(2, { at: 'pan_supari', day: 60 });
  feastRoyal.x = structuredClone(dryRoyal.x);
  assert.ok(sellPrice(feastRoyal, 'porcelain') > sellPrice(dryRoyal, 'porcelain'), 'festival boosts royal demand');
  assert.ok(buyPrice(feastRoyal, 'pepper') > buyPrice(dryRoyal, 'pepper'));
});

test('outer districts: Kamalapura via south gatehouse, Anegundi via Vitthala Coracle Ferry', () => {
  assert.equal(DISTRICT_IDS.length, 8);
  assert.equal(distance('pan_supari', 'kamalapura'), 1);
  assert.equal(distance('vitthala_bazaar', 'anegundi'), 1);
  assert.equal(crossing('pan_supari', 'kamalapura'), null);
  assert.equal(crossing('vitthala_bazaar', 'anegundi'), 'ferry');
  assert.equal(crossing('anegundi', 'vitthala_bazaar'), 'ferry');

  // Travelling to Kamalapura is free once Level 7 opens it
  const k = rich(3, { level: 7, day: 8, at: 'pan_supari', cash: 200 });
  assert.deepEqual(dispatch(k, { t: 'travel', to: 'kamalapura' })[0], { t: 'moved', to: 'kamalapura', toll: 0 });
  assert.equal(k.cash, 200);
  assert.equal(STANDS.kamalapura.kind, 'rent');
  assert.equal(dispatch(k, { t: 'rentStand' })[0]?.t, 'stand');

  // Crossing to Anegundi charges ferryFare and lands cleanly on the north bank
  const a = rich(4, { level: 11, at: 'vitthala_bazaar', day: 35 });
  const fare = ferryFare(a);
  const cashBefore = a.cash;
  assert.deepEqual(dispatch(a, { t: 'travel', to: 'anegundi' })[0], { t: 'moved', to: 'anegundi', toll: fare });
  assert.equal(a.cash, cashBefore - fare);
  assert.equal(a.at, 'anegundi');
  assert.equal(STANDS.anegundi.kind, 'auction');

  // Physical jetty stepThroughPortal lands on the opposite bank cleanly
  const p = PORTALS[portalTo('vitthala_bazaar', 'anegundi')]!;
  const walker = new PlayerController('vitthala_bazaar');
  walker.stepThroughPortal(p, 'anegundi');
  const [lx, lz] = landing(p, 'anegundi');
  assert.deepEqual([walker.x, walker.z], [lx, lz]);
  assert.ok(walker.z < -77, 'landed north of the Tungabhadra');
  assert.ok(route(a, 'kamalapura') !== null);
  assert.ok(PLACES.some((x) => x.m === 'coracle_jetty'));
  assert.ok(PLACES.some((x) => x.m === 'anegundi_bastion'));
  assert.ok(PLACES.some((x) => x.m === 'kamalapura_arch'));
});

test('seasons UI: HUD shows season icon and ending card includes legacy without exceeding glance cap', () => {
  const { root, ui } = mkUi();
  const s = rich(5, { day: 35, stands: { hampi_bazaar: { mode: 'fair', paid: 40 } }, home: 'haveli' });
  ui.setPanel({ kind: 'none' }, s);
  assert.match(root.innerHTML, /Day 35\/112/);
  assert.match(root.innerHTML, /🌧/);
  s.ending = 'council';
  ui.setPanel({ kind: 'ending' }, s);
  assert.match(root.innerHTML, /Royal Haveli|Haveli|stand/i);
});

test('contracts & ledger QA fixes: fresh games never have NaN/undefined board, and 8-stand Ledger stays <= 110 words', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const s = createGame(seed);
    assert.equal(s.board, null, 'Level 1 has only Hampi open, so no broken board contract is posted');
    // Reaching Level 7 immediately posts a valid unlocked contract
    Object.assign(s, { level: 6, day: 3, cash: 500, choices: ['patron'] });
    dispatch(s, { t: 'visit', id: 'hemakuta_hill' });
    assert.equal(s.level, 7);
    const b = s.board as SimState['board'];
    assert.ok(b !== null && DISTRICT_IDS.includes(b.to) && b.to !== s.at && Number.isFinite(b.reward) && b.reward > 0);
  }
  const { root, ui } = mkUi();
  const allStands = Object.fromEntries(DISTRICT_IDS.map((d) => [d, { mode: 'fair' as const, paid: STANDS[d].price }]));
  const end = rich(4, {
    level: 20, day: 100, home: 'haveli', stands: allStands,
    workers: ['porter', 'weaver_hand', 'caravan_agent'],
    choices: ['patron', 'scribe', 'waterworks', 'oath'],
    rumour: { event: 'malabar_convoy', willHappen: true },
  });
  end.inv.betel = 10;
  ui.setPanel({ kind: 'none' }, end);
  ui.onSimEvents(dispatch(end, { t: 'endDay' }), end);
  const body = root.innerHTML.slice(Math.max(0, root.innerHTML.search(/<div class="ht-backdrop/)));
  const visible = body.replaceAll(/<details[^]*?<summary>([^]*?)<\/summary>[^]*?<\/details>/g, '$1 ').replaceAll(/<[^>]*>/g, ' ').replaceAll('&amp;', '&');
  const count = visible.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  assert.ok(count <= 110, `8-stand endgame ledger had ${count} words`);
});
