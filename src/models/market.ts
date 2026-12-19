import { CATALOG } from './catalog.ts';
import { Kit, rng } from './kit.ts';
import { LANDSCAPE } from './landscape.ts';
import type { PalKey } from './palette.ts';
import type { BuilderMap, MarketId, ModelBuilder } from './types.ts';

const sides = [-1, 1];
const quarterTurn = Math.PI / 2;

function pillar(k: Kit, x: number, y: number, z: number, h: number, stone: PalKey) {
  k.box(.52, .19, .52, 'graniteDark', { x, y, z })
    .box(.35, h - .39, .35, stone, { x, y: y + .19, z })
    .box(.66, .2, .52, 'graniteLight', { x, y: y + h - .2, z });
}

const mandapa: ModelBuilder = ({ variant, seed } = {}) => {
  const k = new Kit(), random = rng(seed);
  const worn = variant === 'weathered';
  k.box(8, .24, 3.94, 'graniteDark').box(8, .14, 4, 'graniteLight', { y: .24 });
  for (const y of [.38, 2.29]) {
    for (const z of [-1.39, 1.39]) {
      for (let i = -2; i <= 2; i++) {
        if (worn && y > 2 && z > 0 && i === 1) continue;
        pillar(k, i * 1.83, y, z, 1.51, random() < .25 ? 'dressedStone' : 'granite');
      }
      k.box(8, .16, .58, 'graniteDark', { y: y + 1.51, z });
    }
    for (let i = 0; i < 4; i++) {
      const tilted = worn && y > 2 && i === 2;
      k.box(2, .24, tilted ? 3.97 : 4, i % 2 ? 'dressedStone' : 'plasterShade',
        { x: i * 2 - 3, y: y + 1.67 - (tilted ? .12 : 0), rx: tilted ? .06 : 0 });
    }
  }
  return k.finish('bazaar_mandapa');
};

// Counter coordinates start at the display surface. Leave the goods out
// beyond the valance so they read even from the elevated street camera.
function stallFrame(a: PalKey, b: PalKey, owned = false) {
  const k = new Kit(), counter = new Kit();
  k.box(4, .16, 3, 'dressedStone');
  for (const x of [-1.73, 1.73]) {
    for (const z of [-1.23, .66]) {
      const h = z < 0 ? 3.04 : 2.56;
      if (owned) k.cyl(.09, .13, h, 'wood', { x, y: .16, z }, 5)
        .box(.27, .16, .27, 'gold', { x, y: h - .08, z });
      else k.box(.15, h, .15, 'wood', { x, y: .16, z });
      k.box(.23, .36, .23, 'woodDark', { x, y: .16, z });
    }
    k.box(.14, .15, 2.24, 'woodDark', { x, y: 2.84, z: -.28, rx: .24 });
  }
  k.box(3.92, .14, .14, 'woodDark', { y: 2.59, z: .69 })
    .box(3.55, .24, .15, 'wood', { y: 1, z: -1.23 });
  const stripes = owned ? 6 : 8, r = 2 / stripes;
  for (let i = 0; i < stripes; i++) {
    const x = (2 * i + 1) * r - 2, cloth = i % 2 ? b : a;
    k.box(2 * r, .12, 2.4, cloth, { x, y: 2.96, z: -.3, rx: .25 })
      .prism([[-r, .28], [-r, .11], [0, 0], [r, .11], [r, .28]], .1, cloth, { x, y: 2.48, z: .86 });
  }
  counter.box(3.12, .6, .78, 'wood', { y: -.74 })
    .box(3.32, .14, .94, 'woodDark', { y: -.14 });
  for (const x of [-1.43, 0, 1.43]) counter.box(.12, .6, .1, 'ochreDark', { x, y: -.74, z: .4 });
  return { k, counter };
}

function stall(id: MarketId, a: PalKey, b: PalKey, display: (c: Kit, k: Kit, random: () => number) => void): ModelBuilder {
  return ({ seed } = {}) => {
    const { k, counter } = stallFrame(a, b);
    display(counter, k, rng(seed));
    return k.part('counter', counter, { y: .9, z: .98 }).finish(id);
  };
}

function lamp(k: Kit, x: number, y: number, z: number) {
  k.cyl(.22, .12, .14, 'gold', { x, y, z }, 6)
    .ball(.19, 'ochreLight', { x, y: y + .24, z, s: [.72, 1.4, .72], mat: 'glow' }, 0);
}

function scales(k: Kit, x: number, y: number, z: number, stem: PalKey = 'woodDark') {
  k.box(1.16, .1, .1, 'gold', { x, y, z })
    .box(.11, .42, .11, stem, { x, y, z });
  for (const dir of sides) {
    const cx = x + dir * .45;
    for (const s of sides) k.box(.08, .41, .08, 'ochreLight', { x: cx + s * .16, y: y - .36, z, rz: s * .4 });
    k.cyl(.24, .13, .12, 'gold', { x: cx, y: y - .45, z }, 6);
  }
}

const spice = stall('stall_spice', 'vermilion', 'cream', (c, k, random) => {
  for (let i = 0; i < 4; i++) {
    const x = -.82 + .67 * i, h = .4 + random() * .15;
    c.cyl(.28, .32, h, 'sand', { x }, 8)
      .cyl(.34, .32, .12, 'road', { x, y: h - .08 }, 8)
      .cone(.29, .24, i % 2 ? 'pepper' : 'turmeric', { x, y: h + .03 });
  }
  scales(k, -.94, 2.18, .71);
  lamp(c, -1.4, 0, .14);
});

