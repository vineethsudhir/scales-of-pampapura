import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, dispatch } from '../src/sim/engine.ts';
import type { Command, SimState } from '../src/sim/engine.ts';
import { InputController } from '../src/engine/input.ts';
import type { InputHandlers } from '../src/engine/input.ts';
import { GameUI } from '../src/ui/ui.ts';
import type { UiCallbacks } from '../src/ui/ui.ts';

interface StubEl {
  tagName: string;
  id: string;
  classes: Set<string>;
  dataset: Record<string, string>;
  disabled: boolean;
  hiddenInDetails: boolean;
  rect: { left: number; top: number; width: number; height: number };
  focusedCount: number;
  clickedCount: number;
  scrolled: boolean;
  hasAttribute(name: string): boolean;
  closest(sel: string): StubEl | null;
  getBoundingClientRect(): { left: number; top: number; width: number; height: number };
  focus(): void;
  blur(): void;
  click(): void;
  scrollIntoView(): void;
}

const origDocument = (globalThis as { document?: unknown }).document;
const origAdd = globalThis.addEventListener;
const origHTMLElement = (globalThis as { HTMLElement?: unknown }).HTMLElement;
const origHTMLInput = (globalThis as { HTMLInputElement?: unknown }).HTMLInputElement;
const origHTMLText = (globalThis as { HTMLTextAreaElement?: unknown }).HTMLTextAreaElement;

afterEach(() => {
  (globalThis as { document?: unknown }).document = origDocument;
  globalThis.addEventListener = origAdd;
  (globalThis as { HTMLElement?: unknown }).HTMLElement = origHTMLElement;
  (globalThis as { HTMLInputElement?: unknown }).HTMLInputElement = origHTMLInput;
  (globalThis as { HTMLTextAreaElement?: unknown }).HTMLTextAreaElement = origHTMLText;
});

