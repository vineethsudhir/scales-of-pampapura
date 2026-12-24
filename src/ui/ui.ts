import { CARTS, C, CHOICES, DISTRICT_IDS, EVENTS, FEATURE, GOOD, GOODS, HOME_LADDER, HOMES, LEVELS, MULT, PRICING, PRICINGS, STANDS, WORKER, WORKERS_LIST } from '../sim/data.ts';
import type { ChoiceId, DeedId, DistrictId, GoodId, HomeId, Path, Pricing, WorkerId } from '../sim/data.ts';
import {
  auctionStep,
  banishRisk,
  buyBlock,
  buyPrice,
  catchFine,
  chestBlock,
  chestLoad,
  cityTier,
  creditLimit,
  crossing,
  dailyCost,
  deedBlock,
  distance,
  districtBlock,
  endowCost,
  era,
  featureUnlocked,
  ferryFare,
  hireBlock,
  homeBlock,
  chronicleReady,
  isStory,
  levelGoals,
  load,
  maxBuy,
  netWorth,
  nightRisk,
  openChoices,
  pathOf,
  payrollCost,
  portalBlock,
  seasonOf,
  seatOpen,
  sellPrice,
  standBlock,
  standLevel,
  standOpen,
  standRange,
  standValue,
  standWorth,
  teaBlock,
  tenderBids,
  tenderScore,
  tollDue,
  tradeTag,
  visibleGoods,
  voyageOpen,
  wondersSeen,
  workWage,
} from '../sim/engine.ts';
import type { Command, GameMode, SimEvent, SimState, StandReport, WorkerReport } from '../sim/engine.ts';
import { parseAudioSettings } from '../engine/audio.ts';
import type { AudioBus, AudioSettings } from '../engine/audio.ts';
import { TRACK_LIST } from '../engine/music.ts';
import type { Cue } from '../engine/music.ts';
import type { NearbyInteractable, PortalEvent } from '../engine/player.ts';
import { ASSIST_LABEL, guideGoal, nextTap, stallPanel } from '../world/guide.ts';
import type { AssistMode } from '../world/guide.ts';
import { DOORS, PORTALS } from '../world/layout.ts';
import type { InteriorKind } from '../world/layout.ts';
import type { ModelId } from '../models/types.ts';
import {
  AUCTION_RIVAL,
  CALLOUTS,
  CHOICE_TEXT,
  choiceGains,
  deedLabel,
  DISTRICT_NAME,
  ENDING_TEXT,
  EVENT_TEXT,
  FALSE_RUMOUR,
  gains,
  GOOD_INFO,
  goalText,
  GOSSIP,
  HOME_INFO,
  ICON,
  INSIGHT_TEXT,
  isLock,
  legacyLine,
  LEVEL_TEXT,
  levelBeat,
  levelOpens,
  lockText,
  NPC_PROFILES,
  PATH_INFO,
  PRICING_INFO,
  REFUSAL_TEXT,
  RIVAL_LINE,
  SEASON_INFO,
  SHORT_DISTRICT,
  signed,
  STAND_KIND,
  STAND_NAME,
  TENDER_RIVALS,
  TIER_INFO,
} from './text.ts';
import { lang, setLang, t, tx } from './i18n.ts';
import type { Lang } from './i18n.ts';
import { WONDER_IDS, WONDERS } from './wonders.ts';
import type { WonderInfo } from './wonders.ts';

export type ActivePanel =
  | { kind: 'none' }
  | { kind: 'title'; hasSave: boolean; seed: number }
  | { kind: 'story' }
  | { kind: 'trade'; focusGood?: GoodId }
  | { kind: 'work' }
  | { kind: 'guild' }
  | { kind: 'stand'; at: DistrictId }
  | { kind: 'npc'; npcId: string }
  | { kind: 'wonder'; wonderId: string }
  | { kind: 'codex' }
  /** id: a residence looked at from its own door. Without it: the trader's home, at the ledger desk. */
  | { kind: 'home'; id?: HomeId }
  | { kind: 'chest' }
  | { kind: 'tavern'; table?: boolean }
  | { kind: 'gate'; portalEvent: PortalEvent; fromMap?: boolean }
  | { kind: 'map' }
  | { kind: 'ledger'; lastSummary?: NightSummary }
  | { kind: 'destitute' }
  | { kind: 'ending' };

export interface NightSummary { costs: number; spoiled: Partial<Record<GoodId, number>>; payroll: WorkerReport[]; stands: StandReport[]; walkout: boolean; stipend: number; readonly news?: string }

export interface UiCallbacks {
  onStartNew(seed: number, mode: GameMode): void;
  onContinue(): void;
  onCommand(cmd: Command): SimEvent[];
  onGateResolve(portalEvent: PortalEvent, choice: 'pay' | 'night' | 'cancel', fromMap?: boolean): void;
  onFastTravel(target: DistrictId): void;
  onInteractPrompt(): void;
  onEnter(kind: InteriorKind): void;
  onToggleMap(): void;
  onOpenLedger(): void;
  onOpenCodex(): void;
  onToggleHandheld(): void;
  /** Mute toggle, or one volume step on a bus. Returns the new settings to draw. */
  onAudio(change: 'muted' | AudioBus): AudioSettings;
  onCycleAssist?(): AssistMode;
  onPinMusic?(cue: Cue | null): void;
  /** The words have changed already; what is outside the panels, and the saved setting, has not. */
  onLang?(lang: Lang): void;
  onShareEnding(): Promise<string>;
  onPanelChanged(panel: ActivePanel): void;
}