const gem = stall('stall_gem', 'indigo', 'gold', c => {
  c.box(3.34, .1, .96, 'indigo').box(3.32, .47, .1, 'indigo', { z: .44, y: -.43 })
    .box(3.34, .09, .1, 'gold', { z: .46, y: -.42 });
  for (const x of [-1.09, -.02]) {
    c.box(.97, .11, .69, 'gold', { x, y: .1 }).box(.83, .08, .54, 'ink', { x, y: .16 });
    for (const dx of [-.25, 0, .25]) {
      const color = x < -1 ? 'gemRed' : 'gemCyan';
      const at = { x: x + dx, y: .32, z: dx === 0 ? -.11 : .1 };
      c.cone(.17, .2, color, at, 4).cone(.17, .13, color, { ...at, rx: Math.PI }, 4);
    }
  }
  c.box(.88, .49, .7, 'iron', { x: 1.06, y: .1 })
    .box(.94, .15, .76, 'schist', { x: 1.06, y: .56 })
    .box(.16, .21, .1, 'gold', { x: 1.06, y: .4, z: .37 });
  for (const x of [.79, 1.33]) c.box(.09, .63, .78, 'ink', { x, y: .1 });
});

function jar(k: Kit, x: number, y: number, z: number, porcelain: boolean) {
  const body = porcelain ? 'cream' : 'terracotta', band = porcelain ? 'porcelainBlue' : 'graniteRust';
  k.cyl(.32, .2, .42, body, { x, y, z })
    .cyl(.31, .32, .15, band, { x, y: y + .42, z })
    .cyl(.14, .31, .22, body, { x, y: y + .57, z })
    .cyl(.17, .12, .19, body, { x, y: y + .79, z })
    .cyl(.21, .2, .09, band, { x, y: y + .98, z })
    .cyl(.13, .13, .08, 'ink', { x, y: y + 1, z });
}

const porcelain = stall('stall_porcelain', 'porcelainBlue', 'cream', c => {
  jar(c, -1.26, 0, -.04, true);
  jar(c, -.6, 0, .05, true);
  for (let i = 0; i < 4; i++) {
    c.cyl(.32, .17, .2, 'cream', { x: .13, y: .14 * i })
      .cyl(.33, .31, .08, 'porcelainBlue', { x: .13, y: .14 * i + .14 });
  }
  for (const s of sides) c.cyl(.19, .19, 1, s < 0 ? 'rose' : 'gold', { x: .54, y: .2, z: s * .21, rz: -quarterTurn });
});

const textile = stall('stall_textile', 'indigo', 'turmeric', (c, k) => {
  const colors = ['rose', 'verdigris', 'indigo', 'cream', 'turmeric', 'terracotta'] as const;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < [3, 5, 2][i]!; j++) {
      const x = (i - 1) * 1.05, y = j * .17;
      c.box(.96, .17, .66, colors[(j + i * 2) % 6]!, { x, y })
        .box(.12, .18, .69, 'gold', { x: x - .29, y });
    }
  }
  k.box(2, .12, .13, 'wood', { x: .85, y: 2.3, z: .45 });
  for (let i = 0; i < 3; i++) {
    const x = .22 + .56 * i, y = 1.23 + .16 * i;
    k.box(.49, 2.47 - y, .14, colors[i]!, { x, y, z: .46 })
      .box(.49, .1, .16, 'gold', { x, y: y + .11, z: .46 });
  }
});

const betel = stall('stall_betel', 'betelGreen', 'cream', c => {
  c.cyl(.88, .78, .13, 'gold', { x: -.7, s: [1, 1, .51] }, 10);
  for (let row = 0; row < 3; row++) {
    for (let i = -2; i <= 2; i++) {
      c.prism([[0, 0], [-.21, .24], [-.15, .44], [0, .66], [.15, .44], [.21, .24]], .1,
        (i + row) % 2 ? 'betelGreen' : 'leafDark',
        { x: -.7 + i * .12, y: .11, z: row * .19, rx: -.42, rz: -i * .41 });
    }
  }
  for (const x of [.54, 1.24]) {
    c.cyl(.35, .2, .27, 'terracotta', { x });
    for (let i = 0; i < 6; i++) c.ball(.12, i % 2 ? 'wood' : 'earth',
      { x: x + Math.cos(i) * .2, y: .29, z: Math.sin(i) * .2 }, 0);
    c.ball(.16, 'ochreDark', { x, y: .36 }, 0);
  }
});

// A light, unmounted horse for the corral. The entire horse moves as one part.
function corralHorse(coat: PalKey) {
  const h = new Kit();
  const mane = coat === 'horseGrey' ? 'schist' : 'ink';
  h.ball(1, coat, { y: 1.12, s: [.49, .52, .98] })
    .prism([[-.35, 0], [-.05, .77], [.24, 1.02], [.45, .91], [.23, .53], [.22, .05]], .43, coat,
      { y: 1.04, z: .52, ry: quarterTurn })
    .box(.39, .38, .71, coat, { y: 1.69, z: 1, rx: .4 })
    .box(.325, .272, .215, mane, { y: 1.558, z: 1.329, rx: .4 })
    .box(.4, .39, .11, 'woodDark', { y: 1.58, z: 1.26, rx: .4 })
    .prism([[-.25, 0], [-.12, .81], [.07, .98], [.26, .86], [.15, .65]], .21, mane,
      { y: .42, z: -1.02, ry: -quarterTurn })
    .prism([[0, 0], [.1, .55], [.44, .81], [.61, .8], [.35, .49], [.21, .09]], .213, mane,
      { y: 1.28, z: .19, ry: -quarterTurn });
  for (const s of sides) {
    h.ball(.44, coat, { y: 1.12, z: .568 * s, s: [1.06, 1.13, 1.09] }, 0)
      .cone(.12, .29, coat, { x: s * .13, y: 2.01, z: .76 }, 4)
      .box(.08, .095, .09, 'ink', { x: s * .19, y: 1.894, z: 1.052 });
    for (const t of sides) {
      const x = s * .24, z = t * .59;
      h.cyl(.158, .093, 1, coat, { x, z, y: .18 }, 6).box(.21, .18, .25, 'ink', { x, z });
    }
  }
  return h;
}

