import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GOODS, HOME_LADDER, HOMES, TAVERN_AT, WAREHOUSE_AT } from '../src/sim/data.ts';
import { createGame } from '../src/sim/engine.ts';
import { NPC_PROFILES } from '../src/ui/text.ts';
import { blockedAt, PlayerController } from '../src/engine/player.ts';
import { buildCity } from '../src/world/city.ts';
import { districtAt } from '../src/world/guide.ts';
import { buildInterior, stationNear, walkInside } from '../src/world/interiors.ts';
import type { Interior } from '../src/world/interiors.ts';
import { DISTRICTS, DOORS, doorstep, PLACES } from '../src/world/layout.ts';
import type { InteriorKind } from '../src/world/layout.ts';

const ROOMS: [string, () => Interior][] = [
  ...(['guild', 'tavern', 'warehouse', 'foreign_house', 'palace_hall'] as const).map((k) => [k, () => buildInterior(k)] as [string, () => Interior]),
  ...HOME_LADDER.map((h) => [`home ${h}`, () => buildInterior('home', h)] as [string, () => Interior]),
];
const body = (x: number, z: number) => ({ x, z, vx: 0, vz: 0, heading: 0 });
const DT = 1 / 60;

/** Every spot a trader can get to from the spawn, stepping in eight directions with the real movement code. */
function flood(room: Interior) {
  const key = (x: number, z: number) => `${Math.round(x * 4)},${Math.round(z * 4)}`;
  const seen = new Map<string, [number, number]>([[key(...room.spawn), [...room.spawn]]]);
  const queue = [...seen.values()];
  let exits = 0;
  for (let q = 0; q < queue.length; q++) for (const [mx, mz] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
    const p = body(...queue[q]!);
    let out = false;
    for (let i = 0; i < 2 && !out; i++) out = walkInside(room, p, mx, mz, DT);
    if (out) exits++;
    const k = key(p.x, p.z);
    if (!seen.has(k)) { seen.set(k, [p.x, p.z]); queue.push([p.x, p.z]); }
  }
  return { spots: queue, exits };
}

test('interiors: six kinds of building open their doors, and each has somewhere to stand outside', () => {
  assert.deepEqual([...new Set(Object.values(DOORS))].sort(), ['foreign_house', 'guild', 'home', 'palace_hall', 'tavern', 'warehouse']);
  const doors = PLACES.filter((p) => p.m in DOORS);
  for (const p of doors) {
    const [x, z] = doorstep(p);
    assert.ok(!blockedAt(x, z), `${p.m} ${p.id ?? ''}: doorstep is blocked`);
    assert.equal(districtAt(x, z), districtAt(p.x, p.z), `${p.m}: the door opens into its own district`);
    // and the door is what is in reach there
    const player = new PlayerController(districtAt(p.x, p.z));
    [player.x, player.z] = [x, z];
    const near = player.findNearestInteractable(districtAt(p.x, p.z));
    assert.equal(near?.place, p, `${p.m} ${p.id ?? ''}: at the door the prompt is ${near?.label}`);
  }
  const homes = doors.filter((p) => p.m === 'house_residence');
  assert.deepEqual(homes.map((p) => p.id).sort(), [...HOME_LADDER].sort());
  for (const p of homes) { assert.equal(districtAt(p.x, p.z), HOMES[p.id as 'loft'].at); assert.equal(p.variant, p.id); }
  const where = (kind: InteriorKind) => doors.filter((p) => DOORS[p.m] === kind).map((p) => districtAt(p.x, p.z));
  assert.deepEqual(where('tavern'), [TAVERN_AT]);
  assert.deepEqual(where('warehouse'), [WAREHOUSE_AT]);
});

