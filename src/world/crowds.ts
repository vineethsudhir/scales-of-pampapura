import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { rng } from '../models/kit.ts';
import type { DistrictId, Tier } from '../sim/data.ts';

/** Per city tier: the share of each district's people who are out, how fast they walk, and how often they stop to look. */
export const CROWD: Record<Tier, { share: number; pace: number; browse: number }> = {
  1: { share: 0.4, pace: 0.9, browse: 1 },
  2: { share: 0.7, pace: 1, browse: 1 },
  3: { share: 1, pace: 1.05, browse: 1.15 },
  4: { share: 0.55, pace: 1.25, browse: 0.35 }, // heads down, hurrying home
};
/** Caravans from the coast come brisker in the golden years. */
const CARAVAN_PACE = 1.3;

interface Waypoint {
  x: number;
  z: number;
  /** Connected waypoint indices within the same district graph */
  next: readonly number[];
  /** Point of interest (stall, temple, shrine, plaza) where walkers may pause & look */
  poi?: readonly [number, number];
}

interface DistrictCrowdGraph {
  district: DistrictId;
  count: number;
  variants: readonly ('pilgrim' | 'shopper' | 'porter' | 'foreigner')[];
  nodes: readonly Waypoint[];
}

interface CrowdWalker {
  group: THREE.Group;
  /** 0 to 1 within the district: out on the street while below the tier's share */
  rank: number;
  foreign: boolean;
  nodes: readonly Waypoint[];
  from: number;
  to: number;
  prev: number;
  x: number;
  z: number;
  tx: number;
  tz: number;
  heading: number;
  speed: number;
  baseSpeed: number;
  wait: number;
  lookTarget: number | null;
  laneX: number;
  laneZ: number;
  phase: number;
  legL: THREE.Object3D | null;
  legR: THREE.Object3D | null;
  armL: THREE.Object3D | null;
  armR: THREE.Object3D | null;
  head: THREE.Object3D | null;
}

/**
 * Connected branching bazaar & plaza waypoint graphs per district.
 * Walkers browse stalls, pause at temples, chat when passing, and take varied routes
 * instead of marching endlessly in rigid rectangles.
 */