const corral: ModelBuilder = () => {
  const k = new Kit().box(8, .1, 6, 'sand');
  for (const s of sides) {
    for (const z of [-2.8, -.6, 2.8]) k.box(.22, z < 0 ? 2.96 - z * .12 : 1.35, .22, 'woodDark', { x: 3.78 * s, z });
    for (const x of [-1.45, 1.45]) k.box(.2, 1.35, .2, 'woodDark', { x, z: 2.8 * s });
    for (const y of [.48, 1.02]) {
      k.box(.15, .18, 5.64, 'wood', { x: s * 3.78, y })
        .box(2.32, .18, .14, 'wood', { x: s * 2.61, y, z: 2.8 });
    }
  }
  for (const y of [.48, 1.02]) k.box(7.6, .18, .15, 'wood', { y, z: -2.8 });
  for (let i = 0; i < 5; i++) k.box(1.6, .12, 2.63, i % 2 ? 'plasterShade' : 'cream',
    { x: (i - 2) * 1.6, y: 3.08, z: -1.66, rx: .14 });
  k.box(7.78, .18, .18, 'wood', { y: 2.8, z: -.59 })
    .box(1.99, .56, .88, 'graniteDark', { x: 2.58, z: 2.18, y: .1 })
    .box(1.73, .09, .68, 'canal', { x: 2.58, z: 2.18, y: .59 })
    .part('counter', new Kit().box(2.32, .15, .57, 'wood', { y: -.15 }), { x: -2.61, y: .9, z: 2.64 })
    .part('horseA', corralHorse('horseBay'), { x: -1.49, y: .1, z: .09, ry: .63 })
    .part('horseB', corralHorse('horseGrey'), { x: 1.5, y: .1, z: -.51, ry: -.9 });
  return k.finish('stall_horse');
};

// Adjacent stones share slanted joints. Only the interior seams move so
// modular ends remain vertical, including the half-blocks on alternate rows.
function masonry(k: Kit, x: number, z: number, w: number, d: number, h: number, rows: number, random: () => number, batter = 0) {
  const count = Math.ceil(w / 2.1);
  for (let r = 0; r < rows; r++) {
    const dy = h / rows, inset = r * batter;
    let bottom = -w / 2 + inset, top = bottom;
    for (let i = 1; i <= count + r % 2; i++) {
      const end = i === count + r % 2;
      const next = end ? w / 2 - inset : (i - .5 * (r % 2)) * w / count - w / 2;
      const upper = end ? next : next + (random() - .5) * .53;
      const tint = random();
      k.prism([[bottom, 0], [next, 0], [upper, dy], [top, dy]], d - 2 * inset,
        tint < .27 ? 'granite' : tint < .63 ? 'dressedStone' : 'graniteLight', { x, y: r * dy, z });
      bottom = next;
      top = upper;
    }
  }
}

const wall: ModelBuilder = ({ seed } = {}) => {
  const k = new Kit();
  masonry(k, 0, 0, 8, 1.6, 2.75, 4, rng(seed));
  k.box(8, .21, 1.6, 'graniteDark', { y: 2.75 });
  for (let i = 0; i < 6; i++) {
    k.prism([[-.47, 0], [.47, 0], [.34, .64], [-.34, .64]], 1.37, 'dressedStone', { x: (i - 2.5) * 8 / 6, y: 2.96 });
  }
  return k.finish('wall_segment');
};

const gateway: ModelBuilder = ({ variant = 'talarigatta', seed } = {}) => {
  const k = new Kit(), random = rng(seed);
  const bhima = variant === 'bhima';
  // No continuous deck. Each wall and its coping occupy one solid rectangle.
  for (const { x, z, w, d } of CATALOG.gateway_zigzag.colliders) {
    const rear = z < 0, main = rear && x > 0;
    const height = main ? (bhima ? 6.67 : 4.9) : rear ? 4.89 : z > 0 ? 3.46 : 3;
    const taper = bhima && z !== 0 ? .094 : 0;
    const rows = Math.ceil(height / .83);
    masonry(k, x, z, w, d, height, rows, random, taper);
    k.box(w, .26, d, 'graniteDark', { x, z, y: height });
    if (bhima && z !== 0) {
      const n = Math.ceil(w / 1.54);
      for (let i = 0; i < n; i++) {
        const cx = x + (i + .5 - n / 2) * (w - .7) / n;
        for (let j = 0; j < 3; j++) k.box(.43 + .11 * j, .26, .72, 'graniteLight',
          { x: cx, y: height - .78 + .26 * j, z: z + d / 2 - .78 + .2 * j });
      }
    }
    if (!main || bhima) {
      const n = Math.ceil(w / 1.46);
      for (let i = 0; i < n; i++) k.box(.77, main ? 1 : .69, d - .22, 'dressedStone',
        { x: x + (i + .5 - n / 2) * w / n, y: height + .26, z });
    }
  }

  const x = 2.75, z = -3.5;
  if (!bhima) {
    for (const dz of sides) {
      for (let i = -2; i <= 2; i++) pillar(k, x + i * 1.86, 5.16, z + dz, 2.15, 'dressedStone');
      k.box(8.5, .28, .62, 'graniteDark', { x, z: z + dz, y: 7.31 });
    }
    k.box(8.5, .4, 3, 'graniteLight', { x, z, y: 7.59 });
  }
  return k.finish('gateway_zigzag'); // the working toll bar lives in world/barricades.ts
};

