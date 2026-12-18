import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { Kit } from '../models/kit.ts';
import { PAL } from '../models/palette.ts';
import type { PalKey } from '../models/palette.ts';
import type { ModelId } from '../models/types.ts';
import { GOODS, HOMES, RING } from '../sim/data.ts';
import type { DistrictId, GoodId, HomeId } from '../sim/data.ts';
import { bulk, chestLoad } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';
import type { ActivePanel } from '../ui/ui.ts';
import type { InteriorKind } from './layout.ts';

/** Something to use in a room: it opens a panel, ends the day, or leads back outside. */
export interface Station { label: string; x: number; z: number; open: ActivePanel | 'sleep' | 'exit' }
/** Solid furniture [centre x, centre z, width, depth] */
type Box = readonly [number, number, number, number];

export interface Interior {
  kind: InteriorKind;
  group: THREE.Group;
  depth: number;
  stations: readonly Station[];
  /** Walkable floor [minX, maxX, minZ, maxZ] */
  bounds: Box;
  colliders: readonly Box[];
  spawn: readonly [number, number];
  /** South of this line, between the door posts, the trader steps outside. */
  exitZ: number;
  update(time: number, state: SimState): void;
}

const REACH = 2.3;
const DOOR_HALF = 1.9;
const PLAYER_R = 0.42;
const WALK = 8;

/** One room: floor, carpet, cutaway walls and an open south door. The helpers below furnish it and keep its colliders. */
class Room {
  k = new Kit();
  group = new THREE.Group();
  stations: Station[] = [];
  solids: Box[] = [];
  people: THREE.Object3D[] = [];
  /** what changes with the trader's fortunes */
  live: ((s: SimState) => void)[] = [];
  w: number;
  d: number;