const DISTRICT_GRAPHS: readonly DistrictCrowdGraph[] = [
  // Hampi Bazaar — Virupaksha forecourt, bazaar mandapas, spice stall, guild forecourt & Hemakuta stair base
  {
    district: 'hampi_bazaar',
    count: 15,
    variants: ['pilgrim', 'shopper', 'porter'],
    nodes: [
      { x: -68, z: -30, next: [1, 2], poi: [-78, -30] },      // 0: Virupaksha forecourt
      { x: -58, z: -33, next: [0, 3, 7], poi: [-67, -39] },   // 1: Pilgrims' lodging & west colonnade
      { x: -58, z: -27, next: [0, 4], poi: [-54.5, -21] },    // 2: West colonnade south
      { x: -40, z: -32, next: [1, 4, 5, 7], poi: [-33, -39] },// 3: Mid bazaar north
      { x: -41, z: -27, next: [2, 3, 8, 9], poi: [-35, -21] },// 4: Mid bazaar south
      { x: -22, z: -30, next: [3, 4, 8], poi: [-25, -21] },   // 5: East spice stall square
      { x: -59, z: -12, next: [9], poi: [-70, -10] },         // 6: Foot of Hemakuta Hill stair
      { x: -47, z: -40, next: [1, 3], poi: [-46, -47] },      // 7: Guild Hall forecourt
      { x: -27, z: -25, next: [4, 5], poi: [-25, -21] },      // 8: Spice stall front
      { x: -48, z: -13, next: [6, 4] },                       // 9: Krishna road
    ],
  },
  // Krishna Bazaar & Hiriya Canal Farms — cloth stall, betel stall, canal bank & tavern yard
  {
    district: 'krishna_bazaar',
    count: 11,
    variants: ['shopper', 'porter', 'pilgrim'],
    nodes: [
      { x: -48, z: 3,  next: [1, 2, 5, 6] },                  // 0: North road entry
      { x: -51, z: 16, next: [0, 2, 3], poi: [-57, 16] },     // 1: Textile stall front
      { x: -44, z: 15, next: [0, 1, 4, 5], poi: [-38, 18] },  // 2: Betel stall front
      { x: -51, z: 29, next: [1, 4], poi: [-59, 26] },        // 3: South mandapa
      { x: -44, z: 30, next: [2, 3], poi: [-36, 27] },        // 4: South canal avenue
      { x: -36, z: 11, next: [0, 2], poi: [-33, 5] },         // 5: Tavern door
      { x: -62, z: 15, next: [0, 7], poi: [-67, 8] },         // 6: Canal houses
      { x: -63, z: 22, next: [6], poi: [-73, 19] },           // 7: Hiriya aqueduct bank
    ],
  },
  // Pan Supari & Royal Centre — Palace forecourt, Mahanavami plaza, Elephant Stables, Lotus Mahal, Stepped Tank
  {
    district: 'pan_supari',
    count: 15,
    variants: ['shopper', 'pilgrim', 'porter'],
    nodes: [
      { x: -64, z: 57, next: [1, 2, 7], poi: [-73, 46] },     // 0: Mahanavami Dibba plaza
      { x: -46, z: 57, next: [0, 2, 3, 8] },                  // 1: West Royal Avenue
      { x: -57, z: 62, next: [0, 1, 7], poi: [-58, 47] },     // 2: Haveli & palace approach
      { x: -27, z: 57, next: [1, 4, 5, 8], poi: [-32, 72] },  // 3: Stepped Tank crossroads
      { x: -8,  z: 53, next: [3, 5, 6], poi: [-8, 44] },      // 4: Elephant Stables parade ground
      { x: -5,  z: 60, next: [3, 4, 6], poi: [-3, 66] },      // 5: Pan Supari betel row
      { x: 18,  z: 56, next: [4, 5], poi: [19, 45] },         // 6: Lotus Mahal & Royal Arch
      { x: -76, z: 59, next: [0, 2], poi: [-70, 70] },        // 7: Royal Water Pavilion walk
      { x: -40, z: 62, next: [1, 3], poi: [-43, 72] },        // 8: Aqueduct terrace
    ],
  },
  // Moorish / Islamic Quarter + Foreign Caravan Entry/Exit Highway (East Pass z = 57 -> Bhima's Gate)
  {
    district: 'moorish_quarter',
    count: 17,
    variants: ['foreigner', 'porter', 'shopper'],
    nodes: [
      { x: 106, z: 57, next: [1] },                           // 0: Outer East Caravan Pass (arrival/departure)
      { x: 88, z: 57, next: [0, 2, 3, 7] },                   // 1: Milepost banners outside Islamic Quarter
      { x: 73, z: 55, next: [1, 3, 4, 7], poi: [76, 43] },    // 2: Nine-Domed Mosque avenue
      { x: 60, z: 57, next: [1, 2, 4, 5] },                   // 3: Caravan crossroads
      { x: 60, z: 42, next: [2, 3, 6], poi: [76, 43] },       // 4: Road north past the mosque
      { x: 49, z: 54, next: [3], poi: [50, 48] },             // 5: Moorish textile market
      { x: 60, z: 20, next: [4], poi: [60, 8] },              // 6: Staging plaza south of Bhima's Toll Gate
      { x: 75, z: 61, next: [1, 2], poi: [81, 65] },          // 7: Watchtower caravan rest
    ],
  },
  // Vitthala International Exchange — Vitthala Temple, Stone Chariot, Musical Pillars Hall, Horse & Porcelain Stalls
  {
    district: 'vitthala_bazaar',
    count: 14,
    variants: ['foreigner', 'porter', 'shopper', 'pilgrim'],
    nodes: [
      { x: 45, z: -30, next: [1, 2, 5], poi: [46, -50] },     // 0: Talarigatta inner square
      { x: 59, z: -30, next: [0, 2, 3, 4] },                  // 1: Vitthala central bazaar
      { x: 53.5, z: -42, next: [0, 1, 7], poi: [58, -46] },   // 2: Stone Chariot forecourt
      { x: 74, z: -33, next: [1, 4, 6], poi: [73, -40] },     // 3: Horse corral & eastern bazaar
      { x: 66, z: -26, next: [1, 3, 5], poi: [67, -20] },     // 4: Ming porcelain stall
      { x: 59, z: -14, next: [0, 4], poi: [60, 8] },          // 5: Bhima's Gate northern approach
      { x: 84, z: -33, next: [3], poi: [86, -41] },           // 6: Foreign Trading House steps
      { x: 54, z: -53, next: [2], poi: [64, -54] },           // 7: River ferry promenade
    ],
  },
  // Soolai Bazaar — Gem row, pillared mandapas & Matanga hillside
  {
    district: 'soolai_bazaar',
    count: 12,
    variants: ['shopper', 'pilgrim', 'foreigner'],
    nodes: [
      { x: -7, z: -30, next: [1, 2, 4] },                     // 0: West Soolai entry
      { x: 2,  z: -34, next: [0, 2, 3], poi: [1, -40] },      // 1: Townhouse steps
      { x: 4,  z: -26, next: [0, 1, 3, 4], poi: [2, -21] },   // 2: Gem stall front
      { x: 18, z: -31, next: [1, 2, 5], poi: [12, -39] },     // 3: East bazaar & musician court
      { x: -3, z: -26, next: [0, 2], poi: [2, -21] },         // 4: Assayer corner
      { x: 20, z: -36, next: [3], poi: [23, -42] },           // 5: Warehouse loading yard
    ],
  },
  // Kamalapura — the gatehouse, the caravan yard's pepper and cloth, and the long road south
  {
    district: 'kamalapura',
    count: 10,
    variants: ['porter', 'shopper', 'pilgrim'],
    nodes: [
      { x: -16, z: 93, next: [1, 7], poi: [-16, 88] },        // 0: Inside the gatehouse
      { x: -16, z: 101, next: [0, 2, 3, 4] },                 // 1: Yard square
      { x: -24, z: 101, next: [1], poi: [-30, 101] },         // 2: Pepper stall front
      { x: -8, z: 102, next: [1, 4], poi: [-2, 102] },        // 3: Cloth stall front
      { x: -16, z: 108, next: [1, 3, 5, 6] },                    // 4: Caravan crossroads
      { x: -34, z: 108, next: [4], poi: [-34, 118] },         // 5: West caravan sheds
      { x: 2, z: 108, next: [4], poi: [4, 118] },             // 6: East caravan sheds
      { x: -8, z: 95, next: [0, 1], poi: [-2, 93] },          // 7: Caravan Yard Stand
    ],
  },
  // Anegundi — the coracle landing, the warhorse corral and the old citadel
  {
    district: 'anegundi',
    count: 7,
    variants: ['foreigner', 'porter', 'pilgrim'],
    nodes: [
      { x: 64, z: -87, next: [1], poi: [64, -78.5] },         // 0: Above the landing steps
      { x: 64, z: -93, next: [0, 2, 3, 4, 5] },                  // 1: Citadel crossroads
      { x: 48, z: -93, next: [1], poi: [46, -99] },           // 2: Warhorse corral
      { x: 78, z: -93, next: [1], poi: [80, -102] },          // 3: Bastion gate
      { x: 76, z: -81, next: [1], poi: [76, -86] },           // 4: Gem stall front
      { x: 56, z: -103, next: [1], poi: [52, -108] },         // 5: The citadel stand
    ],
  },
];

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