function entrance(k: Kit, w: number, h: number, y: number, z: number, carved: boolean, double = false) {
  const door = new Kit();
  k.box(w + .44, h + .23, .21, 'woodDark', { y, z });
  for (let i = 0; i < 8; i++) {
    const x = (i + .5) * w / 8;
    door.box(w / 8, h, .16, i % 2 ? 'wood' : 'trunk', { x });
    if (carved) {
      for (const cy of [.63, 1.84]) door.box(.16, .16, .1, 'ochre', { x, y: cy, z: .09, rz: Math.PI / 4 });
    }
  }
  for (const cy of [.26, h - .4]) {
    for (const x of double ? [w / 4, w * .75] : [w / 2])
      door.box(double ? w / 2 - .08 : w, .16, .1, carved ? 'woodDark' : 'iron', { x, y: cy, z: .11 });
  }
  if (double) door.box(.08, h, .1, 'woodDark', { x: w / 2, z: .12 });
  for (const x of double ? [w / 2 - .18, w / 2 + .18] : [w - .21]) door.ball(.13, 'gold', { x, y: h / 2, z: .13 }, 0);
  k.part('door', door, { x: -w / 2, y, z: z + .19 });
}

const jetty: ModelBuilder = () => {
  const k = new Kit(), lantern = new Kit();
  for (let i = 0; i < 4; i++) k.box(6.8, .64 - .16 * i, .5, i % 2 ? 'granite' : 'dressedStone',
    { z: -.15 + .5 * i });
  for (let i = 0; i < 8; i++) k.box(4.2, .14, .31, i % 3 ? 'wood' : 'woodDark',
    { x: -1.25, y: .5, z: -.56 - .32 * i });
  for (const x of [-3.15, .65]) {
    k.box(.24, .26, 2.56, 'woodDark', { x, y: .24, z: -1.68 });
    for (const z of [-2.5, -.7]) k.cyl(.14, .17, x < 0 && z > -1 ? 3 : 1.25, 'woodDark', { x, z }, 6);
    for (const y of [.66, .75, .84]) k.cyl(.22, .2, .08, 'sand', { x, y, z: -2.5 }, 6);
  }
  k.box(.8, .06, .06, 'sand', { x: 1, y: .7, z: -2.5, rz: -.2 })
    .box(1.4, .15, .18, 'wood', { x: -2.7, y: 2.8, z: -.7 });
  lamp(lantern, 0, -.8, 0);
  lantern.cone(.34, .24, 'gold', { y: -.4 }).box(.06, .2, .06, 'gold', { y: -.2 });
  const root = k.part('lantern', lantern, { x: -2.3, y: 2.8, z: -.7 }).finish('coracle_jetty');
  const boat = LANDSCAPE.coracle();
  boat.name = 'boat';
  boat.position.set(2.1, 0, -1.7);
  return root.add(boat);
};

const bastion: ModelBuilder = ({ seed } = {}) => {
  const k = new Kit();
  masonry(k, 0, 0, 9.8, 6.3, 4.2, 5, rng(seed), .12);
  entrance(k, 2.8, 3.4, .01, 3.15, false, true);
  k.prism([[-2.2, 0], [-1.4, 0], [-1.4, 2.1], [-1, 2.8], [0, 3.35], [1, 2.8],
    [1.4, 2.1], [1.4, 0], [2.2, 0], [2.2, 4.2], [-2.2, 4.2]], 1.4, 'graniteDark', { z: 3.25 })
    .box(4.6, .26, 1.1, 'graniteLight', { y: 4.2, z: 3.45 })
    .box(9.2, .26, 5.8, 'schist', { y: 4.2 });
  for (const s of sides) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 1.12, z = s * 2.5;
      k.box(.86, .4, .76, 'granite', { x, y: 4.46, z })
        .box(.54, .28, .7, 'dressedStone', { x, y: 4.86, z });
    }
    for (const t of sides) {
      const x = 4.05 * s, z = 2.55 * t;
      k.cyl(1.36, 1.44, 1.25, 'schist', { x, z })
        .cyl(1.16, 1.34, 3.35, 'graniteDark', { x, y: 1.25, z })
        .cyl(1.4, 1.16, .4, 'granite', { x, y: 4.6, z })
        .cyl(1.4, 1.4, .28, 'dressedStone', { x, y: 5, z });
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        k.box(.56, .64, .48, 'graniteLight', { x: x + Math.sin(a), y: 5.28, z: z + Math.cos(a), ry: a });
      }
    }
  }
  k.box(.14, 2.7, .14, 'woodDark', { x: -1, y: 4.46 });
  const flag = new Kit().prism([[0, 0], [0, -1.2], [1, -.8], [1, .1]], .08, 'vermilion', { ry: -.3 })
    .prism([[0, 0], [0, -.9], [1.4, -.7]], .08, 'turmeric', { x: .95, y: .1, z: .29, ry: .4 });
  return k.part('banner', flag, { x: -1, y: 7 }).finish('anegundi_bastion');
};

