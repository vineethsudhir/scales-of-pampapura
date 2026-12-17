import { CylinderGeometry } from 'three';
import { Kit, rng } from './kit.ts';
import type { At } from './kit.ts';
import type { PalKey } from './palette.ts';
import type { BuilderMap, ModelBuilder, MonumentId } from './types.ts';

const sides = [-1, 1];
const quarter = Math.PI / 2;

// A four-sided drum rotated onto its flats makes a hipped stone roof.
function hip(k: Kit, w: number, h: number, taper: number, c: PalKey, at: At, d = w) {
  const roof = new CylinderGeometry(taper * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1, false, quarter / 2);
  k.geom(roof.translate(0, h / 2, 0), c, { ...at, s: [w, 1, d] });
}

const gopuram_virupaksha: ModelBuilder = () => {
  const k = new Kit();
  // The two gate piers (including their mouldings) stop short of the processional path.
  for (const side of sides) {
    const x = 3.26 * side;
    k.box(3.44, .34, 6.9, 'graniteDark', { x })
      .box(3.34, .23, 6.7, 'graniteLight', { x, y: .34 })
      .box(3.18, 2.59, 5.86, 'dressedStone', { x, y: .57 })
      .box(3.4, .18, 6.36, 'graniteLight', { x, y: 2.6 });
    for (const dx of [-1.34, 1.34]) {
      const px = x + dx;
      k.box(.34, 2.55, .48, 'sand', { x: px, y: .57, z: 3 })
        .box(.5, .4, .66, 'granite', { x: px, y: .57, z: 3 })
        .box(.52, .25, .64, 'plasterShade', { x: px, y: 2.87, z: 3 });
    }
    k.box(1.5, 1.63, .18, 'graniteDark', { x, y: .97, z: 2.96 })
      .prism([[-.86, 0], [0, .53], [.86, 0]], .45, 'sand', { x, y: 2.09, z: 3 })
      .box(1.76, .19, .55, 'graniteLight', { x, y: .83, z: 3 })
      .cyl(.09, .22, .55, 'ochreDark', { x, y: 1, z: 3.18 })
      .cyl(.31, .13, .16, 'gold', { x, y: 1.55, z: 3.18 })
      .ball(.19, 'turmeric', { x, y: 1.87, z: 3.18, s: [1, 1.5, 1], mat: 'glow' }, 0);
  }
  k.box(9.76, .32, 6.56, 'graniteDark', { y: 3.12 })
    .box(9.52, .75, 6.19, 'dressedStone', { y: 3.44 })
    .box(10, .31, 7, 'sand', { y: 4.19 });
  for (let i = -5; i <= 5; i++) {
    k.box(.48, .53, .46, 'plasterShade', { x: i * .84, y: 3.66, z: 3.19 });
  }

  // Each tala steps back in both directions. The middle shrine stays on the gate axis.
  for (let i = 0; i < 9; i++) {
    const y = 4.5 + i * 1.06;
    const w = 9.16 - .67 * i, d = 5.52 - .435 * i;
    const wall = i % 2 ? 'ochreLight' : 'ochre';
    const trim = i % 2 ? 'ochre' : 'ochreLight';
    k.box(w, .83, d, wall, { y })
      .box(w + .34, .13, d + .36, 'ochreDark', { y: y + .8 })
      .box(w + .51, .13, d + .61, 'ochreLight', { y: y + .93 });
    const n = i < 3 ? 7 : i < 7 ? 5 : 3;
    const pitch = w / n;
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) / 2) * pitch;
      const z = d / 2 + (x === 0 ? .19 : .08);
      k.box(.69 * pitch, .66, .46, trim, { x, y, z })
        .box(.85 * pitch, .13, .58, 'ochreLight', { x, y: y + .59, z })
        .prism([[-.37 * pitch, 0], [0, .27], [.37 * pitch, 0]], .42, wall, { x, y: y + .72, z })
        .box(.34 * pitch, .46, .12, x === 0 ? 'ink' : 'ochreDark', { x, y: y + .09, z: z + .22 });
    }
    for (const side of sides) {
      k.box(.37, .8, d * .49, trim, { x: w / 2 * side, y });
    }
  }
  k.box(4.32, .21, 2.46, 'ochreDark', { y: 14.04 })
    .prism([[-1.24, 0], [-1.09, .4], [-.72, .79], [-.37, .92], [.37, .92],
      [.72, .79], [1.09, .4], [1.24, 0]], 4.44, 'ochreLight', { y: 14.25, ry: quarter })
    .box(4.52, .15, .58, 'ochre', { y: 15.17 });
  for (let i = -4; i <= 4; i++) {
    const x = i * .5;
    k.cyl(.2, .11, .23, 'gold', { x, y: 15.32 }, 6)
      .cone(.2, i === 0 ? .45 : .33, 'gold', { x, y: 15.55 }, 6);
  }
  return k.finish('gopuram_virupaksha');
};

