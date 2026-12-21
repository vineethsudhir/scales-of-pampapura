import { CATALOG } from '../models/catalog.ts';
import type { ModelMeta } from '../models/types.ts';
import type { DistrictId } from '../sim/data.ts';
import { BARRIERS, BARRIER_T, closedRect, DISTRICTS, DOORS, landing, PLACES, portalEnds, PORTALS, RIVER_N, RIVER_Z, VILLAGE_HOMES, wadeAt, WORLD } from '../world/layout.ts';
import type { Place, Portal } from '../world/layout.ts';

interface Rect { x0: number; x1: number; z0: number; z1: number }

const rectFromCollider = (px: number, pz: number, ry: number, c: { x: number; z: number; w: number; d: number }): Rect => {
  const cs = Math.cos(ry);
  const sn = Math.sin(ry);
  const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const x = c.x + (i! * c.w) / 2;
    const z = c.z + (j! * c.d) / 2;
    return [px + x * cs + z * sn, pz - x * sn + z * cs] as const;
  });
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
};

const T = BARRIER_T / 2;
const SOLIDS: readonly Rect[] = [
  ...BARRIERS.map(({ line: [x0, z0, x1, z1] }) =>
    x0 === x1
      ? { x0: x0 - T, x1: x1 + T, z0, z1 }
      : { x0, x1, z0: z0 - T, z1: z1 + T },
  ),
  ...PLACES.flatMap((p) => {
    const meta = (CATALOG as Record<string, ModelMeta>)[p.m]!;
    return meta.colliders.map((c) => rectFromCollider(p.x, p.z, p.ry ?? 0, c));
  }),
  ...VILLAGE_HOMES.map(([x, z, ry, st]) => rectFromCollider(x, z, ry, { x: 0, z: 0, w: st ? 5.6 : 4.8, d: st ? 4.4 : 3.8 })),
];

const PLAYER_R = 0.42;
const WALK_SPEED = 9.7;
/** A better cart rolls a little easier. By CARTS index. */
const CART_PACE = [1, 1.04, 1.08];
/** Wading through the tank or the canal: slower, never blocked. */
export const WADE_PACE = 0.55;

const CLOSED = PORTALS.map(closedRect);
const inside = (s: Rect, x: number, z: number) =>
  x > s.x0 - PLAYER_R && x < s.x1 + PLAYER_R && z > s.z0 - PLAYER_R && z < s.z1 + PLAYER_R;

export function blockedAt(x: number, z: number): boolean {
  if (x < WORLD.minX + 1 || x > WORLD.maxX - 1 || z < WORLD.minZ + 1 || z > WORLD.maxZ - 1) return true;
  if (z < RIVER_Z + 0.8 && z > RIVER_N - 0.8) return true; // the Tungabhadra
  return SOLIDS.some((s) => inside(s, x, z));
}

import { WONDERS } from '../ui/wonders.ts';

export interface NearbyInteractable {
  /** door: a building to walk into. station: something to use inside one. */
  kind: 'npc' | 'stall' | 'door' | 'station' | 'gate' | 'wonder' | 'stand';
  label: string;
  place?: Place;
  wonderId?: string;
  portalIndex?: number;
  portal?: Portal;
  targetDistrict?: DistrictId;
  dist: number;
}

export interface PortalEvent {
  portalIndex: number;
  portal: Portal;
  targetDistrict: DistrictId;
}

export class PlayerController {
  x: number;
  z: number;
  heading = 0;
  vx = 0;
  vz = 0;
  /** CARTS index, for the pace */
  cart = 0;
  /** Standing in shallow water (see wadeAt) */
  wading = false;
  private portalCooldown = 0;
  private barCooldown = 0;
  /** Set by main from portalBlock(). A closed portal is solid ground, and pushing on it reports the portal. */
  portalClosed: (index: number) => boolean = () => false;

  constructor(startDistrict: DistrictId = 'hampi_bazaar') {
    const d = DISTRICTS.find((k) => k.id === startDistrict) ?? DISTRICTS[0]!;
    this.x = d.spawn[0];
    this.z = d.spawn[1];
  }

  teleportToDistrict(id: DistrictId) {
    const d = DISTRICTS.find((k) => k.id === id);
    if (!d) return;
    this.x = d.spawn[0];
    this.z = d.spawn[1];
    this.vx = 0;
    this.vz = 0;
    this.wading = false;
    this.portalCooldown = 0.45;
  }