const gatehouse: ModelBuilder = ({ seed } = {}) => {
  const k = new Kit(), random = rng(seed);
  // All overhangs begin above the 4 m caravan clearance.
  for (const { x } of CATALOG.kamalapura_arch.colliders) {
    masonry(k, x, 0, 2.76, 4.5, 4.02, 5, random);
    for (let i = 0; i < 3; i++) k.box(2.7 + i * .32, .15, 4.6 + .2 * i, i === 1 ? 'graniteDark' : 'graniteLight',
      { x: x - Math.sign(x) * .16 * i, y: 4.02 + .15 * i });
  }
  for (const s of sides) for (let i = -2; i <= 2; i++) pillar(k, i * 2.1, 4.65, s * 1.8, 1, 'dressedStone');
  k.box(10, .18, 5, 'graniteDark', { y: 4.47 })
    .box(10, .12, 5, 'woodDark', { y: 5.65 })
    .prism([[-2.5, 0], [0, .34], [2.5, 0]], 10, 'terracotta', { y: 5.77, ry: quarterTurn })
    .box(9.9, .12, .34, 'graniteRust', { y: 6.04 });
  for (const s of sides) for (let i = -7; i <= 7; i++)
    k.box(.08, .08, 2.5, 'graniteRust', { x: i * .68, y: 5.9, z: s * 1.24, rx: s * .135 });
  for (let i = -2; i <= 2; i++) k.cone(.24, .23, 'dressedStone', { x: i * 2.1, y: 6.16 });
  return k.finish('kamalapura_arch');
};

const guildHall: ModelBuilder = () => {
  const k = new Kit();
  k.box(8.88, .34, 6.92, 'graniteDark')
    .box(9, .2, 7, 'dressedStone', { y: .34 })
    .box(7.98, 3.12, 4.14, 'plaster', { y: .54, z: -.83 })
    .box(8.06, .43, 4.22, 'granite', { y: .54, z: -.83 });
  entrance(k, 2.05, 2.5, .54, 1.3, true);
  for (const s of sides) {
    for (const cx of [1.88, 3.77]) pillar(k, cx * s, .54, 2.8, 2.85, 'granite');
    k.box(1.23, 1.47, .14, 'woodDark', { x: s * 2.83, y: 1.41, z: 1.31 });
    for (let i = -2; i <= 2; i++) k.box(.1, 1.47, .12, 'ochreDark', { x: s * 2.83 + i * .24, y: 1.41, z: 1.4 });
    k.cyl(.16, .28, .75, 'graniteDark', { x: 1.39 * s, y: .54, z: 2.91 });
    lamp(k, 1.39 * s, 1.29, 2.91);
  }
  k.box(8.52, .27, .66, 'woodDark', { y: 3.39, z: 2.8 });
  scales(k, 0, 3.02, 3.21);
  // Two banks of overlapping tile courses, with a shadow line at each eave.
  for (let tier = 0; tier < 2; tier++) {
    const width = 9 - tier * 2.72, depth = 7 - tier * 2.72, y = 3.66 + tier * 1.31;
    k.box(width, .16, depth, 'woodDark', { y });
    for (let row = 0; row < 6; row++) {
      const inset = row * .59;
      k.box(width - inset, .2, depth - inset, row % 2 ? 'terracotta' : 'graniteRust', { y: y + .16 + row * .19 });
    }
    for (let i = -4; i <= 4; i++) {
      const x = i * (width - 3.13) / 8;
      k.box(.12, .16, 2, 'terracotta', { x, y: y + .67, z: depth / 2 - .95, rx: .56 });
    }
  }
  k.box(3.35, .2, .53, 'ochreDark', { y: 6.29 });
  return k.finish('guild_hall');
};

const warehouse: ModelBuilder = () => {
  const k = new Kit();
  k.box(6.6, .43, 4.59, 'graniteDark', { z: -.55 })
    .box(6.4, 3.19, 4.39, 'plaster', { y: .43, z: -.55 })
    .box(6.72, .22, 4.75, 'woodDark', { y: 3.62, z: -.55 })
    .box(7, .34, 5, 'plasterShade', { y: 3.84, z: -.5 });
  for (const s of sides) {
    k.box(6.95, .32, .24, 'dressedStone', { y: 4.18, z: -.5 + s * 2.38 })
      .box(.24, .32, 4.52, 'dressedStone', { x: s * 3.35, y: 4.18, z: -.5 })
      .box(1.16, .74, .14, 'ink', { x: s * 2.36, y: 2.37, z: 1.66 });
    for (let i = -2; i <= 2; i++) k.box(.1, .74, .13, 'wood', { x: s * 2.36 + i * .22, y: 2.37, z: 1.78 });
  }
  entrance(k, 2.87, 2.82, 0, 1.76, false);
  jar(k, 2, 0, 2.43, false);
  jar(k, 2.72, 0, 2.12, false);
  for (let i = 0; i < 5; i++) {
    const x = -2.32 + (i < 3 ? i - 1 : i - 3.5) * .73, y = i < 3 ? 0 : .46;
    k.ball(1, i % 2 ? 'sand' : 'road', { x, y: y + .247, z: 2.23, s: [.49, .29, .67] }, 0)
      .cyl(.14, .08, .16, 'sand', { x, y: y + .18, z: 2.77, rx: quarterTurn }, 5);
  }
  return k.finish('warehouse');
};

