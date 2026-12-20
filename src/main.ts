import * as THREE from 'three';
import './ui/style.css';
import { CATALOG } from './models/catalog.ts';
import { buildModel } from './models/index.ts';
import { PAL } from './models/palette.ts';
import type { ModelId } from './models/types.ts';
import { FEATURE, OPENS_AT } from './sim/data.ts';
import type { DistrictId, HomeId, WonderId } from './sim/data.ts';
import { createGame, crossing, dispatch, districtBlock, era, featureUnlocked, levelChoices, netWorth, openChoices, portalBlock, wondersSeen } from './sim/engine.ts';
import type { Command, GameMode, SimEvent, SimState } from './sim/engine.ts';
import { AudioCue, parseAudioSettings } from './engine/audio.ts';
import type { AudioBus } from './engine/audio.ts';
import { grandeurTier } from './engine/music.ts';
import type { Cue } from './engine/music.ts';
import { DioramaCamera } from './engine/camera.ts';
import { InputController } from './engine/input.ts';
import { dailySeed, getSeedFromUrl, webPlatform } from './engine/platform.ts';
import { PlayerController } from './engine/player.ts';
import type { PortalEvent } from './engine/player.ts';
import { DISTRICTS, DOORS, doorstep, MUSEUM_FLAGS, PLACES, PORTALS, portalTo } from './world/layout.ts';
import type { InteriorKind, Place } from './world/layout.ts';
import { stationNear, walkInside } from './world/interiors.ts';
import type { Interior } from './world/interiors.ts';
import { ASSIST_MODES, districtAt, guidePulseDuration, nextTap, parseAssistMode, showMoveGuide, stallPanel } from './world/guide.ts';
import type { AssistMode } from './world/guide.ts';
import { buildWorld } from './world/world.ts';
import { parseLang, setLang, t, tx } from './ui/i18n.ts';
import type { Lang } from './ui/i18n.ts';
import { ENDING_TEXT } from './ui/text.ts';
import { GameUI } from './ui/ui.ts';
import type { ActivePanel } from './ui/ui.ts';
import { WONDER_IDS } from './ui/wonders.ts';

const SAVE_KEY = 'hampi.save.v7';
const AUDIO_KEY = 'hampi.audio.v1'; // its own key: starting or ending a run never resets volumes
const ASSIST_KEY = 'hampi.assist.v1';
const LANG_KEY = 'hampi.lang.v1';

const canvas = document.querySelector<HTMLCanvasElement>('#view')!;
const uiRoot = document.querySelector<HTMLDivElement>('#ui')!;
const handheldDeck = document.querySelector<HTMLDivElement>('#handheld-deck');

const params = new URLSearchParams(location.search);
const viewMode = params.get('view');

if (
  import.meta.env.PROD &&
  'serviceWorker' in navigator &&
  (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
      // Offline cache unavailable in restricted contexts (e.g. private iframe); game still plays normally
    });
  });
}

if (viewMode === 'gallery') {
  runGallery(params.get('id') as ModelId | null, params.get('variant') ?? undefined);
} else {
  void runGame(viewMode === 'map');
}

