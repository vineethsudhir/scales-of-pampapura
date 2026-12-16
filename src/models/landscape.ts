import { Kit, rng } from './kit.ts';
import type { PalKey } from './palette.ts';
import type { BuilderMap, LandscapeId, ModelBuilder } from './types.ts';

const turn = 2 * Math.PI;

// Centres and radii, with an optional lean in the silhouette plane. Keep the
// stone contacts deliberate, varying only the weathered faces with the seed.
type Rock = [x: number, y: number, z: number, rx: number, ry: number, rz: number, lean?: number];

function stone(k: Kit, random: () => number, colour: PalKey, rock: Rock) {
  const [x, y, z, sx, sy, sz, rz = 0] = rock;
  k.ball(1, colour, { x, y, z, s: [sx, sy, sz], rz, ry: (random() - .5) * .46 });
}

const boulder_ridge: ModelBuilder = (opts = {}) => {
  const k = new Kit(), random = rng(opts.seed);
  const feet: Rock[] = [
    [-4.67, 1.01, -.55, 1.3, 1.01, 1.61], [-2.55, 1.26, -1.21, 1.65, 1.26, 1.64],
    [.04, .92, -1.18, 1.61, .92, 1.71], [2.55, 1.18, -1.25, 1.47, 1.18, 1.62],
    [4.61, 1.03, -.58, 1.35, 1.03, 1.52], [-4.37, .83, 1.43, 1.46, .83, 1.27],
    [-2.34, 1.09, 1.37, 1.28, 1.09, 1.57], [-.23, .65, 1.13, 1.2, .65, 1.38],
    [1.92, .98, 1.39, 1.56, .98, 1.51], [4.15, .76, 1.38, 1.62, .76, 1.31],
  ];
  for (const rock of feet) stone(k, random, random() < .35 ? 'graniteDark' : 'graniteRust', rock);

  const shelf: Rock[] = [
    [-4.17, 2.22, .14, 1.46, .79, 1.43, .16], [-2.1, 2.72, -.32, 1.08, 1.16, 1.43, -.26],
    [.18, 2.07, -.5, 1.27, .74, 1.46, .12], [2.69, 2.6, -.27, 1.34, 1.06, 1.51, -.14],
    [4.66, 2.04, .14, 1.02, .76, 1.12, -.35],
  ];
  for (const rock of shelf) stone(k, random, 'granite', rock);

  const crowns: Record<string, Rock[]> = {
    a: [[-3.46, 3.53, -.21, 1.38, .71, 1.11, .19], [-.98, 3.53, -.51, 1.16, .8, 1.07, -.38],
      [1.78, 3.54, -.15, 1.41, .63, 1.21, .23], [3.76, 3.21, .18, 1.01, .69, 1.14, -.41]],
    b: [[-2.84, 4.36, -.31, 1.38, 1.13, 1.25, .21], [-2.39, 5.87, -.44, .89, .87, 1.02, -.34],
      [2.53, 4.54, -.48, .94, 1.48, 1.07, -.17], [3.89, 3.57, -.41, .74, .99, .92, -.56],
      [2.95, 6.17, -.37, 1.39, .63, .94, -.12]],
    c: [[-.32, 3.2, -.54, 1.31, .74, 1.06, .24], [.52, 5.17, -.45, 1.11, 1.88, 1.17, -.47],
      [2.99, 3.81, -.12, 1.49, .64, 1.2, -.23]],
  };
  for (const rock of crowns[opts.variant ?? 'a'] ?? crowns.a!) {
    stone(k, random, random() < .25 ? 'granite' : 'graniteLight', rock);
  }
  return k.finish('boulder_ridge');
};