  constructor(w: number, d: number, floor: PalKey, wall: PalKey, carpet: PalKey, trim: PalKey = 'gold') {
    this.w = w; this.d = d;
    const side = (w - 4.4) / 2, z = d / 2 - 0.3;
    this.k.box(w, 0.4, d, 'sand', { y: -0.4 }).box(w - 0.8, 0.04, d - 0.8, floor)
      .box(3.2, 0.06, d - 3.4, carpet, { y: 0.01, z: 0.6 }).box(3.5, 0.05, d - 3.1, trim, { y: 0.005, z: 0.6 })
      .box(w, 5.2, 0.7, wall, { z: -z }).box(w, 0.5, 0.8, 'graniteDark', { z: -z })
      .box(3.8, 0.1, 1.2, 'ochre', { z: z - 0.1 });
    for (const s of [-1, 1]) this.k.box(0.7, 4.6, d, wall, { x: s * (w / 2 - 0.3) })
      .box(side, 1.4, 0.6, wall, { x: s * (w / 2 - side / 2), z })
      .box(0.55, 2.8, 0.75, 'ochreDark', { x: s * 2.1, z });
    this.stations.push({ label: 'Step outside', x: 0, z: d / 2 - 1.2, open: 'exit' });
  }
  solid(x: number, z: number, w: number, d: number): this {
    this.solids.push([x, z, w, d]);
    return this;
  }
  station(label: string, x: number, z: number, open: Station['open']): this {
    this.stations.push({ label, x, z, open });
    return this;
  }
  table(x: number, z: number, w: number, d: number, h = 1.05, top: PalKey = 'wood'): this {
    this.k.box(w, h, d, 'woodDark', { x, z }).box(w + 0.15, 0.13, d + 0.15, top, { x, y: h, z });
    return this.solid(x, z, w, d);
  }
  pillars(xs: number[], zs: number[], shaft: PalKey = 'ochre'): this {
    for (const x of xs) for (const z of zs) {
      this.k.box(0.75, 0.35, 0.75, 'graniteDark', { x, z }).cyl(0.24, 0.28, 4.1, shaft, { x, y: 0.35, z })
        .box(0.9, 0.28, 0.9, 'ochreDark', { x, y: 4.45, z });
      this.solid(x, z, 0.7, 0.7);
    }
    return this;
  }
  lamps(...spots: [number, number][]): this {
    for (const [x, z] of spots) this.k.cyl(0.04, 0.04, 1.1, 'iron', { x, y: 3.4, z }, 5)
      .cyl(0.24, 0.14, 0.24, 'gold', { x, y: 3.2, z }).ball(0.14, 'gold', { x, y: 3.48, z, mat: 'glow' }, 0);
    return this;
  }
  jars(c: PalKey, ...spots: [number, number][]): this {
    for (const [x, z] of spots) {
      this.k.cyl(0.3, 0.42, 0.7, c, { x, z }).cyl(0.2, 0.3, 0.2, c, { x, y: 0.7, z }).cyl(0.26, 0.2, 0.12, 'gold', { x, y: 0.9, z });
      this.solid(x, z, 0.8, 0.8);
    }
    return this;
  }
  /** Cloth hung on the north wall, with a gold sun on it. */
  banner(x: number, w: number, c: PalKey): this {
    const z = 0.75 - this.d / 2;
    this.k.box(w, 2.2, 0.1, c, { x, y: 2.1, z }).box(w + 0.2, 0.18, 0.16, 'gold', { x, y: 4.3, z }).ball(0.42, 'gold', { x, y: 3.25, z: z + 0.1, s: [1, 1, 0.25] }, 0);
    return this;
  }
  person(id: ModelId, x: number, z: number, ry = 0, variant?: string, seated = false): this {
    const g = buildModel(id, { seed: 41 + this.people.length, ...(variant ? { variant } : {}) });
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    if (seated) for (const leg of ['legL', 'legR']) g.getObjectByName(leg)!.rotation.x = -1.45;
    g.userData.y = seated ? -0.25 : 0;
    this.people.push(g);
    this.group.add(g);
    return this.solid(x, z, 0.7, 0.7);
  }
  /** A pile that grows with what is in store: spot i shows while `full` is above i / spots.length. */
  pile(good: GoodId, spots: [number, number, number][], full: (s: SimState) => number): this {
    const prop = cargo(good);
    const props = spots.map(([x, y, z]) => {
      const p = prop.clone();
      p.position.set(x, y, z);
      this.group.add(p);
      return p;
    });
    this.live.push((s) => { const n = full(s) * props.length; props.forEach((p, i) => { p.visible = i < n; }); });
    return this;
  }
  finish(kind: InteriorKind): Interior {
    const { group, w, d, stations, people, live } = this;
    group.name = `interior:${kind}`;
    group.add(this.k.finish('shell'));
    const ring = new THREE.RingGeometry(0.52, 0.72, 24).rotateX(-Math.PI / 2);
    const beacons = stations.map((st) => {
      const m = new THREE.Mesh(ring, new THREE.MeshBasicMaterial({ color: st.open === 'exit' ? PAL.verdigris : PAL.gold, transparent: true, opacity: 0.65, side: THREE.DoubleSide }));
      m.position.set(st.x, 0.09, st.z);
      group.add(m);
      return m;
    });
    const light = new THREE.PointLight(0xffcb80, 2.2, w + 8, 1.4);
    light.position.set(0, 4.2, -1.5);
    group.add(light);
    return {
      kind, group, depth: d, stations, colliders: this.solids,
      bounds: [1.2 - w / 2, w / 2 - 1.2, 1.2 - d / 2, d / 2 - 0.9],
      spawn: [0, d / 2 - 2.4],
      exitZ: d / 2 - 1.25,
      update(time, state) {
        people.forEach((p, i) => { p.position.y = p.userData.y + Math.sin(time * 2.2 + i) * 0.03; });
        beacons.forEach((b, i) => b.scale.setScalar(0.94 + Math.sin(time * 3 + i * 1.4) * 0.08));
        for (const f of live) f(state);
      },
    };
  }
}

/** One piece of stored cargo, about 0.8 wide. */
function cargo(good: GoodId): THREE.Group {
  const k = new Kit();
  if (good === 'betel') k.cyl(0.4, 0.3, 0.42, 'ochreDark').ball(0.34, 'betelGreen', { y: 0.46, s: [1, 0.6, 1] }, 0);
  else if (good === 'pepper') k.ball(0.42, 'sand', { y: 0.32, s: [1, 0.78, 1] }).cone(0.2, 0.22, 'pepper', { y: 0.58 });
  else if (good === 'textile') for (let i = 0; i < 3; i++) k.box(0.8, 0.2, 0.6, (['indigo', 'rose', 'verdigris'] as const)[i]!, { y: i * 0.21 });
  else if (good === 'porcelain') k.cyl(0.2, 0.32, 0.5, 'cream').cyl(0.33, 0.33, 0.14, 'porcelainBlue', { y: 0.16 }).cyl(0.22, 0.14, 0.16, 'cream', { y: 0.5 });
  else k.box(0.7, 0.4, 0.5, 'woodDark').box(0.74, 0.1, 0.54, 'gold', { y: 0.4 }).ball(0.14, 'gemRed', { y: 0.6 }, 0);
  return k.finish(`cargo:${good}`);
}
const share = (s: SimState) => (HOMES[s.home].chest ? chestLoad(s) / HOMES[s.home].chest : 0);

