import { CARTS, C, CHOICES, DISTRICT_IDS, EVENTS, FEATURE, GOOD, GOODS, HOME_LADDER, HOMES, LEVELS, MULT, PRICING, PRICINGS, STANDS, WORKER, WORKERS_LIST } from '../sim/data.ts';
import type { ChoiceId, DeedId, DistrictId, GoodId, HomeId, Path, Pricing, WorkerId } from '../sim/data.ts';
import {
  auctionStep,
  buyBlock,
  buyPrice,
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
  workWage,
} from '../sim/engine.ts';
import type { Command, SimEvent, SimState, StandReport, WorkerReport } from '../sim/engine.ts';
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
  signed,
  STAND_KIND,
  STAND_NAME,
  TENDER_RIVALS,
  TIER_INFO,
} from './text.ts';
import { WONDER_IDS, WONDERS } from './wonders.ts';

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

export interface NightSummary { costs: number; spoiled: Partial<Record<GoodId, number>>; payroll: WorkerReport[]; stands: StandReport[]; walkout: boolean; news?: string }

export interface UiCallbacks {
  onStartNew(seed: number): void;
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
const CLOSE = '<button class="ht-btn" data-act="close" aria-label="Close">✕</button>';
const head = (title: string, sub = '') => `<div class="ht-modal-head"><div><div class="ht-modal-title">${title}</div>${sub && `<div class="ht-sub">${sub}</div>`}</div>${CLOSE}</div>`;
const modal = (body: string, close = true, width = 640) =>
  `<div class="ht-backdrop" ${close ? 'data-act="close-backdrop"' : ''}><div class="ht-panel ht-modal" style="max-width:${width}px;">${body}</div></div>`;
/** "🍃 ▲": the good, and which way its price may jump. */
const rumourIcon = (id: string) => {
  const e = EVENTS.find((k) => k.id === id)!;
  return `${GOOD_INFO[e.good].icon} ${e.shock > 0 ? '▲' : '▼'}`;
};

const SHORT_DISTRICT: Record<DistrictId, string> = {
  hampi_bazaar: 'Hampi',
  krishna_bazaar: 'Krishna',
  pan_supari: 'Royal',
  moorish_quarter: 'Moorish',
  vitthala_bazaar: 'Vitthala',
  soolai_bazaar: 'Soolai',
  kamalapura: 'Kamalapura',
  anegundi: 'Anegundi',
};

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
  private discoveredWonders = new Set<string>();
  private lastNearby: NearbyInteractable | null = null;
  private lastState: SimState | null = null;
  private lastSeed = 1509;
  private shareFeedback = '';
  /** the fair-price pledge that goes in with the next sealed bid */
  private pledge = false;
  /** today's opened envelopes */
  private tender: { day: number; at: DistrictId; text: string } | null = null;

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

  recordWonder(id: string) {
    if (id in WONDERS && !this.discoveredWonders.has(id)) {
      this.discoveredWonders.add(id);
      this.toast(`Wonder found: ${WONDERS[id]!.title} (${this.discoveredWonders.size}/${WONDER_IDS.length})`, 3400);
    }
  }