function runGallery(initialId: ModelId | null, initialVariant?: string) {
  const ids = Object.keys(CATALOG) as ModelId[];
  let curId: ModelId = initialId && initialId in CATALOG ? initialId : ids[0]!;
  let curVariant = initialVariant;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAL.sand);
  scene.add(new THREE.HemisphereLight(0xfff4dd, 0x8a6042, 1.6));
  const sun = new THREE.DirectionalLight(0xffe7bd, 2.4);
  sun.position.set(-18, 28, 20);
  sun.castShadow = true;
  scene.add(sun);

  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(16, 16, 0.4, 32),
    new THREE.MeshStandardMaterial({ color: PAL.verdigris, roughness: 0.9 }),
  );
  floor.position.y = -0.2;
  floor.receiveShadow = true;
  scene.add(floor);

  const stage = new THREE.Group();
  scene.add(stage);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.2, 400);

  const mountModel = () => {
    stage.clear();
    const meta = CATALOG[curId];
    const variant = curVariant && meta.variants.includes(curVariant) ? curVariant : meta.variants[0];
    curVariant = variant;
    const g = buildModel(curId, { seed: 7, variant });
    stage.add(g);

    const span = Math.max(meta.w, meta.d, meta.h + meta.below, 2.5);
    const dist = span * 2.5;
    camera.position.set(0, span * 1.15, dist);
    camera.lookAt(0, (meta.h - meta.below) * 0.4, 0);

    uiRoot.innerHTML = `
      <div class="ht-panel" style="position:fixed;top:10px;left:10px;padding:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <b>3D Model Gallery</b>
        <select id="gal-id" class="ht-input" style="width:200px;">
          ${ids.map((id) => `<option value="${id}" ${id === curId ? 'selected' : ''}>${id}</option>`).join('')}
        </select>
        <select id="gal-var" class="ht-input" style="width:120px;">
          ${meta.variants.map((v) => `<option value="${v}" ${v === variant ? 'selected' : ''}>${v}</option>`).join('')}
        </select>
        <span class="ht-sub">${meta.label} (${meta.w}×${meta.d}×${meta.h})</span>
        <a class="ht-btn" href="./" style="text-decoration:none;">Back to Game</a>
      </div>
    `;
    uiRoot.querySelector<HTMLSelectElement>('#gal-id')?.addEventListener('change', (ev) => {
      curId = (ev.target as HTMLSelectElement).value as ModelId;
      curVariant = undefined;
      mountModel();
    });
    uiRoot.querySelector<HTMLSelectElement>('#gal-var')?.addEventListener('change', (ev) => {
      curVariant = (ev.target as HTMLSelectElement).value;
      mountModel();
    });
  };

  mountModel();
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    stage.rotation.y += dt * 0.45;
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

