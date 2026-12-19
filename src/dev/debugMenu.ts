import { C, CHOICES, DISTRICT_IDS, HOME_LADDER, LEVELS, OPENS_AT, PRICINGS, SEASONS, STANDS, TIER_AT } from '../sim/data.ts';
import type { DistrictId, HomeId, SeasonId } from '../sim/data.ts';
import { seasonOf } from '../sim/engine.ts';
import type { Ending, SimState } from '../sim/engine.ts';
import { TRACK_LIST } from '../engine/music.ts';
import type { Cue, StingerId } from '../engine/music.ts';
import type { InteriorKind } from '../world/layout.ts';

export interface DebugBridge {
  getState(): SimState;
  showStory(): void;
  teleport(district: DistrictId): void;
  /** Walks into a room from anywhere. home: rent this one first. */
  enter(kind: InteriorKind, home?: HomeId): void;
  mutate(fn: (s: SimState) => void): void;
  setPinnedCue(cue: Cue | null): void;
  getPinnedCue(): Cue | null;
  playStinger(id: StingerId): void;
  triggerEnding(ending: Ending): void;
  resetSave(): void;
}

const MARKER = '__PAMPAPURA_DEV_DEBUG__';

/** Puts a run at the start of a level, on a day the calendar allows, with that level's crossroads still open. */
export function jumpToLevel(s: SimState, level: number) {
  const first: Record<number, number> = { 18: C.courtDay, 19: C.voyageFrom, 20: C.voyageTo + 1 };
  s.level = level;
  s.day = first[level] ?? Math.min(s.day, LEVELS[level - 1]!.byDay - 1);
  s.watches = C.watches;
  s.choices = s.choices.filter((id) => CHOICES[id].level < level);
}

/** Moves the calendar to the first morning of a season; levels the calendar owes arrive with the next command. */
export function jumpToSeason(s: SimState, id: SeasonId) {
  s.day = 1 + SEASONS.indexOf(id) * C.season;
  s.watches = C.watches;
}
/** Opens a district if it is not yet, so a teleport there never lands behind a closed bar. */
export function openFor(s: SimState, d: DistrictId) {
  if (s.level < OPENS_AT[d]) jumpToLevel(s, OPENS_AT[d]);
}