function chariotWheel(side: number) {
  const k = new Kit();
  // The axis stays local X so that all four wheels can turn independently.
  k.cyl(.69, .69, .49, 'graniteDark', { rz: -quarter * side, x: -.31 * side }, 12)
    .cyl(.57, .57, .1, 'granite', { x: .16 * side, rz: -quarter * side }, 12)
    .cyl(.18, .23, .22, 'sand', { x: .22 * side, rz: -quarter * side }, 8);
  for (let j = 0; j < 12; j++) {
    const a = j * Math.PI / 6;
    k.prism([[-.08, .16], [-.115, .44], [0, .62], [.115, .44], [.08, .16]], .12,
      'graniteLight', { x: .26 * side, ry: quarter, rz: a });
  }
  return k;
}

function stoneElephant(k: Kit, x: number) {
  for (const side of sides) {
    for (const z of [1.75, 2.3]) {
      k.cyl(.145, .12, .52, 'dressedStone', { x: x + side * .21, z, y: .1 }, 6);
    }
    k.ball(.21, 'graniteLight', { x: x + side * .26, z: 2.41, y: .82, s: [1, 1.24, .54] }, 0)
      .cone(.085, .34, 'plaster', { x: x + side * .16, y: .64, z: 2.59, rx: 1.76 }, 5);
  }
  k.box(.88, .12, 1.47, 'graniteDark', { x, z: 2.14 })
    .ball(.44, 'dressedStone', { x, y: .68, z: 2, s: [.91, .86, 1.29] })
    .ball(.34, 'dressedStone', { x, y: .81, z: 2.46 })
    .cyl(.14, .09, .57, 'dressedStone', { x, y: .23, z: 2.82, rx: -.2 }, 6)
    .box(.54, .18, .47, 'graniteLight', { x, y: .94, z: 1.95 });
}

const hemakuta_hill: ModelBuilder = ({ seed } = {}) => {
  const k = new Kit(), random = rng(seed);
  k.box(7.9, 1.2, 8.8, 'graniteRust', { x: -1.85 })
    .box(7.7, 1.2, 8.2, 'granite', { x: -1.75, y: 1.2 });
  // Weathered boulders hold up the terrace and shoulder the stair.
  for (const [x, z, r, h] of [[-5, -3.5, 1, 1.5], [-5, 3.5, 1, 1.4], [-1.9, 3.6, .9, 1.1], [.9, 3.5, 1, 1.2], [-2, -3.6, .9, 1.1],
    [3.1, -3, 1.3, 1.9], [3.1, 3, 1.3, 1.7], [4.8, -3, 1.1, 1.1], [4.8, 3, 1.1, 1]] as const)
    k.ball(1, random() < .4 ? 'graniteLight' : 'granite', { x, y: h * .98, z, s: [r, h, r * .95], ry: random() });
  for (let i = 0; i < 6; i++) k.box(.67, .4 * (6 - i), 3.2, i % 2 ? 'dressedStone' : 'plasterShade', { x: 2.4 + i * .65 });
  // One of the hill's early shrines: plain walls, a stepped pyramid roof.
  k.box(3.4, .3, 4, 'graniteDark', { x: -3.6, y: 2.4 })
    .box(2.6, 1.75, 3, 'dressedStone', { x: -3.8, y: 2.7 })
    .box(.12, 1.3, .9, 'ink', { x: -2.46, y: 2.7 })
    .box(3.3, .22, 3.8, 'graniteLight', { x: -3.6, y: 4.45 });
  for (const z of [-1.5, 1.5]) k.box(.34, 1.75, .34, 'granite', { x: -2.15, y: 2.7, z });
  for (let i = 0; i < 4; i++) k.box(2.8 - i * .6, .42, 3.2 - i * .7, i % 2 ? 'sand' : 'plasterShade', { x: -3.8, y: 4.67 + i * .42 });
  k.ball(.28, 'gold', { x: -3.8, y: 6.55, s: [1, 1.3, 1] }, 0)
    .ball(.2, 'turmeric', { x: -1.6, y: 2.75, z: .9, mat: 'glow' }, 0);
  const g = new Kit().box(2, .75, .8, 'wood').box(2.1, .1, .9, 'woodDark', { y: .75 }).box(2.3, .1, 1.1, 'vermilion', { y: 2.1, z: -.1, rx: .12 });
  for (const x of [-1, 1]) g.box(.1, 2.1, .1, 'woodDark', { x, z: -.4 });
  for (let i = 0; i < 6; i++) g.ball(.17, (['turmeric', 'rose', 'cream'] as const)[i % 3]!, { x: -.8 + i * .32, y: .95 }, 0);
  return k.part('garlands', g, { x: .6, y: 2.4, z: -2.9 }).finish('hemakuta_hill');
};

