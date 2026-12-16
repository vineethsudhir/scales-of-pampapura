import { CARTS, C, GOOD, GOODS, MULT, RING, WORKER, WORKERS_LIST } from '../sim/data.ts';
import type { DistrictId, GoodId, WorkerId } from '../sim/data.ts';
import {
  buyBlock,
  buyPrice,
  creditLimit,
  creditUnlocked,
  dailyCost,
  endowCost,
  era,
  hireBlock,
  isGated,
  load,
  netWorth,
  payrollCost,
  ringDistance,
  seatOpen,
  sellPrice,
  tollDue,
  visibleGoods,
  voyageOpen,
  workWage,
} from '../sim/engine.ts';
import type { Command, InsightId, SimEvent, SimState, WorkerReport } from '../sim/engine.ts';
import type { NearbyInteractable, PortalEvent } from '../engine/player.ts';
import {
  DISTRICT_INFO,
  ENDING_TEXT,
  ERA_INFO,
  EVENT_TEXT,
  GOOD_INFO,
  INSIGHT_TEXT,
  NPC_PROFILES,
  REFUSAL_TEXT,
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
  | { kind: 'map'; diorama?: boolean }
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
  onToggleMute(): boolean;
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
  private insightQueue: InsightId[] = [];
  private muted = false;
  private visited = new Set<DistrictId>(['hampi_bazaar']);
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
    this.visited = new Set<DistrictId>([state.at]);
    this.memory = {};
    this.insightQueue = [];
    this.shareFeedback = '';
    this.recordDistrictPrices(state);
    this.pickBark(state.at);
  }

  recordWonder(id: string) {
    if (id in WONDERS && !this.discoveredWonders.has(id)) {
      this.discoveredWonders.add(id);
      this.toast(`Wonder Discovered: ${WONDERS[id]!.title} (${this.discoveredWonders.size}/${WONDER_IDS.length})`, 3400);
    }
  }

  getDiscoveredWonderCount(): number {
    return this.discoveredWonders.size;
  }

  recordDistrictPrices(state: SimState) {
    this.visited.add(state.at);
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
        this.toast(REFUSAL_TEXT[ev.reason] ?? ev.reason);
      } else if (ev.t === 'worked') {
        this.toast(`Honest Labour: earned +${ev.wage}p for 1 watch of your time!`);
      } else if (ev.t === 'hired') {
        const w = WORKER[ev.worker];
        this.toast(`Hired ${w.name} (${w.dailyWage}p fixed daily wage). Watch your cash buffer!`, 3600);
      } else if (ev.t === 'fired') {
        this.toast(`Dismissed ${WORKER[ev.worker].name} from payroll.`);
      } else if (ev.t === 'stageUp') {
        if (ev.stage === 1) {
          this.toast('★ UNLOCKED: Local City Roads & Hiring NPC Workers! Open the Simple Map [M] to explore!', 4500);
        } else if (ev.stage === 2) {
          this.toast('★ MASTER TRADER UNLOCKED: Hundi Credit & Vitthala International Bazaar (across Sunka Toll Gates) are now open!', 4800);
        }
      } else if (ev.t === 'traded') {
        const g = GOOD_INFO[ev.good].name;
        if (ev.side === 'buy') this.toast(`Bought ${ev.qty} ${g} for ${ev.total}p`);
        else {
          const sign = ev.profit >= 0 ? '+' : '';
          this.toast(`Sold ${ev.qty} ${g} for ${ev.total}p (${sign}${ev.profit}p profit)`);
        }
      } else if (ev.t === 'moved') {
        this.pickBark(ev.to);
        this.toast(ev.toll > 0 ? `Entered ${DISTRICT_INFO[ev.to].name} (Sunka toll: ${ev.toll}p)` : `Entered ${DISTRICT_INFO[ev.to].name}`);
      } else if (ev.t === 'caught') {
        this.toast(`CAUGHT ON THE NIGHT ROAD! Cargo seized, fine ${ev.fine}p, -20 Maryada!`, 4200);
      } else if (ev.t === 'defaulted') {
        this.toast('HUNDI DEFAULT! Stock liquidated, -25 Maryada!', 4200);
      } else if (ev.t === 'insight') {
        this.insightQueue.push(ev.id);
        this.toast(`Ledger Insight Unlocked: ${INSIGHT_TEXT[ev.id].title}!`, 3800);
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
        if (ev.what === 'borrowed') this.toast('Hundi credit issued! Repay within 5 days.');
        else if (ev.what === 'repaid') this.toast('Hundi settled in full!');
        else if (ev.what === 'endowed') this.toast('Civic endowment recorded (+6 Maryada)!');
        else if (ev.what === 'contract') this.toast('Guild contract accepted!');
        else if (ev.what === 'delivered') this.toast('Guild contract delivered (+5 Maryada)!');
        else if (ev.what === 'handcart' || ev.what === 'oxcart') this.toast(`Upgraded to ${ev.what.toUpperCase()}!`);
        else if (ev.what === 'porter') this.toast(`Earned ${C.porterWage}p carrying loads at the bazaar.`);
        else if (ev.what === 'nightRun') this.toast(`Slipped past the wall with ${C.nightPay}p (+2 Heat).`);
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
        parts.push(this.renderWonder(this.panel.wonderId));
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
          <div class="ht-sub" style="letter-spacing:0.12em;font-weight:800;">A VIJAYANAGARA MARKET TALE · PAMPAPURA 1505–1565</div>
          <h1>SCALES OF PAMPAPURA</h1>
          <div class="ht-sub" style="margin-top:4px;">Start from nothing in Hampi Bazaar. Learn labour, trade, hiring and credit, and decide what the empire will remember you for.</div>
        </div>
        <div class="ht-panel ht-title-card">
          <div class="ht-row" style="justify-content:center;">
            ${hasSave ? `<button class="ht-btn ht-btn-primary" data-act="continue">Continue Saved Run</button>` : ''}
            <button class="ht-btn ${hasSave ? '' : 'ht-btn-primary'}" data-act="start-new">Start New Run</button>
          </div>
          <div class="ht-row" style="justify-content:center;">
            <label class="ht-sub" for="ht-seed">Market Seed:</label>
            <input id="ht-seed" class="ht-input" type="number" value="${seed}" min="1" max="99999999" />
            <button class="ht-btn" data-act="daily-seed">Today’s Seed</button>
          </div>
          <div class="ht-sub">WASD / Arrows or Drag to walk · <b>E / Space</b> interact · <b>M</b> Valley Map · <b>L</b> Ledger · <b>N</b> End Day</div>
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

    let goalBadge = '';
    if (state.day >= 8 && state.day <= C.courtDay) {
      goalBadge = `<span class="ht-badge ht-badge-goal">Day 20 Seat: ${worth}/${C.seatWorth}p · Maryada ${state.maryada}/${C.seatMaryada}</span>`;
    } else if (state.day >= C.voyageFrom && state.day <= C.voyageTo) {
      goalBadge = `<span class="ht-badge ht-badge-goal">Vitthala Ship (Days 21–25): ${worth}/${C.voyageWorth}p · M ${state.maryada}/${C.voyageMaryada}</span>`;
    } else if (state.day > C.voyageTo) {
      goalBadge = `<span class="ht-badge ht-badge-warn">Talikota Looms · Day ${state.day}/${C.days}</span>`;
    }

    const loanBadge = state.loan
      ? `<span class="ht-badge ht-badge-warn">Hundi ${state.loan.owed}p · due Day ${state.loan.dueDay}</span>`
      : '';
    const heatBadge = state.heat > 0 ? `<span class="ht-badge ht-badge-warn">Heat ${state.heat}</span>` : '';
    const contractBadge = state.contract
      ? `<span class="ht-badge ht-badge-good">Contract: ${state.contract.qty} ${GOOD_INFO[state.contract.good].name} → ${DISTRICT_INFO[state.contract.to].name} (by D${state.contract.byDay})</span>`
      : '';
    const workerBadge = state.workers.length > 0
      ? `<span class="ht-badge">Staff ${state.workers.length} (${payrollCost(state)}p/d)</span>`
      : '';

    let guideStrip = '';
    if (state.stage === 0) {
      const wDone = state.workedCount >= 1;
      const bDone = state.boughtCount >= 1;
      guideStrip = `<div class="ht-panel" style="padding:5px 10px;background:#fff6dc;font-size:12px;pointer-events:auto;">
        <b>Learn the Basics (Hampi Bazaar Only):</b>
        ${wDone ? '✅' : '①'} <button class="ht-btn" style="min-height:24px;padding:2px 7px;" data-act="open-work">Work 1 Watch (+${workWage(state)}p)</button>
        · ${bDone ? '✅' : '②'} <button class="ht-btn" style="min-height:24px;padding:2px 7px;" data-act="open-trade">Buy Starter Cargo</button>
        → <i>Unlocks City Roads &amp; Hiring!</i>
      </div>`;
    } else if (state.stage === 1) {
      const arbDone = state.insights.includes('spatial_arbitrage');
      guideStrip = `<div class="ht-panel" style="padding:5px 10px;background:#fff6dc;font-size:12px;pointer-events:auto;">
        <b>Step 2 (Local Bazaars):</b>
        ${arbDone ? '✅' : '①'} Buy pepper in Hampi, sell it in <b>Krishna Bazaar</b> (road south)
        · ② Try <button class="ht-btn" style="min-height:24px;padding:2px 7px;" data-act="open-work">Hiring a Worker</button>
        → <i>Unlocks Hundi Credit &amp; Vitthala International Bazaar!</i>
      </div>`;
    }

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
            ${workerBadge}
            ${goalBadge}
            ${contractBadge}
          </div>
        </div>
        <div class="ht-panel ht-hud-card" style="align-items:flex-end;text-align:right;">
          <div class="ht-row" style="justify-content:flex-end;">
            <span class="ht-title-tag" title="Liquid cash">${state.cash}p</span>
            <span class="ht-badge">Worth ${worth}p</span>
          </div>
          <div class="ht-row" style="justify-content:flex-end;">
            <span class="ht-sub">Maryada (Honour) <b>${state.maryada}</b></span>
            <span class="ht-sub">${cart.id.toUpperCase()} <b>${curLoad}/${cart.cap}</b></span>
          </div>
          ${state.rumour ? `<div class="ht-sub" style="color:var(--indigo);font-weight:700;">Whisper: ${esc(EVENT_TEXT[state.rumour.event]?.title ?? state.rumour.event)}</div>` : ''}
        </div>
      </div>
      ${
        showBottom
          ? `<div class="ht-hud-bottom">
              ${guideStrip}
              ${nearby ? `<button class="ht-prompt" data-act="interact">[E] ${esc(this.promptText(nearby))}</button>` : ''}
              ${this.barkText && state.stage > 0 ? `<div class="ht-bark">${esc(this.barkText)}</div>` : ''}
              <div class="ht-actionbar">
                <button class="ht-btn ht-btn-primary" data-act="open-trade">Bazaar</button>
                <button class="ht-btn ht-btn-good" data-act="open-work">Work &amp; Hire</button>
                <button class="ht-btn" data-act="open-map">Simple Map [M]</button>
                <button class="ht-btn" data-act="open-codex">Wonders (${this.discoveredWonders.size}/${WONDER_IDS.length})</button>
                <button class="ht-btn" data-act="open-ledger">Ledger [L]</button>
                <button class="ht-btn" data-act="end-day">End Day [N]</button>
                <button class="ht-btn" data-act="toggle-handheld">Pocket Mode</button>
                <button class="ht-btn" data-act="toggle-mute">${this.muted ? 'Sound: Off' : 'Sound: On'}</button>
              </div>
            </div>`
          : ''
      }
    `;
  }

  private promptText(nearby: NearbyInteractable): string {
    if (nearby.kind === 'npc' && nearby.place?.id && NPC_PROFILES[nearby.place.id]) {
      return `Talk to ${NPC_PROFILES[nearby.place.id]!.name}`;
    }
    if (nearby.kind === 'wonder' && nearby.wonderId && WONDERS[nearby.wonderId]) {
      return `Inspect ${WONDERS[nearby.wonderId]!.title}`;
    }
    if (nearby.kind === 'guild') return 'Enter Ayyavole Guild Hall';
    if (nearby.kind === 'stall') return `Trade at ${nearby.label}`;
    return `Approach ${nearby.label}`;
  }

  private renderWonder(wonderId: string): string {
    const w = WONDERS[wonderId] ?? WONDERS.gopuram_virupaksha!;
    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          <div class="ht-modal-head">
            <div>
              <div class="ht-sub" style="font-weight:800;color:var(--verdigris);">${esc(w.asiNumber)} · ${esc(w.category)}</div>
              <div class="ht-modal-title">${esc(w.title)}</div>
              <div class="ht-sub">${esc(w.eraNote)}</div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div><b>Architectural & Engineering Marvel:</b> ${esc(w.greatness)}</div>
          <div><b>City Planning & Amenities:</b> ${esc(w.cityPlanning)}</div>
          <div class="ht-quote"><b>Cultural Fusion:</b> ${esc(w.culturalConnections)}</div>
          <div class="ht-row" style="justify-content:space-between;">
            <span class="ht-sub">Wonders Catalogued: <b>${this.discoveredWonders.size}/${WONDER_IDS.length}</b></span>
            <div class="ht-row">
              <button class="ht-btn" data-act="open-codex">All Wonders Codex</button>
              <button class="ht-btn ht-btn-primary" data-act="close">Continue</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderCodex(): string {
    const cards = WONDER_IDS.map((id) => {
      const w = WONDERS[id]!;
      const seen = this.discoveredWonders.has(id);
      return `
        <div class="ht-box" style="${seen ? 'background:#fff6dc;' : 'opacity:0.88;'}">
          <div class="ht-row" style="justify-content:space-between;">
            <b>${seen ? '★ ' : ''}${esc(w.title)}</b>
            <span class="ht-badge ${seen ? 'ht-badge-good' : ''}">${esc(w.category)}</span>
          </div>
          <div class="ht-sub">${esc(w.asiNumber)} · ${esc(w.eraNote)}</div>
          <div style="font-size:12px;">${esc(w.greatness)}</div>
          <div class="ht-sub"><b>City Planning:</b> ${esc(w.cityPlanning)}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Vijayanagara Wonders & City Planning (${this.discoveredWonders.size}/${WONDER_IDS.length})</div>
              <div class="ht-sub">Walk up to monuments with turquoise markers and press [E] / [A] to inspect their engineering & cultural fusion.</div>
            </div>
            <button class="ht-btn ht-btn-primary" data-act="close">Close [Esc]</button>
          </div>
          ${cards}
        </div>
      </div>
    `;
  }

  private renderTrade(state: SimState): string {
    const distIdx = RING.indexOf(state.at);
    const dist = DISTRICT_INFO[state.at];
    const cart = CARTS[state.cart]!;
    const goodsToShow = visibleGoods(state);

    const rows = goodsToShow.map((g) => {
      const bp = buyPrice(state, g);
      const sp = sellPrice(state, g);
      const structural = Math.round(GOOD[g].base * MULT[g][distIdx]!);
      const rel = bp / GOOD[g].base;
      const cls = rel <= 0.88 ? 'ht-price-low' : rel >= 1.15 ? 'ht-price-high' : '';
      const arrow = rel <= 0.88 ? '▼ Cheap' : rel >= 1.15 ? '▲ Dear' : '• Fair';
      const held = state.inv[g];
      const avg = held > 0 ? `${Math.round(state.avgCost[g])}p` : '—';
      const block = buyBlock(state, g);
      const lockNote =
        block === 'vitthala_only'
          ? 'Buy in Vitthala (Toll Gate)'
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
            ${bp}p<br/><span class="ht-sub">${arrow} (norm ${structural}p)</span>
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

    const zoneBadge =
      state.at === 'vitthala_bazaar'
        ? '<span class="ht-badge ht-badge-goal">★ INTERNATIONAL EXCHANGE · Foreign Merchants (Toll Zone)</span>'
        : '<span class="ht-badge">LOCAL INTERNAL BAZAAR · Domestic Traders Only</span>';

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">${esc(dist.name)} — Bazaar Exchange</div>
              <div class="ht-row" style="margin-top:3px;">${zoneBadge}</div>
              <div class="ht-sub" style="margin-top:2px;">Prices move as you buy and sell. Cash: <b>${state.cash}p</b> · Load: <b>${load(state)}/${cart.cap}</b></div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          ${
            canDeliver
              ? `<div class="ht-box" style="background:#dff0df;">
                  <b>Guild Contract Ready to Deliver!</b>
                  <span>Deliver ${state.contract!.qty} ${GOOD_INFO[state.contract!.good].name} here for <b>${state.contract!.reward}p</b> and <b>+5 Maryada</b>.</span>
                  <div><button class="ht-btn ht-btn-good" data-act="deliver-contract">Deliver Contract</button></div>
                </div>`
              : ''
          }
          <table class="ht-table">
            <thead>
              <tr><th>Commodity</th><th>Buy</th><th>Sell</th><th>Held</th><th>Buy</th><th>Sell</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="ht-row" style="justify-content:space-between;">
            <span class="ht-sub">Tip: Buying drives local prices up; dumping bulk drives them down.</span>
            <button class="ht-btn" data-act="open-guild">Guild & Hundi</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderWorkHire(state: SimState): string {
    const wage = workWage(state);
    const distName = DISTRICT_INFO[state.at].name;
    const jobTitle =
      state.at === 'hampi_bazaar' ? 'Haul Spice Sacks at Hampi Bazaar'
      : state.at === 'krishna_bazaar' ? 'Tend Irrigation Sluices & Paddy Carts'
      : state.at === 'pan_supari' ? 'Carry Timber & Festival Banners'
      : state.at === 'vitthala_bazaar' ? 'Unload Foreign Crates at the Ferry'
      : 'Assist Local Bazaar Merchants';

    const workerCards = WORKERS_LIST.map((wId) => {
      const def = WORKER[wId];
      const hired = state.workers.includes(wId);
      const blk = hireBlock(state, wId);
      const lockText =
        blk === 'stage_locked'
          ? def.minStage === 1 ? 'Unlocks after Hampi Bazaar basics (Stage 1)' : 'Unlocks at Master Trader (Stage 2)'
          : blk === 'licence'
            ? `Needs ${def.minMaryada} Maryada`
            : blk === 'cash'
              ? `Need ${def.hireCost}p upfront`
              : '';

      return `
        <div class="ht-box" style="${hired ? 'background:#dff0df;' : ''}">
          <div class="ht-row" style="justify-content:space-between;">
            <b>${esc(def.name)}</b>
            ${hired ? '<span class="ht-badge ht-badge-good">EMPLOYED</span>' : `<span class="ht-badge">Hire: ${def.hireCost}p</span>`}
          </div>
          <div class="ht-sub">${esc(def.role)}</div>
          <div style="font-size:12px;">
            <b>Fixed Wage:</b> <span style="color:var(--vermilion);">-${def.dailyWage}p/day</span> ·
            <b>Daily Revenue:</b> ${def.revMin}–${def.revMax}p
          </div>
          <div class="ht-sub">Risk: You MUST pay ${def.dailyWage}p every night even if they only bring in ${def.revMin}p!</div>
          <div style="margin-top:4px;">
            ${
              hired
                ? `<button class="ht-btn ht-btn-danger" data-act="fire-worker" data-worker="${wId}">Dismiss Worker</button>`
                : `<button class="ht-btn ht-btn-primary" data-act="hire-worker" data-worker="${wId}" ${blk ? 'disabled' : ''}>${lockText || `Hire (${def.hireCost}p)`}</button>`
            }
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Labour &amp; Hiring — ${esc(distName)}</div>
              <div class="ht-sub">Trade your own time for safe wages, or hire NPC workers and take on employer risk.</div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div class="ht-box" style="background:#fff6dc;">
            <b>Your Own Labour (Trade Time for Money)</b>
            <div>${esc(jobTitle)}: spend <b>1 Watch</b> to earn <b>+${wage} panam</b> with zero market risk.</div>
            <div class="ht-sub">Watches left today: <b>${state.watches}/${C.watches}</b> · Cash: <b>${state.cash}p</b></div>
            <div><button class="ht-btn ht-btn-good" data-act="do-work" ${state.watches < 1 ? 'disabled' : ''}>Work 1 Watch (+${wage}p)</button></div>
          </div>
          <div>
            <b>Hire NPC Workers (${state.workers.length}/3 employed · Fixed Payroll: ${payrollCost(state)}p/day)</b>
            <div class="ht-sub">Hired workers settle automatically each night. After a slow day, hold at least <b>${dailyCost(state) + payrollCost(state)}p</b> (tomorrow’s wages + living) or they walk out: −10 Maryada.</div>
          </div>
          <div class="ht-grid-2">${workerCards}</div>
        </div>
      </div>
    `;
  }

  private renderGuild(state: SimState): string {
    const limit = creditLimit(state);
    const unlocked = creditUnlocked(state);
    const nextCart = CARTS[state.cart + 1];
    const eCost = endowCost(state);
    const curCart = CARTS[state.cart]!;

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Ayyavole Guild Hall &amp; Hundi House</div>
              <div class="ht-sub">Cash: <b>${state.cash}p</b> · Maryada: <b>${state.maryada}</b> · Defaults: ${state.defaults}/2</div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div class="ht-grid-2">
            <div class="ht-box">
              <b>Hundi Credit (3%/day, 5-day term)</b>
              ${
                !unlocked
                  ? `<div class="ht-sub" style="color:var(--vermilion);font-weight:700;">LOCKED — Learn local trade &amp; wages first!</div>
                     <div class="ht-sub">Earn a profit across local bazaars and reach Stage 2 to unlock Hundi borrowing safely.</div>`
                  : state.loan
                    ? `<div class="ht-sub">Active Hundi: <b>${state.loan.owed}p</b> owed (principal ${state.loan.principal}p), due <b>Day ${state.loan.dueDay}</b>. Interest paid earns trust: +1 Maryada per ${C.trustPer}p, up to +6.</div>
                       <button class="ht-btn ht-btn-good" data-act="repay" ${state.cash < state.loan.owed ? 'disabled' : ''}>Repay ${state.loan.owed}p</button>`
                    : `<div class="ht-sub">Credit limit based on Net Worth &amp; Maryada: <b>${limit}p</b>.</div>
                       <div class="ht-row">
                         <button class="ht-btn" data-act="borrow" data-amt="${Math.floor(limit * 0.5)}" ${limit < 40 ? 'disabled' : ''}>Borrow 50% (${Math.floor(limit * 0.5)}p)</button>
                         <button class="ht-btn ht-btn-primary" data-act="borrow" data-amt="${limit}" ${limit < 20 ? 'disabled' : ''}>Borrow Max (${limit}p)</button>
                       </div>`
              }
            </div>
            <div class="ht-box">
              <b>Transport & Carts</b>
              <div class="ht-sub">Current: <b>${curCart.id.toUpperCase()}</b> (Load ${curCart.cap}, Gems ${curCart.gems}, Horses ${curCart.horses}, Upkeep ${curCart.upkeep}p/day).</div>
              ${
                nextCart
                  ? `<div class="ht-sub">Next: <b>${nextCart.id.toUpperCase()}</b> — Load ${nextCart.cap}, Gems ${nextCart.gems}, Horses ${nextCart.horses} (${nextCart.price}p).</div>
                     <button class="ht-btn ht-btn-primary" data-act="upgrade-cart" ${state.cash < nextCart.price ? 'disabled' : ''}>Buy ${nextCart.id.toUpperCase()} (${nextCart.price}p)</button>`
                  : `<div class="ht-sub">You already command Pampapura’s grandest Ox-Cart!</div>`
              }
            </div>
            <div class="ht-box">
              <b>Guild Contract Board</b>
              ${
                state.contract
                  ? `<div class="ht-sub">Active: Deliver <b>${state.contract.qty} ${GOOD_INFO[state.contract.good].name}</b> to <b>${DISTRICT_INFO[state.contract.to].name}</b> by Day ${state.contract.byDay} for <b>${state.contract.reward}p + 5 Maryada</b>.</div>
                     ${
                       state.contract.to === state.at && state.inv[state.contract.good] >= state.contract.qty
                         ? `<button class="ht-btn ht-btn-good" data-act="deliver-contract">Deliver Now</button>`
                         : `<div class="ht-sub">Bring cargo to ${DISTRICT_INFO[state.contract.to].name} to deliver.</div>`
                     }`
                  : state.board
                    ? `<div class="ht-sub">Offer: Deliver <b>${state.board.qty} ${GOOD_INFO[state.board.good].name}</b> to <b>${DISTRICT_INFO[state.board.to].name}</b> by Day ${state.board.byDay} for <b>${state.board.reward}p + 5 Maryada</b>.</div>
                       <button class="ht-btn ht-btn-primary" data-act="accept-contract">Accept Contract</button>`
                    : `<div class="ht-sub">No new contracts posted today.</div>`
              }
            </div>
            <div class="ht-box">
              <b>Civic Endowment (Seva & Maryada)</b>
              <div class="ht-sub">Fund a granite water tank, temple lamp, or pillared shelter. Earns <b>+6 Maryada</b> (cost doubles each gift).</div>
              <button class="ht-btn ht-btn-primary" data-act="endow" ${state.cash < eCost ? 'disabled' : ''}>Endow Tank / Temple (${eCost}p)</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderNpc(state: SimState, npcId: string): string {
    const profile = NPC_PROFILES[npcId] ?? NPC_PROFILES.gauramma_settiti!;
    const curEra = era(state.day);
    const greeting = profile.greetings[curEra] ?? profile.greetings[1]!;
    const canSeat = profile.services.includes('seat') && seatOpen(state);
    const canVoyage = profile.services.includes('voyage') && voyageOpen(state);

    let endingHint = '';
    if (profile.services.includes('seat') && !canSeat && state.day <= C.courtDay) {
      endingHint = `<div class="ht-sub"><b>Council of Eight (Day 20 at Pan Supari):</b> Worth ${netWorth(state)}/${C.seatWorth}p · Maryada ${state.maryada}/${C.seatMaryada} · Debt ${state.loan ? 'Owed' : 'Clear'} · Heat ${state.heat}/0</div>`;
    }
    if (profile.services.includes('voyage') && !canVoyage && state.day <= C.voyageTo) {
      endingHint = `<div class="ht-sub"><b>Voyage to Italy (Days 21–25 at Vitthala):</b> Worth ${netWorth(state)}/${C.voyageWorth}p · Maryada ${state.maryada}/${C.voyageMaryada} · Debt ${state.loan ? 'Owed' : 'Clear'}</div>`;
    }

    return `
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">${esc(profile.name)}</div>
              <div class="ht-sub">${esc(profile.title)} · ${esc(profile.culture)}</div>
            </div>
            <button class="ht-btn" data-act="close">Close [Esc]</button>
          </div>
          <div>${esc(greeting)}</div>
          <div class="ht-quote">“${esc(profile.quote)}”</div>
          <div class="ht-sub"><b>Market Tip:</b> ${esc(profile.hint)}</div>
          ${endingHint}
          <div class="ht-row" style="justify-content:flex-end;">
            ${profile.services.includes('trade') ? `<button class="ht-btn ht-btn-primary" data-act="open-trade">Trade Here</button>` : ''}
            ${profile.services.includes('guild') || profile.services.includes('hundi') ? `<button class="ht-btn" data-act="open-guild">Guild & Hundi</button>` : ''}
            ${canSeat ? `<button class="ht-btn ht-btn-good" data-act="accept-seat">★ Accept the Eighth Seat (Ending 4)</button>` : ''}
            ${canVoyage ? `<button class="ht-btn ht-btn-good" data-act="accept-voyage">⛵ Sail to Italy with Messer Lorenzo (Ending 3)</button>` : ''}
            <button class="ht-btn" data-act="close">Farewell</button>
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
            <div class="ht-modal-title">${esc(gateName)} — Sunka Customs</div>
            <button class="ht-btn" data-act="gate-cancel">Turn Back</button>
          </div>
          <div>Guards halt your passage toward <b>${esc(destName)}</b> inside the zigzag granite walls.</div>
          <div class="ht-box">
            <div><b>Legal Sunka Toll:</b> ${toll} panam (4p base + 4.5% cargo, discounted up to 40% by your ${state.maryada} Maryada).</div>
            <div class="ht-sub">Costs 1 watch. Cash on hand: <b>${state.cash}p</b>.</div>
          </div>
          <div class="ht-box" style="background:#f6ded8;">
            <div><b>Illegal Night Road:</b> 0 panam — but <b>${catchPct}% capture risk</b> (current Heat: ${state.heat}).</div>
            <div class="ht-sub">If caught: all cargo seized, -20 Maryada, fine of 50% cargo value (min 60p). Cannot pay = <b>Banishment (Ending 1)</b>!</div>
          </div>
          <div class="ht-row" style="justify-content:space-between;">
            <button class="ht-btn" data-act="inspect-gateway">Gateway Engineering</button>
            <div class="ht-row">
              <button class="ht-btn" data-act="gate-cancel">Turn Back</button>
              <button class="ht-btn ht-btn-danger" data-act="gate-night">Risk Night Road (${catchPct}%)</button>
              <button class="ht-btn ht-btn-primary" data-act="gate-pay" ${state.cash < toll ? 'disabled' : ''}>Pay ${toll}p Toll</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderMap(state: SimState): string {
    const diorama = this.panel.kind === 'map' && Boolean(this.panel.diorama);

    // Simple visual ring schematic positions inside a clean 520x280 SVG
    const nodes: { id: DistrictId; x: number; y: number; short: string; tag: string }[] = [
      { id: 'hampi_bazaar',    x: 95,  y: 72,  short: 'Hampi Bazaar',    tag: 'Cheap Pepper' },
      { id: 'soolai_bazaar',   x: 260, y: 66,  short: 'Soolai Bazaar',   tag: 'Cheap Gems' },
      { id: 'vitthala_bazaar', x: 425, y: 72,  short: 'Vitthala (Intl)', tag: 'Imports & Exports' },
      { id: 'krishna_bazaar',  x: 95,  y: 192, short: 'Krishna Bazaar',  tag: 'Betel & Cloth' },
      { id: 'pan_supari',      x: 260, y: 215, short: 'Royal Centre',    tag: 'High Demand' },
      { id: 'moorish_quarter', x: 425, y: 192, short: 'Moorish Quarter', tag: 'Local Cavalry' },
    ];

    const simpleSvg = `
      <svg viewBox="0 0 520 265" style="width:100%;max-height:245px;background:#e6cfa0;border:2px solid var(--border);display:block;">
        <!-- Tungabhadra River along North edge -->
        <path d="M0,22 Q130,8 260,20 T520,16 L520,0 L0,0 Z" fill="#2d7f9d" />
        <text x="260" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="#fff4dc">TUNGABHADRA RIVER (NORTH)</text>
        <!-- Matanga Hill center -->
        <ellipse cx="260" cy="140" rx="56" ry="32" fill="#a35d3a" stroke="#3a2419" stroke-width="2" />
        <text x="260" y="143" text-anchor="middle" font-size="10" font-weight="800" fill="#fff4dc">MATANGA HILL</text>
        <!-- Ring Roads -->
        <line x1="95" y1="72" x2="260" y2="66" stroke="#7a5236" stroke-width="4" />
        <line x1="95" y1="72" x2="95" y2="192" stroke="#7a5236" stroke-width="4" />
        <line x1="95" y1="192" x2="260" y2="215" stroke="#7a5236" stroke-width="4" />
        <line x1="260" y1="215" x2="425" y2="192" stroke="#7a5236" stroke-width="4" />
        <!-- Sunka Toll Roads into Vitthala -->
        <line x1="260" y1="66" x2="425" y2="72" stroke="#c93b26" stroke-width="5" stroke-dasharray="7 4" />
        <line x1="425" y1="192" x2="425" y2="72" stroke="#c93b26" stroke-width="5" stroke-dasharray="7 4" />
        <rect x="318" y="54" width="52" height="16" fill="#c93b26" stroke="#241711" />
        <text x="344" y="65" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">TOLL GATE</text>
        <rect x="394" y="124" width="62" height="16" fill="#c93b26" stroke="#241711" />
        <text x="425" y="135" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">TOLL GATE</text>
        <!-- District Nodes -->
        ${nodes.map((n) => {
          const here = state.at === n.id;
          const locked = (state.stage === 0 && n.id !== 'hampi_bazaar') || (state.stage < 2 && n.id === 'vitthala_bazaar');
          const fill = here ? '#f5c542' : locked ? '#cfc2a9' : n.id === 'vitthala_bazaar' ? '#dce7f7' : '#f7ecd2';
          const stroke = here ? '#c93b26' : '#3a2419';
          return `
            <g>
              <rect x="${n.x - 66}" y="${n.y - 24}" width="132" height="48" fill="${fill}" stroke="${stroke}" stroke-width="${here ? 3.5 : 2}" />
              <text x="${n.x}" y="${n.y - 5}" text-anchor="middle" font-size="11" font-weight="800" fill="#241711">${here ? '★ ' : locked ? '🔒 ' : ''}${n.short}</text>
              <text x="${n.x}" y="${n.y + 12}" text-anchor="middle" font-size="9" fill="#593f30">${here ? 'YOU ARE HERE' : locked ? 'Locked (Learn First)' : n.tag}</text>
            </g>
          `;
        }).join('')}
      </svg>
    `;

    const buttons = RING.map((d) => {
      const info = DISTRICT_INFO[d];
      const here = d === state.at;
      const distSteps = ringDistance(state.at, d);
      const gated = distSteps === 1 && isGated(state.at, d);
      const locked = (state.stage === 0 && d !== 'hampi_bazaar') || (state.stage < 2 && d === 'vitthala_bazaar');
      const mem = this.memory[d];

      let btn = `<span class="ht-badge ht-badge-good">Here</span>`;
      if (!here) {
        if (locked) btn = `<span class="ht-sub">🔒 Locked</span>`;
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
            <b>${esc(info.name.replace(' (Local)', ''))}</b>
            <span class="ht-sub">${ageText}</span>
          </div>
          <div>${btn}</div>
        </div>
      `;
    }).join('');

    if (diorama) {
      return `
        <div class="ht-map-overlay">
          <div style="margin-top:86px;display:flex;justify-content:center;pointer-events:none;">
            <div class="ht-panel" style="padding:6px 12px;pointer-events:auto;">
              <b>3D ASI Museum Valley Model (North-Up)</b>
              <button class="ht-btn ht-btn-primary" style="margin-left:8px;" data-act="toggle-map-mode">Simple Map</button>
              <button class="ht-btn" style="margin-left:6px;" data-act="close">Close [M/Esc]</button>
            </div>
          </div>
          <div class="ht-map-grid">${buttons}</div>
        </div>
      `;
    }

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Simple Map of Pampapura</div>
              <div class="ht-sub">Local Bazaars connect freely · Red dashed Toll Gates seal Vitthala International Bazaar.</div>
            </div>
            <div class="ht-row">
              <button class="ht-btn" data-act="toggle-map-mode">3D Museum Table</button>
              <button class="ht-btn ht-btn-primary" data-act="close">Close [M/Esc]</button>
            </div>
          </div>
          ${simpleSvg}
          <div class="ht-map-grid" style="margin:0;max-width:none;">${buttons}</div>
        </div>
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
      : state.day <= C.courtDay ? '<b>Day 20 · Council of Eight (Pan Supari):</b> 4,000p worth, 50 Maryada, no debt, no Heat.'
      : state.day <= C.voyageTo ? '<b>Days 21–25 · Voyage to Italy (Vitthala):</b> 1,500p worth, 30 Maryada, no debt.'
      : '<b>Day 28 · Talikota:</b> the war reaches the city. Put your books in order.';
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
              return `<div>${esc(WORKER[p.worker].name)}: rev ${p.revenue}p − wage ${p.wage}p = <b style="color:${color};">${sign}${p.net}p</b></div>`;
            })
            .join('')
        : '';

    const insightsHtml =
      state.insights.length === 0
        ? '<div class="ht-sub">Trade, borrow, and navigate tolls to unlock Free-Market Capitalism Ledger Insights!</div>'
        : state.insights
            .map((id) => {
              const info = INSIGHT_TEXT[id];
              return `<div class="ht-box">
                <b>★ ${esc(info.title)}</b>
                <div>${esc(info.lesson)}</div>
                <div class="ht-sub">${esc(info.modern)}</div>
              </div>`;
            })
            .join('');

    return `
      <div class="ht-backdrop" data-act="close-backdrop">
        <div class="ht-panel ht-modal">
          <div class="ht-modal-head">
            <div>
              <div class="ht-modal-title">Merchant’s Ledger — Day ${state.day} of ${C.days}</div>
              <div class="ht-sub">${esc(ERA_INFO[curEra]!.name)} (${esc(ERA_INFO[curEra]!.years)})</div>
            </div>
            <button class="ht-btn ht-btn-primary" data-act="close">Continue [Esc]</button>
          </div>
          ${
            summary
              ? `<div class="ht-box" style="background:#fff6dc;">
                  <b>Overnight Settlement (End of Day ${summary.day})</b>
                  ${payrollHtml}
                  ${summary.walkout ? '<div style="color:var(--vermilion);"><b>Your workers walked out!</b> You could not cover their next wages. −10 Maryada.</div>' : ''}
                  <div>Living, Cart &amp; Horse Upkeep: <b>-${summary.costs}p</b></div>
                  ${spoiledItems.length ? `<div style="color:var(--vermilion);">Spoilage / Breakage: <b>${esc(spoiledItems.join(', '))}</b></div>` : '<div class="ht-sub">No cargo lost overnight.</div>'}
                  ${summary.news ? `<div style="margin-top:4px;"><b>Dawn Crier:</b> ${esc(summary.news)}</div>` : ''}
                </div>`
              : ''
          }
          ${
            state.rumour
              ? `<div class="ht-box" style="border-color:var(--indigo);">
                  <b>Bazaar Rumour for Tomorrow (75% reliable):</b>
                  <div>${esc(EVENT_TEXT[state.rumour.event]?.rumour ?? state.rumour.event)}</div>
                </div>`
              : ''
          }
          <div class="ht-grid-2">
            <div class="ht-box">
              <b>Balance Sheet</b>
              <div>Cash: <b>${state.cash}p</b></div>
              <div>Net Worth: <b>${netWorth(state)}p</b></div>
              <div>Daily Carrying Cost: <b>${dailyCost(state)}p/day</b></div>
              <div>Maryada: <b>${state.maryada}</b> · Heat: <b>${state.heat}</b></div>
              <div class="ht-sub">Maryada is your honour, the city’s trust in your word. Contracts, endowments and profitable days raise it; defaults, smuggling and unpaid workers lower it. It opens gems (20), warhorses (30), bigger loans and cheaper tolls.</div>
            </div>
            ${path ? `<div class="ht-box"><b>The Road Ahead</b><div class="ht-sub">${path}</div></div>` : ''}
          </div>
          <div>
            <b>Capitalism Insights Earned (${state.insights.length}/10)</b>
          </div>
          ${insightsHtml}
        </div>
      </div>
    `;
  }

  private renderDestitute(state: SimState): string {
    const catchPct = Math.round(Math.min(0.8, 0.45 + 0.12 * state.heat) * 100);
    return `
      <div class="ht-backdrop">
        <div class="ht-panel ht-modal" style="max-width:500px;">
          <div class="ht-modal-head">
            <div class="ht-modal-title" style="color:var(--vermilion);">Destitute in Pampapura</div>
          </div>
          <div>Your purse is empty and creditors have stripped your stock. In Vijayanagara there is no bankruptcy court—only a hard choice at dawn.</div>
          <div class="ht-box" style="background:#e5f2e5;">
            <b>1. Honest Labour — Carry Loads as a Porter</b>
            <div class="ht-sub">Earn <b>${C.porterWage} panam</b> today. Reach ${C.recoverAt} panam to reopen your trading ledger with your name intact.</div>
            <div><button class="ht-btn ht-btn-good" data-act="porter">Work as Porter (+${C.porterWage}p)</button></div>
          </div>
          <div class="ht-box" style="background:#f6ded8;">
            <b>2. Desperation — Smuggle Cargo on the Night Road</b>
            <div class="ht-sub">Earn <b>${C.nightPay} panam</b> immediately and escape destitution (+2 Heat)—but <b>${catchPct}% chance of capture and permanent Banishment (Ending 1)</b>!</div>
            <div><button class="ht-btn ht-btn-danger" data-act="night-run">Take the Night Road (${catchPct}% Banishment)</button></div>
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
          <div class="ht-row">
            <span class="ht-badge">Day ${state.day}</span>
            <span class="ht-badge">Net Worth ${worth}p</span>
            <span class="ht-badge">Maryada ${state.maryada}</span>
            <span class="ht-badge">Insights ${state.insights.length}/10</span>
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
      case 'toggle-map-mode': {
        const cur = this.panel.kind === 'map' && Boolean(this.panel.diorama);
        this.setPanel({ kind: 'map', diorama: !cur });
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
      case 'toggle-mute':
        this.muted = this.cb.onToggleMute();
        if (this.lastState) this.render(this.lastState, this.lastNearby);
        break;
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