function guild(): Room {
  const r = new Room(16, 13, 'plaster', 'dressedStone', 'vermilion');
  r.pillars([-3.9, 3.9], [-3.4, 2.2]).lamps([-2.4, -3.5], [2.4, -3.5], [-4.2, 0.4], [4.2, 0.4]).banner(0, 3.4, 'vermilion');
  // Banker's desk with ledger and brass scales; charter wall; cart workshop; lamp shrine
  r.table(0, -4.6, 4.6, 1.25, 1.1).table(-6.4, -0.6, 1, 3.1).table(6.4, -0.6, 1, 3.1)
    .person('npc_guild_elder', 0, -5.45).person('npc_broker', 7.2, -0.6, -Math.PI / 2);
  r.k.box(1.1, 0.08, 0.75, 'cream', { x: -0.9, y: 1.24, z: -4.55 }).cyl(0.05, 0.07, 0.65, 'gold', { x: 0.7, y: 1.24, z: -4.6 }, 6)
    .box(0.7, 0.05, 0.05, 'gold', { x: 0.7, y: 1.85, z: -4.6 })
    .box(0.16, 2.1, 3.2, 'woodDark', { x: -7.25, y: 1.8, z: -0.6 }).cyl(0.6, 0.6, 0.16, 'wood', { x: 6.5, y: 1.8, z: -1.5, rx: 1.3 }, 10).cyl(0.14, 0.14, 0.3, 'gold', { x: 6.5, y: 1.75, z: -1.45, rx: 1.3 });
  for (const [z, y] of [[-1.5, 2.75], [-0.4, 2.75], [0.5, 2.1]] as const) r.k.box(0.08, 0.7, 0.85, 'cream', { x: -7.1, y, z });
  for (const x of [0.38, 1.02]) r.k.cyl(0.16, 0.12, 0.06, 'gold', { x, y: 1.56, z: -4.6 });
  r.k.box(1.2, 0.7, 1.2, 'granite', { x: -6.2, z: 3.6 }).cone(0.6, 1.2, 'ochre', { x: -6.2, y: 1.9, z: 3.6 }, 6).box(1.1, 0.14, 1.1, 'gold', { x: -6.2, y: 1.8, z: 3.6 })
    .cyl(0.24, 0.12, 0.16, 'gold', { x: -6.2, y: 0.7, z: 3.6 }).ball(0.16, 'gold', { x: -6.2, y: 1.04, z: 3.6, mat: 'glow' }, 0);
  for (const [x, z] of [[-6.7, 3.1], [-5.7, 3.1], [-6.7, 4.1], [-5.7, 4.1]] as const) r.k.cyl(0.07, 0.07, 1.1, 'granite', { x, y: 0.7, z }, 5);
  return r.solid(-6.2, 3.6, 1.2, 1.2).jars('terracotta', [-5.6, -5.1], [5.6, -5.1])
    .station('Guild Banker · loans', 0, -3.1, { kind: 'guild' }).station('Contract Board', -5.1, -0.6, { kind: 'guild' })
    .station('Cartwright · bigger carts', 5.1, -0.6, { kind: 'guild' }).station('Temple Gift Shrine', -4.8, 3.4, { kind: 'guild' });
}