  /** Step player movement with axis-separated sliding and return any crossed portal. */
  step(dt: number, mx: number, mz: number, currentDistrict: DistrictId): PortalEvent | null {
    if (this.portalCooldown > 0) this.portalCooldown = Math.max(0, this.portalCooldown - dt);

    const prevX = this.x;
    const prevZ = this.z;
    const pace = WALK_SPEED * CART_PACE[this.cart]! * (wadeAt(this.x, this.z) ? WADE_PACE : 1) * dt;
    const dx = mx * pace;
    const dz = mz * pace;

    let bar = -1;
    const free = (x: number, z: number) => {
      const hit = CLOSED.findIndex((r, i) => inside(r, x, z) && this.portalClosed(i));
      if (hit >= 0) bar = hit;
      return hit < 0 && !blockedAt(x, z);
    };
    if (dx !== 0 && free(this.x + dx, this.z)) this.x += dx;
    if (dz !== 0 && free(this.x, this.z + dz)) this.z += dz;
    this.wading = wadeAt(this.x, this.z);

    this.vx = dt > 0 ? (this.x - prevX) / dt : 0;
    this.vz = dt > 0 ? (this.z - prevZ) / dt : 0;
    if (Math.hypot(this.vx, this.vz) > 0.2) {
      const desired = Math.atan2(this.vx, this.vz);
      let diff = desired - this.heading;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.heading += diff * Math.min(1, dt * 14);
    }

    this.barCooldown = Math.max(0, this.barCooldown - dt);
    if (bar >= 0) {
      if (this.barCooldown > 0) return null;
      this.barCooldown = 2.8; // one refusal toast per push, not one per frame
      const [a, b] = portalEnds(PORTALS[bar]!);
      return { portalIndex: bar, portal: PORTALS[bar]!, targetDistrict: a === currentDistrict ? b : a };
    }
    if (this.portalCooldown > 0) return null;

    // Check portal crossings; a closed one is only ever met at its bar
    for (let i = 0; i < PORTALS.length; i++) {
      const p = PORTALS[i]!;
      const [a, b] = portalEnds(p);
      if ((a !== currentDistrict && b !== currentDistrict) || this.portalClosed(i)) continue;

      const targetDistrict = a === currentDistrict ? b : a;
      const inBand =
        p.axis === 'x'
          ? Math.abs(this.z - p.z) <= p.half + 0.5
          : Math.abs(this.x - p.x) <= p.half + 0.5;
      if (!inBand) continue;

      // Determine whether the player is moving across the line toward the neighbouring district
      const distAfter = p.axis === 'x' ? this.x - p.x : this.z - p.z;
      const distBefore = p.axis === 'x' ? prevX - p.x : prevZ - p.z;
      const targetSpawn = DISTRICTS.find((d) => d.id === targetDistrict)!.spawn;
      const targetSign = Math.sign((p.axis === 'x' ? targetSpawn[0] - p.x : targetSpawn[1] - p.z) || 1);

      const triggerOffset = p.gate || p.ferry ? -1.4 : 0.45;
      const crossed =
        distAfter * targetSign >= triggerOffset &&
        (distBefore * targetSign < triggerOffset || Math.hypot(mx, mz) > 0.1);

      if (crossed) {
        this.portalCooldown = 0.55;
        return { portalIndex: i, portal: p, targetDistrict };
      }
    }

    return null;
  }

  pushBackFromPortal(portal: Portal, stayDistrict: DistrictId) {
    const staySpawn = DISTRICTS.find((d) => d.id === stayDistrict)!.spawn;
    const staySign = Math.sign((portal.axis === 'x' ? staySpawn[0] - portal.x : staySpawn[1] - portal.z) || 1);
    const back = staySign * (portal.gate || portal.ferry ? 5.8 : 2.4); // gates: clear the 10-deep S-bend walls
    if (portal.axis === 'x') this.x = portal.x + back;
    else this.z = portal.z + back;
    this.portalCooldown = 0.45;
  }

  /** Through a road, a gate, or over the river to the other jetty. */
  stepThroughPortal(portal: Portal, targetDistrict: DistrictId) {
    const [x, z] = landing(portal, targetDistrict);
    if (portal.ferry || portal.axis === 'x') this.x = x;
    if (portal.ferry || portal.axis === 'z') this.z = z;
    this.wading = wadeAt(this.x, this.z);
    this.portalCooldown = 0.55;
  }

  findNearestInteractable(currentDistrict: DistrictId): NearbyInteractable | null {
    let best: NearbyInteractable | null = null;

    for (const p of PLACES) {
      let kind: 'npc' | 'stall' | 'door' | 'wonder' | 'stand' | null = null;
      if (p.m.startsWith('npc_')) kind = 'npc';
      else if (p.m.startsWith('stall_')) kind = 'stall';
      else if (p.m === 'player_stand') kind = 'stand';
      else if (p.m in WONDERS && p.m !== 'gateway_zigzag') kind = 'wonder';
      else if (p.m in DOORS) kind = 'door'; // the palaces are wonders first; their door is in the visit panel
      if (!kind) continue;

      const meta = (CATALOG as Record<string, ModelMeta>)[p.m]!;
      const reach =
        kind === 'npc'
          ? 3.4
          : kind === 'wonder'
            ? Math.max(meta.w, meta.d) * 0.55 + 3.4
            : Math.max(meta.w, meta.d) * 0.5 + 2.6;
      const dist = Math.hypot(this.x - p.x, this.z - p.z);
      // Prefer NPCs/Stalls slightly over distant monuments if overlapping
      const score = kind === 'wonder' ? dist + 1.8 : dist;
      const bestScore = best ? (best.kind === 'wonder' ? best.dist + 1.8 : best.dist) : Infinity;
      if (dist <= reach && score < bestScore) {
        best = { kind, label: meta.label, place: p, wonderId: kind === 'wonder' ? p.m : undefined, dist };
      }
    }

    // Also allow interacting with a nearby toll gate or jetty, or with the guard at any closed road
    for (let i = 0; i < PORTALS.length; i++) {
      const p = PORTALS[i]!;
      const closed = this.portalClosed(i);
      if (!p.gate && !p.ferry && !closed) continue;
      const [a, b] = portalEnds(p);
      if (a !== currentDistrict && b !== currentDistrict) continue;
      const dist = Math.hypot(this.x - p.x, this.z - p.z);
      // <=: at a closed gatehouse the guard answers, not the monument he stands in
      if (dist <= (p.gate && closed ? 8 : 6.2) && (!best || dist <= best.dist)) {
        best = {
          kind: 'gate',
          label: p.gate ? `${p.gate.charAt(0).toUpperCase() + p.gate.slice(1)} Toll Gate` : p.ferry ? 'Coracle Ferry' : 'City Road',
          portalIndex: i,
          portal: p,
          targetDistrict: a === currentDistrict ? b : a,
          dist,
        };
      }
    }

    return best;
  }
}
