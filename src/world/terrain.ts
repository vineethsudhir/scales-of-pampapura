import * as THREE from 'three';
import { CATALOG } from '../models/catalog.ts';
import { Kit, MAT, rng } from '../models/kit.ts';
import { PAL } from '../models/palette.ts';
import { PLACES, RIVER_Z, ROADS, WORLD } from './layout.ts';

function distToSegment(px: number, pz: number, x0: number, z0: number, x1: number, z1: number): number {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const lenSq = dx * dx + dz * dz;
  if (lenSq === 0) return Math.hypot(px - x0, pz - z0);
  const t = Math.max(0, Math.min(1, ((px - x0) * dx + (pz - z0) * dz) / lenSq));
  return Math.hypot(px - (x0 + t * dx), pz - (z0 + t * dz));
}

function isOnRoad(x: number, z: number): boolean {
  for (const poly of ROADS) {
    for (let i = 0; i < poly.length - 1; i++) {
      const [x0, z0] = poly[i]!;
      const [x1, z1] = poly[i + 1]!;
      if (distToSegment(x, z, x0, z0, x1, z1) <= 2.65) return true;
    }
  }
  return false;
}

/** Winding northern Tungabhadra river centerline inspired by the ASI Valley Model */
function riverSouthBankZ(x: number): number {
  return RIVER_Z - 1.2 + Math.sin(x * 0.055) * 2.2 - Math.cos(x * 0.032) * 1.4;
}

function riverNorthBankZ(x: number): number {
  return riverSouthBankZ(x) - 11.5 - Math.sin(x * 0.04 + 1.0) * 2.0;
}

/** Hiriya Canal (#102) curving from the Tungabhadra through Krishna paddy farms to the Royal Centre & Kamalapura Tank (#50) */
function isOnHiriyaCanal(x: number, z: number): boolean {
  const d1 = distToSegment(x, z, -66, -34, -56, 8);
  const d2 = distToSegment(x, z, -56, 8, -48, 30);
  const d3 = distToSegment(x, z, -48, 30, -39, 54);
  const d4 = distToSegment(x, z, -24, 54, 4, 60);
  return Math.min(d1, d2, d3, d4) <= 1.25;
}

function isKamalapuraTank(x: number, z: number): boolean {
  return x >= -4 && x <= 14 && z >= 57 && z <= 64;
}

function isUnderCutout(x: number, z: number): boolean {
  for (const p of PLACES) {
    const meta = CATALOG[p.m];
    if (meta.below > 0) {
      if (Math.abs(x - p.x) < meta.w / 2 - 0.15 && Math.abs(z - p.z) < meta.d / 2 - 0.15) return true;
    }
  }
  return false;
}