// The front arcade stands ahead of the recessed door. Hang the movable
// signs at the lip of the porch so they're visible from above the street.
function streetHouse(id: 'house_residence' | 'tavern_inn' | 'foreign_house'): ModelBuilder {
  return ({ variant = 'loft' } = {}) => {
    const { w, d } = CATALOG[id], k = new Kit(), sign = new Kit();
    const inn = id === 'tavern_inn', trade = id === 'foreign_house';
    const home = id === 'house_residence';
    const loft = home && variant === 'loft', canal = home && variant === 'canal';
    const town = home && variant === 'townhouse', noble = home && variant === 'haveli';
    const front = d / 2, z = front - .54, bay = (w - 1.2) / 3, h = trade ? 3.8 : loft ? 3.55 : 3.1;
    const stone = noble || town ? 'graniteLight' : 'plaster';
    k.box(w - .2, .24, d - .2, 'graniteDark').box(w, .12, d, 'dressedStone', { y: .24 });
    if (canal) {
      // Four tiled wings enclose an open light well.
      for (const s of sides) {
        k.box(1.6, h - .36, 3.3, stone, { x: s * 1.85, y: .36, z: -.55 })
          .box(2.1, h - .36, .82, stone, { y: .36, z: -.55 + s * 1.24 })
          .prism([[-1, 0], [0, .72], [1, 0]], d, 'terracotta', { x: s * 2, y: h })
          .prism([[-.8, 0], [0, .56], [.8, 0]], 4, 'terracotta', { y: h, z: s * 1.7, ry: quarterTurn });
        for (let i = -4; i <= 4; i++) {
          k.box(.08, .08, .9, 'graniteRust', { x: i * .48, y: h + .26, z: s * 2.08, rx: s * .61 })
            .box(1.14, .08, .08, 'graniteRust', { x: s * 2.47, y: h + .34, z: i * .54, rz: -s * .62 });
        }
      }
    } else {
      k.box(w - .7, h - .36, d - 1.7, stone, { y: .36, z: -.55 })
        .box(w, .16, d, town || loft ? 'woodDark' : 'graniteRust', { y: h });
    }
    entrance(k, trade ? 2 : 1.32, trade ? 2.65 : 2.1, .36, front - 1.36, town || trade, trade);
    for (const s of sides) {
      const x = s * bay;
      k.box(.9, 1.16, .12, 'woodDark', { x, y: 1.2, z: z - .84 })
        .box(1.1, .12, .24, 'wood', { x, y: 1.08, z: z - .8 });
      for (const i of [-1, 0, 1]) k.box(.08, 1.16, .1, 'wood', { x: x + i * .24, y: 1.2, z: z - .76 });
      if (!loft) {
        for (const cx of [x / 2, x * 1.5]) {
          pillar(k, cx, .36, z, h - .36, 'granite');
          k.box(.44, .15, .44, 'graniteRust', { x: cx, y: h - .56, z });
        }
      }
      if (town) lamp(k, x / 2, 1.3, z + .28);
    }
    if (trade || noble) {
      for (const x of [-bay, 0, bay]) {
        k.prism(noble
          ? [[-1, 0], [-.8, .32], [-.63, .33], [-.5, .55], [-.31, .55], [0, .75], [.31, .55], [.5, .55], [.63, .33], [.8, .32], [1, 0], [1, .9], [-1, .9]]
          : [[-1, 0], [-.7, .45], [0, .85], [.7, .45], [1, 0], [1, 1], [-1, 1]],
        .42, 'graniteLight', { x, y: h - (noble ? .9 : 1), z, s: [bay / 2, 1, 1] });
      }
      k.box(w, .1, d, 'gold', { y: h + .16 }).box(w - .16, .06, d - .16, stone, { y: h + .26 });
    }
    if (loft || town || trade) {
      const y = loft ? 2.66 : h + (town ? .16 : .32), span = loft ? 1.8 : w - .6, x = loft ? 1.5 : 0;
      const rail = trade ? 'graniteLight' : 'wood';
      if (loft) k.box(span, .14, 1.2, rail, { x, y: y - .14, z: z - .28 })
        .box(.8, .8, .12, 'woodDark', { x, y, z: z - .84 });
      k.box(span, .1, .14, rail, { x, y: y + .54, z: z + .24 });
      const posts = Math.round(span / .4);
      for (let i = 0; i <= posts; i++) k.box(.1, .54, .1, rail, { x: x + (i / posts - .5) * (span - .1), y, z: z + .24 });
      if (!loft) {
        k.box(w - 1, 1.1, d - 2, stone, { y, z: -.6 })
          .box(w - .4, .18, d - 1, 'graniteRust', { y: y + 1.1, z: -.4 })
          .box(w - .8, .14, d - 1.4, trade ? 'dressedStone' : 'terracotta', { y: y + 1.28, z: -.4 });
        for (const x of [-bay, 0, bay]) k.box(.84, .92, .1, 'woodDark', { x, y, z: z - 1.06 })
          .box(.1, .92, .12, 'wood', { x, y, z: z - 1 });
      }
    }
    if (noble) {
      k.box(w, .22, 1.2, 'indigo', { y: 3.48, z: 1.82, rx: .25 })
        .box(4.8, .76, 2.2, stone, { y: 3.42, z: -.88 })
        .box(5.2, .16, 2.6, 'gold', { y: 4.18, z: -.88 })
        .box(4.94, .14, 2.34, stone, { y: 4.34, z: -.88 });
      for (const x of [-bay, 0, bay]) k.box(.84, .5, .1, 'indigo', { x, y: 3.54, z: .24 });
      for (const x of [-2.3, 2.3]) {
        for (const dx of [-.34, .34]) for (const dz of [-.34, .34])
          k.box(.14, .62, .14, stone, { x: x + dx, y: 3.36, z: 1.6 + dz });
        k.box(1.26, .12, 1.26, 'gold', { x, y: 3.98, z: 1.6 })
          .dome(.58, stone, { x, y: 4.1, z: 1.6 })
          .cone(.1, .16, 'gold', { x, y: 4.62, z: 1.6 });
      }
    } else if (town) {
      for (let i = -4; i <= 4; i++) k.prism([[-.3, 0], [-.19, -.16], [0, -.22], [.19, -.16], [.3, 0], [.3, .16], [-.3, .16]], .18,
        'graniteLight', { x: .6 * i, y: 4.36, z: 1.62 });
    } else if (loft || inn) {
      // Gable and raised tile seams running down both pitches.
      const r = front - .04;
      k.prism([[-r, 0], [0, 1], [r, 0]], w, 'terracotta', { y: h + .16, ry: quarterTurn });
      if (inn) k.box(w, .16, .26, 'graniteRust', { y: h + 1.1 });
      for (let i = -5; i <= 5; i++) for (const s of sides)
        k.box(.09, .08, Math.hypot(r, 1), 'graniteRust', { x: i * w / 11, y: h + .64, z: s * r / 2, rx: s * Math.atan(1 / r) });
    }
    if (inn) {
      for (const x of [1.55, 2.3]) {
        jar(k, x, .36, z, false);
        k.box(.14, .42, .46, 'woodDark', { x: -x, y: .36, z });
      }
      k.box(1.44, .14, .54, 'wood', { x: -1.92, y: .78, z });
      lamp(sign, 0, -.8, 0);
      sign.box(.06, .5, .06, 'gold', { y: -.5 }).cone(.32, .2, 'gold', { y: -.44 });
      k.part('lantern', sign, { y: h, z: z + .2 });
    } else {
      if (trade) {
        for (const y of [.36, 1]) k.box(1, .64, .8, 'wood', { x: -bay, y, z })
          .box(.5, .46, .82, 'cream', { x: -bay, y: y + .09, z })
          .box(.22, .22, .84, 'porcelainBlue', { x: -bay, y: y + .16, z, rz: .78 });
        k.cyl(.38, .38, 1.36, 'rose', { x: bay - .68, y: .74, z, rz: -quarterTurn });
        for (const s of sides) k.cyl(.4, .4, .1, 'gold', { x: bay + s * .46, y: .74, z, rz: -quarterTurn })
          .box(.08, 1.3, .84, 'woodDark', { x: -bay + s * .38, y: .36, z });
      } else if (loft) {
        for (const x of [1.8, 2.3]) k.box(.09, 2.52, .09, 'wood', { x, y: .36, z: 2.37 });
        for (let i = 0; i < 7; i++) k.box(.56, .08, .1, 'woodDark', { x: 2.05, y: .6 + i * .32, z: 2.37 });
      } else if (canal) {
        k.cyl(.36, .22, .56, 'terracotta', { x: bay, y: .36, z });
        for (let i = -2; i <= 2; i++) k.ball(.72, i % 2 ? 'leaf' : 'leafDark',
          { x: bay - i * .2, y: 1.28, z, rz: i * .56, s: [.22, 1, .34] }, 0);
      }
      sign.prism([[-.4, 0], [0, -.96], [.4, 0]], .08, trade ? 'porcelainBlue' : 'ochre')
        .box(.88, .1, .12, 'gold').box(.22, .22, .1, 'gold', { x: .11, y: -.48, rz: .78 });
      k.part(trade ? 'crest' : 'banner', sign, { y: h - .1, z: front - .08 });
    }
    const root = k.finish(id);
    if (home) root.getObjectByName('banner')!.visible = false;
    return root;
  };
}

