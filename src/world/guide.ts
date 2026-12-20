import { C, CARTS, GOOD, WONDER_IDS } from '../sim/data.ts';
import type { DistrictId } from '../sim/data.ts';
import { buyBlock, buyPrice, distance, ferryFare, isStory, openChoices, route, tollDue, tradeGoal, tradeTag, visibleGoods, voyageReady } from '../sim/engine.ts';
import type { GameMode, SimState } from '../sim/engine.ts';
import { blockedAt } from '../engine/player.ts';
import { CATALOG } from '../models/catalog.ts';
import { DISTRICTS, PLACES, PORTALS, portalTo, WORLD } from './layout.ts';
import type { Place } from './layout.ts';

/** Where the arrow leads. Levels not listed are about growing rich, so it leads to the next good trade. */
const SPOT: Partial<Record<number, string>> = {
  1: 'stall_spice', 2: 'stall_spice', 6: 'hemakuta_hill', 7: 'mahanavami_dibba', 11: 'stall_porcelain', 20: 'ramaswamy_road_crier',
};
const find = (key: string) => PLACES.find((p) => (p.id ?? p.m) === key)!;
/** undefined in the gaps between districts */
const groundAt = (x: number, z: number) => DISTRICTS.find((d) => Math.abs(x - d.x) <= d.w / 2 && Math.abs(z - d.z) <= d.d / 2)?.id;
export const districtAt = (x: number, z: number): DistrictId => groundAt(x, z)!;
const stalls = (d: DistrictId) => PLACES.filter((p) => p.m.startsWith('stall_') && districtAt(p.x, p.z) === d);

/** Story Mode's arrow: the nearest place of interest not yet visited. The zigzag gates are met on the way to others. */
function nextWonder(s: SimState): { at: DistrictId; place: Place } | null {
  const left = PLACES.filter((p) => p.m !== 'gateway_zigzag' && (WONDER_IDS as readonly string[]).includes(p.m) && !(s.seen as string[]).includes(p.m))
    .map((place) => ({ at: districtAt(place.x, place.z), place }));
  return left.reduce<(typeof left)[number] | null>((a, b) => (!a || distance(s.at, b.at) < distance(s.at, a.at) ? b : a), null);
}

/** The place this level is about, anywhere in the city. null while a choice waits or the day is spent. */
export function guideGoal(s: SimState): { at: DistrictId; place: Place } | null {
  if (s.ending || s.destitute || openChoices(s).length) return null;
  if (isStory(s)) return nextWonder(s);
  let key = SPOT[s.level];
  if (s.level === 9 && !s.seen.includes('soolai_bazaar')) key = 'stall_gem';
  if (s.level === 12) key = s.cash < buyPrice(s, 'porcelain', 'vitthala_bazaar') ? 'musical_hall' : 'stall_porcelain';
  if (s.level === 8 || (!key && s.level > 8 && s.level < 18 && s.cash >= 1.6 * (CARTS[s.cart + 1]?.price ?? Infinity))) key = 'guild_hall'; // when the task is growing rich, a bigger cart is the best trade in town
  if (s.level === 18 && s.day === C.courtDay) key = 'allasani_peddana';
  if (s.level === 19 && voyageReady(s)) key = 'marco_aniello_ferraro';
  const place = key ? find(key) : stalls(tradeGoal(s))[0]!;
  const at = districtAt(place.x, place.z);
  return at !== s.at && s.watches < 1 ? null : { at, place };
}

/** The point to walk to right now: the place itself, or just past the next road or gate on the way there. */
export function guidePoint(s: SimState): { x: number; z: number; place: Place | null } | null {
  const goal = guideGoal(s);
  if (!goal) return null;
  if (goal.at === s.at) return { x: goal.place.x, z: goal.place.z, place: goal.place };
  const first = route(s, goal.at)?.first;
  if (!first) return null;
  const p = PORTALS[portalTo(s.at, first)]!;
  const to = DISTRICTS.find((d) => d.id === first)!.spawn;
  const past = p.gate || p.ferry ? 0 : 2;
  return p.axis === 'x'
    ? { x: p.x + Math.sign(to[0] - p.x) * past, z: p.z, place: null }
    : { x: p.x, z: p.z + Math.sign(to[1] - p.z) * past, place: null };
}

// ---------- the way there, round walls and through the S-bends ----------
const W = WORLD.maxX - WORLD.minX, H = WORLD.maxZ - WORLD.minZ;
const cell = (x: number, z: number) => Math.floor(x - WORLD.minX) + Math.floor(z - WORLD.minZ) * W;
const mid = (c: number) => ({ x: WORLD.minX + (c % W) + 0.5, z: WORLD.minZ + Math.floor(c / W) + 0.5 });
let solid: Uint8Array | undefined;
let field: { key: string; steps: Int16Array } | undefined;

