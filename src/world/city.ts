import * as THREE from 'three';
import { CATALOG } from '../models/catalog.ts';
import { buildModel } from '../models/index.ts';
import { Kit } from '../models/kit.ts';
import { PRICINGS } from '../sim/data.ts';
import type { DistrictId } from '../sim/data.ts';
import { cityTier, standOpen } from '../sim/engine.ts';
import type { SimState } from '../sim/engine.ts';
import { createMarkerSprite } from './actors.ts';
import { PLACES, TIER_PROPS } from './layout.ts';

/** An empty pitch, roped off until somebody wins it. */
function vacantPitch(): THREE.Group {
  const k = new Kit().box(4, 0.16, 3, 'dressedStone').box(3.4, 0.06, 2.4, 'sand', { y: 0.16 });
  for (const x of [-1.8, 1.8]) {
    for (const z of [-1.3, 1.3]) k.box(0.18, 1.1, 0.18, 'wood', { x, y: 0.16, z }).ball(0.14, 'gold', { x, y: 1.36, z }, 0);
    k.box(0.07, 0.07, 2.6, 'sand', { x, y: 0.95 });
  }
  for (const z of [-1.3, 1.3]) k.box(3.6, 0.07, 0.07, 'sand', { y: 0.95, z });
  return k.box(0.16, 2, 0.16, 'woodDark', { y: 0.16, z: -0.6 }).box(1.5, 0.8, 0.12, 'plaster', { y: 1.5, z: -0.5 })
    .box(1.1, 0.14, 0.14, 'vermilion', { y: 1.94, z: -0.46 }).box(0.7, 0.1, 0.14, 'vermilion', { y: 1.68, z: -0.46 }).finish('vacant');
}

export interface CityRig {
  group: THREE.Group;
  /** stands and homes: solid things the trader can be hidden behind */
  solid: THREE.Object3D[];
  update(dt: number, elapsed: number, state: SimState): void;
}

/** Everything that comes and goes as the city grows: scaffolding, festival arches, the trader's own stands, and the flag over the house they rent. */
export function buildCity(): CityRig {
  const group = new THREE.Group();
  group.name = 'living_city';
  const swaying: { part: THREE.Object3D; rest: number }[] = [];
  const copy = (model: THREE.Group, part?: string) => {
    const g = model.clone(); // geometry is shared
    const p = part && g.getObjectByName(part);
    if (p) swaying.push({ part: p, rest: p.rotation.x });
    return g;
  };
  /** Moves towards `want`; the very first frame is already there. */
  const grow = (k: number, want: number, dt: number) => (k < 0 ? want : k + (want - k) * (1 - Math.exp(-dt * 3)));

  const arch = buildModel('imperial_banner_arch');
  const props = TIER_PROPS.map((p) => {
    const obj = p.m === 'imperial_banner_arch' ? copy(arch, 'pennants') : buildModel(p.m);
    obj.position.set(p.x, 0, p.z);
    obj.rotation.y = p.ry ?? 0;
    group.add(obj);
    return { obj, tier: p.tier, k: -1 };
  });

  const vacant = vacantPitch();
  const dressed = PRICINGS.map((variant) => buildModel('player_stand', { variant }));
  const keeper = buildModel('npc_broker', { seed: 5, variant: 'weaver' });
  keeper.position.set(0, 0.28, -0.35);
  for (const g of dressed) g.add(keeper.clone());
  const pitches = PLACES.filter((p) => p.m === 'player_stand').map((p) => {
    const root = new THREE.Group();
    root.name = `stand:${p.id}`;
    root.position.set(p.x, 0, p.z);
    root.rotation.y = p.ry ?? 0;
    const marker = createMarkerSprite('stall');
    const looks: Record<string, THREE.Group> = { vacant: copy(vacant) };
    PRICINGS.forEach((mode, i) => { looks[mode] = copy(dressed[i]!, 'banner'); });
    const shown = new THREE.Group();
    root.add(shown, marker);
    group.add(root);
    return { at: p.id as DistrictId, shown, marker, looks, look: '', k: -1 };
  });

  const homes = PLACES.filter((p) => p.m === 'house_residence').map((p) => {
    const obj = buildModel(p.m, { variant: p.variant! });
    obj.name = `home:${p.id}`;
    obj.position.set(p.x, 0, p.z);
    obj.rotation.y = p.ry ?? 0;
    const marker = createMarkerSprite('door');
    marker.position.y = CATALOG.house_residence.h + 0.85;
    obj.add(marker);
    group.add(obj);
    return { id: p.id, obj, marker, banner: obj.getObjectByName('banner')! };
  });

  return {
    group,
    solid: [...pitches.map((p) => p.shown), ...homes.map((h) => h.obj)],
    update(dt, elapsed, state) {
      const tier = cityTier(state);
      for (const p of props) {
        p.k = grow(p.k, p.tier === tier ? 1 : 0, dt);
        p.obj.visible = p.k > 0.02;
        p.obj.scale.y = Math.max(0.02, p.k);
      }
      for (const p of pitches) {
        const look = state.stands[p.at]?.mode ?? 'vacant';
        if (look !== p.look) {
          if (p.look) p.k = 0.3; // springs up in its new dress
          p.look = look;
          p.shown.clear();
          p.shown.add(p.looks[look]!);
        }
        p.k = grow(p.k, 1, dt);
        p.shown.scale.y = p.k;
        p.marker.visible = standOpen(state, p.at);
        p.marker.position.y = CATALOG.player_stand.h + 0.85 + Math.sin(elapsed * 3 + p.shown.id) * 0.18;
        p.marker.rotation.y = elapsed * 1.6;
      }
      for (const h of homes) {
        h.banner.visible = h.id === state.home;
        h.banner.rotation.z = Math.sin(elapsed * 2) * 0.06;
        h.marker.rotation.y = elapsed * 1.6;
      }
      swaying.forEach(({ part, rest }, i) => { part.rotation.x = rest + Math.sin(elapsed * 1.7 + i) * 0.09; });
    },
  };
}
