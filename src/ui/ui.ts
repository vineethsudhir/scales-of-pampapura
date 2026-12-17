import { CARTS, C, GOOD, GOODS, RING, WORKER, WORKERS_LIST } from '../sim/data.ts';
import type { DeedId, DistrictId, GoodId, WorkerId } from '../sim/data.ts';
import {
  buyBlock,
  buyPrice,
  creditLimit,
  dailyCost,
  deedBlock,
  districtBlock,
  endowCost,
  era,
  featureUnlocked,
  hireBlock,
  isGated,
  load,
  netWorth,
  nextGoal,
  payrollCost,
  portalBlock,
  ringDistance,
  seatOpen,
  sellPrice,
  tollDue,
  visibleGoods,
  voyageOpen,
  workWage,
} from '../sim/engine.ts';
import type { Command, SimEvent, SimState, WorkerReport } from '../sim/engine.ts';
import { parseAudioSettings } from '../engine/audio.ts';
import type { AudioBus, AudioSettings } from '../engine/audio.ts';
import { TRACK_LIST } from '../engine/music.ts';
import type { Cue } from '../engine/music.ts';
import type { NearbyInteractable, PortalEvent } from '../engine/player.ts';
import {
  deedLabel,
  DISTRICT_INFO,
  ENDING_TEXT,
  ERA_INFO,
  EVENT_TEXT,
  GOOD_INFO,
  INSIGHT_TEXT,
  isLock,
  LOCK_NAME,
  lockAsk,
  NPC_PROFILES,
  progressText,
  REFUSAL_TEXT,
  signed,
  STAGE_TEXT,
  UNLOCK_TEXT,
  WATCH_LABELS,
} from './text.ts';
import { WONDER_IDS, WONDERS } from './wonders.ts';

export type ActivePanel =
  | { kind: 'none' }
  | { kind: 'title'; hasSave: boolean; seed: number }
  | { kind: 'trade'; focusGood?: GoodId }
  | { kind: 'work' }
  | { kind: 'guild' }
  | { kind: 'npc'; npcId: string }
  | { kind: 'wonder'; wonderId: string }
  | { kind: 'codex' }
  | { kind: 'gate'; portalEvent: PortalEvent; fromMap?: boolean }
  | { kind: 'map' }
  | { kind: 'ledger'; lastSummary?: { day: number; costs: number; spoiled: Partial<Record<GoodId, number>>; payroll: WorkerReport[]; walkout: boolean; news?: string } }
  | { kind: 'destitute' }
  | { kind: 'ending' };

export interface PriceMemory {
  day: number;
  prices: Record<GoodId, number>;
}

export interface UiCallbacks {
  onStartNew(seed: number): void;
  onContinue(): void;
  onCommand(cmd: Command): SimEvent[];
  onGateResolve(portalEvent: PortalEvent, choice: 'pay' | 'night' | 'cancel', fromMap?: boolean): void;
  onFastTravel(target: DistrictId): void;
  onInteractPrompt(): void;
  onToggleMap(): void;
  onOpenLedger(): void;
  onOpenCodex(): void;
  onToggleHandheld(): void;
  /** Mute toggle, or one volume step on a bus. Returns the new settings to draw. */
  onAudio(change: 'muted' | AudioBus): AudioSettings;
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

export class GameUI {
  private root: HTMLElement;
  private cb: UiCallbacks;
  panel: ActivePanel = { kind: 'title', hasSave: false, seed: 1509 };
  private toastText = '';
  private toastUntil = 0;
  private barkText = '';
  private barkTimer = 0;
  audio: AudioSettings = parseAudioSettings(null);
  pinnedCue: Cue | null = null;
  private discoveredWonders = new Set<string>();
  private memory: Partial<Record<DistrictId, PriceMemory>> = {};
  private lastNearby: NearbyInteractable | null = null;
  private lastState: SimState | null = null;
  private lastSeed = 1509;
  private shareFeedback = '';

  constructor(root: HTMLElement, cb: UiCallbacks) {
    this.root = root;
    this.cb = cb;
    this.root.addEventListener('click', (e) => this.handleClick(e));
  }

  setSeed(seed: number) {
    this.lastSeed = seed;
  }

