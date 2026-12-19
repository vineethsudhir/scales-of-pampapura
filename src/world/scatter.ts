import * as THREE from 'three';
import { CATALOG } from '../models/catalog.ts';
import { buildModel } from '../models/index.ts';
import { rng } from '../models/kit.ts';
import type { ModelId } from '../models/types.ts';
import { BARRIERS, DOORS, doorstep, KAMALAPURA_TANK, MATANGA, PLACES, PORTALS, RIVER_Z, riverNorthBankZ, ROAD_HALF, ROADS, WORLD } from './layout.ts';

function firstMesh(group: THREE.Group): THREE.Mesh | null {
  let found: THREE.Mesh | null = null;
  group.traverse((c) => {
    if (!found && c instanceof THREE.Mesh) found = c;
  });
  return found;
}

function makeInstanced(
  id: ModelId,
  transforms: readonly { x: number; y?: number; z: number; ry?: number; sx?: number; sy?: number; sz?: number }[],
  variant?: string,
  seed = 1,
): THREE.InstancedMesh | null {
  if (transforms.length === 0) return null;
  const g = buildModel(id, { seed, ...(variant ? { variant } : {}) });
  const m = firstMesh(g);
  if (!m) return null;
  const im = new THREE.InstancedMesh(m.geometry, m.material, transforms.length);
  im.name = `instanced:${id}${variant ? `:${variant}` : ''}`;
  im.castShadow = m.castShadow;
  im.receiveShadow = m.receiveShadow;
  const dummy = new THREE.Object3D();
  transforms.forEach((t, i) => {
    dummy.position.set(t.x, t.y ?? 0, t.z);
    dummy.rotation.set(0, t.ry ?? 0, 0);
    dummy.scale.set(t.sx ?? 1, t.sy ?? 1, t.sz ?? 1);
    dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix);
  });
  im.instanceMatrix.needsUpdate = true;
  return im;
}

function distToSeg(px: number, pz: number, x0: number, z0: number, x1: number, z1: number): number {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const l2 = dx * dx + dz * dz;
  if (l2 === 0) return Math.hypot(px - x0, pz - z0);
  const t = Math.max(0, Math.min(1, ((px - x0) * dx + (pz - z0) * dz) / l2));
  return Math.hypot(px - (x0 + t * dx), pz - (z0 + t * dz));
}

function isClearForProp(x: number, z: number, pad: number): boolean {
  if (x < WORLD.minX + 2.5 || x > WORLD.maxX - 2.5 || z < RIVER_Z + 2.2 || z > WORLD.maxZ - 3.5) return false;
  // Keep Kamalapura Tank clear
  if (x >= KAMALAPURA_TANK.x0 - 2 && x <= KAMALAPURA_TANK.x1 + 2 && z >= KAMALAPURA_TANK.z0 - 2 && z <= KAMALAPURA_TANK.z1 + 2) return false;
  for (const poly of ROADS) {
    for (let i = 0; i < poly.length - 1; i++) {
      const [x0, z0] = poly[i]!;
      const [x1, z1] = poly[i + 1]!;
      if (distToSeg(x, z, x0, z0, x1, z1) < ROAD_HALF + 1.2 + pad) return false;
    }
  }
  for (const b of BARRIERS) {
    const [x0, z0, x1, z1] = b.line;
    if (distToSeg(x, z, x0, z0, x1, z1) < 2.2 + pad) return false;
  }
  for (const po of PORTALS) {
    if (Math.hypot(x - po.x, z - po.z) < po.half + 3 + pad) return false;
  }
  for (const p of PLACES) {
    const meta = CATALOG[p.m];
    const rad = Math.max(meta.w, meta.d) * 0.55 + pad;
    if (Math.hypot(x - p.x, z - p.z) < rad) return false;
    const [dx, dz] = doorstep(p); // no palm between a front door and the eye
    if (p.m in DOORS && Math.hypot(x - dx, z - dz - 1) < 3.5 + pad) return false;
  }
  return true;
}

