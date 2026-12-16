import * as THREE from 'three';
import './ui/style.css';
import { CATALOG } from './models/catalog.ts';
import { buildModel } from './models/index.ts';
import { PAL } from './models/palette.ts';
import type { ModelId } from './models/types.ts';
import { RING } from './sim/data.ts';
import type { DistrictId } from './sim/data.ts';
import { createGame, dispatch, era, isGated, netWorth } from './sim/engine.ts';
import type { Command, SimEvent, SimState } from './sim/engine.ts';
import { AudioCue } from './engine/audio.ts';
import { DioramaCamera } from './engine/camera.ts';
import { InputController } from './engine/input.ts';
import { dailySeed, getSeedFromUrl, webPlatform } from './engine/platform.ts';
import { PlayerController } from './engine/player.ts';
import type { PortalEvent } from './engine/player.ts';
import { MUSEUM_FLAGS, PORTALS } from './world/layout.ts';
import { buildWorld } from './world/world.ts';
import { ENDING_TEXT } from './ui/text.ts';
import { GameUI } from './ui/ui.ts';
import type { ActivePanel } from './ui/ui.ts';

const SAVE_KEY = 'hampi.save.v2';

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
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  let pixelCap = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(pixelCap);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const world = buildWorld();
  const cam = new DioramaCamera();
  const audio = new AudioCue();

  const urlSeed = getSeedFromUrl();
  let currentSeed = urlSeed ?? dailySeed();

  // Check existing save
  let savedState: SimState | null = null;
  const rawSave = await webPlatform.load(SAVE_KEY);
  if (rawSave) {
    try {
      const parsed = JSON.parse(rawSave) as { seed?: number; state?: SimState };
      if (parsed.state?.version === 2 && !parsed.state.ending) {
        savedState = parsed.state;
        if (!urlSeed && parsed.seed) currentSeed = parsed.seed;
      }
    } catch {
      savedState = null;
    }
  }

  let state: SimState = createGame(currentSeed);
  const player = new PlayerController(state.at);

  const updateMusic = (panel: ActivePanel) => {
    audio.updateContext({
      mode: panel.kind === 'title' ? 'title' : 'play',
      district: state.at, watches: state.watches, era: era(state.day),
    });
  };

  const persist = () => {
    if (state.ending) void webPlatform.remove(SAVE_KEY);
    else void webPlatform.save(SAVE_KEY, JSON.stringify({ seed: currentSeed, state }));
  };

  const playEventsAudio = (events: SimEvent[]) => {
    for (const e of events) {
      if (e.t === 'traded') audio.coin(e.side === 'buy' ? true : e.profit >= 0);
      else if (e.t === 'insight') audio.insight();
      else if (e.t === 'dayEnded') audio.bell();
      else if (e.t === 'caught' || e.t === 'defaulted' || e.t === 'refused') audio.warn();
      else if (e.t === 'moved') audio.click();
    }
  };

  const runCommand = (cmd: Command): SimEvent[] => {
    const events = dispatch(state, cmd);
    playEventsAudio(events);
    ui.onSimEvents(events, state);
    updateMusic(ui.panel);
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

  const inspectNearby = () => {
    if (ui.panel.kind !== 'none') return;
    const near = player.findNearestInteractable(state.at);
    if (!near) return;
    audio.click();
    if (near.kind === 'stall') {
      ui.setPanel({ kind: 'trade' }, state);
    } else if (near.kind === 'guild') {
      ui.setPanel({ kind: 'guild' }, state);
    } else if (near.kind === 'npc') {
      ui.setPanel({ kind: 'npc', npcId: near.place?.id ?? 'gauramma_settiti' }, state);
    } else if (near.kind === 'wonder' && near.wonderId && near.place) {
      audio.insight();
      ui.recordWonder(near.wonderId);
      const meta = CATALOG[near.place.m];
      cam.focusMonument(near.place.x, near.place.z, meta.h);
      ui.setPanel({ kind: 'wonder', wonderId: near.wonderId }, state);
    } else if (near.kind === 'gate' && near.portal && near.targetDistrict && near.portalIndex !== undefined) {
      if (near.targetDistrict === 'vitthala_bazaar' && state.stage < 2) {
        runCommand({ t: 'travel', to: near.targetDistrict }); // refusal toast, no toll modal
        return;
      }
      audio.gate();
      ui.setPanel(
        {
          kind: 'gate',
          portalEvent: { portalIndex: near.portalIndex, portal: near.portal, targetDistrict: near.targetDistrict },
        },
        state,
      );
    }
  };

  const ui = new GameUI(uiRoot, {
    onStartNew(seed: number) {
      audio.bell();
      currentSeed = seed;
      state = createGame(seed);
      player.teleportToDistrict(state.at);
      ui.setSeed(seed);
      ui.resetSessionMeta(state);
      cam.setMode('play');
      ui.setPanel({ kind: 'none' }, state);
      persist();
      // Scripted Day 1 welcome from Gauramma Settiti
      ui.setPanel({ kind: 'npc', npcId: 'gauramma_settiti' }, state);
    },
    onContinue() {
      if (!savedState) return;
      audio.bell();
      state = savedState;
      player.teleportToDistrict(state.at);
      ui.setSeed(currentSeed);
      ui.resetSessionMeta(state);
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
      if (isGated(state.at, target)) {
        const idx = PORTALS.findIndex((_, i) => {
          const a = RING[i]!;
          const b = RING[(i + 1) % RING.length]!;
          return (a === state.at && b === target) || (b === state.at && a === target);
        });
        if (idx >= 0) {
          audio.gate();
          ui.setPanel({ kind: 'gate', portalEvent: { portalIndex: idx, portal: PORTALS[idx]!, targetDistrict: target }, fromMap: true }, state);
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
    onToggleMute() {
      audio.muted = !audio.muted;
      return audio.muted;
    },
    async onShareEnding() {
      const endId = state.ending ?? 'chandragiri';
      const title = ENDING_TEXT[endId].title;
      const url = `${location.origin}${location.pathname}?seed=${currentSeed}`;
      const text = `Scales of Pampapura · Day ${state.day} · ${title} · ${netWorth(state)} panam · Maryada ${state.maryada} · ${state.insights.length}/10 Insights · ${ui.getDiscoveredWonderCount()}/10 Wonders. Beat my market (Seed #${currentSeed}):`;
      return webPlatform.share({ text, url });
    },
    onPanelChanged(panel: ActivePanel) {
      updateMusic(panel);
      if (panel.kind === 'title') cam.setMode('title');
      else if (panel.kind === 'map' && panel.diorama) cam.setMode('map');
      else if (panel.kind !== 'wonder') cam.setMode('play');
    },
  });

  ui.setSeed(currentSeed);

  const input = new InputController(canvas, handheldDeck, {
    onInteract() {
      if (ui.panel.kind === 'none') inspectNearby();
      else if (ui.panel.kind === 'npc' || ui.panel.kind === 'ledger' || ui.panel.kind === 'wonder') {
        ui.setPanel({ kind: 'none' }, state);
      }
    },
    onSecondary() {
      if (ui.panel.kind === 'none') {
        audio.click();
        ui.setPanel({ kind: 'trade' }, state);
      } else if (ui.panel.kind !== 'title' && ui.panel.kind !== 'ending' && ui.panel.kind !== 'destitute') {
        if (ui.panel.kind === 'gate' && !ui.panel.fromMap) {
          player.pushBackFromPortal(ui.panel.portalEvent.portal, state.at);
        }
        ui.setPanel({ kind: 'none' }, state);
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
        ui.setPanel({ kind: 'none' }, state);
      }
    },
    onToggleHandheld: toggleHandheld,
  });

  if (mapOnly) {
    cam.setMode('map');
    uiRoot.innerHTML = `<div class="ht-panel" style="position:fixed;top:10px;left:10px;padding:8px 12px;pointer-events:auto;"><b>Hampi Valley Model (?view=map)</b> <a class="ht-btn" style="margin-left:8px;text-decoration:none;" href="./">Play Game</a></div>`;
  } else {
    cam.setMode('title');
    ui.setPanel({ kind: 'title', hasSave: Boolean(savedState), seed: currentSeed }, state);
    const unlock = () => audio.unlock();
    for (const event of ['pointerdown', 'keydown', 'click']) {
      window.addEventListener(event, unlock, { capture: true, once: true });
    }
  }

  // Project ASI Museum numbered flags onto the 3D Valley Model during Title, Map, or ?view=map modes
  const screenFrame = document.querySelector<HTMLDivElement>('#screen-frame')!;
  const flagsLayer = document.createElement('div');
  flagsLayer.id = 'museum-flags';
  screenFrame.appendChild(flagsLayer);
  const flagNodes = MUSEUM_FLAGS.map((f) => {
    const el = document.createElement('div');
    el.className = 'ht-flag';
    el.innerHTML = `<span>${f.label}</span>`;
    flagsLayer.appendChild(el);
    return { f, el };
  });
  const tmpProj = new THREE.Vector3();

  // Adaptive quality monitor
  let slowAccum = 0;
  let last = performance.now();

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

    // Gameplay movement only when walking freely
    if (!mapOnly && ui.panel.kind === 'none' && !state.ending) {
      const mv = input.getMoveVector();
      const portalEvent = player.step(dt, mv.x, mv.z, state.at);
      if (portalEvent) {
        if (state.stage === 0 || (portalEvent.targetDistrict === 'vitthala_bazaar' && state.stage < 2)) {
          runCommand({ t: 'travel', to: portalEvent.targetDistrict });
          player.pushBackFromPortal(portalEvent.portal, state.at);
        } else if (portalEvent.portal.gate) {
          audio.gate();
          player.pushBackFromPortal(portalEvent.portal, state.at); // however the panel is closed, stay outside
          ui.setPanel({ kind: 'gate', portalEvent }, state);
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
      ui.tick(dt, state, near);
    }

    const speed = Math.hypot(player.vx, player.vz);
    world.update(dt, state, player.x, player.z, player.heading, speed);

    const w = canvas.clientWidth;
    const h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false);
    cam.update(dt, w / h, player.x, player.z, player.vx, player.vz);
    renderer.render(world.scene, cam.camera);

    const showFlags = mapOnly || (ui.panel.kind === 'map' && Boolean(ui.panel.diorama)) || ui.panel.kind === 'title';
    flagsLayer.style.display = showFlags ? '' : 'none';
    if (showFlags) {
      for (const { f, el } of flagNodes) {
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
