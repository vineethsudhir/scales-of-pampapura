import * as THREE from 'three';
import { buildModel } from '../models/index.ts';
import { Kit } from '../models/kit.ts';
import { portalBlock } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';
import { DISTRICTS, portalEnds, PORTALS } from './layout.ts';

/** Open bars wait until the trader is this close, so the guard lifting one is always on screen. */
const SALUTE_RANGE = 15;
const LIFT = 1.25;

/** Striped bar, hinged at x = 0, hung with festival cloth */
function bar(len: number): THREE.Group {
  const k = new Kit().box(len, 0.2, 0.2, 'wood', { x: len / 2 }).box(0.5, 0.5, 0.36, 'graniteDark', { x: -0.1, y: -0.15 });
  for (let i = 0; i < 6; i++) {
    const x = ((i + 0.5) * len) / 6;
    k.box(len / 12, 0.24, 0.24, i % 2 ? 'gold' : 'vermilion', { x, y: -0.02 });
    k.prism([[-0.36, 0], [0.36, 0], [0, -0.62]], 0.05, i % 2 ? 'vermilion' : 'gold', { x });
  }
  return k.finish('bar');
}

function padlock(): THREE.Group {
  const k = new Kit().box(1, 0.8, 0.36, 'gold', { mat: 'glow' }).box(0.2, 0.34, 0.4, 'ink', { y: 0.22 });
  return k.geom(new THREE.TorusGeometry(0.32, 0.1, 6, 10, Math.PI), 'iron', { y: 0.8 }).finish('padlock');
}

export interface BarricadeRig {
  group: THREE.Group;
  update(dt: number, elapsed: number, state: SimState, px: number, pz: number): void;
  /** Called once as a guard starts to lift a bar, with the portal index */
  onLift: (portal: number) => void;
}

/** One guarded bar per portal, built in portal space: +z faces the side the trader arrives from. */
export function buildBarricades(): BarricadeRig {
  const group = new THREE.Group();
  group.name = 'barricades';
  const posts = PORTALS.map((p, i) => {
    const home = DISTRICTS.find((d) => d.id === portalEnds(p)[p.face ?? 0])!.spawn;
    const g = new THREE.Group();
    g.position.set(p.x, 0, p.z);
    g.rotation.y = p.axis === 'x' ? (home[0] > p.x ? Math.PI / 2 : -Math.PI / 2) : home[1] > p.z ? 0 : Math.PI;

    // Toll gates: the mouth of the S-bend is 3 wide, centred at x = 3 on its front face. Roads: the full gap.
    const [x0, len, z] = p.gate ? [1.4, 3.2, 5.25] : [-p.half, p.half * 2, 0];
    const boom = bar(len);
    boom.position.set(x0, 1.15, z);
    const guard = buildModel('npc_royal_guard', { seed: i + 1 });
    const lock = padlock();
    g.add(boom, guard, lock, new Kit().box(0.34, 1.7, 0.34, 'granite', { x: x0, z }).box(0.34, 1.2, 0.34, 'granite', { x: x0 + len, z }).finish('posts'));
    group.add(g);
    return { p, i, boom, guard, lock, mid: x0 + len / 2, side: p.gate ? 4.8 : p.half - 0.6, yaw: g.rotation.y, z, open: 0 };
  });

  const rig: BarricadeRig = {
    group,
    onLift: () => {},
    update(dt, elapsed, state, px, pz) {
      for (const b of posts) {
        const shut = portalBlock(state, b.p.edge) !== null;
        const near = Math.hypot(px - b.p.x, pz - b.p.z) < SALUTE_RANGE;
        if (shut) b.open = 0;
        else if (near || b.open > 0) {
          if (b.open === 0) rig.onLift(b.i);
          b.open = Math.min(1, Math.max(1e-4, b.open + dt / 1.1)); // never 0 again, so the call plays once
        }
        const k = b.open * b.open * (3 - 2 * b.open);
        b.boom.rotation.z = k * LIFT;
        b.guard.position.set(b.mid + (b.side - b.mid) * k, 0, b.z + 0.9);
        b.lock.visible = shut;
        b.lock.position.set(b.mid, 3.2 + Math.sin(elapsed * 2.4 + b.i) * 0.14, b.z);
        b.lock.rotation.y = Math.sin(elapsed * 1.2 + b.i) * 0.5 - b.yaw; // always face the camera
      }
    },
  };
  return rig;
}
