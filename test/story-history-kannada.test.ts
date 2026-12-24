import { after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { C, CHOICES, DISTRICT_IDS, EDGES, EVENTS, GOODS, HOMES, LEVELS, STANDS, WONDER_IDS, WORKERS_LIST } from '../src/sim/data.ts';
import type { ChoiceId, HomeId, WonderId } from '../src/sim/data.ts';
import {
  chronicleReady, createGame, dailyCost, dispatch, distance, districtBlock, ferryFare, levelGoals, openChoices, portalBlock, tollDue, wondersSeen,
} from '../src/sim/engine.ts';
import type { Command, Ending, GameMode, SimEvent, SimState } from '../src/sim/engine.ts';
import { TRACK_LIST } from '../src/engine/music.ts';
import { PlayerController } from '../src/engine/player.ts';
import { KN } from '../src/ui/kn.ts';
import { lang, parseLang, setLang, t, tx } from '../src/ui/i18n.ts';
import type { Lang } from '../src/ui/i18n.ts';
import * as T from '../src/ui/text.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { ActivePanel, UiCallbacks } from '../src/ui/ui.ts';
import * as W from '../src/ui/wonders.ts';
import { arrowPoint, ASSIST_LABEL, ASSIST_MODES, guideGoal, guidePoint } from '../src/world/guide.ts';
import { buildInterior } from '../src/world/interiors.ts';
import { DOORS, MUSEUM_FLAGS, PLACES, PORTALS } from '../src/world/layout.ts';
import { CATALOG } from '../src/models/catalog.ts';
import { cutShader, OFF } from '../tools/leanThree.ts';

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const page = { documentElement: { lang: 'en' } };
(globalThis as { document?: unknown }).document = page;
beforeEach(() => setLang('en'));
after(() => setLang('en'));

const mkUi = () => {
  const started: [number, GameMode][] = [], langs: Lang[] = [], sent: Command[] = [];
  const focused: string[] = [];
  let click: (e: unknown) => void = () => {};
  const root = {
    innerHTML: '',
    addEventListener: (_: string, f: typeof click) => { click = f; },
    querySelector: (sel: string) => (sel === '#ht-seed' ? { value: '777' } : { focus: () => focused.push(sel) }),
  };
  const cb = new Proxy({}, { get: (_, k) => (
    k === 'onStartNew' ? (seed: number, mode: GameMode) => started.push([seed, mode])
    : k === 'onLang' ? (l: Lang) => langs.push(l)
    : k === 'onCommand' ? (c: Command) => sent.push(c) : () => undefined) });
  const ui = new GameUI(root as unknown as HTMLElement, cb as unknown as UiCallbacks);
  const tap = (act: string, dataset: Record<string, string> = {}) => {
    const el = { dataset: { act, ...dataset }, closest: () => el };
    click({ target: el, preventDefault() {}, stopPropagation() {} });
  };
  return { root, ui, tap, started, langs, sent, focused };
};
const show = (panel: ActivePanel, s: SimState) => { const { root, ui } = mkUi(); ui.setPanel(panel, s); return root.innerHTML; };
const find = <K extends SimEvent['t']>(evs: SimEvent[], k: K) => evs.find((e): e is Extract<SimEvent, { t: K }> => e.t === k);
const state = (mode: GameMode, p: Partial<SimState> = {}): SimState => Object.assign(createGame(1509, mode), p);
/** A chronicler walks from the first wonder to the last, taking a side wherever the story asks. */
const seeAll = (s: SimState, ids: readonly WonderId[] = WONDER_IDS) => {
  for (const id of ids) {
    dispatch(s, { t: 'visit', id });
    while (openChoices(s)[0]) dispatch(s, { t: 'choose', id: openChoices(s)[0]! });
  }
};

// ---------------------------------------------------------------------------
// 1. History in the places themselves
// ---------------------------------------------------------------------------

test('wonders: seventeen places, each with every part of its history told', () => {
  assert.equal(WONDER_IDS.length, 17);
  assert.deepEqual(Object.keys(W.WONDERS).sort(), [...WONDER_IDS].sort());
  assert.ok(WONDER_IDS.includes('anegundi_bastion') && WONDER_IDS.includes('kamalapura_arch'));
  for (const id of WONDER_IDS) {
    const w = W.WONDERS[id]!;
    for (const part of [w.title, w.line, w.eraNote, w.greatness, w.cityPlanning, w.culturalConnections, w.chronicle]) assert.ok(part.trim().length > 5, id);
    const sentences = w.chronicle.split(/(?<=[.!?])\s+(?=[A-Z])/).length;
    assert.ok(sentences >= 2 && sentences <= 4, `${id}: ${sentences} sentences`);
  }
  assert.match(W.WONDERS.anegundi_bastion!.chronicle + W.WONDERS.anegundi_bastion!.culturalConnections, /Harihara and Bukka[^]*Kishkindha/);
  assert.match(W.WONDERS.kamalapura_arch!.chronicle + W.WONDERS.kamalapura_arch!.cityPlanning, /Chandragiri[^]*Kamalapura Tank/);
});

test('wonders: the Read History fold is closed in Game Mode and open in Story Mode, with all five parts inside', () => {
  for (const id of WONDER_IDS) {
    const w = W.WONDERS[id]!;
    for (const mode of ['game', 'story'] as const) {
      const html = show({ kind: 'wonder', wonderId: id }, state(mode, { level: 13 }));
      const fold = html.match(/<details class="ht-box"( open)?><summary><b>📖 Read History<\/b><\/summary>([^]*?)<\/details>/)!;
      assert.equal(fold[1] ?? '', mode === 'story' ? ' open' : '', `${id} ${mode}`);
      for (const part of [w.eraNote, w.greatness, w.cityPlanning, w.culturalConnections, w.chronicle])
        assert.ok(fold[2]!.includes(part.replaceAll('&', '&amp;').replaceAll('"', '&quot;').slice(0, 60)), `${id}: ${part.slice(0, 30)}`);
      assert.ok(html.indexOf('<details') > html.lastIndexOf('<button'), 'the buttons come before the long read');
    }
  }
});

test('wonders: every one stands in the city where a trader can walk up to it, and the last one is found at a toll gate', () => {
  for (const id of WONDER_IDS) assert.ok(PLACES.some((p) => p.m === id) || PORTALS.some((p) => p.gate), id);
  const seen = new Set<string>();
  for (const at of DISTRICT_IDS) {
    const pc = new PlayerController(at);
    for (const p of PLACES) {
      if (!(p.m in W.WONDERS) || p.m === 'gateway_zigzag') continue;
      const { w, d } = CATALOG[p.m];
      for (let i = 0; i < 32; i++) {
        const a = (i * Math.PI) / 16;
        [pc.x, pc.z] = [p.x + Math.cos(a) * (w / 2 + 1.5), p.z + Math.sin(a) * (d / 2 + 1.5)];
        const near = pc.findNearestInteractable(at);
        if (near?.kind === 'wonder' && near.wonderId) seen.add(near.wonderId);
      }
    }
  }
  assert.deepEqual([...seen].sort(), WONDER_IDS.filter((id) => id !== 'gateway_zigzag').sort());
  assert.match(read('src/main.ts'), /portal\.gate\) runCommand\(\{ t: 'visit', id: 'gateway_zigzag' \}\)/);
});