const stone_chariot: ModelBuilder = () => {
  const k = new Kit();
  const z = -.77;
  k.box(2.47, .73, 3.68, 'graniteDark', { y: .38, z })
    .box(2.88, .21, 4.08, 'granite', { y: 1.09, z })
    .box(3.1, .15, 4.26, 'graniteLight', { y: 1.3, z })
    .box(2.82, .32, 3.95, 'graniteDark', { y: 1.45, z })
    .box(3.29, .16, 4.32, 'dressedStone', { y: 1.77, z });
  for (let i = -4; i <= 4; i++) {
    k.box(.19, .19, .19, 'graniteLight', { x: .3 * i + .13, y: 1.47, z: 1.23, rz: quarter / 2 });
  }
  for (const side of sides) {
    for (const front of sides) {
      const name = 'wheel' + (front === 1 ? 'F' : 'B') + (side === 1 ? 'L' : 'R');
      k.part(name, chariotWheel(side), { x: 1.55 * side, y: .69, z: z + 1.11 * front });
    }
    stoneElephant(k, side * .87);
    k.box(.15, .17, 1.03, 'granite', { x: side * .87, y: .82, z: 1.44 });
    for (const dz of [-1.55, .21, 1.61]) {
      const pos = { x: side * 1.12, z: z + dz };
      k.box(.47, .35, .47, 'granite', { ...pos, y: 1.93 })
        .cyl(.2, .24, .88, 'dressedStone', { ...pos, y: 2.28 })
        .box(.57, .21, .57, 'graniteLight', { ...pos, y: 3.16 });
    }
  }
  k.box(1.94, 1.45, 2.57, 'granite', { y: 1.93, z: -1.21 })
    .box(1.19, 1.29, .18, 'sand', { y: 1.93, z: .14 })
    .box(.84, 1.14, .15, 'ink', { y: 1.93, z: .26 })
    .box(3.08, .19, 3.84, 'graniteDark', { y: 3.37, z });
  k.prism([[-2.15, 0], [-1.7, .33], [1.7, .33], [2.15, 0]], 3.32, 'dressedStone', { y: 3.56, z, ry: quarter });
  for (let i = -2; i <= 2; i++) {
    const x = i * .59;
    k.prism([[-.25, 0], [-.25, .18], [0, .37], [.25, .18], [.25, 0]], .45, 'graniteLight', { x, y: 3.75, z: .79 })
      .box(.22, .17, .11, 'graniteDark', { x, y: 3.83, z: 1.01 });
  }
  for (let i = 0; i < 3; i++) {
    const w = 2.24 - .43 * i;
    const y = 3.89 + .25 * i;
    k.box(w, .13, w, 'granite', { z: -1.03, y });
    hip(k, w + .23, .12, .8, 'graniteLight', { z: -1.03, y: y + .13 });
  }
  k.dome(.54, 'sand', { z: -1.03, y: 4.64 }, .64, 8);
  return k.finish('stone_chariot');
};

// A complete spandrel with jambs. Offset a narrower second opening behind the
// first to show the reveal in shadow, leaving the centre physically open.
function arcade(k: Kit, width: number, height: number, depth: number, at: At, c: PalKey,
  opening = .76, lobed = false) {
  const w = width / 2, r = w * opening, h = height;
  const curve: [number, number][] = lobed
    ? [[-1, .52], [-.84, .65], [-.72, .65], [-.66, .76], [-.43, .81], [-.31, .8], [0, .94],
      [.31, .8], [.43, .81], [.66, .76], [.72, .65], [.84, .65], [1, .52]]
    : [[-1, .52], [-.94, .64], [-.74, .75], [-.4, .82], [0, .92],
      [.4, .82], [.74, .75], [.94, .64], [1, .52]];
  k.prism([[-w, 0], [-r, 0], ...curve.map(([x, y]): [number, number] => [x * r, y * h]),
    [r, 0], [w, 0], [w, h], [-w, h]], depth, c, at);
}

function lotusFloor(k: Kit, half: number, arm: number, y: number, h: number, c: PalKey) {
  k.box(2 * arm, h, 2 * half, c, { y });
  for (const side of sides) {
    k.box(half - arm, h, 2 * arm, c, { x: side * (half + arm) / 2, y });
  }
}