const HOUSE: Record<HomeId, [number, number, PalKey, PalKey, PalKey]> = {
  loft: [10, 9, 'earth', 'plasterShade', 'road'],
  canal: [13, 10, 'plaster', 'plaster', 'verdigris'],
  townhouse: [16, 12, 'wood', 'graniteLight', 'indigo'],
  haveli: [20, 14, 'cream', 'dressedStone', 'vermilion'],
};
/** The same three stations in every home, and a grander room around them on each step of the ladder. */
function home(id: HomeId): Room {
  const [w, d, floor, wall, carpet] = HOUSE[id];
  const r = new Room(w, d, floor, wall, carpet, id === 'loft' ? 'sand' : 'gold');
  const [x, z] = [w / 2 - 2, d / 2 - 2.2], fine = id === 'townhouse' || id === 'haveli';
  // Charpoy
  r.k.box(1.5, 0.14, 2.6, 'sand', { x: -x, y: 0.45, z: -z }).box(1.3, 0.16, 2.1, carpet, { x: -x, y: 0.59, z: 0.2 - z }).box(1, 0.18, 0.45, 'cream', { x: -x, y: 0.62, z: -z - 1 });
  for (const s of [-1, 1]) for (const t of [-1, 1]) r.k.cyl(0.09, 0.07, 0.7, fine ? 'gold' : 'woodDark', { x: s * 0.72 - x, z: t * 1.25 - z }, 6);
  r.solid(-x, -z, 1.5, 2.6).station('Charpoy · sleep', 1.6 - x, 0.5 - z, 'sleep');
  // Chest, with sacks beside it once it fills up
  r.k.box(1.5, 0.7, 0.9, 'wood', { x, z: -z - 0.5 }).cyl(0.45, 0.45, 1.5, 'woodDark', { x: x + 0.75, y: 0.7, z: -z - 0.5, rz: Math.PI / 2 }).box(0.3, 0.35, 0.95, 'gold', { x, y: 0.5, z: -z - 0.48 });
  r.solid(x, -z - 0.5, 1.5, 0.9).pile('pepper', [[x - 1.3, 0, -z - 0.6], [x - 2.1, 0, -z - 0.6], [x - 1.7, 0.5, -z - 0.6]], share)
    .station('Chest', x - 0.2, 0.9 - z, { kind: 'chest' });
  // Ledger desk
  r.table(x + 0.2, 1, 1, 1.8, 0.8).station('Ledger desk', x - 1.2, 1, { kind: 'home' });
  r.k.box(0.6, 0.08, 0.8, 'cream', { x: x + 0.1, y: 0.94, z: 1 });
  r.lamps([-w / 4, 0.4], [w / 4, 0.4]);
  // Trophies over the bed wall: a seal for every stand, a wheel for every cart
  const trophy = (tx: number, kit: Kit, won: (s: SimState) => boolean) => {
    const g = kit.finish('trophy');
    g.position.set(tx, 3, 0.7 - d / 2);
    r.group.add(g);
    r.live.push((s) => { g.visible = won(s); });
  };
  RING.forEach((at: DistrictId, i) => trophy((i - 2.5) * 0.78, new Kit().cyl(0.32, 0.32, 0.1, 'gold', { rx: Math.PI / 2 }, 10).cyl(0.2, 0.2, 0.06, i % 2 ? 'indigo' : 'vermilion', { z: 0.1, rx: Math.PI / 2 }), (s) => s.stands[at] !== undefined));
  for (const c of [1, 2]) trophy((c - 1.5) * 1.1, new Kit().geom(new THREE.TorusGeometry(0.36, 0.07, 5, 12), 'woodDark', { y: 1.1 }).box(0.7, 0.07, 0.07, 'wood', { y: 1.06 }).box(0.07, 0.7, 0.07, 'wood', { y: 0.75 }), (s) => s.cart >= c);

  if (id === 'loft') r.k.box(1.6, 0.06, 0.9, 'sand', { x: -x, y: 0.02, z: 1.4 });
  else r.jars(id === 'canal' ? 'terracotta' : 'porcelainBlue', [-x - 0.3, d / 2 - 1.9], [x + 0.3, d / 2 - 1.9]);
  if (id === 'canal') r.k.box(0.9, 0.06, d - 5.4, 'canal', { x: -x - 0.3, y: 0.03, z: 1 }).ball(0.2, 'rose', { x: -x - 0.3, y: 0.12, z: 1 }, 0);
  if (id === 'townhouse') {
    r.pillars([-4.2, 4.2], [-2, 3], 'wood');
    for (let i = 0; i < 4; i++) r.k.box(0.9, 0.5, 0.6, (['rose', 'indigo', 'turmeric', 'verdigris'] as const)[i]!, { x: (i - 1.5) * 1.1, y: 0.75, z: 1 - d / 2 });
    r.table(0, 1 - d / 2, 4.6, 0.7, 0.6);
  }
  if (id === 'haveli') {
    r.pillars([-5.4, 5.4], [-3.6, 0, 3.6], 'cream').banner(-5.2, 2, 'indigo').banner(5.2, 2, 'indigo').lamps([-3.4, -3.6], [3.4, -3.6]);
    // A swing seat, the pride of the house
    for (const s of [-1, 1]) r.k.box(0.1, 2, 0.1, 'gold', { x: s * 1.3, y: 0.6, z: -4.6 });
    r.k.box(2.8, 0.18, 1, 'wood', { y: 0.6, z: -4.6 }).box(2.6, 0.2, 0.9, 'vermilion', { y: 0.78, z: -4.6 }).box(3, 0.16, 0.2, 'gold', { y: 2.6, z: -4.6 });
    r.solid(0, -4.6, 2.8, 1);
  }
  return r;
}

