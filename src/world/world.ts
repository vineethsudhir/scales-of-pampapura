import * as THREE from 'three';
import { PLAY_PITCH } from '../engine/camera.ts';
import { CATALOG } from '../models/catalog.ts';
import { buildModel } from '../models/index.ts';
import { MAT } from '../models/kit.ts';
import { PAL } from '../models/palette.ts';
import type { HomeId, SeasonId } from '../sim/data.ts';
import { cityTier, seasonOf } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';
import { createGuideRig, createMarkerSprite, createPlayerRig } from './actors.ts';
import type { PlayerRig } from './actors.ts';
import { buildCrowds } from './crowds.ts';
import type { CrowdRig } from './crowds.ts';
import { buildCity } from './city.ts';
import { buildBarricades } from './barricades.ts';
import { arrowPoint, guidePoint } from './guide.ts';
import { buildInterior } from './interiors.ts';
import type { Interior } from './interiors.ts';
import { DOORS, PLACES } from './layout.ts';
import type { InteriorKind } from './layout.ts';
import { buildTerrain } from './terrain.ts';
import type { TerrainRig } from './terrain.ts';
import { buildScatter } from './scatter.ts';
import { WONDERS } from '../ui/wonders.ts';

interface WatchMood {
  sunColor: number;
  skyColor: number;
  sunIntensity: number;
  hemiIntensity: number;
  sunPos: [number, number, number];
  glowIntensity: number;
}

// True North-Up: +X = East (sunrise), -X = West (sunset). Calm daylight curve across watches 4..2.
const WATCH_MOODS: Record<number, WatchMood> = {
  4: { sunColor: 0xffe0b5, skyColor: 0xf4dfb8, sunIntensity: 2.35, hemiIntensity: 1.55, sunPos: [80, 56, 36], glowIntensity: 0.15 },
  3: { sunColor: 0xfff5e4, skyColor: 0xead6b0, sunIntensity: 2.65, hemiIntensity: 1.68, sunPos: [26, 98, 28], glowIntensity: 0 },
  2: { sunColor: 0xffe6bc, skyColor: 0xecd09e, sunIntensity: 2.45, hemiIntensity: 1.58, sunPos: [-32, 84, 34], glowIntensity: 0.12 },
  1: { sunColor: 0xffa86a, skyColor: 0xdd9a70, sunIntensity: 2.05, hemiIntensity: 1.25, sunPos: [-82, 44, 38], glowIntensity: 1.35 },
  0: { sunColor: 0x94a8de, skyColor: 0x323654, sunIntensity: 0.95, hemiIntensity: 0.7, sunPos: [-48, 68, -28], glowIntensity: 2.1 },
};

const SEASON_MOOD: Record<SeasonId, { sky: number; sun: number; mix: number; light: number; fog: number; glow: number }> = {
  summer:   { sky: 0xf0c27a, sun: 0xffd08a, mix: 0.18, light: 1.08, fog: 0.0007, glow: 0 },    // warm, bright ochre
  monsoon:  { sky: 0x9fb0b4, sun: 0xc8d4dc, mix: 0.42, light: 0.74, fog: 0.0018, glow: 0.3 },  // cool, overcast, misty
  festival: { sky: 0xf2a45a, sun: 0xffb870, mix: 0.24, light: 1, fog: 0.0009, glow: 0.9 },     // amber lamps everywhere
  harvest:  { sky: 0xf3d488, sun: 0xffe7a6, mix: 0.2, light: 1.02, fog: 0.0006, glow: 0 },     // golden and crisp
};

const MORNING = new THREE.Color(0xdfd2b8);
const DUST = new THREE.Color(0xc08a5c);
const LOW_SUN = new THREE.Color(0xe0a070);

/** Puts the sun far enough out that its shadows cover the whole valley. */
const SUN_REACH = 1.4;
/** Height of the trader's head, the part that has to stay in view. */
const HEAD_Y = 2;
/** Seconds between checks for a building in front of the trader. */
const HIDDEN_EVERY = 0.1;

export interface WorldScene {
  scene: THREE.Scene;
  player: PlayerRig;
  /** Takes the trader into a room, built on the first visit. null: back outside. */
  setInside(kind: InteriorKind | null, home?: HomeId): Interior | null;
  update(dt: number, state: SimState, px: number, pz: number, heading: number, speed: number, showGuide?: boolean): void;
  /** A guard has started to lift the bar on this portal */
  onBarLift: (portal: number) => void;
}