const lotus_mahal: ModelBuilder = () => {
  const k = new Kit();
  lotusFloor(k, 4.32, 2.89, 0, .22, 'graniteDark');
  lotusFloor(k, 4.21, 2.79, .22, .24, 'dressedStone');
  for (const upper of [false, true]) {
    const y = upper ? 3.1 : .46, h = upper ? 1.49 : 2.14;
    const inset = upper ? .33 : 0;
    const reach = 3.87 - inset, arm = 2.52 - inset;
    const span = arm * 2 / 3;
    // The corner bays are set a full arch back from the three centre bays.
    k.box(2 * arm, h, 2 * arm, 'woodDark', { y });
    k.box(2 * arm, h, .14, 'woodDark', { y, z: reach - .47 });
    for (const side of sides) {
      k.box(reach - arm, h, 2 * arm - .6, 'graniteDark', { x: side * (reach + arm - .46) / 2, y });
    }
    for (let i = -2; i <= 2; i++) {
      const wing = Math.abs(i) === 2;
      const x = wing ? Math.sign(i) * (reach + arm) / 2 : i * span;
      const z = wing ? arm : reach;
      const w = wing ? reach - arm : span;
      arcade(k, w, h, .25, { x, y, z }, 'plaster', .82, true);
      arcade(k, w, h * .94, .23, { x, y, z: z - .23 }, 'plasterShade', .71, true);
      if (upper) k.box(w, .22, .22, 'sand', { x, y, z: z - .12 });
    }
    for (const side of sides) {
      for (let i = -1; i <= 1; i++) {
        arcade(k, span, h, .24, { x: side * reach, y, z: i * span, ry: quarter }, 'plaster', .75);
      }
      arcade(k, reach - arm, h, .23, { x: side * arm, y, z: (reach + arm) / 2, ry: quarter }, 'plaster', .72);
      k.box(.23, h, reach - arm, 'plasterShade', { x: side * arm, y, z: -(reach + arm) / 2 });
    }
    k.box(2 * arm, h, .31, 'plasterShade', { y, z: -reach });
    for (let i = 0; i < 4; i++) {
      const x = i * span - arm;
      k.box(.41, .34, .46, 'plasterShade', { x, y, z: reach })
        .box(.46, .17, .43, 'sand', { x, y: y + h * .51, z: reach });
    }
    const eave = y + h;
    lotusFloor(k, reach + .27, arm + .27, eave, .14, 'ochreDark');
    const edge = reach + (upper ? .39 : .63), neck = arm + .48;
    k.prism([[-edge, 0], [-edge, .1], [-reach + .27, .36], [reach - .27, .36], [edge, .1], [edge, 0]],
      2 * neck, 'plasterShade', { y: eave + .14, ry: quarter });
    for (const side of sides) {
      k.prism([[neck, 0], [neck, .36], [reach - .27, .36], [edge, .1], [edge, 0]], 2 * neck,
        'plasterShade', { y: eave + .14, ry: side === 1 ? 0 : Math.PI });
    }
  }
  // Nine kuta roofs, with the corner towers lower than the axial towers.
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const pos = { x: i * 2.15, z: j * 2.15 };
    const rank = Math.abs(i) + Math.abs(j);
    const steps = 5 - rank;
    let y = 5.09;
    const width = 2.11 - rank * .18;
    k.box(width * .79, .25, width * .79, 'sand', { ...pos, y });
    y += .25;
    for (let n = 0; n < steps; n++) {
      const w = width * (1 - .71 * n / steps);
      hip(k, w, .21, .72, 'plaster', { ...pos, y });
      k.box(w * .68, .13, w * .68, 'plasterShade', { ...pos, y: y + .21 });
      y += .34;
    }
    k.cyl(.18, .12, .18, 'ochre', { ...pos, y }, 6)
      .cone(.19, .27, 'gold', { ...pos, y: y + .18 }, 6);
  }
  return k.finish('lotus_mahal');
};

// Vertical lobes straddle the shell and meet at the lotus bud.
function ribbedDome(k: Kit, x: number, y: number, z: number, r: number, h: number) {
  k.dome(r, 'plasterShade', { x, y, z }, h / r, 12);
  for (let i = 0; i < 6; i++) {
    k.prism([[-r, 0], [-.93 * r, .42 * h], [-.72 * r, .76 * h], [-.4 * r, .97 * h],
      [0, 1.04 * h], [.4 * r, .97 * h], [.72 * r, .76 * h], [.93 * r, .42 * h], [r, 0]],
      .12, 'plaster', { x, y, z, ry: i * Math.PI / 6 });
  }
}