function tavern(): Room {
  const r = new Room(16, 12, 'wood', 'plasterShade', 'terracotta');
  r.table(0, -3.9, 6, 1).person('npc_broker', 0, -4.9, 0, 'weaver').pillars([-3.6, 3.6], [-1.4, 3], 'woodDark')
    .lamps([-5.4, 0.6], [5.4, 0.6], [-2, -3], [2, -3], [0, 1.4]).jars('terracotta', [-6.4, -4.4], [-5.4, -4.4], [-6.4, -3.4], [6.4, -4.4]);
  for (const i of [-2, -1, 1, 2]) r.k.cyl(0.2, 0.14, 0.3, i % 2 ? 'terracotta' : 'gold', { x: i * 1.1, y: 1.18, z: -3.9 });
  r.k.cyl(0.34, 0.4, 0.5, 'iron', { y: 1.18, z: -3.9 }).ball(0.2, 'gold', { y: 1.2, z: -3.6, mat: 'glow' }, 0);
  for (const s of [-1, 1]) {
    const x = s * 5.6;
    r.table(x, 0.8, 1.9, 1.2, 0.75);
    for (const z of [-0.5, 2.1]) r.k.box(1.9, 0.4, 0.5, 'wood', { x, z });
    r.solid(x, -0.5, 1.9, 0.5).solid(x, 2.1, 1.9, 0.5);
    for (const i of [-0.5, 0.5]) r.k.cyl(0.14, 0.1, 0.2, 'cream', { x: x + i, y: 0.9, z: 0.8 + i / 3 });
  }
  return r.person('npc_crowd', 5.6, -0.6, 0, 'foreigner', true).person('npc_farmer', -5.6, -0.6, 0, 'ferryman', true).person('npc_crowd', -5.9, 2.2, Math.PI, 'pilgrim', true)
    .station('Innkeeper · spiced tea', 0, -2.4, { kind: 'tavern' }).station('Traveler’s table', 3.9, 0.8, { kind: 'tavern', table: true });
}

function warehouse(): Room {
  const r = new Room(17, 13, 'sand', 'dressedStone', 'road', 'sand');
  // One pallet and one shelf for each good that keeps: eight pieces, filling as the chest does
  (GOODS.filter((g) => g !== 'horse')).forEach((g, i) => {
    const x = (i - 2) * 2.9, z = -4.2;
    r.k.box(2.2, 0.16, 1.5, 'wood', { x, z }).box(2.2, 0.1, 1.5, 'wood', { x, y: 1.25, z });
    for (const s of [-1, 1]) r.k.box(0.14, 2.4, 1.5, 'woodDark', { x: x + s * 1.1, z });
    r.solid(x, z, 2.3, 1.5).pile(g, [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [x + (n & 1 ? 0.48 : -0.48), n < 4 ? 0.16 : 1.35, z + (n & 2 ? -0.35 : 0.4)]), (s) => (s.chest[g] * bulk(g)) / 40);
  });
  r.table(-6.2, 1, 1.1, 2.8).person('npc_broker', -7.2, 1, Math.PI / 2, 'saraf').pillars([-3.6, 3.6], [-0.6], 'woodDark').lamps([-4.6, 1], [4.6, 1], [0, -2.4]);
  r.k.box(0.7, 0.08, 0.9, 'cream', { x: -6.2, y: 1.18, z: 1 }).box(1.6, 1.2, 1.6, 'wood', { x: 6.2, z: 1.6 }).box(1.2, 0.9, 1.2, 'ochreDark', { x: 6.2, y: 1.2, z: 1.6 }).box(1.3, 1, 1.3, 'wood', { x: 6.3, z: 3.4 });
  return r.solid(6.2, 1.6, 1.6, 1.6).solid(6.3, 3.4, 1.3, 1.3).jars('terracotta', [6.4, -0.6])
    .station('Storekeeper · your chest', -4.7, 1, { kind: 'chest' });
}

