import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { C, CHOICES, DISTRICT_IDS, GOODS, LEVELS, OPENS_AT } from '../src/sim/data.ts';
import type { ChoiceDef, ChoiceId, DistrictId, Path } from '../src/sim/data.ts';
import {
  buyPrice, createGame, dispatch, districtBlock, levelChoices, levelGoals, maxBuy, netWorth, nightRisk, openChoices, pathOf,
  portalBlock, route, sellPrice, tollDue, tradeGoal, tradeTag,
} from '../src/sim/engine.ts';
import type { Command, Ending, SimState } from '../src/sim/engine.ts';
import { jumpToLevel } from '../src/dev/debugMenu.ts';
import { PlayerController } from '../src/engine/player.ts';
import * as T from '../src/ui/text.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { ActivePanel, UiCallbacks } from '../src/ui/ui.ts';
import { WONDERS } from '../src/ui/wonders.ts';
import { PORTALS } from '../src/world/layout.ts';
import { arrowPoint, guideGoal, guidePoint, isUnlockLevel, nextTap, parseAssistMode, showMoveGuide, stallPanel } from '../src/world/guide.ts';

/** One side taken at each of the first `n` crossroads. */
const TAKEN: ChoiceId[] = ['patron', 'scribe', 'waterworks', 'oath'];
const choicesBefore = (level: number) => TAKEN.filter((id) => CHOICES[id].level < level);
const at = (level: number, p: Partial<SimState> = {}): SimState => Object.assign(createGame(7), { level, choices: choicesBefore(level) }, p);
const mkUi = () => {
  const root = { innerHTML: '', addEventListener() {} };
  const ui = new GameUI(root as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  return { root, ui, kind: () => ui.panel.kind };
};
const CROSSROADS = [5, 10, 14, 17];
const ALL = Object.keys(CHOICES) as ChoiceId[];
const def = (id: ChoiceId): ChoiceDef => CHOICES[id];
const PATHS: Path[] = ['council', 'voyage', 'shadow', 'survivor'];

// ---------------------------------------------------------------------------
// 1. Twenty levels
// ---------------------------------------------------------------------------

test('levels: twenty of them, each with its own words, and a calendar that only moves forward', () => {
  assert.equal(LEVELS.length, 20);
  assert.equal(T.LEVEL_TEXT.length, 20);
  assert.equal(new Set(T.LEVEL_TEXT.map((l) => l.title)).size, 20);
  LEVELS.forEach((l, i) => assert.ok(i === 0 || l.byDay >= LEVELS[i - 1]!.byDay, `level ${i + 1}`));
  for (const n of CROSSROADS) assert.ok(LEVELS[n - 1]!.byDay > LEVELS[n - 2]!.byDay, `the choice on level ${n} stays open for at least a day`);
  assert.deepEqual([1, ...DISTRICT_IDS.map((d) => OPENS_AT[d])].filter((n) => !Number.isInteger(n) || n < 1 || n > 20), []);
});

test('levels: every goal finishes its level, one level per command', () => {
  const finish: Record<string, (s: SimState) => Command> = {
    worked: () => ({ t: 'work' }),
    bought: () => ({ t: 'buy', good: 'pepper', qty: 2 }),
    sales: (s) => (Object.assign(s.inv, { pepper: 1 }), { t: 'sell', good: 'pepper', qty: 1 }),
    worth: (s) => ((s.cash = 2e4), { t: 'work' }),
    maryada: (s) => ((s.maryada = 90), { t: 'work' }),
    hemakuta_hill: () => ({ t: 'visit', id: 'hemakuta_hill' }),
    guild_hall: () => ({ t: 'visit', id: 'guild_hall' }),
    musical_hall: () => ({ t: 'visit', id: 'musical_hall' }),
    deed: () => ({ t: 'deed', id: 'lamps' }),
    helper: () => ({ t: 'upgradeCart' }),
    import: (s) => ((s.at = 'vitthala_bazaar'), { t: 'buy', good: 'porcelain', qty: 1 }),
    pan_supari: (s) => ((s.at = 'krishna_bazaar'), { t: 'travel', to: 'pan_supari' }),
    vitthala_bazaar: (s) => ((s.at = 'moorish_quarter'), { t: 'travel', to: 'vitthala_bazaar' }),
  };
  LEVELS.forEach(({ any }, i) => {
    for (const [id] of any) {
      const s = at(i + 1, { cash: id === 'worth' ? 5 : 300, choices: choicesBefore(i + 2) });
      const cmd = finish[id]!(s);
      const ev = dispatch(s, cmd);
      assert.deepEqual(ev.at(-1), { t: 'levelUp', level: i + 2 }, `level ${i + 1} by ${id}`);
      assert.equal(ev.filter((e) => e.t === 'levelUp').length, 1);
    }
  });
});

test('levels: a rich trader still climbs 1 to 17 one at a time, then waits for the court day', () => {
  const s = Object.assign(createGame(3), { cash: 1e5 });
  const seen = [1];
  const go = (...cmds: Command[]) => cmds.forEach((c) => dispatch(s, c).forEach((e) => {
    assert.notEqual(e.t, 'refused', JSON.stringify(c));
    if (e.t === 'levelUp') seen.push(e.level);
  }));
  go({ t: 'work' }, { t: 'buy', good: 'pepper', qty: 2 }, { t: 'travel', to: 'krishna_bazaar' });
  while (s.level < 4) { s.avgCost.pepper = 1; go({ t: 'sell', good: 'pepper', qty: 1 }); }
  while (s.level < 17 || openChoices(s).length) {
    const next: Partial<Record<number, Command>> = { 6: { t: 'visit', id: 'hemakuta_hill' }, 8: { t: 'visit', id: 'guild_hall' }, 12: { t: 'visit', id: 'musical_hall' } };
    s.watches = 4;
    if (openChoices(s).length) go({ t: 'choose', id: openChoices(s)[0]! });
    else if (s.level === 7 || s.level === 11) go({ t: 'travel', to: route(s, s.level === 7 ? 'pan_supari' : 'vitthala_bazaar')!.first });
    else go(next[s.level] ?? { t: 'visit', id: 'hemakuta_hill' });
  }
  go({ t: 'visit', id: 'hemakuta_hill' });
  assert.deepEqual(seen, Array.from({ length: 18 }, (_, i) => i + 1));
  go({ t: 'visit', id: 'hemakuta_hill' });
  assert.equal(s.level, 18, `the court sits on Day ${C.courtDay}, not before`);
});

test('levels: the calendar never leaves anyone behind, and the court day, the voyage window and the last fortnight are Levels 18, 19 and 20', () => {
  const s = createGame(11);
  const first: Partial<Record<DistrictId, number>> = {};
  while (!s.ending) {
    for (const d of DISTRICT_IDS) if (!districtBlock(s, d)) first[d] ??= s.day;
    if (s.day >= LEVELS[16]!.byDay && s.day <= C.courtDay) assert.equal(s.level, 18);
    if (s.day >= C.voyageFrom && s.day <= C.voyageTo) assert.equal(s.level, 19);
    if (s.day > C.voyageTo) assert.equal(s.level, 20);
    assert.ok(s.day < LEVELS[s.level - 1]!.byDay, `Day ${s.day} level ${s.level}`);
    dispatch(s, { t: s.destitute && s.watches ? 'porter' : 'endDay' });
  }
  assert.deepEqual(first, { hampi_bazaar: 1, krishna_bazaar: 3, pan_supari: 5, moorish_quarter: 5, soolai_bazaar: 5, kamalapura: 8, vitthala_bazaar: 12, anegundi: 14 });
  assert.equal(s.level, 20);
  assert.equal(s.day, C.days);
});

test('levels: the season is plain JSON and replays the same, choices and all', () => {
  const run = (save: boolean) => {
    let s = createGame(21);
    for (let i = 0; !s.ending; i++) {
      const id = openChoices(s)[i % 2] ?? openChoices(s)[0];
      dispatch(s, id ? { t: 'choose', id } : s.watches ? { t: 'work' } : { t: 'endDay' });
      if (id && openChoices(s).length) dispatch(s, { t: 'choose', id: openChoices(s).find((k) => def(k).coin >= 0)! });
      if (save) s = JSON.parse(JSON.stringify(s));
    }
    return s;
  };
  assert.deepEqual(run(true), run(false));
  assert.equal(run(false).choices.length, 4);
  assert.match(readFileSync('src/main.ts', 'utf8'), /hampi\.save\.v7/);
});

test('dev: jump to any level 1 to 20 lands on a day that keeps it there', () => {
  for (let level = 1; level <= 20; level++) {
    const s = createGame(5);
    s.choices = ['patron', 'scribe', 'waterworks', 'oath'];
    jumpToLevel(s, level);
    dispatch(s, { t: 'visit', id: 'hemakuta_hill' });
    assert.ok(s.level === level || (level === 6 && s.level === 7), `level ${level} became ${s.level}`);
    assert.deepEqual(openChoices(s).length > 0, CROSSROADS.includes(level));
  }
});

// ---------------------------------------------------------------------------
// 2. Choices
// ---------------------------------------------------------------------------

test('choices: four crossroads of two to four sides; each has a free one and every outcome has at least one', () => {
  assert.deepEqual([...new Set(ALL.map((id) => def(id).level))].sort((a, b) => a - b), CROSSROADS);
  for (const n of CROSSROADS) {
    const ids = levelChoices(n);
    assert.ok(ids.length >= 2 && ids.length <= (n === 17 ? 4 : 3), `level ${n}`);
    assert.ok(ids.some((id) => def(id).coin >= 0), `a poor trader can still choose on level ${n}`);
  }
  for (const p of PATHS) assert.ok(ALL.some((id) => def(id).path === p), p);
  assert.deepEqual(new Set(levelChoices(17).map((id) => def(id).path)), new Set(PATHS), 'the last crossroads offers all four');
});

test('choices: each pays exactly what its button says, once, and only at its own crossroads', () => {
  for (const id of ALL) {
    const d = def(id);
    const s = at(d.level, { cash: 500, maryada: 40, heat: 2, day: LEVELS[d.level - 1]!.byDay - 1 });
    const level = s.level;
    const ev = dispatch(s, { t: 'choose', id });
    assert.deepEqual(ev[0], { t: 'chose', id });
    assert.deepEqual([s.cash, s.maryada, s.heat], [500 + d.coin, 40 + d.maryada, Math.max(0, 2 + d.heat)], id);
    assert.equal(s.choices.at(-1), id);
    assert.ok(s.level >= level);
    for (const other of levelChoices(d.level)) {
      const before = JSON.stringify(s);
      assert.deepEqual(dispatch(s, { t: 'choose', id: other }), [{ t: 'refused', reason: 'choice' }]);
      assert.equal(JSON.stringify(s), before);
    }
    const early = at(d.level - 1, { cash: 500 });
    assert.deepEqual(dispatch(early, { t: 'choose', id }), [{ t: 'refused', reason: 'choice' }]);
    if (d.coin < 0) {
      const poor = at(d.level, { cash: -d.coin - 1 });
      assert.deepEqual(dispatch(poor, { t: 'choose', id }), [{ t: 'refused', reason: 'cash' }]);
      assert.equal(openChoices(poor).length, levelChoices(d.level).length);
    }
  }
});

test('choices: wealth alone does not pass a crossroads, the calendar does', () => {
  for (const n of CROSSROADS) {
    const s = at(n, { cash: 1e5, day: LEVELS[n - 1]!.byDay - 1 });
    dispatch(s, { t: 'work' });
    assert.equal(s.level, n);
    dispatch(s, { t: 'endDay' });
    assert.ok(s.level > n);
    assert.equal(levelChoices(n).some((id) => s.choices.includes(id)), false, 'an unmade choice is simply left behind');
  }
});

test('paths: the most-picked outcome leads, the latest breaks a tie, and the story changes its words', () => {
  assert.equal(pathOf({ choices: [] }), 'survivor');
  assert.equal(pathOf({ choices: ['patron', 'letter'] }), 'voyage');
  assert.equal(pathOf({ choices: ['patron', 'scribe', 'syndicate', 'berth', 'oath'] }), 'council');
  assert.equal(pathOf({ choices: ['hustler', 'nightmap', 'waterworks', 'oxen'] }), 'shadow');
  for (const level of [11, 13, 15, 18, 19, 20]) {
    const lines = (['waterworks', 'syndicate', 'corner', 'oxen'] as ChoiceId[]).map((id) => T.levelBeat({ level, choices: [id] }));
    assert.equal(new Set(lines).size, 4, `level ${level}`);
  }
});

test('paths: none of them shuts an outcome; all four endings stay open after any choices', () => {
  for (const choices of [['patron', 'scribe', 'waterworks', 'oath'], ['hustler', 'letter', 'syndicate', 'berth'], ['hustler', 'nightmap', 'corner', 'nightking'], ['patron', 'scribe', 'corner', 'oxen']] as ChoiceId[][]) {
    const reach = (p: Partial<SimState>, c: Command): Ending | null => {
      const s = at(18, { choices: [...choices], cash: C.seatWorth * 2, maryada: 60, ...p });
      dispatch(s, c);
      return s.ending;
    };
    assert.equal(reach({ day: C.courtDay, at: 'pan_supari' }, { t: 'acceptSeat' }), 'council');
    assert.equal(reach({ level: 19, day: C.voyageFrom, at: 'vitthala_bazaar' }, { t: 'acceptVoyage' }), 'vesuvius');
    assert.equal(reach({ level: 20, day: C.days }, { t: 'endDay' }), 'chandragiri');
    const caught = Array.from({ length: 120 }, (_, rng) => reach({ rng, cash: 0, heat: 5, at: 'soolai_bazaar' }, { t: 'travel', to: 'vitthala_bazaar', night: true }));
    assert.ok(caught.includes('banished'));
  }
});

test('paths: the smuggler’s map makes the night road safer, and heat makes it worse', () => {
  assert.equal(nightRisk({ heat: 0, choices: [] }), C.nightBase);
  assert.equal(nightRisk({ heat: 0, choices: ['nightmap'] }), C.nightMap);
  assert.ok(nightRisk({ heat: 2, choices: ['nightmap'] }) > C.nightMap);
  assert.equal(nightRisk({ heat: 99, choices: [] }), 0.8);
});

// ---------------------------------------------------------------------------
// 3. The guide: arrow, tags and the one glowing button
// ---------------------------------------------------------------------------

/** Day and progress a level is normally played with. */
const onDay = (level: number, p: Partial<SimState> = {}) =>
  at(level, { cash: 5000, maryada: 60, cart: 2, choices: TAKEN, day: level === 18 ? C.courtDay : level === 19 ? C.voyageFrom + 1 : level === 20 ? C.voyageTo + 3 : 5, ...p });

test('guide: each level points at its own place', () => {
  const key = (s: SimState) => { const g = guideGoal(s); return g && `${g.at}:${g.place.id ?? g.place.m}`; };
  assert.equal(key(at(1)), 'hampi_bazaar:stall_spice');
  assert.equal(key(at(2)), 'hampi_bazaar:stall_spice');
  assert.equal(key(at(3, { inv: { ...createGame(1).inv, pepper: 3 } })), 'krishna_bazaar:stall_textile', 'carry pepper south');
  assert.equal(key(onDay(6)), 'hampi_bazaar:hemakuta_hill');
  assert.match(key(onDay(7))!, /^pan_supari:/);
  assert.match(key(onDay(8))!, /:guild_hall$/);
  assert.match(key(onDay(11))!, /^vitthala_bazaar:/);
  assert.equal(key(onDay(12)), 'vitthala_bazaar:stall_porcelain');
  assert.equal(key(onDay(18)), 'pan_supari:allasani_peddana');
  const fare = { cash: C.voyageWorth + 500 };
  assert.equal(key(onDay(19, fare)), 'vitthala_bazaar:marco_aniello_ferraro');
  assert.equal(key(onDay(19, { ...fare, loan: { day: C.voyageFrom, principal: 5, owed: 5, dueDay: C.voyageFrom + 5 } }))?.endsWith('ferraro'), false, 'no point sending a debtor to the ship');
  assert.match(key(onDay(20))!, /:ramaswamy_road_crier$/);
});

test('guide: a trader told to grow rich is sent for a bigger cart once it is affordable, and the strip says so', () => {
  const { root, ui } = mkUi();
  for (const [level, cart, want] of [[13, 0, true], [13, 2, false], [11, 0, false], [12, 0, false]] as const) {
    const s = onDay(level, { cart });
    assert.equal(guideGoal(s)!.place.m === 'guild_hall', want);
    ui.setPanel({ kind: 'none' }, s);
    assert.equal(root.innerHTML.includes('🛒 Buy a bigger cart'), want);
  }
});

test('guide: silent while a choice waits, when the day is spent far from the goal, and when the tale is over', () => {
  for (const n of CROSSROADS) assert.equal(guideGoal(at(n, { choices: [] })), null);
  assert.equal(guideGoal(onDay(11, { watches: 0 })), null);
  assert.notEqual(guideGoal(onDay(11, { watches: 0, at: 'vitthala_bazaar' })), null);
  assert.equal(guideGoal(onDay(6, { ending: 'council' })), null);
  assert.equal(guideGoal(onDay(6, { destitute: true })), null);
});

test('guide: never leads through a closed road', () => {
  for (let level = 1; level <= 20; level++) for (const from of DISTRICT_IDS) {
    const s = onDay(level, { at: from });
    const goal = guideGoal(s);
    if (districtBlock(s, from) || !goal) continue;
    assert.equal(districtBlock(s, goal.at), null);
    for (let k = 0; s.at !== goal.at; k++) {
      s.at = route(s, goal.at)!.first;
      assert.equal(districtBlock(s, s.at), null);
      assert.ok(k < 5);
    }
  }
});

test('guide: from any open district, simply walking at the arrow arrives, on every level', () => {
  for (const level of [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 18, 19, 20]) for (const from of DISTRICT_IDS) {
    const s = onDay(level, { at: from, watches: 9 });
    if (districtBlock(s, from)) continue;
    const walker = new PlayerController(from);
    walker.portalClosed = (i) => portalBlock(s, PORTALS[i]!.edge) !== null;
    let there = false;
    for (let t = 0; t < 60 * 60 && !there; t++) {
      const to = guidePoint(s)!;
      const p = arrowPoint(to, walker.x, walker.z);
      const [dx, dz] = [p.x - walker.x, p.z - walker.z];
      const d = Math.hypot(dx, dz) || 1;
      const through = walker.step(1 / 60, dx / d, dz / d, s.at);
      if (through) { s.at = through.targetDistrict; walker.stepThroughPortal(through.portal, s.at); }
      const goal = guidePoint(s)?.place;
      there = !!goal && walker.findNearestInteractable(s.at)?.place === goal;
    }
    assert.ok(there, `level ${level} from ${from}: stopped in ${s.at} at ${walker.x.toFixed(1)}, ${walker.z.toFixed(1)}`);
  }
});

test('tags: SELL means a real profit on what was paid, BUY a real bargain', () => {
  const s = onDay(13, { at: 'hampi_bazaar' });
  for (const g of GOODS) { s.inv[g] = 1; s.avgCost[g] = sellPrice(s, g) - 1; }
  for (const g of GOODS) assert.equal(tradeTag(s, g), 'sell');
  for (const g of GOODS) s.avgCost[g] = sellPrice(s, g) + 1;
  for (const g of GOODS) assert.notEqual(tradeTag(s, g), 'sell');
  for (const g of GOODS) s.inv[g] = 0;
  s.x.pepper[0] = -1;
  assert.equal(tradeTag(s, 'pepper'), 'buy');
  s.x.pepper[0] = 1;
  assert.equal(tradeTag(s, 'pepper'), null);
  assert.equal(tradeTag(s, 'porcelain'), null, 'never sold here');
});

test('Max: buys all the cart holds, but in Vitthala keeps the toll home', () => {
  for (const cash of [60, 120, 400]) {
    const s = onDay(12, { at: 'vitthala_bazaar', cash, cart: 1 });
    const before = JSON.stringify(s);
    const n = maxBuy(s, 'porcelain');
    assert.equal(JSON.stringify(s), before, 'only a look');
    if (n) dispatch(s, { t: 'buy', good: 'porcelain', qty: n });
    assert.ok(s.cash >= tollDue(s), `${cash}: ${s.cash} left, toll ${tollDue(s)}`);
  }
  const s = at(2, { cash: 80 });
  dispatch(s, { t: 'buy', good: 'pepper', qty: maxBuy(s, 'pepper') });
  assert.equal(dispatch(s, { t: 'buy', good: 'pepper', qty: 1 })[0]!.t, 'refused');
});

test('glow: a beginner who only follows arrow, tag and glowing button almost always reaches Level 4 on the first day', () => {
  let dayOne = 0;
  for (let seed = 1; seed <= 100; seed++) {
    const s = createGame(seed);
    assert.equal(nextTap(s), 'work');
    assert.equal(stallPanel(s), 'work');
    for (let i = 0; i < 60 && s.level < 4; i++) {
      const tap = nextTap(s);
      if (tap === 'work') dispatch(s, { t: 'work' });
      else if (tap === 'sleep') dispatch(s, { t: 'endDay' });
      else if (tap === 'trade') {
        const sell = GOODS.find((g) => tradeTag(s, g) === 'sell');
        const good = sell ?? GOODS.find((g) => tradeTag(s, g) === 'buy' && maxBuy(s, g))!;
        dispatch(s, { t: sell ? 'sell' : 'buy', good, qty: sell ? s.inv[good] : maxBuy(s, good) });
      } else dispatch(s, { t: 'travel', to: route(s, guideGoal(s)!.at)!.first });
    }
    assert.ok(s.level >= 4 && s.day <= 4, `seed ${seed}: level ${s.level} on Day ${s.day}`);
    assert.equal(stallPanel(s), 'trade');
    if (s.day === 1) dayOne++;
  }
  assert.ok(dayOne >= 90, `${dayOne} of 100 on Day 1`);
});

test('trade goal: carries cargo to where it usually sells dear, and reads no hidden price', () => {
  const s = onDay(13, { at: 'hampi_bazaar', inv: { ...createGame(1).inv, pepper: 4 } });
  s.avgCost.pepper = buyPrice(s, 'pepper');
  const goal = tradeGoal(s);
  assert.notEqual(goal, 'hampi_bazaar');
  for (const g of GOODS) s.x[g] = s.x[g].map((v) => -v * 3);
  assert.equal(tradeGoal(s), goal);
});

// ---------------------------------------------------------------------------
// 4. The story card
// ---------------------------------------------------------------------------

test('story card: opens by itself on a level up, closes with one tap, and returns from the goal strip', () => {
  const { root, ui, kind } = mkUi();
  const s = createGame(1);
  ui.resetSessionMeta();
  ui.setPanel({ kind: 'none' }, s);
  assert.equal(kind(), 'story', 'a new game starts with Level 1');
  assert.match(root.innerHTML, /1 · First Coin/);
  ui.dismiss();
  assert.equal(kind(), 'none');
  assert.match(root.innerHTML, /data-act="open-story"/);
  ui.onSimEvents(dispatch(s, { t: 'work' }), s);
  assert.equal(kind(), 'story');
  assert.match(root.innerHTML, /2 · First Sack/);
  assert.equal(root.innerHTML.split('<button').length - 1, 1, 'one button: ▶ Go');
});

test('story card: after a night it waits behind the ledger', () => {
  const { ui, kind } = mkUi();
  const s = createGame(1);
  ui.setPanel({ kind: 'none' }, s);
  ui.onSimEvents(dispatch(s, { t: 'endDay' }), s);
  assert.equal(kind(), 'ledger');
  ui.dismiss();
  assert.equal(kind(), 'story');
  ui.dismiss();
  assert.equal(kind(), 'none');
});

test('story card: a crossroads cannot be waved away, shows every price, and closes once a side is taken', () => {
  for (const n of CROSSROADS) {
    const { root, ui } = mkUi();
    const s = at(n, { cash: 0, day: LEVELS[n - 1]!.byDay - 1 });
    ui.setPanel({ kind: 'none' }, s);
    ui.dismiss();
    assert.equal(ui.panel.kind, 'story');
    assert.doesNotMatch(root.innerHTML, /data-act="close"/);
    const plain = root.innerHTML.replaceAll(/<\/?i[^>]*>/g, '');
    for (const id of levelChoices(n)) {
      const button = plain.match(new RegExp(`<button[^>]*data-choice="${id}"[^]*?</button>`))![0];
      assert.ok(button.includes(T.CHOICE_TEXT[id].label) && button.includes(T.choiceGains(id)), id);
      assert.equal(/ disabled/.test(button), def(id).coin < 0, `${id} costs coin this trader has not got`);
    }
    const free = levelChoices(n).find((id) => def(id).coin >= 0)!;
    ui.onSimEvents(dispatch(s, { t: 'choose', id: free }), s);
    assert.ok(root.innerHTML.includes(T.CHOICE_TEXT[free].echo));
    if (s.level === n) assert.equal(ui.panel.kind, 'none');
  }
});

test('toast: old news never covers a panel the player has just opened', () => {
  const { root, ui } = mkUi();
  const s = at(7);
  ui.setPanel({ kind: 'none' }, s);
  ui.toast('hello');
  assert.match(root.innerHTML, /ht-toast/);
  ui.setPanel({ kind: 'trade' }, s);
  assert.doesNotMatch(root.innerHTML, /ht-toast/);
  ui.onSimEvents(dispatch(s, { t: 'buy', good: 'pepper', qty: 1 }), s);
  assert.match(root.innerHTML, /ht-toast/, 'what happens inside the panel is still said');
});

test('story card: names exactly what the level opens', () => {
  assert.deepEqual(T.levelOpens(3), ['🔓 Krishna Bazaar', ...T.levelOpens(3).slice(1)]);
  assert.ok(T.levelOpens(10).includes('🔓 Vitthala Bazaar') && T.levelOpens(10).includes('🏦 Loans'));
  assert.deepEqual(T.levelOpens(7)[0], '🔓 Kamalapura');
  assert.deepEqual(T.levelOpens(11), ['🔓 Anegundi Citadel']);
  for (const n of [2, 6, 8, 9, 13, 15, 18, 20]) assert.deepEqual(T.levelOpens(n), [], `level ${n}`);
});

// ---------------------------------------------------------------------------
// 5. Nobody reads: the anti wall-of-text guard
// ---------------------------------------------------------------------------

const words = (t: string) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
/** Text on screen before the reader opens anything: closed folds count as their summary. */
const visible = (html: string) => html.replaceAll(/<details[^]*?<summary>([^]*?)<\/summary>[^]*?<\/details>/g, '$1 ').replaceAll(/<[^>]*>/g, ' ').replaceAll('&amp;', '&');

test('copy guard: no line the game says by itself is longer than 14 words, or more than one sentence', () => {
  assert.equal(T.MAX_WORDS, 14);
  const lines: [string, string][] = [];
  const add = (where: string, ...t: string[]) => t.forEach((line) => lines.push([where, line]));
  T.LEVEL_TEXT.forEach((l, i) => add(`level ${i + 1}`, ...(typeof l.beat === 'string' ? [l.beat] : Object.values(l.beat))));
  for (const c of ALL) add(c, T.CHOICE_TEXT[c].echo);
  for (const [id, e] of Object.entries(T.EVENT_TEXT)) add(id, e.rumour);
  for (const [id, e] of Object.entries(T.ENDING_TEXT)) add(id, e.story, ...(e.rich ? [e.rich] : []));
  for (const [id, p] of Object.entries(T.PATH_INFO)) add(id, p.epilogue);
  for (const [where, line] of lines) assert.equal(line.split(/[.!?](?:\s|$)/).filter(Boolean).length, 1, `${where}: one sentence: ${line}`);
  add('false rumour', T.FALSE_RUMOUR);
  for (const [id, w] of Object.entries(WONDERS)) add(id, w.line);
  for (const [id, e] of Object.entries(T.EVENT_TEXT)) add(id, e.happened);
  for (const [id, n] of Object.entries(T.NPC_PROFILES)) add(id, ...n.greetings);
  for (const [id, r] of Object.entries(T.REFUSAL_TEXT)) add(id, r);
  for (const [id, k] of Object.entries(T.STAND_KIND)) add(id, k.line, k.prompt);
  add('auction', ...T.CALLOUTS);
  for (const [where, line] of lines) assert.ok(words(line) <= T.MAX_WORDS, `${where}: ${words(line)} words: ${line}`);
});

test('copy guard: headlines, tasks and buttons are labels, not sentences', () => {
  for (const { title, task } of T.LEVEL_TEXT) {
    assert.ok(words(title) <= 4, title);
    assert.ok(words(task) <= 5, task);
  }
  for (const c of ALL) assert.ok(words(T.CHOICE_TEXT[c].label) <= 4, c);
  for (const t of [...Object.values(T.DEED_TEXT), ...Object.values(T.STAND_NAME), ...Object.values(T.TIER_INFO).map((i) => i.name)]) assert.ok(words(t) <= 4, t);
});

test('copy guard: every panel stays a glance, not a page', () => {
  const limit: Partial<Record<ActivePanel['kind'], number>> = { story: 55, npc: 45, wonder: 45, gate: 50, work: 75, trade: 75, guild: 90, stand: 45, ledger: 110, map: 60, ending: 70, destitute: 35 };
  const panels: ActivePanel[] = [
    { kind: 'story' }, { kind: 'trade' }, { kind: 'work' }, { kind: 'guild' }, { kind: 'ledger' }, { kind: 'map' }, { kind: 'destitute' }, { kind: 'ending' },
    ...DISTRICT_IDS.map((at): ActivePanel => ({ kind: 'stand', at })),
    { kind: 'npc', npcId: 'allasani_peddana' }, { kind: 'npc', npcId: 'marco_aniello_ferraro' }, { kind: 'wonder', wonderId: 'hemakuta_hill' }, { kind: 'wonder', wonderId: 'gopuram_virupaksha' },
  ];
  let worst = '';
  for (let level = 1; level <= 20; level++) for (const panel of panels) {
    const { root, ui } = mkUi();
    const s = onDay(level, { choices: choicesBefore(level), rumour: { event: 'malabar_convoy', willHappen: true }, insights: ['social_capital', 'employer_risk'] });
    if (panel.kind === 'ending') s.ending = 'chandragiri';
    ui.setPanel(panel, s);
    const html = root.innerHTML;
    const body = html.slice(Math.max(0, html.search(/<div class="ht-(backdrop|dialogue-wrap|map-overlay)/)));
    const n = words(visible(body));
    if (n > limit[panel.kind]!) worst += `\n${panel.kind} on level ${level}: ${n} words`;
  }
  assert.equal(worst, '');
});

test('copy guard: no removed wall of text creeps back', () => {
  const src = readFileSync('src/ui/text.ts', 'utf8') + readFileSync('src/ui/ui.ts', 'utf8');
  for (const gone of ['barks', 'lockAsk', 'UNLOCK_TEXT', 'ORIGIN_TEXT', 'nextGoal']) assert.ok(!src.includes(gone), gone);
});

test('levels: goal strip counts the real goal', () => {
  const s = at(9);
  s.maryada = 12;
  assert.equal(T.goalText(s), `💰${netWorth(s)}/400 · ★12/18`);
  assert.equal(T.goalText(at(1)), '0/1');
  assert.equal(T.goalText(at(6)), '', 'a place to visit needs no number');
  assert.equal(levelGoals(at(18)).length, 0);
});

test('assist modes: Smart boosts on unlock levels, tapers on repeat levels, and respects Full/Hints/Off', () => {
  assert.equal(parseAssistMode(null), 'adaptive');
  assert.equal(parseAssistMode('invalid'), 'adaptive');
  assert.equal(parseAssistMode('minimal'), 'minimal');
  // Unlock levels keep continuous movement arrow in Smart mode
  for (const lv of [1, 2, 3, 5, 6, 8, 10, 11, 12, 18]) {
    assert.equal(isUnlockLevel(lv), true);
    assert.equal(showMoveGuide({ level: lv }, 'adaptive', 0), true);
  }
  // Routine repeat trading levels taper off once the entry pulse fades, and re-show on pulse
  for (const lv of [4, 9, 13, 15, 17]) {
    assert.equal(isUnlockLevel(lv), false);
    assert.equal(showMoveGuide({ level: lv }, 'adaptive', 0), false);
    assert.equal(showMoveGuide({ level: lv }, 'adaptive', 2), true);
    assert.equal(showMoveGuide({ level: lv }, 'full', 0), true);
    assert.equal(showMoveGuide({ level: lv }, 'minimal', 5), false);
    assert.equal(showMoveGuide({ level: lv }, 'off', 5), false);
  }
  // Off and Hints suppress HUD next-tap glow
  assert.equal(nextTap(at(1), 'off'), null);
  assert.equal(nextTap(at(1), 'minimal'), null);
  assert.equal(nextTap(at(1), 'adaptive'), 'work');
});

test('price hints: trade and map show cheap/dear cues only across unlocked districts', () => {
  // Level 1: only Hampi unlocked — never leaks Krishna, Royal or Vitthala
  {
    const { root, ui } = mkUi();
    const s = at(1);
    ui.setPanel({ kind: 'trade' }, s);
    assert.doesNotMatch(root.innerHTML, /Krishna|Royal|Vitthala/);
    ui.setPanel({ kind: 'map' }, s);
    assert.doesNotMatch(root.innerHTML, /ht-tag-buy|ht-tag-dear/);
  }
  // Level 3: Hampi + Krishna unlocked — pepper points to Krishna, never Vitthala; zero-margin betel never fakes a profit
  {
    const { root, ui } = mkUi();
    const s = at(3, { at: 'hampi_bazaar' });
    s.x = Object.fromEntries(GOODS.map((g) => [g, DISTRICT_IDS.map(() => 0)])) as SimState['x'];
    ui.setPanel({ kind: 'trade' }, s);
    assert.match(root.innerHTML, /▲ Krishna/);
    assert.doesNotMatch(root.innerHTML, /Vitthala|Royal/);
    ui.setPanel({ kind: 'map' }, s);
    assert.match(root.innerHTML, /▼ ⚫/);
    assert.match(root.innerHTML, /▲ ⚫/);
    assert.match(root.innerHTML, /▼ 🧵/);
    assert.doesNotMatch(root.innerHTML, /▼ 🍃/);
    // Krishna Betel (buy 5, Hampi sell 4) must NOT suggest selling at Hampi
    s.at = 'krishna_bazaar';
    ui.setPanel({ kind: 'trade' }, s);
    const betelRow = [...root.innerHTML.matchAll(/<tr>([\s\S]*?)<\/tr>/g)][1]![1]!;
    assert.doesNotMatch(betelRow, /▲ Hampi/);
  }
  // Level 10+: Vitthala unlocked — porcelain/horse point to Royal, carried pepper highlights Vitthala on map
  {
    const { root, ui } = mkUi();
    const s = at(11, { at: 'vitthala_bazaar' });
    ui.setPanel({ kind: 'trade' }, s);
    assert.match(root.innerHTML, /▲ Royal/);
    assert.match(root.innerHTML, /▼ Hampi/);
    s.at = 'hampi_bazaar';
    s.inv.pepper = 4;
    ui.setPanel({ kind: 'map' }, s);
    assert.match(root.innerHTML, /ht-tag-sell[^>]*>▲ ⚫/);
  }
});