const elephant_stables: ModelBuilder = () => {
  const k = new Kit();
  const bay = 24 / 11;
  k.box(24, .23, 5, 'graniteDark')
    .box(24, 3.75, 3.67, 'plasterShade', { y: .23, z: -.61 })
    .box(24, .18, 4.82, 'dressedStone', { y: 3.98 })
    .box(24, .16, 4.95, 'plaster', { y: 4.16 });
  for (let i = -5; i <= 5; i++) {
    const x = i * bay, n = Math.abs(i);
    arcade(k, bay, 3.75, .39, { x, y: .23, z: 2.08 }, 'plasterShade', .83);
    arcade(k, bay, 3.56, .67, { x, y: .23, z: 1.58 }, 'dressedStone', .72);
    k.box(bay - .24, 3.42, .14, 'ink', { x, y: .23, z: 1.23 })
      .box(bay - .37, .17, .24, 'sand', { x, y: 3.83, z: 2.28 });
    if (!n) {
      k.box(bay, 1.57, 3.74, 'plasterShade', { x, y: 4.32, z: -.38 })
        .box(2.45, .21, 4.21, 'plaster', { y: 5.89 })
        .box(2.16, .42, 3.96, 'dressedStone', { y: 6.1 });
      for (const side of sides) {
        arcade(k, bay / 2, 1.57, .3, { x: side * bay / 4, y: 4.32, z: 1.92 }, 'plaster');
        k.box(.87, 1.39, .13, 'ink', { x: side * bay / 4, y: 4.32, z: 1.55 });
        for (const z of [-1.8, 1.8]) {
          k.box(.34, .45, .34, 'plaster', { x: side * .92, y: 6.52, z });
        }
      }
      continue;
    }
    const pos = { x, z: .23 };
    k.cyl(1.03, 1.06, .32, 'dressedStone', { ...pos, y: 4.32 }, 8)
      .cyl(1.06, 1.06, .15, 'sand', { ...pos, y: 4.64 }, 12);
    if (n === 3) {
      for (let j = 0; j < 4; j++) {
        const r = 1.04 - j * .2;
        k.cyl(r - .18, r, .31, j % 2 ? 'plasterShade' : 'plaster', { ...pos, y: 4.79 + j * .31 }, 8);
      }
    } else if (n === 2 || n === 5) {
      ribbedDome(k, x, 4.79, .23, 1.03, 1.19);
    } else {
      k.dome(1.04, 'plaster', { ...pos, y: 4.79 }, 1.17, 12);
    }
    k.cyl(.12, .22, .25, 'sand', { ...pos, y: 5.97 }, 8);
  }
  for (let j = -5; j <= 5; j++) {
    const x = j * bay;
    for (const z of [-2.23, 2.23]) {
      k.box(.25, .35, .25, 'plasterShade', { x, z, y: 4.32 });
    }
    if (j < 5) {
      const edge = x + bay / 2;
      k.box(.24, 3.75, .26, 'sand', { x: edge, y: .23, z: 2.32 })
        .box(.4, .48, .39, 'dressedStone', { x: edge, y: .23, z: 2.3 })
        .box(.41, .19, .36, 'plaster', { x: edge, y: 2.13, z: 2.31 });
    }
  }
  return k.finish('elephant_stables');
};