test('Kamalapura gatehouse: a history to read, and still a road to walk through', () => {
  const arch = PLACES.find((p) => p.m === 'kamalapura_arch')!;
  const idx = PORTALS.findIndex((p) => Math.hypot(p.x - arch.x, p.z - arch.z) < 1);
  assert.ok(idx >= 0, 'the arch stands on its portal');
  const walk = (shut: boolean) => {
    const pc = new PlayerController('pan_supari');
    pc.portalClosed = (i) => shut && i === idx;
    [pc.x, pc.z] = [arch.x, arch.z - 9];
    const prompts = new Set<string>();
    for (let i = 0; i < 600; i++) {
      const hit = pc.step(1 / 60, 0, 1, 'pan_supari');
      prompts.add(pc.findNearestInteractable('pan_supari')?.kind ?? '');
      if (hit) return { to: hit.targetDistrict, prompts };
    }
    return { to: null, prompts };
  };
  const open = walk(false);
  assert.equal(open.to, 'kamalapura', 'walking on leads through, without stopping to read');
  assert.ok(open.prompts.has('wonder'), 'on the way there is something to read');
  assert.ok(walk(true).prompts.has('gate'), 'while the road is closed the guard answers');
});

test('wonders: what was found is part of the saved game, said once, and worth nothing in the market', () => {
  const s = state('game'), before = structuredClone(s);
  const { ui, root } = mkUi();
  ui.setPanel({ kind: 'map' }, s);
  ui.onSimEvents(dispatch(s, { t: 'visit', id: 'lotus_mahal' }), s);
  assert.deepEqual(s.seen, [...before.seen, 'lotus_mahal']);
  assert.ok(root.innerHTML.includes('Wonder found: Lotus Mahal (1/17)'));
  assert.equal(find(dispatch(s, { t: 'visit', id: 'lotus_mahal' }), 'found'), undefined);
  assert.deepEqual({ ...s, seen: before.seen }, before, 'nothing else moved');
  const codex = show({ kind: 'codex' }, JSON.parse(JSON.stringify(s)) as SimState);
  assert.ok(codex.includes('Wonders of Hampi 1/17') && codex.includes('★ Lotus Mahal'));
  assert.equal(codex.match(/<details/g)!.length, 17);
});

// ---------------------------------------------------------------------------
// 2. Kannada
// ---------------------------------------------------------------------------