  getDiscoveredWonderCount(): number {
    return this.discoveredWonders.size;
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
      } else if (ev.t === 'levelUp') {
        this.storyDue = true;
        if (!['stand', 'ledger', 'home', 'chest', 'tavern', 'destitute', 'ending'].includes(this.panel.kind)) open({ kind: 'story' });
      } else if (ev.t === 'hired') {
        this.toast(`${WORKER[ev.worker].name} hired.`);
      } else if (ev.t === 'fired') {
        this.toast(`${WORKER[ev.worker].name} let go.`);
      } else if (ev.t === 'tender') {
        const rivals = TENDER_RIVALS.map((name, i) => `${name.split(' ')[0]} ${ev.rivals[i]}`);
        this.tender = { day: state.day, at: ev.at, text: `📜 You ${ev.mine} · ${rivals.join(' · ')}` };
        if (!ev.won) this.toast(`Outbid by ${TENDER_RIVALS[ev.rivals[0]! >= ev.rivals[1]! ? 0 : 1]}. Coin back, try again tomorrow.`, 4200);
      } else if (ev.t === 'outbid') {
        this.toast(`${AUCTION_RIVAL[ev.at]} bids higher!`);
      } else if (ev.t === 'walkedAway') {
        this.toast('You walk away, purse intact. A new sale tomorrow.', 4200);
      } else if (ev.t === 'stand') {
        const won = { rent: '🧺 Your stand is open!', tender: '📜 You won the charter!', auction: '🔨 Sold to you!' }[STANDS[ev.at].kind];
        this.toast(`${ev.open ? won : 'Stand given up.'} ${gains(ev)}`, 4200);
      } else if (ev.t === 'home') {
        if (this.panel.kind !== 'home') this.toast(`🏠 ${HOME_INFO[ev.id].name} ${gains({ coin: ev.coin })}`, 4200); // the open panel says it already
      } else if (ev.t === 'stashed') {
        this.toast(`${GOOD_INFO[ev.good].icon}×${ev.qty} → ${ev.to === 'chest' ? '🧰' : ICON.load}`);
      } else if (ev.t === 'traded') {
        const what = `${GOOD_INFO[ev.good].icon}×${ev.qty}`;
        this.toast(ev.side === 'buy' ? `${what} · ${gains({ coin: -ev.total })}` : `${what} · ${ev.profit < 0 ? 'Loss' : 'Profit'} 🪙${signed(ev.profit)}`);
      } else if (ev.t === 'moved') {
        this.toast(DISTRICT_NAME[ev.to] + (ev.toll > 0 ? ` · ${gains({ coin: -ev.toll })}` : ''));
      } else if (ev.t === 'caught') {
        this.toast(`Caught! Cargo gone · ${gains({ coin: -ev.fine, maryada: -20 })}`, 4200);
      } else if (ev.t === 'defaulted') {
        this.toast(`Loan unpaid! Goods seized · ${gains({ maryada: -25 })}`, 4200);
      } else if (ev.t === 'dayEnded') {
        const news = events.find((e) => e.t === 'news'); // emitted after dayEnded in the same batch
        const { costs, spoiled, payroll, stands, walkout } = ev;
        const lastSummary = { costs, spoiled, payroll, stands, walkout, news: news && (news.happened ? EVENT_TEXT[news.event]!.happened : FALSE_RUMOUR) };
        if (!state.ending) open(state.destitute ? { kind: 'destitute' } : { kind: 'ledger', lastSummary });
      } else if (ev.t === 'destitute') {
        if (!state.ending) open({ kind: 'destitute' });
      } else if (ev.t === 'ending') {
        open({ kind: 'ending' });
      } else if (ev.t === 'ok') {
        const said: Record<string, string> = {
          borrowed: `🏦 Repay within ${C.loanTerm} days.`,
          repaid: '🏦 Debt cleared!',
          endowed: gains({ maryada: 6 }),
          contract: '📜 Contract taken.',
          delivered: `📜 Delivered! ${gains({ maryada: 5 })}`,
          handcart: '🛒 A handcart of your own!',
          oxcart: '🐂 An ox-cart of your own!',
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
      dirty = true;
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

  render(state: SimState, nearby: NearbyInteractable | null) {
    this.lastState = state;
    this.lastNearby = nearby;
    const parts: string[] = [];

    if (this.panel.kind === 'title') {
      parts.push(this.renderTitle(this.panel.hasSave, this.panel.seed));
      this.root.innerHTML = parts.join('');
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
        parts.push(this.renderCodex());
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
  }

  private renderTitle(hasSave: boolean, seed: number): string {
    return `
      <div class="ht-title-overlay">
        <div class="ht-panel ht-title-banner">
          <h1>SCALES OF PAMPAPURA</h1>
          <div class="ht-sub" style="margin-top:4px;">A trader’s life in old Hampi, 1505.</div>
        </div>
        <div class="ht-panel ht-title-card">
          <div class="ht-row" style="justify-content:center;">
            ${hasSave ? `<button class="ht-btn ht-btn-primary" data-act="continue">Continue</button>` : ''}
            <button class="ht-btn ${hasSave ? '' : 'ht-btn-primary'}" data-act="start-new">New Game</button>
          </div>
          <div class="ht-sub">Walk: drag, arrows or WASD · Act: <b>E</b></div>
          <details class="ht-sub">
            <summary>Choose a market</summary>
            <div class="ht-row" style="justify-content:center;margin-top:6px;">
              <input id="ht-seed" class="ht-input" type="number" aria-label="Market number" value="${seed}" min="1" max="99999999" />
              <button class="ht-btn" data-act="daily-seed">Today’s</button>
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
      state.loan && `<span class="ht-badge ht-badge-warn" title="Loan">🏦 ${state.loan.owed} · Day ${state.loan.dueDay}</span>`,
      state.heat && `<span class="ht-badge ht-badge-warn" title="Heat: the guards are watching">${ICON.heat} ${state.heat}</span>`,
      k && `<span class="ht-badge ht-badge-good" title="Contract">📜 ${GOOD_INFO[k.good].icon}×${k.qty} → ${DISTRICT_NAME[k.to].split(' ')[0]} · Day ${k.byDay}</span>`,
    ].filter(Boolean).join('');
    const open = featureUnlocked(state, 'map'); // the first road is open: Maryada, map and ledger now mean something
    const tap = nextTap(state, this.assist);
    const btn = (act: string, label: string, cls = '') => `<button class="ht-btn ${cls}" data-act="${act}">${label}</button>`;
    const glow = (t: typeof tap) => (tap === t ? 'ht-glow' : '');

    return `
      <div class="ht-hud-top">
        <div class="ht-panel ht-hud-card">
          <div class="ht-row">
            <span class="ht-title-tag">Day ${state.day}/${C.days}</span>
            <span class="ht-season" title="${SEASON_INFO[seasonOf(state.day)].name}">${SEASON_INFO[seasonOf(state.day)].icon}</span>
            <span class="ht-pips" title="Watches left today">${pips}</span>
          </div>
          <div class="ht-sub"><b>${esc(DISTRICT_NAME[state.at])}</b> <span class="ht-tier" title="City: ${esc(TIER_INFO[cityTier(state)].name)}">${TIER_INFO[cityTier(state)].mark}</span></div>
          ${badges ? `<div class="ht-row">${badges}</div>` : ''}
        </div>
        <div class="ht-panel ht-hud-card ht-purse">
          <span class="ht-title-tag" title="Coin">${ICON.coin} ${state.cash}</span>
          <span title="Worth: coin, cargo and carts">${ICON.worth} ${netWorth(state)}</span>
          ${open ? `<span title="Maryada: your good name">${ICON.maryada} ${state.maryada}</span>` : ''}
          <span title="Load">${ICON.load} ${load(state)}/${CARTS[state.cart]!.cap}</span>
          ${state.rumour ? `<span title="Rumour for tomorrow">👂 ${rumourIcon(state.rumour.event)}</span>` : ''}
        </div>
      </div>
      ${
        this.panel.kind === 'none'
          ? `<div class="ht-hud-bottom">
              ${this.goalStrip(state)}
              ${nearby ? `<button class="ht-prompt" data-act="interact">[E] ${esc(this.promptText(nearby, state))}</button>` : ''}
              <div class="ht-actionbar">
                ${btn('open-trade', 'Trade', `ht-btn-primary ${glow('trade')}`)}
                ${btn('open-work', featureUnlocked(state, 'hire') ? 'Work &amp; Hire' : 'Work', `ht-btn-good ${glow('work')}`)}
                ${open ? btn('open-map', 'Map [M]') + btn('open-ledger', 'Ledger [L]') : ''}
                ${btn('end-day', 'Sleep [N]', glow('sleep'))}
                <button class="ht-btn" data-act="audio" data-bus="muted" aria-label="Sound">${this.audio.muted ? '🔇' : '🔊'}</button>
              </div>
            </div>`
          : ''
      }
    `;
  }

  /** One line: which level, what to do, how far along. Tap it to see the story card again. */
  private goalStrip(state: SimState): string {
    const path = state.level >= 18 ? ({ 18: 'council', 19: 'voyage' } as Record<number, Path>)[state.level] : undefined;
    const goals = levelGoals(state);
    const done = Math.max(0, ...goals.map((g) => Math.min(1, g.have / g.need)));
    return `<button class="ht-panel ht-goal" data-act="open-story">
        <b class="ht-level">${state.level}</b>
        <span>${state.level !== 8 && guideGoal(state)?.place.m === 'guild_hall' ? '🛒 Buy a bigger cart' : esc(LEVEL_TEXT[state.level - 1]!.task)}</span>
        <b>${path ? this.door(state, path, false) : goalText(state)}</b>
        ${goals.length ? `<i style="width:${Math.round(done * 100)}%"></i>` : ''}
      </button>`;
  }

  /** What an outcome asks for and how close the trader is. Blockers appear only while they block. */
  private door(state: SimState, path: Path, full = true): string {
    const counts = (worth: number, maryada: number) => `${ICON.worth}${netWorth(state)}/${worth} · ${ICON.maryada}${state.maryada}/${maryada}${state.loan ? ' · 🏦✗' : ''}`;
    const text = {
      council: () => [full && `Day ${C.courtDay}, Pan Supari`, counts(C.seatWorth, C.seatMaryada) + (state.heat ? ` · ${ICON.heat}✗` : '')],
      voyage: () => [full && `Days ${C.voyageFrom}–${C.voyageTo}, Vitthala`, counts(C.voyageWorth, C.voyageMaryada)],
      shadow: () => ['Night road', `${Math.round(nightRisk(state) * 100)}% caught`],
      survivor: () => [`Day ${C.days}, the road south`],
    }[path]();
    return [full && PATH_INFO[path].icon, text.filter(Boolean).join(' · ')].filter(Boolean).join(' ');
  }

  private renderStory(state: SimState): string {
    const { level } = state;
    const ids = openChoices(state);
    const opens = levelOpens(level);
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue ht-story">
          <div class="ht-steps" aria-label="Level ${level} of ${LEVELS.length}">${LEVELS.map((_, i) => `<i class="${i < level ? 'on' : ''}${[0, 5, 12, 17].includes(i) ? ' act' : ''}"></i>`).join('')}</div>
          <div class="ht-modal-title">${level} · ${esc(LEVEL_TEXT[level - 1]!.title)}</div>
          <div class="ht-beat">${esc(levelBeat(state))}</div>
          ${opens.length ? `<div class="ht-row ht-center">${opens.map((t) => `<span class="ht-badge ht-badge-good">${t}</span>`).join('')}</div>` : ''}
          ${level >= 15 && !ids.length ? `<div class="ht-center"><b>${this.door(state, pathOf(state))}</b></div>` : ''}
          ${
            ids.length
              ? `<div class="ht-grid-2">${ids.map((id) => `<button class="ht-btn ht-choice" data-act="choose" data-choice="${id}" ${state.cash + CHOICES[id].coin < 0 ? 'disabled' : ''}>
                  <span>${CHOICE_TEXT[id].icon}</span>${esc(CHOICE_TEXT[id].label)}<b>${choiceGains(id)}</b></button>`).join('')}</div>`
              : '<button class="ht-btn ht-btn-primary ht-glow" data-act="close">▶ Go</button>'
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
      return own ? `${PRICING_INFO[own.mode].icon} Your stand` : standOpen(state, at) ? STAND_KIND[STANDS[at].kind].prompt : `🔒 Level ${standLevel(at)}`;
    }
    if (nearby.kind === 'door') {
      const id = nearby.place!.m === 'house_residence' && (nearby.place!.id as HomeId);
      return id && id !== state.home ? `🏠 ${HOME_INFO[id].name}${state.level < HOMES[id].level ? ` · 🔒 Level ${HOMES[id].level}` : ' · to let'}` : `🚪 Enter ${id ? 'your home' : nearby.label}`;
    }
    if (nearby.kind === 'stall') return stallPanel(state) === 'work' ? '⚒ Work here' : 'Trade';
    return (nearby.wonderId && WONDERS[nearby.wonderId]?.title) || nearby.label;
  }

  private renderWonder(state: SimState, wonderId: string): string {
    const w = WONDERS[wonderId] ?? WONDERS.gopuram_virupaksha!;
    const deeds = w.deeds.map((id) => {
      const blk = deedBlock(state, id);
      if (blk === 'deed_away') return '';
      return `<button class="ht-btn ${w.deeds[0] === id ? 'ht-btn-primary' : 'ht-btn-good'}" data-act="deed" data-deed="${id}" ${blk ? 'disabled' : ''}>${blk === 'deed_done' ? '✓ ' : ''}${deedLabel(id)}</button>`;
    }).join('');
    const stand = wonderId === 'hemakuta_hill' && standOpen(state, 'hampi_bazaar')
      ? `<button class="ht-btn ht-btn-primary" data-act="open-stand" data-at="hampi_bazaar">${state.stands.hampi_bazaar ? '🌼 Your garland stand' : '🌼 Rent the garland stand'}</button>` : '';
    const jukebox = wonderId === 'musical_hall'
      ? `<div class="ht-box">
          <b>🎵 Strike a pillar</b>
          <div class="ht-row" style="margin-top:6px;">
            <button class="ht-btn ${this.pinnedCue === null ? 'ht-btn-primary' : ''}" data-act="pin-music" data-cue="">Auto</button>
            ${TRACK_LIST.map((t) => `<button class="ht-btn ${this.pinnedCue === t.id ? 'ht-btn-primary' : ''}" data-act="pin-music" data-cue="${t.id}" title="${esc(t.raga)} · ${esc(t.place)}">${esc(t.title)}</button>`).join('')}
          </div>
        </div>`
      : '';
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          ${head(esc(w.title))}
          <div>${esc(w.line)}</div>
          ${jukebox}
          <div class="ht-row">${deeds}${stand}${wonderId in DOORS ? `<button class="ht-btn ht-btn-primary" data-act="enter" data-kind="${DOORS[wonderId as ModelId]}">🚪 Go in</button>` : ''}</div>
        </div>
      </div>
    `;
  }

  private renderCodex(): string {
    const cards = WONDER_IDS.map((id) => {
      const w = WONDERS[id]!;
      const seen = this.discoveredWonders.has(id);
      return `
        <details class="ht-box" style="${seen ? 'background:#fff6dc;' : ''}">
          <summary><b>${seen ? '★ ' : ''}${esc(w.title)}</b> <span class="ht-sub">${esc(w.category)}</span></summary>
          <div class="ht-sub">${esc(w.asiNumber)} · ${esc(w.eraNote)}</div>
          <div>${esc(w.greatness)}</div>
          <div>${esc(w.cityPlanning)}</div>
          <div class="ht-quote">${esc(w.culturalConnections)}</div>
        </details>
      `;
    }).join('');

    return modal(head(`Wonders of Hampi ${this.discoveredWonders.size}/${WONDER_IDS.length}`) + cards);
  }

  private renderTrade(state: SimState): string {
    const cart = CARTS[state.cart]!;
    const rows = visibleGoods(state).map((g) => {
      const { icon, name, note } = GOOD_INFO[g];
      const held = state.inv[g];
      const tag = tradeTag(state, g);
      const block = buyBlock(state, g);
      const lock =
        block === 'vitthala_only' ? '🔒 Vitthala'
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
            <b>🪙${buyPrice(state, g)}</b> ${tag === 'buy' ? '<span class="ht-tag ht-tag-buy">▼ BUY</span>' : ''}
            <div class="ht-row ht-tight">${lock ? `<span class="ht-sub">${lock}</span>` : btn('buy', 1, '+1') + btn('buy', 5, '+5') + btn('buy', 999, 'Max', tag === 'buy' ? 'ht-btn-good' : '')}</div>
          </td>
          <td>
            <b>🪙${sellPrice(state, g)}</b> ${tag === 'sell' ? '<span class="ht-tag ht-tag-sell">▲ SELL!</span>' : ''}
            <div class="ht-row ht-tight">${btn('sell', 1, '−1')}${btn('sell', 999, 'All', tag === 'sell' ? 'ht-btn-gold' : '')}</div>
          </td>
          <td><b>${held}</b>${held ? `<div class="ht-sub">paid ${Math.round(state.avgCost[g])}</div>` : ''}</td>
        </tr>
      `;
    }).join('');
    const k = state.contract;
    return modal(`
      ${head(esc(DISTRICT_NAME[state.at]), `${ICON.coin} <b>${state.cash}</b> · ${ICON.load} <b>${load(state)}/${cart.cap}</b>`)}
      ${k && k.to === state.at && state.inv[k.good] >= k.qty ? this.deliverButton(state) : ''}
      <table class="ht-table">
        <thead><tr><th></th><th>Buy</th><th>Sell</th><th>${ICON.load}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${this.guildOpen(state) ? '<div class="ht-row ht-end"><button class="ht-btn" data-act="open-guild">🛒 Guild Hall</button></div>' : ''}
    `);
  }

  private deliverButton(state: SimState): string {
    const k = state.contract!;
    return `<button class="ht-btn ht-btn-good" data-act="deliver-contract">📜 Deliver ${GOOD_INFO[k.good].icon}×${k.qty} · ${gains({ coin: k.reward, maryada: 5 })}</button>`;
  }

  private guildOpen(state: SimState): boolean {
    return (['cart', 'endow', 'contracts', 'credit'] as const).some((f) => featureUnlocked(state, f));
  }

  private renderWorkHire(state: SimState): string {
    const job = {
      hampi_bazaar: 'Haul pepper', krishna_bazaar: 'Tend the sluices', pan_supari: 'Carry festival timber',
      moorish_quarter: 'Carry bales', vitthala_bazaar: 'Unload crates', soolai_bazaar: 'Sweep the gem row',
      kamalapura: 'Load caravans', anegundi: 'Pole coracles',
    }[state.at];
    const cards = WORKERS_LIST.filter((w) => hireBlock(state, w) !== 'level_locked').map((w) => {
      const def = WORKER[w];
      const hired = state.workers.includes(w);
      const blk = hireBlock(state, w);
      return `
        <div class="ht-box ${hired ? 'ht-owned' : ''}">
          <b>${esc(def.name)}</b>
          <div>🪙+${def.revMin} to +${def.revMax} a night<br/>wage 🪙−${def.dailyWage}, always</div>
          ${
            hired
              ? `<button class="ht-btn" data-act="fire-worker" data-worker="${w}">Let go</button>`
              : `<button class="ht-btn ht-btn-primary" data-act="hire-worker" data-worker="${w}" ${blk ? 'disabled' : ''}>${blk === 'licence' ? `🔒 ★${def.minMaryada}` : `Hire · ${gains({ coin: -def.hireCost })}`}</button>`
          }
        </div>
      `;
    }).join('');
    const stands = DISTRICT_IDS.filter((d) => state.stands[d] || (d === state.at && standOpen(state, d))).map((d) => {
      const own = state.stands[d];
      return `<button class="ht-btn ${own ? 'ht-owned' : 'ht-btn-primary'}" data-act="open-stand" data-at="${d}">${own ? PRICING_INFO[own.mode].icon : '➕'} ${SHORT_DISTRICT[d]}</button>`;
    }).join('');
    return modal(`
      ${head(cards ? 'Work &amp; Hire' : 'Work', `${ICON.coin} <b>${state.cash}</b> · ${ICON.watch} <b>${state.watches}/${C.watches}</b>`)}
      <button class="ht-btn ht-btn-good ht-big" data-act="do-work" ${state.watches < 1 ? 'disabled' : ''}>⚒ ${job} · ${gains({ watches: 1, coin: workWage(state) })}</button>
      ${stands ? `<div class="ht-row ht-tight"><b>🧺 Stands</b>${stands}</div>` : ''}
      ${cards ? `<div class="ht-grid-2">${cards}</div>` : ''}
      ${payrollCost(state) ? `<div class="ht-sub">Keep 🪙<b>${dailyCost(state) + payrollCost(state)}</b> tonight, or unpaid helpers walk out.</div>` : ''}
    `);
  }

  /** One stand, whoever holds it: the rent, tender or auction that gives it out, or the prices its keeper sets. */
  private renderStand(state: SimState, at: DistrictId): string {
    const { kind, price, dues } = STANDS[at];
    const own = state.stands[at];
    const shell = (...body: string[]) => modal(head(`🧺 ${STAND_NAME[at]}`, `${ICON.coin} <b>${state.cash}</b> · ${ICON.maryada} <b>${state.maryada}</b>`) + body.join(''), true, 480);
    const btn = (act: string, label: string, off = false, cls = 'ht-btn-primary', extra = '') => `<button class="ht-btn ${cls}" data-act="${act}" ${extra} ${off ? 'disabled' : ''}>${label}</button>`;
    if (!standOpen(state, at)) return shell(`<div>🔒 Opens at Level ${standLevel(at)}.</div>`);
    const opened = this.tender?.at === at && this.tender.day === state.day ? `<b>${this.tender.text}</b>` : '';
    if (own) {
      const modes = PRICINGS.map((mode) => {
        const [lo, hi] = standRange(state, at, mode);
        const active = own.mode === mode;
        return btn('pricing', `<span>${PRICING_INFO[mode].icon}</span>${PRICING_INFO[mode].name}<b>🪙${signed(lo - dues)} to ${signed(hi - dues)}</b>${gains({ maryada: PRICING[mode].maryada })}`,
          own.pledge && mode !== 'fair', `ht-choice ${active ? 'ht-btn-good' : ''}`, `data-at="${at}" data-mode="${mode}" aria-pressed="${active}"`);
      }).join('');
      return shell(opened, '<b>Tonight’s prices</b>', `<div class="ht-grid-3">${modes}</div>`, own.pledge ? `<div class="ht-sub">⚖ ${REFUSAL_TEXT.pledge}</div>` : '',
        `<div class="ht-row ht-end">${btn('close-stand', `Give up · ${gains({ coin: standValue(state, at) })}`, false, '', `data-at="${at}"`)}</div>`);
    }
    const line = `<div>${STAND_KIND[kind].line}</div>`;
    const blk = (cost: number) => (at === state.at ? standBlock(state, cost) : 'deed_away');
    const [lo, hi] = standRange(state, at, 'volume');
    if (kind === 'rent') {
      return shell(line, `<div>Takes 🪙<b>${lo} to ${hi}</b> a night · rent 🪙<b>−${dues}</b></div>`, btn('rent-stand', `Open · ${gains({ coin: -price })} deposit`, !!blk(price), 'ht-btn-primary ht-big'));
    }
    const value = standWorth(state, at);
    const worth = `<div>Worth about 🪙<b>${value}</b> by Day ${C.days}</div>`;
    const sale = state.auction?.at === at ? state.auction : null;
    if (kind === 'auction' && sale) {
      const step = auctionStep(at), next = sale.high + step;
      return shell(
        `<div class="ht-beat ht-center">🔨 ${AUCTION_RIVAL[at]} <b>🪙${sale.high}</b></div>`, `<div class="ht-center">“${CALLOUTS[Math.round((sale.high - price) / (2 * step))]}”</div>`, worth,
        `<div class="ht-grid-2">${btn('walk-away', 'Walk away', false, 'ht-big')}${btn('raise', `Bid 🪙${next} (+${step})`, state.cash < next, `ht-big ${next > value ? 'ht-btn-danger' : 'ht-btn-primary'}`)}</div>`);
    }
    if (blk(0)) return shell(line, opened, `<div>${REFUSAL_TEXT[blk(0)!]}</div>`);
    const rival = (name: string) => (RIVAL_LINE[name] ? `<div class="ht-sub">${esc(RIVAL_LINE[name])}</div>` : '');
    if (kind === 'auction') return shell(line, worth, rival(AUCTION_RIVAL[at]!), btn('open-auction', `🔨 Face the ${AUCTION_RIVAL[at]} · from 🪙${price}`, !!blk(price + auctionStep(at)), 'ht-btn-primary ht-big'));
    return shell(line, `<div>Worth about 🪙<b>${value}</b> by Day ${C.days}</div>`, rival(TENDER_RIVALS[0]),
      btn('pledge', `${this.pledge ? '☑' : '☐'} ⚖ Pledge fair prices · 📜+${tenderScore(state, at, 0, true) - tenderScore(state, at, 0, false)}`, false, this.pledge ? 'ht-btn-good' : '', `aria-pressed="${this.pledge}"`),
      `<div class="ht-grid-3">${tenderBids(at).map((coin, i) => btn('tender', `<b>Bid 🪙${coin}</b><b>📜 ${tenderScore(state, at, coin, this.pledge)}</b>`, !!blk(coin), 'ht-choice ht-btn-primary', `data-bid="${i}"`)).join('')}</div>`);
  }

  /** A residence: what it costs each night, what it keeps safe, and the way in. */
  private renderHome(state: SimState, door?: HomeId): string {
    const id = door ?? state.home, h = HOMES[id], now = HOMES[state.home];
    const facts = (k: typeof h) => `🌙 ${gains({ coin: -k.rent })} · 🧰 ${k.chest}${k.maryada ? ` · ${gains({ maryada: k.maryada })}` : ''}`;
    const blk = homeBlock(state, id);
    const next = HOME_LADDER[HOME_LADDER.indexOf(id) + 1];
    return modal(head(`🏠 ${HOME_INFO[id].name}`, `${ICON.coin} <b>${state.cash}</b> · ${ICON.maryada} <b>${state.maryada}</b>`)
      + `<div>${HOME_INFO[id].line}</div><div><b>${facts(h)}</b> <span class="ht-sub">each night</span></div>`
      + (blk === 'home_owned'
        ? `${next ? `<div class="ht-box"><b>${HOME_INFO[next].name}, ${SHORT_DISTRICT[HOMES[next].at]}${state.level < HOMES[next].level ? ` · 🔒 Level ${HOMES[next].level}` : ''}</b><div>${facts(HOMES[next])} · deposit 🪙${HOMES[next].deposit}</div></div>` : ''}
          <div class="ht-row ht-end">${door ? '<button class="ht-btn ht-btn-primary ht-glow" data-act="enter" data-kind="home">🚪 Go in</button>' : '<button class="ht-btn ht-btn-primary" data-act="open-ledger">📖 Ledger</button>'}</div>`
        : `<div class="ht-sub">${HOME_INFO[state.home].name} now: ${facts(now)}</div>
          <button class="ht-btn ht-btn-primary ht-big" data-act="rent-home" data-home="${id}" ${blk ? 'disabled' : ''}>🗝 Move in · ${gains({ coin: now.deposit - h.deposit }) || '🪙0'}</button>
          <div class="ht-sub">${blk ? (blk === 'level_locked' ? `🔒 Level ${h.level}` : REFUSAL_TEXT[blk]) : h.deposit ? `Deposit 🪙${h.deposit}, all yours again when you leave.` : 'Your deposit comes back in full.'}</div>`), true, 440);
  }

  private renderChest(state: SimState): string {
    const blk = chestBlock(state);
    const btn = (act: 'stash' | 'unstash', g: GoodId, qty: number, label: string, from: number) =>
      `<button class="ht-btn" data-act="${act}" data-good="${g}" data-qty="${qty}" aria-label="${act === 'stash' ? 'Store' : 'Take'} ${qty > 1 ? 'all' : 'one'} ${GOOD_INFO[g].name}" ${from ? '' : 'disabled'}>${label}</button>`;
    const rows = GOODS.filter((g) => g !== 'horse' && state.inv[g] + state.chest[g] > 0).map((g) => {
      const [cart, kept] = [state.inv[g], state.chest[g]];
      return `<tr><td><b>${GOOD_INFO[g].icon} ${GOOD_INFO[g].name}</b></td>
        <td><b>${cart}</b> <span class="ht-pips">${btn('stash', g, 1, '1 ▸', cart)}${btn('stash', g, 999, 'All ▸', cart)}</span></td>
        <td><b>${kept}</b> <span class="ht-pips">${btn('unstash', g, 1, '◂ 1', kept)}${btn('unstash', g, 999, '◂ All', kept)}</span></td></tr>`;
    }).join('');
    return modal(head('🧰 Your chest', 'Nothing spoils here, and no guard looks inside.')
      + (blk ? `<div>${REFUSAL_TEXT[blk]}</div>`
        : rows ? `<table class="ht-table"><thead><tr><th></th><th>${ICON.load} ${load(state)}/${CARTS[state.cart]!.cap}</th><th>🧰 ${chestLoad(state)}/${HOMES[state.home].chest}</th></tr></thead><tbody>${rows}</tbody></table>`
        : '<div>Empty. Buy something worth keeping.</div>'), true, 440);
  }

  private renderTavern(state: SimState, table?: boolean): string {
    const { tip } = state, blk = teaBlock(state);
    return modal(table
      ? head('🍲 Traveler’s table') + `<div>“${GOSSIP[state.day % GOSSIP.length]}”</div><button class="ht-btn ht-btn-good ht-big" data-act="open-work">⚒ Work board</button>`
      : head('🍵 Krishna Chatram', `${ICON.coin} <b>${state.cash}</b>`) + (tip
        ? `<div>“Hot from the road, and true until tonight:”</div><div class="ht-beat ht-center"><b>${GOOD_INFO[tip.good].icon} ${GOOD_INFO[tip.good].name} sells at 🪙${tip.price} in ${SHORT_DISTRICT[tip.at]}</b></div>`
        : `<div>“Sit, trader. One cup, one honest price.”</div><button class="ht-btn ht-btn-primary ht-big" data-act="tea" ${blk ? 'disabled' : ''}>🍵 Spiced tea · ${gains({ coin: -C.tea })}</button>`), true, 420);
  }

  private renderGuild(state: SimState): string {
    const limit = creditLimit(state);
    const next = CARTS[state.cart + 1];
    const eCost = endowCost(state);
    const deal = (k: NonNullable<SimState['board']>) =>
      `<div>${GOOD_INFO[k.good].icon}×${k.qty} → <b>${DISTRICT_NAME[k.to]}</b> by Day ${k.byDay}</div><div><b>${gains({ coin: k.reward, maryada: 5 })}</b></div>`;
    const box = (title: string, body: string) => `<div class="ht-box"><b>${title}</b>${body}</div>`;
    const btn = (act: string, label: string, off: boolean, extra = '') => `<button class="ht-btn ht-btn-primary" data-act="${act}" ${extra} ${off ? 'disabled' : ''}>${label}</button>`;
    const k = state.contract;
    const boxes = [
      featureUnlocked(state, 'cart') && box(next ? `🛒 ${next.id === 'handcart' ? 'Handcart' : 'Ox-cart'}` : '🛒 Carts', next
        ? `<div>${ICON.load}${next.cap} · 💎${next.gems} · 🐎${next.horses} · ⚒+${next.workBonus}</div>${btn('upgrade-cart', `Buy · ${gains({ coin: -next.price })}`, state.cash < next.price)}`
        : '<div>The grandest in the city!</div>'),
      featureUnlocked(state, 'endow') && box('🪔 Temple gift', btn('endow', `Give · ${gains({ coin: -eCost, maryada: 6 })}`, state.cash < eCost)),
      featureUnlocked(state, 'contracts') && box('📜 Contract', k
        ? deal(k) + (k.to === state.at && state.inv[k.good] >= k.qty ? this.deliverButton(state) : '')
        : state.board ? deal(state.board) + btn('accept-contract', 'Take it', false) : '<div>Nothing today.</div>'),
      featureUnlocked(state, 'credit') && box('🏦 Loan', state.loan
        ? `<div>Owed 🪙<b>${state.loan.owed}</b> by Day ${state.loan.dueDay}</div>${btn('repay', `Repay · ${gains({ coin: -state.loan.owed })}`, state.cash < state.loan.owed)}`
        : `<div>Grows 3% a night. Due in ${C.loanTerm} days.</div>
           <div class="ht-row">${[0.5, 1].map((f) => Math.floor(limit * f)).map((n) => btn('borrow', gains({ coin: n }) || '🪙0', n < 20, `data-amt="${n}"`)).join('')}</div>`),
    ].filter(Boolean).join('');
    return modal(head('Guild Hall', boxes && `${ICON.coin} <b>${state.cash}</b> · ${ICON.maryada} <b>${state.maryada}</b>`)
      + (boxes ? `<div class="ht-grid-2">${boxes}</div>` : `<div>🔒 Carts arrive at Level ${FEATURE.cart}.</div>`));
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
            ${has('trade') ? '<button class="ht-btn ht-btn-primary" data-act="open-trade">Trade</button>' : ''}
            ${(has('guild') && this.guildOpen(state)) || (has('hundi') && featureUnlocked(state, 'credit')) ? '<button class="ht-btn" data-act="open-guild">🛒 Guild Hall</button>' : ''}
            ${has('seat') && seatOpen(state) ? '<button class="ht-btn ht-btn-good ht-glow" data-act="accept-seat">👑 Take the eighth seat</button>' : ''}
            ${has('voyage') && voyageOpen(state) ? '<button class="ht-btn ht-btn-good ht-glow" data-act="accept-voyage">⛵ Sail to Italy</button>' : ''}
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
    return modal(`
      <div class="ht-modal-head"><div class="ht-modal-title">${ferry ? `🛶 Coracle ferry ${season.icon}` : `🚧 ${esc(pe.portal.gate ?? 'Sunka')} gate`}</div><span>${ICON.coin} <b>${state.cash}</b></span></div>
      <div>${ferry ? 'Pay Honna, or row the Smuggler Cove by moonlight for nothing.' : 'Pay the guards, or sneak past by night for nothing.'}</div>
      <div class="ht-sub">Caught: cargo gone, a fine, ★−20. Cannot pay it? Banished.</div>
      <div class="ht-row ht-end">
        <button class="ht-btn" data-act="gate-cancel">Back</button>
        <button class="ht-btn ht-btn-danger" data-act="gate-night">🌙 ${ferry ? 'Smuggler Cove' : 'Sneak'} · ${risk}% caught</button>
        <button class="ht-btn ht-btn-primary" data-act="gate-pay" ${state.cash < toll ? 'disabled' : ''}>Pay · ${gains({ coin: -toll })}</button>
      </div>
    `, false, 480);
  }

  private renderMap(state: SimState): string {
    const target = guideGoal(state)?.at;
    const badges = districtMarketBadges(state);
    const buttons = DISTRICT_IDS.map((d) => {
      const hops = distance(state.at, d);
      const locked = districtBlock(state, d);
      const via = hops === 1 ? crossing(state.at, d) : null;
      const b = locked ? null : badges.get(d);
      const pills = b && (b.cheap || b.dear || b.carry)
        ? `<div class="ht-row ht-tight">${b.cheap ? `<span class="ht-tag ht-tag-sm ht-tag-buy" title="Cheap to buy here">▼ ${b.cheap}</span>` : ''}${b.carry ? `<span class="ht-tag ht-tag-sm ht-tag-sell" title="Sell your cargo high here">▲ ${b.carry}</span>` : ''}${b.dear ? `<span class="ht-tag ht-tag-sm ht-tag-dear" title="Sells high here">▲ ${b.dear}</span>` : ''}</div>`
        : '';
      const btn =
        d === state.at ? '<span class="ht-badge ht-badge-good">Here</span>'
        : locked ? `<span class="ht-sub">${lockText(locked)}</span>`
        : hops === 1 ? `<button class="ht-btn ${via ? 'ht-btn-danger' : 'ht-btn-primary'} ${d === target ? 'ht-glow' : ''}" data-act="fast-travel" data-to="${d}" ${state.watches < 1 ? 'disabled' : ''}>${via === 'toll' ? '🚧 Toll' : via === 'ferry' ? '🛶 Ferry' : 'Go'} · ${ICON.watch}1</button>`
        : `<span class="ht-sub">${hops} stops away</span>`;
      return `<div class="ht-panel ht-map-node ${d === state.at ? 'current' : ''}"><b>${d === target ? '➤ ' : ''}${esc(DISTRICT_NAME[d])}${state.stands[d] ? ' 🧺' : ''}${HOMES[state.home].at === d ? ' 🏠' : ''}</b>${pills}<div>${btn}</div></div>`;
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
            return `<div>🧺 ${night.stands.length} stands <b class="${sum < 0 ? 'ht-bad' : 'ht-ok'}">🪙${signed(sum)}</b></div>`;
          })()
        : night.stands.map((p) => `<div>🧺 ${SHORT_DISTRICT[p.at]} <b class="${p.net < 0 ? 'ht-bad' : 'ht-ok'}">🪙${signed(p.net)}</b>${p.dues ? ` <span class="ht-sub">${p.take} − ${p.dues}</span>` : ''}</div>`).join('');
    return modal(`
      ${head(`Day ${state.day}/${C.days}`, `${TIER_INFO[cityTier(state)].mark} · ${esc(TIER_INFO[cityTier(state)].name)}`)}
      <div class="ht-sub">${SEASON_INFO[seasonOf(state.day)].icon} <b>${SEASON_INFO[seasonOf(state.day)].name}.</b> ${esc(SEASON_INFO[seasonOf(state.day)].note)}</div>
      ${
        night
          ? `<div class="ht-box"><b>🌙 Last night</b>
              ${night.payroll.map((p) => `<div>${esc(WORKER[p.worker].name)} <b class="${p.net < 0 ? 'ht-bad' : 'ht-ok'}">🪙${signed(p.net)}</b></div>`).join('')}
              ${standLines}
              <div>Rent and upkeep <b>🪙−${night.costs}</b></div>
              ${night.walkout ? `<b class="ht-bad">Unpaid helpers left! ${gains({ maryada: -10 })}</b>` : ''}
              ${spoiled.length ? `<b class="ht-bad">Wilted: ${spoiled.join(' ')}</b>` : ''}
              ${night.news ? `<div>📣 ${esc(night.news)}</div>` : ''}
            </div>`
          : ''
      }
      ${state.rumour ? `<div class="ht-box"><b>👂 Tomorrow, 3 in 4: ${rumourIcon(state.rumour.event)}</b><div>${esc(EVENT_TEXT[state.rumour.event]!.rumour)}</div></div>` : ''}
      ${featureUnlocked(state, 'map') ? `<div>${ICON.maryada} <b>${state.maryada}</b> Maryada: fair trade and gifts raise it.</div>` : ''}
      ${featureUnlocked(state, 'credit') ? `<div class="ht-box"><b>Three doors</b>${doors.map((p) => `<div>${this.door(state, p)}</div>`).join('')}</div>` : ''}
      ${this.trail(state)}
      ${featureUnlocked(state, 'hire') ? this.reflections(state) : ''}
      <div class="ht-row">
        ${(['music', 'sfx'] as const).map((bus) => `<button class="ht-btn" data-act="audio" data-bus="${bus}">${bus === 'music' ? 'Music' : 'Effects'} ${'▮'.repeat(this.audio.muted ? 0 : this.audio[bus]).padEnd(3, '▯')}</button>`).join('')}
        <button class="ht-btn" data-act="assist" title="Movement guide assistance">🧭 ${ASSIST_LABEL[this.assist]}</button>
        <button class="ht-btn" data-act="open-codex">Wonders ${this.discoveredWonders.size}/${WONDER_IDS.length}</button>
        <button class="ht-btn" data-act="toggle-handheld">Pocket Mode</button>
        <button class="ht-btn ht-btn-primary" data-act="close">▶ Go</button>
      </div>
    `);
  }

  /** The sides taken so far, in order, and the outcome they lean to. */
  private trail(state: SimState): string {
    if (!state.choices.length) return '';
    const p = PATH_INFO[pathOf(state)];
    return `<div class="ht-row"><b>Your road</b> ${state.choices.map((id) => `<span title="${esc(CHOICE_TEXT[id].label)}">${CHOICE_TEXT[id].icon}</span>`).join(' › ')} <span class="ht-badge">${p.icon} ${p.name}</span></div>`;
  }

  /** What the trade has taught so far. Closed until the reader opens it; never announced. */
  private reflections(state: SimState): string {
    if (!state.insights.length) return '';
    return `<details class="ht-box"><summary><b>Reflections</b> <span class="ht-sub">${state.insights.length}</span></summary>${state.insights
      .map((id) => INSIGHT_TEXT[id])
      .map((t) => `<div><b>${esc(t.title)}.</b> ${esc(t.lesson)} <span class="ht-sub">Today: ${esc(t.modern)}</span></div>`)
      .join('')}</details>`;
  }

  private renderDestitute(state: SimState): string {
    const risk = Math.round(Math.min(0.8, 0.45 + 0.12 * state.heat) * 100);
    return modal(`
      <div class="ht-modal-title ht-bad">Nothing left</div>
      <div>Reach 🪙${C.recoverAt} and you may trade again.</div>
      <button class="ht-btn ht-btn-good ht-big" data-act="porter">⚒ Carry loads · ${gains({ coin: C.porterWage })}</button>
      <button class="ht-btn ht-btn-danger ht-big" data-act="night-run">🌙 Smuggle · ${gains({ coin: C.nightPay })} · ${risk}% banished</button>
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
        <span class="ht-badge">Level ${state.level}</span>
        <span class="ht-badge">Day ${state.day}</span>
        <span class="ht-badge">${ICON.worth} ${worth}</span>
        <span class="ht-badge">${ICON.maryada} ${state.maryada}</span>
        <span class="ht-badge">Seed #${this.lastSeed}</span>
      </div>
      <details class="ht-box"><summary><b>What really happened</b></summary><div class="ht-sub">${esc(info.history)}</div></details>
      ${this.reflections(state)}
      ${this.shareFeedback ? `<div class="ht-sub"><b>${esc(this.shareFeedback)}</b></div>` : ''}
      <div class="ht-row ht-end">
        <button class="ht-btn" data-act="share-ending">Share</button>
        <button class="ht-btn ht-btn-primary" data-act="play-again">Play again</button>
      </div>
    `, false);
  }

  private handleClick(e: Event) {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-act]');
    if (!target) return;
    const act = target.dataset.act;
    if (act === 'close-backdrop' && e.target !== target) return;

    switch (act) {
      case 'start-new': {
        const inp = this.root.querySelector<HTMLInputElement>('#ht-seed');
        const seed = Math.max(1, Math.floor(Number(inp?.value) || this.lastSeed));
        this.cb.onStartNew(seed);
        break;
      }
      case 'daily-seed': {
        const now = new Date();
        const s = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
        const inp = this.root.querySelector<HTMLInputElement>('#ht-seed');
        if (inp) inp.value = String(s);
        break;
      }
      case 'continue':
        this.cb.onContinue();
        break;
      case 'play-again':
        this.cb.onStartNew(Math.floor(1000 + Math.random() * 8999));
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
        this.root.querySelector<HTMLElement>(`[data-act="audio"][data-bus="${bus}"]`)?.focus();
        break;
      }
      case 'assist': {
        if (this.cb.onCycleAssist) this.assist = this.cb.onCycleAssist();
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        this.root.querySelector<HTMLElement>('[data-act="assist"]')?.focus();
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
          this.shareFeedback = res === 'copied' ? 'Copied!' : res === 'shared' ? 'Shared!' : 'Share your seed to challenge a friend.';
          if (this.lastState) this.render(this.lastState, this.lastNearby);
        });
        break;
      }
    }
  }
}