function hash2(x: number, z: number): number {
  let n = Math.imul(x + 131, 374761393) + Math.imul(z + 733, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export interface TerrainRig {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
  update(time: number): void;
}

export function buildTerrain(): TerrainRig {
  const group = new THREE.Group();
  group.name = 'terrain';

  const minX = WORLD.minX;
  const maxX = WORLD.maxX;
  const minZ = WORLD.minZ;
  const maxZ = WORLD.maxZ;
  const step = 1;

  const positions: number[] = [];
  const colors: number[] = [];
  const col = new THREE.Color();

  const pushQuad = (x: number, z: number, y: number, hex: number, shadeJitter = 0) => {
    col.setHex(hex);
    if (shadeJitter !== 0) col.offsetHSL(0, 0, shadeJitter);
    const x0 = x;
    const x1 = x + step;
    const z0 = z;
    const z1 = z + step;
    positions.push(
      x0, y, z0, x0, y, z1, x1, y, z1,
      x0, y, z0, x1, y, z1, x1, y, z0,
    );
    for (let i = 0; i < 6; i++) colors.push(col.r, col.g, col.b);
  };

  for (let x = minX; x < maxX; x += step) {
    const sbZ = riverSouthBankZ(x + 0.5);
    const nbZ = riverNorthBankZ(x + 0.5);

    for (let z = minZ; z < maxZ; z += step) {
      const cx = x + 0.5;
      const cz = z + 0.5;
      if (isUnderCutout(cx, cz)) continue;

      const h = hash2(x, z);
      const jitter = (h - 0.5) * 0.035;

      // Northern Tungabhadra river channel + sandy banks + far Anegundi/Anjanadri bank
      if (cz <= sbZ && cz >= nbZ) {
        pushQuad(x, z, -0.78, PAL.sand, jitter * 0.5);
        continue;
      }
      if ((cz > sbZ && cz <= sbZ + 1.6) || (cz < nbZ && cz >= nbZ - 1.4)) {
        pushQuad(x, z, -0.05, PAL.sand, jitter);
        continue;
      }
      if (cz < nbZ - 1.4) {
        // Far bank: Anjanadri & Anegundi granite hills
        pushQuad(x, z, 0.15, PAL.granite, jitter);
        continue;
      }

      if (isKamalapuraTank(cx, cz)) {
        pushQuad(x, z, -0.22, PAL.canal, jitter * 0.35);
      } else if (isOnRoad(cx, cz)) {
        pushQuad(x, z, 0.02, PAL.road, jitter * 0.5);
      } else if (isOnHiriyaCanal(cx, cz)) {
        pushQuad(x, z, -0.18, PAL.canal, jitter * 0.4);
      } else if (cx < -10 && cz > -2 && cz < 26) {
        // Krishna Bazaar irrigated paddy & banana terraces watered by Hiriya Canal
        const paddyTile = ((Math.floor(x / 4) + Math.floor(z / 4)) & 1) === 0 ? PAL.paddy : PAL.verdigris;
        pushQuad(x, z, 0, paddyTile, jitter);
      } else if (cx >= -10 && cx <= 24 && cz >= -8 && cz <= 26) {
        // Central Matanga Hill granite massif apron
        pushQuad(x, z, 0.05, PAL.graniteDark, jitter);
      } else if (cx < 24 && cz > 26) {
        // Royal Centre packed lime-ochre ceremonial ground around Mahanavami & Lotus Mahal
        const royal = cx > -60 && cx < 18 && cz > 28 && cz < 58 ? PAL.earth : PAL.verdigris;
        pushQuad(x, z, 0, royal, jitter * 0.7);
      } else {
        // Iconic ASI Museum turquoise-verdigris valley floor
        pushQuad(x, z, 0, PAL.verdigris, jitter);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const groundMesh = new THREE.Mesh(geo, MAT.solid);
  groundMesh.name = 'terrain:ground';
  groundMesh.receiveShadow = true;
  group.add(groundMesh);

  // Shimmering Tungabhadra River surface spanning East–West along the northern gorge
  const riverW = maxX - minX;
  const riverD = 18;
  const waterGeo = new THREE.PlaneGeometry(riverW, riverD, 28, 6);
  waterGeo.rotateX(-Math.PI / 2);
  const wCount = waterGeo.getAttribute('position').count;
  const wCols = new Float32Array(wCount * 3);
  const riverCol = new THREE.Color(PAL.river);
  for (let i = 0; i < wCount; i++) riverCol.toArray(wCols, i * 3);
  waterGeo.setAttribute('color', new THREE.BufferAttribute(wCols, 3));
  const waterMesh = new THREE.Mesh(waterGeo, MAT.water);
  waterMesh.name = 'terrain:river';
  waterMesh.position.set(0, -0.28, RIVER_Z - 7.5);
  waterMesh.receiveShadow = true;
  group.add(waterMesh);

  // Monumental multi-scale Hampi granite boulder massifs framing the empire (Eastern Dharwar Craton).
  // Towering bedrock peaks with perched balancing granite tors; leaves open the northern Tungabhadra
  // river gorge and the Foreign Caravan Pass beside the Islamic / Moorish Quarter at East (z = 42).
  const hills = new Kit();
  const hRand = rng(1509);
  const addMassif = (x: number, z: number, rx: number, rz: number, peakH: number) => {
    // Broad sloping dark-granite bedrock massif base
    hills.ball(1, 'graniteDark', { x, y: peakH * 0.22, z, s: [rx, peakH * 0.56, rz], ry: hRand() * Math.PI }, 1);
    // Secondary shoulder crag
    const sx = x + (hRand() - 0.5) * rx * 0.7;
    const sz = z + (hRand() - 0.5) * rz * 0.7;
    hills.ball(1, 'graniteRust', { x: sx, y: peakH * 0.48, z: sz, s: [rx * 0.68, peakH * 0.52, rz * 0.66], ry: hRand() * Math.PI }, 1);
    // Iconic Hampi balancing weathered granite tors on the summit & flanks
    const tors = 2 + Math.floor(hRand() * 3);
    for (let i = 0; i < tors; i++) {
      const a = hRand() * Math.PI * 2;
      const d = (0.15 + hRand() * 0.45) * Math.min(rx, rz);
      const tr = 2.6 + hRand() * 3.8;
      const ty = peakH * (i === 0 ? 0.86 : 0.45 + hRand() * 0.35);
      const col = i === 0 ? 'graniteLight' : hRand() > 0.5 ? 'granite' : 'graniteRust';
      hills.ball(tr, col, {
        x: x + Math.cos(a) * d,
        y: ty,
        z: z + Math.sin(a) * d,
        s: [1.1 + hRand() * 0.45, 0.62 + hRand() * 0.32, 0.9 + hRand() * 0.4],
        ry: hRand() * Math.PI,
      }, 0);
    }
  };
  // West cliffs (Hemakuta / western granite ridge) — dramatic varied peak heights
  for (const [z, rx, rz, h] of [[-32, 10, 14, 17], [-10, 12, 16, 24], [14, 11, 15, 19], [38, 13, 17, 26], [62, 12, 14, 18]] as const) {
    addMassif(minX - 11 - hRand() * 3, z, rx, rz, h);
  }
  // South border (Kamalapura low foothills) — pushed well south & kept low so they never block the 40° camera over the Royal Centre
  for (const [x, rx, rz, h] of [[-58, 14, 8, 6.5], [-26, 15, 7, 5.2], [8, 14, 7, 4.8], [40, 15, 8, 5.8], [66, 14, 9, 7.2]] as const) {
    addMassif(x, maxZ + 20 + hRand() * 3, rx, rz, h);
  }
  // East border (Malyavanta granite massif) — dramatic mountain pass at z = 42 beside the Islamic Quarter!
  for (const [z, rx, rz, h] of [[-32, 12, 15, 22], [-8, 14, 16, 28], [18, 12, 13, 21], [62, 13, 12, 19]] as const) {
    addMassif(maxX + 11 + hRand() * 3, z, rx, rz, h);
  }
  // North far-bank peaks across the Tungabhadra (Anjanadri & Anegundi crags)
  for (const [x, rx, rz, h] of [[-52, 16, 10, 22], [-20, 20, 12, 30], [16, 16, 10, 20], [50, 19, 12, 27]] as const) {
    addMassif(x, minZ - 9 - hRand() * 2, rx, rz, h);
  }

  // Foreign Caravan Highway continuation through the East hill pass beside the Islamic / Moorish Quarter (z = 42)
  hills.box(22, 0.08, 5.4, 'road', { x: maxX + 10, y: 0.02, z: 42 })
    .cyl(0.32, 0.38, 4.8, 'ochre', { x: maxX - 1.2, z: 38.4 }, 6)
    .cyl(0.32, 0.38, 4.8, 'ochre', { x: maxX - 1.2, z: 45.6 }, 6)
    .box(0.55, 1.5, 0.14, 'vermilion', { x: maxX - 1.2, y: 3.3, z: 38.7 })
    .box(0.55, 1.5, 0.14, 'gold', { x: maxX - 1.2, y: 3.3, z: 45.3 });
  group.add(hills.finish('perimeter_hills'));

  // ASI Museum Kamalapura Display Table Plinth & Rim (cradles the valley + monumental granite hills)
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x382820, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xd9c49c, roughness: 0.7 });
  const W = maxX - minX + 42;
  const D = maxZ - minZ + 38;

  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(W + 6, 7, D + 6), plinthMat);
  baseBox.position.set(0, -4.0, 0);
  group.add(baseBox);

  const rimH = 1.8;
  const rimT = 2.6;
  const addRim = (w: number, d: number, x: number, z: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, rimH, d), rimMat);
    m.position.set(x, -0.2, z);
    m.receiveShadow = true;
    group.add(m);
  };
  addRim(W + rimT * 2, rimT, 0, -(D / 2) - rimT / 2);
  addRim(W + rimT * 2, rimT, 0, D / 2 + rimT / 2);
  addRim(rimT, D, -(W / 2) - rimT / 2, 0);
  addRim(rimT, D, W / 2 + rimT / 2, 0);

  // Brass museum exhibit plaque on the south front edge
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(22, 1.0, 0.35),
    new THREE.MeshStandardMaterial({ color: PAL.gold, roughness: 0.4, metalness: 0.4 }),
  );
  plaque.position.set(0, 0.1, D / 2 + rimT + 0.15);
  group.add(plaque);

  return {
    group,
    waterMesh,
    update(time: number) {
      waterMesh.position.y = -0.28 + Math.sin(time * 1.4) * 0.04;
    },
  };
}