function esc(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** Drawn in CSS: the coin emoji is grey on some systems and missing on older ones. */
const coins = (html: string) => html.replaceAll('🪙', '<i class="ht-coin">🪙</i>');
const close = () => `<button class="ht-btn" data-act="close" aria-label="${t('Close')}">✕</button>`;
const head = (title: string, sub = '') => `<div class="ht-modal-head"><div><div class="ht-modal-title">${title}</div>${sub && `<div class="ht-sub">${sub}</div>`}</div>${close()}</div>`;
const modal = (body: string, close = true, width = 640) =>
  `<div class="ht-backdrop" ${close ? 'data-act="close-backdrop"' : ''}><div class="ht-panel ht-modal" style="max-width:${width}px;">${body}</div></div>`;
/** "🍃 ▲": the good, and which way its price may jump. */
const rumourIcon = (id: string) => {
  const e = EVENTS.find((k) => k.id === id)!;
  return `${GOOD_INFO[e.good].icon} ${e.shock > 0 ? '▲' : '▼'}`;
};

/** The whole history of a place, for the Read History fold and the codex. */
const history = (w: WonderInfo) => `
  <div class="ht-sub"><b>${esc(tx(w.category))}</b> · ${esc(w.eraNote)}</div>
  <div>${esc(w.chronicle)}</div>
  <div>${esc(w.greatness)}</div>
  <div>${esc(w.cityPlanning)}</div>
  <div class="ht-quote">${esc(w.culturalConnections)}</div>`;
/** Closed for a trader in a hurry, open for whoever came to read. */
const historyFold = (w: WonderInfo, open: boolean) =>
  `<details class="ht-box"${open ? ' open' : ''}><summary><b>${t('📖 Read History')}</b></summary>${history(w)}</details>`;

const structBuy = (g: GoodId, i: number) =>
  Math.max(1, Math.ceil(GOOD[g].base * MULT[g][i]! * (1 + C.spread)));
const structSell = (g: GoodId, i: number) =>
  Math.max(1, Math.floor(GOOD[g].base * MULT[g][i]! * Math.exp(-GOOD[g].impact) * (1 - C.spread)));

/** Unlocked-district cheap/dear route hint for a good row in Trade (post-spread/rounding, never leaks locked areas or daily noise). */
function goodRouteHint(state: SimState, g: GoodId, block: string | null): string {
  const open = DISTRICT_IDS.map((d, i) => ({ d, i })).filter(({ d }) => !districtBlock(state, d));
  if (open.length < 2) return '';
  const here = DISTRICT_IDS.indexOf(state.at);
  const hereBuy = buyPrice(state, g);
  const hereSell = sellPrice(state, g);
  const heldCost = Math.round(state.avgCost[g]);
  let bestSell: { d: DistrictId; p: number } | null = null;
  let bestBuy: { d: DistrictId; p: number } | null = null;
  for (const { d, i } of open) {
    if (d === state.at) continue;
    const sp = structSell(g, i);
    const bp = structBuy(g, i);
    if (!bestSell || sp > bestSell.p) bestSell = { d, p: sp };
    if ((!GOOD[g].importOnly || d === 'vitthala_bazaar') && (!bestBuy || bp < bestBuy.p)) bestBuy = { d, p: bp };
  }
  if (state.inv[g] > 0) {
    return bestSell && bestSell.p > Math.max(hereSell, heldCost)
      ? `<div class="ht-sub ht-route">▲ ${SHORT_DISTRICT[bestSell.d]}</div>`
      : '';
  }
  if (block !== 'vitthala_only' && bestSell && bestSell.p > hereBuy) {
    return `<div class="ht-sub ht-route">→ ▲ ${SHORT_DISTRICT[bestSell.d]}</div>`;
  }
  if (block !== 'vitthala_only' && bestBuy && bestBuy.p < hereBuy && structSell(g, here) > bestBuy.p) {
    return `<div class="ht-sub">▼ ${SHORT_DISTRICT[bestBuy.d]}</div>`;
  }
  return '';
}

/** Per-district cheap/dear icon badges across currently unlocked districts (only when structural sell > structural buy; zero extra words). */
function districtMarketBadges(state: SimState): Map<DistrictId, { cheap: string; dear: string; carry: string }> {
  const open = DISTRICT_IDS.map((d, i) => ({ d, i })).filter(({ d }) => !districtBlock(state, d));
  const out = new Map<DistrictId, { cheap: string; dear: string; carry: string }>();
  for (const { d } of open) out.set(d, { cheap: '', dear: '', carry: '' });
  if (open.length < 2) return out;
  for (const g of visibleGoods(state)) {
    let low: { d: DistrictId; p: number } | null = null;
    let high: { d: DistrictId; p: number } | null = null;
    for (const { d, i } of open) {
      const bp = structBuy(g, i);
      const sp = structSell(g, i);
      if ((!GOOD[g].importOnly || d === 'vitthala_bazaar') && (!low || bp < low.p)) low = { d, p: bp };
      if (!high || sp > high.p) high = { d, p: sp };
    }
    if (!low || !high || high.d === low.d || high.p <= low.p) continue;
    const icon = GOOD_INFO[g].icon;
    out.get(low.d)!.cheap += icon;
    if (state.inv[g] > 0 && high.d !== state.at) out.get(high.d)!.carry += icon;
    else out.get(high.d)!.dear += icon;
  }
  return out;
}

export class GameUI {
  private root: HTMLElement;
  private cb: UiCallbacks;
  panel: ActivePanel = { kind: 'title', hasSave: false, seed: 1509 };
  private toastText = '';
  private toastUntil = 0;
  /** The level card has not been closed yet; it opens as soon as no other panel is in the way. */
  private storyDue = false;
  audio: AudioSettings = parseAudioSettings(null);
  assist: AssistMode = 'adaptive';
  pinnedCue: Cue | null = null;
  private lastNearby: NearbyInteractable | null = null;
  private lastState: SimState | null = null;
  private lastPanelKind: ActivePanel['kind'] | null = null;
  private lastSeed = 1509;
  private shareFeedback = '';
  /** the fair-price pledge that goes in with the next sealed bid */
  private pledge = false;
  /** today's opened envelopes */
  private tender: { day: number; at: DistrictId; mine: number; rivals: number[] } | null = null;

  constructor(root: HTMLElement, cb: UiCallbacks) {
    this.root = root;
    this.cb = cb;
    this.root.addEventListener('click', (e) => this.handleClick(e));
  }

  setSeed(seed: number) {
    this.lastSeed = seed;
  }

  /** A new or continued run: the level card greets the trader. */
  resetSessionMeta() {
    this.shareFeedback = '';
    this.pledge = false;
    this.tender = null;
    this.storyDue = true;
  }

  setPanel(next: ActivePanel, state = this.lastState) {
    if (next.kind === 'none' && state && (this.storyDue || openChoices(state).length)) next = { kind: 'story' };
    if (!['none', 'story', 'wonder', 'gate'].includes(next.kind)) this.toastText = ''; // old news must not cover a panel just opened
    this.panel = next;
    this.cb.onPanelChanged(next);
    if (state) this.render(state, this.lastNearby);
  }

  /** The player closes whatever is open. A crossroads stays until a side is taken. */
  dismiss() {
    if (this.panel.kind === 'story') this.storyDue = false;
    this.setPanel({ kind: 'none' });
  }

  toast(msg: string, ms = 2800) {
    this.toastText = msg;
    this.toastUntil = performance.now() + ms;
    if (this.lastState) this.render(this.lastState, this.lastNearby);
  }

  onSimEvents(events: SimEvent[], state: SimState) {
    const open = (panel: ActivePanel) => { this.panel = panel; this.cb.onPanelChanged(panel); };
    for (const ev of events) {
      if (ev.t === 'refused') {
        this.toast(isLock(ev.reason) ? lockText(ev.reason) : (REFUSAL_TEXT[ev.reason] ?? ev.reason));
      } else if (ev.t === 'worked') {
        this.toast(gains({ coin: ev.wage }));
      } else if (ev.t === 'deed') {
        this.toast(gains(ev));
      } else if (ev.t === 'chose') {
        this.storyDue = false;
        if (this.panel.kind === 'story') open({ kind: 'none' });
        this.toast(`${CHOICE_TEXT[ev.id].icon} ${CHOICE_TEXT[ev.id].echo}`, 4200);
      } else if (ev.t === 'found') {
        this.toast(t('Wonder found: {0} ({1})', WONDERS[ev.id]!.title, `${wondersSeen(state)}/${WONDER_IDS.length}`), 3400);
        if (chronicleReady(state)) this.storyDue = true;
      } else if (ev.t === 'levelUp') {
        this.storyDue = true;
        if (!['stand', 'ledger', 'home', 'chest', 'tavern', 'destitute', 'ending'].includes(this.panel.kind)) open({ kind: 'story' });
      } else if (ev.t === 'hired') {
        this.toast(t('{0} hired.', tx(WORKER[ev.worker].name)));
      } else if (ev.t === 'fired') {
        this.toast(t('{0} let go.', tx(WORKER[ev.worker].name)));
      } else if (ev.t === 'tender') {
        this.tender = { day: state.day, at: ev.at, mine: ev.mine, rivals: ev.rivals };
        if (!ev.won) this.toast(t('Outbid by {0}. Coin back, try again tomorrow.', tx(TENDER_RIVALS[ev.rivals[0]! >= ev.rivals[1]! ? 0 : 1])), 4200);
      } else if (ev.t === 'outbid') {
        this.toast(t('{0} bids higher!', tx(AUCTION_RIVAL[ev.at]!)));
      } else if (ev.t === 'walkedAway') {
        this.toast(t('You walk away, purse intact. A new sale tomorrow.'), 4200);
      } else if (ev.t === 'stand') {
        const won = ({ rent: '🧺 Your stand is open!', tender: '📜 You won the charter!', auction: '🔨 Sold to you!' } as const)[STANDS[ev.at].kind];
        this.toast(`${t(ev.open ? won : 'Stand given up.')} ${gains(ev)}`, 4200);
      } else if (ev.t === 'home') {
        if (this.panel.kind !== 'home') this.toast(`🏠 ${HOME_INFO[ev.id].name} ${gains({ coin: ev.coin })}`, 4200); // the open panel says it already
      } else if (ev.t === 'stashed') {
        this.toast(`${GOOD_INFO[ev.good].icon}×${ev.qty} → ${ev.to === 'chest' ? '🧰' : ICON.load}`);
      } else if (ev.t === 'traded') {
        const what = `${GOOD_INFO[ev.good].icon}×${ev.qty}`;
        this.toast(ev.side === 'buy' ? `${what} · ${gains({ coin: -ev.total })}` : `${what} · ${t(ev.profit < 0 ? 'Loss' : 'Profit')} 🪙${signed(ev.profit)}`);
      } else if (ev.t === 'moved') {
        this.toast(DISTRICT_NAME[ev.to] + (ev.toll > 0 ? ` · ${gains({ coin: -ev.toll })}` : ''));
      } else if (ev.t === 'caught') {
        this.toast(`${t('Caught! Cargo gone')} · ${gains({ coin: -ev.fine, maryada: -20 })}`, 4200);
      } else if (ev.t === 'defaulted') {
        this.toast(`${t('Loan unpaid! Goods seized')} · ${gains({ maryada: -25 })}`, 4200);
      } else if (ev.t === 'dayEnded') {
        const news = events.find((e) => e.t === 'news'); // emitted after dayEnded in the same batch
        const { costs, spoiled, payroll, stands, walkout, stipend } = ev;
        const lastSummary = { costs, spoiled, payroll, stands, walkout, stipend, get news() { return news && (news.happened ? EVENT_TEXT[news.event]!.happened : FALSE_RUMOUR); } }; // read when drawn, in the language of that moment
        if (!state.ending) open(state.destitute ? { kind: 'destitute' } : { kind: 'ledger', lastSummary });
      } else if (ev.t === 'destitute') {
        if (!state.ending) open({ kind: 'destitute' });
      } else if (ev.t === 'ending') {
        open({ kind: 'ending' });
      } else if (ev.t === 'ok') {
        const said: Record<string, string> = {
          borrowed: t('🏦 Repay within {0} days.', C.loanTerm),
          repaid: t('🏦 Debt cleared!'),
          endowed: gains({ maryada: 6 }),
          contract: t('📜 Contract taken.'),
          delivered: `${t('📜 Delivered!')} ${gains({ maryada: 5 })}`,
          handcart: t('🛒 A handcart of your own!'),
          oxcart: t('🐂 An ox-cart of your own!'),
          porter: gains({ coin: C.porterWage }),
          nightRun: gains({ coin: C.nightPay, heat: 2 }),
        };
        if (said[ev.what]) this.toast(said[ev.what]!);
      }
    }
    this.render(state, this.lastNearby);
  }

  tick(state: SimState, nearby: NearbyInteractable | null) {
    let dirty = false;
    if (this.toastText && performance.now() > this.toastUntil) {
      this.toastText = '';
      if (this.panel.kind === 'none') dirty = true;
      else this.root.querySelector?.('.ht-toast')?.remove?.();
    }
    const key = (n: NearbyInteractable | null) => (n ? `${n.kind}:${n.label}` : '');
    if (key(this.lastNearby) !== key(nearby)) {
      this.lastNearby = nearby;
      dirty = true;
    }
    if (dirty && this.panel.kind === 'none') {
      this.render(state, nearby);
    }
  }

  private panelScope(): HTMLElement | null {
    return this.panel.kind === 'none' || typeof this.root.querySelectorAll !== 'function'
      ? null : this.root.querySelector<HTMLElement>('.ht-modal,.ht-map-overlay,.ht-title-overlay,.ht-dialogue');
  }

  private focusables(scope: HTMLElement | null): HTMLElement[] {
    return scope ? [...scope.querySelectorAll<HTMLElement>('button:not(:disabled),summary,a[href],input:not(:disabled)')]
      .filter((el) => el.tagName === 'SUMMARY' || !el.closest('details:not([open])')) : [];
  }

  private focusKey(el: Element | null): string | null {
    if (!el || !('dataset' in el) || !this.root.contains?.(el)) return null;
    const h = el as HTMLElement;
    return h.id ? `#${h.id}` : h.dataset.act ? Object.entries(h.dataset).map(([k, v]) => `[data-${k}="${v}"]`).join('') : null;
  }

  private syncFocus(prevKind: ActivePanel['kind'] | null, prevKey: string | null, prevIdx: number) {
    if (typeof this.root.querySelectorAll !== 'function') return;
    if (this.panel.kind === 'none') {
      const a = typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null;
      if (a && this.root.contains?.(a)) a.blur?.();
      return;
    }
    const scope = this.panelScope(), list = this.focusables(scope);
    if (!scope || !list.length) return;
    if (prevKind === this.panel.kind) {
      const hit = prevKey ? scope.querySelector<HTMLElement>(prevKey) : null;
      if (hit && !hit.hasAttribute('disabled')) return hit.focus();
      if (prevIdx >= 0) return list[Math.min(prevIdx, list.length - 1)]!.focus();
    }
    (scope.querySelector<HTMLElement>('.ht-glow:not(:disabled)') ?? scope.querySelector<HTMLElement>('.ht-btn-primary:not(:disabled)') ?? scope.querySelector<HTMLElement>('.ht-btn-gold:not(:disabled),.ht-btn-good:not(:disabled)') ?? list.find((e) => e.dataset.act !== 'close') ?? list[0]!).focus();
  }

  /** Keyboard-only navigation inside any open panel: Arrows/WASD (2D spatial), Tab trap, and E to activate. */
  handleMenuKey(key: string, shift = false, repeat = false): boolean {
    if (this.panel.kind === 'none') return false;
    const di = ['arrowleft', 'a', 'arrowright', 'd', 'arrowup', 'w', 'arrowdown', 's'].indexOf(key);
    if (di >= 0 && this.panel.kind === 'story' && this.lastState && !openChoices(this.lastState).length) return false;
    const scope = this.panelScope(), list = this.focusables(scope);
    if (!scope || !list.length) return false;
    const cur = (typeof document !== 'undefined' ? document.activeElement : null) as HTMLElement | null;
    const idx = cur ? list.indexOf(cur) : -1;
    const go = (el: HTMLElement) => { el.focus(); el.scrollIntoView?.({ block: 'nearest' }); };
    if (key === 'tab') { go(list[idx < 0 ? (shift ? list.length - 1 : 0) : (idx + (shift ? -1 : 1) + list.length) % list.length]!); return true; }
    if (key === 'e') { if (!repeat) { const el = idx >= 0 ? cur! : list[0]!; if (el.tagName !== 'INPUT') el.click(); } return true; }
    if (di < 0) return false;
    if (idx < 0) { go(list[0]!); return true; }
    const dx = di < 2 ? -1 : di < 4 ? 1 : 0, dy = di < 4 ? 0 : di < 6 ? -1 : 1;
    const r = cur!.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let best: HTMLElement | null = null, bestScore = Infinity;
    for (const el of list) {
      if (el === cur) continue;
      const b = el.getBoundingClientRect(), vx = b.left + b.width / 2 - cx, vy = b.top + b.height / 2 - cy;
      const p = vx * dx + vy * dy;
      if (p <= 4) continue;
      const sc = p + Math.abs(vx * dy - vy * dx) * 2.6;
      if (sc < bestScore) { bestScore = sc; best = el; }
    }
    if (!best && dy && scope.scrollHeight > scope.clientHeight + 2) {
      const top = scope.scrollTop;
      scope.scrollBy?.(0, dy * 96);
      if (scope.scrollTop !== top) return true;
    }
    go(best ?? list[(idx + (dx + dy > 0 ? 1 : -1) + list.length) % list.length]!);
    return true;
  }

  render(state: SimState, nearby: NearbyInteractable | null) {
    const prevKind = this.lastPanelKind;
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    const prevKey = this.focusKey(active);
    const prevIdx = active ? this.focusables(this.panelScope()).indexOf(active as HTMLElement) : -1;
    this.lastPanelKind = this.panel.kind;
    this.lastState = state;
    this.lastNearby = nearby;
    const parts: string[] = [];

    if (this.panel.kind === 'title') {
      parts.push(this.renderTitle(this.panel.hasSave, this.panel.seed));
      this.root.innerHTML = parts.join('');
      this.syncFocus(prevKind, prevKey, prevIdx);
      return;
    }

    // Always-on HUD when not on title/ending
    if (this.panel.kind !== 'ending') {
      parts.push(this.renderHud(state, nearby));
    }

    if (this.toastText) {
      parts.push(`<div class="ht-toast">${esc(this.toastText)}</div>`);
    }

    switch (this.panel.kind) {
      case 'story':
        parts.push(this.renderStory(state));
        break;
      case 'trade':
        parts.push(this.renderTrade(state));
        break;
      case 'work':
        parts.push(this.renderWorkHire(state));
        break;
      case 'guild':
        parts.push(this.renderGuild(state));
        break;
      case 'stand':
        parts.push(this.renderStand(state, this.panel.at));
        break;
      case 'npc':
        parts.push(this.renderNpc(state, this.panel.npcId));
        break;
      case 'wonder':
        parts.push(this.renderWonder(state, this.panel.wonderId));
        break;
      case 'codex':
        parts.push(this.renderCodex(state));
        break;
      case 'home':
        parts.push(this.renderHome(state, this.panel.id));
        break;
      case 'chest':
        parts.push(this.renderChest(state));
        break;
      case 'tavern':
        parts.push(this.renderTavern(state, this.panel.table));
        break;
      case 'gate':
        parts.push(this.renderGate(state, this.panel.portalEvent));
        break;
      case 'map':
        parts.push(this.renderMap(state));
        break;
      case 'ledger':
        parts.push(this.renderLedger(state, this.panel.lastSummary));
        break;
      case 'destitute':
        parts.push(this.renderDestitute(state));
        break;
      case 'ending':
        parts.push(this.renderEnding(state));
        break;
      default:
        break;
    }

    this.root.innerHTML = coins(parts.join(''));
    this.syncFocus(prevKind, prevKey, prevIdx);
  }

  /** Says the other language in its own script, so whoever needs it can find it. */
  private langButton(): string {
    const [next, name] = lang() === 'kn' ? ['en', 'English'] : ['kn', 'ಕನ್ನಡ'];
    return `<button class="ht-btn" data-act="lang" lang="${next}">🌐 ${name}</button>`;
  }

  private renderTitle(hasSave: boolean, seed: number): string {
    const mode = (id: GameMode, icon: string, name: string, line: string, cls: string) =>
      `<button class="ht-btn ht-choice ${cls}" data-act="start-new" data-mode="${id}"><b>${icon} ${name}</b>${line}</button>`;
    return `
      <div class="ht-title-overlay">
        <div class="ht-panel ht-title-banner">
          <h1>${t('SCALES OF PAMPAPURA')}</h1>
          <div class="ht-sub" style="margin-top:4px;">${t('You are a young trader at the height of the Vijayanagara Empire. Open new trades and build your wealth.')}</div>
        </div>
        <div class="ht-panel ht-title-card">
          <div class="ht-row ht-center">
            ${hasSave ? `<button class="ht-btn ht-btn-primary" data-act="continue">${t('Continue')}</button>` : ''}
            ${this.langButton()}
          </div>
          <div class="ht-modes" role="group" aria-label="${t('New Game')}">
            ${mode('game', '⚖', t('Game Mode'), t('Trade, risk and fortune'), hasSave ? '' : 'ht-btn-primary')}
            ${mode('story', '📜', t('Story Mode'), t('Walk through history, worry-free'), 'ht-btn-good')}
          </div>
          <div class="ht-sub">${t('Walk: drag, arrows or WASD · Act:')} <b>E</b></div>
          <details class="ht-sub">
            <summary>${t('Choose a market')}</summary>
            <div class="ht-row" style="justify-content:center;margin-top:6px;">
              <input id="ht-seed" class="ht-input" type="number" aria-label="${t('Market number')}" value="${seed}" min="1" max="99999999" />
              <button class="ht-btn" data-act="daily-seed">${t('Today’s')}</button>
            </div>
          </details>
        </div>
      </div>
    `;
  }

  private renderHud(state: SimState, nearby: NearbyInteractable | null): string {
    const pips = Array.from({ length: C.watches }, (_, i) => `<span class="ht-pip ${i < state.watches ? 'on' : ''}"></span>`).join('');
    const k = state.contract;
    const badges = [
      state.loan && `<span class="ht-badge ht-badge-warn" title="${t('Loan')}">🏦 ${state.loan.owed} · ${t('Day {0}', state.loan.dueDay)}</span>`,
      state.heat && `<span class="ht-badge ht-badge-warn" title="${t('Heat: the guards are watching')}">${ICON.heat} ${state.heat}</span>`,
      k && `<span class="ht-badge ht-badge-good" title="${t('Contract')}">📜 ${GOOD_INFO[k.good].icon}×${k.qty} → ${DISTRICT_NAME[k.to].split(' ')[0]} · ${t('Day {0}', k.byDay)}</span>`,
    ].filter(Boolean).join('');
    const open = featureUnlocked(state, 'map'); // the first road is open: Maryada, map and ledger now mean something
    const tap = nextTap(state, this.assist);
    const btn = (act: string, label: string, cls = '') => `<button class="ht-btn ${cls}" data-act="${act}">${label}</button>`;
    const glow = (k: typeof tap) => (tap === k ? 'ht-glow' : '');

    return `
      <div class="ht-hud-top">
        <div class="ht-panel ht-hud-card">
          <div class="ht-row">
            <span class="ht-title-tag">${t('Day {0}', `${state.day}/${C.days}`)}</span>
            <span class="ht-season" title="${SEASON_INFO[seasonOf(state.day)].name}">${SEASON_INFO[seasonOf(state.day)].icon}</span>
            <span class="ht-pips" title="${t('Watches left today')}">${pips}</span>
          </div>
          <div class="ht-sub"><b>${esc(DISTRICT_NAME[state.at])}</b> <span class="ht-tier" title="${t('City')}: ${esc(TIER_INFO[cityTier(state)].name)}">${TIER_INFO[cityTier(state)].mark}</span></div>
          ${badges ? `<div class="ht-row">${badges}</div>` : ''}
        </div>
        <div class="ht-panel ht-hud-card ht-purse">
          <span class="ht-title-tag" title="${t('Coin')}">${ICON.coin} ${state.cash}</span>
          <span title="${t('Worth: coin, cargo and carts')}">${ICON.worth} ${netWorth(state)}</span>
          ${open ? `<span title="${t('Maryada: your good name')}">${ICON.maryada} ${state.maryada}</span>` : ''}
          <span title="${t('Load')}">${ICON.load} ${load(state)}/${CARTS[state.cart]!.cap}</span>
          ${state.rumour ? `<span title="${t('Rumour for tomorrow')}">👂 ${rumourIcon(state.rumour.event)}</span>` : ''}
        </div>
      </div>
      ${
        this.panel.kind === 'none'
          ? `<div class="ht-hud-bottom">
              ${this.goalStrip(state)}
              ${nearby ? `<button class="ht-prompt" data-act="interact">[E] ${esc(this.promptText(nearby, state))}</button>` : ''}
              <div class="ht-actionbar">
                ${btn('open-trade', `${t('Trade')} [T]`, `ht-btn-primary ${glow('trade')}`)}
                ${btn('open-work', `${t(featureUnlocked(state, 'hire') ? 'Work &amp; Hire' : 'Work')} [F]`, `ht-btn-good ${glow('work')}`)}
                ${open ? btn('open-map', t('Map [M]')) + btn('open-ledger', t('Ledger [L]')) : ''}
                ${btn('end-day', t('Sleep [N]'), glow('sleep'))}
                <button class="ht-btn" data-act="audio" data-bus="muted" aria-label="${t('Sound')}">${this.audio.muted ? '🔇' : '🔊'}</button>
              </div>
            </div>`
          : ''
      }
    `;
  }

  /** One line: which level, what to do, how far along. Tap it to see the story card again. */
  private goalStrip(state: SimState): string {
    const story = isStory(state);
    const path = state.level >= 18 && !story ? ({ 18: 'council', 19: 'voyage' } as Record<number, Path>)[state.level] : undefined;
    const goals = levelGoals(state);
    const done = story ? wondersSeen(state) / WONDER_IDS.length : Math.max(0, ...goals.map((g) => Math.min(1, g.have / g.need)));
    const { title, task } = LEVEL_TEXT[state.level - 1]!;
    return `<button class="ht-panel ht-goal" data-act="open-story">
        <b class="ht-level">${state.level}</b>
        <span>${story ? esc(title) : state.level !== 8 && guideGoal(state)?.place.m === 'guild_hall' ? t('🛒 Buy a bigger cart') : esc(task)}</span>
        <b>${story ? t('📖 Wonders {0}', `${wondersSeen(state)}/${WONDER_IDS.length}`) : path ? this.door(state, path, false) : goalText(state)}</b>
        ${story || goals.length ? `<i style="width:${Math.round(done * 100)}%"></i>` : ''}
      </button>`;
  }

  /** What an outcome asks for and how close the trader is. Blockers appear only while they block. */
  private door(state: SimState, path: Path, full = true): string {
    const counts = (worth: number, maryada: number) => `${ICON.worth}${netWorth(state)}/${worth} · ${ICON.maryada}${state.maryada}/${maryada}${state.loan ? ' · 🏦✗' : ''}`;
    const text = {
      council: () => [full && t('Day {0}, Pan Supari', C.courtDay), counts(C.seatWorth, C.seatMaryada) + (state.heat ? ` · ${ICON.heat}✗` : '')],
      voyage: () => [full && t('Days {0}, Vitthala', `${C.voyageFrom}–${C.voyageTo}`), counts(C.voyageWorth, C.voyageMaryada)],
      shadow: () => [t('Night road'), t('{0}% caught', Math.round(nightRisk(state) * 100))],
      survivor: () => [t('Day {0}, the road south', C.days)],
    }[path]();
    return [full && PATH_INFO[path].icon, text.filter(Boolean).join(' · ')].filter(Boolean).join(' ');
  }

  private renderStory(state: SimState): string {
    const { level } = state;
    const ids = openChoices(state);
    const tale = isStory(state);
    const done = chronicleReady(state) && !ids.length;
    const opens = levelOpens(level).filter((chip) => !tale || !chip.startsWith('🔓')); // every road is open already
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue ht-story">
          <div class="ht-steps" aria-label="${t('Level {0}', `${level}/${LEVELS.length}`)}">${LEVELS.map((_, i) => `<i class="${i < level ? 'on' : ''}${[0, 5, 12, 17].includes(i) ? ' act' : ''}"></i>`).join('')}</div>
          <div class="ht-modal-title">${done ? `🏛 ${esc(ENDING_TEXT.chronicler.title)}` : `${level} · ${esc(LEVEL_TEXT[level - 1]!.title)}`}</div>
          <div class="ht-beat">${esc(done ? ENDING_TEXT.chronicler.story : levelBeat(state))}</div>
          ${tale ? `<div class="ht-center"><b>${t('📖 Wonders {0}', `${wondersSeen(state)}/${WONDER_IDS.length}`)}</b></div>` : ''}
          ${opens.length ? `<div class="ht-row ht-center">${opens.map((chip) => `<span class="ht-badge ht-badge-good">${chip}</span>`).join('')}</div>` : ''}
          ${level >= 15 && !ids.length && !tale ? `<div class="ht-center"><b>${this.door(state, pathOf(state))}</b></div>` : ''}
          ${
            ids.length
              ? `<div class="ht-grid-2">${ids.map((id) => `<button class="ht-btn ht-choice" data-act="choose" data-choice="${id}" ${state.cash + CHOICES[id].coin < 0 ? 'disabled' : ''}>
                  <span>${CHOICE_TEXT[id].icon}</span>${esc(CHOICE_TEXT[id].label)}<b>${choiceGains(id)}</b></button>`).join('')}</div>`
              : `<div class="ht-row ht-center">${done ? `<button class="ht-btn ht-btn-good" data-act="seal-chronicle">${t('🪶 Seal the chronicle')}</button>` : ''}
                <button class="ht-btn ht-btn-primary ht-glow" data-act="close">${t('▶ Go')}</button></div>`
          }
        </div>
      </div>
    `;
  }

  private promptText(nearby: NearbyInteractable, state: SimState): string {
    const lock = nearby.portalIndex !== undefined && portalBlock(state, PORTALS[nearby.portalIndex]!.edge);
    if (lock) return lockText(lock);
    const npc = nearby.kind === 'npc' && NPC_PROFILES[nearby.place?.id ?? ''];
    if (npc) return npc.name;
    if (nearby.kind === 'stand') {
      const at = nearby.place!.id as DistrictId, own = state.stands[at];
      return own ? `${PRICING_INFO[own.mode].icon} ${t('Your stand')}` : standOpen(state, at) ? STAND_KIND[STANDS[at].kind].prompt : t('🔒 Level {0}', standLevel(at));
    }
    if (nearby.kind === 'door') {
      const id = nearby.place!.m === 'house_residence' && (nearby.place!.id as HomeId);
      return id && id !== state.home ? `🏠 ${HOME_INFO[id].name}${state.level < HOMES[id].level ? ` · ${t('🔒 Level {0}', HOMES[id].level)}` : ` · ${t('to let')}`}` : t('🚪 Enter {0}', tx(id ? 'your home' : nearby.label));
    }
    if (nearby.kind === 'stall') return t(stallPanel(state) === 'work' ? '⚒ Work here' : 'Trade');
    return (nearby.wonderId && WONDERS[nearby.wonderId]?.title) || tx(nearby.label);
  }

  private renderWonder(state: SimState, wonderId: string): string {
    const w = WONDERS[wonderId] ?? WONDERS.gopuram_virupaksha!;
    const deeds = w.deeds.map((id) => {
      const blk = deedBlock(state, id);
      if (blk === 'deed_away') return '';
      return `<button class="ht-btn ${w.deeds[0] === id ? 'ht-btn-primary' : 'ht-btn-good'}" data-act="deed" data-deed="${id}" ${blk ? 'disabled' : ''}>${blk === 'deed_done' ? '✓ ' : ''}${deedLabel(id)}</button>`;
    }).join('');
    const stand = wonderId === 'hemakuta_hill' && standOpen(state, 'hampi_bazaar')
      ? `<button class="ht-btn ht-btn-primary" data-act="open-stand" data-at="hampi_bazaar">${t(state.stands.hampi_bazaar ? '🌼 Your garland stand' : '🌼 Rent the garland stand')}</button>` : '';
    const jukebox = wonderId === 'musical_hall'
      ? `<div class="ht-box">
          <b>${t('🎵 Strike a pillar')}</b>
          <div class="ht-row" style="margin-top:6px;">
            <button class="ht-btn ${this.pinnedCue === null ? 'ht-btn-primary' : ''}" data-act="pin-music" data-cue="">${t('Auto')}</button>
            ${TRACK_LIST.map((k) => `<button class="ht-btn ${this.pinnedCue === k.id ? 'ht-btn-primary' : ''}" data-act="pin-music" data-cue="${k.id}" title="${esc(tx(k.raga))} · ${esc(tx(k.place))}">${esc(tx(k.title))}</button>`).join('')}
          </div>
        </div>`
      : '';
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          ${head(esc(w.title))}
          <div>${esc(w.line)}</div>
          ${jukebox}
          <div class="ht-row">${deeds}${stand}${wonderId in DOORS ? `<button class="ht-btn ht-btn-primary" data-act="enter" data-kind="${DOORS[wonderId as ModelId]}">${t('🚪 Go in')}</button>` : ''}</div>
          ${historyFold(w, isStory(state))}
        </div>
      </div>
    `;
  }

  private renderCodex(state: SimState): string {
    const cards = WONDER_IDS.map((id) => {
      const w = WONDERS[id]!;
      const seen = state.seen.includes(id);
      return `
        <details class="ht-box" style="${seen ? 'background:#fff6dc;' : ''}">
          <summary><b>${seen ? '★ ' : ''}${esc(w.title)}</b></summary>
          <div class="ht-sub">${esc(w.asiNumber.replace(/[A-Z][A-Za-z ]*[a-z]/g, tx))}</div>${history(w)}
        </details>
      `;
    }).join('');

    return modal(head(`${t('Wonders of Hampi')} ${wondersSeen(state)}/${WONDER_IDS.length}`) + cards);
  }

  private renderTrade(state: SimState): string {
    const cart = CARTS[state.cart]!;
    const rows = visibleGoods(state).map((g) => {
      const { icon, name, note } = GOOD_INFO[g];
      const held = state.inv[g];
      const tag = tradeTag(state, g);
      const block = buyBlock(state, g);
      const lock =
        block === 'vitthala_only' ? `🔒 ${SHORT_DISTRICT.vitthala_bazaar}`
        : block === 'licence' ? `🔒 ★${GOOD[g].minMaryada}`
        : g === 'horse' && cart.horses === 0 ? '🔒 🛒'
        : '';
      const btn = (act: 'buy' | 'sell', qty: number, label: string, cls = '') =>
        `<button class="ht-btn ${cls}" data-act="${act}" data-good="${g}" data-qty="${qty}" ${(act === 'buy' ? block : !held) ? 'disabled' : ''}>${label}</button>`;
      const routeHint = goodRouteHint(state, g, block);
      return `
        <tr>
          <td><b>${icon} ${name}</b>${routeHint}${note ? `<div class="ht-sub">${note}</div>` : ''}</td>
          <td>
            <b>🪙${buyPrice(state, g)}</b> ${tag === 'buy' ? `<span class="ht-tag ht-tag-buy">▼ ${t('BUY')}</span>` : ''}
            <div class="ht-row ht-tight">${lock ? `<span class="ht-sub">${lock}</span>` : btn('buy', 1, '+1') + btn('buy', 5, '+5') + btn('buy', 999, t('Max'), tag === 'buy' ? 'ht-btn-good' : '')}</div>
          </td>
          <td>
            <b>🪙${sellPrice(state, g)}</b> ${tag === 'sell' ? `<span class="ht-tag ht-tag-sell">▲ ${t('SELL!')}</span>` : ''}
            <div class="ht-row ht-tight">${btn('sell', 1, '−1')}${btn('sell', 999, t('All'), tag === 'sell' ? 'ht-btn-gold' : '')}</div>
          </td>
          <td><b>${held}</b>${held ? `<div class="ht-sub">${t('paid {0}', Math.round(state.avgCost[g]))}</div>` : ''}</td>
        </tr>
      `;
    }).join('');
    const k = state.contract;
    return modal(`
      ${head(esc(DISTRICT_NAME[state.at]), `${ICON.coin} <b>${state.cash}</b> · ${ICON.load} <b>${load(state)}/${cart.cap}</b>`)}
      ${k && k.to === state.at && state.inv[k.good] >= k.qty ? this.deliverButton(state) : ''}
      <table class="ht-table">
        <thead><tr><th></th><th>${t('Buy')}</th><th>${t('Sell')}</th><th>${ICON.load}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${this.guildOpen(state) ? `<div class="ht-row ht-end"><button class="ht-btn" data-act="open-guild">${t('🛒 Guild Hall')}</button></div>` : ''}
    `);
  }

  private deliverButton(state: SimState): string {
    const k = state.contract!;
    return `<button class="ht-btn ht-btn-good" data-act="deliver-contract">${t('📜 Deliver {0}', `${GOOD_INFO[k.good].icon}×${k.qty}`)} · ${gains({ coin: k.reward, maryada: 5 })}</button>`;
  }

  private guildOpen(state: SimState): boolean {
    return (['cart', 'endow', 'contracts', 'credit'] as const).some((f) => featureUnlocked(state, f));
  }

  private renderWorkHire(state: SimState): string {
    const job = ({
      hampi_bazaar: 'Haul pepper', krishna_bazaar: 'Tend the sluices', pan_supari: 'Carry festival timber',
      moorish_quarter: 'Carry bales', vitthala_bazaar: 'Unload crates', soolai_bazaar: 'Sweep the gem row',
      kamalapura: 'Load caravans', anegundi: 'Pole coracles',
    } as const)[state.at];
    const cards = WORKERS_LIST.filter((w) => hireBlock(state, w) !== 'level_locked').map((w) => {
      const def = WORKER[w];
      const hired = state.workers.includes(w);
      const blk = hireBlock(state, w);
      return `
        <div class="ht-box ${hired ? 'ht-owned' : ''}">
          <b>${esc(tx(def.name))}</b>
          <div>${t('🪙+{0} to +{1} a night', def.revMin, def.revMax)}<br/>${t('wage 🪙−{0}, always', def.dailyWage)}</div>
          ${
            hired
              ? `<button class="ht-btn" data-act="fire-worker" data-worker="${w}">${t('Let go')}</button>`
              : `<button class="ht-btn ht-btn-primary" data-act="hire-worker" data-worker="${w}" ${blk ? 'disabled' : ''}>${blk === 'licence' ? `🔒 ★${def.minMaryada}` : `${t('Hire')} · ${gains({ coin: -def.hireCost })}`}</button>`
          }
        </div>
      `;
    }).join('');
    const stands = DISTRICT_IDS.filter((d) => state.stands[d] || (d === state.at && standOpen(state, d))).map((d) => {
      const own = state.stands[d];
      return `<button class="ht-btn ${own ? 'ht-owned' : 'ht-btn-primary'}" data-act="open-stand" data-at="${d}">${own ? PRICING_INFO[own.mode].icon : '➕'} ${SHORT_DISTRICT[d]}</button>`;
    }).join('');
    return modal(`
      ${head(t(cards ? 'Work &amp; Hire' : 'Work'), `${ICON.coin} <b>${state.cash}</b> · ${ICON.watch} <b>${state.watches}/${C.watches}</b>`)}
      <button class="ht-btn ht-btn-good ht-big" data-act="do-work" ${state.watches < 1 ? 'disabled' : ''}>⚒ ${t(job)} · ${gains({ watches: 1, coin: workWage(state) })}</button>
      ${stands ? `<div class="ht-row ht-tight"><b>${t('🧺 Stands')}</b>${stands}</div>` : ''}
      ${cards ? `<div class="ht-grid-2">${cards}</div>` : ''}
      ${payrollCost(state) ? `<div class="ht-sub">${t('Keep 🪙{0} tonight, or unpaid helpers walk out.', `<b>${dailyCost(state) + payrollCost(state)}</b>`)}</div>` : ''}
    `);
  }

  /** One stand, whoever holds it: the rent, tender or auction that gives it out, or the prices its keeper sets. */
  private renderStand(state: SimState, at: DistrictId): string {
    const { kind, price, dues } = STANDS[at];
    const own = state.stands[at];
    const shell = (...body: string[]) => modal(head(`🧺 ${STAND_NAME[at]}`, `${ICON.coin} <b>${state.cash}</b> · ${ICON.maryada} <b>${state.maryada}</b>`) + body.join(''), true, 480);
    const btn = (act: string, label: string, off = false, cls = 'ht-btn-primary', extra = '') => `<button class="ht-btn ${cls}" data-act="${act}" ${extra} ${off ? 'disabled' : ''}>${label}</button>`;
    if (!standOpen(state, at)) return shell(`<div>${t('🔒 Opens at Level {0}.', standLevel(at))}</div>`);
    const bids = this.tender;
    const opened = bids?.at === at && bids.day === state.day
      ? `<b>📜 ${t('You')} ${bids.mine} · ${TENDER_RIVALS.map((name, i) => `${tx(name).split(' ')[0]} ${bids.rivals[i]}`).join(' · ')}</b>` : '';
    if (own) {
      const modes = PRICINGS.map((mode) => {
        const [lo, hi] = standRange(state, at, mode);
        const active = own.mode === mode;
        return btn('pricing', `<span>${PRICING_INFO[mode].icon}</span>${PRICING_INFO[mode].name}<b>${t('🪙{0} to {1}', signed(lo - dues), signed(hi - dues))}</b>${gains({ maryada: PRICING[mode].maryada })}`,
          own.pledge && mode !== 'fair', `ht-choice ${active ? 'ht-btn-good' : ''}`, `data-at="${at}" data-mode="${mode}" aria-pressed="${active}"`);
      }).join('');
      return shell(opened, `<b>${t('Tonight’s prices')}</b>`, `<div class="ht-grid-3">${modes}</div>`, own.pledge ? `<div class="ht-sub">⚖ ${REFUSAL_TEXT.pledge}</div>` : '',
        `<div class="ht-row ht-end">${btn('close-stand', `${t('Give up')} · ${gains({ coin: standValue(state, at) })}`, false, '', `data-at="${at}"`)}</div>`);
    }
    const line = `<div>${STAND_KIND[kind].line}</div>`;
    const blk = (cost: number) => (at === state.at ? standBlock(state, cost) : 'deed_away');
    const [lo, hi] = standRange(state, at, 'volume');
    if (kind === 'rent') {
      return shell(line, `<div>${t('Takes 🪙{0} to {1} a night · rent 🪙−{2}', lo, hi, dues)}</div>`, btn('rent-stand', t('Open · {0} deposit', gains({ coin: -price })), !!blk(price), 'ht-btn-primary ht-big'));
    }
    const value = standWorth(state, at);
    const worth = `<div>${t('Worth about 🪙{0} by Day {1}', `<b>${value}</b>`, C.days)}</div>`;
    const sale = state.auction?.at === at ? state.auction : null;
    if (kind === 'auction' && sale) {
      const step = auctionStep(at), next = sale.high + step;
      return shell(
        `<div class="ht-beat ht-center">🔨 ${tx(AUCTION_RIVAL[at]!)} <b>🪙${sale.high}</b></div>`, `<div class="ht-center">“${CALLOUTS[Math.round((sale.high - price) / (2 * step))]}”</div>`, worth,
        `<div class="ht-grid-2">${btn('walk-away', t('Walk away'), false, 'ht-big')}${btn('raise', `${t('Bid 🪙{0}', next)} (+${step})`, state.cash < next, `ht-big ${next > value ? 'ht-btn-danger' : 'ht-btn-primary'}`)}</div>`);
    }
    if (blk(0)) return shell(line, opened, `<div>${REFUSAL_TEXT[blk(0)!]}</div>`);
    const rival = (name: string) => (RIVAL_LINE[name] ? `<div class="ht-sub">${esc(RIVAL_LINE[name])}</div>` : '');
    if (kind === 'auction') return shell(line, worth, rival(AUCTION_RIVAL[at]!), btn('open-auction', t('🔨 Face the {0} · from 🪙{1}', tx(AUCTION_RIVAL[at]!), price), !!blk(price + auctionStep(at)), 'ht-btn-primary ht-big'));
    return shell(line, worth, rival(TENDER_RIVALS[0]),
      btn('pledge', `${this.pledge ? '☑' : '☐'} ⚖ ${t('Pledge fair prices')} · 📜+${tenderScore(state, at, 0, true) - tenderScore(state, at, 0, false)}`, false, this.pledge ? 'ht-btn-good' : '', `aria-pressed="${this.pledge}"`),
      `<div class="ht-grid-3">${tenderBids(at).map((coin, i) => btn('tender', `<b>${t('Bid 🪙{0}', coin)}</b><b>📜 ${tenderScore(state, at, coin, this.pledge)}</b>`, !!blk(coin), 'ht-choice ht-btn-primary', `data-bid="${i}"`)).join('')}</div>`);
  }

  /** A residence: what it costs each night, what it keeps safe, and the way in. */
  private renderHome(state: SimState, door?: HomeId): string {
    const id = door ?? state.home, h = HOMES[id], now = HOMES[state.home];
    const facts = (k: typeof h) => `🌙 ${gains({ coin: -k.rent })} · 🧰 ${k.chest}${k.maryada ? ` · ${gains({ maryada: k.maryada })}` : ''}`;
    const blk = homeBlock(state, id);
    const next = HOME_LADDER[HOME_LADDER.indexOf(id) + 1];
    return modal(head(`🏠 ${HOME_INFO[id].name}`, `${ICON.coin} <b>${state.cash}</b> · ${ICON.maryada} <b>${state.maryada}</b>`)
      + `<div>${HOME_INFO[id].line}</div><div><b>${facts(h)}</b> <span class="ht-sub">${t('each night')}</span></div>`
      + (blk === 'home_owned'
        ? `${next ? `<div class="ht-box"><b>${HOME_INFO[next].name}, ${SHORT_DISTRICT[HOMES[next].at]}${state.level < HOMES[next].level ? ` · ${t('🔒 Level {0}', HOMES[next].level)}` : ''}</b><div>${facts(HOMES[next])} · ${t('deposit 🪙{0}', HOMES[next].deposit)}</div></div>` : ''}
          <div class="ht-row ht-end">${door ? `<button class="ht-btn ht-btn-primary ht-glow" data-act="enter" data-kind="home">${t('🚪 Go in')}</button>` : `<button class="ht-btn ht-btn-primary" data-act="open-ledger">${t('📖 Ledger')}</button>`}</div>`
        : `<div class="ht-sub">${t('{0} now:', HOME_INFO[state.home].name)} ${facts(now)}</div>
          <button class="ht-btn ht-btn-primary ht-big" data-act="rent-home" data-home="${id}" ${blk ? 'disabled' : ''}>${t('🗝 Move in')} · ${gains({ coin: now.deposit - h.deposit }) || '🪙0'}</button>
          <div class="ht-sub">${blk ? (blk === 'level_locked' ? t('🔒 Level {0}', h.level) : REFUSAL_TEXT[blk]) : h.deposit ? t('Deposit 🪙{0}, all yours again when you leave.', h.deposit) : t('Your deposit comes back in full.')}</div>`), true, 440);
  }

  private renderChest(state: SimState): string {
    const blk = chestBlock(state);
    const btn = (act: 'stash' | 'unstash', g: GoodId, qty: number, label: string, from: number) =>
      `<button class="ht-btn" data-act="${act}" data-good="${g}" data-qty="${qty}" aria-label="${GOOD_INFO[g].name}: ${t(act === 'stash' ? 'Store' : 'Take')} ${qty > 1 ? t('All') : 1}" ${from ? '' : 'disabled'}>${label}</button>`;
    const rows = GOODS.filter((g) => g !== 'horse' && state.inv[g] + state.chest[g] > 0).map((g) => {
      const [cart, kept] = [state.inv[g], state.chest[g]];
      return `<tr><td><b>${GOOD_INFO[g].icon} ${GOOD_INFO[g].name}</b></td>
        <td><b>${cart}</b> <span class="ht-pips">${btn('stash', g, 1, '1 ▸', cart)}${btn('stash', g, 999, `${t('All')} ▸`, cart)}</span></td>
        <td><b>${kept}</b> <span class="ht-pips">${btn('unstash', g, 1, '◂ 1', kept)}${btn('unstash', g, 999, `◂ ${t('All')}`, kept)}</span></td></tr>`;
    }).join('');
    return modal(head(t('🧰 Your chest'), t('Nothing spoils here, and no guard looks inside.'))
      + (blk ? `<div>${REFUSAL_TEXT[blk]}</div>`
        : rows ? `<table class="ht-table"><thead><tr><th></th><th>${ICON.load} ${load(state)}/${CARTS[state.cart]!.cap}</th><th>🧰 ${chestLoad(state)}/${HOMES[state.home].chest}</th></tr></thead><tbody>${rows}</tbody></table>`
        : `<div>${t('Empty. Buy something worth keeping.')}</div>`), true, 440);
  }

  private renderTavern(state: SimState, table?: boolean): string {
    const { tip } = state, blk = teaBlock(state);
    return modal(table
      ? head(`🍲 ${t('Traveler’s table')}`) + `<div>“${GOSSIP[state.day % GOSSIP.length]}”</div><button class="ht-btn ht-btn-good ht-big" data-act="open-work">${t('⚒ Work board')}</button>`
      : head(t('🍵 Krishna Chatram'), `${ICON.coin} <b>${state.cash}</b>`) + (tip
        ? `<div>“${t('Hot from the road, and true until tonight:')}”</div><div class="ht-beat ht-center"><b>${GOOD_INFO[tip.good].icon} ${t('{0} sells at 🪙{1} in {2}', GOOD_INFO[tip.good].name, tip.price, SHORT_DISTRICT[tip.at])}</b></div>`
        : `<div>“${t('Sit, trader. One cup, one honest price.')}”</div><button class="ht-btn ht-btn-primary ht-big" data-act="tea" ${blk ? 'disabled' : ''}>${t('🍵 Spiced tea')} · ${gains({ coin: -C.tea })}</button>`), true, 420);
  }

  private renderGuild(state: SimState): string {
    const limit = creditLimit(state);
    const next = CARTS[state.cart + 1];
    const eCost = endowCost(state);
    const deal = (k: NonNullable<SimState['board']>) =>
      `<div>${GOOD_INFO[k.good].icon}×${k.qty} → <b>${DISTRICT_NAME[k.to]}</b> · ${t('by Day {0}', k.byDay)}</div><div><b>${gains({ coin: k.reward, maryada: 5 })}</b></div>`;
    const box = (title: string, body: string) => `<div class="ht-box"><b>${title}</b>${body}</div>`;
    const btn = (act: string, label: string, off: boolean, extra = '') => `<button class="ht-btn ht-btn-primary" data-act="${act}" ${extra} ${off ? 'disabled' : ''}>${label}</button>`;
    const k = state.contract;
    const boxes = [
      featureUnlocked(state, 'cart') && box(next ? `🛒 ${t(next.id === 'handcart' ? 'Handcart' : 'Ox-cart')}` : t('🛒 Carts'), next
        ? `<div>${ICON.load}${next.cap} · 💎${next.gems} · 🐎${next.horses} · ⚒+${next.workBonus}</div>${btn('upgrade-cart', `${t('Buy')} · ${gains({ coin: -next.price })}`, state.cash < next.price)}`
        : `<div>${t('The grandest in the city!')}</div>`),
      featureUnlocked(state, 'endow') && box(t('🪔 Temple gift'), btn('endow', `${t('Give')} · ${gains({ coin: -eCost, maryada: 6 })}`, state.cash < eCost)),
      featureUnlocked(state, 'contracts') && box(`📜 ${t('Contract')}`, k
        ? deal(k) + (k.to === state.at && state.inv[k.good] >= k.qty ? this.deliverButton(state) : '')
        : state.board ? deal(state.board) + btn('accept-contract', t('Take it'), false) : `<div>${t('Nothing today.')}</div>`),
      featureUnlocked(state, 'credit') && box(`🏦 ${t('Loan')}`, state.loan
        ? `<div>${t('Owed 🪙{0}', `<b>${state.loan.owed}</b>`)} · ${t('by Day {0}', state.loan.dueDay)}</div>${btn('repay', `${t('Repay')} · ${gains({ coin: -state.loan.owed })}`, state.cash < state.loan.owed)}`
        : `<div>${t('Grows 3% a night. Due in {0} days.', C.loanTerm)}</div>
           <div class="ht-row">${[0.5, 1].map((f) => Math.floor(limit * f)).map((n) => btn('borrow', gains({ coin: n }) || '🪙0', n < 20, `data-amt="${n}"`)).join('')}</div>`),
    ].filter(Boolean).join('');
    return modal(head(t('Guild Hall'), boxes && `${ICON.coin} <b>${state.cash}</b> · ${ICON.maryada} <b>${state.maryada}</b>`)
      + (boxes ? `<div class="ht-grid-2">${boxes}</div>` : `<div>${t('🔒 Carts arrive at Level {0}.', FEATURE.cart)}</div>`));
  }

  private renderNpc(state: SimState, npcId: string): string {
    const npc = NPC_PROFILES[npcId] ?? NPC_PROFILES.gauramma_settiti!;
    const has = (x: (typeof npc.services)[number]) => npc.services.includes(x);
    const doors = featureUnlocked(state, 'credit');
    const door = has('seat') && doors && state.day <= C.courtDay ? 'council' : has('voyage') && doors && state.day <= C.voyageTo ? 'voyage' : null;
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          ${head(esc(npc.name), esc(npc.title))}
          <div>“${esc(npc.greetings[era(state.day) - 1]!)}”</div>
          ${door ? `<b>${this.door(state, door)}</b>` : ''}
          <div class="ht-row ht-end">
            ${has('trade') ? `<button class="ht-btn ht-btn-primary" data-act="open-trade">${t('Trade')}</button>` : ''}
            ${(has('guild') && this.guildOpen(state)) || (has('hundi') && featureUnlocked(state, 'credit')) ? `<button class="ht-btn" data-act="open-guild">${t('🛒 Guild Hall')}</button>` : ''}
            ${has('seat') && seatOpen(state) ? `<button class="ht-btn ht-btn-good ht-glow" data-act="accept-seat">${t('👑 Take the eighth seat')}</button>` : ''}
            ${has('voyage') && voyageOpen(state) ? `<button class="ht-btn ht-btn-good ht-glow" data-act="accept-voyage">${t('⛵ Sail to Italy')}</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  /** A Sunka toll gate, or Honna's coracle over the Tungabhadra: pay, or chance the night. */
  private renderGate(state: SimState, pe: PortalEvent): string {
    const ferry = pe.portal.ferry === true;
    const toll = ferry ? ferryFare(state) : tollDue(state);
    const risk = Math.round(nightRisk(state) * 100);
    const season = SEASON_INFO[seasonOf(state.day)];
    const tale = isStory(state);
    return modal(`
      <div class="ht-modal-head"><div class="ht-modal-title">${ferry ? `🛶 ${t('Coracle Ferry')} ${season.icon}` : `🚧 ${t(pe.portal.gate === 'bhima' ? 'Bhima Toll Gate' : 'Talarigatta Toll Gate')}`}</div><span>${ICON.coin} <b>${state.cash}</b></span></div>
      <div>${t(tale ? (ferry ? 'Honna rows chroniclers over for a good story.' : 'The guards see the Raya’s seal on your scroll and bow.')
        : ferry ? 'Pay Honna, or row the Smuggler Cove by moonlight for nothing.' : 'Pay the guards, or sneak past by night for nothing.')}</div>
      ${tale ? '' : `<div class="ht-sub">${t('Caught: cargo gone, 🪙{0}+ fine, ★−20 ({1}% banished).', catchFine(state), Math.round(banishRisk(state) * 100))}</div>`}
      <div class="ht-row ht-end">
        <button class="ht-btn" data-act="gate-cancel">${t('Back')}</button>
        ${tale ? '' : `<button class="ht-btn ht-btn-danger" data-act="gate-night">🌙 ${t(ferry ? 'Smuggler Cove' : 'Sneak')} · ${t('{0}% caught', risk)}</button>`}
        <button class="ht-btn ht-btn-primary" data-act="gate-pay" ${state.cash < toll ? 'disabled' : ''}>${tale ? t('▶ Go') : `${t('Pay')} · ${gains({ coin: -toll })}`}</button>
      </div>
      ${historyFold(WONDERS[ferry ? 'anegundi_bastion' : 'gateway_zigzag']!, tale)}
    `, false, 480);
  }

  private renderMap(state: SimState): string {
    const target = guideGoal(state)?.at;
    const tale = isStory(state);
    const badges = districtMarketBadges(state);
    const buttons = DISTRICT_IDS.map((d) => {
      const hops = distance(state.at, d);
      const locked = districtBlock(state, d);
      const via = hops === 1 ? crossing(state.at, d) : null;
      const b = locked ? null : badges.get(d);
      const pills = b && (b.cheap || b.dear || b.carry)
        ? `<div class="ht-row ht-tight">${b.cheap ? `<span class="ht-tag ht-tag-sm ht-tag-buy" title="${t('Cheap to buy here')}">▼ ${b.cheap}</span>` : ''}${b.carry ? `<span class="ht-tag ht-tag-sm ht-tag-sell" title="${t('Sell your cargo high here')}">▲ ${b.carry}</span>` : ''}${b.dear ? `<span class="ht-tag ht-tag-sm ht-tag-dear" title="${t('Sells high here')}">▲ ${b.dear}</span>` : ''}</div>`
        : '';
      const btn =
        d === state.at ? `<span class="ht-badge ht-badge-good">${t('Here')}</span>`
        : locked ? `<span class="ht-sub">${lockText(locked)}</span>`
        : hops === 1 ? `<button class="ht-btn ${via && !tale ? 'ht-btn-danger' : 'ht-btn-primary'} ${d === target ? 'ht-glow' : ''}" data-act="fast-travel" data-to="${d}" ${!tale && state.watches < 1 ? 'disabled' : ''}>${t(via === 'toll' ? '🚧 Toll' : via === 'ferry' ? '🛶 Ferry' : 'Go')}${tale ? '' : ` · ${ICON.watch}1`}</button>`
        : `<span class="ht-sub">${t('{0} stops away', hops)}</span>`;
      return `<div class="ht-panel ht-map-node ${d === state.at ? 'current' : ''}"><b>${d === target ? '➤ ' : ''}${esc(DISTRICT_NAME[d])}${state.stands[d] ? ` <span title="${t('Your stand')}">🧺</span>` : ''}${HOMES[state.home].at === d ? ` <span title="${t('your home')}">🏠</span>` : ''}</b>${pills}<div>${btn}</div></div>`;
    }).join('');
    return `
      <div class="ht-map-overlay">
        <div class="ht-map-head">${this.goalStrip(state)}<button class="ht-btn ht-btn-primary" data-act="close">✕ [M]</button></div>
        <div class="ht-map-grid">${buttons}</div>
      </div>
    `;
  }

  private renderLedger(state: SimState, night?: NightSummary): string {
    const spoiled = Object.entries(night?.spoiled ?? {}).filter(([, n]) => n).map(([g, n]) => `−${n} ${GOOD_INFO[g as GoodId].icon}`);
    const doors = (['council', 'voyage', 'survivor'] as const).filter((p) => p !== 'council' || state.day <= C.courtDay).filter((p) => p !== 'voyage' || state.day <= C.voyageTo);
    const standLines = !night ? ''
      : night.stands.length > 6
        ? (() => {
            const sum = night.stands.reduce((a, p) => a + p.net, 0);
            return `<div>🧺 ${t('{0} stands', night.stands.length)} <b class="${sum < 0 ? 'ht-bad' : 'ht-ok'}">🪙${signed(sum)}</b></div>`;
          })()
        : night.stands.map((p) => `<div>🧺 ${SHORT_DISTRICT[p.at]} <b class="${p.net < 0 ? 'ht-bad' : 'ht-ok'}">🪙${signed(p.net)}</b>${p.dues ? ` <span class="ht-sub">${p.take} − ${p.dues}</span>` : ''}</div>`).join('');
    return modal(`
      ${head(t('Day {0}', `${state.day}/${C.days}`), `${TIER_INFO[cityTier(state)].mark} · ${esc(TIER_INFO[cityTier(state)].name)}`)}
      <div class="ht-sub">${SEASON_INFO[seasonOf(state.day)].icon} <b>${SEASON_INFO[seasonOf(state.day)].name}.</b> ${esc(SEASON_INFO[seasonOf(state.day)].note)}</div>
      ${
        night
          ? `<div class="ht-box"><b>${t('🌙 Last night')}</b>
              ${night.payroll.map((p) => `<div>${esc(tx(WORKER[p.worker].name))} <b class="${p.net < 0 ? 'ht-bad' : 'ht-ok'}">🪙${signed(p.net)}</b></div>`).join('')}
              ${standLines}
              <div>${t('Rent and upkeep')} <b>🪙−${night.costs}</b></div>
              ${night.stipend ? `<div>${t('👑 The Raya’s stipend')} <b class="ht-ok">🪙+${night.stipend}</b></div>` : ''}
              ${night.walkout ? `<b class="ht-bad">${t('Unpaid helpers left!')} ${gains({ maryada: -10 })}</b>` : ''}
              ${spoiled.length ? `<b class="ht-bad">${t('Wilted:')} ${spoiled.join(' ')}</b>` : ''}
              ${night.news ? `<div>📣 ${esc(night.news)}</div>` : ''}
            </div>`
          : ''
      }
      ${state.rumour ? `<div class="ht-box"><b>${t('👂 Tomorrow, 3 in 4:')} ${rumourIcon(state.rumour.event)}</b><div>${esc(EVENT_TEXT[state.rumour.event]!.rumour)}</div></div>` : ''}
      ${featureUnlocked(state, 'map') ? `<div>${ICON.maryada} <b>${state.maryada}</b> ${t('Maryada: fair trade and gifts raise it.')}</div>` : ''}
      ${featureUnlocked(state, 'credit') ? `<div class="ht-box"><b>${t('Three doors')}</b>${doors.map((p) => `<div>${this.door(state, p)}</div>`).join('')}</div>` : ''}
      ${this.trail(state)}
      ${this.iconLegend(state)}
      ${featureUnlocked(state, 'hire') ? this.reflections(state) : ''}
      <div class="ht-row">
        ${(['music', 'sfx'] as const).map((bus) => `<button class="ht-btn" data-act="audio" data-bus="${bus}">${t(bus === 'music' ? 'Music' : 'Effects')} ${'▮'.repeat(this.audio.muted ? 0 : this.audio[bus]).padEnd(3, '▯')}</button>`).join('')}
        <button class="ht-btn" data-act="assist" title="${t('Movement guide assistance')}">🧭 ${tx(ASSIST_LABEL[this.assist])}</button>
        ${this.langButton()}
        <button class="ht-btn" data-act="open-codex">${t('Wonders')} ${wondersSeen(state)}/${WONDER_IDS.length}</button>
        <button class="ht-btn" data-act="toggle-handheld">${t('Pocket Mode')}</button>
        <button class="ht-btn ht-btn-primary" data-act="close">${t('▶ Go')}</button>
      </div>
    `);
  }

  /** The sides taken so far, in order, and the outcome they lean to. */
  private trail(state: SimState): string {
    if (!state.choices.length) return '';
    const p = PATH_INFO[pathOf(state)];
    return `<div class="ht-row"><b>${t('Your road')}</b> ${state.choices.map((id) => `<span title="${esc(CHOICE_TEXT[id].label)}">${CHOICE_TEXT[id].icon}</span>`).join(' › ')} <span class="ht-badge">${p.icon} ${p.name}</span></div>`;
  }

  /** Compact collapsible key to HUD, map and cargo icons. */
  private iconLegend(state: SimState): string {
    const items: [string, string][] = [
      [ICON.coin, t('Coin')], [ICON.worth, t('Worth: coin, cargo and carts')], [ICON.maryada, t('Maryada: your good name')],
      [ICON.load, t('Load')], [ICON.watch, t('Watches left today')], [ICON.heat, t('Heat: the guards are watching')],
      ['🏦', t('Loan')], ['📜', t('Contract')], ['👂', t('Rumour for tomorrow')],
      ['▼', t('Cheap to buy here')], ['▲', t('Sells high here')],
      ...visibleGoods(state).map((g): [string, string] => [GOOD_INFO[g].icon, GOOD_INFO[g].name]),
    ];
    return `<details class="ht-box"><summary><b>❓ ${t('Icons')}</b></summary><div class="ht-grid-2 ht-sub" style="margin-top:6px;">${items.map(([ic, lbl]) => `<div><b>${ic}</b> ${esc(lbl)}</div>`).join('')}</div></details>`;
  }

  /** What the trade has taught so far. Closed until the reader opens it; never announced. */
  private reflections(state: SimState): string {
    if (!state.insights.length) return '';
    return `<details class="ht-box"><summary><b>${t('Reflections')}</b> <span class="ht-sub">${state.insights.length}</span></summary>${state.insights
      .map((id) => INSIGHT_TEXT[id])
      .map((i) => `<div><b>${esc(i.title)}.</b> ${esc(i.lesson)} <span class="ht-sub">${t('Today:')} ${esc(i.modern)}</span></div>`)
      .join('')}</details>`;
  }

  private renderDestitute(state: SimState): string {
    const risk = Math.round(Math.min(0.8, 0.45 + 0.12 * state.heat) * 100);
    const ban = Math.round(banishRisk(state, true) * 100);
    return modal(`
      <div class="ht-modal-title ht-bad">${t('Nothing left')}</div>
      <div>${t('Reach 🪙{0} and you may trade again.', C.recoverAt)}</div>
      <button class="ht-btn ht-btn-good ht-big" data-act="porter">${t('⚒ Carry loads')} · ${gains({ coin: C.porterWage })}</button>
      <button class="ht-btn ht-btn-danger ht-big" data-act="night-run">${t('🌙 Smuggle')} · ${gains({ coin: C.nightPay })} · ${t('{0}% caught', risk)} · ${t('{0}% banished', ban)}</button>
    `, false, 420);
  }

  private renderEnding(state: SimState): string {
    const id = state.ending ?? 'chandragiri';
    const info = ENDING_TEXT[id];
    const worth = netWorth(state);
    const ready = worth >= 1500 || state.choices.includes('oxen');
    return modal(`
      <div class="ht-sub ht-bad"><b>${esc(info.badge)}</b></div>
      <div class="ht-modal-title">${esc(info.title)}</div>
      <div class="ht-beat">${esc(id === 'chandragiri' && ready ? info.rich! : info.story)}</div>
      <div class="ht-beat">${esc(PATH_INFO[pathOf(state)].epilogue)}</div>
      <div class="ht-legacy"><b>${esc(legacyLine(state))}</b></div>
      ${this.trail(state)}
      <div class="ht-row">
        <span class="ht-badge">${t('Level {0}', state.level)}</span>
        <span class="ht-badge">${t('Day {0}', state.day)}</span>
        <span class="ht-badge">${ICON.worth} ${worth}</span>
        <span class="ht-badge">${ICON.maryada} ${state.maryada}</span>
        <span class="ht-badge">${t('Seed #{0}', this.lastSeed)}</span>
      </div>
      <details class="ht-box"><summary><b>${t('What really happened')}</b></summary><div class="ht-sub">${esc(info.history)}</div></details>
      ${this.reflections(state)}
      ${this.shareFeedback ? `<div class="ht-sub"><b>${esc(this.shareFeedback)}</b></div>` : ''}
      <div class="ht-row ht-end">
        <button class="ht-btn" data-act="share-ending">${t('Share')}</button>
        <button class="ht-btn ht-btn-primary" data-act="play-again">${t('Play again')}</button>
      </div>
    `, false);
  }

  private handleClick(e: Event) {
    const el = e.target as HTMLElement | null;
    const tip = el?.closest<HTMLElement>('[title]:not([data-act])');
    if (tip?.title) {
      this.toast(tip.title, 3200);
      return;
    }
    const target = el?.closest<HTMLElement>('[data-act]');
    if (!target) return;
    const act = target.dataset.act;
    if (act === 'close-backdrop' && e.target !== target) return;

    switch (act) {
      case 'start-new': {
        const inp = this.root.querySelector<HTMLInputElement>('#ht-seed');
        const seed = Math.max(1, Math.floor(Number(inp?.value) || this.lastSeed));
        this.cb.onStartNew(seed, target.dataset.mode === 'story' ? 'story' : 'game');
        break;
      }
      case 'daily-seed': {
        const now = new Date();
        const s = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
        const inp = this.root.querySelector<HTMLInputElement>('#ht-seed');
        if (inp) inp.value = String(s);
        break;
      }
      case 'lang': {
        const seed = Number(this.root.querySelector<HTMLInputElement>('#ht-seed')?.value);
        if (this.panel.kind === 'title' && seed) this.panel.seed = seed;
        this.toastText = '';
        const next = lang() === 'kn' ? 'en' : 'kn';
        setLang(next);
        this.cb.onLang?.(next);
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        this.root.querySelector<HTMLElement>('[data-act="lang"]')?.focus();
        break;
      }
      case 'continue':
        this.cb.onContinue();
        break;
      case 'play-again':
        this.cb.onStartNew(Math.floor(1000 + Math.random() * 8999), this.lastState?.mode ?? 'game');
        break;
      case 'interact':
        this.cb.onInteractPrompt();
        break;
      case 'open-trade':
        this.setPanel({ kind: 'trade' });
        break;
      case 'open-work':
        this.setPanel({ kind: 'work' });
        break;
      case 'open-story':
        this.setPanel({ kind: 'story' });
        break;
      case 'choose':
        this.cb.onCommand({ t: 'choose', id: target.dataset.choice as ChoiceId });
        break;
      case 'do-work':
        this.cb.onCommand({ t: 'work' });
        break;
      case 'deed':
        this.cb.onCommand({ t: 'deed', id: target.dataset.deed as DeedId });
        break;
      case 'hire-worker': {
        const w = target.dataset.worker as WorkerId;
        if (w) this.cb.onCommand({ t: 'hire', worker: w });
        break;
      }
      case 'fire-worker': {
        const w = target.dataset.worker as WorkerId;
        if (w) this.cb.onCommand({ t: 'fire', worker: w });
        break;
      }
      case 'open-stand':
        this.setPanel({ kind: 'stand', at: target.dataset.at as DistrictId });
        break;
      case 'enter':
        this.cb.onEnter(target.dataset.kind as InteriorKind);
        break;
      case 'rent-home':
        this.cb.onCommand({ t: 'rentHome', id: target.dataset.home as HomeId });
        break;
      case 'stash':
      case 'unstash':
        this.cb.onCommand({ t: act, good: target.dataset.good as GoodId, qty: Number(target.dataset.qty) });
        break;
      case 'tea':
        this.cb.onCommand({ t: 'tea' });
        break;
      case 'rent-stand':
        this.cb.onCommand({ t: 'rentStand' });
        break;
      case 'pledge':
        this.pledge = !this.pledge;
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        break;
      case 'tender':
        this.cb.onCommand({ t: 'tender', bid: Number(target.dataset.bid) as 0 | 1 | 2, pledge: this.pledge });
        break;
      case 'open-auction':
        this.cb.onCommand({ t: 'openAuction' });
        break;
      case 'raise':
        this.cb.onCommand({ t: 'raise' });
        break;
      case 'walk-away':
        this.cb.onCommand({ t: 'walkAway' });
        break;
      case 'pricing':
        this.cb.onCommand({ t: 'pricing', at: target.dataset.at as DistrictId, mode: target.dataset.mode as Pricing });
        break;
      case 'close-stand':
        this.cb.onCommand({ t: 'closeStand', at: target.dataset.at as DistrictId });
        break;
      case 'pin-music': {
        const cue = (target.dataset.cue || null) as Cue | null;
        this.pinnedCue = cue;
        this.cb.onPinMusic?.(cue);
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        break;
      }
      case 'open-guild':
        this.setPanel({ kind: 'guild' });
        break;
      case 'open-map':
        this.cb.onToggleMap();
        break;
      case 'open-ledger':
        this.cb.onOpenLedger();
        break;
      case 'open-codex':
        this.cb.onOpenCodex();
        break;
      case 'toggle-handheld':
        this.cb.onToggleHandheld();
        break;
      case 'end-day':
        this.cb.onCommand({ t: 'endDay' });
        break;
      case 'audio': {
        const bus = target.dataset.bus as 'muted' | AudioBus;
        this.audio = this.cb.onAudio(bus);
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        break;
      }
      case 'assist': {
        if (this.cb.onCycleAssist) this.assist = this.cb.onCycleAssist();
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        break;
      }
      case 'close':
      case 'close-backdrop':
        this.dismiss();
        break;
      case 'buy':
      case 'sell': {
        const good = target.dataset.good as GoodId;
        const n = Number(target.dataset.qty) || 1;
        const qty = act === 'buy' && n > 5 && this.lastState ? Math.max(1, maxBuy(this.lastState, good)) : n;
        this.cb.onCommand({ t: act, good, qty });
        break;
      }
      case 'borrow':
        this.cb.onCommand({ t: 'borrow', amount: Number(target.dataset.amt) || 0 });
        break;
      case 'repay':
        this.cb.onCommand({ t: 'repay' });
        break;
      case 'upgrade-cart':
        this.cb.onCommand({ t: 'upgradeCart' });
        break;
      case 'endow':
        this.cb.onCommand({ t: 'endow' });
        break;
      case 'accept-contract':
        this.cb.onCommand({ t: 'acceptContract' });
        break;
      case 'deliver-contract':
        this.cb.onCommand({ t: 'deliverContract' });
        break;
      case 'accept-seat':
        this.cb.onCommand({ t: 'acceptSeat' });
        break;
      case 'accept-voyage':
        this.cb.onCommand({ t: 'acceptVoyage' });
        break;
      case 'seal-chronicle':
        this.cb.onCommand({ t: 'sealChronicle' });
        break;
      case 'porter': {
        this.cb.onCommand({ t: 'porter' });
        if (this.lastState && !this.lastState.ending) this.cb.onCommand({ t: 'endDay' });
        break;
      }
      case 'night-run': {
        const evs = this.cb.onCommand({ t: 'nightRun' });
        if (!evs.some((x) => x.t === 'ending') && this.lastState && !this.lastState.ending) {
          this.cb.onCommand({ t: 'endDay' });
        }
        break;
      }
      case 'gate-pay':
      case 'gate-night':
      case 'gate-cancel': {
        if (this.panel.kind === 'gate') {
          const choice = act === 'gate-pay' ? 'pay' : act === 'gate-night' ? 'night' : 'cancel';
          this.cb.onGateResolve(this.panel.portalEvent, choice, this.panel.fromMap);
        }
        break;
      }
      case 'fast-travel': {
        const to = target.dataset.to as DistrictId;
        if (to) this.cb.onFastTravel(to);
        break;
      }
      case 'share-ending': {
        void this.cb.onShareEnding().then((res) => {
          this.shareFeedback = t(res === 'copied' ? 'Copied!' : res === 'shared' ? 'Shared!' : 'Share your seed to challenge a friend.');
          if (this.lastState) this.render(this.lastState, this.lastNearby);
        });
        break;
      }
    }
  }
}
