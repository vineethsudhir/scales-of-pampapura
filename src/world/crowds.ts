import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { rng } from '../models/kit.ts';
import type { DistrictId } from '../sim/data.ts';

interface CrowdWalker {
  group: THREE.Group;
  path: readonly [number, number][];
  seg: number;
  t: number;
  speed: number;
  phase: number;
  legL: THREE.Object3D | null;
  legR: THREE.Object3D | null;
  armL: THREE.Object3D | null;
  armR: THREE.Object3D | null;
  head: THREE.Object3D | null;
}

interface CrowdLoopSpec {
  district: DistrictId;
  count: number;
  variants: readonly ('pilgrim' | 'shopper' | 'porter' | 'foreigner')[];
  path: readonly [number, number][];
}

// Smooth bazaar promenade circuits aligned with the North-Up Hampi Valley avenues
const CROWD_LOOPS: readonly CrowdLoopSpec[] = [
  // Hampi Bazaar — grand West <-> East chariot street in front of Virupaksha Gopuram
  {
    district: 'hampi_bazaar',
    count: 14,
    variants: ['pilgrim', 'shopper', 'porter'],
    path: [[-50, -23.6], [-15, -23.6], [-15, -20.4], [-50, -20.4]],
  },
  // Krishna Bazaar — irrigated canal market & cloth avenue
  {
    district: 'krishna_bazaar',
    count: 11,
    variants: ['shopper', 'porter', 'pilgrim'],
    path: [[-38, 2], [-34, 2], [-34, 21], [-38, 21]],
  },
  // Pan Supari & Royal Centre — grand promenade between Mahanavami Dibba, Elephant Stables, Lotus Mahal & Domed Gate
  {
    district: 'pan_supari',
    count: 14,
    variants: ['shopper', 'pilgrim', 'porter'],
    path: [[-42, 40.4], [14, 40.4], [14, 43.6], [-42, 43.6]],
  },
  // Moorish / Islamic Quarter — Hormuz brokers, Malacca factors & porcelain porters
  {
    district: 'moorish_quarter',
    count: 11,
    variants: ['foreigner', 'porter', 'shopper'],
    path: [[34, 40.5], [47, 40.5], [47, 16], [42.5, 16], [42.5, 43.5], [34, 43.5]],
  },
  // Vitthala Bazaar — Portuguese factors, Arabian horse grooms & Tungabhadra ferry crowds
  {
    district: 'vitthala_bazaar',
    count: 14,
    variants: ['foreigner', 'porter', 'shopper', 'pilgrim'],
    path: [[34, -23.6], [62, -23.6], [62, -20.4], [34, -20.4]],
  },
  // Soolai Bazaar — salon visitors & Vajrakarur gem row beneath Matanga Hill
  {
    district: 'soolai_bazaar',
    count: 12,
    variants: ['shopper', 'pilgrim', 'foreigner'],
    path: [[-5, -23.6], [16, -23.6], [16, -20.4], [-5, -20.4]],
  },
];

export interface CrowdRig {
  group: THREE.Group;
  update(dt: number, era: number): void;
}

export function buildCrowds(): CrowdRig {
  const group = new THREE.Group();
  group.name = 'ambient_crowds';
  const rand = rng(1520);
  const walkers: CrowdWalker[] = [];

  let walkerSeed = 100;
  for (const spec of CROWD_LOOPS) {
    for (let i = 0; i < spec.count; i++) {
      const variant = spec.variants[i % spec.variants.length]!;
      const model = buildModel('npc_crowd', { seed: walkerSeed++, variant });
      const scale = 0.88 + rand() * 0.16;
      model.scale.setScalar(scale);

      const seg = Math.floor(rand() * spec.path.length);
      const t = rand();
      const speed = (1.75 + rand() * 1.25) * (variant === 'porter' ? 0.82 : 1.0);
      const phase = rand() * Math.PI * 2;

      const p0 = spec.path[seg]!;
      const p1 = spec.path[(seg + 1) % spec.path.length]!;
      model.position.set(p0[0] + (p1[0] - p0[0]) * t, 0, p0[1] + (p1[1] - p0[1]) * t);
      group.add(model);

      walkers.push({
        group: model,
        path: spec.path,
        seg,
        t,
        speed,
        phase,
        legL: model.getObjectByName('legL') ?? null,
        legR: model.getObjectByName('legR') ?? null,
        armL: model.getObjectByName('armL') ?? null,
        armR: model.getObjectByName('armR') ?? null,
        head: model.getObjectByName('head') ?? null,
      });
    }
  }

  return {
    group,
    update(dt: number, era: number) {
      const activeCount = era === 3 ? Math.floor(walkers.length * 0.65) : walkers.length;
      for (let i = 0; i < walkers.length; i++) {
        const w = walkers[i]!;
        const visible = i < activeCount;
        w.group.visible = visible;
        if (!visible) continue;

        const p0 = w.path[w.seg]!;
        const p1 = w.path[(w.seg + 1) % w.path.length]!;
        const dx = p1[0] - p0[0];
        const dz = p1[1] - p0[1];
        const dist = Math.hypot(dx, dz) || 1;

        w.t += (w.speed * dt) / dist;
        if (w.t >= 1) {
          w.t -= 1;
          w.seg = (w.seg + 1) % w.path.length;
        }

        const q0 = w.path[w.seg]!;
        const q1 = w.path[(w.seg + 1) % w.path.length]!;
        const qdx = q1[0] - q0[0];
        const qdz = q1[1] - q0[1];

        w.group.position.x = q0[0] + qdx * w.t;
        w.group.position.z = q0[1] + qdz * w.t;
        w.group.rotation.y = Math.atan2(qdx, qdz);

        w.phase += dt * w.speed * 3.4;
        const swing = Math.sin(w.phase) * 0.48;
        if (w.legL) w.legL.rotation.x = swing;
        if (w.legR) w.legR.rotation.x = -swing;
        if (w.armL) w.armL.rotation.x = -swing * 0.7;
        if (w.armR) w.armR.rotation.x = swing * 0.7;
        if (w.head) w.head.rotation.y = Math.sin(w.phase * 0.35) * 0.14;
        w.group.position.y = Math.abs(Math.sin(w.phase)) * 0.05;
      }
    },
  };
}