function foreignHouse(): Room {
  const r = new Room(20, 14, 'plaster', 'plasterShade', 'porcelainBlue');
  for (const x of [-6, 0, 6]) {
    r.k.prism([[-2.3, 0], [-2.3, 2.4], [-1.4, 3.6], [0, 4.2], [1.4, 3.6], [2.3, 2.4], [2.3, 0]], 0.12, 'ochreLight', { x, z: -6.3 })
      .prism([[-1.9, 0], [-1.9, 2.3], [-1.1, 3.3], [0, 3.8], [1.1, 3.3], [1.9, 2.3], [1.9, 0]], 0.16, 'indigo', { x, z: -6.28 })
      .box(3.2, 0.05, 2.6, x ? 'rose' : 'gold', { x, y: 0.02, z: -2.6 });
    r.table(x, -4.4, 3.4, 1);
  }
  r.person('npc_italian', -6, -5.4).person('npc_persian', 0, -5.4).person('npc_portuguese', 6, -5.4)
    .pillars([-3, 3], [-4.6], 'cream').pillars([-8, 8], [4.2], 'cream').jars('porcelainBlue', [-8.4, 1], [-8.4, 2.4], [-7.2, 1.7]).lamps([-3, -2.4], [3, -2.4], [-5.5, 2], [5.5, 2]);
  r.k.box(1, 0.1, 0.7, 'cream', { x: -6.4, y: 1.18, z: -4.4 }).cone(0.2, 0.3, 'pepper', { x: -5.2, y: 1.18, z: -4.4 }).cyl(0.16, 0.16, 0.1, 'gold', { x: 0.6, y: 1.18, z: -4.4 }).box(0.9, 0.08, 0.6, 'cream', { x: -0.5, y: 1.18, z: -4.4 }).box(0.5, 0.3, 0.3, 'horseBay', { x: 6, y: 1.18, z: -4.4 });
  // Horse tapestry on the east wall
  r.k.box(0.1, 2.6, 4, 'vermilion', { x: 9.25, y: 1.5, z: -0.6 });
  for (const [h, dd, y, z] of [[0.7, 1.6, 2.5, -0.6], [0.9, 0.4, 2.9, -1.6], [0.35, 0.7, 3.6, -1.9], [0.8, 0.2, 1.8, -1.2], [0.8, 0.2, 1.8, 0]] as const) r.k.box(0.14, h, dd, 'horseGrey', { x: 9.2, y, z });
  // Auction table and hammer
  r.k.cyl(1.2, 1, 0.9, 'woodDark', { x: 5.4, z: 1.8 }, 10).cyl(1.3, 1.3, 0.12, 'wood', { x: 5.4, y: 0.9, z: 1.8 }, 10).cyl(0.14, 0.14, 0.5, 'gold', { x: 5.4, y: 1.12, z: 1.8, rz: Math.PI / 2 });
  return r.solid(5.4, 1.8, 2.2, 2.2).station('Messer Lorenzo · the voyage', -6, -2.9, { kind: 'npc', npcId: 'marco_aniello_ferraro' })
    .station('Khwaja Behruz · hundi', 0, -2.9, { kind: 'npc', npcId: 'khwaja_mir_hasan' }).station('Dom Gaspar · warhorses', 6, -2.9, { kind: 'npc', npcId: 'duarte_vaz' })
    .station('Vitthala auction table', 3.4, 1.8, { kind: 'stand', at: 'vitthala_bazaar' });
}