/** Tiny DOM parser for GameUI's rendered HTML so keyboard focus, 2D arrows and Tab can be tested directly. */
function makeDom(onClickRoot: (el: StubEl) => void) {
  let active: StubEl | null = null;
  let elements: StubEl[] = [];
  let scopeEl: {
    scrollHeight: number; clientHeight: number; scrollTop: number;
    scrollBy(x: number, y: number): void;
    querySelector(sel: string): StubEl | null;
    querySelectorAll(sel: string): StubEl[];
  } | null = null;

  const doc = {
    get activeElement() { return active; },
    documentElement: { lang: 'en' },
  };
  (globalThis as { document?: unknown }).document = doc;

  const parse = (html: string) => {
    if (active && elements.includes(active)) active = null;
    elements = [];
    // Track open/closed <details> nesting while scanning interactive tags
    const re = /<details(\s[^>]*)?>|<\/details>|<(button|summary|a|input)(\s[^>]*)?>/gi;
    const detailsOpen: boolean[] = [];
    let row = 0, col = 0;
    for (const m of html.matchAll(re)) {
      const full = m[0];
      if (/^<details/i.test(full)) { detailsOpen.push(/\bopen\b/i.test(full)); continue; }
      if (/^<\/details>/i.test(full)) { detailsOpen.pop(); continue; }
      const tag = m[2]!.toUpperCase();
      const attrs = m[3] ?? '';
      if (tag === 'A' && !/\bhref=/i.test(attrs)) continue;
      const dataset: Record<string, string> = {};
      for (const d of attrs.matchAll(/data-([a-z]+)="([^"]*)"/g)) dataset[d[1]!] = d[2]!;
      const clsMatch = attrs.match(/class="([^"]*)"/);
      const idMatch = attrs.match(/\bid="([^"]*)"/);
      const classes = new Set((clsMatch?.[1] ?? '').split(/\s+/).filter(Boolean));
      const disabled = /\bdisabled\b/i.test(attrs);
      const hiddenInDetails = tag !== 'SUMMARY' && detailsOpen.some((open) => !open);
      // Place buttons on a clean 2D grid (4 columns per row) so spatial navigation has realistic geometry
      const rect = { left: col * 100, top: row * 44, width: 88, height: 36 };
      col++;
      if (col >= 4) { col = 0; row++; }
      const el: StubEl = {
        tagName: tag, id: idMatch?.[1] ?? '', classes, dataset, disabled, hiddenInDetails, rect,
        focusedCount: 0, clickedCount: 0, scrolled: false,
        hasAttribute: (n) => (n === 'disabled' ? el.disabled : false),
        closest: (sel) => (sel === 'details:not([open])' ? (el.hiddenInDetails ? el : null) : null),
        getBoundingClientRect: () => el.rect,
        focus: () => { active = el; el.focusedCount++; },
        blur: () => { if (active === el) active = null; },
        click: () => { el.clickedCount++; onClickRoot(el); },
        scrollIntoView: () => { el.scrolled = true; },
      };
      elements.push(el);
    }
    const matches = (el: StubEl, sel: string): boolean => {
      if (sel.startsWith('#')) return el.id === sel.slice(1);
      if (sel.includes('.ht-glow:not(:disabled)')) return el.classes.has('ht-glow') && !el.disabled;
      if (sel.includes('.ht-btn-primary:not(:disabled)')) return el.classes.has('ht-btn-primary') && !el.disabled;
      if (sel.includes('.ht-btn-gold:not(:disabled)')) return (el.classes.has('ht-btn-gold') || el.classes.has('ht-btn-good')) && !el.disabled;
      if (sel.startsWith('[')) {
        for (const [, k, v] of sel.matchAll(/\[data-([a-z]+)="([^"]*)"\]/g)) if (el.dataset[k!] !== v) return false;
        return true;
      }
      return !el.disabled;
    };
    const hasPanel = /ht-modal|ht-map-overlay|ht-title-overlay|ht-dialogue/.test(html);
    scopeEl = hasPanel ? {
      scrollHeight: 600, clientHeight: 400, scrollTop: 0,
      scrollBy(_x: number, y: number) { this.scrollTop = Math.max(0, Math.min(this.scrollHeight - this.clientHeight, this.scrollTop + y)); },
      querySelector: (sel: string) => elements.find((e) => !e.hiddenInDetails && matches(e, sel)) ?? null,
      querySelectorAll: () => elements.filter((e) => !e.disabled),
    } : null;
  };

  let html = '';
  const listeners: ((e: unknown) => void)[] = [];
  const root = {
    get innerHTML() { return html; },
    set innerHTML(v: string) { html = v; parse(v); },
    addEventListener: (_: string, fn: (e: unknown) => void) => listeners.push(fn),
    contains: (el: unknown) => elements.includes(el as StubEl),
    querySelector: (sel: string) => {
      if (sel.includes('.ht-modal')) return scopeEl;
      return scopeEl?.querySelector(sel) ?? null;
    },
    querySelectorAll: () => scopeEl?.querySelectorAll('') ?? [],
  };
  const emitClick = (el: StubEl) => {
    for (const fn of listeners) fn({ target: { ...el, closest: () => el }, preventDefault() {}, stopPropagation() {} });
  };
  return { root, getActive: () => active, getElements: () => elements, getScope: () => scopeEl, emitClick };
}