export interface CrowdRig {
  group: THREE.Group;
  update(dt: number, tier: Tier): void;
}

export function buildCrowds(): CrowdRig {
  const group = new THREE.Group();
  group.name = 'ambient_crowds';
  const rand = rng(1520);
  const walkers: CrowdWalker[] = [];

  const pickNextNode = (nodes: readonly Waypoint[], cur: number, prev: number): number => {
    const opts = nodes[cur]!.next;
    if (opts.length <= 1) return opts[0] ?? cur;
    // Prefer branching forward/sideways rather than immediately bouncing back (82% forward, 18% turn back)
    const forward = opts.filter((n) => n !== prev);
    const pool = forward.length > 0 && rand() < 0.82 ? forward : opts;
    return pool[Math.floor(rand() * pool.length)]!;
  };

  let walkerSeed = 100;
  for (const spec of DISTRICT_GRAPHS) {
    for (let i = 0; i < spec.count; i++) {
      const variant = spec.variants[i % spec.variants.length]!;
      const model = buildModel('npc_crowd', { seed: walkerSeed++, variant });
      model.scale.setScalar(0.88 + rand() * 0.16);

      const from = Math.floor(rand() * spec.nodes.length);
      const to = pickNextNode(spec.nodes, from, -1);
      const t = rand();
      const laneX = (rand() - 0.5) * 2.2;
      const laneZ = (rand() - 0.5) * 2.2;
      const n0 = spec.nodes[from]!;
      const n1 = spec.nodes[to]!;
      const x = n0.x + (n1.x - n0.x) * t + laneX * 0.5;
      const z = n0.z + (n1.z - n0.z) * t + laneZ * 0.5;
      const tx = n1.x + laneX;
      const tz = n1.z + laneZ;
      const baseSpeed = (1.55 + rand() * 1.35) * (variant === 'porter' ? 0.8 : variant === 'foreigner' ? 1.05 : 1.0);

      model.position.set(x, 0, z);
      group.add(model);

      walkers.push({
        group: model,
        rank: i / spec.count,
        foreign: variant === 'foreigner',
        nodes: spec.nodes,
        from,
        to,
        prev: from,
        x,
        z,
        tx,
        tz,
        heading: Math.atan2(tx - x, tz - z),
        speed: baseSpeed,
        baseSpeed,
        wait: rand() < 0.25 ? 0.6 + rand() * 2.4 : 0,
        lookTarget: null,
        laneX,
        laneZ,
        phase: rand() * Math.PI * 2,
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
    update(dt: number, tier: Tier) {
      const { share, pace, browse } = CROWD[tier];
      for (let i = 0; i < walkers.length; i++) {
        const w = walkers[i]!;
        const visible = w.rank < share;
        w.group.visible = visible;
        if (!visible) continue;

        if (w.wait > 0) {
          w.wait -= dt;
          if (w.lookTarget !== null) {
            w.heading = lerpAngle(w.heading, w.lookTarget, Math.min(1, dt * 4.5));
          }
          // Gentle idle posture: settle limbs, curious head glance / subtle chat gesture
          const relax = Math.min(1, dt * 8);
          if (w.legL) w.legL.rotation.x *= 1 - relax;
          if (w.legR) w.legR.rotation.x *= 1 - relax;
          w.phase += dt * 2.2;
          if (w.armL) w.armL.rotation.x = Math.sin(w.phase) * 0.14;
          if (w.armR) w.armR.rotation.x = Math.cos(w.phase * 0.85) * 0.12;
          if (w.head) w.head.rotation.y = Math.sin(w.phase * 0.6) * 0.28;
          w.group.position.y *= 1 - relax;
          w.group.rotation.y = w.heading;
          continue;
        }

        const dx = w.tx - w.x;
        const dz = w.tz - w.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.45) {
          const arrived = w.nodes[w.to]!;
          const next = pickNextNode(w.nodes, w.to, w.from);
          w.prev = w.from;
          w.from = w.to;
          w.to = next;
          // Fresh organic lane offset & pace variation each leg
          w.laneX = (rand() - 0.5) * 2.4;
          w.laneZ = (rand() - 0.5) * 2.4;
          w.tx = w.nodes[next]!.x + w.laneX;
          w.tz = w.nodes[next]!.z + w.laneZ;
          w.speed = w.baseSpeed * (0.85 + rand() * 0.3);

          // Pause to browse stalls, admire monuments, or chat with a nearby idle shopper
          const poiChance = (arrived.poi ? 0.52 : 0.16) * browse;
          if (rand() < poiChance) {
            w.wait = 1.4 + rand() * 3.4;
            // Check if another nearby walker is standing still to face & chat
            let chatAngle: number | null = null;
            for (let j = Math.max(0, i - 14); j < Math.min(walkers.length, i + 14); j++) {
              const o = walkers[j]!;
              if (j === i || !o.group.visible) continue;
              if (o.wait > 0.5 && Math.hypot(o.x - w.x, o.z - w.z) < 2.4) {
                chatAngle = Math.atan2(o.x - w.x, o.z - w.z);
                o.lookTarget = Math.atan2(w.x - o.x, w.z - o.z);
                break;
              }
            }
            w.lookTarget = chatAngle ?? (arrived.poi ? Math.atan2(arrived.poi[0] - w.x, arrived.poi[1] - w.z) : null);
            continue;
          }
          w.lookTarget = null;
        }

        // Mild personal-space steering so passersby step naturally around each other
        let steerX = dx / (dist || 1);
        let steerZ = dz / (dist || 1);
        for (let j = Math.max(0, i - 12); j < Math.min(walkers.length, i + 12); j++) {
          const o = walkers[j]!;
          if (j === i || !o.group.visible) continue;
          const rx = w.x - o.x;
          const rz = w.z - o.z;
          const d2 = rx * rx + rz * rz;
          if (d2 > 0.01 && d2 < 1.3) {
            const push = (1.15 - Math.sqrt(d2)) * 0.65;
            const inv = 1 / Math.sqrt(d2);
            steerX += rx * inv * push;
            steerZ += rz * inv * push;
          }
        }
        const sLen = Math.hypot(steerX, steerZ) || 1;
        const speed = w.speed * pace * (tier === 3 && w.foreign ? CARAVAN_PACE : 1);
        const step = Math.min(dist, speed * dt);
        w.x += (steerX / sLen) * step;
        w.z += (steerZ / sLen) * step;
        w.heading = lerpAngle(w.heading, Math.atan2(steerX, steerZ), Math.min(1, dt * 6.5));

        w.group.position.x = w.x;
        w.group.position.z = w.z;
        w.group.rotation.y = w.heading;

        w.phase += dt * speed * 3.4;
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