const boulder_cluster: ModelBuilder = (opts = {}) => {
  const k = new Kit(), random = rng(opts.seed);
  const mirror = opts.variant === 'b' ? -1 : 1;
  stone(k, random, 'graniteRust', [-.89 * mirror, .77, -.85, 1.1, .77, 1.09]);
  stone(k, random, 'graniteDark', [.85 * mirror, .9, -.77, 1.13, .9, 1.18]);
  stone(k, random, 'granite', [-.77 * mirror, .96, .83, 1.2, .96, 1.13]);
  stone(k, random, 'graniteRust', [.96 * mirror, .65, .84, 1, .65, 1.12]);
  if (opts.variant === 'c') {
    stone(k, random, 'graniteLight', [-.15, 2.03, .05, 1.71, .68, 1.27, -.19]);
  } else {
    stone(k, random, 'granite', [.54 * mirror, 1.79, .46, 1.14, .68, 1.09, -.31 * mirror]);
    stone(k, random, 'graniteLight', [-.48 * mirror, 2.21, -.35, 1.22, .71, 1.08, .11 * mirror]);
  }
  return k.finish('boulder_cluster');
};

const boulder_single: ModelBuilder = (opts = {}) => {
  const random = rng(opts.seed);
  const sy = .46 + random() * .14;
  return new Kit().ball(1, random() < .35 ? 'graniteRust' : 'granite',
    { y: sy, ry: random() * turn, s: [.8, sy, .68] }).finish('boulder_single');
};

// Compose a local pitch followed by a turn about world Y in Kit's XYZ convention.
// This lets a flat leaf or basket panel rise at the same angle in any direction.
function radial(yaw: number, pitch: number) {
  const s = Math.sin(yaw), c = Math.cos(yaw);
  return {
    rx: Math.atan2(Math.sin(pitch), c * Math.cos(pitch)),
    ry: Math.asin(s * Math.cos(pitch)),
    rz: Math.atan2(-s * Math.sin(pitch), c),
  };
}

const tree_palm: ModelBuilder = (opts = {}) => {
  const k = new Kit(), random = rng(opts.seed);
  const bend = random() < .5 ? -1 : 1;
  let x = -.15 * bend, y = 0;
  for (let i = 0; i < 5; i++) {
    const angle = bend * [0, .15, .21, .055, -.15][i]!;
    const radius = .24 - i * .023;
    k.cyl(radius - .047, radius, 1.07, i % 2 ? 'wood' : 'trunk', { x, y, rz: -angle }, 6);
    x += 1.035 * Math.sin(angle);
    y += 1.035 * Math.cos(angle);
  }
  const offset = random() * turn;
  for (let i = 0; i < 8; i++) {
    const yaw = offset + i * turn / 8;
    const rise = i % 2 ? .42 : .68;
    const length = 1.48 + random() * .1;
    const joint = .66;
    const pitch = Math.atan2(joint, rise);
    const colour = i % 2 ? 'leaf' : 'betelGreen';
    const dx = Math.sin(yaw), dz = Math.cos(yaw);
    const mid = Math.hypot(rise, joint);
    k.prism([[-.09, 0], [-.23, mid], [.23, mid], [.09, 0]], .12, colour, { x, y, ...radial(yaw, pitch) });
    const drop = rise + (i % 2 ? .73 : .34);
    k.prism([[-.23, 0], [0, Math.hypot(length - joint, drop)], [.23, 0]], .12, colour, {
      x: x + joint * dx, y: y + rise, z: joint * dz, ...radial(yaw, Math.atan2(length - joint, -drop)),
    });
  }
  for (let i = 0; i < 3; i++) {
    const a = offset + i * turn / 3;
    k.ball(.21, i === 1 ? 'ochreDark' : 'earth', { x: x + .21 * Math.sin(a), y: y - .09, z: .21 * Math.cos(a) }, 0);
  }
  return k.finish('tree_palm');
};