  resetSessionMeta(state: SimState) {
    this.memory = {};
    this.shareFeedback = '';
    this.recordDistrictPrices(state);
    this.pickBark(state.at);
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

  recordDistrictPrices(state: SimState) {
    const prices = {} as Record<GoodId, number>;
    for (const g of GOODS) prices[g] = buyPrice(state, g, state.at);
    this.memory[state.at] = { day: state.day, prices };
  }

  setPanel(next: ActivePanel, state?: SimState) {
    this.panel = next;
    this.cb.onPanelChanged(next);
    if (state) this.render(state, this.lastNearby);
    else if (this.lastState) this.render(this.lastState, this.lastNearby);
  }

  toast(msg: string, ms = 2800) {
    this.toastText = msg;
    this.toastUntil = performance.now() + ms;
    if (this.lastState) this.render(this.lastState, this.lastNearby);
  }

  onSimEvents(events: SimEvent[], state: SimState) {
    this.recordDistrictPrices(state);
    for (const ev of events) {
      if (ev.t === 'refused') {
        this.toast(isLock(ev.reason) ? `${lockAsk(state, ev.reason)} to open ${LOCK_NAME[ev.reason]}.` : (REFUSAL_TEXT[ev.reason] ?? ev.reason));
      } else if (ev.t === 'worked') {
        this.toast(`A good shift: +${ev.wage}p.`);
      } else if (ev.t === 'deed') {
        this.toast([signed(ev.coin), ev.maryada && `+${ev.maryada} Maryada`].filter(Boolean).join(' · '));
      } else if (ev.t === 'hired') {
        this.toast(ev.worker === 'stall_attendant' ? 'Your garland stall is open on Hemakuta Hill!' : `${WORKER[ev.worker].name} hired.`);
      } else if (ev.t === 'fired') {
        this.toast(`${WORKER[ev.worker].name} let go.`);
      } else if (ev.t === 'stageUp') {
        this.toast(`★ ${STAGE_TEXT[ev.stage]}`, 4500);
      } else if (ev.t === 'unlocked') {
        if (UNLOCK_TEXT[ev.feature]) this.toast(`★ ${UNLOCK_TEXT[ev.feature]}`, 4000);
      } else if (ev.t === 'traded') {
        const what = `${ev.qty} ${GOOD_INFO[ev.good].name}`;
        this.toast(ev.side === 'buy' ? `Bought ${what} for ${ev.total}p.` : `Sold ${what}: ${ev.profit < 0 ? `${-ev.profit}p lost` : `${ev.profit}p gained`}.`);
      } else if (ev.t === 'moved') {
        this.pickBark(ev.to);
        this.toast(DISTRICT_INFO[ev.to].name + (ev.toll > 0 ? ` · toll ${ev.toll}p` : ''));
      } else if (ev.t === 'caught') {
        this.toast(`Caught on the night road! Cargo seized, ${ev.fine}p fine, −20 Maryada.`, 4200);
      } else if (ev.t === 'defaulted') {
        this.toast('You could not repay. Goods seized, −25 Maryada.', 4200);
      } else if (ev.t === 'dayEnded') {
        const news = events.find((e) => e.t === 'news'); // emitted after dayEnded in the same batch
        const info = news && EVENT_TEXT[news.event];
        const summary = { day: state.day - 1, costs: ev.costs, spoiled: ev.spoiled, payroll: ev.payroll, walkout: ev.walkout, news: info && (news!.happened ? info.happened : info.falseNote) };
        if (!state.ending) {
          this.panel = state.destitute ? { kind: 'destitute' } : { kind: 'ledger', lastSummary: summary };
          this.cb.onPanelChanged(this.panel);
        }
      } else if (ev.t === 'destitute') {
        if (!state.ending) {
          this.panel = { kind: 'destitute' };
          this.cb.onPanelChanged(this.panel);
        }
      } else if (ev.t === 'ending') {
        this.panel = { kind: 'ending' };
        this.cb.onPanelChanged(this.panel);
      } else if (ev.t === 'ok') {
        const said: Record<string, string> = {
          borrowed: `The loan is yours. Repay within ${C.loanTerm} days.`,
          repaid: 'Debt cleared!',
          endowed: 'Your gift is carved in stone: +6 Maryada.',
          contract: 'Contract taken.',
          delivered: 'Contract delivered: +5 Maryada.',
          handcart: 'A handcart of your own!',
          oxcart: 'An ox-cart of your own!',
          porter: `+${C.porterWage}p for carrying loads.`,
          nightRun: `Past the wall with ${C.nightPay}p. The guards will remember.`,
        };
        if (said[ev.what]) this.toast(said[ev.what]!);
      }
    }
    this.render(state, this.lastNearby);
  }

  tick(dt: number, state: SimState, nearby: NearbyInteractable | null) {
    let dirty = false;
    if (this.toastText && performance.now() > this.toastUntil) {
      this.toastText = '';
      dirty = true;
    }
    this.barkTimer += dt;
    if (this.barkTimer > 9.5) {
      this.barkTimer = 0;
      this.pickBark(state.at);
      dirty = true;
    }
    const prevKey = this.lastNearby ? `${this.lastNearby.kind}:${this.lastNearby.label}` : '';
    const nextKey = nearby ? `${nearby.kind}:${nearby.label}` : '';
    if (prevKey !== nextKey) {
      this.lastNearby = nearby;
      dirty = true;
    }
    if (dirty && this.panel.kind === 'none') {
      this.render(state, nearby);
    }
  }

  private pickBark(district: DistrictId) {
    const barks = DISTRICT_INFO[district].barks;
    this.barkText = barks[Math.floor(Math.random() * barks.length)] ?? '';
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
      case 'trade':
        parts.push(this.renderTrade(state));
        break;
      case 'work':
        parts.push(this.renderWorkHire(state));
        break;
      case 'guild':
        parts.push(this.renderGuild(state));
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

    this.root.innerHTML = parts.join('');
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
    const distInfo = DISTRICT_INFO[state.at];
    const cart = CARTS[state.cart]!;
    const curLoad = load(state);
    const worth = netWorth(state);
    const pips = Array.from({ length: C.watches }, (_, i) => `<span class="ht-pip ${i < state.watches ? 'on' : ''}"></span>`).join('');

    const goal = nextGoal(state);
    let goalBadge = '';
    if (!goal && state.day <= C.courtDay) {
      goalBadge = `<span class="ht-badge ht-badge-goal">Day 20 Court: ${worth}/${C.seatWorth}p · Maryada ${state.maryada}/${C.seatMaryada}</span>`;
    } else if (state.day >= C.voyageFrom && state.day <= C.voyageTo) {
      goalBadge = `<span class="ht-badge ht-badge-goal">Ship at Vitthala: ${worth}/${C.voyageWorth}p · Maryada ${state.maryada}/${C.voyageMaryada}</span>`;
    } else if (state.day > C.voyageTo) {
      goalBadge = `<span class="ht-badge ht-badge-warn">War is near</span>`;
    }

    const loanBadge = state.loan
      ? `<span class="ht-badge ht-badge-warn">Owe ${state.loan.owed}p by Day ${state.loan.dueDay}</span>`
      : '';
    const heatBadge = state.heat > 0 ? `<span class="ht-badge ht-badge-warn">Heat ${state.heat}</span>` : '';
    const contractBadge = state.contract
      ? `<span class="ht-badge ht-badge-good">${state.contract.qty} ${GOOD_INFO[state.contract.good].name} → ${DISTRICT_INFO[state.contract.to].name} by Day ${state.contract.byDay}</span>`
      : '';
    const open = featureUnlocked(state, 'map'); // the first road is open: Maryada, map and ledger now mean something
    const showBottom = this.panel.kind === 'none';

    return `
      <div class="ht-hud-top">
        <div class="ht-panel ht-hud-card">
          <div class="ht-row">
            <span class="ht-title-tag">Day ${state.day}/${C.days}</span>
            <span class="ht-pips" title="Watches left today">${pips}</span>
            <span class="ht-sub">${WATCH_LABELS[state.watches] ?? 'Dawn'}</span>
          </div>
          <div class="ht-sub"><b>${esc(distInfo.name)}</b></div>
          <div class="ht-row">
            ${loanBadge}
            ${heatBadge}
            ${goalBadge}
            ${contractBadge}
          </div>
        </div>
        <div class="ht-panel ht-hud-card" style="align-items:flex-end;text-align:right;">
          <div class="ht-row" style="justify-content:flex-end;">
            <span class="ht-title-tag" title="Coin">${state.cash}p</span>
            <span class="ht-badge">Worth ${worth}p</span>
          </div>
          <div class="ht-row" style="justify-content:flex-end;">
            ${open ? `<span class="ht-sub">Maryada (Honour) <b>${state.maryada}</b></span>` : ''}
            <span class="ht-sub">${state.cart ? 'Cart' : 'Pack'} <b>${curLoad}/${cart.cap}</b></span>
          </div>
          ${state.rumour ? `<div class="ht-sub" style="color:var(--indigo);font-weight:700;">Whisper: ${esc(EVENT_TEXT[state.rumour.event]?.title ?? state.rumour.event)}</div>` : ''}
        </div>
      </div>
      ${
        showBottom
          ? `<div class="ht-hud-bottom">
              ${goal ? `<div class="ht-panel ht-goal"><b>Next: ${LOCK_NAME[goal.lock]}</b> ${progressText(goal)} <span class="ht-sub">or Day ${goal.byDay}</span></div>` : ''}
              ${nearby ? `<button class="ht-prompt" data-act="interact">[E] ${esc(this.promptText(nearby, state))}</button>` : ''}
              ${this.barkText && open && !nearby ? `<div class="ht-bark">${esc(this.barkText)}</div>` : ''}
              <div class="ht-actionbar">
                <button class="ht-btn ht-btn-primary" data-act="open-trade">Trade</button>
                <button class="ht-btn ht-btn-good" data-act="open-work">${featureUnlocked(state, 'hire') ? 'Work &amp; Hire' : 'Work'}</button>
                ${open ? `<button class="ht-btn" data-act="open-map">Map [M]</button><button class="ht-btn" data-act="open-ledger">Ledger [L]</button>` : ''}
                <button class="ht-btn" data-act="end-day">Sleep [N]</button>
                <button class="ht-btn" data-act="audio" data-bus="muted">${this.audio.muted ? 'Sound: Off' : 'Sound: On'}</button>
              </div>
            </div>`
          : ''
      }
    `;
  }

  private promptText(nearby: NearbyInteractable, state: SimState): string {
    const lock = nearby.portalIndex !== undefined && portalBlock(state, nearby.portalIndex);
    if (lock) return `${nearby.label} closed · ${lockAsk(state, lock)}`;
    if (nearby.kind === 'npc' && nearby.place?.id && NPC_PROFILES[nearby.place.id]) {
      return `Talk to ${NPC_PROFILES[nearby.place.id]!.name}`;
    }
    if (nearby.kind === 'wonder' && nearby.wonderId && WONDERS[nearby.wonderId]) {
      return `Visit ${WONDERS[nearby.wonderId]!.title}`;
    }
    if (nearby.kind === 'guild') return nearby.label && nearby.label !== 'Guild Hall' ? nearby.label : 'Enter the Guild Hall';
    if (nearby.kind === 'stall') return `Trade at ${nearby.label}`;
    return `Approach ${nearby.label}`;
  }

  private renderWonder(state: SimState, wonderId: string): string {
    const w = WONDERS[wonderId] ?? WONDERS.gopuram_virupaksha!;
    const deeds = w.deeds.map((id) => {
      const blk = deedBlock(state, id);
      if (blk === 'deed_away') return '';
      return `<button class="ht-btn ${w.deeds[0] === id ? 'ht-btn-primary' : 'ht-btn-good'}" data-act="deed" data-deed="${id}" ${blk ? 'disabled' : ''}>${blk === 'deed_done' ? '✓ ' : ''}${deedLabel(id)}</button>`;
    }).join('');
    const stall = wonderId === 'hemakuta_hill' && featureUnlocked(state, 'hire') ? this.stallButton(state) : '';
    const jukebox = wonderId === 'musical_hall'
      ? `<div class="ht-box">
          <b>Strike the Musical Pillars</b>
          <div class="ht-sub">Choose a raga for the valley, or let each quarter play its own.</div>
          <div class="ht-row" style="margin-top:6px;">
            <button class="ht-btn ${this.pinnedCue === null ? 'ht-btn-primary' : ''}" data-act="pin-music" data-cue="">Auto (by quarter)</button>
            ${TRACK_LIST.map((t) => `<button class="ht-btn ${this.pinnedCue === t.id ? 'ht-btn-primary' : ''}" data-act="pin-music" data-cue="${t.id}" title="${esc(t.raga)} · ${esc(t.place)}">${esc(t.title)}</button>`).join('')}
          </div>
        </div>`
      : '';
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          <div class="ht-modal-head">
            <div class="ht-modal-title">${esc(w.title)}</div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div>${esc(w.line)}</div>
          ${jukebox}
          <div class="ht-row">${deeds}${stall}</div>
        </div>
      </div>
    `;
  }

  private stallButton(state: SimState): string {
    const def = WORKER.stall_attendant;
    if (state.workers.includes(def.id)) return `<span class="ht-badge ht-badge-good">Your garland stall · +${def.revMin}p every night</span>`;
    return `<button class="ht-btn ht-btn-primary" data-act="hire-worker" data-worker="${def.id}" ${hireBlock(state, def.id) ? 'disabled' : ''}>Open a garland stall · −${def.hireCost}p · +${def.revMin}p every night</button>`;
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

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div class="ht-modal-title">Wonders of Hampi (${this.discoveredWonders.size}/${WONDER_IDS.length})</div>
            <button class="ht-btn ht-btn-primary" data-act="close">Close [Esc]</button>
          </div>
          ${cards}
        </div>
      </div>
    `;
  }

  private renderTrade(state: SimState): string {
    const dist = DISTRICT_INFO[state.at];
    const cart = CARTS[state.cart]!;
    const goodsToShow = visibleGoods(state);

    const rows = goodsToShow.map((g) => {
      const bp = buyPrice(state, g);
      const sp = sellPrice(state, g);
      const rel = bp / GOOD[g].base;
      const cls = rel <= 0.88 ? 'ht-price-low' : rel >= 1.15 ? 'ht-price-high' : '';
      const arrow = rel <= 0.88 ? '▼ Cheap' : rel >= 1.15 ? '▲ Dear' : '• Fair';
      const held = state.inv[g];
      const avg = held > 0 ? `${Math.round(state.avgCost[g])}p` : '—';
      const block = buyBlock(state, g);
      const lockNote =
        block === 'vitthala_only'
          ? 'Vitthala only'
          : block === 'licence'
            ? `Need ${GOOD[g].minMaryada} Maryada`
            : g === 'horse' && cart.horses === 0
              ? 'Need Cart'
              : '';

      return `
        <tr>
          <td>
            <b>${esc(GOOD_INFO[g].name)}</b><br/>
            <span class="ht-sub">${esc(GOOD_INFO[g].note)}</span>
          </td>
          <td class="${cls}">
            ${bp}p<br/><span class="ht-sub">${arrow}</span>
          </td>
          <td>${sp}p</td>
          <td><b>${held}</b><br/><span class="ht-sub">avg ${avg}</span></td>
          <td>
            ${
              lockNote
                ? `<span class="ht-sub">${lockNote}</span>`
                : `<div class="ht-row" style="gap:4px;">
                    <button class="ht-btn" data-act="buy" data-good="${g}" data-qty="1" ${block ? 'disabled' : ''}>+1</button>
                    <button class="ht-btn" data-act="buy" data-good="${g}" data-qty="5" ${block ? 'disabled' : ''}>+5</button>
                    <button class="ht-btn ht-btn-primary" data-act="buy" data-good="${g}" data-qty="999" ${block ? 'disabled' : ''}>Max</button>
                  </div>`
            }
          </td>
          <td>
            <div class="ht-row" style="gap:4px;">
              <button class="ht-btn" data-act="sell" data-good="${g}" data-qty="1" ${held === 0 ? 'disabled' : ''}>-1</button>
              <button class="ht-btn ht-btn-good" data-act="sell" data-good="${g}" data-qty="999" ${held === 0 ? 'disabled' : ''}>All</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const canDeliver = state.contract && state.contract.to === state.at && state.inv[state.contract.good] >= state.contract.qty;

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">${esc(dist.name)}</div>
              <div class="ht-sub">Coin <b>${state.cash}p</b> · ${state.cart ? 'Cart' : 'Pack'} <b>${load(state)}/${cart.cap}</b></div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          ${
            canDeliver
              ? `<div class="ht-box" style="background:#dff0df;">
                  <div><button class="ht-btn ht-btn-good" data-act="deliver-contract">Deliver ${state.contract!.qty} ${GOOD_INFO[state.contract!.good].name} · +${state.contract!.reward}p · +5 Maryada</button></div>
                </div>`
              : ''
          }
          <table class="ht-table">
            <thead>
              <tr><th>Goods</th><th>Buy</th><th>Sell</th><th>Held</th><th>Buy</th><th>Sell</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          ${this.guildOpen(state) ? `<div class="ht-row" style="justify-content:flex-end;"><button class="ht-btn" data-act="open-guild">Guild Hall</button></div>` : ''}
        </div>
      </div>
    `;
  }

  private guildOpen(state: SimState): boolean {
    return (['cart', 'endow', 'contracts', 'credit'] as const).some((f) => featureUnlocked(state, f));
  }

  private renderWorkHire(state: SimState): string {
    const wage = workWage(state);
    // [on foot, with a cart]: a cart is only worth extra pay on a job that uses it
    const jobs = {
      hampi_bazaar: ['Haul pepper sacks', 'Cart pepper sacks'], krishna_bazaar: ['Tend the sluices', 'Cart grain from the fields'],
      pan_supari: ['Carry festival timber', 'Cart festival timber'], moorish_quarter: ['Carry bales', 'Cart bales'],
      vitthala_bazaar: ['Unload foreign crates', 'Cart foreign crates'], soolai_bazaar: ['Sweep the gem row', 'Cart stone to the gem cutters'],
    }[state.at];
    const job = jobs[state.cart ? 1 : 0];
    const { workBonus } = CARTS[state.cart]!;

    const cards = WORKERS_LIST.filter((w) => hireBlock(state, w) !== 'stage_locked').map((w) => {
      const def = WORKER[w];
      const hired = state.workers.includes(w);
      const blk = hireBlock(state, w);
      const steady = def.dailyWage === 0;
      const label = blk === 'licence' ? `Needs ${def.minMaryada} Maryada` : `${steady ? 'Open' : 'Hire'} · −${def.hireCost}p`;
      return `
        <div class="ht-box" style="${hired ? 'background:#dff0df;' : ''}">
          <b>${esc(def.name)}</b>
          <div class="ht-sub">${steady ? `${esc(def.role)}.<br/><b>+${def.revMin}p every night</b>, and a kinder name.` : `Brings ${def.revMin}–${def.revMax}p a night.<br/><b>Wage ${def.dailyWage}p</b>, even on a slow day.`}</div>
          <div>${
            hired
              ? `<button class="ht-btn" data-act="fire-worker" data-worker="${w}">${steady ? 'Close the stall' : 'Let go'}</button>`
              : `<button class="ht-btn ht-btn-primary" data-act="hire-worker" data-worker="${w}" ${blk ? 'disabled' : ''}>${label}</button>`
          }</div>
        </div>
      `;
    }).join('');

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div class="ht-modal-title">${cards ? 'Work &amp; Hire' : 'Work'}</div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div class="ht-box" style="background:#fff6dc;">
            <div><button class="ht-btn ht-btn-good" data-act="do-work" ${state.watches < 1 ? 'disabled' : ''}>${job} · 1 watch · +${wage}p</button></div>
            <div class="ht-sub">Watches left <b>${state.watches}/${C.watches}</b> · Coin <b>${state.cash}p</b></div>
            ${workBonus ? `<div class="ht-sub">Your ${state.cart === 1 ? 'handcart' : 'ox-cart'} earns <b>${workBonus}p</b> of that.</div>` : ''}
          </div>
          ${cards ? `<div class="ht-grid-2">${cards}</div>` : ''}
          ${payrollCost(state) ? `<div class="ht-sub">Keep <b>${dailyCost(state) + payrollCost(state)}p</b> in hand, or unpaid workers leave: −10 Maryada.</div>` : ''}
        </div>
      </div>
    `;
  }

  private renderGuild(state: SimState): string {
    const limit = creditLimit(state);
    const next = CARTS[state.cart + 1];
    const eCost = endowCost(state);
    const deal = (k: NonNullable<SimState['board']>) =>
      `<b>${k.qty} ${GOOD_INFO[k.good].name}</b> to <b>${DISTRICT_INFO[k.to].name}</b> by Day ${k.byDay}: <b>${k.reward}p</b> and 5 Maryada.`;
    const box = (title: string, body: string) => `<div class="ht-box"><b>${title}</b>${body}</div>`;
    const boxes = [
      featureUnlocked(state, 'cart') && box('Carts', next
        ? `<div class="ht-sub">Carries ${next.cap} loads, +${next.workBonus}p hauling pay, ${next.gems} gems, ${next.horses} horse${next.horses > 1 ? 's' : ''}. Upkeep ${next.upkeep}p a day.</div>
           <button class="ht-btn ht-btn-primary" data-act="upgrade-cart" ${state.cash < next.price ? 'disabled' : ''}>Buy ${next.id === 'handcart' ? 'a handcart' : 'an ox-cart'} · −${next.price}p</button>`
        : '<div class="ht-sub">No one has a grander cart than yours.</div>'),
      featureUnlocked(state, 'endow') && box('Gifts', `<div class="ht-sub">A lamp, a tank, a shelter. Each gift costs double the last.</div>
           <button class="ht-btn ht-btn-primary" data-act="endow" ${state.cash < eCost ? 'disabled' : ''}>Give · −${eCost}p · +6 Maryada</button>`),
      featureUnlocked(state, 'contracts') && box('Contracts', state.contract
        ? `<div class="ht-sub">${deal(state.contract)}</div>
           ${state.contract.to === state.at && state.inv[state.contract.good] >= state.contract.qty ? '<button class="ht-btn ht-btn-good" data-act="deliver-contract">Deliver</button>' : ''}`
        : state.board
          ? `<div class="ht-sub">${deal(state.board)}</div><button class="ht-btn ht-btn-primary" data-act="accept-contract">Take it</button>`
          : '<div class="ht-sub">Nothing posted today.</div>'),
      featureUnlocked(state, 'credit') && box('Hundi loan', state.loan
        ? `<div class="ht-sub">You owe <b>${state.loan.owed}p</b> by <b>Day ${state.loan.dueDay}</b>.</div>
           <button class="ht-btn ht-btn-good" data-act="repay" ${state.cash < state.loan.owed ? 'disabled' : ''}>Repay ${state.loan.owed}p</button>`
        : `<div class="ht-sub">Grows 3% a night. Due in ${C.loanTerm} days.</div>
           <div class="ht-row">${[0.5, 1].map((k) => Math.floor(limit * k)).map((n) => `<button class="ht-btn" data-act="borrow" data-amt="${n}" ${n < 20 ? 'disabled' : ''}>Borrow ${n}p</button>`).join('')}</div>`),
    ].filter(Boolean).join('');

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Guild Hall</div>
              ${boxes ? `<div class="ht-sub">Coin <b>${state.cash}p</b> · Maryada <b>${state.maryada}</b></div>` : ''}
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          ${boxes ? `<div class="ht-grid-2">${boxes}</div>` : '<div>“Come back when you have a few good sales behind you.”</div>'}
        </div>
      </div>
    `;
  }

  private renderNpc(state: SimState, npcId: string): string {
    const profile = NPC_PROFILES[npcId] ?? NPC_PROFILES.gauramma_settiti!;
    const curEra = era(state.day);
    const greeting = profile.greetings[curEra - 1]!;
    const canSeat = profile.services.includes('seat') && seatOpen(state);
    const canVoyage = profile.services.includes('voyage') && voyageOpen(state);

    let endingHint = '';
    if (profile.services.includes('seat') && !canSeat && state.day >= C.eraII && state.day <= C.courtDay) {
      endingHint = `<div class="ht-sub"><b>Day 20, Pan Supari:</b> Worth ${netWorth(state)}/${C.seatWorth}p · Maryada ${state.maryada}/${C.seatMaryada} · Debt ${state.loan ? 'owed' : 'none'} · Heat ${state.heat}</div>`;
    }
    if (profile.services.includes('voyage') && !canVoyage && state.day > C.courtDay && state.day <= C.voyageTo) {
      endingHint = `<div class="ht-sub"><b>Days 21–25, Vitthala:</b> Worth ${netWorth(state)}/${C.voyageWorth}p · Maryada ${state.maryada}/${C.voyageMaryada} · Debt ${state.loan ? 'owed' : 'none'}</div>`;
    }

    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">${esc(profile.name)}</div>
              <div class="ht-sub">${esc(profile.title)}</div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div>${esc(greeting)}</div>
          <div class="ht-quote">${esc(state.stage < 2 ? `“${profile.quote}”` : profile.hint)}</div>
          ${endingHint}
          <div class="ht-row" style="justify-content:flex-end;">
            ${profile.services.includes('trade') ? `<button class="ht-btn ht-btn-primary" data-act="open-trade">Trade</button>` : ''}
            ${(profile.services.includes('guild') && this.guildOpen(state)) || (profile.services.includes('hundi') && featureUnlocked(state, 'credit')) ? `<button class="ht-btn" data-act="open-guild">Guild Hall</button>` : ''}
            ${canSeat ? `<button class="ht-btn ht-btn-good" data-act="accept-seat">★ Accept the eighth seat</button>` : ''}
            ${canVoyage ? `<button class="ht-btn ht-btn-good" data-act="accept-voyage">⛵ Sail to Italy</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  private renderGate(state: SimState, pe: PortalEvent): string {
    const gateName = (pe.portal.gate ?? 'Sunka').toUpperCase() + ' GATE';
    const toll = tollDue(state);
    const catchPct = Math.round(Math.min(0.8, 0.3 + 0.12 * state.heat) * 100);
    const destName = DISTRICT_INFO[pe.targetDistrict].name;

    return `
      <div class="ht-backdrop">
        <div class="ht-panel ht-modal" style="max-width:480px;">
          <div class="ht-modal-head">
            <div class="ht-modal-title">${esc(gateName)}</div>
          </div>
          <div>The guards want <b>${toll}p</b> to let you through to <b>${esc(destName)}</b>. You have <b>${state.cash}p</b>.</div>
          <div class="ht-sub">The night road is free, but <b>${catchPct}% of the time</b> you are caught: cargo gone, −20 Maryada, and a fine. If you cannot pay it, you are banished.</div>
          <div class="ht-row" style="justify-content:space-between;">
            <button class="ht-btn" data-act="inspect-gateway">About the gate</button>
            <div class="ht-row">
              <button class="ht-btn" data-act="gate-cancel">Turn Back</button>
              <button class="ht-btn ht-btn-danger" data-act="gate-night">Night road (${catchPct}% caught)</button>
              <button class="ht-btn ht-btn-primary" data-act="gate-pay" ${state.cash < toll ? 'disabled' : ''}>Pay ${toll}p</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderMap(state: SimState): string {
    const goal = nextGoal(state);
    const buttons = RING.map((d) => {
      const info = DISTRICT_INFO[d];
      const here = d === state.at;
      const distSteps = ringDistance(state.at, d);
      const gated = distSteps === 1 && isGated(state.at, d);
      const locked = districtBlock(state, d);
      const mem = this.memory[d];

      let btn = `<span class="ht-badge ht-badge-good">Here</span>`;
      if (!here) {
        if (locked) btn = `<span class="ht-sub">🔒 Closed</span>`;
        else if (distSteps === 1) {
          btn = `<button class="ht-btn ${gated ? 'ht-btn-danger' : 'ht-btn-primary'}" data-act="fast-travel" data-to="${d}" ${state.watches < 1 ? 'disabled' : ''}>
            ${gated ? 'Pay Toll & Go' : 'Go'} (1w)
          </button>`;
        } else {
          btn = `<span class="ht-sub">${distSteps} stops away</span>`;
        }
      }

      const ageText = mem ? (here ? 'Live' : `${state.day - mem.day}d ago`) : 'Unvisited';
      return `
        <div class="ht-panel ht-map-node ${here ? 'current' : ''}">
          <div class="ht-row" style="justify-content:space-between;">
            <b>${esc(info.name)}</b>
            <span class="ht-sub">${ageText}</span>
          </div>
          <div>${btn}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="ht-map-overlay">
        <div style="margin-top:86px;display:flex;justify-content:center;pointer-events:none;">
          <div class="ht-panel" style="padding:8px 12px;pointer-events:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;max-width:min(680px,94vw);">
            <div>
              <b>Pampapura</b>
              <div class="ht-sub">${goal ? `🔒 Next: <b>${LOCK_NAME[goal.lock]}</b> · ${progressText(goal)} · or Day ${goal.byDay}` : 'All quarters open. Toll gates guard Vitthala.'}</div>
            </div>
            <button class="ht-btn ht-btn-primary" data-act="close">Close [M/Esc]</button>
          </div>
        </div>
        <div class="ht-map-grid">${buttons}</div>
      </div>
    `;
  }

  private renderLedger(
    state: SimState,
    summary?: { day: number; costs: number; spoiled: Partial<Record<GoodId, number>>; payroll: WorkerReport[]; walkout: boolean; news?: string },
  ): string {
    const curEra = era(state.day);
    const path =
      state.day < C.eraII ? ''
      : state.day <= C.courtDay ? `<b>Day 20, Pan Supari:</b> the court seats its Council of Eight. Bring ${C.seatWorth}p worth, ${C.seatMaryada} Maryada, no debt, no Heat.`
      : state.day <= C.voyageTo ? `<b>Days 21–25, Vitthala:</b> a ship leaves for Italy. Bring ${C.voyageWorth}p worth, ${C.voyageMaryada} Maryada, no debt.`
      : '<b>Day 28, Talikota:</b> the war reaches the city.';
    const spoiledItems = summary
      ? Object.entries(summary.spoiled)
          .filter(([, n]) => (n ?? 0) > 0)
          .map(([g, n]) => `${n} ${GOOD_INFO[g as GoodId].name}`)
      : [];
    const payrollHtml =
      summary && summary.payroll.length > 0
        ? summary.payroll
            .map((p) => {
              const sign = p.net >= 0 ? '+' : '';
              const color = p.net >= 0 ? '#1d6f42' : 'var(--vermilion)';
              return `<div>${esc(WORKER[p.worker].name)}: <b style="color:${color};">${sign}${p.net}p</b></div>`;
            })
            .join('')
        : '';

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Ledger · Day ${state.day} of ${C.days}</div>
              <div class="ht-sub">${esc(ERA_INFO[curEra]!.name)} (${esc(ERA_INFO[curEra]!.years)})</div>
            </div>
            <button class="ht-btn ht-btn-primary" data-act="close">Continue [Esc]</button>
          </div>
          ${
            summary
              ? `<div class="ht-box" style="background:#fff6dc;">
                  <b>Last night</b>
                  ${payrollHtml}
                  ${summary.walkout ? '<div style="color:var(--vermilion);"><b>Your workers left unpaid.</b> −10 Maryada.</div>' : ''}
                  <div>Food and upkeep: <b>−${summary.costs}p</b></div>
                  ${spoiledItems.length ? `<div style="color:var(--vermilion);">Spoiled: <b>${esc(spoiledItems.join(', '))}</b></div>` : ''}
                  ${summary.news ? `<div style="margin-top:4px;"><b>Dawn crier:</b> ${esc(summary.news)}</div>` : ''}
                </div>`
              : ''
          }
          ${
            state.rumour
              ? `<div class="ht-box" style="border-color:var(--indigo);">
                  <b>Rumour for tomorrow (true 3 times in 4):</b>
                  <div>${esc(EVENT_TEXT[state.rumour.event]?.rumour ?? state.rumour.event)}</div>
                </div>`
              : ''
          }
          <div class="ht-grid-2">
            <div class="ht-box">
              <div>Coin <b>${state.cash}p</b> · Worth <b>${netWorth(state)}p</b></div>
              <div>Each night costs <b>${dailyCost(state)}p</b></div>
              ${featureUnlocked(state, 'map') ? `<div>Maryada <b>${state.maryada}</b> · Heat <b>${state.heat}</b></div>
              <div class="ht-sub">Maryada is your honour. Fair dealing and gifts raise it; broken promises lower it.</div>` : ''}
            </div>
            ${path ? `<div class="ht-box"><div class="ht-sub">${path}</div></div>` : ''}
          </div>
          ${featureUnlocked(state, 'hire') ? this.reflections(state) : ''}
          <div class="ht-row">
            ${(['music', 'sfx'] as const).map((bus) => `<button class="ht-btn" data-act="audio" data-bus="${bus}">${bus === 'music' ? 'Music' : 'Effects'} ${'▮'.repeat(this.audio.muted ? 0 : this.audio[bus]).padEnd(3, '▯')}</button>`).join('')}
            <button class="ht-btn" data-act="open-codex">Wonders ${this.discoveredWonders.size}/${WONDER_IDS.length}</button>
            <button class="ht-btn" data-act="toggle-handheld">Pocket Mode</button>
          </div>
        </div>
      </div>
    `;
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
    const catchPct = Math.round(Math.min(0.8, 0.45 + 0.12 * state.heat) * 100);
    return `
      <div class="ht-backdrop">
        <div class="ht-panel ht-modal" style="max-width:500px;">
          <div class="ht-modal-head">
            <div class="ht-modal-title" style="color:var(--vermilion);">Nothing Left</div>
          </div>
          <div>Your purse is empty and your goods are gone.</div>
          <div class="ht-box" style="background:#e5f2e5;">
            <div class="ht-sub">At ${C.recoverAt}p you can trade again, with your name intact.</div>
            <div><button class="ht-btn ht-btn-good" data-act="porter">Carry loads · +${C.porterWage}p</button></div>
          </div>
          <div class="ht-box" style="background:#f6ded8;">
            <div class="ht-sub">Quick coin, but <b>${catchPct}%</b> of the time you are caught and banished for good.</div>
            <div><button class="ht-btn ht-btn-danger" data-act="night-run">Smuggle by night · +${C.nightPay}p</button></div>
          </div>
        </div>
      </div>
    `;
  }

  private renderEnding(state: SimState): string {
    const id = state.ending ?? 'chandragiri';
    const info = ENDING_TEXT[id];
    const worth = netWorth(state);
    const body = id === 'chandragiri' && worth >= 1500 && info.richVariant ? info.richVariant : info.story;

    return `
      <div class="ht-backdrop">
        <div class="ht-panel ht-modal" style="max-width:620px;">
          <div class="ht-sub" style="font-weight:800;letter-spacing:0.1em;color:var(--vermilion);">${esc(info.badge)}</div>
          <div class="ht-modal-title" style="font-size:22px;">${esc(info.title)}</div>
          <div class="ht-sub" style="font-weight:700;">${esc(info.subtitle)}</div>
          <div style="line-height:1.5;">${esc(body)}</div>
          <div class="ht-box" style="background:#fff6dc;">
            <b>${esc(info.lesson)}</b>
          </div>
          <div class="ht-box">
            <div class="ht-sub">${esc(info.historyNote)}</div>
          </div>
          ${this.reflections(state)}
          <div class="ht-row">
            <span class="ht-badge">Day ${state.day}</span>
            <span class="ht-badge">Net Worth ${worth}p</span>
            <span class="ht-badge">Maryada ${state.maryada}</span>
            <span class="ht-badge">Seed #${this.lastSeed}</span>
          </div>
          ${this.shareFeedback ? `<div class="ht-sub" style="color:var(--verdigris);font-weight:700;">${esc(this.shareFeedback)}</div>` : ''}
          <div class="ht-row" style="justify-content:flex-end;">
            <button class="ht-btn" data-act="share-ending">Share Run Card</button>
            <button class="ht-btn ht-btn-primary" data-act="play-again">Play New Market</button>
          </div>
        </div>
      </div>
    `;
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
      case 'inspect-gateway':
        this.recordWonder('gateway_zigzag');
        this.setPanel({ kind: 'wonder', wonderId: 'gateway_zigzag' });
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
      case 'close':
      case 'close-backdrop':
        this.setPanel({ kind: 'none' });
        break;
      case 'buy':
      case 'sell': {
        const good = target.dataset.good as GoodId;
        const qty = Number(target.dataset.qty) || 1;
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
          this.shareFeedback = res === 'copied' ? 'Share card copied to clipboard!' : res === 'shared' ? 'Shared!' : 'Copy the URL with your seed to challenge a friend.';
          if (this.lastState) this.render(this.lastState, this.lastNearby);
        });
        break;
      }
    }
  }
}