const mahanavami_dibba: ModelBuilder = () => {
  const k = new Kit();
  const stair = 2.26;
  // Leave a recess through all the courses for the stair from the ground to the dais.
  function course(w: number, y: number, h: number, c: PalKey) {
    const front = w / 2;
    k.box(w, h, front + 3, c, { y, z: (3 - front) / 2 });
    for (const side of sides) {
      k.box((w - stair) / 2, h, front - 3, c, { x: side * (w + stair) / 4, y, z: (front + 3) / 2 });
    }
  }
  for (let i = 0; i < 3; i++) {
    const w = 12 - 2.14 * i, y = i * 1.02;
    course(w, y, .16, 'graniteDark');
    course(w - .23, y + .16, .16, 'graniteLight');
    course(w - .37, y + .32, .46, i === 2 ? 'schist' : 'granite');
    course(w - .19, y + .78, .1, 'schist');
    course(w, y + .88, .14, i === 2 ? 'dressedStone' : 'graniteLight');
    for (const side of sides) {
      const count = 7 - i * 2;
      for (let j = 0; j < count; j++) {
        const x = side * (1.63 + j * (w / 2 - 1.99) / (count - 1));
        k.box(.28, .28, .16, 'sand', { x: x + .14, y: y + .35, z: w / 2 - .14, rz: quarter / 2 });
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const h = (i + 1) * 3.06 / 14;
    k.box(stair, h, 3 / 14, i % 2 ? 'dressedStone' : 'plasterShade', { z: 6 - (i + .5) * 3 / 14 });
  }
  for (const side of sides) {
    k.prism([[-3, 0], [-3, .25], [0, 3.31], [0, 0]], .26, 'graniteDark', { x: side * stair / 2, z: 3, ry: quarter });
  }
  const throne = new Kit();
  throne.box(2.74, .14, 2, 'graniteDark')
    .box(1.38, .33, 1.08, 'ochreDark', { y: .14 })
    .box(1.57, .14, 1.17, 'gold', { y: .47 })
    .box(1.32, .14, .88, 'vermilion', { y: .61, z: .11 })
    .prism([[-.68, 0], [-.68, .55], [0, .87], [.68, .55], [.68, 0]], .18, 'gold', { y: .61, z: -.48 })
    .box(1.04, .56, .15, 'vermilion', { y: .69, z: -.38 });
  for (const side of sides) {
    throne.box(.17, .29, .98, 'gold', { x: side * .71, y: .61 });
    for (const z of [-.85, .85]) {
      throne.cyl(.074, .09, 1.35, 'gold', { x: side * 1.24, z, y: .14 }, 6);
    }
  }
  throne.box(3.05, .12, 1.98, 'gold', { y: 1.49 })
    .prism([[-1.57, 0], [-.47, .31], [.47, .31], [1.57, 0]], 2.05, 'vermilion', { y: 1.61 })
    .box(.21, .32, 2.09, 'gold', { y: 1.61 });
  // A contrasting stone border makes the approach legible from overhead.
  for (const side of sides) {
    k.box(.15, .09, 6.63, 'graniteDark', { x: side * 3.33, y: 3 });
    k.box(2.12, .09, .15, 'graniteDark', { x: side * 2.2, y: 3, z: 3.24 });
    k.box(.14, .09, 2.9, 'ochreDark', { x: side * .88, y: 3, z: 1.55 });
  }
  k.box(6.53, .09, .15, 'graniteDark', { y: 3, z: -3.24 })
    .box(1.62, .09, 2.9, 'vermilion', { y: 3, z: 1.55 });
  k.part('throne', throne, { y: 3.06, z: -.75 });
  return k.finish('mahanavami_dibba');
};

const stepped_tank: ModelBuilder = () => {
  const k = new Kit();
  // Each successive terrace has one less flight. Their axes fall in the gaps
  // between the flights above, producing the offset pyramids of the pushkarani.
  for (let level = 0; level < 5; level++) {
    const outer = 5 - level * .66;
    const top = .5 - level * .62;
    const count = 5 - level;
    for (let face = 0; face < 4; face++) {
      const ry = face * quarter, sin = Math.sin(ry), cos = Math.cos(ry);
      const place = (u: number, y: number, v: number) =>
        ({ x: u * cos + v * sin, y, z: v * cos - u * sin, ry });
      k.box(2 * outer - .66, .62, .66, 'schist', place(.33, top - .62, outer - .33));
      for (let i = 0; i < count; i++) {
        const u = (i - (count - 1) / 2) * 1.46;
        for (let j = 0; j < 3; j++) {
          const depth = .2 * (3 - j);
          k.box(1.42 - .51 * j, .16, depth, j === 1 ? 'graniteDark' : 'dressedStone',
            place(u, top - .62 + .16 * j, outer - .66 - depth / 2));
        }
      }
    }
  }
  k.box(3.4, .12, 3.4, 'canal', { y: -2.6 })
    .box(3.4, .11, 3.4, 'verdigris', { y: -2.31, mat: 'water' });
  return k.finish('stepped_tank');
};

const aqueduct: ModelBuilder = (opts = {}) => {
  const k = new Kit(), random = rng(opts.seed);
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.52;
    k.box(.81, .21, 1.12, 'graniteDark', { x })
      .box(.55 + random() * .09, 1.59, .74, random() < .5 ? 'graniteLight' : 'dressedStone',
        { x, y: .21, ry: (random() - .5) * .15 })
      .box(.84, .21, 1.18, 'granite', { x, y: 1.8 });
  }
  k.box(10, .21, 1.2, 'graniteDark', { y: 2.01 })
    .box(10, .2, .77, 'river', { y: 2.22, mat: 'water' });
  for (const side of sides) {
    for (let i = 0; i < 8; i++) {
      k.box(1.25, .38, .22, i % 3 ? 'dressedStone' : 'plasterShade', { x: -4.375 + i * 1.25, y: 2.22, z: side * .49 });
    }
  }
  return k.finish('aqueduct');
};

const nine_domed_mosque: ModelBuilder = () => {
  const k = new Kit();
  k.box(9, .23, 9, 'graniteDark')
    .box(8.87, .2, 8.87, 'dressedStone', { y: .23 })
    .box(8.48, 3.41, 6.15, 'plasterShade', { y: .43, z: -1.16 })
    .box(8.04, 3.21, .18, 'ink', { y: .43, z: 1.95 });
  for (const side of sides) {
    k.box(.36, 3.41, 2.23, 'plaster', { x: side * 4.06, y: .43, z: 3.02 });
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * 2.82;
    arcade(k, 2.82, 3.41, .33, { x, y: .43, z: 4.08 }, 'plaster', .84);
    arcade(k, 2.82, 3.29, .41, { x, y: .43, z: 3.72 }, 'sand', .75);
    arcade(k, 2.82, 3.14, .34, { x, y: .43, z: 3.36 }, 'plasterShade', .69);
    for (const j of [-1, 0, 1]) {
      const z = j * 2.82;
      k.cyl(1.33, 1.36, .23, 'plasterShade', { x, z, y: 4.1 }, 12)
        .cyl(1.35, 1.35, .12, 'plaster', { x, z, y: 4.33 }, 12)
        .dome(1.29, 'sand', { x, z, y: 4.45 }, .88, 12)
        .cyl(.11, .21, .17, 'ochreDark', { x, z, y: 5.55 }, 8)
        .cone(.105, .26, 'gold', { x, z, y: 5.72 }, 6);
    }
  }
  k.box(8.93, .26, 8.93, 'plaster', { y: 3.84 });
  for (const side of sides) {
    k.box(8.7, .35, .16, 'plaster', { y: 4.1, z: side * 4.27 })
      .box(.16, .35, 8.38, 'plaster', { y: 4.1, x: side * 4.27 });
    for (const z of [-4.24, 4.24]) {
      const x = side * 4.24;
      k.box(.44, .69, .44, 'plasterShade', { x, y: 4.1, z })
        .dome(.24, 'plaster', { x, y: 4.79, z }, 1.13, 8)
        .cone(.11, .29, 'gold', { x, y: 5.06, z }, 6);
    }
  }
  return k.finish('nine_domed_mosque');
};

const moorish_watchtower: ModelBuilder = () => {
  const k = new Kit();
  const ry = Math.PI / 8;
  k.cyl(1.83, 1.96, .57, 'dressedStone', { ry })
    .cyl(1.7, 1.87, .23, 'graniteDark', { y: .57, ry })
    .cyl(1.19, 1.52, 4.29, 'plasterShade', { y: .8, ry })
    .cyl(1.44, 1.48, .15, 'plaster', { y: 1.82, ry })
    .cyl(1.32, 1.28, .16, 'sand', { y: 4.27, ry })
    .cyl(2.03, 1.83, .23, 'dressedStone', { y: 5.09, ry })
    .cyl(2.08, 2.08, .18, 'plaster', { y: 5.32, ry })
    .cyl(.51, .65, .4, 'ochreDark', { y: 5.5 })
    .cyl(.34, .46, .93, 'turmeric', { y: 5.9, mat: 'glow' });
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const radial = (r: number, y: number) => ({ x: r * Math.sin(a), y, z: r * Math.cos(a), ry: a });
    k.prism([[-.19, 0], [-.19, .69], [.19, .69], [.19, 0]], .13, 'graniteDark', radial(1.21, 3.09))
      .prism([[0, 0], [0, .68], [.73, .68], [.56, .42]], .29, 'granite', { ...radial(1.09, 4.41), ry: a - quarter })
      .box(1.49, .33, .16, 'sand', radial(1.78, 5.5));
    arcade(k, 1.01, 1.49, .24, radial(1.2, 5.5), 'plaster', .73);
  }
  k.cyl(1.68, 1.48, .18, 'ochreDark', { y: 6.99, ry })
    .cyl(1.35, 1.63, .17, 'plaster', { y: 7.17, ry });
  ribbedDome(k, 0, 7.34, 0, 1.23, 1.12);
  k.cyl(.17, .25, .19, 'ochre', { y: 8.46 })
    .cone(.16, .35, 'gold', { y: 8.65 });
  return k.finish('moorish_watchtower');
};

