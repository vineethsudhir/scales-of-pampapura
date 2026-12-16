import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { CATALOG } from '../src/models/catalog.ts';
import { MAT } from '../src/models/kit.ts';
import type { ModelBuilder, ModelMeta } from '../src/models/types.ts';

const EPS = 0.05;
const meshes = (o: THREE.Object3D) => { const l: THREE.Mesh[] = []; o.traverse((c) => { if (c instanceof THREE.Mesh) l.push(c); }); return l; };
const bytes = (o: THREE.Object3D) => meshes(o).map((x) => Array.from(x.geometry.getAttribute('position').array).join()).join('|');

export function checkModels(map: Readonly<Record<string, ModelBuilder>>) {
  for (const [id, build] of Object.entries(map)) test(`model ${id}`, () => {
    const meta = (CATALOG as Record<string, ModelMeta>)[id]!;
    const fill = [0, 0, 0];
    for (const variant of meta.variants) {
      const g = build({ seed: 7, variant });
      const at = `${id}/${variant}`;
      assert.equal(g.name, id, 'root name must equal the model id');
      assert.ok(g.position.lengthSq() === 0 && g.rotation.x === 0 && g.rotation.y === 0 && g.rotation.z === 0 && g.scale.x === 1, `${at} root transform must be identity`);
      g.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(g, true);
      assert.ok(b.min.x >= -meta.w / 2 - EPS && b.max.x <= meta.w / 2 + EPS, `${at} x ${b.min.x}..${b.max.x} exceeds w ${meta.w}`);
      assert.ok(b.min.z >= meta.originZ - meta.d / 2 - EPS && b.max.z <= meta.originZ + meta.d / 2 + EPS, `${at} z ${b.min.z}..${b.max.z} exceeds d ${meta.d}`);
      assert.ok(b.max.y <= meta.h + EPS, `${at} top ${b.max.y} exceeds h ${meta.h}`);
      assert.ok(Math.abs(b.min.y + meta.below) <= EPS, `${at} bottom ${b.min.y}, expected ${-meta.below}`);
      [(b.max.x - b.min.x) / meta.w, (b.max.y - b.min.y) / (meta.h + meta.below), (b.max.z - b.min.z) / meta.d].forEach((v, i) => { fill[i] = Math.max(fill[i]!, v); });
      const ms = meshes(g);
      const tris = ms.reduce((a, x) => a + x.geometry.getAttribute('position').count / 3, 0);
      assert.ok(tris <= meta.maxTris, `${at} ${tris} tris > ${meta.maxTris}`);
      const allowed = new Set<unknown>(Object.values(MAT));
      for (const x of ms) {
        assert.ok(allowed.has(x.material), `${at} ${x.name} must use a kit MAT material`);
        assert.ok(x.geometry.getAttribute('color') && x.geometry.getAttribute('normal'), `${at} ${x.name} needs color and normal`);
        assert.ok(Array.from(x.geometry.getAttribute('position').array).every(Number.isFinite), `${at} ${x.name} has NaN`);
      }
      if (meta.instanced) assert.ok(g.children.length === 1 && ms.length === 1, `${at} must be exactly one mesh`);
      assert.ok(g.children.filter((c) => c instanceof THREE.Mesh).length <= 3, `${at} has more than 3 root meshes`);
      for (const p of meta.parts) assert.ok(g.getObjectByName(p), `${at} missing part "${p}"`);
      assert.equal(bytes(g), bytes(build({ seed: 7, variant })), `${at} is not deterministic`);
    }
    fill.forEach((v, i) => assert.ok(v >= 0.6, `${id} fills only ${(v * 100).toFixed(0)}% of ${'xyz'[i]}`));
  });
}
