import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { PAL } from '../models/palette.ts';
import { CARTS } from '../sim/data.ts';
import { load } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';
import { groundY } from './layout.ts';

export interface PlayerRig {
  group: THREE.Group;
  setHidden(hidden: boolean): void;
  sync(state: SimState, x: number, z: number, heading: number, speed: number, dt: number): void;
}

export function createPlayerRig(): PlayerRig {
  const group = new THREE.Group();
  group.name = 'player_root';

  // Soft ground shadow + thin gold foot ring; nothing is ever drawn over the character itself
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 20),
    new THREE.MeshBasicMaterial({ color: PAL.ink, transparent: true, opacity: 0.22, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.8, 24),
    new THREE.MeshBasicMaterial({ color: PAL.gold, transparent: true, opacity: 0.52, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  // Pointer above the head, shown through walls only while a building hides the trader
  const pointer = new THREE.Group();
  pointer.name = 'hidden_pointer';
  const pointerCone = (radius: number, height: number, color: number | string, order: number) => {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(radius, height, 16),
      new THREE.MeshBasicMaterial({ color, transparent: true, depthTest: false, depthWrite: false }),
    );
    cone.rotation.x = Math.PI;
    cone.renderOrder = order;
    return cone;
  };
  pointer.add(pointerCone(0.56, 1.0, PAL.ink, 2), pointerCone(0.38, 0.68, PAL.gold, 3));
  pointer.position.y = 3.4;
  pointer.visible = false;
  group.add(shadow, ring, pointer);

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
  let bob = 0;

  const rebuild = (cartIndex: number) => {
    if (model) group.remove(model);
    const variant = CARTS[cartIndex]?.id ?? 'backpack';
    model = buildModel('player_trader', { seed: 1, variant });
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
    setHidden(hidden: boolean) {
      pointer.visible = hidden;
    },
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
        bob = Math.abs(Math.sin(walkPhase)) * 0.08;
      } else {
        if (legL) legL.rotation.x *= 0.8;
        if (legR) legR.rotation.x *= 0.8;
        if (armL) armL.rotation.x *= 0.8;
        if (armR) armR.rotation.x *= 0.8;
        bob *= 0.8;
      }
      group.position.y = groundY(x, z) + bob;
      shadow.position.y = 0.03 - bob;
      ring.position.y = 0.04 - bob;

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