const scaffold: ModelBuilder = () => {
  const k = new Kit();
  // Return the decks around each pier, keeping the processional axis open.
  for (const s of sides) {
    const x = 5.2 * s;
    k.box(.36, .32, .36, 'sand', { x: 2.6 * s, y: 11.18, z: 3.7 });
    for (const y of [3.4, 6.8, 10.2]) {
      k.box(.6, .16, 7.9, 'earth', { x, y });
      for (const t of sides) {
        const z = 3.7 * t;
        k.box(2.6, .16, .6 + y * .06, 'earth', { x: 3.6 * s, y, z: z - y * .03 * t })
          .box(.14, 4.2, .14, 'wood', { x, y, z, rz: 2.49 * s })
          .box(.14, 4.2, .14, 'wood', { x: 2.6 * s, y, z, rz: -2.49 * s })
          .box(.36, .28, .36, 'sand', { x, y: y - .12, z });
      }
    }
    for (const t of sides) {
      const z = 3.7 * t;
      for (const px of [x, 2.6 * s]) k.box(.2, 11.5, .2, 'woodDark', { x: px, z });
      k.box(.14, 10, .14, 'wood', { x, z, y: .1, rx: -.83 * t });
    }
  }
  const x = 1.95, z = 3.6;
  return k.box(3.8, .24, .26, 'woodDark', { x: 3.5, y: 11.3, z })
    .cyl(.34, .34, .24, 'ochreDark', { x, y: 11.56, z, rx: quarterTurn })
    .box(.08, 4, .08, 'sand', { x, y: 7.6, z: 3.85 })
    .box(.76, .64, .7, 'dressedStone', { x, y: 7, z })
    .box(.14, .7, .76, 'sand', { x, y: 6.97, z }).finish('tier_scaffold');
};