const tree_banyan: ModelBuilder = (opts = {}) => {
  const k = new Kit(), random = rng(opts.seed);
  k.cyl(.53, .91, 1.44, 'trunk', {}, 7)
    .cyl(.68, .52, 2.8, 'woodDark', { y: 1.38, rz: -.08 }, 7);
  const offset = random() * turn;
  for (let i = 0; i < 6; i++) {
    const a = offset + i * turn / 6;
    const x = Math.sin(a), z = Math.cos(a);
    const y = 4.28 + random() * .83;
    const r = 1.67 + random() * .33;
    k.cyl(.2, .41, 2.74, 'trunk', { y: 2.14, ...radial(a, .79) }, 5)
      .cyl(.13, .084, y - .51, i % 2 ? 'woodDark' : 'trunk', { x: x * r, z: z * r }, 4)
      .ball(1, i % 2 ? 'leafDark' : 'leaf', { x: x * r, y, z: z * r, ry: a, s: [1.97, 1.26, 1.87] });
    if (i % 2) {
      k.cyl(.085, .05, 2.22, 'trunk', { x: x * 2.55, y: y - 3.12, z: z * 2.55 }, 4);
    }
  }
  k.ball(1, 'leaf', { y: 5.61, s: [2.72, 1.38, 2.54], ry: offset });
  return k.finish('tree_banyan');
};

const tree_banana: ModelBuilder = (opts = {}) => {
  const k = new Kit(), random = rng(opts.seed);
  k.cyl(.095, .18, 1.66, 'leafDark', {}, 4);
  const offset = random() * turn;
  for (let i = 0; i < 6; i++) {
    const yaw = offset + i * turn / 6;
    const pitch = (i % 2 ? .51 : 1.34) + random() * .14;
    k.prism([[0, 0], [-.21, .45], [-.17, .85], [0, .98], [.24, .68]], .1, i % 2 ? 'betelGreen' : 'leaf',
      { y: 1.62, ...radial(yaw, pitch) });
  }
  for (let i = -1; i <= 1; i++) {
    const y = i === 0 ? .99 : 1.09;
    k.cyl(.095, .066, 1.55 - y, i === 0 ? 'turmeric' : 'ochre',
      { x: .19 + i * .14, y, z: .31, rx: -.44, rz: .25 + i * .2 }, 4);
  }
  return k.finish('tree_banana');
};

const coracle: ModelBuilder = () => {
  const k = new Kit();
  k.cyl(.82, .77, .13, 'woodDark', {}, 12);
  // Trapezoids share their edges at the twelve corners of the flaring basket.
  const angle = Math.PI / 12, pitch = Math.atan2(.28, .51);
  const bottom = .79, top = 1.07, height = Math.hypot(.28, .51);
  const b = bottom * Math.tan(angle), t = top * Math.tan(angle);
  for (let i = 0; i < 12; i++) {
    const a = i * turn / 12;
    const x = Math.sin(a), z = Math.cos(a);
    k.prism([[-b, 0], [-t, height], [t, height], [b, 0]], .1, i % 3 ? 'wood' : 'trunk',
      { x: bottom * x, y: .09, z: bottom * z, ...radial(a, pitch) })
      .box(.62, .14, .17, 'woodDark', { x: top * x, y: .54, z: top * z, ry: a });
  }
  k.box(1.98, .11, .4, 'graniteLight', { y: .41, z: -.19 });
  const paddle = new Kit();
  paddle.box(.1, 1.16, .1, 'woodDark', { y: -.68 })
    .box(.34, .1, .12, 'wood', { y: .4 })
    .prism([[-.05, 0], [-.18, -.22], [-.14, -.54], [.14, -.54], [.18, -.22], [.05, 0]], .1, 'wood', { y: -.66 });
  k.part('paddle', paddle, { x: .715, y: .71, z: .715, ...radial(Math.PI / 4, 1.1) });
  return k.finish('coracle');
};

export const LANDSCAPE: BuilderMap<LandscapeId> = {
  boulder_ridge, boulder_cluster, boulder_single, tree_palm, tree_banyan, tree_banana, coracle,
};
