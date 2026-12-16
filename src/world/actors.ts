import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { PAL } from '../models/palette.ts';
import { CARTS } from '../sim/data.ts';
import { load } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';

const SILHOUETTE_MAT = new THREE.MeshBasicMaterial({
  color: PAL.vermilion,
  transparent: true,
  opacity: 0.45,
  depthFunc: THREE.GreaterDepth,
  depthWrite: false,
});

function addSilhouettePass(group: THREE.Group) {
  const clones: { parent: THREE.Object3D; mesh: THREE.Mesh }[] = [];
  group.traverse((c) => {
    if (c instanceof THREE.Mesh && c.parent) {
      const m = new THREE.Mesh(c.geometry, SILHOUETTE_MAT);
      m.position.copy(c.position);
      m.rotation.copy(c.rotation);
      m.scale.copy(c.scale);
      m.renderOrder = 2;
      clones.push({ parent: c.parent, mesh: m });
    }
  });
  for (const { parent, mesh } of clones) parent.add(mesh);
}

export interface PlayerRig {
  group: THREE.Group;
  sync(state: SimState, x: number, z: number, heading: number, speed: number, dt: number): void;
}

export function createPlayerRig(): PlayerRig {
  const group = new THREE.Group();
  group.name = 'player_root';

  let currentCart = -1;
  let model: THREE.Group | null = null;
  let legL: THREE.Object3D | null = null;
  let legR: THREE.Object3D | null = null;
  let armL: THREE.Object3D | null = null;
  let armR: THREE.Object3D | null = null;
  let cargo: THREE.Object3D | null = null;
  let wheelL: THREE.Object3D | null = null;
  let wheelR: THREE.Object3D | null = null;
  let walkPhase = 0;

  const rebuild = (cartIndex: number) => {
    if (model) group.remove(model);
    const variant = CARTS[cartIndex]?.id ?? 'backpack';
    model = buildModel('player_trader', { seed: 1, variant });
    addSilhouettePass(model);
    group.add(model);
    legL = model.getObjectByName('legL') ?? null;
    legR = model.getObjectByName('legR') ?? null;
    armL = model.getObjectByName('armL') ?? null;
    armR = model.getObjectByName('armR') ?? null;
    cargo = model.getObjectByName('cargo') ?? null;
    wheelL = model.getObjectByName('wheelL') ?? null;
    wheelR = model.getObjectByName('wheelR') ?? null;
    currentCart = cartIndex;
  };

  rebuild(0);

  return {
    group,
    sync(state: SimState, x: number, z: number, heading: number, speed: number, dt: number) {
      if (state.cart !== currentCart) rebuild(state.cart);
      group.position.x = x;
      group.position.z = z;
      group.rotation.y = heading;

      if (speed > 0.15) {
        walkPhase += dt * speed * 2.2;
        const swing = Math.sin(walkPhase) * 0.58;
        if (legL) legL.rotation.x = swing;
        if (legR) legR.rotation.x = -swing;
        if (armL) armL.rotation.x = -swing * 0.65;
        if (armR) armR.rotation.x = swing * 0.65;
        if (wheelL) wheelL.rotation.x += dt * speed * 2.5;
        if (wheelR) wheelR.rotation.x += dt * speed * 2.5;
        group.position.y = Math.abs(Math.sin(walkPhase)) * 0.08;
      } else {
        if (legL) legL.rotation.x *= 0.8;
        if (legR) legR.rotation.x *= 0.8;
        if (armL) armL.rotation.x *= 0.8;
        if (armR) armR.rotation.x *= 0.8;
        group.position.y *= 0.8;
      }

      if (cargo) {
        const cap = Math.max(1, CARTS[state.cart]?.cap ?? 20);
        const ratio = Math.min(1, load(state) / cap);
        cargo.scale.y = 0.2 + ratio * 0.8;
      }
    },
  };
}

/** Floating Pokemon-style golden marker above interactable NPCs, stalls, Guild Hall, and Architectural Wonders */
export function createMarkerSprite(kind: 'npc' | 'stall' | 'guild' | 'wonder'): THREE.Group {
  const g = new THREE.Group();
  const color =
    kind === 'npc' ? PAL.gold : kind === 'guild' ? PAL.vermilion : kind === 'wonder' ? PAL.gemCyan : PAL.cream;
  const mat = new THREE.MeshBasicMaterial({ color });
  if (kind === 'npc') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 0.16), mat);
    bar.position.y = 0.25;
    const dot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), mat);
    dot.position.y = -0.14;
    g.add(bar, dot);
  } else if (kind === 'wonder') {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), mat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 6, 16), new THREE.MeshBasicMaterial({ color: PAL.gold }));
    ring.rotation.x = Math.PI / 2;
    g.add(star, ring);
  } else {
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), mat);
    g.add(diamond);
  }
  return g;
}