const arch: ModelBuilder = () => {
  const k = new Kit(), flags = new Kit();
  for (const s of sides) {
    const x = s * 3;
    k.box(1, .24, 2, 'granite', { x })
      .box(.76, .56, 1.36, 'graniteLight', { x, y: .24 })
      .box(.92, .16, 1.6, 'granite', { x, y: .8 })
      .cyl(.2, .26, 3.8, 'vermilion', { x, y: .96 })
      .cone(.36, .5, 'gold', { x, y: 5.5 });
    for (const y of [1, 1.4, 4.2, 4.5]) k.cyl(.32, .32, .16, 'gold', { x, y }, 6);
    flags.prism([[-.32, 0], [0, -.6], [.32, 0]], .08, 'gold', { x, y: -1.4, z: .09 })
      .box(.64, 1.4, .08, 'rose', { x, y: -1.4, z: .09 })
      .box(.66, .12, .1, 'gold', { x, y: -1.3, z: .09 });
  }
  k.box(7, .22, 1, 'gold', { y: 5.3 })
    .box(6.8, .08, .68, 'vermilion', { y: 5.52 });
  for (const x of [-2, 0, 2]) {
    k.cone(.26, .32, 'gold', { x, y: 5.6 }, 6);
    k.prism([[-1, 0], [-.8, .1], [-.6, .35], [0, .5], [.6, .35], [.8, .1], [1, 0], [1, .7], [-1, .7]],
      .72, 'vermilion', { x, y: 4.6 });
    for (let i = -2; i <= 2; i++) flags.prism([[-.2, 0], [0, -.7], [.2, 0]], .08,
      i % 2 ? 'terracotta' : 'gold', { x: x + i * .4, y: -.1 * i * i });
  }
  return k.part('pennants', flags, { y: 5.3, z: .39 }).finish('imperial_banner_arch');
};

const stand: ModelBuilder = ({ variant } = {}) => {
  const { k, counter: c } = stallFrame('terracotta', 'gold', true);
  k.box(3.92, .12, 2.96, 'graniteDark', { y: .16 })
    .box(.14, .55, .28, 'woodDark', { y: 2.59, z: .76 });
  // Tilt the guild scales up toward the street camera, above the merchandise.
  const sign = new Kit().cyl(.76, .76, .1, 'gold', { y: -.7, rx: quarterTurn })
    .cyl(.68, .68, .04, 'indigo', { y: -.7, z: .1, rx: quarterTurn });
  scales(sign, 0, -.66, .18, 'gold');
  k.part('banner', sign, { y: 3.17, z: .86, rx: -.2 });
  if (variant === 'luxury') {
    c.box(3.34, .1, .96, 'indigo').box(3.32, .47, .1, 'indigo', { z: .44, y: -.43 })
      .box(1.4, .1, .7, 'gold', { y: .1 }).box(1.3, .1, .6, 'ink', { y: .14 });
    for (const s of sides) jar(c, 1.18 * s, .1, 0, true);
    for (const x of [-.4, 0, .4]) c.ball(.2, x ? 'gemCyan' : 'gemRed', { x, y: .31 }, 0);
    k.box(4, .14, .14, 'indigo', { y: 2.6, z: .86 });
  } else if (variant === 'fair') {
    c.box(.12, .74, .12, 'gold', { x: -1 }).box(.52, .09, .32, 'gold', { x: -1 });
    scales(c, -1, .74, 0, 'gold');
    for (let i = 0; i < 4; i++) c.box(1.24, .16, .68, i % 2 ? 'rose' : 'verdigris', { x: .9, y: i * .16 })
      .box(.12, .17, .7, 'gold', { x: 1.25, y: i * .16 });
    for (const s of sides) for (let i = 0; i < 6; i++) k.ball(.15, i % 2 ? 'turmeric' : 'terracotta',
      { x: s * (.61 + i * .25), y: 2.57 - .23 * Math.sin(i * .63), z: .94 }, 0);
  } else {
    c.box(3.12, .62, 1.02, 'wood', { y: -.62, z: -.98 });
    for (let i = -2; i <= 2; i++) {
      const x = .62 * i;
      c.cyl(.31, .21, .28, 'terracotta', { x }, 6)
        .cone(.3, .3, i % 2 ? 'turmeric' : 'vermilion', { x, y: .28 }, 6);
    }
    for (const s of sides) {
      const x = s * .72, z = -.64;
      c.cyl(.35, .29, .46, 'road', { x, z }, 6)
        .cyl(.37, .37, .09, 'ochreDark', { x, y: .42, z }, 6)
        .cone(.34, .32, s > 0 ? 'pepper' : 'turmeric', { x, y: .51, z }, 6);
      for (const y of [.22, .6]) c.ball(.44, 'sand', { x: s * 1.3, y, z: -.99, s: [1, .6, 1] }, 0);
      c.cyl(.15, .08, .16, 'road', { x: s * 1.3, y: .8, z: -.99 }, 5);
    }
  }
  return k.part('counter', c, { y: .9, z: .98 }).finish('player_stand');
};

export const MARKET: BuilderMap<MarketId> = {
  bazaar_mandapa: mandapa,
  stall_spice: spice,
  stall_gem: gem,
  stall_porcelain: porcelain,
  stall_textile: textile,
  stall_betel: betel,
  stall_horse: corral,
  gateway_zigzag: gateway,
  wall_segment: wall,
  coracle_jetty: jetty,
  anegundi_bastion: bastion,
  kamalapura_arch: gatehouse,
  guild_hall: guildHall,
  warehouse,
  house_residence: streetHouse('house_residence'),
  tavern_inn: streetHouse('tavern_inn'),
  foreign_house: streetHouse('foreign_house'),
  tier_scaffold: scaffold,
  imperial_banner_arch: arch,
  player_stand: stand,
};
