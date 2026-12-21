import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from '../src/models/catalog.ts';
import type { ModelMeta } from '../src/models/types.ts';
import { blockedAt, PlayerController } from '../src/engine/player.ts';
import { buildCrowds } from '../src/world/crowds.ts';
import { buildScatter } from '../src/world/scatter.ts';
import { BARRIERS, BARRIER_T, DISTRICTS, DOORS, doorstep, PLACES, PORTALS, RIVER_N, RIVER_Z, TIER_PROPS, VILLAGE_HOMES, WORLD } from '../src/world/layout.ts';
import { DISTRICT_IDS } from '../src/sim/data.ts';

interface R { id: string; x0: number; x1: number; z0: number; z1: number }
const rect = (id: string, px: number, pz: number, ry: number, c: { x: number; z: number; w: number; d: number }): R => {
  const cs = Math.cos(ry), sn = Math.sin(ry);
  const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const x = c.x + (i! * c.w) / 2, z = c.z + (j! * c.d) / 2;
    return [px + x * cs + z * sn, pz - x * sn + z * cs];
  });
  const xs = pts.map((p) => p[0]!), zs = pts.map((p) => p[1]!);
  return { id, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
};
const meta = (id: string) => (CATALOG as Record<string, ModelMeta>)[id]!;

test('footprints do not overlap (ridges may)', () => {
  const rs = [
    ...PLACES.filter((p) => p.m !== 'boulder_ridge').map((p) => rect(`${p.m}@${p.x},${p.z}`, p.x, p.z, p.ry ?? 0, { x: 0, z: 0, w: meta(p.m).w, d: meta(p.m).d })),
    ...VILLAGE_HOMES.map(([x, z, ry, st]) => rect(`village_home@${x},${z}`, x, z, ry, { x: 0, z: 0, w: st ? 5.6 : 4.8, d: st ? 4.4 : 3.8 })),
  ];
  const hits: string[] = [];
  rs.forEach((a, i) => rs.slice(i + 1).forEach((b) => {
    if (a.x0 < b.x1 - 0.01 && b.x0 < a.x1 - 0.01 && a.z0 < b.z1 - 0.01 && b.z0 < a.z1 - 0.01) hits.push(`${a.id} x ${b.id}`);
  }));
  assert.deepEqual(hits, []);
});

const T = BARRIER_T / 2;
const barriers: R[] = BARRIERS.map(({ line: [x0, z0, x1, z1] }) => x0 === x1
  ? { id: 'barrier', x0: x0 - T, x1: x1 + T, z0, z1 } : { id: 'barrier', x0, x1, z0: z0 - T, z1: z1 + T });
const solids = [
  ...barriers,
  ...PLACES.flatMap((p) => meta(p.m).colliders.map((c) => rect(p.m, p.x, p.z, p.ry ?? 0, c))),
  ...VILLAGE_HOMES.map(([x, z, ry, st]) => rect('village_home', x, z, ry, { x: 0, z: 0, w: st ? 5.6 : 4.8, d: st ? 4.4 : 3.8 })),
];
const key = (x: number, z: number) => `${x},${z}`;
/** Flood fill for a player of radius 0.4 on a 0.5 grid. */
function reach(start: readonly [number, number], extra: R[] = []): Set<string> {
  const r = 0.4, step = 0.5, all = [...solids, ...extra];
  const blocked = (x: number, z: number) => x < WORLD.minX || x > WORLD.maxX || z < WORLD.minZ || z > WORLD.maxZ || (z < RIVER_Z && z > RIVER_N) ||
    all.some((s) => x > s.x0 - r && x < s.x1 + r && z > s.z0 - r && z < s.z1 + r);
  const seen = new Set([key(...start)]), queue: [number, number][] = [[...start]];
  while (queue.length) {
    const [x, z] = queue.pop()!;
    for (const [dx, dz] of [[step, 0], [-step, 0], [0, step], [0, -step]] as const) {
      const k = key(x + dx, z + dz);
      if (!seen.has(k) && !blocked(x + dx, z + dz)) { seen.add(k); queue.push([x + dx, z + dz]); }
    }
  }
  return seen;
}