// Shared bracket capitals, with seven resonant shafts around each mandapa core.
function pillar(k: Kit, x: number, y: number, z: number, style: PalKey = 'dressedStone') {
  k.box(.72, .4, .72, 'granite', { x, y, z })
    .box(.32, 2, .32, style, { x, y: y + .4, z })
    .cyl(.46, .2, .3, style === 'woodDark' ? 'gold' : 'graniteLight', { x, y: y + 2.4, z })
    .box(1, .3, .7, 'sand', { x, y: y + 2.7, z });
  if (style === 'woodDark') {
    for (const dy of [.5, 2.1]) k.box(.44, .14, .44, 'gold', { x, y: y + dy, z });
  }
  if (style === 'graniteDark') for (let i = 0; i < 7; i++) {
    const a = i * Math.PI * 2 / 7;
    k.box(.12, 2.2, .12, 'plasterShade', { x: x + .31 * Math.sin(a), y: y + .4, z: z + .31 * Math.cos(a), ry: a });
  }
}

const vitthala_temple: ModelBuilder = () => {
  const k = new Kit();
  for (const side of sides) {
    const x = side * 3.2;
    k.box(3.6, .6, 8, 'graniteDark', { x })
      .box(3.4, 3, 5, 'dressedStone', { x, y: .6, z: -1 })
      .box(3.6, .4, 8, 'graniteLight', { x, y: 3.6 });
    for (const z of [2, 3.5]) for (const dx of [-1, 1]) pillar(k, x + dx, .6, z);
    for (let i = 0; i < 3; i++) hip(k, 2.5 - i * .5, .5, .65, 'granite', { x, y: 4 + i * .5, z: 2.7 });
    k.dome(.55, 'ochreLight', { x, y: 5.5, z: 2.7 });
  }
  k.box(2.8, .4, 6, 'graniteLight', { y: 3.6, z: -1 });
  for (let i = 0; i < 7; i++) {
    const y = 4 + i, w = 9 - i, d = 5 - i * .5;
    k.box(w, .8, d, i % 2 ? 'granite' : 'ochre', { y, z: -1 })
      .box(w + .6, .2, d + .8, 'sand', { y: y + .8, z: -1 });
    for (let j = -2; j <= 2; j++) {
      const x = w * j / 5, z = d / 2 - .9;
      k.box(w * .14, .8, .5, 'graniteLight', { x, y, z })
        .box(w * .07, .5, .2, 'ochreDark', { x, y, z: z + .2 })
        .prism([[-w * .08, 0], [0, .3], [w * .08, 0]], .3, 'sand', { x, y: y + .5, z: z + .25 });
    }
  }
  k.prism([[-1, 0], [-.6, .6], [.6, .6], [1, 0]], 3.6, 'ochre', { y: 11, z: -1, ry: quarter });
  for (let i = -3; i <= 3; i++) k.cone(.2, .4, 'gold', { x: i * .5, y: 11.6, z: -1 });
  return k.finish('vitthala_temple');
};