test('interiors: every doorstep can be walked to from its district spawn, and back', () => {
  for (const p of PLACES.filter((q) => q.m in DOORS)) {
    const d = DISTRICTS.find((k) => k.id === districtAt(p.x, p.z))!;
    const goal = doorstep(p);
    const seen = new Set([d.spawn.join()]), queue: [number, number][] = [[...d.spawn]];
    let hit = false;
    for (let q = 0; q < queue.length && !hit; q++) {
      const [x, z] = queue[q]!;
      hit = Math.hypot(x - goal[0], z - goal[1]) < 0.75;
      for (const [nx, nz] of [[x + 0.5, z], [x - 0.5, z], [x, z + 0.5], [x, z - 0.5]] as [number, number][])
        if (!seen.has([nx, nz].join()) && !blockedAt(nx, nz) && Math.abs(nx - d.x) <= d.w / 2 && Math.abs(nz - d.z) <= d.d / 2) { seen.add([nx, nz].join()); queue.push([nx, nz]); }
    }
    assert.ok(hit, `${p.m} ${p.id ?? ''}`);
  }
});

for (const [name, make] of ROOMS) {
  test(`interior ${name}: spawn is clear, every station can be used, and the door always lets the trader out`, () => {
    const room = make();
    const [x0, x1, z0, z1] = room.bounds;
    const clear = (x: number, z: number) => !room.colliders.some(([cx, cz, w, d]) => Math.abs(x - cx) < w / 2 + 0.42 && Math.abs(z - cz) < d / 2 + 0.42);
    assert.ok(clear(...room.spawn), 'spawn');
    assert.ok(room.spawn[1] < room.exitZ && room.exitZ < z1, 'spawn is inside the door line');
    assert.ok(stationNear(room, ...room.spawn)?.open === 'exit', 'the way out is in reach on arrival');
    for (const [cx, cz, w, d] of room.colliders) assert.ok(w > 0 && d > 0 && cx + w / 2 > x0 - 1.5 && cx - w / 2 < x1 + 1.5 && cz + d / 2 > z0 - 1.5 && cz - d / 2 < z1 + 1.5, 'furniture stands in the room');

    const { spots, exits } = flood(room);
    assert.ok(spots.every(([x, z]) => x >= x0 && x <= x1 && z >= z0 && z <= z1 && clear(x, z)), 'bounds hold');
    assert.ok(exits > 0, 'the doorway opens');
    for (const st of room.stations) {
      // standing on the marker, this station and no other is the nearest
      assert.ok(clear(st.x, st.z) && st.x >= x0 && st.x <= x1 && st.z >= z0 && st.z <= z1, `${st.label}: marker can be stood on`);
      assert.ok(spots.some(([x, z]) => Math.hypot(x - st.x, z - st.z) < 0.4), `${st.label}: reachable`);
      assert.equal(stationNear(room, st.x, st.z)?.label, st.label);
    }
    assert.equal(room.stations.filter((s) => s.open === 'exit').length, 1);

    // No traps: the floor is one piece, so from every spot there is a way back to the door
    const grid = new Set<string>();
    for (let x = Math.ceil(x0 * 2) / 2; x <= x1; x += 0.5) for (let z = Math.ceil(z0 * 2) / 2; z <= z1; z += 0.5) if (clear(x, z)) grid.add(`${x},${z}`);
    for (const k of grid) {
      const [x, z] = k.split(',').map(Number) as [number, number];
      const near = [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].some(([i, j]) => grid.has(`${x + i!},${z + j!}`));
      if (near) assert.ok(spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.75), `${k} is cut off from the door`);
    }
  });

  test(`interior ${name}: walking south from the spawn steps outside; walking into a side wall does not`, () => {
    const room = make();
    const p = body(...room.spawn);
    let out = false;
    for (let i = 0; i < 120 && !out; i++) out = walkInside(room, p, 0, 1, DT);
    assert.ok(out);
    const q = body(...room.spawn);
    for (let i = 0; i < 600; i++) assert.ok(!walkInside(room, q, 1, 0, DT));
    assert.ok(q.x <= room.bounds[1]);
    // a long frame after a stall cannot throw the trader through a wall
    const r = body(...room.spawn);
    walkInside(room, r, -1, -1, 5);
    assert.ok(r.x >= room.bounds[0] && r.z >= room.bounds[2]);
  });
}