export function buildScatter(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'scatter';
  const rand = rng(1509);

  const walls: { x: number; z: number; ry: number; sx: number }[] = [];
  const rockA: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const rockB: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const rockC: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];

  for (const b of BARRIERS) {
    const [x0, z0, x1, z1] = b.line;
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const ry = Math.atan2(-dz, dx);

    if (b.kind === 'wall') {
      const count = Math.max(1, Math.round(len / 8));
      const segLen = len / count;
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        walls.push({ x: x0 + dx * t, z: z0 + dz * t, ry, sx: segLen / 8 });
      }
    } else {
      const step = 3.2;
      const count = Math.max(1, Math.ceil(len / step));
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const entry = {
          x: x0 + dx * t + (rand() - 0.5) * 0.4,
          z: z0 + dz * t + (rand() - 0.5) * 0.4,
          ry: rand() * Math.PI * 2,
          sx: 0.72 + rand() * 0.25,
          sy: 0.85 + rand() * 0.55,
          sz: 0.72 + rand() * 0.25,
        };
        const pick = i % 3;
        if (pick === 0) rockA.push(entry);
        else if (pick === 1) rockB.push(entry);
        else rockC.push(entry);
      }
    }
  }

  const addInst = (im: THREE.InstancedMesh | null) => {
    if (im) group.add(im);
  };
  addInst(makeInstanced('wall_segment', walls));
  addInst(makeInstanced('boulder_cluster', rockA, 'a', 11));
  addInst(makeInstanced('boulder_cluster', rockB, 'b', 22));
  addInst(makeInstanced('boulder_cluster', rockC, 'c', 33));

  const palms: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const bananas: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const banyans: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const singles: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];

  for (let i = 0; i < 960; i++) {
    const x = WORLD.minX + 3 + rand() * (WORLD.maxX - WORLD.minX - 6);
    const z = RIVER_Z + 2.5 + rand() * (WORLD.maxZ - RIVER_Z - 6);
    if (!isClearForProp(x, z, 1.4)) continue;

    // Tungabhadra northern riverbank coconut palms
    if (z < RIVER_Z + 11 && palms.length < 72) {
      const s = 0.85 + rand() * 0.35;
      palms.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
      continue;
    }
    // Krishna Bazaar & Hiriya Canal irrigated banana & coconut groves
    if (x < MATANGA.x0 - 2 && z > -2 && z < MATANGA.z1 - 1) {
      if (rand() < 0.65 && bananas.length < 76) {
        const s = 0.85 + rand() * 0.35;
        bananas.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
      } else if (palms.length < 112) {
        const s = 0.85 + rand() * 0.35;
        palms.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
      }
      continue;
    }
    // Shady banyans in Royal Centre & Moorish Quarter lawns
    if (banyans.length < 16 && isClearForProp(x, z, 4.2) && rand() < 0.14) {
      const s = 0.85 + rand() * 0.25;
      banyans.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
      continue;
    }
    // Iconic Eastern Dharwar weathered granite boulders
    if (singles.length < 120 && rand() < 0.45) {
      singles.push({
        x,
        z,
        ry: rand() * Math.PI * 2,
        sx: 0.7 + rand() * 0.75,
        sy: 0.6 + rand() * 0.65,
        sz: 0.7 + rand() * 0.75,
      });
    } else if (palms.length < 150 && rand() < 0.35) {
      const s = 0.8 + rand() * 0.35;
      palms.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
    }
  }

  // Far-bank Anjanadri boulders across the northern Tungabhadra, west of Anegundi's lanes
  for (let i = 0; i < 60; i++) {
    const x = WORLD.minX + 4 + rand() * (24 - WORLD.minX);
    const z = riverNorthBankZ(x) - 4 - rand() * 34;
    singles.push({
      x,
      z,
      ry: rand() * Math.PI * 2,
      sx: 1.0 + rand() * 1.2,
      sy: 0.9 + rand() * 1.1,
      sz: 1.0 + rand() * 1.2,
    });
  }

  addInst(makeInstanced('tree_palm', palms, 'default', 41));
  addInst(makeInstanced('tree_banana', bananas, 'default', 52));
  addInst(makeInstanced('tree_banyan', banyans, 'default', 63));
  addInst(makeInstanced('boulder_single', singles, 'default', 74));

  return group;
}
