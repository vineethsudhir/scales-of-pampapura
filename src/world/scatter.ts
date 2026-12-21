import * as THREE from 'three';
import { CATALOG } from '../models/catalog.ts';
import { buildModel } from '../models/index.ts';
import { Kit, rng } from '../models/kit.ts';
import type { ModelId } from '../models/types.ts';
import { BARRIERS, DOORS, doorstep, KAMALAPURA_TANK, MATANGA, PLACES, PORTALS, RIVER_N, RIVER_Z, riverNorthBankZ, ROAD_HALF, ROADS, SOUTH_WALL_Z, VILLAGE_HOMES, WORLD } from './layout.ts';

function firstMesh(group: THREE.Group): THREE.Mesh | null {
  let found: THREE.Mesh | null = null;
  group.traverse((c) => {
    if (!found && c instanceof THREE.Mesh) found = c;
  });
  return found;
}

function makeInstancedMesh(
  g: THREE.Group,
  name: string,
  transforms: readonly { x: number; y?: number; z: number; ry?: number; sx?: number; sy?: number; sz?: number }[],
): THREE.InstancedMesh | null {
  if (transforms.length === 0) return null;
  const m = firstMesh(g);
  if (!m) return null;
  const im = new THREE.InstancedMesh(m.geometry, m.material, transforms.length);
  im.name = name;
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

function makeInstanced(
  id: ModelId,
  transforms: readonly { x: number; y?: number; z: number; ry?: number; sx?: number; sy?: number; sz?: number }[],
  variant?: string,
  seed = 1,
): THREE.InstancedMesh | null {
  return transforms.length ? makeInstancedMesh(buildModel(id, { seed, ...(variant ? { variant } : {}) }), `instanced:${id}${variant ? `:${variant}` : ''}`, transforms) : null;
}

/** Compact Hampi village cottage (style 0) and courtyard house (style 1) for instanced village neighbourhoods. */
function villageHomeMesh(style: 0 | 1): THREE.Group {
  const k = new Kit();
  const [w, d, h] = style ? [5.4, 4.2, 2.7] : [4.6, 3.6, 2.2];
  k.box(w + 0.3, 0.3, d + 0.3, 'graniteDark', { y: 0 })
    .box(w, h, d, style ? 'ochre' : 'plaster', { y: 0.3 })
    .box(0.85, 1.45, 0.14, 'woodDark', { y: 0.3, z: d / 2 + 0.02 })
    .box(0.55, 0.45, 0.14, 'woodDark', { x: -w * 0.28, y: 1.25, z: d / 2 + 0.02 })
    .box(0.55, 0.45, 0.14, 'woodDark', { x: w * 0.28, y: 1.25, z: d / 2 + 0.02 });
  for (const sx of [-w * 0.42, w * 0.42]) k.cyl(0.08, 0.1, h - 0.1, 'wood', { x: sx, y: 0.3, z: d / 2 + 0.35 }, 5);
  if (style) {
    k.box(w + 0.5, 0.22, d + 0.9, 'terracotta', { y: h + 0.3, z: 0.18 })
      .box(w - 0.3, 0.55, d - 0.3, 'plasterShade', { y: h + 0.52 })
      .box(w - 0.6, 0.18, d - 0.6, 'terracotta', { y: h + 1.07 });
  } else {
    k.box(w + 0.5, 0.25, d + 0.85, 'terracotta', { y: h + 0.3, z: 0.16 })
      .box(w * 0.78, 0.45, d * 0.72, 'terracotta', { y: h + 0.55 })
      .box(w * 0.45, 0.35, d * 0.42, 'graniteRust', { y: h + 1.0 });
  }
  return k.finish(`village_home_${style}`);
}

/** Low tropical bush / foliage clump to soften bare ground around villages, groves and boulders. */
function bushMesh(): THREE.Group {
  return new Kit()
    .ball(0.85, 'leaf', { y: 0.5, s: [1.2, 0.75, 1.1] }, 0)
    .ball(0.65, 'leafDark', { x: 0.55, y: 0.4, z: 0.25, s: [1.1, 0.7, 1] }, 0)
    .ball(0.6, 'betelGreen', { x: -0.5, y: 0.42, z: -0.2, s: [1, 0.7, 1.1] }, 0)
    .finish('bush_cluster');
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
  if (x < WORLD.minX + 2.5 || x > WORLD.maxX - 2.5 || z < WORLD.minZ + 3 || z > WORLD.maxZ - 3.5) return false;
  // Keep Tungabhadra river & banks clear, and stay in Anegundi when north of the river
  if (z < RIVER_Z + 2.2 && z > RIVER_N - 2.4) return false;
  if (z <= RIVER_N - 2.4 && x < 34) return false;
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
  for (const [hx, hz, , st] of VILLAGE_HOMES) {
    if (Math.hypot(x - hx, z - hz) < (st ? 3.5 : 3.0) + pad) return false;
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

  const cottages = VILLAGE_HOMES.filter(([, , , st]) => st === 0).map(([x, z, ry]) => ({ x, z, ry }));
  const courtyards = VILLAGE_HOMES.filter(([, , , st]) => st === 1).map(([x, z, ry]) => ({ x, z, ry }));
  addInst(makeInstancedMesh(villageHomeMesh(0), 'instanced:village_cottage', cottages));
  addInst(makeInstancedMesh(villageHomeMesh(1), 'instanced:village_courtyard', courtyards));

  const palms: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const bananas: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const banyans: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const bushes: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];
  const singles: { x: number; z: number; ry: number; sx: number; sy: number; sz: number }[] = [];

  for (let i = 0; i < 4500; i++) {
    const x = WORLD.minX + 3 + rand() * (WORLD.maxX - WORLD.minX - 6);
    const z = WORLD.minZ + 3 + rand() * (WORLD.maxZ - WORLD.minZ - 6.5);
    if (!isClearForProp(x, z, 1.1)) continue;

    // Tungabhadra riverbank coconut palms & banana thickets (both south bank and Anegundi north shore)
    if ((z < RIVER_Z + 12 && z > RIVER_Z + 2) || (z < RIVER_N - 2 && z > RIVER_N - 12)) {
      if (rand() < 0.65 && palms.length < 130) {
        const s = 0.85 + rand() * 0.35;
        palms.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
        continue;
      }
      if (bananas.length < 165) {
        const s = 0.85 + rand() * 0.35;
        bananas.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
        continue;
      }
    }
    // Krishna Bazaar & Hiriya Canal irrigated banana & coconut groves, plus Kamalapura village gardens
    if ((x < MATANGA.x0 - 2 && z > -2 && z < MATANGA.z1 - 1) || z > SOUTH_WALL_Z + 2) {
      if (rand() < 0.55 && bananas.length < 190) {
        const s = 0.85 + rand() * 0.35;
        bananas.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
        continue;
      }
      if (rand() < 0.55 && palms.length < 230) {
        const s = 0.85 + rand() * 0.35;
        palms.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
        continue;
      }
    }
    // Shady banyans across village squares, Royal Centre, Moorish Quarter & Anegundi
    if (banyans.length < 34 && isClearForProp(x, z, 3.8) && rand() < 0.14) {
      const s = 0.82 + rand() * 0.28;
      banyans.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
      continue;
    }
    // Tropical shrubs & undergrowth softening open lawns, villages and granite knolls
    if (bushes.length < 260 && rand() < 0.38) {
      const s = 0.75 + rand() * 0.65;
      bushes.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: 0.7 + rand() * 0.5, sz: s });
      continue;
    }
    // Iconic Eastern Dharwar weathered granite boulders
    if (singles.length < 150 && rand() < 0.32) {
      singles.push({
        x,
        z,
        ry: rand() * Math.PI * 2,
        sx: 0.7 + rand() * 0.75,
        sy: 0.6 + rand() * 0.65,
        sz: 0.7 + rand() * 0.75,
      });
    } else if (palms.length < 280 && rand() < 0.45) {
      const s = 0.8 + rand() * 0.35;
      palms.push({ x, z, ry: rand() * Math.PI * 2, sx: s, sy: s, sz: s });
    }
  }

  // Far-bank Anjanadri boulders & palms across the northern Tungabhadra, west of Anegundi's lanes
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
  addInst(makeInstancedMesh(bushMesh(), 'instanced:bush', bushes));
  addInst(makeInstanced('boulder_single', singles, 'default', 74));

  return group;
}