test('keyboard: opening any panel auto-focuses its glowing or primary button, and closing blurs', () => {
  let clickCb: (el: StubEl) => void = () => {};
  const dom = makeDom((el) => clickCb(el));
  const ui = new GameUI(dom.root as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  clickCb = (el) => dom.emitClick(el);
  const s = createGame(1509);

  // Title auto-focuses Game Mode (primary) when no save, or Continue when save exists
  ui.setPanel({ kind: 'title', hasSave: false, seed: 1509 }, s);
  assert.equal(dom.getActive()?.dataset.act, 'start-new');
  assert.equal(dom.getActive()?.dataset.mode, 'game');

  // Fresh open with a save auto-focuses Continue (primary)
  ui.setPanel({ kind: 'none' }, s);
  ui.setPanel({ kind: 'title', hasSave: true, seed: 1509 }, s);
  assert.equal(dom.getActive()?.dataset.act, 'continue');

  // Story beat auto-focuses Go; closing panel clears focus back to the world
  ui.setPanel({ kind: 'story' }, s);
  assert.equal(dom.getActive()?.dataset.act, 'close');
  ui.dismiss();
  assert.equal(dom.getActive(), null);

  // Trade glows Buy on pepper at Level 2 and auto-focuses that glowing button
  s.level = 2; s.workedCount = 1;
  ui.setPanel({ kind: 'trade' }, s);
  assert.equal(dom.getActive()?.dataset.act, 'buy');
  assert.equal(dom.getActive()?.dataset.good, 'pepper');
});

test('keyboard: 2D Arrow/WASD navigation, Tab focus trap, E activation, modal scroll, and focus retention on re-render', () => {
  let state: SimState = Object.assign(createGame(1509), { level: 3, cash: 500 });
  let ui!: GameUI;
  const dom = makeDom((el) => dom.emitClick(el));
  const sent: Command[] = [];
  const cb = new Proxy({}, {
    get: (_, k) => k === 'onCommand' ? (c: Command) => {
      sent.push(c);
      const evs = dispatch(state, c);
      ui.onSimEvents(evs, state);
      ui.render(state, null);
      return evs;
    } : () => undefined,
  });
  ui = new GameUI(dom.root as unknown as HTMLElement, cb as unknown as UiCallbacks);

  // Open Trade: focus starts on a Buy/good action; ArrowRight/ArrowDown/ArrowLeft/ArrowUp move spatially across the grid
  ui.setPanel({ kind: 'trade' }, state);
  assert.equal(dom.getActive()?.dataset.act, 'buy');
  const enabled = dom.getElements().filter((e) => !e.disabled);
  enabled[0]!.focus();
  const first = dom.getActive()!;
  assert.equal(ui.handleMenuKey('arrowright'), true);
  const right = dom.getActive()!;
  assert.ok(right.rect.left > first.rect.left);

  assert.equal(ui.handleMenuKey('arrowdown'), true);
  const down = dom.getActive()!;
  assert.ok(down.rect.top > right.rect.top);

  assert.equal(ui.handleMenuKey('arrowleft'), true);
  assert.ok(dom.getActive()!.rect.left < down.rect.left);
  assert.equal(ui.handleMenuKey('arrowup'), true);
  assert.ok(dom.getActive()!.rect.top < down.rect.top);

  // Focus a Buy button, press E (repeat ignored, non-repeat clicks), and verify focus stays on that button after re-render
  const buyPepper = dom.getElements().find((e) => e.dataset.act === 'buy' && e.dataset.good === 'pepper' && e.dataset.qty === '1')!;
  buyPepper.focus();
  assert.equal(ui.handleMenuKey('e', false, true), true);
  assert.equal(sent.length, 0, 'key repeat must not spam-buy');
  assert.equal(ui.handleMenuKey('e', false, false), true);
  assert.equal(sent.length, 1);
  assert.equal(dom.getActive()?.dataset.act, 'buy');
  assert.equal(dom.getActive()?.dataset.good, 'pepper');

  // Tab wraps around all visible focusables inside the modal without escaping
  const startAct = dom.getActive()!;
  for (let i = 0; i < 40; i++) assert.equal(ui.handleMenuKey('tab'), true);
  assert.ok(dom.getElements().includes(dom.getActive()!));
  assert.ok(startAct);

  // Closed <details> hides its inner controls while keeping <summary> focusable
  ui.setPanel({ kind: 'title', hasSave: false, seed: 1509 }, state);
  assert.ok(dom.getElements().some((e) => e.tagName === 'SUMMARY'));
  assert.ok(!dom.getElements().filter((e) => !e.hiddenInDetails).some((e) => e.id === 'ht-seed'));

  // Scrolling down past the last item scrolls the tall modal
  ui.setPanel({ kind: 'codex' }, state);
  const lastBtn = dom.getElements().filter((e) => !e.disabled && !e.hiddenInDetails).at(-1)!;
  lastBtn.focus();
  assert.equal(dom.getScope()!.scrollTop, 0);
  assert.equal(ui.handleMenuKey('arrowdown'), true);
  assert.ok(dom.getScope()!.scrollTop > 0, 'modal scrolled vertically on ArrowDown');
});

test('keyboard: Story beat lets WASD dismiss, while Crossroads captures WASD/Arrows to pick a side', () => {
  const dom = makeDom((el) => dom.emitClick(el));
  const ui = new GameUI(dom.root as unknown as HTMLElement, new Proxy({}, { get: () => () => undefined }) as unknown as UiCallbacks);
  const beat = createGame(1509);
  ui.setPanel({ kind: 'story' }, beat);
  assert.equal(ui.handleMenuKey('w'), false, 'plain story card lets walk keys dismiss it');
  assert.equal(ui.handleMenuKey('e'), true, 'E still activates Go on story card');

  const crossroads = Object.assign(createGame(1509), { level: 5 });
  ui.setPanel({ kind: 'story' }, crossroads);
  assert.equal(dom.getActive()?.dataset.act, 'choose');
  const c1 = dom.getActive()!.dataset.choice;
  assert.equal(ui.handleMenuKey('d'), true, 'crossroads captures WASD to choose between sides');
  assert.notEqual(dom.getActive()!.dataset.choice, c1);
});

test('keyboard: InputController wires T/F/O/M/L/K/N/E/Esc/B, respects <input>, and never hijacks <summary> Enter/Space', () => {
  class FakeEl {
    tagName = 'DIV';
    blurred = false;
    blur() { this.blurred = true; }
    closest(sel: string) { return this.tagName === 'SUMMARY' && sel.includes('summary') ? this : null; }
  }
  class FakeInput extends FakeEl { tagName = 'INPUT'; }
  class FakeText extends FakeEl { tagName = 'TEXTAREA'; }
  (globalThis as { HTMLElement?: unknown }).HTMLElement = FakeEl;
  (globalThis as { HTMLInputElement?: unknown }).HTMLInputElement = FakeInput;
  (globalThis as { HTMLTextAreaElement?: unknown }).HTMLTextAreaElement = FakeText;

  let onKeyDown: ((e: Record<string, unknown>) => void) | null = null;
  globalThis.addEventListener = ((type: string, fn: unknown) => {
    if (type === 'keydown') onKeyDown = fn as (e: Record<string, unknown>) => void;
  }) as typeof addEventListener;

  const log: string[] = [];
  let menuOpen = false;
  const handlers: InputHandlers = {
    onInteract: () => log.push('interact'),
    onSecondary: () => log.push('secondary'),
    onTrade: () => log.push('trade'),
    onWork: () => log.push('work'),
    onStory: () => log.push('story'),
    onMap: () => log.push('map'),
    onLedger: () => log.push('ledger'),
    onWonders: () => log.push('wonders'),
    onEndDay: () => log.push('sleep'),
    onBack: () => log.push('back'),
    onToggleHandheld: () => log.push('handheld'),
    onMenuKey: (k) => { if (!menuOpen) return false; log.push(`menu:${k}`); return k === 'arrowdown' || k === 'e'; },
  };
  const canvas = { addEventListener: () => {} } as unknown as HTMLCanvasElement;
  new InputController(canvas, null, handlers);

  const press = (key: string, extra: Record<string, unknown> = {}) => {
    let prevented = false;
    onKeyDown!({ key, repeat: false, shiftKey: false, metaKey: false, ctrlKey: false, altKey: false, target: new FakeEl(), preventDefault: () => { prevented = true; }, ...extra });
    return prevented;
  };

  for (const [k, name] of [['e', 'interact'], ['t', 'trade'], ['f', 'work'], ['o', 'story'], ['m', 'map'], ['l', 'ledger'], ['k', 'wonders'], ['n', 'sleep'], ['b', 'back'], ['Escape', 'back']] as const) {
    press(k);
    assert.equal(log.at(-1), name);
  }
  // Browser modifier combos are ignored
  const before = log.length;
  press('t', { metaKey: true });
  press('l', { ctrlKey: true });
  assert.equal(log.length, before);

  // Escape blurs an input box; typing digits inside an input does not trigger shortcuts
  const inp = new FakeInput();
  press('m', { target: inp });
  assert.equal(log.length, before);
  press('Escape', { target: inp });
  assert.equal(inp.blurred, true);

  // Enter/Space on <summary> is left to native toggle instead of calling onInteract
  const sum = new FakeEl(); sum.tagName = 'SUMMARY';
  press('Enter', { target: sum });
  press(' ', { target: sum });
  assert.equal(log.length, before);

  // When a menu is open, onMenuKey intercepts arrows and E and prevents default
  menuOpen = true;
  assert.equal(press('ArrowDown'), true);
  assert.equal(log.at(-1), 'menu:arrowdown');
  assert.equal(press('e'), true);
  assert.equal(log.at(-1), 'menu:e');
});