test('barriers stay clear of models', () => {
  const hits = [
    ...PLACES.filter((p) => p.m !== 'boulder_ridge').map((p) => rect(p.m, p.x, p.z, p.ry ?? 0, { x: 0, z: 0, w: meta(p.m).w, d: meta(p.m).d })),
    ...VILLAGE_HOMES.map(([x, z, ry, st]) => rect(`village_home@${x},${z}`, x, z, ry, { x: 0, z: 0, w: st ? 5.6 : 4.8, d: st ? 4.4 : 3.8 })),
  ].flatMap((a) => barriers.filter((b) => a.x0 < b.x1 - 0.01 && b.x0 < a.x1 - 0.01 && a.z0 < b.z1 - 0.01 && b.z0 < a.z1 - 0.01).map((b) => `${a.id} x ${b.x0},${b.z0}`));
  assert.deepEqual(hits, []);
});

const ANEGUNDI = DISTRICTS.find((d) => d.id === 'anegundi')!.spawn;
test('every spawn, shop front and gate is reachable on foot, from Hampi or from the Anegundi landing', () => {
  const city = reach(DISTRICTS[0]!.spawn), far = reach(ANEGUNDI), missing: string[] = [];
  assert.ok(!city.has(key(...ANEGUNDI)), 'only the coracle crosses the Tungabhadra');
  const seen = new Set([...city, ...far]);
  for (const d of DISTRICTS) if (!seen.has(key(...d.spawn))) missing.push(`spawn ${d.id}`);
  for (const p of PLACES) if (/^(stall_|npc_|guild_hall|player_stand)/.test(p.m)) {
    const f = meta(p.m).d / 2 + 1, ry = p.ry ?? 0;
    const x = Math.round((p.x + Math.sin(ry) * f) * 2) / 2, z = Math.round((p.z + Math.cos(ry) * f) * 2) / 2;
    if (!seen.has(key(x, z))) missing.push(`${p.m} front ${x},${z}`);
  }
  for (const p of PORTALS) if (!seen.has(key(p.x, p.z))) missing.push(`portal ${p.x},${p.z}`);
  assert.deepEqual(missing, []);
});

test('districts are sealed: portals are the only way through', () => {
  const closed: R[] = PORTALS.map((p) => p.axis === 'x'
    ? { id: 'portal', x0: p.x - 0.5, x1: p.x + 0.5, z0: p.z - p.half, z1: p.z + p.half }
    : { id: 'portal', x0: p.x - p.half, x1: p.x + p.half, z0: p.z - 0.5, z1: p.z + 0.5 });
  const leaks = DISTRICTS.flatMap((a) => {
    const seen = reach(a.spawn, closed);
    return DISTRICTS.filter((b) => b !== a && seen.has(key(...b.spawn))).map((b) => `${a.id} -> ${b.id}`);
  });
  assert.deepEqual(leaks, []);
});

test('stands: one per district, solid, reachable on foot from its own spawn and offered right there', () => {
  const stands = PLACES.filter((p) => p.m === 'player_stand');
  assert.deepEqual(stands.map((p) => p.id).sort(), [...DISTRICT_IDS].sort());
  assert.ok(meta('player_stand').colliders.length > 0);
  const closed: R[] = PORTALS.map((p) => ({ id: 'portal', x0: p.x - (p.axis === 'x' ? 0.5 : p.half), x1: p.x + (p.axis === 'x' ? 0.5 : p.half), z0: p.z - (p.axis === 'x' ? p.half : 0.5), z1: p.z + (p.axis === 'x' ? p.half : 0.5) }));
  for (const p of stands) {
    const home = DISTRICTS.find((d) => d.id === p.id)!;
    const f = meta(p.m).d / 2 + 1, ry = p.ry ?? 0;
    const x = Math.round((p.x + Math.sin(ry) * f) * 2) / 2, z = Math.round((p.z + Math.cos(ry) * f) * 2) / 2;
    assert.ok(reach(home.spawn, closed).has(key(x, z)), `${p.id}: front ${x},${z}`);
    const c = new PlayerController(home.id);
    c.x = x; c.z = z;
    assert.deepEqual([c.findNearestInteractable(home.id)?.kind, c.findNearestInteractable(home.id)?.place?.id], ['stand', p.id]);
  }
});

