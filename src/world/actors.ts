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
  /** Indoors the cart waits at the door. */
  sync(state: SimState, x: number, z: number, heading: number, speed: number, dt: number, indoors?: boolean): void;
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
    sync(state: SimState, x: number, z: number, heading: number, speed: number, dt: number, indoors = false) {
      const cart = indoors ? 0 : state.cart;
      if (cart !== currentCart) rebuild(cart);
      group.position.x = x;
      group.position.z = z;
      group.rotation.y = heading;

      if (speed > 0.15) {
        walkPhase += dt * speed * 1.8;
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
      group.position.y = (indoors ? 0 : groundY(x, z)) + bob;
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
export function createMarkerSprite(kind: 'npc' | 'stall' | 'door' | 'wonder'): THREE.Group {
  const g = new THREE.Group();
  const color =
    kind === 'npc' ? PAL.gold : kind === 'door' ? PAL.vermilion : kind === 'wonder' ? PAL.gemCyan : PAL.cream;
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

export interface GuideRig {
  group: THREE.Group;
  /** The beacon stands at `to`, `h` high; the arrow points at `turn`, the next corner on the way. null hides both. */
  sync(to: { x: number; z: number; h: number; turn: { x: number; z: number } } | null, px: number, pz: number, elapsed: number, dt: number): void;
}

/** The whole tutorial: a golden arrow on the ground beside the trader, and a beacon over the place it points to. */
export function createGuideRig(): GuideRig {
  const group = new THREE.Group();
  group.name = 'guide';
  const glow = (color: number, opacity: number) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, fog: false });

  const arrow = new THREE.Group();
  arrow.name = 'guide_arrow';
  const head = (k: number, color: number, y: number) => {
    const shape = new THREE.Shape([[0, 1.15], [0.95, -0.15], [0.36, -0.15], [0.36, -1], [-0.36, -1], [-0.36, -0.15], [-0.95, -0.15]].map(([x, z]) => new THREE.Vector2(x! * k, z! * k)));
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(Math.PI / 2), glow(color, 1));
    m.position.y = y;
    return m;
  };
  arrow.add(head(1.18, PAL.ink, 0), head(0.96, PAL.gold, 0.03));

  const beacon = new THREE.Group();
  beacon.name = 'guide_beacon';
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 16, 12, 1, true).translate(0, 8, 0), glow(PAL.gold, 0.3));
  const pointer = new THREE.Group();
  for (const [r, h, color] of [[1.15, 2, PAL.ink], [0.85, 1.5, PAL.gold]] as const) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 4).rotateX(Math.PI), glow(color, 1));
    cone.renderOrder = color === PAL.gold ? 2 : 1;
    pointer.add(cone);
  }
  beacon.add(shaft, pointer);
  group.add(arrow, beacon);

  let yaw = 0;
  return {
    group,
    sync(to, px, pz, elapsed, dt) {
      group.visible = to !== null;
      if (!to) return;
      const want = Math.atan2(to.turn.x - px, to.turn.z - pz);
      yaw += Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)) * Math.min(1, dt * 9);
      const reach = 2.3 + Math.sin(elapsed * 4) * 0.22;
      arrow.visible = Math.hypot(to.x - px, to.z - pz) > 4.5; // close enough: the beacon says the rest
      arrow.position.set(px + Math.sin(yaw) * reach, groundY(px, pz) + 0.16, pz + Math.cos(yaw) * reach);
      arrow.rotation.y = yaw;
      beacon.position.set(to.x, 0, to.z);
      pointer.position.y = to.h + 2.4 + Math.sin(elapsed * 3) * 0.4;
      pointer.rotation.y = elapsed * 1.4;
    },
  };
}
