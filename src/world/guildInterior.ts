import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { Kit } from '../models/kit.ts';
import { PAL } from '../models/palette.ts';

export type GuildStationId = 'hundi' | 'contracts' | 'steward' | 'exit';

export interface GuildStation {
  id: GuildStationId;
  label: string;
  x: number;
  z: number;
  radius: number;
}

export interface GuildInterior {
  group: THREE.Group;
  stations: readonly GuildStation[];
  /** Walkable floor bounds [minX, maxX, minZ, maxZ] */
  bounds: readonly [number, number, number, number];
  /** Solid furniture boxes [cx, cz, w, d] */
  colliders: readonly (readonly [number, number, number, number])[];
  spawn: readonly [number, number];
  exitZ: number;
  update(time: number): void;
}

const STATIONS: readonly GuildStation[] = [
  { id: 'hundi', label: 'Guild Master · Hundi & Endowments', x: 0, z: -3.2, radius: 2.8 },
  { id: 'contracts', label: 'Charter Wall · Guild Contracts', x: -5.2, z: -0.6, radius: 2.6 },
  { id: 'steward', label: 'Guild Steward · Carts & Helpers', x: 5.2, z: -0.6, radius: 2.6 },
  { id: 'exit', label: 'Step Outside · Return to Bazaar', x: 0, z: 5.3, radius: 2.2 },
];

const COLLIDERS: readonly (readonly [number, number, number, number])[] = [
  [0, -4.6, 5.2, 1.5],    // Guild Master's ledger desk
  [-6.4, -0.6, 1.2, 3.6], // Charter table & scrolls
  [6.4, -0.6, 1.2, 3.6],  // Steward's counter
  [-5.8, -5.2, 1.8, 1.4], // Spice & silk crates
  [5.8, -5.2, 1.8, 1.4],  // Coin chests
];

/**
 * Walkable 3D Merchant Guild Hall interior (GameBoy / Stardew-style enterable building).
 * Mounted at y = 0 inside its own scene group when the player steps through a Guild Hall door.
 */