/** Steps from every cell to the goal, flooded once each time the goal moves. */
function stepsTo(goal: { x: number; z: number; place: Place | null }): Int16Array {
  const key = `${goal.x},${goal.z}`;
  if (field?.key === key) return field.steps;
  solid ??= Uint8Array.from({ length: W * H }, (_, c) => { const { x, z } = mid(c); return blockedAt(x, z) ? 1 : 0; });
  const steps = new Int16Array(W * H).fill(-1);
  const meta = goal.place && CATALOG[goal.place.m];
  const reach = meta ? Math.max(meta.w, meta.d) / 2 + 1.5 : 1.5;
  const queue: number[] = [];
  for (let c = 0; c < W * H; c++) {
    const { x, z } = mid(c);
    if (solid[c] || Math.hypot(x - goal.x, z - goal.z) > reach || (goal.place && groundAt(x, z) !== groundAt(goal.x, goal.z))) continue;
    steps[c] = 0;
    queue.push(c);
  }
  for (let q = 0; q < queue.length; q++) for (const n of [1, -1, W, -W]) {
    const c = queue[q]! + n;
    if (c >= 0 && c < W * H && !solid[c] && steps[c] === -1) { steps[c] = steps[queue[q]!]! + 1; queue.push(c); }
  }
  field = { key, steps };
  return steps;
}
function clear(x0: number, z0: number, x1: number, z1: number): boolean {
  const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) * 3);
  for (let i = 1; i <= n; i++) if (solid![cell(x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n)]) return false;
  return true;
}
/** Where the arrow turns to now: the farthest corner of the way to `goal` that can be walked to in a straight line. */
export function arrowPoint(goal: NonNullable<ReturnType<typeof guidePoint>>, x: number, z: number): { x: number; z: number } {
  const steps = stepsTo(goal);
  const near = (c: number, r: number) => {
    let best = c;
    for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) {
      const n = c + i + j * W;
      if ((steps[n] ?? -1) >= 0 && (steps[best] === -1 || steps[n]! < steps[best]!)) best = n;
    }
    return best;
  };
  let c = cell(x, z);
  if (steps[c] === -1) c = near(c, 2); // brushing a wall
  let turn = mid(near(c, 1));
  while (steps[c]! > 0) {
    c = near(c, 1);
    const p = mid(c);
    if (clear(x, z, p.x, p.z)) turn = p;
  }
  return turn.x === mid(c).x && turn.z === mid(c).z ? goal : turn;
}

export type AssistMode = 'adaptive' | 'full' | 'minimal' | 'off';
export const ASSIST_MODES: readonly AssistMode[] = ['adaptive', 'full', 'minimal', 'off'];
export const ASSIST_LABEL: Record<AssistMode, string> = { adaptive: 'Smart', full: 'Full', minimal: 'Hints', off: 'Off' };
export const parseAssistMode = (raw: string | null): AssistMode =>
  raw && (ASSIST_MODES as readonly string[]).includes(raw) ? (raw as AssistMode) : 'adaptive';
/** Levels that teach a new mechanic, unlock a district/stand, or open an endgame door get full movement guidance in Smart mode. */
const UNLOCK_LEVELS = new Set([1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 18, 19, 20]);
export const isUnlockLevel = (level: number): boolean => UNLOCK_LEVELS.has(level);
export const guidePulseDuration = (level: number): number => (isUnlockLevel(level) ? 0 : level <= 9 ? 5.5 : 3.5);
/** Whether the 3D golden movement arrow should be visible right now under the chosen assistance level. */
export function showMoveGuide(s: Pick<SimState, 'level'> & { mode?: GameMode }, mode: AssistMode, pulseLeft = 0): boolean {
  if (mode === 'full' || (mode === 'adaptive' && isStory(s))) return true;
  if (mode === 'minimal' || mode === 'off') return false;
  return isUnlockLevel(s.level) || pulseLeft > 0;
}

/** The one HUD button that should glow. null: nothing to press here, follow the arrow. */
export function nextTap(s: SimState, mode: AssistMode = 'full', pulseLeft = 0): 'work' | 'trade' | 'sleep' | null {
  if (isStory(s) || openChoices(s).length || mode === 'off' || mode === 'minimal') return null;
  if (mode === 'adaptive' && !isUnlockLevel(s.level) && pulseLeft <= 0) return null;
  if (s.level === 1) return 'work';
  const toll = s.at === 'vitthala_bazaar' ? tollDue(s) : s.at === 'anegundi' ? ferryFare(s) : 0;
  const deal = (g: ReturnType<typeof visibleGoods>[number]) => {
    const tag = tradeTag(s, g);
    return tag === 'sell' || (tag === 'buy' && !GOOD[g].spoil && !buyBlock(s, g) && s.cash - buyPrice(s, g) >= toll);
  };
  if (visibleGoods(s).some(deal)) return 'trade';
  if (s.watches < 1) return 'sleep';
  const goal = guideGoal(s);
  return goal?.at === s.at && goal.place.m.startsWith('stall_') ? 'work' : null;
}
/** On Level 1 the first stall gives work; every other day stalls trade. */
export const stallPanel = (s: SimState) => (s.level === 1 && !isStory(s) ? 'work' : 'trade');