function palaceHall(): Room {
  const r = new Room(20, 18, 'ochreLight', 'dressedStone', 'vermilion');
  r.pillars([-6.6, 6.6], [-4.6, -0.6, 3.4], 'vermilion').banner(-5.6, 2.4, 'indigo').banner(5.6, 2.4, 'indigo').lamps([-3, -2], [3, -2], [-3, 3], [3, 3]);
  // The throne, under a gold canopy
  r.k.box(8, 0.4, 2.8, 'granite', { z: -7.1 }).box(5, 0.35, 2.2, 'graniteLight', { y: 0.4, z: -7.3 }).box(1.9, 0.7, 1.1, 'gold', { y: 0.75, z: -7.4 }).box(1.9, 1.9, 0.3, 'vermilion', { y: 1.3, z: -7.95 }).cone(1.9, 1.1, 'gold', { y: 4, z: -7.4 }, 8);
  for (const s of [-1, 1]) r.k.cyl(0.1, 0.1, 3.4, 'gold', { x: s * 1.5, y: 0.7, z: -6.8 });
  r.solid(0, -7.1, 8, 2.8);
  // Eight seats in two rows: seven poets, and the empty one nearest the throne
  for (const s of [-1, 1]) for (const i of [0, 1, 2, 3]) {
    const x = s * 4.4, z = -3.9 + i * 2.3, empty = s > 0 && i === 0;
    r.k.box(1.2, 0.5, 1.2, 'woodDark', { x, z }).box(1.1, 0.14, 1.1, empty ? 'gold' : 'indigo', { x, y: 0.5, z, ...(empty ? { mat: 'glow' as const } : {}) }).box(0.2, 1.3, 1.2, empty ? 'gold' : 'wood', { x: x + s * 0.55, y: 0.5, z });
    if (empty) r.solid(x, z, 1.2, 1.2); else r.person('npc_scholar_poet', x, z, -s * Math.PI / 2, undefined, true).solid(x, z, 1.2, 1.2);
  }
  r.person('npc_scholar_poet', -2.4, -4.9).table(7.2, 6.4, 1, 2.2, 0.8).person('npc_broker', 8.2, 6.4, -Math.PI / 2, 'saraf');
  r.k.box(0.6, 0.08, 1, 'cream', { x: 7.1, y: 0.94, z: 6.4 });
  return r.station('Allasani Peddana · the eighth seat', -1.4, -4, { kind: 'npc', npcId: 'allasani_peddana' })
    .station('Royal Scribe · betel charter', 5.7, 6.4, { kind: 'stand', at: 'pan_supari' });
}

const ROOMS: Record<Exclude<InteriorKind, 'home'>, () => Room> = { guild, tavern, warehouse, foreign_house: foreignHouse, palace_hall: palaceHall };
/** Builds one room in its own group. A home is furnished for the residence the trader rents. */
export const buildInterior = (kind: InteriorKind, id: HomeId = 'loft'): Interior => (kind === 'home' ? home(id) : ROOMS[kind]()).finish(kind);

const solidAt = (room: Interior, x: number, z: number) =>
  room.colliders.some(([cx, cz, w, d]) => Math.abs(x - cx) < w / 2 + PLAYER_R && Math.abs(z - cz) < d / 2 + PLAYER_R);
/** One step indoors, sliding along walls and furniture. true: the trader walked out through the door. */
export function walkInside(room: Interior, p: { x: number; z: number; vx: number; vz: number; heading: number }, mx: number, mz: number, dt: number): boolean {
  const [x0, x1, z0, z1] = room.bounds, { x, z } = p;
  const nx = Math.max(x0, Math.min(x1, x + mx * WALK * dt)), nz = Math.max(z0, Math.min(z1, z + mz * WALK * dt));
  if (!solidAt(room, nx, z)) p.x = nx;
  if (!solidAt(room, p.x, nz)) p.z = nz;
  p.vx = (p.x - x) / Math.max(dt, 0.001);
  p.vz = (p.z - z) / Math.max(dt, 0.001);
  if (Math.hypot(mx, mz) > 0.05) p.heading = Math.atan2(mx, mz);
  return p.z >= room.exitZ && Math.abs(p.x) <= DOOR_HALF && mz > 0.2;
}
/** The station within reach, nearest first. */
export const stationNear = (room: Interior, x: number, z: number): (Station & { dist: number }) | null =>
  room.stations.map((s) => ({ ...s, dist: Math.hypot(x - s.x, z - s.z) })).filter((s) => s.dist <= REACH).sort((a, b) => a.dist - b.dist)[0] ?? null;