const musical_hall: ModelBuilder = () => {
  const k = new Kit();
  k.box(9, .3, 6, 'graniteDark').box(8.6, .5, 5.6, 'granite', { y: .3 })
    .box(9, .2, 6, 'graniteLight', { y: .8 });
  for (const z of [-2, 0, 2]) for (let i = -2; i <= 2; i++) pillar(k, i * 1.8, 1, z, 'graniteDark');
  for (let i = -7; i <= 7; i++) {
    k.box(.24, .24, .2, 'sand', { x: i * .55, y: .38, z: 2.85, rz: quarter / 2 });
  }
  k.prism([[-3, 0], [-2.9, .3], [-2.6, .5], [2.6, .5], [2.9, .3], [3, 0]], 9, 'dressedStone', { y: 4, ry: quarter })
    .box(8, .3, 5, 'graniteDark', { y: 4.5 })
    .box(8.4, .4, 5.2, 'graniteLight', { y: 4.8 });
  return k.finish('musical_hall');
};

const royal_palace: ModelBuilder = () => {
  const k = new Kit();
  // Sprawling low-slung 3-tier dark-schist Royal Enclosure plinth (18 x 9.6)
  for (let i = 0; i < 3; i++) {
    const w = 18 - i * 1.4, d = 9.6 - i * 1.1, y = i * .55;
    k.box(w, .42, d, 'schist', { y, z: -1 })
      .box(w, .13, d, 'dressedStone', { y: y + .42, z: -1 });
  }
  // Wide grand front staircase with carved stone balustrades on +Z
  for (let i = 0; i < 9; i++) {
    const z = 5.75 - i * .26, h = .18 * (i + 1);
    k.box(3.4, h, .28, 'graniteLight', { z });
    for (const side of sides) {
      k.box(.32, h + .35, .28, 'graniteDark', { x: side * 1.86, z });
    }
  }
  // Flanking low-slung courtyard wings (East & West imperial pavilions)
  for (const side of sides) {
    const wx = side * 6.4;
    k.box(4.2, 2.2, 6.4, 'plaster', { x: wx, y: 1.65, z: -1.1 })
      .box(4.4, .25, 6.6, 'plasterShade', { x: wx, y: 3.85, z: -1.1 });
    hip(k, 4.8, .75, .62, 'terracotta', { x: wx, y: 4.1, z: -1.1 }, 7.0);
    k.box(.3, .22, 2.2, 'gold', { x: wx, y: 4.88, z: -1.1 });
  }
  // Central 100-pillar Royal Audience Hall colonnade & tiered low terracotta pavilion roof
  for (const z of [-3.4, -1.6, .2, 1.8]) {
    for (const x of [-3.4, -1.7, 0, 1.7, 3.4]) {
      if (z === 1.8 && Math.abs(x) < 1) continue;
      pillar(k, x, 1.65, z, 'woodDark');
    }
  }
  k.box(9.2, .24, 6.6, 'woodDark', { y: 4.45, z: -1 });
  hip(k, 10.2, .75, .74, 'terracotta', { y: 4.65, z: -1 }, 7.2);
  hip(k, 7.2, .62, .58, 'terracotta', { y: 5.32, z: -1 }, 4.8);
  k.box(4.4, .22, .35, 'gold', { y: 5.95, z: -1 });
  return k.finish('royal_palace');
};

const palace_pavilion: ModelBuilder = () => {
  const k = new Kit();
  k.box(8, .2, 8, 'canal').box(6, .1, 6, 'verdigris', { y: .2, mat: 'water' });
  for (let i = 0; i < 4; i++) {
    const ry = i * quarter, c = Math.cos(ry), s = Math.sin(ry);
    const span = i % 2 ? 6 : 8;
    const edge = (y: number) => ({ x: s * 3.5, z: c * 3.5, y, ry });
    k.box(span, .6, 1, 'plasterShade', edge(.2)).box(span, .3, 1, 'sand', edge(3.3));
    for (const u of [-2.4, 0, 2.4]) {
      arcade(k, 2.4, 2.5, .5, { x: s * 3.5 + u * c, z: c * 3.5 - u * s, y: .8, ry }, 'plaster');
    }
  }
  k.cyl(1, .9, .4, 'plasterShade', { y: 3.6, z: -3 })
    .dome(1, 'plaster', { y: 4, z: -3 }, 1, 8)
    .cone(.2, .5, 'gold', { y: 5, z: -3 });
  return k.finish('palace_pavilion');
};

export const MONUMENTS: BuilderMap<MonumentId> = {
  vitthala_temple, musical_hall, royal_palace, palace_pavilion,
  gopuram_virupaksha, stone_chariot, lotus_mahal, elephant_stables, mahanavami_dibba,
  stepped_tank, aqueduct, nine_domed_mosque, moorish_watchtower,
  hemakuta_hill,
};