/** Dev-only testing overlay. Tree-shaken completely out of production builds via import.meta.env.DEV. */
export function mountDebugMenu(api: DebugBridge) {
  let open = false;
  const host = document.createElement('div');
  host.dataset.devMarker = MARKER;
  host.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:9999;font:12px/1.35 system-ui,sans-serif;pointer-events:auto;';

  const btnStyle = 'padding:3px 7px;border:1px solid #8a6042;background:#2a1d18;color:#fff4dc;border-radius:4px;cursor:pointer;font-size:11px;';

  const render = () => {
    if (!open) {
      host.innerHTML = `<button data-d="toggle" style="${btnStyle}font-weight:700;opacity:0.82;">DEV [~]</button>`;
      return;
    }
    const s = api.getState();
    const pinned = api.getPinnedCue();
    host.innerHTML = `
      <div style="width:300px;max-height:78vh;overflow:auto;background:rgba(28,19,15,0.95);color:#fff4dc;border:2px solid #f5c542;border-radius:8px;padding:10px;box-shadow:0 8px 24px rgba(0,0,0,0.45);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <b style="color:#f5c542;">DEV DEBUG (not shipped)</b>
          <button data-d="toggle" style="${btnStyle}">Hide [~]</button>
        </div>
        <div style="font-size:11px;opacity:0.85;margin-bottom:6px;">
          Level ${s.level} · Day ${s.day} · ${s.at} · ${s.cash}p · M${s.maryada} · W${s.watches}
        </div>
        <div style="margin-bottom:6px;"><b>Jump to Level</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${LEVELS.map((_, i) => `<button data-d="level" data-v="${i + 1}" style="${btnStyle}${s.level === i + 1 ? 'background:#c4603a;' : ''}">${i + 1}</button>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>City Tier</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${TIER_AT.map((level, i) => `<button data-d="level" data-v="${level}" style="${btnStyle}">${['I', 'II', 'III', 'IV'][i]}</button>`).join('')}
            <button data-d="stands" style="${btnStyle}">All Stands</button>
            <button data-d="bids" style="${btnStyle}">New Bids</button>
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>Teleport</b> <span style="opacity:.7">(opens the district)</span>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${DISTRICT_IDS.map((d) => `<button data-d="tp" data-v="${d}" style="${btnStyle}${s.at === d ? 'background:#3fa796;' : ''}">${d.replace('_bazaar', '').replace('_quarter', '')}</button>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>Season</b> <span style="opacity:.7">${seasonOf(s.day)}</span>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${SEASONS.map((id) => `<button data-d="season" data-v="${id}" style="${btnStyle}${seasonOf(s.day) === id ? 'background:#3fa796;' : ''}">${id}</button>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>Homes &amp; Interiors</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${HOME_LADDER.map((h) => `<button data-d="enter" data-v="home" data-home="${h}" style="${btnStyle}${s.home === h ? 'background:#3fa796;' : ''}">${h}</button>`).join('')}
            ${(['guild', 'tavern', 'warehouse', 'foreign_house', 'palace_hall'] as const).map((k) => `<button data-d="enter" data-v="${k}" style="${btnStyle}background:#b0722a;">${k}</button>`).join('')}
            <button data-d="chest" style="${btnStyle}">Fill Chest</button>
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>State Boosts</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            <button data-d="cash" data-v="500" style="${btnStyle}">+500p</button>
            <button data-d="cash" data-v="5000" style="${btnStyle}">+5000p</button>
            <button data-d="mary" data-v="25" style="${btnStyle}">+25 Maryada</button>
            <button data-d="watches" style="${btnStyle}">4 Watches</button>
            <button data-d="oxcart" style="${btnStyle}">Oxcart</button>
            <button data-d="clean" style="${btnStyle}">Clear Debt/Heat</button>
            ${[C.courtDay, C.voyageFrom + 1, C.days].map((d) => `<button data-d="day" data-v="${d}" style="${btnStyle}">Day ${d}</button>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>Music Tracks</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            <button data-d="track" data-v="" style="${btnStyle}${!pinned ? 'background:#3fa796;' : ''}">Auto</button>
            ${TRACK_LIST.map((t) => `<button data-d="track" data-v="${t.id}" style="${btnStyle}${pinned === t.id ? 'background:#3fa796;' : ''}">${t.id}</button>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:6px;"><b>Stingers</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${(['stageUp', 'gateCross', 'barLift', 'endingGood', 'endingBad'] as StingerId[]).map((id) => `<button data-d="stinger" data-v="${id}" style="${btnStyle}">${id}</button>`).join('')}
          </div>
        </div>
        <div><b>Endings / Save</b>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
            ${(['banished', 'chandragiri', 'vesuvius', 'council'] as Ending[]).map((e) => `<button data-d="end" data-v="${e}" style="${btnStyle}">${e}</button>`).join('')}
            <button data-d="reset" style="${btnStyle}background:#8b1e1e;">Reset Save</button>
          </div>
        </div>
      </div>
    `;
  };

  host.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-d]');
    if (!el) return;
    const cmd = el.dataset.d;
    const val = el.dataset.v ?? '';
    if (cmd === 'toggle') open = !open;
    else if (cmd === 'level') {
      api.mutate((s) => jumpToLevel(s, Number(val)));
      api.showStory();
    }
    else if (cmd === 'tp') {
      api.mutate((s) => openFor(s, val as DistrictId));
      api.teleport(val as DistrictId);
    }
    else if (cmd === 'season') api.mutate((s) => jumpToSeason(s, val as SeasonId));
    else if (cmd === 'enter') api.enter(val as InteriorKind, el.dataset.home as HomeId | undefined);
    else if (cmd === 'chest') api.mutate((s) => { s.chest = { betel: 8, pepper: 12, textile: 4, porcelain: 4, gem: 1, horse: 0 }; });
    else if (cmd === 'cash') api.mutate((s) => { s.cash += Number(val); });
    else if (cmd === 'mary') api.mutate((s) => { s.maryada = Math.min(100, s.maryada + Number(val)); });
    else if (cmd === 'watches') api.mutate((s) => { s.watches = 4; });
    else if (cmd === 'oxcart') api.mutate((s) => { s.cart = 2; });
    else if (cmd === 'stands') api.mutate((s) => DISTRICT_IDS.forEach((d, i) => { s.stands[d] ??= { mode: PRICINGS[i % 3]!, paid: STANDS[d].price }; }));
    else if (cmd === 'bids') api.mutate((s) => { s.bids = []; s.auction = null; });
    else if (cmd === 'clean') api.mutate((s) => { s.loan = null; s.heat = 0; s.destitute = false; s.defaults = 0; });
    else if (cmd === 'day') api.mutate((s) => { s.day = Number(val); s.watches = 4; });
    else if (cmd === 'track') api.setPinnedCue(val ? (val as Cue) : null);
    else if (cmd === 'stinger') api.playStinger(val as StingerId);
    else if (cmd === 'end') api.triggerEnding(val as Ending);
    else if (cmd === 'reset') api.resetSave();
    render();
  });

  addEventListener('keydown', (e) => {
    if (e.key === '`' || e.key === '~') {
      e.preventDefault();
      open = !open;
      render();
    }
  });

  document.body.appendChild(host);
  render();
}