export function buildWorld(): WorldScene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAL.sand);
  scene.fog = new THREE.FogExp2(PAL.sand, 0.001);

  const hemi = new THREE.HemisphereLight(0xfff1d6, 0x9a6a43, 1.6);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffe2b0, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0005;
  Object.assign(sun.shadow.camera, { left: -128, right: 128, top: 128, bottom: -128, near: 1, far: 420 });
  sun.position.set(80, 56, 36).multiplyScalar(SUN_REACH);
  scene.add(sun);

  const exterior = new THREE.Group();
  exterior.name = 'exterior_valley';
  scene.add(exterior);

  const terrain: TerrainRig = buildTerrain();
  exterior.add(terrain.group);

  const scatter = buildScatter();
  exterior.add(scatter);

  const buildings: THREE.Object3D[] = [];
  const markers: { obj: THREE.Object3D; baseY: number; phase: number }[] = [];
  const animatedProps: { kind: 'coracle' | 'horse' | 'npc' | 'boat' | 'banner'; obj: THREE.Object3D; baseY: number; phase: number }[] = [];

  for (let idx = 0; idx < PLACES.length; idx++) {
    const p = PLACES[idx]!;
    if (p.m === 'player_stand' || p.m === 'house_residence') continue; // city.ts: they change with their owner
    const g = buildModel(p.m, { seed: p.seed ?? idx + 1, ...(p.variant ? { variant: p.variant } : {}) });
    g.position.set(p.x, 0, p.z);
    g.rotation.y = p.ry ?? 0;
    exterior.add(g);

    const meta = CATALOG[p.m];
    if (!p.m.startsWith('npc_') && meta.h > HEAD_Y) buildings.push(g);
    if (p.m.startsWith('npc_')) {
      const marker = createMarkerSprite('npc');
      marker.position.set(p.x, meta.h + 0.75, p.z);
      exterior.add(marker);
      markers.push({ obj: marker, baseY: meta.h + 0.75, phase: idx * 0.9 });
      animatedProps.push({ kind: 'npc', obj: g, baseY: 0, phase: idx * 1.1 });
    } else if (p.m.startsWith('stall_') || (p.m in DOORS && !(p.m in WONDERS))) {
      const marker = createMarkerSprite(p.m in DOORS ? 'door' : 'stall');
      marker.position.set(p.x, meta.h + 0.85, p.z);
      exterior.add(marker);
      markers.push({ obj: marker, baseY: meta.h + 0.85, phase: idx * 0.7 });
    } else if (p.m in WONDERS && p.m !== 'gateway_zigzag') {
      const marker = createMarkerSprite('wonder');
      const yPos = Math.max(2.2, meta.h + 1.1);
      marker.position.set(p.x, yPos, p.z);
      exterior.add(marker);
      markers.push({ obj: marker, baseY: yPos, phase: idx * 0.55 });
    } else if (p.m === 'coracle') {
      g.position.y = -0.22;
      animatedProps.push({ kind: 'coracle', obj: g, baseY: -0.22, phase: 0.4 });
    } else if (p.m === 'warhorse') {
      animatedProps.push({ kind: 'horse', obj: g, baseY: 0, phase: 1.7 });
    } else if (p.m === 'coracle_jetty' || p.m === 'anegundi_bastion') {
      const part = g.getObjectByName(p.m === 'coracle_jetty' ? 'boat' : 'banner');
      if (part) animatedProps.push({ kind: p.m === 'coracle_jetty' ? 'boat' : 'banner', obj: part, baseY: part.position.y, phase: idx * 0.8 });
      if (p.m === 'coracle_jetty') { // the way over the river
        const marker = createMarkerSprite('door');
        marker.position.set(p.x, meta.h + 0.85, p.z);
        exterior.add(marker);
        markers.push({ obj: marker, baseY: meta.h + 0.85, phase: idx * 0.7 });
      }
    }
  }

  const city = buildCity();
  exterior.add(city.group);
  buildings.push(...city.solid);

  // Whoever rents the stand at the foot of Hemakuta also sells garlands at the top
  const garlands = exterior.getObjectByName('garlands')!;
  const seller = buildModel('npc_broker', { seed: 5, variant: 'musician' });
  seller.position.z = -0.9;
  garlands.add(seller);

  const crowds: CrowdRig = buildCrowds();
  exterior.add(crowds.group);

  const barricades = buildBarricades();
  exterior.add(barricades.group);

  const player = createPlayerRig();
  scene.add(player.group);

  const guide = createGuideRig();
  exterior.add(guide.group);

  const rooms = new Map<string, Interior>();
  let inside: Interior | null = null;
  const interiorBg = new THREE.Color(0x2a1d18);

  const curSky = new THREE.Color(PAL.sand);
  const targetSky = new THREE.Color(PAL.sand);
  const tint = new THREE.Color();
  const curSun = new THREE.Color(0xffe2b0);
  const targetSun = new THREE.Color(0xffe2b0);
  const targetSunPos = sun.position.clone();
  let elapsed = 0;

  const toCamera = new THREE.Vector3(0, Math.sin(PLAY_PITCH), Math.cos(PLAY_PITCH));
  const sight = new THREE.Raycaster();
  const head = new THREE.Vector3();
  let hiddenIn = 0;

  const world: WorldScene = {
    scene,
    player,
    onBarLift: () => {},
    setInside(kind, home) {
      if (inside) scene.remove(inside.group);
      inside = null;
      if (kind) {
        const key = kind === 'home' ? `home:${home}` : kind;
        inside = rooms.get(key) ?? buildInterior(kind, home);
        rooms.set(key, inside);
        scene.add(inside.group);
      }
      exterior.visible = !inside;
      return inside;
    },
    update(dt: number, state: SimState, px: number, pz: number, heading: number, speed: number, showGuide = true) {
      elapsed += dt;
      player.sync(state, px, pz, heading, speed, dt, inside !== null);
      if (inside) {
        player.setHidden(false);
        hiddenIn = 0;
        inside.update(elapsed, state);
        scene.background = interiorBg;
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.copy(interiorBg);
          scene.fog.density = 0.0004;
        }
        MAT.glow.emissiveIntensity = 1.6;
        return;
      }
      hiddenIn -= dt;
      if (hiddenIn <= 0) {
        hiddenIn = HIDDEN_EVERY;
        sight.set(head.copy(player.group.position).setY(player.group.position.y + HEAD_Y), toCamera);
        player.setHidden(sight.intersectObjects(buildings, true).length > 0);
      }
      terrain.update(elapsed);
      const tier = cityTier(state);
      crowds.update(dt, tier);
      city.update(dt, elapsed, state);
      garlands.visible = state.stands.hampi_bazaar !== undefined;
      barricades.update(dt, elapsed, state, px, pz);

      const to = showGuide ? guidePoint(state) : null;
      guide.sync(to && { x: to.x, z: to.z, h: to.place ? CATALOG[to.place.m].h : 4, turn: arrowPoint(to, px, pz) }, px, pz, elapsed, dt);

      // Animate markers & ambient props
      for (const mk of markers) {
        mk.obj.position.y = mk.baseY + Math.sin(elapsed * 3.0 + mk.phase) * 0.18;
        mk.obj.rotation.y = elapsed * 1.6 + mk.phase;
      }
      for (const prop of animatedProps) {
        if (prop.kind === 'coracle') {
          prop.obj.position.y = prop.baseY + Math.sin(elapsed * 1.8 + prop.phase) * 0.06;
          prop.obj.rotation.z = Math.sin(elapsed * 1.1) * 0.05;
        } else if (prop.kind === 'npc') {
          const head = prop.obj.getObjectByName('head');
          if (head) head.rotation.y = Math.sin(elapsed * 1.2 + prop.phase) * 0.16;
        } else if (prop.kind === 'horse') {
          const head = prop.obj.getObjectByName('head');
          if (head) head.rotation.x = Math.sin(elapsed * 1.5 + prop.phase) * 0.08;
        } else if (prop.kind === 'boat') {
          prop.obj.position.y = prop.baseY + Math.sin(elapsed * 1.8 + prop.phase) * 0.06;
          prop.obj.rotation.z = Math.sin(elapsed * 1.1 + prop.phase) * 0.05;
        } else {
          prop.obj.rotation.y = Math.sin(elapsed * 1.6 + prop.phase) * 0.14;
        }
      }

      // Smoothly transition lighting by watch, season and city tier: clear mornings at first, dust and a low sun at the end
      const mood = WATCH_MOODS[Math.max(0, Math.min(4, state.watches))] ?? WATCH_MOODS[3]!;
      const season = SEASON_MOOD[seasonOf(state.day)];
      targetSky.setHex(mood.skyColor).lerp(tint.setHex(season.sky), season.mix);
      targetSun.setHex(mood.sunColor).lerp(tint.setHex(season.sun), season.mix);
      if (tier === 1) targetSky.lerp(MORNING, 0.16);
      if (tier === 4) {
        targetSky.lerp(DUST, 0.3);
        targetSun.lerp(LOW_SUN, 0.3);
      }

      const blend = 1 - Math.exp(-dt * 0.65);
      curSky.lerp(targetSky, blend);
      curSun.lerp(targetSun, blend);
      scene.background = curSky;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(curSky);
        scene.fog.density += (Math.max(season.fog, tier === 4 ? 0.0015 : 0.0008) - scene.fog.density) * blend;
      }
      sun.color.copy(curSun);
      sun.intensity += (mood.sunIntensity * season.light - sun.intensity) * blend;
      hemi.intensity += (mood.hemiIntensity * season.light - hemi.intensity) * blend;
      targetSunPos.set(...mood.sunPos).multiplyScalar(SUN_REACH);
      sun.position.lerp(targetSunPos, blend);
      MAT.glow.emissiveIntensity += (mood.glowIntensity + season.glow - MAT.glow.emissiveIntensity) * blend;
    },
  };
  barricades.onLift = (i) => world.onBarLift(i);
  return world;
}