test('interiors: the stations asked for are there, and open what they say', () => {
  const opens = (k: InteriorKind) => buildInterior(k, 'haveli').stations.map((s) => (typeof s.open === 'string' ? s.open : 'npcId' in s.open ? `npc:${s.open.npcId}` : 'at' in s.open ? `stand:${s.open.at}` : 'table' in s.open ? 'table' : s.open.kind));
  assert.deepEqual(opens('guild'), ['exit', 'guild', 'guild', 'guild', 'guild']);
  assert.deepEqual(opens('home'), ['exit', 'sleep', 'chest', 'home']);
  assert.deepEqual(opens('tavern'), ['exit', 'tavern', 'table']);
  assert.deepEqual(opens('warehouse'), ['exit', 'chest']);
  assert.deepEqual(opens('foreign_house'), ['exit', 'npc:marco_aniello_ferraro', 'npc:khwaja_mir_hasan', 'npc:duarte_vaz', 'stand:vitthala_bazaar']);
  assert.deepEqual(opens('palace_hall'), ['exit', 'npc:allasani_peddana', 'stand:pan_supari']);
  for (const k of ['foreign_house', 'palace_hall'] as const) for (const o of opens(k)) if (o.startsWith('npc:')) assert.ok(NPC_PROFILES[o.slice(4)], o);
  const seated = buildInterior('palace_hall').group.children.filter((c) => c.name === 'npc_scholar_poet' && c.userData.y < 0);
  assert.equal(seated.length, 7, 'seven poets sit, one seat waits');
});

const shown = (room: Interior, good: string) => room.group.children.filter((c) => c.name === `cargo:${good}` && c.visible).length;
test('interiors: the warehouse shelves show what is in the chest, and only that', () => {
  const s = Object.assign(createGame(1), { home: 'haveli' }), room = buildInterior('warehouse');
  room.update(0, s);
  for (const g of GOODS) assert.equal(shown(room, g), 0, g);
  let last = 0;
  for (const n of [1, 5, 12, 20]) {
    s.chest.pepper = n;
    room.update(0, s);
    assert.ok(shown(room, 'pepper') > 0 && shown(room, 'pepper') >= last);
    last = shown(room, 'pepper');
  }
  assert.ok(last > 2);
  assert.equal(shown(room, 'textile'), 0);
});

test('interiors: trophies go up with stands and carts, and a better home is a bigger room', () => {
  const s = createGame(1), room = buildInterior('home', 'canal');
  const trophies = () => room.group.children.filter((c) => c.name === 'trophy' && c.visible).length;
  room.update(0, s);
  assert.equal(trophies(), 0);
  s.stands.hampi_bazaar = { mode: 'fair', paid: 80 };
  s.cart = 2;
  room.update(0, s);
  assert.equal(trophies(), 3);
  const area = HOME_LADDER.map((h) => { const [a, b, c, d] = buildInterior('home', h).bounds; return (b - a) * (d - c); });
  assert.deepEqual(area, [...area].sort((a, b) => a - b));
});

test('homes: the banner flies over the rented home and over no other', () => {
  const s = createGame(1), city = buildCity();
  for (const home of HOME_LADDER) {
    s.home = home;
    city.update(0, 0, s);
    const flying = HOME_LADDER.filter((h) => city.group.getObjectByName(`home:${h}`)!.getObjectByName('banner')!.visible);
    assert.deepEqual(flying, [home]);
  }
});

test('interiors: one way in and one way out, shared by every room', () => {
  const main = readFileSync('src/main.ts', 'utf8');
  assert.match(main, /const enterInterior = \(kind: InteriorKind\)/);
  assert.match(main, /const exitInterior = \(\)/);
  assert.match(main, /panel\.kind === 'none' && inside\) \{\s*audio\.click\(\);\s*exitInterior\(\);/, 'Esc and B leave the room');
  assert.match(readFileSync('src/engine/input.ts', 'utf8'), /k === 'escape' \|\| k === 'b'\) handlers\.onBack\(\)/);
});