async function runGame(mapOnly: boolean) {
  setLang(parseLang(await webPlatform.load(LANG_KEY))); // before anything is drawn
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  let pixelCap = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(pixelCap);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const world = buildWorld();
  world.onBarLift = () => audio.stinger('barLift');
  const cam = new DioramaCamera();
  const audio = new AudioCue(parseAudioSettings(await webPlatform.load(AUDIO_KEY)));
  let assistMode: AssistMode = parseAssistMode(await webPlatform.load(ASSIST_KEY));
  let guidePulse = 0;
  let lastAssistKey = '';
  const pulseGuide = () => { guidePulse = guidePulseDuration(state.level); };

  const urlSeed = getSeedFromUrl();
  let currentSeed = urlSeed ?? dailySeed();

  // Check existing save
  let savedState: SimState | null = null;
  const rawSave = await webPlatform.load(SAVE_KEY);
  if (rawSave) {
    try {
      const parsed = JSON.parse(rawSave) as { seed?: number; state?: SimState };
      if (parsed.state?.version === 7 && !parsed.state.ending) {
        savedState = parsed.state;
        savedState.mode ??= 'game'; // saved before there was a Story Mode
        if (!urlSeed && parsed.seed) currentSeed = parsed.seed;
      }
    } catch {
      savedState = null;
    }
  }

  let state: SimState = createGame(currentSeed);
  const player = new PlayerController(state.at);
  /** Bars by PORTALS index; the sim knows roads by EDGES index. */
  const portalShut = (i: number) => portalBlock(state, PORTALS[i]!.edge) !== null;
  player.portalClosed = portalShut;
  let pinnedCue: Cue | null = null;
  /** The room the trader is in, and the doorstep it lets out on. */
  let inside: Interior | null = null;
  let door: [number, number] = [player.x, player.z];

  const updateOverviewCamera = (snap = false) => {
    const viewState = ui.panel.kind === 'title' && savedState ? savedState : state;
    const open = mapOnly ? DISTRICTS : DISTRICTS.filter((d) => !districtBlock(viewState, d.id));
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const d of open) {
      x0 = Math.min(x0, d.x - d.w / 2);
      x1 = Math.max(x1, d.x + d.w / 2);
      z0 = Math.min(z0, d.z - d.d / 2);
      z1 = Math.max(z1, d.z + d.d / 2);
    }
    const span = Math.max(x1 - x0, z1 - z0, 48);
    cam.setOverviewBounds((x0 + x1) / 2, (z0 + z1) / 2, span, snap);
  };

  /** Walks in through the nearest door of this kind; for a home, the one the trader rents. */
  const enterInterior = (kind: InteriorKind) => {
    if (inside) return;
    const doors = PLACES.filter((p) => DOORS[p.m] === kind && (kind !== 'home' || p.id === state.home));
    const far = (p: Place) => Math.hypot(p.x - player.x, p.z - player.z);
    door = doorstep(doors.reduce((a, b) => (far(b) < far(a) ? b : a)));
    inside = world.setInside(kind, state.home)!;
    cam.roomDepth = inside.depth;
    [player.x, player.z] = inside.spawn;
    player.vx = player.vz = 0;
    player.heading = Math.PI;
    ui.setPanel({ kind: 'none' }, state);
    if (kind === 'guild') runCommand({ t: 'visit', id: 'guild_hall' });
  };

  /** Back onto the ground outside the front door. Leaves the open panel alone. */
  const leaveRoom = () => {
    if (!inside) return;
    inside = world.setInside(null);
    [player.x, player.z] = door;
    player.vx = player.vz = 0;
    player.heading = 0;
  };
  const exitInterior = () => {
    leaveRoom();
    ui.setPanel({ kind: 'none' }, state);
  };

  const mapPill = handheldDeck?.querySelector<HTMLElement>('[data-hh="select"]');
  const syncShell = (panel: ActivePanel) => {
    if (mapPill) mapPill.hidden = !featureUnlocked(state, 'map');
    const tap = { work: 'work', trade: 'b', sleep: 'endday', none: '' }[nextTap(state, assistMode, guidePulse) ?? 'none'];
    for (const el of handheldDeck?.querySelectorAll<HTMLElement>('[data-hh]') ?? []) el.classList.toggle('ht-glow', panel.kind === 'none' && el.dataset.hh === tap && !(inside && tap === 'b')); // B leaves a room
    updateOverviewCamera(false);
    audio.updateContext({
      mode: panel.kind === 'title' ? 'title' : 'play',
      district: state.at, watches: state.watches, era: era(state.day),
      tier: grandeurTier(state.level, netWorth(state), state.maryada), ending: state.ending,
      pinnedCue,
    });
  };

  const persist = () => {
    if (state.ending) void webPlatform.remove(SAVE_KEY);
    else void webPlatform.save(SAVE_KEY, JSON.stringify({ seed: currentSeed, state }));
  };

  const playEventsAudio = (events: SimEvent[]) => {
    for (const e of events) {
      if (e.t === 'traded') audio.coin(e.side === 'buy' ? true : e.profit >= 0);
      else if (e.t === 'deed' || e.t === 'stand') audio.coin(e.coin >= 0);
      else if (e.t === 'dayEnded') audio.bell();
      else if (e.t === 'caught' || e.t === 'defaulted' || e.t === 'refused' || e.t === 'outbid' || (e.t === 'tender' && !e.won)) audio.warn();
      else if (e.t === 'moved') e.toll > 0 ? audio.stinger('gateCross') : audio.click();
      else if (e.t === 'chose') audio.insight();
      else if (e.t === 'levelUp') {
        // the court fanfare is for levels that open something or ask something; the rest get a chime
        const big = levelChoices(e.level).length || [...Object.values(OPENS_AT), ...Object.values(FEATURE), 18, 19, 20].includes(e.level);
        big ? audio.stinger('stageUp') : audio.insight();
      }
      else if (e.t === 'ending') audio.stinger(e.id === 'council' || e.id === 'vesuvius' || e.id === 'chronicler' ? 'endingGood' : 'endingBad');
    }
  };

  const runCommand = (cmd: Command): SimEvent[] => {
    const livedIn = state.home;
    const events = dispatch(state, cmd);
    if (inside?.kind === 'home' && state.home !== livedIn) leaveRoom(); // the lease is lost: out with the bed
    playEventsAudio(events);
    ui.onSimEvents(events, state);
    syncShell(ui.panel);
    if (events[0]?.t !== 'refused') persist();
    return events;
  };

  const toggleHandheld = () => {
    audio.click();
    const isPortraitMobile = matchMedia('(max-width: 760px) and (orientation: portrait)').matches;
    if (isPortraitMobile) {
      document.body.classList.toggle('desktop-force');
    } else {
      document.body.classList.toggle('handheld-mode');
    }
  };

  const openGate = (portalEvent: PortalEvent, fromMap?: boolean) => {
    audio.gate();
    if (portalEvent.portal.gate) runCommand({ t: 'visit', id: 'gateway_zigzag' });
    ui.setPanel({ kind: 'gate', portalEvent, fromMap }, state);
  };

  const inspectNearby = () => {
    if (ui.panel.kind !== 'none') return;
    if (inside) {
      const st = stationNear(inside, player.x, player.z);
      if (!st) return;
      audio.click();
      if (st.open === 'exit') exitInterior();
      else if (st.open === 'sleep') runCommand({ t: 'endDay' });
      else ui.setPanel(st.open, state);
      return;
    }
    const near = player.findNearestInteractable(state.at);
    if (!near) return;
    audio.click();
    if (near.kind === 'stall') {
      ui.setPanel({ kind: stallPanel(state) }, state);
    } else if (near.kind === 'stand') {
      ui.setPanel({ kind: 'stand', at: near.place!.id as DistrictId }, state);
    } else if (near.kind === 'door') {
      const { m, id } = near.place!;
      if (m === 'house_residence' && id !== state.home) ui.setPanel({ kind: 'home', id: id as HomeId }, state);
      else enterInterior(DOORS[m]!);
    } else if (near.kind === 'npc') {
      ui.setPanel({ kind: 'npc', npcId: near.place?.id ?? 'gauramma_settiti' }, state);
    } else if (near.kind === 'wonder' && near.wonderId && near.place) {
      audio.insight();
      runCommand({ t: 'visit', id: near.wonderId as WonderId }); // a level card waits until the panel below closes
      const meta = CATALOG[near.place.m];
      cam.focusMonument(near.place.x, near.place.z, meta.h);
      ui.setPanel({ kind: 'wonder', wonderId: near.wonderId }, state);
    } else if (near.kind === 'gate' && near.portal && near.targetDistrict && near.portalIndex !== undefined) {
      if (portalShut(near.portalIndex)) {
        runCommand({ t: 'travel', to: near.targetDistrict }); // refusal toast, no toll modal
        return;
      }
      openGate({ portalIndex: near.portalIndex, portal: near.portal, targetDistrict: near.targetDistrict });
    }
  };

  const ui = new GameUI(uiRoot, {
    onStartNew(seed: number, mode: GameMode) {
      audio.bell();
      leaveRoom();
      currentSeed = seed;
      state = createGame(seed, mode);
      player.teleportToDistrict(state.at);
      ui.setSeed(seed);
      ui.resetSessionMeta();
      cam.setMode('play');
      ui.setPanel({ kind: 'none' }, state); // opens the Level 1 card
      persist();
    },
    onContinue() {
      if (!savedState) return;
      audio.bell();
      leaveRoom();
      state = savedState;
      player.teleportToDistrict(state.at);
      ui.setSeed(currentSeed);
      ui.resetSessionMeta();
      cam.setMode('play');
      ui.setPanel(state.destitute ? { kind: 'destitute' } : { kind: 'none' }, state);
    },
    onCommand: runCommand,
    onGateResolve(pe: PortalEvent, choice: 'pay' | 'night' | 'cancel', fromMap?: boolean) {
      if (choice === 'cancel') {
        if (!fromMap) player.pushBackFromPortal(pe.portal, state.at);
        ui.setPanel(fromMap ? { kind: 'map' } : { kind: 'none' }, state);
        return;
      }
      const evs = runCommand({ t: 'travel', to: pe.targetDistrict, night: choice === 'night' });
      const moved = evs.some((e) => e.t === 'moved');
      if (moved) {
        if (fromMap) player.teleportToDistrict(pe.targetDistrict);
        else player.stepThroughPortal(pe.portal, pe.targetDistrict);
        if (!state.ending) ui.setPanel({ kind: 'none' }, state);
      } else if (!state.ending) {
        if (!fromMap) player.pushBackFromPortal(pe.portal, state.at);
        ui.setPanel({ kind: 'none' }, state);
      }
    },
    onFastTravel(target: DistrictId) {
      leaveRoom();
      if (!districtBlock(state, target) && crossing(state.at, target)) { // a toll gate or the ferry: pay or sneak
        const idx = portalTo(state.at, target);
        if (idx >= 0) {
          openGate({ portalIndex: idx, portal: PORTALS[idx]!, targetDistrict: target }, true);
          return;
        }
      }
      const evs = runCommand({ t: 'travel', to: target });
      if (evs.some((e) => e.t === 'moved')) {
        player.teleportToDistrict(target);
        ui.setPanel({ kind: 'none' }, state);
      }
    },
    onInteractPrompt: inspectNearby,
    onEnter: enterInterior,
    onToggleMap() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending' || ui.panel.kind === 'destitute') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'map' ? { kind: 'none' } : { kind: 'map' }, state);
    },
    onOpenLedger() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'ledger' ? { kind: 'none' } : { kind: 'ledger' }, state);
    },
    onOpenCodex() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'codex' ? { kind: 'none' } : { kind: 'codex' }, state);
    },
    onToggleHandheld: toggleHandheld,
    onAudio(change: 'muted' | AudioBus) {
      if (change === 'muted') audio.configure({ muted: !audio.muted });
      else audio.cycle(change);
      audio.click();
      void webPlatform.save(AUDIO_KEY, JSON.stringify(audio.settings));
      return audio.settings;
    },
    onCycleAssist() {
      assistMode = ASSIST_MODES[(ASSIST_MODES.indexOf(assistMode) + 1) % ASSIST_MODES.length]!;
      audio.click();
      if (assistMode === 'adaptive') pulseGuide();
      void webPlatform.save(ASSIST_KEY, assistMode);
      syncShell(ui.panel);
      return assistMode;
    },
    onLang(next: Lang) {
      audio.click();
      void webPlatform.save(LANG_KEY, next);
      relabel();
    },
    onPinMusic(cue: Cue | null) {
      pinnedCue = cue;
      ui.pinnedCue = cue;
      audio.click();
      syncShell(ui.panel);
    },
    async onShareEnding() {
      const endId = state.ending ?? 'chandragiri';
      const title = ENDING_TEXT[endId].title;
      const url = `${location.origin}${location.pathname}?seed=${currentSeed}`;
      const text = t('Scales of Pampapura · Day {0} · {1} · {2} panam · Maryada {3} · {4} Wonders. Beat my market (Seed #{5}):', state.day, title, netWorth(state), state.maryada, `${wondersSeen(state)}/${WONDER_IDS.length}`, currentSeed);
      return webPlatform.share({ text, url });
    },
    onPanelChanged(panel: ActivePanel) {
      if (panel.kind === 'none') pulseGuide();
      syncShell(panel);
      if (panel.kind === 'title') cam.setMode('title');
      else if (panel.kind === 'map') {
        leaveRoom();
        cam.setMode('map');
      } else if (panel.kind !== 'wonder') cam.setMode(inside ? 'interior' : 'play');
    },
  });

  ui.setSeed(currentSeed);
  ui.audio = audio.settings;
  ui.assist = assistMode;

  const input = new InputController(canvas, handheldDeck, {
    onInteract() {
      if (ui.panel.kind === 'none') inspectNearby();
      else if (['npc', 'ledger', 'wonder', 'story', 'chest'].includes(ui.panel.kind)) ui.dismiss();
    },
    onSecondary() {
      if (ui.panel.kind === 'none') {
        audio.click();
        if (inside) exitInterior();
        else ui.setPanel({ kind: 'trade' }, state);
      } else if (ui.panel.kind !== 'title' && ui.panel.kind !== 'ending' && ui.panel.kind !== 'destitute') {
        if (ui.panel.kind === 'gate' && !ui.panel.fromMap) {
          player.pushBackFromPortal(ui.panel.portalEvent.portal, state.at);
        }
        ui.dismiss();
      }
    },
    onMap() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending' || ui.panel.kind === 'destitute') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'map' ? { kind: 'none' } : { kind: 'map' }, state);
    },
    onLedger() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending' || ui.panel.kind === 'destitute') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'ledger' ? { kind: 'none' } : { kind: 'ledger' }, state);
    },
    onWonders() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending' || ui.panel.kind === 'destitute') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'codex' ? { kind: 'none' } : { kind: 'codex' }, state);
    },
    onWork() {
      if (ui.panel.kind === 'title' || ui.panel.kind === 'ending' || ui.panel.kind === 'destitute') return;
      audio.click();
      ui.setPanel(ui.panel.kind === 'work' ? { kind: 'none' } : { kind: 'work' }, state);
    },
    onEndDay() {
      if (ui.panel.kind === 'none') runCommand({ t: 'endDay' });
    },
    onBack() {
      if (ui.panel.kind !== 'none' && ui.panel.kind !== 'title' && ui.panel.kind !== 'ending' && ui.panel.kind !== 'destitute') {
        if (ui.panel.kind === 'gate' && !ui.panel.fromMap) {
          player.pushBackFromPortal(ui.panel.portalEvent.portal, state.at);
        }
        ui.dismiss();
      } else if (ui.panel.kind === 'none' && inside) {
        audio.click();
        exitInterior();
      }
    },
    onToggleHandheld: toggleHandheld,
  });

  if (mapOnly) {
    updateOverviewCamera(true);
    cam.setMode('map');
    uiRoot.innerHTML = `<div class="ht-panel" style="position:fixed;top:10px;left:10px;padding:8px 12px;pointer-events:auto;"><b>${t('Hampi Valley Model')}</b> <a class="ht-btn" style="margin-left:8px;text-decoration:none;" href="./">${t('Play Game')}</a></div>`;
  } else {
    cam.setMode('title');
    ui.setPanel({ kind: 'title', hasSave: Boolean(savedState), seed: currentSeed }, state);
    updateOverviewCamera(true);
    const unlock = () => audio.unlock();
    for (const event of ['pointerdown', 'keydown', 'click']) {
      window.addEventListener(event, unlock, { capture: true, once: true });
    }
  }

  if (import.meta.env.DEV) {
    void import('./dev/debugMenu.ts').then(({ mountDebugMenu }) => {
      mountDebugMenu({
        getState: () => state,
        showStory: () => ui.setPanel({ kind: 'story' }, state),
        teleport: (d) => {
          leaveRoom();
          state.at = d;
          player.teleportToDistrict(d);
          cam.setMode('play');
          ui.setPanel({ kind: 'none' }, state);
          syncShell(ui.panel);
          persist();
        },
        enter: (kind, home) => {
          leaveRoom();
          if (home) state.home = home;
          const p = PLACES.find((q) => DOORS[q.m] === kind && (kind !== 'home' || q.id === state.home))!;
          state.at = districtAt(p.x, p.z);
          [player.x, player.z] = doorstep(p);
          enterInterior(kind);
          persist();
        },
        mutate: (fn) => {
          fn(state);
          syncShell(ui.panel);
          ui.render(state, null);
          persist();
        },
        setPinnedCue: (cue) => {
          pinnedCue = cue;
          ui.pinnedCue = cue;
          syncShell(ui.panel);
        },
        getPinnedCue: () => pinnedCue,
        playStinger: (id) => audio.stinger(id),
        triggerEnding: (e) => {
          state.ending = e;
          ui.setPanel({ kind: 'ending' }, state);
          syncShell(ui.panel);
        },
        resetSave: () => {
          void webPlatform.remove(SAVE_KEY);
          location.reload();
        },
      });
    });
  }

  // Project ASI Museum numbered flags onto the 3D Valley Model during Title, Map, or ?view=map modes
  const screenFrame = document.querySelector<HTMLDivElement>('#screen-frame')!;
  const flagsLayer = document.createElement('div');
  flagsLayer.id = 'museum-flags';
  screenFrame.appendChild(flagsLayer);
  const flagNodes = MUSEUM_FLAGS.map((f) => {
    const el = document.createElement('div');
    el.className = 'ht-flag';
    el.append(document.createElement('span'));
    flagsLayer.appendChild(el);
    return { f, el };
  });
  /** The words outside the panels: page title, handheld deck, museum flags. */
  const relabel = () => {
    document.title = t('Scales of Pampapura');
    for (const el of document.querySelectorAll<HTMLElement>('[data-t]')) el.textContent = tx(el.dataset.t!);
    for (const el of document.querySelectorAll<HTMLElement>('[data-label]')) { const v = tx(el.dataset.label!); el.ariaLabel = v; if (el.hasAttribute('title')) el.title = v; }
    for (const { f, el } of flagNodes) el.firstElementChild!.textContent = tx(f.label);
  };
  relabel();
  const tmpProj = new THREE.Vector3();

  // Adaptive quality monitor
  let slowAccum = 0;
  let last = performance.now();
  let cardRead = false;
  /** Seconds to the next wading slosh */
  let sloshIn = 0;

  const frame = (now: number) => {
    const rawMs = now - last;
    const dt = Math.min(0.05, rawMs / 1000);
    last = now;

    if (rawMs > 24) {
      slowAccum += dt;
      if (slowAccum > 2.2) {
        slowAccum = 0;
        if (pixelCap > 1) {
          pixelCap = Math.max(1, pixelCap - 0.5);
          renderer.setPixelRatio(pixelCap);
        } else if (renderer.shadowMap.enabled) {
          renderer.shadowMap.enabled = false;
        }
      }
    } else {
      slowAccum = Math.max(0, slowAccum - dt);
    }

    // Walking on closes a level card, once the trader has let go of the stick or keys that were down when it opened
    if (ui.panel.kind === 'story') {
      const mv = input.getMoveVector();
      const still = mv.x === 0 && mv.z === 0;
      if (still) cardRead = true;
      else if (cardRead && !openChoices(state).length) ui.dismiss();
    } else cardRead = false;

    // Gameplay movement only when walking freely
    if (!mapOnly && ui.panel.kind === 'none' && !state.ending) {
      const mv = input.getMoveVector();
      if (inside) {
        if (walkInside(inside, player, mv.x, mv.z, dt)) {
          audio.click();
          exitInterior();
        } else {
          const st = stationNear(inside, player.x, player.z);
          ui.tick(state, st && { kind: 'station', label: st.label, dist: st.dist });
        }
      } else {
        player.cart = state.cart;
        const wasWading = player.wading;
        const portalEvent = player.step(dt, mv.x, mv.z, state.at);
        if (player.wading && !wasWading) {
          audio.splash();
          sloshIn = 0.45;
        } else if (player.wading && Math.hypot(player.vx, player.vz) > 0.5 && (sloshIn -= dt) <= 0) {
          audio.splash(false);
          sloshIn = 0.45;
        }
        if (portalEvent) {
          if (portalShut(portalEvent.portalIndex)) {
            runCommand({ t: 'travel', to: portalEvent.targetDistrict }); // refusal toast; the bar itself stops the player
          } else if (portalEvent.portal.gate || portalEvent.portal.ferry) {
            player.pushBackFromPortal(portalEvent.portal, state.at); // however the panel is closed, stay outside
            openGate(portalEvent);
          } else {
            const evs = runCommand({ t: 'travel', to: portalEvent.targetDistrict });
            if (evs.some((e) => e.t === 'moved')) {
              player.stepThroughPortal(portalEvent.portal, portalEvent.targetDistrict);
            } else {
              player.pushBackFromPortal(portalEvent.portal, state.at);
            }
          }
        }
        const near = player.findNearestInteractable(state.at);
        ui.tick(state, near);
      }
    }

    const assistKey = `${state.level}:${state.at}`;
    if (assistKey !== lastAssistKey) {
      lastAssistKey = assistKey;
      pulseGuide();
    }
    if (ui.panel.kind === 'none' && !state.ending) guidePulse = Math.max(0, guidePulse - dt);

    const speed = Math.hypot(player.vx, player.vz);
    world.update(dt, state, player.x, player.z, player.heading, speed, showMoveGuide(state, assistMode, guidePulse));

    const w = canvas.clientWidth;
    const h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false);
    cam.update(dt, w / h, player.x, player.z, player.vx, player.vz);
    renderer.render(world.scene, cam.camera);

    const showFlags = !inside && (mapOnly || ui.panel.kind === 'map' || ui.panel.kind === 'title');
    flagsLayer.style.display = showFlags ? '' : 'none';
    if (showFlags) {
      const viewState = ui.panel.kind === 'title' && savedState ? savedState : state;
      const openDistricts = mapOnly ? DISTRICTS : DISTRICTS.filter((d) => !districtBlock(viewState, d.id));
      for (const { f, el } of flagNodes) {
        const unlocked = mapOnly || openDistricts.some((d) => Math.abs(f.x - d.x) <= d.w / 2 + 4 && Math.abs(f.z - d.z) <= d.d / 2 + 4);
        if (!unlocked) { el.style.display = 'none'; continue; }
        tmpProj.set(f.x, f.y, f.z).project(cam.camera);
        if (tmpProj.z > 1 || tmpProj.x < -1.05 || tmpProj.x > 1.05 || tmpProj.y < -1.05 || tmpProj.y > 1.05) {
          el.style.display = 'none';
        } else {
          el.style.display = '';
          el.style.left = `${(tmpProj.x * 0.5 + 0.5) * 100}%`;
          el.style.top = `${(-tmpProj.y * 0.5 + 0.5) * 100}%`;
        }
      }
    }

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}
