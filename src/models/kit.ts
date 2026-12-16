import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAL } from './palette.ts';
import type { PalKey } from './palette.ts';

/** The only three materials in the game's models. Colour lives in vertices, so models merge to ~1 draw call. */
export const MAT = {
  solid: new THREE.MeshStandardMaterial({ name: 'solid', vertexColors: true, roughness: 0.92, metalness: 0 }),
  glow: new THREE.MeshStandardMaterial({ name: 'glow', vertexColors: true, emissive: 0xffb45a, emissiveIntensity: 0, roughness: 1 }),
  water: new THREE.MeshStandardMaterial({ name: 'water', vertexColors: true, roughness: 0.25, transparent: true, opacity: 0.88 }),
};
export type MatKey = keyof typeof MAT;

/** Rotation is Euler XYZ in radians; scale is uniform or [x, y, z]. Position is the primitive's own anchor (below). */
export interface At { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; s?: number | [number, number, number]; mat?: MatKey }

export function rng(seed = 1): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Collects primitives and bakes them into one flat-shaded, vertex-coloured mesh per material.
 * box / cyl / cone / dome / prism are anchored at their BASE centre, so y is "what it stands on".
 * ball and geom are anchored at their own origin.
 */
export class Kit {
  private buckets = new Map<MatKey, THREE.BufferGeometry[]>();
  private kids: THREE.Object3D[] = [];

  box(w: number, h: number, d: number, c: PalKey, at: At = {}): this {
    return this.geom(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), c, at);
  }
  /** Radius top, radius bottom. seg 4–12. */
  cyl(rt: number, rb: number, h: number, c: PalKey, at: At = {}, seg = 8): this {
    return this.geom(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0), c, at);
  }
  cone(r: number, h: number, c: PalKey, at: At = {}, seg = 8): this {
    return this.geom(new THREE.ConeGeometry(r, h, seg).translate(0, h / 2, 0), c, at);
  }
  /** Half sphere sitting on y, height = r * squash. */
  dome(r: number, c: PalKey, at: At = {}, squash = 1, seg = 10): this {
    return this.geom(new THREE.SphereGeometry(r, seg, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, squash, 1), c, at);
  }
  /** Faceted ball; detail 0 or 1. Use non-uniform s and rng rotation for boulders. */
  ball(r: number, c: PalKey, at: At = {}, detail = 1): this {
    return this.geom(new THREE.IcosahedronGeometry(r, detail), c, at);
  }
  /** Extrudes an XY outline (metres, y up, base at y = 0) along Z by d, centred on z. For arches, gables, awnings. */
  prism(outline: readonly (readonly [number, number])[], d: number, c: PalKey, at: At = {}): this {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    return this.geom(new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), c, at);
  }
  geom(g: THREE.BufferGeometry, c: PalKey, at: At = {}): this {
    const flat = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(flat.attributes)) if (k !== 'position') flat.deleteAttribute(k);
    const s = typeof at.s === 'number' ? ([at.s, at.s, at.s] as const) : (at.s ?? ([1, 1, 1] as const));
    flat.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(at.x ?? 0, at.y ?? 0, at.z ?? 0),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(at.rx ?? 0, at.ry ?? 0, at.rz ?? 0)),
      new THREE.Vector3(...s),
    ));
    flat.computeVertexNormals();
    const col = new THREE.Color(PAL[c]); // sRGB hex -> linear working space
    const n = flat.getAttribute('position').count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.toArray(arr, i * 3);
    flat.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    const key = at.mat ?? 'solid';
    this.buckets.set(key, [...(this.buckets.get(key) ?? []), flat]);
    return this;
  }
  /** Adds a named, independently movable child. Build it around its own joint at (0,0,0). */
  part(name: string, kit: Kit, at: At = {}): this {
    const g = kit.finish(name);
    g.position.set(at.x ?? 0, at.y ?? 0, at.z ?? 0);
    g.rotation.set(at.rx ?? 0, at.ry ?? 0, at.rz ?? 0);
    this.kids.push(g);
    return this;
  }
  /** Adds an empty named marker (attachment point). */
  anchor(name: string, x: number, y: number, z: number): this {
    return this.part(name, new Kit(), { x, y, z });
  }
  finish(name: string): THREE.Group {
    const root = new THREE.Group();
    root.name = name;
    for (const [key, list] of this.buckets) {
      const mesh = new THREE.Mesh(mergeGeometries(list), MAT[key]);
      mesh.name = `${name}:${key}`;
      mesh.castShadow = key === 'solid';
      mesh.receiveShadow = key !== 'glow';
      root.add(mesh);
    }
    for (const k of this.kids) root.add(k);
    return root;
  }
}