const text = (html: string) => html
  .replace(/<button[^>]*data-act="lang"[^]*?<\/button>/g, '') // names the other language in its own script
  .replace(/(?:title|aria-label)="([^"]*)"/g, '>$1<')
  .replace(/<[^>]*>/g, ' ').replace(/&(amp|quot|lt|gt|#39);/g, ' ');
/** Keyboard keys and the city's Roman numerals stay as they are. */
const LATIN_OK = /\b(WASD|[EMLNAB]|I{1,3}|IV)\b/g;
const checkKannada = (html: string, where: string) => {
  const said = text(html);
  assert.ok(/[\u0C80-\u0CFF]{2}/.test(said), `${where}: no Kannada`);
  assert.doesNotMatch(said, /undefined|NaN|null|\[object|\{\d\}/, where);
  const left = said.replace(LATIN_OK, '').match(/[A-Za-z]{2,}[^\n]{0,30}/)?.[0];
  assert.equal(left, undefined, where);
};

const allChoices = Object.keys(CHOICES) as ChoiceId[];
const busy = (mode: GameMode, p: Partial<SimState> = {}) => state(mode, {
  level: 13, day: 50, cash: 5000, maryada: 60, heat: 2, choices: ['patron', 'scribe'], at: 'hampi_bazaar', cart: 1, home: 'canal',
  workers: [...WORKERS_LIST], insights: Object.keys(T.INSIGHT_TEXT) as SimState['insights'], rumour: { event: EVENTS[0]!.id, comesTrue: true },
  stands: Object.fromEntries(DISTRICT_IDS.map((d, i) => [d, { mode: (['volume', 'fair', 'luxury'] as const)[i % 3]!, paid: 100 }])),
  loan: { owed: 120, dueDay: 60 }, contract: { good: 'pepper', qty: 3, to: 'pan_supari', byDay: 55, reward: 90 }, ...p,
} as Partial<SimState>);
const PANELS: ActivePanel[] = [
  { kind: 'none' }, { kind: 'title', hasSave: true, seed: 1 }, { kind: 'story' }, { kind: 'trade' }, { kind: 'work' }, { kind: 'guild' }, { kind: 'codex' }, { kind: 'home' },
  { kind: 'chest' }, { kind: 'tavern' }, { kind: 'tavern', table: true }, { kind: 'map' }, { kind: 'ledger' }, { kind: 'destitute' }, { kind: 'ending' },
  ...(Object.keys(HOMES) as HomeId[]).map((id) => ({ kind: 'home', id }) as const),
  ...DISTRICT_IDS.map((at) => ({ kind: 'stand', at }) as const),
  ...Object.keys(T.NPC_PROFILES).map((npcId) => ({ kind: 'npc', npcId }) as const),
  ...WONDER_IDS.map((wonderId) => ({ kind: 'wonder', wonderId }) as const),
  ...PORTALS.flatMap((portal, portalIndex) => (portal.gate || portal.ferry ? [{ kind: 'gate', portalEvent: { portal, portalIndex, targetDistrict: EDGES[portal.edge]![1] } } as ActivePanel] : [])),
];

test('Kannada: every panel, in both modes, has no English left, no hole and no blank', () => {
  setLang('kn');
  for (const mode of ['game', 'story'] as const) {
    for (const panel of PANELS) {
      const name = `${mode} ${JSON.stringify(panel).slice(0, 60)}`;
      checkKannada(show(panel, busy(mode)), name);
      checkKannada(show(panel, state(mode, { level: panel.kind === 'destitute' ? 3 : 1 })), `${name} at level 1`);
      checkKannada(show(panel, busy(mode, { stands: {}, workers: [], loan: null, contract: null, chest: { ...createGame(1).chest, gem: 2 }, inv: { ...createGame(1).inv, gem: 2, betel: 3 } })), `${name} with empty hands`);
    }
  }
});

test('Kannada: every district, good, season, level, choice, path and ending on screen', () => {
  setLang('kn');
  for (const mode of ['game', 'story'] as const) {
    for (const at of DISTRICT_IDS) for (const kind of ['none', 'trade', 'work', 'map'] as const) {
      const html = show({ kind }, busy(mode, { at, level: 16, cart: 2 }));
      checkKannada(html, `${at} ${kind}`);
      if (kind !== 'work') assert.ok(html.includes(KN.DISTRICT_NAME[at].replace('&', '&amp;')), at);
      if (kind === 'trade') for (const g of GOODS) assert.ok(html.includes(KN.GOOD_INFO[g].name), g);
    }
    for (let level = 1; level <= LEVELS.length; level++) for (const pick of allChoices) {
      const html = show({ kind: 'story' }, busy(mode, { level, choices: [pick] }));
      checkKannada(html, `level ${level} after ${pick}`);
      assert.ok(html.includes(KN.LEVEL_TEXT[level - 1]!.title));
      checkKannada(show({ kind: 'none' }, busy(mode, { level, choices: [pick] })), `strip ${level}`);
    }
    for (const ending of Object.keys(T.ENDING_TEXT) as Ending[]) {
      const html = show({ kind: 'ending' }, busy(mode, { ending, choices: ['patron', 'letter', 'syndicate', 'oxen'] }));
      checkKannada(html, ending);
      assert.ok(html.includes(KN.ENDING_TEXT[ending].title));
    }
    for (const day of [1, 30, 60, 90, 112]) checkKannada(show({ kind: 'ledger' }, busy(mode, { day })), `day ${day}`);
  }
  const asked = new Set<string>();
  for (const level of [5, 10, 14, 17]) {
    const s = busy('game', { level, choices: (['patron', 'scribe', 'waterworks'] as const).slice(0, [5, 10, 14, 17].indexOf(level)) });
    const html = show({ kind: 'story' }, s);
    for (const id of openChoices(s)) { asked.add(id); assert.ok(html.includes(KN.CHOICE_TEXT[id].label), id); }
  }
  assert.equal(asked.size, 12, 'all twelve choices were offered');
});

test('Kannada: no table misses an entry, and every name the world or the sim hands over has its Kannada', () => {
  const kannada = (s: string, at: string) => assert.ok(/[\u0C80-\u0CFF]/.test(s) || !/\p{L}/u.test(s), `${at}: ${s}`);
  const walk = (v: unknown, at: string): void => {
    if (typeof v === 'string') { assert.ok(v.trim(), at); kannada(v, at); }
    else for (const [k, x] of Object.entries(v as object)) walk(x, `${at}.${k}`);
  };
  walk(KN, 'KN');
  const holes = (s: string) => [...new Set(s.match(/\{\d\}/g))].sort().join();
  for (const [en, kn] of Object.entries(KN.ui)) {
    assert.equal(holes(kn), holes(en), en);
    assert.equal([...kn.matchAll(/\p{Extended_Pictographic}/gu)].join(), [...en.matchAll(/\p{Extended_Pictographic}/gu)].join(), en);
  }
  setLang('kn');
  const labels = [
    ...MUSEUM_FLAGS.map((f) => f.label),
    ...PORTALS.map((p) => (p.gate ? `${p.gate[0]!.toUpperCase()}${p.gate.slice(1)} Toll Gate` : p.ferry ? 'Coracle Ferry' : 'City Road')),
    ...PLACES.filter((p) => p.m in DOORS).map((p) => CATALOG[p.m].label),
    ...(['guild', 'home', 'tavern', 'warehouse', 'foreign_house', 'palace_hall'] as const).flatMap((k) => buildInterior(k, 'haveli').stations.map((st) => st.label)),
    ...ASSIST_MODES.map((m) => ASSIST_LABEL[m]), ...T.TENDER_RIVALS, ...Object.values(T.AUCTION_RIVAL),
    ...TRACK_LIST.flatMap((k) => [k.title, k.raga, k.place]), ...Object.values(W.WONDERS).map((w) => w.category),
    ...[...read('index.html').matchAll(/data-(?:t|label)="([^"]+)"/g)].map((m) => m[1]!),
  ];
  assert.ok(labels.length > 90, String(labels.length));
  for (const l of labels) assert.ok(l in KN.ui && tx(l) !== l, `“${l}” has no Kannada`);
  for (const [file, re] of [['src/world/interiors.ts', /station\('([^']+)'/g]] as const) for (const m of read(file).matchAll(re)) assert.ok(m[1]! in KN.ui, m[1]);
  for (const d of DISTRICT_IDS) assert.ok(T.DISTRICT_NAME[d] === KN.DISTRICT_NAME[d]);
  assert.equal(T.GOOD_INFO.betel.icon, '🍃', 'icons come from the English table');
  for (const id of WONDER_IDS) assert.equal(W.WONDERS[id]!.chronicle, KN.WONDERS[id].chronicle);
});

test('Kannada: refusals, toasts and the night’s news are said in the language of the moment', () => {
  setLang('kn');
  for (const reason of Object.keys(T.REFUSAL_TEXT)) {
    const { root, ui } = mkUi();
    ui.setPanel({ kind: 'trade' }, state('game'));
    ui.onSimEvents([{ t: 'refused', reason }], state('game'));
    checkKannada(root.innerHTML.match(/<div class="ht-toast[^]*?<\/div>/)![0], reason);
  }
  const night = { t: 'dayEnded', costs: 4, spoiled: { betel: 2 }, payroll: [{ worker: 'porter', net: 12 }], stands: [{ at: 'hampi_bazaar', net: 20, take: 30, dues: 10 }], walkout: true, stipend: 40 };
  for (const { id } of EVENTS) for (const happened of [true, false]) {
    const { root, ui, tap } = mkUi();
    const s = state('story');
    ui.setPanel({ kind: 'none' }, s);
    ui.onSimEvents([night, { t: 'news', event: id, happened }] as unknown as SimEvent[], s);
    checkKannada(root.innerHTML, `${id} ${happened}`);
    assert.ok(root.innerHTML.includes(happened ? KN.EVENT_TEXT[id]!.happened : KN.FALSE_RUMOUR));
    tap('lang');
    assert.ok(!/[\u0C80-\u0CFF]/.test(text(root.innerHTML)), 'and back in English, with the same news');
    tap('lang');
  }
  for (const ev of [
    { t: 'found', id: 'aqueduct' }, { t: 'hired', worker: 'caravan_agent' }, { t: 'fired', worker: 'porter' }, { t: 'outbid', at: 'anegundi' }, { t: 'caught', fine: 30 }, { t: 'defaulted' }, { t: 'moved', to: 'anegundi', toll: 12 },
    { t: 'tender', at: 'pan_supari', mine: 4, rivals: [7, 5], won: false }, { t: 'stand', at: 'moorish_quarter', open: true, coin: -50 }, { t: 'stand', at: 'moorish_quarter', open: false, coin: 50 },
    { t: 'traded', good: 'gem', side: 'sell', qty: 2, total: 90, profit: -4 },
    ...['borrowed', 'repaid', 'endowed', 'contract', 'delivered', 'handcart', 'oxcart', 'porter', 'nightRun'].map((what) => ({ t: 'ok', what })),
  ]) {
    const { root, ui } = mkUi();
    ui.setPanel({ kind: 'trade' }, state('game', { level: 13 }));
    ui.onSimEvents([ev] as unknown as SimEvent[], state('game', { level: 13 }));
    const toast = root.innerHTML.match(/<div class="ht-toast[^]*?<\/div>/)?.[0];
    if (toast && /\p{L}/u.test(text(toast))) checkKannada(toast, JSON.stringify(ev));
  }
});

test('language button: one tap on the title and in the Ledger, remembered, focus kept, the rest of the page told', () => {
  for (const kind of ['title', 'ledger'] as const) {
    const { root, ui, tap, langs, focused } = mkUi();
    ui.setPanel(kind === 'title' ? { kind, hasSave: false, seed: 5 } : { kind }, state('game', { level: 5 }));
    const row = kind === 'title' ? /<button[^>]*data-act="lang" lang="(kn|en)">🌐 (ಕನ್ನಡ|English)</ : /data-act="assist"[^]*?data-act="lang" lang="(kn|en)">🌐 (ಕನ್ನಡ|English)<[^]*?data-act="open-codex"/;
    assert.deepEqual([...root.innerHTML.match(row)!].slice(1), ['kn', 'ಕನ್ನಡ']);
    tap('lang');
    assert.deepEqual([lang(), page.documentElement.lang, langs.at(-1), focused.at(-1)], ['kn', 'kn', 'kn', '[data-act="lang"]']);
    assert.deepEqual([...root.innerHTML.match(row)!].slice(1), ['en', 'English']);
    assert.ok(root.innerHTML.includes(kind === 'title' ? 'ಪಂಪಾಪುರದ ತಕ್ಕಡಿ' : 'ಲೆಕ್ಕ') || kind === 'ledger');
    checkKannada(root.innerHTML, kind);
    if (kind === 'title') assert.ok(root.innerHTML.includes('value="777"'), 'a typed market number survives');
    tap('lang');
    assert.deepEqual([lang(), page.documentElement.lang], ['en', 'en']);
    assert.ok(!/[\u0C80-\u0CFF]/.test(text(root.innerHTML)));
  }
  assert.deepEqual([parseLang('kn'), parseLang('en'), parseLang(null), parseLang('xx')], ['kn', 'en', 'en', 'en']);
  const main = read('src/main.ts');
  assert.match(main, /LANG_KEY = 'hampi\.lang\.v1'/);
  assert.ok(main.indexOf('setLang(parseLang(') < main.indexOf('createGame(currentSeed)'), 'set before anything is drawn');
});

test('Kannada needs no network: no font file, no font service, only fonts the system has', () => {
  const css = read('src/ui/style.css');
  assert.doesNotMatch(css, /@font-face|@import|url\(/);
  assert.match(css, /:lang\(kn\) \{ font-family: 'Noto Sans Kannada', 'Tunga'/);
  for (const f of ['src/ui/i18n.ts', 'src/ui/kn.ts']) assert.doesNotMatch(read(f), /fetch\(|https?:|import\(/, f);
  assert.equal(t('Day {0}', 3), 'Day 3');
  setLang('kn');
  assert.equal(t('Day {0}', 3), 'ದಿನ 3');
  assert.equal(tx('someone new'), 'someone new');
});

test('icons: tapping any icon with a title shows its meaning, and the Ledger lists an Icon key in both languages', () => {
  const { root, ui, tap } = mkUi();
  let clickFn: (e: unknown) => void = () => {};
  const fakeRoot = {
    innerHTML: '',
    addEventListener: (_: string, f: typeof clickFn) => { clickFn = f; },
    querySelector: () => null,
  };
  const ui2 = new GameUI(fakeRoot as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  const s = state('game', { level: 5, heat: 2 });
  ui2.setPanel({ kind: 'none' }, s);
  // Simulate tapping a HUD icon span (e.g. Worth or Maryada) on touch/mouse
  const tipEl = { title: 'Worth: coin, cargo and carts', closest: (sel: string) => (sel.includes('[title]') ? tipEl : null) };
  clickFn({ target: tipEl });
  assert.match(fakeRoot.innerHTML, /ht-toast">Worth: coin, cargo and carts</);
  // Ledger includes collapsible Icons legend in both EN and KN
  ui.setPanel({ kind: 'ledger' }, s);
  assert.match(root.innerHTML, /❓ Icons<\/b><\/summary>[^]*Worth: coin, cargo and carts[^]*Maryada: your good name/);
  tap('lang');
  assert.match(root.innerHTML, /❓ ಚಿಹ್ನೆಗಳು<\/b><\/summary>[^]*ಒಟ್ಟು ಆಸ್ತಿ: ಪಣ, ಸರಕು, ಗಾಡಿ[^]*ಮರ್ಯಾದೆ: ನಿಮ್ಮ ಒಳ್ಳೆಯ ಹೆಸರು/);
});

// ---------------------------------------------------------------------------
// 3. Story Mode and Game Mode
// ---------------------------------------------------------------------------

test('title: two ways to play, Game Mode by default, and play again keeps the mode', () => {
  const { root, ui, tap, started } = mkUi();
  ui.setPanel({ kind: 'title', hasSave: true, seed: 5 }, state('game'));
  assert.match(root.innerHTML, /data-mode="game"><b>⚖ Game Mode<[^]*data-mode="story"><b>📜 Story Mode</);
  tap('start-new', { mode: 'game' });
  tap('start-new', { mode: 'story' });
  assert.deepEqual(started, [[777, 'game'], [777, 'story']]);
  ui.setPanel({ kind: 'ending' }, state('story', { ending: 'chronicler' }));
  tap('play-again');
  assert.equal(started.at(-1)![1], 'story');
  assert.equal(createGame(5).mode, 'game');
  assert.deepEqual({ ...createGame(5), mode: 0 }, { ...createGame(5, 'game'), mode: 0 });
});

test('saves from before Story Mode open as Game Mode and play on the same', () => {
  const old = JSON.parse(JSON.stringify(createGame(88))) as SimState & { mode?: GameMode };
  delete (old as { mode?: GameMode }).mode;
  const { mode: _, ...fresh } = createGame(88);
  assert.deepEqual(old, fresh, 'nothing else in the save changed');
  assert.match(read('src/main.ts'), /savedState\.mode \?\?= 'game'/);
  const now = createGame(88);
  old.mode ??= 'game';
  for (const c of [{ t: 'work' }, { t: 'endDay' }, { t: 'buy', good: 'pepper', qty: 2 }, { t: 'endDay' }] as Command[]) assert.deepEqual(dispatch(old as SimState, c), dispatch(now, c));
  assert.deepEqual(old, now);
});

test('Story Mode: 300 pana, every district open from the first day, and no toll or fare anywhere in any season', () => {
  const s = state('story');
  assert.equal(s.cash, 300);
  for (const at of DISTRICT_IDS) {
    assert.equal(districtBlock(s, at), null, at);
    for (const day of [1, 30, 60, 90, 112]) {
      const here = state('story', { at, day });
      assert.deepEqual([tollDue(here), ferryFare(here)], [0, 0]);
    }
  }
  EDGES.forEach((_, i) => assert.equal(portalBlock(s, i), null));
  // a walk to every district and back on one day: free, no watch spent, never caught
  for (const to of DISTRICT_IDS) while (s.at !== to) {
    const next = DISTRICT_IDS.find((d) => distance(s.at, d) === 1 && distance(d, to) < distance(s.at, to))!;
    const ev = dispatch(s, { t: 'travel', to: next, night: true });
    assert.equal(find(ev, 'moved')?.toll, 0, `${next}: ${JSON.stringify(ev)}`);
  }
  assert.deepEqual([s.cash, s.watches, s.day, s.heat], [300, C.watches, 1, 0]);
  const game = state('game');
  assert.ok(districtBlock(game, 'vitthala_bazaar') && tollDue(state('game', { at: 'soolai_bazaar', level: 13 })) > 0, 'Game Mode still locks and charges');
});

test('Story Mode: idle for all 112 days, or ruinous, and never destitute, banished or out of coin', () => {
  for (const seed of [1, 7, 42, 1509, 99999]) for (const reckless of [false, true]) {
    const s = createGame(seed, 'story');
    let stipends = 0;
    for (let guard = 0; !s.ending && guard < 400; guard++) {
      while (openChoices(s)[0]) dispatch(s, { t: 'choose', id: openChoices(s).find((id) => s.cash + CHOICES[id].coin >= 0)! });
      if (reckless) {
        for (const w of WORKERS_LIST) dispatch(s, { t: 'hire', worker: w });
        dispatch(s, { t: 'borrow', amount: 200 });
        for (const good of ['betel', 'porcelain', 'pepper'] as const) dispatch(s, { t: 'buy', good, qty: 999 });
      }
      const night = find(dispatch(s, { t: 'endDay' }), 'dayEnded');
      if (night) stipends += night.stipend;
      assert.equal(s.destitute, false, `seed ${seed} day ${s.day}`);
      assert.ok(s.cash >= 0, `seed ${seed} day ${s.day}: ${s.cash}`);
      assert.ok(s.cash >= dailyCost(s) || s.ending, 'enough for tomorrow');
    }
    assert.equal(s.ending, 'chandragiri', 'the calendar still ends the tale');
    if (reckless) assert.ok(stipends > 0, 'the Raya paid');
  }
  // the same idleness in Game Mode is still a risk, and nobody pays for it
  const g = createGame(7);
  while (!g.ending && !g.destitute) { const n = find(dispatch(g, { t: 'endDay' }), 'dayEnded'); if (n) assert.equal(n.stipend, 0); }
  assert.ok(g.destitute || g.ending);
});

test('Story Mode: history moves the tale: wonders raise the levels, all four crossroads ask, and the chronicle can be sealed', () => {
  const s = state('story');
  assert.deepEqual(levelGoals(s), [{ id: 'wonders', have: 0, need: 1 }]);
  assert.deepEqual(dispatch(s, { t: 'sealChronicle' }), [{ t: 'refused', reason: 'chronicle' }]);
  const order = WONDER_IDS.slice(0, 16);
  seeAll(s, order);
  assert.equal(chronicleReady(s), false);
  seeAll(s, WONDER_IDS.slice(16));
  assert.deepEqual([wondersSeen(s), chronicleReady(s), s.choices.length, s.day], [17, true, 4, 1]);
  assert.ok(s.level >= 18, String(s.level));
  const card = show({ kind: 'story' }, s);
  assert.ok(card.includes('Imperial Chronicler') && card.includes('data-act="seal-chronicle"') && card.includes('data-act="close"'), 'stop here, or walk on');
  assert.equal(find(dispatch(s, { t: 'sealChronicle' }), 'ending')?.id, 'chronicler');
  assert.ok(show({ kind: 'ending' }, s).includes('Seventeen places, one chronicle'));
  const late = state('story', { day: C.days, seen: [...WONDER_IDS], level: 20, choices: ['patron', 'scribe', 'waterworks', 'oath'] });
  while (!late.ending) dispatch(late, { t: 'endDay' });
  assert.equal(late.ending, 'chronicler', 'or the calendar seals it');
  const game = state('game', { seen: [...WONDER_IDS] });
  assert.equal(chronicleReady(game), false);
  assert.equal(dispatch(game, { t: 'sealChronicle' })[0]!.t, 'refused');
});

test('Story Mode: the strip counts wonders, the arrow leads to the next one, and gates talk without asking for coin', () => {
  const s = state('story', { seen: ['hemakuta_hill'] });
  const hud = show({ kind: 'none' }, s);
  assert.ok(hud.includes('📖 Wonders 1/17') && hud.includes(`width:${Math.round(100 / 17)}%`));
  assert.ok(hud.includes(T.LEVEL_TEXT[0]!.title) && hud.includes('data-act="open-map"'));
  assert.ok(!show({ kind: 'none' }, state('game')).includes('Wonders'), 'Game Mode keeps its own strip');
  const led = new Set<string>();
  for (let i = 0; i < 17; i++) {
    const goal = guideGoal(s);
    if (!goal) break;
    assert.ok(goal.place.m in W.WONDERS && !s.seen.includes(goal.place.m as never), goal.place.m);
    led.add(goal.place.m);
    dispatch(s, { t: 'visit', id: goal.place.m as WonderId });
    while (openChoices(s)[0]) dispatch(s, { t: 'choose', id: openChoices(s)[0]! });
  }
  assert.equal(led.size, 15, 'all but the one already seen and the gates on the way');
  PORTALS.forEach((portal, portalIndex) => {
    if (!portal.gate && !portal.ferry) return;
    const panel: ActivePanel = { kind: 'gate', portalEvent: { portal, portalIndex, targetDistrict: EDGES[portal.edge]![1] } };
    const tale = show(panel, state('story')), game = show(panel, state('game', { level: 13 }));
    const modal = tale.slice(tale.indexOf('ht-modal-head'));
    assert.ok(modal.includes('<details class="ht-box" open>') && !modal.includes('gate-night') && !/−\d/.test(modal.split('<details')[0]!), 'a story, no bill');
    assert.ok(game.includes('gate-night') && /−\d+/.test(game) && game.includes('<details class="ht-box"><summary>'), 'Game Mode: pay or sneak, history folded');
  });
});

test('Story Mode: the arrow alone leads a walker to every wonder in the city, through every gate and over the river', () => {
  const s = state('story'), pc = new PlayerController(s.at), found: string[] = [];
  pc.portalClosed = (i) => portalBlock(s, PORTALS[i]!.edge) !== null;
  for (let tick = 0; tick < 60 * 600; tick++) {
    const point = guidePoint(s);
    if (!point) break;
    const to = arrowPoint(point, pc.x, pc.z), [dx, dz] = [to.x - pc.x, to.z - pc.z], far = Math.hypot(dx, dz) || 1;
    const hit = pc.step(1 / 60, dx / far, dz / far, s.at);
    if (hit) {
      if (hit.portal.gate || hit.portal.ferry) pc.pushBackFromPortal(hit.portal, s.at); // as main.ts does while the panel is open
      if (hit.portal.gate) seeAll(s, ['gateway_zigzag']);
      assert.ok(find(dispatch(s, { t: 'travel', to: hit.targetDistrict }), 'moved'), hit.targetDistrict);
      pc.stepThroughPortal(hit.portal, hit.targetDistrict);
    }
    const near = pc.findNearestInteractable(s.at);
    if (near?.kind === 'wonder' && near.wonderId && !s.seen.includes(near.wonderId as WonderId)) {
      found.push(near.wonderId);
      seeAll(s, [near.wonderId as WonderId]);
    }
  }
  assert.deepEqual(WONDER_IDS.filter((id) => !s.seen.includes(id)), [], `found ${found.join()}, then stuck at ${s.at} ${pc.x.toFixed(1)},${pc.z.toFixed(1)}`);
  assert.deepEqual([chronicleReady(s), s.day, guideGoal(s)], [true, 1, null]);
  // and from anywhere else, to each one alone, the arrow has somewhere to point
  for (const at of DISTRICT_IDS) for (const id of WONDER_IDS) {
    const alone = state('story', { at, seen: WONDER_IDS.filter((w) => w !== id) }), from = new PlayerController(at), point = guidePoint(alone);
    if (id === 'gateway_zigzag') continue;
    const to = arrowPoint(point!, from.x, from.z);
    assert.ok(Number.isFinite(to.x + to.z) && Math.hypot(to.x - from.x, to.z - from.z) > 0.5, `${at} to ${id}`);
  }
});

test('Game Mode: the same commands give the same game, with or without saying the mode', () => {
  const run = (s: SimState) => {
    const log: SimEvent[][] = [];
    for (let i = 0; i < 160 && !s.ending; i++) {
      while (openChoices(s)[0]) log.push(dispatch(s, { t: 'choose', id: openChoices(s)[0]! }));
      for (const c of [{ t: 'work' }, { t: 'buy', good: 'pepper', qty: 2 }, { t: 'travel', to: DISTRICT_IDS[i % 8]! }, { t: 'sell', good: 'pepper', qty: 2 }, { t: s.destitute ? 'porter' : 'endDay' }] as Command[]) log.push(dispatch(s, c));
    }
    return { s, log };
  };
  for (const seed of [3, 1509]) assert.deepEqual(run(createGame(seed)), run(createGame(seed, 'game')));
});

// ---------------------------------------------------------------------------
// 4. The lean build
// ---------------------------------------------------------------------------

test('lean three.js: only answers the #ifdefs of features that are off, and src/ uses none of those', () => {
  assert.equal(cutShader('a;\n#ifdef USE_BUMPMAP\n b;\n #ifdef USE_FOG\n  c;\n #endif\n#else\n d;\n#endif\n#ifdef USE_FOG\ne;\n#else\nf;\n#endif'), 'a;\nd;\n#ifdef USE_FOG\ne;\n#else\nf;\n#endif');
  assert.equal(cutShader('#ifdef USE_ENVMAP\na;\n#elif defined( X )\nb;\n#endif\n#ifndef USE_SKINNING\nc;\n#endif'), '#if defined( X )\nb;\n#endif\nc;');
  for (const on of ['USE_FOG', 'USE_SHADOWMAP', 'USE_COLOR', 'USE_INSTANCING', 'USE_INSTANCING_COLOR', 'USE_MAP', 'FLAT_SHADED']) assert.ok(!OFF.test(on), on);
  const all = (dir: string): string[] => readdirSync(new URL(`../${dir}`, import.meta.url), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? all(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
  for (const f of all('src').filter((f) => f.endsWith('.ts'))) {
    const src = read(f);
    for (const [, m] of src.matchAll(/THREE\.(\w+Material)\b/g)) assert.ok(['MeshStandardMaterial', 'MeshBasicMaterial'].includes(m!), `${f}: ${m}`);
    assert.doesNotMatch(src, /THREE\.(Sprite|Points|Line\w*|SkinnedMesh|BatchedMesh|SpotLight|RectAreaLight|\w*Texture|PMREMGenerator)\b|\b(normalMap|bumpMap|envMap|aoMap|lightMap|emissiveMap|roughnessMap|metalnessMap|displacementMap|alphaHash|alphaMap|alphaTest|alphaToCoverage|clippingPlanes|dithering|gradientMap|ior|matcap|premultipliedAlpha|reversedDepthBuffer|morphAttributes)\b|\.environment\b/, f);
    if (/new THREE\.PointLight/.test(src)) assert.doesNotMatch(src, /(?:lamp|point\w*|glow)\.castShadow = true/i, f);
  }
});
