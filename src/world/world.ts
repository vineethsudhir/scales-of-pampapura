import * as THREE from 'three';
import { CATALOG } from '../models/catalog.ts';
import { buildModel } from '../models/index.ts';
import { MAT } from '../models/kit.ts';
import { PAL } from '../models/palette.ts';
import { era } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';
import { createMarkerSprite, createPlayerRig } from './actors.ts';
import type { PlayerRig } from './actors.ts';
import { buildCrowds } from './crowds.ts';
import type { CrowdRig } from './crowds.ts';
import { PLACES } from './layout.ts';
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

const WATCH_MOODS: Record<number, WatchMood> = {
  4: { sunColor: 0xffd2a0, skyColor: 0xf7dcb0, sunIntensity: 2.3, hemiIntensity: 1.5, sunPos: [-75, 55, 45], glowIntensity: 0.2 },
  3: { sunColor: 0xfff4e0, skyColor: 0xe6cfa0, sunIntensity: 2.7, hemiIntensity: 1.7, sunPos: [-45, 95, 35], glowIntensity: 0 },
  2: { sunColor: 0xffe2b0, skyColor: 0xefc98f, sunIntensity: 2.5, hemiIntensity: 1.6, sunPos: [25, 78, 42], glowIntensity: 0.15 },
  1: { sunColor: 0xff9a5c, skyColor: 0xd98a5f, sunIntensity: 2.0, hemiIntensity: 1.2, sunPos: [78, 42, 40], glowIntensity: 1.4 },
  0: { sunColor: 0x8fa0d8, skyColor: 0x2c2f4a, sunIntensity: 0.9, hemiIntensity: 0.65, sunPos: [40, 65, -30], glowIntensity: 2.2 },
};

export interface WorldScene {
  scene: THREE.Scene;
  player: PlayerRig;
  update(dt: number, state: SimState, px: number, pz: number, heading: number, speed: number): void;
}

export function buildWorld(): WorldScene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAL.sand);
  scene.fog = new THREE.FogExp2(PAL.sand, 0.0014);

  const hemi = new THREE.HemisphereLight(0xfff1d6, 0x9a6a43, 1.6);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffe2b0, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0005;
  Object.assign(sun.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 1, far: 300 });
  sun.position.set(-55, 85, 40);
  scene.add(sun);

  const terrain: TerrainRig = buildTerrain();
  scene.add(terrain.group);

  const scatter = buildScatter();
  scene.add(scatter);

  const markers: { obj: THREE.Object3D; baseY: number; phase: number }[] = [];
  const animatedProps: { kind: 'coracle' | 'horse' | 'npc'; obj: THREE.Object3D; baseY: number; phase: number }[] = [];

  for (let idx = 0; idx < PLACES.length; idx++) {
    const p = PLACES[idx]!;
    const g = buildModel(p.m, { seed: p.seed ?? idx + 1, ...(p.variant ? { variant: p.variant } : {}) });
    g.position.set(p.x, 0, p.z);
    g.rotation.y = p.ry ?? 0;
    scene.add(g);

    const meta = CATALOG[p.m];
    if (p.m.startsWith('npc_')) {
      const marker = createMarkerSprite('npc');
      marker.position.set(p.x, meta.h + 0.75, p.z);
      scene.add(marker);
      markers.push({ obj: marker, baseY: meta.h + 0.75, phase: idx * 0.9 });
      animatedProps.push({ kind: 'npc', obj: g, baseY: 0, phase: idx * 1.1 });
    } else if (p.m.startsWith('stall_') || p.m === 'guild_hall') {
      const marker = createMarkerSprite(p.m === 'guild_hall' ? 'guild' : 'stall');
      marker.position.set(p.x, meta.h + 0.85, p.z);
      scene.add(marker);
      markers.push({ obj: marker, baseY: meta.h + 0.85, phase: idx * 0.7 });
    } else if (p.m in WONDERS && p.m !== 'gateway_zigzag') {
      const marker = createMarkerSprite('wonder');
      const yPos = Math.max(2.2, meta.h + 1.1);
      marker.position.set(p.x, yPos, p.z);
      scene.add(marker);
      markers.push({ obj: marker, baseY: yPos, phase: idx * 0.55 });
    } else if (p.m === 'coracle') {
      g.position.y = -0.22;
      animatedProps.push({ kind: 'coracle', obj: g, baseY: -0.22, phase: 0.4 });
    } else if (p.m === 'warhorse') {
      animatedProps.push({ kind: 'horse', obj: g, baseY: 0, phase: 1.7 });
    }
  }

  const crowds: CrowdRig = buildCrowds();
  scene.add(crowds.group);

  const player = createPlayerRig();
  scene.add(player.group);

  const curSky = new THREE.Color(PAL.sand);
  const targetSky = new THREE.Color(PAL.sand);
  const curSun = new THREE.Color(0xffe2b0);
  const targetSun = new THREE.Color(0xffe2b0);
  const targetSunPos = new THREE.Vector3(-55, 85, 40);
  let elapsed = 0;

  return {
    scene,
    player,
    update(dt: number, state: SimState, px: number, pz: number, heading: number, speed: number) {
      elapsed += dt;
      terrain.update(elapsed);
      crowds.update(dt, era(state.day));
      player.sync(state, px, pz, heading, speed, dt);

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
        }
      }

      // Smoothly transition lighting by watch + era mood
      const mood = WATCH_MOODS[Math.max(0, Math.min(4, state.watches))] ?? WATCH_MOODS[3]!;
      const curEra = era(state.day);
      targetSky.setHex(mood.skyColor);
      targetSun.setHex(mood.sunColor);
      if (curEra === 1) targetSky.lerp(new THREE.Color(0xdfd2b8), 0.16);
      if (curEra === 3) {
        targetSky.lerp(new THREE.Color(0x6d6562), 0.28);
        targetSun.lerp(new THREE.Color(0xd8a888), 0.25);
      }

      const blend = 1 - Math.exp(-dt * 2.5);
      curSky.lerp(targetSky, blend);
      curSun.lerp(targetSun, blend);
      scene.background = curSky;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(curSky);
        scene.fog.density = curEra === 3 ? 0.0022 : 0.0011;
      }
      sun.color.copy(curSun);
      sun.intensity += (mood.sunIntensity - sun.intensity) * blend;
      hemi.intensity += (mood.hemiIntensity - hemi.intensity) * blend;
      targetSunPos.set(...mood.sunPos);
      sun.position.lerp(targetSunPos, blend);
      MAT.glow.emissiveIntensity += (mood.glowIntensity - MAT.glow.emissiveIntensity) * blend;
    },
  };
}