test('city props: walk-through, clear of walls and buildings, and every arch spans a street that leads through it', () => {
  const seen = reach(DISTRICTS[0]!.spawn);
  const places = PLACES.filter((p) => p.m !== 'boulder_ridge' && !p.m.startsWith('npc_')).map((p) => rect(`${p.m}@${p.x},${p.z}`, p.x, p.z, p.ry ?? 0, { x: 0, z: 0, w: meta(p.m).w, d: meta(p.m).d }));
  for (const p of TIER_PROPS) {
    const m = meta(p.m), me = `${p.m}@${p.x},${p.z}`;
    assert.equal(m.colliders.length, 0, p.m);
    const a = rect(me, p.x, p.z, p.ry ?? 0, { x: 0, z: 0, w: m.w, d: m.d });
    const hits = [...barriers, ...places].filter((b) => a.x0 < b.x1 - 0.01 && b.x0 < a.x1 - 0.01 && a.z0 < b.z1 - 0.01 && b.z0 < a.z1 - 0.01).map((b) => b.id);
    assert.deepEqual(hits, p.m === 'tier_scaffold' ? [`gopuram_virupaksha@${p.x},${p.z}`] : [], me);
    if (p.m !== 'tier_scaffold') for (const k of [-2, 0, 2]) {
      const [dx, dz] = [Math.sin(p.ry ?? 0) * k, Math.cos(p.ry ?? 0) * k];
      assert.ok(seen.has(key(Math.round((p.x + dx) * 2) / 2, Math.round((p.z + dz) * 2) / 2)), `${me} is blocked`);
    }
  }
});

test('the city is 1.30 to 1.40 times as wide as the old 140, Kamalapura and Anegundi stretch the depth past the river, and walking keeps up', () => {
  const k = (WORLD.maxX - WORLD.minX) / 140, deep = (WORLD.maxZ - WORLD.minZ) / 132;
  assert.ok(k >= 1.3 && k <= 1.4, String(k));
  assert.ok(deep >= 1.7 && deep <= 1.9, String(deep));
  for (const d of DISTRICTS) {
    assert.ok(d.x - d.w / 2 >= WORLD.minX && d.x + d.w / 2 <= WORLD.maxX && d.z - d.d / 2 >= WORLD.minZ && d.z + d.d / 2 <= WORLD.maxZ, d.id);
  }
  const stride = (cart: number) => {
    const p = new PlayerController('hampi_bazaar'), x = p.x;
    p.cart = cart;
    for (let i = 0; i < 30; i++) p.step(1 / 60, 1, 0, 'hampi_bazaar');
    return (p.x - x) * 2;
  };
  const [foot, hand, ox] = [stride(0), stride(1), stride(2)] as [number, number, number];
  assert.ok(Math.abs(foot / 7.6 - 1.28) < 0.02, `${foot} a second on foot`);
  assert.ok(hand > foot && ox > hand && ox < foot * 1.1, 'a better cart rolls a little easier');
});

test('the crowd keeps out of buildings, and no tree hides a front door', () => {
  const rig = buildCrowds();
  let inside = 0, all = 0;
  for (let t = 0; t < 3600; t++) {
    rig.update(1 / 30, 3);
    if (t % 10 === 0) for (const { position: { x, z } } of rig.group.children) if (x < WORLD.maxX - 2) { all++; if (blockedAt(x, z)) inside++; }
  }
  assert.ok(inside / all < 0.005, `${((100 * inside) / all).toFixed(2)}% of the time in a wall`);
  const doors = PLACES.filter((p) => p.m in DOORS).map(doorstep);
  for (const c of buildScatter().children) {
    if (!/palm/.test(c.name) || !('getMatrixAt' in c)) continue;
    const { array, count } = (c as unknown as { instanceMatrix: { array: Float32Array; count: number } }).instanceMatrix;
    for (let i = 0; i < count; i++) for (const [x, z] of doors) assert.ok(Math.hypot(array[i * 16 + 12]! - x, array[i * 16 + 14]! - z) > 2.4, `${c.name} at a door`);
  }
});