export function buildGuildInterior(): GuildInterior {
  const group = new THREE.Group();
  group.name = 'guild_interior';
  group.visible = false;

  const k = new Kit();
  // Dressed granite floor + warm crimson ceremonial carpet runner
  k.box(16, 0.4, 13, 'sand', { y: -0.4 })
    .box(15.2, 0.04, 12.2, 'plaster', { y: 0 })
    .box(3.2, 0.06, 9.6, 'vermilion', { y: 0.01, z: 0.6 })
    .box(3.5, 0.05, 9.9, 'gold', { y: 0.005, z: 0.6 });

  // Cutaway sandstone walls (tall north/west/east walls, low south wall framing open sunlit doorway)
  k.box(16, 5.2, 0.7, 'dressedStone', { z: -6.2 })
    .box(0.7, 4.6, 13, 'dressedStone', { x: -7.7 })
    .box(0.7, 4.6, 13, 'dressedStone', { x: 7.7 })
    .box(5.8, 1.4, 0.6, 'dressedStone', { x: -5.1, z: 6.2 })
    .box(5.8, 1.4, 0.6, 'dressedStone', { x: 5.1, z: 6.2 })
    // Sunlit stone threshold at south exit
    .box(3.8, 0.1, 1.2, 'ochre', { z: 6.1 })
    .box(0.55, 2.8, 0.75, 'ochreDark', { x: -2.1, z: 6.2 })
    .box(0.55, 2.8, 0.75, 'ochreDark', { x: 2.1, z: 6.2 });

  // Carved Vijayanagara interior columns along the side aisles
  for (const x of [-4.2, 4.2]) {
    for (const z of [-4.8, -1.2, 2.8]) {
      k.box(0.75, 0.35, 0.75, 'graniteDark', { x, z })
        .cyl(0.24, 0.28, 4.1, 'ochre', { x, y: 0.35, z }, 8)
        .box(0.9, 0.28, 0.9, 'ochreDark', { x, y: 4.45, z });
    }
  }

  // North Guild Master's Desk with brass balance scales & ledger
  k.box(4.6, 1.1, 1.25, 'woodDark', { z: -4.6 })
    .box(4.8, 0.14, 1.4, 'wood', { y: 1.1, z: -4.6 })
    .box(1.1, 0.08, 0.75, 'cream', { x: -0.9, y: 1.24, z: -4.55 })
    .cyl(0.05, 0.07, 0.65, 'gold', { x: 0.7, y: 1.24, z: -4.6 }, 6)
    .box(0.7, 0.05, 0.05, 'gold', { x: 0.7, y: 1.85, z: -4.6 })
    .cyl(0.16, 0.12, 0.06, 'gold', { x: 0.38, y: 1.56, z: -4.6 }, 8)
    .cyl(0.16, 0.12, 0.06, 'gold', { x: 1.02, y: 1.56, z: -4.6 }, 8);

  // Decorative imperial emblem banner behind the Guild Master
  k.box(3.4, 2.2, 0.1, 'vermilion', { y: 2.1, z: -5.8 })
    .box(3.6, 0.18, 0.16, 'gold', { y: 4.3, z: -5.8 })
    .ball(0.42, 'gold', { y: 3.25, z: -5.7, s: [1, 1, 0.25] }, 0);

  // West Charter & Contract Wall + Scroll Table
  k.box(0.16, 2.1, 3.2, 'woodDark', { x: -7.25, y: 1.8, z: -0.6 })
    .box(0.08, 0.7, 0.85, 'cream', { x: -7.15, y: 2.75, z: -1.35 })
    .box(0.08, 0.7, 0.85, 'cream', { x: -7.15, y: 2.75, z: -0.25 })
    .box(0.08, 0.65, 0.85, 'cream', { x: -7.15, y: 2.0, z: 0.45 })
    .box(1.0, 0.95, 3.1, 'wood', { x: -6.4, z: -0.6 });

  // East Steward's Counter (Carts & Helpers) + Stacked Trade Crates
  k.box(1.0, 1.05, 3.1, 'woodDark', { x: 6.4, z: -0.6 })
    .box(1.15, 0.12, 3.25, 'wood', { x: 6.4, y: 1.05, z: -0.6 })
    .box(0.75, 0.6, 0.6, 'ochre', { x: 6.45, y: 1.17, z: -1.4 })
    .box(0.55, 0.4, 0.55, 'indigo', { x: 6.4, y: 1.17, z: 0.4 });

  // Corner treasure chests & spice sacks
  k.box(1.4, 0.85, 0.9, 'woodDark', { x: 5.8, z: -5.2 })
    .box(1.45, 0.14, 0.95, 'gold', { x: 5.8, y: 0.85, z: -5.2 })
    .cyl(0.45, 0.52, 0.9, 'terracotta', { x: -5.9, z: -5.2 }, 8)
    .cyl(0.38, 0.44, 0.75, 'ochre', { x: -5.1, z: -5.1 }, 8);

  // Warm brass hanging lamps (glowing embers)
  for (const [x, z] of [[-2.4, -3.5], [2.4, -3.5], [-4.2, 1.2], [4.2, 1.2]] as const) {
    k.cyl(0.04, 0.04, 1.1, 'iron', { x, y: 3.4, z }, 5)
      .cyl(0.24, 0.14, 0.24, 'gold', { x, y: 3.2, z }, 8)
      .ball(0.14, 'gold', { x, y: 3.48, z, mat: 'glow' }, 0);
  }

  group.add(k.finish('guild_interior_shell'));

  // Guild Master behind north desk & Guild Steward behind east counter
  const master = buildModel('npc_guild_elder', { seed: 41 });
  master.position.set(0, 0, -5.45);
  group.add(master);

  const steward = buildModel('npc_broker', { seed: 42 });
  steward.position.set(7.05, 0, -0.6);
  steward.rotation.y = -Math.PI / 2;
  group.add(steward);

  // Subtle floor ring beacons at each interactive station so players see where to walk
  const beacons: THREE.Mesh[] = [];
  const ringGeo = new THREE.RingGeometry(0.52, 0.72, 24);
  ringGeo.rotateX(-Math.PI / 2);
  for (const st of STATIONS) {
    const mat = new THREE.MeshBasicMaterial({
      color: st.id === 'exit' ? PAL.verdigris : PAL.gold,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(ringGeo, mat);
    m.position.set(st.x, 0.08, st.z);
    group.add(m);
    beacons.push(m);
  }

  // Warm interior hearth light
  const lampLight = new THREE.PointLight(0xffcb80, 2.2, 22, 1.4);
  lampLight.position.set(0, 4.2, -1.5);
  group.add(lampLight);

  return {
    group,
    stations: STATIONS,
    bounds: [-6.8, 6.8, -5.3, 5.6],
    colliders: COLLIDERS,
    spawn: [0, 4.1],
    exitZ: 5.25,
    update(time: number) {
      master.position.y = Math.sin(time * 2.1) * 0.03;
      steward.position.y = Math.sin(time * 2.4 + 1.1) * 0.03;
      beacons.forEach((b, i) => {
        const s = 0.94 + Math.sin(time * 3 + i * 1.4) * 0.08;
        b.scale.set(s, 1, s);
      });
    },
  };
}
